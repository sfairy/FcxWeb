// Package app —— FcxWeb 启动装配（由原 main 包迁移，保留全部 init 语义）。
// 依据：
//   - legacy/analysis/symbols.json：main.Open、main.main、main.debugServer、
//     main.configureDeviceCertificateTLS、main.SoftAuthIsExpired；
//   - conf/app.conf（beego ini：httpport/runmode/EnableGzip/session/Graceful/
//     staticextensionstogzip/includedMethods/recoverpanic 等全部键）；
//   - routers.init（XSRF/权限过滤链 + /v1 控制器自动路由，import 即注册）、
//     runstate（主备状态机）、security/devicecert（设备证书 TLS）、license（授权校验）；
//   - task.RegisterAll（调度注册）、protocol.DataInterface.StartAllInterface（协议采集）。
//
// 说明：启动装配顺序、配置键、路由过滤器、静态托管与 SPA 兜底行为与原服务对齐，
// 并由 gates 下的运行时/语义门禁与 Playwright 全路由冒烟验证。
package app

import (
	"context"
	"crypto/tls"
	"encoding/json"
	"fmt"
	"log"
	"net"
	"net/http"
	"os"
	"path/filepath"
	"strings"
	"time"

	"github.com/beego/beego/v2/client/orm"
	"github.com/beego/beego/v2/server/web"
	bctx "github.com/beego/beego/v2/server/web/context"
	"github.com/beego/beego/v2/server/web/session"

	"fcxweb/backend/internal/config"
	"fcxweb/backend/internal/license"
	"fcxweb/backend/internal/lifecycle"
	"fcxweb/backend/internal/middleware"
	"fcxweb/backend/internal/models"
	"fcxweb/backend/internal/native"
	"fcxweb/backend/internal/security/devicecert"
	"fcxweb/backend/internal/task"
	"fcxweb/backend/internal/utils/frontendintegrity"

	// 路由注册：routers.init 挂 XSRF/权限过滤器与全部 /v1 控制器
	_ "fcxweb/backend/internal/routers"
)

// compileDateTime 编译时间（构建时经 -ldflags "-X main.compileDateTime=..." 注入）。
// 二进制中对应的 _Cfunc_getCompileDateTime 为 cgo 生成物，此处用 Go 变量等价还原。
var compileDateTime = "unknown"

// SoftAuthIsExpired 软授权判定：
// 主轨为 data/auth/active.dat 的 SM4-CBC 授权状态（机器码+有效期）；
// 兼容旧版 conf/license.json 的 expire 字段作为回退。
func SoftAuthIsExpired() bool {
	if license.State().Licensed {
		return false
	}
	if currentExpiredInfo := readLicenseFile(); currentExpiredInfo.Valid {
		return false
	}
	return true
}

// readLicenseFile 从 conf/license.json 提取过期时间（容错解析），返回授权信息。
func readLicenseFile() license.LicenseInfo {
	fileData, err := os.ReadFile("conf/license.json")
	if err != nil {
		return license.LicenseInfo{Message: "授权文件缺失"}
	}
	text := string(fileData)
	var expire time.Time
	for _, fileKey := range []string{`"expire"`, `"expire_at"`, `"expires"`, `"deadline"`} {
		i := strings.Index(text, fileKey)
		if i < 0 {
			continue
		}
		rest := text[i+len(fileKey):]
		queryValue := strings.Index(rest, `"`)
		if queryValue < 0 {
			continue
		}
		rest = rest[queryValue+1:]
		closingQuoteIndex := strings.Index(rest, `"`)
		if closingQuoteIndex <= 0 {
			continue
		}
		fileValue := rest[:closingQuoteIndex]
		if timestamp, err := time.Parse(time.RFC3339, fileValue); err == nil {
			expire = timestamp
			break
		}
		if timestamp2, err := time.Parse("2006-01-02", fileValue); err == nil {
			expire = timestamp2
			break
		}
	}
	if expire.IsZero() {
		return license.LicenseInfo{Message: "无法解析授权有效期"}
	}
	if time.Now().After(expire) {
		return license.LicenseInfo{ExpiresAt: expire, Message: "授权已过期"}
	}
	return license.LicenseInfo{ExpiresAt: expire, Valid: true}
}

// configureDeviceCertificateTLS 配置设备证书 TLS：
// 委托 security/devicecert.PrepareTLS 准备 CA/服务端证书，装配为 tls.Config。
// 证书缺失时返回 nil（退化为 http）。
func configureDeviceCertificateTLS() *tls.Config {
	certFile, keyFile, err := devicecert.PrepareTLS()
	if err != nil {
		log.Printf("[main] 设备证书未就绪，使用 http: %v", err)
		return nil
	}
	cert, err := tls.LoadX509KeyPair(certFile, keyFile)
	if err != nil {
		log.Printf("[main] 设备证书加载失败: %v", err)
		return nil
	}
	return &tls.Config{
		Certificates: []tls.Certificate{cert},
		ClientAuth:   tls.RequireAndVerifyClientCert,
		MinVersion:   tls.VersionTLS12,
	}
}

// debugServer 调试服务器：监听独立端口（FCXWEB_DEBUG_PORT，默认 6060），
// 提供健康检查与运行态探针。
func debugServer() {
	port := strings.TrimSpace(os.Getenv("FCXWEB_DEBUG_PORT"))
	if port == "" {
		port = "6060"
	}
	host := strings.TrimSpace(os.Getenv("FCXWEB_DEBUG_HOST"))
	if host == "" {
		host = "127.0.0.1"
	}
	debugToken := strings.TrimSpace(os.Getenv("FCXWEB_DEBUG_TOKEN"))
	mux := http.NewServeMux()
	mux.HandleFunc("/debug/healthz", func(writer http.ResponseWriter, request *http.Request) {
		lic := license.State()
		fmt.Fprintf(writer, `{"status":"ok","runstate":%q,"compile":%q,"license":{"licensed":%t,"isLicense":%t,"isOEM":%t,"isAuthLimit":%t,"isAuthTimeLimit":%t,"protectedID":%q,"message":%q}}`,
			lifecycle.Active(), compileDateTime, lic.Licensed, lic.IsLicense, lic.IsOEM, lic.IsAuthLimit, lic.IsAuthTimeLimit, lic.MachineCode, lic.Message)
	})
	mux.HandleFunc("/debug/license", func(writer http.ResponseWriter, request *http.Request) {
		// 敏感运行态信息默认关闭；仅在显式配置调试令牌并正确携带时返回。
		if debugToken == "" || !constantTimeEqual(requestDebugToken(request), debugToken) {
			http.NotFound(writer, request)
			return
		}
		writer.Header().Set("Content-Type", "application/json; charset=utf-8")
		_ = json.NewEncoder(writer).Encode(license.AuthLicenseInfoView())
	})
	srv := &http.Server{Addr: net.JoinHostPort(host, port), Handler: mux, ReadHeaderTimeout: 5 * time.Second}
	go func() {
		if err := srv.ListenAndServe(); err != nil && err != http.ErrServerClosed {
			log.Printf("[debugServer] %v", err)
		}
	}()
}

func requestDebugToken(request *http.Request) string {
	if request == nil {
		return ""
	}
	if token := strings.TrimSpace(request.Header.Get("X-Debug-Token")); token != "" {
		return token
	}
	authz := strings.TrimSpace(request.Header.Get("Authorization"))
	if strings.HasPrefix(strings.ToLower(authz), "bearer ") {
		return strings.TrimSpace(authz[7:])
	}
	return ""
}

func constantTimeEqual(a, b string) bool {
	if len(a) != len(b) || a == "" {
		return false
	}
	diff := 0
	for i := 0; i < len(a); i++ {
		diff |= int(a[i]) ^ int(b[i])
	}
	return diff == 0
}

// setupBeego 按 conf/app.conf 装配 beego 运行环境：端口/优雅停机/gzip/
// 会话管理器（file 驱动失败退化为 memory）/静态目录。
// 权限与 XSRF 过滤链由 routers.init 负责（import 即注册，顺序敏感）。
func setupBeego() {
	app := config.AppData()

	web.BConfig.AppName = app.AppName
	web.BConfig.RunMode = app.RunMode
	web.BConfig.Listen.HTTPPort = app.HttpPort
	web.BConfig.Listen.Graceful = app.Graceful
	web.BConfig.WebConfig.AutoRender = false
	web.BConfig.WebConfig.DirectoryIndex = app.DirectoryIndex
	web.BConfig.EnableGzip = app.EnableGzip
	web.BConfig.RecoverPanic = app.RecoverPanic
	web.BConfig.CopyRequestBody = app.CopyRequestBody
	web.BConfig.MaxMemory = app.MaxMemory
	if app.EnableGzip {
		exts := strings.Split(app.StaticExtensionsToGzip, ",")
		for i := range exts {
			exts[i] = strings.TrimSpace(exts[i])
		}
		web.BConfig.WebConfig.StaticExtensionsToGzip = exts
	}

	// 会话：sessionon=false 用 memory；file 驱动失败退化 memory
	provider := app.SessionProvider
	if !app.SessionOn {
		provider = "memory"
	}
	sessName := app.SessionName
	if sessName == "" {
		sessName = "fcxweb_session"
	}
	newSess := func(prov string) bool {
		beegoValue, err := session.GetProvider(prov)
		if err != nil {
			return false
		}
		session.Register("portal", beegoValue)
		mc := session.NewManagerConfig(
			session.CfgCookieName(sessName),
			session.CfgCookieLifeTime(app.SessionSookieLifeTime),
		)
		mc.ProviderConfig = app.SessionProviderConfig
		mc.Gclifetime = int64(app.SessionGcMaxLifetime)
		_, err = session.NewManager("portal", mc)
		return err == nil
	}
	if !newSess(provider) && !newSess("memory") {
		log.Fatalf("[main] 会话管理器创建失败")
	}
	web.BConfig.WebConfig.Session.SessionOn = app.SessionOn
	web.BConfig.WebConfig.Session.SessionProvider = provider
	web.BConfig.WebConfig.Session.SessionName = sessName
	web.BConfig.WebConfig.Session.SessionGCMaxLifetime = int64(app.SessionGcMaxLifetime)
	web.BConfig.WebConfig.Session.SessionProviderConfig = app.SessionProviderConfig

	// 默认与前端构建产物/基线资源同进程托管（一体化部署，对齐原项目行为）：
	//   FCXWEB_STATIC_DIR  = 前端 static 目录（对外映射为 /static/**）；未设置时
	//                     依次探测 dist/frontend/static、frontend/static、static 等
	//   FCXWEB_ASSETS_DIR  = 可选，默认取 static 同级的 assets（映射 /assets/**）
	//   FCXWEB_FRONTEND_INDEX = 前端入口 HTML（SPA history 兜底）；未设置时按
	//                     static 同级 index.html、views/index.html、index.html 探测
	// 亦可通过 conf/app.conf 的 staticdir / assetsdir / frontendindex 显式覆盖。
	staticDir := resolveStaticDir()
	if staticDir != "" {
		web.SetStaticPath("/static", staticDir)
		assetsDir := resolveAssetsDir(staticDir)
		if assetsDir != "" {
			web.SetStaticPath("/assets", assetsDir)
		}
		// 完整性清单以最终部署根（包含 static/ 与 assets/）生成，/static 与 /assets 均校验。
		frontendintegrity.InitGlobal("conf/integrity.json", filepath.Dir(filepath.Clean(staticDir)))
		go func() {
			if currentBeegoValue := frontendintegrity.GetGlobal(); currentBeegoValue != nil {
				if bad := currentBeegoValue.VerifyAll(); len(bad) > 0 {
					log.Printf("[static] 完整性清单存在 %d 项差异，示例: %v", len(bad), bad[:min(len(bad), 5)])
				}
			}
		}()
	}
	// 应用封面/资源上传目录：与前端 /upload/** 图片地址一一对应。
	uploadDir := filepath.Join("upload")
	if absUploadDir, err := filepath.Abs(uploadDir); err == nil {
		_ = os.MkdirAll(absUploadDir, 0o755)
		web.SetStaticPath("/upload", absUploadDir)
	}
	frontendIndex := resolveFrontendIndex(staticDir)
	if frontendIndex != "" || staticDir != "" {
		web.InsertFilter("*", web.BeforeRouter, func(ctx *bctx.Context) {
			spaFallback(ctx, frontendIndex)
		})
	}
}

// initORM 初始化数据库：models.InitDB（GORM）+ beego orm 注册（RBAC 直查）。
func initORM() {
	path := ormDatabasePath()
	if _, err := models.InitDB(path); err != nil {
		log.Fatalf("[main] 数据库初始化失败: %v", err)
	}
	if err := orm.RegisterDriver("sqlite3", orm.DRSqlite); err != nil {
		log.Printf("[main] orm driver 注册: %v", err)
	}
	if err := orm.RegisterDataBase("default", "sqlite3", config.SQLiteDSN(path)); err != nil {
		log.Printf("[main] orm 数据库注册失败: %v（RBAC 直查不可用）", err)
	}
}

func ormDatabasePath() string {
	return config.DBPath()
}

// Open 打开主服务监听（beego 之外保留的底层入口，供测试/嵌入式调用）。
func Open(addr string, handler http.Handler) error {
	srv := &http.Server{Addr: addr, Handler: handler, ReadHeaderTimeout: 10 * time.Second}
	return srv.ListenAndServe()
}

// Main 启动 FcxWeb 主进程（由 cmd/fcxwebserver 与根 main 调用）。
func Main() {
	log.SetPrefix("[FcxWeb] ")
	log.SetFlags(log.LstdFlags | log.Lshortfile)
	log.Printf("启动中…… compile=%s", compileDateTime)

	// 配置目录可由环境变量覆盖（部署时也可直接使用 ./conf）
	if mainValue := os.Getenv("FCXWEB_CONF_DIR"); mainValue != "" {
		config.SetConfDir(mainValue)
	}
	// 安全启动校验：未配置强 JWT 密钥（或仍为仓库默认值）时拒绝启动。
	if err := middleware.ValidateSigningKey(); err != nil {
		log.Fatalf("[security] %v", err)
	}
	// 配置健康检查与 fsnotify 热加载
	if mainResult := config.CheckConfig("."); !mainResult.OK {
		log.Printf("[config] 检查发现问题: %v", mainResult.Errors)
	} else {
		log.Printf("[config] 检查通过: %v", mainResult.Checked)
	}
	watchCtx, watchCancel := context.WithCancel(context.Background())
	defer watchCancel()
	if err := config.WatchConfig(watchCtx, filepath.Join("conf", "app.conf"), func(err error) {
		if err != nil {
			log.Printf("[config] 热加载失败: %v", err)
		} else {
			log.Printf("[config] 热加载完成 (httpport=%d)", config.AppData().HttpPort)
		}
	}); err != nil {
		log.Printf("[config] 热加载监听不可用: %v", err)
	}

	// 授权状态初始化：未授权/过期时由授权门禁拦截业务 API，仅放行授权与登录接口。
	license.Refresh()
	if SoftAuthIsExpired() {
		log.Printf("[license] 系统未授权或授权已过期，已启授权门禁（机器码=%s）", license.MachineCode())
	} else {
		state := license.State()
		if state.IsAuthLimit {
			log.Printf("[license] 授权有效（机器码=%s，剩余=%d天%d小时%d分钟）",
				state.MachineCode, state.RemainingDays, state.RemainingHours, state.RemainingMinutes)
		} else {
			log.Printf("[license] 授权有效（机器码=%s，不限期）", state.MachineCode)
		}
	}
	// 可选：从 FcxWeb-Store 拉取公司 OEM 授权文件（离线失败不影响本地授权）。
	// 启动后立即同步，并按固定间隔轮询，商店保存 OEM 配置后主项目无需重启即可生效。
	if storeURL := strings.TrimSpace(os.Getenv("FCXWEB_LICENSE_SERVER_URL")); storeURL != "" {
		go func() {
			const oemSyncInterval = 15 * time.Second
			lastState := ""
			for {
				if err := license.SyncRemoteOEM(storeURL); err != nil {
					if msg := err.Error(); msg != lastState {
						log.Printf("[license] 在线同步 OEM 授权失败，使用本地缓存: %v", err)
						lastState = msg
					}
				} else if lastState != "ok" {
					log.Printf("[license] 已同步 OEM 授权: %s", storeURL)
					lastState = "ok"
				}
				time.Sleep(oemSyncInterval)
			}
		}()
	}

	// ORM + beego 装配（routers.init 已注册路由/过滤链）
	initORM()
	setupBeego()
	setupMetrics()

	// 设备证书 TLS（可选，探测告警；beego 内置 TLS 由部署配置决定）
	_ = configureDeviceCertificateTLS()

	// 后台任务总线（采集调度/报警处理/历史落库/协议接口，内部全部协程化）
	task.StartAllInterface()

	// 外部媒体服务：按 vendorBin 资产与平台条件拉起 MonibucaServer，退出时停止。
	// 资产缺失或平台不匹配（原包 MonibucaServer 仅 Windows）仅告警，不阻断 HTTP 服务。
	mediaCtx, mediaCancel := context.WithCancel(context.Background())
	defer mediaCancel()
	mediaServer := native.NewMonibuca(".", filepath.Join("conf", "MonibucaServer.yaml"))
	if err := mediaServer.Start(mediaCtx); err != nil {
		log.Printf("[media] MonibucaServer 未启动: %v", err)
	} else {
		log.Printf("[media] MonibucaServer 已启动")
		defer func() { _ = mediaServer.Stop() }()
	}

	// 调试服务器
	debugServer()

	// 主监听：beego 自管（graceful/端口来自 app.conf httpport）
	log.Printf("HTTP 监听 :%d（beego）", config.AppData().HttpPort)
	defer task.Shutdown()
	web.Run()
}

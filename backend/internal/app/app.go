// Package app —— ISMServer 启动装配（由原 main 包迁移，保留全部 init 语义）。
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
	"fmt"
	"log"
	"net/http"
	"os"
	"path/filepath"
	"strings"
	"time"

	"github.com/beego/beego/v2/client/orm"
	"github.com/beego/beego/v2/server/web"
	bctx "github.com/beego/beego/v2/server/web/context"
	"github.com/beego/beego/v2/server/web/session"
	"github.com/prometheus/client_golang/prometheus"
	"github.com/prometheus/client_golang/prometheus/collectors"
	"github.com/prometheus/client_golang/prometheus/promhttp"

	"fcxweb/backend/internal/config"
	"fcxweb/backend/internal/license"
	"fcxweb/backend/internal/middleware"
	"fcxweb/backend/internal/models"
	"fcxweb/backend/internal/native"
	"fcxweb/backend/internal/runstate"
	"fcxweb/backend/internal/security/devicecert"
	"fcxweb/backend/internal/task"
	"fcxweb/backend/internal/utils/frontendintegrity"

	// 路由注册：routers.init 挂 XSRF/权限过滤器与全部 /v1 控制器
	"fcxweb/backend/internal/routers"
)

// compileDateTime 编译时间（构建时经 -ldflags "-X main.compileDateTime=..." 注入）。
// 二进制中对应的 _Cfunc_getCompileDateTime 为 cgo 生成物，此处用 Go 变量等价还原。
var compileDateTime = "unknown"

// SoftAuthIsExpired 软授权双轨判定：
// ① 授权串轨：data/auth/active.dat 的 SM4 加密授权串经 license.CheckLicense
// 校验（解密→机器码→有效期）；② 文件轨：conf/license.json 的 expire 字段。
// 任一轨有效即未过期；双轨皆无效视为过期（仅允许授权管理接口）。
func SoftAuthIsExpired() bool {
	if content, err := os.ReadFile("data/auth/active.dat"); err == nil {
		expiredInfo := license.CheckLicense(strings.TrimSpace(string(content)))
		if expiredInfo.Valid {
			return false
		}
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
		currentQueryValue := strings.Index(rest, `"`)
		if currentQueryValue <= 0 {
			continue
		}
		fileValue := rest[:currentQueryValue]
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
		ClientAuth:   tls.VerifyClientCertIfGiven,
		MinVersion:   tls.VersionTLS12,
	}
}

// debugServer 调试服务器：监听独立端口（ISM_DEBUG_PORT，默认 6060），
// 提供健康检查与运行态探针。
func debugServer() {
	port := os.Getenv("ISM_DEBUG_PORT")
	if port == "" {
		port = "6060"
	}
	mux := http.NewServeMux()
	mux.HandleFunc("/debug/healthz", func(writer http.ResponseWriter, request *http.Request) {
		fmt.Fprintf(writer, `{"status":"ok","runstate":%q,"compile":%q}`, runstate.Active(), compileDateTime)
	})
	srv := &http.Server{Addr: ":" + port, Handler: mux, ReadHeaderTimeout: 5 * time.Second}
	go func() {
		if err := srv.ListenAndServe(); err != nil && err != http.ErrServerClosed {
			log.Printf("[debugServer] %v", err)
		}
	}()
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
		sessName = "ism_session"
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
	//   ISM_STATIC_DIR  = 前端 static 目录（对外映射为 /static/**）；未设置时
	//                     依次探测 dist/frontend/static、frontend/static、static 等
	//   ISM_ASSETS_DIR  = 可选，默认取 static 同级的 assets（映射 /assets/**）
	//   ISM_FRONTEND_INDEX = 前端入口 HTML（SPA history 兜底）；未设置时按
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
		if currentBeegoValue := frontendintegrity.GetGlobal(); currentBeegoValue != nil {
			if bad := currentBeegoValue.VerifyAll(); len(bad) > 0 {
				log.Printf("[static] 完整性清单存在 %d 项差异，示例: %v", len(bad), bad[:min(len(bad), 5)])
			}
		}
	}
	frontendIndex := resolveFrontendIndex(staticDir)
	if frontendIndex != "" || staticDir != "" {
		web.InsertFilter("*", web.BeforeRouter, func(ctx *bctx.Context) {
			spaFallback(ctx, frontendIndex)
		})
	}
}

// resolveAssetsDir 返回 Vue CLI 构建产物 assets 目录（默认与 static 同级）。
func resolveAssetsDir(staticDir string) string {
	dir := strings.TrimSpace(os.Getenv("ISM_ASSETS_DIR"))
	if dir == "" {
		dir = config.AppString("assetsdir", "")
	}
	if dir == "" && staticDir != "" {
		candidate := filepath.Join(filepath.Dir(filepath.Clean(staticDir)), "assets")
		if st, err := os.Stat(candidate); err == nil && st.IsDir() {
			dir = candidate
		}
	}
	if dir == "" {
		return ""
	}
	if st, err := os.Stat(dir); err != nil || !st.IsDir() {
		log.Printf("[static] assets 目录不存在，跳过 /assets 托管: %s", dir)
		return ""
	}
	return dir
}

// resolveStaticDir 解析静态资源目录：优先环境变量/conf/app.conf，其次按部署布局
// 自动探测（dist/frontend/static、frontend/static、static 以及可执行文件同级的
// ../frontend/static、../dist/frontend/static）。找不到任何有效目录时返回空。
func resolveStaticDir() string {
	dir := strings.TrimSpace(os.Getenv("ISM_STATIC_DIR"))
	if dir == "" {
		dir = config.AppString("staticdir", "")
	}
	if dir != "" {
		if st, err := os.Stat(dir); err != nil || !st.IsDir() {
			log.Printf("[static] 静态目录不存在，跳过挂载: %s", dir)
			return ""
		}
		return dir
	}
	candidates := []string{
		filepath.Join("dist", "frontend", "static"),
		filepath.Join("frontend", "public", "static"),
		filepath.Join("frontend", "static"),
		"static",
		filepath.Join("..", "frontend", "static"),
		filepath.Join("..", "dist", "frontend", "static"),
	}
	if exe, err := os.Executable(); err == nil {
		exeDir := filepath.Dir(exe)
		candidates = append(candidates,
			filepath.Join(exeDir, "..", "frontend", "static"),
			filepath.Join(exeDir, "..", "dist", "frontend", "static"),
			filepath.Join(exeDir, "static"),
		)
	}
	for _, candidate := range candidates {
		if st, err := os.Stat(candidate); err == nil && st.IsDir() {
			return candidate
		}
	}
	return ""
}

// resolveFrontendIndex 返回 SPA 入口 HTML：优先环境变量/conf/app.conf，其次由
// 静态目录反推同级 index.html，再探测 views/index.html 与 index.html。
func resolveFrontendIndex(staticDir string) string {
	frontendIndex := strings.TrimSpace(os.Getenv("ISM_FRONTEND_INDEX"))
	if frontendIndex == "" {
		frontendIndex = config.AppString("frontendindex", "")
	}
	candidates := []string{}
	if frontendIndex != "" {
		candidates = append(candidates, frontendIndex)
	}
	if staticDir != "" {
		candidates = append(candidates, filepath.Join(filepath.Dir(filepath.Clean(staticDir)), "index.html"))
	}
	candidates = append(candidates,
		filepath.Join("views", "index.html"),
		"index.html",
		filepath.Join("frontend", "public", "index.html"),
		filepath.Join("dist", "frontend", "index.html"),
		filepath.Join("..", "frontend", "public", "index.html"),
		filepath.Join("..", "dist", "frontend", "index.html"),
	)
	if staticDir != "" {
		// dist/frontend/static -> dist/frontend/index.html
		parent := filepath.Dir(filepath.Clean(staticDir))
		if filepath.Base(parent) == "dist" || filepath.Base(parent) == "frontend" {
			candidates = append(candidates, filepath.Join(parent, "index.html"))
		}
	}
	for _, candidate := range candidates {
		if candidate == "" {
			continue
		}
		if st, err := os.Stat(candidate); err == nil && !st.IsDir() {
			return candidate
		}
	}
	return ""
}

// spaFallback SPA 单页应用路由兜底：仅对 GET 且非 API/静态/健康/指标路径生效，
// 返回显式配置的前端入口 HTML；未配置时放行给 beego 默认 404（前后端分离）。
func spaFallback(ctx *bctx.Context, itemIndex string) {
	if itemIndex == "" {
		return
	}
	if ctx.Input.Method() != http.MethodGet {
		return
	}
	fallbackValue := ctx.Input.URI()
	for _, prefix := range []string{"/v1/", "/static/", "/assets/", "/health", "/metrics", "/debug/"} {
		if strings.HasPrefix(fallbackValue, prefix) {
			return
		}
	}
	if routers.IsAPIRoute(fallbackValue, http.MethodGet) {
		return
	}
	middleware.EnsureXSRFCookie(ctx)
	fallbackData, err := os.ReadFile(itemIndex)
	if err != nil {
		return
	}
	ctx.Output.SetStatus(http.StatusOK)
	ctx.Output.Header("Content-Type", "text/html; charset=utf-8")
	ctx.ResponseWriter.Write(fallbackData)
	// 标记已响应，阻止 beego 继续走 404 路由
	ctx.ResponseWriter.Started = true
}

// setupMetrics 注册 /metrics Prometheus 指标端点（Go 运行时 + 进程指标）。
// beego 无导出 mux 变量，经 web.InsertFilter 无法挂外部 handler，
// 故以 web.Get 注册（beego 内部 router 直接服务该路径，不经业务过滤器）。
func setupMetrics() {
	reg := prometheus.NewRegistry()
	reg.MustRegister(
		collectors.NewGoCollector(),
		collectors.NewProcessCollector(collectors.ProcessCollectorOpts{}),
	)
	metricsValue := promhttp.HandlerFor(reg, promhttp.HandlerOpts{ErrorLog: log.New(os.Stderr, "[metrics] ", log.LstdFlags)})
	web.Get("/metrics", func(ctx *bctx.Context) {
		metricsValue.ServeHTTP(ctx.ResponseWriter, ctx.Request)
	})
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
	if err := orm.RegisterDataBase("default", "sqlite3", "file:"+path+"?cache=shared&_busy_timeout=5000"); err != nil {
		log.Printf("[main] orm 数据库注册失败: %v（RBAC 直查不可用）", err)
	}
}

func ormDatabasePath() string {
	if pathValue := os.Getenv("ISM_DB_PATH"); pathValue != "" {
		return pathValue
	}
	return "data/db/ism.db"
}

// Open 打开主服务监听（beego 之外保留的底层入口，供测试/嵌入式调用）。
func Open(addr string, handler http.Handler) error {
	srv := &http.Server{Addr: addr, Handler: handler, ReadHeaderTimeout: 10 * time.Second}
	return srv.ListenAndServe()
}

// 确保 bctx 被引用（过滤器签名一致性）。
var _ = bctx.Context{}

// Main 启动 ISMServer 主进程（由 cmd/ismserver 与根 main 调用）。
func Main() {
	log.SetPrefix("[ISMServer] ")
	log.SetFlags(log.LstdFlags | log.Lshortfile)
	log.Printf("启动中…… compile=%s", compileDateTime)

	// 配置目录可由环境变量覆盖（部署时也可直接使用 ./conf）
	if mainValue := os.Getenv("ISM_CONF_DIR"); mainValue != "" {
		config.SetConfDir(mainValue)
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

	// 软授权检查：过期仅告警不阻断（授权管理接口仍可用）
	if SoftAuthIsExpired() {
		log.Printf("[license] 软件授权已过期，功能受限")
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
	web.Run()
}

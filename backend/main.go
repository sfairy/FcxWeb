// Package main —— ISMServer 程序入口（逆向还原·运行期装配层）。
// 依据：
//   - analysis/symbols.json：main.Open、main.main、main.debugServer、
//     main.configureDeviceCertificateTLS、main.SoftAuthIsExpired；
//   - conf/app.conf（beego ini：httpport/runmode/EnableGzip/session/Graceful/
//     staticextensionstogzip/includedMethods/recoverpanic 等全部键）；
//   - routers.init（XSRF/权限过滤链 + /v1 控制器自动路由，import 即注册）、
//     runstate（主备状态机）、security/devicecert（设备证书 TLS）、license（授权校验）；
//   - task.RegisterAll（调度注册）、protocol.DataInterface.StartAllInterface（协议采集）。
//
// 说明：二进制已 stripped，无法还原指令级细节；本文件为按符号语义的等价装配实现。
package main

import (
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

	"ISMServer/config"
	"ISMServer/license"
	"ISMServer/models"
	"ISMServer/runstate"
	"ISMServer/security/devicecert"
	"ISMServer/task"
	"ISMServer/utils/frontendintegrity"

	// 路由注册：routers.init 挂 XSRF/权限过滤器与全部 /v1 控制器
	_ "ISMServer/routers"
)

// compileDateTime 编译时间（构建时经 -ldflags "-X main.compileDateTime=..." 注入）。
// 二进制中对应的 _Cfunc_getCompileDateTime 为 cgo 生成物，此处用 Go 变量等价还原。
var compileDateTime = "unknown"

// SoftAuthIsExpired 软授权双轨判定：
// ① 授权串轨：data/auth/active.dat 的 SM4 加密授权串经 license.CheckLicense
// 校验（解密→机器码→有效期）；② 文件轨：conf/license.json 的 expire 字段。
// 任一轨有效即未过期；双轨皆无效视为过期（仅允许授权管理接口）。
func SoftAuthIsExpired() bool {
	if b, err := os.ReadFile("data/auth/active.dat"); err == nil {
		info := license.CheckLicense(strings.TrimSpace(string(b)))
		if info.Valid {
			return false
		}
	}
	if info := readLicenseFile(); info.Valid {
		return false
	}
	return true
}

// readLicenseFile 从 conf/license.json 提取过期时间（容错解析），返回授权信息。
func readLicenseFile() license.LicenseInfo {
	data, err := os.ReadFile("conf/license.json")
	if err != nil {
		return license.LicenseInfo{Message: "授权文件缺失"}
	}
	s := string(data)
	var expire time.Time
	for _, key := range []string{`"expire"`, `"expire_at"`, `"expires"`, `"deadline"`} {
		i := strings.Index(s, key)
		if i < 0 {
			continue
		}
		rest := s[i+len(key):]
		q1 := strings.Index(rest, `"`)
		if q1 < 0 {
			continue
		}
		rest = rest[q1+1:]
		q2 := strings.Index(rest, `"`)
		if q2 <= 0 {
			continue
		}
		val := rest[:q2]
		if t, err := time.Parse(time.RFC3339, val); err == nil {
			expire = t
			break
		}
		if t, err := time.Parse("2006-01-02", val); err == nil {
			expire = t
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
	mux.HandleFunc("/debug/healthz", func(w http.ResponseWriter, r *http.Request) {
		fmt.Fprintf(w, `{"status":"ok","runstate":%q,"compile":%q}`, runstate.Active(), compileDateTime)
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
		p, err := session.GetProvider(prov)
		if err != nil {
			return false
		}
		session.Register("portal", p)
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

	// 静态目录
	web.SetStaticPath("/static", "static")

	// 前端完整性校验：清单缺失时跳过（放行全部静态请求）
	frontendintegrity.InitGlobal("conf/integrity.json", "static")

	// SPA history 路由兜底：非 /v1、/static、/health、/metrics 的 GET 请求
	// 一律返回前端入口页（static/ISM/dist/index.html），由前端路由接管。
	web.InsertFilter("*", web.BeforeStatic, spaFallback)
}

// spaFallback SPA 单页应用路由兜底：仅对 GET 且非 API/静态/健康/指标路径生效，
// 返回 static/ISM/dist/index.html（文件缺失时放行给 beego 默认 404）。
func spaFallback(ctx *bctx.Context) {
	if ctx.Input.Method() != http.MethodGet {
		return
	}
	p := ctx.Input.URI()
	for _, prefix := range []string{"/v1/", "/static/", "/health", "/metrics", "/debug/"} {
		if strings.HasPrefix(p, prefix) {
			return
		}
	}
	index := filepath.Join("static", "ISM", "dist", "index.html")
	data, err := os.ReadFile(index)
	if err != nil {
		return
	}
	ctx.Output.SetStatus(http.StatusOK)
	ctx.Output.Header("Content-Type", "text/html; charset=utf-8")
	ctx.ResponseWriter.Write(data)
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
	h := promhttp.HandlerFor(reg, promhttp.HandlerOpts{ErrorLog: log.New(os.Stderr, "[metrics] ", log.LstdFlags)})
	web.Get("/metrics", func(ctx *bctx.Context) {
		h.ServeHTTP(ctx.ResponseWriter, ctx.Request)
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
	if p := os.Getenv("ISM_DB_PATH"); p != "" {
		return p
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

func main() {
	log.SetPrefix("[ISMServer] ")
	log.SetFlags(log.LstdFlags | log.Lshortfile)
	log.Printf("启动中…… compile=%s", compileDateTime)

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

	// 调试服务器
	debugServer()

	// 主监听：beego 自管（graceful/端口来自 app.conf httpport）
	log.Printf("HTTP 监听 :%d（beego）", config.AppData().HttpPort)
	web.Run()
}

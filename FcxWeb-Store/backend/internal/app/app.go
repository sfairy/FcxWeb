// Package app 负责 FcxWeb-Store 启动装配与路由注册。
package app

import (
	"log"
	"strings"

	"github.com/beego/beego/v2/server/web"
	bctx "github.com/beego/beego/v2/server/web/context"

	"fcxweb/store/internal/config"
	"fcxweb/store/internal/controllers"
	"fcxweb/store/internal/middleware"
	"fcxweb/store/internal/repository"
	"fcxweb/store/internal/service"
)

// Main 启动 FcxWeb-Store HTTP 服务。
func Main() {
	cfg := config.Load()
	repo, err := repository.Open(cfg.DatabasePath)
	if err != nil {
		log.Fatalf("[store] 打开数据库失败: %v", err)
	}
	svc, err := service.New(cfg, repo)
	if err != nil {
		log.Fatalf("[store] 初始化服务失败: %v", err)
	}
	controllers.Init(svc)

	web.BConfig.AppName = "fcxweb-store"
	web.BConfig.RunMode = "prod"
	web.BConfig.Listen.HTTPAddr = cfg.Host
	web.BConfig.Listen.HTTPPort = cfg.Port
	web.BConfig.CopyRequestBody = true
	web.BConfig.WebConfig.AutoRender = false
	web.BConfig.WebConfig.DirectoryIndex = false
	web.BConfig.WebConfig.StaticDir = map[string]string{}
	web.BConfig.EnableGzip = true
	web.BConfig.RecoverPanic = true

	if initialized, err := svc.HasAdmin(); err == nil && !initialized {
		log.Printf("[store] 系统尚未初始化。请访问 /setup 并使用一次性初始化令牌（STORE_SETUP_TOKEN）创建首个管理员: %s", cfg.SetupToken)
	}

	// 全局 CSRF / Origin 防护：仅对 /store/v1/* 与 /store-admin/v1/* 写请求生效。
	web.InsertFilter("/*", web.BeforeRouter, func(ctx *bctx.Context) {
		if ctx == nil || ctx.Request == nil || ctx.Request.URL == nil || controllers.Svc == nil {
			return
		}
		path := ctx.Request.URL.Path
		if !strings.HasPrefix(path, "/store/v1/") && !strings.HasPrefix(path, "/store-admin/v1/") {
			return
		}
		secure := middleware.IsSecureRequest(ctx.Request, controllers.Svc.Config.CookieSecure)
		middleware.ValidateCSRF(ctx, controllers.Svc.Config.CSRFCookieName, secure)
	})

	registerRoutes()
	log.Printf("[store] FcxWeb-Store 启动: http://%s:%d (data=%s, frontend=%s)",
		cfg.Host, cfg.Port, cfg.DataDir, cfg.FrontendDir)
	web.Run()
}

func registerRoutes() {
	web.Router("/healthz", &controllers.HealthController{}, "get:Healthz")

	// ---- 首次初始化（用户后台前缀） ----
	web.Router("/store/v1/setup/status", &controllers.SetupController{}, "get:Status")
	web.Router("/store/v1/setup/admin", &controllers.SetupController{}, "post:Admin")

	// ---- 用户后台：认证 ----
	web.Router("/store/v1/auth/login", &controllers.StoreAuthController{}, "post:Login")
	web.Router("/store/v1/auth/register", &controllers.StoreAuthController{}, "post:Register")
	web.Router("/store/v1/auth/logout", &controllers.StoreAuthController{}, "post:Logout")
	web.Router("/store/v1/auth/me", &controllers.StoreAuthController{}, "get:Me")
	web.Router("/store/v1/auth/change-password", &controllers.StoreAuthController{}, "post:ChangePassword")
	web.Router("/store/v1/auth/profile", &controllers.StoreAuthController{}, "patch:UpdateProfile;put:UpdateProfile")
	web.Router("/store/v1/auth/csrf", &controllers.StoreAuthController{}, "get:CSRF")

	// ---- 用户后台：授权码 ----
	web.Router("/store/v1/auth-codes", &controllers.StoreAuthCodeController{}, "get:List;post:Create")
	web.Router("/store/v1/auth-codes/:id", &controllers.StoreAuthCodeController{}, "put:Update;patch:Update;delete:Delete")
	web.Router("/store/v1/authcodes", &controllers.StoreAuthCodeController{}, "get:List;post:Create")
	web.Router("/store/v1/authcodes/:id", &controllers.StoreAuthCodeController{}, "put:Update;patch:Update;delete:Delete")

	// ---- 用户后台：OEM / license ----
	web.Router("/store/v1/company-license", &controllers.StoreLicenseController{}, "get:Get;put:Save;post:Save")
	web.Router("/store/v1/company-license/upload", &controllers.StoreLicenseController{}, "post:Upload")
	web.Router("/store/v1/license", &controllers.StoreLicenseController{}, "get:Get;put:Save;post:Save")
	web.Router("/store/v1/license/download", &controllers.StoreLicenseController{}, "get:Download")
	web.Router("/store/v1/company-license/download", &controllers.StoreLicenseController{}, "get:Download")
	web.Router("/store/v1/license/upload", &controllers.StoreLicenseController{}, "post:Upload")

	// ---- 管理员后台 ----
	web.Router("/store-admin/v1/overview", &controllers.AdminOverviewController{}, "get:Overview")

	web.Router("/store-admin/v1/accounts", &controllers.AdminAccountsController{}, "get:List;post:Create")
	web.Router("/store-admin/v1/accounts/:uuid", &controllers.AdminAccountsController{}, "patch:Update;put:Update;delete:Delete")
	web.Router("/store-admin/v1/accounts/:uuid/activate", &controllers.AdminAccountsController{}, "post:Activate")
	web.Router("/store-admin/v1/accounts/:uuid/deactivate", &controllers.AdminAccountsController{}, "post:Deactivate")
	web.Router("/store-admin/v1/accounts/:uuid/reset-password", &controllers.AdminAccountsController{}, "post:ResetPassword")

	web.Router("/store-admin/v1/auth-codes", &controllers.AdminAuthCodesController{}, "get:List;post:Create")
	web.Router("/store-admin/v1/auth-codes/:id", &controllers.AdminAuthCodesController{}, "patch:Update;put:Update;delete:Delete")
	web.Router("/store-admin/v1/authcodes", &controllers.AdminAuthCodesController{}, "get:List;post:Create")
	web.Router("/store-admin/v1/authcodes/:id", &controllers.AdminAuthCodesController{}, "patch:Update;put:Update;delete:Delete")

	web.Router("/store-admin/v1/company-licenses", &controllers.AdminCompanyLicensesController{}, "get:List")
	web.Router("/store-admin/v1/company-licenses/:user_uuid", &controllers.AdminCompanyLicensesController{}, "get:Get;put:Save;post:Save")
	web.Router("/store-admin/v1/company-licenses/:user_uuid/download", &controllers.AdminCompanyLicensesController{}, "get:Download")
	web.Router("/store-admin/v1/company-licenses/:user_uuid/upload", &controllers.AdminCompanyLicensesController{}, "post:Upload")

	web.Router("/store-admin/v1/audits", &controllers.AdminAuditsController{}, "get:List")
	web.Router("/store-admin/v1/settings", &controllers.AdminSettingsController{}, "get:Get;put:Update;patch:Update")

	// ---- 公开 license.lic 拉取：仅管理员手工发布后的只读文件，不再自动覆盖 ----
	web.Router("/static/company/license.lic", &controllers.PublicLicenseController{}, "get:StaticLicense")

	// ---- 旧扁平接口统一返回 410 Gone ----
	legacy := "get:Gone;post:Gone;put:Gone;delete:Gone;patch:Gone"
	// 旧认证页面路径仅保留浏览器 GET 迁移跳转，其余方法返回 410。
	web.Router("/login", &controllers.LegacyAuthPageController{}, "get:Login;post:Gone;put:Gone;delete:Gone;patch:Gone")
	web.Router("/register", &controllers.LegacyAuthPageController{}, "get:Register;post:Gone;put:Gone;delete:Gone;patch:Gone")
	for _, path := range []string{
		"/GetUserInfo",
		"/GetSystemAuthCode", "/AddSystemAuthCode", "/EditSystemAuthCode", "/DeleteSystemAuthCode",
		"/GetCompanyLicense", "/SaveCompanyLicense", "/UploadCompanyLicense",
		"/api/login", "/api/register", "/api/GetUserInfo",
		"/api/GetSystemAuthCode", "/api/AddSystemAuthCode", "/api/EditSystemAuthCode", "/api/DeleteSystemAuthCode",
		"/api/GetCompanyLicense", "/api/SaveCompanyLicense", "/api/UploadCompanyLicense",
	} {
		web.Router(path, &controllers.GoneController{}, legacy)
	}

	// ---------------- SPA 页面 ----------------
	web.Router("/", &controllers.PageController{}, "get:Index")
	web.Router("/setup", &controllers.PageController{}, "get:Index")
	web.Router("/profile", &controllers.PageController{}, "get:Index")
	web.Router("/authcode", &controllers.PageController{}, "get:Index")
	web.Router("/admin", &controllers.PageController{}, "get:Index")
	web.Router("/admin/*", &controllers.PageController{}, "get:Index")
	web.Router("/*", &controllers.PageController{}, "get:Index")
}

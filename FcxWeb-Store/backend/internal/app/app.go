// Package app 负责 FcxWeb-Store 启动装配与路由注册。
package app

import (
	"log"

	"github.com/beego/beego/v2/server/web"

	"fcxweb/store/internal/config"
	"fcxweb/store/internal/controllers"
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

	registerRoutes()
	log.Printf("[store] FcxWeb-Store 启动: http://%s:%d (data=%s, frontend=%s)",
		cfg.Host, cfg.Port, cfg.DataDir, cfg.FrontendDir)
	web.Run()
}

func registerRoutes() {
	web.Router("/healthz", &controllers.HealthController{}, "get:Healthz")
	web.Router("/login", &controllers.AuthController{}, "post:Login")
	web.Router("/register", &controllers.AuthController{}, "post:Register")
	web.Router("/GetUserInfo", &controllers.AuthController{}, "get:GetUserInfo;post:GetUserInfo")

	web.Router("/GetSystemAuthCode", &controllers.AuthCodeController{}, "get:GetSystemAuthCode;post:GetSystemAuthCode")
	web.Router("/AddSystemAuthCode", &controllers.AuthCodeController{}, "post:AddSystemAuthCode")
	web.Router("/EditSystemAuthCode", &controllers.AuthCodeController{}, "post:EditSystemAuthCode")
	web.Router("/DeleteSystemAuthCode", &controllers.AuthCodeController{}, "post:DeleteSystemAuthCode")

	web.Router("/GetCompanyLicense", &controllers.LicenseController{}, "get:GetCompanyLicense;post:GetCompanyLicense")
	web.Router("/SaveCompanyLicense", &controllers.LicenseController{}, "post:SaveCompanyLicense")
	web.Router("/UploadCompanyLicense", &controllers.LicenseController{}, "post:UploadCompanyLicense")
	web.Router("/static/company/license.lic", &controllers.LicenseController{}, "get:StaticLicense")

	web.Router("/", &controllers.PageController{}, "get:Index")
	web.Router("/*", &controllers.PageController{}, "get:Index")
}

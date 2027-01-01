// Package controllers —— 路由动作统一分发入口。
//
// 具体领域处理器位于 controllers/dispatch/handlers，请求解析/响应契约与
// 分发表位于 controllers/dispatch；本文件仅保留控制器层的兼容入口。
package controllers

import (
	"github.com/beego/beego/v2/server/web"

	"fcxweb/backend/internal/controllers/dispatch"
	_ "fcxweb/backend/internal/controllers/dispatch/handlers"
)

// dispatchControllerAction 由各控制器动作方法调用，集中执行真实业务逻辑。
func dispatchControllerAction(currentController *web.Controller, controller, action string) {
	dispatch.Dispatch(currentController, controller, action, legacyResponseTemplates)
}

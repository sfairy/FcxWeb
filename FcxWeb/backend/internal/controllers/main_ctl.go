package controllers

// MainController.Index 对应 ELF routers.init.0 注册的根路由 "/"（Main 控制器）。
func (MainController *MainController) Index() {
	MainController.Data["json"] = map[string]interface{}{"code": 1000, "msg": "ok"}
	MainController.ServeJSON()
}

// Package controllers —— 按领域拆分的控制器路由绑定。
package controllers

import (
	"github.com/beego/beego/v2/server/web"
)

type ProjectController struct {
	web.Controller
}

func (ProjectController *ProjectController) ExportProject() {
	dispatchControllerAction(&ProjectController.Controller, "Project", "ExportProject")
}

func (ProjectController *ProjectController) ImportProject() {
	dispatchControllerAction(&ProjectController.Controller, "Project", "ImportProject")
}

func (ProjectController *ProjectController) ProjectAdd() {
	dispatchControllerAction(&ProjectController.Controller, "Project", "ProjectAdd")
}

func (ProjectController *ProjectController) ProjectDel() {
	dispatchControllerAction(&ProjectController.Controller, "Project", "ProjectDel")
}

func (ProjectController *ProjectController) ProjectEdit() {
	dispatchControllerAction(&ProjectController.Controller, "Project", "ProjectEdit")
}

func (ProjectController *ProjectController) ProjectList() {
	dispatchControllerAction(&ProjectController.Controller, "Project", "ProjectList")
}

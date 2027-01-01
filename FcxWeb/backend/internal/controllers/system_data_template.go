package controllers

import "github.com/beego/beego/v2/server/web"

type SystemDataTempleteController struct {
	web.Controller
}

func (SystemDataTempleteController *SystemDataTempleteController) AddSystemDataTemplete() {
	dispatchControllerAction(&SystemDataTempleteController.Controller, "SystemDataTemplete", "AddSystemDataTemplete")
}

func (SystemDataTempleteController *SystemDataTempleteController) DelSystemDataTemplete() {
	dispatchControllerAction(&SystemDataTempleteController.Controller, "SystemDataTemplete", "DelSystemDataTemplete")
}

func (SystemDataTempleteController *SystemDataTempleteController) EditSystemDataTemplete() {
	dispatchControllerAction(&SystemDataTempleteController.Controller, "SystemDataTemplete", "EditSystemDataTemplete")
}

func (SystemDataTempleteController *SystemDataTempleteController) GetSystemDataTemplete() {
	dispatchControllerAction(&SystemDataTempleteController.Controller, "SystemDataTemplete", "GetSystemDataTemplete")
}

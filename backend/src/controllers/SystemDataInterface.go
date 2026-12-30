package controllers

import "github.com/beego/beego/v2/server/web"

type SystemDataInterfaceController struct {
	web.Controller
}

func (SystemDataInterfaceController *SystemDataInterfaceController) AddSystemDataInterface() {
	dispatchControllerAction(&SystemDataInterfaceController.Controller, "SystemDataInterface", "AddSystemDataInterface")
}

func (SystemDataInterfaceController *SystemDataInterfaceController) DelSystemDataInterface() {
	dispatchControllerAction(&SystemDataInterfaceController.Controller, "SystemDataInterface", "DelSystemDataInterface")
}

func (SystemDataInterfaceController *SystemDataInterfaceController) EditSystemDataInterface() {
	dispatchControllerAction(&SystemDataInterfaceController.Controller, "SystemDataInterface", "EditSystemDataInterface")
}

func (SystemDataInterfaceController *SystemDataInterfaceController) GetSystemDataInterfaceList() {
	dispatchControllerAction(&SystemDataInterfaceController.Controller, "SystemDataInterface", "GetSystemDataInterfaceList")
}

func (SystemDataInterfaceController *SystemDataInterfaceController) SystemExecSQLQuery() {
	dispatchControllerAction(&SystemDataInterfaceController.Controller, "SystemDataInterface", "SystemExecSQLQuery")
}

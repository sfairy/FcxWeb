package controllers

import "github.com/beego/beego/v2/server/web"

type VirtualDeviceController struct {
	web.Controller
}

func (VirtualDeviceController *VirtualDeviceController) AddVirtualDeviceData() {
	dispatchControllerAction(&VirtualDeviceController.Controller, "VirtualDevice", "AddVirtualDeviceData")
}

func (VirtualDeviceController *VirtualDeviceController) AddVirtualDeviceModel() {
	dispatchControllerAction(&VirtualDeviceController.Controller, "VirtualDevice", "AddVirtualDeviceModel")
}

func (VirtualDeviceController *VirtualDeviceController) DelVirtualDeviceData() {
	dispatchControllerAction(&VirtualDeviceController.Controller, "VirtualDevice", "DelVirtualDeviceData")
}

func (VirtualDeviceController *VirtualDeviceController) DelVirtualDeviceModel() {
	dispatchControllerAction(&VirtualDeviceController.Controller, "VirtualDevice", "DelVirtualDeviceModel")
}

func (VirtualDeviceController *VirtualDeviceController) EditVirtualDeviceData() {
	dispatchControllerAction(&VirtualDeviceController.Controller, "VirtualDevice", "EditVirtualDeviceData")
}

func (VirtualDeviceController *VirtualDeviceController) EditVirtualDeviceModel() {
	dispatchControllerAction(&VirtualDeviceController.Controller, "VirtualDevice", "EditVirtualDeviceModel")
}

func (VirtualDeviceController *VirtualDeviceController) VirtualDeviceDataList() {
	dispatchControllerAction(&VirtualDeviceController.Controller, "VirtualDevice", "VirtualDeviceDataList")
}

func (VirtualDeviceController *VirtualDeviceController) VirtualDeviceModelList() {
	dispatchControllerAction(&VirtualDeviceController.Controller, "VirtualDevice", "VirtualDeviceModelList")
}

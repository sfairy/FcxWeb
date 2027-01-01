// Package controllers —— 按领域拆分的控制器路由绑定。
package controllers

import (
	"github.com/beego/beego/v2/server/web"
)

type DisplayModelController struct {
	web.Controller
}

func (DisplayModelController *DisplayModelController) DiscoverRuntimeDevices() {
	dispatchControllerAction(&DisplayModelController.Controller, "DisplayModel", "DiscoverRuntimeDevices")
}

func (DisplayModelController *DisplayModelController) DisplayImageUpload() {
	dispatchControllerAction(&DisplayModelController.Controller, "DisplayModel", "DisplayImageUpload")
}

func (DisplayModelController *DisplayModelController) DisplayTempleteGet() {
	dispatchControllerAction(&DisplayModelController.Controller, "DisplayModel", "DisplayTempleteGet")
}

func (DisplayModelController *DisplayModelController) DisplayTempleteList() {
	dispatchControllerAction(&DisplayModelController.Controller, "DisplayModel", "DisplayTempleteList")
}

func (DisplayModelController *DisplayModelController) DownloadToRuntime() {
	dispatchControllerAction(&DisplayModelController.Controller, "DisplayModel", "DownloadToRuntime")
}

func (DisplayModelController *DisplayModelController) GetModelUsers() {
	dispatchControllerAction(&DisplayModelController.Controller, "DisplayModel", "GetModelUsers")
}

func (DisplayModelController *DisplayModelController) GetUserModelList() {
	dispatchControllerAction(&DisplayModelController.Controller, "DisplayModel", "GetUserModelList")
}

func (DisplayModelController *DisplayModelController) ModelAdd() {
	dispatchControllerAction(&DisplayModelController.Controller, "DisplayModel", "ModelAdd")
}

func (DisplayModelController *DisplayModelController) ModelAddUser() {
	dispatchControllerAction(&DisplayModelController.Controller, "DisplayModel", "ModelAddUser")
}

func (DisplayModelController *DisplayModelController) ModelDel() {
	dispatchControllerAction(&DisplayModelController.Controller, "DisplayModel", "ModelDel")
}

func (DisplayModelController *DisplayModelController) ModelDelUser() {
	dispatchControllerAction(&DisplayModelController.Controller, "DisplayModel", "ModelDelUser")
}

func (DisplayModelController *DisplayModelController) ModelEdit() {
	dispatchControllerAction(&DisplayModelController.Controller, "DisplayModel", "ModelEdit")
}

func (DisplayModelController *DisplayModelController) ModelGet() {
	dispatchControllerAction(&DisplayModelController.Controller, "DisplayModel", "ModelGet")
}

func (DisplayModelController *DisplayModelController) ModelGetLoginPage() {
	dispatchControllerAction(&DisplayModelController.Controller, "DisplayModel", "ModelGetLoginPage")
}

func (DisplayModelController *DisplayModelController) ModelLayerCopy() {
	dispatchControllerAction(&DisplayModelController.Controller, "DisplayModel", "ModelLayerCopy")
}

func (DisplayModelController *DisplayModelController) ModelLayerGet() {
	dispatchControllerAction(&DisplayModelController.Controller, "DisplayModel", "ModelLayerGet")
}

func (DisplayModelController *DisplayModelController) ModelLayerGetByToken() {
	dispatchControllerAction(&DisplayModelController.Controller, "DisplayModel", "ModelLayerGetByToken")
}

func (DisplayModelController *DisplayModelController) ModelLayerPagerGet() {
	dispatchControllerAction(&DisplayModelController.Controller, "DisplayModel", "ModelLayerPagerGet")
}

func (DisplayModelController *DisplayModelController) ModelLayerSave() {
	dispatchControllerAction(&DisplayModelController.Controller, "DisplayModel", "ModelLayerSave")
}

func (DisplayModelController *DisplayModelController) ModelList() {
	dispatchControllerAction(&DisplayModelController.Controller, "DisplayModel", "ModelList")
}

func (DisplayModelController *DisplayModelController) ModelPageAdd() {
	dispatchControllerAction(&DisplayModelController.Controller, "DisplayModel", "ModelPageAdd")
}

func (DisplayModelController *DisplayModelController) ModelPageDel() {
	dispatchControllerAction(&DisplayModelController.Controller, "DisplayModel", "ModelPageDel")
}

func (DisplayModelController *DisplayModelController) ModelPageEdit() {
	dispatchControllerAction(&DisplayModelController.Controller, "DisplayModel", "ModelPageEdit")
}

func (DisplayModelController *DisplayModelController) ModelPageSetHome() {
	dispatchControllerAction(&DisplayModelController.Controller, "DisplayModel", "ModelPageSetHome")
}

func (DisplayModelController *DisplayModelController) ModelPageSort() {
	dispatchControllerAction(&DisplayModelController.Controller, "DisplayModel", "ModelPageSort")
}

type WebComponentController struct {
	web.Controller
}

func (WebComponentController *WebComponentController) Asset() {
	dispatchControllerAction(&WebComponentController.Controller, "WebComponent", "Asset")
}

func (WebComponentController *WebComponentController) List() {
	dispatchControllerAction(&WebComponentController.Controller, "WebComponent", "List")
}

func (WebComponentController *WebComponentController) Upload() {
	dispatchControllerAction(&WebComponentController.Controller, "WebComponent", "Upload")
}

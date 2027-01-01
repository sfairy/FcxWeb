// Package controllers —— 按领域拆分的控制器路由绑定。
package controllers

import (
	"github.com/beego/beego/v2/server/web"
)

type COMLIController struct {
	web.Controller
}

func (COMLIController *COMLIController) AddCOMLIData() {
	dispatchControllerAction(&COMLIController.Controller, "COMLI", "AddCOMLIData")
}

func (COMLIController *COMLIController) AddCOMLIModel() {
	dispatchControllerAction(&COMLIController.Controller, "COMLI", "AddCOMLIModel")
}

func (COMLIController *COMLIController) COMLIDataList() {
	dispatchControllerAction(&COMLIController.Controller, "COMLI", "COMLIDataList")
}

func (COMLIController *COMLIController) COMLIModelList() {
	dispatchControllerAction(&COMLIController.Controller, "COMLI", "COMLIModelList")
}

func (COMLIController *COMLIController) DelCOMLIData() {
	dispatchControllerAction(&COMLIController.Controller, "COMLI", "DelCOMLIData")
}

func (COMLIController *COMLIController) DelCOMLIModel() {
	dispatchControllerAction(&COMLIController.Controller, "COMLI", "DelCOMLIModel")
}

func (COMLIController *COMLIController) EditCOMLIData() {
	dispatchControllerAction(&COMLIController.Controller, "COMLI", "EditCOMLIData")
}

func (COMLIController *COMLIController) EditCOMLIModel() {
	dispatchControllerAction(&COMLIController.Controller, "COMLI", "EditCOMLIModel")
}

type DeviceLibraryController struct {
	web.Controller
}

func (DeviceLibraryController *DeviceLibraryController) AddDeviceOrZone() {
	dispatchControllerAction(&DeviceLibraryController.Controller, "DeviceLibrary", "AddDeviceOrZone")
}

func (DeviceLibraryController *DeviceLibraryController) CopyDevice() {
	dispatchControllerAction(&DeviceLibraryController.Controller, "DeviceLibrary", "CopyDevice")
}

func (DeviceLibraryController *DeviceLibraryController) DelAllDevice() {
	dispatchControllerAction(&DeviceLibraryController.Controller, "DeviceLibrary", "DelAllDevice")
}

func (DeviceLibraryController *DeviceLibraryController) DelDeviceOrZone() {
	dispatchControllerAction(&DeviceLibraryController.Controller, "DeviceLibrary", "DelDeviceOrZone")
}

func (DeviceLibraryController *DeviceLibraryController) EditDeviceOrZone() {
	dispatchControllerAction(&DeviceLibraryController.Controller, "DeviceLibrary", "EditDeviceOrZone")
}

func (DeviceLibraryController *DeviceLibraryController) GetDataModelData() {
	dispatchControllerAction(&DeviceLibraryController.Controller, "DeviceLibrary", "GetDataModelData")
}

func (DeviceLibraryController *DeviceLibraryController) GetDeviceModelDataList() {
	dispatchControllerAction(&DeviceLibraryController.Controller, "DeviceLibrary", "GetDeviceModelDataList")
}

func (DeviceLibraryController *DeviceLibraryController) GetRealData() {
	dispatchControllerAction(&DeviceLibraryController.Controller, "DeviceLibrary", "GetRealData")
}

func (DeviceLibraryController *DeviceLibraryController) GetRealDataByName() {
	dispatchControllerAction(&DeviceLibraryController.Controller, "DeviceLibrary", "GetRealDataByName")
}

func (DeviceLibraryController *DeviceLibraryController) GetRealDataByUuid() {
	dispatchControllerAction(&DeviceLibraryController.Controller, "DeviceLibrary", "GetRealDataByUuid")
}

func (DeviceLibraryController *DeviceLibraryController) GetSupportDeviceType() {
	dispatchControllerAction(&DeviceLibraryController.Controller, "DeviceLibrary", "GetSupportDeviceType")
}

func (DeviceLibraryController *DeviceLibraryController) MonitorTree() {
	dispatchControllerAction(&DeviceLibraryController.Controller, "DeviceLibrary", "MonitorTree")
}

func (DeviceLibraryController *DeviceLibraryController) Ping() {
	dispatchControllerAction(&DeviceLibraryController.Controller, "DeviceLibrary", "Ping")
}

func (DeviceLibraryController *DeviceLibraryController) SetDeviceStartOrStop() {
	dispatchControllerAction(&DeviceLibraryController.Controller, "DeviceLibrary", "SetDeviceStartOrStop")
}

func (DeviceLibraryController *DeviceLibraryController) SetRealData() {
	dispatchControllerAction(&DeviceLibraryController.Controller, "DeviceLibrary", "SetRealData")
}

type DeviceRestFulController struct {
	web.Controller
}

func (DeviceRestFulController *DeviceRestFulController) AddRESTFulData() {
	dispatchControllerAction(&DeviceRestFulController.Controller, "DeviceRestFul", "AddRESTFulData")
}

func (DeviceRestFulController *DeviceRestFulController) AddRESTFulModel() {
	dispatchControllerAction(&DeviceRestFulController.Controller, "DeviceRestFul", "AddRESTFulModel")
}

func (DeviceRestFulController *DeviceRestFulController) DelRESTFulData() {
	dispatchControllerAction(&DeviceRestFulController.Controller, "DeviceRestFul", "DelRESTFulData")
}

func (DeviceRestFulController *DeviceRestFulController) DelRESTFulModel() {
	dispatchControllerAction(&DeviceRestFulController.Controller, "DeviceRestFul", "DelRESTFulModel")
}

func (DeviceRestFulController *DeviceRestFulController) EditRESTFulData() {
	dispatchControllerAction(&DeviceRestFulController.Controller, "DeviceRestFul", "EditRESTFulData")
}

func (DeviceRestFulController *DeviceRestFulController) EditRESTFulModel() {
	dispatchControllerAction(&DeviceRestFulController.Controller, "DeviceRestFul", "EditRESTFulModel")
}

func (DeviceRestFulController *DeviceRestFulController) PushDeviceData() {
	dispatchControllerAction(&DeviceRestFulController.Controller, "DeviceRestFul", "PushDeviceData")
}

func (DeviceRestFulController *DeviceRestFulController) RESTFulDataList() {
	dispatchControllerAction(&DeviceRestFulController.Controller, "DeviceRestFul", "RESTFulDataList")
}

func (DeviceRestFulController *DeviceRestFulController) RESTFulModelList() {
	dispatchControllerAction(&DeviceRestFulController.Controller, "DeviceRestFul", "RESTFulModelList")
}

type EthernetIPController struct {
	web.Controller
}

func (EthernetIPController *EthernetIPController) AddEthernetIPData() {
	dispatchControllerAction(&EthernetIPController.Controller, "EthernetIP", "AddEthernetIPData")
}

func (EthernetIPController *EthernetIPController) AddEthernetIPModel() {
	dispatchControllerAction(&EthernetIPController.Controller, "EthernetIP", "AddEthernetIPModel")
}

func (EthernetIPController *EthernetIPController) DelEthernetIPData() {
	dispatchControllerAction(&EthernetIPController.Controller, "EthernetIP", "DelEthernetIPData")
}

func (EthernetIPController *EthernetIPController) DelEthernetIPModel() {
	dispatchControllerAction(&EthernetIPController.Controller, "EthernetIP", "DelEthernetIPModel")
}

func (EthernetIPController *EthernetIPController) EditEthernetIPData() {
	dispatchControllerAction(&EthernetIPController.Controller, "EthernetIP", "EditEthernetIPData")
}

func (EthernetIPController *EthernetIPController) EditEthernetIPModel() {
	dispatchControllerAction(&EthernetIPController.Controller, "EthernetIP", "EditEthernetIPModel")
}

func (EthernetIPController *EthernetIPController) EthernetIPDataList() {
	dispatchControllerAction(&EthernetIPController.Controller, "EthernetIP", "EthernetIPDataList")
}

func (EthernetIPController *EthernetIPController) EthernetIPModelList() {
	dispatchControllerAction(&EthernetIPController.Controller, "EthernetIP", "EthernetIPModelList")
}

type FinsController struct {
	web.Controller
}

func (FinsController *FinsController) AddFinsData() {
	dispatchControllerAction(&FinsController.Controller, "Fins", "AddFinsData")
}

func (FinsController *FinsController) AddFinsModel() {
	dispatchControllerAction(&FinsController.Controller, "Fins", "AddFinsModel")
}

func (FinsController *FinsController) DelFinsData() {
	dispatchControllerAction(&FinsController.Controller, "Fins", "DelFinsData")
}

func (FinsController *FinsController) DelFinsModel() {
	dispatchControllerAction(&FinsController.Controller, "Fins", "DelFinsModel")
}

func (FinsController *FinsController) EditFinsData() {
	dispatchControllerAction(&FinsController.Controller, "Fins", "EditFinsData")
}

func (FinsController *FinsController) EditFinsModel() {
	dispatchControllerAction(&FinsController.Controller, "Fins", "EditFinsModel")
}

func (FinsController *FinsController) FinsDataList() {
	dispatchControllerAction(&FinsController.Controller, "Fins", "FinsDataList")
}

func (FinsController *FinsController) FinsModelList() {
	dispatchControllerAction(&FinsController.Controller, "Fins", "FinsModelList")
}

func (FinsController *FinsController) ImportFinsData() {
	dispatchControllerAction(&FinsController.Controller, "Fins", "ImportFinsData")
}

type SL651Controller struct {
	web.Controller
}

func (SL651Controller *SL651Controller) AddSL651Data() {
	dispatchControllerAction(&SL651Controller.Controller, "SL651", "AddSL651Data")
}

func (SL651Controller *SL651Controller) AddSL651Model() {
	dispatchControllerAction(&SL651Controller.Controller, "SL651", "AddSL651Model")
}

func (SL651Controller *SL651Controller) DelSL651Data() {
	dispatchControllerAction(&SL651Controller.Controller, "SL651", "DelSL651Data")
}

func (SL651Controller *SL651Controller) DelSL651Model() {
	dispatchControllerAction(&SL651Controller.Controller, "SL651", "DelSL651Model")
}

func (SL651Controller *SL651Controller) EditSL651Data() {
	dispatchControllerAction(&SL651Controller.Controller, "SL651", "EditSL651Data")
}

func (SL651Controller *SL651Controller) EditSL651Model() {
	dispatchControllerAction(&SL651Controller.Controller, "SL651", "EditSL651Model")
}

func (SL651Controller *SL651Controller) SL651DataList() {
	dispatchControllerAction(&SL651Controller.Controller, "SL651", "SL651DataList")
}

func (SL651Controller *SL651Controller) SL651ModelList() {
	dispatchControllerAction(&SL651Controller.Controller, "SL651", "SL651ModelList")
}

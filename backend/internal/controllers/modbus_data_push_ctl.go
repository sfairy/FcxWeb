// Package controllers —— ISMServer 逆向还原。
// 依据: legacy/analysis/symbols.json（pclntab 符号）、legacy/analysis/schema.sql（ism.db）
package controllers

import (
	"encoding/json"
	"fcxweb/backend/internal/service"
	"path/filepath"
	"strings"
	"time"

	"fcxweb/backend/internal/config"
	"fcxweb/backend/internal/middleware"
	"fcxweb/backend/internal/models"

	"github.com/beego/beego/v2/server/web"
)

type ModbusDeviceModelController struct {
	web.Controller
}

type ModbusTcpDataPushController struct {
	web.Controller
}

// ModelDataAdd 新增 ModbusTcp 数据上送点位
func (modbusTcpDataPushController *ModbusTcpDataPushController) ModelDataAdd() {
	var modbusTcpDataPushModel models.ModbusTcpDataPushModel
	if err := json.Unmarshal(modbusTcpDataPushController.Ctx.Input.RequestBody, &modbusTcpDataPushModel); err != nil {
		modbusTcpDataPushController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		modbusTcpDataPushController.ServeJSON()
		return
	}
	modbusTcpDataPushModel.ID = 0
	if err := service.CreateRecord(&modbusTcpDataPushModel); err != nil {
		modbusTcpDataPushController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		modbusTcpDataPushController.ServeJSON()
		return
	}
	modbusTcpDataPushController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": modbusTcpDataPushModel}
	modbusTcpDataPushController.ServeJSON()
}

// ModelDataDel 删除 ModbusTcp 数据上送点位
func (modbusTcpDataPushController *ModbusTcpDataPushController) ModelDataDel() {
	modelID := modbusTcpDataPushController.GetString("id")
	if modelID == "" {
		modbusTcpDataPushController.Data["json"] = map[string]interface{}{"code": 1, "msg": "id required"}
		modbusTcpDataPushController.ServeJSON()
		return
	}
	delValue, err := service.FindModbusTcpDataPushModelByID(modelID)
	if err != nil {
		modbusTcpDataPushController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		modbusTcpDataPushController.ServeJSON()
		return
	}
	if err := service.DeleteRecord(delValue); err != nil {
		modbusTcpDataPushController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		modbusTcpDataPushController.ServeJSON()
		return
	}
	modbusTcpDataPushController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	modbusTcpDataPushController.ServeJSON()
}

// ModelDataEdit 编辑 ModbusTcp 数据上送点位
func (modbusTcpDataPushController *ModbusTcpDataPushController) ModelDataEdit() {
	var modbusTcpDataPushModel models.ModbusTcpDataPushModel
	if err := json.Unmarshal(modbusTcpDataPushController.Ctx.Input.RequestBody, &modbusTcpDataPushModel); err != nil {
		modbusTcpDataPushController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		modbusTcpDataPushController.ServeJSON()
		return
	}
	old, err := service.FindModbusTcpDataPushModelByID(modbusTcpDataPushController.GetString("id"))
	if err != nil {
		modbusTcpDataPushController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		modbusTcpDataPushController.ServeJSON()
		return
	}
	modbusTcpDataPushModel.ID = old.ID
	if err := service.UpdateRecord(&modbusTcpDataPushModel); err != nil {
		modbusTcpDataPushController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		modbusTcpDataPushController.ServeJSON()
		return
	}
	modbusTcpDataPushController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	modbusTcpDataPushController.ServeJSON()
}

// ModelDataList 分页查询 ModbusTcp 数据上送点位列表
func (modbusTcpDataPushController *ModbusTcpDataPushController) ModelDataList() {
	page, _ := modbusTcpDataPushController.GetInt("page", 1)
	size, _ := modbusTcpDataPushController.GetInt("size", 20)
	filters := map[string]interface{}{}
	if textValue := modbusTcpDataPushController.GetString("name"); textValue != "" {
		filters["name"] = "~" + textValue
	}
	if currentTextValue := modbusTcpDataPushController.GetString("uuid"); currentTextValue != "" {
		filters["uuid"] = currentTextValue
	}
	if previousTextValue := modbusTcpDataPushController.GetString("muid"); previousTextValue != "" {
		filters["muid"] = previousTextValue
	}
	modelList, total, err := service.ListModbusTcpDataPushModel(page, size, filters)
	if err != nil {
		modbusTcpDataPushController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		modbusTcpDataPushController.ServeJSON()
		return
	}
	modbusTcpDataPushController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": modelList, "total": total}
	modbusTcpDataPushController.ServeJSON()
}

// UpdateModbusTcpDataModel 更新 ModbusTcp 数据上送模型（批量全量替换）
func (modbusTcpDataPushController *ModbusTcpDataPushController) UpdateModbusTcpDataModel() {
	var modbusTcpDataPushModelList []*models.ModbusTcpDataPushModel
	if err := json.Unmarshal(modbusTcpDataPushController.Ctx.Input.RequestBody, &modbusTcpDataPushModelList); err != nil {
		modbusTcpDataPushController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		modbusTcpDataPushController.ServeJSON()
		return
	}
	for i := range modbusTcpDataPushModelList {
		if err := service.UpdateRecord(&modbusTcpDataPushModelList[i]); err != nil {
			modbusTcpDataPushController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
			modbusTcpDataPushController.ServeJSON()
			return
		}
	}
	modbusTcpDataPushController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	modbusTcpDataPushController.ServeJSON()
}

type AlarmController struct {
	web.Controller
}

func (AlarmController *AlarmController) AlarmOpt() {
	dispatchControllerAction(&AlarmController.Controller, "Alarm", "AlarmOpt")
}

func (AlarmController *AlarmController) AlarmTriggerAdd() {
	dispatchControllerAction(&AlarmController.Controller, "Alarm", "AlarmTriggerAdd")
}

func (AlarmController *AlarmController) AlarmTriggerDel() {
	dispatchControllerAction(&AlarmController.Controller, "Alarm", "AlarmTriggerDel")
}

func (AlarmController *AlarmController) AlarmTriggerEdit() {
	dispatchControllerAction(&AlarmController.Controller, "Alarm", "AlarmTriggerEdit")
}

func (AlarmController *AlarmController) GetAlarmTriggerList() {
	dispatchControllerAction(&AlarmController.Controller, "Alarm", "GetAlarmTriggerList")
}

func (AlarmController *AlarmController) GetCurrentAlarmList() {
	dispatchControllerAction(&AlarmController.Controller, "Alarm", "GetCurrentAlarmList")
}

func (AlarmController *AlarmController) GetCurrentShieldAlarmList() {
	dispatchControllerAction(&AlarmController.Controller, "Alarm", "GetCurrentShieldAlarmList")
}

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

type DataRecipeController struct {
	web.Controller
}

func (DataRecipeController *DataRecipeController) Approvals() {
	dispatchControllerAction(&DataRecipeController.Controller, "DataRecipe", "Approvals")
}

func (DataRecipeController *DataRecipeController) Approve() {
	dispatchControllerAction(&DataRecipeController.Controller, "DataRecipe", "Approve")
}

func (DataRecipeController *DataRecipeController) Create() {
	dispatchControllerAction(&DataRecipeController.Controller, "DataRecipe", "Create")
}

func (DataRecipeController *DataRecipeController) CreateSchedule() {
	dispatchControllerAction(&DataRecipeController.Controller, "DataRecipe", "CreateSchedule")
}

func (DataRecipeController *DataRecipeController) DeleteSchedule() {
	dispatchControllerAction(&DataRecipeController.Controller, "DataRecipe", "DeleteSchedule")
}

func (DataRecipeController *DataRecipeController) Execute() {
	dispatchControllerAction(&DataRecipeController.Controller, "DataRecipe", "Execute")
}

func (DataRecipeController *DataRecipeController) ExecuteByNo() {
	dispatchControllerAction(&DataRecipeController.Controller, "DataRecipe", "ExecuteByNo")
}

func (DataRecipeController *DataRecipeController) Executions() {
	dispatchControllerAction(&DataRecipeController.Controller, "DataRecipe", "Executions")
}

func (DataRecipeController *DataRecipeController) ExportExcel() {
	dispatchControllerAction(&DataRecipeController.Controller, "DataRecipe", "ExportExcel")
}

func (DataRecipeController *DataRecipeController) GetCurrentRuntime() {
	dispatchControllerAction(&DataRecipeController.Controller, "DataRecipe", "GetCurrentRuntime")
}

func (DataRecipeController *DataRecipeController) GetExecution() {
	dispatchControllerAction(&DataRecipeController.Controller, "DataRecipe", "GetExecution")
}

func (DataRecipeController *DataRecipeController) GetVersion() {
	dispatchControllerAction(&DataRecipeController.Controller, "DataRecipe", "GetVersion")
}

func (DataRecipeController *DataRecipeController) ImportExcel() {
	dispatchControllerAction(&DataRecipeController.Controller, "DataRecipe", "ImportExcel")
}

func (DataRecipeController *DataRecipeController) List() {
	dispatchControllerAction(&DataRecipeController.Controller, "DataRecipe", "List")
}

func (DataRecipeController *DataRecipeController) OpenAPI() {
	dispatchControllerAction(&DataRecipeController.Controller, "DataRecipe", "OpenAPI")
}

func (DataRecipeController *DataRecipeController) Publish() {
	dispatchControllerAction(&DataRecipeController.Controller, "DataRecipe", "Publish")
}

func (DataRecipeController *DataRecipeController) Rollback() {
	dispatchControllerAction(&DataRecipeController.Controller, "DataRecipe", "Rollback")
}

func (DataRecipeController *DataRecipeController) Save() {
	dispatchControllerAction(&DataRecipeController.Controller, "DataRecipe", "Save")
}

func (DataRecipeController *DataRecipeController) Schedules() {
	dispatchControllerAction(&DataRecipeController.Controller, "DataRecipe", "Schedules")
}

func (DataRecipeController *DataRecipeController) SetCurrentRuntime() {
	dispatchControllerAction(&DataRecipeController.Controller, "DataRecipe", "SetCurrentRuntime")
}

func (DataRecipeController *DataRecipeController) Template() {
	dispatchControllerAction(&DataRecipeController.Controller, "DataRecipe", "Template")
}

func (DataRecipeController *DataRecipeController) UpdateSchedule() {
	dispatchControllerAction(&DataRecipeController.Controller, "DataRecipe", "UpdateSchedule")
}

func (DataRecipeController *DataRecipeController) VerifyChain() {
	dispatchControllerAction(&DataRecipeController.Controller, "DataRecipe", "VerifyChain")
}

func (DataRecipeController *DataRecipeController) Versions() {
	dispatchControllerAction(&DataRecipeController.Controller, "DataRecipe", "Versions")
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

type FlowController struct {
	web.Controller
}

func (FlowController *FlowController) Components() {
	dispatchControllerAction(&FlowController.Controller, "Flow", "Components")
}

func (FlowController *FlowController) Disable() {
	dispatchControllerAction(&FlowController.Controller, "Flow", "Disable")
}

func (FlowController *FlowController) List() {
	dispatchControllerAction(&FlowController.Controller, "Flow", "List")
}

func (FlowController *FlowController) Publish() {
	dispatchControllerAction(&FlowController.Controller, "Flow", "Publish")
}

func (FlowController *FlowController) Save() {
	dispatchControllerAction(&FlowController.Controller, "Flow", "Save")
}

func (FlowController *FlowController) Trigger() {
	dispatchControllerAction(&FlowController.Controller, "Flow", "Trigger")
}

func (FlowController *FlowController) Validate() {
	dispatchControllerAction(&FlowController.Controller, "Flow", "Validate")
}

type ISMJournal struct {
	web.Controller
}

func (ISMJournal *ISMJournal) GetJournalList() {
	dispatchControllerAction(&ISMJournal.Controller, "ISMJournal", "GetJournalList")
}

func (ISMJournal *ISMJournal) GetRuntimeLogConfig() {
	dispatchControllerAction(&ISMJournal.Controller, "ISMJournal", "GetRuntimeLogConfig")
}

func (ISMJournal *ISMJournal) GetRuntimeLogEvents() {
	dispatchControllerAction(&ISMJournal.Controller, "ISMJournal", "GetRuntimeLogEvents")
}

func (ISMJournal *ISMJournal) GetRuntimeLogModules() {
	dispatchControllerAction(&ISMJournal.Controller, "ISMJournal", "GetRuntimeLogModules")
}

func (ISMJournal *ISMJournal) SaveRuntimeLogConfig() {
	dispatchControllerAction(&ISMJournal.Controller, "ISMJournal", "SaveRuntimeLogConfig")
}

type ISMScriptController struct {
	web.Controller
}

func (ISMScriptController *ISMScriptController) AddScript() {
	dispatchControllerAction(&ISMScriptController.Controller, "ISMScript", "AddScript")
}

func (ISMScriptController *ISMScriptController) CheckScript() {
	dispatchControllerAction(&ISMScriptController.Controller, "ISMScript", "CheckScript")
}

func (ISMScriptController *ISMScriptController) DelScript() {
	dispatchControllerAction(&ISMScriptController.Controller, "ISMScript", "DelScript")
}

func (ISMScriptController *ISMScriptController) DisableScript() {
	dispatchControllerAction(&ISMScriptController.Controller, "ISMScript", "DisableScript")
}

func (ISMScriptController *ISMScriptController) EditScript() {
	dispatchControllerAction(&ISMScriptController.Controller, "ISMScript", "EditScript")
}

func (ISMScriptController *ISMScriptController) GetScriptList() {
	dispatchControllerAction(&ISMScriptController.Controller, "ISMScript", "GetScriptList")
}

type MainController struct {
	web.Controller
}

type MaintenanceController struct {
	web.Controller
}

func (MaintenanceController *MaintenanceController) ArchiveAdd() {
	dispatchControllerAction(&MaintenanceController.Controller, "Maintenance", "ArchiveAdd")
}

func (MaintenanceController *MaintenanceController) ArchiveDelete() {
	dispatchControllerAction(&MaintenanceController.Controller, "Maintenance", "ArchiveDelete")
}

func (MaintenanceController *MaintenanceController) ArchiveEdit() {
	dispatchControllerAction(&MaintenanceController.Controller, "Maintenance", "ArchiveEdit")
}

func (MaintenanceController *MaintenanceController) ArchiveList() {
	dispatchControllerAction(&MaintenanceController.Controller, "Maintenance", "ArchiveList")
}

func (MaintenanceController *MaintenanceController) MyWorkOrderEdit() {
	dispatchControllerAction(&MaintenanceController.Controller, "Maintenance", "MyWorkOrderEdit")
}

func (MaintenanceController *MaintenanceController) MyWorkOrderList() {
	dispatchControllerAction(&MaintenanceController.Controller, "Maintenance", "MyWorkOrderList")
}

func (MaintenanceController *MaintenanceController) PlanAdd() {
	dispatchControllerAction(&MaintenanceController.Controller, "Maintenance", "PlanAdd")
}

func (MaintenanceController *MaintenanceController) PlanDelete() {
	dispatchControllerAction(&MaintenanceController.Controller, "Maintenance", "PlanDelete")
}

func (MaintenanceController *MaintenanceController) PlanEdit() {
	dispatchControllerAction(&MaintenanceController.Controller, "Maintenance", "PlanEdit")
}

func (MaintenanceController *MaintenanceController) PlanList() {
	dispatchControllerAction(&MaintenanceController.Controller, "Maintenance", "PlanList")
}

func (MaintenanceController *MaintenanceController) RepairAdd() {
	dispatchControllerAction(&MaintenanceController.Controller, "Maintenance", "RepairAdd")
}

func (MaintenanceController *MaintenanceController) RepairCreateOrder() {
	dispatchControllerAction(&MaintenanceController.Controller, "Maintenance", "RepairCreateOrder")
}

func (MaintenanceController *MaintenanceController) RepairDelete() {
	dispatchControllerAction(&MaintenanceController.Controller, "Maintenance", "RepairDelete")
}

func (MaintenanceController *MaintenanceController) RepairList() {
	dispatchControllerAction(&MaintenanceController.Controller, "Maintenance", "RepairList")
}

func (MaintenanceController *MaintenanceController) Stats() {
	dispatchControllerAction(&MaintenanceController.Controller, "Maintenance", "Stats")
}

func (MaintenanceController *MaintenanceController) WorkOrderDelete() {
	dispatchControllerAction(&MaintenanceController.Controller, "Maintenance", "WorkOrderDelete")
}

func (MaintenanceController *MaintenanceController) WorkOrderEdit() {
	dispatchControllerAction(&MaintenanceController.Controller, "Maintenance", "WorkOrderEdit")
}

func (MaintenanceController *MaintenanceController) WorkOrderList() {
	dispatchControllerAction(&MaintenanceController.Controller, "Maintenance", "WorkOrderList")
}

type PluginController struct {
	web.Controller
}

func (PluginController *PluginController) PluginDelete() {
	dispatchControllerAction(&PluginController.Controller, "Plugin", "PluginDelete")
}

func (PluginController *PluginController) PluginDisable() {
	dispatchControllerAction(&PluginController.Controller, "Plugin", "PluginDisable")
}

func (PluginController *PluginController) PluginEnable() {
	dispatchControllerAction(&PluginController.Controller, "Plugin", "PluginEnable")
}

func (PluginController *PluginController) PluginList() {
	dispatchControllerAction(&PluginController.Controller, "Plugin", "PluginList")
}

func (PluginController *PluginController) PluginStatus() {
	dispatchControllerAction(&PluginController.Controller, "Plugin", "PluginStatus")
}

func (PluginController *PluginController) PluginUpload() {
	dispatchControllerAction(&PluginController.Controller, "Plugin", "PluginUpload")
}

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

type SQLReportTempleteController struct {
	web.Controller
}

func (SQLReportTempleteController *SQLReportTempleteController) AddReportTemplete() {
	dispatchControllerAction(&SQLReportTempleteController.Controller, "SQLReportTemplete", "AddReportTemplete")
}

func (SQLReportTempleteController *SQLReportTempleteController) DelReportTemplete() {
	dispatchControllerAction(&SQLReportTempleteController.Controller, "SQLReportTemplete", "DelReportTemplete")
}

func (SQLReportTempleteController *SQLReportTempleteController) EditReportTemplete() {
	dispatchControllerAction(&SQLReportTempleteController.Controller, "SQLReportTemplete", "EditReportTemplete")
}

func (SQLReportTempleteController *SQLReportTempleteController) GetReportTemplete() {
	dispatchControllerAction(&SQLReportTempleteController.Controller, "SQLReportTemplete", "GetReportTemplete")
}

func (SQLReportTempleteController *SQLReportTempleteController) HandExport() {
	dispatchControllerAction(&SQLReportTempleteController.Controller, "SQLReportTemplete", "HandExport")
}

func (SQLReportTempleteController *SQLReportTempleteController) SQLCreateAndView() {
	dispatchControllerAction(&SQLReportTempleteController.Controller, "SQLReportTemplete", "SQLCreateAndView")
}

func (SQLReportTempleteController *SQLReportTempleteController) SaveReportTemplete() {
	dispatchControllerAction(&SQLReportTempleteController.Controller, "SQLReportTemplete", "SaveReportTemplete")
}

func (SQLReportTempleteController *SQLReportTempleteController) UpdateSQLTemplate() {
	dispatchControllerAction(&SQLReportTempleteController.Controller, "SQLReportTemplete", "UpdateSQLTemplate")
}

type SSEController struct {
	web.Controller
}

func (SSEController *SSEController) SSEStream() {
	dispatchControllerAction(&SSEController.Controller, "SSE", "SSEStream")
}

type TaskPlanController struct {
	web.Controller
}

func (TaskPlanController *TaskPlanController) AddTaskPlan() {
	dispatchControllerAction(&TaskPlanController.Controller, "TaskPlan", "AddTaskPlan")
}

func (TaskPlanController *TaskPlanController) DelTaskPlan() {
	dispatchControllerAction(&TaskPlanController.Controller, "TaskPlan", "DelTaskPlan")
}

func (TaskPlanController *TaskPlanController) EditTaskPlan() {
	dispatchControllerAction(&TaskPlanController.Controller, "TaskPlan", "EditTaskPlan")
}

func (TaskPlanController *TaskPlanController) GetTaskPlanList() {
	dispatchControllerAction(&TaskPlanController.Controller, "TaskPlan", "GetTaskPlanList")
}

type UserController struct {
	web.Controller
}

func (UserController *UserController) CreateAccessToken() {
	dispatchControllerAction(&UserController.Controller, "User", "CreateAccessToken")
}

func (UserController *UserController) DelAccessToken() {
	dispatchControllerAction(&UserController.Controller, "User", "DelAccessToken")
}

func (UserController *UserController) GetAccessTokenList() {
	dispatchControllerAction(&UserController.Controller, "User", "GetAccessTokenList")
}

func (UserController *UserController) GetUserInfo() {
	dispatchControllerAction(&UserController.Controller, "User", "GetUserInfo")
}

// Login 用户登录：校验用户名口令 → 签发 JWT（middleware.SetToken）。
// 请求体 {"username":"...","password":"..."}；成功返回 {code:0,token,user}。
func (UserController *UserController) Login() {
	// 原 ELF 登录体结构（运行时类型描述符 0x3517a40）：
	// { Username string `json:"Username"`; Password string `json:"password"`; Appid string `json:"appid"` }
	var loginParams struct {
		Username string `json:"Username"`
		Password string `json:"password"`
		Appid    string `json:"appid"`
	}
	var lower struct {
		Username string `json:"username"`
		Password string `json:"password"`
	}
	if err := json.Unmarshal(UserController.Ctx.Input.RequestBody, &loginParams); err != nil {
		UserController.Data["json"] = map[string]interface{}{"code": -1, "msg": "请求参数解析失败"}
		UserController.ServeJSON()
		return
	}
	if loginParams.Username == "" || loginParams.Password == "" {
		_ = json.Unmarshal(UserController.Ctx.Input.RequestBody, &lower)
		if loginParams.Username == "" {
			loginParams.Username = lower.Username
		}
		if loginParams.Password == "" {
			loginParams.Password = lower.Password
		}
	}
	loginValue, err := service.CheckPassword(strings.TrimSpace(loginParams.Username), loginParams.Password)
	if err != nil {
		UserController.Data["json"] = map[string]interface{}{"code": -1, "msg": "用户名或密码错误"}
		UserController.ServeJSON()
		return
	}
	admin := strings.EqualFold(loginValue.Role, "Admin") || strings.EqualFold(loginValue.Role, "admin")
	token, err := middleware.SetToken(loginValue.Username, loginValue.Uuid, loginValue.Role, "", admin)
	if err != nil {
		UserController.Data["json"] = map[string]interface{}{"code": -1, "msg": "令牌签发失败"}
		UserController.ServeJSON()
		return
	}
	menu := loginMenuCatalog(readMenuCatalog())
	ops := []string{"add", "edit", "delete", "view"}
	userObj := map[string]interface{}{
		"Username":    loginValue.Username,
		"name":        loginValue.Name,
		"Job":         loginValue.Job,
		"avatar":      loginValue.Avatar,
		"Role":        loginValue.Role,
		"admin":       admin,
		"adminUuid":   loginValue.Uuid,
		"uuid":        loginValue.Uuid,
		"Uuid":        loginValue.Uuid,
		"ProjectUUID": "",
		"Menu":        menu,
	}
	UserController.Data["json"] = map[string]interface{}{
		"code": 1000,
		"msg":  "ok",
		"data": map[string]interface{}{
			"token":             token,
			"user":              userObj,
			"expireAt":          time.Now().Add(time.Duration(config.AppInt("tokenexpirestime", 720)) * time.Minute).Unix(),
			"permissions":       []map[string]interface{}{{"id": "*", "operation": ops}},
			"roles":             []map[string]interface{}{{"id": loginValue.Role, "operation": ops}},
			"devicePermissions": nil,
			"Menu":              menu,
		},
	}
	UserController.ServeJSON()
}

// Routes 当前用户可访问菜单：全局目录按角色菜单权限过滤（免登录白名单接口，
// 未携带令牌时回退全局目录）。
func (UserController *UserController) Routes() {
	catalog := readMenuCatalog()
	if token := middleware.JwtToken(UserController.Ctx); token != "" {
		if claims, err := middleware.ParseToken(token); err == nil && claims.Role != "" && claims.Role != "admin" {
			var role models.RolesList
			if foundRole, err := service.FindRoleByName(claims.Role); err == nil && foundRole != nil {
				role = *foundRole
				allowed := make(map[string]bool)
				for _, routesValue := range maintenanceJSONList(role.MenuPermission) {
					allowed[routesValue] = true
				}
				catalog = filterRoleMenu(catalog, allowed)
			}
		}
	}
	_ = catalog
	// 原程序 /routes 返回 code=1 + 固定 dashboard 菜单字符串（与运行期前端配置保持一致）
	UserController.Data["json"] = map[string]interface{}{
		"code": 1,
		"data": "[{router: 'root',children: [{router: 'dashboard',children: ['workplace', 'analysis'],}]}]",
	}
	UserController.ServeJSON()
}

func (UserController *UserController) SetUserInfo() {
	dispatchControllerAction(&UserController.Controller, "User", "SetUserInfo")
}

func (UserController *UserController) SetUserPassword() {
	dispatchControllerAction(&UserController.Controller, "User", "SetUserPassword")
}

func (UserController *UserController) SystemDisplayUserList() {
	dispatchControllerAction(&UserController.Controller, "User", "SystemDisplayUserList")
}

func (UserController *UserController) SystemUserAdd() {
	dispatchControllerAction(&UserController.Controller, "User", "SystemUserAdd")
}

func (UserController *UserController) SystemUserDel() {
	dispatchControllerAction(&UserController.Controller, "User", "SystemUserDel")
}

func (UserController *UserController) SystemUserDeviceBinding() {
	dispatchControllerAction(&UserController.Controller, "User", "SystemUserDeviceBinding")
}

func (UserController *UserController) SystemUserList() {
	dispatchControllerAction(&UserController.Controller, "User", "SystemUserList")
}

func (UserController *UserController) UploadAvatar() {
	dispatchControllerAction(&UserController.Controller, "User", "UploadAvatar")
}

func (UserController *UserController) UserUnlock() {
	dispatchControllerAction(&UserController.Controller, "User", "UserUnlock")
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

// isBluetoothSerialDevice 排除蓝牙虚拟串口（Bluetooth-Incoming-Port 类节点）
func isBluetoothSerialDevice(path string) bool {
	base := filepath.Base(path)
	for _, kw := range []string{"Bluetooth", "DebugConsole"} {
		if strings.Contains(base, kw) {
			return true
		}
	}
	return false
}

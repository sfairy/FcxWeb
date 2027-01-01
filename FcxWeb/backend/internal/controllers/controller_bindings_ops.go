// Package controllers —— 按领域拆分的控制器路由绑定。
package controllers

import (
	"github.com/beego/beego/v2/server/web"
)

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

type FcxWebScriptController struct {
	web.Controller
}

func (FcxWebScriptController *FcxWebScriptController) AddScript() {
	dispatchControllerAction(&FcxWebScriptController.Controller, "FcxWebScript", "AddScript")
}

func (FcxWebScriptController *FcxWebScriptController) CheckScript() {
	dispatchControllerAction(&FcxWebScriptController.Controller, "FcxWebScript", "CheckScript")
}

func (FcxWebScriptController *FcxWebScriptController) DelScript() {
	dispatchControllerAction(&FcxWebScriptController.Controller, "FcxWebScript", "DelScript")
}

func (FcxWebScriptController *FcxWebScriptController) DisableScript() {
	dispatchControllerAction(&FcxWebScriptController.Controller, "FcxWebScript", "DisableScript")
}

func (FcxWebScriptController *FcxWebScriptController) EditScript() {
	dispatchControllerAction(&FcxWebScriptController.Controller, "FcxWebScript", "EditScript")
}

func (FcxWebScriptController *FcxWebScriptController) GetScriptList() {
	dispatchControllerAction(&FcxWebScriptController.Controller, "FcxWebScript", "GetScriptList")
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

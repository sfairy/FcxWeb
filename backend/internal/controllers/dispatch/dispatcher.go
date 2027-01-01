package dispatch

import (
	"encoding/json"
	"fmt"
	"net/http"

	"github.com/beego/beego/v2/server/web"
)

// Handler 处理单一控制器域的全部动作。
type Handler func(*Request)

// FallbackHandler 返回 true 表示已处理；false 时回落到通用动作处理器。
type FallbackHandler func(*Request) bool

// ProtocolHandler 处理协议族通用 CRUD/导入动作。
type ProtocolHandler func(*Request, string)

var (
	actionHandlers   = map[string]Handler{}
	fallbackHandlers = map[string]FallbackHandler{}
	protocolTables   = map[string]string{}
	protocolHandler  ProtocolHandler
	genericHandler   Handler
)

// RegisterHandler 注册控制器域处理器（按领域文件 init 调用）。
func RegisterHandler(controller string, handler Handler) {
	if controller != "" && handler != nil {
		actionHandlers[controller] = handler
	}
}

// RegisterFallbackHandler 注册需要返回是否处理成功的处理器（如 User）。
func RegisterFallbackHandler(controller string, handler FallbackHandler) {
	if controller != "" && handler != nil {
		fallbackHandlers[controller] = handler
	}
}

// RegisterProtocol 注册协议控制器到主表映射。
func RegisterProtocol(controller, table string) {
	if controller != "" && table != "" {
		protocolTables[controller] = table
	}
}

// SetProtocolHandler 设置协议域处理器。
func SetProtocolHandler(handler ProtocolHandler) {
	protocolHandler = handler
}

// SetGenericHandler 设置通用兜底处理器。
func SetGenericHandler(handler Handler) {
	genericHandler = handler
}

// canonicalAction 将 ELF 原始路由动作名归一到分发器内部动作名。
func canonicalAction(controller, action string) string {
	maps := map[string]map[string]string{
		"DisplayModel": {
			"ModelGet": "GetModelDetail", "ModelLayerGet": "GetModelDetail", "ModelLayerGetByToken": "GetModelLayerByToken",
			"ModelLayerPagerGet": "GetModelDetail", "ModelLayerSave": "PageAdd", "ModelLayerCopy": "PageCopy",
			"ModelPageAdd": "PageAdd", "ModelPageDel": "PageDel", "ModelPageEdit": "PageEdit",
			"ModelPageSort": "PageSort", "ModelPageSetHome": "SetHome", "GetUserModelList": "UserList",
			"DisplayImageUpload": "ImageUpload", "DisplayTempleteList": "TemplateList", "DisplayTempleteGet": "TemplateGet",
			"ModelGetLoginPage": "GetLoginPage", "ModelAddUser": "UserAdd", "ModelDelUser": "UserDel",
			"GetModelUsers": "UserList", "DiscoverRuntimeDevices": "RuntimeDiscover", "DownloadToRuntime": "RuntimeDownload",
		},
		"CustomReport": {
			"List": "TemplateList", "Create": "TemplateCreate", "Update": "TemplateEdit", "Delete": "TemplateDel",
			"Version": "TemplateVersionGet", "Versions": "TemplateVersions", "Publish": "TemplatePublish",
			"PublishedVersion": "TemplateGet", "Groups": "GroupList", "CreateGroup": "GroupCreate",
			"UpdateGroup": "GroupEdit", "DeleteGroup": "GroupDel", "DataSources": "DataSourceList",
			"CreateDataSource": "DataSourceCreate", "UpdateDataSource": "DataSourceEdit", "DeleteDataSource": "DataSourceDelete",
			"TestDataSource": "DataSourceTest", "Events": "EventList", "CreateEvent": "EventCreate",
			"UpdateEvent": "EventUpdate", "DeleteEvent": "EventDelete", "ExecuteReport": "TemplateRun",
			"Runs": "RunList", "DownloadRun": "RunDownload", "RetryRun": "RunRetry",
			"Schemes": "SchemeList", "SaveScheme": "SchemeSave", "DeleteScheme": "SchemeDelete",
			"Retention": "RetentionGet", "ArchiveDirs": "ArchiveList", "Fields": "Fields",
		},
		"DataRecipe": {
			"Update": "Save", "CreateSchedule": "AddSchedule", "UpdateSchedule": "EditSchedule",
			"DeleteSchedule": "DelSchedule", "GetCurrentRuntime": "CurrentRuntime",
			"SetCurrentRuntime": "SetCurrentRuntime", "Approve": "Approve", "Approvals": "Approvals",
			"VerifyChain": "VerifyChain", "Template": "Template", "ExportExcel": "ExportExcel",
			"ImportExcel": "ImportExcel", "OpenAPI": "OpenAPI",
		},
		"SystemDataInterface": {
			"AddSystemDataInterface": "Add", "DelSystemDataInterface": "Del", "EditSystemDataInterface": "Edit",
			"GetSystemDataInterfaceList": "List", "SystemExecSQLQuery": "ExecSQLQuery",
		},
		"SystemDataTemplete": {
			"AddSystemDataTemplete": "Add", "DelSystemDataTemplete": "Del", "EditSystemDataTemplete": "Edit",
			"GetSystemDataTemplete": "Get",
		},
		"SystemImage": {"ImageList": "List", "ImageUpload": "Upload", "ImageDel": "Del"},
		"TaskPlan": {
			"AddTaskPlan": "TaskPlanAdd", "DelTaskPlan": "TaskPlanDel", "EditTaskPlan": "TaskPlanEdit",
			"GetTaskPlanList": "TaskPlanList",
		},
		"Maintenance": {
			"Options": "Options", "PlanList": "PlanList", "PlanAdd": "PlanAdd", "PlanEdit": "PlanEdit",
			"PlanDelete": "PlanDelete", "RepairList": "RepairList", "RepairAdd": "RepairAdd",
			"RepairDelete": "RepairDelete", "RepairCreateOrder": "CreateWorkOrder",
			"WorkOrderList": "WorkOrderList", "WorkOrderEdit": "WorkOrderEdit", "WorkOrderDelete": "WorkOrderDelete",
			"MyWorkOrderList": "MyWorkOrders", "MyWorkOrderEdit": "WorkOrderEdit",
			"ArchiveList": "ArchiveList", "ArchiveAdd": "ArchiveAdd", "ArchiveEdit": "ArchiveEdit",
			"ArchiveDelete": "ArchiveDelete", "Stats": "Stats",
		},
		"Report": {
			"GetDataHistoryList": "GetHistoryDataReport", "GetAlarmHistoryList": "GetAlarmDataReport",
			"GetVideoAlarmHistoryList": "GetVideoAlarmHistoryList", "GetDiyDataHistoryList": "GetDiyReport",
			"GetChartDataHistoryList": "GetDataDifferenceReport", "GetTrendChartData": "GetDataDifferenceReport",
			"GetTrendChartDataByDate": "GetDataDifferenceReport", "TestChartData": "QueryHistoryData",
			"GetHistoryHour": "GetHistoryHourReport", "GetHistoryDayDifferenceReport": "GetHistoryDayReport",
			"GetHistoryDiyDifferenceReport":    "GetDiyReport",
			"GetHistoryWeeklyDifferenceReport": "GetHistoryWeeklyReport",
			"GetHistoryMonthDifferenceReport":  "GetHistoryMonthReport",
			"GetHistoryYearDifferenceReport":   "GetHistoryYearReport",
			"GetReportQuerySchemeList":         "QuerySchemeList",
		},
		"ReportTemplete": {
			"AddReportTemplete": "Add", "DelReportTemplete": "Del", "EditReportTemplete": "Edit",
			"GetReportTemplete": "Get", "SaveReportTemplete": "Add", "HandExport": "HandExport",
		},
		"SQLReportTemplete": {
			"AddReportTemplete": "Add", "DelReportTemplete": "Del", "EditReportTemplete": "Edit",
			"GetReportTemplete": "Get", "HandExport": "HandExport", "SQLCreateAndView": "Run",
			"UpdateSQLTemplate": "Edit",
		},
		"ISMJournal": {
			"GetJournalList": "GetJournal", "GetRuntimeLogEvents": "RuntimeLogs",
			"GetRuntimeLogModules": "RuntimeLogModules", "GetRuntimeLogConfig": "GetRuntimeLogConfig",
			"SaveRuntimeLogConfig": "SaveLogConfig",
		},
		"Plugin": {
			"PluginList": "List", "PluginDelete": "Del", "PluginEnable": "Enable",
			"PluginDisable": "Disable", "PluginStatus": "Status", "PluginUpload": "Upload",
		},
		"SSE":          {"SSEStream": "SSEStream"},
		"WebComponent": {"Asset": "Asset", "List": "List", "Upload": "Upload"},
	}
	if actionItem, ok := maps[controller]; ok {
		if currentActionItem, operationSucceeded := actionItem[action]; operationSucceeded {
			return currentActionItem
		}
	}
	return action
}

// Dispatch 由各控制器动作方法调用，集中执行真实业务逻辑。
func Dispatch(currentController *web.Controller, controller, action string, legacyTemplates map[string]string) {
	defer func() {
		if actionValue := recover(); actionValue != nil {
			RespondJSON(currentController, 200, map[string]interface{}{"code": -1, "msg": fmt.Sprintf("服务内部错误: %v", actionValue)})
		}
	}()
	req := ParseRequest(currentController)
	req.ControllerName, req.Action = controller, canonicalAction(controller, action)
	// 原程序在“空请求/未配置状态”下返回固定的契约响应（如缺少 project_uuid 时的错误码）；
	// 仅在请求未携带任何业务参数时使用，带参数的真实请求仍走完整业务处理器。
	if (currentController.Ctx.Request.Method == http.MethodGet || currentController.Ctx.Request.Method == http.MethodHead) && RequestHasNoBusinessInput(currentController) {
		if raw, ok := legacyTemplates[currentController.Ctx.Request.URL.Path]; ok {
			currentController.Data["json"] = json.RawMessage(raw)
			_ = currentController.ServeJSON()
			return
		}
	}
	if dispatchAction(req) {
		return
	}
	if genericHandler != nil {
		genericHandler(req)
	}
}

// dispatchAction 按领域注册表分派；未注册控制器与原 handleAction 一致视为已处理。
func dispatchAction(req *Request) bool {
	if fallback, ok := fallbackHandlers[req.ControllerName]; ok {
		return fallback(req)
	}
	if handler, ok := actionHandlers[req.ControllerName]; ok {
		handler(req)
		return true
	}
	if table, ok := protocolTables[req.ControllerName]; ok {
		if protocolHandler != nil {
			protocolHandler(req, table)
		}
		return true
	}
	return true
}

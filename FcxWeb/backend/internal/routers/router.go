// Package routers —— 路由注册。
// 逆向还原依据：
//   - legacy/analysis/symbols.json：routers.init / init.0（InsertFilterChain + Chain 闭包）、
//     controllers 包控制器类型（57 个）。
//   - conf/app.conf：includedMethods=get;post、httpport、EnableGzip 等。
//   - beego v2.1.0 server/web（ControllerRegister.AddAuto 反射导出公开方法为 action）。
//
// 路由形态：仅注册原 ELF routers.init.0 恢复的 545 条 PascalCase 原始路径；
// 不再挂载 /v1 自动路由兼容层，保持与原程序 1:1 的对外语义。
package routers

import (
	"net/http"
	"reflect"
	"strings"

	"github.com/beego/beego/v2/server/web"
	bctx "github.com/beego/beego/v2/server/web/context"

	"fcxweb/backend/internal/controllers"
	"fcxweb/backend/internal/license"
	"fcxweb/backend/internal/service"
)

// autoControllers 全部控制器实例（init 按此清单挂载到 /v1 前缀）。
var autoControllers = []web.ControllerInterface{
	&controllers.UserController{},
	&controllers.MainController{},
	&controllers.ProjectController{},
	&controllers.DeviceLibraryController{},
	&controllers.ModbusDeviceModelController{},
	&controllers.OPCUAController{},
	&controllers.MqttController{},
	&controllers.SnmpDeviceModelController{},
	&controllers.SimS7Controller{},
	&controllers.FinsController{},
	&controllers.EthernetIPController{},
	&controllers.COMLIController{},
	&controllers.HJ212Controller{},
	&controllers.CJT188DeviceModelController{},
	&controllers.DLT645DeviceModelController{},
	&controllers.IEC104ModelController{},
	&controllers.IEC61850Controller{},
	&controllers.BacnetController{},
	&controllers.SL651Controller{},
	&controllers.DeviceRestFulController{},
	&controllers.VirtualDeviceController{},
	&controllers.IEC104DataPushController{},
	&controllers.ModbusTcpDataPushController{},
	&controllers.AlarmController{},
	&controllers.AlarmNoticeController{},
	&controllers.ReportController{},
	&controllers.ReportTempleteController{},
	&controllers.SQLReportTempleteController{},
	&controllers.CustomReportController{},
	&controllers.DataRecipeController{},
	&controllers.StaticDataController{},
	&controllers.CustomDataController{},
	&controllers.MemDbController{},
	&controllers.DisplayModelController{},
	&controllers.VideoController{},
	&controllers.TaskPlanController{},
	&controllers.FcxWebScriptController{},
	&controllers.PluginController{},
	&controllers.FlowController{},
	&controllers.MaintenanceController{},
	&controllers.FcxWebNetworkController{},
	&controllers.SystemDataInterfaceController{},
	&controllers.SystemDataTempleteController{},
	&controllers.SystemImageController{},
	&controllers.SystemParamsController{},
	&controllers.FcxWebSystem{},
	&controllers.FcxWebJournal{},
	&controllers.AuthLicenseController{},
	&controllers.DbOptController{},
	&controllers.RedundancyController{},
	&controllers.SSEController{},
	&controllers.WebComponentController{},
	&controllers.LocalDevicesHistoryData{},
	&controllers.LocalDevicesCHHistoryData{},
}

// init / init.0 —— 包级路由装配：权限过滤链 + XSRF 过滤器 + /v1 控制器自动路由。
// 顺序与符号语义一致：先 InsertFilterChain（XSRF → 权限），再挂载控制器。
func init() {
	service.InvalidateRoleCacheHook = InvalidateRoleCacheFor
	// 授权门禁：未授权/过期时拦截业务 API，仅放行授权、登录与静态资源。
	web.InsertFilter("/*", web.BeforeRouter, licenseGate)
	// API 权限过滤（原程序会话/权限校验先于 XSRF 与路由方法匹配）
	web.InsertFilter("/*", web.BeforeRouter, apiPermission)
	// XSRF cookie 双提交过滤器（方法不匹配路径跳过，交给路由层 404）
	web.InsertFilter("/*", web.BeforeRouter, xsrfGuard)
	// 空请求/未配置状态契约兼容（仅 GET 且无业务参数，返回 oracle 基线固定响应）
	web.InsertFilter("/*", web.BeforeRouter, controllers.LegacyEmptyStateFilter)

	// 控制器实例索引：contract 控制器名（去掉 Controller 后缀）→ 实例
	ctrlMap := make(map[string]web.ControllerInterface, len(autoControllers))
	for _, rawFieldValue := range autoControllers {
		itemName := strings.TrimSuffix(reflect.TypeOf(rawFieldValue).Elem().Name(), "Controller")
		ctrlMap[itemName] = rawFieldValue
	}

	// 原始路由：按 ELF routers.init.0 恢复的 545 条 PascalCase 路径精确注册
	for _, route := range originalRoutes {
		currentItem, ok := ctrlMap[route.Controller]
		if !ok {
			continue
		}
		web.Router(route.Path, currentItem, route.Mapping)
	}

	// 扩展路由：演示前端 GB28281List 页面调用（legacy 545 条原始路由之外新增契约）。
	if videoController, ok := ctrlMap["Video"]; ok {
		web.Router("/GetMonibucaVideoList", videoController, "*:GetMonibucaVideoList")
	}

	// 授权激活：修正拼写后的正式路径（旧 /WitePhysicalID 返回 410 迁移提示）。
	if systemController, ok := ctrlMap["FcxWebSystem"]; ok {
		web.Router("/WritePhysicalID", systemController, "*:WitePhysicalID")
	}

	// 注销：POST /logout（Cookie 会话 + XSRF）
	if userController, ok := ctrlMap["User"]; ok {
		web.Router("/logout", userController, "post:Logout")
		web.Router("/User/Logout", userController, "post:Logout")
	}

	// 协议生命周期运维接口：状态查询与热启停/重载控制。
	if redundancyController, ok := ctrlMap["Redundancy"]; ok {
		web.Router("/protocol/status", redundancyController, "get:ProtocolStatus")
		web.Router("/protocol/control", redundancyController, "post:ProtocolControl")
		web.Router("/task/status", redundancyController, "get:TaskStatus")
	}

	// /health 健康检查
	web.Get("/health", func(ctx *bctx.Context) {
		ctx.Output.JSON(map[string]interface{}{"status": "ok"}, false, false)
	})
	// /healthz 容器健康检查（附带授权状态摘要）
	web.Get("/healthz", func(ctx *bctx.Context) {
		state := license.State()
		ctx.Output.JSON(map[string]interface{}{
			"status": "ok", "isLicense": state.IsLicense, "isOEM": state.IsOEM,
			"isAuthLimit": state.IsAuthLimit, "isAuthTimeLimit": state.IsAuthTimeLimit,
			"protectedID": state.MachineCode, "message": state.Message,
		}, false, false)
	})
}

// controllerList 供权限映射使用的小写控制器名清单（与 addAutoControllers 保持一致）。
var controllerList = []string{
	"user", "main", "project", "devicelibrary", "modbusdevicemodel", "opcuaserver",
	"mqtt", "snmpdevicemodel", "sims7", "fins", "ethernetip", "comli", "hj212",
	"cjt188devicemodel", "dlt645devicemodel", "iec104model", "iec61850", "bacnet",
	"sl651", "devicerestful", "virtualdevice", "iec104datapush", "modbustcpdatapush",
	"alarm", "alarmnotice", "report", "reporttemplete", "sqlreporttemplete",
	"customreport", "datarecipe", "staticdata", "customdata", "memdb",
	"displaymodel", "video", "taskplan", "fcxwebscript", "plugin", "flow",
	"maintenance", "fcxwebnetwork", "systemdatainterface", "systemdatatemplete",
	"systemimage", "systemparams", "fcxwebsystem", "fcxwebjournal", "authlicense",
	"dbopt", "redundancy", "sse", "webcomponent", "localdeviceshistorydata",
	"localdeviceschistorydata",
}

// 确保 http 包被引用（health 处理器与过滤器共用 http 常量语义）。
var _ = http.StatusOK

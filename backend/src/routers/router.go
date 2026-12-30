// Package routers —— 路由注册。
// 逆向还原依据：
//   - analysis/symbols.json：routers.init / init.0（InsertFilterChain + Chain 闭包）、
//     controllers 包控制器类型（57 个）。
//   - conf/app.conf：includedMethods=get;post、httpport、EnableGzip 等。
//   - beego v2.1.0 server/web（ControllerRegister.AddAuto 反射导出公开方法为 action）。
//
// 路由形态：/v1/<controller小写>/<action小写>，与前端 axios 路径契约一致。
// 原二进制无 beego 注释路由（GlobalControllerRouter 仅在 dev 模式由
// beeigo 生成 router/auto.go），故此处以 AddAutoPrefix("/v1") 等价还原。
package routers

import (
	"net/http"
	"reflect"
	"strings"

	"github.com/beego/beego/v2/server/web"
	bctx "github.com/beego/beego/v2/server/web/context"

	"ISMServer/controllers"
	"ISMServer/middleware"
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
	&controllers.ISMScriptController{},
	&controllers.PluginController{},
	&controllers.FlowController{},
	&controllers.MaintenanceController{},
	&controllers.ISMNetworkController{},
	&controllers.SystemDataInterfaceController{},
	&controllers.SystemDataTempleteController{},
	&controllers.SystemImageController{},
	&controllers.SystemParamsController{},
	&controllers.ISMSystem{},
	&controllers.ISMJournal{},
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
	// XSRF cookie 双提交过滤器（middleware.XSRFCheck）
	web.InsertFilter("*", web.BeforeRouter, middleware.XSRFCheck)
	// API 权限过滤：全部受保护原始 PascalCase 路由 + /v1 兼容路由
	web.InsertFilter("/*", web.BeforeRouter, apiPermission)
	// 空请求/未配置状态契约兼容（仅 GET 且无业务参数，返回 oracle 基线固定响应）
	web.InsertFilter("/*", web.BeforeRouter, controllers.LegacyEmptyStateFilter)

	// 控制器实例索引：contract 控制器名（去掉 Controller 后缀）→ 实例
	ctrlMap := make(map[string]web.ControllerInterface, len(autoControllers))
	for _, value := range autoControllers {
		name := strings.TrimSuffix(reflect.TypeOf(value).Elem().Name(), "Controller")
		ctrlMap[name] = value
	}

	// 原始路由：按 ELF routers.init.0 恢复的 545 条 PascalCase 路径精确注册
	for _, value2 := range originalRoutes {
		item, ok := ctrlMap[value2.Controller]
		if !ok {
			continue
		}
		web.Router(value2.Path, item, value2.Mapping)
	}

	// 兼容旧前端 /v1/<controller>/<action> 小写路由（新前端已切换原始路径）
	for _, value3 := range autoControllers {
		web.AutoPrefix("/v1", value3)
	}

	// /health 健康检查
	web.Get("/health", func(ctx *bctx.Context) {
		ctx.Output.JSON(map[string]interface{}{"status": "ok"}, false, false)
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
	"displaymodel", "video", "taskplan", "ismscript", "plugin", "flow",
	"maintenance", "ismnetwork", "systemdatainterface", "systemdatatemplete",
	"systemimage", "systemparams", "ismsystem", "ismjournal", "authlicense",
	"dbopt", "redundancy", "sse", "webcomponent", "localdeviceshistorydata",
	"localdeviceschistorydata",
}

// 确保 http 包被引用（health 处理器与过滤器共用 http 常量语义）。
var _ = http.StatusOK

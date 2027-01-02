package routers

import (
	"strings"
)

// apiPermissionEntry 原版 apiPermissionMap 语义：API 路由 → {菜单路由路径, 规范操作}。
// 操作词表限定为 view/add/edit/delete/execute/approve（/DataRecipe 额外支持 execute/approve）。
type apiPermissionEntry struct {
	Path       string
	Controller string
	Action     string
	MenuPath   string
	Operation  string
}

// controllerMenuPaths 控制器默认归属的菜单路由路径（与前端 RoleManager.vue 菜单树一致）。
var controllerMenuPaths = map[string]string{
	"alarm":                "/AlarmStrategy/ModelTrigger",
	"alarmnotice":          "/Setting/AlarmTipsSetting",
	"authlicense":          "/Setting/SystemParams",
	"bacnet":               "/DeviceModel/BACnetModel",
	"cjt188devicemodel":    "/DeviceModel/CJT188Model",
	"comli":                "/DeviceModel/COMLIModel",
	"customdata":           "/DeviceModel/DeviceCustomData",
	"customreport":         "/Reporting/DiyReportTemplete",
	"datarecipe":           "/DataRecipe",
	"dbopt":                "/DataBase/DbManager",
	"devicelibrary":        "/DeviceLibraryConfig",
	"devicerestful":        "/DeviceModel/RestFulModel",
	"dlt645devicemodel":    "/DeviceModel/DLT645Model",
	"displaymodel":         "/Application",
	"ethernetip":           "/DeviceModel/EthernetIPModel",
	"fcxwebjournal":        "/Journal/OperationJournal",
	"fcxwebnetwork":        "/Network/FcxWebNetwork",
	"fcxwebscript":         "/FcxWebScripts",
	"fcxwebsystem":         "/Setting/SystemParams",
	"fins":                 "/DeviceModel/FinsModel",
	"flow":                 "/FlowManager",
	"hj212":                "/DeviceModel/HJ212Model",
	"iec104datapush":       "/DataPush/IEC104DataTemplete",
	"iec104model":          "/DeviceModel/IEC104Model",
	"iec61850":             "/DeviceModel/IEC61850Model",
	"main":                 "/dashboard",
	"maintenance":          "/Maintenance",
	"memdb":                "/DeviceModel/SystemData",
	"modbusdevicemodel":    "/DeviceModel/ModbusModel",
	"modbustcpdatapush":    "/DataPush/ModbusDataTemplete",
	"mqtt":                 "/DeviceModel/MqttModel",
	"opcua":                "/DeviceModel/OPCUAModel",
	"plugin":               "/Setting/SystemParams",
	"project":              "/Setting/SystemParams",
	"redundancy":           "/Setting/SystemParams",
	"report":               "/Reporting/DataHistory",
	"reporttemplete":       "/Reporting/DiyReportTemplete",
	"sl651":                "/DeviceModel/SL651Model",
	"sqlreporttemplete":    "/Reporting/DiyReportTemplete",
	"sse":                  "/RealTimeAlarm",
	"sims7":                "/DeviceModel/SiemensS7Model",
	"snmpdevicemodel":      "/DeviceModel/SnmpModel",
	"staticdata":           "/DeviceModel/SystemData",
	"systemdatainterface":  "/DataPush/DataInterface",
	"systemdatatemplete":   "/DataPush/DataTemplete",
	"systemimage":          "/DeviceModel/SystemData",
	"systemparams":         "/Setting/SystemParams",
	"taskplan":             "/TaskPlan",
	"user":                 "/Setting/UserManager",
	"video":                "/VideoManager/videoList",
	"virtualdevice":        "/DeviceModel/VirtualDevice",
	"webcomponent":         "/Application",
}

// actionMenuPathOverrides 控制器内按动作细分的菜单路径（原版 apiPermissionMap 明确条目）。
var actionMenuPathOverrides = map[string]string{
	"alarm|getcurrentalarmlist":             "/RealTimeAlarm",
	"alarm|getcurrentshieldalarmlist":       "/AlarmStrategy/AlarmRestoreMask",
	"customreport|datasets":                 "/Reporting/DataHistory",
	"customreport|datasourcecolumns":        "/Reporting/DataHistory",
	"customreport|datasources":              "/Reporting/DataHistory",
	"customreport|datasourcesqlpreview":     "/Reporting/DataHistory",
	"customreport|datasourcetables":         "/Reporting/DataHistory",
	"customreport|datasourcevalues":         "/Reporting/DataHistory",
	"customreport|previewdataset":           "/Reporting/DataHistory",
	"customreport|schemes":                  "/Reporting/DataHistory",
	"customreport|savescheme":               "/Reporting/DataHistory",
	"customreport|deletescheme":             "/Reporting/DataHistory",
	"customreport|createevent":              "/Reporting/DiyReportTemplete",
	"customreport|updateevent":              "/Reporting/DiyReportTemplete",
	"customreport|deleteevent":              "/Reporting/DiyReportTemplete",
	"customreport|events":                   "/Reporting/DiyReportTemplete",
	"customreport|executereport":            "/Reporting/DiyReportTemplete",
	"customreport|runs":                     "/Reporting/DiyReportTemplete",
	"customreport|downloadrun":              "/Reporting/DiyReportTemplete",
	"customreport|retryrun":                 "/Reporting/DiyReportTemplete",
	"customreport|publish":                  "/Reporting/DiyReportTemplete",
	"customreport|versions":                 "/Reporting/DiyReportTemplete",
	"customreport|version":                  "/Reporting/DiyReportTemplete",
	"customreport|publishedversion":         "/Reporting/DiyReportTemplete",
	"customreport|retention":                "/Reporting/DiyReportTemplete",
	"customreport|archivedirs":              "/Reporting/DiyReportTemplete",
	"customreport|groups":                   "/Reporting/DiyReportTemplete",
	"customreport|creategroup":              "/Reporting/DiyReportTemplete",
	"customreport|updategroup":              "/Reporting/DiyReportTemplete",
	"customreport|deletegroup":              "/Reporting/DiyReportTemplete",
	"maintenance|planlist":                  "/Maintenance/Plan",
	"maintenance|planadd":                   "/Maintenance/Plan",
	"maintenance|planedit":                  "/Maintenance/Plan",
	"maintenance|plandelete":                "/Maintenance/Plan",
	"maintenance|repairlist":                "/Maintenance/Repair",
	"maintenance|repairadd":                 "/Maintenance/Repair",
	"maintenance|repairdelete":              "/Maintenance/Repair",
	"maintenance|repaircreateorder":         "/Maintenance/Repair",
	"maintenance|workorderlist":             "/Maintenance/WorkOrder",
	"maintenance|workorderedit":             "/Maintenance/WorkOrder",
	"maintenance|workorderdelete":           "/Maintenance/WorkOrder",
	"maintenance|myworkorderlist":           "/Maintenance/MyWorkOrder",
	"maintenance|myworkorderedit":           "/Maintenance/MyWorkOrder",
	"maintenance|archivelist":               "/Maintenance/DeviceArchive",
	"maintenance|archiveadd":                "/Maintenance/DeviceArchive",
	"maintenance|archiveedit":               "/Maintenance/DeviceArchive",
	"maintenance|archivedelete":             "/Maintenance/DeviceArchive",
	"report|getalarmhistorylist":            "/Reporting/AlarmHistory",
	"report|getvideoalarmhistorylist":       "/Reporting/AlarmHistory",
	"report|getdatahistorylist":             "/Reporting/DataHistory",
	"report|getdiydatahistorylist":          "/Reporting/DataHistory",
	"report|getdatahistoryreport":           "/Reporting/DataHistory",
	"report|gettrendchartdata":              "/Reporting/DataHistory",
	"report|gettrendchartdatabydate":        "/Reporting/DataHistory",
	"report|getchartdatahistorylist":        "/Reporting/DataHistory",
	"report|gethistoryhour":                 "/Reporting/DataHistory",
	"report|gethistorydaydifferencereport":  "/Reporting/DataHistory",
	"report|gethistoryweeklydifferencereport": "/Reporting/DataHistory",
	"report|gethistorymonthdifferencereport":  "/Reporting/DataHistory",
	"report|gethistoryyeardifferencereport":   "/Reporting/DataHistory",
	"report|gethistorydiydifferencereport":    "/Reporting/DataHistory",
	"report|getreportqueryschemelist":         "/Reporting/DataHistory",
	"report|savereportqueryscheme":            "/Reporting/DataHistory",
	"report|deletereportqueryscheme":          "/Reporting/DataHistory",
	"report|testchartdata":                    "/Reporting/DataHistory",
	"video|ptzcontrol":                        "/VideoManager/videoList",
	"video|setvideorecord":                    "/VideoManager/videoList",
	"video|setvideostopors":                   "/VideoManager/videoList",
	"video|setvideostartorstop":               "/VideoManager/videoList",
	"user|getuserinfo":                        "",
	"user|setuserinfo":                        "",
	"user|setuserpassword":                    "",
	"user|uploadavatar":                       "",
	"user|routes":                             "",
	"user|getaccesstokenlist":                 "",
	"user|createaccesstoken":                  "",
	"user|delaccesstoken":                     "",
	"project|projectlist":                     "",
	"project|getproject":                      "",
	"project|getprojectinfo":                  "",
	"project|projectinfo":                     "",
	"project|list":                            "",
	"project|get":                             "",
}

// apiPermissionMap 由路由表生成的全量 API → 菜单路径/操作映射。
var apiPermissionMap = buildAPIPermissionMap()

func buildAPIPermissionMap() []apiPermissionEntry {
	entries := make([]apiPermissionEntry, 0, len(originalRoutes)*2)
	for _, route := range originalRoutes {
		for _, mapping := range strings.Split(route.Mapping, ";") {
			mapping = strings.TrimSpace(mapping)
			colon := strings.IndexByte(mapping, ':')
			if colon < 0 {
				continue
			}
			action := strings.TrimSpace(mapping[colon+1:])
			op := routeOperationFor(route.Controller, action, route.Path)
			menu := apiMenuPathFor(route.Controller, action, route.Path)
			entries = append(entries, apiPermissionEntry{
				Path:       route.Path,
				Controller: route.Controller,
				Action:     action,
				MenuPath:   menu,
				Operation:  op,
			})
		}
	}
	return entries
}

// apiMenuPathFor 计算 API 对应的菜单路由路径（空串表示该接口仅需登录，不做菜单权限判定）。
func apiMenuPathFor(controller, action, path string) string {
	key := strings.ToLower(strings.TrimSpace(controller)) + "|" + strings.ToLower(strings.TrimSpace(action))
	if override, ok := actionMenuPathOverrides[key]; ok {
		return override
	}
	ctrl := strings.ToLower(strings.TrimSpace(controller))
	// CustomReport 特例：报表事件/运行/模板归到 DiyReportTemplete，数据集/方案归到 DataHistory。
	if ctrl == "customreport" {
		lowerPath := strings.ToLower(path)
		if strings.Contains(lowerPath, "/dataset") || strings.Contains(lowerPath, "scheme") {
			return "/Reporting/DataHistory"
		}
		return "/Reporting/DiyReportTemplete"
	}
	if menu, ok := controllerMenuPaths[ctrl]; ok {
		return menu
	}
	// 未登记的控制器：由路径首段推断为菜单路径（保持原版 /PascalCase 风格）。
	return ""
}

// permissionExemptRoute 仅需登录、不参与菜单权限判定的用户自助/项目选择接口。
func permissionExemptRoute(controller, action, path string) bool {
	key := strings.ToLower(strings.TrimSpace(controller)) + "|" + strings.ToLower(strings.TrimSpace(action))
	switch key {
	case "user|getuserinfo", "user|setuserinfo", "user|setuserpassword", "user|uploadavatar",
		"user|routes", "user|getaccesstokenlist", "user|createaccesstoken", "user|delaccesstoken",
		"project|projectlist", "project|getproject", "project|getprojectinfo", "project|projectinfo",
		"project|list", "project|get",
		"main|index", "authlicense|getlicense", "authlicense|savelicense":
		return true
	}
	lower := strings.ToLower(strings.TrimSpace(path))
	switch lower {
	case "/routes", "/getuserinfo", "/setuserinfo", "/setuserpassword", "/uploadavatar",
		"/getaccesstokenlist", "/createaccesstoken", "/delaccesstoken",
		"/projectlist", "/getproject", "/getprojectinfo", "/logout":
		return true
	}
	return false
}

// lookupAPIPermission 返回 API 的菜单路径与规范操作；空操作表示拒绝。
func lookupAPIPermission(controller, action, path string) (string, string) {
	menu := apiMenuPathFor(controller, action, path)
	op := routeOperationFor(controller, action, path)
	if op == "" {
		op = inferOperationFromPath(path)
	}
	return menu, op
}

// inferOperationFromPath 原版回退：按路径/动作语义推断规范操作。
func inferOperationFromPath(path string) string {
	lower := strings.ToLower(strings.TrimSpace(path))
	switch {
	case strings.Contains(lower, "delete") || strings.Contains(lower, "del") || strings.Contains(lower, "remove"):
		return "delete"
	case strings.Contains(lower, "add") || strings.Contains(lower, "create") || strings.Contains(lower, "upload") || strings.Contains(lower, "import"):
		return "edit"
	case strings.Contains(lower, "edit") || strings.Contains(lower, "update") || strings.Contains(lower, "save") || strings.Contains(lower, "set"):
		return "edit"
	case strings.Contains(lower, "list") || strings.Contains(lower, "get") || strings.Contains(lower, "query") || strings.Contains(lower, "export") || strings.Contains(lower, "download"):
		return "view"
	case strings.Contains(lower, "execute") || strings.Contains(lower, "run") || strings.Contains(lower, "trigger"):
		return "execute"
	}
	return "view"
}

// permissionOperationsFor 按菜单键（支持精确、大小写无关、前缀通配与 "*"）查找操作集合。
func permissionOperationsFor(perm rolePermission, menuPath string) ([]string, bool) {
	if menuPath == "" {
		return nil, false
	}
	normTarget := strings.ToLower(strings.TrimRight(strings.TrimSpace(menuPath), "/"))
	for key, ops := range perm {
		normKey := strings.ToLower(strings.TrimRight(strings.TrimSpace(strings.ReplaceAll(key, `\/`, `/`)), "/"))
		if normKey == "*" || normKey == normTarget {
			return ops, true
		}
		if strings.HasSuffix(normKey, "/*") {
			prefix := strings.TrimSuffix(normKey, "*")
			if strings.HasPrefix(normTarget+"/", prefix) {
				return ops, true
			}
		}
		if strings.HasSuffix(normKey, "/**") {
			prefix := strings.TrimSuffix(normKey, "**")
			if strings.HasPrefix(normTarget, prefix) {
				return ops, true
			}
		}
	}
	return nil, false
}

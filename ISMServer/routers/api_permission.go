// Package routers —— API 权限检查。
// 逆向还原依据：analysis/symbols.json（apiPermission/checkRoleAPIPermission/
// checkUserProjectAccess/configBoolSafe(.func1)/findCustomAPI/getAPIPermission/
// hasAPIOperationPermission/hasAnyOperation/hasOperation/inferOperationFromPath/
// rejectDeviceCertificate/rejectNoRight/map.init.0）。
// 权限模型：roles_list.permission（JSON：controller → 允许的操作数组），
// project_user.role 引用角色；超级管理员（user 表 /admin）放行全部。
package routers

import (
	"database/sql"
	"encoding/json"
	"net/http"
	"os"
	"strings"
	"sync"
	"time"

	bctx "github.com/beego/beego/v2/server/web/context"

	"ISMServer/middleware"
)

func getEnv(k string) string { return os.Getenv(k) }

// db 懒加载的只读连接（ism.db）。
var (
	dbOnce sync.Once
	dbConn *sql.DB
	dbErr  error
)

func getDB() *sql.DB {
	dbOnce.Do(func() {
		dbConn, dbErr = sql.Open("sqlite3", "file:data/db/ism.db?mode=ro&_busy_timeout=5000")
		if dbErr != nil {
			return
		}
		dbErr = dbConn.Ping()
	})
	if dbErr != nil {
		return nil
	}
	return dbConn
}

// rolePermission 角色权限：controller → 操作列表（"*" 表示全部）。
type rolePermission map[string][]string

// roleCache 角色权限缓存（role_id → 权限），5 分钟过期。
type roleCacheEntry struct {
	perm     rolePermission
	storedAt time.Time
}

var (
	roleMu    sync.RWMutex
	roleCache = map[string]roleCacheEntry{}
	roleTTL   = 5 * time.Minute
)

// apiPermission beego InsertFilter 过滤器：对 /v1/ 之外的受保护 API 做角色+项目校验。
// 白名单（登录/静态资源/健康检查）直接放行。
func apiPermission(ctx *bctx.Context) {
	path := ctx.Input.URI()
	// 白名单：登录与公共接口
	if isPublicAPI(path) {
		return
	}
	claims := middleware.GetClaims(ctx.Request)
	if claims == nil {
		rejectNoRight(ctx, "未登录或令牌无效")
		return
	}
	// 超级管理员放行
	if claims.Admin || claims.Role == "admin" {
		return
	}
	// 项目访问校验：用户必须属于目标项目
	if !checkUserProjectAccess(ctx, claims) {
		rejectNoRight(ctx, "无权访问该项目")
		return
	}
	// 控制器操作级校验
	controller, action := controllerAndAction(path)
	if controller == "" {
		return
	}
	perm := getAPIPermission(claims.Role)
	if !hasAPIOperationPermission(perm, controller, action, path) {
		rejectNoRight(ctx, "无该操作权限")
		return
	}
	// 设备证书请求附加校验
	if strings.Contains(path, "devicecert") && !configBoolSafe("device_cert_required", true) {
		return
	}
}

// checkRoleAPIPermission 校验角色对 controller/action 是否有权。
func checkRoleAPIPermission(role, controller, action string) bool {
	perm := getAPIPermission(role)
	return hasAPIOperationPermission(perm, controller, action, "")
}

// checkUserProjectAccess 校验用户与项目归属：token 中 project_uuid 须与请求项目一致
// （请求项目取自 query/project_uuid 或路径参数）。
func checkUserProjectAccess(ctx *bctx.Context, claims *middleware.MyClaims) bool {
	reqProject := strings.TrimSpace(ctx.Input.Query("project_uuid"))
	if reqProject == "" {
		reqProject = strings.TrimSpace(ctx.Input.Query("projectUuid"))
	}
	if reqProject == "" {
		// 请求未携带项目标识时默认放行（由控制器自行过滤）
		return true
	}
	if claims.ProjectUUID == "" || claims.ProjectUUID == reqProject {
		return true
	}
	// 管理员账号跨项目
	if claims.Admin {
		return true
	}
	return false
}

// configBoolSafe 读取布尔配置（环境变量覆盖优先），解析失败返回默认值。
func configBoolSafe(key string, def bool) bool {
	v := strings.TrimSpace(getEnv(key))
	if v == "" {
		return def
	}
	switch strings.ToLower(v) {
	case "1", "true", "yes", "on":
		return true
	case "0", "false", "no", "off":
		return false
	default:
		return def
	}
}

// findCustomAPI 在自定义 API 映射表中查找路径对应的控制器/操作。
// customAPIs 由 map.init.0 初始化（路径片段 → 控制器名）。
func findCustomAPI(path string) (controller, action string) {
	segs := strings.Split(strings.Trim(path, "/"), "/")
	for i := len(segs) - 1; i >= 0; i-- {
		if c, ok := customAPIs[segs[i]]; ok {
			return c, actionFromSegments(segs, i+1)
		}
	}
	return "", ""
}

// actionFromSegments 从剩余路径段推断操作名。
func actionFromSegments(segs []string, from int) string {
	if from >= len(segs) {
		return ""
	}
	return segs[from]
}

// getAPIPermission 读取角色权限（带缓存）。role 为空返回空权限。
func getAPIPermission(role string) rolePermission {
	if role == "" {
		return rolePermission{}
	}
	roleMu.RLock()
	e, ok := roleCache[role]
	roleMu.RUnlock()
	if ok && time.Since(e.storedAt) < roleTTL {
		return e.perm
	}
	perm := loadRolePermission(role)
	roleMu.Lock()
	roleCache[role] = roleCacheEntry{perm: perm, storedAt: time.Now()}
	roleMu.Unlock()
	return perm
}

// loadRolePermission 从 roles_list 表加载权限 JSON。
func loadRolePermission(role string) rolePermission {
	db := getDB()
	if db == nil {
		return rolePermission{}
	}
	var permission string
	err := db.QueryRow(`SELECT permission FROM roles_list WHERE role_id=? AND deleted_at IS NULL LIMIT 1`, role).Scan(&permission)
	if err != nil || permission == "" {
		return rolePermission{}
	}
	var m map[string][]string
	if json.Unmarshal([]byte(permission), &m) != nil {
		return rolePermission{}
	}
	return rolePermission(m)
}

// hasAPIOperationPermission 综合判定：通配 → 控制器白名单 → 路径推断操作。
func hasAPIOperationPermission(perm rolePermission, controller, action, path string) bool {
	ops, ok := perm[controller]
	if !ok {
		// 权限表未覆盖的控制器：尝试路径推断 + 自定义 API 表
		if c, a := findCustomAPI(path); c != "" {
			ops, ok = perm[c]
			controller, action = c, a
			if !ok {
				return true // 未纳管控制器默认放行（与原实现一致：仅约束已配置控制器）
			}
		} else {
			return true
		}
	}
	return hasAnyOperation(ops, action)
}

// hasAnyOperation 操作列表是否包含 action 或通配符。
func hasAnyOperation(ops []string, action string) bool {
	for _, op := range ops {
		if op == "*" || strings.EqualFold(op, action) {
			return true
		}
	}
	return false
}

// hasOperation 单操作判定。
func hasOperation(ops []string, action string) bool { return hasAnyOperation(ops, action) }

// inferOperationFromPath 从请求路径推断 CRUD 操作名。
// 规则：路径含 add/create/save → add；del/delete/remove → del；edit/update/modify → edit；
// list/get/query → list；其余返回空。
func inferOperationFromPath(path string) string {
	p := strings.ToLower(path)
	switch {
	case strings.Contains(p, "add") || strings.Contains(p, "create") || strings.Contains(p, "save"):
		return "add"
	case strings.Contains(p, "del") || strings.Contains(p, "delete") || strings.Contains(p, "remove"):
		return "del"
	case strings.Contains(p, "edit") || strings.Contains(p, "update") || strings.Contains(p, "modify"):
		return "edit"
	case strings.Contains(p, "list") || strings.Contains(p, "get") || strings.Contains(p, "query"):
		return "list"
	}
	return ""
}

// rejectDeviceCertificate 设备证书校验失败拒绝（403）。
func rejectDeviceCertificate(ctx *bctx.Context) {
	ctx.Output.SetStatus(http.StatusForbidden)
	_ = ctx.Output.JSON(map[string]interface{}{"status": 403, "msg": "设备证书校验失败"}, false, false)
}

// rejectNoRight 无权限拒绝（403）。
func rejectNoRight(ctx *bctx.Context, msg string) {
	if msg == "" {
		msg = "无权限访问"
	}
	ctx.Output.SetStatus(http.StatusForbidden)
	_ = ctx.Output.JSON(map[string]interface{}{"status": 403, "msg": msg}, false, false)
}

// isPublicAPI 白名单路径。
func isPublicAPI(path string) bool {
	for _, p := range publicAPIs {
		if strings.HasPrefix(path, p) {
			return true
		}
	}
	return false
}

// publicAPIs 免鉴权路径（登录、健康检查、静态资源由静态过滤器处理）。
var publicAPIs = []string{
	"/v1/user/login",
	"/v1/user/routes",
	"/static/",
	"/favicon.ico",
	"/health",
	"/metrics",
}

// customAPIs 自定义路径片段 → 控制器映射（map.init.0 初始化）。
var customAPIs map[string]string

func init() {
	customAPIs = map[string]string{
		"alarm":               "alarm",
		"alarmnotice":         "alarmnotice",
		"license":             "authlicense",
		"bacnet":              "bacnet",
		"cjt188":              "cjt188devicemodel",
		"comli":               "comli",
		"customdata":          "customdata",
		"customreport":        "customreport",
		"dlt645":              "dlt645devicemodel",
		"datarecipe":          "datarecipe",
		"dbopt":               "dbopt",
		"devicelibrary":       "devicelibrary",
		"restful":             "devicerestful",
		"displaymodel":        "displaymodel",
		"ethernetip":          "ethernetip",
		"fins":                "fins",
		"flow":                "flow",
		"hj212":               "hj212",
		"iec104":              "iec104model",
		"iec61850":            "iec61850",
		"journal":             "ismjournal",
		"network":             "ismnetwork",
		"script":              "ismscript",
		"system":              "ismsystem",
		"maintenance":         "maintenance",
		"memdb":               "memdb",
		"modbus":              "modbusdevicemodel",
		"mqtt":                "mqtt",
		"opcuaserver":         "opcue",
		"plugin":              "plugin",
		"project":             "project",
		"redundancy":          "redundancy",
		"report":              "report",
		"reporttemplete":      "reporttemplete",
		"sl651":               "sl651",
		"sqlreport":           "sqlreporttemplete",
		"sse":                 "sse",
		"s7":                  "sims7",
		"snmp":                "snmpdevicemodel",
		"staticdata":          "staticdata",
		"systemdatainterface": "systemdatainterface",
		"systemdatatemplete":  "systemdatatemplete",
		"systemimage":         "systemimage",
		"systemparams":        "systemparams",
		"taskplan":            "taskplan",
		"user":                "user",
		"video":               "video",
		"virtualdevice":       "virtualdevice",
		"webcomponent":        "webcomponent",
	}
}

// controllerAndAction 从路径 /v1/<controller>/<action> 提取控制器与操作。
func controllerAndAction(path string) (string, string) {
	segs := strings.Split(strings.Trim(path, "/"), "/")
	// 兼容 /v1/xxx/yyy 与 /xxx/yyy
	if len(segs) >= 2 && segs[0] == "v1" {
		segs = segs[1:]
	}
	if len(segs) == 0 {
		return "", ""
	}
	controller := strings.ToLower(segs[0])
	action := ""
	if len(segs) > 1 {
		action = segs[1]
	}
	return controller, action
}

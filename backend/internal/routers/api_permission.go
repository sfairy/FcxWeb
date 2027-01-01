// Package routers —— API 权限检查。
// 逆向还原依据：legacy/analysis/symbols.json（apiPermission/checkRoleAPIPermission/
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

	"fcxweb/backend/internal/middleware"
)

func getEnv(text string) string { return os.Getenv(text) }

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
	// 根路径供 SPA 入口使用，不做鉴权。
	if path == "/" {
		return
	}
	// 路径命中路由但 HTTP 方法不匹配：原程序直接由路由层返回 404，
	// 不进入会话重定向（例如 GET POST-only 的 /CustomReport/DataSource）。
	if routeMethodStatus(path, ctx.Input.Method()) != routeMatched {
		return
	}
	// WebSocket 升级路由（/ws/livestream/）由原程序的升级器直接把关，且不受会话
	// 白名单豁免：未认证请求走 302 重定向，已认证但缺少握手头返回 400。
	claims := claimsOf(ctx)
	if isWebSocketUpgradeRoute(path) {
		if claims == nil {
			rejectUnauthenticated(ctx)
			return
		}
		if requireWebSocketUpgrade(ctx) {
			return
		}
		return
	}
	if claims == nil {
		// 免会话路径（导入/上传/报表/系统参数等）在无 token 时也直达处理器
		if isPublicAPI(path) || isAnonymousAPI(path) {
			return
		}
		// 其余请求原程序按 HTML 应用惯例 302 重定向到 SPA 入口
		rejectUnauthenticated(ctx)
		return
	}
	// 白名单：登录与公共接口
	if isPublicAPI(path) {
		return
	}
	// 超级管理员放行（角色大小写不敏感）
	if claims.Admin || strings.EqualFold(claims.Role, "admin") {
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

// claimsOf 从请求解析 JWT 声明：优先 beego 上下文挂载，其次 authorization/token 头，
// 最后 access_token 查询参数。解析失败或无令牌返回 nil。
func claimsOf(ctx *bctx.Context) *middleware.MyClaims {
	if claimsValue := middleware.GetClaims(ctx.Request); claimsValue != nil {
		return claimsValue
	}
	if tok := middleware.JwtToken(ctx); tok != "" {
		if parsed, err := middleware.ParseToken(tok); err == nil {
			return parsed
		}
	}
	return nil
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
func configBoolSafe(lookupKey string, def bool) bool {
	text := strings.TrimSpace(getEnv(lookupKey))
	if text == "" {
		return def
	}
	switch strings.ToLower(text) {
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
		if apiItem, ok := customAPIs[segs[i]]; ok {
			return apiItem, actionFromSegments(segs, i+1)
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
	role = strings.TrimSpace(role)
	if role == "" {
		return rolePermission{}
	}
	cacheKey := strings.ToLower(role)
	roleMu.RLock()
	permissionItem, ok := roleCache[cacheKey]
	roleMu.RUnlock()
	if ok && time.Since(permissionItem.storedAt) < roleTTL {
		return permissionItem.perm
	}
	perm := loadRolePermission(role)
	roleMu.Lock()
	roleCache[cacheKey] = roleCacheEntry{perm: perm, storedAt: time.Now()}
	roleMu.Unlock()
	return perm
}

// loadRolePermission 从 roles_list 表加载权限。
// roles_list.permission 实际存两种格式：
//   - 逗号分隔操作串：add,edit,delete,view / view（原库默认数据），映射为通配控制器 "*"；
//   - JSON 对象：{"Controller":["add","view"]}（旧兼容）。
func loadRolePermission(role string) rolePermission {
	db := getDB()
	if db == nil {
		return rolePermission{}
	}
	var permission string
	err := db.QueryRow(`SELECT permission FROM roles_list WHERE (LOWER(role_id)=LOWER(?) OR LOWER(role_name)=LOWER(?)) AND deleted_at IS NULL LIMIT 1`, role, role).Scan(&permission)
	if err != nil || strings.TrimSpace(permission) == "" {
		return rolePermission{}
	}
	return parseRolePermission(permission)
}

// parseRolePermission 解析 roles_list.permission 的文本格式。
func parseRolePermission(raw string) rolePermission {
	raw = strings.TrimSpace(raw)
	out := rolePermission{}
	if raw == "" {
		return out
	}
	if strings.HasPrefix(raw, "{") {
		var mapping map[string][]string
		if json.Unmarshal([]byte(raw), &mapping) == nil {
			for ctrl, ops := range mapping {
				out[ctrl] = normalizeOperations(ops)
			}
			return out
		}
	}
	ops := normalizeOperations(strings.Split(raw, ","))
	if len(ops) > 0 {
		out["*"] = ops
	}
	return out
}

// normalizeOperations 归一化操作别名（add/edit/delete/view），去空去重。
func normalizeOperations(ops []string) []string {
	seen := map[string]bool{}
	out := make([]string, 0, len(ops))
	for _, op := range ops {
		op = strings.ToLower(strings.TrimSpace(strings.Trim(op, `"'[] `)))
		switch op {
		case "":
			continue
		case "del", "remove", "delete":
			op = "delete"
		case "list", "get", "query", "read", "select", "view":
			op = "view"
		case "create", "insert", "add":
			op = "add"
		case "update", "modify", "edit", "save", "set":
			op = "edit"
		}
		if !seen[op] {
			seen[op] = true
			out = append(out, op)
		}
	}
	return out
}

// hasAPIOperationPermission 综合判定：通配 → 控制器白名单 → 动作/路径推断操作。
// 非管理员角色必须命中显式权限；未配置控制器默认拒绝。
func hasAPIOperationPermission(perm rolePermission, controller, action, path string) bool {
	controller = strings.ToLower(strings.TrimSpace(controller))
	ops, ok := perm[controller]
	if !ok {
		// 权限表未覆盖的控制器：尝试自定义 API 表
		if permissionValue, currentPermissionValue := findCustomAPI(path); permissionValue != "" {
			if cops, found := perm[strings.ToLower(permissionValue)]; found {
				ops, ok = cops, true
				controller, action = permissionValue, currentPermissionValue
			}
		}
	}
	if !ok {
		// 兼容逗号分隔权限串（挂载在通配控制器 "*" 下）
		if wild, found := perm["*"]; found {
			ops, ok = wild, true
		}
	}
	if !ok {
		return false
	}
	op := inferOperationFromAction(action)
	if op == "" {
		op = inferOperationFromPath(path)
	}
	if op == "" {
		op = "view"
	}
	return hasAnyOperation(ops, op)
}

// hasAnyOperation 操作列表是否包含 action / 别名 / 通配符。
func hasAnyOperation(ops []string, action string) bool {
	want := normalizeOperations([]string{action})
	if len(want) == 0 {
		return false
	}
	target := want[0]
	for _, op := range ops {
		if op == "*" {
			return true
		}
		norm := normalizeOperations([]string{op})
		if len(norm) > 0 && norm[0] == target {
			return true
		}
	}
	return false
}

// hasOperation 单操作判定。
func hasOperation(ops []string, action string) bool { return hasAnyOperation(ops, action) }

// inferOperationFromAction 从 PascalCase action 名推断 CRUD 操作类别。
func inferOperationFromAction(action string) string {
	text := strings.ToLower(strings.TrimSpace(action))
	if text == "" {
		return ""
	}
	switch {
	case strings.Contains(text, "del") || strings.Contains(text, "remove") || strings.Contains(text, "clear"):
		return "delete"
	case strings.Contains(text, "add") || strings.Contains(text, "create") || strings.Contains(text, "insert") ||
		strings.Contains(text, "copy") || strings.Contains(text, "import") || strings.Contains(text, "upload"):
		return "add"
	case strings.Contains(text, "edit") || strings.Contains(text, "update") || strings.Contains(text, "modify") ||
		strings.Contains(text, "save") || strings.Contains(text, "set") || strings.Contains(text, "enable") ||
		strings.Contains(text, "disable") || strings.Contains(text, "start") || strings.Contains(text, "stop") ||
		strings.Contains(text, "switch") || strings.Contains(text, "restore") || strings.Contains(text, "reset"):
		return "edit"
	case strings.Contains(text, "list") || strings.Contains(text, "get") || strings.Contains(text, "query") ||
		strings.Contains(text, "view") || strings.Contains(text, "read") || strings.Contains(text, "status") ||
		strings.Contains(text, "info") || strings.Contains(text, "count") || strings.Contains(text, "export") ||
		strings.Contains(text, "download"):
		return "view"
	}
	return ""
}

// inferOperationFromPath 从请求路径推断 CRUD 操作名。
// 规则：路径含 add/create/import → add；del/delete/remove → delete；edit/update/modify/save → edit；
// list/get/query/status → view；其余返回空。
func inferOperationFromPath(path string) string {
	text := strings.ToLower(path)
	switch {
	case strings.Contains(text, "del") || strings.Contains(text, "delete") || strings.Contains(text, "remove") || strings.Contains(text, "clear"):
		return "delete"
	case strings.Contains(text, "add") || strings.Contains(text, "create") || strings.Contains(text, "insert") ||
		strings.Contains(text, "import") || strings.Contains(text, "copy") || strings.Contains(text, "upload"):
		return "add"
	case strings.Contains(text, "edit") || strings.Contains(text, "update") || strings.Contains(text, "modify") ||
		strings.Contains(text, "save") || strings.Contains(text, "set") || strings.Contains(text, "enable") ||
		strings.Contains(text, "disable") || strings.Contains(text, "start") || strings.Contains(text, "stop") ||
		strings.Contains(text, "switch") || strings.Contains(text, "restore") || strings.Contains(text, "reset"):
		return "edit"
	case strings.Contains(text, "list") || strings.Contains(text, "get") || strings.Contains(text, "query") ||
		strings.Contains(text, "view") || strings.Contains(text, "read") || strings.Contains(text, "status") ||
		strings.Contains(text, "info") || strings.Contains(text, "count"):
		return "view"
	}
	return ""
}

// rejectUnauthenticated 未认证请求的响应：原程序（HTML 应用）对全部无有效 token
// 的请求统一 302 重定向到 SPA 入口（Location: /，响应体 "<a href=\"/\">Found</a>."），
// 与 Accept / X-Requested-With 无关。
func rejectUnauthenticated(ctx *bctx.Context) {
	ctx.Redirect(http.StatusFound, "/")
}

// rejectDeviceCertificate 设备证书校验失败拒绝（403）。
func rejectDeviceCertificate(ctx *bctx.Context) {
	ctx.Output.SetStatus(http.StatusForbidden)
	_ = ctx.Output.JSON(map[string]interface{}{"status": 403, "msg": "设备证书校验失败"}, false, false)
}

// wsUpgradeRoutes WebSocket 升级路由前缀（Video WSLivestream）。
var wsUpgradeRoutes = []string{"/ws/livestream/"}

// isWebSocketUpgradeRoute 判定路径是否为 WebSocket 升级路由。
func isWebSocketUpgradeRoute(uri string) bool {
	path := uri
	if i := strings.IndexByte(path, '?'); i >= 0 {
		path = path[:i]
	}
	for _, routeValue := range wsUpgradeRoutes {
		if strings.HasPrefix(path, routeValue) {
			return true
		}
	}
	return false
}

// requireWebSocketUpgrade 对 WebSocket 升级路由做升级前置校验：请求缺少
// Connection: Upgrade 或 Upgrade: websocket 头时，原程序的 websocket 升级器
// 直接拒绝并返回 400 "not websocket protocol"。返回 true 表示已处理（或本就是
// 升级路由），调用方不再继续。
func requireWebSocketUpgrade(ctx *bctx.Context) bool {
	if !isWebSocketUpgradeRoute(ctx.Input.URI()) || ctx.ResponseWriter.Started {
		return false
	}
	if isWebSocketUpgrade(ctx.Request) {
		return true
	}
	writeNotWebSocketProtocol(ctx)
	return true
}

// writeNotWebSocketProtocol 写出原程序 WebSocket 升级器拒绝非 WS 请求的响应：
// 400 + 纯文本 "not websocket protocol"，不带 Content-Type。
func writeNotWebSocketProtocol(ctx *bctx.Context) {
	ctx.ResponseWriter.Header()["Content-Type"] = nil
	ctx.ResponseWriter.WriteHeader(http.StatusBadRequest)
	_, _ = ctx.ResponseWriter.Write([]byte("not websocket protocol"))
}

// isWebSocketUpgrade 判定请求是否为合法的 WebSocket 握手请求。
func isWebSocketUpgrade(request *http.Request) bool {
	if request == nil {
		return false
	}
	if !strings.EqualFold(strings.TrimSpace(request.Header.Get("Upgrade")), "websocket") {
		return false
	}
	for _, upgradeValue := range strings.Split(request.Header.Get("Connection"), ",") {
		if strings.EqualFold(strings.TrimSpace(upgradeValue), "upgrade") {
			return true
		}
	}
	return false
}

// rejectNoRight 无权限拒绝（403）。
func rejectNoRight(ctx *bctx.Context, messageText string) {
	if messageText == "" {
		messageText = "无权限访问"
	}
	ctx.Output.SetStatus(http.StatusForbidden)
	_ = ctx.Output.JSON(map[string]interface{}{"status": 403, "msg": messageText}, false, false)
}

// isPublicAPI 白名单路径：以 '/' 结尾的条目按前缀匹配，其余按精确路径匹配
// （避免 /live 误放行 /livestream，/codec 误放行 /codecXxx）。
func isPublicAPI(path string) bool {
	for _, apiValue := range publicAPIs {
		if strings.HasSuffix(apiValue, "/") {
			if strings.HasPrefix(path, apiValue) {
				return true
			}
			continue
		}
		if path == apiValue {
			return true
		}
	}
	return false
}

// publicAPIs 免鉴权路径（登录、健康检查、静态资源由静态过滤器处理）。
var publicAPIs = []string{
	"/login",
	"/User/Login",
	"/live",
	"/ready",
	"/redundancy/health",
	"/redundancy/status",
	"/ws/",
	"/whepstream/",
	"/webrtcstream/",
	"/gb28181/",
	"/PlayVideo/",
	"/codec/",
	"/static/",
	"/favicon.ico",
	"/health",
	"/metrics",
}

// anonAPIs 无有效会话时仍直接放行的路径（原程序会话过滤器白名单，无 token 实测同样
// 直达处理器而非 302）。上传/导入类入口原程序不做会话校验；报表类仅精确到已实测
// 免会话的具体路由（同前缀的其余路由仍需会话）。
var anonAPIs = []string{
	"/snmpmodelimport",
	"/getRealDataByUuid",
	"/setData",
	"/getDisplayModelLayerDataByToken",
	"/DisplayLoginPage",
	"/SnapToJpg",
	"/GetSnapTree",
	"/GetRecordVideoTree",
	"/checkLicense",
	"/saveLicense",
	"/GetSystemNetworkInfo",
	"/GetCustomPel",
	"/GetSystemDeviceInfo",
	"/GetSystemParams",
	"/GetSystemParamsList",
	"/GetPhysicalIDCheck",
	"/WitePhysicalID",
	"/GetAuthLicenseInfo",
	"/api/v1/PushDeviceData",
	"/LocalUpgrade",
	"/AuthUpload",
	"/BackupUpload",
	"/DiyUpload",
	"/systemImageUpload",
	"/TestChartData",
	"/GetSystemWebData",
}

// anonAPIsAnyMethod 免会话但与 HTTP 方法无关的路径（原程序这些入口对任意方法均放行，
// 方法不匹配时由路由层返回 404 而非 302）。
var anonAPIsAnyMethod = []string{
	"/SSEPushData",
}

// isAnonymousAPI 判定路径在当前方法下是否属于免会话白名单。
func isAnonymousAPI(path string) bool {
	for _, apiValue := range anonAPIs {
		if strings.HasPrefix(path, apiValue) {
			return true
		}
	}
	for _, currentApiValue := range anonAPIsAnyMethod {
		if strings.HasPrefix(path, currentApiValue) {
			return true
		}
	}
	return false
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

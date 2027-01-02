// Package routers —— 统一鉴权策略与 RBAC 检查（严格安全模式）。
// 路由分为 public / authenticated / admin 三类；控制器+动作显式映射到规范操作，
// 未知路由或未知动作默认拒绝；项目上下文缺失或成员不匹配 fail-closed。
package routers

import (
	"bytes"
	"crypto/sha256"
	"crypto/x509"
	"database/sql"
	"encoding/hex"
	"encoding/json"
	"net/http"
	"os"
	"strings"
	"sync"
	"time"

	bctx "github.com/beego/beego/v2/server/web/context"

	"fcxweb/backend/internal/config"
	"fcxweb/backend/internal/license"
	"fcxweb/backend/internal/middleware"
)

func getEnv(text string) string { return os.Getenv(text) }

var (
	dbOnce sync.Once
	dbConn *sql.DB
	dbErr  error
)

func getDB() *sql.DB {
	dbOnce.Do(func() {
		dbConn, dbErr = sql.Open("sqlite3", "file:"+config.DBPath()+"?mode=ro&_busy_timeout=5000")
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

// rolePermission 角色权限：controller → 操作列表。
type rolePermission map[string][]string

type roleCacheEntry struct {
	perm     rolePermission
	storedAt time.Time
}

var (
	roleMu    sync.RWMutex
	roleCache = map[string]roleCacheEntry{}
	roleTTL   = 5 * time.Minute
)

// InvalidateRoleCache 清空角色权限缓存（角色变更/删除后立即生效）。
func InvalidateRoleCache() {
	roleMu.Lock()
	roleCache = map[string]roleCacheEntry{}
	roleMu.Unlock()
}

// InvalidateRoleCacheFor 清空指定角色权限缓存。
func InvalidateRoleCacheFor(role string) {
	roleMu.Lock()
	delete(roleCache, strings.ToLower(strings.TrimSpace(role)))
	roleMu.Unlock()
}

// apiPermission 统一鉴权过滤器。
func apiPermission(ctx *bctx.Context) {
	path := ctx.Input.URI()
	method := ctx.Input.Method()
	if path == "/" {
		return
	}
	if routeMethodStatus(path, method) != routeMatched {
		return
	}
	if path == "/WitePhysicalID" {
		ctx.Output.SetStatus(http.StatusGone)
		_ = ctx.Output.JSON(map[string]interface{}{"code": 410, "msg": "接口拼写错误已下线，请使用 /WritePhysicalID"}, false, false)
		return
	}
	claims := middleware.Authenticate(ctx)
	if isPublicRoute(path, method) {
		return
	}
	if isPublicAPI(path) {
		return
	}
	if claims == nil {
		rejectUnauthenticated(ctx)
		return
	}
	if !claims.IsAPIToken && claims.MustChangePassword && !mustChangeAllowedRoute(path, method) {
		rejectNoRight(ctx, "首次登录或管理员重置密码后必须先修改密码")
		return
	}
	if claims.IsAPIToken {
		if !isAPITokenAllowedRoute(path, method) {
			rejectNoRight(ctx, "API 令牌无权访问该接口")
			return
		}
		if !apiTokenHasScope(claims.TokenScopes) {
			rejectNoRight(ctx, "API 令牌作用域不足")
			return
		}
		return
	}
	controller, action := resolveRoute(path, method)
	if controller == "" {
		rejectNoRight(ctx, "未定义的路由策略")
		return
	}
	if !claims.Admin && !checkDeviceCertificateBinding(ctx, claims) {
		rejectDeviceCertificate(ctx)
		return
	}
	if claims.Admin {
		return
	}
	if isAdminOnlyRoute(controller, action, path) {
		rejectNoRight(ctx, "需要管理员权限")
		return
	}
	if !checkUserProjectAccess(ctx, claims, controller, action) {
		rejectNoRight(ctx, "无权访问该项目或缺少项目上下文")
		return
	}
	perm := getAPIPermission(claims.Role)
	if !hasAPIOperationPermission(perm, controller, action, path) {
		rejectNoRight(ctx, "无该操作权限")
		return
	}
}

// resolveRoute 根据请求路径与方法在路由表中解析真实 Controller 与动作名。
func resolveRoute(path, method string) (string, string) {
	if path == "/WritePhysicalID" {
		return "FcxWebSystem", "WitePhysicalID"
	}
	if path == "/GetMonibucaVideoList" {
		return "Video", "GetMonibucaVideoList"
	}
	for _, route := range originalRoutes {
		if !routePathMatch(route.Path, path) {
			continue
		}
		for _, entry := range strings.Split(route.Mapping, ";") {
			entry = strings.TrimSpace(entry)
			colon := strings.IndexByte(entry, ':')
			if colon < 0 {
				continue
			}
			spec := strings.ToLower(strings.TrimSpace(entry[:colon]))
			matched := false
			for _, m := range strings.Split(spec, ",") {
				m = strings.TrimSpace(m)
				if m == "*" {
					if strings.EqualFold(method, http.MethodGet) || strings.EqualFold(method, http.MethodPost) {
						matched = true
					}
				} else if strings.EqualFold(m, method) {
					matched = true
				}
			}
			if matched {
				return route.Controller, strings.TrimSpace(entry[colon+1:])
			}
		}
	}
	return "", ""
}

// checkRoleAPIPermission 校验角色对 controller/action 是否有权。
func checkRoleAPIPermission(role, controller, action string) bool {
	perm := getAPIPermission(role)
	return hasAPIOperationPermission(perm, controller, action, "")
}

// requestProjectUUID 统一解析项目上下文：Header ProjectUuid / Query / Body JSON。
func requestProjectUUID(ctx *bctx.Context) string {
	if ctx == nil || ctx.Request == nil {
		return ""
	}
	for _, header := range []string{"ProjectUuid", "Project-Uuid", "X-Project-Uuid", "ProjectUUID"} {
		if v := strings.TrimSpace(ctx.Request.Header.Get(header)); v != "" {
			return v
		}
	}
	for _, key := range []string{"project_uuid", "projectUuid", "ProjectUuid", "ProjectUUID", "project_id", "projectid"} {
		if v := strings.TrimSpace(ctx.Input.Query(key)); v != "" {
			return v
		}
	}
	body := ctx.Input.RequestBody
	if len(bytes.TrimSpace(body)) > 0 {
		var doc map[string]interface{}
		if json.Unmarshal(body, &doc) == nil {
			for _, key := range []string{"project_uuid", "projectUuid", "ProjectUuid", "ProjectUUID", "project_id", "projectid"} {
				if v, ok := doc[key].(string); ok && strings.TrimSpace(v) != "" {
					return strings.TrimSpace(v)
				}
			}
		}
	}
	_ = ctx.Request.ParseForm()
	for _, key := range []string{"project_uuid", "projectUuid", "ProjectUuid", "ProjectUUID", "project_id", "projectid"} {
		if v := strings.TrimSpace(ctx.Request.FormValue(key)); v != "" {
			return v
		}
	}
	return ""
}

// mustChangeAllowedRoute 强制改密状态下仅放行读取本人信息、改密和注销接口。
func mustChangeAllowedRoute(path, method string) bool {
	path = strings.TrimRight(path, "/")
	switch path {
	case "/GetUserInfo", "/User/GetUserInfo":
		return true
	case "/SetUserPassword", "/User/SetUserPassword":
		return strings.EqualFold(method, http.MethodPost)
	case "/logout", "/User/Logout":
		return strings.EqualFold(method, http.MethodPost)
	}
	return false
}

// projectIndependentRoute 判定路由是否不要求项目上下文（用户自身/全局菜单等）。
func projectIndependentRoute(controller, action string) bool {
	ctrl := strings.ToLower(strings.TrimSpace(controller))
	act := strings.ToLower(strings.TrimSpace(action))
	switch {
	case ctrl == "main":
		return true
	case ctrl == "user":
		switch act {
		case "getuserinfo", "setuserinfo", "setuserpassword", "uploadavatar",
			"getaccesstokenlist", "createaccesstoken", "delaccesstoken", "routes", "adminresetpassword":
			return true
		}
	case ctrl == "project":
		switch act {
		case "list", "get", "add", "edit", "del", "projectlist", "getproject", "getprojectinfo", "projectinfo":
			return true
		}
	case ctrl == "fcxwebjournal":
		return true
	case ctrl == "authlicense":
		return true
	}
	return false
}

// checkUserProjectAccess 校验项目归属（fail-closed）。
func checkUserProjectAccess(ctx *bctx.Context, claims *middleware.MyClaims, controller, action string) bool {
	if claims == nil {
		return false
	}
	if claims.Admin {
		return true
	}
	if projectIndependentRoute(controller, action) {
		return true
	}
	reqProject := requestProjectUUID(ctx)
	if reqProject == "" {
		return false
	}
	if claims.ProjectUUID != "" && claims.ProjectUUID != reqProject {
		return false
	}
	db := getDB()
	if db == nil {
		return false
	}
	var projectCount int
	if err := db.QueryRow(`SELECT COUNT(1) FROM project_lists WHERE uuid = ? AND deleted_at IS NULL`, reqProject).Scan(&projectCount); err != nil || projectCount == 0 {
		return false
	}
	var ownerCount int
	_ = db.QueryRow(`SELECT COUNT(1) FROM project_lists WHERE uuid = ? AND deleted_at IS NULL AND LOWER(creator_uuid) = LOWER(?)`, reqProject, claims.UUID).Scan(&ownerCount)
	if ownerCount > 0 {
		return true
	}
	var memberCount int
	err := db.QueryRow(`SELECT COUNT(1) FROM project_user WHERE project_uuid = ? AND deleted_at IS NULL AND (LOWER(uuid) = LOWER(?) OR LOWER(admin_uuid) = LOWER(?) OR LOWER(username) = LOWER(?))`, reqProject, claims.UUID, claims.UUID, claims.Username).Scan(&memberCount)
	return err == nil && memberCount > 0
}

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

func findCustomAPI(path string) (controller, action string) {
	segs := strings.Split(strings.Trim(path, "/"), "/")
	for i := len(segs) - 1; i >= 0; i-- {
		if apiItem, ok := customAPIs[segs[i]]; ok {
			return apiItem, actionFromSegments(segs, i+1)
		}
	}
	return "", ""
}

func actionFromSegments(segs []string, from int) string {
	if from >= len(segs) {
		return ""
	}
	return segs[from]
}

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
				out[strings.ToLower(strings.TrimSpace(ctrl))] = normalizeOperations(ops)
			}
		}
		return out
	}
	return out
}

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
		if op == "*" {
			continue
		}
		if !seen[op] {
			seen[op] = true
			out = append(out, op)
		}
	}
	return out
}

func hasAPIOperationPermission(perm rolePermission, controller, action, path string) bool {
	controller = strings.ToLower(strings.TrimSpace(controller))
	action = strings.ToLower(strings.TrimSpace(action))
	op := routeOperationFor(controller, action, path)
	if op == "" {
		return false
	}
	if ops, ok := perm[controller]; ok && hasAnyOperation(ops, op) {
		return true
	}
	if permissionValue, _ := findCustomAPI(path); permissionValue != "" {
		if cops, found := perm[strings.ToLower(permissionValue)]; found && hasAnyOperation(cops, op) {
			return true
		}
	}
	return false
}

func hasAnyOperation(ops []string, action string) bool {
	want := normalizeOperations([]string{action})
	if len(want) == 0 {
		return false
	}
	target := want[0]
	for _, op := range ops {
		norm := normalizeOperations([]string{op})
		if len(norm) > 0 && norm[0] == target {
			return true
		}
	}
	return false
}

func hasOperation(ops []string, action string) bool { return hasAnyOperation(ops, action) }

// routeOperationFor 从显式路由操作表读取规范操作；未知动作返回空（调用方拒绝）。
func routeOperationFor(controller, action, path string) string {
	action = strings.ToLower(strings.TrimSpace(action))
	controller = strings.ToLower(strings.TrimSpace(controller))
	if controller != "" && action != "" {
		if op, ok := routeControllerActionOperations[controller+"|"+action]; ok {
			return op
		}
	}
	if op, ok := routeActionOperations[action]; ok {
		return op
	}
	return ""
}

// checkDeviceCertificateBinding 对启用设备绑定的账号强制校验客户端证书指纹/序列号/有效期。
// 未配置客户端证书或证书与绑定信息不一致时 fail-closed 拒绝；未启用绑定的账号直接放行。
func checkDeviceCertificateBinding(ctx *bctx.Context, claims *middleware.MyClaims) bool {
	if ctx == nil || ctx.Request == nil || claims == nil {
		return false
	}
	db := getDB()
	if db == nil {
		return false
	}
	var cert *x509.Certificate
	if ctx.Request.TLS != nil && len(ctx.Request.TLS.PeerCertificates) > 0 {
		cert = ctx.Request.TLS.PeerCertificates[0]
	}
	if !verifyDeviceBindingRow(db, claims.UUID, "", cert) {
		return false
	}
	projectUUID := requestProjectUUID(ctx)
	if projectUUID == "" {
		return true
	}
	return verifyProjectUserDeviceBinding(db, projectUUID, claims, cert)
}

func verifyDeviceBindingRow(db *sql.DB, uuid, projectUUID string, cert *x509.Certificate) bool {
	if strings.TrimSpace(uuid) == "" {
		return true
	}
	var enabled sql.NullInt64
	var fingerprint, serial sql.NullString
	var expired sql.NullInt64
	var err error
	if projectUUID != "" {
		err = db.QueryRow(`SELECT COALESCE(device_bind_enabled,0), COALESCE(device_cert_fingerprint,''), COALESCE(device_cert_serial,''),
			CASE WHEN device_cert_expires_at IS NOT NULL AND TRIM(CAST(device_cert_expires_at AS TEXT)) <> '' AND datetime(device_cert_expires_at) <= datetime('now') THEN 1 ELSE 0 END
			FROM project_user WHERE project_uuid = ? AND LOWER(uuid) = LOWER(?) AND deleted_at IS NULL LIMIT 1`, projectUUID, uuid).
			Scan(&enabled, &fingerprint, &serial, &expired)
	} else {
		err = db.QueryRow(`SELECT COALESCE(device_bind_enabled,0), COALESCE(device_cert_fingerprint,''), COALESCE(device_cert_serial,''),
			CASE WHEN device_cert_expires_at IS NOT NULL AND TRIM(CAST(device_cert_expires_at AS TEXT)) <> '' AND datetime(device_cert_expires_at) <= datetime('now') THEN 1 ELSE 0 END
			FROM user WHERE LOWER(uuid) = LOWER(?) AND deleted_at IS NULL LIMIT 1`, uuid).
			Scan(&enabled, &fingerprint, &serial, &expired)
	}
	if err != nil || !enabled.Valid || enabled.Int64 == 0 {
		return true
	}
	if expired.Valid && expired.Int64 != 0 {
		return false
	}
	return matchBoundCertificate(cert, fingerprint.String, serial.String)
}

func verifyProjectUserDeviceBinding(db *sql.DB, projectUUID string, claims *middleware.MyClaims, cert *x509.Certificate) bool {
	var enabled sql.NullInt64
	var fingerprint, serial sql.NullString
	var expired sql.NullInt64
	err := db.QueryRow(`SELECT COALESCE(device_bind_enabled,0), COALESCE(device_cert_fingerprint,''), COALESCE(device_cert_serial,''),
		CASE WHEN device_cert_expires_at IS NOT NULL AND TRIM(CAST(device_cert_expires_at AS TEXT)) <> '' AND datetime(device_cert_expires_at) <= datetime('now') THEN 1 ELSE 0 END
		FROM project_user WHERE project_uuid = ? AND deleted_at IS NULL AND (LOWER(uuid) = LOWER(?) OR LOWER(admin_uuid) = LOWER(?) OR LOWER(username) = LOWER(?)) LIMIT 1`,
		projectUUID, claims.UUID, claims.UUID, claims.Username).
		Scan(&enabled, &fingerprint, &serial, &expired)
	if err != nil || !enabled.Valid || enabled.Int64 == 0 {
		return true
	}
	if expired.Valid && expired.Int64 != 0 {
		return false
	}
	return matchBoundCertificate(cert, fingerprint.String, serial.String)
}

func normalizeCertFingerprint(value string) string {
	value = strings.ToLower(strings.TrimSpace(value))
	replacer := strings.NewReplacer(":", "", " ", "", "-", "")
	return replacer.Replace(value)
}

func matchBoundCertificate(cert *x509.Certificate, storedFingerprint, storedSerial string) bool {
	if cert == nil {
		return false
	}
	now := time.Now()
	if now.Before(cert.NotBefore) || now.After(cert.NotAfter) {
		return false
	}
	expectedFP := normalizeCertFingerprint(storedFingerprint)
	if expectedFP == "" {
		return false
	}
	sum := sha256.Sum256(cert.Raw)
	if hex.EncodeToString(sum[:]) != expectedFP {
		return false
	}
	serial := strings.TrimSpace(storedSerial)
	if serial != "" {
		normalizedStored := strings.ToUpper(strings.TrimLeft(strings.TrimSpace(serial), "0"))
		hexSerial := strings.ToUpper(cert.SerialNumber.Text(16))
		decimalSerial := cert.SerialNumber.String()
		if normalizedStored != hexSerial && normalizedStored != decimalSerial && !strings.EqualFold(serial, hexSerial) && !strings.EqualFold(serial, decimalSerial) {
			return false
		}
	}
	return true
}

func rejectUnauthenticated(ctx *bctx.Context) {
	ctx.Output.SetStatus(http.StatusUnauthorized)
	_ = ctx.Output.JSON(map[string]interface{}{"status": 401, "code": 401, "msg": "未登录或会话已失效"}, false, false)
}

func rejectDeviceCertificate(ctx *bctx.Context) {
	ctx.Output.SetStatus(http.StatusForbidden)
	_ = ctx.Output.JSON(map[string]interface{}{"status": 403, "msg": "设备证书校验失败"}, false, false)
}

var wsUpgradeRoutes = []string{"/ws/livestream/"}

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

func writeNotWebSocketProtocol(ctx *bctx.Context) {
	ctx.ResponseWriter.Header()["Content-Type"] = nil
	ctx.ResponseWriter.WriteHeader(http.StatusBadRequest)
	_, _ = ctx.ResponseWriter.Write([]byte("not websocket protocol"))
}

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

func rejectNoRight(ctx *bctx.Context, messageText string) {
	if messageText == "" {
		messageText = "无权限访问"
	}
	ctx.Output.SetStatus(http.StatusForbidden)
	_ = ctx.Output.JSON(map[string]interface{}{"status": 403, "code": 403, "msg": messageText}, false, false)
}

// isPublicAPI 静态/SPA 资源及非 API GET 页面放行判定。
func isPublicAPI(path string) bool {
	if path == "/" || path == "/favicon.ico" || path == "/health" || path == "/healthz" {
		return true
	}
	for _, prefix := range []string{"/static/", "/assets/"} {
		if strings.HasPrefix(path, prefix) {
			return true
		}
	}
	return false
}

// isLicenseReadRoute 未授权与已授权都允许匿名读取的机器码/授权状态/登录品牌信息接口。
func isLicenseReadRoute(path, method string) bool {
	isGet := strings.EqualFold(method, http.MethodGet)
	isPost := strings.EqualFold(method, http.MethodPost)
	if !isGet && !isPost {
		return false
	}
	switch path {
	case "/GetPhysicalIDCheck", "/GetLicense", "/GetAuthLicenseInfo", "/checkLicense":
		return true
	case "/GetSystemParams", "/GetSystemParamsList", "/GetSystemDeviceInfo",
		"/GetSystemNetworkInfo", "/GetCustomPel", "/DisplayLoginPage":
		return isGet
	}
	return false
}

// isActivationWriteRoute 首次激活写接口：未授权时可匿名提交，已授权后必须管理员。
func isActivationWriteRoute(path, method string) bool {
	if !strings.EqualFold(method, http.MethodPost) {
		return false
	}
	switch path {
	case "/AuthUpload", "/WritePhysicalID", "/saveLicense":
		return true
	}
	return false
}

// isPublicRoute 公开 API 精确白名单（方法 + 授权状态联合判定）。
func isPublicRoute(path, method string) bool {
	switch path {
	case "/live", "/ready", "/health", "/healthz", "/metrics":
		return true
	case "/login", "/User/Login":
		return strings.EqualFold(method, http.MethodPost)
	}
	if isLicenseReadRoute(path, method) {
		return true
	}
	if isActivationWriteRoute(path, method) && !license.State().Licensed {
		return true
	}
	return false
}

func isAdminOnlyRoute(controller, action, path string) bool {
	ctrl := strings.ToLower(strings.TrimSpace(controller))
	act := strings.ToLower(strings.TrimSpace(action))
	switch ctrl {
	case "systemparams", "dbopt", "plugin", "fcxwebsystem", "authlicense":
		return true
	case "user":
		switch act {
		case "getuserinfo", "setuserinfo", "setuserpassword", "uploadavatar", "getaccesstokenlist", "createaccesstoken", "delaccesstoken", "routes":
			return false
		}
		return true
	case "customreport":
		switch act {
		case "datasourcesqlpreview", "testdatasource":
			return true
		}
	case "sqlreporttemplete":
		switch act {
		case "run", "execute", "query", "sqlcreateandview":
			return true
		}
	case "systemdatainterface":
		if act == "execsqlquery" {
			return true
		}
	case "redundancy":
		if act != "health" && act != "status" && act != "live" && act != "ready" {
			return true
		}
	case "project":
		if act == "exportproject" || act == "importproject" {
			return true
		}
	}
	return false
}

func isAPITokenAllowedRoute(path, method string) bool {
	path = strings.SplitN(path, "?", 2)[0]
	switch path {
	case "/api/v1/PushDeviceData", "/setData", "/SSEPushData", "/getRealDataByUuid":
		return true
	}
	return false
}

func apiTokenHasScope(scopes string) bool {
	for _, scope := range strings.Split(scopes, ",") {
		switch strings.ToLower(strings.TrimSpace(scope)) {
		case "device:push", "write", "*", "device:*", "data:write":
			return true
		}
	}
	return false
}

var publicAPIs = []string{"/", "/favicon.ico", "/health", "/healthz", "/static/", "/assets/", "/live", "/ready"}

func isAnonymousAPI(path string) bool { return false }

var customAPIs = map[string]string{
	"alarm": "alarm", "alarmnotice": "alarmnotice", "license": "authlicense",
	"bacnet": "bacnet", "cjt188": "cjt188devicemodel", "comli": "comli",
	"customdata": "customdata", "customreport": "customreport", "dlt645": "dlt645devicemodel",
	"datarecipe": "datarecipe", "dbopt": "dbopt", "devicelibrary": "devicelibrary",
	"restful": "devicerestful", "displaymodel": "displaymodel", "ethernetip": "ethernetip",
	"fins": "fins", "flow": "flow", "hj212": "hj212", "iec104": "iec104model",
	"iec61850": "iec61850", "journal": "fcxwebjournal", "network": "fcxwebnetwork",
	"script": "fcxwebscript", "system": "fcxwebsystem", "maintenance": "maintenance",
	"memdb": "memdb", "modbus": "modbusdevicemodel", "mqtt": "mqtt",
	"opcuaserver": "opcue", "plugin": "plugin", "project": "project",
	"redundancy": "redundancy", "report": "report", "reporttemplete": "reporttemplete",
	"sl651": "sl651", "sqlreport": "sqlreporttemplete", "sse": "sse",
	"s7": "sims7", "snmp": "snmpdevicemodel", "staticdata": "staticdata",
	"systemdatainterface": "systemdatainterface", "systemdatatemplete": "systemdatatemplete",
	"systemimage": "systemimage", "systemparams": "systemparams", "taskplan": "taskplan",
	"user": "user", "video": "video", "virtualdevice": "virtualdevice", "webcomponent": "webcomponent",
}

func controllerAndAction(path string) (string, string) {
	segs := strings.Split(strings.Trim(path, "/"), "/")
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

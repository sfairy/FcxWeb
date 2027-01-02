package handlers

import (
	"errors"
	"regexp"
	"strings"

	dispatch "fcxweb/backend/internal/controllers/dispatch"
)

var (
	__sqlAuthTablePattern = regexp.MustCompile(`(?i)\b(user|project_user|roles_list|user_api_access_token|user_sessions|auth_audit_logs|sqlite_master|sqlite_schema|sqlite_temp_master|pragma_)\b`)
	__sqlForbiddenPattern = regexp.MustCompile(`(?i)\b(pragma|attach|detach|insert|update|delete|drop|alter|create|replace|vacuum|reindex|load_extension|writable_schema)\b`)
	__identifierPattern   = regexp.MustCompile(`^[A-Za-z_][A-Za-z0-9_]*$`)
)

// guardAdminOnly 敏感 SQL/探测/配置接口仅管理员可用。
func guardAdminOnly(currentActionRequest *dispatch.Request) bool {
	cl := currentActionRequest.Claims()
	if cl == nil || !cl.Admin {
		dispatch.RespondJSON(currentActionRequest.Controller, 403, map[string]interface{}{"status": 403, "code": 403, "msg": "仅管理员可执行该操作"})
		return false
	}
	return true
}

// validateReadOnlySQL 仅允许单条只读 SELECT/WITH，禁止认证/系统表、PRAGMA 与写操作。
func validateReadOnlySQL(sqlText string) error {
	text := strings.TrimSpace(sqlText)
	if text == "" {
		return errors.New("SQL 不能为空")
	}
	trimmed := strings.TrimRight(text, "; \t\r\n")
	if strings.Contains(trimmed, ";") {
		return errors.New("不允许执行多条 SQL 语句")
	}
	lower := strings.ToLower(trimmed)
	if !(strings.HasPrefix(lower, "select") || strings.HasPrefix(lower, "with")) {
		return errors.New("仅允许执行 SELECT 查询")
	}
	if strings.Contains(lower, "--") || strings.Contains(lower, "/*") || strings.Contains(lower, "#") {
		return errors.New("SQL 不允许包含注释")
	}
	if __sqlForbiddenPattern.MatchString(trimmed) {
		return errors.New("SQL 包含不允许的关键字或操作")
	}
	if __sqlAuthTablePattern.MatchString(trimmed) {
		return errors.New("禁止读取认证或系统敏感表")
	}
	return nil
}

// validateTableIdentifier 校验表名白名单格式并禁止认证/系统表。
func validateTableIdentifier(table string) error {
	table = strings.TrimSpace(table)
	if table == "" || len(table) > 128 || !__identifierPattern.MatchString(table) {
		return errors.New("非法表名")
	}
	if isProtectedTable(table) || __sqlAuthTablePattern.MatchString(table) || strings.HasPrefix(strings.ToLower(table), "sqlite_") {
		return errors.New("禁止访问认证或系统敏感表")
	}
	return nil
}

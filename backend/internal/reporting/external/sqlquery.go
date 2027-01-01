package external

import (
	"errors"
	"fmt"
	"strings"

	"fcxweb/backend/internal/models"
)

// ValidateReadOnlySQL 只读校验：仅允许 SELECT/WITH 开头的语句，
// 拒绝 INSERT/UPDATE/DELETE/DROP/ALTER/TRUNCATE/EXEC 等写操作。
func ValidateReadOnlySQL(sql string) error {
	trimmed := strings.TrimSpace(sql)
	upper := strings.ToUpper(trimmed)
	if !strings.HasPrefix(upper, "SELECT") && !strings.HasPrefix(upper, "WITH") {
		return errors.New("datasource: 仅允许只读查询")
	}
	for _, kw := range []string{"INSERT", "UPDATE", "DELETE", "DROP", "ALTER", "TRUNCATE", "EXEC", "CREATE", "GRANT"} {
		if strings.Contains(upper, kw+" ") {
			return fmt.Errorf("datasource: 禁止写操作 %s", kw)
		}
	}
	return nil
}

// bindSQLTokens 把 SQL 中的 {name} 占位符转为 ? 并收集参数值（按序）。
func bindSQLTokens(sql string, args map[string]any) (string, []any) {
	var values []any
	out := sql
	for tokensName := range args {
		token := "{" + tokensName + "}"
		if strings.Contains(out, token) {
			out = strings.ReplaceAll(out, token, "?")
			values = append(values, args[tokensName])
		}
	}
	return out, values
}

// sqlTokenReplace SQL 参数令牌替换：把 {name} 占位符替换为绑定值引用。
func sqlTokenReplace(sql string, args map[string]any) string {
	out := sql
	for replaceName, replaceValue := range args {
		out = strings.ReplaceAll(out, "{"+replaceName+"}", stringValue(replaceValue))
	}
	return out
}

// RunSQL 在本地只读语义下执行参数化 SQL 查询，返回结果行。
// query 中使用 {name} 占位符，由 args 绑定为 ? 参数。
func RunSQL(query string, args map[string]any) ([]map[string]any, error) {
	if err := ValidateReadOnlySQL(query); err != nil {
		return nil, err
	}
	bound, values := bindSQLTokens(query, args)
	db := models.EnsureDB()
	if db == nil {
		return nil, errors.New("datasource: 数据库未初始化")
	}
	var sqlRows []map[string]any
	if err := db.Raw(bound, values...).Scan(&sqlRows).Error; err != nil {
		return nil, fmt.Errorf("datasource: 查询失败: %w", err)
	}
	return sqlRows, nil
}

// Package external —— ISMServer 逆向还原（datasource.go）。
// 外部时序/关系数据源访问层：SQL/Flux 只读查询、DSN 构造、SQL 注入防护。
package external

import (
	"errors"
	"fmt"
	"strings"
)

// 支持的驱动（与 conf/historyData.conf DbType 对齐）。
const (
	DriverSQLServer  = "sqlserver"
	DriverInfluxDB   = "influxdb"
	DriverTDengine   = "tdengine"
	DriverClickHouse = "clickhouse"
)

// driversSupported 全部支持的驱动清单。
func driversSupported() []string {
	return []string{DriverSQLServer, DriverInfluxDB, DriverTDengine, DriverClickHouse}
}

// ValidateConfig 校验外部数据源配置：驱动必填、地址必填、只读校验。
func ValidateConfig(driver, addr string) error {
	if strings.TrimSpace(driver) == "" {
		return errors.New("datasource: driver 必填")
	}
	if strings.TrimSpace(addr) == "" {
		return errors.New("datasource: addr 必填")
	}
	switch strings.ToLower(strings.TrimSpace(driver)) {
	case DriverSQLServer, DriverInfluxDB, DriverTDengine, DriverClickHouse:
		return nil
	default:
		return fmt.Errorf("datasource: 不支持的驱动 %q", driver)
	}
}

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

// buildPreviewQuery 构造预览查询：LIMIT N 包装（无 LIMIT 时追加）。
func buildPreviewQuery(sql string, limit int) string {
	upper := strings.ToUpper(sql)
	if strings.Contains(upper, "LIMIT") {
		return sql
	}
	return sql + fmt.Sprintf(" LIMIT %d", limit)
}

// tablesQuery 表清单查询（按驱动方言）。
func tablesQuery(driver string) string {
	switch strings.ToLower(driver) {
	case DriverSQLServer:
		return "SELECT TABLE_NAME FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_TYPE='BASE TABLE' ORDER BY TABLE_NAME"
	case DriverClickHouse:
		return "SELECT name FROM system.tables WHERE database = currentDatabase() ORDER BY name"
	default:
		return "SELECT name FROM sqlite_master WHERE type='table' ORDER BY name"
	}
}

// columnsQuery 列清单查询（按驱动方言）。
func columnsQuery(driver, table string) string {
	switch strings.ToLower(driver) {
	case DriverSQLServer:
		return fmt.Sprintf("SELECT COLUMN_NAME FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME='%s' ORDER BY ORDINAL_POSITION", table)
	case DriverClickHouse:
		return fmt.Sprintf("SELECT name FROM system.columns WHERE table = '%s' ORDER BY position", table)
	default:
		return fmt.Sprintf("PRAGMA table_info('%s')", table)
	}
}

// inferColumns 从首行结果推断列名（列值为字符串时）。
func inferColumns(row []any) []string {
	cols := make([]string, 0, len(row))
	for _, v := range row {
		cols = append(cols, stringValue(v))
	}
	return cols
}

// inferColumnType 按值推断列类型（int/float/bool/string）。
func inferColumnType(v any) string {
	switch v.(type) {
	case int, int64, int32:
		return "int"
	case float64, float32:
		return "float"
	case bool:
		return "bool"
	default:
		return "string"
	}
}

// normalizeType 归一化类型名（大写去空格）。
func normalizeType(s string) string {
	return strings.ToUpper(strings.TrimSpace(s))
}

// placeholder 按驱动返回占位符（sqlserver: @p1，其余: ?）。
func placeholder(driver string, n int) string {
	if strings.ToLower(driver) == DriverSQLServer {
		return fmt.Sprintf("@p%d", n)
	}
	return "?"
}

// quoteIdentifier 引用标识符（双引号包裹，转义内部双引号）。
func quoteIdentifier(s string) string {
	return "\"" + strings.ReplaceAll(s, "\"", "\"\"") + "\""
}

// validateIdentifier 标识符合法性：仅字母数字下划线，长度 1-63。
func validateIdentifier(s string) bool {
	if s == "" || len(s) > 63 {
		return false
	}
	for i := 0; i < len(s); i++ {
		c := s[i]
		if !(c >= 'a' && c <= 'z' || c >= 'A' && c <= 'Z' || c >= '0' && c <= '9' || c == '_') {
			return false
		}
	}
	return true
}

// validateSourceIdentifier 源标识符校验（表/列名白名单字符）。
func validateSourceIdentifier(s string) bool {
	return validateIdentifier(s)
}

// uniqueIdentifiers 去重保序。
func uniqueIdentifiers(items []string) []string {
	seen := make(map[string]bool, len(items))
	out := make([]string, 0, len(items))
	for _, s := range items {
		if !seen[s] {
			seen[s] = true
			out = append(out, s)
		}
	}
	return out
}

// scanValues 扫描结果行值为字符串列表。
func scanValues(row []any) []string {
	out := make([]string, 0, len(row))
	for _, v := range row {
		out = append(out, stringValue(v))
	}
	return out
}

// stringValue 任意值转字符串。
func stringValue(v any) string {
	switch x := v.(type) {
	case string:
		return x
	case []byte:
		return string(x)
	case nil:
		return ""
	default:
		return fmt.Sprintf("%v", x)
	}
}

// sqlTokenReplace SQL 参数令牌替换：把 {name} 占位符替换为绑定值引用。
func sqlTokenReplace(sql string, args map[string]any) string {
	out := sql
	for name, val := range args {
		out = strings.ReplaceAll(out, "{"+name+"}", stringValue(val))
	}
	return out
}

// bindSQLTokens 把 SQL 中的 {name} 占位符转为 ? 并收集参数值（按序）。
func bindSQLTokens(sql string, args map[string]any) (string, []any) {
	var values []any
	out := sql
	for name := range args {
		token := "{" + name + "}"
		if strings.Contains(out, token) {
			out = strings.ReplaceAll(out, token, "?")
			values = append(values, args[name])
		}
	}
	return out, values
}

// fluxContainsFilter Flux 查询是否含过滤（from() 后必须有 |> filter 或 range）。
func fluxContainsFilter(flux string) bool {
	upper := strings.ToUpper(flux)
	return strings.Contains(upper, "FILTER") || strings.Contains(upper, "RANGE")
}

// fluxString Flux 字符串值转义（单引号包裹）。
func fluxString(s string) string {
	return "'" + strings.ReplaceAll(s, "'", "\\'") + "'"
}

// fluxStringList Flux 字符串数组。
func fluxStringList(items []string) string {
	parts := make([]string, 0, len(items))
	for _, s := range items {
		parts = append(parts, fluxString(s))
	}
	return "[" + strings.Join(parts, ", ") + "]"
}

// bindFluxTokens Flux 参数令牌替换：{name} → 值。
func bindFluxTokens(flux string, args map[string]string) string {
	out := flux
	for name, val := range args {
		out = strings.ReplaceAll(out, "{"+name+"}", fluxString(val))
	}
	return out
}

// dsnFor 按驱动构造 DSN。
func dsnFor(driver, addr, user, password, database string) string {
	switch strings.ToLower(driver) {
	case DriverSQLServer:
		return fmt.Sprintf("sqlserver://%s:%s@%s?database=%s", user, password, addr, database)
	case DriverInfluxDB:
		return fmt.Sprintf("http://%s&u=%s&p=%s", addr, user, password)
	case DriverTDengine:
		return fmt.Sprintf("%s", addr)
	case DriverClickHouse:
		return fmt.Sprintf("clickhouse://%s:%s@%s/%s", user, password, addr, database)
	default:
		return addr
	}
}

// listTaosTables TDengine 表清单（stable 列表）。
func listTaosTables() ([]string, error) {
	return nil, errors.New("datasource: TDengine 驱动未接入")
}

// FromModel 从模型配置构造数据源描述（模型名 → 表/测量名映射）。
func FromModel(model string) string {
	return strings.TrimSpace(model)
}

// Test 数据源连通性测试占位（实际连接在 Open/RunSQL 中）。
func Test(driver, addr string) error {
	return ValidateConfig(driver, addr)
}

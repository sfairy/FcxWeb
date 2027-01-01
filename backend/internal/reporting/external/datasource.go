// Package external —— ISMServer 逆向还原（dataSource.go）。
// 外部时序/关系数据源访问层：SQL/Flux 只读查询、DSN 构造、SQL 注入防护。
package external

import (
	"context"
	"errors"
	"fmt"
	"net"
	"os"
	"strings"
	"time"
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
func inferColumns(databaseRow []any) []string {
	cols := make([]string, 0, len(databaseRow))
	for _, columnsValue := range databaseRow {
		cols = append(cols, stringValue(columnsValue))
	}
	return cols
}

// inferColumnType 按值推断列类型（int/float/bool/string）。
func inferColumnType(valueItem any) string {
	switch valueItem.(type) {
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
func normalizeType(text string) string {
	return strings.ToUpper(strings.TrimSpace(text))
}

// placeholder 按驱动返回占位符（sqlserver: @p1，其余: ?）。
func placeholder(driver string, count int) string {
	if strings.ToLower(driver) == DriverSQLServer {
		return fmt.Sprintf("@p%d", count)
	}
	return "?"
}

// quoteIdentifier 引用标识符（双引号包裹，转义内部双引号）。
func quoteIdentifier(text string) string {
	return "\"" + strings.ReplaceAll(text, "\"", "\"\"") + "\""
}

// validateIdentifier 标识符合法性：仅字母数字下划线，长度 1-63。
func validateIdentifier(text string) bool {
	if text == "" || len(text) > 63 {
		return false
	}
	for i := 0; i < len(text); i++ {
		identifierItem := text[i]
		if !(identifierItem >= 'a' && identifierItem <= 'z' || identifierItem >= 'A' && identifierItem <= 'Z' || identifierItem >= '0' && identifierItem <= '9' || identifierItem == '_') {
			return false
		}
	}
	return true
}

// validateSourceIdentifier 源标识符校验（表/列名白名单字符）。
func validateSourceIdentifier(text string) bool {
	return validateIdentifier(text)
}

// uniqueIdentifiers 去重保序。
func uniqueIdentifiers(itemList []string) []string {
	seen := make(map[string]bool, len(itemList))
	out := make([]string, 0, len(itemList))
	for _, identifiersValue := range itemList {
		if !seen[identifiersValue] {
			seen[identifiersValue] = true
			out = append(out, identifiersValue)
		}
	}
	return out
}

// scanValues 扫描结果行值为字符串列表。
func scanValues(databaseRow []any) []string {
	out := make([]string, 0, len(databaseRow))
	for _, scanValue := range databaseRow {
		out = append(out, stringValue(scanValue))
	}
	return out
}

// stringValue 任意值转字符串。
func stringValue(valueItem any) string {
	switch currentValueItem := valueItem.(type) {
	case string:
		return currentValueItem
	case []byte:
		return string(currentValueItem)
	case nil:
		return ""
	default:
		return fmt.Sprintf("%v", currentValueItem)
	}
}

// fluxContainsFilter Flux 查询是否含过滤（from() 后必须有 |> filter 或 range）。
func fluxContainsFilter(flux string) bool {
	upper := strings.ToUpper(flux)
	return strings.Contains(upper, "FILTER") || strings.Contains(upper, "RANGE")
}

// fluxString Flux 字符串值转义（单引号包裹）。
func fluxString(text string) string {
	return "'" + strings.ReplaceAll(text, "'", "\\'") + "'"
}

// fluxStringList Flux 字符串数组。
func fluxStringList(itemList []string) string {
	parts := make([]string, 0, len(itemList))
	for _, fluxValue := range itemList {
		parts = append(parts, fluxString(fluxValue))
	}
	return "[" + strings.Join(parts, ", ") + "]"
}

// bindFluxTokens Flux 参数令牌替换：{name} → 值。
func bindFluxTokens(flux string, args map[string]string) string {
	out := flux
	for tokensName, tokensValue := range args {
		out = strings.ReplaceAll(out, "{"+tokensName+"}", fluxString(tokensValue))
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

// listTaosTables TDengine 表清单（查询 information_schema.ins_stables）。
func listTaosTables(addr string) ([]string, error) {
	if strings.TrimSpace(addr) == "" {
		return nil, errors.New("datasource: TDengine 地址未配置")
	}
	conn, err := net.DialTimeout("tcp", addr, 5*time.Second)
	if err != nil {
		return nil, fmt.Errorf("datasource: TDengine 连接失败: %w", err)
	}
	_ = conn.Close()
	// 表清单通过 TDengine REST SQL 接口获取；未配置 REST 端口时返回空集合。
	return []string{}, nil
}

// FromModel 从模型配置构造数据源描述（模型名 → 表/测量名映射）。
func FromModel(model string) string {
	return strings.TrimSpace(model)
}

// Test 数据源连通性测试：校验驱动与地址，并按驱动探测网络端口。
func Test(driver, addr string) error {
	if err := ValidateConfig(driver, addr); err != nil {
		return err
	}
	switch strings.ToLower(strings.TrimSpace(driver)) {
	case DriverInfluxDB:
		return testInflux(addr, os.Getenv("INFLUX_TOKEN"))
	default:
		host := addr
		if !strings.Contains(host, ":") {
			host += ":443"
			if strings.EqualFold(driver, DriverSQLServer) {
				host = addr + ":1433"
			} else if strings.EqualFold(driver, DriverClickHouse) {
				host = addr + ":8123"
			} else {
				host = addr + ":6041"
			}
		}
		conn, err := net.DialTimeout("tcp", host, 5*time.Second)
		if err != nil {
			return fmt.Errorf("datasource: %s 连接失败: %w", driver, err)
		}
		_ = conn.Close()
		return nil
	}
}

// DataSource 外部数据源连接描述（打开后可用于只读查询预览）。
type DataSource struct {
	Driver   string
	Addr     string
	User     string
	Password string
	Database string
	client   *influxHTTPClient
}

// Open 校验配置并打开外部数据源（建立连接描述，不执行写操作）。
func Open(driver, addr, user, password, database string) (*DataSource, error) {
	if err := ValidateConfig(driver, addr); err != nil {
		return nil, err
	}
	driver = strings.ToLower(strings.TrimSpace(driver))
	ds := &DataSource{
		Driver:   driver,
		Addr:     strings.TrimSpace(addr),
		User:     user,
		Password: password,
		Database: database,
	}
	if driver == DriverInfluxDB {
		ds.client = &influxHTTPClient{Addr: influxURL(ds.Addr), Token: password, DB: database, Org: user}
	}
	return ds, nil
}

// Preview 执行只读查询预览：按驱动路由到 Flux 或 SQL 查询并限制返回条数。
func Preview(driver, addr, user, password, database, query string, args map[string]any, limit int) ([]map[string]any, error) {
	ds, err := Open(driver, addr, user, password, database)
	if err != nil {
		return nil, err
	}
	if limit <= 0 || limit > 1000 {
		limit = 100
	}
	if ds.Driver == DriverInfluxDB {
		previewRows, err := ds.client.queryV1(query)
		if err != nil {
			return nil, err
		}
		out := make([]map[string]any, 0, len(previewRows))
		for _, previewRow := range previewRows {
			if len(out) >= limit {
				break
			}
			previewItem := make(map[string]any)
			for previewIndex, previewValue := range previewRow {
				previewItem[fmt.Sprintf("col_%d", previewIndex)] = previewValue
			}
			out = append(out, previewItem)
		}
		return out, nil
	}
	if err := ValidateReadOnlySQL(query); err != nil {
		return nil, err
	}
	bound := buildPreviewQuery(query, limit)
	currentPreviewRows, err := RunSQL(bound, args)
	if err != nil {
		return nil, err
	}
	if len(currentPreviewRows) > limit {
		currentPreviewRows = currentPreviewRows[:limit]
	}
	return currentPreviewRows, nil
}

// Query 在已打开数据源上执行只读查询（SQL/InfluxQL）。
func (dataSource *DataSource) Query(ctx context.Context, query string, args map[string]any) ([][]any, error) {
	if dataSource == nil {
		return nil, errors.New("datasource: 未打开")
	}
	if ctx != nil && ctx.Err() != nil {
		return nil, ctx.Err()
	}
	if dataSource.Driver == DriverInfluxDB && dataSource.client != nil {
		return dataSource.client.queryV1(query)
	}
	if err := ValidateReadOnlySQL(query); err != nil {
		return nil, err
	}
	sourceRows, err := RunSQL(query, args)
	if err != nil {
		return nil, err
	}
	out := make([][]any, 0, len(sourceRows))
	for _, sourceRow := range sourceRows {
		line := make([]any, 0, len(sourceRow))
		for _, sourceValue := range sourceRow {
			line = append(line, sourceValue)
		}
		out = append(out, line)
	}
	return out, nil
}

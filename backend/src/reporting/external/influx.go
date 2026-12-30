// Package external —— ISMServer 逆向还原（influx.go）。
// InfluxDB 1.x/2.x 查询适配层：InfluxQL/Flux 查询、测量/列枚举、版本探测。
package external

import (
	"bufio"
	"bytes"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"os"
	"strings"
	"time"
)

// influxURL 构造 Influx 查询 URL（http://addr:port/query）。
func influxURL(addr string) string {
	if strings.HasPrefix(addr, "http://") || strings.HasPrefix(addr, "https://") {
		return addr
	}
	return "http://" + addr
}

// influxFieldType Influx 字段类型归一化（float/int/bool/string → 类型名）。
func influxFieldType(text string) string {
	switch strings.ToLower(strings.TrimSpace(text)) {
	case "float", "f":
		return "float"
	case "int", "i", "integer":
		return "int"
	case "bool", "b", "boolean":
		return "bool"
	case "string", "s":
		return "string"
	default:
		return "string"
	}
}

// influxFieldTypeName 字段类型名（Influx 风格）。
func influxFieldTypeName(text string) string {
	switch influxFieldType(text) {
	case "float":
		return "float"
	case "int":
		return "integer"
	case "bool":
		return "boolean"
	default:
		return "string"
	}
}

// influxSQLIdentifier 标识符转义（双引号包裹，内部转义）。
func influxSQLIdentifier(text string) string {
	return "\"" + strings.ReplaceAll(text, "\"", "\\\"") + "\""
}

// influxSQLString 字符串值转义（单引号包裹，内部转义）。
func influxSQLString(text string) string {
	return "'" + strings.ReplaceAll(strings.ReplaceAll(text, "\\", "\\\\"), "'", "\\'") + "'"
}

// influxHTTPClient InfluxDB 1.x/2.x/3.x HTTP 查询客户端。
type influxHTTPClient struct {
	Addr   string
	Token  string
	Org    string
	Bucket string
	DB     string
	Client *http.Client
}

// influxHistoryClient 返回基于环境变量配置的 Influx 客户端。
func influxHistoryClient() *influxHTTPClient {
	return &influxHTTPClient{
		Addr:   os.Getenv("INFLUX_ADDR"),
		Token:  os.Getenv("INFLUX_TOKEN"),
		Org:    os.Getenv("INFLUX_ORG"),
		Bucket: os.Getenv("INFLUX_BUCKET"),
		DB:     os.Getenv("INFLUX_DB"),
	}
}

// newInfluxClient 新建 Influx 客户端（addr+token）。
func newInfluxClient(addr, token string) *influxHTTPClient {
	return &influxHTTPClient{Addr: influxURL(addr), Token: token, DB: os.Getenv("INFLUX_DB")}
}

// influxVersion 版本探测：解析版本串首段。
func influxVersion(text string) string {
	parts := strings.SplitN(strings.TrimSpace(text), ".", 2)
	return parts[0]
}

func (influxHTTPClient2 *influxHTTPClient) endpoint(path string) string {
	base := influxURL(strings.TrimSpace(influxHTTPClient2.Addr))
	return strings.TrimRight(base, "/") + path
}

func (influxHTTPClient2 *influxHTTPClient) httpClient() *http.Client {
	if influxHTTPClient2.Client != nil {
		return influxHTTPClient2.Client
	}
	return &http.Client{Timeout: 30 * time.Second}
}

// postV1 执行 InfluxDB 1.x /query 请求并返回结果表列与行。
func (influxHTTPClient2 *influxHTTPClient) queryV1(text string) ([][]any, error) {
	if strings.TrimSpace(influxHTTPClient2.Addr) == "" {
		return nil, errors.New("influx: 地址未配置")
	}
	if strings.TrimSpace(text) == "" {
		return nil, errors.New("influx: 查询语句为空")
	}
	value, err := url.Parse(influxHTTPClient2.endpoint("/query"))
	if err != nil {
		return nil, err
	}
	params := value.Query()
	params.Set("q", text)
	params.Set("epoch", "ms")
	if influxHTTPClient2.DB != "" {
		params.Set("db", influxHTTPClient2.DB)
	}
	value.RawQuery = params.Encode()
	req, err := http.NewRequest(http.MethodGet, value.String(), nil)
	if err != nil {
		return nil, err
	}
	if influxHTTPClient2.Token != "" {
		req.Header.Set("Authorization", "Token "+influxHTTPClient2.Token)
	}
	resp, err := influxHTTPClient2.httpClient().Do(req)
	if err != nil {
		return nil, err
	}
	defer resp.Body.Close()
	raw, err := io.ReadAll(io.LimitReader(resp.Body, 16<<20))
	if err != nil {
		return nil, err
	}
	if resp.StatusCode < 200 || resp.StatusCode >= 300 {
		return nil, fmt.Errorf("influx: HTTP %d: %s", resp.StatusCode, strings.TrimSpace(string(raw)))
	}
	var doc struct {
		Results []struct {
			Error  string `json:"error"`
			Series []struct {
				Columns []string `json:"columns"`
				Values  [][]any  `json:"values"`
			} `json:"series"`
		} `json:"results"`
	}
	if err := json.Unmarshal(raw, &doc); err != nil {
		return nil, fmt.Errorf("influx: decode response: %w", err)
	}
	var out [][]any
	for _, value2 := range doc.Results {
		if value2.Error != "" {
			return nil, errors.New("influx: " + value2.Error)
		}
		for _, sr := range value2.Series {
			row := make([]any, 0, len(sr.Columns))
			for _, col := range sr.Columns {
				row = append(row, col)
			}
			out = append(out, row)
			for _, vals := range sr.Values {
				row := make([]any, len(vals))
				copy(row, vals)
				out = append(out, row)
			}
		}
	}
	return out, nil
}

// RunInfluxQL 执行 InfluxQL 查询（经 HTTP /query；未接入时返回错误）。
func RunInfluxQL(client any, query string) ([][]any, error) {
	if client == nil {
		return nil, errors.New("influx: 客户端未初始化")
	}
	if err := ValidateReadOnlySQL(query); err != nil {
		return nil, err
	}
	switch value := client.(type) {
	case *influxHTTPClient:
		if value == nil {
			return nil, errors.New("influx: 客户端未初始化")
		}
		return value.queryV1(query)
	case string:
		return newInfluxClient(value, "").queryV1(query)
	default:
		return nil, fmt.Errorf("influx: 不支持的客户端类型 %T", client)
	}
}

// bindInfluxQLTokens InfluxQL 参数令牌替换：{name} → 转义值。
func bindInfluxQLTokens(query string, args map[string]string) string {
	out := query
	for name, val := range args {
		out = strings.ReplaceAll(out, "{"+name+"}", influxSQLString(val))
	}
	return out
}

// buildInfluxPreviewQuery 构造预览查询（LIMIT N 包装）。
func buildInfluxPreviewQuery(query string, limit int) string {
	upper := strings.ToUpper(query)
	if strings.Contains(upper, "LIMIT") {
		return query
	}
	if limit <= 0 {
		limit = 100
	}
	return query + fmt.Sprintf(" LIMIT %d", limit)
}

// listInfluxMeasurements 测量枚举（SHOW MEASUREMENTS）。
func listInfluxMeasurements(client any) ([]string, error) {
	rows, err := RunInfluxQL(client, "SHOW MEASUREMENTS")
	if err != nil {
		return nil, err
	}
	return columnValues(rows, "name"), nil
}

// listInfluxColumns 列枚举（SHOW FIELD KEYS FROM measurement）。
func listInfluxColumns(client any, measurement string) ([]string, error) {
	if strings.TrimSpace(measurement) == "" {
		return nil, errors.New("influx: measurement 必填")
	}
	value := "SHOW FIELD KEYS FROM " + influxSQLIdentifier(measurement)
	rows, err := RunInfluxQL(client, value)
	if err != nil {
		return nil, err
	}
	vals := columnValues(rows, "fieldKey")
	if len(vals) == 0 {
		vals = columnValues(rows, "field")
	}
	return vals, nil
}

// listInfluxValues 值枚举（SHOW TAG VALUES / 去重查询）。
func listInfluxValues(client any, measurement, field string) ([]string, error) {
	if strings.TrimSpace(measurement) == "" || strings.TrimSpace(field) == "" {
		return nil, errors.New("influx: measurement 与 field 必填")
	}
	text := fmt.Sprintf("SELECT DISTINCT %s FROM %s LIMIT 1000", influxSQLIdentifier(field), influxSQLIdentifier(measurement))
	rows, err := RunInfluxQL(client, text)
	if err != nil {
		return nil, err
	}
	vals := columnValues(rows, field)
	if len(vals) == 0 && len(rows) > 1 {
		for _, value := range rows[1:] {
			if len(value) > 1 && value[1] != nil {
				vals = append(vals, fmt.Sprint(value[1]))
			}
		}
	}
	return vals, nil
}

// columnValues 从结果表（首行为列名）中提取指定列的所有非空值。
func columnValues(rows [][]any, col string) []string {
	if len(rows) == 0 {
		return nil
	}
	header := rows[0]
	idx := -1
	for i, value := range header {
		if strings.EqualFold(fmt.Sprint(value), col) {
			idx = i
			break
		}
	}
	if idx < 0 {
		return nil
	}
	var out []string
	seen := map[string]bool{}
	for _, value2 := range rows[1:] {
		if idx >= len(value2) || value2[idx] == nil {
			continue
		}
		text := strings.TrimSpace(fmt.Sprint(value2[idx]))
		if text != "" && !seen[text] {
			seen[text] = true
			out = append(out, text)
		}
	}
	return out
}

// previewInflux 预览查询（LIMIT N 包装后执行）。
func previewInflux(client any, query string, limit int) ([][]any, error) {
	return RunInfluxQL(client, buildInfluxPreviewQuery(query, limit))
}

// previewInflux3 Flux 预览（LIMIT 包装后执行）。
func previewInflux3(client any, flux string, limit int) ([][]any, error) {
	if limit <= 0 {
		limit = 100
	}
	upper := strings.ToUpper(flux)
	if !strings.Contains(upper, "LIMIT") && !strings.Contains(upper, "|> LIMIT") {
		flux = strings.TrimRight(strings.TrimSpace(flux), " \n\t") + fmt.Sprintf("\n  |> limit(n: %d)", limit)
	}
	return queryInflux3(client, flux)
}

// queryInflux 查询 InfluxQL。
func queryInflux(client any, query string) ([][]any, error) {
	return RunInfluxQL(client, query)
}

// queryInflux3 Flux 查询（InfluxDB 2.x /api/v2/query，CSV 结果）。
func queryInflux3(client any, flux string) ([][]any, error) {
	if client == nil {
		return nil, errors.New("influx: 客户端未初始化")
	}
	var influxHTTPClient2 *influxHTTPClient
	switch value := client.(type) {
	case *influxHTTPClient:
		influxHTTPClient2 = value
	case string:
		influxHTTPClient2 = newInfluxClient(value, "")
	default:
		return nil, fmt.Errorf("influx: 不支持的客户端类型 %T", client)
	}
	if influxHTTPClient2 == nil || strings.TrimSpace(influxHTTPClient2.Addr) == "" {
		return nil, errors.New("influx: 地址未配置")
	}
	payload, _ := json.Marshal(map[string]any{
		"query": flux,
		"dialect": map[string]any{
			"annotations": []string{},
		},
	})
	value2, err := url.Parse(influxHTTPClient2.endpoint("/api/v2/query"))
	if err != nil {
		return nil, err
	}
	params := value2.Query()
	if influxHTTPClient2.Org != "" {
		params.Set("org", influxHTTPClient2.Org)
	}
	value2.RawQuery = params.Encode()
	req, err := http.NewRequest(http.MethodPost, value2.String(), bytes.NewReader(payload))
	if err != nil {
		return nil, err
	}
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("Accept", "application/csv")
	if influxHTTPClient2.Token != "" {
		req.Header.Set("Authorization", "Token "+influxHTTPClient2.Token)
	}
	resp, err := influxHTTPClient2.httpClient().Do(req)
	if err != nil {
		return nil, err
	}
	defer resp.Body.Close()
	if resp.StatusCode < 200 || resp.StatusCode >= 300 {
		raw, _ := io.ReadAll(io.LimitReader(resp.Body, 1<<20))
		return nil, fmt.Errorf("influx: HTTP %d: %s", resp.StatusCode, strings.TrimSpace(string(raw)))
	}
	var rows [][]any
	headerSeen := false
	sc := bufio.NewScanner(resp.Body)
	sc.Buffer(make([]byte, 64*1024), 4<<20)
	for sc.Scan() {
		line := strings.TrimSpace(sc.Text())
		if line == "" || strings.HasPrefix(line, "#") {
			continue
		}
		cols := strings.Split(line, ",")
		if !headerSeen {
			headerSeen = true
			row := make([]any, len(cols))
			for i, col := range cols {
				row[i] = strings.Trim(col, "\"")
			}
			rows = append(rows, row)
			continue
		}
		row := make([]any, len(cols))
		for i, col := range cols {
			row[i] = strings.Trim(col, "\"")
		}
		rows = append(rows, row)
	}
	if err := sc.Err(); err != nil {
		return nil, err
	}
	return rows, nil
}

// testInflux 连通性测试：校验配置并探测 /ping 或 /health。
func testInflux(addr, token string) error {
	if strings.TrimSpace(addr) == "" {
		return errors.New("influx: 地址未配置")
	}
	value := newInfluxClient(addr, token)
	client := value.httpClient()
	for _, value2 := range []string{"/ping", "/health"} {
		req, err := http.NewRequest(http.MethodGet, strings.TrimRight(influxURL(addr), "/")+value2, nil)
		if err != nil {
			continue
		}
		if token != "" {
			req.Header.Set("Authorization", "Token "+token)
		}
		resp, err := client.Do(req)
		if err == nil {
			_, _ = io.Copy(io.Discard, io.LimitReader(resp.Body, 4096))
			resp.Body.Close()
			if resp.StatusCode < 500 {
				return nil
			}
		}
	}
	return fmt.Errorf("influx: 无法连接 %s", addr)
}

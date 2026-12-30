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
func influxFieldType(v string) string {
	switch strings.ToLower(strings.TrimSpace(v)) {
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
func influxFieldTypeName(t string) string {
	switch influxFieldType(t) {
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
func influxSQLIdentifier(s string) string {
	return "\"" + strings.ReplaceAll(s, "\"", "\\\"") + "\""
}

// influxSQLString 字符串值转义（单引号包裹，内部转义）。
func influxSQLString(s string) string {
	return "'" + strings.ReplaceAll(strings.ReplaceAll(s, "\\", "\\\\"), "'", "\\'") + "'"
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
func influxVersion(v string) string {
	parts := strings.SplitN(strings.TrimSpace(v), ".", 2)
	return parts[0]
}

func (c *influxHTTPClient) endpoint(path string) string {
	base := influxURL(strings.TrimSpace(c.Addr))
	return strings.TrimRight(base, "/") + path
}

func (c *influxHTTPClient) httpClient() *http.Client {
	if c.Client != nil {
		return c.Client
	}
	return &http.Client{Timeout: 30 * time.Second}
}

// postV1 执行 InfluxDB 1.x /query 请求并返回结果表列与行。
func (c *influxHTTPClient) queryV1(q string) ([][]any, error) {
	if strings.TrimSpace(c.Addr) == "" {
		return nil, errors.New("influx: 地址未配置")
	}
	if strings.TrimSpace(q) == "" {
		return nil, errors.New("influx: 查询语句为空")
	}
	u, err := url.Parse(c.endpoint("/query"))
	if err != nil {
		return nil, err
	}
	params := u.Query()
	params.Set("q", q)
	params.Set("epoch", "ms")
	if c.DB != "" {
		params.Set("db", c.DB)
	}
	u.RawQuery = params.Encode()
	req, err := http.NewRequest(http.MethodGet, u.String(), nil)
	if err != nil {
		return nil, err
	}
	if c.Token != "" {
		req.Header.Set("Authorization", "Token "+c.Token)
	}
	resp, err := c.httpClient().Do(req)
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
	for _, r := range doc.Results {
		if r.Error != "" {
			return nil, errors.New("influx: " + r.Error)
		}
		for _, sr := range r.Series {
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
	switch c := client.(type) {
	case *influxHTTPClient:
		if c == nil {
			return nil, errors.New("influx: 客户端未初始化")
		}
		return c.queryV1(query)
	case string:
		return newInfluxClient(c, "").queryV1(query)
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
	q := "SHOW FIELD KEYS FROM " + influxSQLIdentifier(measurement)
	rows, err := RunInfluxQL(client, q)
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
	q := fmt.Sprintf("SELECT DISTINCT %s FROM %s LIMIT 1000", influxSQLIdentifier(field), influxSQLIdentifier(measurement))
	rows, err := RunInfluxQL(client, q)
	if err != nil {
		return nil, err
	}
	vals := columnValues(rows, field)
	if len(vals) == 0 && len(rows) > 1 {
		for _, r := range rows[1:] {
			if len(r) > 1 && r[1] != nil {
				vals = append(vals, fmt.Sprint(r[1]))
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
	for i, h := range header {
		if strings.EqualFold(fmt.Sprint(h), col) {
			idx = i
			break
		}
	}
	if idx < 0 {
		return nil
	}
	var out []string
	seen := map[string]bool{}
	for _, r := range rows[1:] {
		if idx >= len(r) || r[idx] == nil {
			continue
		}
		v := strings.TrimSpace(fmt.Sprint(r[idx]))
		if v != "" && !seen[v] {
			seen[v] = true
			out = append(out, v)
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
	var c *influxHTTPClient
	switch t := client.(type) {
	case *influxHTTPClient:
		c = t
	case string:
		c = newInfluxClient(t, "")
	default:
		return nil, fmt.Errorf("influx: 不支持的客户端类型 %T", client)
	}
	if c == nil || strings.TrimSpace(c.Addr) == "" {
		return nil, errors.New("influx: 地址未配置")
	}
	payload, _ := json.Marshal(map[string]any{
		"query": flux,
		"dialect": map[string]any{
			"annotations": []string{},
		},
	})
	u, err := url.Parse(c.endpoint("/api/v2/query"))
	if err != nil {
		return nil, err
	}
	params := u.Query()
	if c.Org != "" {
		params.Set("org", c.Org)
	}
	u.RawQuery = params.Encode()
	req, err := http.NewRequest(http.MethodPost, u.String(), bytes.NewReader(payload))
	if err != nil {
		return nil, err
	}
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("Accept", "application/csv")
	if c.Token != "" {
		req.Header.Set("Authorization", "Token "+c.Token)
	}
	resp, err := c.httpClient().Do(req)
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
	c := newInfluxClient(addr, token)
	client := c.httpClient()
	for _, p := range []string{"/ping", "/health"} {
		req, err := http.NewRequest(http.MethodGet, strings.TrimRight(influxURL(addr), "/")+p, nil)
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

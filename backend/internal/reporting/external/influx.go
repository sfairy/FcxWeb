// Package external —— ISMServer 逆向还原（Influx.go）。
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

func (currentInfluxHTTPClient *influxHTTPClient) endpoint(path string) string {
	base := influxURL(strings.TrimSpace(currentInfluxHTTPClient.Addr))
	return strings.TrimRight(base, "/") + path
}

func (currentInfluxHTTPClient *influxHTTPClient) httpClient() *http.Client {
	if currentInfluxHTTPClient.Client != nil {
		return currentInfluxHTTPClient.Client
	}
	return &http.Client{Timeout: 30 * time.Second}
}

// postV1 执行 InfluxDB 1.x /query 请求并返回结果表列与行。
func (currentInfluxHTTPClient *influxHTTPClient) queryV1(text string) ([][]any, error) {
	if strings.TrimSpace(currentInfluxHTTPClient.Addr) == "" {
		return nil, errors.New("influx: 地址未配置")
	}
	if strings.TrimSpace(text) == "" {
		return nil, errors.New("influx: 查询语句为空")
	}
	clientValue, err := url.Parse(currentInfluxHTTPClient.endpoint("/query"))
	if err != nil {
		return nil, err
	}
	queryParams := clientValue.Query()
	queryParams.Set("q", text)
	queryParams.Set("epoch", "ms")
	if currentInfluxHTTPClient.DB != "" {
		queryParams.Set("db", currentInfluxHTTPClient.DB)
	}
	clientValue.RawQuery = queryParams.Encode()
	req, err := http.NewRequest(http.MethodGet, clientValue.String(), nil)
	if err != nil {
		return nil, err
	}
	if currentInfluxHTTPClient.Token != "" {
		req.Header.Set("Authorization", "Token "+currentInfluxHTTPClient.Token)
	}
	resp, err := currentInfluxHTTPClient.httpClient().Do(req)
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
	for _, currentClientValue := range doc.Results {
		if currentClientValue.Error != "" {
			return nil, errors.New("influx: " + currentClientValue.Error)
		}
		for _, sr := range currentClientValue.Series {
			clientRow := make([]any, 0, len(sr.Columns))
			for _, col := range sr.Columns {
				clientRow = append(clientRow, col)
			}
			out = append(out, clientRow)
			for _, vals := range sr.Values {
				currentClientRow := make([]any, len(vals))
				copy(currentClientRow, vals)
				out = append(out, currentClientRow)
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
	switch qlValue := client.(type) {
	case *influxHTTPClient:
		if qlValue == nil {
			return nil, errors.New("influx: 客户端未初始化")
		}
		return qlValue.queryV1(query)
	case string:
		return newInfluxClient(qlValue, "").queryV1(query)
	default:
		return nil, fmt.Errorf("influx: 不支持的客户端类型 %T", client)
	}
}

// bindInfluxQLTokens InfluxQL 参数令牌替换：{name} → 转义值。
func bindInfluxQLTokens(query string, args map[string]string) string {
	out := query
	for tokensName, tokensValue := range args {
		out = strings.ReplaceAll(out, "{"+tokensName+"}", influxSQLString(tokensValue))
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
	measurementsRows, err := RunInfluxQL(client, "SHOW MEASUREMENTS")
	if err != nil {
		return nil, err
	}
	return columnValues(measurementsRows, "name"), nil
}

// listInfluxColumns 列枚举（SHOW FIELD KEYS FROM measurement）。
func listInfluxColumns(client any, measurement string) ([]string, error) {
	if strings.TrimSpace(measurement) == "" {
		return nil, errors.New("influx: measurement 必填")
	}
	columnsValue := "SHOW FIELD KEYS FROM " + influxSQLIdentifier(measurement)
	columnsRows, err := RunInfluxQL(client, columnsValue)
	if err != nil {
		return nil, err
	}
	vals := columnValues(columnsRows, "fieldKey")
	if len(vals) == 0 {
		vals = columnValues(columnsRows, "field")
	}
	return vals, nil
}

// listInfluxValues 值枚举（SHOW TAG VALUES / 去重查询）。
func listInfluxValues(client any, measurement, field string) ([]string, error) {
	if strings.TrimSpace(measurement) == "" || strings.TrimSpace(field) == "" {
		return nil, errors.New("influx: measurement 与 field 必填")
	}
	text := fmt.Sprintf("SELECT DISTINCT %s FROM %s LIMIT 1000", influxSQLIdentifier(field), influxSQLIdentifier(measurement))
	influxRows, err := RunInfluxQL(client, text)
	if err != nil {
		return nil, err
	}
	vals := columnValues(influxRows, field)
	if len(vals) == 0 && len(influxRows) > 1 {
		for _, influxValue := range influxRows[1:] {
			if len(influxValue) > 1 && influxValue[1] != nil {
				vals = append(vals, fmt.Sprint(influxValue[1]))
			}
		}
	}
	return vals, nil
}

// columnValues 从结果表（首行为列名）中提取指定列的所有非空值。
func columnValues(queryRows [][]any, col string) []string {
	if len(queryRows) == 0 {
		return nil
	}
	header := queryRows[0]
	columnIndex := -1
	for i, columnValue := range header {
		if strings.EqualFold(fmt.Sprint(columnValue), col) {
			columnIndex = i
			break
		}
	}
	if columnIndex < 0 {
		return nil
	}
	var out []string
	seen := map[string]bool{}
	for _, currentColumnValue := range queryRows[1:] {
		if columnIndex >= len(currentColumnValue) || currentColumnValue[columnIndex] == nil {
			continue
		}
		text := strings.TrimSpace(fmt.Sprint(currentColumnValue[columnIndex]))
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
	var currentInfluxHTTPClient *influxHTTPClient
	switch influxValue := client.(type) {
	case *influxHTTPClient:
		currentInfluxHTTPClient = influxValue
	case string:
		currentInfluxHTTPClient = newInfluxClient(influxValue, "")
	default:
		return nil, fmt.Errorf("influx: 不支持的客户端类型 %T", client)
	}
	if currentInfluxHTTPClient == nil || strings.TrimSpace(currentInfluxHTTPClient.Addr) == "" {
		return nil, errors.New("influx: 地址未配置")
	}
	payload, _ := json.Marshal(map[string]any{
		"query": flux,
		"dialect": map[string]any{
			"annotations": []string{},
		},
	})
	currentInfluxValue, err := url.Parse(currentInfluxHTTPClient.endpoint("/api/v2/query"))
	if err != nil {
		return nil, err
	}
	queryParams := currentInfluxValue.Query()
	if currentInfluxHTTPClient.Org != "" {
		queryParams.Set("org", currentInfluxHTTPClient.Org)
	}
	currentInfluxValue.RawQuery = queryParams.Encode()
	req, err := http.NewRequest(http.MethodPost, currentInfluxValue.String(), bytes.NewReader(payload))
	if err != nil {
		return nil, err
	}
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("Accept", "application/csv")
	if currentInfluxHTTPClient.Token != "" {
		req.Header.Set("Authorization", "Token "+currentInfluxHTTPClient.Token)
	}
	resp, err := currentInfluxHTTPClient.httpClient().Do(req)
	if err != nil {
		return nil, err
	}
	defer resp.Body.Close()
	if resp.StatusCode < 200 || resp.StatusCode >= 300 {
		raw, _ := io.ReadAll(io.LimitReader(resp.Body, 1<<20))
		return nil, fmt.Errorf("influx: HTTP %d: %s", resp.StatusCode, strings.TrimSpace(string(raw)))
	}
	var influxRows [][]any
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
			influxRow := make([]any, len(cols))
			for i, col := range cols {
				influxRow[i] = strings.Trim(col, "\"")
			}
			influxRows = append(influxRows, influxRow)
			continue
		}
		currentInfluxRow := make([]any, len(cols))
		for i, col := range cols {
			currentInfluxRow[i] = strings.Trim(col, "\"")
		}
		influxRows = append(influxRows, currentInfluxRow)
	}
	if err := sc.Err(); err != nil {
		return nil, err
	}
	return influxRows, nil
}

// testInflux 连通性测试：校验配置并探测 /ping 或 /health。
func testInflux(addr, token string) error {
	if strings.TrimSpace(addr) == "" {
		return errors.New("influx: 地址未配置")
	}
	influxValue := newInfluxClient(addr, token)
	client := influxValue.httpClient()
	for _, textValue := range []string{"/ping", "/health"} {
		req, err := http.NewRequest(http.MethodGet, strings.TrimRight(influxURL(addr), "/")+textValue, nil)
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

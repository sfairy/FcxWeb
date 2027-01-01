// Package models —— 历史数据远端查询后端（InfluxDB / ClickHouse / MySQL）。
//
// 与 HistoryModels.go 中的本地 TS（sqlite）后端并列：三种远端后端均执行真实
// 网络查询，连接参数优先取环境变量，其次取配置（historyData.conf / app.conf）。
package models

import (
	"bytes"
	"context"
	"database/sql"
	"encoding/csv"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"os"
	"strconv"
	"strings"
	"time"

	"fcxweb/backend/internal/config"

	clickhouse "github.com/ClickHouse/clickhouse-go/v2"
	mysqldriver "github.com/go-sql-driver/mysql"
)

// errHistoryRemoteConfig 远端数据源连接参数缺失
var errHistoryRemoteConfig = errors.New("models: 远端历史数据源未配置")

// ==================== 通用远端 SQL 后端（ClickHouse / MySQL） ====================

// historySQLRemoteStore ClickHouse / MySQL 远端查询后端，聚合语义与本地 TS 一致。
type historySQLRemoteStore struct {
	backend string
	dialect string
	query   func(ctx context.Context, q *historyQuery) ([]HistoryRow, error)
}

func (currentHistorySQLRemoteStore *historySQLRemoteStore) Name() string {
	return currentHistorySQLRemoteStore.backend
}

func (currentHistorySQLRemoteStore *historySQLRemoteStore) querySeries(currentHistoryQuery *historyQuery) ([]HistoryRow, error) {
	currentHistoryQuery = currentHistoryQuery.normalize()
	ctx, cancel := context.WithTimeout(context.Background(), 15*time.Second)
	defer cancel()
	historyRows, err := currentHistorySQLRemoteStore.query(ctx, currentHistoryQuery)
	if err != nil {
		return nil, err
	}
	if len(historyRows) > currentHistoryQuery.Limit && currentHistoryQuery.Limit > 0 {
		historyRows = historyRows[:currentHistoryQuery.Limit]
	}
	return historyRows, nil
}

func (currentHistorySQLRemoteStore *historySQLRemoteStore) QuerySeries(currentHistoryQuery *historyQuery) ([]HistoryRow, error) {
	return currentHistorySQLRemoteStore.querySeries(currentHistoryQuery)
}

func (currentHistorySQLRemoteStore *historySQLRemoteStore) QueryHourly(currentHistoryQuery *historyQuery) ([]HourDataBucket, error) {
	historyRows, err := currentHistorySQLRemoteStore.querySeries(currentHistoryQuery)
	if err != nil {
		return nil, err
	}
	return aggregateHourBuckets(historyRows, currentHistoryQuery.Granularity), nil
}

func (currentHistorySQLRemoteStore *historySQLRemoteStore) QueryTrend(currentHistoryQuery *historyQuery) ([]TrendChartPoint, error) {
	historyRows, err := currentHistorySQLRemoteStore.querySeries(currentHistoryQuery)
	if err != nil {
		return nil, err
	}
	return aggregateTrendBuckets(historyRows, currentHistoryQuery.Granularity), nil
}

func (currentHistorySQLRemoteStore *historySQLRemoteStore) QueryDifference(currentDifferenceQuery *differenceQuery) (HistoryDifferenceResult, error) {
	historyRows, err := currentHistorySQLRemoteStore.querySeries(&currentDifferenceQuery.historyQuery)
	if err != nil {
		return HistoryDifferenceResult{}, err
	}
	buckets := differenceBuckets(currentDifferenceQuery.historyQuery.Start, currentDifferenceQuery.historyQuery.End, currentDifferenceQuery.Granularity, currentDifferenceQuery.Buckets)
	unit := ""
	for _, differenceValue := range historyRows {
		if differenceValue.Unit != "" {
			unit = differenceValue.Unit
			break
		}
	}
	return buildHistoryDifferenceData(historyRows, buckets, unit), nil
}

// buildRemoteHistorySQL 构造远端 SQL（列顺序固定，WHERE 使用占位符，LIMIT 为已校验整数）。
func buildRemoteHistorySQL(currentHistoryQuery *historyQuery) (string, []interface{}) {
	where, args := historyFilterClause(currentHistoryQuery, nil)
	// 统一改用远端表的列名约束（与本地表同名）
	var sb strings.Builder
	sb.WriteString("SELECT record_time, data_value, device_name, data_name, data_unit FROM devices_history_data_list WHERE ")
	sb.WriteString(where)
	sb.WriteString(" ORDER BY record_time ASC")
	if currentHistoryQuery.Limit > 0 {
		sb.WriteString(" LIMIT ")
		sb.WriteString(strconv.Itoa(currentHistoryQuery.Limit))
	}
	return sb.String(), args
}

// ==================== ClickHouse ====================

func clickHouseRemoteConfig() (addr, db, user, pwd string) {
	addr = strings.TrimSpace(os.Getenv("CLICKHOUSE_ADDR"))
	if addr == "" {
		addr = strings.TrimSpace(config.AppString("clickhouseaddr", ""))
	}
	if addr == "" {
		addr = "127.0.0.1:9000"
	}
	db = strings.TrimSpace(os.Getenv("CLICKHOUSE_DB"))
	if db == "" {
		db = "default"
	}
	user = strings.TrimSpace(os.Getenv("CLICKHOUSE_USER"))
	if user == "" {
		user = "default"
	}
	pwd = os.Getenv("CLICKHOUSE_PASSWORD")
	return
}

func newClickHouseHistoryStore() historyStore {
	return &historySQLRemoteStore{
		backend: "clickhouse",
		dialect: "clickhouse",
		query:   queryClickHouseHistory,
	}
}

func queryClickHouseHistory(ctx context.Context, currentHistoryQuery *historyQuery) ([]HistoryRow, error) {
	addr, db, user, pwd := clickHouseRemoteConfig()
	conn, err := clickhouse.Open(&clickhouse.Options{
		Addr:        []string{addr},
		Auth:        clickhouse.Auth{Database: db, Username: user, Password: pwd},
		DialTimeout: 3 * time.Second,
	})
	if err != nil {
		return nil, fmt.Errorf("clickhouse: open: %w", err)
	}
	defer conn.Close()

	stmt, args := buildRemoteHistorySQL(currentHistoryQuery)
	historyRows, err := conn.Query(ctx, stmt, args...)
	if err != nil {
		return nil, fmt.Errorf("clickhouse: query: %w", err)
	}
	defer historyRows.Close()

	out := make([]HistoryRow, 0, 64)
	for historyRows.Next() {
		var recordTime time.Time
		var dataValue, deviceName, dataName, dataUnit string
		if err := historyRows.Scan(&recordTime, &dataValue, &deviceName, &dataName, &dataUnit); err != nil {
			return nil, fmt.Errorf("clickhouse: scan: %w", err)
		}
		out = append(out, HistoryRow{
			DeviceName: deviceName,
			DataName:   dataName,
			Unit:       dataUnit,
			Timestamp:  recordTime,
			Value:      dataValue,
		})
	}
	if err := historyRows.Err(); err != nil {
		return nil, fmt.Errorf("clickhouse: rows: %w", err)
	}
	return out, nil
}

// ==================== MySQL ====================

func mysqlRemoteConfig() (dsn string, err error) {
	host := strings.TrimSpace(os.Getenv("MYSQL_HOST"))
	if host == "" {
		host = config.AppString("mysqlhost", "127.0.0.1")
	}
	portStr := strings.TrimSpace(os.Getenv("MYSQL_PORT"))
	if portStr == "" {
		portStr = strconv.Itoa(config.AppInt("mysqlport", 3306))
	}
	port, err := strconv.Atoi(portStr)
	if err != nil || port <= 0 {
		port = 3306
	}
	user := strings.TrimSpace(os.Getenv("MYSQL_USER"))
	if user == "" {
		user = config.AppString("mysqluser", "root")
	}
	pwd := os.Getenv("MYSQL_PASSWORD")
	if pwd == "" {
		pwd = config.AppString("mysqlpwd", "")
	}
	dbName := strings.TrimSpace(os.Getenv("MYSQL_DB"))
	if dbName == "" {
		dbName = config.AppString("mysqldbname", "ism")
	}
	cfg := mysqldriver.NewConfig()
	cfg.User = user
	cfg.Passwd = pwd
	cfg.Net = "tcp"
	cfg.Addr = host + ":" + strconv.Itoa(port)
	cfg.DBName = dbName
	cfg.ParseTime = true
	cfg.Loc = time.Local
	cfg.Timeout = 3 * time.Second
	cfg.ReadTimeout = 10 * time.Second
	cfg.WriteTimeout = 10 * time.Second
	cfg.Params = map[string]string{"charset": "utf8mb4"}
	return cfg.FormatDSN(), nil
}

func newMysqlHistoryStore() historyStore {
	return &historySQLRemoteStore{
		backend: "mysql",
		dialect: "mysql",
		query:   queryMySQLHistory,
	}
}

func queryMySQLHistory(ctx context.Context, currentHistoryQuery *historyQuery) ([]HistoryRow, error) {
	dsn, err := mysqlRemoteConfig()
	if err != nil {
		return nil, err
	}
	db, err := sql.Open("mysql", dsn)
	if err != nil {
		return nil, fmt.Errorf("mysql: open: %w", err)
	}
	defer db.Close()

	stmt, args := buildRemoteHistorySQL(currentHistoryQuery)
	historyRows, err := db.QueryContext(ctx, stmt, args...)
	if err != nil {
		return nil, fmt.Errorf("mysql: query: %w", err)
	}
	defer historyRows.Close()

	out := make([]HistoryRow, 0, 64)
	for historyRows.Next() {
		var recordTime time.Time
		var dv, dn, dnName, du sql.NullString
		if err := historyRows.Scan(&recordTime, &dv, &dn, &dnName, &du); err != nil {
			return nil, fmt.Errorf("mysql: scan: %w", err)
		}
		out = append(out, HistoryRow{
			DeviceName: dn.String,
			DataName:   dnName.String,
			Unit:       du.String,
			Timestamp:  recordTime,
			Value:      dv.String,
		})
	}
	if err := historyRows.Err(); err != nil {
		return nil, fmt.Errorf("mysql: rows: %w", err)
	}
	return out, nil
}

// ==================== InfluxDB ====================

type influxRemoteConfig struct {
	Endpoint string
	Org      string
	Token    string
	Bucket   string
	Database string
}

func loadInfluxRemoteConfig() influxRemoteConfig {
	cfg := influxRemoteConfig{}
	if hc, err := config.HistoryData(); err == nil {
		cfg.Endpoint = strings.TrimSpace(hc.Influxdb.Url)
		cfg.Org = strings.TrimSpace(hc.Influxdb.Org)
		cfg.Token = strings.TrimSpace(hc.Influxdb.Token)
		cfg.Bucket = strings.TrimSpace(hc.Influxdb.Bucket)
	}
	if text := strings.TrimSpace(os.Getenv("INFLUX_ADDR")); text != "" {
		cfg.Endpoint = text
	} else if observedText := strings.TrimSpace(os.Getenv("INFLUX_URL")); observedText != "" {
		cfg.Endpoint = observedText
	}
	if previousText := strings.TrimSpace(os.Getenv("INFLUX_ORG")); previousText != "" {
		cfg.Org = previousText
	}
	if nextText := strings.TrimSpace(os.Getenv("INFLUX_TOKEN")); nextText != "" {
		cfg.Token = nextText
	}
	if selectedText := strings.TrimSpace(os.Getenv("INFLUX_BUCKET")); selectedText != "" {
		cfg.Bucket = selectedText
	}
	cfg.Database = strings.TrimSpace(os.Getenv("INFLUX_DB"))
	if cfg.Database == "" {
		cfg.Database = cfg.Bucket
	}
	if cfg.Endpoint != "" && !strings.HasPrefix(cfg.Endpoint, "http://") && !strings.HasPrefix(cfg.Endpoint, "https://") {
		cfg.Endpoint = "http://" + cfg.Endpoint
	}
	return cfg
}

// influxHTTPRemote 通过 HTTP 执行 InfluxDB 2.x Flux 查询（优先）或 1.x/兼容 InfluxQL 查询。
type influxHTTPRemote struct {
	cfg    influxRemoteConfig
	client *http.Client
}

func newInfluxRemote() historyRemote {
	cfg := loadInfluxRemoteConfig()
	if cfg.Endpoint == "" {
		return nil
	}
	return &influxHTTPRemote{
		cfg:    cfg,
		client: &http.Client{Timeout: 15 * time.Second},
	}
}

// Query 执行 InfluxQL 查询（/query?db=&epoch=ns）。
func (currentInfluxHTTPRemote *influxHTTPRemote) Query(statement string) ([]HistoryRow, error) {
	endpoint := strings.TrimRight(currentInfluxHTTPRemote.cfg.Endpoint, "/") + "/query"
	form := url.Values{}
	form.Set("q", statement)
	form.Set("epoch", "ns")
	if currentInfluxHTTPRemote.cfg.Database != "" {
		form.Set("db", currentInfluxHTTPRemote.cfg.Database)
	}
	req, err := http.NewRequest(http.MethodPost, endpoint, strings.NewReader(form.Encode()))
	if err != nil {
		return nil, err
	}
	req.Header.Set("Content-Type", "application/x-www-form-urlencoded")
	if currentInfluxHTTPRemote.cfg.Token != "" {
		req.Header.Set("Authorization", "Token "+currentInfluxHTTPRemote.cfg.Token)
	}
	resp, err := currentInfluxHTTPRemote.client.Do(req)
	if err != nil {
		return nil, err
	}
	defer resp.Body.Close()
	body, err := io.ReadAll(io.LimitReader(resp.Body, 16<<20))
	if err != nil {
		return nil, err
	}
	if resp.StatusCode < 200 || resp.StatusCode >= 300 {
		return nil, fmt.Errorf("influx: HTTP %d: %s", resp.StatusCode, strings.TrimSpace(string(body)))
	}
	var doc struct {
		Results []struct {
			Error  string `json:"error"`
			Series []struct {
				Tags    map[string]string `json:"tags"`
				Columns []string          `json:"columns"`
				Values  [][]interface{}   `json:"values"`
			} `json:"series"`
		} `json:"results"`
	}
	if err := json.Unmarshal(body, &doc); err != nil {
		return nil, fmt.Errorf("influx: decode: %w", err)
	}
	var out []HistoryRow
	for _, queryResult := range doc.Results {
		if queryResult.Error != "" {
			return nil, errors.New("influx: " + queryResult.Error)
		}
		for _, sr := range queryResult.Series {
			timeIdx, valueIdx := -1, -1
			for i, col := range sr.Columns {
				switch strings.ToLower(col) {
				case "time":
					timeIdx = i
				case "value", "last", "first", "mean":
					if valueIdx < 0 {
						valueIdx = i
					}
				}
			}
			for _, vals := range sr.Values {
				if valueIdx < 0 || valueIdx >= len(vals) {
					continue
				}
				ts := parseInfluxTimestamp(sr.Tags, vals, timeIdx)
				out = append(out, HistoryRow{
					DeviceName: sr.Tags["device_name"],
					DataName:   sr.Tags["data_name"],
					Unit:       sr.Tags["data_unit"],
					Timestamp:  ts,
					Value:      influxValueString(vals[valueIdx]),
				})
			}
		}
	}
	return out, nil
}

// queryHistory 以 Flux 查询（/api/v2/query），失败时退回 InfluxQL（兼容 1.x / DBRP）。
func (currentInfluxHTTPRemote *influxHTTPRemote) queryHistory(currentHistoryQuery *historyQuery) ([]HistoryRow, error) {
	historyRows, err := currentInfluxHTTPRemote.queryFlux(currentHistoryQuery)
	if err == nil {
		return historyRows, nil
	}
	stmt := buildInfluxHistoryQuery(currentHistoryQuery)
	currentHistoryRows, historyError := currentInfluxHTTPRemote.Query(stmt)
	if historyError == nil {
		return currentHistoryRows, nil
	}
	return nil, fmt.Errorf("influx: flux (%v) / influxql (%v)", err, historyError)
}

func (currentInfluxHTTPRemote *influxHTTPRemote) queryFlux(currentHistoryQuery *historyQuery) ([]HistoryRow, error) {
	bucket := currentInfluxHTTPRemote.cfg.Bucket
	if bucket == "" {
		bucket = currentInfluxHTTPRemote.cfg.Database
	}
	if bucket == "" {
		return nil, errors.New("influx: bucket 未配置")
	}
	flux := fmt.Sprintf("from(bucket: %s) |> range(start: %s, stop: %s)",
		strconv.Quote(bucket),
		currentHistoryQuery.Start.UTC().Format(time.RFC3339Nano),
		currentHistoryQuery.End.UTC().Format(time.RFC3339Nano))
	filters := []string{
		`r["_measurement"] == "history"`,
		`r["_field"] == "value"`,
	}
	if currentHistoryQuery.ProjectUuid != "" {
		filters = append(filters, fmt.Sprintf(`r["project_uuid"] == %s`, strconv.Quote(currentHistoryQuery.ProjectUuid)))
	}
	if currentHistoryQuery.DeviceUuid != "" {
		filters = append(filters, fmt.Sprintf(`r["device_uuid"] == %s`, strconv.Quote(currentHistoryQuery.DeviceUuid)))
	}
	if currentHistoryQuery.DataUuid != "" {
		filters = append(filters, fmt.Sprintf(`r["data_uuid"] == %s`, strconv.Quote(currentHistoryQuery.DataUuid)))
	}
	flux += " |> filter(fn: (r) => " + strings.Join(filters, " and ") + ")"
	flux += ` |> keep(columns: ["_time", "_value", "project_uuid", "device_uuid", "data_uuid", "device_name", "data_name", "data_unit"])`
	flux += ` |> sort(columns: ["_time"])`
	if currentHistoryQuery.Limit > 0 {
		flux += fmt.Sprintf(" |> limit(n: %d)", currentHistoryQuery.Limit)
	}

	target, err := url.Parse(strings.TrimRight(currentInfluxHTTPRemote.cfg.Endpoint, "/") + "/api/v2/query")
	if err != nil {
		return nil, err
	}
	queryParams := target.Query()
	queryParams.Set("org", currentInfluxHTTPRemote.cfg.Org)
	queryParams.Set("type", "flux")
	target.RawQuery = queryParams.Encode()
	req, err := http.NewRequest(http.MethodPost, target.String(), bytes.NewBufferString(flux))
	if err != nil {
		return nil, err
	}
	req.Header.Set("Content-Type", "application/vnd.flux")
	req.Header.Set("Accept", "application/csv")
	if currentInfluxHTTPRemote.cfg.Token != "" {
		req.Header.Set("Authorization", "Token "+currentInfluxHTTPRemote.cfg.Token)
	}
	resp, err := currentInfluxHTTPRemote.client.Do(req)
	if err != nil {
		return nil, err
	}
	defer resp.Body.Close()
	body, err := io.ReadAll(io.LimitReader(resp.Body, 16<<20))
	if err != nil {
		return nil, err
	}
	if resp.StatusCode < 200 || resp.StatusCode >= 300 {
		return nil, fmt.Errorf("influx: flux HTTP %d: %s", resp.StatusCode, strings.TrimSpace(string(body)))
	}
	return parseInfluxFluxCSV(body)
}

func parseInfluxFluxCSV(body []byte) ([]HistoryRow, error) {
	reader := csv.NewReader(bytes.NewReader(body))
	reader.FieldsPerRecord = -1
	reader.TrimLeadingSpace = true
	csvRecords, err := reader.ReadAll()
	if err != nil {
		return nil, fmt.Errorf("influx: flux csv: %w", err)
	}
	var header []string
	var idxTime, idxValue, idxDeviceName, idxDataName, idxUnit int = -1, -1, -1, -1, -1
	colIndex := func(itemName string) int {
		for i, csvValue := range header {
			if csvValue == itemName {
				return i
			}
		}
		return -1
	}
	out := make([]HistoryRow, 0, len(csvRecords))
	for _, rec := range csvRecords {
		if len(rec) == 0 {
			continue
		}
		if strings.HasPrefix(rec[0], "#") {
			continue
		}
		if idxTime < 0 && idxValue < 0 {
			header = rec
			idxTime = colIndex("_time")
			idxValue = colIndex("_value")
			idxDeviceName = colIndex("device_name")
			idxDataName = colIndex("data_name")
			idxUnit = colIndex("data_unit")
			continue
		}
		if idxTime < 0 || idxValue < 0 || idxTime >= len(rec) || idxValue >= len(rec) {
			continue
		}
		ts, _ := time.Parse(time.RFC3339Nano, rec[idxTime])
		pick := func(i int) string {
			if i >= 0 && i < len(rec) {
				return rec[i]
			}
			return ""
		}
		out = append(out, HistoryRow{
			DeviceName: pick(idxDeviceName),
			DataName:   pick(idxDataName),
			Unit:       pick(idxUnit),
			Timestamp:  ts,
			Value:      rec[idxValue],
		})
	}
	return out, nil
}

func parseInfluxTimestamp(tags map[string]string, vals []interface{}, timeIdx int) time.Time {
	if timeIdx >= 0 && timeIdx < len(vals) {
		switch timestampValue := vals[timeIdx].(type) {
		case float64:
			return time.Unix(0, int64(timestampValue))
		case json.Number:
			if numberValue, err := timestampValue.Int64(); err == nil {
				return time.Unix(0, numberValue)
			}
		case string:
			if ts, err := time.Parse(time.RFC3339Nano, timestampValue); err == nil {
				return ts
			}
			if number, err := strconv.ParseInt(timestampValue, 10, 64); err == nil {
				return time.Unix(0, number)
			}
		}
	}
	return time.Time{}
}

func influxValueString(rawFieldValue interface{}) string {
	switch influxValue := rawFieldValue.(type) {
	case nil:
		return ""
	case string:
		return influxValue
	case float64:
		if influxValue == float64(int64(influxValue)) {
			return strconv.FormatInt(int64(influxValue), 10)
		}
		return strconv.FormatFloat(influxValue, 'f', -1, 64)
	case json.Number:
		return influxValue.String()
	default:
		return fmt.Sprintf("%v", influxValue)
	}
}

// Package models —— 历史数据远端查询后端（InfluxDB / ClickHouse / MySQL）。
//
// 与 history_models.go 中的本地 TS（sqlite）后端并列：三种远端后端均执行真实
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

	"ISMServer/config"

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

func (historySQLRemoteStore2 *historySQLRemoteStore) Name() string {
	return historySQLRemoteStore2.backend
}

func (historySQLRemoteStore2 *historySQLRemoteStore) querySeries(historyQuery2 *historyQuery) ([]HistoryRow, error) {
	historyQuery2 = historyQuery2.normalize()
	ctx, cancel := context.WithTimeout(context.Background(), 15*time.Second)
	defer cancel()
	rows, err := historySQLRemoteStore2.query(ctx, historyQuery2)
	if err != nil {
		return nil, err
	}
	if len(rows) > historyQuery2.Limit && historyQuery2.Limit > 0 {
		rows = rows[:historyQuery2.Limit]
	}
	return rows, nil
}

func (historySQLRemoteStore2 *historySQLRemoteStore) QuerySeries(historyQuery2 *historyQuery) ([]HistoryRow, error) {
	return historySQLRemoteStore2.querySeries(historyQuery2)
}

func (historySQLRemoteStore2 *historySQLRemoteStore) QueryHourly(historyQuery2 *historyQuery) ([]HourDataBucket, error) {
	rows, err := historySQLRemoteStore2.querySeries(historyQuery2)
	if err != nil {
		return nil, err
	}
	return aggregateHourBuckets(rows, historyQuery2.Granularity), nil
}

func (historySQLRemoteStore2 *historySQLRemoteStore) QueryTrend(historyQuery2 *historyQuery) ([]TrendChartPoint, error) {
	rows, err := historySQLRemoteStore2.querySeries(historyQuery2)
	if err != nil {
		return nil, err
	}
	return aggregateTrendBuckets(rows, historyQuery2.Granularity), nil
}

func (historySQLRemoteStore2 *historySQLRemoteStore) QueryDifference(differenceQuery2 *differenceQuery) (HistoryDifferenceResult, error) {
	rows, err := historySQLRemoteStore2.querySeries(&differenceQuery2.historyQuery)
	if err != nil {
		return HistoryDifferenceResult{}, err
	}
	buckets := differenceBuckets(differenceQuery2.historyQuery.Start, differenceQuery2.historyQuery.End, differenceQuery2.Granularity, differenceQuery2.Buckets)
	unit := ""
	for _, value := range rows {
		if value.Unit != "" {
			unit = value.Unit
			break
		}
	}
	return buildHistoryDifferenceData(rows, buckets, unit), nil
}

// buildRemoteHistorySQL 构造远端 SQL（列顺序固定，WHERE 使用占位符，LIMIT 为已校验整数）。
func buildRemoteHistorySQL(historyQuery2 *historyQuery) (string, []interface{}) {
	where, args := historyFilterClause(historyQuery2, nil)
	// 统一改用远端表的列名约束（与本地表同名）
	var sb strings.Builder
	sb.WriteString("SELECT record_time, data_value, device_name, data_name, data_unit FROM devices_history_data_list WHERE ")
	sb.WriteString(where)
	sb.WriteString(" ORDER BY record_time ASC")
	if historyQuery2.Limit > 0 {
		sb.WriteString(" LIMIT ")
		sb.WriteString(strconv.Itoa(historyQuery2.Limit))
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

func queryClickHouseHistory(ctx context.Context, historyQuery2 *historyQuery) ([]HistoryRow, error) {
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

	stmt, args := buildRemoteHistorySQL(historyQuery2)
	rows, err := conn.Query(ctx, stmt, args...)
	if err != nil {
		return nil, fmt.Errorf("clickhouse: query: %w", err)
	}
	defer rows.Close()

	out := make([]HistoryRow, 0, 64)
	for rows.Next() {
		var recordTime time.Time
		var dataValue, deviceName, dataName, dataUnit string
		if err := rows.Scan(&recordTime, &dataValue, &deviceName, &dataName, &dataUnit); err != nil {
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
	if err := rows.Err(); err != nil {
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

func queryMySQLHistory(ctx context.Context, historyQuery2 *historyQuery) ([]HistoryRow, error) {
	dsn, err := mysqlRemoteConfig()
	if err != nil {
		return nil, err
	}
	db, err := sql.Open("mysql", dsn)
	if err != nil {
		return nil, fmt.Errorf("mysql: open: %w", err)
	}
	defer db.Close()

	stmt, args := buildRemoteHistorySQL(historyQuery2)
	rows, err := db.QueryContext(ctx, stmt, args...)
	if err != nil {
		return nil, fmt.Errorf("mysql: query: %w", err)
	}
	defer rows.Close()

	out := make([]HistoryRow, 0, 64)
	for rows.Next() {
		var recordTime time.Time
		var dv, dn, dnName, du sql.NullString
		if err := rows.Scan(&recordTime, &dv, &dn, &dnName, &du); err != nil {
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
	if err := rows.Err(); err != nil {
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
	} else if text2 := strings.TrimSpace(os.Getenv("INFLUX_URL")); text2 != "" {
		cfg.Endpoint = text2
	}
	if text3 := strings.TrimSpace(os.Getenv("INFLUX_ORG")); text3 != "" {
		cfg.Org = text3
	}
	if text4 := strings.TrimSpace(os.Getenv("INFLUX_TOKEN")); text4 != "" {
		cfg.Token = text4
	}
	if text5 := strings.TrimSpace(os.Getenv("INFLUX_BUCKET")); text5 != "" {
		cfg.Bucket = text5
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
func (influxHTTPRemote2 *influxHTTPRemote) Query(statement string) ([]HistoryRow, error) {
	endpoint := strings.TrimRight(influxHTTPRemote2.cfg.Endpoint, "/") + "/query"
	form := url.Values{}
	form.Set("q", statement)
	form.Set("epoch", "ns")
	if influxHTTPRemote2.cfg.Database != "" {
		form.Set("db", influxHTTPRemote2.cfg.Database)
	}
	req, err := http.NewRequest(http.MethodPost, endpoint, strings.NewReader(form.Encode()))
	if err != nil {
		return nil, err
	}
	req.Header.Set("Content-Type", "application/x-www-form-urlencoded")
	if influxHTTPRemote2.cfg.Token != "" {
		req.Header.Set("Authorization", "Token "+influxHTTPRemote2.cfg.Token)
	}
	resp, err := influxHTTPRemote2.client.Do(req)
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
	for _, res := range doc.Results {
		if res.Error != "" {
			return nil, errors.New("influx: " + res.Error)
		}
		for _, sr := range res.Series {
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
func (influxHTTPRemote2 *influxHTTPRemote) queryHistory(historyQuery2 *historyQuery) ([]HistoryRow, error) {
	rows, err := influxHTTPRemote2.queryFlux(historyQuery2)
	if err == nil {
		return rows, nil
	}
	stmt := buildInfluxHistoryQuery(historyQuery2)
	rows2, err2 := influxHTTPRemote2.Query(stmt)
	if err2 == nil {
		return rows2, nil
	}
	return nil, fmt.Errorf("influx: flux (%v) / influxql (%v)", err, err2)
}

func (influxHTTPRemote2 *influxHTTPRemote) queryFlux(historyQuery2 *historyQuery) ([]HistoryRow, error) {
	bucket := influxHTTPRemote2.cfg.Bucket
	if bucket == "" {
		bucket = influxHTTPRemote2.cfg.Database
	}
	if bucket == "" {
		return nil, errors.New("influx: bucket 未配置")
	}
	flux := fmt.Sprintf("from(bucket: %s) |> range(start: %s, stop: %s)",
		strconv.Quote(bucket),
		historyQuery2.Start.UTC().Format(time.RFC3339Nano),
		historyQuery2.End.UTC().Format(time.RFC3339Nano))
	filters := []string{
		`r["_measurement"] == "history"`,
		`r["_field"] == "value"`,
	}
	if historyQuery2.ProjectUuid != "" {
		filters = append(filters, fmt.Sprintf(`r["project_uuid"] == %s`, strconv.Quote(historyQuery2.ProjectUuid)))
	}
	if historyQuery2.DeviceUuid != "" {
		filters = append(filters, fmt.Sprintf(`r["device_uuid"] == %s`, strconv.Quote(historyQuery2.DeviceUuid)))
	}
	if historyQuery2.DataUuid != "" {
		filters = append(filters, fmt.Sprintf(`r["data_uuid"] == %s`, strconv.Quote(historyQuery2.DataUuid)))
	}
	flux += " |> filter(fn: (r) => " + strings.Join(filters, " and ") + ")"
	flux += ` |> keep(columns: ["_time", "_value", "project_uuid", "device_uuid", "data_uuid", "device_name", "data_name", "data_unit"])`
	flux += ` |> sort(columns: ["_time"])`
	if historyQuery2.Limit > 0 {
		flux += fmt.Sprintf(" |> limit(n: %d)", historyQuery2.Limit)
	}

	target, err := url.Parse(strings.TrimRight(influxHTTPRemote2.cfg.Endpoint, "/") + "/api/v2/query")
	if err != nil {
		return nil, err
	}
	params := target.Query()
	params.Set("org", influxHTTPRemote2.cfg.Org)
	params.Set("type", "flux")
	target.RawQuery = params.Encode()
	req, err := http.NewRequest(http.MethodPost, target.String(), bytes.NewBufferString(flux))
	if err != nil {
		return nil, err
	}
	req.Header.Set("Content-Type", "application/vnd.flux")
	req.Header.Set("Accept", "application/csv")
	if influxHTTPRemote2.cfg.Token != "" {
		req.Header.Set("Authorization", "Token "+influxHTTPRemote2.cfg.Token)
	}
	resp, err := influxHTTPRemote2.client.Do(req)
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
	records, err := reader.ReadAll()
	if err != nil {
		return nil, fmt.Errorf("influx: flux csv: %w", err)
	}
	var header []string
	var idxTime, idxValue, idxDeviceName, idxDataName, idxUnit int = -1, -1, -1, -1, -1
	colIndex := func(name string) int {
		for i, value := range header {
			if value == name {
				return i
			}
		}
		return -1
	}
	out := make([]HistoryRow, 0, len(records))
	for _, rec := range records {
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
		switch value := vals[timeIdx].(type) {
		case float64:
			return time.Unix(0, int64(value))
		case json.Number:
			if value2, err := value.Int64(); err == nil {
				return time.Unix(0, value2)
			}
		case string:
			if ts, err := time.Parse(time.RFC3339Nano, value); err == nil {
				return ts
			}
			if number, err := strconv.ParseInt(value, 10, 64); err == nil {
				return time.Unix(0, number)
			}
		}
	}
	return time.Time{}
}

func influxValueString(value interface{}) string {
	switch value2 := value.(type) {
	case nil:
		return ""
	case string:
		return value2
	case float64:
		if value2 == float64(int64(value2)) {
			return strconv.FormatInt(int64(value2), 10)
		}
		return strconv.FormatFloat(value2, 'f', -1, 64)
	case json.Number:
		return value2.String()
	default:
		return fmt.Sprintf("%v", value2)
	}
}

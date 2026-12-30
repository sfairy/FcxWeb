// Package models —— 历史数据远端查询后端（InfluxDB / ClickHouse / MySQL）。
//
// 与 restored_history.go 中的本地 TS（sqlite）后端并列：三种远端后端均执行真实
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

func (s *historySQLRemoteStore) Name() string { return s.backend }

func (s *historySQLRemoteStore) querySeries(q *historyQuery) ([]HistoryRow, error) {
	q = q.normalize()
	ctx, cancel := context.WithTimeout(context.Background(), 15*time.Second)
	defer cancel()
	rows, err := s.query(ctx, q)
	if err != nil {
		return nil, err
	}
	if len(rows) > q.Limit && q.Limit > 0 {
		rows = rows[:q.Limit]
	}
	return rows, nil
}

func (s *historySQLRemoteStore) QuerySeries(q *historyQuery) ([]HistoryRow, error) {
	return s.querySeries(q)
}

func (s *historySQLRemoteStore) QueryHourly(q *historyQuery) ([]HourDataBucket, error) {
	rows, err := s.querySeries(q)
	if err != nil {
		return nil, err
	}
	return aggregateHourBuckets(rows, q.Granularity), nil
}

func (s *historySQLRemoteStore) QueryTrend(q *historyQuery) ([]TrendChartPoint, error) {
	rows, err := s.querySeries(q)
	if err != nil {
		return nil, err
	}
	return aggregateTrendBuckets(rows, q.Granularity), nil
}

func (s *historySQLRemoteStore) QueryDifference(q *differenceQuery) (HistoryDifferenceResult, error) {
	rows, err := s.querySeries(&q.historyQuery)
	if err != nil {
		return HistoryDifferenceResult{}, err
	}
	buckets := differenceBuckets(q.historyQuery.Start, q.historyQuery.End, q.Granularity, q.Buckets)
	unit := ""
	for _, r := range rows {
		if r.Unit != "" {
			unit = r.Unit
			break
		}
	}
	return buildHistoryDifferenceData(rows, buckets, unit), nil
}

// buildRemoteHistorySQL 构造远端 SQL（列顺序固定，WHERE 使用占位符，LIMIT 为已校验整数）。
func buildRemoteHistorySQL(q *historyQuery) (string, []interface{}) {
	where, args := historyFilterClause(q, nil)
	// 统一改用远端表的列名约束（与本地表同名）
	var sb strings.Builder
	sb.WriteString("SELECT record_time, data_value, device_name, data_name, data_unit FROM devices_history_data_list WHERE ")
	sb.WriteString(where)
	sb.WriteString(" ORDER BY record_time ASC")
	if q.Limit > 0 {
		sb.WriteString(" LIMIT ")
		sb.WriteString(strconv.Itoa(q.Limit))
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

func queryClickHouseHistory(ctx context.Context, q *historyQuery) ([]HistoryRow, error) {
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

	stmt, args := buildRemoteHistorySQL(q)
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

func queryMySQLHistory(ctx context.Context, q *historyQuery) ([]HistoryRow, error) {
	dsn, err := mysqlRemoteConfig()
	if err != nil {
		return nil, err
	}
	db, err := sql.Open("mysql", dsn)
	if err != nil {
		return nil, fmt.Errorf("mysql: open: %w", err)
	}
	defer db.Close()

	stmt, args := buildRemoteHistorySQL(q)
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
	if v := strings.TrimSpace(os.Getenv("INFLUX_ADDR")); v != "" {
		cfg.Endpoint = v
	} else if v := strings.TrimSpace(os.Getenv("INFLUX_URL")); v != "" {
		cfg.Endpoint = v
	}
	if v := strings.TrimSpace(os.Getenv("INFLUX_ORG")); v != "" {
		cfg.Org = v
	}
	if v := strings.TrimSpace(os.Getenv("INFLUX_TOKEN")); v != "" {
		cfg.Token = v
	}
	if v := strings.TrimSpace(os.Getenv("INFLUX_BUCKET")); v != "" {
		cfg.Bucket = v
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
func (r *influxHTTPRemote) Query(statement string) ([]HistoryRow, error) {
	endpoint := strings.TrimRight(r.cfg.Endpoint, "/") + "/query"
	form := url.Values{}
	form.Set("q", statement)
	form.Set("epoch", "ns")
	if r.cfg.Database != "" {
		form.Set("db", r.cfg.Database)
	}
	req, err := http.NewRequest(http.MethodPost, endpoint, strings.NewReader(form.Encode()))
	if err != nil {
		return nil, err
	}
	req.Header.Set("Content-Type", "application/x-www-form-urlencoded")
	if r.cfg.Token != "" {
		req.Header.Set("Authorization", "Token "+r.cfg.Token)
	}
	resp, err := r.client.Do(req)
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
func (r *influxHTTPRemote) queryHistory(q *historyQuery) ([]HistoryRow, error) {
	rows, err := r.queryFlux(q)
	if err == nil {
		return rows, nil
	}
	stmt := buildInfluxHistoryQuery(q)
	rows2, err2 := r.Query(stmt)
	if err2 == nil {
		return rows2, nil
	}
	return nil, fmt.Errorf("influx: flux (%v) / influxql (%v)", err, err2)
}

func (r *influxHTTPRemote) queryFlux(q *historyQuery) ([]HistoryRow, error) {
	bucket := r.cfg.Bucket
	if bucket == "" {
		bucket = r.cfg.Database
	}
	if bucket == "" {
		return nil, errors.New("influx: bucket 未配置")
	}
	flux := fmt.Sprintf("from(bucket: %s) |> range(start: %s, stop: %s)",
		strconv.Quote(bucket),
		q.Start.UTC().Format(time.RFC3339Nano),
		q.End.UTC().Format(time.RFC3339Nano))
	filters := []string{
		`r["_measurement"] == "history"`,
		`r["_field"] == "value"`,
	}
	if q.ProjectUuid != "" {
		filters = append(filters, fmt.Sprintf(`r["project_uuid"] == %s`, strconv.Quote(q.ProjectUuid)))
	}
	if q.DeviceUuid != "" {
		filters = append(filters, fmt.Sprintf(`r["device_uuid"] == %s`, strconv.Quote(q.DeviceUuid)))
	}
	if q.DataUuid != "" {
		filters = append(filters, fmt.Sprintf(`r["data_uuid"] == %s`, strconv.Quote(q.DataUuid)))
	}
	flux += " |> filter(fn: (r) => " + strings.Join(filters, " and ") + ")"
	flux += ` |> keep(columns: ["_time", "_value", "project_uuid", "device_uuid", "data_uuid", "device_name", "data_name", "data_unit"])`
	flux += ` |> sort(columns: ["_time"])`
	if q.Limit > 0 {
		flux += fmt.Sprintf(" |> limit(n: %d)", q.Limit)
	}

	target, err := url.Parse(strings.TrimRight(r.cfg.Endpoint, "/") + "/api/v2/query")
	if err != nil {
		return nil, err
	}
	params := target.Query()
	params.Set("org", r.cfg.Org)
	params.Set("type", "flux")
	target.RawQuery = params.Encode()
	req, err := http.NewRequest(http.MethodPost, target.String(), bytes.NewBufferString(flux))
	if err != nil {
		return nil, err
	}
	req.Header.Set("Content-Type", "application/vnd.flux")
	req.Header.Set("Accept", "application/csv")
	if r.cfg.Token != "" {
		req.Header.Set("Authorization", "Token "+r.cfg.Token)
	}
	resp, err := r.client.Do(req)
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
		for i, h := range header {
			if h == name {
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
		switch v := vals[timeIdx].(type) {
		case float64:
			return time.Unix(0, int64(v))
		case json.Number:
			if n, err := v.Int64(); err == nil {
				return time.Unix(0, n)
			}
		case string:
			if ts, err := time.Parse(time.RFC3339Nano, v); err == nil {
				return ts
			}
			if n, err := strconv.ParseInt(v, 10, 64); err == nil {
				return time.Unix(0, n)
			}
		}
	}
	return time.Time{}
}

func influxValueString(v interface{}) string {
	switch x := v.(type) {
	case nil:
		return ""
	case string:
		return x
	case float64:
		if x == float64(int64(x)) {
			return strconv.FormatInt(int64(x), 10)
		}
		return strconv.FormatFloat(x, 'f', -1, 64)
	case json.Number:
		return x.String()
	default:
		return fmt.Sprintf("%v", x)
	}
}

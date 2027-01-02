package history

import (
	"context"
	"database/sql"
	"errors"
	"fmt"
	"strconv"
	"strings"
	"time"

	"fcxweb/backend/internal/config"

	_ "github.com/taosdata/driver-go/v3/taosRestful"
)

// tdengineHistoryStore TDengine 历史查询后端（taosRestful HTTP SQL）。
type tdengineHistoryStore struct{}

func newTDengineHistoryStore() historyStore { return &tdengineHistoryStore{} }

func (store *tdengineHistoryStore) Name() string { return "tdengine" }

func (store *tdengineHistoryStore) dsn() (string, error) {
	cfg, err := config.HistoryData()
	if err != nil {
		return "", err
	}
	if strings.TrimSpace(cfg.TDengine.TDengineHost) == "" {
		return "", errors.New("tdengine: TDengineHost 未配置")
	}
	port := cfg.TDengine.TDenginePort
	if port <= 0 || port == 6030 {
		port = 6041
	}
	return fmt.Sprintf("%s:%s@http(%s:%d)/", cfg.TDengine.UserName, cfg.TDengine.PassWord, cfg.TDengine.TDengineHost, port), nil
}

func (store *tdengineHistoryStore) QuerySeries(currentHistoryQuery *historyQuery) ([]HistoryRow, error) {
	currentHistoryQuery = currentHistoryQuery.normalize()
	dsn, err := store.dsn()
	if err != nil {
		return nil, err
	}
	db, err := sql.Open("taosRestful", dsn)
	if err != nil {
		return nil, err
	}
	defer db.Close()
	ctx, cancel := context.WithTimeout(context.Background(), 15*time.Second)
	defer cancel()
	if err := db.PingContext(ctx); err != nil {
		return nil, fmt.Errorf("tdengine 连接失败: %w", err)
	}
	where, args := tdengineFilterClause(currentHistoryQuery)
	statement := "SELECT record_time, data_value, device_uuid, data_uuid, project_uuid, device_name, data_name, data_unit FROM devices_history_data_list WHERE " + where + " ORDER BY record_time ASC"
	if currentHistoryQuery.Limit > 0 {
		statement += " LIMIT " + strconv.Itoa(currentHistoryQuery.Limit)
	}
	rows, err := db.QueryContext(ctx, statement, args...)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	out := make([]HistoryRow, 0)
	for rows.Next() {
		var recordTime interface{}
		var dataValue, deviceUUID, dataUUID, projectUUID, deviceName, dataName, dataUnit sql.NullString
		if err := rows.Scan(&recordTime, &dataValue, &deviceUUID, &dataUUID, &projectUUID, &deviceName, &dataName, &dataUnit); err != nil {
			return nil, err
		}
		out = append(out, HistoryRow{
			DeviceUUID:  deviceUUID.String,
			DataUUID:    dataUUID.String,
			ProjectUUID: projectUUID.String,
			DeviceName:  deviceName.String,
			DataName:    dataName.String,
			Unit:        dataUnit.String,
			Timestamp:   parseTDengineTime(recordTime),
			Value:       dataValue.String,
		})
	}
	if err := rows.Err(); err != nil {
		return nil, err
	}
	return out, nil
}

func parseTDengineTime(value interface{}) time.Time {
	switch typed := value.(type) {
	case time.Time:
		return typed
	case string:
		for _, layout := range []string{time.RFC3339Nano, "2006-01-02 15:04:05.999 -0700 MST", "2006-01-02 15:04:05.999999999 -0700 MST", "2006-01-02 15:04:05.999"} {
			if ts, err := time.ParseInLocation(layout, typed, historyLoc); err == nil {
				return ts
			}
		}
	case []byte:
		return parseTDengineTime(string(typed))
	}
	return time.Time{}
}

func tdengineFilterClause(q *historyQuery) (string, []interface{}) {
	conds := []string{"record_time >= ?", "record_time <= ?"}
	args := []interface{}{q.Start, q.End}
	if q.ProjectUuid != "" {
		conds = append(conds, "project_uuid = ?")
		args = append(args, q.ProjectUuid)
	}
	if q.DeviceUuid != "" {
		conds = append(conds, "device_uuid = ?")
		args = append(args, q.DeviceUuid)
	}
	if q.DataUuid != "" {
		conds = append(conds, "data_uuid = ?")
		args = append(args, q.DataUuid)
	}
	return strings.Join(conds, " AND "), args
}

func (store *tdengineHistoryStore) QueryHourly(q *historyQuery) ([]HourDataBucket, error) {
	rows, err := store.QuerySeries(q)
	if err != nil {
		return nil, err
	}
	return aggregateHourBuckets(rows, q.Granularity), nil
}

func (store *tdengineHistoryStore) QueryTrend(q *historyQuery) ([]TrendChartPoint, error) {
	rows, err := store.QuerySeries(q)
	if err != nil {
		return nil, err
	}
	return aggregateTrendBuckets(rows, q.Granularity), nil
}

func (store *tdengineHistoryStore) QueryDifference(dq *differenceQuery) (HistoryDifferenceResult, error) {
	rows, err := store.QuerySeries(&dq.historyQuery)
	if err != nil {
		return HistoryDifferenceResult{}, err
	}
	buckets := differenceBuckets(dq.historyQuery.Start, dq.historyQuery.End, dq.historyQuery.Granularity, dq.Buckets)
	return buildHistoryDifferenceData(rows, buckets, ""), nil
}

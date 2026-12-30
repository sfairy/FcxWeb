package models

import (
	"errors"
	"fmt"
	"time"
)

// buildInfluxYearlyFlux 构造年表 Flux 查询
func buildInfluxYearlyFlux(bucket string, years int) string {
	return fmt.Sprintf("%s |> limit(n: %d)", influxYearlyFluxString(bucket, "history"), years)
}

// buildInfluxYearlyInfluxQL 构造年表 InfluxQL 查询
func buildInfluxYearlyInfluxQL(measurement, tagFilter string) string {
	return influxYearlyInfluxQLString(measurement, tagFilter)
}

// fetchInfluxYearlyDifference Influx 后端年差分：远端不可用时回退本地年表
func fetchInfluxYearlyDifference(remote historyRemote, start, end time.Time) (HistoryDifferenceResult, error) {
	if remote != nil {
		rows, err := remote.Query(buildInfluxYearlyInfluxQL("history", ""))
		if err == nil && len(rows) > 0 {
			return buildHistoryDifferenceDataAuto(rows, start, end, historyGranularityYear), nil
		}
	}
	return fetchSQLYearlyDifference(start, end, historyGranularityYear)
}

// influxYearlyFluxString Flux 年查询语句
func influxYearlyFluxString(bucket, measurement string) string {
	return fmt.Sprintf(
		"from(bucket: %s) |> range(start: -%s) |> filter(fn: (r) => r._measurement == %s) |> aggregateWindow(every: %s, fn: last)",
		influxHistoryStringLiteral(bucket), "1y", influxHistoryStringLiteral(measurement), influxHistoryStringLiteral(bucket),
	)
}

// influxYearlyInfluxQLString InfluxQL 年查询语句
func influxYearlyInfluxQLString(measurement, tagFilter string) string {
	where := "time >= now() - 1y"
	if tagFilter != "" {
		where += " AND " + tagFilter
	}
	return fmt.Sprintf("SELECT LAST(\"value\") FROM %s WHERE %s GROUP BY time(1y)",
		influxHistoryIdentifier(measurement), where)
}

// influxYearlyNumericValue 把 Influx 返回值解析为数值（bool/string/数字统一处理）
func influxYearlyNumericValue(value interface{}) (float64, bool) {
	switch value2 := value.(type) {
	case float64:
		return value2, true
	case int64:
		return float64(value2), true
	case string:
		return parseHistoryValue(value2)
	case nil:
		return 0, false
	}
	return 0, false
}

// readInfluxYearlyRows 读取 Influx 年表行（远端未注入时降级到本地同名年表）
func readInfluxYearlyRows(remote historyRemote, table string, start, end time.Time) ([]HistoryRow, error) {
	if !isHistoryIdentifier(table) {
		return nil, errors.New("models: 非法年表名")
	}
	if remote == nil {
		return scanYearlyHistoryRows(table, start, end)
	}
	rows, err := remote.Query(influxYearlyInfluxQLString(table, ""))
	if err != nil {
		return nil, err
	}
	if len(rows) == 0 {
		return scanYearlyHistoryRows(table, start, end)
	}
	return rows, nil
}

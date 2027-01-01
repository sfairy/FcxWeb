// Package common —— Influx 历史查询/行转换辅助。
package common

import (
	"fmt"
	"strconv"
	"strings"
	"time"
)

// influxQLIdentifier 转义 InfluxQL 标识符（非法字符时加双引号）
func influxQLIdentifier(text string) string {
	if text == "" {
		return `""`
	}
	need := false
	for i := 0; i < len(text); i++ {
		identifierItem := text[i]
		operationSucceeded := (identifierItem >= 'a' && identifierItem <= 'z') || (identifierItem >= 'A' && identifierItem <= 'Z') || identifierItem == '_' ||
			(identifierItem >= '0' && identifierItem <= '9' && i > 0)
		if !operationSucceeded {
			need = true
			break
		}
	}
	if !need {
		return text
	}
	return `"` + strings.NewReplacer(`\`, `\\`, `"`, `\"`).Replace(text) + `"`
}

// influxQLString 转义 InfluxQL 字符串字面量
func influxQLString(text string) string {
	return "'" + strings.NewReplacer(`\`, `\\`, `'`, `\'`).Replace(text) + "'"
}

// influxFluxTime Flux 时间字面量（RFC3339Nano，UTC）
func influxFluxTime(timestamp time.Time) string {
	return strconv.Quote(timestamp.UTC().Format(time.RFC3339Nano))
}

// translateFluxHistoryQuery 把 InfluxQL 风格查询翻译为 Flux（按 measurement/tag/时间范围）
func translateFluxHistoryQuery(measurement string, tags map[string]string, start, end time.Time, aggregate string) string {
	var builder strings.Builder
	builder.WriteString("from(bucket: ")
	builder.WriteString(influxQLString(measurement))
	builder.WriteString(") |> range(start: ")
	builder.WriteString(influxFluxTime(start))
	builder.WriteString(", stop: ")
	builder.WriteString(influxFluxTime(end))
	builder.WriteString(")")
	for historyKey, historyValue := range tags {
		builder.WriteString(" |> filter(fn: (r) => r[")
		builder.WriteString(influxQLString(historyKey))
		builder.WriteString("] == ")
		builder.WriteString(influxQLString(historyValue))
		builder.WriteString(")")
	}
	if aggregate != "" {
		builder.WriteString(" |> aggregateWindow(every: ")
		builder.WriteString(influxQLString(aggregate))
		builder.WriteString(", fn: last)")
	}
	return builder.String()
}

// influxHistoryV3Statement 构造 InfluxDB v3 风格查询语句（bucket + 时间范围 + 过滤）
func influxHistoryV3Statement(bucket, measurement string, tags map[string]string, start, end time.Time) string {
	var conds []string
	conds = append(conds, "time >= "+influxFluxTime(start))
	conds = append(conds, "time <= "+influxFluxTime(end))
	for statementKey, statementValue := range tags {
		conds = append(conds, influxQLIdentifier(statementKey)+" = "+influxQLString(statementValue))
	}
	return fmt.Sprintf("SELECT * FROM %s WHERE %s", influxQLIdentifier(measurement), strings.Join(conds, " AND "))
}

// convertInfluxV2Points 把查询结果行转换为实时点值（result.Record() -> PointValue）
func convertInfluxV2Points(dataRecord map[string]string) PointValue {
	pv := PointValue{Quality: QualityUninitialized}
	if pointsItem, ok := dataRecord["result"]; ok {
		pv.Value = pointsItem
		if number, err := strconv.ParseFloat(pointsItem, 64); err == nil {
			pv.Numeric = number
			pv.Quality = QualityGood
		}
	}
	if ts, ok := dataRecord["time"]; ok {
		if currentNumber, err := strconv.ParseInt(ts, 10, 64); err == nil {
			pv.TS = currentNumber
		}
	}
	return pv
}

// normalizeInfluxHistoryRow 规范化查询行：列名小写、去空白
func normalizeInfluxHistoryRow(dataRecord map[string]string) map[string]string {
	out := make(map[string]string, len(dataRecord))
	for historyKey, historyValue := range dataRecord {
		out[strings.ToLower(strings.TrimSpace(historyKey))] = strings.TrimSpace(historyValue)
	}
	return out
}

// gobFrameLayout 返回 gob 帧布局描述（远端同步帧头：magic + 版本 + 长度）
func gobFrameLayout() string {
	return "ism-history-gob:v1:bigendian"
}

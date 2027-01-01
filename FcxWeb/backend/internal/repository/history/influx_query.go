package history

import (
	"strconv"
	"strings"
	"time"
)

// ==================== Influx 查询构造 ====================

// influxHistoryIdentifier 转义 Influx 标识符（measurement/tag/field）
func influxHistoryIdentifier(text string) string {
	need := text == ""
	for i := 0; i < len(text); i++ {
		identifierItem := text[i]
		if !(identifierItem >= 'a' && identifierItem <= 'z' || identifierItem >= 'A' && identifierItem <= 'Z' || identifierItem >= '0' && identifierItem <= '9' || identifierItem == '_' || identifierItem == ':') || (identifierItem >= '0' && identifierItem <= '9' && i == 0) {
			need = true
			break
		}
	}
	if !need {
		return text
	}
	return `"` + strings.NewReplacer(`\`, `\\`, `"`, `\"`).Replace(text) + `"`
}

// influxHistoryStringLiteral 转义 Influx 字符串字面量（防注入）
func influxHistoryStringLiteral(text string) string {
	return "'" + strings.NewReplacer(`\`, `\\`, `'`, `\'`).Replace(text) + "'"
}

// influxHistoryTimeLiteral 时间字面量（RFC3339 纳秒，本地时区）
func influxHistoryTimeLiteral(timestamp time.Time) string {
	return strconv.Quote(timestamp.In(historyLoc).UTC().Format(time.RFC3339Nano))
}

// buildInfluxTagOrFilter 构造 tag 的 OR 过滤片段（多个设备/点）
func buildInfluxTagOrFilter(tag string, values []string) string {
	if len(values) == 0 {
		return ""
	}
	parts := make([]string, 0, len(values))
	for _, filterValue := range values {
		parts = append(parts, influxHistoryIdentifier(tag)+" = "+influxHistoryStringLiteral(filterValue))
	}
	if len(parts) == 1 {
		return parts[0]
	}
	return "(" + strings.Join(parts, " OR ") + ")"
}

// buildInfluxHistoryQuery 构造 InfluxQL 查询（时间范围 + tag 过滤 + 聚合窗口）
func buildInfluxHistoryQuery(currentHistoryQuery *historyQuery) string {
	currentHistoryQuery = currentHistoryQuery.normalize()
	var sb strings.Builder
	sb.WriteString("SELECT ")
	switch currentHistoryQuery.Kind {
	case historyKindTable:
		sb.WriteString("FIRST(\"value\")")
	case historyKindChart:
		sb.WriteString("LAST(\"value\")")
	default:
		sb.WriteString("\"value\"")
	}
	sb.WriteString(" FROM \"history\"")
	conds := []string{
		"time >= " + influxHistoryTimeLiteral(currentHistoryQuery.Start),
		"time <= " + influxHistoryTimeLiteral(currentHistoryQuery.End),
	}
	if currentHistoryQuery.ProjectUuid != "" {
		conds = append(conds, influxHistoryIdentifier("project_uuid")+" = "+influxHistoryStringLiteral(currentHistoryQuery.ProjectUuid))
	}
	if currentHistoryQuery.DeviceUuid != "" {
		conds = append(conds, influxHistoryIdentifier("device_uuid")+" = "+influxHistoryStringLiteral(currentHistoryQuery.DeviceUuid))
	}
	if currentHistoryQuery.DataUuid != "" {
		conds = append(conds, influxHistoryIdentifier("data_uuid")+" = "+influxHistoryStringLiteral(currentHistoryQuery.DataUuid))
	}
	sb.WriteString(" WHERE " + strings.Join(conds, " AND "))
	if currentHistoryQuery.Kind != historyKindSeries && currentHistoryQuery.Granularity != historyGranularityRaw {
		sb.WriteString(" GROUP BY time(" + currentHistoryQuery.Granularity.historyGranularityName() + ")")
	}
	sb.WriteString(" ORDER BY time ASC")
	if currentHistoryQuery.Limit > 0 {
		sb.WriteString(" LIMIT " + strconv.Itoa(currentHistoryQuery.Limit))
	}
	return sb.String()
}

// influxHistoryInfluxQLDuration 粒度对应的 InfluxQL 时间窗口
func (currentHistoryGranularity historyGranularity) influxHistoryInfluxQLDuration() string {
	switch currentHistoryGranularity {
	case historyGranularityHour:
		return "1h"
	case historyGranularityDay:
		return "1d"
	case historyGranularityWeek:
		return "1w"
	case historyGranularityMonth:
		return "30d"
	case historyGranularityYear:
		return "365d"
	}
	return ""
}

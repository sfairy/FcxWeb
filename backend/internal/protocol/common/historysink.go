// Package common —— 历史落库 sink 与 Influx 辅助。
//
// 逆向还原依据：
//   - legacy/analysis/symbols.json：finishHistoryDataBatch / convertInfluxV2Points /
//     influxFluxTime / influxQLIdentifier / influxQLString / translateFluxHistoryQuery /
//     gobFrameLayout / influxHistoryV3Statement / normalizeInfluxHistoryRow；
//   - legacy/analysis/schema.sql devices_history_data_list（本地落库目标）；
//   - conf/historyData.conf HistoryRecordDbType：1=内置 sqlite 2=TDengine 3=Influxdb。
//
// 语义：默认写本地 sqlite（models.DB）；Influxdb 类型时经 InfluxHistoryClient
// 以 line protocol 写入；TDengine 未引入驱动，降级为本地 sqlite 并记日志。
package common

import (
	"errors"
	"fmt"
	"log"
	"strconv"
	"strings"
	"sync"
	"time"

	"fcxweb/backend/internal/config"
	"fcxweb/backend/internal/models"
)

// historySinkOnce 保证 sink 初始化一次
var historySinkOnce sync.Once

// initHistorySink 初始化历史落库后端（幂等）
func initHistorySink() {
	historySinkOnce.Do(func() {
		cfg, err := config.HistoryData()
		if err != nil {
			log.Printf("[common] historyData.conf 加载失败，使用内置 sqlite: %v", err)
			return
		}
		if cfg.HistoryRecordDbType == 3 {
			influxClient = NewInfluxHistoryClient(cfg.Influxdb)
		}
		if cfg.HistoryRecordDbType == 2 {
			log.Printf("[common] TDengine 驱动未引入，历史落库降级为内置 sqlite")
		}
	})
}

// influxClient InfluxDB 客户端（HistoryRecordDbType=3 时启用；nil 表示未启用）
var influxClient *InfluxHistoryClient

// finishHistoryDataBatch 把一批记录落库；单条失败不阻断整批。
// 默认写本地 sqlite；Influxdb 类型时双写（远端失败仅记日志）。
func finishHistoryDataBatch(batch []*HistoryDataRecord) error {
	if len(batch) == 0 {
		return nil
	}
	initHistorySink()
	db := models.EnsureDB()
	if db == nil {
		return errors.New("common: 数据库未初始化")
	}
	var firstErr error
	for _, rec := range batch {
		if rec == nil {
			continue
		}
		historyRow := models.DevicesHistoryDataList{
			DataName:         rec.DataName,
			DeviceUuid:       rec.DeviceUUID,
			ProjectUuid:      rec.ProjectUUID,
			DeviceName:       rec.DeviceName,
			DataUuid:         rec.DataUUID,
			ModelDataUuid:    rec.ModelDataUUID,
			RecordTime:       rec.RecordTime,
			DataUnit:         rec.DataUnit,
			DataValue:        rec.DataValue,
			RecordInterval:   rec.RecordInterval,
			RecordType:       rec.RecordType,
			RecordDataCharge: rec.RecordDataCharge,
			DeliveryId:       rec.DeliveryID,
			RecordDataTimely: rec.RecordDataTimely,
		}
		if err := db.Create(&historyRow).Error; err != nil && firstErr == nil {
			firstErr = err
		}
		if influxClient != nil {
			if err := influxClient.WritePoint("history",
				map[string]string{"device_uuid": rec.DeviceUUID, "data_uuid": rec.DataUUID, "project_uuid": rec.ProjectUUID},
				map[string]string{
					"value":       rec.DataValue,
					"device_name": rec.DeviceName,
					"data_name":   rec.DataName,
					"data_unit":   rec.DataUnit,
				}, rec.RecordTime); err != nil {
				log.Printf("[common] influx 双写失败: %v", err)
			}
		}
	}
	return firstErr
}

// ---------------- Influx 查询/写入辅助 ----------------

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

// gobFrameLayout 返回 gob 帧布局描述（远端同步帧头：magic + 版本 + 长度），
// 供冗余同步组帧使用；当前仅返回布局说明字符串。
func gobFrameLayout() string {
	return "ism-history-gob:v1:bigendian"
}

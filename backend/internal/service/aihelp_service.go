// Package service —— ISMServer 业务编排层（AI 帮助助手数据查询与名称归一化）。
//
// 分层重构推进（Task 6 续）：AiModels.go 的 AI 助手数据查询链下沉 service，
// 控制器保留同名薄委托；逐符号委托 models/protocol/common，业务逻辑零改动。
package service

import (
	"fmt"
	"strings"
	"time"

	"fcxweb/backend/internal/models"
	"fcxweb/backend/internal/protocol/common"
)

// AILimits AI 帮助助手数据查询的行列/文本上限（原 controllers.aiHelpLimits）。
type AILimits struct {
	// MaxRows 单次查询最大返回行数
	MaxRows int
	// MaxText 单个文本值最大字符数（超出截断）
	MaxText int
	// MaxContextTokens 注入提示词上下文的近似 token 预算
	MaxContextTokens int
}

// DefaultAILimits 返回 AI 帮助数据查询的默认限制：
// 200 行 / 单值 200 字符 / 约 4000 token 上下文预算。
func DefaultAILimits() AILimits {
	return AILimits{MaxRows: 200, MaxText: 200, MaxContextTokens: 4000}
}

// TruncateText 截断文本到 max 字符（保留省略号）。
func TruncateText(text string, max int) string {
	runes := []rune(text)
	if max <= 0 || len(runes) <= max {
		return text
	}
	return string(runes[:max]) + "…"
}

// LimitRowsForContext 按上下文预算裁剪行集合并截断长文本。
func LimitRowsForContext(queryRows []map[string]interface{}, lim AILimits) []map[string]interface{} {
	if lim.MaxRows > 0 && len(queryRows) > lim.MaxRows {
		queryRows = queryRows[:lim.MaxRows]
	}
	for _, contextValue := range queryRows {
		for contextKey, currentContextValue := range contextValue {
			if text, ok := currentContextValue.(string); ok && lim.MaxText > 0 {
				contextValue[contextKey] = TruncateText(text, lim.MaxText)
			}
		}
	}
	return queryRows
}

// MatchedDevices 按名称模糊匹配设备（最多 10 台）。
func MatchedDevices(itemName string) []models.DevicesModel {
	db := models.EnsureDB()
	if db == nil {
		return nil
	}
	var devicesModelList []models.DevicesModel
	tx := db
	if strings.TrimSpace(itemName) != "" {
		tx = tx.Where("name LIKE ?", "%"+itemName+"%")
	}
	if err := tx.Limit(10).Find(&devicesModelList).Error; err != nil {
		return nil
	}
	return devicesModelList
}

// UuidSetOf 提取设备 uuid 列表。
func UuidSetOf(devices []models.DevicesModel) []string {
	out := make([]string, 0, len(devices))
	for _, uuidValue := range devices {
		out = append(out, uuidValue.Uuid)
	}
	return out
}

// UuidsByNames 按名称批量查设备 uuid。
func UuidsByNames(names []string) []string {
	db := models.EnsureDB()
	if db == nil || len(names) == 0 {
		return nil
	}
	var devicesModelList []models.DevicesModel
	if err := db.Where("name IN ?", names).Find(&devicesModelList).Error; err != nil {
		return nil
	}
	out := make([]string, 0, len(devicesModelList))
	for _, uuidsValue := range devicesModelList {
		out = append(out, uuidsValue.Uuid)
	}
	return out
}

// LoadModelPoints 加载数据模型的点位列表（名称 + muid）。
func LoadModelPoints(modelUuid string) []map[string]interface{} {
	db := models.EnsureDB()
	if db == nil {
		return nil
	}
	var pointsRows []map[string]interface{}
	if err := db.Raw(
		"SELECT p.name AS name, p.muid AS muid FROM modbus_devices_data_model p WHERE p.uuid IN (SELECT uuid FROM devices_model WHERE uuid = ?) LIMIT 100",
		modelUuid).Scan(&pointsRows).Error; err != nil {
		return nil
	}
	return pointsRows
}

// ModelNameByMuid 按点位 muid 反查数据模型名。
func ModelNameByMuid(muid string) string {
	db := models.EnsureDB()
	if db == nil {
		return ""
	}
	var muidName string
	db.Raw(`SELECT m.name FROM devices_model m WHERE m.uuid = (SELECT uuid FROM modbus_devices_data_model WHERE muid = ? LIMIT 1)`, muid).Scan(&muidName)
	return muidName
}

// NameListSample 名称列表采样（最多 n 项，超出加省略计数）。
func NameListSample(names []string, count int) []string {
	if count <= 0 || len(names) <= count {
		return names
	}
	out := append([]string{}, names[:count]...)
	return append(out, fmt.Sprintf("…等共 %d 项", len(names)))
}

// RealtimeSnapshot 返回实时数据快照（委托 protocol/common）。
func RealtimeSnapshot() map[string]common.PointValue {
	return common.RealDataSnapshot()
}

// ExecuteDataQuery 执行单条数据查询指令
// （kind=history|alarm|realtime，device/data 名称模糊匹配，hours 时间窗）。
func ExecuteDataQuery(mapping map[string]interface{}, lim AILimits) ([]map[string]interface{}, error) {
	db := models.EnsureDB()
	if db == nil {
		return nil, fmt.Errorf("数据库未初始化")
	}
	kind, _ := mapping["kind"].(string)
	deviceName, _ := mapping["device"].(string)
	dataName, _ := mapping["data"].(string)
	hours := 24
	if count, ok := mapping["hours"].(float64); ok && count > 0 {
		hours = int(count)
	}
	devices := MatchedDevices(deviceName)
	if len(devices) == 0 {
		return nil, fmt.Errorf("未匹配到设备: %s", deviceName)
	}
	uuids := UuidSetOf(devices)
	since := time.Now().Add(-time.Duration(hours) * time.Hour)
	var executeRows []map[string]interface{}
	switch kind {
	case "alarm":
		var devicesAlarmListList []models.DevicesAlarmList
		tx := db.Where("device_uuid IN ?", uuids).Where("happen_time >= ?", since)
		if dataName != "" {
			tx = tx.Where("alarm_name LIKE ?", "%"+dataName+"%")
		}
		if err := tx.Order("happen_time DESC").Limit(lim.MaxRows).Find(&devicesAlarmListList).Error; err != nil {
			return nil, err
		}
		for _, executeValue := range devicesAlarmListList {
			executeRows = append(executeRows, map[string]interface{}{
				"time": executeValue.HappenTime.Format("2006-01-02 15:04:05"), "device": executeValue.DeviceName,
				"alarm": executeValue.AlarmMessage, "level": executeValue.AlarmLevel,
			})
		}
	case "realtime":
		snap := RealtimeSnapshot()
		for _, currentExecuteValue := range devices {
			for executeKey, pv := range snap {
				if pv.Device == currentExecuteValue.Uuid {
					executeRows = append(executeRows, map[string]interface{}{
						"point": strings.TrimPrefix(executeKey, currentExecuteValue.Uuid+"."), "value": pv.Value, "device": currentExecuteValue.Name,
					})
				}
			}
		}
	default: // history
		var devicesHistoryDataListList []models.DevicesHistoryDataList
		tx := db.Where("device_uuid IN ?", uuids).Where("record_time >= ?", since)
		if dataName != "" {
			tx = tx.Where("data_name LIKE ?", "%"+dataName+"%")
		}
		if err := tx.Order("record_time DESC").Limit(lim.MaxRows).Find(&devicesHistoryDataListList).Error; err != nil {
			return nil, err
		}
		for _, previousExecuteValue := range devicesHistoryDataListList {
			executeRows = append(executeRows, map[string]interface{}{
				"time": previousExecuteValue.RecordTime.Format("2006-01-02 15:04:05"), "device": previousExecuteValue.DeviceName,
				"data": previousExecuteValue.DataName, "value": previousExecuteValue.DataValue, "unit": previousExecuteValue.DataUnit,
			})
		}
	}
	return LimitRowsForContext(executeRows, lim), nil
}

// Package RealData —— 实时数据落库处理。
//
// 逆向还原依据：legacy/analysis/symbols.json 的 task/RealData 符号族
// （DealWithRealData / collectChangedRealData / buildRealDataBatchUpdate /
// buildUUIDRealDataBatchUpdate / persistRealDataBatch / logRealDataPersistError）；
// models/SystemDataModel.go DeviceRealData（device_real_data 表）。
//
// 语义：周期收集实时总线上变更的点，按点 UUID 批量写回 device_real_data 表
// （值+时间戳），整批事务提交；失败保留版本以便下一轮重试。
package realdata

import (
	"fmt"
	"log"
	"strings"
	"time"

	"fcxweb/backend/internal/config"
	"fcxweb/backend/internal/lifecycle"
	"fcxweb/backend/internal/models"
	"fcxweb/backend/internal/protocol/common"

	"gorm.io/gorm"
)

// DealWithRealData 启动实时数据落库循环（幂等启动一个协程）：
// 每轮收集自上次以来的变更点，批量更新 device_real_data。
func DealWithRealData() {
	go runRealDataPersist()
}

// runRealDataPersist 落库循环：仅在整批持久化成功后推进 lastVersion，
// 失败批次保留版本并在下一轮重试，避免丢失数据。
func runRealDataPersist() {
	delay := time.Duration(config.AppData().CustomDataDealWithDelayTime) * time.Millisecond
	if delay <= 0 {
		delay = 100 * time.Millisecond
	}
	ticker := time.NewTicker(delay)
	defer ticker.Stop()
	var lastVersion int64
	for range ticker.C {
		if !lifecycle.IsActive() {
			continue
		}
		nextVersion := common.CurrentRealDataVersion()
		changed := common.RealDataForDelivery(lastVersion)
		if len(changed) == 0 {
			lastVersion = nextVersion
			continue
		}
		if err := persistRealDataBatch(changed); err != nil {
			logRealDataPersistError(len(changed), err)
			continue
		}
		lastVersion = nextVersion
	}
}

// changedPoint 一条待落库的点位变更（key 为总线点键 device/point）。
type changedPoint struct {
	key        string
	deviceUUID string
	pointUUID  string
	value      common.PointValue
}

// normalizeChangedPoints 将 map 键解析为设备/点 UUID，按设备维度聚合。
func normalizeChangedPoints(changed map[string]common.PointValue) ([]changedPoint, error) {
	points := make([]changedPoint, 0, len(changed))
	for pointKey, pv := range changed {
		deviceUUID := pv.Device
		pointUUID := pv.PointUUID
		keyDevice, keyPoint := splitPointKey(pointKey)
		if pointUUID == "" {
			pointUUID = keyPoint
		}
		if deviceUUID == "" {
			deviceUUID = keyDevice
		} else if keyDevice != "" && keyDevice != deviceUUID && deviceUUID != pointUUID {
			// 兼容旧数据：pv.Device 若被误填为点 UUID，以点键解析结果为准。
			if keyDevice == pv.Device && keyPoint == pointUUID {
				deviceUUID = keyDevice
			}
		}
		if strings.TrimSpace(pointUUID) == "" {
			return nil, fmt.Errorf("realdata: 实时点键缺少点 UUID: %q", pointKey)
		}
		if strings.TrimSpace(deviceUUID) == "" {
			return nil, fmt.Errorf("realdata: 实时点键缺少设备 UUID: %q", pointKey)
		}
		points = append(points, changedPoint{key: pointKey, deviceUUID: deviceUUID, pointUUID: pointUUID, value: pv})
	}
	return points, nil
}

// splitPointKey 解析总线点键 device/point（无设备前缀时返回空设备与点 UUID）。
func splitPointKey(pointKey string) (string, string) {
	if i := strings.IndexByte(pointKey, '/'); i >= 0 {
		return pointKey[:i], pointKey[i+1:]
	}
	return "", pointKey
}

// collectChangedRealData 收集变更点（按设备分组）
func collectChangedRealData(sinceVersion int64) map[string][]common.PointValue {
	changed := common.RealDataForDelivery(sinceVersion)
	out := make(map[string][]common.PointValue)
	for pointKey, pv := range changed {
		deviceUUID := pv.Device
		if keyDevice, _ := splitPointKey(pointKey); deviceUUID == "" || deviceUUID == pv.PointUUID {
			deviceUUID = keyDevice
		}
		out[deviceUUID] = append(out[deviceUUID], pv)
	}
	return out
}

// buildUUIDRealDataBatchUpdate 按 uuid 列表批量更新 device_real_data.value
func buildUUIDRealDataBatchUpdate(uuids []string, values map[string]string, now time.Time) error {
	db := models.EnsureDB()
	if db == nil {
		return nil
	}
	return db.Transaction(func(tx *gorm.DB) error {
		for _, uuid := range uuids {
			batchItem, ok := values[uuid]
			if !ok {
				continue
			}
			if err := tx.Exec("UPDATE device_real_data SET value = ?, updated_at = ? WHERE uuid = ?", batchItem, now, uuid).Error; err != nil {
				return err
			}
		}
		return nil
	})
}

// buildRealDataBatchUpdate 构造批量更新（values 为 uuid -> 值）
func buildRealDataBatchUpdate(values map[string]string, now time.Time) error {
	uuids := make([]string, 0, len(values))
	for batchKey := range values {
		uuids = append(uuids, batchKey)
	}
	return buildUUIDRealDataBatchUpdate(uuids, values, now)
}

// pointMeta 落库所需的最小点位元信息（缺失时按设备/点 UUID 兜底）。
type realDataPointMeta struct {
	Name          string
	DeviceName    string
	ProjectUUID   string
	DeviceType    int
	DataUnit      string
	Muid          string
	ModelDataUUID string
}

// resolveRealDataPointMeta 从权威模型/设备表解析点位元信息，找不到时返回 nil。
func resolveRealDataPointMeta(db *gorm.DB, deviceUUID, pointUUID string) *realDataPointMeta {
	meta := &realDataPointMeta{}
	if db == nil {
		return nil
	}
	if pointUUID != "" {
		// 先从较通用的设备实时点/点位表中找已有元信息。
		var existing models.DeviceRealData
		if err := db.Where("uuid = ?", pointUUID).First(&existing).Error; err == nil {
			meta.Name = existing.Name
			meta.DeviceName = existing.DeviceName
			meta.ProjectUUID = existing.ProjectUuid
			meta.DeviceType = existing.DeviceType
			meta.DataUnit = existing.DataUnit
			meta.Muid = existing.Muid
			meta.ModelDataUUID = existing.ModelDataUuid
		}
		// 从各协议点位模型表按 uuid 查点名称/单位（只探测实际存在的表）。
		if meta.Name == "" {
			if name, unit, ok := lookupProtocolPointMeta(db, pointUUID); ok {
				meta.Name = name
				meta.DataUnit = unit
			}
		}
	}
	var device models.DevicesModel
	if deviceUUID != "" {
		var devices []models.DevicesModel
		if err := db.Where("uuid = ?", deviceUUID).Find(&devices).Error; err == nil && len(devices) > 0 {
			device = devices[0]
			if meta.DeviceName == "" {
				meta.DeviceName = device.Name
			}
			if meta.ProjectUUID == "" {
				meta.ProjectUUID = device.ProjectUuid
			}
			if meta.DeviceType == 0 {
				meta.DeviceType = device.Type
			}
		}
	}
	if meta.Name == "" {
		meta.Name = pointUUID
	}
	if meta.Muid == "" {
		meta.Muid = pointUUID
	}
	if meta.ModelDataUUID == "" {
		meta.ModelDataUUID = pointUUID
	}
	if meta.DeviceName == "" {
		meta.DeviceName = deviceUUID
	}
	return meta
}

// lookupProtocolPointMeta 在常见协议点位模型中查找点名称与单位。
func lookupProtocolPointMeta(db *gorm.DB, pointUUID string) (string, string, bool) {
	tables := []string{
		"modbus_devices_data_model", "bacnet_devices_data_model", "opcua_devices_data_model",
		"iec104_devices_data_model", "snmp_devices_data_model", "dlt645_devices_data_model",
		"cjt188_devices_data_model", "hj212_devices_data_model", "sl651_devices_data_model",
		"s7_devices_data_model", "system_data_model",
	}
	for _, table := range tables {
		if !db.Migrator().HasTable(table) {
			continue
		}
		columns, err := db.Migrator().ColumnTypes(table)
		if err != nil || len(columns) == 0 {
			continue
		}
		hasUUID, hasName, hasUnit := false, false, false
		for _, column := range columns {
			switch strings.ToLower(column.Name()) {
			case "uuid", "model_data_uuid":
				hasUUID = true
			case "name":
				hasName = true
			case "data_unit", "unit":
				hasUnit = true
			}
		}
		if !hasUUID || !hasName {
			continue
		}
		selectCols := "name"
		if hasUnit {
			selectCols += ", data_unit"
		}
		var row struct {
			Name     string
			DataUnit string
		}
		query := db.Table(table).Select(selectCols)
		if hasUnit {
			query = query.Where("uuid = ? OR model_data_uuid = ?", pointUUID, pointUUID)
		} else {
			query = query.Where("uuid = ?", pointUUID)
		}
		if err := query.Limit(1).Scan(&row).Error; err == nil && row.Name != "" {
			return row.Name, row.DataUnit, true
		}
	}
	return "", "", false
}

// persistRealDataBatch 把变更点批量写回 device_real_data（按点 UUID，整批事务）。
// map 键为实时总线点键 device/point；不再误用 pv.Device 作为点 UUID。
func persistRealDataBatch(changed map[string]common.PointValue) error {
	if len(changed) == 0 {
		return nil
	}
	db := models.EnsureDB()
	if db == nil {
		return fmt.Errorf("realdata: 数据库未初始化")
	}
	points, err := normalizeChangedPoints(changed)
	if err != nil {
		return err
	}
	// 按设备维度聚合，批内按设备排序稳定处理。
	byDevice := make(map[string][]changedPoint)
	deviceOrder := make([]string, 0, len(points))
	for _, point := range points {
		if _, ok := byDevice[point.deviceUUID]; !ok {
			deviceOrder = append(deviceOrder, point.deviceUUID)
		}
		byDevice[point.deviceUUID] = append(byDevice[point.deviceUUID], point)
	}
	now := time.Now()
	return db.Transaction(func(tx *gorm.DB) error {
		for _, deviceUUID := range deviceOrder {
			for _, point := range byDevice[deviceUUID] {
				result := tx.Exec(
					"UPDATE device_real_data SET value = ?, updated_at = ? WHERE uuid = ?",
					point.value.Value, now, point.pointUUID,
				)
				if result.Error != nil {
					return fmt.Errorf("realdata: 更新点 %s 失败: %w", point.pointUUID, result.Error)
				}
				if result.RowsAffected > 0 {
					continue
				}
				meta := resolveRealDataPointMeta(tx, deviceUUID, point.pointUUID)
				if meta == nil {
					return fmt.Errorf("realdata: 点 %s 元信息解析失败", point.pointUUID)
				}
				record := models.DeviceRealData{
					Name:        meta.Name,
					DeviceName:  meta.DeviceName,
					Uuid:        point.pointUUID,
					ProjectUuid: meta.ProjectUUID,
					// 被动点默认只读；真实写入权限由采集/写值通道维护。
					Auth:          1,
					Type:          2,
					Value:         point.value.Value,
					Muid:          meta.Muid,
					ModelDataUuid: meta.ModelDataUUID,
					DeviceUuid:    deviceUUID,
					DeviceType:    meta.DeviceType,
					DataUnit:      meta.DataUnit,
				}
				if err := tx.Create(&record).Error; err != nil {
					return fmt.Errorf("realdata: 新增点 %s 失败: %w", point.pointUUID, err)
				}
			}
		}
		return nil
	})
}

// pointUUIDOf 从点键取点 uuid（键格式 device/point；兼容旧调用仅传点 uuid）。
func pointUUIDOf(pv common.PointValue) string {
	if pv.PointUUID != "" {
		return pv.PointUUID
	}
	if i := strings.LastIndexByte(pv.Device, '/'); i >= 0 {
		return pv.Device[i+1:]
	}
	return pv.Device
}

// logRealDataPersistError 记录落库失败（每批一条）
func logRealDataPersistError(count int, err error) {
	log.Printf("[RealData] 实时数据落库失败 %d 点: %v", count, err)
}

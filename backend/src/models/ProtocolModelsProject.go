// 按业务域拆分自 ProtocolModels.go，保持全部对外符号与行为不变。
package models

import (
	"errors"
	"fmt"
	"gorm.io/gorm"
	"strconv"
	"strings"
	"time"
)

func ModuleTrees(projectUuid string) (map[string][]*ProtoNodeData, error) {
	devs, err := monitTree(projectUuid)
	if err != nil {
		return nil, err
	}
	if len(devs) == 0 {
		return map[string][]*ProtoNodeData{}, nil
	}
	uuids := make([]string, 0, len(devs))
	for _, treesValue := range devs {
		uuids = append(uuids, treesValue.Uuid)
	}
	var treesRows []struct {
		DeviceUuid string
		Muid       string
	}
	err = ensureDB().Model(&DeviceRealData{}).
		Select("device_uuid, muid").
		Where("device_uuid IN ?", uuids).
		Group("device_uuid, muid").
		Find(&treesRows).Error
	if err != nil {
		return nil, err
	}
	out := make(map[string][]*ProtoNodeData, len(devs))
	for _, currentTreesValue := range devs {
		out[currentTreesValue.Uuid] = nil
	}
	for _, previousTreesValue := range treesRows {
		out[previousTreesValue.DeviceUuid] = append(out[previousTreesValue.DeviceUuid], &ProtoNodeData{
			ProjectUuid: projectUuid,
			NodeType:    "model",
			DeviceUuid:  previousTreesValue.DeviceUuid,
			Muid:        previousTreesValue.Muid,
		})
	}
	return out, nil
}

// TreeList 返回设备树扁平列表（供表格视图使用）：设备 + 其点位计数
func TreeList(projectUuid, keyword string) ([]*ProtoNodeData, error) {
	tx := ensureDB().Model(&DevicesModel{})
	if projectUuid != "" {
		tx = tx.Where("project_uuid = ?", projectUuid)
	}
	if keyword != "" {
		tx = tx.Where("name LIKE ?", "%"+keyword+"%")
	}
	var devs []*DevicesModel
	if err := tx.Order("name asc").Find(&devs).Error; err != nil {
		return nil, err
	}
	out := make([]*ProtoNodeData, 0, len(devs))
	for _, treeValue := range devs {
		var cnt int64
		err := ensureDB().Model(&DeviceRealData{}).Where("device_uuid = ?", treeValue.Uuid).Count(&cnt).Error
		if err != nil {
			return nil, err
		}
		out = append(out, &ProtoNodeData{
			ProjectUuid:      treeValue.ProjectUuid,
			Name:             treeValue.Name,
			Uuid:             treeValue.Uuid,
			NodeType:         "device",
			DeviceUuid:       treeValue.Uuid,
			ConfigurationUid: treeValue.ConfigurationUid,
			PageUuid:         treeValue.PageUuid,
			DeviceType:       devTypeCode(treeValue),
			PointCount:       cnt,
		})
	}
	return out, nil
}

// DeviceModelData 按数据模型 uuid（muid）查询该模型下全部点位描述（跨协议聚合）
func DeviceModelData(muid string) ([]*ProtoNodeData, error) {
	if muid == "" {
		return nil, errors.New("muid 不能为空")
	}
	var modelRows []*DeviceRealData
	err := ensureDB().Where("muid = ?", muid).Order("name asc").Find(&modelRows).Error
	if err != nil {
		return nil, err
	}
	out := make([]*ProtoNodeData, 0, len(modelRows))
	for _, modelValue := range modelRows {
		out = append(out, &ProtoNodeData{
			ProjectUuid:         modelValue.ProjectUuid,
			Name:                modelValue.Name,
			Uuid:                modelValue.Uuid,
			NodeType:            "point",
			DeviceUuid:          modelValue.DeviceUuid,
			Muid:                modelValue.Muid,
			ModelDataUuid:       modelValue.ModelDataUuid,
			ModelDataType:       modelValue.Type,
			ModelDataAuth:       modelValue.Auth,
			ModelDataUnit:       modelValue.DataUnit,
			ModelDataValue:      modelValue.Value,
			ModelDataConversion: modelValue.ConversionExpression,
			ModelDataDeviceType: modelValue.DeviceType,
		})
	}
	return out, nil
}

// DataModelGet 按 uuid 查询单条点位描述（跨协议聚合，命中即返回）
func DataModelGet(uuid string) (*ProtoNodeData, error) {
	if uuid == "" {
		return nil, errors.New("uuid 不能为空")
	}
	var deviceRealData DeviceRealData
	if err := ensureDB().Where("uuid = ?", uuid).First(&deviceRealData).Error; err != nil {
		return nil, err
	}
	return &ProtoNodeData{
		ProjectUuid:         deviceRealData.ProjectUuid,
		Name:                deviceRealData.Name,
		Uuid:                deviceRealData.Uuid,
		NodeType:            "point",
		DeviceUuid:          deviceRealData.DeviceUuid,
		Muid:                deviceRealData.Muid,
		ModelDataUuid:       deviceRealData.ModelDataUuid,
		ModelDataType:       deviceRealData.Type,
		ModelDataAuth:       deviceRealData.Auth,
		ModelDataUnit:       deviceRealData.DataUnit,
		ModelDataValue:      deviceRealData.Value,
		ModelDataConversion: deviceRealData.ConversionExpression,
	}, nil
}

// ModelDataEdit 统一入口：按协议编码更新点位配置
// （protoCode 对应 1=Modbus 2=IEC104 3=IEC61850 4=HJ212 5=CJT188 6=DLT645
//
//	7=BACnet 8=MQTT 9=OPC UA 10=SNMP 11=SimS7 12=SL651 13=RESTFul 14=VirtualDevice
//	15=COMLI 16=EtherNet/IP 17=Fins）
func ModelDataEdit(protoCode int, recordID interface{}, payload interface{}) error {
	switch protoCode {
	case 1:
		modbusDevicesDataModel, _ := payload.(*ModbusDevicesDataModel)
		return ModbusModelUpdate(modbusDevicesDataModel)
	case 2:
		iec104DevicesDataModel, _ := payload.(*Iec104DevicesDataModel)
		return IEC104NodeEdit(iec104DevicesDataModel)
	case 3:
		iec61850DevicesDataModel, _ := payload.(*Iec61850DevicesDataModel)
		return IEC61850NodeEdit(iec61850DevicesDataModel)
	case 4:
		hj212DevicesDataModel, _ := payload.(*Hj212DevicesDataModel)
		return HJ212NodeEdit(hj212DevicesDataModel)
	case 5:
		cjt188DevicesDataModel, _ := payload.(*Cjt188DevicesDataModel)
		return CJT188NodeEdit(cjt188DevicesDataModel)
	case 6:
		dlt645DevicesDataModel, _ := payload.(*Dlt645DevicesDataModel)
		return DLT645NodeEdit(dlt645DevicesDataModel)
	case 7:
		bacnetDevicesDataModel, _ := payload.(*BacnetDevicesDataModel)
		return BACnetNodeEdit(bacnetDevicesDataModel)
	case 8:
		mqttDevicesDataModel, _ := payload.(*MqttDevicesDataModel)
		return MqttNodeEdit(mqttDevicesDataModel)
	case 9:
		opcuaDevicesDataModel, _ := payload.(*OpcuaDevicesDataModel)
		return OpcuaNodeEdit(opcuaDevicesDataModel)
	case 10:
		snmpDevicesDataModel, _ := payload.(*SnmpDevicesDataModel)
		return SnmpModelUpdate(snmpDevicesDataModel)
	case 11:
		simS7DataModel, _ := payload.(*SimS7DataModel)
		return SimS7ModelUpdate(simS7DataModel)
	case 12:
		sl651DevicesDataModel, _ := payload.(*Sl651DevicesDataModel)
		return SL651ModelUpdate(sl651DevicesDataModel)
	case 13:
		restFulDataModel, _ := payload.(*RestFulDataModel)
		return RESTFulDataEdit(restFulDataModel)
	case 14:
		virtualDeviceDataModel, _ := payload.(*VirtualDeviceDataModel)
		return VirtualDeviceDataEdit(virtualDeviceDataModel)
	case 15:
		comliDevicesDataModel, _ := payload.(*ComliDevicesDataModel)
		return normalizeCOMLIModel(comliDevicesDataModel)
	case 16:
		ethernetipDevicesDataModel, _ := payload.(*EthernetipDevicesDataModel)
		return NormalizeAndValidateEthernetIPModel(ethernetipDevicesDataModel)
	case 17:
		finsDevicesDataModel, _ := payload.(*FinsDevicesDataModel)
		return NormalizeAndValidateFinsModel(finsDevicesDataModel)
	default:
		return fmt.Errorf("未知协议编码 %d", protoCode)
	}
}

// ==================== 项目视频列表（GB28181 扩展列） ====================

// gbVideoColumns GB28181 相关列：不存在时由 ALTER TABLE 补齐（幂等）
var gbVideoColumns = []struct {
	name string
	ddl  string
}{
	{"gb_code", "VARCHAR(250)"},
	{"gb_enable", "INTEGER DEFAULT 0"},
	{"gb_codec", "VARCHAR(250)"},
}

// ensureProjectVideoListGBColumns 幂等补齐 project_video_list 的 GB28181 列
func ensureProjectVideoListGBColumns() error {
	db := ensureDB()
	for _, columnsValue := range gbVideoColumns {
		if protoHasColumn(&ProjectVideoList{}, columnsValue.name) {
			var count int64
			if err := db.Raw("SELECT COUNT(*) FROM pragma_table_info('project_video_list') WHERE name = ?", columnsValue.name).Scan(&count).Error; err != nil {
				return err
			}
			if count > 0 {
				continue
			}
		}
		if err := db.Exec("ALTER TABLE project_video_list ADD COLUMN " + columnsValue.name + " " + columnsValue.ddl).Error; err != nil {
			// 列已存在（并发/重启后）时忽略
			if strings.Contains(strings.ToLower(err.Error()), "duplicate column") {
				continue
			}
			return err
		}
	}
	return nil
}

// ProjectVideoListAdd 新增视频通道（补齐 GB 列 + 校验国标编码）
func ProjectVideoListAdd(projectVideoList *ProjectVideoList) error {
	if projectVideoList == nil {
		return errors.New("video: 通道为空")
	}
	if err := ensureProjectVideoListGBColumns(); err != nil {
		return err
	}
	projectVideoList.Name = strings.Join(strings.Fields(projectVideoList.Name), " ")
	if projectVideoList.GbEnable == 1 && len(projectVideoList.GbCode) != 20 {
		return fmt.Errorf("video: 国标编码应为 20 位，当前 %d 位", len(projectVideoList.GbCode))
	}
	if projectVideoList.GbEnable == 1 && !protoIsHex(projectVideoList.GbCode) {
		return fmt.Errorf("video: 国标编码应为十六进制 %q", projectVideoList.GbCode)
	}
	if projectVideoList.Port <= 0 {
		projectVideoList.Port = 554
	}
	protoEnsureUUID(projectVideoList)
	return ensureDB().Create(projectVideoList).Error
}

// ProjectVideoListUpdate 更新视频通道（状态与国标启用位联动）
func ProjectVideoListUpdate(projectVideoList *ProjectVideoList) error {
	if projectVideoList == nil {
		return errors.New("video: 通道为空")
	}
	if err := ensureProjectVideoListGBColumns(); err != nil {
		return err
	}
	if projectVideoList.GbEnable == 1 && len(projectVideoList.GbCode) != 20 {
		return fmt.Errorf("video: 国标编码应为 20 位")
	}
	return ensureDB().Save(projectVideoList).Error
}

// ProjectVideoListDel 删除视频通道（事务：级联删除 GB28181 点位）
func ProjectVideoListDel(recordID interface{}) error {
	var projectVideoList ProjectVideoList
	db := ensureDB()
	if err := db.Where("id = ?", recordID).First(&projectVideoList).Error; err != nil {
		return err
	}
	return db.Transaction(func(tx *gorm.DB) error {
		if err := tx.Where("uuid = ?", projectVideoList.Uuid).Delete(&Gb28181Position{}).Error; err != nil {
			return err
		}
		return tx.Delete(&projectVideoList).Error
	})
}

// GetProjectVideoListByProject 按项目分页查询视频通道（先补齐 GB 列）
func GetProjectVideoListByProject(page, size int, projectUuid string) ([]*ProjectVideoList, int64, error) {
	if err := ensureProjectVideoListGBColumns(); err != nil {
		return nil, 0, err
	}
	filters := map[string]interface{}{}
	if projectUuid != "" {
		filters["project_uuid"] = projectUuid
	}
	return protoRowsList[ProjectVideoList](page, size, filters)
}

// ==================== 设备 / 分区（zone）事务化增删改 ====================

// protoZoneType 节点类型：device / zone（分组）
const (
	protoZoneTypeDevice = "device"
	protoZoneTypeZone   = "zone"
)

// addDeviceOrZoneInTransaction 在既有事务内写入设备及其监控项：
// devices_model 落库后同步 monitor_list（采集开关/超时），失败整体回滚
func addDeviceOrZoneInTransaction(tx *gorm.DB, devicesModel *DevicesModel, interval int) error {
	if devicesModel == nil {
		return errors.New("device: 设备为空")
	}
	if devicesModel.Uuid == "" {
		devicesModel.Uuid = RandString(16)
	}
	var count int64
	if err := tx.Model(&DevicesModel{}).Where("uuid = ?", devicesModel.Uuid).Count(&count).Error; err != nil {
		return err
	}
	if count > 0 {
		return fmt.Errorf("device: 设备 uuid %s 已存在", devicesModel.Uuid)
	}
	if err := tx.Create(devicesModel).Error; err != nil {
		return err
	}
	if interval <= 0 {
		interval = devicesModel.GatherNumber
	}
	if interval <= 0 {
		interval = 30
	}
	mon := &MonitorList{
		SID:              0,
		PID:              0,
		Name:             devicesModel.Name,
		Type:             devicesModel.Version,
		Timeout:          devicesModel.Timeout,
		ProjectUuid:      devicesModel.ProjectUuid,
		Interval:         interval,
		Described:        devicesModel.Described,
		DeviceType:       devTypeCode(devicesModel),
		ConfigurationUid: devicesModel.ConfigurationUid,
		PageUuid:         devicesModel.PageUuid,
		Uuid:             devicesModel.Uuid,
		Status:           0,
		IsEnable:         1,
	}
	return tx.Create(mon).Error
}

// addDeviceOrZone 新增设备或分区（事务）：分区仅落 devices_model，
// 设备额外创建 monitor_list 采集项
func addDeviceOrZone(devicesModel *DevicesModel, isZone bool, interval int) error {
	if devicesModel == nil {
		return errors.New("device: 设备为空")
	}
	if strings.TrimSpace(devicesModel.Name) == "" {
		return errors.New("device: 设备名称不能为空")
	}
	devicesModel.Name = strings.Join(strings.Fields(devicesModel.Name), " ")
	if devicesModel.ProjectUuid == "" {
		return errors.New("device: project_uuid 不能为空")
	}
	var projectLists ProjectLists
	if err := ensureDB().Where("uuid = ?", devicesModel.ProjectUuid).First(&projectLists).Error; err != nil {
		return fmt.Errorf("device: 项目 %s 不存在", devicesModel.ProjectUuid)
	}
	if isZone {
		devicesModel.Described = protoZoneTypeZone
	}
	return ensureDB().Transaction(func(tx *gorm.DB) error {
		if isZone {
			if devicesModel.Uuid == "" {
				devicesModel.Uuid = RandString(16)
			}
			return tx.Create(devicesModel).Error
		}
		return addDeviceOrZoneInTransaction(tx, devicesModel, interval)
	})
}

// AddCopiedDevices 批量复制设备（事务）：重写 uuid 与名称，保留原有配置字段
func AddCopiedDevices(srcIds []uint, projectUuid string, count int) ([]*DevicesModel, error) {
	if len(srcIds) == 0 {
		return nil, errors.New("device: 源设备为空")
	}
	if count <= 0 {
		count = 1
	}
	var srcs []*DevicesModel
	if err := ensureDB().Where("id IN ?", srcIds).Find(&srcs).Error; err != nil {
		return nil, err
	}
	out := make([]*DevicesModel, 0, len(srcs)*count)
	err := ensureDB().Transaction(func(tx *gorm.DB) error {
		for _, devicesValue := range srcs {
			if devicesValue == nil {
				continue
			}
			for i := 0; i < count; i++ {
				currentDevicesValue := *devicesValue
				currentDevicesValue.ID = 0
				currentDevicesValue.CreatedAt = time.Time{}
				currentDevicesValue.UpdatedAt = time.Time{}
				currentDevicesValue.Uuid = RandString(16)
				currentDevicesValue.Name = devicesValue.Name + "_" + strconv.Itoa(i+1)
				if projectUuid != "" {
					currentDevicesValue.ProjectUuid = projectUuid
				}
				if err := addDeviceOrZoneInTransaction(tx, &currentDevicesValue, devicesValue.GatherNumber); err != nil {
					return err
				}
				out = append(out, &currentDevicesValue)
			}
		}
		return nil
	})
	if err != nil {
		return nil, err
	}
	return out, nil
}

// UpdateDeviceOrZone 更新设备或分区（事务）：设备改名时同步 monitor_list，
// 变更采集周期时一并更新
func protoUpdateDeviceOrZoneTx(devicesModel *DevicesModel) error {
	if devicesModel == nil {
		return errors.New("device: 设备为空")
	}
	if devicesModel.Uuid == "" {
		return errors.New("device: uuid 不能为空")
	}
	if strings.TrimSpace(devicesModel.Name) == "" {
		return errors.New("device: 设备名称不能为空")
	}
	devicesModel.Name = strings.Join(strings.Fields(devicesModel.Name), " ")
	return ensureDB().Transaction(func(tx *gorm.DB) error {
		var old DevicesModel
		if err := tx.Where("uuid = ?", devicesModel.Uuid).First(&old).Error; err != nil {
			return err
		}
		devicesModel.ID = old.ID
		if err := tx.Save(devicesModel).Error; err != nil {
			return err
		}
		updates := map[string]interface{}{"name": devicesModel.Name}
		if devicesModel.GatherNumber > 0 {
			updates["interval"] = devicesModel.GatherNumber
		}
		if devicesModel.Timeout != 0 {
			updates["timeout"] = devicesModel.Timeout
		}
		return tx.Model(&MonitorList{}).Where("uuid = ?", devicesModel.Uuid).Updates(updates).Error
	})
}

// DelDeviceOrZone 删除设备或分区（事务）：设备级联清理 monitor_list、
// 点位配置与实时数据；分区仅在其无子节点时允许删除
func protoDelDeviceOrZoneTx(recordID uint) error {
	var devicesModel DevicesModel
	db := ensureDB()
	if err := db.Where("id = ?", recordID).First(&devicesModel).Error; err != nil {
		return err
	}
	isZone := devicesModel.Described == protoZoneTypeZone
	return db.Transaction(func(tx *gorm.DB) error {
		if isZone {
			var count int64
			if err := tx.Model(&DevicesModel{}).
				Where("configuration_uid = ? AND uuid <> ?", devicesModel.Uuid, devicesModel.Uuid).Count(&count).Error; err != nil {
				return err
			}
			if count > 0 {
				return fmt.Errorf("device: 分组 %s 下仍有 %d 个子节点", devicesModel.Name, count)
			}
		}
		return protoDelDeviceOrZoneInTx(tx, &devicesModel)
	})
}

// protoUpdateZoneInTx 更新分区节点（分组仅更新 devices_model，不触碰采集项）
func protoUpdateZoneInTx(tx *gorm.DB, devicesModel *DevicesModel) error {
	var old DevicesModel
	if err := tx.Where("uuid = ?", devicesModel.Uuid).First(&old).Error; err != nil {
		return err
	}
	if old.Described != protoZoneTypeZone {
		return fmt.Errorf("device: %s 不是分区", devicesModel.Uuid)
	}
	devicesModel.ID = old.ID
	return tx.Save(devicesModel).Error
}

// protoDelAllDevicesInTx 事务内清空项目全部设备的采集项与点位数据
func protoDelAllDevicesInTx(tx *gorm.DB, projectUuid string) error {
	var uuids []string
	if err := tx.Model(&DevicesModel{}).Where("project_uuid = ?", projectUuid).
		Pluck("uuid", &uuids).Error; err != nil {
		return err
	}
	if len(uuids) == 0 {
		return nil
	}
	if err := tx.Where("device_uuid IN ?", uuids).Delete(&DeviceRealData{}).Error; err != nil {
		return err
	}
	if err := tx.Where("uuid IN ?", uuids).Delete(&MonitorList{}).Error; err != nil {
		return err
	}
	return tx.Where("uuid IN ?", uuids).Delete(&DevicesModel{}).Error
}

// protoDelDeviceOrZoneInTx 事务内删除单个设备/分区（DelDeviceOrZone 的事务体）
func protoDelDeviceOrZoneInTx(tx *gorm.DB, devicesModel *DevicesModel) error {
	if devicesModel.Described != protoZoneTypeZone {
		if err := tx.Where("uuid = ?", devicesModel.Uuid).Delete(&MonitorList{}).Error; err != nil {
			return err
		}
		if err := tx.Where("device_uuid = ?", devicesModel.Uuid).Delete(&DeviceRealData{}).Error; err != nil {
			return err
		}
	}
	return tx.Delete(&DevicesModel{}, devicesModel.ID).Error
}

// ==================== 配方版本去重 / 僵死执行恢复 ====================

// recipeExecRunning 配方执行中状态（与 recipe 包 ExecRunning 对齐：0=running）
const recipeExecRunning = 0

// recipeExecFailed 配方整体失败状态（3=failed）
const recipeExecFailed = 3

// CleanupDuplicateRecipeVersions 清理重复配方版本：同一 recipe_uuid 下版本号相同时，
// 仅保留 id 最小的一条，其余软删除；明细（items_json）随主行一并删除。
// 返回被清理的版本数。
func CleanupDuplicateRecipeVersions() (int, error) {
	db := ensureDB()
	type dupRow struct {
		RecipeUuid string
		Version    string
	}
	var dups []dupRow
	err := db.Model(&DataRecipeVersion{}).
		Select("recipe_uuid, version").
		Group("recipe_uuid, version").
		Having("COUNT(*) > 1").
		Find(&dups).Error
	if err != nil {
		return 0, err
	}
	cleaned := 0
	for _, versionsValue := range dups {
		// 保留 id 最小者
		var keepIDs []uint
		err = db.Model(&DataRecipeVersion{}).
			Where("recipe_uuid = ? AND version = ?", versionsValue.RecipeUuid, versionsValue.Version).
			Order("id asc").Limit(1).Pluck("id", &keepIDs).Error
		if err != nil {
			return cleaned, err
		}
		if len(keepIDs) != 1 {
			continue
		}
		keep := keepIDs[0]
		err = db.Transaction(func(tx *gorm.DB) error {
			var doomed []string
			if err := tx.Model(&DataRecipeVersion{}).
				Where("recipe_uuid = ? AND version = ? AND id <> ?", versionsValue.RecipeUuid, versionsValue.Version, keep).
				Pluck("version_uuid", &doomed).Error; err != nil {
				return err
			}
			if len(doomed) == 0 {
				return nil
			}
			if err := tx.Where("recipe_uuid = ? AND version = ? AND id <> ?",
				versionsValue.RecipeUuid, versionsValue.Version, keep).Delete(&DataRecipeVersion{}).Error; err != nil {
				return err
			}
			cleaned += len(doomed)
			// 仍被保留版本引用的 recipe_uuid 无需处理；此处按 version_uuid 精确清理明细
			return tx.Where("recipe_uuid = ? AND version_uuid IN ?", versionsValue.RecipeUuid, doomed).
				Delete(&DataRecipeExecutionItem{}).Error
		})
		if err != nil {
			return cleaned, err
		}
	}
	return cleaned, nil
}

// RecoverStaleRecipeExecutions 恢复卡在「执行中」的过期执行记录：
// started_at 早于 before（零值时默认取 10 分钟前）且 status 仍为 running 的记录，
// 置为失败态并写入错误说明；事务内同步未完成的明细项。返回恢复条数。
func RecoverStaleRecipeExecutions(before time.Time) (int, error) {
	if before.IsZero() {
		before = time.Now().Add(-10 * time.Minute)
	}
	db := ensureDB()
	var stale []DataRecipeExecution
	err := db.Where("status = ? AND started_at < ?", recipeExecRunning, before).Find(&stale).Error
	if err != nil {
		return 0, err
	}
	recovered := 0
	executionsMessage := "执行超时，由巡检任务恢复为失败态"
	for _, executionsValue := range stale {
		executionsRow := executionsValue
		err = db.Transaction(func(tx *gorm.DB) error {
			if err := tx.Model(&DataRecipeExecutionItem{}).
				Where("execution_uuid = ? AND status = ?", executionsRow.ExecutionUuid, recipeExecRunning).
				Update("status", recipeExecFailed).Error; err != nil {
				return err
			}
			updates := map[string]interface{}{
				"status":        recipeExecFailed,
				"error_message": executionsMessage,
				"finished_at":   time.Now(),
			}
			if executionsRow.Total > 0 {
				updates["failed"] = executionsRow.Total - executionsRow.Succeeded
			}
			return tx.Model(&DataRecipeExecution{}).
				Where("execution_uuid = ?", executionsRow.ExecutionUuid).Updates(updates).Error
		})
		if err != nil {
			return recovered, err
		}
		recovered++
	}
	return recovered, nil
}

// __TAIL__

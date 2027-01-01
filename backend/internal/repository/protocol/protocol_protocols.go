// protocol 域仓储实现（查询实现由 models 迁入）。
package protocol

import (
	"errors"
	"fcxweb/backend/internal/models"
	"fmt"
	"gorm.io/gorm"
)

// ImportFinsModelData 导入 Fins 点表（事务：整表校验通过后覆盖写入，并清理失效实时数据）
func ImportFinsModelData(muid string, finsDevicesDataModelList []*models.FinsDevicesDataModel) error {
	if muid == "" {
		return errors.New("Fins: muid 不能为空")
	}
	if len(finsDevicesDataModelList) == 0 {
		return errors.New("Fins: 导入点表为空")
	}
	for _, modelValue := range finsDevicesDataModelList {
		if modelValue == nil {
			return errors.New("Fins: 导入点表含空点位")
		}
		if err := models.NormalizeAndValidateFinsModel(modelValue); err != nil {
			return err
		}
		modelValue.Muid = muid
		models.ProtoEnsureUUID(modelValue)
	}
	var old []string
	return ensureDB().Transaction(func(tx *gorm.DB) error {
		if err := tx.Model(&models.FinsDevicesDataModel{}).Where("muid = ?", muid).Pluck("uuid", &old).Error; err != nil {
			return err
		}
		if err := tx.Where("muid = ?", muid).Delete(&models.FinsDevicesDataModel{}).Error; err != nil {
			return err
		}
		if err := tx.Create(finsDevicesDataModelList).Error; err != nil {
			return err
		}
		if len(old) == 0 {
			return nil
		}
		// 保留导入后仍存在的点位，清理已消失的实时数据
		keep := make([]string, 0, len(finsDevicesDataModelList))
		for _, currentModelValue := range finsDevicesDataModelList {
			keep = append(keep, currentModelValue.Uuid)
		}
		return tx.Where("model_data_uuid = ? AND model_data_uuid NOT IN ?", old, keep).
			Delete(&models.DeviceRealData{}).Error
	})
}

// OpcuaModelAdd 新增 OPC UA 数据模型点位
func OpcuaModelAdd(opcuaDevicesDataModel *models.OpcuaDevicesDataModel) error {
	if err := models.OpcuaNormalize(opcuaDevicesDataModel); err != nil {
		return err
	}
	return ensureDB().Create(opcuaDevicesDataModel).Error
}

// OpcuaModelDel 删除 OPC UA 点位
func OpcuaModelDel(recordID interface{}) error {
	result := models.ProtoRowDel[models.OpcuaDevicesDataModel](recordID)
	return result
}

// OpcuaModelList 分页查询 OPC UA 点位
func OpcuaModelList(page, size int, muid string) ([]*models.OpcuaDevicesDataModel, int64, error) {
	items, total, err := models.ProtoMuidList[models.OpcuaDevicesDataModel](page, size, muid, "")
	return items, total, err
}

// OpcuaModelUpdate 更新 OPC UA 数据模型点位
func OpcuaModelUpdate(opcuaDevicesDataModel *models.OpcuaDevicesDataModel) error {
	if err := models.OpcuaNormalize(opcuaDevicesDataModel); err != nil {
		return err
	}
	return ensureDB().Save(opcuaDevicesDataModel).Error
}

// SimS7ModelAdd 新增 SimS7 数据模型点位
func SimS7ModelAdd(simS7DataModel *models.SimS7DataModel) error {
	if err := models.SimS7Normalize(simS7DataModel); err != nil {
		return err
	}
	return ensureDB().Create(simS7DataModel).Error
}

// SimS7ModelDataAdd 批量新增 SimS7 点位（同区/偏移去重）
func SimS7ModelDataAdd(simS7DataModelList []*models.SimS7DataModel) error {
	if len(simS7DataModelList) == 0 {
		return errors.New("SimS7: 数据模型无点位")
	}
	for _, modelValue := range simS7DataModelList {
		if err := models.SimS7Normalize(modelValue); err != nil {
			return err
		}
		var count int64
		err := ensureDB().Model(&models.SimS7DataModel{}).
			Where("muid = ? AND db_index = ? AND db_offset = ?", modelValue.Muid, modelValue.DbIndex, modelValue.DbOffset).
			Count(&count).Error
		if err != nil {
			return err
		}
		if count > 0 {
			return fmt.Errorf("SimS7: DB%d 偏移 %s 已占用", modelValue.DbIndex, modelValue.DbOffset)
		}
	}
	return ensureDB().Create(simS7DataModelList).Error
}

// SimS7ModelDataDel 删除 SimS7 点位
func SimS7ModelDataDel(recordID interface{}) error {
	result := models.ProtoRowDel[models.SimS7DataModel](recordID)
	return result
}

// SimS7ModelDataEdit 更新 SimS7 点位
func SimS7ModelDataEdit(recordID interface{}, simS7DataModel *models.SimS7DataModel) error {
	if err := models.SimS7Normalize(simS7DataModel); err != nil {
		return err
	}
	err := models.ProtoRowEdit(recordID, simS7DataModel, models.CfgSimS7)
	return err
}

// SimS7ModelDataList 按设备模型 uuid 分页查询 SimS7 点位
func SimS7ModelDataList(page, size int, muid string) ([]*models.SimS7DataModel, int64, error) {
	items, total, err := models.ProtoMuidList[models.SimS7DataModel](page, size, muid, "")
	return items, total, err
}

// SimS7ModelList 分页查询 SimS7 点位
func SimS7ModelList(page, size int, muid string) ([]*models.SimS7DataModel, int64, error) {
	items, total, err := models.ProtoMuidList[models.SimS7DataModel](page, size, muid, "")
	return items, total, err
}

// SimS7ModelUpdate 更新 SimS7 数据模型点位
func SimS7ModelUpdate(simS7DataModel *models.SimS7DataModel) error {
	if err := models.SimS7Normalize(simS7DataModel); err != nil {
		return err
	}
	return ensureDB().Save(simS7DataModel).Error
}

// SnmpModelAdd 新增 SNMP 数据模型点位
func SnmpModelAdd(snmpDevicesDataModel *models.SnmpDevicesDataModel) error {
	if err := models.SnmpNormalize(snmpDevicesDataModel); err != nil {
		return err
	}
	return ensureDB().Create(snmpDevicesDataModel).Error
}

// SnmpModelDel 删除 SNMP 点位
func SnmpModelDel(recordID interface{}) error {
	result := models.ProtoRowDel[models.SnmpDevicesDataModel](recordID)
	return result
}

// SnmpModelGet 按主键查询 SNMP 点位
func SnmpModelGet(recordID interface{}) (*models.SnmpDevicesDataModel, error) {
	result, err := models.FindSnmpDevicesDataModelByID(recordID)
	return result, err
}

// SnmpModelHistoryMibsGet 查询历史（devices_history_data_list 侧）引用过的 MIB 名称
func SnmpModelHistoryMibsGet(muid string) ([]string, error) {
	var names []string
	err := ensureDB().Model(&models.SnmpDevicesDataModel{}).
		Where("muid = ? AND oid_type <> ''", muid).
		Distinct().Pluck("oid_type", &names).Error
	models.SortStrings(names)
	return names, err
}

// SnmpModelList 分页查询 SNMP 点位
func SnmpModelList(page, size int, muid string) ([]*models.SnmpDevicesDataModel, int64, error) {
	items, total, err := models.ProtoMuidList[models.SnmpDevicesDataModel](page, size, muid, "")
	return items, total, err
}

// SnmpModelMibSave 批量保存 MIB 条目（覆盖式：先删同名 MIB 下点位再写入）
func SnmpModelMibSave(snmpDevicesDataModelList []*models.SnmpDevicesDataModel) error {
	if len(snmpDevicesDataModelList) == 0 {
		return errors.New("SNMP: MIB 条目为空")
	}
	muid, mib := "", ""
	for _, mibValue := range snmpDevicesDataModelList {
		if err := models.SnmpNormalize(mibValue); err != nil {
			return err
		}
		if mibValue.OidType == "" {
			return errors.New("SNMP: oid_type（MIB 名称）不能为空")
		}
		if muid == "" {
			muid, mib = mibValue.Muid, mibValue.OidType
		} else if mibValue.Muid != muid || mibValue.OidType != mib {
			return errors.New("SNMP: 单次仅能保存一个设备模型的同一 MIB")
		}
	}
	return ensureDB().Transaction(func(tx *gorm.DB) error {
		var uuids []string
		if err := tx.Model(&models.SnmpDevicesDataModel{}).
			Where("muid = ? AND oid_type = ?", muid, mib).Pluck("uuid", &uuids).Error; err != nil {
			return err
		}
		if len(uuids) > 0 {
			if err := tx.Where("model_data_uuid IN ?", uuids).Delete(&models.DeviceRealData{}).Error; err != nil {
				return err
			}
		}
		if err := tx.Where("muid = ? AND oid_type = ?", muid, mib).Delete(&models.SnmpDevicesDataModel{}).Error; err != nil {
			return err
		}
		return tx.Create(snmpDevicesDataModelList).Error
	})
}

// SnmpModelMibsDel 删除指定 MIB 名称下的全部点位
func SnmpModelMibsDel(muid, mibName string) error {
	if muid == "" || mibName == "" {
		return errors.New("SNMP: muid 与 mib 名称均不能为空")
	}
	var uuids []string
	err := ensureDB().Model(&models.SnmpDevicesDataModel{}).
		Where("muid = ? AND oid_type = ?", muid, mibName).
		Pluck("uuid", &uuids).Error
	if err != nil {
		return err
	}
	return ensureDB().Transaction(func(tx *gorm.DB) error {
		if len(uuids) > 0 {
			if err := tx.Where("model_data_uuid IN ?", uuids).Delete(&models.DeviceRealData{}).Error; err != nil {
				return err
			}
		}
		return tx.Where("muid = ? AND oid_type = ?", muid, mibName).Delete(&models.SnmpDevicesDataModel{}).Error
	})
}

// SnmpModelUpdate 更新 SNMP 数据模型点位
func SnmpModelUpdate(snmpDevicesDataModel *models.SnmpDevicesDataModel) error {
	if err := models.SnmpNormalize(snmpDevicesDataModel); err != nil {
		return err
	}
	return ensureDB().Save(snmpDevicesDataModel).Error
}

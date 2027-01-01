// protocol 域仓储实现（查询实现由 models 迁入）。
package protocol

import (
	"fcxweb/backend/internal/models"
	"fmt"
)

// BACnetModelAdd 新增 BACnet 数据模型点位
func BACnetModelAdd(bacnetDevicesDataModel *models.BacnetDevicesDataModel) error {
	if err := models.BacnetNormalize(bacnetDevicesDataModel); err != nil {
		return err
	}
	return ensureDB().Create(bacnetDevicesDataModel).Error
}

// BACnetModelDel 删除 BACnet 点位
func BACnetModelDel(recordID interface{}) error {
	result := models.ProtoRowDel[models.BacnetDevicesDataModel](recordID)
	return result
}

// BACnetModelList 分页查询 BACnet 点位（按对象类型 + 实例排序）
func BACnetModelList(page, size int, muid string) ([]*models.BacnetDevicesDataModel, int64, error) {
	var bacnetDevicesDataModelList []*models.BacnetDevicesDataModel
	var total int64
	tx := ensureDB().Model(&models.BacnetDevicesDataModel{})
	if muid != "" {
		tx = tx.Where("muid = ?", muid)
	}
	tx = tx.Order("bacnet_zone asc, bacnet_address asc")
	if err := listPage(tx, page, size, &bacnetDevicesDataModelList, &total); err != nil {
		return nil, 0, err
	}
	return bacnetDevicesDataModelList, total, nil
}

// BACnetModelUpdate 更新 BACnet 数据模型点位
func BACnetModelUpdate(bacnetDevicesDataModel *models.BacnetDevicesDataModel) error {
	if err := models.BacnetNormalize(bacnetDevicesDataModel); err != nil {
		return err
	}
	return ensureDB().Save(bacnetDevicesDataModel).Error
}

// CJT188NodeAdd 新增 CJT188 点表节点（同一设备下 DI 去重）
func CJT188NodeAdd(cjt188DevicesDataModel *models.Cjt188DevicesDataModel) error {
	if err := models.Cjt188Normalize(cjt188DevicesDataModel); err != nil {
		return err
	}
	var count int64
	err := ensureDB().Model(&models.Cjt188DevicesDataModel{}).
		Where("muid = ? AND data_identification = ?", cjt188DevicesDataModel.Muid, cjt188DevicesDataModel.DataIdentification).Count(&count).Error
	if err != nil {
		return err
	}
	if count > 0 {
		return fmt.Errorf("CJT188: 数据标识 %s 已存在", cjt188DevicesDataModel.DataIdentification)
	}
	return ensureDB().Create(cjt188DevicesDataModel).Error
}

// CJT188NodeDel 删除 CJT188 点表节点
func CJT188NodeDel(recordID interface{}) error {
	result := models.ProtoRowDel[models.Cjt188DevicesDataModel](recordID)
	return result
}

// CJT188NodeEdit 更新 CJT188 点表节点
func CJT188NodeEdit(cjt188DevicesDataModel *models.Cjt188DevicesDataModel) error {
	if err := models.Cjt188Normalize(cjt188DevicesDataModel); err != nil {
		return err
	}
	return ensureDB().Save(cjt188DevicesDataModel).Error
}

// CJT188NodeList 分页查询 CJT188 点表节点（按 DI 排序）
func CJT188NodeList(page, size int, muid string) ([]*models.Cjt188DevicesDataModel, int64, error) {
	var cjt188DevicesDataModelList []*models.Cjt188DevicesDataModel
	var total int64
	tx := ensureDB().Model(&models.Cjt188DevicesDataModel{})
	if muid != "" {
		tx = tx.Where("muid = ?", muid)
	}
	tx = tx.Order("data_identification asc")
	if err := listPage(tx, page, size, &cjt188DevicesDataModelList, &total); err != nil {
		return nil, 0, err
	}
	return cjt188DevicesDataModelList, total, nil
}

// DLT645NodeAdd 新增 DLT645 点表节点（同一设备下 DI 去重）
func DLT645NodeAdd(dlt645DevicesDataModel *models.Dlt645DevicesDataModel) error {
	if err := models.Dlt645Normalize(dlt645DevicesDataModel); err != nil {
		return err
	}
	var count int64
	err := ensureDB().Model(&models.Dlt645DevicesDataModel{}).
		Where("muid = ? AND data_identification = ?", dlt645DevicesDataModel.Muid, dlt645DevicesDataModel.DataIdentification).Count(&count).Error
	if err != nil {
		return err
	}
	if count > 0 {
		return fmt.Errorf("DLT645: 数据标识 %s 已存在", dlt645DevicesDataModel.DataIdentification)
	}
	return ensureDB().Create(dlt645DevicesDataModel).Error
}

// DLT645NodeDel 删除 DLT645 点表节点
func DLT645NodeDel(recordID interface{}) error {
	result := models.ProtoRowDel[models.Dlt645DevicesDataModel](recordID)
	return result
}

// DLT645NodeEdit 更新 DLT645 点表节点
func DLT645NodeEdit(dlt645DevicesDataModel *models.Dlt645DevicesDataModel) error {
	if err := models.Dlt645Normalize(dlt645DevicesDataModel); err != nil {
		return err
	}
	return ensureDB().Save(dlt645DevicesDataModel).Error
}

// DLT645NodeList 分页查询 DLT645 点表节点（按 DI 排序）
func DLT645NodeList(page, size int, muid string) ([]*models.Dlt645DevicesDataModel, int64, error) {
	var dlt645DevicesDataModelList []*models.Dlt645DevicesDataModel
	var total int64
	tx := ensureDB().Model(&models.Dlt645DevicesDataModel{})
	if muid != "" {
		tx = tx.Where("muid = ?", muid)
	}
	tx = tx.Order("data_identification asc")
	if err := listPage(tx, page, size, &dlt645DevicesDataModelList, &total); err != nil {
		return nil, 0, err
	}
	return dlt645DevicesDataModelList, total, nil
}

// HJ212ModelAdd 新增 HJ212 数据模型点位
func HJ212ModelAdd(hj212DevicesDataModel *models.Hj212DevicesDataModel) error {
	if err := models.Hj212Normalize(hj212DevicesDataModel); err != nil {
		return err
	}
	return ensureDB().Create(hj212DevicesDataModel).Error
}

// HJ212ModelDel 删除 HJ212 点位
func HJ212ModelDel(recordID interface{}) error {
	result := models.ProtoRowDel[models.Hj212DevicesDataModel](recordID)
	return result
}

// HJ212ModelList 分页查询 HJ212 点位
func HJ212ModelList(page, size int, muid string) ([]*models.Hj212DevicesDataModel, int64, error) {
	items, total, err := models.ProtoMuidList[models.Hj212DevicesDataModel](page, size, muid, "")
	return items, total, err
}

// HJ212ModelUpdate 更新 HJ212 数据模型点位
func HJ212ModelUpdate(hj212DevicesDataModel *models.Hj212DevicesDataModel) error {
	if err := models.Hj212Normalize(hj212DevicesDataModel); err != nil {
		return err
	}
	return ensureDB().Save(hj212DevicesDataModel).Error
}

// IEC104NodeAdd 新增 IEC104 点表节点
func IEC104NodeAdd(iec104DevicesDataModel *models.Iec104DevicesDataModel) error {
	if err := models.Iec104Normalize(iec104DevicesDataModel); err != nil {
		return err
	}
	return ensureDB().Create(iec104DevicesDataModel).Error
}

// IEC104NodeDel 删除 IEC104 点表节点（级联清理实时数据）
func IEC104NodeDel(recordID interface{}) error {
	result := models.ProtoRowDel[models.Iec104DevicesDataModel](recordID)
	return result
}

// IEC104NodeEdit 更新 IEC104 点表节点
func IEC104NodeEdit(iec104DevicesDataModel *models.Iec104DevicesDataModel) error {
	if err := models.Iec104Normalize(iec104DevicesDataModel); err != nil {
		return err
	}
	return ensureDB().Save(iec104DevicesDataModel).Error
}

// IEC104NodeList 分页查询 IEC104 点表节点（按公共地址排序）
func IEC104NodeList(page, size int, muid string) ([]*models.Iec104DevicesDataModel, int64, error) {
	nodeList, total, err := models.ProtoMuidList[models.Iec104DevicesDataModel](page, size, muid, "")
	if err != nil {
		return nil, 0, err
	}
	return nodeList, total, nil
}

// IEC61850ModelAdd 新增 IEC61850 数据模型点位
func IEC61850ModelAdd(iec61850DevicesDataModel *models.Iec61850DevicesDataModel) error {
	if err := models.Iec61850Normalize(iec61850DevicesDataModel); err != nil {
		return err
	}
	return ensureDB().Create(iec61850DevicesDataModel).Error
}

// IEC61850ModelDel 删除 IEC61850 点位（级联清理实时数据）
func IEC61850ModelDel(recordID interface{}) error {
	result := models.ProtoRowDel[models.Iec61850DevicesDataModel](recordID)
	return result
}

// IEC61850ModelList 分页查询 IEC61850 点位（按 NodeID 排序，便于按 LD/LN 分组）
func IEC61850ModelList(page, size int, muid, keyword string) ([]*models.Iec61850DevicesDataModel, int64, error) {
	var iec61850DevicesDataModelList []*models.Iec61850DevicesDataModel
	var total int64
	tx := ensureDB().Model(&models.Iec61850DevicesDataModel{})
	if muid != "" {
		tx = tx.Where("muid = ?", muid)
	}
	if keyword != "" {
		tx = tx.Where("nodeid LIKE ?", "%"+keyword+"%")
	}
	tx = tx.Order("nodeid asc")
	if err := listPage(tx, page, size, &iec61850DevicesDataModelList, &total); err != nil {
		return nil, 0, err
	}
	return iec61850DevicesDataModelList, total, nil
}

// IEC61850ModelUpdate 更新 IEC61850 数据模型点位
func IEC61850ModelUpdate(iec61850DevicesDataModel *models.Iec61850DevicesDataModel) error {
	if err := models.Iec61850Normalize(iec61850DevicesDataModel); err != nil {
		return err
	}
	return ensureDB().Save(iec61850DevicesDataModel).Error
}

func ModbusRegisterList(page, size int, filters map[string]interface{}) ([]*models.ModbusDevicesRegisterGroup, int64, error) {
	items, total, err := models.ProtoRowsList[models.ModbusDevicesRegisterGroup](page, size, filters)
	return items, total, err
}

// MqttModelAdd 新增 MQTT 数据模型点位
func MqttModelAdd(mqttDevicesDataModel *models.MqttDevicesDataModel) error {
	if err := models.MqttNormalize(mqttDevicesDataModel); err != nil {
		return err
	}
	return ensureDB().Create(mqttDevicesDataModel).Error
}

// MqttModelDel 删除 MQTT 点位
func MqttModelDel(recordID interface{}) error {
	result := models.ProtoRowDel[models.MqttDevicesDataModel](recordID)
	return result
}

// MqttModelList 分页查询 MQTT 点位
func MqttModelList(page, size int, muid string) ([]*models.MqttDevicesDataModel, int64, error) {
	items, total, err := models.ProtoMuidList[models.MqttDevicesDataModel](page, size, muid, "")
	return items, total, err
}

// MqttModelUpdate 更新 MQTT 数据模型点位
func MqttModelUpdate(mqttDevicesDataModel *models.MqttDevicesDataModel) error {
	if err := models.MqttNormalize(mqttDevicesDataModel); err != nil {
		return err
	}
	return ensureDB().Save(mqttDevicesDataModel).Error
}

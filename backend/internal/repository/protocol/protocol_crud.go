// protocol 域仓储实现（查询实现由 models 迁入）。
package protocol

import (
	"fcxweb/backend/internal/models"
)

// FindBacnetDevicesDataModelByID 按主键查询 BacnetDevicesDataModel 记录，未找到时返回 gorm.ErrRecordNotFound
func FindBacnetDevicesDataModelByID(recordID interface{}) (*models.BacnetDevicesDataModel, error) {
	var bacnetDevicesDataModel models.BacnetDevicesDataModel
	err := ensureDB().Where("id = ?", recordID).First(&bacnetDevicesDataModel).Error
	return &bacnetDevicesDataModel, err
}

// FindCjt188DevicesDataModelByID 按主键查询 Cjt188DevicesDataModel 记录，未找到时返回 gorm.ErrRecordNotFound
func FindCjt188DevicesDataModelByID(recordID interface{}) (*models.Cjt188DevicesDataModel, error) {
	var cjt188DevicesDataModel models.Cjt188DevicesDataModel
	err := ensureDB().Where("id = ?", recordID).First(&cjt188DevicesDataModel).Error
	return &cjt188DevicesDataModel, err
}

// FindDlt645DevicesDataModelByID 按主键查询 Dlt645DevicesDataModel 记录，未找到时返回 gorm.ErrRecordNotFound
func FindDlt645DevicesDataModelByID(recordID interface{}) (*models.Dlt645DevicesDataModel, error) {
	var dlt645DevicesDataModel models.Dlt645DevicesDataModel
	err := ensureDB().Where("id = ?", recordID).First(&dlt645DevicesDataModel).Error
	return &dlt645DevicesDataModel, err
}

// FindHj212DevicesDataModelByID 按主键查询 Hj212DevicesDataModel 记录，未找到时返回 gorm.ErrRecordNotFound
func FindHj212DevicesDataModelByID(recordID interface{}) (*models.Hj212DevicesDataModel, error) {
	var hj212DevicesDataModel models.Hj212DevicesDataModel
	err := ensureDB().Where("id = ?", recordID).First(&hj212DevicesDataModel).Error
	return &hj212DevicesDataModel, err
}

// FindIec104DataPushModelByID 按主键查询 Iec104DataPushModel 记录，未找到时返回 gorm.ErrRecordNotFound
func FindIec104DataPushModelByID(recordID interface{}) (*models.Iec104DataPushModel, error) {
	var iec104DataPushModel models.Iec104DataPushModel
	err := ensureDB().Where("id = ?", recordID).First(&iec104DataPushModel).Error
	return &iec104DataPushModel, err
}

// FindIec104DevicesDataModelByID 按主键查询 Iec104DevicesDataModel 记录，未找到时返回 gorm.ErrRecordNotFound
func FindIec104DevicesDataModelByID(recordID interface{}) (*models.Iec104DevicesDataModel, error) {
	var iec104DevicesDataModel models.Iec104DevicesDataModel
	err := ensureDB().Where("id = ?", recordID).First(&iec104DevicesDataModel).Error
	return &iec104DevicesDataModel, err
}

// FindIec61850DevicesDataModelByID 按主键查询 Iec61850DevicesDataModel 记录，未找到时返回 gorm.ErrRecordNotFound
func FindIec61850DevicesDataModelByID(recordID interface{}) (*models.Iec61850DevicesDataModel, error) {
	var iec61850DevicesDataModel models.Iec61850DevicesDataModel
	err := ensureDB().Where("id = ?", recordID).First(&iec61850DevicesDataModel).Error
	return &iec61850DevicesDataModel, err
}

// FindModbusTcpDataPushModelByID 按主键查询 ModbusTcpDataPushModel 记录，未找到时返回 gorm.ErrRecordNotFound
func FindModbusTcpDataPushModelByID(recordID interface{}) (*models.ModbusTcpDataPushModel, error) {
	var modbusTcpDataPushModel models.ModbusTcpDataPushModel
	err := ensureDB().Where("id = ?", recordID).First(&modbusTcpDataPushModel).Error
	return &modbusTcpDataPushModel, err
}

// FindMqttDevicesDataModelByID 按主键查询 MqttDevicesDataModel 记录，未找到时返回 gorm.ErrRecordNotFound
func FindMqttDevicesDataModelByID(recordID interface{}) (*models.MqttDevicesDataModel, error) {
	var mqttDevicesDataModel models.MqttDevicesDataModel
	err := ensureDB().Where("id = ?", recordID).First(&mqttDevicesDataModel).Error
	return &mqttDevicesDataModel, err
}

// FindOpcuaDevicesDataModelByID 按主键查询 OpcuaDevicesDataModel 记录，未找到时返回 gorm.ErrRecordNotFound
func FindOpcuaDevicesDataModelByID(recordID interface{}) (*models.OpcuaDevicesDataModel, error) {
	var opcuaDevicesDataModel models.OpcuaDevicesDataModel
	err := ensureDB().Where("id = ?", recordID).First(&opcuaDevicesDataModel).Error
	return &opcuaDevicesDataModel, err
}

// FindOutConnectListByID 按主键查询 OutConnectList 记录，未找到时返回 gorm.ErrRecordNotFound
func FindOutConnectListByID(recordID interface{}) (*models.OutConnectList, error) {
	var outConnectList models.OutConnectList
	err := ensureDB().Where("id = ?", recordID).First(&outConnectList).Error
	return &outConnectList, err
}

// ListBacnetDevicesDataModel 分页查询 BacnetDevicesDataModel 列表，filters 为可选条件，total 为满足条件的总条数
func ListBacnetDevicesDataModel(page, size int, filters map[string]interface{}) ([]*models.BacnetDevicesDataModel, int64, error) {
	var bacnetDevicesDataModelList []*models.BacnetDevicesDataModel
	var total int64
	tx := applyFilters(ensureDB().Model(&models.BacnetDevicesDataModel{}), filters)
	if err := listPage(tx, page, size, &bacnetDevicesDataModelList, &total); err != nil {
		return nil, 0, err
	}
	return bacnetDevicesDataModelList, total, nil
}

// ListCjt188DevicesDataModel 分页查询 Cjt188DevicesDataModel 列表，filters 为可选条件，total 为满足条件的总条数
func ListCjt188DevicesDataModel(page, size int, filters map[string]interface{}) ([]*models.Cjt188DevicesDataModel, int64, error) {
	var cjt188DevicesDataModelList []*models.Cjt188DevicesDataModel
	var total int64
	tx := applyFilters(ensureDB().Model(&models.Cjt188DevicesDataModel{}), filters)
	if err := listPage(tx, page, size, &cjt188DevicesDataModelList, &total); err != nil {
		return nil, 0, err
	}
	return cjt188DevicesDataModelList, total, nil
}

// ListDlt645DevicesDataModel 分页查询 Dlt645DevicesDataModel 列表，filters 为可选条件，total 为满足条件的总条数
func ListDlt645DevicesDataModel(page, size int, filters map[string]interface{}) ([]*models.Dlt645DevicesDataModel, int64, error) {
	var dlt645DevicesDataModelList []*models.Dlt645DevicesDataModel
	var total int64
	tx := applyFilters(ensureDB().Model(&models.Dlt645DevicesDataModel{}), filters)
	if err := listPage(tx, page, size, &dlt645DevicesDataModelList, &total); err != nil {
		return nil, 0, err
	}
	return dlt645DevicesDataModelList, total, nil
}

// ListGb28181AlarmEvent 分页查询 Gb28181AlarmEvent 列表，filters 为可选条件，total 为满足条件的总条数
func ListGb28181AlarmEvent(page, size int, filters map[string]interface{}) ([]*models.Gb28181AlarmEvent, int64, error) {
	var gb28181AlarmEventList []*models.Gb28181AlarmEvent
	var total int64
	tx := applyFilters(ensureDB().Model(&models.Gb28181AlarmEvent{}), filters)
	if err := listPage(tx, page, size, &gb28181AlarmEventList, &total); err != nil {
		return nil, 0, err
	}
	return gb28181AlarmEventList, total, nil
}

// ListHj212DevicesDataModel 分页查询 Hj212DevicesDataModel 列表，filters 为可选条件，total 为满足条件的总条数
func ListHj212DevicesDataModel(page, size int, filters map[string]interface{}) ([]*models.Hj212DevicesDataModel, int64, error) {
	var hj212DevicesDataModelList []*models.Hj212DevicesDataModel
	var total int64
	tx := applyFilters(ensureDB().Model(&models.Hj212DevicesDataModel{}), filters)
	if err := listPage(tx, page, size, &hj212DevicesDataModelList, &total); err != nil {
		return nil, 0, err
	}
	return hj212DevicesDataModelList, total, nil
}

// ListIec104DataPushModel 分页查询 Iec104DataPushModel 列表，filters 为可选条件，total 为满足条件的总条数
func ListIec104DataPushModel(page, size int, filters map[string]interface{}) ([]*models.Iec104DataPushModel, int64, error) {
	var iec104DataPushModelList []*models.Iec104DataPushModel
	var total int64
	tx := applyFilters(ensureDB().Model(&models.Iec104DataPushModel{}), filters)
	if err := listPage(tx, page, size, &iec104DataPushModelList, &total); err != nil {
		return nil, 0, err
	}
	return iec104DataPushModelList, total, nil
}

// ListIec104DevicesDataModel 分页查询 Iec104DevicesDataModel 列表，filters 为可选条件，total 为满足条件的总条数
func ListIec104DevicesDataModel(page, size int, filters map[string]interface{}) ([]*models.Iec104DevicesDataModel, int64, error) {
	var iec104DevicesDataModelList []*models.Iec104DevicesDataModel
	var total int64
	tx := applyFilters(ensureDB().Model(&models.Iec104DevicesDataModel{}), filters)
	if err := listPage(tx, page, size, &iec104DevicesDataModelList, &total); err != nil {
		return nil, 0, err
	}
	return iec104DevicesDataModelList, total, nil
}

// ListIec61850DevicesDataModel 分页查询 Iec61850DevicesDataModel 列表，filters 为可选条件，total 为满足条件的总条数
func ListIec61850DevicesDataModel(page, size int, filters map[string]interface{}) ([]*models.Iec61850DevicesDataModel, int64, error) {
	var iec61850DevicesDataModelList []*models.Iec61850DevicesDataModel
	var total int64
	tx := applyFilters(ensureDB().Model(&models.Iec61850DevicesDataModel{}), filters)
	if err := listPage(tx, page, size, &iec61850DevicesDataModelList, &total); err != nil {
		return nil, 0, err
	}
	return iec61850DevicesDataModelList, total, nil
}

// ListModbusDevicesDataModel 分页查询 ModbusDevicesDataModel 列表，filters 为可选条件，total 为满足条件的总条数
func ListModbusDevicesDataModel(page, size int, filters map[string]interface{}) ([]*models.ModbusDevicesDataModel, int64, error) {
	var modbusDevicesDataModelList []*models.ModbusDevicesDataModel
	var total int64
	tx := applyFilters(ensureDB().Model(&models.ModbusDevicesDataModel{}), filters)
	if err := listPage(tx, page, size, &modbusDevicesDataModelList, &total); err != nil {
		return nil, 0, err
	}
	return modbusDevicesDataModelList, total, nil
}

// ListModbusTcpDataPushModel 分页查询 ModbusTcpDataPushModel 列表，filters 为可选条件，total 为满足条件的总条数
func ListModbusTcpDataPushModel(page, size int, filters map[string]interface{}) ([]*models.ModbusTcpDataPushModel, int64, error) {
	var modbusTcpDataPushModelList []*models.ModbusTcpDataPushModel
	var total int64
	tx := applyFilters(ensureDB().Model(&models.ModbusTcpDataPushModel{}), filters)
	if err := listPage(tx, page, size, &modbusTcpDataPushModelList, &total); err != nil {
		return nil, 0, err
	}
	return modbusTcpDataPushModelList, total, nil
}

func ListMqttDevicesDataModel(page, size int, filters map[string]interface{}) ([]*models.MqttDevicesDataModel, int64, error) {
	var mqttDevicesDataModelList []*models.MqttDevicesDataModel
	var total int64
	tx := applyFilters(ensureDB().Model(&models.MqttDevicesDataModel{}), filters)
	if err := listPage(tx, page, size, &mqttDevicesDataModelList, &total); err != nil {
		return nil, 0, err
	}
	return mqttDevicesDataModelList, total, nil
}

// ListOpcuaDevicesDataModel 分页查询 OpcuaDevicesDataModel 列表，filters 为可选条件，total 为满足条件的总条数
func ListOpcuaDevicesDataModel(page, size int, filters map[string]interface{}) ([]*models.OpcuaDevicesDataModel, int64, error) {
	var opcuaDevicesDataModelList []*models.OpcuaDevicesDataModel
	var total int64
	tx := applyFilters(ensureDB().Model(&models.OpcuaDevicesDataModel{}), filters)
	if err := listPage(tx, page, size, &opcuaDevicesDataModelList, &total); err != nil {
		return nil, 0, err
	}
	return opcuaDevicesDataModelList, total, nil
}

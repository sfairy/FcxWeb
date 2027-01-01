// protocol 域仓储实现（查询实现由 models 迁入）。
package protocol

import (
	"errors"
	"fcxweb/backend/internal/models"
	"fmt"
)

// ModbusModelAdd 新增 Modbus 数据点位（校验寄存器地址落在寄存器组区间内）
func ModbusModelAdd(modbusDevicesDataModel *models.ModbusDevicesDataModel) error {
	if modbusDevicesDataModel == nil {
		return errors.New("Modbus: 点位为空")
	}
	if err := models.ProtoPointNormalize(models.CfgModbus, modbusDevicesDataModel); err != nil {
		return err
	}
	if modbusDevicesDataModel.RegisterAddress < 0 || modbusDevicesDataModel.RegisterAddress > 65535 {
		return fmt.Errorf("Modbus: 寄存器地址越界 %d", modbusDevicesDataModel.RegisterAddress)
	}
	_, _, err := models.ModbusRegisterSpan(modbusDevicesDataModel.RegisterAddress, "1")
	if err != nil {
		return err
	}
	return ensureDB().Create(modbusDevicesDataModel).Error
}

// ModbusModelDel 按主键删除 Modbus 数据点位（级联清理实时数据）
func ModbusModelDel(recordID interface{}) error {
	result := models.ProtoRowDel[models.ModbusDevicesDataModel](recordID)
	return result
}

// ModBusModelList 分页查询 Modbus 数据点位（兼容大小写历史命名）
func ModBusModelList(page, size int, muid, keyword string) ([]*models.ModbusDevicesDataModel, int64, error) {
	items, total, err := models.ProtoMuidList[models.ModbusDevicesDataModel](page, size, muid, keyword)
	return items, total, err
}

// ModbusModelUpdate 更新 Modbus 数据点位
func ModbusModelUpdate(modbusDevicesDataModel *models.ModbusDevicesDataModel) error {
	result := models.ProtoRowEdit(modbusDevicesDataModel.ID, modbusDevicesDataModel, models.CfgModbus)
	return result
}

// ModbusRegisterAdd 新增 Modbus 寄存器组（function: 1 线圈 / 2 离散输入 / 3 输入寄存器 / 4 保持寄存器）
func ModbusRegisterAdd(modbusDevicesRegisterGroup *models.ModbusDevicesRegisterGroup) error {
	if modbusDevicesRegisterGroup == nil {
		return errors.New("Modbus: 寄存器组为空")
	}
	if modbusDevicesRegisterGroup.Function < 1 || modbusDevicesRegisterGroup.Function > 4 {
		return fmt.Errorf("Modbus: 非法功能码 %d（合法 1..4）", modbusDevicesRegisterGroup.Function)
	}
	if modbusDevicesRegisterGroup.RegisterStart < 0 || modbusDevicesRegisterGroup.RegisterStart > 65535 {
		return fmt.Errorf("Modbus: 寄存器起始地址越界 %d", modbusDevicesRegisterGroup.RegisterStart)
	}
	_, end, err := models.ModbusRegisterSpan(modbusDevicesRegisterGroup.RegisterStart, modbusDevicesRegisterGroup.RegisterCount)
	if err != nil {
		return err
	}
	if end > 65535 {
		return fmt.Errorf("Modbus: 寄存器组末尾地址越界 %d", end)
	}
	models.ProtoEnsureUUID(modbusDevicesRegisterGroup)
	models.ProtoTrimName(modbusDevicesRegisterGroup)
	return ensureDB().Create(modbusDevicesRegisterGroup).Error
}

// ModbusRegisterDel 删除 Modbus 寄存器组；组内仍有点位时拒绝，避免悬空引用
func ModbusRegisterDel(recordID interface{}) error {
	var modbusDevicesRegisterGroup models.ModbusDevicesRegisterGroup
	db := ensureDB()
	if err := db.Where("id = ?", recordID).First(&modbusDevicesRegisterGroup).Error; err != nil {
		return err
	}
	var count int64
	if err := db.Model(&models.ModbusDevicesDataModel{}).Where("register_group_uuid = ?", modbusDevicesRegisterGroup.Uuid).Count(&count).Error; err != nil {
		return err
	}
	if count > 0 {
		return fmt.Errorf("Modbus: 寄存器组 %s 下仍有 %d 个点位", modbusDevicesRegisterGroup.Uuid, count)
	}
	return db.Delete(&modbusDevicesRegisterGroup).Error
}

// ModbusRegisterEdit 更新 Modbus 寄存器组（区间变化时校验既有点位不越界）
func ModbusRegisterEdit(modbusDevicesRegisterGroup *models.ModbusDevicesRegisterGroup) error {
	if modbusDevicesRegisterGroup == nil {
		return errors.New("Modbus: 寄存器组为空")
	}
	if err := ModbusRegisterAdd(modbusDevicesRegisterGroup); err != nil {
		return err
	}
	return ensureDB().Save(modbusDevicesRegisterGroup).Error
}

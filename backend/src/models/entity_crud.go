// Package models —— ISMServer 逆向还原。
// 依据: analysis/symbols.json（pclntab 符号）、analysis/schema.sql（ism.db）
// 本文件为各模型生成的通用 CRUD 方法，DB 句柄见 db.go。
package models

import (
	"gorm.io/gorm"
)

// applyFilters 将过滤条件应用到查询：
// key 为列名（如 "project_uuid"）；值为字符串且以 "~" 前缀时使用模糊匹配，否则等值匹配。
func applyFilters(tx *gorm.DB, filters map[string]interface{}) *gorm.DB {
	for key, value := range filters {
		if value == nil {
			continue
		}
		if text, ok := value.(string); ok && len(text) > 1 && text[0] == '~' {
			tx = tx.Where(key+" LIKE ?", "%"+text[1:]+"%")
			continue
		}
		tx = tx.Where(key+" = ?", value)
	}
	return tx
}

// listPage 通用分页查询：page 从 1 开始，size 为每页条数（<=0 时不分页）。
func listPage(tx *gorm.DB, page, size int, dest interface{}, count *int64) error {
	if err := tx.Count(count).Error; err != nil {
		return err
	}
	if page > 0 && size > 0 {
		tx = tx.Offset((page - 1) * size).Limit(size)
	}
	return tx.Find(dest).Error
}

// ==================== CustomDataModel ====================

// Create 新增一条 CustomData 记录
func (customData *CustomData) Create() error {
	return ensureDB().Create(customData).Error
}

// Update 按主键全量更新 CustomData 记录
func (customData *CustomData) Update() error {
	return ensureDB().Save(customData).Error
}

// Delete 按主键删除 CustomData 记录
func (customData *CustomData) Delete() error {
	return ensureDB().Delete(customData).Error
}

// FindCustomDataByID 按主键查询 CustomData 记录，未找到时返回 gorm.ErrRecordNotFound
func FindCustomDataByID(id interface{}) (*CustomData, error) {
	var customData CustomData
	err := ensureDB().Where("id = ?", id).First(&customData).Error
	return &customData, err
}

// ListCustomData 分页查询 CustomData 列表，filters 为可选条件，total 为满足条件的总条数
func ListCustomData(page, size int, filters map[string]interface{}) ([]*CustomData, int64, error) {
	var list []*CustomData
	var total int64
	tx := applyFilters(ensureDB().Model(&CustomData{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// ==================== FinsModel ====================

// Create 新增一条 FinsDevicesDataModel 记录
func (finsDevicesDataModel *FinsDevicesDataModel) Create() error {
	return ensureDB().Create(finsDevicesDataModel).Error
}

// Update 按主键全量更新 FinsDevicesDataModel 记录
func (finsDevicesDataModel *FinsDevicesDataModel) Update() error {
	return ensureDB().Save(finsDevicesDataModel).Error
}

// Delete 按主键删除 FinsDevicesDataModel 记录
func (finsDevicesDataModel *FinsDevicesDataModel) Delete() error {
	return ensureDB().Delete(finsDevicesDataModel).Error
}

// FindFinsDevicesDataModelByID 按主键查询 FinsDevicesDataModel 记录，未找到时返回 gorm.ErrRecordNotFound
func FindFinsDevicesDataModelByID(id interface{}) (*FinsDevicesDataModel, error) {
	var finsDevicesDataModel FinsDevicesDataModel
	err := ensureDB().Where("id = ?", id).First(&finsDevicesDataModel).Error
	return &finsDevicesDataModel, err
}

// ListFinsDevicesDataModel 分页查询 FinsDevicesDataModel 列表，filters 为可选条件，total 为满足条件的总条数
func ListFinsDevicesDataModel(page, size int, filters map[string]interface{}) ([]*FinsDevicesDataModel, int64, error) {
	var list []*FinsDevicesDataModel
	var total int64
	tx := applyFilters(ensureDB().Model(&FinsDevicesDataModel{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// ==================== IEC61850DeviceModel ====================

// Create 新增一条 Iec61850DevicesDataModel 记录
func (iec61850DevicesDataModel *Iec61850DevicesDataModel) Create() error {
	return ensureDB().Create(iec61850DevicesDataModel).Error
}

// Update 按主键全量更新 Iec61850DevicesDataModel 记录
func (iec61850DevicesDataModel *Iec61850DevicesDataModel) Update() error {
	return ensureDB().Save(iec61850DevicesDataModel).Error
}

// Delete 按主键删除 Iec61850DevicesDataModel 记录
func (iec61850DevicesDataModel *Iec61850DevicesDataModel) Delete() error {
	return ensureDB().Delete(iec61850DevicesDataModel).Error
}

// FindIec61850DevicesDataModelByID 按主键查询 Iec61850DevicesDataModel 记录，未找到时返回 gorm.ErrRecordNotFound
func FindIec61850DevicesDataModelByID(id interface{}) (*Iec61850DevicesDataModel, error) {
	var iec61850DevicesDataModel Iec61850DevicesDataModel
	err := ensureDB().Where("id = ?", id).First(&iec61850DevicesDataModel).Error
	return &iec61850DevicesDataModel, err
}

// ListIec61850DevicesDataModel 分页查询 Iec61850DevicesDataModel 列表，filters 为可选条件，total 为满足条件的总条数
func ListIec61850DevicesDataModel(page, size int, filters map[string]interface{}) ([]*Iec61850DevicesDataModel, int64, error) {
	var list []*Iec61850DevicesDataModel
	var total int64
	tx := applyFilters(ensureDB().Model(&Iec61850DevicesDataModel{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// ==================== ISMScriptModel ====================

// Create 新增一条 IsmScript 记录
func (ismScript *IsmScript) Create() error {
	return ensureDB().Create(ismScript).Error
}

// Update 按主键全量更新 IsmScript 记录
func (ismScript *IsmScript) Update() error {
	return ensureDB().Save(ismScript).Error
}

// Delete 按主键删除 IsmScript 记录
func (ismScript *IsmScript) Delete() error {
	return ensureDB().Delete(ismScript).Error
}

// FindIsmScriptByID 按主键查询 IsmScript 记录，未找到时返回 gorm.ErrRecordNotFound
func FindIsmScriptByID(id interface{}) (*IsmScript, error) {
	var ismScript IsmScript
	err := ensureDB().Where("id = ?", id).First(&ismScript).Error
	return &ismScript, err
}

// ListIsmScript 分页查询 IsmScript 列表，filters 为可选条件，total 为满足条件的总条数
func ListIsmScript(page, size int, filters map[string]interface{}) ([]*IsmScript, int64, error) {
	var list []*IsmScript
	var total int64
	tx := applyFilters(ensureDB().Model(&IsmScript{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// ==================== ModbusTcpDataPushModel ====================

// Create 新增一条 ModbusTcpDataPushModel 记录
func (modbusTcpDataPushModel *ModbusTcpDataPushModel) Create() error {
	return ensureDB().Create(modbusTcpDataPushModel).Error
}

// Update 按主键全量更新 ModbusTcpDataPushModel 记录
func (modbusTcpDataPushModel *ModbusTcpDataPushModel) Update() error {
	return ensureDB().Save(modbusTcpDataPushModel).Error
}

// Delete 按主键删除 ModbusTcpDataPushModel 记录
func (modbusTcpDataPushModel *ModbusTcpDataPushModel) Delete() error {
	return ensureDB().Delete(modbusTcpDataPushModel).Error
}

// FindModbusTcpDataPushModelByID 按主键查询 ModbusTcpDataPushModel 记录，未找到时返回 gorm.ErrRecordNotFound
func FindModbusTcpDataPushModelByID(id interface{}) (*ModbusTcpDataPushModel, error) {
	var modbusTcpDataPushModel ModbusTcpDataPushModel
	err := ensureDB().Where("id = ?", id).First(&modbusTcpDataPushModel).Error
	return &modbusTcpDataPushModel, err
}

// ListModbusTcpDataPushModel 分页查询 ModbusTcpDataPushModel 列表，filters 为可选条件，total 为满足条件的总条数
func ListModbusTcpDataPushModel(page, size int, filters map[string]interface{}) ([]*ModbusTcpDataPushModel, int64, error) {
	var list []*ModbusTcpDataPushModel
	var total int64
	tx := applyFilters(ensureDB().Model(&ModbusTcpDataPushModel{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// ==================== SimS7Model ====================

// Create 新增一条 SimS7DataModel 记录
func (simS7DataModel *SimS7DataModel) Create() error {
	return ensureDB().Create(simS7DataModel).Error
}

// Update 按主键全量更新 SimS7DataModel 记录
func (simS7DataModel *SimS7DataModel) Update() error {
	return ensureDB().Save(simS7DataModel).Error
}

// Delete 按主键删除 SimS7DataModel 记录
func (simS7DataModel *SimS7DataModel) Delete() error {
	return ensureDB().Delete(simS7DataModel).Error
}

// FindSimS7DataModelByID 按主键查询 SimS7DataModel 记录，未找到时返回 gorm.ErrRecordNotFound
func FindSimS7DataModelByID(id interface{}) (*SimS7DataModel, error) {
	var simS7DataModel SimS7DataModel
	err := ensureDB().Where("id = ?", id).First(&simS7DataModel).Error
	return &simS7DataModel, err
}

// ListSimS7DataModel 分页查询 SimS7DataModel 列表，filters 为可选条件，total 为满足条件的总条数
func ListSimS7DataModel(page, size int, filters map[string]interface{}) ([]*SimS7DataModel, int64, error) {
	var list []*SimS7DataModel
	var total int64
	tx := applyFilters(ensureDB().Model(&SimS7DataModel{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// ==================== StaticDataModel ====================

// Create 新增一条 StaticData 记录
func (staticData *StaticData) Create() error {
	return ensureDB().Create(staticData).Error
}

// Update 按主键全量更新 StaticData 记录
func (staticData *StaticData) Update() error {
	return ensureDB().Save(staticData).Error
}

// Delete 按主键删除 StaticData 记录
func (staticData *StaticData) Delete() error {
	return ensureDB().Delete(staticData).Error
}

// FindStaticDataByID 按主键查询 StaticData 记录，未找到时返回 gorm.ErrRecordNotFound
func FindStaticDataByID(id interface{}) (*StaticData, error) {
	var staticData StaticData
	err := ensureDB().Where("id = ?", id).First(&staticData).Error
	return &staticData, err
}

// ListStaticData 分页查询 StaticData 列表，filters 为可选条件，total 为满足条件的总条数
func ListStaticData(page, size int, filters map[string]interface{}) ([]*StaticData, int64, error) {
	var list []*StaticData
	var total int64
	tx := applyFilters(ensureDB().Model(&StaticData{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// ==================== VirtualDeviceModel ====================

// Create 新增一条 VirtualDeviceDataModel 记录
func (virtualDeviceDataModel *VirtualDeviceDataModel) Create() error {
	return ensureDB().Create(virtualDeviceDataModel).Error
}

// Update 按主键全量更新 VirtualDeviceDataModel 记录
func (virtualDeviceDataModel *VirtualDeviceDataModel) Update() error {
	return ensureDB().Save(virtualDeviceDataModel).Error
}

// Delete 按主键删除 VirtualDeviceDataModel 记录
func (virtualDeviceDataModel *VirtualDeviceDataModel) Delete() error {
	return ensureDB().Delete(virtualDeviceDataModel).Error
}

// FindVirtualDeviceDataModelByID 按主键查询 VirtualDeviceDataModel 记录，未找到时返回 gorm.ErrRecordNotFound
func FindVirtualDeviceDataModelByID(id interface{}) (*VirtualDeviceDataModel, error) {
	var virtualDeviceDataModel VirtualDeviceDataModel
	err := ensureDB().Where("id = ?", id).First(&virtualDeviceDataModel).Error
	return &virtualDeviceDataModel, err
}

// ListVirtualDeviceDataModel 分页查询 VirtualDeviceDataModel 列表，filters 为可选条件，total 为满足条件的总条数
func ListVirtualDeviceDataModel(page, size int, filters map[string]interface{}) ([]*VirtualDeviceDataModel, int64, error) {
	var list []*VirtualDeviceDataModel
	var total int64
	tx := applyFilters(ensureDB().Model(&VirtualDeviceDataModel{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// ==================== alarmModel ====================

// Create 新增一条 AlarmTrigger 记录
func (alarmTrigger *AlarmTrigger) Create() error {
	return ensureDB().Create(alarmTrigger).Error
}

// Update 按主键全量更新 AlarmTrigger 记录
func (alarmTrigger *AlarmTrigger) Update() error {
	return ensureDB().Save(alarmTrigger).Error
}

// Delete 按主键删除 AlarmTrigger 记录
func (alarmTrigger *AlarmTrigger) Delete() error {
	return ensureDB().Delete(alarmTrigger).Error
}

// FindAlarmTriggerByID 按主键查询 AlarmTrigger 记录，未找到时返回 gorm.ErrRecordNotFound
func FindAlarmTriggerByID(id interface{}) (*AlarmTrigger, error) {
	var alarmTrigger AlarmTrigger
	err := ensureDB().Where("id = ?", id).First(&alarmTrigger).Error
	return &alarmTrigger, err
}

// ListAlarmTrigger 分页查询 AlarmTrigger 列表，filters 为可选条件，total 为满足条件的总条数
func ListAlarmTrigger(page, size int, filters map[string]interface{}) ([]*AlarmTrigger, int64, error) {
	var list []*AlarmTrigger
	var total int64
	tx := applyFilters(ensureDB().Model(&AlarmTrigger{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// Create 新增一条 DevicesAlarmList 记录
func (devicesAlarmList *DevicesAlarmList) Create() error {
	return ensureDB().Create(devicesAlarmList).Error
}

// Update 按主键全量更新 DevicesAlarmList 记录
func (devicesAlarmList *DevicesAlarmList) Update() error {
	return ensureDB().Save(devicesAlarmList).Error
}

// Delete 按主键删除 DevicesAlarmList 记录
func (devicesAlarmList *DevicesAlarmList) Delete() error {
	return ensureDB().Delete(devicesAlarmList).Error
}

// FindDevicesAlarmListByID 按主键查询 DevicesAlarmList 记录，未找到时返回 gorm.ErrRecordNotFound
func FindDevicesAlarmListByID(id interface{}) (*DevicesAlarmList, error) {
	var devicesAlarmList DevicesAlarmList
	err := ensureDB().Where("id = ?", id).First(&devicesAlarmList).Error
	return &devicesAlarmList, err
}

// ListDevicesAlarmList 分页查询 DevicesAlarmList 列表，filters 为可选条件，total 为满足条件的总条数
func ListDevicesAlarmList(page, size int, filters map[string]interface{}) ([]*DevicesAlarmList, int64, error) {
	var list []*DevicesAlarmList
	var total int64
	tx := applyFilters(ensureDB().Model(&DevicesAlarmList{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// ==================== alarmNoticeModel ====================

// Create 新增一条 AlarmNotice 记录
func (alarmNotice *AlarmNotice) Create() error {
	return ensureDB().Create(alarmNotice).Error
}

// Update 按主键全量更新 AlarmNotice 记录
func (alarmNotice *AlarmNotice) Update() error {
	return ensureDB().Save(alarmNotice).Error
}

// Delete 按主键删除 AlarmNotice 记录
func (alarmNotice *AlarmNotice) Delete() error {
	return ensureDB().Delete(alarmNotice).Error
}

// FindAlarmNoticeByID 按主键查询 AlarmNotice 记录，未找到时返回 gorm.ErrRecordNotFound
func FindAlarmNoticeByID(id interface{}) (*AlarmNotice, error) {
	var alarmNotice AlarmNotice
	err := ensureDB().Where("id = ?", id).First(&alarmNotice).Error
	return &alarmNotice, err
}

// ListAlarmNotice 分页查询 AlarmNotice 列表，filters 为可选条件，total 为满足条件的总条数
func ListAlarmNotice(page, size int, filters map[string]interface{}) ([]*AlarmNotice, int64, error) {
	var list []*AlarmNotice
	var total int64
	tx := applyFilters(ensureDB().Model(&AlarmNotice{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// ==================== bacnetDeviceModel ====================

// Create 新增一条 BacnetDevicesDataModel 记录
func (bacnetDevicesDataModel *BacnetDevicesDataModel) Create() error {
	return ensureDB().Create(bacnetDevicesDataModel).Error
}

// Update 按主键全量更新 BacnetDevicesDataModel 记录
func (bacnetDevicesDataModel *BacnetDevicesDataModel) Update() error {
	return ensureDB().Save(bacnetDevicesDataModel).Error
}

// Delete 按主键删除 BacnetDevicesDataModel 记录
func (bacnetDevicesDataModel *BacnetDevicesDataModel) Delete() error {
	return ensureDB().Delete(bacnetDevicesDataModel).Error
}

// FindBacnetDevicesDataModelByID 按主键查询 BacnetDevicesDataModel 记录，未找到时返回 gorm.ErrRecordNotFound
func FindBacnetDevicesDataModelByID(id interface{}) (*BacnetDevicesDataModel, error) {
	var bacnetDevicesDataModel BacnetDevicesDataModel
	err := ensureDB().Where("id = ?", id).First(&bacnetDevicesDataModel).Error
	return &bacnetDevicesDataModel, err
}

// ListBacnetDevicesDataModel 分页查询 BacnetDevicesDataModel 列表，filters 为可选条件，total 为满足条件的总条数
func ListBacnetDevicesDataModel(page, size int, filters map[string]interface{}) ([]*BacnetDevicesDataModel, int64, error) {
	var list []*BacnetDevicesDataModel
	var total int64
	tx := applyFilters(ensureDB().Model(&BacnetDevicesDataModel{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// ==================== cjt188DeviceModel ====================

// Create 新增一条 Cjt188DevicesDataModel 记录
func (cjt188DevicesDataModel *Cjt188DevicesDataModel) Create() error {
	return ensureDB().Create(cjt188DevicesDataModel).Error
}

// Update 按主键全量更新 Cjt188DevicesDataModel 记录
func (cjt188DevicesDataModel *Cjt188DevicesDataModel) Update() error {
	return ensureDB().Save(cjt188DevicesDataModel).Error
}

// Delete 按主键删除 Cjt188DevicesDataModel 记录
func (cjt188DevicesDataModel *Cjt188DevicesDataModel) Delete() error {
	return ensureDB().Delete(cjt188DevicesDataModel).Error
}

// FindCjt188DevicesDataModelByID 按主键查询 Cjt188DevicesDataModel 记录，未找到时返回 gorm.ErrRecordNotFound
func FindCjt188DevicesDataModelByID(id interface{}) (*Cjt188DevicesDataModel, error) {
	var cjt188DevicesDataModel Cjt188DevicesDataModel
	err := ensureDB().Where("id = ?", id).First(&cjt188DevicesDataModel).Error
	return &cjt188DevicesDataModel, err
}

// ListCjt188DevicesDataModel 分页查询 Cjt188DevicesDataModel 列表，filters 为可选条件，total 为满足条件的总条数
func ListCjt188DevicesDataModel(page, size int, filters map[string]interface{}) ([]*Cjt188DevicesDataModel, int64, error) {
	var list []*Cjt188DevicesDataModel
	var total int64
	tx := applyFilters(ensureDB().Model(&Cjt188DevicesDataModel{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// ==================== comliModel ====================

// Create 新增一条 ComliDevicesDataModel 记录
func (comliDevicesDataModel *ComliDevicesDataModel) Create() error {
	return ensureDB().Create(comliDevicesDataModel).Error
}

// Update 按主键全量更新 ComliDevicesDataModel 记录
func (comliDevicesDataModel *ComliDevicesDataModel) Update() error {
	return ensureDB().Save(comliDevicesDataModel).Error
}

// Delete 按主键删除 ComliDevicesDataModel 记录
func (comliDevicesDataModel *ComliDevicesDataModel) Delete() error {
	return ensureDB().Delete(comliDevicesDataModel).Error
}

// FindComliDevicesDataModelByID 按主键查询 ComliDevicesDataModel 记录，未找到时返回 gorm.ErrRecordNotFound
func FindComliDevicesDataModelByID(id interface{}) (*ComliDevicesDataModel, error) {
	var comliDevicesDataModel ComliDevicesDataModel
	err := ensureDB().Where("id = ?", id).First(&comliDevicesDataModel).Error
	return &comliDevicesDataModel, err
}

// ListComliDevicesDataModel 分页查询 ComliDevicesDataModel 列表，filters 为可选条件，total 为满足条件的总条数
func ListComliDevicesDataModel(page, size int, filters map[string]interface{}) ([]*ComliDevicesDataModel, int64, error) {
	var list []*ComliDevicesDataModel
	var total int64
	tx := applyFilters(ensureDB().Model(&ComliDevicesDataModel{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// ==================== dataRecipeModel ====================

// Create 新增一条 DataRecipeExecution 记录
func (dataRecipeExecution *DataRecipeExecution) Create() error {
	return ensureDB().Create(dataRecipeExecution).Error
}

// Update 按主键全量更新 DataRecipeExecution 记录
func (dataRecipeExecution *DataRecipeExecution) Update() error {
	return ensureDB().Save(dataRecipeExecution).Error
}

// Delete 按主键删除 DataRecipeExecution 记录
func (dataRecipeExecution *DataRecipeExecution) Delete() error {
	return ensureDB().Delete(dataRecipeExecution).Error
}

// FindDataRecipeExecutionByID 按主键查询 DataRecipeExecution 记录，未找到时返回 gorm.ErrRecordNotFound
func FindDataRecipeExecutionByID(id interface{}) (*DataRecipeExecution, error) {
	var dataRecipeExecution DataRecipeExecution
	err := ensureDB().Where("id = ?", id).First(&dataRecipeExecution).Error
	return &dataRecipeExecution, err
}

// ListDataRecipeExecution 分页查询 DataRecipeExecution 列表，filters 为可选条件，total 为满足条件的总条数
func ListDataRecipeExecution(page, size int, filters map[string]interface{}) ([]*DataRecipeExecution, int64, error) {
	var list []*DataRecipeExecution
	var total int64
	tx := applyFilters(ensureDB().Model(&DataRecipeExecution{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// Create 新增一条 DataRecipeExecutionItem 记录
func (dataRecipeExecutionItem *DataRecipeExecutionItem) Create() error {
	return ensureDB().Create(dataRecipeExecutionItem).Error
}

// Update 按主键全量更新 DataRecipeExecutionItem 记录
func (dataRecipeExecutionItem *DataRecipeExecutionItem) Update() error {
	return ensureDB().Save(dataRecipeExecutionItem).Error
}

// Delete 按主键删除 DataRecipeExecutionItem 记录
func (dataRecipeExecutionItem *DataRecipeExecutionItem) Delete() error {
	return ensureDB().Delete(dataRecipeExecutionItem).Error
}

// FindDataRecipeExecutionItemByID 按主键查询 DataRecipeExecutionItem 记录，未找到时返回 gorm.ErrRecordNotFound
func FindDataRecipeExecutionItemByID(id interface{}) (*DataRecipeExecutionItem, error) {
	var dataRecipeExecutionItem DataRecipeExecutionItem
	err := ensureDB().Where("id = ?", id).First(&dataRecipeExecutionItem).Error
	return &dataRecipeExecutionItem, err
}

// ListDataRecipeExecutionItem 分页查询 DataRecipeExecutionItem 列表，filters 为可选条件，total 为满足条件的总条数
func ListDataRecipeExecutionItem(page, size int, filters map[string]interface{}) ([]*DataRecipeExecutionItem, int64, error) {
	var list []*DataRecipeExecutionItem
	var total int64
	tx := applyFilters(ensureDB().Model(&DataRecipeExecutionItem{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// Create 新增一条 DataRecipeApproval 记录
func (dataRecipeApproval *DataRecipeApproval) Create() error {
	return ensureDB().Create(dataRecipeApproval).Error
}

// Update 按主键全量更新 DataRecipeApproval 记录
func (dataRecipeApproval *DataRecipeApproval) Update() error {
	return ensureDB().Save(dataRecipeApproval).Error
}

// Delete 按主键删除 DataRecipeApproval 记录
func (dataRecipeApproval *DataRecipeApproval) Delete() error {
	return ensureDB().Delete(dataRecipeApproval).Error
}

// FindDataRecipeApprovalByID 按主键查询 DataRecipeApproval 记录，未找到时返回 gorm.ErrRecordNotFound
func FindDataRecipeApprovalByID(id interface{}) (*DataRecipeApproval, error) {
	var dataRecipeApproval DataRecipeApproval
	err := ensureDB().Where("id = ?", id).First(&dataRecipeApproval).Error
	return &dataRecipeApproval, err
}

// ListDataRecipeApproval 分页查询 DataRecipeApproval 列表，filters 为可选条件，total 为满足条件的总条数
func ListDataRecipeApproval(page, size int, filters map[string]interface{}) ([]*DataRecipeApproval, int64, error) {
	var list []*DataRecipeApproval
	var total int64
	tx := applyFilters(ensureDB().Model(&DataRecipeApproval{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// Create 新增一条 DataRecipeSchedule 记录
func (dataRecipeSchedule *DataRecipeSchedule) Create() error {
	return ensureDB().Create(dataRecipeSchedule).Error
}

// Update 按主键全量更新 DataRecipeSchedule 记录
func (dataRecipeSchedule *DataRecipeSchedule) Update() error {
	return ensureDB().Save(dataRecipeSchedule).Error
}

// Delete 按主键删除 DataRecipeSchedule 记录
func (dataRecipeSchedule *DataRecipeSchedule) Delete() error {
	return ensureDB().Delete(dataRecipeSchedule).Error
}

// FindDataRecipeScheduleByID 按主键查询 DataRecipeSchedule 记录，未找到时返回 gorm.ErrRecordNotFound
func FindDataRecipeScheduleByID(id interface{}) (*DataRecipeSchedule, error) {
	var dataRecipeSchedule DataRecipeSchedule
	err := ensureDB().Where("id = ?", id).First(&dataRecipeSchedule).Error
	return &dataRecipeSchedule, err
}

// ListDataRecipeSchedule 分页查询 DataRecipeSchedule 列表，filters 为可选条件，total 为满足条件的总条数
func ListDataRecipeSchedule(page, size int, filters map[string]interface{}) ([]*DataRecipeSchedule, int64, error) {
	var list []*DataRecipeSchedule
	var total int64
	tx := applyFilters(ensureDB().Model(&DataRecipeSchedule{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// Create 新增一条 DataRecipe 记录
func (dataRecipe *DataRecipe) Create() error {
	return ensureDB().Create(dataRecipe).Error
}

// Update 按主键全量更新 DataRecipe 记录
func (dataRecipe *DataRecipe) Update() error {
	return ensureDB().Save(dataRecipe).Error
}

// Delete 按主键删除 DataRecipe 记录
func (dataRecipe *DataRecipe) Delete() error {
	return ensureDB().Delete(dataRecipe).Error
}

// FindDataRecipeByID 按主键查询 DataRecipe 记录，未找到时返回 gorm.ErrRecordNotFound
func FindDataRecipeByID(id interface{}) (*DataRecipe, error) {
	var dataRecipe DataRecipe
	err := ensureDB().Where("id = ?", id).First(&dataRecipe).Error
	return &dataRecipe, err
}

// ListDataRecipe 分页查询 DataRecipe 列表，filters 为可选条件，total 为满足条件的总条数
func ListDataRecipe(page, size int, filters map[string]interface{}) ([]*DataRecipe, int64, error) {
	var list []*DataRecipe
	var total int64
	tx := applyFilters(ensureDB().Model(&DataRecipe{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// Create 新增一条 DataRecipeVersion 记录
func (dataRecipeVersion *DataRecipeVersion) Create() error {
	return ensureDB().Create(dataRecipeVersion).Error
}

// Update 按主键全量更新 DataRecipeVersion 记录
func (dataRecipeVersion *DataRecipeVersion) Update() error {
	return ensureDB().Save(dataRecipeVersion).Error
}

// Delete 按主键删除 DataRecipeVersion 记录
func (dataRecipeVersion *DataRecipeVersion) Delete() error {
	return ensureDB().Delete(dataRecipeVersion).Error
}

// FindDataRecipeVersionByID 按主键查询 DataRecipeVersion 记录，未找到时返回 gorm.ErrRecordNotFound
func FindDataRecipeVersionByID(id interface{}) (*DataRecipeVersion, error) {
	var dataRecipeVersion DataRecipeVersion
	err := ensureDB().Where("id = ?", id).First(&dataRecipeVersion).Error
	return &dataRecipeVersion, err
}

// ListDataRecipeVersion 分页查询 DataRecipeVersion 列表，filters 为可选条件，total 为满足条件的总条数
func ListDataRecipeVersion(page, size int, filters map[string]interface{}) ([]*DataRecipeVersion, int64, error) {
	var list []*DataRecipeVersion
	var total int64
	tx := applyFilters(ensureDB().Model(&DataRecipeVersion{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// ==================== dataRecipeRuntimeModel ====================

// Create 新增一条 DataRecipeRuntime 记录
func (dataRecipeRuntime *DataRecipeRuntime) Create() error {
	return ensureDB().Create(dataRecipeRuntime).Error
}

// Update 按主键全量更新 DataRecipeRuntime 记录
func (dataRecipeRuntime *DataRecipeRuntime) Update() error {
	return ensureDB().Save(dataRecipeRuntime).Error
}

// Delete 按主键删除 DataRecipeRuntime 记录
func (dataRecipeRuntime *DataRecipeRuntime) Delete() error {
	return ensureDB().Delete(dataRecipeRuntime).Error
}

// FindDataRecipeRuntimeByID 按主键查询 DataRecipeRuntime 记录，未找到时返回 gorm.ErrRecordNotFound
func FindDataRecipeRuntimeByID(id interface{}) (*DataRecipeRuntime, error) {
	var dataRecipeRuntime DataRecipeRuntime
	err := ensureDB().Where("id = ?", id).First(&dataRecipeRuntime).Error
	return &dataRecipeRuntime, err
}

// ListDataRecipeRuntime 分页查询 DataRecipeRuntime 列表，filters 为可选条件，total 为满足条件的总条数
func ListDataRecipeRuntime(page, size int, filters map[string]interface{}) ([]*DataRecipeRuntime, int64, error) {
	var list []*DataRecipeRuntime
	var total int64
	tx := applyFilters(ensureDB().Model(&DataRecipeRuntime{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// ==================== deviceLibraryModel ====================

// Create 新增一条 DevicesModel 记录
func (devicesModel *DevicesModel) Create() error {
	return ensureDB().Create(devicesModel).Error
}

// Update 按主键全量更新 DevicesModel 记录
func (devicesModel *DevicesModel) Update() error {
	return ensureDB().Save(devicesModel).Error
}

// Delete 按主键删除 DevicesModel 记录
func (devicesModel *DevicesModel) Delete() error {
	return ensureDB().Delete(devicesModel).Error
}

// FindDevicesModelByID 按主键查询 DevicesModel 记录，未找到时返回 gorm.ErrRecordNotFound
func FindDevicesModelByID(id interface{}) (*DevicesModel, error) {
	var devicesModel DevicesModel
	err := ensureDB().Where("id = ?", id).First(&devicesModel).Error
	return &devicesModel, err
}

// ListDevicesModel 分页查询 DevicesModel 列表，filters 为可选条件，total 为满足条件的总条数
func ListDevicesModel(page, size int, filters map[string]interface{}) ([]*DevicesModel, int64, error) {
	var list []*DevicesModel
	var total int64
	tx := applyFilters(ensureDB().Model(&DevicesModel{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// Create 新增一条 DevicesSupportList 记录
func (devicesSupportList *DevicesSupportList) Create() error {
	return ensureDB().Create(devicesSupportList).Error
}

// Update 按主键全量更新 DevicesSupportList 记录
func (devicesSupportList *DevicesSupportList) Update() error {
	return ensureDB().Save(devicesSupportList).Error
}

// Delete 按主键删除 DevicesSupportList 记录
func (devicesSupportList *DevicesSupportList) Delete() error {
	return ensureDB().Delete(devicesSupportList).Error
}

// FindDevicesSupportListByID 按主键查询 DevicesSupportList 记录，未找到时返回 gorm.ErrRecordNotFound
func FindDevicesSupportListByID(id interface{}) (*DevicesSupportList, error) {
	var devicesSupportList DevicesSupportList
	err := ensureDB().Where("id = ?", id).First(&devicesSupportList).Error
	return &devicesSupportList, err
}

// ListDevicesSupportList 分页查询 DevicesSupportList 列表，filters 为可选条件，total 为满足条件的总条数
func ListDevicesSupportList(page, size int, filters map[string]interface{}) ([]*DevicesSupportList, int64, error) {
	var list []*DevicesSupportList
	var total int64
	tx := applyFilters(ensureDB().Model(&DevicesSupportList{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// ==================== deviceRESTFulModel ====================

// Create 新增一条 RestFulDataModel 记录
func (restFulDataModel *RestFulDataModel) Create() error {
	return ensureDB().Create(restFulDataModel).Error
}

// Update 按主键全量更新 RestFulDataModel 记录
func (restFulDataModel *RestFulDataModel) Update() error {
	return ensureDB().Save(restFulDataModel).Error
}

// Delete 按主键删除 RestFulDataModel 记录
func (restFulDataModel *RestFulDataModel) Delete() error {
	return ensureDB().Delete(restFulDataModel).Error
}

// FindRestFulDataModelByID 按主键查询 RestFulDataModel 记录，未找到时返回 gorm.ErrRecordNotFound
func FindRestFulDataModelByID(id interface{}) (*RestFulDataModel, error) {
	var restFulDataModel RestFulDataModel
	err := ensureDB().Where("id = ?", id).First(&restFulDataModel).Error
	return &restFulDataModel, err
}

// ListRestFulDataModel 分页查询 RestFulDataModel 列表，filters 为可选条件，total 为满足条件的总条数
func ListRestFulDataModel(page, size int, filters map[string]interface{}) ([]*RestFulDataModel, int64, error) {
	var list []*RestFulDataModel
	var total int64
	tx := applyFilters(ensureDB().Model(&RestFulDataModel{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// ==================== displayModel ====================

// Create 新增一条 DisplayModelLayer 记录
func (displayModelLayer *DisplayModelLayer) Create() error {
	return ensureDB().Create(displayModelLayer).Error
}

// Update 按主键全量更新 DisplayModelLayer 记录
func (displayModelLayer *DisplayModelLayer) Update() error {
	return ensureDB().Save(displayModelLayer).Error
}

// Delete 按主键删除 DisplayModelLayer 记录
func (displayModelLayer *DisplayModelLayer) Delete() error {
	return ensureDB().Delete(displayModelLayer).Error
}

// FindDisplayModelLayerByID 按主键查询 DisplayModelLayer 记录，未找到时返回 gorm.ErrRecordNotFound
func FindDisplayModelLayerByID(id interface{}) (*DisplayModelLayer, error) {
	var displayModelLayer DisplayModelLayer
	err := ensureDB().Where("id = ?", id).First(&displayModelLayer).Error
	return &displayModelLayer, err
}

// ListDisplayModelLayer 分页查询 DisplayModelLayer 列表，filters 为可选条件，total 为满足条件的总条数
func ListDisplayModelLayer(page, size int, filters map[string]interface{}) ([]*DisplayModelLayer, int64, error) {
	var list []*DisplayModelLayer
	var total int64
	tx := applyFilters(ensureDB().Model(&DisplayModelLayer{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// Create 新增一条 DisplayModels 记录
func (displayModels *DisplayModels) Create() error {
	return ensureDB().Create(displayModels).Error
}

// Update 按主键全量更新 DisplayModels 记录
func (displayModels *DisplayModels) Update() error {
	return ensureDB().Save(displayModels).Error
}

// Delete 按主键删除 DisplayModels 记录
func (displayModels *DisplayModels) Delete() error {
	return ensureDB().Delete(displayModels).Error
}

// FindDisplayModelsByID 按主键查询 DisplayModels 记录，未找到时返回 gorm.ErrRecordNotFound
func FindDisplayModelsByID(id interface{}) (*DisplayModels, error) {
	var displayModels DisplayModels
	err := ensureDB().Where("id = ?", id).First(&displayModels).Error
	return &displayModels, err
}

// ListDisplayModels 分页查询 DisplayModels 列表，filters 为可选条件，total 为满足条件的总条数
func ListDisplayModels(page, size int, filters map[string]interface{}) ([]*DisplayModels, int64, error) {
	var list []*DisplayModels
	var total int64
	tx := applyFilters(ensureDB().Model(&DisplayModels{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// Create 新增一条 DisplayModelsUserList 记录
func (displayModelsUserList *DisplayModelsUserList) Create() error {
	return ensureDB().Create(displayModelsUserList).Error
}

// Update 按主键全量更新 DisplayModelsUserList 记录
func (displayModelsUserList *DisplayModelsUserList) Update() error {
	return ensureDB().Save(displayModelsUserList).Error
}

// Delete 按主键删除 DisplayModelsUserList 记录
func (displayModelsUserList *DisplayModelsUserList) Delete() error {
	return ensureDB().Delete(displayModelsUserList).Error
}

// FindDisplayModelsUserListByID 按主键查询 DisplayModelsUserList 记录，未找到时返回 gorm.ErrRecordNotFound
func FindDisplayModelsUserListByID(id interface{}) (*DisplayModelsUserList, error) {
	var displayModelsUserList DisplayModelsUserList
	err := ensureDB().Where("id = ?", id).First(&displayModelsUserList).Error
	return &displayModelsUserList, err
}

// ListDisplayModelsUserList 分页查询 DisplayModelsUserList 列表，filters 为可选条件，total 为满足条件的总条数
func ListDisplayModelsUserList(page, size int, filters map[string]interface{}) ([]*DisplayModelsUserList, int64, error) {
	var list []*DisplayModelsUserList
	var total int64
	tx := applyFilters(ensureDB().Model(&DisplayModelsUserList{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// ==================== dlt645DeviceModel ====================

// Create 新增一条 Dlt645DevicesDataModel 记录
func (dlt645DevicesDataModel *Dlt645DevicesDataModel) Create() error {
	return ensureDB().Create(dlt645DevicesDataModel).Error
}

// Update 按主键全量更新 Dlt645DevicesDataModel 记录
func (dlt645DevicesDataModel *Dlt645DevicesDataModel) Update() error {
	return ensureDB().Save(dlt645DevicesDataModel).Error
}

// Delete 按主键删除 Dlt645DevicesDataModel 记录
func (dlt645DevicesDataModel *Dlt645DevicesDataModel) Delete() error {
	return ensureDB().Delete(dlt645DevicesDataModel).Error
}

// FindDlt645DevicesDataModelByID 按主键查询 Dlt645DevicesDataModel 记录，未找到时返回 gorm.ErrRecordNotFound
func FindDlt645DevicesDataModelByID(id interface{}) (*Dlt645DevicesDataModel, error) {
	var dlt645DevicesDataModel Dlt645DevicesDataModel
	err := ensureDB().Where("id = ?", id).First(&dlt645DevicesDataModel).Error
	return &dlt645DevicesDataModel, err
}

// ListDlt645DevicesDataModel 分页查询 Dlt645DevicesDataModel 列表，filters 为可选条件，total 为满足条件的总条数
func ListDlt645DevicesDataModel(page, size int, filters map[string]interface{}) ([]*Dlt645DevicesDataModel, int64, error) {
	var list []*Dlt645DevicesDataModel
	var total int64
	tx := applyFilters(ensureDB().Model(&Dlt645DevicesDataModel{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// ==================== dnp3DeviceModel ====================

// Create 新增一条 Dnp3DevicesDataModel 记录
func (dnp3DevicesDataModel *Dnp3DevicesDataModel) Create() error {
	return ensureDB().Create(dnp3DevicesDataModel).Error
}

// Update 按主键全量更新 Dnp3DevicesDataModel 记录
func (dnp3DevicesDataModel *Dnp3DevicesDataModel) Update() error {
	return ensureDB().Save(dnp3DevicesDataModel).Error
}

// Delete 按主键删除 Dnp3DevicesDataModel 记录
func (dnp3DevicesDataModel *Dnp3DevicesDataModel) Delete() error {
	return ensureDB().Delete(dnp3DevicesDataModel).Error
}

// FindDnp3DevicesDataModelByID 按主键查询 Dnp3DevicesDataModel 记录，未找到时返回 gorm.ErrRecordNotFound
func FindDnp3DevicesDataModelByID(id interface{}) (*Dnp3DevicesDataModel, error) {
	var dnp3DevicesDataModel Dnp3DevicesDataModel
	err := ensureDB().Where("id = ?", id).First(&dnp3DevicesDataModel).Error
	return &dnp3DevicesDataModel, err
}

// ListDnp3DevicesDataModel 分页查询 Dnp3DevicesDataModel 列表，filters 为可选条件，total 为满足条件的总条数
func ListDnp3DevicesDataModel(page, size int, filters map[string]interface{}) ([]*Dnp3DevicesDataModel, int64, error) {
	var list []*Dnp3DevicesDataModel
	var total int64
	tx := applyFilters(ensureDB().Model(&Dnp3DevicesDataModel{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// ==================== ethernetipModel ====================

// Create 新增一条 EthernetipDevicesDataModel 记录
func (ethernetipDevicesDataModel *EthernetipDevicesDataModel) Create() error {
	return ensureDB().Create(ethernetipDevicesDataModel).Error
}

// Update 按主键全量更新 EthernetipDevicesDataModel 记录
func (ethernetipDevicesDataModel *EthernetipDevicesDataModel) Update() error {
	return ensureDB().Save(ethernetipDevicesDataModel).Error
}

// Delete 按主键删除 EthernetipDevicesDataModel 记录
func (ethernetipDevicesDataModel *EthernetipDevicesDataModel) Delete() error {
	return ensureDB().Delete(ethernetipDevicesDataModel).Error
}

// FindEthernetipDevicesDataModelByID 按主键查询 EthernetipDevicesDataModel 记录，未找到时返回 gorm.ErrRecordNotFound
func FindEthernetipDevicesDataModelByID(id interface{}) (*EthernetipDevicesDataModel, error) {
	var ethernetipDevicesDataModel EthernetipDevicesDataModel
	err := ensureDB().Where("id = ?", id).First(&ethernetipDevicesDataModel).Error
	return &ethernetipDevicesDataModel, err
}

// ListEthernetipDevicesDataModel 分页查询 EthernetipDevicesDataModel 列表，filters 为可选条件，total 为满足条件的总条数
func ListEthernetipDevicesDataModel(page, size int, filters map[string]interface{}) ([]*EthernetipDevicesDataModel, int64, error) {
	var list []*EthernetipDevicesDataModel
	var total int64
	tx := applyFilters(ensureDB().Model(&EthernetipDevicesDataModel{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// ==================== flowModel ====================

// Create 新增一条 DevicesHistoryDataList 记录
func (devicesHistoryDataList *DevicesHistoryDataList) Create() error {
	return ensureDB().Create(devicesHistoryDataList).Error
}

// Update 按主键全量更新 DevicesHistoryDataList 记录
func (devicesHistoryDataList *DevicesHistoryDataList) Update() error {
	return ensureDB().Save(devicesHistoryDataList).Error
}

// Delete 按主键删除 DevicesHistoryDataList 记录
func (devicesHistoryDataList *DevicesHistoryDataList) Delete() error {
	return ensureDB().Delete(devicesHistoryDataList).Error
}

// FindDevicesHistoryDataListByID 按主键查询 DevicesHistoryDataList 记录，未找到时返回 gorm.ErrRecordNotFound
func FindDevicesHistoryDataListByID(id interface{}) (*DevicesHistoryDataList, error) {
	var devicesHistoryDataList DevicesHistoryDataList
	err := ensureDB().Where("id = ?", id).First(&devicesHistoryDataList).Error
	return &devicesHistoryDataList, err
}

// ListDevicesHistoryDataList 分页查询 DevicesHistoryDataList 列表，filters 为可选条件，total 为满足条件的总条数
func ListDevicesHistoryDataList(page, size int, filters map[string]interface{}) ([]*DevicesHistoryDataList, int64, error) {
	var list []*DevicesHistoryDataList
	var total int64
	tx := applyFilters(ensureDB().Model(&DevicesHistoryDataList{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// Create 新增一条 FlowDefinition 记录
func (flowDefinition *FlowDefinition) Create() error {
	return ensureDB().Create(flowDefinition).Error
}

// Update 按主键全量更新 FlowDefinition 记录
func (flowDefinition *FlowDefinition) Update() error {
	return ensureDB().Save(flowDefinition).Error
}

// Delete 按主键删除 FlowDefinition 记录
func (flowDefinition *FlowDefinition) Delete() error {
	return ensureDB().Delete(flowDefinition).Error
}

// FindFlowDefinitionByID 按主键查询 FlowDefinition 记录，未找到时返回 gorm.ErrRecordNotFound
func FindFlowDefinitionByID(id interface{}) (*FlowDefinition, error) {
	var flowDefinition FlowDefinition
	err := ensureDB().Where("id = ?", id).First(&flowDefinition).Error
	return &flowDefinition, err
}

// ListFlowDefinition 分页查询 FlowDefinition 列表，filters 为可选条件，total 为满足条件的总条数
func ListFlowDefinition(page, size int, filters map[string]interface{}) ([]*FlowDefinition, int64, error) {
	var list []*FlowDefinition
	var total int64
	tx := applyFilters(ensureDB().Model(&FlowDefinition{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// ==================== gb28181ChannelAnalysisModel ====================

// Create 新增一条 Gb28181ChannelAnalysis 记录
func (gb28181ChannelAnalysis *Gb28181ChannelAnalysis) Create() error {
	return ensureDB().Create(gb28181ChannelAnalysis).Error
}

// Update 按主键全量更新 Gb28181ChannelAnalysis 记录
func (gb28181ChannelAnalysis *Gb28181ChannelAnalysis) Update() error {
	return ensureDB().Save(gb28181ChannelAnalysis).Error
}

// Delete 按主键删除 Gb28181ChannelAnalysis 记录
func (gb28181ChannelAnalysis *Gb28181ChannelAnalysis) Delete() error {
	return ensureDB().Delete(gb28181ChannelAnalysis).Error
}

// FindGb28181ChannelAnalysisByID 按主键查询 Gb28181ChannelAnalysis 记录，未找到时返回 gorm.ErrRecordNotFound
func FindGb28181ChannelAnalysisByID(id interface{}) (*Gb28181ChannelAnalysis, error) {
	var gb28181ChannelAnalysis Gb28181ChannelAnalysis
	err := ensureDB().Where("id = ?", id).First(&gb28181ChannelAnalysis).Error
	return &gb28181ChannelAnalysis, err
}

// ListGb28181ChannelAnalysis 分页查询 Gb28181ChannelAnalysis 列表，filters 为可选条件，total 为满足条件的总条数
func ListGb28181ChannelAnalysis(page, size int, filters map[string]interface{}) ([]*Gb28181ChannelAnalysis, int64, error) {
	var list []*Gb28181ChannelAnalysis
	var total int64
	tx := applyFilters(ensureDB().Model(&Gb28181ChannelAnalysis{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// ==================== hj212DeviceModel ====================

// Create 新增一条 Hj212DevicesDataModel 记录
func (hj212DevicesDataModel *Hj212DevicesDataModel) Create() error {
	return ensureDB().Create(hj212DevicesDataModel).Error
}

// Update 按主键全量更新 Hj212DevicesDataModel 记录
func (hj212DevicesDataModel *Hj212DevicesDataModel) Update() error {
	return ensureDB().Save(hj212DevicesDataModel).Error
}

// Delete 按主键删除 Hj212DevicesDataModel 记录
func (hj212DevicesDataModel *Hj212DevicesDataModel) Delete() error {
	return ensureDB().Delete(hj212DevicesDataModel).Error
}

// FindHj212DevicesDataModelByID 按主键查询 Hj212DevicesDataModel 记录，未找到时返回 gorm.ErrRecordNotFound
func FindHj212DevicesDataModelByID(id interface{}) (*Hj212DevicesDataModel, error) {
	var hj212DevicesDataModel Hj212DevicesDataModel
	err := ensureDB().Where("id = ?", id).First(&hj212DevicesDataModel).Error
	return &hj212DevicesDataModel, err
}

// ListHj212DevicesDataModel 分页查询 Hj212DevicesDataModel 列表，filters 为可选条件，total 为满足条件的总条数
func ListHj212DevicesDataModel(page, size int, filters map[string]interface{}) ([]*Hj212DevicesDataModel, int64, error) {
	var list []*Hj212DevicesDataModel
	var total int64
	tx := applyFilters(ensureDB().Model(&Hj212DevicesDataModel{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// ==================== iec104DataPushModel ====================

// Create 新增一条 Iec104DataPushModel 记录
func (iec104DataPushModel *Iec104DataPushModel) Create() error {
	return ensureDB().Create(iec104DataPushModel).Error
}

// Update 按主键全量更新 Iec104DataPushModel 记录
func (iec104DataPushModel *Iec104DataPushModel) Update() error {
	return ensureDB().Save(iec104DataPushModel).Error
}

// Delete 按主键删除 Iec104DataPushModel 记录
func (iec104DataPushModel *Iec104DataPushModel) Delete() error {
	return ensureDB().Delete(iec104DataPushModel).Error
}

// FindIec104DataPushModelByID 按主键查询 Iec104DataPushModel 记录，未找到时返回 gorm.ErrRecordNotFound
func FindIec104DataPushModelByID(id interface{}) (*Iec104DataPushModel, error) {
	var iec104DataPushModel Iec104DataPushModel
	err := ensureDB().Where("id = ?", id).First(&iec104DataPushModel).Error
	return &iec104DataPushModel, err
}

// ListIec104DataPushModel 分页查询 Iec104DataPushModel 列表，filters 为可选条件，total 为满足条件的总条数
func ListIec104DataPushModel(page, size int, filters map[string]interface{}) ([]*Iec104DataPushModel, int64, error) {
	var list []*Iec104DataPushModel
	var total int64
	tx := applyFilters(ensureDB().Model(&Iec104DataPushModel{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// ==================== iec104DeviceModel ====================

// Create 新增一条 Iec104DevicesDataModel 记录
func (iec104DevicesDataModel *Iec104DevicesDataModel) Create() error {
	return ensureDB().Create(iec104DevicesDataModel).Error
}

// Update 按主键全量更新 Iec104DevicesDataModel 记录
func (iec104DevicesDataModel *Iec104DevicesDataModel) Update() error {
	return ensureDB().Save(iec104DevicesDataModel).Error
}

// Delete 按主键删除 Iec104DevicesDataModel 记录
func (iec104DevicesDataModel *Iec104DevicesDataModel) Delete() error {
	return ensureDB().Delete(iec104DevicesDataModel).Error
}

// FindIec104DevicesDataModelByID 按主键查询 Iec104DevicesDataModel 记录，未找到时返回 gorm.ErrRecordNotFound
func FindIec104DevicesDataModelByID(id interface{}) (*Iec104DevicesDataModel, error) {
	var iec104DevicesDataModel Iec104DevicesDataModel
	err := ensureDB().Where("id = ?", id).First(&iec104DevicesDataModel).Error
	return &iec104DevicesDataModel, err
}

// ListIec104DevicesDataModel 分页查询 Iec104DevicesDataModel 列表，filters 为可选条件，total 为满足条件的总条数
func ListIec104DevicesDataModel(page, size int, filters map[string]interface{}) ([]*Iec104DevicesDataModel, int64, error) {
	var list []*Iec104DevicesDataModel
	var total int64
	tx := applyFilters(ensureDB().Model(&Iec104DevicesDataModel{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// ==================== journalModel ====================

// Create 新增一条 SystemJournal 记录
func (systemJournal *SystemJournal) Create() error {
	return ensureDB().Create(systemJournal).Error
}

// Update 按主键全量更新 SystemJournal 记录
func (systemJournal *SystemJournal) Update() error {
	return ensureDB().Save(systemJournal).Error
}

// Delete 按主键删除 SystemJournal 记录
func (systemJournal *SystemJournal) Delete() error {
	return ensureDB().Delete(systemJournal).Error
}

// FindSystemJournalByID 按主键查询 SystemJournal 记录，未找到时返回 gorm.ErrRecordNotFound
func FindSystemJournalByID(id interface{}) (*SystemJournal, error) {
	var systemJournal SystemJournal
	err := ensureDB().Where("id = ?", id).First(&systemJournal).Error
	return &systemJournal, err
}

// ListSystemJournal 分页查询 SystemJournal 列表，filters 为可选条件，total 为满足条件的总条数
func ListSystemJournal(page, size int, filters map[string]interface{}) ([]*SystemJournal, int64, error) {
	var list []*SystemJournal
	var total int64
	tx := applyFilters(ensureDB().Model(&SystemJournal{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// ==================== maintenanceModel ====================

// Create 新增一条 MaintenancePlan 记录
func (maintenancePlan *MaintenancePlan) Create() error {
	return ensureDB().Create(maintenancePlan).Error
}

// Update 按主键全量更新 MaintenancePlan 记录
func (maintenancePlan *MaintenancePlan) Update() error {
	return ensureDB().Save(maintenancePlan).Error
}

// Delete 按主键删除 MaintenancePlan 记录
func (maintenancePlan *MaintenancePlan) Delete() error {
	return ensureDB().Delete(maintenancePlan).Error
}

// FindMaintenancePlanByID 按主键查询 MaintenancePlan 记录，未找到时返回 gorm.ErrRecordNotFound
func FindMaintenancePlanByID(id interface{}) (*MaintenancePlan, error) {
	var maintenancePlan MaintenancePlan
	err := ensureDB().Where("id = ?", id).First(&maintenancePlan).Error
	return &maintenancePlan, err
}

// ListMaintenancePlan 分页查询 MaintenancePlan 列表，filters 为可选条件，total 为满足条件的总条数
func ListMaintenancePlan(page, size int, filters map[string]interface{}) ([]*MaintenancePlan, int64, error) {
	var list []*MaintenancePlan
	var total int64
	tx := applyFilters(ensureDB().Model(&MaintenancePlan{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// Create 新增一条 MaintenanceWorkOrder 记录
func (maintenanceWorkOrder *MaintenanceWorkOrder) Create() error {
	return ensureDB().Create(maintenanceWorkOrder).Error
}

// Update 按主键全量更新 MaintenanceWorkOrder 记录
func (maintenanceWorkOrder *MaintenanceWorkOrder) Update() error {
	return ensureDB().Save(maintenanceWorkOrder).Error
}

// Delete 按主键删除 MaintenanceWorkOrder 记录
func (maintenanceWorkOrder *MaintenanceWorkOrder) Delete() error {
	return ensureDB().Delete(maintenanceWorkOrder).Error
}

// FindMaintenanceWorkOrderByID 按主键查询 MaintenanceWorkOrder 记录，未找到时返回 gorm.ErrRecordNotFound
func FindMaintenanceWorkOrderByID(id interface{}) (*MaintenanceWorkOrder, error) {
	var maintenanceWorkOrder MaintenanceWorkOrder
	err := ensureDB().Where("id = ?", id).First(&maintenanceWorkOrder).Error
	return &maintenanceWorkOrder, err
}

// ListMaintenanceWorkOrder 分页查询 MaintenanceWorkOrder 列表，filters 为可选条件，total 为满足条件的总条数
func ListMaintenanceWorkOrder(page, size int, filters map[string]interface{}) ([]*MaintenanceWorkOrder, int64, error) {
	var list []*MaintenanceWorkOrder
	var total int64
	tx := applyFilters(ensureDB().Model(&MaintenanceWorkOrder{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// Create 新增一条 MaintenanceDispatchRecord 记录
func (maintenanceDispatchRecord *MaintenanceDispatchRecord) Create() error {
	return ensureDB().Create(maintenanceDispatchRecord).Error
}

// Update 按主键全量更新 MaintenanceDispatchRecord 记录
func (maintenanceDispatchRecord *MaintenanceDispatchRecord) Update() error {
	return ensureDB().Save(maintenanceDispatchRecord).Error
}

// Delete 按主键删除 MaintenanceDispatchRecord 记录
func (maintenanceDispatchRecord *MaintenanceDispatchRecord) Delete() error {
	return ensureDB().Delete(maintenanceDispatchRecord).Error
}

// FindMaintenanceDispatchRecordByID 按主键查询 MaintenanceDispatchRecord 记录，未找到时返回 gorm.ErrRecordNotFound
func FindMaintenanceDispatchRecordByID(id interface{}) (*MaintenanceDispatchRecord, error) {
	var maintenanceDispatchRecord MaintenanceDispatchRecord
	err := ensureDB().Where("id = ?", id).First(&maintenanceDispatchRecord).Error
	return &maintenanceDispatchRecord, err
}

// ListMaintenanceDispatchRecord 分页查询 MaintenanceDispatchRecord 列表，filters 为可选条件，total 为满足条件的总条数
func ListMaintenanceDispatchRecord(page, size int, filters map[string]interface{}) ([]*MaintenanceDispatchRecord, int64, error) {
	var list []*MaintenanceDispatchRecord
	var total int64
	tx := applyFilters(ensureDB().Model(&MaintenanceDispatchRecord{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// Create 新增一条 MaintenanceDeviceArchive 记录
func (maintenanceDeviceArchive *MaintenanceDeviceArchive) Create() error {
	return ensureDB().Create(maintenanceDeviceArchive).Error
}

// Update 按主键全量更新 MaintenanceDeviceArchive 记录
func (maintenanceDeviceArchive *MaintenanceDeviceArchive) Update() error {
	return ensureDB().Save(maintenanceDeviceArchive).Error
}

// Delete 按主键删除 MaintenanceDeviceArchive 记录
func (maintenanceDeviceArchive *MaintenanceDeviceArchive) Delete() error {
	return ensureDB().Delete(maintenanceDeviceArchive).Error
}

// FindMaintenanceDeviceArchiveByID 按主键查询 MaintenanceDeviceArchive 记录，未找到时返回 gorm.ErrRecordNotFound
func FindMaintenanceDeviceArchiveByID(id interface{}) (*MaintenanceDeviceArchive, error) {
	var maintenanceDeviceArchive MaintenanceDeviceArchive
	err := ensureDB().Where("id = ?", id).First(&maintenanceDeviceArchive).Error
	return &maintenanceDeviceArchive, err
}

// ListMaintenanceDeviceArchive 分页查询 MaintenanceDeviceArchive 列表，filters 为可选条件，total 为满足条件的总条数
func ListMaintenanceDeviceArchive(page, size int, filters map[string]interface{}) ([]*MaintenanceDeviceArchive, int64, error) {
	var list []*MaintenanceDeviceArchive
	var total int64
	tx := applyFilters(ensureDB().Model(&MaintenanceDeviceArchive{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// Create 新增一条 MaintenanceWorkOrderAlarm 记录
func (maintenanceWorkOrderAlarm *MaintenanceWorkOrderAlarm) Create() error {
	return ensureDB().Create(maintenanceWorkOrderAlarm).Error
}

// Update 按主键全量更新 MaintenanceWorkOrderAlarm 记录
func (maintenanceWorkOrderAlarm *MaintenanceWorkOrderAlarm) Update() error {
	return ensureDB().Save(maintenanceWorkOrderAlarm).Error
}

// Delete 按主键删除 MaintenanceWorkOrderAlarm 记录
func (maintenanceWorkOrderAlarm *MaintenanceWorkOrderAlarm) Delete() error {
	return ensureDB().Delete(maintenanceWorkOrderAlarm).Error
}

// FindMaintenanceWorkOrderAlarmByID 按主键查询 MaintenanceWorkOrderAlarm 记录，未找到时返回 gorm.ErrRecordNotFound
func FindMaintenanceWorkOrderAlarmByID(id interface{}) (*MaintenanceWorkOrderAlarm, error) {
	var maintenanceWorkOrderAlarm MaintenanceWorkOrderAlarm
	err := ensureDB().Where("id = ?", id).First(&maintenanceWorkOrderAlarm).Error
	return &maintenanceWorkOrderAlarm, err
}

// ListMaintenanceWorkOrderAlarm 分页查询 MaintenanceWorkOrderAlarm 列表，filters 为可选条件，total 为满足条件的总条数
func ListMaintenanceWorkOrderAlarm(page, size int, filters map[string]interface{}) ([]*MaintenanceWorkOrderAlarm, int64, error) {
	var list []*MaintenanceWorkOrderAlarm
	var total int64
	tx := applyFilters(ensureDB().Model(&MaintenanceWorkOrderAlarm{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// Create 新增一条 MaintenanceRepairRequest 记录
func (maintenanceRepairRequest *MaintenanceRepairRequest) Create() error {
	return ensureDB().Create(maintenanceRepairRequest).Error
}

// Update 按主键全量更新 MaintenanceRepairRequest 记录
func (maintenanceRepairRequest *MaintenanceRepairRequest) Update() error {
	return ensureDB().Save(maintenanceRepairRequest).Error
}

// Delete 按主键删除 MaintenanceRepairRequest 记录
func (maintenanceRepairRequest *MaintenanceRepairRequest) Delete() error {
	return ensureDB().Delete(maintenanceRepairRequest).Error
}

// FindMaintenanceRepairRequestByID 按主键查询 MaintenanceRepairRequest 记录，未找到时返回 gorm.ErrRecordNotFound
func FindMaintenanceRepairRequestByID(id interface{}) (*MaintenanceRepairRequest, error) {
	var maintenanceRepairRequest MaintenanceRepairRequest
	err := ensureDB().Where("id = ?", id).First(&maintenanceRepairRequest).Error
	return &maintenanceRepairRequest, err
}

// ListMaintenanceRepairRequest 分页查询 MaintenanceRepairRequest 列表，filters 为可选条件，total 为满足条件的总条数
func ListMaintenanceRepairRequest(page, size int, filters map[string]interface{}) ([]*MaintenanceRepairRequest, int64, error) {
	var list []*MaintenanceRepairRequest
	var total int64
	tx := applyFilters(ensureDB().Model(&MaintenanceRepairRequest{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// ==================== modbusDeviceModel ====================

// Create 新增一条 ModbusDevicesDataModel 记录
func (modbusDevicesDataModel *ModbusDevicesDataModel) Create() error {
	return ensureDB().Create(modbusDevicesDataModel).Error
}

// Update 按主键全量更新 ModbusDevicesDataModel 记录
func (modbusDevicesDataModel *ModbusDevicesDataModel) Update() error {
	return ensureDB().Save(modbusDevicesDataModel).Error
}

// Delete 按主键删除 ModbusDevicesDataModel 记录
func (modbusDevicesDataModel *ModbusDevicesDataModel) Delete() error {
	return ensureDB().Delete(modbusDevicesDataModel).Error
}

// FindModbusDevicesDataModelByID 按主键查询 ModbusDevicesDataModel 记录，未找到时返回 gorm.ErrRecordNotFound
func FindModbusDevicesDataModelByID(id interface{}) (*ModbusDevicesDataModel, error) {
	var modbusDevicesDataModel ModbusDevicesDataModel
	err := ensureDB().Where("id = ?", id).First(&modbusDevicesDataModel).Error
	return &modbusDevicesDataModel, err
}

// ListModbusDevicesDataModel 分页查询 ModbusDevicesDataModel 列表，filters 为可选条件，total 为满足条件的总条数
func ListModbusDevicesDataModel(page, size int, filters map[string]interface{}) ([]*ModbusDevicesDataModel, int64, error) {
	var list []*ModbusDevicesDataModel
	var total int64
	tx := applyFilters(ensureDB().Model(&ModbusDevicesDataModel{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// Create 新增一条 ModbusDevicesRegisterGroup 记录
func (modbusDevicesRegisterGroup *ModbusDevicesRegisterGroup) Create() error {
	return ensureDB().Create(modbusDevicesRegisterGroup).Error
}

// Update 按主键全量更新 ModbusDevicesRegisterGroup 记录
func (modbusDevicesRegisterGroup *ModbusDevicesRegisterGroup) Update() error {
	return ensureDB().Save(modbusDevicesRegisterGroup).Error
}

// Delete 按主键删除 ModbusDevicesRegisterGroup 记录
func (modbusDevicesRegisterGroup *ModbusDevicesRegisterGroup) Delete() error {
	return ensureDB().Delete(modbusDevicesRegisterGroup).Error
}

// FindModbusDevicesRegisterGroupByID 按主键查询 ModbusDevicesRegisterGroup 记录，未找到时返回 gorm.ErrRecordNotFound
func FindModbusDevicesRegisterGroupByID(id interface{}) (*ModbusDevicesRegisterGroup, error) {
	var modbusDevicesRegisterGroup ModbusDevicesRegisterGroup
	err := ensureDB().Where("id = ?", id).First(&modbusDevicesRegisterGroup).Error
	return &modbusDevicesRegisterGroup, err
}

// ListModbusDevicesRegisterGroup 分页查询 ModbusDevicesRegisterGroup 列表，filters 为可选条件，total 为满足条件的总条数
func ListModbusDevicesRegisterGroup(page, size int, filters map[string]interface{}) ([]*ModbusDevicesRegisterGroup, int64, error) {
	var list []*ModbusDevicesRegisterGroup
	var total int64
	tx := applyFilters(ensureDB().Model(&ModbusDevicesRegisterGroup{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// ==================== mqttDeviceModel ====================

// Create 新增一条 MqttDevicesDataModel 记录
func (mqttDevicesDataModel *MqttDevicesDataModel) Create() error {
	return ensureDB().Create(mqttDevicesDataModel).Error
}

// Update 按主键全量更新 MqttDevicesDataModel 记录
func (mqttDevicesDataModel *MqttDevicesDataModel) Update() error {
	return ensureDB().Save(mqttDevicesDataModel).Error
}

// Delete 按主键删除 MqttDevicesDataModel 记录
func (mqttDevicesDataModel *MqttDevicesDataModel) Delete() error {
	return ensureDB().Delete(mqttDevicesDataModel).Error
}

// FindMqttDevicesDataModelByID 按主键查询 MqttDevicesDataModel 记录，未找到时返回 gorm.ErrRecordNotFound
func FindMqttDevicesDataModelByID(id interface{}) (*MqttDevicesDataModel, error) {
	var mqttDevicesDataModel MqttDevicesDataModel
	err := ensureDB().Where("id = ?", id).First(&mqttDevicesDataModel).Error
	return &mqttDevicesDataModel, err
}

// ListMqttDevicesDataModel 分页查询 MqttDevicesDataModel 列表，filters 为可选条件，total 为满足条件的总条数
func ListMqttDevicesDataModel(page, size int, filters map[string]interface{}) ([]*MqttDevicesDataModel, int64, error) {
	var list []*MqttDevicesDataModel
	var total int64
	tx := applyFilters(ensureDB().Model(&MqttDevicesDataModel{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// ==================== opcuaDeviceModel ====================

// Create 新增一条 OpcuaDevicesDataModel 记录
func (opcuaDevicesDataModel *OpcuaDevicesDataModel) Create() error {
	return ensureDB().Create(opcuaDevicesDataModel).Error
}

// Update 按主键全量更新 OpcuaDevicesDataModel 记录
func (opcuaDevicesDataModel *OpcuaDevicesDataModel) Update() error {
	return ensureDB().Save(opcuaDevicesDataModel).Error
}

// Delete 按主键删除 OpcuaDevicesDataModel 记录
func (opcuaDevicesDataModel *OpcuaDevicesDataModel) Delete() error {
	return ensureDB().Delete(opcuaDevicesDataModel).Error
}

// FindOpcuaDevicesDataModelByID 按主键查询 OpcuaDevicesDataModel 记录，未找到时返回 gorm.ErrRecordNotFound
func FindOpcuaDevicesDataModelByID(id interface{}) (*OpcuaDevicesDataModel, error) {
	var opcuaDevicesDataModel OpcuaDevicesDataModel
	err := ensureDB().Where("id = ?", id).First(&opcuaDevicesDataModel).Error
	return &opcuaDevicesDataModel, err
}

// ListOpcuaDevicesDataModel 分页查询 OpcuaDevicesDataModel 列表，filters 为可选条件，total 为满足条件的总条数
func ListOpcuaDevicesDataModel(page, size int, filters map[string]interface{}) ([]*OpcuaDevicesDataModel, int64, error) {
	var list []*OpcuaDevicesDataModel
	var total int64
	tx := applyFilters(ensureDB().Model(&OpcuaDevicesDataModel{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// ==================== projectMenuModel ====================

// Create 新增一条 ProjectMenuConfig 记录
func (projectMenuConfig *ProjectMenuConfig) Create() error {
	return ensureDB().Create(projectMenuConfig).Error
}

// Update 按主键全量更新 ProjectMenuConfig 记录
func (projectMenuConfig *ProjectMenuConfig) Update() error {
	return ensureDB().Save(projectMenuConfig).Error
}

// Delete 按主键删除 ProjectMenuConfig 记录
func (projectMenuConfig *ProjectMenuConfig) Delete() error {
	return ensureDB().Delete(projectMenuConfig).Error
}

// FindProjectMenuConfigByID 按主键查询 ProjectMenuConfig 记录，未找到时返回 gorm.ErrRecordNotFound
func FindProjectMenuConfigByID(id interface{}) (*ProjectMenuConfig, error) {
	var projectMenuConfig ProjectMenuConfig
	err := ensureDB().Where("id = ?", id).First(&projectMenuConfig).Error
	return &projectMenuConfig, err
}

// ListProjectMenuConfig 分页查询 ProjectMenuConfig 列表，filters 为可选条件，total 为满足条件的总条数
func ListProjectMenuConfig(page, size int, filters map[string]interface{}) ([]*ProjectMenuConfig, int64, error) {
	var list []*ProjectMenuConfig
	var total int64
	tx := applyFilters(ensureDB().Model(&ProjectMenuConfig{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// ==================== projectModel ====================

// Create 新增一条 ProjectLists 记录
func (projectLists *ProjectLists) Create() error {
	return ensureDB().Create(projectLists).Error
}

// Update 按主键全量更新 ProjectLists 记录
func (projectLists *ProjectLists) Update() error {
	return ensureDB().Save(projectLists).Error
}

// Delete 按主键删除 ProjectLists 记录
func (projectLists *ProjectLists) Delete() error {
	return ensureDB().Delete(projectLists).Error
}

// FindProjectListsByID 按主键查询 ProjectLists 记录，未找到时返回 gorm.ErrRecordNotFound
func FindProjectListsByID(id interface{}) (*ProjectLists, error) {
	var projectLists ProjectLists
	err := ensureDB().Where("id = ?", id).First(&projectLists).Error
	return &projectLists, err
}

// ListProjectLists 分页查询 ProjectLists 列表，filters 为可选条件，total 为满足条件的总条数
func ListProjectLists(page, size int, filters map[string]interface{}) ([]*ProjectLists, int64, error) {
	var list []*ProjectLists
	var total int64
	tx := applyFilters(ensureDB().Model(&ProjectLists{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// ==================== report ====================

// Create 新增一条 CustomReportDataSource 记录
func (customReportDataSource *CustomReportDataSource) Create() error {
	return ensureDB().Create(customReportDataSource).Error
}

// Update 按主键全量更新 CustomReportDataSource 记录
func (customReportDataSource *CustomReportDataSource) Update() error {
	return ensureDB().Save(customReportDataSource).Error
}

// Delete 按主键删除 CustomReportDataSource 记录
func (customReportDataSource *CustomReportDataSource) Delete() error {
	return ensureDB().Delete(customReportDataSource).Error
}

// FindCustomReportDataSourceByID 按主键查询 CustomReportDataSource 记录，未找到时返回 gorm.ErrRecordNotFound
func FindCustomReportDataSourceByID(id interface{}) (*CustomReportDataSource, error) {
	var customReportDataSource CustomReportDataSource
	err := ensureDB().Where("id = ?", id).First(&customReportDataSource).Error
	return &customReportDataSource, err
}

// ListCustomReportDataSource 分页查询 CustomReportDataSource 列表，filters 为可选条件，total 为满足条件的总条数
func ListCustomReportDataSource(page, size int, filters map[string]interface{}) ([]*CustomReportDataSource, int64, error) {
	var list []*CustomReportDataSource
	var total int64
	tx := applyFilters(ensureDB().Model(&CustomReportDataSource{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// Create 新增一条 CustomReportGroup 记录
func (customReportGroup *CustomReportGroup) Create() error {
	return ensureDB().Create(customReportGroup).Error
}

// Update 按主键全量更新 CustomReportGroup 记录
func (customReportGroup *CustomReportGroup) Update() error {
	return ensureDB().Save(customReportGroup).Error
}

// Delete 按主键删除 CustomReportGroup 记录
func (customReportGroup *CustomReportGroup) Delete() error {
	return ensureDB().Delete(customReportGroup).Error
}

// FindCustomReportGroupByID 按主键查询 CustomReportGroup 记录，未找到时返回 gorm.ErrRecordNotFound
func FindCustomReportGroupByID(id interface{}) (*CustomReportGroup, error) {
	var customReportGroup CustomReportGroup
	err := ensureDB().Where("id = ?", id).First(&customReportGroup).Error
	return &customReportGroup, err
}

// ListCustomReportGroup 分页查询 CustomReportGroup 列表，filters 为可选条件，total 为满足条件的总条数
func ListCustomReportGroup(page, size int, filters map[string]interface{}) ([]*CustomReportGroup, int64, error) {
	var list []*CustomReportGroup
	var total int64
	tx := applyFilters(ensureDB().Model(&CustomReportGroup{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// Create 新增一条 CustomReportEvent 记录
func (customReportEvent *CustomReportEvent) Create() error {
	return ensureDB().Create(customReportEvent).Error
}

// Update 按主键全量更新 CustomReportEvent 记录
func (customReportEvent *CustomReportEvent) Update() error {
	return ensureDB().Save(customReportEvent).Error
}

// Delete 按主键删除 CustomReportEvent 记录
func (customReportEvent *CustomReportEvent) Delete() error {
	return ensureDB().Delete(customReportEvent).Error
}

// FindCustomReportEventByID 按主键查询 CustomReportEvent 记录，未找到时返回 gorm.ErrRecordNotFound
func FindCustomReportEventByID(id interface{}) (*CustomReportEvent, error) {
	var customReportEvent CustomReportEvent
	err := ensureDB().Where("id = ?", id).First(&customReportEvent).Error
	return &customReportEvent, err
}

// ListCustomReportEvent 分页查询 CustomReportEvent 列表，filters 为可选条件，total 为满足条件的总条数
func ListCustomReportEvent(page, size int, filters map[string]interface{}) ([]*CustomReportEvent, int64, error) {
	var list []*CustomReportEvent
	var total int64
	tx := applyFilters(ensureDB().Model(&CustomReportEvent{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// Create 新增一条 CustomReportRun 记录
func (customReportRun *CustomReportRun) Create() error {
	return ensureDB().Create(customReportRun).Error
}

// Update 按主键全量更新 CustomReportRun 记录
func (customReportRun *CustomReportRun) Update() error {
	return ensureDB().Save(customReportRun).Error
}

// Delete 按主键删除 CustomReportRun 记录
func (customReportRun *CustomReportRun) Delete() error {
	return ensureDB().Delete(customReportRun).Error
}

// FindCustomReportRunByID 按主键查询 CustomReportRun 记录，未找到时返回 gorm.ErrRecordNotFound
func FindCustomReportRunByID(id interface{}) (*CustomReportRun, error) {
	var customReportRun CustomReportRun
	err := ensureDB().Where("id = ?", id).First(&customReportRun).Error
	return &customReportRun, err
}

// ListCustomReportRun 分页查询 CustomReportRun 列表，filters 为可选条件，total 为满足条件的总条数
func ListCustomReportRun(page, size int, filters map[string]interface{}) ([]*CustomReportRun, int64, error) {
	var list []*CustomReportRun
	var total int64
	tx := applyFilters(ensureDB().Model(&CustomReportRun{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// Create 新增一条 CustomReportRetention 记录
func (customReportRetention *CustomReportRetention) Create() error {
	return ensureDB().Create(customReportRetention).Error
}

// Update 按主键全量更新 CustomReportRetention 记录
func (customReportRetention *CustomReportRetention) Update() error {
	return ensureDB().Save(customReportRetention).Error
}

// Delete 按主键删除 CustomReportRetention 记录
func (customReportRetention *CustomReportRetention) Delete() error {
	return ensureDB().Delete(customReportRetention).Error
}

// FindCustomReportRetentionByID 按主键查询 CustomReportRetention 记录，未找到时返回 gorm.ErrRecordNotFound
func FindCustomReportRetentionByID(id interface{}) (*CustomReportRetention, error) {
	var customReportRetention CustomReportRetention
	err := ensureDB().Where("id = ?", id).First(&customReportRetention).Error
	return &customReportRetention, err
}

// ListCustomReportRetention 分页查询 CustomReportRetention 列表，filters 为可选条件，total 为满足条件的总条数
func ListCustomReportRetention(page, size int, filters map[string]interface{}) ([]*CustomReportRetention, int64, error) {
	var list []*CustomReportRetention
	var total int64
	tx := applyFilters(ensureDB().Model(&CustomReportRetention{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// Create 新增一条 CustomReportFillRecord 记录
func (customReportFillRecord *CustomReportFillRecord) Create() error {
	return ensureDB().Create(customReportFillRecord).Error
}

// Update 按主键全量更新 CustomReportFillRecord 记录
func (customReportFillRecord *CustomReportFillRecord) Update() error {
	return ensureDB().Save(customReportFillRecord).Error
}

// Delete 按主键删除 CustomReportFillRecord 记录
func (customReportFillRecord *CustomReportFillRecord) Delete() error {
	return ensureDB().Delete(customReportFillRecord).Error
}

// FindCustomReportFillRecordByID 按主键查询 CustomReportFillRecord 记录，未找到时返回 gorm.ErrRecordNotFound
func FindCustomReportFillRecordByID(id interface{}) (*CustomReportFillRecord, error) {
	var customReportFillRecord CustomReportFillRecord
	err := ensureDB().Where("id = ?", id).First(&customReportFillRecord).Error
	return &customReportFillRecord, err
}

// ListCustomReportFillRecord 分页查询 CustomReportFillRecord 列表，filters 为可选条件，total 为满足条件的总条数
func ListCustomReportFillRecord(page, size int, filters map[string]interface{}) ([]*CustomReportFillRecord, int64, error) {
	var list []*CustomReportFillRecord
	var total int64
	tx := applyFilters(ensureDB().Model(&CustomReportFillRecord{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// Create 新增一条 CustomReportTemplate 记录
func (customReportTemplate *CustomReportTemplate) Create() error {
	return ensureDB().Create(customReportTemplate).Error
}

// Update 按主键全量更新 CustomReportTemplate 记录
func (customReportTemplate *CustomReportTemplate) Update() error {
	return ensureDB().Save(customReportTemplate).Error
}

// Delete 按主键删除 CustomReportTemplate 记录
func (customReportTemplate *CustomReportTemplate) Delete() error {
	return ensureDB().Delete(customReportTemplate).Error
}

// FindCustomReportTemplateByID 按主键查询 CustomReportTemplate 记录，未找到时返回 gorm.ErrRecordNotFound
func FindCustomReportTemplateByID(id interface{}) (*CustomReportTemplate, error) {
	var customReportTemplate CustomReportTemplate
	err := ensureDB().Where("id = ?", id).First(&customReportTemplate).Error
	return &customReportTemplate, err
}

// ListCustomReportTemplate 分页查询 CustomReportTemplate 列表，filters 为可选条件，total 为满足条件的总条数
func ListCustomReportTemplate(page, size int, filters map[string]interface{}) ([]*CustomReportTemplate, int64, error) {
	var list []*CustomReportTemplate
	var total int64
	tx := applyFilters(ensureDB().Model(&CustomReportTemplate{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// Create 新增一条 CustomReportTemplateVersion 记录
func (customReportTemplateVersion *CustomReportTemplateVersion) Create() error {
	return ensureDB().Create(customReportTemplateVersion).Error
}

// Update 按主键全量更新 CustomReportTemplateVersion 记录
func (customReportTemplateVersion *CustomReportTemplateVersion) Update() error {
	return ensureDB().Save(customReportTemplateVersion).Error
}

// Delete 按主键删除 CustomReportTemplateVersion 记录
func (customReportTemplateVersion *CustomReportTemplateVersion) Delete() error {
	return ensureDB().Delete(customReportTemplateVersion).Error
}

// FindCustomReportTemplateVersionByID 按主键查询 CustomReportTemplateVersion 记录，未找到时返回 gorm.ErrRecordNotFound
func FindCustomReportTemplateVersionByID(id interface{}) (*CustomReportTemplateVersion, error) {
	var customReportTemplateVersion CustomReportTemplateVersion
	err := ensureDB().Where("id = ?", id).First(&customReportTemplateVersion).Error
	return &customReportTemplateVersion, err
}

// ListCustomReportTemplateVersion 分页查询 CustomReportTemplateVersion 列表，filters 为可选条件，total 为满足条件的总条数
func ListCustomReportTemplateVersion(page, size int, filters map[string]interface{}) ([]*CustomReportTemplateVersion, int64, error) {
	var list []*CustomReportTemplateVersion
	var total int64
	tx := applyFilters(ensureDB().Model(&CustomReportTemplateVersion{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// ==================== reportQueryScheme ====================

// Create 新增一条 ReportQueryScheme 记录
func (reportQueryScheme *ReportQueryScheme) Create() error {
	return ensureDB().Create(reportQueryScheme).Error
}

// Update 按主键全量更新 ReportQueryScheme 记录
func (reportQueryScheme *ReportQueryScheme) Update() error {
	return ensureDB().Save(reportQueryScheme).Error
}

// Delete 按主键删除 ReportQueryScheme 记录
func (reportQueryScheme *ReportQueryScheme) Delete() error {
	return ensureDB().Delete(reportQueryScheme).Error
}

// FindReportQuerySchemeByID 按主键查询 ReportQueryScheme 记录，未找到时返回 gorm.ErrRecordNotFound
func FindReportQuerySchemeByID(id interface{}) (*ReportQueryScheme, error) {
	var reportQueryScheme ReportQueryScheme
	err := ensureDB().Where("id = ?", id).First(&reportQueryScheme).Error
	return &reportQueryScheme, err
}

// ListReportQueryScheme 分页查询 ReportQueryScheme 列表，filters 为可选条件，total 为满足条件的总条数
func ListReportQueryScheme(page, size int, filters map[string]interface{}) ([]*ReportQueryScheme, int64, error) {
	var list []*ReportQueryScheme
	var total int64
	tx := applyFilters(ensureDB().Model(&ReportQueryScheme{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// ==================== reportTempleteModel ====================

// Create 新增一条 ReportTemplete 记录
func (reportTemplete *ReportTemplete) Create() error {
	return ensureDB().Create(reportTemplete).Error
}

// Update 按主键全量更新 ReportTemplete 记录
func (reportTemplete *ReportTemplete) Update() error {
	return ensureDB().Save(reportTemplete).Error
}

// Delete 按主键删除 ReportTemplete 记录
func (reportTemplete *ReportTemplete) Delete() error {
	return ensureDB().Delete(reportTemplete).Error
}

// FindReportTempleteByID 按主键查询 ReportTemplete 记录，未找到时返回 gorm.ErrRecordNotFound
func FindReportTempleteByID(id interface{}) (*ReportTemplete, error) {
	var reportTemplete ReportTemplete
	err := ensureDB().Where("id = ?", id).First(&reportTemplete).Error
	return &reportTemplete, err
}

// ListReportTemplete 分页查询 ReportTemplete 列表，filters 为可选条件，total 为满足条件的总条数
func ListReportTemplete(page, size int, filters map[string]interface{}) ([]*ReportTemplete, int64, error) {
	var list []*ReportTemplete
	var total int64
	tx := applyFilters(ensureDB().Model(&ReportTemplete{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// ==================== runtimeLogModel ====================

// Create 新增一条 RuntimeLogEvent 记录
func (runtimeLogEvent *RuntimeLogEvent) Create() error {
	return ensureDB().Create(runtimeLogEvent).Error
}

// Update 按主键全量更新 RuntimeLogEvent 记录
func (runtimeLogEvent *RuntimeLogEvent) Update() error {
	return ensureDB().Save(runtimeLogEvent).Error
}

// Delete 按主键删除 RuntimeLogEvent 记录
func (runtimeLogEvent *RuntimeLogEvent) Delete() error {
	return ensureDB().Delete(runtimeLogEvent).Error
}

// FindRuntimeLogEventByID 按主键查询 RuntimeLogEvent 记录，未找到时返回 gorm.ErrRecordNotFound
func FindRuntimeLogEventByID(id interface{}) (*RuntimeLogEvent, error) {
	var runtimeLogEvent RuntimeLogEvent
	err := ensureDB().Where("id = ?", id).First(&runtimeLogEvent).Error
	return &runtimeLogEvent, err
}

// ListRuntimeLogEvent 分页查询 RuntimeLogEvent 列表，filters 为可选条件，total 为满足条件的总条数
func ListRuntimeLogEvent(page, size int, filters map[string]interface{}) ([]*RuntimeLogEvent, int64, error) {
	var list []*RuntimeLogEvent
	var total int64
	tx := applyFilters(ensureDB().Model(&RuntimeLogEvent{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// ==================== sl651DeviceModel ====================

// Create 新增一条 Sl651DevicesDataModel 记录
func (sl651DevicesDataModel *Sl651DevicesDataModel) Create() error {
	return ensureDB().Create(sl651DevicesDataModel).Error
}

// Update 按主键全量更新 Sl651DevicesDataModel 记录
func (sl651DevicesDataModel *Sl651DevicesDataModel) Update() error {
	return ensureDB().Save(sl651DevicesDataModel).Error
}

// Delete 按主键删除 Sl651DevicesDataModel 记录
func (sl651DevicesDataModel *Sl651DevicesDataModel) Delete() error {
	return ensureDB().Delete(sl651DevicesDataModel).Error
}

// FindSl651DevicesDataModelByID 按主键查询 Sl651DevicesDataModel 记录，未找到时返回 gorm.ErrRecordNotFound
func FindSl651DevicesDataModelByID(id interface{}) (*Sl651DevicesDataModel, error) {
	var sl651DevicesDataModel Sl651DevicesDataModel
	err := ensureDB().Where("id = ?", id).First(&sl651DevicesDataModel).Error
	return &sl651DevicesDataModel, err
}

// ListSl651DevicesDataModel 分页查询 Sl651DevicesDataModel 列表，filters 为可选条件，total 为满足条件的总条数
func ListSl651DevicesDataModel(page, size int, filters map[string]interface{}) ([]*Sl651DevicesDataModel, int64, error) {
	var list []*Sl651DevicesDataModel
	var total int64
	tx := applyFilters(ensureDB().Model(&Sl651DevicesDataModel{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// ==================== snmpDeviceModel ====================

// Create 新增一条 SnmpDevicesDataModel 记录
func (snmpDevicesDataModel *SnmpDevicesDataModel) Create() error {
	return ensureDB().Create(snmpDevicesDataModel).Error
}

// Update 按主键全量更新 SnmpDevicesDataModel 记录
func (snmpDevicesDataModel *SnmpDevicesDataModel) Update() error {
	return ensureDB().Save(snmpDevicesDataModel).Error
}

// Delete 按主键删除 SnmpDevicesDataModel 记录
func (snmpDevicesDataModel *SnmpDevicesDataModel) Delete() error {
	return ensureDB().Delete(snmpDevicesDataModel).Error
}

// FindSnmpDevicesDataModelByID 按主键查询 SnmpDevicesDataModel 记录，未找到时返回 gorm.ErrRecordNotFound
func FindSnmpDevicesDataModelByID(id interface{}) (*SnmpDevicesDataModel, error) {
	var snmpDevicesDataModel SnmpDevicesDataModel
	err := ensureDB().Where("id = ?", id).First(&snmpDevicesDataModel).Error
	return &snmpDevicesDataModel, err
}

// ListSnmpDevicesDataModel 分页查询 SnmpDevicesDataModel 列表，filters 为可选条件，total 为满足条件的总条数
func ListSnmpDevicesDataModel(page, size int, filters map[string]interface{}) ([]*SnmpDevicesDataModel, int64, error) {
	var list []*SnmpDevicesDataModel
	var total int64
	tx := applyFilters(ensureDB().Model(&SnmpDevicesDataModel{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// ==================== sqlReportTempleteModel ====================

// Create 新增一条 SqlReportTemplete 记录
func (sqlReportTemplete *SqlReportTemplete) Create() error {
	return ensureDB().Create(sqlReportTemplete).Error
}

// Update 按主键全量更新 SqlReportTemplete 记录
func (sqlReportTemplete *SqlReportTemplete) Update() error {
	return ensureDB().Save(sqlReportTemplete).Error
}

// Delete 按主键删除 SqlReportTemplete 记录
func (sqlReportTemplete *SqlReportTemplete) Delete() error {
	return ensureDB().Delete(sqlReportTemplete).Error
}

// FindSqlReportTempleteByID 按主键查询 SqlReportTemplete 记录，未找到时返回 gorm.ErrRecordNotFound
func FindSqlReportTempleteByID(id interface{}) (*SqlReportTemplete, error) {
	var sqlReportTemplete SqlReportTemplete
	err := ensureDB().Where("id = ?", id).First(&sqlReportTemplete).Error
	return &sqlReportTemplete, err
}

// ListSqlReportTemplete 分页查询 SqlReportTemplete 列表，filters 为可选条件，total 为满足条件的总条数
func ListSqlReportTemplete(page, size int, filters map[string]interface{}) ([]*SqlReportTemplete, int64, error) {
	var list []*SqlReportTemplete
	var total int64
	tx := applyFilters(ensureDB().Model(&SqlReportTemplete{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// ==================== systemDataInterfaceModel ====================

// Create 新增一条 SystemDataInterface 记录
func (systemDataInterface *SystemDataInterface) Create() error {
	return ensureDB().Create(systemDataInterface).Error
}

// Update 按主键全量更新 SystemDataInterface 记录
func (systemDataInterface *SystemDataInterface) Update() error {
	return ensureDB().Save(systemDataInterface).Error
}

// Delete 按主键删除 SystemDataInterface 记录
func (systemDataInterface *SystemDataInterface) Delete() error {
	return ensureDB().Delete(systemDataInterface).Error
}

// FindSystemDataInterfaceByID 按主键查询 SystemDataInterface 记录，未找到时返回 gorm.ErrRecordNotFound
func FindSystemDataInterfaceByID(id interface{}) (*SystemDataInterface, error) {
	var systemDataInterface SystemDataInterface
	err := ensureDB().Where("id = ?", id).First(&systemDataInterface).Error
	return &systemDataInterface, err
}

// ListSystemDataInterface 分页查询 SystemDataInterface 列表，filters 为可选条件，total 为满足条件的总条数
func ListSystemDataInterface(page, size int, filters map[string]interface{}) ([]*SystemDataInterface, int64, error) {
	var list []*SystemDataInterface
	var total int64
	tx := applyFilters(ensureDB().Model(&SystemDataInterface{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// ==================== systemDataModel ====================

// Create 新增一条 DeviceRealData 记录
func (deviceRealData *DeviceRealData) Create() error {
	return ensureDB().Create(deviceRealData).Error
}

// Update 按主键全量更新 DeviceRealData 记录
func (deviceRealData *DeviceRealData) Update() error {
	return ensureDB().Save(deviceRealData).Error
}

// Delete 按主键删除 DeviceRealData 记录
func (deviceRealData *DeviceRealData) Delete() error {
	return ensureDB().Delete(deviceRealData).Error
}

// FindDeviceRealDataByID 按主键查询 DeviceRealData 记录，未找到时返回 gorm.ErrRecordNotFound
func FindDeviceRealDataByID(id interface{}) (*DeviceRealData, error) {
	var deviceRealData DeviceRealData
	err := ensureDB().Where("id = ?", id).First(&deviceRealData).Error
	return &deviceRealData, err
}

// ListDeviceRealData 分页查询 DeviceRealData 列表，filters 为可选条件，total 为满足条件的总条数
func ListDeviceRealData(page, size int, filters map[string]interface{}) ([]*DeviceRealData, int64, error) {
	var list []*DeviceRealData
	var total int64
	tx := applyFilters(ensureDB().Model(&DeviceRealData{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// Create 新增一条 SystemDataModel 记录
func (systemDataModel *SystemDataModel) Create() error {
	return ensureDB().Create(systemDataModel).Error
}

// Update 按主键全量更新 SystemDataModel 记录
func (systemDataModel *SystemDataModel) Update() error {
	return ensureDB().Save(systemDataModel).Error
}

// Delete 按主键删除 SystemDataModel 记录
func (systemDataModel *SystemDataModel) Delete() error {
	return ensureDB().Delete(systemDataModel).Error
}

// FindSystemDataModelByID 按主键查询 SystemDataModel 记录，未找到时返回 gorm.ErrRecordNotFound
func FindSystemDataModelByID(id interface{}) (*SystemDataModel, error) {
	var systemDataModel SystemDataModel
	err := ensureDB().Where("id = ?", id).First(&systemDataModel).Error
	return &systemDataModel, err
}

// ListSystemDataModel 分页查询 SystemDataModel 列表，filters 为可选条件，total 为满足条件的总条数
func ListSystemDataModel(page, size int, filters map[string]interface{}) ([]*SystemDataModel, int64, error) {
	var list []*SystemDataModel
	var total int64
	tx := applyFilters(ensureDB().Model(&SystemDataModel{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// ==================== systemDataTempleteModel ====================

// Create 新增一条 SystemDataTemplete 记录
func (systemDataTemplete *SystemDataTemplete) Create() error {
	return ensureDB().Create(systemDataTemplete).Error
}

// Update 按主键全量更新 SystemDataTemplete 记录
func (systemDataTemplete *SystemDataTemplete) Update() error {
	return ensureDB().Save(systemDataTemplete).Error
}

// Delete 按主键删除 SystemDataTemplete 记录
func (systemDataTemplete *SystemDataTemplete) Delete() error {
	return ensureDB().Delete(systemDataTemplete).Error
}

// FindSystemDataTempleteByID 按主键查询 SystemDataTemplete 记录，未找到时返回 gorm.ErrRecordNotFound
func FindSystemDataTempleteByID(id interface{}) (*SystemDataTemplete, error) {
	var systemDataTemplete SystemDataTemplete
	err := ensureDB().Where("id = ?", id).First(&systemDataTemplete).Error
	return &systemDataTemplete, err
}

// ListSystemDataTemplete 分页查询 SystemDataTemplete 列表，filters 为可选条件，total 为满足条件的总条数
func ListSystemDataTemplete(page, size int, filters map[string]interface{}) ([]*SystemDataTemplete, int64, error) {
	var list []*SystemDataTemplete
	var total int64
	tx := applyFilters(ensureDB().Model(&SystemDataTemplete{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// ==================== systemImageModel ====================

// Create 新增一条 SystemImge 记录
func (systemImge *SystemImge) Create() error {
	return ensureDB().Create(systemImge).Error
}

// Update 按主键全量更新 SystemImge 记录
func (systemImge *SystemImge) Update() error {
	return ensureDB().Save(systemImge).Error
}

// Delete 按主键删除 SystemImge 记录
func (systemImge *SystemImge) Delete() error {
	return ensureDB().Delete(systemImge).Error
}

// FindSystemImgeByID 按主键查询 SystemImge 记录，未找到时返回 gorm.ErrRecordNotFound
func FindSystemImgeByID(id interface{}) (*SystemImge, error) {
	var systemImge SystemImge
	err := ensureDB().Where("id = ?", id).First(&systemImge).Error
	return &systemImge, err
}

// ListSystemImge 分页查询 SystemImge 列表，filters 为可选条件，total 为满足条件的总条数
func ListSystemImge(page, size int, filters map[string]interface{}) ([]*SystemImge, int64, error) {
	var list []*SystemImge
	var total int64
	tx := applyFilters(ensureDB().Model(&SystemImge{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// ==================== systemModel ====================

// Create 新增一条 MonitorList 记录
func (monitorList *MonitorList) Create() error {
	return ensureDB().Create(monitorList).Error
}

// Update 按主键全量更新 MonitorList 记录
func (monitorList *MonitorList) Update() error {
	return ensureDB().Save(monitorList).Error
}

// Delete 按主键删除 MonitorList 记录
func (monitorList *MonitorList) Delete() error {
	return ensureDB().Delete(monitorList).Error
}

// FindMonitorListByID 按主键查询 MonitorList 记录，未找到时返回 gorm.ErrRecordNotFound
func FindMonitorListByID(id interface{}) (*MonitorList, error) {
	var monitorList MonitorList
	err := ensureDB().Where("id = ?", id).First(&monitorList).Error
	return &monitorList, err
}

// ListMonitorList 分页查询 MonitorList 列表，filters 为可选条件，total 为满足条件的总条数
func ListMonitorList(page, size int, filters map[string]interface{}) ([]*MonitorList, int64, error) {
	var list []*MonitorList
	var total int64
	tx := applyFilters(ensureDB().Model(&MonitorList{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// Create 新增一条 OutConnectList 记录
func (outConnectList *OutConnectList) Create() error {
	return ensureDB().Create(outConnectList).Error
}

// Update 按主键全量更新 OutConnectList 记录
func (outConnectList *OutConnectList) Update() error {
	return ensureDB().Save(outConnectList).Error
}

// Delete 按主键删除 OutConnectList 记录
func (outConnectList *OutConnectList) Delete() error {
	return ensureDB().Delete(outConnectList).Error
}

// FindOutConnectListByID 按主键查询 OutConnectList 记录，未找到时返回 gorm.ErrRecordNotFound
func FindOutConnectListByID(id interface{}) (*OutConnectList, error) {
	var outConnectList OutConnectList
	err := ensureDB().Where("id = ?", id).First(&outConnectList).Error
	return &outConnectList, err
}

// ListOutConnectList 分页查询 OutConnectList 列表，filters 为可选条件，total 为满足条件的总条数
func ListOutConnectList(page, size int, filters map[string]interface{}) ([]*OutConnectList, int64, error) {
	var list []*OutConnectList
	var total int64
	tx := applyFilters(ensureDB().Model(&OutConnectList{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// Create 新增一条 RedundancyHeartbeat 记录
func (redundancyHeartbeat *RedundancyHeartbeat) Create() error {
	return ensureDB().Create(redundancyHeartbeat).Error
}

// Update 按主键全量更新 RedundancyHeartbeat 记录
func (redundancyHeartbeat *RedundancyHeartbeat) Update() error {
	return ensureDB().Save(redundancyHeartbeat).Error
}

// Delete 按主键删除 RedundancyHeartbeat 记录
func (redundancyHeartbeat *RedundancyHeartbeat) Delete() error {
	return ensureDB().Delete(redundancyHeartbeat).Error
}

// FindRedundancyHeartbeatByID 按主键查询 RedundancyHeartbeat 记录，未找到时返回 gorm.ErrRecordNotFound
func FindRedundancyHeartbeatByID(id interface{}) (*RedundancyHeartbeat, error) {
	var redundancyHeartbeat RedundancyHeartbeat
	err := ensureDB().Where("id = ?", id).First(&redundancyHeartbeat).Error
	return &redundancyHeartbeat, err
}

// ListRedundancyHeartbeat 分页查询 RedundancyHeartbeat 列表，filters 为可选条件，total 为满足条件的总条数
func ListRedundancyHeartbeat(page, size int, filters map[string]interface{}) ([]*RedundancyHeartbeat, int64, error) {
	var list []*RedundancyHeartbeat
	var total int64
	tx := applyFilters(ensureDB().Model(&RedundancyHeartbeat{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// Create 新增一条 RolesList 记录
func (rolesList *RolesList) Create() error {
	return ensureDB().Create(rolesList).Error
}

// Update 按主键全量更新 RolesList 记录
func (rolesList *RolesList) Update() error {
	return ensureDB().Save(rolesList).Error
}

// Delete 按主键删除 RolesList 记录
func (rolesList *RolesList) Delete() error {
	return ensureDB().Delete(rolesList).Error
}

// FindRolesListByID 按主键查询 RolesList 记录，未找到时返回 gorm.ErrRecordNotFound
func FindRolesListByID(id interface{}) (*RolesList, error) {
	var rolesList RolesList
	err := ensureDB().Where("id = ?", id).First(&rolesList).Error
	return &rolesList, err
}

// ListRolesList 分页查询 RolesList 列表，filters 为可选条件，total 为满足条件的总条数
func ListRolesList(page, size int, filters map[string]interface{}) ([]*RolesList, int64, error) {
	var list []*RolesList
	var total int64
	tx := applyFilters(ensureDB().Model(&RolesList{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// ==================== taskPlanModel ====================

// Create 新增一条 TaskPlanList 记录
func (taskPlanList *TaskPlanList) Create() error {
	return ensureDB().Create(taskPlanList).Error
}

// Update 按主键全量更新 TaskPlanList 记录
func (taskPlanList *TaskPlanList) Update() error {
	return ensureDB().Save(taskPlanList).Error
}

// Delete 按主键删除 TaskPlanList 记录
func (taskPlanList *TaskPlanList) Delete() error {
	return ensureDB().Delete(taskPlanList).Error
}

// FindTaskPlanListByID 按主键查询 TaskPlanList 记录，未找到时返回 gorm.ErrRecordNotFound
func FindTaskPlanListByID(id interface{}) (*TaskPlanList, error) {
	var taskPlanList TaskPlanList
	err := ensureDB().Where("id = ?", id).First(&taskPlanList).Error
	return &taskPlanList, err
}

// ListTaskPlanList 分页查询 TaskPlanList 列表，filters 为可选条件，total 为满足条件的总条数
func ListTaskPlanList(page, size int, filters map[string]interface{}) ([]*TaskPlanList, int64, error) {
	var list []*TaskPlanList
	var total int64
	tx := applyFilters(ensureDB().Model(&TaskPlanList{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// ==================== user ====================

// Create 新增一条 UserApiAccessToken 记录
func (userApiAccessToken *UserApiAccessToken) Create() error {
	return ensureDB().Create(userApiAccessToken).Error
}

// Update 按主键全量更新 UserApiAccessToken 记录
func (userApiAccessToken *UserApiAccessToken) Update() error {
	return ensureDB().Save(userApiAccessToken).Error
}

// Delete 按主键删除 UserApiAccessToken 记录
func (userApiAccessToken *UserApiAccessToken) Delete() error {
	return ensureDB().Delete(userApiAccessToken).Error
}

// FindUserApiAccessTokenByID 按主键查询 UserApiAccessToken 记录，未找到时返回 gorm.ErrRecordNotFound
func FindUserApiAccessTokenByID(id interface{}) (*UserApiAccessToken, error) {
	var userApiAccessToken UserApiAccessToken
	err := ensureDB().Where("id = ?", id).First(&userApiAccessToken).Error
	return &userApiAccessToken, err
}

// ListUserApiAccessToken 分页查询 UserApiAccessToken 列表，filters 为可选条件，total 为满足条件的总条数
func ListUserApiAccessToken(page, size int, filters map[string]interface{}) ([]*UserApiAccessToken, int64, error) {
	var list []*UserApiAccessToken
	var total int64
	tx := applyFilters(ensureDB().Model(&UserApiAccessToken{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// Create 新增一条 ProjectUser 记录
func (projectUser *ProjectUser) Create() error {
	return ensureDB().Create(projectUser).Error
}

// Update 按主键全量更新 ProjectUser 记录
func (projectUser *ProjectUser) Update() error {
	return ensureDB().Save(projectUser).Error
}

// Delete 按主键删除 ProjectUser 记录
func (projectUser *ProjectUser) Delete() error {
	return ensureDB().Delete(projectUser).Error
}

// FindProjectUserByID 按主键查询 ProjectUser 记录，未找到时返回 gorm.ErrRecordNotFound
func FindProjectUserByID(id interface{}) (*ProjectUser, error) {
	var projectUser ProjectUser
	err := ensureDB().Where("id = ?", id).First(&projectUser).Error
	return &projectUser, err
}

// ListProjectUser 分页查询 ProjectUser 列表，filters 为可选条件，total 为满足条件的总条数
func ListProjectUser(page, size int, filters map[string]interface{}) ([]*ProjectUser, int64, error) {
	var list []*ProjectUser
	var total int64
	tx := applyFilters(ensureDB().Model(&ProjectUser{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// Create 新增一条 User 记录
func (user *User) Create() error {
	return ensureDB().Create(user).Error
}

// Update 按主键全量更新 User 记录
func (user *User) Update() error {
	return ensureDB().Save(user).Error
}

// Delete 按主键删除 User 记录
func (user *User) Delete() error {
	return ensureDB().Delete(user).Error
}

// FindUserByID 按主键查询 User 记录，未找到时返回 gorm.ErrRecordNotFound
func FindUserByID(id interface{}) (*User, error) {
	var user User
	err := ensureDB().Where("id = ?", id).First(&user).Error
	return &user, err
}

// ListUser 分页查询 User 列表，filters 为可选条件，total 为满足条件的总条数
func ListUser(page, size int, filters map[string]interface{}) ([]*User, int64, error) {
	var list []*User
	var total int64
	tx := applyFilters(ensureDB().Model(&User{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// ==================== videoAlarmModel ====================

// Create 新增一条 VideoAlarmRecords 记录
func (videoAlarmRecords *VideoAlarmRecords) Create() error {
	return ensureDB().Create(videoAlarmRecords).Error
}

// Update 按主键全量更新 VideoAlarmRecords 记录
func (videoAlarmRecords *VideoAlarmRecords) Update() error {
	return ensureDB().Save(videoAlarmRecords).Error
}

// Delete 按主键删除 VideoAlarmRecords 记录
func (videoAlarmRecords *VideoAlarmRecords) Delete() error {
	return ensureDB().Delete(videoAlarmRecords).Error
}

// FindVideoAlarmRecordsByID 按主键查询 VideoAlarmRecords 记录，未找到时返回 gorm.ErrRecordNotFound
func FindVideoAlarmRecordsByID(id interface{}) (*VideoAlarmRecords, error) {
	var videoAlarmRecords VideoAlarmRecords
	err := ensureDB().Where("id = ?", id).First(&videoAlarmRecords).Error
	return &videoAlarmRecords, err
}

// ListVideoAlarmRecords 分页查询 VideoAlarmRecords 列表，filters 为可选条件，total 为满足条件的总条数
func ListVideoAlarmRecords(page, size int, filters map[string]interface{}) ([]*VideoAlarmRecords, int64, error) {
	var list []*VideoAlarmRecords
	var total int64
	tx := applyFilters(ensureDB().Model(&VideoAlarmRecords{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// Create 新增一条 Gb28181AlarmEvent 记录
func (gb28181AlarmEvent *Gb28181AlarmEvent) Create() error {
	return ensureDB().Create(gb28181AlarmEvent).Error
}

// Update 按主键全量更新 Gb28181AlarmEvent 记录
func (gb28181AlarmEvent *Gb28181AlarmEvent) Update() error {
	return ensureDB().Save(gb28181AlarmEvent).Error
}

// Delete 按主键删除 Gb28181AlarmEvent 记录
func (gb28181AlarmEvent *Gb28181AlarmEvent) Delete() error {
	return ensureDB().Delete(gb28181AlarmEvent).Error
}

// FindGb28181AlarmEventByID 按主键查询 Gb28181AlarmEvent 记录，未找到时返回 gorm.ErrRecordNotFound
func FindGb28181AlarmEventByID(id interface{}) (*Gb28181AlarmEvent, error) {
	var gb28181AlarmEvent Gb28181AlarmEvent
	err := ensureDB().Where("id = ?", id).First(&gb28181AlarmEvent).Error
	return &gb28181AlarmEvent, err
}

// ListGb28181AlarmEvent 分页查询 Gb28181AlarmEvent 列表，filters 为可选条件，total 为满足条件的总条数
func ListGb28181AlarmEvent(page, size int, filters map[string]interface{}) ([]*Gb28181AlarmEvent, int64, error) {
	var list []*Gb28181AlarmEvent
	var total int64
	tx := applyFilters(ensureDB().Model(&Gb28181AlarmEvent{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// ==================== videoModel ====================

// Create 新增一条 ProjectVideoList 记录
func (projectVideoList *ProjectVideoList) Create() error {
	return ensureDB().Create(projectVideoList).Error
}

// Update 按主键全量更新 ProjectVideoList 记录
func (projectVideoList *ProjectVideoList) Update() error {
	return ensureDB().Save(projectVideoList).Error
}

// Delete 按主键删除 ProjectVideoList 记录
func (projectVideoList *ProjectVideoList) Delete() error {
	return ensureDB().Delete(projectVideoList).Error
}

// FindProjectVideoListByID 按主键查询 ProjectVideoList 记录，未找到时返回 gorm.ErrRecordNotFound
func FindProjectVideoListByID(id interface{}) (*ProjectVideoList, error) {
	var projectVideoList ProjectVideoList
	err := ensureDB().Where("id = ?", id).First(&projectVideoList).Error
	return &projectVideoList, err
}

// ListProjectVideoList 分页查询 ProjectVideoList 列表，filters 为可选条件，total 为满足条件的总条数
func ListProjectVideoList(page, size int, filters map[string]interface{}) ([]*ProjectVideoList, int64, error) {
	var list []*ProjectVideoList
	var total int64
	tx := applyFilters(ensureDB().Model(&ProjectVideoList{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// Create 新增一条 Gb28181Position 记录
func (gb28181Position *Gb28181Position) Create() error {
	return ensureDB().Create(gb28181Position).Error
}

// Update 按主键全量更新 Gb28181Position 记录
func (gb28181Position *Gb28181Position) Update() error {
	return ensureDB().Save(gb28181Position).Error
}

// Delete 按主键删除 Gb28181Position 记录
func (gb28181Position *Gb28181Position) Delete() error {
	return ensureDB().Delete(gb28181Position).Error
}

// FindGb28181PositionByID 按主键查询 Gb28181Position 记录，未找到时返回 gorm.ErrRecordNotFound
func FindGb28181PositionByID(id interface{}) (*Gb28181Position, error) {
	var gb28181Position Gb28181Position
	err := ensureDB().Where("id = ?", id).First(&gb28181Position).Error
	return &gb28181Position, err
}

// ListGb28181Position 分页查询 Gb28181Position 列表，filters 为可选条件，total 为满足条件的总条数
func ListGb28181Position(page, size int, filters map[string]interface{}) ([]*Gb28181Position, int64, error) {
	var list []*Gb28181Position
	var total int64
	tx := applyFilters(ensureDB().Model(&Gb28181Position{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// Create 新增一条 Gb28181PtzPosition 记录
func (gb28181PtzPosition *Gb28181PtzPosition) Create() error {
	return ensureDB().Create(gb28181PtzPosition).Error
}

// Update 按主键全量更新 Gb28181PtzPosition 记录
func (gb28181PtzPosition *Gb28181PtzPosition) Update() error {
	return ensureDB().Save(gb28181PtzPosition).Error
}

// Delete 按主键删除 Gb28181PtzPosition 记录
func (gb28181PtzPosition *Gb28181PtzPosition) Delete() error {
	return ensureDB().Delete(gb28181PtzPosition).Error
}

// FindGb28181PtzPositionByID 按主键查询 Gb28181PtzPosition 记录，未找到时返回 gorm.ErrRecordNotFound
func FindGb28181PtzPositionByID(id interface{}) (*Gb28181PtzPosition, error) {
	var gb28181PtzPosition Gb28181PtzPosition
	err := ensureDB().Where("id = ?", id).First(&gb28181PtzPosition).Error
	return &gb28181PtzPosition, err
}

// ListGb28181PtzPosition 分页查询 Gb28181PtzPosition 列表，filters 为可选条件，total 为满足条件的总条数
func ListGb28181PtzPosition(page, size int, filters map[string]interface{}) ([]*Gb28181PtzPosition, int64, error) {
	var list []*Gb28181PtzPosition
	var total int64
	tx := applyFilters(ensureDB().Model(&Gb28181PtzPosition{}), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

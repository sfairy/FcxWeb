// 按业务域拆分自 EntityCrud.go，保持全部对外符号与行为不变。
package models

import (
	"gorm.io/gorm"
)

// applyFilters 将过滤条件应用到查询：
// key 为列名（如 "project_uuid"）；值为字符串且以 "~" 前缀时使用模糊匹配，否则等值匹配。
func applyFilters(tx *gorm.DB, filters map[string]interface{}) *gorm.DB {
	for filtersKey, filtersValue := range filters {
		if filtersValue == nil {
			continue
		}
		if text, ok := filtersValue.(string); ok && len(text) > 1 && text[0] == '~' {
			tx = tx.Where(filtersKey+" LIKE ?", "%"+text[1:]+"%")
			continue
		}
		tx = tx.Where(filtersKey+" = ?", filtersValue)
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
func FindCustomDataByID(recordID interface{}) (*CustomData, error) {
	var customData CustomData
	err := ensureDB().Where("id = ?", recordID).First(&customData).Error
	return &customData, err
}

// ListCustomData 分页查询 CustomData 列表，filters 为可选条件，total 为满足条件的总条数
func ListCustomData(page, size int, filters map[string]interface{}) ([]*CustomData, int64, error) {
	var customDataList []*CustomData
	var total int64
	tx := applyFilters(ensureDB().Model(&CustomData{}), filters)
	if err := listPage(tx, page, size, &customDataList, &total); err != nil {
		return nil, 0, err
	}
	return customDataList, total, nil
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
func FindFinsDevicesDataModelByID(recordID interface{}) (*FinsDevicesDataModel, error) {
	var finsDevicesDataModel FinsDevicesDataModel
	err := ensureDB().Where("id = ?", recordID).First(&finsDevicesDataModel).Error
	return &finsDevicesDataModel, err
}

// ListFinsDevicesDataModel 分页查询 FinsDevicesDataModel 列表，filters 为可选条件，total 为满足条件的总条数
func ListFinsDevicesDataModel(page, size int, filters map[string]interface{}) ([]*FinsDevicesDataModel, int64, error) {
	var finsDevicesDataModelList []*FinsDevicesDataModel
	var total int64
	tx := applyFilters(ensureDB().Model(&FinsDevicesDataModel{}), filters)
	if err := listPage(tx, page, size, &finsDevicesDataModelList, &total); err != nil {
		return nil, 0, err
	}
	return finsDevicesDataModelList, total, nil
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
func FindIec61850DevicesDataModelByID(recordID interface{}) (*Iec61850DevicesDataModel, error) {
	var iec61850DevicesDataModel Iec61850DevicesDataModel
	err := ensureDB().Where("id = ?", recordID).First(&iec61850DevicesDataModel).Error
	return &iec61850DevicesDataModel, err
}

// ListIec61850DevicesDataModel 分页查询 Iec61850DevicesDataModel 列表，filters 为可选条件，total 为满足条件的总条数
func ListIec61850DevicesDataModel(page, size int, filters map[string]interface{}) ([]*Iec61850DevicesDataModel, int64, error) {
	var iec61850DevicesDataModelList []*Iec61850DevicesDataModel
	var total int64
	tx := applyFilters(ensureDB().Model(&Iec61850DevicesDataModel{}), filters)
	if err := listPage(tx, page, size, &iec61850DevicesDataModelList, &total); err != nil {
		return nil, 0, err
	}
	return iec61850DevicesDataModelList, total, nil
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
func FindIsmScriptByID(recordID interface{}) (*IsmScript, error) {
	var ismScript IsmScript
	err := ensureDB().Where("id = ?", recordID).First(&ismScript).Error
	return &ismScript, err
}

// ListIsmScript 分页查询 IsmScript 列表，filters 为可选条件，total 为满足条件的总条数
func ListIsmScript(page, size int, filters map[string]interface{}) ([]*IsmScript, int64, error) {
	var ismScriptList []*IsmScript
	var total int64
	tx := applyFilters(ensureDB().Model(&IsmScript{}), filters)
	if err := listPage(tx, page, size, &ismScriptList, &total); err != nil {
		return nil, 0, err
	}
	return ismScriptList, total, nil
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
func FindModbusTcpDataPushModelByID(recordID interface{}) (*ModbusTcpDataPushModel, error) {
	var modbusTcpDataPushModel ModbusTcpDataPushModel
	err := ensureDB().Where("id = ?", recordID).First(&modbusTcpDataPushModel).Error
	return &modbusTcpDataPushModel, err
}

// ListModbusTcpDataPushModel 分页查询 ModbusTcpDataPushModel 列表，filters 为可选条件，total 为满足条件的总条数
func ListModbusTcpDataPushModel(page, size int, filters map[string]interface{}) ([]*ModbusTcpDataPushModel, int64, error) {
	var modbusTcpDataPushModelList []*ModbusTcpDataPushModel
	var total int64
	tx := applyFilters(ensureDB().Model(&ModbusTcpDataPushModel{}), filters)
	if err := listPage(tx, page, size, &modbusTcpDataPushModelList, &total); err != nil {
		return nil, 0, err
	}
	return modbusTcpDataPushModelList, total, nil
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
func FindSimS7DataModelByID(recordID interface{}) (*SimS7DataModel, error) {
	var simS7DataModel SimS7DataModel
	err := ensureDB().Where("id = ?", recordID).First(&simS7DataModel).Error
	return &simS7DataModel, err
}

// ListSimS7DataModel 分页查询 SimS7DataModel 列表，filters 为可选条件，total 为满足条件的总条数
func ListSimS7DataModel(page, size int, filters map[string]interface{}) ([]*SimS7DataModel, int64, error) {
	var simS7DataModelList []*SimS7DataModel
	var total int64
	tx := applyFilters(ensureDB().Model(&SimS7DataModel{}), filters)
	if err := listPage(tx, page, size, &simS7DataModelList, &total); err != nil {
		return nil, 0, err
	}
	return simS7DataModelList, total, nil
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
func FindStaticDataByID(recordID interface{}) (*StaticData, error) {
	var staticData StaticData
	err := ensureDB().Where("id = ?", recordID).First(&staticData).Error
	return &staticData, err
}

// ListStaticData 分页查询 StaticData 列表，filters 为可选条件，total 为满足条件的总条数
func ListStaticData(page, size int, filters map[string]interface{}) ([]*StaticData, int64, error) {
	var staticDataList []*StaticData
	var total int64
	tx := applyFilters(ensureDB().Model(&StaticData{}), filters)
	if err := listPage(tx, page, size, &staticDataList, &total); err != nil {
		return nil, 0, err
	}
	return staticDataList, total, nil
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
func FindVirtualDeviceDataModelByID(recordID interface{}) (*VirtualDeviceDataModel, error) {
	var virtualDeviceDataModel VirtualDeviceDataModel
	err := ensureDB().Where("id = ?", recordID).First(&virtualDeviceDataModel).Error
	return &virtualDeviceDataModel, err
}

// ListVirtualDeviceDataModel 分页查询 VirtualDeviceDataModel 列表，filters 为可选条件，total 为满足条件的总条数
func ListVirtualDeviceDataModel(page, size int, filters map[string]interface{}) ([]*VirtualDeviceDataModel, int64, error) {
	var virtualDeviceDataModelList []*VirtualDeviceDataModel
	var total int64
	tx := applyFilters(ensureDB().Model(&VirtualDeviceDataModel{}), filters)
	if err := listPage(tx, page, size, &virtualDeviceDataModelList, &total); err != nil {
		return nil, 0, err
	}
	return virtualDeviceDataModelList, total, nil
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
func FindAlarmTriggerByID(recordID interface{}) (*AlarmTrigger, error) {
	var alarmTrigger AlarmTrigger
	err := ensureDB().Where("id = ?", recordID).First(&alarmTrigger).Error
	return &alarmTrigger, err
}

// ListAlarmTrigger 分页查询 AlarmTrigger 列表，filters 为可选条件，total 为满足条件的总条数
func ListAlarmTrigger(page, size int, filters map[string]interface{}) ([]*AlarmTrigger, int64, error) {
	var alarmTriggerList []*AlarmTrigger
	var total int64
	tx := applyFilters(ensureDB().Model(&AlarmTrigger{}), filters)
	if err := listPage(tx, page, size, &alarmTriggerList, &total); err != nil {
		return nil, 0, err
	}
	return alarmTriggerList, total, nil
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
func FindDevicesAlarmListByID(recordID interface{}) (*DevicesAlarmList, error) {
	var devicesAlarmList DevicesAlarmList
	err := ensureDB().Where("id = ?", recordID).First(&devicesAlarmList).Error
	return &devicesAlarmList, err
}

// ListDevicesAlarmList 分页查询 DevicesAlarmList 列表，filters 为可选条件，total 为满足条件的总条数
func ListDevicesAlarmList(page, size int, filters map[string]interface{}) ([]*DevicesAlarmList, int64, error) {
	var devicesAlarmListList []*DevicesAlarmList
	var total int64
	tx := applyFilters(ensureDB().Model(&DevicesAlarmList{}), filters)
	if err := listPage(tx, page, size, &devicesAlarmListList, &total); err != nil {
		return nil, 0, err
	}
	return devicesAlarmListList, total, nil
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
func FindAlarmNoticeByID(recordID interface{}) (*AlarmNotice, error) {
	var alarmNotice AlarmNotice
	err := ensureDB().Where("id = ?", recordID).First(&alarmNotice).Error
	return &alarmNotice, err
}

// ListAlarmNotice 分页查询 AlarmNotice 列表，filters 为可选条件，total 为满足条件的总条数
func ListAlarmNotice(page, size int, filters map[string]interface{}) ([]*AlarmNotice, int64, error) {
	var alarmNoticeList []*AlarmNotice
	var total int64
	tx := applyFilters(ensureDB().Model(&AlarmNotice{}), filters)
	if err := listPage(tx, page, size, &alarmNoticeList, &total); err != nil {
		return nil, 0, err
	}
	return alarmNoticeList, total, nil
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
func FindBacnetDevicesDataModelByID(recordID interface{}) (*BacnetDevicesDataModel, error) {
	var bacnetDevicesDataModel BacnetDevicesDataModel
	err := ensureDB().Where("id = ?", recordID).First(&bacnetDevicesDataModel).Error
	return &bacnetDevicesDataModel, err
}

// ListBacnetDevicesDataModel 分页查询 BacnetDevicesDataModel 列表，filters 为可选条件，total 为满足条件的总条数
func ListBacnetDevicesDataModel(page, size int, filters map[string]interface{}) ([]*BacnetDevicesDataModel, int64, error) {
	var bacnetDevicesDataModelList []*BacnetDevicesDataModel
	var total int64
	tx := applyFilters(ensureDB().Model(&BacnetDevicesDataModel{}), filters)
	if err := listPage(tx, page, size, &bacnetDevicesDataModelList, &total); err != nil {
		return nil, 0, err
	}
	return bacnetDevicesDataModelList, total, nil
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
func FindCjt188DevicesDataModelByID(recordID interface{}) (*Cjt188DevicesDataModel, error) {
	var cjt188DevicesDataModel Cjt188DevicesDataModel
	err := ensureDB().Where("id = ?", recordID).First(&cjt188DevicesDataModel).Error
	return &cjt188DevicesDataModel, err
}

// ListCjt188DevicesDataModel 分页查询 Cjt188DevicesDataModel 列表，filters 为可选条件，total 为满足条件的总条数
func ListCjt188DevicesDataModel(page, size int, filters map[string]interface{}) ([]*Cjt188DevicesDataModel, int64, error) {
	var cjt188DevicesDataModelList []*Cjt188DevicesDataModel
	var total int64
	tx := applyFilters(ensureDB().Model(&Cjt188DevicesDataModel{}), filters)
	if err := listPage(tx, page, size, &cjt188DevicesDataModelList, &total); err != nil {
		return nil, 0, err
	}
	return cjt188DevicesDataModelList, total, nil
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
func FindComliDevicesDataModelByID(recordID interface{}) (*ComliDevicesDataModel, error) {
	var comliDevicesDataModel ComliDevicesDataModel
	err := ensureDB().Where("id = ?", recordID).First(&comliDevicesDataModel).Error
	return &comliDevicesDataModel, err
}

// ListComliDevicesDataModel 分页查询 ComliDevicesDataModel 列表，filters 为可选条件，total 为满足条件的总条数
func ListComliDevicesDataModel(page, size int, filters map[string]interface{}) ([]*ComliDevicesDataModel, int64, error) {
	var comliDevicesDataModelList []*ComliDevicesDataModel
	var total int64
	tx := applyFilters(ensureDB().Model(&ComliDevicesDataModel{}), filters)
	if err := listPage(tx, page, size, &comliDevicesDataModelList, &total); err != nil {
		return nil, 0, err
	}
	return comliDevicesDataModelList, total, nil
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
func FindDataRecipeExecutionByID(recordID interface{}) (*DataRecipeExecution, error) {
	var dataRecipeExecution DataRecipeExecution
	err := ensureDB().Where("id = ?", recordID).First(&dataRecipeExecution).Error
	return &dataRecipeExecution, err
}

// ListDataRecipeExecution 分页查询 DataRecipeExecution 列表，filters 为可选条件，total 为满足条件的总条数
func ListDataRecipeExecution(page, size int, filters map[string]interface{}) ([]*DataRecipeExecution, int64, error) {
	var dataRecipeExecutionList []*DataRecipeExecution
	var total int64
	tx := applyFilters(ensureDB().Model(&DataRecipeExecution{}), filters)
	if err := listPage(tx, page, size, &dataRecipeExecutionList, &total); err != nil {
		return nil, 0, err
	}
	return dataRecipeExecutionList, total, nil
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
func FindDataRecipeExecutionItemByID(recordID interface{}) (*DataRecipeExecutionItem, error) {
	var dataRecipeExecutionItem DataRecipeExecutionItem
	err := ensureDB().Where("id = ?", recordID).First(&dataRecipeExecutionItem).Error
	return &dataRecipeExecutionItem, err
}

// ListDataRecipeExecutionItem 分页查询 DataRecipeExecutionItem 列表，filters 为可选条件，total 为满足条件的总条数
func ListDataRecipeExecutionItem(page, size int, filters map[string]interface{}) ([]*DataRecipeExecutionItem, int64, error) {
	var dataRecipeExecutionItemList []*DataRecipeExecutionItem
	var total int64
	tx := applyFilters(ensureDB().Model(&DataRecipeExecutionItem{}), filters)
	if err := listPage(tx, page, size, &dataRecipeExecutionItemList, &total); err != nil {
		return nil, 0, err
	}
	return dataRecipeExecutionItemList, total, nil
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
func FindDataRecipeApprovalByID(recordID interface{}) (*DataRecipeApproval, error) {
	var dataRecipeApproval DataRecipeApproval
	err := ensureDB().Where("id = ?", recordID).First(&dataRecipeApproval).Error
	return &dataRecipeApproval, err
}

// ListDataRecipeApproval 分页查询 DataRecipeApproval 列表，filters 为可选条件，total 为满足条件的总条数
func ListDataRecipeApproval(page, size int, filters map[string]interface{}) ([]*DataRecipeApproval, int64, error) {
	var dataRecipeApprovalList []*DataRecipeApproval
	var total int64
	tx := applyFilters(ensureDB().Model(&DataRecipeApproval{}), filters)
	if err := listPage(tx, page, size, &dataRecipeApprovalList, &total); err != nil {
		return nil, 0, err
	}
	return dataRecipeApprovalList, total, nil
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
func FindDataRecipeScheduleByID(recordID interface{}) (*DataRecipeSchedule, error) {
	var dataRecipeSchedule DataRecipeSchedule
	err := ensureDB().Where("id = ?", recordID).First(&dataRecipeSchedule).Error
	return &dataRecipeSchedule, err
}

// ListDataRecipeSchedule 分页查询 DataRecipeSchedule 列表，filters 为可选条件，total 为满足条件的总条数
func ListDataRecipeSchedule(page, size int, filters map[string]interface{}) ([]*DataRecipeSchedule, int64, error) {
	var dataRecipeScheduleList []*DataRecipeSchedule
	var total int64
	tx := applyFilters(ensureDB().Model(&DataRecipeSchedule{}), filters)
	if err := listPage(tx, page, size, &dataRecipeScheduleList, &total); err != nil {
		return nil, 0, err
	}
	return dataRecipeScheduleList, total, nil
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
func FindDataRecipeByID(recordID interface{}) (*DataRecipe, error) {
	var dataRecipe DataRecipe
	err := ensureDB().Where("id = ?", recordID).First(&dataRecipe).Error
	return &dataRecipe, err
}

// ListDataRecipe 分页查询 DataRecipe 列表，filters 为可选条件，total 为满足条件的总条数
func ListDataRecipe(page, size int, filters map[string]interface{}) ([]*DataRecipe, int64, error) {
	var dataRecipeList []*DataRecipe
	var total int64
	tx := applyFilters(ensureDB().Model(&DataRecipe{}), filters)
	if err := listPage(tx, page, size, &dataRecipeList, &total); err != nil {
		return nil, 0, err
	}
	return dataRecipeList, total, nil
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
func FindDataRecipeVersionByID(recordID interface{}) (*DataRecipeVersion, error) {
	var dataRecipeVersion DataRecipeVersion
	err := ensureDB().Where("id = ?", recordID).First(&dataRecipeVersion).Error
	return &dataRecipeVersion, err
}

// ListDataRecipeVersion 分页查询 DataRecipeVersion 列表，filters 为可选条件，total 为满足条件的总条数
func ListDataRecipeVersion(page, size int, filters map[string]interface{}) ([]*DataRecipeVersion, int64, error) {
	var dataRecipeVersionList []*DataRecipeVersion
	var total int64
	tx := applyFilters(ensureDB().Model(&DataRecipeVersion{}), filters)
	if err := listPage(tx, page, size, &dataRecipeVersionList, &total); err != nil {
		return nil, 0, err
	}
	return dataRecipeVersionList, total, nil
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
func FindDataRecipeRuntimeByID(recordID interface{}) (*DataRecipeRuntime, error) {
	var dataRecipeRuntime DataRecipeRuntime
	err := ensureDB().Where("id = ?", recordID).First(&dataRecipeRuntime).Error
	return &dataRecipeRuntime, err
}

// ListDataRecipeRuntime 分页查询 DataRecipeRuntime 列表，filters 为可选条件，total 为满足条件的总条数
func ListDataRecipeRuntime(page, size int, filters map[string]interface{}) ([]*DataRecipeRuntime, int64, error) {
	var dataRecipeRuntimeList []*DataRecipeRuntime
	var total int64
	tx := applyFilters(ensureDB().Model(&DataRecipeRuntime{}), filters)
	if err := listPage(tx, page, size, &dataRecipeRuntimeList, &total); err != nil {
		return nil, 0, err
	}
	return dataRecipeRuntimeList, total, nil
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
func FindDevicesModelByID(recordID interface{}) (*DevicesModel, error) {
	var devicesModel DevicesModel
	err := ensureDB().Where("id = ?", recordID).First(&devicesModel).Error
	return &devicesModel, err
}

// ListDevicesModel 分页查询 DevicesModel 列表，filters 为可选条件，total 为满足条件的总条数
func ListDevicesModel(page, size int, filters map[string]interface{}) ([]*DevicesModel, int64, error) {
	var devicesModelList []*DevicesModel
	var total int64
	tx := applyFilters(ensureDB().Model(&DevicesModel{}), filters)
	if err := listPage(tx, page, size, &devicesModelList, &total); err != nil {
		return nil, 0, err
	}
	return devicesModelList, total, nil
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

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
	for k, v := range filters {
		if v == nil {
			continue
		}
		if s, ok := v.(string); ok && len(s) > 1 && s[0] == '~' {
			tx = tx.Where(k+" LIKE ?", "%"+s[1:]+"%")
			continue
		}
		tx = tx.Where(k+" = ?", v)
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
func (x *CustomData) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 CustomData 记录
func (x *CustomData) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 CustomData 记录
func (x *CustomData) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindCustomDataByID 按主键查询 CustomData 记录，未找到时返回 gorm.ErrRecordNotFound
func FindCustomDataByID(id interface{}) (*CustomData, error) {
	var x CustomData
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *FinsDevicesDataModel) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 FinsDevicesDataModel 记录
func (x *FinsDevicesDataModel) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 FinsDevicesDataModel 记录
func (x *FinsDevicesDataModel) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindFinsDevicesDataModelByID 按主键查询 FinsDevicesDataModel 记录，未找到时返回 gorm.ErrRecordNotFound
func FindFinsDevicesDataModelByID(id interface{}) (*FinsDevicesDataModel, error) {
	var x FinsDevicesDataModel
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *Iec61850DevicesDataModel) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 Iec61850DevicesDataModel 记录
func (x *Iec61850DevicesDataModel) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 Iec61850DevicesDataModel 记录
func (x *Iec61850DevicesDataModel) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindIec61850DevicesDataModelByID 按主键查询 Iec61850DevicesDataModel 记录，未找到时返回 gorm.ErrRecordNotFound
func FindIec61850DevicesDataModelByID(id interface{}) (*Iec61850DevicesDataModel, error) {
	var x Iec61850DevicesDataModel
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *IsmScript) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 IsmScript 记录
func (x *IsmScript) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 IsmScript 记录
func (x *IsmScript) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindIsmScriptByID 按主键查询 IsmScript 记录，未找到时返回 gorm.ErrRecordNotFound
func FindIsmScriptByID(id interface{}) (*IsmScript, error) {
	var x IsmScript
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *ModbusTcpDataPushModel) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 ModbusTcpDataPushModel 记录
func (x *ModbusTcpDataPushModel) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 ModbusTcpDataPushModel 记录
func (x *ModbusTcpDataPushModel) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindModbusTcpDataPushModelByID 按主键查询 ModbusTcpDataPushModel 记录，未找到时返回 gorm.ErrRecordNotFound
func FindModbusTcpDataPushModelByID(id interface{}) (*ModbusTcpDataPushModel, error) {
	var x ModbusTcpDataPushModel
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *SimS7DataModel) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 SimS7DataModel 记录
func (x *SimS7DataModel) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 SimS7DataModel 记录
func (x *SimS7DataModel) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindSimS7DataModelByID 按主键查询 SimS7DataModel 记录，未找到时返回 gorm.ErrRecordNotFound
func FindSimS7DataModelByID(id interface{}) (*SimS7DataModel, error) {
	var x SimS7DataModel
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *StaticData) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 StaticData 记录
func (x *StaticData) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 StaticData 记录
func (x *StaticData) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindStaticDataByID 按主键查询 StaticData 记录，未找到时返回 gorm.ErrRecordNotFound
func FindStaticDataByID(id interface{}) (*StaticData, error) {
	var x StaticData
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *VirtualDeviceDataModel) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 VirtualDeviceDataModel 记录
func (x *VirtualDeviceDataModel) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 VirtualDeviceDataModel 记录
func (x *VirtualDeviceDataModel) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindVirtualDeviceDataModelByID 按主键查询 VirtualDeviceDataModel 记录，未找到时返回 gorm.ErrRecordNotFound
func FindVirtualDeviceDataModelByID(id interface{}) (*VirtualDeviceDataModel, error) {
	var x VirtualDeviceDataModel
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *AlarmTrigger) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 AlarmTrigger 记录
func (x *AlarmTrigger) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 AlarmTrigger 记录
func (x *AlarmTrigger) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindAlarmTriggerByID 按主键查询 AlarmTrigger 记录，未找到时返回 gorm.ErrRecordNotFound
func FindAlarmTriggerByID(id interface{}) (*AlarmTrigger, error) {
	var x AlarmTrigger
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *DevicesAlarmList) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 DevicesAlarmList 记录
func (x *DevicesAlarmList) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 DevicesAlarmList 记录
func (x *DevicesAlarmList) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindDevicesAlarmListByID 按主键查询 DevicesAlarmList 记录，未找到时返回 gorm.ErrRecordNotFound
func FindDevicesAlarmListByID(id interface{}) (*DevicesAlarmList, error) {
	var x DevicesAlarmList
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *AlarmNotice) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 AlarmNotice 记录
func (x *AlarmNotice) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 AlarmNotice 记录
func (x *AlarmNotice) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindAlarmNoticeByID 按主键查询 AlarmNotice 记录，未找到时返回 gorm.ErrRecordNotFound
func FindAlarmNoticeByID(id interface{}) (*AlarmNotice, error) {
	var x AlarmNotice
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *BacnetDevicesDataModel) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 BacnetDevicesDataModel 记录
func (x *BacnetDevicesDataModel) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 BacnetDevicesDataModel 记录
func (x *BacnetDevicesDataModel) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindBacnetDevicesDataModelByID 按主键查询 BacnetDevicesDataModel 记录，未找到时返回 gorm.ErrRecordNotFound
func FindBacnetDevicesDataModelByID(id interface{}) (*BacnetDevicesDataModel, error) {
	var x BacnetDevicesDataModel
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *Cjt188DevicesDataModel) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 Cjt188DevicesDataModel 记录
func (x *Cjt188DevicesDataModel) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 Cjt188DevicesDataModel 记录
func (x *Cjt188DevicesDataModel) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindCjt188DevicesDataModelByID 按主键查询 Cjt188DevicesDataModel 记录，未找到时返回 gorm.ErrRecordNotFound
func FindCjt188DevicesDataModelByID(id interface{}) (*Cjt188DevicesDataModel, error) {
	var x Cjt188DevicesDataModel
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *ComliDevicesDataModel) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 ComliDevicesDataModel 记录
func (x *ComliDevicesDataModel) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 ComliDevicesDataModel 记录
func (x *ComliDevicesDataModel) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindComliDevicesDataModelByID 按主键查询 ComliDevicesDataModel 记录，未找到时返回 gorm.ErrRecordNotFound
func FindComliDevicesDataModelByID(id interface{}) (*ComliDevicesDataModel, error) {
	var x ComliDevicesDataModel
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *DataRecipeExecution) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 DataRecipeExecution 记录
func (x *DataRecipeExecution) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 DataRecipeExecution 记录
func (x *DataRecipeExecution) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindDataRecipeExecutionByID 按主键查询 DataRecipeExecution 记录，未找到时返回 gorm.ErrRecordNotFound
func FindDataRecipeExecutionByID(id interface{}) (*DataRecipeExecution, error) {
	var x DataRecipeExecution
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *DataRecipeExecutionItem) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 DataRecipeExecutionItem 记录
func (x *DataRecipeExecutionItem) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 DataRecipeExecutionItem 记录
func (x *DataRecipeExecutionItem) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindDataRecipeExecutionItemByID 按主键查询 DataRecipeExecutionItem 记录，未找到时返回 gorm.ErrRecordNotFound
func FindDataRecipeExecutionItemByID(id interface{}) (*DataRecipeExecutionItem, error) {
	var x DataRecipeExecutionItem
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *DataRecipeApproval) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 DataRecipeApproval 记录
func (x *DataRecipeApproval) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 DataRecipeApproval 记录
func (x *DataRecipeApproval) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindDataRecipeApprovalByID 按主键查询 DataRecipeApproval 记录，未找到时返回 gorm.ErrRecordNotFound
func FindDataRecipeApprovalByID(id interface{}) (*DataRecipeApproval, error) {
	var x DataRecipeApproval
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *DataRecipeSchedule) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 DataRecipeSchedule 记录
func (x *DataRecipeSchedule) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 DataRecipeSchedule 记录
func (x *DataRecipeSchedule) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindDataRecipeScheduleByID 按主键查询 DataRecipeSchedule 记录，未找到时返回 gorm.ErrRecordNotFound
func FindDataRecipeScheduleByID(id interface{}) (*DataRecipeSchedule, error) {
	var x DataRecipeSchedule
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *DataRecipe) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 DataRecipe 记录
func (x *DataRecipe) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 DataRecipe 记录
func (x *DataRecipe) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindDataRecipeByID 按主键查询 DataRecipe 记录，未找到时返回 gorm.ErrRecordNotFound
func FindDataRecipeByID(id interface{}) (*DataRecipe, error) {
	var x DataRecipe
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *DataRecipeVersion) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 DataRecipeVersion 记录
func (x *DataRecipeVersion) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 DataRecipeVersion 记录
func (x *DataRecipeVersion) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindDataRecipeVersionByID 按主键查询 DataRecipeVersion 记录，未找到时返回 gorm.ErrRecordNotFound
func FindDataRecipeVersionByID(id interface{}) (*DataRecipeVersion, error) {
	var x DataRecipeVersion
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *DataRecipeRuntime) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 DataRecipeRuntime 记录
func (x *DataRecipeRuntime) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 DataRecipeRuntime 记录
func (x *DataRecipeRuntime) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindDataRecipeRuntimeByID 按主键查询 DataRecipeRuntime 记录，未找到时返回 gorm.ErrRecordNotFound
func FindDataRecipeRuntimeByID(id interface{}) (*DataRecipeRuntime, error) {
	var x DataRecipeRuntime
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *DevicesModel) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 DevicesModel 记录
func (x *DevicesModel) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 DevicesModel 记录
func (x *DevicesModel) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindDevicesModelByID 按主键查询 DevicesModel 记录，未找到时返回 gorm.ErrRecordNotFound
func FindDevicesModelByID(id interface{}) (*DevicesModel, error) {
	var x DevicesModel
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *DevicesSupportList) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 DevicesSupportList 记录
func (x *DevicesSupportList) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 DevicesSupportList 记录
func (x *DevicesSupportList) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindDevicesSupportListByID 按主键查询 DevicesSupportList 记录，未找到时返回 gorm.ErrRecordNotFound
func FindDevicesSupportListByID(id interface{}) (*DevicesSupportList, error) {
	var x DevicesSupportList
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *RestFulDataModel) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 RestFulDataModel 记录
func (x *RestFulDataModel) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 RestFulDataModel 记录
func (x *RestFulDataModel) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindRestFulDataModelByID 按主键查询 RestFulDataModel 记录，未找到时返回 gorm.ErrRecordNotFound
func FindRestFulDataModelByID(id interface{}) (*RestFulDataModel, error) {
	var x RestFulDataModel
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *DisplayModelLayer) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 DisplayModelLayer 记录
func (x *DisplayModelLayer) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 DisplayModelLayer 记录
func (x *DisplayModelLayer) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindDisplayModelLayerByID 按主键查询 DisplayModelLayer 记录，未找到时返回 gorm.ErrRecordNotFound
func FindDisplayModelLayerByID(id interface{}) (*DisplayModelLayer, error) {
	var x DisplayModelLayer
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *DisplayModels) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 DisplayModels 记录
func (x *DisplayModels) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 DisplayModels 记录
func (x *DisplayModels) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindDisplayModelsByID 按主键查询 DisplayModels 记录，未找到时返回 gorm.ErrRecordNotFound
func FindDisplayModelsByID(id interface{}) (*DisplayModels, error) {
	var x DisplayModels
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *DisplayModelsUserList) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 DisplayModelsUserList 记录
func (x *DisplayModelsUserList) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 DisplayModelsUserList 记录
func (x *DisplayModelsUserList) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindDisplayModelsUserListByID 按主键查询 DisplayModelsUserList 记录，未找到时返回 gorm.ErrRecordNotFound
func FindDisplayModelsUserListByID(id interface{}) (*DisplayModelsUserList, error) {
	var x DisplayModelsUserList
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *Dlt645DevicesDataModel) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 Dlt645DevicesDataModel 记录
func (x *Dlt645DevicesDataModel) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 Dlt645DevicesDataModel 记录
func (x *Dlt645DevicesDataModel) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindDlt645DevicesDataModelByID 按主键查询 Dlt645DevicesDataModel 记录，未找到时返回 gorm.ErrRecordNotFound
func FindDlt645DevicesDataModelByID(id interface{}) (*Dlt645DevicesDataModel, error) {
	var x Dlt645DevicesDataModel
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *Dnp3DevicesDataModel) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 Dnp3DevicesDataModel 记录
func (x *Dnp3DevicesDataModel) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 Dnp3DevicesDataModel 记录
func (x *Dnp3DevicesDataModel) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindDnp3DevicesDataModelByID 按主键查询 Dnp3DevicesDataModel 记录，未找到时返回 gorm.ErrRecordNotFound
func FindDnp3DevicesDataModelByID(id interface{}) (*Dnp3DevicesDataModel, error) {
	var x Dnp3DevicesDataModel
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *EthernetipDevicesDataModel) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 EthernetipDevicesDataModel 记录
func (x *EthernetipDevicesDataModel) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 EthernetipDevicesDataModel 记录
func (x *EthernetipDevicesDataModel) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindEthernetipDevicesDataModelByID 按主键查询 EthernetipDevicesDataModel 记录，未找到时返回 gorm.ErrRecordNotFound
func FindEthernetipDevicesDataModelByID(id interface{}) (*EthernetipDevicesDataModel, error) {
	var x EthernetipDevicesDataModel
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *DevicesHistoryDataList) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 DevicesHistoryDataList 记录
func (x *DevicesHistoryDataList) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 DevicesHistoryDataList 记录
func (x *DevicesHistoryDataList) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindDevicesHistoryDataListByID 按主键查询 DevicesHistoryDataList 记录，未找到时返回 gorm.ErrRecordNotFound
func FindDevicesHistoryDataListByID(id interface{}) (*DevicesHistoryDataList, error) {
	var x DevicesHistoryDataList
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *FlowDefinition) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 FlowDefinition 记录
func (x *FlowDefinition) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 FlowDefinition 记录
func (x *FlowDefinition) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindFlowDefinitionByID 按主键查询 FlowDefinition 记录，未找到时返回 gorm.ErrRecordNotFound
func FindFlowDefinitionByID(id interface{}) (*FlowDefinition, error) {
	var x FlowDefinition
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *Gb28181ChannelAnalysis) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 Gb28181ChannelAnalysis 记录
func (x *Gb28181ChannelAnalysis) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 Gb28181ChannelAnalysis 记录
func (x *Gb28181ChannelAnalysis) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindGb28181ChannelAnalysisByID 按主键查询 Gb28181ChannelAnalysis 记录，未找到时返回 gorm.ErrRecordNotFound
func FindGb28181ChannelAnalysisByID(id interface{}) (*Gb28181ChannelAnalysis, error) {
	var x Gb28181ChannelAnalysis
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *Hj212DevicesDataModel) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 Hj212DevicesDataModel 记录
func (x *Hj212DevicesDataModel) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 Hj212DevicesDataModel 记录
func (x *Hj212DevicesDataModel) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindHj212DevicesDataModelByID 按主键查询 Hj212DevicesDataModel 记录，未找到时返回 gorm.ErrRecordNotFound
func FindHj212DevicesDataModelByID(id interface{}) (*Hj212DevicesDataModel, error) {
	var x Hj212DevicesDataModel
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *Iec104DataPushModel) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 Iec104DataPushModel 记录
func (x *Iec104DataPushModel) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 Iec104DataPushModel 记录
func (x *Iec104DataPushModel) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindIec104DataPushModelByID 按主键查询 Iec104DataPushModel 记录，未找到时返回 gorm.ErrRecordNotFound
func FindIec104DataPushModelByID(id interface{}) (*Iec104DataPushModel, error) {
	var x Iec104DataPushModel
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *Iec104DevicesDataModel) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 Iec104DevicesDataModel 记录
func (x *Iec104DevicesDataModel) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 Iec104DevicesDataModel 记录
func (x *Iec104DevicesDataModel) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindIec104DevicesDataModelByID 按主键查询 Iec104DevicesDataModel 记录，未找到时返回 gorm.ErrRecordNotFound
func FindIec104DevicesDataModelByID(id interface{}) (*Iec104DevicesDataModel, error) {
	var x Iec104DevicesDataModel
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *SystemJournal) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 SystemJournal 记录
func (x *SystemJournal) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 SystemJournal 记录
func (x *SystemJournal) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindSystemJournalByID 按主键查询 SystemJournal 记录，未找到时返回 gorm.ErrRecordNotFound
func FindSystemJournalByID(id interface{}) (*SystemJournal, error) {
	var x SystemJournal
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *MaintenancePlan) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 MaintenancePlan 记录
func (x *MaintenancePlan) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 MaintenancePlan 记录
func (x *MaintenancePlan) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindMaintenancePlanByID 按主键查询 MaintenancePlan 记录，未找到时返回 gorm.ErrRecordNotFound
func FindMaintenancePlanByID(id interface{}) (*MaintenancePlan, error) {
	var x MaintenancePlan
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *MaintenanceWorkOrder) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 MaintenanceWorkOrder 记录
func (x *MaintenanceWorkOrder) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 MaintenanceWorkOrder 记录
func (x *MaintenanceWorkOrder) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindMaintenanceWorkOrderByID 按主键查询 MaintenanceWorkOrder 记录，未找到时返回 gorm.ErrRecordNotFound
func FindMaintenanceWorkOrderByID(id interface{}) (*MaintenanceWorkOrder, error) {
	var x MaintenanceWorkOrder
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *MaintenanceDispatchRecord) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 MaintenanceDispatchRecord 记录
func (x *MaintenanceDispatchRecord) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 MaintenanceDispatchRecord 记录
func (x *MaintenanceDispatchRecord) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindMaintenanceDispatchRecordByID 按主键查询 MaintenanceDispatchRecord 记录，未找到时返回 gorm.ErrRecordNotFound
func FindMaintenanceDispatchRecordByID(id interface{}) (*MaintenanceDispatchRecord, error) {
	var x MaintenanceDispatchRecord
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *MaintenanceDeviceArchive) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 MaintenanceDeviceArchive 记录
func (x *MaintenanceDeviceArchive) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 MaintenanceDeviceArchive 记录
func (x *MaintenanceDeviceArchive) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindMaintenanceDeviceArchiveByID 按主键查询 MaintenanceDeviceArchive 记录，未找到时返回 gorm.ErrRecordNotFound
func FindMaintenanceDeviceArchiveByID(id interface{}) (*MaintenanceDeviceArchive, error) {
	var x MaintenanceDeviceArchive
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *MaintenanceWorkOrderAlarm) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 MaintenanceWorkOrderAlarm 记录
func (x *MaintenanceWorkOrderAlarm) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 MaintenanceWorkOrderAlarm 记录
func (x *MaintenanceWorkOrderAlarm) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindMaintenanceWorkOrderAlarmByID 按主键查询 MaintenanceWorkOrderAlarm 记录，未找到时返回 gorm.ErrRecordNotFound
func FindMaintenanceWorkOrderAlarmByID(id interface{}) (*MaintenanceWorkOrderAlarm, error) {
	var x MaintenanceWorkOrderAlarm
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *MaintenanceRepairRequest) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 MaintenanceRepairRequest 记录
func (x *MaintenanceRepairRequest) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 MaintenanceRepairRequest 记录
func (x *MaintenanceRepairRequest) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindMaintenanceRepairRequestByID 按主键查询 MaintenanceRepairRequest 记录，未找到时返回 gorm.ErrRecordNotFound
func FindMaintenanceRepairRequestByID(id interface{}) (*MaintenanceRepairRequest, error) {
	var x MaintenanceRepairRequest
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *ModbusDevicesDataModel) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 ModbusDevicesDataModel 记录
func (x *ModbusDevicesDataModel) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 ModbusDevicesDataModel 记录
func (x *ModbusDevicesDataModel) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindModbusDevicesDataModelByID 按主键查询 ModbusDevicesDataModel 记录，未找到时返回 gorm.ErrRecordNotFound
func FindModbusDevicesDataModelByID(id interface{}) (*ModbusDevicesDataModel, error) {
	var x ModbusDevicesDataModel
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *ModbusDevicesRegisterGroup) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 ModbusDevicesRegisterGroup 记录
func (x *ModbusDevicesRegisterGroup) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 ModbusDevicesRegisterGroup 记录
func (x *ModbusDevicesRegisterGroup) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindModbusDevicesRegisterGroupByID 按主键查询 ModbusDevicesRegisterGroup 记录，未找到时返回 gorm.ErrRecordNotFound
func FindModbusDevicesRegisterGroupByID(id interface{}) (*ModbusDevicesRegisterGroup, error) {
	var x ModbusDevicesRegisterGroup
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *MqttDevicesDataModel) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 MqttDevicesDataModel 记录
func (x *MqttDevicesDataModel) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 MqttDevicesDataModel 记录
func (x *MqttDevicesDataModel) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindMqttDevicesDataModelByID 按主键查询 MqttDevicesDataModel 记录，未找到时返回 gorm.ErrRecordNotFound
func FindMqttDevicesDataModelByID(id interface{}) (*MqttDevicesDataModel, error) {
	var x MqttDevicesDataModel
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *OpcuaDevicesDataModel) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 OpcuaDevicesDataModel 记录
func (x *OpcuaDevicesDataModel) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 OpcuaDevicesDataModel 记录
func (x *OpcuaDevicesDataModel) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindOpcuaDevicesDataModelByID 按主键查询 OpcuaDevicesDataModel 记录，未找到时返回 gorm.ErrRecordNotFound
func FindOpcuaDevicesDataModelByID(id interface{}) (*OpcuaDevicesDataModel, error) {
	var x OpcuaDevicesDataModel
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *ProjectMenuConfig) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 ProjectMenuConfig 记录
func (x *ProjectMenuConfig) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 ProjectMenuConfig 记录
func (x *ProjectMenuConfig) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindProjectMenuConfigByID 按主键查询 ProjectMenuConfig 记录，未找到时返回 gorm.ErrRecordNotFound
func FindProjectMenuConfigByID(id interface{}) (*ProjectMenuConfig, error) {
	var x ProjectMenuConfig
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *ProjectLists) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 ProjectLists 记录
func (x *ProjectLists) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 ProjectLists 记录
func (x *ProjectLists) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindProjectListsByID 按主键查询 ProjectLists 记录，未找到时返回 gorm.ErrRecordNotFound
func FindProjectListsByID(id interface{}) (*ProjectLists, error) {
	var x ProjectLists
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *CustomReportDataSource) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 CustomReportDataSource 记录
func (x *CustomReportDataSource) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 CustomReportDataSource 记录
func (x *CustomReportDataSource) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindCustomReportDataSourceByID 按主键查询 CustomReportDataSource 记录，未找到时返回 gorm.ErrRecordNotFound
func FindCustomReportDataSourceByID(id interface{}) (*CustomReportDataSource, error) {
	var x CustomReportDataSource
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *CustomReportGroup) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 CustomReportGroup 记录
func (x *CustomReportGroup) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 CustomReportGroup 记录
func (x *CustomReportGroup) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindCustomReportGroupByID 按主键查询 CustomReportGroup 记录，未找到时返回 gorm.ErrRecordNotFound
func FindCustomReportGroupByID(id interface{}) (*CustomReportGroup, error) {
	var x CustomReportGroup
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *CustomReportEvent) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 CustomReportEvent 记录
func (x *CustomReportEvent) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 CustomReportEvent 记录
func (x *CustomReportEvent) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindCustomReportEventByID 按主键查询 CustomReportEvent 记录，未找到时返回 gorm.ErrRecordNotFound
func FindCustomReportEventByID(id interface{}) (*CustomReportEvent, error) {
	var x CustomReportEvent
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *CustomReportRun) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 CustomReportRun 记录
func (x *CustomReportRun) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 CustomReportRun 记录
func (x *CustomReportRun) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindCustomReportRunByID 按主键查询 CustomReportRun 记录，未找到时返回 gorm.ErrRecordNotFound
func FindCustomReportRunByID(id interface{}) (*CustomReportRun, error) {
	var x CustomReportRun
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *CustomReportRetention) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 CustomReportRetention 记录
func (x *CustomReportRetention) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 CustomReportRetention 记录
func (x *CustomReportRetention) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindCustomReportRetentionByID 按主键查询 CustomReportRetention 记录，未找到时返回 gorm.ErrRecordNotFound
func FindCustomReportRetentionByID(id interface{}) (*CustomReportRetention, error) {
	var x CustomReportRetention
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *CustomReportFillRecord) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 CustomReportFillRecord 记录
func (x *CustomReportFillRecord) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 CustomReportFillRecord 记录
func (x *CustomReportFillRecord) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindCustomReportFillRecordByID 按主键查询 CustomReportFillRecord 记录，未找到时返回 gorm.ErrRecordNotFound
func FindCustomReportFillRecordByID(id interface{}) (*CustomReportFillRecord, error) {
	var x CustomReportFillRecord
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *CustomReportTemplate) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 CustomReportTemplate 记录
func (x *CustomReportTemplate) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 CustomReportTemplate 记录
func (x *CustomReportTemplate) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindCustomReportTemplateByID 按主键查询 CustomReportTemplate 记录，未找到时返回 gorm.ErrRecordNotFound
func FindCustomReportTemplateByID(id interface{}) (*CustomReportTemplate, error) {
	var x CustomReportTemplate
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *CustomReportTemplateVersion) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 CustomReportTemplateVersion 记录
func (x *CustomReportTemplateVersion) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 CustomReportTemplateVersion 记录
func (x *CustomReportTemplateVersion) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindCustomReportTemplateVersionByID 按主键查询 CustomReportTemplateVersion 记录，未找到时返回 gorm.ErrRecordNotFound
func FindCustomReportTemplateVersionByID(id interface{}) (*CustomReportTemplateVersion, error) {
	var x CustomReportTemplateVersion
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *ReportQueryScheme) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 ReportQueryScheme 记录
func (x *ReportQueryScheme) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 ReportQueryScheme 记录
func (x *ReportQueryScheme) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindReportQuerySchemeByID 按主键查询 ReportQueryScheme 记录，未找到时返回 gorm.ErrRecordNotFound
func FindReportQuerySchemeByID(id interface{}) (*ReportQueryScheme, error) {
	var x ReportQueryScheme
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *ReportTemplete) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 ReportTemplete 记录
func (x *ReportTemplete) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 ReportTemplete 记录
func (x *ReportTemplete) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindReportTempleteByID 按主键查询 ReportTemplete 记录，未找到时返回 gorm.ErrRecordNotFound
func FindReportTempleteByID(id interface{}) (*ReportTemplete, error) {
	var x ReportTemplete
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *RuntimeLogEvent) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 RuntimeLogEvent 记录
func (x *RuntimeLogEvent) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 RuntimeLogEvent 记录
func (x *RuntimeLogEvent) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindRuntimeLogEventByID 按主键查询 RuntimeLogEvent 记录，未找到时返回 gorm.ErrRecordNotFound
func FindRuntimeLogEventByID(id interface{}) (*RuntimeLogEvent, error) {
	var x RuntimeLogEvent
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *Sl651DevicesDataModel) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 Sl651DevicesDataModel 记录
func (x *Sl651DevicesDataModel) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 Sl651DevicesDataModel 记录
func (x *Sl651DevicesDataModel) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindSl651DevicesDataModelByID 按主键查询 Sl651DevicesDataModel 记录，未找到时返回 gorm.ErrRecordNotFound
func FindSl651DevicesDataModelByID(id interface{}) (*Sl651DevicesDataModel, error) {
	var x Sl651DevicesDataModel
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *SnmpDevicesDataModel) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 SnmpDevicesDataModel 记录
func (x *SnmpDevicesDataModel) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 SnmpDevicesDataModel 记录
func (x *SnmpDevicesDataModel) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindSnmpDevicesDataModelByID 按主键查询 SnmpDevicesDataModel 记录，未找到时返回 gorm.ErrRecordNotFound
func FindSnmpDevicesDataModelByID(id interface{}) (*SnmpDevicesDataModel, error) {
	var x SnmpDevicesDataModel
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *SqlReportTemplete) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 SqlReportTemplete 记录
func (x *SqlReportTemplete) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 SqlReportTemplete 记录
func (x *SqlReportTemplete) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindSqlReportTempleteByID 按主键查询 SqlReportTemplete 记录，未找到时返回 gorm.ErrRecordNotFound
func FindSqlReportTempleteByID(id interface{}) (*SqlReportTemplete, error) {
	var x SqlReportTemplete
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *SystemDataInterface) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 SystemDataInterface 记录
func (x *SystemDataInterface) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 SystemDataInterface 记录
func (x *SystemDataInterface) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindSystemDataInterfaceByID 按主键查询 SystemDataInterface 记录，未找到时返回 gorm.ErrRecordNotFound
func FindSystemDataInterfaceByID(id interface{}) (*SystemDataInterface, error) {
	var x SystemDataInterface
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *DeviceRealData) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 DeviceRealData 记录
func (x *DeviceRealData) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 DeviceRealData 记录
func (x *DeviceRealData) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindDeviceRealDataByID 按主键查询 DeviceRealData 记录，未找到时返回 gorm.ErrRecordNotFound
func FindDeviceRealDataByID(id interface{}) (*DeviceRealData, error) {
	var x DeviceRealData
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *SystemDataModel) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 SystemDataModel 记录
func (x *SystemDataModel) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 SystemDataModel 记录
func (x *SystemDataModel) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindSystemDataModelByID 按主键查询 SystemDataModel 记录，未找到时返回 gorm.ErrRecordNotFound
func FindSystemDataModelByID(id interface{}) (*SystemDataModel, error) {
	var x SystemDataModel
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *SystemDataTemplete) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 SystemDataTemplete 记录
func (x *SystemDataTemplete) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 SystemDataTemplete 记录
func (x *SystemDataTemplete) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindSystemDataTempleteByID 按主键查询 SystemDataTemplete 记录，未找到时返回 gorm.ErrRecordNotFound
func FindSystemDataTempleteByID(id interface{}) (*SystemDataTemplete, error) {
	var x SystemDataTemplete
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *SystemImge) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 SystemImge 记录
func (x *SystemImge) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 SystemImge 记录
func (x *SystemImge) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindSystemImgeByID 按主键查询 SystemImge 记录，未找到时返回 gorm.ErrRecordNotFound
func FindSystemImgeByID(id interface{}) (*SystemImge, error) {
	var x SystemImge
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *MonitorList) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 MonitorList 记录
func (x *MonitorList) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 MonitorList 记录
func (x *MonitorList) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindMonitorListByID 按主键查询 MonitorList 记录，未找到时返回 gorm.ErrRecordNotFound
func FindMonitorListByID(id interface{}) (*MonitorList, error) {
	var x MonitorList
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *OutConnectList) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 OutConnectList 记录
func (x *OutConnectList) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 OutConnectList 记录
func (x *OutConnectList) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindOutConnectListByID 按主键查询 OutConnectList 记录，未找到时返回 gorm.ErrRecordNotFound
func FindOutConnectListByID(id interface{}) (*OutConnectList, error) {
	var x OutConnectList
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *RedundancyHeartbeat) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 RedundancyHeartbeat 记录
func (x *RedundancyHeartbeat) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 RedundancyHeartbeat 记录
func (x *RedundancyHeartbeat) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindRedundancyHeartbeatByID 按主键查询 RedundancyHeartbeat 记录，未找到时返回 gorm.ErrRecordNotFound
func FindRedundancyHeartbeatByID(id interface{}) (*RedundancyHeartbeat, error) {
	var x RedundancyHeartbeat
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *RolesList) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 RolesList 记录
func (x *RolesList) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 RolesList 记录
func (x *RolesList) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindRolesListByID 按主键查询 RolesList 记录，未找到时返回 gorm.ErrRecordNotFound
func FindRolesListByID(id interface{}) (*RolesList, error) {
	var x RolesList
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *TaskPlanList) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 TaskPlanList 记录
func (x *TaskPlanList) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 TaskPlanList 记录
func (x *TaskPlanList) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindTaskPlanListByID 按主键查询 TaskPlanList 记录，未找到时返回 gorm.ErrRecordNotFound
func FindTaskPlanListByID(id interface{}) (*TaskPlanList, error) {
	var x TaskPlanList
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *UserApiAccessToken) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 UserApiAccessToken 记录
func (x *UserApiAccessToken) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 UserApiAccessToken 记录
func (x *UserApiAccessToken) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindUserApiAccessTokenByID 按主键查询 UserApiAccessToken 记录，未找到时返回 gorm.ErrRecordNotFound
func FindUserApiAccessTokenByID(id interface{}) (*UserApiAccessToken, error) {
	var x UserApiAccessToken
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *ProjectUser) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 ProjectUser 记录
func (x *ProjectUser) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 ProjectUser 记录
func (x *ProjectUser) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindProjectUserByID 按主键查询 ProjectUser 记录，未找到时返回 gorm.ErrRecordNotFound
func FindProjectUserByID(id interface{}) (*ProjectUser, error) {
	var x ProjectUser
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *User) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 User 记录
func (x *User) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 User 记录
func (x *User) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindUserByID 按主键查询 User 记录，未找到时返回 gorm.ErrRecordNotFound
func FindUserByID(id interface{}) (*User, error) {
	var x User
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *VideoAlarmRecords) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 VideoAlarmRecords 记录
func (x *VideoAlarmRecords) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 VideoAlarmRecords 记录
func (x *VideoAlarmRecords) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindVideoAlarmRecordsByID 按主键查询 VideoAlarmRecords 记录，未找到时返回 gorm.ErrRecordNotFound
func FindVideoAlarmRecordsByID(id interface{}) (*VideoAlarmRecords, error) {
	var x VideoAlarmRecords
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *Gb28181AlarmEvent) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 Gb28181AlarmEvent 记录
func (x *Gb28181AlarmEvent) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 Gb28181AlarmEvent 记录
func (x *Gb28181AlarmEvent) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindGb28181AlarmEventByID 按主键查询 Gb28181AlarmEvent 记录，未找到时返回 gorm.ErrRecordNotFound
func FindGb28181AlarmEventByID(id interface{}) (*Gb28181AlarmEvent, error) {
	var x Gb28181AlarmEvent
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *ProjectVideoList) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 ProjectVideoList 记录
func (x *ProjectVideoList) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 ProjectVideoList 记录
func (x *ProjectVideoList) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindProjectVideoListByID 按主键查询 ProjectVideoList 记录，未找到时返回 gorm.ErrRecordNotFound
func FindProjectVideoListByID(id interface{}) (*ProjectVideoList, error) {
	var x ProjectVideoList
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *Gb28181Position) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 Gb28181Position 记录
func (x *Gb28181Position) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 Gb28181Position 记录
func (x *Gb28181Position) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindGb28181PositionByID 按主键查询 Gb28181Position 记录，未找到时返回 gorm.ErrRecordNotFound
func FindGb28181PositionByID(id interface{}) (*Gb28181Position, error) {
	var x Gb28181Position
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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
func (x *Gb28181PtzPosition) Create() error {
	return ensureDB().Create(x).Error
}

// Update 按主键全量更新 Gb28181PtzPosition 记录
func (x *Gb28181PtzPosition) Update() error {
	return ensureDB().Save(x).Error
}

// Delete 按主键删除 Gb28181PtzPosition 记录
func (x *Gb28181PtzPosition) Delete() error {
	return ensureDB().Delete(x).Error
}

// FindGb28181PtzPositionByID 按主键查询 Gb28181PtzPosition 记录，未找到时返回 gorm.ErrRecordNotFound
func FindGb28181PtzPositionByID(id interface{}) (*Gb28181PtzPosition, error) {
	var x Gb28181PtzPosition
	err := ensureDB().Where("id = ?", id).First(&x).Error
	return &x, err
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

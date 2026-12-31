// 按业务域拆分自 EntityCrud.go，保持全部对外符号与行为不变。
package models

func ListMqttDevicesDataModel(page, size int, filters map[string]interface{}) ([]*MqttDevicesDataModel, int64, error) {
	var mqttDevicesDataModelList []*MqttDevicesDataModel
	var total int64
	tx := applyFilters(ensureDB().Model(&MqttDevicesDataModel{}), filters)
	if err := listPage(tx, page, size, &mqttDevicesDataModelList, &total); err != nil {
		return nil, 0, err
	}
	return mqttDevicesDataModelList, total, nil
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
func FindOpcuaDevicesDataModelByID(recordID interface{}) (*OpcuaDevicesDataModel, error) {
	var opcuaDevicesDataModel OpcuaDevicesDataModel
	err := ensureDB().Where("id = ?", recordID).First(&opcuaDevicesDataModel).Error
	return &opcuaDevicesDataModel, err
}

// ListOpcuaDevicesDataModel 分页查询 OpcuaDevicesDataModel 列表，filters 为可选条件，total 为满足条件的总条数
func ListOpcuaDevicesDataModel(page, size int, filters map[string]interface{}) ([]*OpcuaDevicesDataModel, int64, error) {
	var opcuaDevicesDataModelList []*OpcuaDevicesDataModel
	var total int64
	tx := applyFilters(ensureDB().Model(&OpcuaDevicesDataModel{}), filters)
	if err := listPage(tx, page, size, &opcuaDevicesDataModelList, &total); err != nil {
		return nil, 0, err
	}
	return opcuaDevicesDataModelList, total, nil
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
func FindProjectMenuConfigByID(recordID interface{}) (*ProjectMenuConfig, error) {
	var projectMenuConfig ProjectMenuConfig
	err := ensureDB().Where("id = ?", recordID).First(&projectMenuConfig).Error
	return &projectMenuConfig, err
}

// ListProjectMenuConfig 分页查询 ProjectMenuConfig 列表，filters 为可选条件，total 为满足条件的总条数
func ListProjectMenuConfig(page, size int, filters map[string]interface{}) ([]*ProjectMenuConfig, int64, error) {
	var projectMenuConfigList []*ProjectMenuConfig
	var total int64
	tx := applyFilters(ensureDB().Model(&ProjectMenuConfig{}), filters)
	if err := listPage(tx, page, size, &projectMenuConfigList, &total); err != nil {
		return nil, 0, err
	}
	return projectMenuConfigList, total, nil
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
func FindProjectListsByID(recordID interface{}) (*ProjectLists, error) {
	var projectLists ProjectLists
	err := ensureDB().Where("id = ?", recordID).First(&projectLists).Error
	return &projectLists, err
}

// ListProjectLists 分页查询 ProjectLists 列表，filters 为可选条件，total 为满足条件的总条数
func ListProjectLists(page, size int, filters map[string]interface{}) ([]*ProjectLists, int64, error) {
	var projectListsList []*ProjectLists
	var total int64
	tx := applyFilters(ensureDB().Model(&ProjectLists{}), filters)
	if err := listPage(tx, page, size, &projectListsList, &total); err != nil {
		return nil, 0, err
	}
	return projectListsList, total, nil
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
func FindCustomReportDataSourceByID(recordID interface{}) (*CustomReportDataSource, error) {
	var customReportDataSource CustomReportDataSource
	err := ensureDB().Where("id = ?", recordID).First(&customReportDataSource).Error
	return &customReportDataSource, err
}

// ListCustomReportDataSource 分页查询 CustomReportDataSource 列表，filters 为可选条件，total 为满足条件的总条数
func ListCustomReportDataSource(page, size int, filters map[string]interface{}) ([]*CustomReportDataSource, int64, error) {
	var customReportDataSourceList []*CustomReportDataSource
	var total int64
	tx := applyFilters(ensureDB().Model(&CustomReportDataSource{}), filters)
	if err := listPage(tx, page, size, &customReportDataSourceList, &total); err != nil {
		return nil, 0, err
	}
	return customReportDataSourceList, total, nil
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
func FindCustomReportGroupByID(recordID interface{}) (*CustomReportGroup, error) {
	var customReportGroup CustomReportGroup
	err := ensureDB().Where("id = ?", recordID).First(&customReportGroup).Error
	return &customReportGroup, err
}

// ListCustomReportGroup 分页查询 CustomReportGroup 列表，filters 为可选条件，total 为满足条件的总条数
func ListCustomReportGroup(page, size int, filters map[string]interface{}) ([]*CustomReportGroup, int64, error) {
	var customReportGroupList []*CustomReportGroup
	var total int64
	tx := applyFilters(ensureDB().Model(&CustomReportGroup{}), filters)
	if err := listPage(tx, page, size, &customReportGroupList, &total); err != nil {
		return nil, 0, err
	}
	return customReportGroupList, total, nil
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
func FindCustomReportEventByID(recordID interface{}) (*CustomReportEvent, error) {
	var customReportEvent CustomReportEvent
	err := ensureDB().Where("id = ?", recordID).First(&customReportEvent).Error
	return &customReportEvent, err
}

// ListCustomReportEvent 分页查询 CustomReportEvent 列表，filters 为可选条件，total 为满足条件的总条数
func ListCustomReportEvent(page, size int, filters map[string]interface{}) ([]*CustomReportEvent, int64, error) {
	var customReportEventList []*CustomReportEvent
	var total int64
	tx := applyFilters(ensureDB().Model(&CustomReportEvent{}), filters)
	if err := listPage(tx, page, size, &customReportEventList, &total); err != nil {
		return nil, 0, err
	}
	return customReportEventList, total, nil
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
func FindCustomReportRunByID(recordID interface{}) (*CustomReportRun, error) {
	var customReportRun CustomReportRun
	err := ensureDB().Where("id = ?", recordID).First(&customReportRun).Error
	return &customReportRun, err
}

// ListCustomReportRun 分页查询 CustomReportRun 列表，filters 为可选条件，total 为满足条件的总条数
func ListCustomReportRun(page, size int, filters map[string]interface{}) ([]*CustomReportRun, int64, error) {
	var customReportRunList []*CustomReportRun
	var total int64
	tx := applyFilters(ensureDB().Model(&CustomReportRun{}), filters)
	if err := listPage(tx, page, size, &customReportRunList, &total); err != nil {
		return nil, 0, err
	}
	return customReportRunList, total, nil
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
func FindCustomReportRetentionByID(recordID interface{}) (*CustomReportRetention, error) {
	var customReportRetention CustomReportRetention
	err := ensureDB().Where("id = ?", recordID).First(&customReportRetention).Error
	return &customReportRetention, err
}

// ListCustomReportRetention 分页查询 CustomReportRetention 列表，filters 为可选条件，total 为满足条件的总条数
func ListCustomReportRetention(page, size int, filters map[string]interface{}) ([]*CustomReportRetention, int64, error) {
	var customReportRetentionList []*CustomReportRetention
	var total int64
	tx := applyFilters(ensureDB().Model(&CustomReportRetention{}), filters)
	if err := listPage(tx, page, size, &customReportRetentionList, &total); err != nil {
		return nil, 0, err
	}
	return customReportRetentionList, total, nil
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
func FindCustomReportFillRecordByID(recordID interface{}) (*CustomReportFillRecord, error) {
	var customReportFillRecord CustomReportFillRecord
	err := ensureDB().Where("id = ?", recordID).First(&customReportFillRecord).Error
	return &customReportFillRecord, err
}

// ListCustomReportFillRecord 分页查询 CustomReportFillRecord 列表，filters 为可选条件，total 为满足条件的总条数
func ListCustomReportFillRecord(page, size int, filters map[string]interface{}) ([]*CustomReportFillRecord, int64, error) {
	var customReportFillRecordList []*CustomReportFillRecord
	var total int64
	tx := applyFilters(ensureDB().Model(&CustomReportFillRecord{}), filters)
	if err := listPage(tx, page, size, &customReportFillRecordList, &total); err != nil {
		return nil, 0, err
	}
	return customReportFillRecordList, total, nil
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
func FindCustomReportTemplateByID(recordID interface{}) (*CustomReportTemplate, error) {
	var customReportTemplate CustomReportTemplate
	err := ensureDB().Where("id = ?", recordID).First(&customReportTemplate).Error
	return &customReportTemplate, err
}

// ListCustomReportTemplate 分页查询 CustomReportTemplate 列表，filters 为可选条件，total 为满足条件的总条数
func ListCustomReportTemplate(page, size int, filters map[string]interface{}) ([]*CustomReportTemplate, int64, error) {
	var customReportTemplateList []*CustomReportTemplate
	var total int64
	tx := applyFilters(ensureDB().Model(&CustomReportTemplate{}), filters)
	if err := listPage(tx, page, size, &customReportTemplateList, &total); err != nil {
		return nil, 0, err
	}
	return customReportTemplateList, total, nil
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
func FindCustomReportTemplateVersionByID(recordID interface{}) (*CustomReportTemplateVersion, error) {
	var customReportTemplateVersion CustomReportTemplateVersion
	err := ensureDB().Where("id = ?", recordID).First(&customReportTemplateVersion).Error
	return &customReportTemplateVersion, err
}

// ListCustomReportTemplateVersion 分页查询 CustomReportTemplateVersion 列表，filters 为可选条件，total 为满足条件的总条数
func ListCustomReportTemplateVersion(page, size int, filters map[string]interface{}) ([]*CustomReportTemplateVersion, int64, error) {
	var customReportTemplateVersionList []*CustomReportTemplateVersion
	var total int64
	tx := applyFilters(ensureDB().Model(&CustomReportTemplateVersion{}), filters)
	if err := listPage(tx, page, size, &customReportTemplateVersionList, &total); err != nil {
		return nil, 0, err
	}
	return customReportTemplateVersionList, total, nil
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
func FindReportQuerySchemeByID(recordID interface{}) (*ReportQueryScheme, error) {
	var reportQueryScheme ReportQueryScheme
	err := ensureDB().Where("id = ?", recordID).First(&reportQueryScheme).Error
	return &reportQueryScheme, err
}

// ListReportQueryScheme 分页查询 ReportQueryScheme 列表，filters 为可选条件，total 为满足条件的总条数
func ListReportQueryScheme(page, size int, filters map[string]interface{}) ([]*ReportQueryScheme, int64, error) {
	var reportQuerySchemeList []*ReportQueryScheme
	var total int64
	tx := applyFilters(ensureDB().Model(&ReportQueryScheme{}), filters)
	if err := listPage(tx, page, size, &reportQuerySchemeList, &total); err != nil {
		return nil, 0, err
	}
	return reportQuerySchemeList, total, nil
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
func FindReportTempleteByID(recordID interface{}) (*ReportTemplete, error) {
	var reportTemplete ReportTemplete
	err := ensureDB().Where("id = ?", recordID).First(&reportTemplete).Error
	return &reportTemplete, err
}

// ListReportTemplete 分页查询 ReportTemplete 列表，filters 为可选条件，total 为满足条件的总条数
func ListReportTemplete(page, size int, filters map[string]interface{}) ([]*ReportTemplete, int64, error) {
	var reportTempleteList []*ReportTemplete
	var total int64
	tx := applyFilters(ensureDB().Model(&ReportTemplete{}), filters)
	if err := listPage(tx, page, size, &reportTempleteList, &total); err != nil {
		return nil, 0, err
	}
	return reportTempleteList, total, nil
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
func FindRuntimeLogEventByID(recordID interface{}) (*RuntimeLogEvent, error) {
	var runtimeLogEvent RuntimeLogEvent
	err := ensureDB().Where("id = ?", recordID).First(&runtimeLogEvent).Error
	return &runtimeLogEvent, err
}

// ListRuntimeLogEvent 分页查询 RuntimeLogEvent 列表，filters 为可选条件，total 为满足条件的总条数
func ListRuntimeLogEvent(page, size int, filters map[string]interface{}) ([]*RuntimeLogEvent, int64, error) {
	var runtimeLogEventList []*RuntimeLogEvent
	var total int64
	tx := applyFilters(ensureDB().Model(&RuntimeLogEvent{}), filters)
	if err := listPage(tx, page, size, &runtimeLogEventList, &total); err != nil {
		return nil, 0, err
	}
	return runtimeLogEventList, total, nil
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
func FindSl651DevicesDataModelByID(recordID interface{}) (*Sl651DevicesDataModel, error) {
	var sl651DevicesDataModel Sl651DevicesDataModel
	err := ensureDB().Where("id = ?", recordID).First(&sl651DevicesDataModel).Error
	return &sl651DevicesDataModel, err
}

// ListSl651DevicesDataModel 分页查询 Sl651DevicesDataModel 列表，filters 为可选条件，total 为满足条件的总条数
func ListSl651DevicesDataModel(page, size int, filters map[string]interface{}) ([]*Sl651DevicesDataModel, int64, error) {
	var sl651DevicesDataModelList []*Sl651DevicesDataModel
	var total int64
	tx := applyFilters(ensureDB().Model(&Sl651DevicesDataModel{}), filters)
	if err := listPage(tx, page, size, &sl651DevicesDataModelList, &total); err != nil {
		return nil, 0, err
	}
	return sl651DevicesDataModelList, total, nil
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
func FindSnmpDevicesDataModelByID(recordID interface{}) (*SnmpDevicesDataModel, error) {
	var snmpDevicesDataModel SnmpDevicesDataModel
	err := ensureDB().Where("id = ?", recordID).First(&snmpDevicesDataModel).Error
	return &snmpDevicesDataModel, err
}

// ListSnmpDevicesDataModel 分页查询 SnmpDevicesDataModel 列表，filters 为可选条件，total 为满足条件的总条数
func ListSnmpDevicesDataModel(page, size int, filters map[string]interface{}) ([]*SnmpDevicesDataModel, int64, error) {
	var snmpDevicesDataModelList []*SnmpDevicesDataModel
	var total int64
	tx := applyFilters(ensureDB().Model(&SnmpDevicesDataModel{}), filters)
	if err := listPage(tx, page, size, &snmpDevicesDataModelList, &total); err != nil {
		return nil, 0, err
	}
	return snmpDevicesDataModelList, total, nil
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
func FindSqlReportTempleteByID(recordID interface{}) (*SqlReportTemplete, error) {
	var sqlReportTemplete SqlReportTemplete
	err := ensureDB().Where("id = ?", recordID).First(&sqlReportTemplete).Error
	return &sqlReportTemplete, err
}

// ListSqlReportTemplete 分页查询 SqlReportTemplete 列表，filters 为可选条件，total 为满足条件的总条数
func ListSqlReportTemplete(page, size int, filters map[string]interface{}) ([]*SqlReportTemplete, int64, error) {
	var sqlReportTempleteList []*SqlReportTemplete
	var total int64
	tx := applyFilters(ensureDB().Model(&SqlReportTemplete{}), filters)
	if err := listPage(tx, page, size, &sqlReportTempleteList, &total); err != nil {
		return nil, 0, err
	}
	return sqlReportTempleteList, total, nil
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
func FindSystemDataInterfaceByID(recordID interface{}) (*SystemDataInterface, error) {
	var systemDataInterface SystemDataInterface
	err := ensureDB().Where("id = ?", recordID).First(&systemDataInterface).Error
	return &systemDataInterface, err
}

// ListSystemDataInterface 分页查询 SystemDataInterface 列表，filters 为可选条件，total 为满足条件的总条数
func ListSystemDataInterface(page, size int, filters map[string]interface{}) ([]*SystemDataInterface, int64, error) {
	var systemDataInterfaceList []*SystemDataInterface
	var total int64
	tx := applyFilters(ensureDB().Model(&SystemDataInterface{}), filters)
	if err := listPage(tx, page, size, &systemDataInterfaceList, &total); err != nil {
		return nil, 0, err
	}
	return systemDataInterfaceList, total, nil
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
func FindDeviceRealDataByID(recordID interface{}) (*DeviceRealData, error) {
	var deviceRealData DeviceRealData
	err := ensureDB().Where("id = ?", recordID).First(&deviceRealData).Error
	return &deviceRealData, err
}

// ListDeviceRealData 分页查询 DeviceRealData 列表，filters 为可选条件，total 为满足条件的总条数
func ListDeviceRealData(page, size int, filters map[string]interface{}) ([]*DeviceRealData, int64, error) {
	var deviceRealDataList []*DeviceRealData
	var total int64
	tx := applyFilters(ensureDB().Model(&DeviceRealData{}), filters)
	if err := listPage(tx, page, size, &deviceRealDataList, &total); err != nil {
		return nil, 0, err
	}
	return deviceRealDataList, total, nil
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
func FindSystemDataModelByID(recordID interface{}) (*SystemDataModel, error) {
	var systemDataModel SystemDataModel
	err := ensureDB().Where("id = ?", recordID).First(&systemDataModel).Error
	return &systemDataModel, err
}

// ListSystemDataModel 分页查询 SystemDataModel 列表，filters 为可选条件，total 为满足条件的总条数
func ListSystemDataModel(page, size int, filters map[string]interface{}) ([]*SystemDataModel, int64, error) {
	var systemDataModelList []*SystemDataModel
	var total int64
	tx := applyFilters(ensureDB().Model(&SystemDataModel{}), filters)
	if err := listPage(tx, page, size, &systemDataModelList, &total); err != nil {
		return nil, 0, err
	}
	return systemDataModelList, total, nil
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
func FindSystemDataTempleteByID(recordID interface{}) (*SystemDataTemplete, error) {
	var systemDataTemplete SystemDataTemplete
	err := ensureDB().Where("id = ?", recordID).First(&systemDataTemplete).Error
	return &systemDataTemplete, err
}

// ListSystemDataTemplete 分页查询 SystemDataTemplete 列表，filters 为可选条件，total 为满足条件的总条数
func ListSystemDataTemplete(page, size int, filters map[string]interface{}) ([]*SystemDataTemplete, int64, error) {
	var systemDataTempleteList []*SystemDataTemplete
	var total int64
	tx := applyFilters(ensureDB().Model(&SystemDataTemplete{}), filters)
	if err := listPage(tx, page, size, &systemDataTempleteList, &total); err != nil {
		return nil, 0, err
	}
	return systemDataTempleteList, total, nil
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
func FindSystemImgeByID(recordID interface{}) (*SystemImge, error) {
	var systemImge SystemImge
	err := ensureDB().Where("id = ?", recordID).First(&systemImge).Error
	return &systemImge, err
}

// ListSystemImge 分页查询 SystemImge 列表，filters 为可选条件，total 为满足条件的总条数
func ListSystemImge(page, size int, filters map[string]interface{}) ([]*SystemImge, int64, error) {
	var systemImgeList []*SystemImge
	var total int64
	tx := applyFilters(ensureDB().Model(&SystemImge{}), filters)
	if err := listPage(tx, page, size, &systemImgeList, &total); err != nil {
		return nil, 0, err
	}
	return systemImgeList, total, nil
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
func FindMonitorListByID(recordID interface{}) (*MonitorList, error) {
	var monitorList MonitorList
	err := ensureDB().Where("id = ?", recordID).First(&monitorList).Error
	return &monitorList, err
}

// ListMonitorList 分页查询 MonitorList 列表，filters 为可选条件，total 为满足条件的总条数
func ListMonitorList(page, size int, filters map[string]interface{}) ([]*MonitorList, int64, error) {
	var monitorListList []*MonitorList
	var total int64
	tx := applyFilters(ensureDB().Model(&MonitorList{}), filters)
	if err := listPage(tx, page, size, &monitorListList, &total); err != nil {
		return nil, 0, err
	}
	return monitorListList, total, nil
}

// Create 新增一条 OutConnectList 记录

// 按业务域拆分自 EntityCrud.go，保持全部对外符号与行为不变。
package models

func FindDevicesSupportListByID(recordID interface{}) (*DevicesSupportList, error) {
	var devicesSupportList DevicesSupportList
	err := ensureDB().Where("id = ?", recordID).First(&devicesSupportList).Error
	return &devicesSupportList, err
}

// ListDevicesSupportList 分页查询 DevicesSupportList 列表，filters 为可选条件，total 为满足条件的总条数
func ListDevicesSupportList(page, size int, filters map[string]interface{}) ([]*DevicesSupportList, int64, error) {
	var devicesSupportListList []*DevicesSupportList
	var total int64
	tx := applyFilters(ensureDB().Model(&DevicesSupportList{}), filters)
	if err := listPage(tx, page, size, &devicesSupportListList, &total); err != nil {
		return nil, 0, err
	}
	return devicesSupportListList, total, nil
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
func FindRestFulDataModelByID(recordID interface{}) (*RestFulDataModel, error) {
	var restFulDataModel RestFulDataModel
	err := ensureDB().Where("id = ?", recordID).First(&restFulDataModel).Error
	return &restFulDataModel, err
}

// ListRestFulDataModel 分页查询 RestFulDataModel 列表，filters 为可选条件，total 为满足条件的总条数
func ListRestFulDataModel(page, size int, filters map[string]interface{}) ([]*RestFulDataModel, int64, error) {
	var restFulDataModelList []*RestFulDataModel
	var total int64
	tx := applyFilters(ensureDB().Model(&RestFulDataModel{}), filters)
	if err := listPage(tx, page, size, &restFulDataModelList, &total); err != nil {
		return nil, 0, err
	}
	return restFulDataModelList, total, nil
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
func FindDisplayModelLayerByID(recordID interface{}) (*DisplayModelLayer, error) {
	var displayModelLayer DisplayModelLayer
	err := ensureDB().Where("id = ?", recordID).First(&displayModelLayer).Error
	return &displayModelLayer, err
}

// ListDisplayModelLayer 分页查询 DisplayModelLayer 列表，filters 为可选条件，total 为满足条件的总条数
func ListDisplayModelLayer(page, size int, filters map[string]interface{}) ([]*DisplayModelLayer, int64, error) {
	var displayModelLayerList []*DisplayModelLayer
	var total int64
	tx := applyFilters(ensureDB().Model(&DisplayModelLayer{}), filters)
	if err := listPage(tx, page, size, &displayModelLayerList, &total); err != nil {
		return nil, 0, err
	}
	return displayModelLayerList, total, nil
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
func FindDisplayModelsByID(recordID interface{}) (*DisplayModels, error) {
	var displayModels DisplayModels
	err := ensureDB().Where("id = ?", recordID).First(&displayModels).Error
	return &displayModels, err
}

// ListDisplayModels 分页查询 DisplayModels 列表，filters 为可选条件，total 为满足条件的总条数
func ListDisplayModels(page, size int, filters map[string]interface{}) ([]*DisplayModels, int64, error) {
	var displayModelsList []*DisplayModels
	var total int64
	tx := applyFilters(ensureDB().Model(&DisplayModels{}), filters)
	if err := listPage(tx, page, size, &displayModelsList, &total); err != nil {
		return nil, 0, err
	}
	return displayModelsList, total, nil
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
func FindDisplayModelsUserListByID(recordID interface{}) (*DisplayModelsUserList, error) {
	var displayModelsUserList DisplayModelsUserList
	err := ensureDB().Where("id = ?", recordID).First(&displayModelsUserList).Error
	return &displayModelsUserList, err
}

// ListDisplayModelsUserList 分页查询 DisplayModelsUserList 列表，filters 为可选条件，total 为满足条件的总条数
func ListDisplayModelsUserList(page, size int, filters map[string]interface{}) ([]*DisplayModelsUserList, int64, error) {
	var displayModelsUserListList []*DisplayModelsUserList
	var total int64
	tx := applyFilters(ensureDB().Model(&DisplayModelsUserList{}), filters)
	if err := listPage(tx, page, size, &displayModelsUserListList, &total); err != nil {
		return nil, 0, err
	}
	return displayModelsUserListList, total, nil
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
func FindDlt645DevicesDataModelByID(recordID interface{}) (*Dlt645DevicesDataModel, error) {
	var dlt645DevicesDataModel Dlt645DevicesDataModel
	err := ensureDB().Where("id = ?", recordID).First(&dlt645DevicesDataModel).Error
	return &dlt645DevicesDataModel, err
}

// ListDlt645DevicesDataModel 分页查询 Dlt645DevicesDataModel 列表，filters 为可选条件，total 为满足条件的总条数
func ListDlt645DevicesDataModel(page, size int, filters map[string]interface{}) ([]*Dlt645DevicesDataModel, int64, error) {
	var dlt645DevicesDataModelList []*Dlt645DevicesDataModel
	var total int64
	tx := applyFilters(ensureDB().Model(&Dlt645DevicesDataModel{}), filters)
	if err := listPage(tx, page, size, &dlt645DevicesDataModelList, &total); err != nil {
		return nil, 0, err
	}
	return dlt645DevicesDataModelList, total, nil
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
func FindDnp3DevicesDataModelByID(recordID interface{}) (*Dnp3DevicesDataModel, error) {
	var dnp3DevicesDataModel Dnp3DevicesDataModel
	err := ensureDB().Where("id = ?", recordID).First(&dnp3DevicesDataModel).Error
	return &dnp3DevicesDataModel, err
}

// ListDnp3DevicesDataModel 分页查询 Dnp3DevicesDataModel 列表，filters 为可选条件，total 为满足条件的总条数
func ListDnp3DevicesDataModel(page, size int, filters map[string]interface{}) ([]*Dnp3DevicesDataModel, int64, error) {
	var dnp3DevicesDataModelList []*Dnp3DevicesDataModel
	var total int64
	tx := applyFilters(ensureDB().Model(&Dnp3DevicesDataModel{}), filters)
	if err := listPage(tx, page, size, &dnp3DevicesDataModelList, &total); err != nil {
		return nil, 0, err
	}
	return dnp3DevicesDataModelList, total, nil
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
func FindEthernetipDevicesDataModelByID(recordID interface{}) (*EthernetipDevicesDataModel, error) {
	var ethernetipDevicesDataModel EthernetipDevicesDataModel
	err := ensureDB().Where("id = ?", recordID).First(&ethernetipDevicesDataModel).Error
	return &ethernetipDevicesDataModel, err
}

// ListEthernetipDevicesDataModel 分页查询 EthernetipDevicesDataModel 列表，filters 为可选条件，total 为满足条件的总条数
func ListEthernetipDevicesDataModel(page, size int, filters map[string]interface{}) ([]*EthernetipDevicesDataModel, int64, error) {
	var ethernetipDevicesDataModelList []*EthernetipDevicesDataModel
	var total int64
	tx := applyFilters(ensureDB().Model(&EthernetipDevicesDataModel{}), filters)
	if err := listPage(tx, page, size, &ethernetipDevicesDataModelList, &total); err != nil {
		return nil, 0, err
	}
	return ethernetipDevicesDataModelList, total, nil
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
func FindDevicesHistoryDataListByID(recordID interface{}) (*DevicesHistoryDataList, error) {
	var devicesHistoryDataList DevicesHistoryDataList
	err := ensureDB().Where("id = ?", recordID).First(&devicesHistoryDataList).Error
	return &devicesHistoryDataList, err
}

// ListDevicesHistoryDataList 分页查询 DevicesHistoryDataList 列表，filters 为可选条件，total 为满足条件的总条数
func ListDevicesHistoryDataList(page, size int, filters map[string]interface{}) ([]*DevicesHistoryDataList, int64, error) {
	var devicesHistoryDataListList []*DevicesHistoryDataList
	var total int64
	tx := applyFilters(ensureDB().Model(&DevicesHistoryDataList{}), filters)
	if err := listPage(tx, page, size, &devicesHistoryDataListList, &total); err != nil {
		return nil, 0, err
	}
	return devicesHistoryDataListList, total, nil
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
func FindFlowDefinitionByID(recordID interface{}) (*FlowDefinition, error) {
	var flowDefinition FlowDefinition
	err := ensureDB().Where("id = ?", recordID).First(&flowDefinition).Error
	return &flowDefinition, err
}

// ListFlowDefinition 分页查询 FlowDefinition 列表，filters 为可选条件，total 为满足条件的总条数
func ListFlowDefinition(page, size int, filters map[string]interface{}) ([]*FlowDefinition, int64, error) {
	var flowDefinitionList []*FlowDefinition
	var total int64
	tx := applyFilters(ensureDB().Model(&FlowDefinition{}), filters)
	if err := listPage(tx, page, size, &flowDefinitionList, &total); err != nil {
		return nil, 0, err
	}
	return flowDefinitionList, total, nil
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
func FindGb28181ChannelAnalysisByID(recordID interface{}) (*Gb28181ChannelAnalysis, error) {
	var gb28181ChannelAnalysis Gb28181ChannelAnalysis
	err := ensureDB().Where("id = ?", recordID).First(&gb28181ChannelAnalysis).Error
	return &gb28181ChannelAnalysis, err
}

// ListGb28181ChannelAnalysis 分页查询 Gb28181ChannelAnalysis 列表，filters 为可选条件，total 为满足条件的总条数
func ListGb28181ChannelAnalysis(page, size int, filters map[string]interface{}) ([]*Gb28181ChannelAnalysis, int64, error) {
	var gb28181ChannelAnalysisList []*Gb28181ChannelAnalysis
	var total int64
	tx := applyFilters(ensureDB().Model(&Gb28181ChannelAnalysis{}), filters)
	if err := listPage(tx, page, size, &gb28181ChannelAnalysisList, &total); err != nil {
		return nil, 0, err
	}
	return gb28181ChannelAnalysisList, total, nil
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
func FindHj212DevicesDataModelByID(recordID interface{}) (*Hj212DevicesDataModel, error) {
	var hj212DevicesDataModel Hj212DevicesDataModel
	err := ensureDB().Where("id = ?", recordID).First(&hj212DevicesDataModel).Error
	return &hj212DevicesDataModel, err
}

// ListHj212DevicesDataModel 分页查询 Hj212DevicesDataModel 列表，filters 为可选条件，total 为满足条件的总条数
func ListHj212DevicesDataModel(page, size int, filters map[string]interface{}) ([]*Hj212DevicesDataModel, int64, error) {
	var hj212DevicesDataModelList []*Hj212DevicesDataModel
	var total int64
	tx := applyFilters(ensureDB().Model(&Hj212DevicesDataModel{}), filters)
	if err := listPage(tx, page, size, &hj212DevicesDataModelList, &total); err != nil {
		return nil, 0, err
	}
	return hj212DevicesDataModelList, total, nil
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
func FindIec104DataPushModelByID(recordID interface{}) (*Iec104DataPushModel, error) {
	var iec104DataPushModel Iec104DataPushModel
	err := ensureDB().Where("id = ?", recordID).First(&iec104DataPushModel).Error
	return &iec104DataPushModel, err
}

// ListIec104DataPushModel 分页查询 Iec104DataPushModel 列表，filters 为可选条件，total 为满足条件的总条数
func ListIec104DataPushModel(page, size int, filters map[string]interface{}) ([]*Iec104DataPushModel, int64, error) {
	var iec104DataPushModelList []*Iec104DataPushModel
	var total int64
	tx := applyFilters(ensureDB().Model(&Iec104DataPushModel{}), filters)
	if err := listPage(tx, page, size, &iec104DataPushModelList, &total); err != nil {
		return nil, 0, err
	}
	return iec104DataPushModelList, total, nil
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
func FindIec104DevicesDataModelByID(recordID interface{}) (*Iec104DevicesDataModel, error) {
	var iec104DevicesDataModel Iec104DevicesDataModel
	err := ensureDB().Where("id = ?", recordID).First(&iec104DevicesDataModel).Error
	return &iec104DevicesDataModel, err
}

// ListIec104DevicesDataModel 分页查询 Iec104DevicesDataModel 列表，filters 为可选条件，total 为满足条件的总条数
func ListIec104DevicesDataModel(page, size int, filters map[string]interface{}) ([]*Iec104DevicesDataModel, int64, error) {
	var iec104DevicesDataModelList []*Iec104DevicesDataModel
	var total int64
	tx := applyFilters(ensureDB().Model(&Iec104DevicesDataModel{}), filters)
	if err := listPage(tx, page, size, &iec104DevicesDataModelList, &total); err != nil {
		return nil, 0, err
	}
	return iec104DevicesDataModelList, total, nil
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
func FindSystemJournalByID(recordID interface{}) (*SystemJournal, error) {
	var systemJournal SystemJournal
	err := ensureDB().Where("id = ?", recordID).First(&systemJournal).Error
	return &systemJournal, err
}

// ListSystemJournal 分页查询 SystemJournal 列表，filters 为可选条件，total 为满足条件的总条数
func ListSystemJournal(page, size int, filters map[string]interface{}) ([]*SystemJournal, int64, error) {
	var systemJournalList []*SystemJournal
	var total int64
	tx := applyFilters(ensureDB().Model(&SystemJournal{}), filters)
	if err := listPage(tx, page, size, &systemJournalList, &total); err != nil {
		return nil, 0, err
	}
	return systemJournalList, total, nil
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
func FindMaintenancePlanByID(recordID interface{}) (*MaintenancePlan, error) {
	var maintenancePlan MaintenancePlan
	err := ensureDB().Where("id = ?", recordID).First(&maintenancePlan).Error
	return &maintenancePlan, err
}

// ListMaintenancePlan 分页查询 MaintenancePlan 列表，filters 为可选条件，total 为满足条件的总条数
func ListMaintenancePlan(page, size int, filters map[string]interface{}) ([]*MaintenancePlan, int64, error) {
	var maintenancePlanList []*MaintenancePlan
	var total int64
	tx := applyFilters(ensureDB().Model(&MaintenancePlan{}), filters)
	if err := listPage(tx, page, size, &maintenancePlanList, &total); err != nil {
		return nil, 0, err
	}
	return maintenancePlanList, total, nil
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
func FindMaintenanceWorkOrderByID(recordID interface{}) (*MaintenanceWorkOrder, error) {
	var maintenanceWorkOrder MaintenanceWorkOrder
	err := ensureDB().Where("id = ?", recordID).First(&maintenanceWorkOrder).Error
	return &maintenanceWorkOrder, err
}

// ListMaintenanceWorkOrder 分页查询 MaintenanceWorkOrder 列表，filters 为可选条件，total 为满足条件的总条数
func ListMaintenanceWorkOrder(page, size int, filters map[string]interface{}) ([]*MaintenanceWorkOrder, int64, error) {
	var maintenanceWorkOrderList []*MaintenanceWorkOrder
	var total int64
	tx := applyFilters(ensureDB().Model(&MaintenanceWorkOrder{}), filters)
	if err := listPage(tx, page, size, &maintenanceWorkOrderList, &total); err != nil {
		return nil, 0, err
	}
	return maintenanceWorkOrderList, total, nil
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
func FindMaintenanceDispatchRecordByID(recordID interface{}) (*MaintenanceDispatchRecord, error) {
	var maintenanceDispatchRecord MaintenanceDispatchRecord
	err := ensureDB().Where("id = ?", recordID).First(&maintenanceDispatchRecord).Error
	return &maintenanceDispatchRecord, err
}

// ListMaintenanceDispatchRecord 分页查询 MaintenanceDispatchRecord 列表，filters 为可选条件，total 为满足条件的总条数
func ListMaintenanceDispatchRecord(page, size int, filters map[string]interface{}) ([]*MaintenanceDispatchRecord, int64, error) {
	var maintenanceDispatchRecordList []*MaintenanceDispatchRecord
	var total int64
	tx := applyFilters(ensureDB().Model(&MaintenanceDispatchRecord{}), filters)
	if err := listPage(tx, page, size, &maintenanceDispatchRecordList, &total); err != nil {
		return nil, 0, err
	}
	return maintenanceDispatchRecordList, total, nil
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
func FindMaintenanceDeviceArchiveByID(recordID interface{}) (*MaintenanceDeviceArchive, error) {
	var maintenanceDeviceArchive MaintenanceDeviceArchive
	err := ensureDB().Where("id = ?", recordID).First(&maintenanceDeviceArchive).Error
	return &maintenanceDeviceArchive, err
}

// ListMaintenanceDeviceArchive 分页查询 MaintenanceDeviceArchive 列表，filters 为可选条件，total 为满足条件的总条数
func ListMaintenanceDeviceArchive(page, size int, filters map[string]interface{}) ([]*MaintenanceDeviceArchive, int64, error) {
	var maintenanceDeviceArchiveList []*MaintenanceDeviceArchive
	var total int64
	tx := applyFilters(ensureDB().Model(&MaintenanceDeviceArchive{}), filters)
	if err := listPage(tx, page, size, &maintenanceDeviceArchiveList, &total); err != nil {
		return nil, 0, err
	}
	return maintenanceDeviceArchiveList, total, nil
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
func FindMaintenanceWorkOrderAlarmByID(recordID interface{}) (*MaintenanceWorkOrderAlarm, error) {
	var maintenanceWorkOrderAlarm MaintenanceWorkOrderAlarm
	err := ensureDB().Where("id = ?", recordID).First(&maintenanceWorkOrderAlarm).Error
	return &maintenanceWorkOrderAlarm, err
}

// ListMaintenanceWorkOrderAlarm 分页查询 MaintenanceWorkOrderAlarm 列表，filters 为可选条件，total 为满足条件的总条数
func ListMaintenanceWorkOrderAlarm(page, size int, filters map[string]interface{}) ([]*MaintenanceWorkOrderAlarm, int64, error) {
	var maintenanceWorkOrderAlarmList []*MaintenanceWorkOrderAlarm
	var total int64
	tx := applyFilters(ensureDB().Model(&MaintenanceWorkOrderAlarm{}), filters)
	if err := listPage(tx, page, size, &maintenanceWorkOrderAlarmList, &total); err != nil {
		return nil, 0, err
	}
	return maintenanceWorkOrderAlarmList, total, nil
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
func FindMaintenanceRepairRequestByID(recordID interface{}) (*MaintenanceRepairRequest, error) {
	var maintenanceRepairRequest MaintenanceRepairRequest
	err := ensureDB().Where("id = ?", recordID).First(&maintenanceRepairRequest).Error
	return &maintenanceRepairRequest, err
}

// ListMaintenanceRepairRequest 分页查询 MaintenanceRepairRequest 列表，filters 为可选条件，total 为满足条件的总条数
func ListMaintenanceRepairRequest(page, size int, filters map[string]interface{}) ([]*MaintenanceRepairRequest, int64, error) {
	var maintenanceRepairRequestList []*MaintenanceRepairRequest
	var total int64
	tx := applyFilters(ensureDB().Model(&MaintenanceRepairRequest{}), filters)
	if err := listPage(tx, page, size, &maintenanceRepairRequestList, &total); err != nil {
		return nil, 0, err
	}
	return maintenanceRepairRequestList, total, nil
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
func FindModbusDevicesDataModelByID(recordID interface{}) (*ModbusDevicesDataModel, error) {
	var modbusDevicesDataModel ModbusDevicesDataModel
	err := ensureDB().Where("id = ?", recordID).First(&modbusDevicesDataModel).Error
	return &modbusDevicesDataModel, err
}

// ListModbusDevicesDataModel 分页查询 ModbusDevicesDataModel 列表，filters 为可选条件，total 为满足条件的总条数
func ListModbusDevicesDataModel(page, size int, filters map[string]interface{}) ([]*ModbusDevicesDataModel, int64, error) {
	var modbusDevicesDataModelList []*ModbusDevicesDataModel
	var total int64
	tx := applyFilters(ensureDB().Model(&ModbusDevicesDataModel{}), filters)
	if err := listPage(tx, page, size, &modbusDevicesDataModelList, &total); err != nil {
		return nil, 0, err
	}
	return modbusDevicesDataModelList, total, nil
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
func FindModbusDevicesRegisterGroupByID(recordID interface{}) (*ModbusDevicesRegisterGroup, error) {
	var modbusDevicesRegisterGroup ModbusDevicesRegisterGroup
	err := ensureDB().Where("id = ?", recordID).First(&modbusDevicesRegisterGroup).Error
	return &modbusDevicesRegisterGroup, err
}

// ListModbusDevicesRegisterGroup 分页查询 ModbusDevicesRegisterGroup 列表，filters 为可选条件，total 为满足条件的总条数
func ListModbusDevicesRegisterGroup(page, size int, filters map[string]interface{}) ([]*ModbusDevicesRegisterGroup, int64, error) {
	var modbusDevicesRegisterGroupList []*ModbusDevicesRegisterGroup
	var total int64
	tx := applyFilters(ensureDB().Model(&ModbusDevicesRegisterGroup{}), filters)
	if err := listPage(tx, page, size, &modbusDevicesRegisterGroupList, &total); err != nil {
		return nil, 0, err
	}
	return modbusDevicesRegisterGroupList, total, nil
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
func FindMqttDevicesDataModelByID(recordID interface{}) (*MqttDevicesDataModel, error) {
	var mqttDevicesDataModel MqttDevicesDataModel
	err := ensureDB().Where("id = ?", recordID).First(&mqttDevicesDataModel).Error
	return &mqttDevicesDataModel, err
}

// ListMqttDevicesDataModel 分页查询 MqttDevicesDataModel 列表，filters 为可选条件，total 为满足条件的总条数

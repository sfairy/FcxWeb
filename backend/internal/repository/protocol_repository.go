// Package repository —— 工业协议设备与点位域。
//
// Task 4 分层骨架：把控制器的 models.<Fn> 调用收敛为按业务域分组的 repository 门面。
// 门面逐符号 1:1 委托 models 包（移动调用点，不复制实现），models 仍是 GORM 实体与
// schema 的唯一归属。分层范式参照 internal/recipe（domain / service / gorm_repository）。
package repository

import (
	"fcxweb/backend/internal/models"
)

// AddConnect 委托 models.AddConnect（签名保持一致）。
func AddConnect(outConnectList *models.OutConnectList) error {
	return models.AddConnect(outConnectList)
}

// BACnetModelAdd 委托 models.BACnetModelAdd（签名保持一致）。
func BACnetModelAdd(bacnetDevicesDataModel *models.BacnetDevicesDataModel) error {
	return models.BACnetModelAdd(bacnetDevicesDataModel)
}

// BACnetModelDel 委托 models.BACnetModelDel（签名保持一致）。
func BACnetModelDel(recordID interface{}) error {
	return models.BACnetModelDel(recordID)
}

// BACnetModelList 委托 models.BACnetModelList（签名保持一致）。
func BACnetModelList(page, size int, muid string) ([]*models.BacnetDevicesDataModel, int64, error) {
	return models.BACnetModelList(page, size, muid)
}

// BACnetModelUpdate 委托 models.BACnetModelUpdate（签名保持一致）。
func BACnetModelUpdate(bacnetDevicesDataModel *models.BacnetDevicesDataModel) error {
	return models.BACnetModelUpdate(bacnetDevicesDataModel)
}

// CJT188NodeAdd 委托 models.CJT188NodeAdd（签名保持一致）。
func CJT188NodeAdd(cjt188DevicesDataModel *models.Cjt188DevicesDataModel) error {
	return models.CJT188NodeAdd(cjt188DevicesDataModel)
}

// CJT188NodeDel 委托 models.CJT188NodeDel（签名保持一致）。
func CJT188NodeDel(recordID interface{}) error {
	return models.CJT188NodeDel(recordID)
}

// CJT188NodeEdit 委托 models.CJT188NodeEdit（签名保持一致）。
func CJT188NodeEdit(cjt188DevicesDataModel *models.Cjt188DevicesDataModel) error {
	return models.CJT188NodeEdit(cjt188DevicesDataModel)
}

// CJT188NodeList 委托 models.CJT188NodeList（签名保持一致）。
func CJT188NodeList(page, size int, muid string) ([]*models.Cjt188DevicesDataModel, int64, error) {
	return models.CJT188NodeList(page, size, muid)
}

// DelConnectOut 委托 models.DelConnectOut（签名保持一致）。
func DelConnectOut(recordID uint) error {
	return models.DelConnectOut(recordID)
}

// DLT645NodeAdd 委托 models.DLT645NodeAdd（签名保持一致）。
func DLT645NodeAdd(dlt645DevicesDataModel *models.Dlt645DevicesDataModel) error {
	return models.DLT645NodeAdd(dlt645DevicesDataModel)
}

// DLT645NodeDel 委托 models.DLT645NodeDel（签名保持一致）。
func DLT645NodeDel(recordID interface{}) error {
	return models.DLT645NodeDel(recordID)
}

// DLT645NodeEdit 委托 models.DLT645NodeEdit（签名保持一致）。
func DLT645NodeEdit(dlt645DevicesDataModel *models.Dlt645DevicesDataModel) error {
	return models.DLT645NodeEdit(dlt645DevicesDataModel)
}

// DLT645NodeList 委托 models.DLT645NodeList（签名保持一致）。
func DLT645NodeList(page, size int, muid string) ([]*models.Dlt645DevicesDataModel, int64, error) {
	return models.DLT645NodeList(page, size, muid)
}

// EditConnect 委托 models.EditConnect（签名保持一致）。
func EditConnect(outConnectList *models.OutConnectList) error {
	return models.EditConnect(outConnectList)
}

// EditConnectStatus 委托 models.EditConnectStatus（签名保持一致）。
func EditConnectStatus(recordID uint, enabled bool) error {
	return models.EditConnectStatus(recordID, enabled)
}

// FindBacnetDevicesDataModelByID 委托 models.FindBacnetDevicesDataModelByID（签名保持一致）。
func FindBacnetDevicesDataModelByID(recordID interface{}) (*models.BacnetDevicesDataModel, error) {
	return models.FindBacnetDevicesDataModelByID(recordID)
}

// FindCjt188DevicesDataModelByID 委托 models.FindCjt188DevicesDataModelByID（签名保持一致）。
func FindCjt188DevicesDataModelByID(recordID interface{}) (*models.Cjt188DevicesDataModel, error) {
	return models.FindCjt188DevicesDataModelByID(recordID)
}

// FindDlt645DevicesDataModelByID 委托 models.FindDlt645DevicesDataModelByID（签名保持一致）。
func FindDlt645DevicesDataModelByID(recordID interface{}) (*models.Dlt645DevicesDataModel, error) {
	return models.FindDlt645DevicesDataModelByID(recordID)
}

// FindHj212DevicesDataModelByID 委托 models.FindHj212DevicesDataModelByID（签名保持一致）。
func FindHj212DevicesDataModelByID(recordID interface{}) (*models.Hj212DevicesDataModel, error) {
	return models.FindHj212DevicesDataModelByID(recordID)
}

// FindIec104DataPushModelByID 委托 models.FindIec104DataPushModelByID（签名保持一致）。
func FindIec104DataPushModelByID(recordID interface{}) (*models.Iec104DataPushModel, error) {
	return models.FindIec104DataPushModelByID(recordID)
}

// FindIec104DevicesDataModelByID 委托 models.FindIec104DevicesDataModelByID（签名保持一致）。
func FindIec104DevicesDataModelByID(recordID interface{}) (*models.Iec104DevicesDataModel, error) {
	return models.FindIec104DevicesDataModelByID(recordID)
}

// FindIec61850DevicesDataModelByID 委托 models.FindIec61850DevicesDataModelByID（签名保持一致）。
func FindIec61850DevicesDataModelByID(recordID interface{}) (*models.Iec61850DevicesDataModel, error) {
	return models.FindIec61850DevicesDataModelByID(recordID)
}

// FindModbusTcpDataPushModelByID 委托 models.FindModbusTcpDataPushModelByID（签名保持一致）。
func FindModbusTcpDataPushModelByID(recordID interface{}) (*models.ModbusTcpDataPushModel, error) {
	return models.FindModbusTcpDataPushModelByID(recordID)
}

// FindMqttDevicesDataModelByID 委托 models.FindMqttDevicesDataModelByID（签名保持一致）。
func FindMqttDevicesDataModelByID(recordID interface{}) (*models.MqttDevicesDataModel, error) {
	return models.FindMqttDevicesDataModelByID(recordID)
}

// FindOpcuaDevicesDataModelByID 委托 models.FindOpcuaDevicesDataModelByID（签名保持一致）。
func FindOpcuaDevicesDataModelByID(recordID interface{}) (*models.OpcuaDevicesDataModel, error) {
	return models.FindOpcuaDevicesDataModelByID(recordID)
}

// FindOutConnectListByID 委托 models.FindOutConnectListByID（签名保持一致）。
func FindOutConnectListByID(recordID interface{}) (*models.OutConnectList, error) {
	return models.FindOutConnectListByID(recordID)
}

// GetConnectOutList 委托 models.GetConnectOutList（签名保持一致）。
func GetConnectOutList(page, size int, projectUuid string) ([]*models.OutConnectList, int64, error) {
	return models.GetConnectOutList(page, size, projectUuid)
}

// HJ212ModelAdd 委托 models.HJ212ModelAdd（签名保持一致）。
func HJ212ModelAdd(hj212DevicesDataModel *models.Hj212DevicesDataModel) error {
	return models.HJ212ModelAdd(hj212DevicesDataModel)
}

// HJ212ModelDel 委托 models.HJ212ModelDel（签名保持一致）。
func HJ212ModelDel(recordID interface{}) error {
	return models.HJ212ModelDel(recordID)
}

// HJ212ModelList 委托 models.HJ212ModelList（签名保持一致）。
func HJ212ModelList(page, size int, muid string) ([]*models.Hj212DevicesDataModel, int64, error) {
	return models.HJ212ModelList(page, size, muid)
}

// HJ212ModelUpdate 委托 models.HJ212ModelUpdate（签名保持一致）。
func HJ212ModelUpdate(hj212DevicesDataModel *models.Hj212DevicesDataModel) error {
	return models.HJ212ModelUpdate(hj212DevicesDataModel)
}

// IEC104NodeAdd 委托 models.IEC104NodeAdd（签名保持一致）。
func IEC104NodeAdd(iec104DevicesDataModel *models.Iec104DevicesDataModel) error {
	return models.IEC104NodeAdd(iec104DevicesDataModel)
}

// IEC104NodeDel 委托 models.IEC104NodeDel（签名保持一致）。
func IEC104NodeDel(recordID interface{}) error {
	return models.IEC104NodeDel(recordID)
}

// IEC104NodeEdit 委托 models.IEC104NodeEdit（签名保持一致）。
func IEC104NodeEdit(iec104DevicesDataModel *models.Iec104DevicesDataModel) error {
	return models.IEC104NodeEdit(iec104DevicesDataModel)
}

// IEC104NodeList 委托 models.IEC104NodeList（签名保持一致）。
func IEC104NodeList(page, size int, muid string) ([]*models.Iec104DevicesDataModel, int64, error) {
	return models.IEC104NodeList(page, size, muid)
}

// IEC61850ModelAdd 委托 models.IEC61850ModelAdd（签名保持一致）。
func IEC61850ModelAdd(iec61850DevicesDataModel *models.Iec61850DevicesDataModel) error {
	return models.IEC61850ModelAdd(iec61850DevicesDataModel)
}

// IEC61850ModelDel 委托 models.IEC61850ModelDel（签名保持一致）。
func IEC61850ModelDel(recordID interface{}) error {
	return models.IEC61850ModelDel(recordID)
}

// IEC61850ModelList 委托 models.IEC61850ModelList（签名保持一致）。
func IEC61850ModelList(page, size int, muid, keyword string) ([]*models.Iec61850DevicesDataModel, int64, error) {
	return models.IEC61850ModelList(page, size, muid, keyword)
}

// IEC61850ModelUpdate 委托 models.IEC61850ModelUpdate（签名保持一致）。
func IEC61850ModelUpdate(iec61850DevicesDataModel *models.Iec61850DevicesDataModel) error {
	return models.IEC61850ModelUpdate(iec61850DevicesDataModel)
}

// ImportFinsModelData 委托 models.ImportFinsModelData（签名保持一致）。
func ImportFinsModelData(muid string, finsDevicesDataModelList []*models.FinsDevicesDataModel) error {
	return models.ImportFinsModelData(muid, finsDevicesDataModelList)
}

// ListBacnetDevicesDataModel 委托 models.ListBacnetDevicesDataModel（签名保持一致）。
func ListBacnetDevicesDataModel(page, size int, filters map[string]interface{}) ([]*models.BacnetDevicesDataModel, int64, error) {
	return models.ListBacnetDevicesDataModel(page, size, filters)
}

// ListCjt188DevicesDataModel 委托 models.ListCjt188DevicesDataModel（签名保持一致）。
func ListCjt188DevicesDataModel(page, size int, filters map[string]interface{}) ([]*models.Cjt188DevicesDataModel, int64, error) {
	return models.ListCjt188DevicesDataModel(page, size, filters)
}

// ListDlt645DevicesDataModel 委托 models.ListDlt645DevicesDataModel（签名保持一致）。
func ListDlt645DevicesDataModel(page, size int, filters map[string]interface{}) ([]*models.Dlt645DevicesDataModel, int64, error) {
	return models.ListDlt645DevicesDataModel(page, size, filters)
}

// ListGb28181AlarmEvent 委托 models.ListGb28181AlarmEvent（签名保持一致）。
func ListGb28181AlarmEvent(page, size int, filters map[string]interface{}) ([]*models.Gb28181AlarmEvent, int64, error) {
	return models.ListGb28181AlarmEvent(page, size, filters)
}

// ListHj212DevicesDataModel 委托 models.ListHj212DevicesDataModel（签名保持一致）。
func ListHj212DevicesDataModel(page, size int, filters map[string]interface{}) ([]*models.Hj212DevicesDataModel, int64, error) {
	return models.ListHj212DevicesDataModel(page, size, filters)
}

// ListIec104DataPushModel 委托 models.ListIec104DataPushModel（签名保持一致）。
func ListIec104DataPushModel(page, size int, filters map[string]interface{}) ([]*models.Iec104DataPushModel, int64, error) {
	return models.ListIec104DataPushModel(page, size, filters)
}

// ListIec104DevicesDataModel 委托 models.ListIec104DevicesDataModel（签名保持一致）。
func ListIec104DevicesDataModel(page, size int, filters map[string]interface{}) ([]*models.Iec104DevicesDataModel, int64, error) {
	return models.ListIec104DevicesDataModel(page, size, filters)
}

// ListIec61850DevicesDataModel 委托 models.ListIec61850DevicesDataModel（签名保持一致）。
func ListIec61850DevicesDataModel(page, size int, filters map[string]interface{}) ([]*models.Iec61850DevicesDataModel, int64, error) {
	return models.ListIec61850DevicesDataModel(page, size, filters)
}

// ListModbusDevicesDataModel 委托 models.ListModbusDevicesDataModel（签名保持一致）。
func ListModbusDevicesDataModel(page, size int, filters map[string]interface{}) ([]*models.ModbusDevicesDataModel, int64, error) {
	return models.ListModbusDevicesDataModel(page, size, filters)
}

// ListModbusTcpDataPushModel 委托 models.ListModbusTcpDataPushModel（签名保持一致）。
func ListModbusTcpDataPushModel(page, size int, filters map[string]interface{}) ([]*models.ModbusTcpDataPushModel, int64, error) {
	return models.ListModbusTcpDataPushModel(page, size, filters)
}

// ListMqttDevicesDataModel 委托 models.ListMqttDevicesDataModel（签名保持一致）。
func ListMqttDevicesDataModel(page, size int, filters map[string]interface{}) ([]*models.MqttDevicesDataModel, int64, error) {
	return models.ListMqttDevicesDataModel(page, size, filters)
}

// ListOpcuaDevicesDataModel 委托 models.ListOpcuaDevicesDataModel（签名保持一致）。
func ListOpcuaDevicesDataModel(page, size int, filters map[string]interface{}) ([]*models.OpcuaDevicesDataModel, int64, error) {
	return models.ListOpcuaDevicesDataModel(page, size, filters)
}

// ModbusModelAdd 委托 models.ModbusModelAdd（签名保持一致）。
func ModbusModelAdd(modbusDevicesDataModel *models.ModbusDevicesDataModel) error {
	return models.ModbusModelAdd(modbusDevicesDataModel)
}

// ModbusModelDel 委托 models.ModbusModelDel（签名保持一致）。
func ModbusModelDel(recordID interface{}) error {
	return models.ModbusModelDel(recordID)
}

// ModBusModelList 委托 models.ModBusModelList（签名保持一致）。
func ModBusModelList(page, size int, muid, keyword string) ([]*models.ModbusDevicesDataModel, int64, error) {
	return models.ModBusModelList(page, size, muid, keyword)
}

// ModbusModelUpdate 委托 models.ModbusModelUpdate（签名保持一致）。
func ModbusModelUpdate(modbusDevicesDataModel *models.ModbusDevicesDataModel) error {
	return models.ModbusModelUpdate(modbusDevicesDataModel)
}

// ModbusRegisterAdd 委托 models.ModbusRegisterAdd（签名保持一致）。
func ModbusRegisterAdd(modbusDevicesRegisterGroup *models.ModbusDevicesRegisterGroup) error {
	return models.ModbusRegisterAdd(modbusDevicesRegisterGroup)
}

// ModbusRegisterDel 委托 models.ModbusRegisterDel（签名保持一致）。
func ModbusRegisterDel(recordID interface{}) error {
	return models.ModbusRegisterDel(recordID)
}

// ModbusRegisterEdit 委托 models.ModbusRegisterEdit（签名保持一致）。
func ModbusRegisterEdit(modbusDevicesRegisterGroup *models.ModbusDevicesRegisterGroup) error {
	return models.ModbusRegisterEdit(modbusDevicesRegisterGroup)
}

// ModbusRegisterList 委托 models.ModbusRegisterList（签名保持一致）。
func ModbusRegisterList(page, size int, filters map[string]interface{}) ([]*models.ModbusDevicesRegisterGroup, int64, error) {
	return models.ModbusRegisterList(page, size, filters)
}

// MqttModelAdd 委托 models.MqttModelAdd（签名保持一致）。
func MqttModelAdd(mqttDevicesDataModel *models.MqttDevicesDataModel) error {
	return models.MqttModelAdd(mqttDevicesDataModel)
}

// MqttModelDel 委托 models.MqttModelDel（签名保持一致）。
func MqttModelDel(recordID interface{}) error {
	return models.MqttModelDel(recordID)
}

// MqttModelList 委托 models.MqttModelList（签名保持一致）。
func MqttModelList(page, size int, muid string) ([]*models.MqttDevicesDataModel, int64, error) {
	return models.MqttModelList(page, size, muid)
}

// MqttModelUpdate 委托 models.MqttModelUpdate（签名保持一致）。
func MqttModelUpdate(mqttDevicesDataModel *models.MqttDevicesDataModel) error {
	return models.MqttModelUpdate(mqttDevicesDataModel)
}

// OpcuaModelAdd 委托 models.OpcuaModelAdd（签名保持一致）。
func OpcuaModelAdd(opcuaDevicesDataModel *models.OpcuaDevicesDataModel) error {
	return models.OpcuaModelAdd(opcuaDevicesDataModel)
}

// OpcuaModelDel 委托 models.OpcuaModelDel（签名保持一致）。
func OpcuaModelDel(recordID interface{}) error {
	return models.OpcuaModelDel(recordID)
}

// OpcuaModelList 委托 models.OpcuaModelList（签名保持一致）。
func OpcuaModelList(page, size int, muid string) ([]*models.OpcuaDevicesDataModel, int64, error) {
	return models.OpcuaModelList(page, size, muid)
}

// OpcuaModelUpdate 委托 models.OpcuaModelUpdate（签名保持一致）。
func OpcuaModelUpdate(opcuaDevicesDataModel *models.OpcuaDevicesDataModel) error {
	return models.OpcuaModelUpdate(opcuaDevicesDataModel)
}

// SimS7ModelAdd 委托 models.SimS7ModelAdd（签名保持一致）。
func SimS7ModelAdd(simS7DataModel *models.SimS7DataModel) error {
	return models.SimS7ModelAdd(simS7DataModel)
}

// SimS7ModelDataAdd 委托 models.SimS7ModelDataAdd（签名保持一致）。
func SimS7ModelDataAdd(simS7DataModelList []*models.SimS7DataModel) error {
	return models.SimS7ModelDataAdd(simS7DataModelList)
}

// SimS7ModelDataDel 委托 models.SimS7ModelDataDel（签名保持一致）。
func SimS7ModelDataDel(recordID interface{}) error {
	return models.SimS7ModelDataDel(recordID)
}

// SimS7ModelDataEdit 委托 models.SimS7ModelDataEdit（签名保持一致）。
func SimS7ModelDataEdit(recordID interface{}, simS7DataModel *models.SimS7DataModel) error {
	return models.SimS7ModelDataEdit(recordID, simS7DataModel)
}

// SimS7ModelDataList 委托 models.SimS7ModelDataList（签名保持一致）。
func SimS7ModelDataList(page, size int, muid string) ([]*models.SimS7DataModel, int64, error) {
	return models.SimS7ModelDataList(page, size, muid)
}

// SimS7ModelList 委托 models.SimS7ModelList（签名保持一致）。
func SimS7ModelList(page, size int, muid string) ([]*models.SimS7DataModel, int64, error) {
	return models.SimS7ModelList(page, size, muid)
}

// SimS7ModelUpdate 委托 models.SimS7ModelUpdate（签名保持一致）。
func SimS7ModelUpdate(simS7DataModel *models.SimS7DataModel) error {
	return models.SimS7ModelUpdate(simS7DataModel)
}

// SnmpModelAdd 委托 models.SnmpModelAdd（签名保持一致）。
func SnmpModelAdd(snmpDevicesDataModel *models.SnmpDevicesDataModel) error {
	return models.SnmpModelAdd(snmpDevicesDataModel)
}

// SnmpModelDel 委托 models.SnmpModelDel（签名保持一致）。
func SnmpModelDel(recordID interface{}) error {
	return models.SnmpModelDel(recordID)
}

// SnmpModelGet 委托 models.SnmpModelGet（签名保持一致）。
func SnmpModelGet(recordID interface{}) (*models.SnmpDevicesDataModel, error) {
	return models.SnmpModelGet(recordID)
}

// SnmpModelHistoryMibsGet 委托 models.SnmpModelHistoryMibsGet（签名保持一致）。
func SnmpModelHistoryMibsGet(muid string) ([]string, error) {
	return models.SnmpModelHistoryMibsGet(muid)
}

// SnmpModelList 委托 models.SnmpModelList（签名保持一致）。
func SnmpModelList(page, size int, muid string) ([]*models.SnmpDevicesDataModel, int64, error) {
	return models.SnmpModelList(page, size, muid)
}

// SnmpModelMibSave 委托 models.SnmpModelMibSave（签名保持一致）。
func SnmpModelMibSave(snmpDevicesDataModelList []*models.SnmpDevicesDataModel) error {
	return models.SnmpModelMibSave(snmpDevicesDataModelList)
}

// SnmpModelMibsDel 委托 models.SnmpModelMibsDel（签名保持一致）。
func SnmpModelMibsDel(muid, mibName string) error {
	return models.SnmpModelMibsDel(muid, mibName)
}

// SnmpModelUpdate 委托 models.SnmpModelUpdate（签名保持一致）。
func SnmpModelUpdate(snmpDevicesDataModel *models.SnmpDevicesDataModel) error {
	return models.SnmpModelUpdate(snmpDevicesDataModel)
}

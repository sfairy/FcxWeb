package service

import (
	"encoding/csv"

	"fcxweb/backend/internal/models"
	"fcxweb/backend/internal/repository"
	devicerepo "fcxweb/backend/internal/repository/device"
	opsrepo "fcxweb/backend/internal/repository/ops"
	protocolrepo "fcxweb/backend/internal/repository/protocol"
	systemrepo "fcxweb/backend/internal/repository/system"
	videorepo "fcxweb/backend/internal/repository/video"
	"fcxweb/backend/internal/task/dealwithcustomdata"
)

// DB/TableQuery/Cursor expose repository-owned query types through the
// service layer so controllers never import repository or gorm directly.
type DispatchDB = repository.DB
type TableQuery = repository.TableQuery
type Cursor = repository.Cursor

func OpenDispatchDB() *repository.DB { return repository.OpenDB() }

func CustomDataAdd(customData *models.CustomData) error {
	err := devicerepo.CustomDataAdd(customData)
	if err == nil {
		dealwithcustomdata.InvalidateCustomDataCache()
	}
	return err
}

func CustomDataDel(recordID uint) error {
	err := devicerepo.CustomDataDel(recordID)
	if err == nil {
		dealwithcustomdata.InvalidateCustomDataCache()
	}
	return err
}

func CustomDataEdit(customData *models.CustomData) error {
	err := devicerepo.CustomDataEdit(customData)
	if err == nil {
		dealwithcustomdata.InvalidateCustomDataCache()
	}
	return err
}

func CustomDataList(page, size int, projectUuid string) ([]*models.CustomData, int64, error) {
	return devicerepo.CustomDataList(page, size, projectUuid)
}

func ListSystemDataModel(page, size int, filters map[string]interface{}) ([]*models.SystemDataModel, int64, error) {
	return devicerepo.ListSystemDataModel(page, size, filters)
}

func SetDeviceEnable(deviceUuid string, enabled bool) error {
	return devicerepo.SetDeviceEnable(deviceUuid, enabled)
}

func StaticDataAdd(staticData *models.StaticData) error {
	return devicerepo.StaticDataAdd(staticData)
}

func StaticDataDel(recordID uint) error {
	return devicerepo.StaticDataDel(recordID)
}

func StaticDataEdit(staticData *models.StaticData) error {
	return devicerepo.StaticDataEdit(staticData)
}

func StaticDataList(page, size int, projectUuid string) ([]*models.StaticData, int64, error) {
	return devicerepo.StaticDataList(page, size, projectUuid)
}

func TableNamesSorted() ([]string, error) {
	return repository.TableNamesSorted()
}

func ExportSQLiteCSV(writer *csv.Writer) error {
	return repository.ExportSQLiteCSV(writer)
}

func MysqlSQLDumpText() (string, error) {
	return repository.MysqlSQLDumpText()
}

func GetSystemDataList(page, size int, projectUuid string) ([]*models.SystemDataModel, int64, error) {
	return devicerepo.GetSystemDataList(page, size, projectUuid)
}

func SnmpModelMibsGet(muid string) ([]*models.SnmpMibEntry, error) {
	return protocolrepo.SnmpModelMibsGet(muid)
}

func FindRoleByName(roleName string) (*models.RolesList, error) {
	return systemrepo.FindRoleByName(roleName)
}

func CountUsersByUsername(username string) int64 {
	return systemrepo.CountUsersByUsername(username)
}

func CreateRecord(value interface{}) error {
	return repository.CreateRecord(value)
}

func ExecuteSQL(stmt string) error {
	return repository.ExecuteSQL(stmt)
}

func TableNames() ([]string, error) {
	return repository.TableNames()
}

func HasTable(name string) bool {
	return repository.HasTable(name)
}

func CurrentDBPath() string {
	return repository.CurrentDBPath()
}

func GetCurrentAlarmList(projectUuid string) ([]*models.DevicesAlarmList, error) {
	return opsrepo.GetCurrentAlarmList(projectUuid)
}

func RandString(count int) string {
	return opsrepo.RandString(count)
}

func ScryptPw(password string) (string, error) {
	return opsrepo.ScryptPw(password)
}

func WriteJournalModel(systemJournal *models.SystemJournal) error {
	return opsrepo.WriteJournalModel(systemJournal)
}

func ProjectHistoryTables(candidates []string) []string {
	return repository.ProjectHistoryTables(candidates)
}

func LoadProjectRows(table, projectUUID string) []map[string]interface{} {
	return repository.LoadProjectRows(table, projectUUID)
}

func InsertTableRow(table string, row map[string]interface{}) error {
	return repository.InsertTableRow(table, row)
}

func CountRowsWhere(table, query string, args ...interface{}) int64 {
	return repository.CountRowsWhere(table, query, args)
}

func TableExists(table string) bool {
	return repository.TableExists(table)
}

func DBValueToString(rawFieldValue interface{}) string {
	return repository.DBValueToString(rawFieldValue)
}

func AddConnect(outConnectList *models.OutConnectList) error {
	return protocolrepo.AddConnect(outConnectList)
}

func BACnetModelAdd(bacnetDevicesDataModel *models.BacnetDevicesDataModel) error {
	return protocolrepo.BACnetModelAdd(bacnetDevicesDataModel)
}

func BACnetModelDel(recordID interface{}) error {
	return protocolrepo.BACnetModelDel(recordID)
}

func BACnetModelList(page, size int, muid string) ([]*models.BacnetDevicesDataModel, int64, error) {
	return protocolrepo.BACnetModelList(page, size, muid)
}

func BACnetModelUpdate(bacnetDevicesDataModel *models.BacnetDevicesDataModel) error {
	return protocolrepo.BACnetModelUpdate(bacnetDevicesDataModel)
}

func CJT188NodeAdd(cjt188DevicesDataModel *models.Cjt188DevicesDataModel) error {
	return protocolrepo.CJT188NodeAdd(cjt188DevicesDataModel)
}

func CJT188NodeDel(recordID interface{}) error {
	return protocolrepo.CJT188NodeDel(recordID)
}

func CJT188NodeEdit(cjt188DevicesDataModel *models.Cjt188DevicesDataModel) error {
	return protocolrepo.CJT188NodeEdit(cjt188DevicesDataModel)
}

func CJT188NodeList(page, size int, muid string) ([]*models.Cjt188DevicesDataModel, int64, error) {
	return protocolrepo.CJT188NodeList(page, size, muid)
}

func DelConnectOut(recordID uint) error {
	return protocolrepo.DelConnectOut(recordID)
}

func DLT645NodeAdd(dlt645DevicesDataModel *models.Dlt645DevicesDataModel) error {
	return protocolrepo.DLT645NodeAdd(dlt645DevicesDataModel)
}

func DLT645NodeDel(recordID interface{}) error {
	return protocolrepo.DLT645NodeDel(recordID)
}

func DLT645NodeEdit(dlt645DevicesDataModel *models.Dlt645DevicesDataModel) error {
	return protocolrepo.DLT645NodeEdit(dlt645DevicesDataModel)
}

func DLT645NodeList(page, size int, muid string) ([]*models.Dlt645DevicesDataModel, int64, error) {
	return protocolrepo.DLT645NodeList(page, size, muid)
}

func EditConnect(outConnectList *models.OutConnectList) error {
	return protocolrepo.EditConnect(outConnectList)
}

func EditConnectStatus(recordID uint, enabled bool) error {
	return protocolrepo.EditConnectStatus(recordID, enabled)
}

func FindBacnetDevicesDataModelByID(recordID interface{}) (*models.BacnetDevicesDataModel, error) {
	return protocolrepo.FindBacnetDevicesDataModelByID(recordID)
}

func FindCjt188DevicesDataModelByID(recordID interface{}) (*models.Cjt188DevicesDataModel, error) {
	return protocolrepo.FindCjt188DevicesDataModelByID(recordID)
}

func FindDlt645DevicesDataModelByID(recordID interface{}) (*models.Dlt645DevicesDataModel, error) {
	return protocolrepo.FindDlt645DevicesDataModelByID(recordID)
}

func FindHj212DevicesDataModelByID(recordID interface{}) (*models.Hj212DevicesDataModel, error) {
	return protocolrepo.FindHj212DevicesDataModelByID(recordID)
}

func FindIec104DataPushModelByID(recordID interface{}) (*models.Iec104DataPushModel, error) {
	return protocolrepo.FindIec104DataPushModelByID(recordID)
}

func FindIec104DevicesDataModelByID(recordID interface{}) (*models.Iec104DevicesDataModel, error) {
	return protocolrepo.FindIec104DevicesDataModelByID(recordID)
}

func FindIec61850DevicesDataModelByID(recordID interface{}) (*models.Iec61850DevicesDataModel, error) {
	return protocolrepo.FindIec61850DevicesDataModelByID(recordID)
}

func FindModbusTcpDataPushModelByID(recordID interface{}) (*models.ModbusTcpDataPushModel, error) {
	return protocolrepo.FindModbusTcpDataPushModelByID(recordID)
}

func FindMqttDevicesDataModelByID(recordID interface{}) (*models.MqttDevicesDataModel, error) {
	return protocolrepo.FindMqttDevicesDataModelByID(recordID)
}

func FindOpcuaDevicesDataModelByID(recordID interface{}) (*models.OpcuaDevicesDataModel, error) {
	return protocolrepo.FindOpcuaDevicesDataModelByID(recordID)
}

func FindOutConnectListByID(recordID interface{}) (*models.OutConnectList, error) {
	return protocolrepo.FindOutConnectListByID(recordID)
}

func GetConnectOutList(page, size int, projectUuid string) ([]*models.OutConnectList, int64, error) {
	return protocolrepo.GetConnectOutList(page, size, projectUuid)
}

func HJ212ModelAdd(hj212DevicesDataModel *models.Hj212DevicesDataModel) error {
	return protocolrepo.HJ212ModelAdd(hj212DevicesDataModel)
}

func HJ212ModelDel(recordID interface{}) error {
	return protocolrepo.HJ212ModelDel(recordID)
}

func HJ212ModelList(page, size int, muid string) ([]*models.Hj212DevicesDataModel, int64, error) {
	return protocolrepo.HJ212ModelList(page, size, muid)
}

func HJ212ModelUpdate(hj212DevicesDataModel *models.Hj212DevicesDataModel) error {
	return protocolrepo.HJ212ModelUpdate(hj212DevicesDataModel)
}

func IEC104NodeAdd(iec104DevicesDataModel *models.Iec104DevicesDataModel) error {
	return protocolrepo.IEC104NodeAdd(iec104DevicesDataModel)
}

func IEC104NodeDel(recordID interface{}) error {
	return protocolrepo.IEC104NodeDel(recordID)
}

func IEC104NodeEdit(iec104DevicesDataModel *models.Iec104DevicesDataModel) error {
	return protocolrepo.IEC104NodeEdit(iec104DevicesDataModel)
}

func IEC104NodeList(page, size int, muid string) ([]*models.Iec104DevicesDataModel, int64, error) {
	return protocolrepo.IEC104NodeList(page, size, muid)
}

func IEC61850ModelAdd(iec61850DevicesDataModel *models.Iec61850DevicesDataModel) error {
	return protocolrepo.IEC61850ModelAdd(iec61850DevicesDataModel)
}

func IEC61850ModelDel(recordID interface{}) error {
	return protocolrepo.IEC61850ModelDel(recordID)
}

func IEC61850ModelList(page, size int, muid, keyword string) ([]*models.Iec61850DevicesDataModel, int64, error) {
	return protocolrepo.IEC61850ModelList(page, size, muid, keyword)
}

func IEC61850ModelUpdate(iec61850DevicesDataModel *models.Iec61850DevicesDataModel) error {
	return protocolrepo.IEC61850ModelUpdate(iec61850DevicesDataModel)
}

func ImportFinsModelData(muid string, finsDevicesDataModelList []*models.FinsDevicesDataModel) error {
	return protocolrepo.ImportFinsModelData(muid, finsDevicesDataModelList)
}

func ListBacnetDevicesDataModel(page, size int, filters map[string]interface{}) ([]*models.BacnetDevicesDataModel, int64, error) {
	return protocolrepo.ListBacnetDevicesDataModel(page, size, filters)
}

func ListCjt188DevicesDataModel(page, size int, filters map[string]interface{}) ([]*models.Cjt188DevicesDataModel, int64, error) {
	return protocolrepo.ListCjt188DevicesDataModel(page, size, filters)
}

func ListDlt645DevicesDataModel(page, size int, filters map[string]interface{}) ([]*models.Dlt645DevicesDataModel, int64, error) {
	return protocolrepo.ListDlt645DevicesDataModel(page, size, filters)
}

func ListGb28181AlarmEvent(page, size int, filters map[string]interface{}) ([]*models.Gb28181AlarmEvent, int64, error) {
	return protocolrepo.ListGb28181AlarmEvent(page, size, filters)
}

func ListHj212DevicesDataModel(page, size int, filters map[string]interface{}) ([]*models.Hj212DevicesDataModel, int64, error) {
	return protocolrepo.ListHj212DevicesDataModel(page, size, filters)
}

func ListIec104DataPushModel(page, size int, filters map[string]interface{}) ([]*models.Iec104DataPushModel, int64, error) {
	return protocolrepo.ListIec104DataPushModel(page, size, filters)
}

func ListIec104DevicesDataModel(page, size int, filters map[string]interface{}) ([]*models.Iec104DevicesDataModel, int64, error) {
	return protocolrepo.ListIec104DevicesDataModel(page, size, filters)
}

func ListIec61850DevicesDataModel(page, size int, filters map[string]interface{}) ([]*models.Iec61850DevicesDataModel, int64, error) {
	return protocolrepo.ListIec61850DevicesDataModel(page, size, filters)
}

func ListModbusDevicesDataModel(page, size int, filters map[string]interface{}) ([]*models.ModbusDevicesDataModel, int64, error) {
	return protocolrepo.ListModbusDevicesDataModel(page, size, filters)
}

func ListModbusTcpDataPushModel(page, size int, filters map[string]interface{}) ([]*models.ModbusTcpDataPushModel, int64, error) {
	return protocolrepo.ListModbusTcpDataPushModel(page, size, filters)
}

func ListMqttDevicesDataModel(page, size int, filters map[string]interface{}) ([]*models.MqttDevicesDataModel, int64, error) {
	return protocolrepo.ListMqttDevicesDataModel(page, size, filters)
}

func ListOpcuaDevicesDataModel(page, size int, filters map[string]interface{}) ([]*models.OpcuaDevicesDataModel, int64, error) {
	return protocolrepo.ListOpcuaDevicesDataModel(page, size, filters)
}

func ModbusModelAdd(modbusDevicesDataModel *models.ModbusDevicesDataModel) error {
	return protocolrepo.ModbusModelAdd(modbusDevicesDataModel)
}

func ModbusModelDel(recordID interface{}) error {
	return protocolrepo.ModbusModelDel(recordID)
}

func ModBusModelList(page, size int, muid, keyword string) ([]*models.ModbusDevicesDataModel, int64, error) {
	return protocolrepo.ModBusModelList(page, size, muid, keyword)
}

func ModbusModelUpdate(modbusDevicesDataModel *models.ModbusDevicesDataModel) error {
	return protocolrepo.ModbusModelUpdate(modbusDevicesDataModel)
}

func ModbusRegisterAdd(modbusDevicesRegisterGroup *models.ModbusDevicesRegisterGroup) error {
	return protocolrepo.ModbusRegisterAdd(modbusDevicesRegisterGroup)
}

func ModbusRegisterDel(recordID interface{}) error {
	return protocolrepo.ModbusRegisterDel(recordID)
}

func ModbusRegisterEdit(modbusDevicesRegisterGroup *models.ModbusDevicesRegisterGroup) error {
	return protocolrepo.ModbusRegisterEdit(modbusDevicesRegisterGroup)
}

func ModbusRegisterList(page, size int, filters map[string]interface{}) ([]*models.ModbusDevicesRegisterGroup, int64, error) {
	return protocolrepo.ModbusRegisterList(page, size, filters)
}

func MqttModelAdd(mqttDevicesDataModel *models.MqttDevicesDataModel) error {
	return protocolrepo.MqttModelAdd(mqttDevicesDataModel)
}

func MqttModelDel(recordID interface{}) error {
	return protocolrepo.MqttModelDel(recordID)
}

func MqttModelList(page, size int, muid string) ([]*models.MqttDevicesDataModel, int64, error) {
	return protocolrepo.MqttModelList(page, size, muid)
}

func MqttModelUpdate(mqttDevicesDataModel *models.MqttDevicesDataModel) error {
	return protocolrepo.MqttModelUpdate(mqttDevicesDataModel)
}

func OpcuaModelAdd(opcuaDevicesDataModel *models.OpcuaDevicesDataModel) error {
	return protocolrepo.OpcuaModelAdd(opcuaDevicesDataModel)
}

func OpcuaModelDel(recordID interface{}) error {
	return protocolrepo.OpcuaModelDel(recordID)
}

func OpcuaModelList(page, size int, muid string) ([]*models.OpcuaDevicesDataModel, int64, error) {
	return protocolrepo.OpcuaModelList(page, size, muid)
}

func OpcuaModelUpdate(opcuaDevicesDataModel *models.OpcuaDevicesDataModel) error {
	return protocolrepo.OpcuaModelUpdate(opcuaDevicesDataModel)
}

func SimS7ModelAdd(simS7DataModel *models.SimS7DataModel) error {
	return protocolrepo.SimS7ModelAdd(simS7DataModel)
}

func SimS7ModelDataAdd(simS7DataModelList []*models.SimS7DataModel) error {
	return protocolrepo.SimS7ModelDataAdd(simS7DataModelList)
}

func SimS7ModelDataDel(recordID interface{}) error {
	return protocolrepo.SimS7ModelDataDel(recordID)
}

func SimS7ModelDataEdit(recordID interface{}, simS7DataModel *models.SimS7DataModel) error {
	return protocolrepo.SimS7ModelDataEdit(recordID, simS7DataModel)
}

func SimS7ModelDataList(page, size int, muid string) ([]*models.SimS7DataModel, int64, error) {
	return protocolrepo.SimS7ModelDataList(page, size, muid)
}

func SimS7ModelList(page, size int, muid string) ([]*models.SimS7DataModel, int64, error) {
	return protocolrepo.SimS7ModelList(page, size, muid)
}

func SimS7ModelUpdate(simS7DataModel *models.SimS7DataModel) error {
	return protocolrepo.SimS7ModelUpdate(simS7DataModel)
}

func SnmpModelAdd(snmpDevicesDataModel *models.SnmpDevicesDataModel) error {
	return protocolrepo.SnmpModelAdd(snmpDevicesDataModel)
}

func SnmpModelDel(recordID interface{}) error {
	return protocolrepo.SnmpModelDel(recordID)
}

func SnmpModelGet(recordID interface{}) (*models.SnmpDevicesDataModel, error) {
	return protocolrepo.SnmpModelGet(recordID)
}

func SnmpModelHistoryMibsGet(muid string) ([]string, error) {
	return protocolrepo.SnmpModelHistoryMibsGet(muid)
}

func SnmpModelList(page, size int, muid string) ([]*models.SnmpDevicesDataModel, int64, error) {
	return protocolrepo.SnmpModelList(page, size, muid)
}

func SnmpModelMibSave(snmpDevicesDataModelList []*models.SnmpDevicesDataModel) error {
	return protocolrepo.SnmpModelMibSave(snmpDevicesDataModelList)
}

func SnmpModelMibsDel(muid, mibName string) error {
	return protocolrepo.SnmpModelMibsDel(muid, mibName)
}

func SnmpModelUpdate(snmpDevicesDataModel *models.SnmpDevicesDataModel) error {
	return protocolrepo.SnmpModelUpdate(snmpDevicesDataModel)
}

func CheckPassword(username, password string) (*models.User, error) {
	return systemrepo.CheckPassword(username, password)
}

func CheckProjectUsername(username, projectUuid string) (bool, error) {
	return systemrepo.CheckProjectUsername(username, projectUuid)
}

func CreateSystemRole(rolesList *models.RolesList) error {
	return systemrepo.CreateSystemRole(rolesList)
}

func CreateUser(user *models.User) error {
	return systemrepo.CreateUser(user)
}

func DefaultDBPath() string {
	return systemrepo.DefaultDBPath()
}

func FindUserDevicePermission(uuid string) (*models.RolesList, error) {
	return systemrepo.FindUserDevicePermission(uuid)
}

func GetUserInfoByUuid(uuid string) (*models.User, error) {
	return systemrepo.GetUserInfoByUuid(uuid)
}

func GetAllVideoList(projectUuid string) ([]*models.ProjectVideoList, error) {
	return videorepo.GetAllVideoList(projectUuid)
}

func GetProjectVideoList(recordID uint) (*models.ProjectVideoList, error) {
	return videorepo.GetProjectVideoList(recordID)
}

func VideoAdd(projectVideoList *models.ProjectVideoList) error {
	return videorepo.VideoAdd(projectVideoList)
}

func VideoDel(recordID uint) error {
	return videorepo.VideoDel(recordID)
}

func VideoUpdate(projectVideoList *models.ProjectVideoList) error {
	return videorepo.VideoUpdate(projectVideoList)
}

func FindProjectByUUID(projectUUID string) (*models.ProjectLists, error) {
	return repository.FindProjectByUUID(projectUUID)
}

// UpdateRecord saves the full record by primary key.
func UpdateRecord(value interface{}) error { return repository.UpdateRecord(value) }

// DeleteRecord removes the record by primary key.
func DeleteRecord(value interface{}) error { return repository.DeleteRecord(value) }

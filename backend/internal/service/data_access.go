package service

import (
	"encoding/csv"

	"fcxweb/backend/internal/models"
	"fcxweb/backend/internal/repository"
)

// DB/TableQuery/Cursor expose repository-owned query types through the
// service layer so controllers never import repository or gorm directly.
type DispatchDB = repository.DB
type TableQuery = repository.TableQuery
type Cursor = repository.Cursor

func OpenDispatchDB() *repository.DB { return repository.OpenDB() }

func CustomDataAdd(customData *models.CustomData) error {
	return repository.CustomDataAdd(customData)
}

func CustomDataDel(recordID uint) error {
	return repository.CustomDataDel(recordID)
}

func CustomDataEdit(customData *models.CustomData) error {
	return repository.CustomDataEdit(customData)
}

func CustomDataList(page, size int, projectUuid string) ([]*models.CustomData, int64, error) {
	return repository.CustomDataList(page, size, projectUuid)
}

func ListSystemDataModel(page, size int, filters map[string]interface{}) ([]*models.SystemDataModel, int64, error) {
	return repository.ListSystemDataModel(page, size, filters)
}

func SetDeviceEnable(deviceUuid string, enabled bool) error {
	return repository.SetDeviceEnable(deviceUuid, enabled)
}

func StaticDataAdd(staticData *models.StaticData) error {
	return repository.StaticDataAdd(staticData)
}

func StaticDataDel(recordID uint) error {
	return repository.StaticDataDel(recordID)
}

func StaticDataEdit(staticData *models.StaticData) error {
	return repository.StaticDataEdit(staticData)
}

func StaticDataList(page, size int, projectUuid string) ([]*models.StaticData, int64, error) {
	return repository.StaticDataList(page, size, projectUuid)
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
	return repository.GetSystemDataList(page, size, projectUuid)
}

func SnmpModelMibsGet(muid string) ([]*models.SnmpMibEntry, error) {
	return repository.SnmpModelMibsGet(muid)
}

func FindRoleByName(roleName string) (*models.RolesList, error) {
	return repository.FindRoleByName(roleName)
}

func CountUsersByUsername(username string) int64 {
	return repository.CountUsersByUsername(username)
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
	return repository.GetCurrentAlarmList(projectUuid)
}

func RandString(count int) string {
	return repository.RandString(count)
}

func ScryptPw(password string) (string, error) {
	return repository.ScryptPw(password)
}

func WriteJournalModel(systemJournal *models.SystemJournal) error {
	return repository.WriteJournalModel(systemJournal)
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

func DBValueToString(valueItem interface{}) string {
	return repository.DBValueToString(valueItem)
}

func AddConnect(outConnectList *models.OutConnectList) error {
	return repository.AddConnect(outConnectList)
}

func BACnetModelAdd(bacnetDevicesDataModel *models.BacnetDevicesDataModel) error {
	return repository.BACnetModelAdd(bacnetDevicesDataModel)
}

func BACnetModelDel(recordID interface{}) error {
	return repository.BACnetModelDel(recordID)
}

func BACnetModelList(page, size int, muid string) ([]*models.BacnetDevicesDataModel, int64, error) {
	return repository.BACnetModelList(page, size, muid)
}

func BACnetModelUpdate(bacnetDevicesDataModel *models.BacnetDevicesDataModel) error {
	return repository.BACnetModelUpdate(bacnetDevicesDataModel)
}

func CJT188NodeAdd(cjt188DevicesDataModel *models.Cjt188DevicesDataModel) error {
	return repository.CJT188NodeAdd(cjt188DevicesDataModel)
}

func CJT188NodeDel(recordID interface{}) error {
	return repository.CJT188NodeDel(recordID)
}

func CJT188NodeEdit(cjt188DevicesDataModel *models.Cjt188DevicesDataModel) error {
	return repository.CJT188NodeEdit(cjt188DevicesDataModel)
}

func CJT188NodeList(page, size int, muid string) ([]*models.Cjt188DevicesDataModel, int64, error) {
	return repository.CJT188NodeList(page, size, muid)
}

func DelConnectOut(recordID uint) error {
	return repository.DelConnectOut(recordID)
}

func DLT645NodeAdd(dlt645DevicesDataModel *models.Dlt645DevicesDataModel) error {
	return repository.DLT645NodeAdd(dlt645DevicesDataModel)
}

func DLT645NodeDel(recordID interface{}) error {
	return repository.DLT645NodeDel(recordID)
}

func DLT645NodeEdit(dlt645DevicesDataModel *models.Dlt645DevicesDataModel) error {
	return repository.DLT645NodeEdit(dlt645DevicesDataModel)
}

func DLT645NodeList(page, size int, muid string) ([]*models.Dlt645DevicesDataModel, int64, error) {
	return repository.DLT645NodeList(page, size, muid)
}

func EditConnect(outConnectList *models.OutConnectList) error {
	return repository.EditConnect(outConnectList)
}

func EditConnectStatus(recordID uint, enabled bool) error {
	return repository.EditConnectStatus(recordID, enabled)
}

func FindBacnetDevicesDataModelByID(recordID interface{}) (*models.BacnetDevicesDataModel, error) {
	return repository.FindBacnetDevicesDataModelByID(recordID)
}

func FindCjt188DevicesDataModelByID(recordID interface{}) (*models.Cjt188DevicesDataModel, error) {
	return repository.FindCjt188DevicesDataModelByID(recordID)
}

func FindDlt645DevicesDataModelByID(recordID interface{}) (*models.Dlt645DevicesDataModel, error) {
	return repository.FindDlt645DevicesDataModelByID(recordID)
}

func FindHj212DevicesDataModelByID(recordID interface{}) (*models.Hj212DevicesDataModel, error) {
	return repository.FindHj212DevicesDataModelByID(recordID)
}

func FindIec104DataPushModelByID(recordID interface{}) (*models.Iec104DataPushModel, error) {
	return repository.FindIec104DataPushModelByID(recordID)
}

func FindIec104DevicesDataModelByID(recordID interface{}) (*models.Iec104DevicesDataModel, error) {
	return repository.FindIec104DevicesDataModelByID(recordID)
}

func FindIec61850DevicesDataModelByID(recordID interface{}) (*models.Iec61850DevicesDataModel, error) {
	return repository.FindIec61850DevicesDataModelByID(recordID)
}

func FindModbusTcpDataPushModelByID(recordID interface{}) (*models.ModbusTcpDataPushModel, error) {
	return repository.FindModbusTcpDataPushModelByID(recordID)
}

func FindMqttDevicesDataModelByID(recordID interface{}) (*models.MqttDevicesDataModel, error) {
	return repository.FindMqttDevicesDataModelByID(recordID)
}

func FindOpcuaDevicesDataModelByID(recordID interface{}) (*models.OpcuaDevicesDataModel, error) {
	return repository.FindOpcuaDevicesDataModelByID(recordID)
}

func FindOutConnectListByID(recordID interface{}) (*models.OutConnectList, error) {
	return repository.FindOutConnectListByID(recordID)
}

func GetConnectOutList(page, size int, projectUuid string) ([]*models.OutConnectList, int64, error) {
	return repository.GetConnectOutList(page, size, projectUuid)
}

func HJ212ModelAdd(hj212DevicesDataModel *models.Hj212DevicesDataModel) error {
	return repository.HJ212ModelAdd(hj212DevicesDataModel)
}

func HJ212ModelDel(recordID interface{}) error {
	return repository.HJ212ModelDel(recordID)
}

func HJ212ModelList(page, size int, muid string) ([]*models.Hj212DevicesDataModel, int64, error) {
	return repository.HJ212ModelList(page, size, muid)
}

func HJ212ModelUpdate(hj212DevicesDataModel *models.Hj212DevicesDataModel) error {
	return repository.HJ212ModelUpdate(hj212DevicesDataModel)
}

func IEC104NodeAdd(iec104DevicesDataModel *models.Iec104DevicesDataModel) error {
	return repository.IEC104NodeAdd(iec104DevicesDataModel)
}

func IEC104NodeDel(recordID interface{}) error {
	return repository.IEC104NodeDel(recordID)
}

func IEC104NodeEdit(iec104DevicesDataModel *models.Iec104DevicesDataModel) error {
	return repository.IEC104NodeEdit(iec104DevicesDataModel)
}

func IEC104NodeList(page, size int, muid string) ([]*models.Iec104DevicesDataModel, int64, error) {
	return repository.IEC104NodeList(page, size, muid)
}

func IEC61850ModelAdd(iec61850DevicesDataModel *models.Iec61850DevicesDataModel) error {
	return repository.IEC61850ModelAdd(iec61850DevicesDataModel)
}

func IEC61850ModelDel(recordID interface{}) error {
	return repository.IEC61850ModelDel(recordID)
}

func IEC61850ModelList(page, size int, muid, keyword string) ([]*models.Iec61850DevicesDataModel, int64, error) {
	return repository.IEC61850ModelList(page, size, muid, keyword)
}

func IEC61850ModelUpdate(iec61850DevicesDataModel *models.Iec61850DevicesDataModel) error {
	return repository.IEC61850ModelUpdate(iec61850DevicesDataModel)
}

func ImportFinsModelData(muid string, finsDevicesDataModelList []*models.FinsDevicesDataModel) error {
	return repository.ImportFinsModelData(muid, finsDevicesDataModelList)
}

func ListBacnetDevicesDataModel(page, size int, filters map[string]interface{}) ([]*models.BacnetDevicesDataModel, int64, error) {
	return repository.ListBacnetDevicesDataModel(page, size, filters)
}

func ListCjt188DevicesDataModel(page, size int, filters map[string]interface{}) ([]*models.Cjt188DevicesDataModel, int64, error) {
	return repository.ListCjt188DevicesDataModel(page, size, filters)
}

func ListDlt645DevicesDataModel(page, size int, filters map[string]interface{}) ([]*models.Dlt645DevicesDataModel, int64, error) {
	return repository.ListDlt645DevicesDataModel(page, size, filters)
}

func ListGb28181AlarmEvent(page, size int, filters map[string]interface{}) ([]*models.Gb28181AlarmEvent, int64, error) {
	return repository.ListGb28181AlarmEvent(page, size, filters)
}

func ListHj212DevicesDataModel(page, size int, filters map[string]interface{}) ([]*models.Hj212DevicesDataModel, int64, error) {
	return repository.ListHj212DevicesDataModel(page, size, filters)
}

func ListIec104DataPushModel(page, size int, filters map[string]interface{}) ([]*models.Iec104DataPushModel, int64, error) {
	return repository.ListIec104DataPushModel(page, size, filters)
}

func ListIec104DevicesDataModel(page, size int, filters map[string]interface{}) ([]*models.Iec104DevicesDataModel, int64, error) {
	return repository.ListIec104DevicesDataModel(page, size, filters)
}

func ListIec61850DevicesDataModel(page, size int, filters map[string]interface{}) ([]*models.Iec61850DevicesDataModel, int64, error) {
	return repository.ListIec61850DevicesDataModel(page, size, filters)
}

func ListModbusDevicesDataModel(page, size int, filters map[string]interface{}) ([]*models.ModbusDevicesDataModel, int64, error) {
	return repository.ListModbusDevicesDataModel(page, size, filters)
}

func ListModbusTcpDataPushModel(page, size int, filters map[string]interface{}) ([]*models.ModbusTcpDataPushModel, int64, error) {
	return repository.ListModbusTcpDataPushModel(page, size, filters)
}

func ListMqttDevicesDataModel(page, size int, filters map[string]interface{}) ([]*models.MqttDevicesDataModel, int64, error) {
	return repository.ListMqttDevicesDataModel(page, size, filters)
}

func ListOpcuaDevicesDataModel(page, size int, filters map[string]interface{}) ([]*models.OpcuaDevicesDataModel, int64, error) {
	return repository.ListOpcuaDevicesDataModel(page, size, filters)
}

func ModbusModelAdd(modbusDevicesDataModel *models.ModbusDevicesDataModel) error {
	return repository.ModbusModelAdd(modbusDevicesDataModel)
}

func ModbusModelDel(recordID interface{}) error {
	return repository.ModbusModelDel(recordID)
}

func ModBusModelList(page, size int, muid, keyword string) ([]*models.ModbusDevicesDataModel, int64, error) {
	return repository.ModBusModelList(page, size, muid, keyword)
}

func ModbusModelUpdate(modbusDevicesDataModel *models.ModbusDevicesDataModel) error {
	return repository.ModbusModelUpdate(modbusDevicesDataModel)
}

func ModbusRegisterAdd(modbusDevicesRegisterGroup *models.ModbusDevicesRegisterGroup) error {
	return repository.ModbusRegisterAdd(modbusDevicesRegisterGroup)
}

func ModbusRegisterDel(recordID interface{}) error {
	return repository.ModbusRegisterDel(recordID)
}

func ModbusRegisterEdit(modbusDevicesRegisterGroup *models.ModbusDevicesRegisterGroup) error {
	return repository.ModbusRegisterEdit(modbusDevicesRegisterGroup)
}

func ModbusRegisterList(page, size int, filters map[string]interface{}) ([]*models.ModbusDevicesRegisterGroup, int64, error) {
	return repository.ModbusRegisterList(page, size, filters)
}

func MqttModelAdd(mqttDevicesDataModel *models.MqttDevicesDataModel) error {
	return repository.MqttModelAdd(mqttDevicesDataModel)
}

func MqttModelDel(recordID interface{}) error {
	return repository.MqttModelDel(recordID)
}

func MqttModelList(page, size int, muid string) ([]*models.MqttDevicesDataModel, int64, error) {
	return repository.MqttModelList(page, size, muid)
}

func MqttModelUpdate(mqttDevicesDataModel *models.MqttDevicesDataModel) error {
	return repository.MqttModelUpdate(mqttDevicesDataModel)
}

func OpcuaModelAdd(opcuaDevicesDataModel *models.OpcuaDevicesDataModel) error {
	return repository.OpcuaModelAdd(opcuaDevicesDataModel)
}

func OpcuaModelDel(recordID interface{}) error {
	return repository.OpcuaModelDel(recordID)
}

func OpcuaModelList(page, size int, muid string) ([]*models.OpcuaDevicesDataModel, int64, error) {
	return repository.OpcuaModelList(page, size, muid)
}

func OpcuaModelUpdate(opcuaDevicesDataModel *models.OpcuaDevicesDataModel) error {
	return repository.OpcuaModelUpdate(opcuaDevicesDataModel)
}

func SimS7ModelAdd(simS7DataModel *models.SimS7DataModel) error {
	return repository.SimS7ModelAdd(simS7DataModel)
}

func SimS7ModelDataAdd(simS7DataModelList []*models.SimS7DataModel) error {
	return repository.SimS7ModelDataAdd(simS7DataModelList)
}

func SimS7ModelDataDel(recordID interface{}) error {
	return repository.SimS7ModelDataDel(recordID)
}

func SimS7ModelDataEdit(recordID interface{}, simS7DataModel *models.SimS7DataModel) error {
	return repository.SimS7ModelDataEdit(recordID, simS7DataModel)
}

func SimS7ModelDataList(page, size int, muid string) ([]*models.SimS7DataModel, int64, error) {
	return repository.SimS7ModelDataList(page, size, muid)
}

func SimS7ModelList(page, size int, muid string) ([]*models.SimS7DataModel, int64, error) {
	return repository.SimS7ModelList(page, size, muid)
}

func SimS7ModelUpdate(simS7DataModel *models.SimS7DataModel) error {
	return repository.SimS7ModelUpdate(simS7DataModel)
}

func SnmpModelAdd(snmpDevicesDataModel *models.SnmpDevicesDataModel) error {
	return repository.SnmpModelAdd(snmpDevicesDataModel)
}

func SnmpModelDel(recordID interface{}) error {
	return repository.SnmpModelDel(recordID)
}

func SnmpModelGet(recordID interface{}) (*models.SnmpDevicesDataModel, error) {
	return repository.SnmpModelGet(recordID)
}

func SnmpModelHistoryMibsGet(muid string) ([]string, error) {
	return repository.SnmpModelHistoryMibsGet(muid)
}

func SnmpModelList(page, size int, muid string) ([]*models.SnmpDevicesDataModel, int64, error) {
	return repository.SnmpModelList(page, size, muid)
}

func SnmpModelMibSave(snmpDevicesDataModelList []*models.SnmpDevicesDataModel) error {
	return repository.SnmpModelMibSave(snmpDevicesDataModelList)
}

func SnmpModelMibsDel(muid, mibName string) error {
	return repository.SnmpModelMibsDel(muid, mibName)
}

func SnmpModelUpdate(snmpDevicesDataModel *models.SnmpDevicesDataModel) error {
	return repository.SnmpModelUpdate(snmpDevicesDataModel)
}

func CheckPassword(username, password string) (*models.User, error) {
	return repository.CheckPassword(username, password)
}

func CheckProjectUsername(username, projectUuid string) (bool, error) {
	return repository.CheckProjectUsername(username, projectUuid)
}

func CreateSystemRole(rolesList *models.RolesList) error {
	return repository.CreateSystemRole(rolesList)
}

func CreateUser(user *models.User) error {
	return repository.CreateUser(user)
}

func DefaultDBPath() string {
	return repository.DefaultDBPath()
}

func FindUserDevicePermission(uuid string) (*models.RolesList, error) {
	return repository.FindUserDevicePermission(uuid)
}

func GetUserInfoByUuid(uuid string) (*models.User, error) {
	return repository.GetUserInfoByUuid(uuid)
}

func GetAllVideoList(projectUuid string) ([]*models.ProjectVideoList, error) {
	return repository.GetAllVideoList(projectUuid)
}

func GetProjectVideoList(recordID uint) (*models.ProjectVideoList, error) {
	return repository.GetProjectVideoList(recordID)
}

func VideoAdd(projectVideoList *models.ProjectVideoList) error {
	return repository.VideoAdd(projectVideoList)
}

func VideoDel(recordID uint) error {
	return repository.VideoDel(recordID)
}

func VideoUpdate(projectVideoList *models.ProjectVideoList) error {
	return repository.VideoUpdate(projectVideoList)
}

func FindProjectByUUID(projectUUID string) (*models.ProjectLists, error) {
	return repository.FindProjectByUUID(projectUUID)
}

// UpdateRecord saves the full record by primary key.
func UpdateRecord(value interface{}) error { return repository.UpdateRecord(value) }

// DeleteRecord removes the record by primary key.
func DeleteRecord(value interface{}) error { return repository.DeleteRecord(value) }

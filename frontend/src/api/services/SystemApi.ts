// Recovered webpack module 1d40 from original app bundle.
import type { DynamicValue } from "@/types/dynamic";
import * as request from "@/api/services/Request";
import * as ROUTES from "@/constants/Routes";
function systemRolesList(_extraArg1?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.SYSTEMROLESLIST, request.httpMethods.POST);
}
export { systemRolesList };
function systemRoleAdd(payloadData?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.SYSTEMROLEADD, request.httpMethods.POST, payloadData);
}
export { systemRoleAdd };
function systemRoleEdit(payloadDataSecondary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.SYSTEMROLEEDIT, request.httpMethods.POST, payloadDataSecondary);
}
export { systemRoleEdit };
function systemRoleDel(payloadDataTertiary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.SYSTEMROLEDEL, request.httpMethods.POST, payloadDataTertiary);
}
export { systemRoleDel };
function systemRolePermissions(payloadDataQuaternary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.SYSTEMROLEPERMISSIONS, request.httpMethods.POST, payloadDataQuaternary);
}
export { systemRolePermissions };
function systemRoleUpdatePermissions(payloadDataQuinary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.SYSTEMROLEUPDATEPERMISSIONS, request.httpMethods.POST, payloadDataQuinary);
}
export { systemRoleUpdatePermissions };
function projectMenuGet(payloadDataSenary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.PROJECTMENUGET, request.httpMethods.POST, payloadDataSenary);
}
export { projectMenuGet };
function projectMenuSave(payloadDataSeptenary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.PROJECTMENUSAVE, request.httpMethods.POST, payloadDataSeptenary);
}
export { projectMenuSave };
function projectMenuGetPool(_extraArg1?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.PROJECTMENUGETPOOL, request.httpMethods.POST);
}
export { projectMenuGetPool };
function systemRoleUpdateDevicePermissions(payloadDataOctonary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.SYSTEMROLEUPDATEDEVICEPERMISSIONS, request.httpMethods.POST, payloadDataOctonary);
}
export { systemRoleUpdateDevicePermissions };
function getSystemFonts(_extraArg1?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.SYSTEMFONTS, request.httpMethods.POST);
}
export { getSystemFonts };
function getSystemDataModel(_extraArg1?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.GETSYSTEMDATAMODEL, request.httpMethods.POST);
}
export { getSystemDataModel };
function getDataModelData(payloadDataNonary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.GETDATAMODELDATA, request.httpMethods.POST, payloadDataNonary);
}
export { getDataModelData };
function onlineCheckUpgrade(_extraArg1?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.ONLINECHECKUPGRADE, request.httpMethods.POST, {
    timeout: 12000000
  });
}
export { onlineCheckUpgrade };
function beginUpgrade(_extraArg1?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.BEGINUPGRADE, request.httpMethods.POST);
}
export { beginUpgrade };
function displayLoginPage(payloadDataDenary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.DISPLAYLOGINPAGE, request.httpMethods.POST, payloadDataDenary);
}
export { displayLoginPage };
function execSysScript(payloadDataAuxiliary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.EXECSYSTEMSCRIPT, request.httpMethods.POST, payloadDataAuxiliary);
}
export { execSysScript };
function disableScript(payloadDataAlternate?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.DISABLESYSTEMSCRIPT, request.httpMethods.POST, payloadDataAlternate);
}
export { disableScript };
function getCustomPel(_extraArg1?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.GETCUSTOMPEL, request.httpMethods.POST);
}
export { getCustomPel };
function getSystemDeviceInfo(_extraArg1?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.GETDEVICEINFO, request.httpMethods.POST);
}
export { getSystemDeviceInfo };
function getSystemAnalysis(_extraArg1?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.GETSYSTEMANALYSIS, request.httpMethods.POST);
}
export { getSystemAnalysis };
function getSystemParams(_extraArg1?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.SYSTEMPARAMS, request.httpMethods.POST);
}
export { getSystemParams };
function writePhysicalId(payloadDataBackup?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.SYSTECODE, request.httpMethods.POST, payloadDataBackup);
}
export { writePhysicalId };
function witePhysicalId(payloadDataCached?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.SYSTECODEWRITE, request.httpMethods.POST, payloadDataCached);
}
export { witePhysicalId };
function getSystemNetworkInfo(payloadDataCandidate?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.GETSYSTEMNETWORK, request.httpMethods.POST, payloadDataCandidate);
}
export { getSystemNetworkInfo };
function rebootSystem(payloadDataCaptured?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.REBOOTSYSTEM, request.httpMethods.POST, payloadDataCaptured);
}
export { rebootSystem };
function saveSystemNetworkInfo(payloadDataCombined?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.SAVENETWORKINFO, request.httpMethods.POST, payloadDataCombined);
}
export { saveSystemNetworkInfo };
function getSystemWebData(payloadDataCompact?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.GETSYSTEMPARAMS, request.httpMethods.POST, payloadDataCompact);
}
export { getSystemWebData };
function saveSystemWebData(payloadDataComputed?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.SAVESYSTEMPARAMS, request.httpMethods.POST, payloadDataComputed);
}
export { saveSystemWebData };
function rebootIsmSystem(payloadDataContextual?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.REBOOTISMSYSTEM, request.httpMethods.POST, payloadDataContextual);
}
export { rebootIsmSystem };
function getSystemMqttData(payloadDataCurrent?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.GETSYSTEMMQTTDATA, request.httpMethods.POST, payloadDataCurrent);
}
export { getSystemMqttData };
function saveSystemMqttData(payloadDataDerived?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.SAVESYSTEMMQTTDATA, request.httpMethods.POST, payloadDataDerived);
}
export { saveSystemMqttData };
function getSystemModbusData(payloadDataDetailed?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.GETSYSTEMMODBUSDATA, request.httpMethods.POST, payloadDataDetailed);
}
export { getSystemModbusData };
function saveSystemModbusData(payloadDataEffective?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.SAVESYSTEMMODBUSDATA, request.httpMethods.POST, payloadDataEffective);
}
export { saveSystemModbusData };
function getSystemHistoryConfig(payloadDataExpanded?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.GETSYSTEMHISTORYCONFIG, request.httpMethods.POST, payloadDataExpanded);
}
export { getSystemHistoryConfig };
function saveSystemHistoryConfig(payloadDataExtended?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.SAVESYSTEMHISTORYCONFIG, request.httpMethods.POST, payloadDataExtended);
}
export { saveSystemHistoryConfig };
function systemExecSqlQuery(payloadDataFallback?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.SAVESYSEXECSQLQUERY, request.httpMethods.POST, payloadDataFallback);
}
export { systemExecSqlQuery };
function saveSystemTimeConfig(payloadDataFiltered?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.SAVESYSTIME, request.httpMethods.POST, payloadDataFiltered);
}
export { saveSystemTimeConfig };
function testNtpServer(payloadDataGrouped?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.TESTSYSNTPCONFIG, request.httpMethods.POST, payloadDataGrouped);
}
export { testNtpServer };
function opcuaServerConfig(payloadDataHandled?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.GETSYSTEMOPCUADATA, request.httpMethods.POST, payloadDataHandled);
}
export { opcuaServerConfig };
function opcuaServerConfigSet(payloadDataIncoming?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.SAVESSYSTEMOPCUADATA, request.httpMethods.POST, payloadDataIncoming);
}
export { opcuaServerConfigSet };
function getGb28181Data(payloadDataIndexed?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.GETGB28181DATA, request.httpMethods.POST, payloadDataIndexed);
}
export { getGb28181Data };
function saveGb28181Data(payloadDataJoined?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.SAVEGB28181DATA, request.httpMethods.POST, payloadDataJoined);
}
export { saveGb28181Data };
function getGb28181Status(payloadDataKeyed?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.GETGB28181STATUS, request.httpMethods.POST, payloadDataKeyed);
}
export { getGb28181Status };
function getGb28181ServerData(payloadDataLinked?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.GETGB28181SERVERDATA, request.httpMethods.POST, payloadDataLinked);
}
export { getGb28181ServerData };
function saveGb28181ServerData(payloadDataLocal?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.SAVEGB28181SERVERDATA, request.httpMethods.POST, payloadDataLocal);
}
export { saveGb28181ServerData };
function getGb28181ServerStatus(payloadDataMapped?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.GETGB28181SERVERSTATUS, request.httpMethods.POST, payloadDataMapped);
}
export { getGb28181ServerStatus };
function getGb28181ServerHealth(payloadDataMerged?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.GETGB28181SERVERHEALTH, request.httpMethods.POST, payloadDataMerged);
}
export { getGb28181ServerHealth };
function gb28181ServerUnregisterDevice(payloadDataNested?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.GB28181SERVERUNREGISTERDEVICE, request.httpMethods.POST, payloadDataNested);
}
export { gb28181ServerUnregisterDevice };
function gb28181ServerImportDevice(payloadDataNormalized?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.GB28181SERVERIMPORTDEVICE, request.httpMethods.POST, payloadDataNormalized);
}
export { gb28181ServerImportDevice };
function gb28181ServerAlarmEvents(payloadDataOrdered?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.GB28181SERVERALARMEVENTS, request.httpMethods.POST, payloadDataOrdered);
}
export { gb28181ServerAlarmEvents };
function gb28181ServerPositions(payloadDataOutgoing?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.GB28181SERVERPOSITIONS, request.httpMethods.POST, payloadDataOutgoing);
}
export { gb28181ServerPositions };
function gb28181ServerSubscribeEvent(payloadDataPending?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.GB28181SERVERSUBSCRIBEEVENT, request.httpMethods.POST, payloadDataPending);
}
export { gb28181ServerSubscribeEvent };
function gb28181ServerPtzControl(payloadDataPreferred?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.GB28181SERVERPTZCONTROL, request.httpMethods.POST, payloadDataPreferred);
}
export { gb28181ServerPtzControl };
function gb28181ServerPtzPreciseControl(payloadDataPrepared?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.GB28181SERVERPTZPRECISECONTROL, request.httpMethods.POST, payloadDataPrepared);
}
export { gb28181ServerPtzPreciseControl };
function gb28181ServerPtzPositionQuery(payloadDataPrimary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.GB28181SERVERPTZPOSITIONQUERY, request.httpMethods.POST, payloadDataPrimary);
}
export { gb28181ServerPtzPositionQuery };
function gb28181ServerPtzPositionSubscribe(payloadDataQueued?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.GB28181SERVERPTZPOSITIONSUBSCRIBE, request.httpMethods.POST, payloadDataQueued);
}
export { gb28181ServerPtzPositionSubscribe };
function gb28181ServerStartTalk(payloadDataReceived?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.GB28181SERVERSTARTTALK, request.httpMethods.POST, payloadDataReceived);
}
export { gb28181ServerStartTalk };
function gb28181ServerStopTalk(payloadDataResolved?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.GB28181SERVERSTOPTALK, request.httpMethods.POST, payloadDataResolved);
}
export { gb28181ServerStopTalk };
function gb28181ServerPushTalkAudio(payloadDataSelected?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.GB28181SERVERPUSHTALKAUDIO, request.httpMethods.POST, payloadDataSelected);
}
export { gb28181ServerPushTalkAudio };
function gb28181ChannelAnalysisList(payloadDataShared?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.GB28181CHANNELANALYSISLIST, request.httpMethods.POST, payloadDataShared || {});
}
export { gb28181ChannelAnalysisList };
function gb28181ChannelAnalysisSet(payloadDataSource?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.GB28181CHANNELANALYSISSET, request.httpMethods.POST, payloadDataSource);
}
export { gb28181ChannelAnalysisSet };
function gb28181ChannelAnalysisDelete(payloadDataStaged?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.GB28181CHANNELANALYSISDELETE, request.httpMethods.POST, payloadDataStaged);
}
export { gb28181ChannelAnalysisDelete };
function getAuthLicenseInfo(payloadDataTarget?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.SYSTEMAUTHINFO, request.httpMethods.GET, payloadDataTarget, {
    timeout: 12000000
  });
}
export { getAuthLicenseInfo };
export default {
  getAuthLicenseInfo,
  systemRolesList,
  systemRoleAdd,
  systemRoleEdit,
  systemRoleDel,
  systemRolePermissions,
  systemRoleUpdatePermissions,
  projectMenuGet,
  projectMenuSave,
  projectMenuGetPool,
  systemRoleUpdateDevicePermissions,
  getSystemFonts,
  getSystemDataModel,
  getDataModelData,
  onlineCheckUpgrade,
  beginUpgrade,
  displayLoginPage,
  execSysScript,
  disableScript,
  getCustomPel,
  getSystemDeviceInfo,
  getSystemAnalysis,
  getSystemParams,
  writePhysicalId,
  witePhysicalId,
  getSystemNetworkInfo,
  rebootSystem,
  saveSystemNetworkInfo,
  getSystemWebData,
  saveSystemWebData,
  rebootIsmSystem,
  getSystemMqttData,
  saveSystemMqttData,
  getSystemModbusData,
  saveSystemModbusData,
  getSystemHistoryConfig,
  saveSystemHistoryConfig,
  systemExecSqlQuery,
  saveSystemTimeConfig,
  testNtpServer,
  opcuaServerConfig,
  opcuaServerConfigSet,
  getGb28181Data,
  saveGb28181Data,
  getGb28181Status,
  getGb28181ServerData,
  saveGb28181ServerData,
  getGb28181ServerStatus,
  getGb28181ServerHealth,
  gb28181ServerUnregisterDevice,
  gb28181ServerImportDevice,
  gb28181ServerAlarmEvents,
  gb28181ServerPositions,
  gb28181ServerSubscribeEvent,
  gb28181ServerPtzControl,
  gb28181ServerPtzPreciseControl,
  gb28181ServerPtzPositionQuery,
  gb28181ServerPtzPositionSubscribe,
  gb28181ServerStartTalk,
  gb28181ServerStopTalk,
  gb28181ServerPushTalkAudio,
  gb28181ChannelAnalysisList,
  gb28181ChannelAnalysisSet,
  gb28181ChannelAnalysisDelete
};
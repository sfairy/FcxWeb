// Recovered webpack module 1d40 from original app bundle.
import type { DynamicValue } from "@/types/dynamic";
import * as request from "@/api/client";
import * as ROUTES from "@/constants/Routes";
function systemRolesList() {
  return request.request(ROUTES.SYSTEMROLESLIST, request.httpMethods.POST);
}
export { systemRolesList };
function systemRoleAdd(payloadData?: DynamicValue) {
  return request.request(ROUTES.SYSTEMROLEADD, request.httpMethods.POST, payloadData);
}
export { systemRoleAdd };
function systemRoleEdit(payloadData?: DynamicValue) {
  return request.request(ROUTES.SYSTEMROLEEDIT, request.httpMethods.POST, payloadData);
}
export { systemRoleEdit };
function systemRoleDel(payloadData?: DynamicValue) {
  return request.request(ROUTES.SYSTEMROLEDEL, request.httpMethods.POST, payloadData);
}
export { systemRoleDel };
function systemRolePermissions(payloadData?: DynamicValue) {
  return request.request(ROUTES.SYSTEMROLEPERMISSIONS, request.httpMethods.POST, payloadData);
}
export { systemRolePermissions };
function systemRoleUpdatePermissions(payloadData?: DynamicValue) {
  return request.request(ROUTES.SYSTEMROLEUPDATEPERMISSIONS, request.httpMethods.POST, payloadData);
}
export { systemRoleUpdatePermissions };
function projectMenuGet(payloadData?: DynamicValue) {
  return request.request(ROUTES.PROJECTMENUGET, request.httpMethods.POST, payloadData);
}
export { projectMenuGet };
function projectMenuSave(payloadData?: DynamicValue) {
  return request.request(ROUTES.PROJECTMENUSAVE, request.httpMethods.POST, payloadData);
}
export { projectMenuSave };
function projectMenuGetPool() {
  return request.request(ROUTES.PROJECTMENUGETPOOL, request.httpMethods.POST);
}
export { projectMenuGetPool };
function systemRoleUpdateDevicePermissions(payloadData?: DynamicValue) {
  return request.request(ROUTES.SYSTEMROLEUPDATEDEVICEPERMISSIONS, request.httpMethods.POST, payloadData);
}
export { systemRoleUpdateDevicePermissions };
function getSystemFonts() {
  return request.request(ROUTES.SYSTEMFONTS, request.httpMethods.POST);
}
export { getSystemFonts };
function getSystemDataModel() {
  return request.request(ROUTES.GETSYSTEMDATAMODEL, request.httpMethods.POST);
}
export { getSystemDataModel };
function getDataModelData(payloadData?: DynamicValue) {
  return request.request(ROUTES.GETDATAMODELDATA, request.httpMethods.POST, payloadData);
}
export { getDataModelData };
function onlineCheckUpgrade() {
  return request.request(ROUTES.ONLINECHECKUPGRADE, request.httpMethods.POST, {
    timeout: 12000000
  });
}
export { onlineCheckUpgrade };
function beginUpgrade() {
  return request.request(ROUTES.BEGINUPGRADE, request.httpMethods.POST);
}
export { beginUpgrade };
function displayLoginPage(payloadData?: DynamicValue) {
  return request.request(ROUTES.DISPLAYLOGINPAGE, request.httpMethods.POST, payloadData);
}
export { displayLoginPage };
function execSysScript(payloadData?: DynamicValue) {
  return request.request(ROUTES.EXECSYSTEMSCRIPT, request.httpMethods.POST, payloadData);
}
export { execSysScript };
function disableScript(payloadData?: DynamicValue) {
  return request.request(ROUTES.DISABLESYSTEMSCRIPT, request.httpMethods.POST, payloadData);
}
export { disableScript };
function getCustomPel() {
  return request.request(ROUTES.GETCUSTOMPEL, request.httpMethods.POST);
}
export { getCustomPel };
function getSystemDeviceInfo() {
  return request.request(ROUTES.GETDEVICEINFO, request.httpMethods.POST);
}
export { getSystemDeviceInfo };
function getSystemAnalysis() {
  return request.request(ROUTES.GETSYSTEMANALYSIS, request.httpMethods.POST);
}
export { getSystemAnalysis };
function getSystemParams() {
  return request.request(ROUTES.SYSTEMPARAMS, request.httpMethods.POST);
}
export { getSystemParams };
function writePhysicalId(payloadData?: DynamicValue) {
  return request.request(ROUTES.SYSTECODE, request.httpMethods.POST, payloadData);
}
export { writePhysicalId };
function witePhysicalId(payloadData?: DynamicValue) {
  return request.request(ROUTES.SYSTECODEWRITE, request.httpMethods.POST, payloadData);
}
export { witePhysicalId };
function getSystemNetworkInfo(payloadData?: DynamicValue) {
  return request.request(ROUTES.GETSYSTEMNETWORK, request.httpMethods.POST, payloadData);
}
export { getSystemNetworkInfo };
function rebootSystem(payloadData?: DynamicValue) {
  return request.request(ROUTES.REBOOTSYSTEM, request.httpMethods.POST, payloadData);
}
export { rebootSystem };
function saveSystemNetworkInfo(payloadData?: DynamicValue) {
  return request.request(ROUTES.SAVENETWORKINFO, request.httpMethods.POST, payloadData);
}
export { saveSystemNetworkInfo };
function getSystemWebData(payloadData?: DynamicValue) {
  return request.request(ROUTES.GETSYSTEMPARAMS, request.httpMethods.POST, payloadData);
}
export { getSystemWebData };
function saveSystemWebData(payloadData?: DynamicValue) {
  return request.request(ROUTES.SAVESYSTEMPARAMS, request.httpMethods.POST, payloadData);
}
export { saveSystemWebData };
function rebootFcxWebSystem(payloadData?: DynamicValue) {
  return request.request(ROUTES.REBOOTFCXWEBSYSTEM, request.httpMethods.POST, payloadData);
}
export { rebootFcxWebSystem };
function getSystemMqttData(payloadData?: DynamicValue) {
  return request.request(ROUTES.GETSYSTEMMQTTDATA, request.httpMethods.POST, payloadData);
}
export { getSystemMqttData };
function saveSystemMqttData(payloadData?: DynamicValue) {
  return request.request(ROUTES.SAVESYSTEMMQTTDATA, request.httpMethods.POST, payloadData);
}
export { saveSystemMqttData };
function getSystemModbusData(payloadData?: DynamicValue) {
  return request.request(ROUTES.GETSYSTEMMODBUSDATA, request.httpMethods.POST, payloadData);
}
export { getSystemModbusData };
function saveSystemModbusData(payloadData?: DynamicValue) {
  return request.request(ROUTES.SAVESYSTEMMODBUSDATA, request.httpMethods.POST, payloadData);
}
export { saveSystemModbusData };
function getSystemHistoryConfig(payloadData?: DynamicValue) {
  return request.request(ROUTES.GETSYSTEMHISTORYCONFIG, request.httpMethods.POST, payloadData);
}
export { getSystemHistoryConfig };
function saveSystemHistoryConfig(payloadData?: DynamicValue) {
  return request.request(ROUTES.SAVESYSTEMHISTORYCONFIG, request.httpMethods.POST, payloadData);
}
export { saveSystemHistoryConfig };
function systemExecSqlQuery(payloadData?: DynamicValue) {
  return request.request(ROUTES.SAVESYSEXECSQLQUERY, request.httpMethods.POST, payloadData);
}
export { systemExecSqlQuery };
function saveSystemTimeConfig(payloadData?: DynamicValue) {
  return request.request(ROUTES.SAVESYSTIME, request.httpMethods.POST, payloadData);
}
export { saveSystemTimeConfig };
function testNtpServer(payloadData?: DynamicValue) {
  return request.request(ROUTES.TESTSYSNTPCONFIG, request.httpMethods.POST, payloadData);
}
export { testNtpServer };
function opcuaServerConfig(payloadData?: DynamicValue) {
  return request.request(ROUTES.GETSYSTEMOPCUADATA, request.httpMethods.POST, payloadData);
}
export { opcuaServerConfig };
function opcuaServerConfigSet(payloadData?: DynamicValue) {
  return request.request(ROUTES.SAVESSYSTEMOPCUADATA, request.httpMethods.POST, payloadData);
}
export { opcuaServerConfigSet };
function getGb28181Data(payloadData?: DynamicValue) {
  return request.request(ROUTES.GETGB28181DATA, request.httpMethods.POST, payloadData);
}
export { getGb28181Data };
function saveGb28181Data(payloadData?: DynamicValue) {
  return request.request(ROUTES.SAVEGB28181DATA, request.httpMethods.POST, payloadData);
}
export { saveGb28181Data };
function getGb28181Status(payloadData?: DynamicValue) {
  return request.request(ROUTES.GETGB28181STATUS, request.httpMethods.POST, payloadData);
}
export { getGb28181Status };
function getGb28181ServerData(payloadData?: DynamicValue) {
  return request.request(ROUTES.GETGB28181SERVERDATA, request.httpMethods.POST, payloadData);
}
export { getGb28181ServerData };
function saveGb28181ServerData(payloadData?: DynamicValue) {
  return request.request(ROUTES.SAVEGB28181SERVERDATA, request.httpMethods.POST, payloadData);
}
export { saveGb28181ServerData };
function getGb28181ServerStatus(payloadData?: DynamicValue) {
  return request.request(ROUTES.GETGB28181SERVERSTATUS, request.httpMethods.POST, payloadData);
}
export { getGb28181ServerStatus };
function getGb28181ServerHealth(payloadData?: DynamicValue) {
  return request.request(ROUTES.GETGB28181SERVERHEALTH, request.httpMethods.POST, payloadData);
}
export { getGb28181ServerHealth };
function gb28181ServerUnregisterDevice(payloadData?: DynamicValue) {
  return request.request(ROUTES.GB28181SERVERUNREGISTERDEVICE, request.httpMethods.POST, payloadData);
}
export { gb28181ServerUnregisterDevice };
function gb28181ServerImportDevice(payloadData?: DynamicValue) {
  return request.request(ROUTES.GB28181SERVERIMPORTDEVICE, request.httpMethods.POST, payloadData);
}
export { gb28181ServerImportDevice };
function gb28181ServerAlarmEvents(payloadData?: DynamicValue) {
  return request.request(ROUTES.GB28181SERVERALARMEVENTS, request.httpMethods.POST, payloadData);
}
export { gb28181ServerAlarmEvents };
function gb28181ServerPositions(payloadData?: DynamicValue) {
  return request.request(ROUTES.GB28181SERVERPOSITIONS, request.httpMethods.POST, payloadData);
}
export { gb28181ServerPositions };
function gb28181ServerSubscribeEvent(payloadData?: DynamicValue) {
  return request.request(ROUTES.GB28181SERVERSUBSCRIBEEVENT, request.httpMethods.POST, payloadData);
}
export { gb28181ServerSubscribeEvent };
function gb28181ServerPtzControl(payloadData?: DynamicValue) {
  return request.request(ROUTES.GB28181SERVERPTZCONTROL, request.httpMethods.POST, payloadData);
}
export { gb28181ServerPtzControl };
function gb28181ServerPtzPreciseControl(payloadData?: DynamicValue) {
  return request.request(ROUTES.GB28181SERVERPTZPRECISECONTROL, request.httpMethods.POST, payloadData);
}
export { gb28181ServerPtzPreciseControl };
function gb28181ServerPtzPositionQuery(payloadData?: DynamicValue) {
  return request.request(ROUTES.GB28181SERVERPTZPOSITIONQUERY, request.httpMethods.POST, payloadData);
}
export { gb28181ServerPtzPositionQuery };
function gb28181ServerPtzPositionSubscribe(payloadData?: DynamicValue) {
  return request.request(ROUTES.GB28181SERVERPTZPOSITIONSUBSCRIBE, request.httpMethods.POST, payloadData);
}
export { gb28181ServerPtzPositionSubscribe };
function gb28181ServerStartTalk(payloadData?: DynamicValue) {
  return request.request(ROUTES.GB28181SERVERSTARTTALK, request.httpMethods.POST, payloadData);
}
export { gb28181ServerStartTalk };
function gb28181ServerStopTalk(payloadData?: DynamicValue) {
  return request.request(ROUTES.GB28181SERVERSTOPTALK, request.httpMethods.POST, payloadData);
}
export { gb28181ServerStopTalk };
function gb28181ServerPushTalkAudio(payloadData?: DynamicValue) {
  return request.request(ROUTES.GB28181SERVERPUSHTALKAUDIO, request.httpMethods.POST, payloadData);
}
export { gb28181ServerPushTalkAudio };
function gb28181ChannelAnalysisList(payloadData?: DynamicValue) {
  return request.request(ROUTES.GB28181CHANNELANALYSISLIST, request.httpMethods.POST, payloadData || {});
}
export { gb28181ChannelAnalysisList };
function gb28181ChannelAnalysisSet(payloadDataSource?: DynamicValue) {
  return request.request(ROUTES.GB28181CHANNELANALYSISSET, request.httpMethods.POST, payloadDataSource);
}
export { gb28181ChannelAnalysisSet };
function gb28181ChannelAnalysisDelete(payloadData?: DynamicValue) {
  return request.request(ROUTES.GB28181CHANNELANALYSISDELETE, request.httpMethods.POST, payloadData);
}
export { gb28181ChannelAnalysisDelete };
function getAuthLicenseInfo(payloadDataTarget?: DynamicValue) {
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
  rebootFcxWebSystem,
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
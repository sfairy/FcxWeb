// Recovered webpack module 1d40 from original app bundle.
import * as request from "@/api/services/request";
import * as ROUTES from "@/constants/routes";
function systemRolesList() {
  return request.request(ROUTES.SYSTEMROLESLIST, request.httpMethods.POST);
}
export { systemRolesList };
function systemRoleAdd(data) {
  return request.request(ROUTES.SYSTEMROLEADD, request.httpMethods.POST, data);
}
export { systemRoleAdd };
function systemRoleEdit(data) {
  return request.request(ROUTES.SYSTEMROLEEDIT, request.httpMethods.POST, data);
}
export { systemRoleEdit };
function systemRoleDel(data) {
  return request.request(ROUTES.SYSTEMROLEDEL, request.httpMethods.POST, data);
}
export { systemRoleDel };
function systemRolePermissions(data) {
  return request.request(ROUTES.SYSTEMROLEPERMISSIONS, request.httpMethods.POST, data);
}
export { systemRolePermissions };
function systemRoleUpdatePermissions(data) {
  return request.request(ROUTES.SYSTEMROLEUPDATEPERMISSIONS, request.httpMethods.POST, data);
}
export { systemRoleUpdatePermissions };
function projectMenuGet(data) {
  return request.request(ROUTES.PROJECTMENUGET, request.httpMethods.POST, data);
}
export { projectMenuGet };
function projectMenuSave(data) {
  return request.request(ROUTES.PROJECTMENUSAVE, request.httpMethods.POST, data);
}
export { projectMenuSave };
function projectMenuGetPool() {
  return request.request(ROUTES.PROJECTMENUGETPOOL, request.httpMethods.POST);
}
export { projectMenuGetPool };
function systemRoleUpdateDevicePermissions(data) {
  return request.request(ROUTES.SYSTEMROLEUPDATEDEVICEPERMISSIONS, request.httpMethods.POST, data);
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
function getDataModelData(data) {
  return request.request(ROUTES.GETDATAMODELDATA, request.httpMethods.POST, data);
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
function displayLoginPage(data) {
  return request.request(ROUTES.DISPLAYLOGINPAGE, request.httpMethods.POST, data);
}
export { displayLoginPage };
function execSysScript(data) {
  return request.request(ROUTES.EXECSYSTEMSCRIPT, request.httpMethods.POST, data);
}
export { execSysScript };
function disableScript(data) {
  return request.request(ROUTES.DISABLESYSTEMSCRIPT, request.httpMethods.POST, data);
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
function writePhysicalId(data) {
  return request.request(ROUTES.SYSTECODE, request.httpMethods.POST, data);
}
export { writePhysicalId };
function witePhysicalId(data) {
  return request.request(ROUTES.SYSTECODEWRITE, request.httpMethods.POST, data);
}
export { witePhysicalId };
function getSystemNetworkInfo(data) {
  return request.request(ROUTES.GETSYSTEMNETWORK, request.httpMethods.POST, data);
}
export { getSystemNetworkInfo };
function rebootSystem(data) {
  return request.request(ROUTES.REBOOTSYSTEM, request.httpMethods.POST, data);
}
export { rebootSystem };
function saveSystemNetworkInfo(data) {
  return request.request(ROUTES.SAVENETWORKINFO, request.httpMethods.POST, data);
}
export { saveSystemNetworkInfo };
function getSystemWebData(data) {
  return request.request(ROUTES.GETSYSTEMPARAMS, request.httpMethods.POST, data);
}
export { getSystemWebData };
function saveSystemWebData(data) {
  return request.request(ROUTES.SAVESYSTEMPARAMS, request.httpMethods.POST, data);
}
export { saveSystemWebData };
function rebootIsmSystem(data) {
  return request.request(ROUTES.REBOOTISMSYSTEM, request.httpMethods.POST, data);
}
export { rebootIsmSystem };
function getSystemMqttData(data) {
  return request.request(ROUTES.GETSYSTEMMQTTDATA, request.httpMethods.POST, data);
}
export { getSystemMqttData };
function saveSystemMqttData(data) {
  return request.request(ROUTES.SAVESYSTEMMQTTDATA, request.httpMethods.POST, data);
}
export { saveSystemMqttData };
function getSystemModbusData(data) {
  return request.request(ROUTES.GETSYSTEMMODBUSDATA, request.httpMethods.POST, data);
}
export { getSystemModbusData };
function saveSystemModbusData(data) {
  return request.request(ROUTES.SAVESYSTEMMODBUSDATA, request.httpMethods.POST, data);
}
export { saveSystemModbusData };
function getSystemHistoryConfig(data) {
  return request.request(ROUTES.GETSYSTEMHISTORYCONFIG, request.httpMethods.POST, data);
}
export { getSystemHistoryConfig };
function saveSystemHistoryConfig(data) {
  return request.request(ROUTES.SAVESYSTEMHISTORYCONFIG, request.httpMethods.POST, data);
}
export { saveSystemHistoryConfig };
function systemExecSqlQuery(data) {
  return request.request(ROUTES.SAVESYSEXECSQLQUERY, request.httpMethods.POST, data);
}
export { systemExecSqlQuery };
function saveSystemTimeConfig(data) {
  return request.request(ROUTES.SAVESYSTIME, request.httpMethods.POST, data);
}
export { saveSystemTimeConfig };
function testNtpServer(data) {
  return request.request(ROUTES.TESTSYSNTPCONFIG, request.httpMethods.POST, data);
}
export { testNtpServer };
function opcuaServerConfig(data) {
  return request.request(ROUTES.GETSYSTEMOPCUADATA, request.httpMethods.POST, data);
}
export { opcuaServerConfig };
function opcuaServerConfigSet(data) {
  return request.request(ROUTES.SAVESSYSTEMOPCUADATA, request.httpMethods.POST, data);
}
export { opcuaServerConfigSet };
function getGb28181Data(data) {
  return request.request(ROUTES.GETGB28181DATA, request.httpMethods.POST, data);
}
export { getGb28181Data };
function saveGb28181Data(data) {
  return request.request(ROUTES.SAVEGB28181DATA, request.httpMethods.POST, data);
}
export { saveGb28181Data };
function getGb28181Status(data) {
  return request.request(ROUTES.GETGB28181STATUS, request.httpMethods.POST, data);
}
export { getGb28181Status };
function getGb28181ServerData(data) {
  return request.request(ROUTES.GETGB28181SERVERDATA, request.httpMethods.POST, data);
}
export { getGb28181ServerData };
function saveGb28181ServerData(data) {
  return request.request(ROUTES.SAVEGB28181SERVERDATA, request.httpMethods.POST, data);
}
export { saveGb28181ServerData };
function getGb28181ServerStatus(data) {
  return request.request(ROUTES.GETGB28181SERVERSTATUS, request.httpMethods.POST, data);
}
export { getGb28181ServerStatus };
function getGb28181ServerHealth(data) {
  return request.request(ROUTES.GETGB28181SERVERHEALTH, request.httpMethods.POST, data);
}
export { getGb28181ServerHealth };
function gb28181ServerUnregisterDevice(data) {
  return request.request(ROUTES.GB28181SERVERUNREGISTERDEVICE, request.httpMethods.POST, data);
}
export { gb28181ServerUnregisterDevice };
function gb28181ServerImportDevice(data) {
  return request.request(ROUTES.GB28181SERVERIMPORTDEVICE, request.httpMethods.POST, data);
}
export { gb28181ServerImportDevice };
function gb28181ServerAlarmEvents(data) {
  return request.request(ROUTES.GB28181SERVERALARMEVENTS, request.httpMethods.POST, data);
}
export { gb28181ServerAlarmEvents };
function gb28181ServerPositions(data) {
  return request.request(ROUTES.GB28181SERVERPOSITIONS, request.httpMethods.POST, data);
}
export { gb28181ServerPositions };
function gb28181ServerSubscribeEvent(data) {
  return request.request(ROUTES.GB28181SERVERSUBSCRIBEEVENT, request.httpMethods.POST, data);
}
export { gb28181ServerSubscribeEvent };
function gb28181ServerPtzControl(data) {
  return request.request(ROUTES.GB28181SERVERPTZCONTROL, request.httpMethods.POST, data);
}
export { gb28181ServerPtzControl };
function gb28181ServerPtzPreciseControl(data) {
  return request.request(ROUTES.GB28181SERVERPTZPRECISECONTROL, request.httpMethods.POST, data);
}
export { gb28181ServerPtzPreciseControl };
function gb28181ServerPtzPositionQuery(data) {
  return request.request(ROUTES.GB28181SERVERPTZPOSITIONQUERY, request.httpMethods.POST, data);
}
export { gb28181ServerPtzPositionQuery };
function gb28181ServerPtzPositionSubscribe(data) {
  return request.request(ROUTES.GB28181SERVERPTZPOSITIONSUBSCRIBE, request.httpMethods.POST, data);
}
export { gb28181ServerPtzPositionSubscribe };
function gb28181ServerStartTalk(data) {
  return request.request(ROUTES.GB28181SERVERSTARTTALK, request.httpMethods.POST, data);
}
export { gb28181ServerStartTalk };
function gb28181ServerStopTalk(data) {
  return request.request(ROUTES.GB28181SERVERSTOPTALK, request.httpMethods.POST, data);
}
export { gb28181ServerStopTalk };
function gb28181ServerPushTalkAudio(data) {
  return request.request(ROUTES.GB28181SERVERPUSHTALKAUDIO, request.httpMethods.POST, data);
}
export { gb28181ServerPushTalkAudio };
function gb28181ChannelAnalysisList(data) {
  return request.request(ROUTES.GB28181CHANNELANALYSISLIST, request.httpMethods.POST, data || {});
}
export { gb28181ChannelAnalysisList };
function gb28181ChannelAnalysisSet(data) {
  return request.request(ROUTES.GB28181CHANNELANALYSISSET, request.httpMethods.POST, data);
}
export { gb28181ChannelAnalysisSet };
function gb28181ChannelAnalysisDelete(data) {
  return request.request(ROUTES.GB28181CHANNELANALYSISDELETE, request.httpMethods.POST, data);
}
export { gb28181ChannelAnalysisDelete };
function getAuthLicenseInfo(data) {
  return request.request(ROUTES.SYSTEMAUTHINFO, request.httpMethods.GET, data, {
    timeout: 12000000
  });
}
export { getAuthLicenseInfo };
export default {
  v: getAuthLicenseInfo,
  lb: systemRolesList,
  fb: systemRoleAdd,
  hb: systemRoleEdit,
  gb: systemRoleDel,
  ib: systemRolePermissions,
  kb: systemRoleUpdatePermissions,
  bb: projectMenuGet,
  db: projectMenuSave,
  cb: projectMenuGetPool,
  jb: systemRoleUpdateDevicePermissions,
  eb: getSystemFonts,
  x: getSystemDataModel,
  k: getDataModelData,
  I: onlineCheckUpgrade,
  a: beginUpgrade,
  m: displayLoginPage,
  c: execSysScript,
  b: disableScript,
  F: getCustomPel,
  l: getSystemDeviceInfo,
  u: getSystemAnalysis,
  D: getSystemParams,
  w: writePhysicalId,
  ab: witePhysicalId,
  B: getSystemNetworkInfo,
  L: rebootSystem,
  R: saveSystemNetworkInfo,
  E: getSystemWebData,
  U: saveSystemWebData,
  K: rebootIsmSystem,
  A: getSystemMqttData,
  Q: saveSystemMqttData,
  z: getSystemModbusData,
  P: saveSystemModbusData,
  y: getSystemHistoryConfig,
  O: saveSystemHistoryConfig,
  G: systemExecSqlQuery,
  T: saveSystemTimeConfig,
  Y: testNtpServer,
  C: opcuaServerConfig,
  S: opcuaServerConfigSet,
  o: getGb28181Data,
  M: saveGb28181Data,
  t: getGb28181Status,
  q: getGb28181ServerData,
  N: saveGb28181ServerData,
  s: getGb28181ServerStatus,
  r: getGb28181ServerHealth,
  Z: gb28181ServerUnregisterDevice,
  H: gb28181ServerImportDevice,
  n: gb28181ServerAlarmEvents,
  p: gb28181ServerPositions,
  X: gb28181ServerSubscribeEvent,
  g: gb28181ServerPtzControl,
  j: gb28181ServerPtzPreciseControl,
  h: gb28181ServerPtzPositionQuery,
  i: gb28181ServerPtzPositionSubscribe,
  V: gb28181ServerStartTalk,
  W: gb28181ServerStopTalk,
  J: gb28181ServerPushTalkAudio,
  e: gb28181ChannelAnalysisList,
  f: gb28181ChannelAnalysisSet,
  d: gb28181ChannelAnalysisDelete
};
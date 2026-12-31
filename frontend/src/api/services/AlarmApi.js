// Recovered webpack module 3d15 from original app bundle.
import * as request from "@/api/services/Request";
import * as ROUTES from "@/constants/Routes";
function alarmTriggerAdd(payloadData) {
  return request.request(ROUTES.ALARMTRIGGERADD, request.httpMethods.POST, payloadData);
}
export { alarmTriggerAdd };
function alarmTriggerEdit(payloadDataSecondary) {
  return request.request(ROUTES.ALARMTRIGGEREDIT, request.httpMethods.POST, payloadDataSecondary);
}
export { alarmTriggerEdit };
function alarmTriggerDel(payloadDataTertiary) {
  return request.request(ROUTES.ALARMTRIGGERDEL, request.httpMethods.POST, payloadDataTertiary);
}
export { alarmTriggerDel };
function getAlarmTriggerList() {
  return request.request(ROUTES.ALARMTRIGGERLIST, request.httpMethods.POST);
}
export { getAlarmTriggerList };
function getCurrentAlarmList(payloadDataQuaternary) {
  return request.request(ROUTES.CURRENTALARMLIST, request.httpMethods.POST, payloadDataQuaternary);
}
export { getCurrentAlarmList };
function alarmOpt(payloadDataQuinary) {
  return request.request(ROUTES.UPDATECURRENTALARM, request.httpMethods.POST, payloadDataQuinary);
}
export { alarmOpt };
function alarmShieldList(payloadDataSenary) {
  return request.request(ROUTES.SHIELDALARMLIST, request.httpMethods.POST, payloadDataSenary);
}
export { alarmShieldList };
export default {
  alarmTriggerAdd,
  alarmTriggerEdit,
  alarmTriggerDel,
  getAlarmTriggerList,
  getCurrentAlarmList,
  alarmOpt,
  alarmShieldList
};
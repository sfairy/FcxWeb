// any-boundary: restored decompiled module surface
// Recovered webpack module 3d15 from original app bundle.
import * as request from "@/api/services/Request";
import * as ROUTES from "@/constants/Routes";
function alarmTriggerAdd(payloadData?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(ROUTES.ALARMTRIGGERADD, request.httpMethods.POST, payloadData);
}
export { alarmTriggerAdd };
function alarmTriggerEdit(payloadDataSecondary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(ROUTES.ALARMTRIGGEREDIT, request.httpMethods.POST, payloadDataSecondary);
}
export { alarmTriggerEdit };
function alarmTriggerDel(payloadDataTertiary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(ROUTES.ALARMTRIGGERDEL, request.httpMethods.POST, payloadDataTertiary);
}
export { alarmTriggerDel };
function getAlarmTriggerList(_extraArg1?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(ROUTES.ALARMTRIGGERLIST, request.httpMethods.POST);
}
export { getAlarmTriggerList };
function getCurrentAlarmList(payloadDataQuaternary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(ROUTES.CURRENTALARMLIST, request.httpMethods.POST, payloadDataQuaternary);
}
export { getCurrentAlarmList };
function alarmOpt(payloadDataQuinary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(ROUTES.UPDATECURRENTALARM, request.httpMethods.POST, payloadDataQuinary);
}
export { alarmOpt };
function alarmShieldList(payloadDataSenary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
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
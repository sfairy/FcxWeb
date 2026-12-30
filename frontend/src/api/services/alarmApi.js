// Recovered webpack module 3d15 from original app bundle.
import * as request from "@/api/services/request";
import * as ROUTES from "@/constants/routes";
function alarmTriggerAdd(data) {
  return request.request(ROUTES.ALARMTRIGGERADD, request.httpMethods.POST, data);
}
export { alarmTriggerAdd };
function alarmTriggerEdit(data) {
  return request.request(ROUTES.ALARMTRIGGEREDIT, request.httpMethods.POST, data);
}
export { alarmTriggerEdit };
function alarmTriggerDel(data) {
  return request.request(ROUTES.ALARMTRIGGERDEL, request.httpMethods.POST, data);
}
export { alarmTriggerDel };
function getAlarmTriggerList() {
  return request.request(ROUTES.ALARMTRIGGERLIST, request.httpMethods.POST);
}
export { getAlarmTriggerList };
function getCurrentAlarmList(data) {
  return request.request(ROUTES.CURRENTALARMLIST, request.httpMethods.POST, data);
}
export { getCurrentAlarmList };
function alarmOpt(data) {
  return request.request(ROUTES.UPDATECURRENTALARM, request.httpMethods.POST, data);
}
export { alarmOpt };
function alarmShieldList(data) {
  return request.request(ROUTES.SHIELDALARMLIST, request.httpMethods.POST, data);
}
export { alarmShieldList };
export default {
  a: alarmTriggerAdd,
  c: alarmTriggerEdit,
  b: alarmTriggerDel,
  d: getAlarmTriggerList,
  e: getCurrentAlarmList,
  g: alarmOpt,
  f: alarmShieldList
};
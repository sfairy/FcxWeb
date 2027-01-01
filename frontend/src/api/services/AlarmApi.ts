// Recovered webpack module 3d15 from original app bundle.
import type { DynamicValue } from "@/types/dynamic";
import * as request from "@/api/client";
import * as ROUTES from "@/constants/Routes";
function alarmTriggerAdd(payloadData?: DynamicValue) {
  return request.request(ROUTES.ALARMTRIGGERADD, request.httpMethods.POST, payloadData);
}
export { alarmTriggerAdd };
function alarmTriggerEdit(payloadData?: DynamicValue) {
  return request.request(ROUTES.ALARMTRIGGEREDIT, request.httpMethods.POST, payloadData);
}
export { alarmTriggerEdit };
function alarmTriggerDel(payloadData?: DynamicValue) {
  return request.request(ROUTES.ALARMTRIGGERDEL, request.httpMethods.POST, payloadData);
}
export { alarmTriggerDel };
function getAlarmTriggerList() {
  return request.request(ROUTES.ALARMTRIGGERLIST, request.httpMethods.POST);
}
export { getAlarmTriggerList };
function getCurrentAlarmList(payloadData?: DynamicValue) {
  return request.request(ROUTES.CURRENTALARMLIST, request.httpMethods.POST, payloadData);
}
export { getCurrentAlarmList };
function alarmOpt(payloadData?: DynamicValue) {
  return request.request(ROUTES.UPDATECURRENTALARM, request.httpMethods.POST, payloadData);
}
export { alarmOpt };
function alarmShieldList(payloadData?: DynamicValue) {
  return request.request(ROUTES.SHIELDALARMLIST, request.httpMethods.POST, payloadData);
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
// Recovered webpack module 3d15 from original app bundle.
import type { DynamicValue } from "@/types/dynamic";
import * as request from "@/api/services/Request";
import * as ROUTES from "@/constants/Routes";
function alarmTriggerAdd(payloadData?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.ALARMTRIGGERADD, request.httpMethods.POST, payloadData);
}
export { alarmTriggerAdd };
function alarmTriggerEdit(payloadDataSecondary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.ALARMTRIGGEREDIT, request.httpMethods.POST, payloadDataSecondary);
}
export { alarmTriggerEdit };
function alarmTriggerDel(payloadDataTertiary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.ALARMTRIGGERDEL, request.httpMethods.POST, payloadDataTertiary);
}
export { alarmTriggerDel };
function getAlarmTriggerList(_extraArg1?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.ALARMTRIGGERLIST, request.httpMethods.POST);
}
export { getAlarmTriggerList };
function getCurrentAlarmList(payloadDataQuaternary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.CURRENTALARMLIST, request.httpMethods.POST, payloadDataQuaternary);
}
export { getCurrentAlarmList };
function alarmOpt(payloadDataQuinary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.UPDATECURRENTALARM, request.httpMethods.POST, payloadDataQuinary);
}
export { alarmOpt };
function alarmShieldList(payloadDataSenary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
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
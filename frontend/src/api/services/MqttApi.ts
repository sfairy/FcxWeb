// Recovered webpack module 346a from chunk-fed404d8.
// Extracted shared module 346a
import type { DynamicValue } from "@/types/dynamic";
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/Request";
function mqttModelAdd(itemValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.MQTTMODELADD, request.httpMethods.POST, itemValue);
}
function mqttModelDel(fieldValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.MQTTMODELDEL, request.httpMethods.POST, fieldValue);
}
function mqttModelEdit(dataValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.MQTTMODELEDIT, request.httpMethods.POST, dataValue);
}
function mqttModelList(inputValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.MQTTMODELLIST, request.httpMethods.POST, inputValue);
}
function mqttModelNodeIDAdd(selectedValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.MQTTMODELNODEIDADD, request.httpMethods.POST, selectedValue);
}
function mqttModelNodeIDDel(rowValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.MQTTMODELNODEIDDEL, request.httpMethods.POST, rowValue);
}
function mqttModelNodeIDEdit(fieldValueTertiary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.MQTTMODELNODEIDEDIT, request.httpMethods.POST, fieldValueTertiary);
}
function mqttModelNodeIDList(fieldValueQuinary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.MQTTMODELNODEIDLIST, request.httpMethods.POST, fieldValueQuinary);
}
export { mqttModelAdd };
export { mqttModelDel };
export { mqttModelEdit };
export { mqttModelList };
export { mqttModelNodeIDAdd };
export { mqttModelNodeIDDel };
export { mqttModelNodeIDEdit };
export { mqttModelNodeIDList };
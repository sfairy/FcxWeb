// any-boundary: restored decompiled module surface
// Recovered webpack module 346a from chunk-fed404d8.
// Extracted shared module 346a
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/Request";
function mqttModelAdd(itemValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.MQTTMODELADD, request.httpMethods.POST, itemValue);
}
function mqttModelDel(fieldValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.MQTTMODELDEL, request.httpMethods.POST, fieldValue);
}
function mqttModelEdit(dataValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.MQTTMODELEDIT, request.httpMethods.POST, dataValue);
}
function mqttModelList(inputValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.MQTTMODELLIST, request.httpMethods.POST, inputValue);
}
function mqttModelNodeIDAdd(selectedValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.MQTTMODELNODEIDADD, request.httpMethods.POST, selectedValue);
}
function mqttModelNodeIDDel(rowValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.MQTTMODELNODEIDDEL, request.httpMethods.POST, rowValue);
}
function mqttModelNodeIDEdit(fieldValueTertiary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.MQTTMODELNODEIDEDIT, request.httpMethods.POST, fieldValueTertiary);
}
function mqttModelNodeIDList(fieldValueQuinary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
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
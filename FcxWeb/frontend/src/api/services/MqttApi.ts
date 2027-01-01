// Recovered webpack module 346a from chunk-fed404d8.
// Extracted shared module 346a
import type { DynamicValue } from "@/types/dynamic";
import * as routes from "@/constants/Routes";
import * as request from "@/api/client";
function mqttModelAdd(itemValue?: DynamicValue) {
  return request.request(routes.MQTTMODELADD, request.httpMethods.POST, itemValue);
}
function mqttModelDel(fieldValue?: DynamicValue) {
  return request.request(routes.MQTTMODELDEL, request.httpMethods.POST, fieldValue);
}
function mqttModelEdit(dataValue?: DynamicValue) {
  return request.request(routes.MQTTMODELEDIT, request.httpMethods.POST, dataValue);
}
function mqttModelList(inputValue?: DynamicValue) {
  return request.request(routes.MQTTMODELLIST, request.httpMethods.POST, inputValue);
}
function mqttModelNodeIDAdd(selectedValue?: DynamicValue) {
  return request.request(routes.MQTTMODELNODEIDADD, request.httpMethods.POST, selectedValue);
}
function mqttModelNodeIDDel(rowValue?: DynamicValue) {
  return request.request(routes.MQTTMODELNODEIDDEL, request.httpMethods.POST, rowValue);
}
function mqttModelNodeIDEdit(fieldValue?: DynamicValue) {
  return request.request(routes.MQTTMODELNODEIDEDIT, request.httpMethods.POST, fieldValue);
}
function mqttModelNodeIDList(fieldValue?: DynamicValue) {
  return request.request(routes.MQTTMODELNODEIDLIST, request.httpMethods.POST, fieldValue);
}
export { mqttModelAdd };
export { mqttModelDel };
export { mqttModelEdit };
export { mqttModelList };
export { mqttModelNodeIDAdd };
export { mqttModelNodeIDDel };
export { mqttModelNodeIDEdit };
export { mqttModelNodeIDList };
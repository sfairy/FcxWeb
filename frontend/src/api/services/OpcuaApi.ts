// Recovered webpack module 8448 from chunk-90d7de00.
// Extracted shared module 8448
import type { DynamicValue } from "@/types/dynamic";
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/Request";
function opcuaModelAdd(itemValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.OPCUAMODELADD, request.httpMethods.POST, itemValue);
}
function opcuaModelDel(fieldValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.OPCUAMODELDEL, request.httpMethods.POST, fieldValue);
}
function opcuaModelEdit(dataValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.OPCUAMODELEDIT, request.httpMethods.POST, dataValue);
}
function opcuaModelList(inputValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.OPCUAMODELLIST, request.httpMethods.POST, inputValue);
}
function opcuaModelNodeIDAdd(selectedValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.OPCUAMODELNODEIDADD, request.httpMethods.POST, selectedValue);
}
function opcuaModelNodeIDDel(rowValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.OPCUAMODELNODEIDDEL, request.httpMethods.POST, rowValue);
}
function opcuaModelNodeIDEdit(fieldValueTertiary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.OPCUAMODELNODEIDEDIT, request.httpMethods.POST, fieldValueTertiary);
}
function opcuaModelNodeIDList(fieldValueQuinary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.OPCUAMODELNODEIDLIST, request.httpMethods.POST, fieldValueQuinary);
}
export { opcuaModelAdd };
export { opcuaModelDel };
export { opcuaModelEdit };
export { opcuaModelList };
export { opcuaModelNodeIDAdd };
export { opcuaModelNodeIDDel };
export { opcuaModelNodeIDEdit };
export { opcuaModelNodeIDList };
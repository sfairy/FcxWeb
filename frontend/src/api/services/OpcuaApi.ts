// Recovered webpack module 8448 from chunk-90d7de00.
// Extracted shared module 8448
import type { DynamicValue } from "@/types/dynamic";
import * as routes from "@/constants/Routes";
import * as request from "@/api/client";
function opcuaModelAdd(itemValue?: DynamicValue) {
  return request.request(routes.OPCUAMODELADD, request.httpMethods.POST, itemValue);
}
function opcuaModelDel(fieldValue?: DynamicValue) {
  return request.request(routes.OPCUAMODELDEL, request.httpMethods.POST, fieldValue);
}
function opcuaModelEdit(dataValue?: DynamicValue) {
  return request.request(routes.OPCUAMODELEDIT, request.httpMethods.POST, dataValue);
}
function opcuaModelList(inputValue?: DynamicValue) {
  return request.request(routes.OPCUAMODELLIST, request.httpMethods.POST, inputValue);
}
function opcuaModelNodeIDAdd(selectedValue?: DynamicValue) {
  return request.request(routes.OPCUAMODELNODEIDADD, request.httpMethods.POST, selectedValue);
}
function opcuaModelNodeIDDel(rowValue?: DynamicValue) {
  return request.request(routes.OPCUAMODELNODEIDDEL, request.httpMethods.POST, rowValue);
}
function opcuaModelNodeIDEdit(fieldValue?: DynamicValue) {
  return request.request(routes.OPCUAMODELNODEIDEDIT, request.httpMethods.POST, fieldValue);
}
function opcuaModelNodeIDList(fieldValue?: DynamicValue) {
  return request.request(routes.OPCUAMODELNODEIDLIST, request.httpMethods.POST, fieldValue);
}
export { opcuaModelAdd };
export { opcuaModelDel };
export { opcuaModelEdit };
export { opcuaModelList };
export { opcuaModelNodeIDAdd };
export { opcuaModelNodeIDDel };
export { opcuaModelNodeIDEdit };
export { opcuaModelNodeIDList };
// any-boundary: restored decompiled module surface
// Recovered webpack module 8448 from chunk-90d7de00.
// Extracted shared module 8448
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/Request";
function opcuaModelAdd(itemValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.OPCUAMODELADD, request.httpMethods.POST, itemValue);
}
function opcuaModelDel(fieldValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.OPCUAMODELDEL, request.httpMethods.POST, fieldValue);
}
function opcuaModelEdit(dataValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.OPCUAMODELEDIT, request.httpMethods.POST, dataValue);
}
function opcuaModelList(inputValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.OPCUAMODELLIST, request.httpMethods.POST, inputValue);
}
function opcuaModelNodeIDAdd(selectedValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.OPCUAMODELNODEIDADD, request.httpMethods.POST, selectedValue);
}
function opcuaModelNodeIDDel(rowValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.OPCUAMODELNODEIDDEL, request.httpMethods.POST, rowValue);
}
function opcuaModelNodeIDEdit(fieldValueTertiary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.OPCUAMODELNODEIDEDIT, request.httpMethods.POST, fieldValueTertiary);
}
function opcuaModelNodeIDList(fieldValueQuinary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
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
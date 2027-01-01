// any-boundary: restored decompiled module surface
// Recovered webpack module a4cc from chunk-ea9124b2.
// Extracted shared module a4cc
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/Request";
function bacnetModelAdd(itemValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.BACNETMODELADD, request.httpMethods.POST, itemValue);
}
function bacnetModelDel(fieldValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.BACNETMODELDEL, request.httpMethods.POST, fieldValue);
}
function bacnetModelEdit(dataValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.BACNETMODELEDIT, request.httpMethods.POST, dataValue);
}
function bacnetModelList(inputValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.BACNETMODELLIST, request.httpMethods.POST, inputValue);
}
function bacnetModelNodeIDAdd(selectedValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.BACNETMODELNODEIDADD, request.httpMethods.POST, selectedValue);
}
function bacnetModelNodeIDDel(rowValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.BACNETMODELNODEIDDEL, request.httpMethods.POST, rowValue);
}
function bacnetModelNodeIDEdit(fieldValueTertiary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.BACNETMODELNODEIDEDIT, request.httpMethods.POST, fieldValueTertiary);
}
function bacnetModelNodeIDList(fieldValueQuinary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.BACNETMODELNODEIDLIST, request.httpMethods.POST, fieldValueQuinary);
}
export { bacnetModelAdd };
export { bacnetModelDel };
export { bacnetModelEdit };
export { bacnetModelList };
export { bacnetModelNodeIDAdd };
export { bacnetModelNodeIDDel };
export { bacnetModelNodeIDEdit };
export { bacnetModelNodeIDList };
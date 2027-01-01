// Recovered webpack module a4cc from chunk-ea9124b2.
// Extracted shared module a4cc
import type { DynamicValue } from "@/types/dynamic";
import * as routes from "@/constants/Routes";
import * as request from "@/api/client";
function bacnetModelAdd(itemValue?: DynamicValue) {
  return request.request(routes.BACNETMODELADD, request.httpMethods.POST, itemValue);
}
function bacnetModelDel(fieldValue?: DynamicValue) {
  return request.request(routes.BACNETMODELDEL, request.httpMethods.POST, fieldValue);
}
function bacnetModelEdit(dataValue?: DynamicValue) {
  return request.request(routes.BACNETMODELEDIT, request.httpMethods.POST, dataValue);
}
function bacnetModelList(inputValue?: DynamicValue) {
  return request.request(routes.BACNETMODELLIST, request.httpMethods.POST, inputValue);
}
function bacnetModelNodeIDAdd(selectedValue?: DynamicValue) {
  return request.request(routes.BACNETMODELNODEIDADD, request.httpMethods.POST, selectedValue);
}
function bacnetModelNodeIDDel(rowValue?: DynamicValue) {
  return request.request(routes.BACNETMODELNODEIDDEL, request.httpMethods.POST, rowValue);
}
function bacnetModelNodeIDEdit(fieldValue?: DynamicValue) {
  return request.request(routes.BACNETMODELNODEIDEDIT, request.httpMethods.POST, fieldValue);
}
function bacnetModelNodeIDList(fieldValue?: DynamicValue) {
  return request.request(routes.BACNETMODELNODEIDLIST, request.httpMethods.POST, fieldValue);
}
export { bacnetModelAdd };
export { bacnetModelDel };
export { bacnetModelEdit };
export { bacnetModelList };
export { bacnetModelNodeIDAdd };
export { bacnetModelNodeIDDel };
export { bacnetModelNodeIDEdit };
export { bacnetModelNodeIDList };
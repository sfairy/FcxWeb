// Recovered webpack module a4cc from chunk-ea9124b2.
// Extracted shared module a4cc
import type { DynamicValue } from "@/types/dynamic";
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/Request";
function bacnetModelAdd(itemValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.BACNETMODELADD, request.httpMethods.POST, itemValue);
}
function bacnetModelDel(fieldValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.BACNETMODELDEL, request.httpMethods.POST, fieldValue);
}
function bacnetModelEdit(dataValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.BACNETMODELEDIT, request.httpMethods.POST, dataValue);
}
function bacnetModelList(inputValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.BACNETMODELLIST, request.httpMethods.POST, inputValue);
}
function bacnetModelNodeIDAdd(selectedValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.BACNETMODELNODEIDADD, request.httpMethods.POST, selectedValue);
}
function bacnetModelNodeIDDel(rowValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.BACNETMODELNODEIDDEL, request.httpMethods.POST, rowValue);
}
function bacnetModelNodeIDEdit(fieldValueTertiary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.BACNETMODELNODEIDEDIT, request.httpMethods.POST, fieldValueTertiary);
}
function bacnetModelNodeIDList(fieldValueQuinary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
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
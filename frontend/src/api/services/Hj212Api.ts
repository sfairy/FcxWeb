// any-boundary: restored decompiled module surface
// Recovered webpack module 0e1f from chunk-4a15451e.
// Extracted shared module 0e1f
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/Request";
function hj212ModelAdd2(itemValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.HJ212MODELADD, request.httpMethods.POST, itemValue);
}
function hj212ModelDel2(fieldValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.HJ212MODELDEL, request.httpMethods.POST, fieldValue);
}
function hj212ModelEdit2(dataValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.HJ212MODELEDIT, request.httpMethods.POST, dataValue);
}
function hj212ModelList2(inputValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.HJ212MODELLIST, request.httpMethods.POST, inputValue);
}
function hj212ModelNodeIDAdd2(selectedValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.HJ212MODELNODEIDADD, request.httpMethods.POST, selectedValue);
}
function hj212ModelNodeIDDel2(rowValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.HJ212MODELNODEIDDEL, request.httpMethods.POST, rowValue);
}
function hj212ModelNodeIDEdit2(fieldValueTertiary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.HJ212MODELNODEIDEDIT, request.httpMethods.POST, fieldValueTertiary);
}
function hj212ModelNodeIDList2(fieldValueQuinary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.HJ212MODELNODEIDLIST, request.httpMethods.POST, fieldValueQuinary);
}
function hj212ModelDataTemplete2(_extraArg1?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.HJ212TEMPLETEIDLIST, request.httpMethods.POST);
}
export { hj212ModelAdd2 as hj212ModelAdd };
export { hj212ModelDel2 as hj212ModelDel };
export { hj212ModelEdit2 as hj212ModelEdit };
export { hj212ModelList2 as hj212ModelList };
export { hj212ModelNodeIDAdd2 as hj212ModelNodeIDAdd };
export { hj212ModelNodeIDDel2 as hj212ModelNodeIDDel };
export { hj212ModelNodeIDEdit2 as hj212ModelNodeIDEdit };
export { hj212ModelNodeIDList2 as hj212ModelNodeIDList };
export { hj212ModelDataTemplete2 as hj212ModelDataTemplete };
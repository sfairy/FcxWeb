// any-boundary: restored decompiled module surface
// Recovered webpack module ff68 from chunk-cbfe987c.
// Extracted shared module ff68
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/Request";
function addS7Model(itemValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.SimS7MODELADD, request.httpMethods.POST, itemValue);
}
function delS7Model(fieldValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.SimS7MODELDEL, request.httpMethods.POST, fieldValue);
}
function editS7Model(dataValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.SimS7MODELEDIT, request.httpMethods.POST, dataValue);
}
function getS7ModelList(inputValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.SimS7MODELLIST, request.httpMethods.POST, inputValue);
}
function addS7Data(selectedValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.SimS7MODELDATAADD, request.httpMethods.POST, selectedValue);
}
function delS7Data(rowValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.SimS7MODELDATADEL, request.httpMethods.POST, rowValue);
}
function editS7Data(fieldValueTertiary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.SimS7MODELDATAEDIT, request.httpMethods.POST, fieldValueTertiary);
}
function getS7DataList(fieldValueQuinary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.SimS7MODELDATALIST, request.httpMethods.POST, fieldValueQuinary);
}
export { addS7Model };
export { delS7Model };
export { editS7Model };
export { getS7ModelList };
export { addS7Data };
export { delS7Data };
export { editS7Data };
export { getS7DataList };
// Recovered webpack module ff68 from chunk-cbfe987c.
// Extracted shared module ff68
import type { DynamicValue } from "@/types/dynamic";
import * as routes from "@/constants/Routes";
import * as request from "@/api/client";
function addS7Model(itemValue?: DynamicValue) {
  return request.request(routes.SimS7MODELADD, request.httpMethods.POST, itemValue);
}
function delS7Model(fieldValue?: DynamicValue) {
  return request.request(routes.SimS7MODELDEL, request.httpMethods.POST, fieldValue);
}
function editS7Model(dataValue?: DynamicValue) {
  return request.request(routes.SimS7MODELEDIT, request.httpMethods.POST, dataValue);
}
function getS7ModelList(inputValue?: DynamicValue) {
  return request.request(routes.SimS7MODELLIST, request.httpMethods.POST, inputValue);
}
function addS7Data(selectedValue?: DynamicValue) {
  return request.request(routes.SimS7MODELDATAADD, request.httpMethods.POST, selectedValue);
}
function delS7Data(rowValue?: DynamicValue) {
  return request.request(routes.SimS7MODELDATADEL, request.httpMethods.POST, rowValue);
}
function editS7Data(fieldValue?: DynamicValue) {
  return request.request(routes.SimS7MODELDATAEDIT, request.httpMethods.POST, fieldValue);
}
function getS7DataList(fieldValue?: DynamicValue) {
  return request.request(routes.SimS7MODELDATALIST, request.httpMethods.POST, fieldValue);
}
export { addS7Model };
export { delS7Model };
export { editS7Model };
export { getS7ModelList };
export { addS7Data };
export { delS7Data };
export { editS7Data };
export { getS7DataList };
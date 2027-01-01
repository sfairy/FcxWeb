// Recovered webpack module 1b23 from chunk-5ec96e96.
// Extracted shared module 1b23
import type { DynamicValue } from "@/types/dynamic";
import * as routes from "@/constants/Routes";
import * as request from "@/api/client";
function addrestfulModel(itemValue?: DynamicValue) {
  return request.request(routes.RESTFulMODELADD, request.httpMethods.POST, itemValue);
}
function delrestfulModel(fieldValue?: DynamicValue) {
  return request.request(routes.RESTFulMODELDEL, request.httpMethods.POST, fieldValue);
}
function editrestfulModel(dataValue?: DynamicValue) {
  return request.request(routes.RESTFulMODELEDIT, request.httpMethods.POST, dataValue);
}
function getrestfulModelList(inputValue?: DynamicValue) {
  return request.request(routes.RESTFulMODELLIST, request.httpMethods.POST, inputValue);
}
function addrestfulData(selectedValue?: DynamicValue) {
  return request.request(routes.RESTFulMODELDATAADD, request.httpMethods.POST, selectedValue);
}
function delrestfulData(rowValue?: DynamicValue) {
  return request.request(routes.RESTFulMODELDATADEL, request.httpMethods.POST, rowValue);
}
function editrestfulData(fieldValue?: DynamicValue) {
  return request.request(routes.RESTFulMODELDATAEDIT, request.httpMethods.POST, fieldValue);
}
function getrestfulDataList(fieldValue?: DynamicValue) {
  return request.request(routes.RESTFulMODELDATALIST, request.httpMethods.POST, fieldValue);
}
export { addrestfulModel };
export { delrestfulModel };
export { editrestfulModel };
export { getrestfulModelList };
export { addrestfulData };
export { delrestfulData };
export { editrestfulData };
export { getrestfulDataList };
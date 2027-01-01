// any-boundary: restored decompiled module surface
// Recovered webpack module 1b23 from chunk-5ec96e96.
// Extracted shared module 1b23
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/Request";
function addrestfulModel(itemValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.RESTFulMODELADD, request.httpMethods.POST, itemValue);
}
function delrestfulModel(fieldValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.RESTFulMODELDEL, request.httpMethods.POST, fieldValue);
}
function editrestfulModel(dataValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.RESTFulMODELEDIT, request.httpMethods.POST, dataValue);
}
function getrestfulModelList(inputValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.RESTFulMODELLIST, request.httpMethods.POST, inputValue);
}
function addrestfulData(selectedValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.RESTFulMODELDATAADD, request.httpMethods.POST, selectedValue);
}
function delrestfulData(rowValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.RESTFulMODELDATADEL, request.httpMethods.POST, rowValue);
}
function editrestfulData(fieldValueTertiary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.RESTFulMODELDATAEDIT, request.httpMethods.POST, fieldValueTertiary);
}
function getrestfulDataList(fieldValueQuinary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.RESTFulMODELDATALIST, request.httpMethods.POST, fieldValueQuinary);
}
export { addrestfulModel };
export { delrestfulModel };
export { editrestfulModel };
export { getrestfulModelList };
export { addrestfulData };
export { delrestfulData };
export { editrestfulData };
export { getrestfulDataList };
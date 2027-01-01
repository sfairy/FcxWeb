// any-boundary: restored decompiled module surface
// Recovered webpack module abcc from chunk-e8e26c4a.
// Extracted shared module abcc
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/Request";
function addStaticData(itemValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.ADDSTATICDATA, request.httpMethods.POST, itemValue);
}
function editStaticData(fieldValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.EDITSTATICDATA, request.httpMethods.POST, fieldValue);
}
function delStaticData(dataValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.DELSTATICDATA, request.httpMethods.POST, dataValue);
}
function getStaticDataList(inputValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.GETSTATICDATALIST, request.httpMethods.POST, inputValue);
}
export { addStaticData };
export { editStaticData };
export { delStaticData };
export { getStaticDataList };
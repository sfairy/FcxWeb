// any-boundary: restored decompiled module surface
// Recovered webpack module bb23 from chunk-5df0c647.
// Extracted shared module bb23
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/Request";
function addCustomData(itemValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.ADDCUSTOMDATA, request.httpMethods.POST, itemValue);
}
function editCustomData(fieldValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.EDITCUSTOMDATA, request.httpMethods.POST, fieldValue);
}
function delCustomData(dataValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.DELCUSTOMDATA, request.httpMethods.POST, dataValue);
}
function getCustomDataList(inputValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.GETCUSTOMDATA, request.httpMethods.POST, inputValue);
}
export { addCustomData };
export { editCustomData };
export { delCustomData };
export { getCustomDataList };
// Recovered webpack module abcc from chunk-e8e26c4a.
// Extracted shared module abcc
import type { DynamicValue } from "@/types/dynamic";
import * as routes from "@/constants/Routes";
import * as request from "@/api/client";
function addStaticData(itemValue?: DynamicValue) {
  return request.request(routes.ADDSTATICDATA, request.httpMethods.POST, itemValue);
}
function editStaticData(fieldValue?: DynamicValue) {
  return request.request(routes.EDITSTATICDATA, request.httpMethods.POST, fieldValue);
}
function delStaticData(dataValue?: DynamicValue) {
  return request.request(routes.DELSTATICDATA, request.httpMethods.POST, dataValue);
}
function getStaticDataList(inputValue?: DynamicValue) {
  return request.request(routes.GETSTATICDATALIST, request.httpMethods.POST, inputValue);
}
export { addStaticData };
export { editStaticData };
export { delStaticData };
export { getStaticDataList };
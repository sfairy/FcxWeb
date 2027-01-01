// Recovered webpack module bb23 from chunk-5df0c647.
// Extracted shared module bb23
import type { DynamicValue } from "@/types/dynamic";
import * as routes from "@/constants/Routes";
import * as request from "@/api/client";
function addCustomData(itemValue?: DynamicValue) {
  return request.request(routes.ADDCUSTOMDATA, request.httpMethods.POST, itemValue);
}
function editCustomData(fieldValue?: DynamicValue) {
  return request.request(routes.EDITCUSTOMDATA, request.httpMethods.POST, fieldValue);
}
function delCustomData(dataValue?: DynamicValue) {
  return request.request(routes.DELCUSTOMDATA, request.httpMethods.POST, dataValue);
}
function getCustomDataList(inputValue?: DynamicValue) {
  return request.request(routes.GETCUSTOMDATA, request.httpMethods.POST, inputValue);
}
export { addCustomData };
export { editCustomData };
export { delCustomData };
export { getCustomDataList };
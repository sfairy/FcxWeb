// Recovered webpack module 8851 from chunk-f5ca547c.
// Extracted shared module 8851
import type { DynamicValue } from "@/types/dynamic";
import * as routes from "@/constants/Routes";
import * as request from "@/api/client";
function addSystemDataTemplete(itemValue?: DynamicValue) {
  return request.request(routes.ADDTEMPLETEDATA, request.httpMethods.POST, itemValue);
}
function delSystemDataTemplete(fieldValue?: DynamicValue) {
  return request.request(routes.DELTEMPLETEDATA, request.httpMethods.POST, fieldValue);
}
function editSystemDataTemplete(dataValue?: DynamicValue) {
  return request.request(routes.EDITTEMPLETEDATA, request.httpMethods.POST, dataValue);
}
function getSystemDataTemplete() {
  return request.request(routes.TEMPLETEDATALIST, request.httpMethods.POST);
}
export { addSystemDataTemplete };
export { delSystemDataTemplete };
export { editSystemDataTemplete };
export { getSystemDataTemplete };
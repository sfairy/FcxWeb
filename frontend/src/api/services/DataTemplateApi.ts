// Recovered webpack module 8851 from chunk-f5ca547c.
// Extracted shared module 8851
import type { DynamicValue } from "@/types/dynamic";
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/Request";
function addSystemDataTemplete(itemValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.ADDTEMPLETEDATA, request.httpMethods.POST, itemValue);
}
function delSystemDataTemplete(fieldValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.DELTEMPLETEDATA, request.httpMethods.POST, fieldValue);
}
function editSystemDataTemplete(dataValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.EDITTEMPLETEDATA, request.httpMethods.POST, dataValue);
}
function getSystemDataTemplete(_extraArg1?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.TEMPLETEDATALIST, request.httpMethods.POST);
}
export { addSystemDataTemplete };
export { delSystemDataTemplete };
export { editSystemDataTemplete };
export { getSystemDataTemplete };
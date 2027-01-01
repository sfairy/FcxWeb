// any-boundary: restored decompiled module surface
// Recovered webpack module 8851 from chunk-f5ca547c.
// Extracted shared module 8851
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/Request";
function addSystemDataTemplete(itemValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.ADDTEMPLETEDATA, request.httpMethods.POST, itemValue);
}
function delSystemDataTemplete(fieldValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.DELTEMPLETEDATA, request.httpMethods.POST, fieldValue);
}
function editSystemDataTemplete(dataValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.EDITTEMPLETEDATA, request.httpMethods.POST, dataValue);
}
function getSystemDataTemplete(_extraArg1?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.TEMPLETEDATALIST, request.httpMethods.POST);
}
export { addSystemDataTemplete };
export { delSystemDataTemplete };
export { editSystemDataTemplete };
export { getSystemDataTemplete };
// any-boundary: restored decompiled module surface
// Recovered webpack module f64d from chunk-ecf3f2d0.
// Extracted shared module f64d
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/Request";
function getReportTemplete(itemValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.GETREPORTTEMPLETE, request.httpMethods.POST, itemValue, {
            timeout: 600000000
          });
}
function addReportTemplete(fieldValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.ADDREPORTTEMPLETE, request.httpMethods.POST, fieldValue, {
            timeout: 600000000
          });
}
function delReportTemplete(dataValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.DelREPORTTEMPLETE, request.httpMethods.POST, dataValue, {
            timeout: 600000000
          });
}
function editReportTemplete(inputValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.EDITREPORTTEMPLETE, request.httpMethods.POST, inputValue, {
            timeout: 600000000
          });
}
function saveReportTemplete(selectedValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.SAVEREPORTTEMPLETE, request.httpMethods.POST, selectedValue, {
            timeout: 600000000
          });
}
function handExport(rowValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.HANDEXPORT, request.httpMethods.POST, rowValue, {
            timeout: 600000000
          });
}
export { getReportTemplete };
export { addReportTemplete };
export { delReportTemplete };
export { editReportTemplete };
export { saveReportTemplete };
export { handExport };
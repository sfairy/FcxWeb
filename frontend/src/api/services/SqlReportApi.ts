// any-boundary: restored decompiled module surface
// Recovered webpack module 6878 from chunk-ecf3f2d0.
// Extracted shared module 6878
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/Request";
function getSQLReportTemplete(itemValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.GETSQLREPORTTEMPLETE, request.httpMethods.POST, itemValue, {
            timeout: 600000000
          });
}
function addSQLReportTemplete(fieldValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.ADDSQLREPORTTEMPLETE, request.httpMethods.POST, fieldValue, {
            timeout: 600000000
          });
}
function delSQLReportTemplete(dataValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.DelSQLREPORTTEMPLETE, request.httpMethods.POST, dataValue, {
            timeout: 600000000
          });
}
function editSQLReportTemplete(inputValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.EDITSQLREPORTTEMPLETE, request.httpMethods.POST, inputValue, {
            timeout: 600000000
          });
}
function exportSQLTemplate(selectedValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.EXPORTSQLREPORTTEMPLETE, request.httpMethods.POST, selectedValue, {
            timeout: 600000000
          });
}
function sqlcreateAndView(rowValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.VIEWSQLREPORTTEMPLETE, request.httpMethods.POST, rowValue, {
            timeout: 600000000
          });
}
export { getSQLReportTemplete };
export { addSQLReportTemplete };
export { delSQLReportTemplete };
export { editSQLReportTemplete };
export { exportSQLTemplate };
export { sqlcreateAndView };
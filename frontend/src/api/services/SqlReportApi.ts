// Recovered webpack module 6878 from chunk-ecf3f2d0.
// Extracted shared module 6878
import type { DynamicValue } from "@/types/dynamic";
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/Request";
function getSQLReportTemplete(itemValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.GETSQLREPORTTEMPLETE, request.httpMethods.POST, itemValue, {
    timeout: 600000000
  });
}
function addSQLReportTemplete(fieldValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.ADDSQLREPORTTEMPLETE, request.httpMethods.POST, fieldValue, {
    timeout: 600000000
  });
}
function delSQLReportTemplete(dataValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.DelSQLREPORTTEMPLETE, request.httpMethods.POST, dataValue, {
    timeout: 600000000
  });
}
function editSQLReportTemplete(inputValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.EDITSQLREPORTTEMPLETE, request.httpMethods.POST, inputValue, {
    timeout: 600000000
  });
}
function exportSQLTemplate(selectedValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.EXPORTSQLREPORTTEMPLETE, request.httpMethods.POST, selectedValue, {
    timeout: 600000000
  });
}
function sqlcreateAndView(rowValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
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
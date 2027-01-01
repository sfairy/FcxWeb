// Recovered webpack module f64d from chunk-ecf3f2d0.
// Extracted shared module f64d
import type { DynamicValue } from "@/types/dynamic";
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/Request";
function getReportTemplete(itemValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.GETREPORTTEMPLETE, request.httpMethods.POST, itemValue, {
    timeout: 600000000
  });
}
function addReportTemplete(fieldValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.ADDREPORTTEMPLETE, request.httpMethods.POST, fieldValue, {
    timeout: 600000000
  });
}
function delReportTemplete(dataValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.DelREPORTTEMPLETE, request.httpMethods.POST, dataValue, {
    timeout: 600000000
  });
}
function editReportTemplete(inputValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.EDITREPORTTEMPLETE, request.httpMethods.POST, inputValue, {
    timeout: 600000000
  });
}
function saveReportTemplete(selectedValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.SAVEREPORTTEMPLETE, request.httpMethods.POST, selectedValue, {
    timeout: 600000000
  });
}
function handExport(rowValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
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
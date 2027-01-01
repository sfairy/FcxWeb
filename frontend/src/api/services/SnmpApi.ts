// Recovered webpack module 52ae from chunk-e95054a0.
// Extracted shared module 52ae
import type { DynamicValue } from "@/types/dynamic";
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/Request";
function snmpmodeladd(itemValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.SNMPMODELADD, request.httpMethods.POST, itemValue);
}
function snmpmodelget(fieldValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.SNMPMODELSINGLE, request.httpMethods.POST, fieldValue);
}
function snmpmodeledit(dataValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.SNMPMODELEDIT, request.httpMethods.POST, dataValue);
}
function snmpmodelsavemib(inputValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.SAVEMIB, request.httpMethods.POST, inputValue, {
    timeout: 600000000
  });
}
function snmpmodellist(selectedValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.SNMPMODELLIST, request.httpMethods.POST, selectedValue);
}
function snmpmodeldel(rowValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.SNMPMODELDELETE, request.httpMethods.POST, rowValue);
}
function snmpmodelgetmibs(fieldValueTertiary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.GETMIBS, request.httpMethods.POST, fieldValueTertiary);
}
function snmpmodeldeletemibs(fieldValueQuinary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.DELETEMIBS, request.httpMethods.POST, fieldValueQuinary);
}
function modelDataEdit(fieldValueSeptenary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.MODELDATAEDIT, request.httpMethods.POST, fieldValueSeptenary);
}
function snmpmodelgetmibsSecondary(fieldValueNonary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.GETMIBS, request.httpMethods.POST, fieldValueNonary);
}
function snmpmodelgethistorymibs(fieldValueAuxiliary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.GETHistoryMIBS, request.httpMethods.POST, fieldValueAuxiliary);
}
export { snmpmodeladd };
export { snmpmodelget };
export { snmpmodeledit };
export { snmpmodelsavemib };
export { snmpmodellist };
export { snmpmodeldel };
export { snmpmodelgetmibs };
export { snmpmodeldeletemibs };
export { modelDataEdit };
export { snmpmodelgetmibsSecondary };
export { snmpmodelgethistorymibs };
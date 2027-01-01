// any-boundary: restored decompiled module surface
// Recovered webpack module 52ae from chunk-e95054a0.
// Extracted shared module 52ae
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/Request";
function snmpmodeladd(itemValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.SNMPMODELADD, request.httpMethods.POST, itemValue);
}
function snmpmodelget(fieldValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.SNMPMODELSINGLE, request.httpMethods.POST, fieldValue);
}
function snmpmodeledit(dataValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.SNMPMODELEDIT, request.httpMethods.POST, dataValue);
}
function snmpmodelsavemib(inputValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.SAVEMIB, request.httpMethods.POST, inputValue, {
            timeout: 600000000
          });
}
function snmpmodellist(selectedValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.SNMPMODELLIST, request.httpMethods.POST, selectedValue);
}
function snmpmodeldel(rowValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.SNMPMODELDELETE, request.httpMethods.POST, rowValue);
}
function snmpmodelgetmibs(fieldValueTertiary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.GETMIBS, request.httpMethods.POST, fieldValueTertiary);
}
function snmpmodeldeletemibs(fieldValueQuinary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.DELETEMIBS, request.httpMethods.POST, fieldValueQuinary);
}
function modelDataEdit(fieldValueSeptenary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.MODELDATAEDIT, request.httpMethods.POST, fieldValueSeptenary);
}
function snmpmodelgetmibsSecondary(fieldValueNonary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.GETMIBS, request.httpMethods.POST, fieldValueNonary);
}
function snmpmodelgethistorymibs(fieldValueAuxiliary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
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
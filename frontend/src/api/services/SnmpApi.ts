// Recovered webpack module 52ae from chunk-e95054a0.
// Extracted shared module 52ae
import type { DynamicValue } from "@/types/dynamic";
import * as routes from "@/constants/Routes";
import * as request from "@/api/client";
function snmpmodeladd(itemValue?: DynamicValue) {
  return request.request(routes.SNMPMODELADD, request.httpMethods.POST, itemValue);
}
function snmpmodelget(fieldValue?: DynamicValue) {
  return request.request(routes.SNMPMODELSINGLE, request.httpMethods.POST, fieldValue);
}
function snmpmodeledit(dataValue?: DynamicValue) {
  return request.request(routes.SNMPMODELEDIT, request.httpMethods.POST, dataValue);
}
function snmpmodelsavemib(inputValue?: DynamicValue) {
  return request.request(routes.SAVEMIB, request.httpMethods.POST, inputValue, {
    timeout: 600000000
  });
}
function snmpmodellist(selectedValue?: DynamicValue) {
  return request.request(routes.SNMPMODELLIST, request.httpMethods.POST, selectedValue);
}
function snmpmodeldel(rowValue?: DynamicValue) {
  return request.request(routes.SNMPMODELDELETE, request.httpMethods.POST, rowValue);
}
function snmpmodelgetmibs(fieldValue?: DynamicValue) {
  return request.request(routes.GETMIBS, request.httpMethods.POST, fieldValue);
}
function snmpmodeldeletemibs(fieldValue?: DynamicValue) {
  return request.request(routes.DELETEMIBS, request.httpMethods.POST, fieldValue);
}
function modelDataEdit(fieldValue?: DynamicValue) {
  return request.request(routes.MODELDATAEDIT, request.httpMethods.POST, fieldValue);
}
function snmpmodelgetmibsForDevice(fieldValue?: DynamicValue) {
  return request.request(routes.GETMIBS, request.httpMethods.POST, fieldValue);
}
function snmpmodelgethistorymibs(fieldValue?: DynamicValue) {
  return request.request(routes.GETHistoryMIBS, request.httpMethods.POST, fieldValue);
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
export { snmpmodelgetmibsForDevice };
export { snmpmodelgethistorymibs };
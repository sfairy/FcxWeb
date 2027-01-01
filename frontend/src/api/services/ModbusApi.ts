// Recovered webpack module 63c5 from chunk-ecf3f2d0.
// Extracted shared module 63c5
import type { DynamicValue } from "@/types/dynamic";
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/Request";
function comlist(_extraArg1?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.COMLIST, request.httpMethods.POST);
}
function modbusModelAdd(itemValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.MODBUSMODELADD, request.httpMethods.POST, itemValue);
}
function modbusModelList(fieldValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.MODBUSMODELLIST, request.httpMethods.POST, fieldValue);
}
function modbusModelDel(dataValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.MODBUSMODELDEL, request.httpMethods.POST, dataValue);
}
function modbusModelEdit(inputValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.MODBUSMODELEDIT, request.httpMethods.POST, inputValue);
}
function modbusModelRegisterGroupAdd(selectedValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.MODBUSMODELGROUPADD, request.httpMethods.POST, selectedValue);
}
function modbusModelRegisterGroupEdit(rowValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.MODBUSMODELGROUPEDIT, request.httpMethods.POST, rowValue);
}
function modbusModelRegisterGroupDel(fieldValueTertiary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.MODBUSMODELGROUPDEL, request.httpMethods.POST, fieldValueTertiary);
}
function modbusModelRegisterGroupList(fieldValueQuinary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.MODBUSMODELGROUPLIST, request.httpMethods.POST, fieldValueQuinary);
}
function modbusModelRegisterList(fieldValueSeptenary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.MODBUSMODELREGISTERADDRESSLIST, request.httpMethods.POST, fieldValueSeptenary);
}
function modbusModelRegisterEdit(fieldValueNonary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.MODBUSMODELREGISTERADDRESSEDIT, request.httpMethods.POST, fieldValueNonary);
}
function modbusModelRegisterAdd(fieldValueAuxiliary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.MODBUSMODELREGISTERADDRESSADD, request.httpMethods.POST, fieldValueAuxiliary);
}
function modbusModelRegisterDel(fieldValueBackup?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.MODBUSMODELREGISTERADDRESSDEL, request.httpMethods.POST, fieldValueBackup);
}
export { comlist };
export { modbusModelAdd };
export { modbusModelList };
export { modbusModelDel };
export { modbusModelEdit };
export { modbusModelRegisterGroupAdd };
export { modbusModelRegisterGroupEdit };
export { modbusModelRegisterGroupDel };
export { modbusModelRegisterGroupList };
export { modbusModelRegisterList };
export { modbusModelRegisterEdit };
export { modbusModelRegisterAdd };
export { modbusModelRegisterDel };
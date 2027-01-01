// any-boundary: restored decompiled module surface
// Recovered webpack module 63c5 from chunk-ecf3f2d0.
// Extracted shared module 63c5
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/Request";
function comlist(_extraArg1?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.COMLIST, request.httpMethods.POST);
}
function modbusModelAdd(itemValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.MODBUSMODELADD, request.httpMethods.POST, itemValue);
}
function modbusModelList(fieldValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.MODBUSMODELLIST, request.httpMethods.POST, fieldValue);
}
function modbusModelDel(dataValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.MODBUSMODELDEL, request.httpMethods.POST, dataValue);
}
function modbusModelEdit(inputValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.MODBUSMODELEDIT, request.httpMethods.POST, inputValue);
}
function modbusModelRegisterGroupAdd(selectedValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.MODBUSMODELGROUPADD, request.httpMethods.POST, selectedValue);
}
function modbusModelRegisterGroupEdit(rowValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.MODBUSMODELGROUPEDIT, request.httpMethods.POST, rowValue);
}
function modbusModelRegisterGroupDel(fieldValueTertiary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.MODBUSMODELGROUPDEL, request.httpMethods.POST, fieldValueTertiary);
}
function modbusModelRegisterGroupList(fieldValueQuinary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.MODBUSMODELGROUPLIST, request.httpMethods.POST, fieldValueQuinary);
}
function modbusModelRegisterList(fieldValueSeptenary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.MODBUSMODELREGISTERADDRESSLIST, request.httpMethods.POST, fieldValueSeptenary);
}
function modbusModelRegisterEdit(fieldValueNonary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.MODBUSMODELREGISTERADDRESSEDIT, request.httpMethods.POST, fieldValueNonary);
}
function modbusModelRegisterAdd(fieldValueAuxiliary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.MODBUSMODELREGISTERADDRESSADD, request.httpMethods.POST, fieldValueAuxiliary);
}
function modbusModelRegisterDel(fieldValueBackup?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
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
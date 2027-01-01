// Recovered webpack module 63c5 from chunk-ecf3f2d0.
// Extracted shared module 63c5
import type { DynamicValue } from "@/types/dynamic";
import * as routes from "@/constants/Routes";
import * as request from "@/api/client";
function comlist() {
  return request.request(routes.COMLIST, request.httpMethods.POST);
}
function modbusModelAdd(itemValue?: DynamicValue) {
  return request.request(routes.MODBUSMODELADD, request.httpMethods.POST, itemValue);
}
function modbusModelList(fieldValue?: DynamicValue) {
  return request.request(routes.MODBUSMODELLIST, request.httpMethods.POST, fieldValue);
}
function modbusModelDel(dataValue?: DynamicValue) {
  return request.request(routes.MODBUSMODELDEL, request.httpMethods.POST, dataValue);
}
function modbusModelEdit(inputValue?: DynamicValue) {
  return request.request(routes.MODBUSMODELEDIT, request.httpMethods.POST, inputValue);
}
function modbusModelRegisterGroupAdd(selectedValue?: DynamicValue) {
  return request.request(routes.MODBUSMODELGROUPADD, request.httpMethods.POST, selectedValue);
}
function modbusModelRegisterGroupEdit(rowValue?: DynamicValue) {
  return request.request(routes.MODBUSMODELGROUPEDIT, request.httpMethods.POST, rowValue);
}
function modbusModelRegisterGroupDel(fieldValue?: DynamicValue) {
  return request.request(routes.MODBUSMODELGROUPDEL, request.httpMethods.POST, fieldValue);
}
function modbusModelRegisterGroupList(fieldValue?: DynamicValue) {
  return request.request(routes.MODBUSMODELGROUPLIST, request.httpMethods.POST, fieldValue);
}
function modbusModelRegisterList(fieldValue?: DynamicValue) {
  return request.request(routes.MODBUSMODELREGISTERADDRESSLIST, request.httpMethods.POST, fieldValue);
}
function modbusModelRegisterEdit(fieldValue?: DynamicValue) {
  return request.request(routes.MODBUSMODELREGISTERADDRESSEDIT, request.httpMethods.POST, fieldValue);
}
function modbusModelRegisterAdd(fieldValue?: DynamicValue) {
  return request.request(routes.MODBUSMODELREGISTERADDRESSADD, request.httpMethods.POST, fieldValue);
}
function modbusModelRegisterDel(fieldValue?: DynamicValue) {
  return request.request(routes.MODBUSMODELREGISTERADDRESSDEL, request.httpMethods.POST, fieldValue);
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
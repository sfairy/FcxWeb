// any-boundary: restored decompiled module surface
// Recovered webpack module 684f from chunk-5b3be599.
// Extracted shared module 684f
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/Request";
function addVirtualDeviceModel(itemValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.VIRTUALDEVICEMODELADD, request.httpMethods.POST, itemValue);
}
function delVirtualDeviceModel(fieldValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.VIRTUALDEVICEMODELDEL, request.httpMethods.POST, fieldValue);
}
function editVirtualDeviceModel(dataValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.VIRTUALDEVICEMODELEDIT, request.httpMethods.POST, dataValue);
}
function getVirtualDeviceModelList(inputValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.VIRTUALDEVICEMODELLIST, request.httpMethods.POST, inputValue);
}
function addVirtualDeviceData(selectedValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.VIRTUALDEVICEMODELDATAADD, request.httpMethods.POST, selectedValue);
}
function delVirtualDeviceData(rowValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.VIRTUALDEVICEMODELDATADEL, request.httpMethods.POST, rowValue);
}
function editVirtualDeviceData(fieldValueTertiary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.VIRTUALDEVICEMODELDATAEDIT, request.httpMethods.POST, fieldValueTertiary);
}
function getVirtualDeviceDataList(fieldValueQuinary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.VIRTUALDEVICEMODELDATALIST, request.httpMethods.POST, fieldValueQuinary);
}
export { addVirtualDeviceModel };
export { delVirtualDeviceModel };
export { editVirtualDeviceModel };
export { getVirtualDeviceModelList };
export { addVirtualDeviceData };
export { delVirtualDeviceData };
export { editVirtualDeviceData };
export { getVirtualDeviceDataList };
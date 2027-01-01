// Recovered webpack module 684f from chunk-5b3be599.
// Extracted shared module 684f
import type { DynamicValue } from "@/types/dynamic";
import * as routes from "@/constants/Routes";
import * as request from "@/api/client";
function addVirtualDeviceModel(itemValue?: DynamicValue) {
  return request.request(routes.VIRTUALDEVICEMODELADD, request.httpMethods.POST, itemValue);
}
function delVirtualDeviceModel(fieldValue?: DynamicValue) {
  return request.request(routes.VIRTUALDEVICEMODELDEL, request.httpMethods.POST, fieldValue);
}
function editVirtualDeviceModel(dataValue?: DynamicValue) {
  return request.request(routes.VIRTUALDEVICEMODELEDIT, request.httpMethods.POST, dataValue);
}
function getVirtualDeviceModelList(inputValue?: DynamicValue) {
  return request.request(routes.VIRTUALDEVICEMODELLIST, request.httpMethods.POST, inputValue);
}
function addVirtualDeviceData(selectedValue?: DynamicValue) {
  return request.request(routes.VIRTUALDEVICEMODELDATAADD, request.httpMethods.POST, selectedValue);
}
function delVirtualDeviceData(rowValue?: DynamicValue) {
  return request.request(routes.VIRTUALDEVICEMODELDATADEL, request.httpMethods.POST, rowValue);
}
function editVirtualDeviceData(fieldValue?: DynamicValue) {
  return request.request(routes.VIRTUALDEVICEMODELDATAEDIT, request.httpMethods.POST, fieldValue);
}
function getVirtualDeviceDataList(fieldValue?: DynamicValue) {
  return request.request(routes.VIRTUALDEVICEMODELDATALIST, request.httpMethods.POST, fieldValue);
}
export { addVirtualDeviceModel };
export { delVirtualDeviceModel };
export { editVirtualDeviceModel };
export { getVirtualDeviceModelList };
export { addVirtualDeviceData };
export { delVirtualDeviceData };
export { editVirtualDeviceData };
export { getVirtualDeviceDataList };
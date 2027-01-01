// Recovered webpack module 684f from chunk-5b3be599.
// Extracted shared module 684f
import type { DynamicValue } from "@/types/dynamic";
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/Request";
function addVirtualDeviceModel(itemValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.VIRTUALDEVICEMODELADD, request.httpMethods.POST, itemValue);
}
function delVirtualDeviceModel(fieldValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.VIRTUALDEVICEMODELDEL, request.httpMethods.POST, fieldValue);
}
function editVirtualDeviceModel(dataValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.VIRTUALDEVICEMODELEDIT, request.httpMethods.POST, dataValue);
}
function getVirtualDeviceModelList(inputValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.VIRTUALDEVICEMODELLIST, request.httpMethods.POST, inputValue);
}
function addVirtualDeviceData(selectedValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.VIRTUALDEVICEMODELDATAADD, request.httpMethods.POST, selectedValue);
}
function delVirtualDeviceData(rowValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.VIRTUALDEVICEMODELDATADEL, request.httpMethods.POST, rowValue);
}
function editVirtualDeviceData(fieldValueTertiary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.VIRTUALDEVICEMODELDATAEDIT, request.httpMethods.POST, fieldValueTertiary);
}
function getVirtualDeviceDataList(fieldValueQuinary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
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
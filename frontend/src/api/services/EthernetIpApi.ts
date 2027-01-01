// Recovered webpack module 2751 from chunk-ae9c44ec.
// Extracted shared module 2751
import type { DynamicValue } from "@/types/dynamic";
import * as request from "@/api/client";
import * as routes from "@/constants/Routes";
var handleAction: DynamicValue = function (fieldValue) {
    return request.request(routes.ETHERNETIP_MODEL_ADD, request.httpMethods.POST, fieldValue);
  },
  getEthernetIPModelList = function (itemValue?: DynamicValue) {
    return request.request(routes.ETHERNETIP_MODEL_LIST, request.httpMethods.POST, itemValue);
  },
  delEthernetIPModel = function (fieldValue) {
    return request.request(routes.ETHERNETIP_MODEL_DEL, request.httpMethods.POST, fieldValue);
  },
  editEthernetIPModel = function (fieldValue?: DynamicValue) {
    return request.request(routes.ETHERNETIP_MODEL_EDIT, request.httpMethods.POST, fieldValue);
  },
  addEthernetIPData = function (entryValue?: DynamicValue) {
    return request.request(routes.ETHERNETIP_DATA_ADD, request.httpMethods.POST, entryValue);
  },
  delEthernetIPData = function (dataValue?: DynamicValue) {
    return request.request(routes.ETHERNETIP_DATA_DEL, request.httpMethods.POST, dataValue);
  },
  editEthernetIPData = function (optionValue?: DynamicValue) {
    return request.request(routes.ETHERNETIP_DATA_EDIT, request.httpMethods.POST, optionValue);
  },
  getEthernetIPDataList = function (inputValue?: DynamicValue) {
    return request.request(routes.ETHERNETIP_DATA_LIST, request.httpMethods.POST, inputValue);
  };
export { handleAction as addEthernetIPModel };
export { getEthernetIPModelList as getEthernetIPModelList };
export { delEthernetIPModel as delEthernetIPModel };
export { editEthernetIPModel as editEthernetIPModel };
export { addEthernetIPData as addEthernetIPData };
export { delEthernetIPData as delEthernetIPData };
export { editEthernetIPData as editEthernetIPData };
export { getEthernetIPDataList as getEthernetIPDataList };
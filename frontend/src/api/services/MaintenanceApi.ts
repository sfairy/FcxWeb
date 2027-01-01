// Recovered webpack module 8a21 from chunk-6b2ec940.
// Extracted shared module 8a21
import type { DynamicValue } from "@/types/dynamic";
import * as routes from "@/constants/Routes";
import * as request from "@/api/client";
var optionsRecord: DynamicValue = {
  options: function () {
    return request.request(routes.MAINTENANCEOPTIONS, request.httpMethods.POST);
  },
  stats: function () {
    return request.request(routes.MAINTENANCESTATS, request.httpMethods.POST);
  },
  planList: function (fieldValue?: DynamicValue) {
    return request.request(routes.MAINTENANCEPLANLIST, request.httpMethods.POST, fieldValue);
  },
  planAdd: function (itemValue?: DynamicValue) {
    return request.request(routes.MAINTENANCEPLANADD, request.httpMethods.POST, itemValue);
  },
  planEdit: function (fieldValue?: DynamicValue) {
    return request.request(routes.MAINTENANCEPLANEDIT, request.httpMethods.POST, fieldValue);
  },
  planDelete: function (fieldValue?: DynamicValue) {
    return request.request(routes.MAINTENANCEPLANDELETE, request.httpMethods.POST, fieldValue);
  },
  repairList: function (entryValue?: DynamicValue) {
    return request.request(routes.MAINTENANCEREPAIRLIST, request.httpMethods.POST, entryValue);
  },
  repairAdd: function (dataValue?: DynamicValue) {
    return request.request(routes.MAINTENANCEREPAIRADD, request.httpMethods.POST, dataValue);
  },
  repairDelete: function (optionValue?: DynamicValue) {
    return request.request(routes.MAINTENANCEREPAIRDELETE, request.httpMethods.POST, optionValue);
  },
  repairCreateOrder: function (inputValue?: DynamicValue) {
    return request.request(routes.MAINTENANCEREPAIRCREATEORDER, request.httpMethods.POST, inputValue);
  },
  workOrderList: function (resultValue?: DynamicValue) {
    return request.request(routes.MAINTENANCEWORKORDERLIST, request.httpMethods.POST, resultValue);
  },
  workOrderEdit: function (selectedValue?: DynamicValue) {
    return request.request(routes.MAINTENANCEWORKORDEREDIT, request.httpMethods.POST, selectedValue);
  },
  workOrderDelete: function (cellValue?: DynamicValue) {
    return request.request(routes.MAINTENANCEWORKORDERDELETE, request.httpMethods.POST, cellValue);
  },
  myWorkOrderList: function (rowValue?: DynamicValue) {
    return request.request(routes.MAINTENANCEMYWORKORDERLIST, request.httpMethods.POST, rowValue);
  },
  myWorkOrderEdit: function (payloadValue?: DynamicValue) {
    return request.request(routes.MAINTENANCEMYWORKORDEREDIT, request.httpMethods.POST, payloadValue);
  },
  archiveList: function (fieldValue?: DynamicValue) {
    return request.request(routes.MAINTENANCEARCHIVELIST, request.httpMethods.POST, fieldValue);
  },
  archiveAdd: function (fieldValue?: DynamicValue) {
    return request.request(routes.MAINTENANCEARCHIVEADD, request.httpMethods.POST, fieldValue);
  },
  archiveEdit: function (fieldValue?: DynamicValue) {
    return request.request(routes.MAINTENANCEARCHIVEEDIT, request.httpMethods.POST, fieldValue);
  },
  archiveDelete: function (fieldValue?: DynamicValue) {
    return request.request(routes.MAINTENANCEARCHIVEDELETE, request.httpMethods.POST, fieldValue);
  }
};
export { optionsRecord as actiona };
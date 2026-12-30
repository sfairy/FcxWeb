// Recovered webpack module 8a21 from chunk-6b2ec940.
// Extracted shared module 8a21
import * as routes from "@/constants/routes";
import * as request2 from "@/api/services/request";
var optionsRecord = {
  options: function () {
    return request2.request(routes.MAINTENANCEOPTIONS, request2.httpMethods.POST);
  },
  stats: function () {
    return request2.request(routes.MAINTENANCESTATS, request2.httpMethods.POST);
  },
  planList: function (value) {
    return request2.request(routes.MAINTENANCEPLANLIST, request2.httpMethods.POST, value);
  },
  planAdd: function (itemValue) {
    return request2.request(routes.MAINTENANCEPLANADD, request2.httpMethods.POST, itemValue);
  },
  planEdit: function (currentValue) {
    return request2.request(routes.MAINTENANCEPLANEDIT, request2.httpMethods.POST, currentValue);
  },
  planDelete: function (fieldValue) {
    return request2.request(routes.MAINTENANCEPLANDELETE, request2.httpMethods.POST, fieldValue);
  },
  repairList: function (entryValue) {
    return request2.request(routes.MAINTENANCEREPAIRLIST, request2.httpMethods.POST, entryValue);
  },
  repairAdd: function (dataValue) {
    return request2.request(routes.MAINTENANCEREPAIRADD, request2.httpMethods.POST, dataValue);
  },
  repairDelete: function (optionValue) {
    return request2.request(routes.MAINTENANCEREPAIRDELETE, request2.httpMethods.POST, optionValue);
  },
  repairCreateOrder: function (inputValue) {
    return request2.request(routes.MAINTENANCEREPAIRCREATEORDER, request2.httpMethods.POST, inputValue);
  },
  workOrderList: function (resultValue) {
    return request2.request(routes.MAINTENANCEWORKORDERLIST, request2.httpMethods.POST, resultValue);
  },
  workOrderEdit: function (selectedValue) {
    return request2.request(routes.MAINTENANCEWORKORDEREDIT, request2.httpMethods.POST, selectedValue);
  },
  workOrderDelete: function (cellValue) {
    return request2.request(routes.MAINTENANCEWORKORDERDELETE, request2.httpMethods.POST, cellValue);
  },
  myWorkOrderList: function (rowValue) {
    return request2.request(routes.MAINTENANCEMYWORKORDERLIST, request2.httpMethods.POST, rowValue);
  },
  myWorkOrderEdit: function (payloadValue) {
    return request2.request(routes.MAINTENANCEMYWORKORDEREDIT, request2.httpMethods.POST, payloadValue);
  },
  archiveList: function (valueA) {
    return request2.request(routes.MAINTENANCEARCHIVELIST, request2.httpMethods.POST, valueA);
  },
  archiveAdd: function (valueB) {
    return request2.request(routes.MAINTENANCEARCHIVEADD, request2.httpMethods.POST, valueB);
  },
  archiveEdit: function (valueC) {
    return request2.request(routes.MAINTENANCEARCHIVEEDIT, request2.httpMethods.POST, valueC);
  },
  archiveDelete: function (valueD) {
    return request2.request(routes.MAINTENANCEARCHIVEDELETE, request2.httpMethods.POST, valueD);
  }
};
export { optionsRecord as actiona };
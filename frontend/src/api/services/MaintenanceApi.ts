// any-boundary: restored decompiled module surface
// Recovered webpack module 8a21 from chunk-6b2ec940.
// Extracted shared module 8a21
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/Request";
var  optionsRecord: any = {
  options: function(_extraArg1?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    return request.request(routes.MAINTENANCEOPTIONS, request.httpMethods.POST);
  },
  stats: function(_extraArg1?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    return request.request(routes.MAINTENANCESTATS, request.httpMethods.POST);
  },
  planList: function(fieldValueSecondary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    return request.request(routes.MAINTENANCEPLANLIST, request.httpMethods.POST, fieldValueSecondary);
  },
  planAdd: function(itemValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    return request.request(routes.MAINTENANCEPLANADD, request.httpMethods.POST, itemValue);
  },
  planEdit: function(currentValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    return request.request(routes.MAINTENANCEPLANEDIT, request.httpMethods.POST, currentValue);
  },
  planDelete: function(fieldValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    return request.request(routes.MAINTENANCEPLANDELETE, request.httpMethods.POST, fieldValue);
  },
  repairList: function(entryValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    return request.request(routes.MAINTENANCEREPAIRLIST, request.httpMethods.POST, entryValue);
  },
  repairAdd: function(dataValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    return request.request(routes.MAINTENANCEREPAIRADD, request.httpMethods.POST, dataValue);
  },
  repairDelete: function(optionValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    return request.request(routes.MAINTENANCEREPAIRDELETE, request.httpMethods.POST, optionValue);
  },
  repairCreateOrder: function(inputValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    return request.request(routes.MAINTENANCEREPAIRCREATEORDER, request.httpMethods.POST, inputValue);
  },
  workOrderList: function(resultValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    return request.request(routes.MAINTENANCEWORKORDERLIST, request.httpMethods.POST, resultValue);
  },
  workOrderEdit: function(selectedValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    return request.request(routes.MAINTENANCEWORKORDEREDIT, request.httpMethods.POST, selectedValue);
  },
  workOrderDelete: function(cellValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    return request.request(routes.MAINTENANCEWORKORDERDELETE, request.httpMethods.POST, cellValue);
  },
  myWorkOrderList: function(rowValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    return request.request(routes.MAINTENANCEMYWORKORDERLIST, request.httpMethods.POST, rowValue);
  },
  myWorkOrderEdit: function(payloadValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    return request.request(routes.MAINTENANCEMYWORKORDEREDIT, request.httpMethods.POST, payloadValue);
  },
  archiveList: function(fieldValueTertiary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    return request.request(routes.MAINTENANCEARCHIVELIST, request.httpMethods.POST, fieldValueTertiary);
  },
  archiveAdd: function(fieldValueQuaternary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    return request.request(routes.MAINTENANCEARCHIVEADD, request.httpMethods.POST, fieldValueQuaternary);
  },
  archiveEdit: function(fieldValueQuinary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    return request.request(routes.MAINTENANCEARCHIVEEDIT, request.httpMethods.POST, fieldValueQuinary);
  },
  archiveDelete: function(fieldValueSenary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    return request.request(routes.MAINTENANCEARCHIVEDELETE, request.httpMethods.POST, fieldValueSenary);
  }
};
export { optionsRecord as actiona };
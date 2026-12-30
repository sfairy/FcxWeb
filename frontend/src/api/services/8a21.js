// Recovered webpack module 8a21 from chunk-6b2ec940.
// Extracted shared module 8a21
import * as module_10 from "@/constants/routes";
import * as module_11 from "@/api/services/b775";
var record12 = {
  options: function () {
    return module_11.g(module_10.MAINTENANCEOPTIONS, module_11.b.POST);
  },
  stats: function () {
    return module_11.g(module_10.MAINTENANCESTATS, module_11.b.POST);
  },
  planList: function (param19) {
    return module_11.g(module_10.MAINTENANCEPLANLIST, module_11.b.POST, param19);
  },
  planAdd: function (param21) {
    return module_11.g(module_10.MAINTENANCEPLANADD, module_11.b.POST, param21);
  },
  planEdit: function (param23) {
    return module_11.g(module_10.MAINTENANCEPLANEDIT, module_11.b.POST, param23);
  },
  planDelete: function (param25) {
    return module_11.g(module_10.MAINTENANCEPLANDELETE, module_11.b.POST, param25);
  },
  repairList: function (param27) {
    return module_11.g(module_10.MAINTENANCEREPAIRLIST, module_11.b.POST, param27);
  },
  repairAdd: function (param29) {
    return module_11.g(module_10.MAINTENANCEREPAIRADD, module_11.b.POST, param29);
  },
  repairDelete: function (param31) {
    return module_11.g(module_10.MAINTENANCEREPAIRDELETE, module_11.b.POST, param31);
  },
  repairCreateOrder: function (param33) {
    return module_11.g(module_10.MAINTENANCEREPAIRCREATEORDER, module_11.b.POST, param33);
  },
  workOrderList: function (param35) {
    return module_11.g(module_10.MAINTENANCEWORKORDERLIST, module_11.b.POST, param35);
  },
  workOrderEdit: function (param37) {
    return module_11.g(module_10.MAINTENANCEWORKORDEREDIT, module_11.b.POST, param37);
  },
  workOrderDelete: function (param39) {
    return module_11.g(module_10.MAINTENANCEWORKORDERDELETE, module_11.b.POST, param39);
  },
  myWorkOrderList: function (param41) {
    return module_11.g(module_10.MAINTENANCEMYWORKORDERLIST, module_11.b.POST, param41);
  },
  myWorkOrderEdit: function (param43) {
    return module_11.g(module_10.MAINTENANCEMYWORKORDEREDIT, module_11.b.POST, param43);
  },
  archiveList: function (param45) {
    return module_11.g(module_10.MAINTENANCEARCHIVELIST, module_11.b.POST, param45);
  },
  archiveAdd: function (param47) {
    return module_11.g(module_10.MAINTENANCEARCHIVEADD, module_11.b.POST, param47);
  },
  archiveEdit: function (param49) {
    return module_11.g(module_10.MAINTENANCEARCHIVEEDIT, module_11.b.POST, param49);
  },
  archiveDelete: function (param51) {
    return module_11.g(module_10.MAINTENANCEARCHIVEDELETE, module_11.b.POST, param51);
  }
};
export { record12 as a };

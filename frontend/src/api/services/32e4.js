// Recovered webpack module 32e4 from chunk-1ce8e6ca.
// Extracted shared module 32e4
import * as module_16 from "@/constants/routes";
import * as module_17 from "@/api/services/b775";
var handler18 = function () {
    return module_17.g(module_16.DATARECIPELIST, module_17.b.POST);
  },
  handler19 = function (param67) {
    return module_17.g(module_16.DATARECIPECREATE, module_17.b.POST, {
      definition: param67
    });
  },
  handler20 = function (param69, param70) {
    return module_17.g(module_16.DATARECIPESAVE, module_17.b.POST, {
      recipeUuid: param69,
      definition: param70
    });
  },
  handler21 = function (param73) {
    return module_17.g(module_16.DATARECIPEPUBLISH, module_17.b.POST, {
      recipeUuid: param73
    });
  },
  handler22 = function (param75, param76) {
    return module_17.g(module_16.DATARECIPEEXECUTE, module_17.b.POST, {
      recipeUuid: param75,
      batchNo: param76
    });
  },
  handler23 = function (param79) {
    return module_17.g(module_16.DATARECIPEEXECUTIONS, module_17.b.POST, {
      recipeUuid: param79
    });
  },
  handler24 = function () {
    return module_17.g(module_16.DATARECIPECURRENTRUNTIMEGET, module_17.b.POST, {});
  },
  handler25 = function (param81, param82, param83) {
    return module_17.g(module_16.DATARECIPECURRENTRUNTIMESET, module_17.b.POST, {
      recipeUuids: param81,
      recipeNames: param82,
      batchNo: param83
    });
  },
  handler26 = function (param87) {
    return module_17.g(module_16.DATARECIPEDELETE, module_17.b.POST, {
      recipeUuid: param87
    });
  },
  handler27 = function (param89) {
    return module_17.g(module_16.DATARECIPEVERSIONS, module_17.b.POST, {
      recipeUuid: param89
    });
  },
  handler28 = function (param91, param92) {
    return module_17.g(module_16.DATARECIPEROLLBACK, module_17.b.POST, {
      recipeUuid: param91,
      versionUuid: param92
    });
  },
  handler29 = function (param95, param96) {
    return module_17.g(module_16.DATARECIPEGETEXECUTION, module_17.b.POST, {
      recipeUuid: param95,
      executionUuid: param96
    });
  },
  handler30 = function () {
    return module_17.g(module_16.DATARECIPETEMPLATE, module_17.b.POST, {}, {
      responseType: "blob"
    });
  },
  handler31 = function (param99) {
    var instance100 = new FormData();
    return instance100.append("file", param99), module_17.g(module_16.DATARECIPEIMPORT, module_17.b.POST, instance100, {
      headers: {
        "Content-Type": "multipart/form-data"
      }
    });
  },
  handler32 = function (param103, param104) {
    return module_17.g(module_16.DATARECIPEEXPORT, module_17.b.POST, {
      recipeUuid: param103,
      versionUuid: param104
    }, {
      responseType: "blob"
    });
  },
  handler33 = function (param107, param108, param109, param110) {
    return module_17.g(module_16.DATARECIPEAPPROVE, module_17.b.POST, {
      recipeUuid: param107,
      versionUuid: param108,
      decision: param109,
      comment: param110
    });
  },
  handler34 = function (param115) {
    return module_17.g(module_16.DATARECIPEAPPROVALS, module_17.b.POST, {
      recipeUuid: param115
    });
  },
  handler35 = function () {
    return module_17.g(module_16.DATARECIPEVERIFYCHAIN, module_17.b.POST, {});
  },
  handler36 = function (param117, param118, param119, param120) {
    return module_17.g(module_16.DATARECIPESCHEDULECREATE, module_17.b.POST, {
      recipeUuid: param117,
      cronExpression: param118,
      scheduleName: param119,
      batchNo: param120
    });
  },
  handler37 = function (param125, param126, param127, param128, param129) {
    return module_17.g(module_16.DATARECIPESCHEDULEUPDATE, module_17.b.POST, {
      scheduleUuid: param125,
      cronExpression: param126,
      scheduleName: param127,
      batchNo: param128,
      enabled: param129
    });
  },
  handler38 = function (param135) {
    return module_17.g(module_16.DATARECIPESCHEDULES, module_17.b.POST, {
      recipeUuid: param135
    });
  },
  handler39 = function (param137) {
    return module_17.g(module_16.DATARECIPESCHEDULEDELETE, module_17.b.POST, {
      scheduleUuid: param137
    });
  };
export { handler18 as o };
export { handler19 as b };
export { handler20 as s };
export { handler21 as q };
export { handler22 as g };
export { handler23 as m };
export { handler24 as i };
export { handler25 as t };
export { handler26 as d };
export { handler27 as n };
export { handler28 as r };
export { handler29 as j };
export { handler30 as f };
export { handler31 as k };
export { handler32 as h };
export { handler33 as a };
export { handler34 as l };
export { handler35 as v };
export { handler36 as c };
export { handler37 as u };
export { handler38 as p };
export { handler39 as e };

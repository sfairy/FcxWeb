// Recovered webpack module 32e4 from chunk-1ce8e6ca.
// Extracted shared module 32e4
import type { DynamicValue } from "@/types/dynamic";
import * as routes from "@/constants/Routes";
import * as request from "@/api/client";
var handleAction: DynamicValue = function (_extraArg1?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.DATARECIPELIST, request.httpMethods.POST);
  },
  handleActionSecondary: DynamicValue = function (fieldValueSecondary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.DATARECIPECREATE, request.httpMethods.POST, {
      definition: fieldValueSecondary
    });
  },
  handleActionTertiary: DynamicValue = function (itemValue?: DynamicValue, currentFieldValue?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.DATARECIPESAVE, request.httpMethods.POST, {
      recipeUuid: itemValue,
      definition: currentFieldValue
    });
  },
  handleActionQuaternary: DynamicValue = function (fieldValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.DATARECIPEPUBLISH, request.httpMethods.POST, {
      recipeUuid: fieldValue
    });
  },
  handleActionQuinary: DynamicValue = function (entryValue?: DynamicValue, dataValue?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.DATARECIPEEXECUTE, request.httpMethods.POST, {
      recipeUuid: entryValue,
      batchNo: dataValue
    });
  },
  handleActionSenary: DynamicValue = function (optionValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.DATARECIPEEXECUTIONS, request.httpMethods.POST, {
      recipeUuid: optionValue
    });
  },
  handleActionSeptenary: DynamicValue = function (_extraArg1?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.DATARECIPECURRENTRUNTIMEGET, request.httpMethods.POST, {});
  },
  handleActionOctonary: DynamicValue = function (inputValue?: DynamicValue, resultValue?: DynamicValue, selectedValue?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.DATARECIPECURRENTRUNTIMESET, request.httpMethods.POST, {
      recipeUuids: inputValue,
      recipeNames: resultValue,
      batchNo: selectedValue
    });
  },
  handleActionNonary: DynamicValue = function (cellValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.DATARECIPEDELETE, request.httpMethods.POST, {
      recipeUuid: cellValue
    });
  },
  handleActionDenary: DynamicValue = function (rowValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.DATARECIPEVERSIONS, request.httpMethods.POST, {
      recipeUuid: rowValue
    });
  },
  handleActionAuxiliary: DynamicValue = function (payloadValue?: DynamicValue, fieldValueTertiary?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.DATARECIPEROLLBACK, request.httpMethods.POST, {
      recipeUuid: payloadValue,
      versionUuid: fieldValueTertiary
    });
  },
  handleActionAlternate: DynamicValue = function (fieldValueQuaternary?: DynamicValue, fieldValueQuinary?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.DATARECIPEGETEXECUTION, request.httpMethods.POST, {
      recipeUuid: fieldValueQuaternary,
      executionUuid: fieldValueQuinary
    });
  },
  handleActionBackup: DynamicValue = function (_extraArg1?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.DATARECIPETEMPLATE, request.httpMethods.POST, {}, {
      responseType: "blob"
    });
  },
  handleActionCached: DynamicValue = function (fieldValueSenary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    var formData: DynamicValue = new FormData();
    return formData.append("file", fieldValueSenary), request.request(routes.DATARECIPEIMPORT, request.httpMethods.POST, formData, {
      headers: {
        "Content-Type": "multipart/form-data"
      }
    });
  },
  handleActionCandidate: DynamicValue = function (fieldValueSeptenary?: DynamicValue, fieldValueOctonary?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.DATARECIPEEXPORT, request.httpMethods.POST, {
      recipeUuid: fieldValueSeptenary,
      versionUuid: fieldValueOctonary
    }, {
      responseType: "blob"
    });
  },
  handleActionCaptured: DynamicValue = function (fieldValueNonary?: DynamicValue, fieldValueDenary?: DynamicValue, fieldValueAuxiliary?: DynamicValue, fieldValueAlternate?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.DATARECIPEAPPROVE, request.httpMethods.POST, {
      recipeUuid: fieldValueNonary,
      versionUuid: fieldValueDenary,
      decision: fieldValueAuxiliary,
      comment: fieldValueAlternate
    });
  },
  handleActionCombined: DynamicValue = function (fieldValueBackup?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.DATARECIPEAPPROVALS, request.httpMethods.POST, {
      recipeUuid: fieldValueBackup
    });
  },
  handleActionCompact: DynamicValue = function (_extraArg1?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.DATARECIPEVERIFYCHAIN, request.httpMethods.POST, {});
  },
  handleActionComputed: DynamicValue = function (fieldValueCached?: DynamicValue, fieldValueCandidate?: DynamicValue, fieldValueCaptured?: DynamicValue, fieldValueCombined?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.DATARECIPESCHEDULECREATE, request.httpMethods.POST, {
      recipeUuid: fieldValueCached,
      cronExpression: fieldValueCandidate,
      scheduleName: fieldValueCaptured,
      batchNo: fieldValueCombined
    });
  },
  handleActionContextual: DynamicValue = function (fieldValueCompact?: DynamicValue, fieldValueComputed?: DynamicValue, fieldValueContextual?: DynamicValue, fieldValueCurrent?: DynamicValue, fieldValueDerived?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.DATARECIPESCHEDULEUPDATE, request.httpMethods.POST, {
      scheduleUuid: fieldValueCompact,
      cronExpression: fieldValueComputed,
      scheduleName: fieldValueContextual,
      batchNo: fieldValueCurrent,
      enabled: fieldValueDerived
    });
  },
  handleActionCurrent: DynamicValue = function (fieldValueDetailed?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.DATARECIPESCHEDULES, request.httpMethods.POST, {
      recipeUuid: fieldValueDetailed
    });
  },
  handleActionDerived: DynamicValue = function (fieldValueEffective?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.DATARECIPESCHEDULEDELETE, request.httpMethods.POST, {
      scheduleUuid: fieldValueEffective
    });
  };
export { handleAction as dataRecipeList };
export { handleActionSecondary as dataRecipeCreate };
export { handleActionTertiary as dataRecipeSave };
export { handleActionQuaternary as dataRecipePublish };
export { handleActionQuinary as dataRecipeExecute };
export { handleActionSenary as dataRecipeExecutions };
export { handleActionSeptenary as dataRecipeCurrentRuntimeGet };
export { handleActionOctonary as dataRecipeCurrentRuntimeSet };
export { handleActionNonary as dataRecipeDelete };
export { handleActionDenary as dataRecipeVersions };
export { handleActionAuxiliary as dataRecipeRollback };
export { handleActionAlternate as dataRecipeGetExecution };
export { handleActionBackup as dataRecipeTemplate };
export { handleActionCached as dataRecipeImport };
export { handleActionCandidate as dataRecipeExport };
export { handleActionCaptured as dataRecipeApprove };
export { handleActionCombined as dataRecipeApprovals };
export { handleActionCompact as dataRecipeVerifyChain };
export { handleActionComputed as dataRecipeScheduleCreate };
export { handleActionContextual as dataRecipeScheduleUpdate };
export { handleActionCurrent as dataRecipeSchedules };
export { handleActionDerived as dataRecipeScheduleDelete };
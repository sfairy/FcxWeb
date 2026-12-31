// Recovered webpack module 32e4 from chunk-1ce8e6ca.
// Extracted shared module 32e4
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/Request";
var handleAction = function () {
    return request.request(routes.DATARECIPELIST, request.httpMethods.POST);
  },
  handleActionSecondary = function (fieldValueSecondary) {
    return request.request(routes.DATARECIPECREATE, request.httpMethods.POST, {
      definition: fieldValueSecondary
    });
  },
  handleActionTertiary = function (itemValue, currentValue) {
    return request.request(routes.DATARECIPESAVE, request.httpMethods.POST, {
      recipeUuid: itemValue,
      definition: currentValue
    });
  },
  handleActionQuaternary = function (fieldValue) {
    return request.request(routes.DATARECIPEPUBLISH, request.httpMethods.POST, {
      recipeUuid: fieldValue
    });
  },
  handleActionQuinary = function (entryValue, dataValue) {
    return request.request(routes.DATARECIPEEXECUTE, request.httpMethods.POST, {
      recipeUuid: entryValue,
      batchNo: dataValue
    });
  },
  handleActionSenary = function (optionValue) {
    return request.request(routes.DATARECIPEEXECUTIONS, request.httpMethods.POST, {
      recipeUuid: optionValue
    });
  },
  handleActionSeptenary = function () {
    return request.request(routes.DATARECIPECURRENTRUNTIMEGET, request.httpMethods.POST, {});
  },
  handleActionOctonary = function (inputValue, resultValue, selectedValue) {
    return request.request(routes.DATARECIPECURRENTRUNTIMESET, request.httpMethods.POST, {
      recipeUuids: inputValue,
      recipeNames: resultValue,
      batchNo: selectedValue
    });
  },
  handleActionNonary = function (cellValue) {
    return request.request(routes.DATARECIPEDELETE, request.httpMethods.POST, {
      recipeUuid: cellValue
    });
  },
  handleActionDenary = function (rowValue) {
    return request.request(routes.DATARECIPEVERSIONS, request.httpMethods.POST, {
      recipeUuid: rowValue
    });
  },
  handleActionAuxiliary = function (payloadValue, fieldValueTertiary) {
    return request.request(routes.DATARECIPEROLLBACK, request.httpMethods.POST, {
      recipeUuid: payloadValue,
      versionUuid: fieldValueTertiary
    });
  },
  handleActionAlternate = function (fieldValueQuaternary, fieldValueQuinary) {
    return request.request(routes.DATARECIPEGETEXECUTION, request.httpMethods.POST, {
      recipeUuid: fieldValueQuaternary,
      executionUuid: fieldValueQuinary
    });
  },
  handleActionBackup = function () {
    return request.request(routes.DATARECIPETEMPLATE, request.httpMethods.POST, {}, {
      responseType: "blob"
    });
  },
  handleActionCached = function (fieldValueSenary) {
    var formData = new FormData();
    return formData.append("file", fieldValueSenary), request.request(routes.DATARECIPEIMPORT, request.httpMethods.POST, formData, {
      headers: {
        "Content-Type": "multipart/form-data"
      }
    });
  },
  handleActionCandidate = function (fieldValueSeptenary, fieldValueOctonary) {
    return request.request(routes.DATARECIPEEXPORT, request.httpMethods.POST, {
      recipeUuid: fieldValueSeptenary,
      versionUuid: fieldValueOctonary
    }, {
      responseType: "blob"
    });
  },
  handleActionCaptured = function (fieldValueNonary, fieldValueDenary, fieldValueAuxiliary, fieldValueAlternate) {
    return request.request(routes.DATARECIPEAPPROVE, request.httpMethods.POST, {
      recipeUuid: fieldValueNonary,
      versionUuid: fieldValueDenary,
      decision: fieldValueAuxiliary,
      comment: fieldValueAlternate
    });
  },
  handleActionCombined = function (fieldValueBackup) {
    return request.request(routes.DATARECIPEAPPROVALS, request.httpMethods.POST, {
      recipeUuid: fieldValueBackup
    });
  },
  handleActionCompact = function () {
    return request.request(routes.DATARECIPEVERIFYCHAIN, request.httpMethods.POST, {});
  },
  handleActionComputed = function (fieldValueCached, fieldValueCandidate, fieldValueCaptured, fieldValueCombined) {
    return request.request(routes.DATARECIPESCHEDULECREATE, request.httpMethods.POST, {
      recipeUuid: fieldValueCached,
      cronExpression: fieldValueCandidate,
      scheduleName: fieldValueCaptured,
      batchNo: fieldValueCombined
    });
  },
  handleActionContextual = function (fieldValueCompact, fieldValueComputed, fieldValueContextual, fieldValueCurrent, fieldValueDerived) {
    return request.request(routes.DATARECIPESCHEDULEUPDATE, request.httpMethods.POST, {
      scheduleUuid: fieldValueCompact,
      cronExpression: fieldValueComputed,
      scheduleName: fieldValueContextual,
      batchNo: fieldValueCurrent,
      enabled: fieldValueDerived
    });
  },
  handleActionCurrent = function (fieldValueDetailed) {
    return request.request(routes.DATARECIPESCHEDULES, request.httpMethods.POST, {
      recipeUuid: fieldValueDetailed
    });
  },
  handleActionDerived = function (fieldValueEffective) {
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
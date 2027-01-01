// any-boundary: restored decompiled module surface
// Recovered webpack module 32e4 from chunk-1ce8e6ca.
// Extracted shared module 32e4
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/Request";
var  handleAction: any = function(_extraArg1?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    return request.request(routes.DATARECIPELIST, request.httpMethods.POST);
  }, 
  handleActionSecondary: any = function(fieldValueSecondary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    return request.request(routes.DATARECIPECREATE, request.httpMethods.POST, {
      definition: fieldValueSecondary
    });
  }, 
  handleActionTertiary: any = function(itemValue?: any, currentValue?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    return request.request(routes.DATARECIPESAVE, request.httpMethods.POST, {
      recipeUuid: itemValue,
      definition: currentValue
    });
  }, 
  handleActionQuaternary: any = function(fieldValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    return request.request(routes.DATARECIPEPUBLISH, request.httpMethods.POST, {
      recipeUuid: fieldValue
    });
  }, 
  handleActionQuinary: any = function(entryValue?: any, dataValue?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    return request.request(routes.DATARECIPEEXECUTE, request.httpMethods.POST, {
      recipeUuid: entryValue,
      batchNo: dataValue
    });
  }, 
  handleActionSenary: any = function(optionValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    return request.request(routes.DATARECIPEEXECUTIONS, request.httpMethods.POST, {
      recipeUuid: optionValue
    });
  }, 
  handleActionSeptenary: any = function(_extraArg1?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    return request.request(routes.DATARECIPECURRENTRUNTIMEGET, request.httpMethods.POST, {});
  }, 
  handleActionOctonary: any = function(inputValue?: any, resultValue?: any, selectedValue?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    return request.request(routes.DATARECIPECURRENTRUNTIMESET, request.httpMethods.POST, {
      recipeUuids: inputValue,
      recipeNames: resultValue,
      batchNo: selectedValue
    });
  }, 
  handleActionNonary: any = function(cellValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    return request.request(routes.DATARECIPEDELETE, request.httpMethods.POST, {
      recipeUuid: cellValue
    });
  }, 
  handleActionDenary: any = function(rowValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    return request.request(routes.DATARECIPEVERSIONS, request.httpMethods.POST, {
      recipeUuid: rowValue
    });
  }, 
  handleActionAuxiliary: any = function(payloadValue?: any, fieldValueTertiary?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    return request.request(routes.DATARECIPEROLLBACK, request.httpMethods.POST, {
      recipeUuid: payloadValue,
      versionUuid: fieldValueTertiary
    });
  }, 
  handleActionAlternate: any = function(fieldValueQuaternary?: any, fieldValueQuinary?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    return request.request(routes.DATARECIPEGETEXECUTION, request.httpMethods.POST, {
      recipeUuid: fieldValueQuaternary,
      executionUuid: fieldValueQuinary
    });
  }, 
  handleActionBackup: any = function(_extraArg1?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    return request.request(routes.DATARECIPETEMPLATE, request.httpMethods.POST, {}, {
      responseType: "blob"
    });
  }, 
  handleActionCached: any = function(fieldValueSenary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    var formData: any = new FormData();
    return formData.append("file", fieldValueSenary), request.request(routes.DATARECIPEIMPORT, request.httpMethods.POST, formData, {
      headers: {
        "Content-Type": "multipart/form-data"
      }
    });
  }, 
  handleActionCandidate: any = function(fieldValueSeptenary?: any, fieldValueOctonary?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    return request.request(routes.DATARECIPEEXPORT, request.httpMethods.POST, {
      recipeUuid: fieldValueSeptenary,
      versionUuid: fieldValueOctonary
    }, {
      responseType: "blob"
    });
  }, 
  handleActionCaptured: any = function(fieldValueNonary?: any, fieldValueDenary?: any, fieldValueAuxiliary?: any, fieldValueAlternate?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    return request.request(routes.DATARECIPEAPPROVE, request.httpMethods.POST, {
      recipeUuid: fieldValueNonary,
      versionUuid: fieldValueDenary,
      decision: fieldValueAuxiliary,
      comment: fieldValueAlternate
    });
  }, 
  handleActionCombined: any = function(fieldValueBackup?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    return request.request(routes.DATARECIPEAPPROVALS, request.httpMethods.POST, {
      recipeUuid: fieldValueBackup
    });
  }, 
  handleActionCompact: any = function(_extraArg1?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    return request.request(routes.DATARECIPEVERIFYCHAIN, request.httpMethods.POST, {});
  }, 
  handleActionComputed: any = function(fieldValueCached?: any, fieldValueCandidate?: any, fieldValueCaptured?: any, fieldValueCombined?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    return request.request(routes.DATARECIPESCHEDULECREATE, request.httpMethods.POST, {
      recipeUuid: fieldValueCached,
      cronExpression: fieldValueCandidate,
      scheduleName: fieldValueCaptured,
      batchNo: fieldValueCombined
    });
  }, 
  handleActionContextual: any = function(fieldValueCompact?: any, fieldValueComputed?: any, fieldValueContextual?: any, fieldValueCurrent?: any, fieldValueDerived?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    return request.request(routes.DATARECIPESCHEDULEUPDATE, request.httpMethods.POST, {
      scheduleUuid: fieldValueCompact,
      cronExpression: fieldValueComputed,
      scheduleName: fieldValueContextual,
      batchNo: fieldValueCurrent,
      enabled: fieldValueDerived
    });
  }, 
  handleActionCurrent: any = function(fieldValueDetailed?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    return request.request(routes.DATARECIPESCHEDULES, request.httpMethods.POST, {
      recipeUuid: fieldValueDetailed
    });
  }, 
  handleActionDerived: any = function(fieldValueEffective?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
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
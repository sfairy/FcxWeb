// Recovered webpack module 32e4 from chunk-1ce8e6ca.
// Extracted shared module 32e4
import type { DynamicValue } from "@/types/dynamic";
import * as routes from "@/constants/Routes";
import * as request from "@/api/client";
var handleAction: DynamicValue = function () {
    return request.request(routes.DATARECIPELIST, request.httpMethods.POST);
  },
  dataRecipeCreate = function (fieldValue) {
    return request.request(routes.DATARECIPECREATE, request.httpMethods.POST, {
      definition: fieldValue
    });
  },
  dataRecipeSave = function (itemValue?: DynamicValue, fieldValue) {
    return request.request(routes.DATARECIPESAVE, request.httpMethods.POST, {
      recipeUuid: itemValue,
      definition: fieldValue
    });
  },
  dataRecipePublish = function (fieldValue?: DynamicValue) {
    return request.request(routes.DATARECIPEPUBLISH, request.httpMethods.POST, {
      recipeUuid: fieldValue
    });
  },
  dataRecipeExecute = function (entryValue?: DynamicValue, dataValue?: DynamicValue) {
    return request.request(routes.DATARECIPEEXECUTE, request.httpMethods.POST, {
      recipeUuid: entryValue,
      batchNo: dataValue
    });
  },
  dataRecipeExecutions = function (optionValue?: DynamicValue) {
    return request.request(routes.DATARECIPEEXECUTIONS, request.httpMethods.POST, {
      recipeUuid: optionValue
    });
  },
  dataRecipeCurrentRuntimeGet = function () {
    return request.request(routes.DATARECIPECURRENTRUNTIMEGET, request.httpMethods.POST, {});
  },
  dataRecipeCurrentRuntimeSet = function (inputValue?: DynamicValue, resultValue?: DynamicValue, selectedValue?: DynamicValue) {
    return request.request(routes.DATARECIPECURRENTRUNTIMESET, request.httpMethods.POST, {
      recipeUuids: inputValue,
      recipeNames: resultValue,
      batchNo: selectedValue
    });
  },
  dataRecipeDelete = function (cellValue?: DynamicValue) {
    return request.request(routes.DATARECIPEDELETE, request.httpMethods.POST, {
      recipeUuid: cellValue
    });
  },
  dataRecipeVersions = function (rowValue?: DynamicValue) {
    return request.request(routes.DATARECIPEVERSIONS, request.httpMethods.POST, {
      recipeUuid: rowValue
    });
  },
  dataRecipeRollback = function (payloadValue?: DynamicValue, fieldValue) {
    return request.request(routes.DATARECIPEROLLBACK, request.httpMethods.POST, {
      recipeUuid: payloadValue,
      versionUuid: fieldValue
    });
  },
  dataRecipeGetExecution = function (fieldValue, fieldValue2) {
    return request.request(routes.DATARECIPEGETEXECUTION, request.httpMethods.POST, {
      recipeUuid: fieldValue,
      executionUuid: fieldValue2
    });
  },
  dataRecipeTemplate = function () {
    return request.request(routes.DATARECIPETEMPLATE, request.httpMethods.POST, {}, {
      responseType: "blob"
    });
  },
  dataRecipeImport = function (fieldValue) {
    var formData: DynamicValue = new FormData();
    return formData.append("file", fieldValue), request.request(routes.DATARECIPEIMPORT, request.httpMethods.POST, formData, {
      headers: {
        "Content-Type": "multipart/form-data"
      }
    });
  },
  dataRecipeExport = function (fieldValue, fieldValue2) {
    return request.request(routes.DATARECIPEEXPORT, request.httpMethods.POST, {
      recipeUuid: fieldValue,
      versionUuid: fieldValue2
    }, {
      responseType: "blob"
    });
  },
  dataRecipeApprove = function (fieldValue, fieldValue2, fieldValue3, fieldValue4) {
    return request.request(routes.DATARECIPEAPPROVE, request.httpMethods.POST, {
      recipeUuid: fieldValue,
      versionUuid: fieldValue2,
      decision: fieldValue3,
      comment: fieldValue4
    });
  },
  dataRecipeApprovals = function (fieldValue) {
    return request.request(routes.DATARECIPEAPPROVALS, request.httpMethods.POST, {
      recipeUuid: fieldValue
    });
  },
  dataRecipeVerifyChain = function () {
    return request.request(routes.DATARECIPEVERIFYCHAIN, request.httpMethods.POST, {});
  },
  dataRecipeScheduleCreate = function (fieldValue, fieldValue2, fieldValue3, fieldValue4) {
    return request.request(routes.DATARECIPESCHEDULECREATE, request.httpMethods.POST, {
      recipeUuid: fieldValue,
      cronExpression: fieldValue2,
      scheduleName: fieldValue3,
      batchNo: fieldValue4
    });
  },
  dataRecipeScheduleUpdate = function (fieldValue, fieldValue2, fieldValue3, fieldValue4, fieldValue5) {
    return request.request(routes.DATARECIPESCHEDULEUPDATE, request.httpMethods.POST, {
      scheduleUuid: fieldValue,
      cronExpression: fieldValue2,
      scheduleName: fieldValue3,
      batchNo: fieldValue4,
      enabled: fieldValue5
    });
  },
  dataRecipeSchedules = function (fieldValue) {
    return request.request(routes.DATARECIPESCHEDULES, request.httpMethods.POST, {
      recipeUuid: fieldValue
    });
  },
  dataRecipeScheduleDelete = function (fieldValue) {
    return request.request(routes.DATARECIPESCHEDULEDELETE, request.httpMethods.POST, {
      scheduleUuid: fieldValue
    });
  };
export { handleAction as dataRecipeList };
export { dataRecipeCreate as dataRecipeCreate };
export { dataRecipeSave as dataRecipeSave };
export { dataRecipePublish as dataRecipePublish };
export { dataRecipeExecute as dataRecipeExecute };
export { dataRecipeExecutions as dataRecipeExecutions };
export { dataRecipeCurrentRuntimeGet as dataRecipeCurrentRuntimeGet };
export { dataRecipeCurrentRuntimeSet as dataRecipeCurrentRuntimeSet };
export { dataRecipeDelete as dataRecipeDelete };
export { dataRecipeVersions as dataRecipeVersions };
export { dataRecipeRollback as dataRecipeRollback };
export { dataRecipeGetExecution as dataRecipeGetExecution };
export { dataRecipeTemplate as dataRecipeTemplate };
export { dataRecipeImport as dataRecipeImport };
export { dataRecipeExport as dataRecipeExport };
export { dataRecipeApprove as dataRecipeApprove };
export { dataRecipeApprovals as dataRecipeApprovals };
export { dataRecipeVerifyChain as dataRecipeVerifyChain };
export { dataRecipeScheduleCreate as dataRecipeScheduleCreate };
export { dataRecipeScheduleUpdate as dataRecipeScheduleUpdate };
export { dataRecipeSchedules as dataRecipeSchedules };
export { dataRecipeScheduleDelete as dataRecipeScheduleDelete };
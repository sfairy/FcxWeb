// Recovered webpack module 32e4 from chunk-1ce8e6ca.
// Extracted shared module 32e4
import type { DynamicValue } from "@/types/dynamic";
import * as routes from "@/constants/Routes";
import * as request from "@/api/client";
var handleAction: DynamicValue = function () {
    return request.request(routes.DATARECIPELIST, request.httpMethods.POST);
  },
  dataRecipeCreate: DynamicValue = function (fieldValue?: DynamicValue) {
    return request.request(routes.DATARECIPECREATE, request.httpMethods.POST, {
      definition: fieldValue
    });
  },
  dataRecipeSave: DynamicValue = function (itemValue?: DynamicValue, fieldValue?: DynamicValue) {
    return request.request(routes.DATARECIPESAVE, request.httpMethods.POST, {
      recipeUuid: itemValue,
      definition: fieldValue
    });
  },
  dataRecipePublish: DynamicValue = function (fieldValue?: DynamicValue) {
    return request.request(routes.DATARECIPEPUBLISH, request.httpMethods.POST, {
      recipeUuid: fieldValue
    });
  },
  dataRecipeExecute: DynamicValue = function (entryValue?: DynamicValue, dataValue?: DynamicValue) {
    return request.request(routes.DATARECIPEEXECUTE, request.httpMethods.POST, {
      recipeUuid: entryValue,
      batchNo: dataValue
    });
  },
  dataRecipeExecutions: DynamicValue = function (optionValue?: DynamicValue) {
    return request.request(routes.DATARECIPEEXECUTIONS, request.httpMethods.POST, {
      recipeUuid: optionValue
    });
  },
  dataRecipeCurrentRuntimeGet: DynamicValue = function () {
    return request.request(routes.DATARECIPECURRENTRUNTIMEGET, request.httpMethods.POST, {});
  },
  dataRecipeCurrentRuntimeSet: DynamicValue = function (inputValue?: DynamicValue, resultValue?: DynamicValue, selectedValue?: DynamicValue) {
    return request.request(routes.DATARECIPECURRENTRUNTIMESET, request.httpMethods.POST, {
      recipeUuids: inputValue,
      recipeNames: resultValue,
      batchNo: selectedValue
    });
  },
  dataRecipeDelete: DynamicValue = function (cellValue?: DynamicValue) {
    return request.request(routes.DATARECIPEDELETE, request.httpMethods.POST, {
      recipeUuid: cellValue
    });
  },
  dataRecipeVersions: DynamicValue = function (rowValue?: DynamicValue) {
    return request.request(routes.DATARECIPEVERSIONS, request.httpMethods.POST, {
      recipeUuid: rowValue
    });
  },
  dataRecipeRollback: DynamicValue = function (payloadValue?: DynamicValue, fieldValue?: DynamicValue) {
    return request.request(routes.DATARECIPEROLLBACK, request.httpMethods.POST, {
      recipeUuid: payloadValue,
      versionUuid: fieldValue
    });
  },
  dataRecipeGetExecution: DynamicValue = function (fieldValue?: DynamicValue, fieldValue2?: DynamicValue) {
    return request.request(routes.DATARECIPEGETEXECUTION, request.httpMethods.POST, {
      recipeUuid: fieldValue,
      executionUuid: fieldValue2
    });
  },
  dataRecipeTemplate: DynamicValue = function () {
    return request.request(routes.DATARECIPETEMPLATE, request.httpMethods.POST, {}, {
      responseType: "blob"
    });
  },
  dataRecipeImport: DynamicValue = function (fieldValue?: DynamicValue) {
    var formData: DynamicValue = new FormData();
    return formData.append("file", fieldValue), request.request(routes.DATARECIPEIMPORT, request.httpMethods.POST, formData, {
      headers: {
        "Content-Type": "multipart/form-data"
      }
    });
  },
  dataRecipeExport: DynamicValue = function (fieldValue?: DynamicValue, fieldValue2?: DynamicValue) {
    return request.request(routes.DATARECIPEEXPORT, request.httpMethods.POST, {
      recipeUuid: fieldValue,
      versionUuid: fieldValue2
    }, {
      responseType: "blob"
    });
  },
  dataRecipeApprove: DynamicValue = function (fieldValue?: DynamicValue, fieldValue2?: DynamicValue, fieldValue3?: DynamicValue, fieldValue4?: DynamicValue) {
    return request.request(routes.DATARECIPEAPPROVE, request.httpMethods.POST, {
      recipeUuid: fieldValue,
      versionUuid: fieldValue2,
      decision: fieldValue3,
      comment: fieldValue4
    });
  },
  dataRecipeApprovals: DynamicValue = function (fieldValue?: DynamicValue) {
    return request.request(routes.DATARECIPEAPPROVALS, request.httpMethods.POST, {
      recipeUuid: fieldValue
    });
  },
  dataRecipeVerifyChain: DynamicValue = function () {
    return request.request(routes.DATARECIPEVERIFYCHAIN, request.httpMethods.POST, {});
  },
  dataRecipeScheduleCreate: DynamicValue = function (fieldValue?: DynamicValue, fieldValue2?: DynamicValue, fieldValue3?: DynamicValue, fieldValue4?: DynamicValue) {
    return request.request(routes.DATARECIPESCHEDULECREATE, request.httpMethods.POST, {
      recipeUuid: fieldValue,
      cronExpression: fieldValue2,
      scheduleName: fieldValue3,
      batchNo: fieldValue4
    });
  },
  dataRecipeScheduleUpdate: DynamicValue = function (fieldValue?: DynamicValue, fieldValue2?: DynamicValue, fieldValue3?: DynamicValue, fieldValue4?: DynamicValue, fieldValue5?: DynamicValue) {
    return request.request(routes.DATARECIPESCHEDULEUPDATE, request.httpMethods.POST, {
      scheduleUuid: fieldValue,
      cronExpression: fieldValue2,
      scheduleName: fieldValue3,
      batchNo: fieldValue4,
      enabled: fieldValue5
    });
  },
  dataRecipeSchedules: DynamicValue = function (fieldValue?: DynamicValue) {
    return request.request(routes.DATARECIPESCHEDULES, request.httpMethods.POST, {
      recipeUuid: fieldValue
    });
  },
  dataRecipeScheduleDelete: DynamicValue = function (fieldValue?: DynamicValue) {
    return request.request(routes.DATARECIPESCHEDULEDELETE, request.httpMethods.POST, {
      scheduleUuid: fieldValue
    });
  };
export { handleAction as dataRecipeList };
export { dataRecipeCreate };
export { dataRecipeSave };
export { dataRecipePublish };
export { dataRecipeExecute };
export { dataRecipeExecutions };
export { dataRecipeCurrentRuntimeGet };
export { dataRecipeCurrentRuntimeSet };
export { dataRecipeDelete };
export { dataRecipeVersions };
export { dataRecipeRollback };
export { dataRecipeGetExecution };
export { dataRecipeTemplate };
export { dataRecipeImport };
export { dataRecipeExport };
export { dataRecipeApprove };
export { dataRecipeApprovals };
export { dataRecipeVerifyChain };
export { dataRecipeScheduleCreate };
export { dataRecipeScheduleUpdate };
export { dataRecipeSchedules };
export { dataRecipeScheduleDelete };
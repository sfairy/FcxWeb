// Recovered webpack module 32e4 from chunk-1ce8e6ca.
// Extracted shared module 32e4
import * as routes from "@/constants/routes";
import * as request2 from "@/api/services/request";
var handleAction = function () {
    return request2.request(routes.DATARECIPELIST, request2.httpMethods.POST);
  },
  handleAction2 = function (value) {
    return request2.request(routes.DATARECIPECREATE, request2.httpMethods.POST, {
      definition: value
    });
  },
  handleAction3 = function (itemValue, currentValue) {
    return request2.request(routes.DATARECIPESAVE, request2.httpMethods.POST, {
      recipeUuid: itemValue,
      definition: currentValue
    });
  },
  handleAction4 = function (fieldValue) {
    return request2.request(routes.DATARECIPEPUBLISH, request2.httpMethods.POST, {
      recipeUuid: fieldValue
    });
  },
  handleAction5 = function (entryValue, dataValue) {
    return request2.request(routes.DATARECIPEEXECUTE, request2.httpMethods.POST, {
      recipeUuid: entryValue,
      batchNo: dataValue
    });
  },
  handleAction6 = function (optionValue) {
    return request2.request(routes.DATARECIPEEXECUTIONS, request2.httpMethods.POST, {
      recipeUuid: optionValue
    });
  },
  handleAction7 = function () {
    return request2.request(routes.DATARECIPECURRENTRUNTIMEGET, request2.httpMethods.POST, {});
  },
  handleAction8 = function (inputValue, resultValue, selectedValue) {
    return request2.request(routes.DATARECIPECURRENTRUNTIMESET, request2.httpMethods.POST, {
      recipeUuids: inputValue,
      recipeNames: resultValue,
      batchNo: selectedValue
    });
  },
  handleAction9 = function (cellValue) {
    return request2.request(routes.DATARECIPEDELETE, request2.httpMethods.POST, {
      recipeUuid: cellValue
    });
  },
  handleAction10 = function (rowValue) {
    return request2.request(routes.DATARECIPEVERSIONS, request2.httpMethods.POST, {
      recipeUuid: rowValue
    });
  },
  handleAction11 = function (payloadValue, valueA) {
    return request2.request(routes.DATARECIPEROLLBACK, request2.httpMethods.POST, {
      recipeUuid: payloadValue,
      versionUuid: valueA
    });
  },
  handleAction12 = function (valueB, valueC) {
    return request2.request(routes.DATARECIPEGETEXECUTION, request2.httpMethods.POST, {
      recipeUuid: valueB,
      executionUuid: valueC
    });
  },
  handleAction13 = function () {
    return request2.request(routes.DATARECIPETEMPLATE, request2.httpMethods.POST, {}, {
      responseType: "blob"
    });
  },
  handleAction14 = function (valueD) {
    var formData = new FormData();
    return formData.append("file", valueD), request2.request(routes.DATARECIPEIMPORT, request2.httpMethods.POST, formData, {
      headers: {
        "Content-Type": "multipart/form-data"
      }
    });
  },
  handleAction15 = function (valueE, valueF) {
    return request2.request(routes.DATARECIPEEXPORT, request2.httpMethods.POST, {
      recipeUuid: valueE,
      versionUuid: valueF
    }, {
      responseType: "blob"
    });
  },
  handleAction16 = function (valueG, valueH, valueJ, valueK) {
    return request2.request(routes.DATARECIPEAPPROVE, request2.httpMethods.POST, {
      recipeUuid: valueG,
      versionUuid: valueH,
      decision: valueJ,
      comment: valueK
    });
  },
  handleAction17 = function (valueL) {
    return request2.request(routes.DATARECIPEAPPROVALS, request2.httpMethods.POST, {
      recipeUuid: valueL
    });
  },
  handleAction18 = function () {
    return request2.request(routes.DATARECIPEVERIFYCHAIN, request2.httpMethods.POST, {});
  },
  handleAction19 = function (valueM, valueN, valueP, valueQ) {
    return request2.request(routes.DATARECIPESCHEDULECREATE, request2.httpMethods.POST, {
      recipeUuid: valueM,
      cronExpression: valueN,
      scheduleName: valueP,
      batchNo: valueQ
    });
  },
  handleAction20 = function (valueR, valueS, valueT, valueU, valueV) {
    return request2.request(routes.DATARECIPESCHEDULEUPDATE, request2.httpMethods.POST, {
      scheduleUuid: valueR,
      cronExpression: valueS,
      scheduleName: valueT,
      batchNo: valueU,
      enabled: valueV
    });
  },
  handleAction21 = function (valueW) {
    return request2.request(routes.DATARECIPESCHEDULES, request2.httpMethods.POST, {
      recipeUuid: valueW
    });
  },
  handleAction22 = function (valueX) {
    return request2.request(routes.DATARECIPESCHEDULEDELETE, request2.httpMethods.POST, {
      scheduleUuid: valueX
    });
  };
export { handleAction as dataRecipeList };
export { handleAction2 as dataRecipeCreate };
export { handleAction3 as dataRecipeSave };
export { handleAction4 as dataRecipePublish };
export { handleAction5 as dataRecipeExecute };
export { handleAction6 as dataRecipeExecutions };
export { handleAction7 as dataRecipeCurrentRuntimeGet };
export { handleAction8 as dataRecipeCurrentRuntimeSet };
export { handleAction9 as dataRecipeDelete };
export { handleAction10 as dataRecipeVersions };
export { handleAction11 as dataRecipeRollback };
export { handleAction12 as dataRecipeGetExecution };
export { handleAction13 as dataRecipeTemplate };
export { handleAction14 as dataRecipeImport };
export { handleAction15 as dataRecipeExport };
export { handleAction16 as dataRecipeApprove };
export { handleAction17 as dataRecipeApprovals };
export { handleAction18 as dataRecipeVerifyChain };
export { handleAction19 as dataRecipeScheduleCreate };
export { handleAction20 as dataRecipeScheduleUpdate };
export { handleAction21 as dataRecipeSchedules };
export { handleAction22 as dataRecipeScheduleDelete };
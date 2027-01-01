// any-boundary: extracted recipe schedule logic
import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import * as dataRecipeApi from "@/api/services/DataRecipeApi";
export function showSchedules(this: any, fieldValueOctonary?: any) {
      var componentInstanceCompact = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueCandidate(this: any) {
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateCached?: any) {
          for (;;) switch (iteratorStateCached.prev = iteratorStateCached.next) {
            case 0:
              return componentInstanceCompact.currentScheduleRecipe = fieldValueOctonary, componentInstanceCompact.scheduleVisible = true, iteratorStateCached.next = 4, componentInstanceCompact.refreshSchedules();
            case 4:
            case "end":
              return iteratorStateCached.stop();
          }
        }, resolveValueCandidate);
      }))();
}
export function refreshSchedules(this: any) {
      var componentInstanceComputed = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueCaptured(this: any) {
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateCandidate?: any) {
          for (;;) switch (iteratorStateCandidate.prev = iteratorStateCandidate.next) {
            case 0:
              if (componentInstanceComputed.currentScheduleRecipe) {
                iteratorStateCandidate.next = 2;
                break;
              }
              return iteratorStateCandidate.abrupt("return");
            case 2:
              return componentInstanceComputed.scheduleLoading = true, iteratorStateCandidate.prev = 3, iteratorStateCandidate.t1 = componentInstanceComputed, iteratorStateCandidate.next = 7, dataRecipeApi.dataRecipeSchedules(componentInstanceComputed.currentScheduleRecipe.uuid);
            case 7:
              if (iteratorStateCandidate.t2 = iteratorStateCandidate.sent, iteratorStateCandidate.t0 = iteratorStateCandidate.t1.ensureSuccess.call(iteratorStateCandidate.t1, iteratorStateCandidate.t2).data, iteratorStateCandidate.t0) {
                iteratorStateCandidate.next = 11;
                break;
              }
              iteratorStateCandidate.t0 = [];
            case 11:
              componentInstanceComputed.schedules = iteratorStateCandidate.t0;
              iteratorStateCandidate.next = 18;
              break;
            case 14:
              iteratorStateCandidate.prev = 14;
              iteratorStateCandidate.t3 = iteratorStateCandidate.catch(3);
              componentInstanceComputed.schedules = [];
              componentInstanceComputed.$message.error(iteratorStateCandidate.t3.message || componentInstanceComputed.$t("recipe.operationFailed"));
            case 18:
              return iteratorStateCandidate.prev = 18, componentInstanceComputed.scheduleLoading = false, iteratorStateCandidate.finish(18);
            case 21:
            case "end":
              return iteratorStateCandidate.stop();
          }
        }, resolveValueCaptured, null, [[3, 14, 18, 21]]);
      }))();
}
export function openScheduleCreate(this: any) {
      this.scheduleDraft = {
        name: "",
        cronExpression: "0 0 9 * * *",
        batchNo: ""
      };
      this.scheduleEditorVisible = true;
}
export function saveSchedule(this: any) {
      var componentInstanceContextual = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueCombined(this: any) {
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateCaptured?: any) {
          for (;;) switch (iteratorStateCaptured.prev = iteratorStateCaptured.next) {
            case 0:
              if (componentInstanceContextual.currentScheduleRecipe) {
                iteratorStateCaptured.next = 2;
                break;
              }
              return iteratorStateCaptured.abrupt("return");
            case 2:
              if (componentInstanceContextual.scheduleDraft.cronExpression) {
                iteratorStateCaptured.next = 5;
                break;
              }
              return componentInstanceContextual.$message.error(componentInstanceContextual.$t("recipe.cronRequired")), iteratorStateCaptured.abrupt("return");
            case 5:
              return componentInstanceContextual.scheduleSaving = true, iteratorStateCaptured.prev = 6, iteratorStateCaptured.t0 = componentInstanceContextual, iteratorStateCaptured.next = 10, dataRecipeApi.dataRecipeScheduleCreate(componentInstanceContextual.currentScheduleRecipe.uuid, componentInstanceContextual.scheduleDraft.cronExpression, componentInstanceContextual.scheduleDraft.name, componentInstanceContextual.scheduleDraft.batchNo);
            case 10:
              return iteratorStateCaptured.t1 = iteratorStateCaptured.sent, iteratorStateCaptured.t0.ensureSuccess.call(iteratorStateCaptured.t0, iteratorStateCaptured.t1), componentInstanceContextual.$message.success(componentInstanceContextual.$t("recipe.scheduleSaved")), componentInstanceContextual.scheduleEditorVisible = false, iteratorStateCaptured.next = 16, componentInstanceContextual.refreshSchedules();
            case 16:
              iteratorStateCaptured.next = 21;
              break;
            case 18:
              iteratorStateCaptured.prev = 18;
              iteratorStateCaptured.t2 = iteratorStateCaptured.catch(6);
              componentInstanceContextual.$message.error(iteratorStateCaptured.t2.message || componentInstanceContextual.$t("recipe.operationFailed"));
            case 21:
              return iteratorStateCaptured.prev = 21, componentInstanceContextual.scheduleSaving = false, iteratorStateCaptured.finish(21);
            case 24:
            case "end":
              return iteratorStateCaptured.stop();
          }
        }, resolveValueCombined, null, [[6, 18, 21, 24]]);
      }))();
}
export function toggleSchedule(this: any, recordItemQuinary?: any, fieldValueNonary?: any) {
      var componentInstanceCurrent = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueCompact(this: any) {
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateCombined?: any) {
          for (;;) switch (iteratorStateCombined.prev = iteratorStateCombined.next) {
            case 0:
              return iteratorStateCombined.prev = 0, iteratorStateCombined.t0 = componentInstanceCurrent, iteratorStateCombined.next = 4, dataRecipeApi.dataRecipeScheduleUpdate(recordItemQuinary.uuid, recordItemQuinary.cronExpression, recordItemQuinary.name, recordItemQuinary.batchNo, fieldValueNonary);
            case 4:
              return iteratorStateCombined.t1 = iteratorStateCombined.sent, iteratorStateCombined.t0.ensureSuccess.call(iteratorStateCombined.t0, iteratorStateCombined.t1), iteratorStateCombined.next = 8, componentInstanceCurrent.refreshSchedules();
            case 8:
              iteratorStateCombined.next = 13;
              break;
            case 10:
              iteratorStateCombined.prev = 10;
              iteratorStateCombined.t2 = iteratorStateCombined.catch(0);
              componentInstanceCurrent.$message.error(iteratorStateCombined.t2.message || componentInstanceCurrent.$t("recipe.operationFailed"));
            case 13:
            case "end":
              return iteratorStateCombined.stop();
          }
        }, resolveValueCompact, null, [[0, 10]]);
      }))();
}
export function removeSchedule(this: any, recordItemSenary?: any) {
      var componentInstanceDerived = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueComputed(this: any) {
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateCompact?: any) {
          for (;;) switch (iteratorStateCompact.prev = iteratorStateCompact.next) {
            case 0:
              return iteratorStateCompact.prev = 0, iteratorStateCompact.t0 = componentInstanceDerived, iteratorStateCompact.next = 4, dataRecipeApi.dataRecipeScheduleDelete(recordItemSenary.uuid);
            case 4:
              return iteratorStateCompact.t1 = iteratorStateCompact.sent, iteratorStateCompact.t0.ensureSuccess.call(iteratorStateCompact.t0, iteratorStateCompact.t1), componentInstanceDerived.$message.success(componentInstanceDerived.$t("recipe.scheduleDeleted")), iteratorStateCompact.next = 9, componentInstanceDerived.refreshSchedules();
            case 9:
              iteratorStateCompact.next = 14;
              break;
            case 11:
              iteratorStateCompact.prev = 11;
              iteratorStateCompact.t2 = iteratorStateCompact.catch(0);
              componentInstanceDerived.$message.error(iteratorStateCompact.t2.message || componentInstanceDerived.$t("recipe.operationFailed"));
            case 14:
            case "end":
              return iteratorStateCompact.stop();
          }
        }, resolveValueComputed, null, [[0, 11]]);
      }))();
}

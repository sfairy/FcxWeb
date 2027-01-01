import type { DynamicValue } from "@/types/dynamic";
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
import * as dataRecipeApi from "@/api/services/DataRecipeApi";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
export function showSchedules(this: DynamicValue, fieldValueOctonary?: DynamicValue) {
  var componentInstanceCompact = this;
  return runTask(getTaskRuntime().mark(function resolveValueCandidate(this: DynamicValue) {
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursorCached?: DynamicValue) {
      for (;;) switch (loopCursorCached.prev = loopCursorCached.next) {
        case 0:
          return componentInstanceCompact.currentScheduleRecipe = fieldValueOctonary, componentInstanceCompact.scheduleVisible = true, loopCursorCached.next = 4, componentInstanceCompact.refreshSchedules();
        case 4:
        case "end":
          return loopCursorCached.stop();
      }
    }, resolveValueCandidate);
  }))();
}
export function refreshSchedules(this: DynamicValue) {
  var componentInstanceComputed = this;
  return runTask(getTaskRuntime().mark(function resolveValueCaptured(this: DynamicValue) {
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursorCandidate?: DynamicValue) {
      for (;;) switch (loopCursorCandidate.prev = loopCursorCandidate.next) {
        case 0:
          if (componentInstanceComputed.currentScheduleRecipe) {
            loopCursorCandidate.next = 2;
            break;
          }
          return loopCursorCandidate.abrupt("return");
        case 2:
          return componentInstanceComputed.scheduleLoading = true, loopCursorCandidate.prev = 3, loopCursorCandidate.t1 = componentInstanceComputed, loopCursorCandidate.next = 7, dataRecipeApi.dataRecipeSchedules(componentInstanceComputed.currentScheduleRecipe.uuid);
        case 7:
          if (loopCursorCandidate.t2 = loopCursorCandidate.sent, loopCursorCandidate.t0 = loopCursorCandidate.t1.ensureSuccess.call(loopCursorCandidate.t1, loopCursorCandidate.t2).data, loopCursorCandidate.t0) {
            loopCursorCandidate.next = 11;
            break;
          }
          loopCursorCandidate.t0 = [];
        case 11:
          componentInstanceComputed.schedules = loopCursorCandidate.t0;
          loopCursorCandidate.next = 18;
          break;
        case 14:
          loopCursorCandidate.prev = 14;
          loopCursorCandidate.t3 = loopCursorCandidate.catch(3);
          componentInstanceComputed.schedules = [];
          __message.error(loopCursorCandidate.t3.message || componentInstanceComputed.$t("recipe.operationFailed"));
        case 18:
          return loopCursorCandidate.prev = 18, componentInstanceComputed.scheduleLoading = false, loopCursorCandidate.finish(18);
        case 21:
        case "end":
          return loopCursorCandidate.stop();
      }
    }, resolveValueCaptured, null, [[3, 14, 18, 21]]);
  }))();
}
export function openScheduleCreate(this: DynamicValue) {
  this.scheduleDraft = {
    name: "",
    cronExpression: "0 0 9 * * *",
    batchNo: ""
  };
  this.scheduleEditorVisible = true;
}
export function saveSchedule(this: DynamicValue) {
  var componentInstanceContextual = this;
  return runTask(getTaskRuntime().mark(function resolveValueCombined(this: DynamicValue) {
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursorCaptured?: DynamicValue) {
      for (;;) switch (loopCursorCaptured.prev = loopCursorCaptured.next) {
        case 0:
          if (componentInstanceContextual.currentScheduleRecipe) {
            loopCursorCaptured.next = 2;
            break;
          }
          return loopCursorCaptured.abrupt("return");
        case 2:
          if (componentInstanceContextual.scheduleDraft.cronExpression) {
            loopCursorCaptured.next = 5;
            break;
          }
          return __message.error(componentInstanceContextual.$t("recipe.cronRequired")), loopCursorCaptured.abrupt("return");
        case 5:
          return componentInstanceContextual.scheduleSaving = true, loopCursorCaptured.prev = 6, loopCursorCaptured.t0 = componentInstanceContextual, loopCursorCaptured.next = 10, dataRecipeApi.dataRecipeScheduleCreate(componentInstanceContextual.currentScheduleRecipe.uuid, componentInstanceContextual.scheduleDraft.cronExpression, componentInstanceContextual.scheduleDraft.name, componentInstanceContextual.scheduleDraft.batchNo);
        case 10:
          return loopCursorCaptured.t1 = loopCursorCaptured.sent, loopCursorCaptured.t0.ensureSuccess.call(loopCursorCaptured.t0, loopCursorCaptured.t1), __message.success(componentInstanceContextual.$t("recipe.scheduleSaved")), componentInstanceContextual.scheduleEditorVisible = false, loopCursorCaptured.next = 16, componentInstanceContextual.refreshSchedules();
        case 16:
          loopCursorCaptured.next = 21;
          break;
        case 18:
          loopCursorCaptured.prev = 18;
          loopCursorCaptured.t2 = loopCursorCaptured.catch(6);
          __message.error(loopCursorCaptured.t2.message || componentInstanceContextual.$t("recipe.operationFailed"));
        case 21:
          return loopCursorCaptured.prev = 21, componentInstanceContextual.scheduleSaving = false, loopCursorCaptured.finish(21);
        case 24:
        case "end":
          return loopCursorCaptured.stop();
      }
    }, resolveValueCombined, null, [[6, 18, 21, 24]]);
  }))();
}
export function toggleSchedule(this: DynamicValue, recordItemQuinary?: DynamicValue, fieldValueNonary?: DynamicValue) {
  var componentInstanceCurrent = this;
  return runTask(getTaskRuntime().mark(function resolveValueCompact(this: DynamicValue) {
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursorCombined?: DynamicValue) {
      for (;;) switch (loopCursorCombined.prev = loopCursorCombined.next) {
        case 0:
          return loopCursorCombined.prev = 0, loopCursorCombined.t0 = componentInstanceCurrent, loopCursorCombined.next = 4, dataRecipeApi.dataRecipeScheduleUpdate(recordItemQuinary.uuid, recordItemQuinary.cronExpression, recordItemQuinary.name, recordItemQuinary.batchNo, fieldValueNonary);
        case 4:
          return loopCursorCombined.t1 = loopCursorCombined.sent, loopCursorCombined.t0.ensureSuccess.call(loopCursorCombined.t0, loopCursorCombined.t1), loopCursorCombined.next = 8, componentInstanceCurrent.refreshSchedules();
        case 8:
          loopCursorCombined.next = 13;
          break;
        case 10:
          loopCursorCombined.prev = 10;
          loopCursorCombined.t2 = loopCursorCombined.catch(0);
          __message.error(loopCursorCombined.t2.message || componentInstanceCurrent.$t("recipe.operationFailed"));
        case 13:
        case "end":
          return loopCursorCombined.stop();
      }
    }, resolveValueCompact, null, [[0, 10]]);
  }))();
}
export function removeSchedule(this: DynamicValue, recordItemSenary?: DynamicValue) {
  var componentInstanceDerived = this;
  return runTask(getTaskRuntime().mark(function resolveValueComputed(this: DynamicValue) {
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursorCompact?: DynamicValue) {
      for (;;) switch (loopCursorCompact.prev = loopCursorCompact.next) {
        case 0:
          return loopCursorCompact.prev = 0, loopCursorCompact.t0 = componentInstanceDerived, loopCursorCompact.next = 4, dataRecipeApi.dataRecipeScheduleDelete(recordItemSenary.uuid);
        case 4:
          return loopCursorCompact.t1 = loopCursorCompact.sent, loopCursorCompact.t0.ensureSuccess.call(loopCursorCompact.t0, loopCursorCompact.t1), __message.success(componentInstanceDerived.$t("recipe.scheduleDeleted")), loopCursorCompact.next = 9, componentInstanceDerived.refreshSchedules();
        case 9:
          loopCursorCompact.next = 14;
          break;
        case 11:
          loopCursorCompact.prev = 11;
          loopCursorCompact.t2 = loopCursorCompact.catch(0);
          __message.error(loopCursorCompact.t2.message || componentInstanceDerived.$t("recipe.operationFailed"));
        case 14:
        case "end":
          return loopCursorCompact.stop();
      }
    }, resolveValueComputed, null, [[0, 11]]);
  }))();
}
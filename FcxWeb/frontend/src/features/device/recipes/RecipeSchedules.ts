import type { DynamicValue } from "@/types/dynamic";
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
import * as dataRecipeApi from "@/api/services/DataRecipeApi";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
export function showSchedules(this: DynamicValue, fieldValue?: DynamicValue) {
  var componentInstance: DynamicValue = this;
  return runTask(getTaskRuntime().mark(function resolveValue(this: DynamicValue) {
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          return componentInstance.currentScheduleRecipe = fieldValue, componentInstance.scheduleVisible = true, loopCursor.next = 4, componentInstance.refreshSchedules();
        case 4:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue);
  }))();
}
export function refreshSchedules(this: DynamicValue) {
  var componentInstance: DynamicValue = this;
  return runTask(getTaskRuntime().mark(function resolveValue(this: DynamicValue) {
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          if (componentInstance.currentScheduleRecipe) {
            loopCursor.next = 2;
            break;
          }
          return loopCursor.abrupt("return");
        case 2:
          return componentInstance.scheduleLoading = true, loopCursor.prev = 3, loopCursor.t1 = componentInstance, loopCursor.next = 7, dataRecipeApi.dataRecipeSchedules(componentInstance.currentScheduleRecipe.uuid);
        case 7:
          if (loopCursor.t2 = loopCursor.sent, loopCursor.t0 = loopCursor.t1.ensureSuccess.call(loopCursor.t1, loopCursor.t2).data, loopCursor.t0) {
            loopCursor.next = 11;
            break;
          }
          loopCursor.t0 = [];
        case 11:
          componentInstance.schedules = loopCursor.t0;
          loopCursor.next = 18;
          break;
        case 14:
          loopCursor.prev = 14;
          loopCursor.t3 = loopCursor.catch(3);
          componentInstance.schedules = [];
          __message.error(loopCursor.t3.message || componentInstance.$t("recipe.operationFailed"));
        case 18:
          return loopCursor.prev = 18, componentInstance.scheduleLoading = false, loopCursor.finish(18);
        case 21:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue, null, [[3, 14, 18, 21]]);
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
  var componentInstance: DynamicValue = this;
  return runTask(getTaskRuntime().mark(function resolveValue(this: DynamicValue) {
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          if (componentInstance.currentScheduleRecipe) {
            loopCursor.next = 2;
            break;
          }
          return loopCursor.abrupt("return");
        case 2:
          if (componentInstance.scheduleDraft.cronExpression) {
            loopCursor.next = 5;
            break;
          }
          return __message.error(componentInstance.$t("recipe.cronRequired")), loopCursor.abrupt("return");
        case 5:
          return componentInstance.scheduleSaving = true, loopCursor.prev = 6, loopCursor.t0 = componentInstance, loopCursor.next = 10, dataRecipeApi.dataRecipeScheduleCreate(componentInstance.currentScheduleRecipe.uuid, componentInstance.scheduleDraft.cronExpression, componentInstance.scheduleDraft.name, componentInstance.scheduleDraft.batchNo);
        case 10:
          return loopCursor.t1 = loopCursor.sent, loopCursor.t0.ensureSuccess.call(loopCursor.t0, loopCursor.t1), __message.success(componentInstance.$t("recipe.scheduleSaved")), componentInstance.scheduleEditorVisible = false, loopCursor.next = 16, componentInstance.refreshSchedules();
        case 16:
          loopCursor.next = 21;
          break;
        case 18:
          loopCursor.prev = 18;
          loopCursor.t2 = loopCursor.catch(6);
          __message.error(loopCursor.t2.message || componentInstance.$t("recipe.operationFailed"));
        case 21:
          return loopCursor.prev = 21, componentInstance.scheduleSaving = false, loopCursor.finish(21);
        case 24:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue, null, [[6, 18, 21, 24]]);
  }))();
}
export function toggleSchedule(this: DynamicValue, recordItem?: DynamicValue, fieldValue?: DynamicValue) {
  var componentInstance: DynamicValue = this;
  return runTask(getTaskRuntime().mark(function resolveValue(this: DynamicValue) {
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          return loopCursor.prev = 0, loopCursor.t0 = componentInstance, loopCursor.next = 4, dataRecipeApi.dataRecipeScheduleUpdate(recordItem.uuid, recordItem.cronExpression, recordItem.name, recordItem.batchNo, fieldValue);
        case 4:
          return loopCursor.t1 = loopCursor.sent, loopCursor.t0.ensureSuccess.call(loopCursor.t0, loopCursor.t1), loopCursor.next = 8, componentInstance.refreshSchedules();
        case 8:
          loopCursor.next = 13;
          break;
        case 10:
          loopCursor.prev = 10;
          loopCursor.t2 = loopCursor.catch(0);
          __message.error(loopCursor.t2.message || componentInstance.$t("recipe.operationFailed"));
        case 13:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue, null, [[0, 10]]);
  }))();
}
export function removeSchedule(this: DynamicValue, recordItem?: DynamicValue) {
  var componentInstance: DynamicValue = this;
  return runTask(getTaskRuntime().mark(function resolveValue(this: DynamicValue) {
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          return loopCursor.prev = 0, loopCursor.t0 = componentInstance, loopCursor.next = 4, dataRecipeApi.dataRecipeScheduleDelete(recordItem.uuid);
        case 4:
          return loopCursor.t1 = loopCursor.sent, loopCursor.t0.ensureSuccess.call(loopCursor.t0, loopCursor.t1), __message.success(componentInstance.$t("recipe.scheduleDeleted")), loopCursor.next = 9, componentInstance.refreshSchedules();
        case 9:
          loopCursor.next = 14;
          break;
        case 11:
          loopCursor.prev = 11;
          loopCursor.t2 = loopCursor.catch(0);
          __message.error(loopCursor.t2.message || componentInstance.$t("recipe.operationFailed"));
        case 14:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue, null, [[0, 11]]);
  }))();
}
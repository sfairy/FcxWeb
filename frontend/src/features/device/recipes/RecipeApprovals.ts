import type { DynamicValue } from "@/types/dynamic";
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
import * as dataRecipeApi from "@/api/services/DataRecipeApi";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
export function showChainReport(this: DynamicValue) {
  var componentInstance: DynamicValue = this;
  return runTask(getTaskRuntime().mark(function resolveValue(this: DynamicValue) {
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          return componentInstance.chainVisible = true, componentInstance.chainReport = {}, loopCursor.prev = 2, loopCursor.t1 = componentInstance, loopCursor.next = 6, dataRecipeApi.dataRecipeVerifyChain();
        case 6:
          if (loopCursor.t2 = loopCursor.sent, loopCursor.t0 = loopCursor.t1.ensureSuccess.call(loopCursor.t1, loopCursor.t2).data, loopCursor.t0) {
            loopCursor.next = 10;
            break;
          }
          loopCursor.t0 = {};
        case 10:
          componentInstance.chainReport = loopCursor.t0;
          loopCursor.next = 16;
          break;
        case 13:
          loopCursor.prev = 13;
          loopCursor.t3 = loopCursor.catch(2);
          __message.error(loopCursor.t3.message || componentInstance.$t("recipe.operationFailed"));
        case 16:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue, null, [[2, 13]]);
  }))();
}
export function showVersions(this: DynamicValue, currentRecord?: DynamicValue) {
  var componentInstance: DynamicValue = this;
  return runTask(getTaskRuntime().mark(function resolveValue(this: DynamicValue) {
    var fieldValue: DynamicValue;
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          return componentInstance.currentVersionRecipe = currentRecord, componentInstance.versionVisible = true, componentInstance.versionLoading = true, loopCursor.prev = 3, loopCursor.t0 = componentInstance, loopCursor.next = 7, dataRecipeApi.dataRecipeVersions(currentRecord.uuid);
        case 7:
          loopCursor.t1 = loopCursor.sent;
          fieldValue = loopCursor.t0.ensureSuccess.call(loopCursor.t0, loopCursor.t1);
          componentInstance.versions = fieldValue.data || [];
          loopCursor.next = 16;
          break;
        case 12:
          loopCursor.prev = 12;
          loopCursor.t2 = loopCursor.catch(3);
          componentInstance.versions = [];
          __message.error(loopCursor.t2.message || componentInstance.$t("recipe.listFailed"));
        case 16:
          return loopCursor.prev = 16, componentInstance.versionLoading = false, loopCursor.finish(16);
        case 19:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue, null, [[3, 12, 16, 19]]);
  }))();
}
export function showApprovals(this: DynamicValue, recordItem?: DynamicValue) {
  var componentInstance: DynamicValue = this;
  return runTask(getTaskRuntime().mark(function resolveValue(this: DynamicValue) {
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          return componentInstance.currentApprovalRecipe = recordItem, componentInstance.approvalVisible = true, componentInstance.approvalLoading = true, loopCursor.prev = 3, loopCursor.t1 = componentInstance, loopCursor.next = 7, dataRecipeApi.dataRecipeApprovals(recordItem.uuid);
        case 7:
          if (loopCursor.t2 = loopCursor.sent, loopCursor.t0 = loopCursor.t1.ensureSuccess.call(loopCursor.t1, loopCursor.t2).data, loopCursor.t0) {
            loopCursor.next = 11;
            break;
          }
          loopCursor.t0 = [];
        case 11:
          componentInstance.approvals = loopCursor.t0;
          loopCursor.next = 18;
          break;
        case 14:
          loopCursor.prev = 14;
          loopCursor.t3 = loopCursor.catch(3);
          componentInstance.approvals = [];
          __message.error(loopCursor.t3.message || componentInstance.$t("recipe.operationFailed"));
        case 18:
          return loopCursor.prev = 18, componentInstance.approvalLoading = false, loopCursor.finish(18);
        case 21:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue, null, [[3, 14, 18, 21]]);
  }))();
}
export function decideApproval(this: DynamicValue, versionUuidValue?: DynamicValue, fieldValue?: DynamicValue) {
  var componentInstance: DynamicValue = this;
  return runTask(getTaskRuntime().mark(function resolveValue(this: DynamicValue) {
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          if (componentInstance.currentApprovalRecipe) {
            loopCursor.next = 2;
            break;
          }
          return loopCursor.abrupt("return");
        case 2:
          return loopCursor.prev = 2, loopCursor.t0 = componentInstance, loopCursor.next = 6, dataRecipeApi.dataRecipeApprove(componentInstance.currentApprovalRecipe.uuid, versionUuidValue.versionUuid, fieldValue, "");
        case 6:
          return loopCursor.t1 = loopCursor.sent, loopCursor.t0.ensureSuccess.call(loopCursor.t0, loopCursor.t1), __message.success(componentInstance.$t("recipe.approveSuccess")), loopCursor.t3 = componentInstance, loopCursor.next = 12, dataRecipeApi.dataRecipeApprovals(componentInstance.currentApprovalRecipe.uuid);
        case 12:
          if (loopCursor.t4 = loopCursor.sent, loopCursor.t2 = loopCursor.t3.ensureSuccess.call(loopCursor.t3, loopCursor.t4).data, loopCursor.t2) {
            loopCursor.next = 16;
            break;
          }
          loopCursor.t2 = [];
        case 16:
          return componentInstance.approvals = loopCursor.t2, loopCursor.next = 19, componentInstance.loadRecipes();
        case 19:
          loopCursor.next = 24;
          break;
        case 21:
          loopCursor.prev = 21;
          loopCursor.t5 = loopCursor.catch(2);
          __message.error(loopCursor.t5.message || componentInstance.$t("recipe.operationFailed"));
        case 24:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue, null, [[2, 21]]);
  }))();
}
import type { DynamicValue } from "@/types/dynamic";
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
import * as dataRecipeApi from "@/api/services/DataRecipeApi";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
export function showChainReport(this: DynamicValue) {
  var componentInstanceCandidate = this;
  return runTask(getTaskRuntime().mark(function resolveValueAlternate(this: DynamicValue) {
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursorAuxiliary?: DynamicValue) {
      for (;;) switch (loopCursorAuxiliary.prev = loopCursorAuxiliary.next) {
        case 0:
          return componentInstanceCandidate.chainVisible = true, componentInstanceCandidate.chainReport = {}, loopCursorAuxiliary.prev = 2, loopCursorAuxiliary.t1 = componentInstanceCandidate, loopCursorAuxiliary.next = 6, dataRecipeApi.dataRecipeVerifyChain();
        case 6:
          if (loopCursorAuxiliary.t2 = loopCursorAuxiliary.sent, loopCursorAuxiliary.t0 = loopCursorAuxiliary.t1.ensureSuccess.call(loopCursorAuxiliary.t1, loopCursorAuxiliary.t2).data, loopCursorAuxiliary.t0) {
            loopCursorAuxiliary.next = 10;
            break;
          }
          loopCursorAuxiliary.t0 = {};
        case 10:
          componentInstanceCandidate.chainReport = loopCursorAuxiliary.t0;
          loopCursorAuxiliary.next = 16;
          break;
        case 13:
          loopCursorAuxiliary.prev = 13;
          loopCursorAuxiliary.t3 = loopCursorAuxiliary.catch(2);
          __message.error(loopCursorAuxiliary.t3.message || componentInstanceCandidate.$t("recipe.operationFailed"));
        case 16:
        case "end":
          return loopCursorAuxiliary.stop();
      }
    }, resolveValueAlternate, null, [[2, 13]]);
  }))();
}
export function showVersions(this: DynamicValue, currentRecord?: DynamicValue) {
  var componentInstanceDenary = this;
  return runTask(getTaskRuntime().mark(function resolveValueSeptenary(this: DynamicValue) {
    var currentFieldValueAlternate: DynamicValue;
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursorSenary?: DynamicValue) {
      for (;;) switch (loopCursorSenary.prev = loopCursorSenary.next) {
        case 0:
          return componentInstanceDenary.currentVersionRecipe = currentRecord, componentInstanceDenary.versionVisible = true, componentInstanceDenary.versionLoading = true, loopCursorSenary.prev = 3, loopCursorSenary.t0 = componentInstanceDenary, loopCursorSenary.next = 7, dataRecipeApi.dataRecipeVersions(currentRecord.uuid);
        case 7:
          loopCursorSenary.t1 = loopCursorSenary.sent;
          currentFieldValueAlternate = loopCursorSenary.t0.ensureSuccess.call(loopCursorSenary.t0, loopCursorSenary.t1);
          componentInstanceDenary.versions = currentFieldValueAlternate.data || [];
          loopCursorSenary.next = 16;
          break;
        case 12:
          loopCursorSenary.prev = 12;
          loopCursorSenary.t2 = loopCursorSenary.catch(3);
          componentInstanceDenary.versions = [];
          __message.error(loopCursorSenary.t2.message || componentInstanceDenary.$t("recipe.listFailed"));
        case 16:
          return loopCursorSenary.prev = 16, componentInstanceDenary.versionLoading = false, loopCursorSenary.finish(16);
        case 19:
        case "end":
          return loopCursorSenary.stop();
      }
    }, resolveValueSeptenary, null, [[3, 12, 16, 19]]);
  }))();
}
export function showApprovals(this: DynamicValue, recordItemQuaternary?: DynamicValue) {
  var componentInstanceCaptured = this;
  return runTask(getTaskRuntime().mark(function resolveValueBackup(this: DynamicValue) {
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursorAlternate?: DynamicValue) {
      for (;;) switch (loopCursorAlternate.prev = loopCursorAlternate.next) {
        case 0:
          return componentInstanceCaptured.currentApprovalRecipe = recordItemQuaternary, componentInstanceCaptured.approvalVisible = true, componentInstanceCaptured.approvalLoading = true, loopCursorAlternate.prev = 3, loopCursorAlternate.t1 = componentInstanceCaptured, loopCursorAlternate.next = 7, dataRecipeApi.dataRecipeApprovals(recordItemQuaternary.uuid);
        case 7:
          if (loopCursorAlternate.t2 = loopCursorAlternate.sent, loopCursorAlternate.t0 = loopCursorAlternate.t1.ensureSuccess.call(loopCursorAlternate.t1, loopCursorAlternate.t2).data, loopCursorAlternate.t0) {
            loopCursorAlternate.next = 11;
            break;
          }
          loopCursorAlternate.t0 = [];
        case 11:
          componentInstanceCaptured.approvals = loopCursorAlternate.t0;
          loopCursorAlternate.next = 18;
          break;
        case 14:
          loopCursorAlternate.prev = 14;
          loopCursorAlternate.t3 = loopCursorAlternate.catch(3);
          componentInstanceCaptured.approvals = [];
          __message.error(loopCursorAlternate.t3.message || componentInstanceCaptured.$t("recipe.operationFailed"));
        case 18:
          return loopCursorAlternate.prev = 18, componentInstanceCaptured.approvalLoading = false, loopCursorAlternate.finish(18);
        case 21:
        case "end":
          return loopCursorAlternate.stop();
      }
    }, resolveValueBackup, null, [[3, 14, 18, 21]]);
  }))();
}
export function decideApproval(this: DynamicValue, versionUuidValue?: DynamicValue, fieldValueSeptenary?: DynamicValue) {
  var componentInstanceCombined = this;
  return runTask(getTaskRuntime().mark(function resolveValueCached(this: DynamicValue) {
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursorBackup?: DynamicValue) {
      for (;;) switch (loopCursorBackup.prev = loopCursorBackup.next) {
        case 0:
          if (componentInstanceCombined.currentApprovalRecipe) {
            loopCursorBackup.next = 2;
            break;
          }
          return loopCursorBackup.abrupt("return");
        case 2:
          return loopCursorBackup.prev = 2, loopCursorBackup.t0 = componentInstanceCombined, loopCursorBackup.next = 6, dataRecipeApi.dataRecipeApprove(componentInstanceCombined.currentApprovalRecipe.uuid, versionUuidValue.versionUuid, fieldValueSeptenary, "");
        case 6:
          return loopCursorBackup.t1 = loopCursorBackup.sent, loopCursorBackup.t0.ensureSuccess.call(loopCursorBackup.t0, loopCursorBackup.t1), __message.success(componentInstanceCombined.$t("recipe.approveSuccess")), loopCursorBackup.t3 = componentInstanceCombined, loopCursorBackup.next = 12, dataRecipeApi.dataRecipeApprovals(componentInstanceCombined.currentApprovalRecipe.uuid);
        case 12:
          if (loopCursorBackup.t4 = loopCursorBackup.sent, loopCursorBackup.t2 = loopCursorBackup.t3.ensureSuccess.call(loopCursorBackup.t3, loopCursorBackup.t4).data, loopCursorBackup.t2) {
            loopCursorBackup.next = 16;
            break;
          }
          loopCursorBackup.t2 = [];
        case 16:
          return componentInstanceCombined.approvals = loopCursorBackup.t2, loopCursorBackup.next = 19, componentInstanceCombined.loadRecipes();
        case 19:
          loopCursorBackup.next = 24;
          break;
        case 21:
          loopCursorBackup.prev = 21;
          loopCursorBackup.t5 = loopCursorBackup.catch(2);
          __message.error(loopCursorBackup.t5.message || componentInstanceCombined.$t("recipe.operationFailed"));
        case 24:
        case "end":
          return loopCursorBackup.stop();
      }
    }, resolveValueCached, null, [[2, 21]]);
  }))();
}
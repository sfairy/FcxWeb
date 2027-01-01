import type { DynamicValue } from "@/types/dynamic";
import { getAsyncRuntime } from "@/utils/common/async-state";
import { runAsync } from "@/utils/common/async-runner";
import * as dataRecipeApi from "@/api/services/DataRecipeApi";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
export function showChainReport(this: DynamicValue) {
  var componentInstanceCandidate = this;
  return runAsync(getAsyncRuntime().mark(function resolveValueAlternate(this: DynamicValue) {
    return getAsyncRuntime().wrap(function (this: DynamicValue, iteratorStateAuxiliary?: DynamicValue) {
      for (;;) switch (iteratorStateAuxiliary.prev = iteratorStateAuxiliary.next) {
        case 0:
          return componentInstanceCandidate.chainVisible = true, componentInstanceCandidate.chainReport = {}, iteratorStateAuxiliary.prev = 2, iteratorStateAuxiliary.t1 = componentInstanceCandidate, iteratorStateAuxiliary.next = 6, dataRecipeApi.dataRecipeVerifyChain();
        case 6:
          if (iteratorStateAuxiliary.t2 = iteratorStateAuxiliary.sent, iteratorStateAuxiliary.t0 = iteratorStateAuxiliary.t1.ensureSuccess.call(iteratorStateAuxiliary.t1, iteratorStateAuxiliary.t2).data, iteratorStateAuxiliary.t0) {
            iteratorStateAuxiliary.next = 10;
            break;
          }
          iteratorStateAuxiliary.t0 = {};
        case 10:
          componentInstanceCandidate.chainReport = iteratorStateAuxiliary.t0;
          iteratorStateAuxiliary.next = 16;
          break;
        case 13:
          iteratorStateAuxiliary.prev = 13;
          iteratorStateAuxiliary.t3 = iteratorStateAuxiliary.catch(2);
          __message.error(iteratorStateAuxiliary.t3.message || componentInstanceCandidate.$t("recipe.operationFailed"));
        case 16:
        case "end":
          return iteratorStateAuxiliary.stop();
      }
    }, resolveValueAlternate, null, [[2, 13]]);
  }))();
}
export function showVersions(this: DynamicValue, currentRecord?: DynamicValue) {
  var componentInstanceDenary = this;
  return runAsync(getAsyncRuntime().mark(function resolveValueSeptenary(this: DynamicValue) {
    var currentValueAlternate: DynamicValue;
    return getAsyncRuntime().wrap(function (this: DynamicValue, iteratorStateSenary?: DynamicValue) {
      for (;;) switch (iteratorStateSenary.prev = iteratorStateSenary.next) {
        case 0:
          return componentInstanceDenary.currentVersionRecipe = currentRecord, componentInstanceDenary.versionVisible = true, componentInstanceDenary.versionLoading = true, iteratorStateSenary.prev = 3, iteratorStateSenary.t0 = componentInstanceDenary, iteratorStateSenary.next = 7, dataRecipeApi.dataRecipeVersions(currentRecord.uuid);
        case 7:
          iteratorStateSenary.t1 = iteratorStateSenary.sent;
          currentValueAlternate = iteratorStateSenary.t0.ensureSuccess.call(iteratorStateSenary.t0, iteratorStateSenary.t1);
          componentInstanceDenary.versions = currentValueAlternate.data || [];
          iteratorStateSenary.next = 16;
          break;
        case 12:
          iteratorStateSenary.prev = 12;
          iteratorStateSenary.t2 = iteratorStateSenary.catch(3);
          componentInstanceDenary.versions = [];
          __message.error(iteratorStateSenary.t2.message || componentInstanceDenary.$t("recipe.listFailed"));
        case 16:
          return iteratorStateSenary.prev = 16, componentInstanceDenary.versionLoading = false, iteratorStateSenary.finish(16);
        case 19:
        case "end":
          return iteratorStateSenary.stop();
      }
    }, resolveValueSeptenary, null, [[3, 12, 16, 19]]);
  }))();
}
export function showApprovals(this: DynamicValue, recordItemQuaternary?: DynamicValue) {
  var componentInstanceCaptured = this;
  return runAsync(getAsyncRuntime().mark(function resolveValueBackup(this: DynamicValue) {
    return getAsyncRuntime().wrap(function (this: DynamicValue, iteratorStateAlternate?: DynamicValue) {
      for (;;) switch (iteratorStateAlternate.prev = iteratorStateAlternate.next) {
        case 0:
          return componentInstanceCaptured.currentApprovalRecipe = recordItemQuaternary, componentInstanceCaptured.approvalVisible = true, componentInstanceCaptured.approvalLoading = true, iteratorStateAlternate.prev = 3, iteratorStateAlternate.t1 = componentInstanceCaptured, iteratorStateAlternate.next = 7, dataRecipeApi.dataRecipeApprovals(recordItemQuaternary.uuid);
        case 7:
          if (iteratorStateAlternate.t2 = iteratorStateAlternate.sent, iteratorStateAlternate.t0 = iteratorStateAlternate.t1.ensureSuccess.call(iteratorStateAlternate.t1, iteratorStateAlternate.t2).data, iteratorStateAlternate.t0) {
            iteratorStateAlternate.next = 11;
            break;
          }
          iteratorStateAlternate.t0 = [];
        case 11:
          componentInstanceCaptured.approvals = iteratorStateAlternate.t0;
          iteratorStateAlternate.next = 18;
          break;
        case 14:
          iteratorStateAlternate.prev = 14;
          iteratorStateAlternate.t3 = iteratorStateAlternate.catch(3);
          componentInstanceCaptured.approvals = [];
          __message.error(iteratorStateAlternate.t3.message || componentInstanceCaptured.$t("recipe.operationFailed"));
        case 18:
          return iteratorStateAlternate.prev = 18, componentInstanceCaptured.approvalLoading = false, iteratorStateAlternate.finish(18);
        case 21:
        case "end":
          return iteratorStateAlternate.stop();
      }
    }, resolveValueBackup, null, [[3, 14, 18, 21]]);
  }))();
}
export function decideApproval(this: DynamicValue, versionUuidValue?: DynamicValue, fieldValueSeptenary?: DynamicValue) {
  var componentInstanceCombined = this;
  return runAsync(getAsyncRuntime().mark(function resolveValueCached(this: DynamicValue) {
    return getAsyncRuntime().wrap(function (this: DynamicValue, iteratorStateBackup?: DynamicValue) {
      for (;;) switch (iteratorStateBackup.prev = iteratorStateBackup.next) {
        case 0:
          if (componentInstanceCombined.currentApprovalRecipe) {
            iteratorStateBackup.next = 2;
            break;
          }
          return iteratorStateBackup.abrupt("return");
        case 2:
          return iteratorStateBackup.prev = 2, iteratorStateBackup.t0 = componentInstanceCombined, iteratorStateBackup.next = 6, dataRecipeApi.dataRecipeApprove(componentInstanceCombined.currentApprovalRecipe.uuid, versionUuidValue.versionUuid, fieldValueSeptenary, "");
        case 6:
          return iteratorStateBackup.t1 = iteratorStateBackup.sent, iteratorStateBackup.t0.ensureSuccess.call(iteratorStateBackup.t0, iteratorStateBackup.t1), __message.success(componentInstanceCombined.$t("recipe.approveSuccess")), iteratorStateBackup.t3 = componentInstanceCombined, iteratorStateBackup.next = 12, dataRecipeApi.dataRecipeApprovals(componentInstanceCombined.currentApprovalRecipe.uuid);
        case 12:
          if (iteratorStateBackup.t4 = iteratorStateBackup.sent, iteratorStateBackup.t2 = iteratorStateBackup.t3.ensureSuccess.call(iteratorStateBackup.t3, iteratorStateBackup.t4).data, iteratorStateBackup.t2) {
            iteratorStateBackup.next = 16;
            break;
          }
          iteratorStateBackup.t2 = [];
        case 16:
          return componentInstanceCombined.approvals = iteratorStateBackup.t2, iteratorStateBackup.next = 19, componentInstanceCombined.loadRecipes();
        case 19:
          iteratorStateBackup.next = 24;
          break;
        case 21:
          iteratorStateBackup.prev = 21;
          iteratorStateBackup.t5 = iteratorStateBackup.catch(2);
          __message.error(iteratorStateBackup.t5.message || componentInstanceCombined.$t("recipe.operationFailed"));
        case 24:
        case "end":
          return iteratorStateBackup.stop();
      }
    }, resolveValueCached, null, [[2, 21]]);
  }))();
}
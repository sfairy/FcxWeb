// @ts-nocheck
/* eslint-disable */
// Extracted setup logic for frontend/src/views/device/DataRecipe.vue
import { ref as __ref, computed as __computed, watch as __watch, provide as __provide, onMounted as __onMounted, onActivated as __onActivated, onBeforeUnmount as __onBeforeUnmount, onUnmounted as __onUnmounted, onUpdated as __onUpdated, onDeactivated as __onDeactivated, nextTick as __nextTick } from "vue";
import { useRoute as __useRoute, useRouter as __useRouter, onBeforeRouteLeave as __onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat as __createPiniaCompat } from "@/composables/usePiniaCompat";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { eventBus as __eventBus } from "@/utils/event-bus";
import { createLegacyForm as __createLegacyForm } from "@/composables/useForm";
import { getAsyncRuntime } from "@/utils/common/async-state";
import { runAsync } from "@/utils/common/async-runner";
import DeviceDataModelComponent from "@/components/device/DeviceDataModel.vue";
import CronEditor from "@/components/device/CronEditor.vue";
import { toPair } from "@/utils/common/collection";
import { toArray } from "@/utils/common/collection";
import * as dataRecipeApi from "@/api/services/DataRecipeApi";
import * as dateFormat from "@/utils/modules/DateFormat";
import * as recipemodelMod from "@/features/device/recipes/RecipeModel";
import * as recipelifecycleMod from "@/features/device/recipes/RecipeLifecycle";
import * as recipeapprovalsMod from "@/features/device/recipes/RecipeApprovals";
import * as recipeschedulesMod from "@/features/device/recipes/RecipeSchedules";
import type { DynamicValue } from "@/types/dynamic";
import { setProperty as __setProperty, deleteProperty as __deleteProperty } from "@/utils/common/collection";

export function useDeviceDataRecipeLogic(__emitDecl?: DynamicValue) {
  function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
  const deviceDataModel = DeviceDataModelComponent;
  const __route = __useRoute();
  const __router = __useRouter();
  const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
  const __vuex = __createPiniaCompat();
  const __form_ref_form = __ref(null);
  const form = __createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, DynamicValue>;
  const __ref_excelInput = __ref(null);
  const __ref_deviceDataModel = __ref(null);
  const loading = __ref(undefined);
  const saving = __ref(undefined);
  const recipes = __ref(undefined);
  const editorVisible = __ref(undefined);
  const editing = __ref(undefined);
  const editingUuid = __ref(undefined);
  const draft = __ref(undefined);
  const feedbackTarget = __ref(undefined);
  const executionVisible = __ref(undefined);
  const executionLoading = __ref(undefined);
  const executions = __ref(undefined);
  const currentExecutionRecipe = __ref(undefined);
  const versionVisible = __ref(undefined);
  const versionLoading = __ref(undefined);
  const versions = __ref(undefined);
  const currentVersionRecipe = __ref(undefined);
  const detailVisible = __ref(undefined);
  const detailLoading = __ref(undefined);
  const details = __ref(undefined);
  const batchVisible = __ref(undefined);
  const downloadBatchNo = __ref(undefined);
  const currentDownloadRecipe = __ref(undefined);
  const approvalVisible = __ref(undefined);
  const approvalLoading = __ref(undefined);
  const approvals = __ref(undefined);
  const currentApprovalRecipe = __ref(undefined);
  const scheduleVisible = __ref(undefined);
  const scheduleLoading = __ref(undefined);
  const schedules = __ref(undefined);
  const currentScheduleRecipe = __ref(undefined);
  const scheduleEditorVisible = __ref(undefined);
  const scheduleSaving = __ref(undefined);
  const scheduleDraft = __ref(undefined);
  const chainVisible = __ref(undefined);
  const chainReport = __ref(undefined);
  const recipeColumns = __ref(undefined);
  const parameterColumns = __ref(undefined);
  const executionColumns = __ref(undefined);
  const versionColumns = __ref(undefined);
  const detailColumns = __ref(undefined);
  const approvalColumns = __ref(undefined);
  const scheduleColumns = __ref(undefined);
  const chainColumns = __ref(undefined);
  function loadRecipes() {
    return recipelifecycleMod.loadRecipes.apply(sfcVm, arguments as DynamicValue);
  }
  function normalizeRecipe(fieldValueSecondary) {
    return recipemodelMod.normalizeRecipe.apply(sfcVm, arguments as DynamicValue);
  }
  function normalizeItem(fieldValueTertiary, fieldValueQuaternary) {
    return recipemodelMod.normalizeItem.apply(sfcVm, arguments as DynamicValue);
  }
  function openCreate() {
    return recipelifecycleMod.openCreate.apply(sfcVm, arguments as DynamicValue);
  }
  function openEdit(recordItem) {
    return recipelifecycleMod.openEdit.apply(sfcVm, arguments as DynamicValue);
  }
  function closeEditor() {
    return recipelifecycleMod.closeEditor.apply(sfcVm, arguments as DynamicValue);
  }
  function openPointPicker() {
    sfcVm.feedbackTarget = null;
    sfcVm.$refs.deviceDataModel.showDataModal();
  }
  function pickFeedbackPoint(fieldValueQuinary) {
    sfcVm.feedbackTarget = fieldValueQuinary;
    sfcVm.$refs.deviceDataModel.showDataModal();
  }
  function clearFeedbackPoint(feedbackPointKeyValue) {
    feedbackPointKeyValue.feedbackPointKey = "";
    feedbackPointKeyValue.feedbackName = "";
  }
  function onPointSelected(recordInfo) {
    if (recordInfo && -1 === recordInfo.DeviceType && recordInfo.DeviceSN && recordInfo.uuid) {
      if (sfcVm.feedbackTarget) {
        var feedbackTargetValue = sfcVm.feedbackTarget;
        return sfcVm.feedbackTarget = null, recordInfo.DeviceSN !== feedbackTargetValue.deviceKey ? void __message.error(sfcVm.$t("recipe.feedbackDeviceMismatch")) : (__setProperty(feedbackTargetValue, "feedbackPointKey", recordInfo.uuid), __setProperty(feedbackTargetValue, "feedbackName", recordInfo.name), void __message.success(sfcVm.$t("recipe.feedbackPointSelected")));
      }
      sfcVm.draft.items.some(function (entryItemSecondary?: DynamicValue) {
        return entryItemSecondary.deviceKey === recordInfo.DeviceSN && entryItemSecondary.pointKey === recordInfo.uuid;
      }) ? __message.warning(sfcVm.$t("recipe.parameterAlreadyAdded")) : sfcVm.draft.items.push(sfcVm.normalizeItem({
        parameterName: recordInfo.name,
        deviceName: recordInfo.DeviceName,
        deviceKey: recordInfo.DeviceSN,
        dataName: recordInfo.name,
        pointKey: recordInfo.uuid,
        unit: recordInfo.unit || "",
        value: "",
        tolerance: 0,
        verify: false,
        verifyDelayMs: 500,
        timeoutMs: 1000,
        retryCount: 1
      }, sfcVm.draft.items.length));
    } else __message.error(sfcVm.$t("recipe.selectRealtimeVariable"));
  }
  function removeParameter(keyValue) {
    sfcVm.draft.items = sfcVm.draft.items.filter(function (entryItemTertiary?: DynamicValue) {
      return entryItemTertiary._key !== keyValue._key;
    });
    sfcVm.draft.items.forEach(function (entryItemQuaternary?: DynamicValue, itemIndex?: DynamicValue) {
      entryItemQuaternary.order = itemIndex + 1;
    });
  }
  function validateDraft() {
    return recipemodelMod.validateDraft.apply(sfcVm, arguments as DynamicValue);
  }
  function ensureSuccess(response) {
    var selectedValueDenary = response && response.data ? response.data : response;
    if (!selectedValueDenary || selectedValueDenary.code !== 0 && selectedValueDenary.code !== 200) throw new Error(selectedValueDenary && selectedValueDenary.msg || sfcVm.$t("recipe.operationFailed"));
    return selectedValueDenary;
  }
  function saveRecipe() {
    return recipelifecycleMod.saveRecipe.apply(sfcVm, arguments as DynamicValue);
  }
  function publish(recordEntry) {
    return recipelifecycleMod.publish.apply(sfcVm, arguments as DynamicValue);
  }
  function download(draftValue) {
    sfcVm.currentDownloadRecipe = draftValue;
    sfcVm.downloadBatchNo = draftValue.draft && draftValue.draft.batchNo || "";
    sfcVm.batchVisible = true;
  }
  function confirmDownload() {
    var componentInstanceSeptenary = sfcVm;
    return runAsync(getAsyncRuntime().mark(function resolveValueQuaternary() {
      var currentValueNonary: DynamicValue, currentValueDenary: DynamicValue;
      return getAsyncRuntime().wrap(function (iteratorStateTertiary?: DynamicValue) {
        for (;;) switch (iteratorStateTertiary.prev = iteratorStateTertiary.next) {
          case 0:
            if (componentInstanceSeptenary.currentDownloadRecipe) {
              iteratorStateTertiary.next = 2;
              break;
            }
            return iteratorStateTertiary.abrupt("return");
          case 2:
            return currentValueNonary = componentInstanceSeptenary.currentDownloadRecipe, componentInstanceSeptenary.batchVisible = false, iteratorStateTertiary.prev = 4, iteratorStateTertiary.t0 = componentInstanceSeptenary, iteratorStateTertiary.next = 8, dataRecipeApi.dataRecipeExecute(currentValueNonary.uuid, componentInstanceSeptenary.downloadBatchNo);
          case 8:
            return iteratorStateTertiary.t1 = iteratorStateTertiary.sent, currentValueDenary = iteratorStateTertiary.t0.ensureSuccess.call(iteratorStateTertiary.t0, iteratorStateTertiary.t1).data, __message[currentValueDenary && currentValueDenary.failed ? "warning" : "success"](currentValueDenary && currentValueDenary.failed ? componentInstanceSeptenary.$t("recipe.downloadFailed") : componentInstanceSeptenary.$t("recipe.downloaded")), iteratorStateTertiary.next = 13, componentInstanceSeptenary.loadRecipes();
          case 13:
            iteratorStateTertiary.next = 18;
            break;
          case 15:
            iteratorStateTertiary.prev = 15;
            iteratorStateTertiary.t2 = iteratorStateTertiary.catch(4);
            __message.error(iteratorStateTertiary.t2.message || componentInstanceSeptenary.$t("recipe.downloadFailed"));
          case 18:
          case "end":
            return iteratorStateTertiary.stop();
        }
      }, resolveValueQuaternary, null, [[4, 15]]);
    }))();
  }
  function showExecutions(entityRecord) {
    var componentInstanceOctonary = sfcVm;
    return runAsync(getAsyncRuntime().mark(function resolveValueQuinary() {
      return getAsyncRuntime().wrap(function (iteratorStateQuaternary?: DynamicValue) {
        for (;;) switch (iteratorStateQuaternary.prev = iteratorStateQuaternary.next) {
          case 0:
            return componentInstanceOctonary.currentExecutionRecipe = entityRecord, componentInstanceOctonary.executionVisible = true, componentInstanceOctonary.executionLoading = true, iteratorStateQuaternary.prev = 3, iteratorStateQuaternary.t1 = componentInstanceOctonary, iteratorStateQuaternary.next = 7, dataRecipeApi.dataRecipeExecutions(entityRecord.uuid);
          case 7:
            if (iteratorStateQuaternary.t2 = iteratorStateQuaternary.sent, iteratorStateQuaternary.t0 = iteratorStateQuaternary.t1.ensureSuccess.call(iteratorStateQuaternary.t1, iteratorStateQuaternary.t2).data, iteratorStateQuaternary.t0) {
              iteratorStateQuaternary.next = 11;
              break;
            }
            iteratorStateQuaternary.t0 = [];
          case 11:
            componentInstanceOctonary.executions = iteratorStateQuaternary.t0;
            iteratorStateQuaternary.next = 17;
            break;
          case 14:
            iteratorStateQuaternary.prev = 14;
            iteratorStateQuaternary.t3 = iteratorStateQuaternary.catch(3);
            __message.error(iteratorStateQuaternary.t3.message || componentInstanceOctonary.$t("recipe.recordLoadFailed"));
          case 17:
            return iteratorStateQuaternary.prev = 17, componentInstanceOctonary.executionLoading = false, iteratorStateQuaternary.finish(17);
          case 20:
          case "end":
            return iteratorStateQuaternary.stop();
        }
      }, resolveValueQuinary, null, [[3, 14, 17, 20]]);
    }))();
  }
  function showExecutionDetail(optionRecord) {
    var componentInstanceNonary = sfcVm;
    return runAsync(getAsyncRuntime().mark(function resolveValueSenary() {
      var currentValueAuxiliary: DynamicValue;
      return getAsyncRuntime().wrap(function (iteratorStateQuinary?: DynamicValue) {
        for (;;) switch (iteratorStateQuinary.prev = iteratorStateQuinary.next) {
          case 0:
            if (componentInstanceNonary.currentExecutionRecipe) {
              iteratorStateQuinary.next = 2;
              break;
            }
            return iteratorStateQuinary.abrupt("return");
          case 2:
            return componentInstanceNonary.detailVisible = true, componentInstanceNonary.detailLoading = true, iteratorStateQuinary.prev = 4, iteratorStateQuinary.t0 = componentInstanceNonary, iteratorStateQuinary.next = 8, dataRecipeApi.dataRecipeGetExecution(componentInstanceNonary.currentExecutionRecipe.uuid, optionRecord.uuid);
          case 8:
            iteratorStateQuinary.t1 = iteratorStateQuinary.sent;
            currentValueAuxiliary = iteratorStateQuinary.t0.ensureSuccess.call(iteratorStateQuinary.t0, iteratorStateQuinary.t1);
            componentInstanceNonary.details = currentValueAuxiliary.data && currentValueAuxiliary.data.items ? currentValueAuxiliary.data.items : [];
            iteratorStateQuinary.next = 17;
            break;
          case 13:
            iteratorStateQuinary.prev = 13;
            iteratorStateQuinary.t2 = iteratorStateQuinary.catch(4);
            componentInstanceNonary.details = [];
            __message.error(iteratorStateQuinary.t2.message || componentInstanceNonary.$t("recipe.recordLoadFailed"));
          case 17:
            return iteratorStateQuinary.prev = 17, componentInstanceNonary.detailLoading = false, iteratorStateQuinary.finish(17);
          case 20:
          case "end":
            return iteratorStateQuinary.stop();
        }
      }, resolveValueSenary, null, [[4, 13, 17, 20]]);
    }))();
  }
  function showVersions(currentRecord) {
    return recipeapprovalsMod.showVersions.apply(sfcVm, arguments as DynamicValue);
  }
  function rollback(selectedRecord) {
    return recipelifecycleMod.rollback.apply(sfcVm, arguments as DynamicValue);
  }
  function saveBlob(responseSecondary, fieldValueSenary) {
    var selectedValueAuxiliary = responseSecondary && void 0 !== responseSecondary.data ? responseSecondary.data : responseSecondary,
      selectedValueAlternate = selectedValueAuxiliary instanceof Blob ? selectedValueAuxiliary : new Blob([selectedValueAuxiliary]),
      createObjectURLValue = URL.createObjectURL(selectedValueAlternate),
      createElementValue = document.createElement("a");
    createElementValue.href = createObjectURLValue;
    createElementValue.download = fieldValueSenary;
    document.body.appendChild(createElementValue);
    createElementValue.click();
    document.body.removeChild(createElementValue);
    URL.revokeObjectURL(createObjectURLValue);
  }
  function downloadTemplate() {
    var componentInstanceAlternate = sfcVm;
    return runAsync(getAsyncRuntime().mark(function resolveValueNonary() {
      var currentValueBackup: DynamicValue;
      return getAsyncRuntime().wrap(function (iteratorStateOctonary?: DynamicValue) {
        for (;;) switch (iteratorStateOctonary.prev = iteratorStateOctonary.next) {
          case 0:
            return iteratorStateOctonary.prev = 0, iteratorStateOctonary.next = 3, dataRecipeApi.dataRecipeTemplate();
          case 3:
            currentValueBackup = iteratorStateOctonary.sent;
            componentInstanceAlternate.saveBlob(currentValueBackup, "recipe-template.xlsx");
            iteratorStateOctonary.next = 10;
            break;
          case 7:
            iteratorStateOctonary.prev = 7;
            iteratorStateOctonary.t0 = iteratorStateOctonary.catch(0);
            __message.error(iteratorStateOctonary.t0.message || componentInstanceAlternate.$t("recipe.operationFailed"));
          case 10:
          case "end":
            return iteratorStateOctonary.stop();
        }
      }, resolveValueNonary, null, [[0, 7]]);
    }))();
  }
  function openImport() {
    sfcVm.$refs.excelInput.value = "";
    sfcVm.$refs.excelInput.click();
  }
  function onImportFile(event) {
    var componentInstanceBackup = sfcVm;
    return runAsync(getAsyncRuntime().mark(function resolveValueDenary() {
      var currentValueCached: DynamicValue, currentValueCandidate: DynamicValue, currentValueCaptured: DynamicValue, currentValueCombined: DynamicValue;
      return getAsyncRuntime().wrap(function (iteratorStateNonary?: DynamicValue) {
        for (;;) switch (iteratorStateNonary.prev = iteratorStateNonary.next) {
          case 0:
            if (currentValueCached = event.target.files && event.target.files[0]) {
              iteratorStateNonary.next = 3;
              break;
            }
            return iteratorStateNonary.abrupt("return");
          case 3:
            return iteratorStateNonary.prev = 3, iteratorStateNonary.t0 = componentInstanceBackup, iteratorStateNonary.next = 7, dataRecipeApi.dataRecipeImport(currentValueCached);
          case 7:
            iteratorStateNonary.t1 = iteratorStateNonary.sent;
            currentValueCandidate = iteratorStateNonary.t0.ensureSuccess.call(iteratorStateNonary.t0, iteratorStateNonary.t1);
            currentValueCaptured = currentValueCandidate.data || {};
            currentValueCombined = currentValueCaptured.definition || {};
            componentInstanceBackup.editing = false;
            componentInstanceBackup.editingUuid = "";
            componentInstanceBackup.draft = Object.assign({
              name: "",
              recipeNo: "",
              description: "",
              version: "",
              stopOnError: true,
              requireApproval: false,
              items: []
            }, {
              name: currentValueCombined.name || currentValueCached.name.replace(/\.xlsx$/i, ""),
              recipeNo: currentValueCombined.recipeNo || "",
              description: currentValueCombined.description || "",
              version: "",
              requireApproval: false,
              batchNo: currentValueCaptured.batchNo || "",
              items: (currentValueCombined.items || []).map(componentInstanceBackup.normalizeItem)
            });
            componentInstanceBackup.editorVisible = true;
            __message.success(componentInstanceBackup.$t("recipe.importSuccess"));
            iteratorStateNonary.next = 21;
            break;
          case 18:
            iteratorStateNonary.prev = 18;
            iteratorStateNonary.t2 = iteratorStateNonary.catch(3);
            __message.error(iteratorStateNonary.t2.message || componentInstanceBackup.$t("recipe.importFailed"));
          case 21:
          case "end":
            return iteratorStateNonary.stop();
        }
      }, resolveValueDenary, null, [[3, 18]]);
    }))();
  }
  function exportRecipe(recordItemTertiary) {
    var componentInstanceCached = sfcVm;
    return runAsync(getAsyncRuntime().mark(function resolveValueAuxiliary() {
      var currentValueCompact: DynamicValue;
      return getAsyncRuntime().wrap(function (iteratorStateDenary?: DynamicValue) {
        for (;;) switch (iteratorStateDenary.prev = iteratorStateDenary.next) {
          case 0:
            return iteratorStateDenary.prev = 0, iteratorStateDenary.next = 3, dataRecipeApi.dataRecipeExport(recordItemTertiary.uuid);
          case 3:
            currentValueCompact = iteratorStateDenary.sent;
            componentInstanceCached.saveBlob(currentValueCompact, "recipe-" + recordItemTertiary.uuid + ".xlsx");
            iteratorStateDenary.next = 10;
            break;
          case 7:
            iteratorStateDenary.prev = 7;
            iteratorStateDenary.t0 = iteratorStateDenary.catch(0);
            __message.error(iteratorStateDenary.t0.message || componentInstanceCached.$t("recipe.operationFailed"));
          case 10:
          case "end":
            return iteratorStateDenary.stop();
        }
      }, resolveValueAuxiliary, null, [[0, 7]]);
    }))();
  }
  function showChainReport() {
    return recipeapprovalsMod.showChainReport.apply(sfcVm, arguments as DynamicValue);
  }
  function showApprovals(recordItemQuaternary) {
    return recipeapprovalsMod.showApprovals.apply(sfcVm, arguments as DynamicValue);
  }
  function decideApproval(versionUuidValue, fieldValueSeptenary) {
    return recipeapprovalsMod.decideApproval.apply(sfcVm, arguments as DynamicValue);
  }
  function showSchedules(fieldValueOctonary) {
    return recipeschedulesMod.showSchedules.apply(sfcVm, arguments as DynamicValue);
  }
  function refreshSchedules() {
    return recipeschedulesMod.refreshSchedules.apply(sfcVm, arguments as DynamicValue);
  }
  function openScheduleCreate() {
    return recipeschedulesMod.openScheduleCreate.apply(sfcVm, arguments as DynamicValue);
  }
  function saveSchedule() {
    return recipeschedulesMod.saveSchedule.apply(sfcVm, arguments as DynamicValue);
  }
  function toggleSchedule(recordItemQuinary, fieldValueNonary) {
    return recipeschedulesMod.toggleSchedule.apply(sfcVm, arguments as DynamicValue);
  }
  function removeSchedule(recordItemSenary) {
    return recipeschedulesMod.removeSchedule.apply(sfcVm, arguments as DynamicValue);
  }
  function recipeVerifyLabel(recordItemSeptenary) {
    return recordItemSeptenary.value ? recordItemSeptenary.verified ? sfcVm.$t("recipe.verified") : sfcVm.$t("recipe.verifyNo") : "-";
  }
  function statusText(fieldValueDenary) {
    return fieldValueDenary === 1 ? sfcVm.$t("recipe.published") : fieldValueDenary === 5 ? sfcVm.$t("recipe.approvePending") : fieldValueDenary === 2 ? sfcVm.$t("recipe.failed") : fieldValueDenary === 4 ? sfcVm.$t("recipe.running") : sfcVm.$t("recipe.draft");
  }
  function statusColor(fieldValueAuxiliary) {
    return fieldValueAuxiliary === 1 ? "green" : fieldValueAuxiliary === 2 ? "red" : fieldValueAuxiliary === 5 ? "blue" : fieldValueAuxiliary === 4 ? "cyan" : "orange";
  }
  function executionStatus(fieldValueAlternate) {
    return fieldValueAlternate === 3 ? sfcVm.$t("recipe.success") : fieldValueAlternate === 2 ? sfcVm.$t("recipe.failed") : sfcVm.$t("recipe.running");
  }
  function formatDate(fieldValueBackup) {
    return fieldValueBackup ? dateFormat.formatDateTimeValue(fieldValueBackup, "yyyy-MM-dd hh:mm:ss") : "-";
  }
  function confirmRemove(fieldValueCached) {
    return recipelifecycleMod.confirmRemove.apply(sfcVm, arguments as DynamicValue);
  }
  function remove(recordItemOctonary) {
    return recipelifecycleMod.remove.apply(sfcVm, arguments as DynamicValue);
  }
  const __state: Record<string, DynamicValue> = {
    get loading() {return loading.value;},
    set loading(v: DynamicValue) {loading.value = v;},
    get saving() {return saving.value;},
    set saving(v: DynamicValue) {saving.value = v;},
    get recipes() {return recipes.value;},
    set recipes(v: DynamicValue) {recipes.value = v;},
    get editorVisible() {return editorVisible.value;},
    set editorVisible(v: DynamicValue) {editorVisible.value = v;},
    get editing() {return editing.value;},
    set editing(v: DynamicValue) {editing.value = v;},
    get editingUuid() {return editingUuid.value;},
    set editingUuid(v: DynamicValue) {editingUuid.value = v;},
    get draft() {return draft.value;},
    set draft(v: DynamicValue) {draft.value = v;},
    get feedbackTarget() {return feedbackTarget.value;},
    set feedbackTarget(v: DynamicValue) {feedbackTarget.value = v;},
    get executionVisible() {return executionVisible.value;},
    set executionVisible(v: DynamicValue) {executionVisible.value = v;},
    get executionLoading() {return executionLoading.value;},
    set executionLoading(v: DynamicValue) {executionLoading.value = v;},
    get executions() {return executions.value;},
    set executions(v: DynamicValue) {executions.value = v;},
    get currentExecutionRecipe() {return currentExecutionRecipe.value;},
    set currentExecutionRecipe(v: DynamicValue) {currentExecutionRecipe.value = v;},
    get versionVisible() {return versionVisible.value;},
    set versionVisible(v: DynamicValue) {versionVisible.value = v;},
    get versionLoading() {return versionLoading.value;},
    set versionLoading(v: DynamicValue) {versionLoading.value = v;},
    get versions() {return versions.value;},
    set versions(v: DynamicValue) {versions.value = v;},
    get currentVersionRecipe() {return currentVersionRecipe.value;},
    set currentVersionRecipe(v: DynamicValue) {currentVersionRecipe.value = v;},
    get detailVisible() {return detailVisible.value;},
    set detailVisible(v: DynamicValue) {detailVisible.value = v;},
    get detailLoading() {return detailLoading.value;},
    set detailLoading(v: DynamicValue) {detailLoading.value = v;},
    get details() {return details.value;},
    set details(v: DynamicValue) {details.value = v;},
    get batchVisible() {return batchVisible.value;},
    set batchVisible(v: DynamicValue) {batchVisible.value = v;},
    get downloadBatchNo() {return downloadBatchNo.value;},
    set downloadBatchNo(v: DynamicValue) {downloadBatchNo.value = v;},
    get currentDownloadRecipe() {return currentDownloadRecipe.value;},
    set currentDownloadRecipe(v: DynamicValue) {currentDownloadRecipe.value = v;},
    get approvalVisible() {return approvalVisible.value;},
    set approvalVisible(v: DynamicValue) {approvalVisible.value = v;},
    get approvalLoading() {return approvalLoading.value;},
    set approvalLoading(v: DynamicValue) {approvalLoading.value = v;},
    get approvals() {return approvals.value;},
    set approvals(v: DynamicValue) {approvals.value = v;},
    get currentApprovalRecipe() {return currentApprovalRecipe.value;},
    set currentApprovalRecipe(v: DynamicValue) {currentApprovalRecipe.value = v;},
    get scheduleVisible() {return scheduleVisible.value;},
    set scheduleVisible(v: DynamicValue) {scheduleVisible.value = v;},
    get scheduleLoading() {return scheduleLoading.value;},
    set scheduleLoading(v: DynamicValue) {scheduleLoading.value = v;},
    get schedules() {return schedules.value;},
    set schedules(v: DynamicValue) {schedules.value = v;},
    get currentScheduleRecipe() {return currentScheduleRecipe.value;},
    set currentScheduleRecipe(v: DynamicValue) {currentScheduleRecipe.value = v;},
    get scheduleEditorVisible() {return scheduleEditorVisible.value;},
    set scheduleEditorVisible(v: DynamicValue) {scheduleEditorVisible.value = v;},
    get scheduleSaving() {return scheduleSaving.value;},
    set scheduleSaving(v: DynamicValue) {scheduleSaving.value = v;},
    get scheduleDraft() {return scheduleDraft.value;},
    set scheduleDraft(v: DynamicValue) {scheduleDraft.value = v;},
    get chainVisible() {return chainVisible.value;},
    set chainVisible(v: DynamicValue) {chainVisible.value = v;},
    get chainReport() {return chainReport.value;},
    set chainReport(v: DynamicValue) {chainReport.value = v;},
    get recipeColumns() {return recipeColumns.value;},
    set recipeColumns(v: DynamicValue) {recipeColumns.value = v;},
    get parameterColumns() {return parameterColumns.value;},
    set parameterColumns(v: DynamicValue) {parameterColumns.value = v;},
    get executionColumns() {return executionColumns.value;},
    set executionColumns(v: DynamicValue) {executionColumns.value = v;},
    get versionColumns() {return versionColumns.value;},
    set versionColumns(v: DynamicValue) {versionColumns.value = v;},
    get detailColumns() {return detailColumns.value;},
    set detailColumns(v: DynamicValue) {detailColumns.value = v;},
    get approvalColumns() {return approvalColumns.value;},
    set approvalColumns(v: DynamicValue) {approvalColumns.value = v;},
    get scheduleColumns() {return scheduleColumns.value;},
    set scheduleColumns(v: DynamicValue) {scheduleColumns.value = v;},
    get chainColumns() {return chainColumns.value;},
    set chainColumns(v: DynamicValue) {chainColumns.value = v;},
    get form() {return form;},
    loadRecipes: loadRecipes,
    normalizeRecipe: normalizeRecipe,
    normalizeItem: normalizeItem,
    openCreate: openCreate,
    openEdit: openEdit,
    closeEditor: closeEditor,
    openPointPicker: openPointPicker,
    pickFeedbackPoint: pickFeedbackPoint,
    clearFeedbackPoint: clearFeedbackPoint,
    onPointSelected: onPointSelected,
    removeParameter: removeParameter,
    validateDraft: validateDraft,
    ensureSuccess: ensureSuccess,
    saveRecipe: saveRecipe,
    publish: publish,
    download: download,
    confirmDownload: confirmDownload,
    showExecutions: showExecutions,
    showExecutionDetail: showExecutionDetail,
    showVersions: showVersions,
    rollback: rollback,
    saveBlob: saveBlob,
    downloadTemplate: downloadTemplate,
    openImport: openImport,
    onImportFile: onImportFile,
    exportRecipe: exportRecipe,
    showChainReport: showChainReport,
    showApprovals: showApprovals,
    decideApproval: decideApproval,
    showSchedules: showSchedules,
    refreshSchedules: refreshSchedules,
    openScheduleCreate: openScheduleCreate,
    saveSchedule: saveSchedule,
    toggleSchedule: toggleSchedule,
    removeSchedule: removeSchedule,
    recipeVerifyLabel: recipeVerifyLabel,
    statusText: statusText,
    statusColor: statusColor,
    executionStatus: executionStatus,
    formatDate: formatDate,
    confirmRemove: confirmRemove,
    remove: remove
  };
  const __refsList: Record<string, DynamicValue> = { "excelInput": __ref_excelInput, "deviceDataModel": __ref_deviceDataModel };
  const __refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = __refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && __refsList[key]) {__refsList[key].value = value;return true;}return false;} });
  const __i18nProxy: DynamicValue = { get locale() {return __locale.value;}, set locale(v: DynamicValue) {__locale.value = v;}, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
  const sfcVm: DynamicValue = new Proxy(__state, {
    get(target, key) {
      if (typeof key !== "string") return undefined;
      if (key in target) return target[key];
      if (key === "$route") return __route;
      if (key === "$router") return __router;
      if (key === "$store") return __vuex.store;
      if (key === "$refs") return __refs;
      if (key === "$t") return __t;
      if (key === "$te") return __te;
      if (key === "$tc") return __t;
      if (key === "$i18n") return __i18nProxy;
      if (key === "$EventBus") return __eventBus;
      if (key === "$emit") return __emitDecl;
      if (key === "$form") return { createForm: () => __createLegacyForm() };
      return undefined;
    },
    set(target, key, value) {
      if (typeof key === "string") {
        const desc = Object.getOwnPropertyDescriptor(target, key);
        if (desc && desc.set) {(target as DynamicValue)[key] = value;return true;}
        if (!(key in target)) {target[key] = value;return true;}
      }
      return true;
    }
  });
  loading.value = false;
  saving.value = false;
  recipes.value = [];
  editorVisible.value = false;
  editing.value = false;
  editingUuid.value = "";
  draft.value = {
    name: "",
    recipeNo: "",
    description: "",
    version: "",
    stopOnError: true,
    requireApproval: false,
    items: []
  };
  feedbackTarget.value = null;
  executionVisible.value = false;
  executionLoading.value = false;
  executions.value = [];
  currentExecutionRecipe.value = null;
  versionVisible.value = false;
  versionLoading.value = false;
  versions.value = [];
  currentVersionRecipe.value = null;
  detailVisible.value = false;
  detailLoading.value = false;
  details.value = [];
  batchVisible.value = false;
  downloadBatchNo.value = "";
  currentDownloadRecipe.value = null;
  approvalVisible.value = false;
  approvalLoading.value = false;
  approvals.value = [];
  currentApprovalRecipe.value = null;
  scheduleVisible.value = false;
  scheduleLoading.value = false;
  schedules.value = [];
  currentScheduleRecipe.value = null;
  scheduleEditorVisible.value = false;
  scheduleSaving.value = false;
  scheduleDraft.value = {
    name: "",
    cronExpression: "",
    batchNo: ""
  };
  chainVisible.value = false;
  chainReport.value = {};
  recipeColumns.value = [{
    title: sfcVm.$t("recipe.name"),
    dataIndex: "name",
    key: "name",
    width: 200
  }, {
    title: sfcVm.$t("recipe.recipeNo"),
    dataIndex: "recipeNo",
    key: "recipeNo",
    width: 110
  }, {
    title: sfcVm.$t("recipe.status"),
    dataIndex: "status",
    key: "status",
    scopedSlots: {
      customRender: "status"
    },
    width: 100
  }, {
    title: sfcVm.$t("recipe.parameterCount"),
    key: "parameterCount",
    scopedSlots: {
      customRender: "parameterCount"
    },
    width: 110
  }, {
    title: sfcVm.$t("recipe.publishedVersion"),
    dataIndex: "publishedVersion",
    key: "publishedVersion",
    width: 100
  }, {
    title: sfcVm.$t("recipe.updatedAt"),
    dataIndex: "updatedAt",
    key: "updatedAt",
    scopedSlots: {
      customRender: "updatedAt"
    },
    width: 190
  }, {
    title: sfcVm.$t("recipe.action"),
    key: "actions",
    scopedSlots: {
      customRender: "recipeActions"
    },
    width: 300
  }];
  parameterColumns.value = [{
    title: sfcVm.$t("recipe.parameterName"),
    key: "parameterName",
    scopedSlots: {
      customRender: "parameterName"
    },
    width: 150
  }, {
    title: sfcVm.$t("recipe.device"),
    key: "deviceName",
    scopedSlots: {
      customRender: "deviceName"
    },
    width: 150
  }, {
    title: sfcVm.$t("recipe.variable"),
    key: "dataName",
    scopedSlots: {
      customRender: "dataName"
    },
    width: 150
  }, {
    title: sfcVm.$t("recipe.setpoint"),
    key: "setpoint",
    scopedSlots: {
      customRender: "setpoint"
    },
    width: 130
  }, {
    title: sfcVm.$t("recipe.unit"),
    key: "unit",
    scopedSlots: {
      customRender: "unit"
    },
    width: 90
  }, {
    title: sfcVm.$t("recipe.minimumValue"),
    key: "minimumValue",
    scopedSlots: {
      customRender: "minimumValue"
    },
    width: 100
  }, {
    title: sfcVm.$t("recipe.maximumValue"),
    key: "maximumValue",
    scopedSlots: {
      customRender: "maximumValue"
    },
    width: 100
  }, {
    title: sfcVm.$t("recipe.verify"),
    key: "verify",
    scopedSlots: {
      customRender: "verify"
    },
    width: 90
  }, {
    title: sfcVm.$t("recipe.feedbackPointKey"),
    key: "feedbackPointKey",
    scopedSlots: {
      customRender: "feedbackPointKey"
    },
    width: 150
  }, {
    title: sfcVm.$t("recipe.tolerance"),
    key: "tolerance",
    scopedSlots: {
      customRender: "tolerance"
    },
    width: 90
  }, {
    title: sfcVm.$t("recipe.verifyDelayMs"),
    key: "verifyDelayMs",
    scopedSlots: {
      customRender: "verifyDelayMs"
    },
    width: 110
  }, {
    title: sfcVm.$t("recipe.timeoutMs"),
    key: "timeoutMs",
    scopedSlots: {
      customRender: "timeoutMs"
    },
    width: 110
  }, {
    title: sfcVm.$t("recipe.retryCount"),
    key: "retryCount",
    scopedSlots: {
      customRender: "retryCount"
    },
    width: 90
  }, {
    title: sfcVm.$t("recipe.action"),
    key: "actions",
    scopedSlots: {
      customRender: "parameterActions"
    },
    width: 90
  }];
  executionColumns.value = [{
    title: sfcVm.$t("recipe.status"),
    dataIndex: "status",
    key: "status",
    scopedSlots: {
      customRender: "executionStatus"
    },
    width: 100
  }, {
    title: sfcVm.$t("recipe.batchNo"),
    dataIndex: "batchNo",
    key: "batchNo",
    scopedSlots: {
      customRender: "executionBatchNo"
    }
  }, {
    title: sfcVm.$t("recipe.total"),
    dataIndex: "total",
    key: "total",
    width: 90
  }, {
    title: sfcVm.$t("recipe.succeeded"),
    dataIndex: "succeeded",
    key: "succeeded",
    width: 70
  }, {
    title: sfcVm.$t("recipe.failed"),
    dataIndex: "failed",
    key: "failed",
    width: 70
  }, {
    title: sfcVm.$t("recipe.startedAt"),
    dataIndex: "startedAt",
    key: "startedAt",
    scopedSlots: {
      customRender: "startedAt"
    }
  }, {
    title: sfcVm.$t("recipe.finishedAt"),
    dataIndex: "finishedAt",
    key: "finishedAt",
    scopedSlots: {
      customRender: "finishedAt"
    }
  }, {
    title: sfcVm.$t("recipe.action"),
    key: "actions",
    scopedSlots: {
      customRender: "executionActions"
    },
    width: 110
  }];
  versionColumns.value = [{
    title: sfcVm.$t("recipe.version"),
    dataIndex: "version",
    key: "version",
    width: 90
  }, {
    title: sfcVm.$t("recipe.publishedAt"),
    dataIndex: "publishedAt",
    key: "publishedAt",
    scopedSlots: {
      customRender: "versionPublishedAt"
    }
  }, {
    title: sfcVm.$t("recipe.publishedBy"),
    dataIndex: "publishedByName",
    key: "publishedBy",
    scopedSlots: {
      customRender: "versionPublisher"
    }
  }, {
    title: sfcVm.$t("recipe.action"),
    key: "actions",
    scopedSlots: {
      customRender: "versionActions"
    },
    width: 120
  }];
  detailColumns.value = [{
    title: sfcVm.$t("recipe.device"),
    dataIndex: "deviceKey",
    key: "deviceKey",
    scopedSlots: {
      customRender: "detailDevice"
    }
  }, {
    title: sfcVm.$t("recipe.variable"),
    dataIndex: "pointKey",
    key: "pointKey",
    scopedSlots: {
      customRender: "detailPoint"
    }
  }, {
    title: sfcVm.$t("recipe.setpoint"),
    dataIndex: "value",
    key: "value"
  }, {
    title: sfcVm.$t("recipe.actualValue"),
    dataIndex: "actualValue",
    key: "actualValue"
  }, {
    title: sfcVm.$t("recipe.verified"),
    dataIndex: "verified",
    key: "verified",
    scopedSlots: {
      customRender: "verifiedRender"
    }
  }, {
    title: sfcVm.$t("recipe.attempts"),
    dataIndex: "attempts",
    key: "attempts",
    scopedSlots: {
      customRender: "attemptsRender"
    },
    width: 90
  }, {
    title: sfcVm.$t("recipe.status"),
    dataIndex: "success",
    key: "success",
    scopedSlots: {
      customRender: "itemSuccessRender"
    },
    width: 90
  }];
  approvalColumns.value = [{
    title: sfcVm.$t("recipe.version"),
    dataIndex: "version",
    key: "version",
    scopedSlots: {
      customRender: "approvalVersion"
    }
  }, {
    title: sfcVm.$t("recipe.decision"),
    dataIndex: "decision",
    key: "decision",
    scopedSlots: {
      customRender: "decisionRender"
    },
    width: 100
  }, {
    title: sfcVm.$t("recipe.approvedBy"),
    dataIndex: "approvedByName",
    key: "approvedBy",
    scopedSlots: {
      customRender: "approvalApprover"
    }
  }, {
    title: sfcVm.$t("recipe.comment"),
    dataIndex: "comment",
    key: "comment"
  }, {
    title: sfcVm.$t("recipe.decidedAt"),
    dataIndex: "decidedAt",
    key: "decidedAt",
    scopedSlots: {
      customRender: "decidedAtRender"
    }
  }, {
    title: sfcVm.$t("recipe.action"),
    key: "actions",
    scopedSlots: {
      customRender: "approvalActions"
    },
    width: 160
  }];
  scheduleColumns.value = [{
    title: sfcVm.$t("recipe.scheduleName"),
    dataIndex: "name",
    key: "name"
  }, {
    title: sfcVm.$t("recipe.cron"),
    dataIndex: "cronExpression",
    key: "cronExpression"
  }, {
    title: sfcVm.$t("recipe.batchNo"),
    dataIndex: "batchNo",
    key: "batchNo"
  }, {
    title: sfcVm.$t("recipe.enabled"),
    dataIndex: "enabled",
    key: "enabled",
    scopedSlots: {
      customRender: "enabledRender"
    },
    width: 90
  }, {
    title: sfcVm.$t("recipe.lastRun"),
    dataIndex: "lastRunAt",
    key: "lastRunAt",
    scopedSlots: {
      customRender: "lastRunRender"
    }
  }, {
    title: sfcVm.$t("recipe.action"),
    key: "actions",
    scopedSlots: {
      customRender: "scheduleActions"
    },
    width: 90
  }];
  chainColumns.value = [{
    title: sfcVm.$t("recipe.executionDetail"),
    dataIndex: "executionUuid",
    key: "executionUuid"
  }, {
    title: sfcVm.$t("recipe.reason"),
    dataIndex: "reason",
    key: "reason"
  }];
  __onMounted(function () {
    sfcVm.loadRecipes();
  });

  return {
    __getPath,
    deviceDataModel,
    __route,
    __router,
    __t,
    __te,
    __locale,
    __vuex,
    __form_ref_form,
    form,
    __ref_excelInput,
    __ref_deviceDataModel,
    loading,
    saving,
    recipes,
    editorVisible,
    editing,
    editingUuid,
    draft,
    feedbackTarget,
    executionVisible,
    executionLoading,
    executions,
    currentExecutionRecipe,
    versionVisible,
    versionLoading,
    versions,
    currentVersionRecipe,
    detailVisible,
    detailLoading,
    details,
    batchVisible,
    downloadBatchNo,
    currentDownloadRecipe,
    approvalVisible,
    approvalLoading,
    approvals,
    currentApprovalRecipe,
    scheduleVisible,
    scheduleLoading,
    schedules,
    currentScheduleRecipe,
    scheduleEditorVisible,
    scheduleSaving,
    scheduleDraft,
    chainVisible,
    chainReport,
    recipeColumns,
    parameterColumns,
    executionColumns,
    versionColumns,
    detailColumns,
    approvalColumns,
    scheduleColumns,
    chainColumns,
    loadRecipes,
    normalizeRecipe,
    normalizeItem,
    openCreate,
    openEdit,
    closeEditor,
    openPointPicker,
    pickFeedbackPoint,
    clearFeedbackPoint,
    onPointSelected,
    removeParameter,
    validateDraft,
    ensureSuccess,
    saveRecipe,
    publish,
    download,
    confirmDownload,
    showExecutions,
    showExecutionDetail,
    showVersions,
    rollback,
    saveBlob,
    downloadTemplate,
    openImport,
    onImportFile,
    exportRecipe,
    showChainReport,
    showApprovals,
    decideApproval,
    showSchedules,
    refreshSchedules,
    openScheduleCreate,
    saveSchedule,
    toggleSchedule,
    removeSchedule,
    recipeVerifyLabel,
    statusText,
    statusColor,
    executionStatus,
    formatDate,
    confirmRemove,
    remove,
    __state,
    __refsList,
    __refs,
    __i18nProxy,
    sfcVm,
  };
}

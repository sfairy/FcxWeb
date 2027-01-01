/* eslint-disable */
// Extracted setup logic for frontend/src/views/device/DataRecipe.vue
import { ref as __ref, computed as __computed, watch as __watch, provide as __provide, onMounted as __onMounted, onActivated as __onActivated, onBeforeUnmount as __onBeforeUnmount, onUnmounted as __onUnmounted, onUpdated as __onUpdated, onDeactivated as __onDeactivated, nextTick as __nextTick } from "vue";
import { useRoute as __useRoute, useRouter as __useRouter, onBeforeRouteLeave as __onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat as __createPiniaCompat } from "@/composables/usePiniaCompat";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { eventBus as __eventBus } from "@/utils/event-bus";
import { createLegacyForm as __createLegacyForm } from "@/composables/useForm";
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
import DeviceDataModelComponent from "@/components/device/DeviceDataModel.vue";
import CronEditor from "@/components/device/CronEditor.vue";
import { toPair } from "@/utils/common/collection";
import { toArray } from "@/utils/common/collection";
import * as dataRecipeApi from "@/api/services/DataRecipeApi";
import * as recipemodelMod from "@/features/device/recipes/RecipeModel";
import * as recipelifecycleMod from "@/features/device/recipes/RecipeLifecycle";
import * as recipeapprovalsMod from "@/features/device/recipes/RecipeApprovals";
import * as recipeschedulesMod from "@/features/device/recipes/RecipeSchedules";
import type { DynamicValue } from "@/types/dynamic";
type Value = ReturnType<typeof JSON.parse>;
import { setProperty as __setProperty, deleteProperty as __deleteProperty } from "@/utils/common/collection";
import * as dateUtils from "@/utils/date";

export function useDeviceDataRecipeLogic(__emitDecl?: Value) {
  function __getPath(obj: Value, pathValue: string): Value {const parts: DynamicValue = pathValue.split(".");let cur: DynamicValue = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
  const deviceDataModel: DynamicValue = DeviceDataModelComponent;
  const __route: DynamicValue = __useRoute();
  const __router: DynamicValue = __useRouter();
  const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
  const __vuex: DynamicValue = __createPiniaCompat();
  const __form_ref_form: DynamicValue = __ref(null);
  const form: DynamicValue = __createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, Value>;
  const __ref_excelInput: DynamicValue = __ref(null);
  const __ref_deviceDataModel: DynamicValue = __ref(null);
  const loading: DynamicValue = __ref<Value>(undefined);
  const saving: DynamicValue = __ref<Value>(undefined);
  const recipes: DynamicValue = __ref<Value>(undefined);
  const editorVisible: DynamicValue = __ref<Value>(undefined);
  const editing: DynamicValue = __ref<Value>(undefined);
  const editingUuid: DynamicValue = __ref<Value>(undefined);
  const draft: DynamicValue = __ref<Value>(undefined);
  const feedbackTarget: DynamicValue = __ref<Value>(undefined);
  const executionVisible: DynamicValue = __ref<Value>(undefined);
  const executionLoading: DynamicValue = __ref<Value>(undefined);
  const executions: DynamicValue = __ref<Value>(undefined);
  const currentExecutionRecipe: DynamicValue = __ref<Value>(undefined);
  const versionVisible: DynamicValue = __ref<Value>(undefined);
  const versionLoading: DynamicValue = __ref<Value>(undefined);
  const versions: DynamicValue = __ref<Value>(undefined);
  const currentVersionRecipe: DynamicValue = __ref<Value>(undefined);
  const detailVisible: DynamicValue = __ref<Value>(undefined);
  const detailLoading: DynamicValue = __ref<Value>(undefined);
  const details: DynamicValue = __ref<Value>(undefined);
  const batchVisible: DynamicValue = __ref<Value>(undefined);
  const downloadBatchNo: DynamicValue = __ref<Value>(undefined);
  const currentDownloadRecipe: DynamicValue = __ref<Value>(undefined);
  const approvalVisible: DynamicValue = __ref<Value>(undefined);
  const approvalLoading: DynamicValue = __ref<Value>(undefined);
  const approvals: DynamicValue = __ref<Value>(undefined);
  const currentApprovalRecipe: DynamicValue = __ref<Value>(undefined);
  const scheduleVisible: DynamicValue = __ref<Value>(undefined);
  const scheduleLoading: DynamicValue = __ref<Value>(undefined);
  const schedules: DynamicValue = __ref<Value>(undefined);
  const currentScheduleRecipe: DynamicValue = __ref<Value>(undefined);
  const scheduleEditorVisible: DynamicValue = __ref<Value>(undefined);
  const scheduleSaving: DynamicValue = __ref<Value>(undefined);
  const scheduleDraft: DynamicValue = __ref<Value>(undefined);
  const chainVisible: DynamicValue = __ref<Value>(undefined);
  const chainReport: DynamicValue = __ref<Value>(undefined);
  const recipeColumns: DynamicValue = __ref<Value>(undefined);
  const parameterColumns: DynamicValue = __ref<Value>(undefined);
  const executionColumns: DynamicValue = __ref<Value>(undefined);
  const versionColumns: DynamicValue = __ref<Value>(undefined);
  const detailColumns: DynamicValue = __ref<Value>(undefined);
  const approvalColumns: DynamicValue = __ref<Value>(undefined);
  const scheduleColumns: DynamicValue = __ref<Value>(undefined);
  const chainColumns: DynamicValue = __ref<Value>(undefined);
  function loadRecipes() {
    return recipelifecycleMod.loadRecipes.apply(__state, arguments as Value);
  }
  function normalizeRecipe(fieldValue?: DynamicValue) {
    return recipemodelMod.normalizeRecipe.apply(__state, arguments as Value);
  }
  function normalizeItem(fieldValue?: DynamicValue, fieldValue2?: DynamicValue) {
    return recipemodelMod.normalizeItem.apply(__state, arguments as Value);
  }
  function openCreate() {
    return recipelifecycleMod.openCreate.apply(__state, arguments as Value);
  }
  function openEdit(recordItem: Value) {
    return recipelifecycleMod.openEdit.apply(__state, arguments as Value);
  }
  function closeEditor() {
    return recipelifecycleMod.closeEditor.apply(__state, arguments as Value);
  }
  function openPointPicker() {
    __state.feedbackTarget = null;
    __state.$refs.deviceDataModel.showDataModal();
  }
  function pickFeedbackPoint(fieldValue?: DynamicValue) {
    __state.feedbackTarget = fieldValue;
    __state.$refs.deviceDataModel.showDataModal();
  }
  function clearFeedbackPoint(feedbackPointKeyValue: Value) {
    feedbackPointKeyValue.feedbackPointKey = "";
    feedbackPointKeyValue.feedbackName = "";
  }
  function onPointSelected(recordInfo: Value) {
    if (recordInfo && -1 === recordInfo.DeviceType && recordInfo.DeviceSN && recordInfo.uuid) {
      if (__state.feedbackTarget) {
        var feedbackTargetValue: DynamicValue = __state.feedbackTarget;
        return __state.feedbackTarget = null, recordInfo.DeviceSN !== feedbackTargetValue.deviceKey ? void __message.error(__state.$t("recipe.feedbackDeviceMismatch")) : (__setProperty(feedbackTargetValue, "feedbackPointKey", recordInfo.uuid), __setProperty(feedbackTargetValue, "feedbackName", recordInfo.name), void __message.success(__state.$t("recipe.feedbackPointSelected")));
      }
      __state.draft.items.some(function (entryItem?: DynamicValue) {
        return entryItem.deviceKey === recordInfo.DeviceSN && entryItem.pointKey === recordInfo.uuid;
      }) ? __message.warning(__state.$t("recipe.parameterAlreadyAdded")) : __state.draft.items.push(__state.normalizeItem({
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
      }, __state.draft.items.length));
    } else __message.error(__state.$t("recipe.selectRealtimeVariable"));
  }
  function removeParameter(keyValue: Value) {
    __state.draft.items = __state.draft.items.filter(function (entryItem?: DynamicValue) {
      return entryItem._key !== keyValue._key;
    });
    __state.draft.items.forEach(function (entryItem?: DynamicValue, itemIndex?: Value) {
      entryItem.order = itemIndex + 1;
    });
  }
  function validateDraft() {
    return recipemodelMod.validateDraft.apply(__state, arguments as Value);
  }
  function ensureSuccess(response: Value) {
    var selectedValue: DynamicValue = response && response.data ? response.data : response;
    if (!selectedValue || selectedValue.code !== 0 && selectedValue.code !== 200) throw new Error(selectedValue && selectedValue.msg || __state.$t("recipe.operationFailed"));
    return selectedValue;
  }
  function saveRecipe() {
    return recipelifecycleMod.saveRecipe.apply(__state, arguments as Value);
  }
  function publish(recordEntry: Value) {
    return recipelifecycleMod.publish.apply(__state, arguments as Value);
  }
  function download(draftValue: Value) {
    __state.currentDownloadRecipe = draftValue;
    __state.downloadBatchNo = draftValue.draft && draftValue.draft.batchNo || "";
    __state.batchVisible = true;
  }
  function confirmDownload() {
    var componentInstance: DynamicValue = __state;
    return runTask(getTaskRuntime().mark(function resolveValue() {
      var fieldValue: DynamicValue, fieldValue2: DynamicValue;
      return getTaskRuntime().wrap(function (loopCursor?: DynamicValue) {
        for (;;) switch (loopCursor.prev = loopCursor.next) {
          case 0:
            if (componentInstance.currentDownloadRecipe) {
              loopCursor.next = 2;
              break;
            }
            return loopCursor.abrupt("return");
          case 2:
            return fieldValue = componentInstance.currentDownloadRecipe, componentInstance.batchVisible = false, loopCursor.prev = 4, loopCursor.t0 = componentInstance, loopCursor.next = 8, dataRecipeApi.dataRecipeExecute(fieldValue.uuid, componentInstance.downloadBatchNo);
          case 8:
            return loopCursor.t1 = loopCursor.sent, fieldValue2 = loopCursor.t0.ensureSuccess.call(loopCursor.t0, loopCursor.t1).data, __message[fieldValue2 && fieldValue2.failed ? "warning" : "success"](fieldValue2 && fieldValue2.failed ? componentInstance.$t("recipe.downloadFailed") : componentInstance.$t("recipe.downloaded")), loopCursor.next = 13, componentInstance.loadRecipes();
          case 13:
            loopCursor.next = 18;
            break;
          case 15:
            loopCursor.prev = 15;
            loopCursor.t2 = loopCursor.catch(4);
            __message.error(loopCursor.t2.message || componentInstance.$t("recipe.downloadFailed"));
          case 18:
          case "end":
            return loopCursor.stop();
        }
      }, resolveValue, null, [[4, 15]]);
    }))();
  }
  function showExecutions(entityRecord: Value) {
    var componentInstance: DynamicValue = __state;
    return runTask(getTaskRuntime().mark(function resolveValue() {
      return getTaskRuntime().wrap(function (loopCursor?: DynamicValue) {
        for (;;) switch (loopCursor.prev = loopCursor.next) {
          case 0:
            return componentInstance.currentExecutionRecipe = entityRecord, componentInstance.executionVisible = true, componentInstance.executionLoading = true, loopCursor.prev = 3, loopCursor.t1 = componentInstance, loopCursor.next = 7, dataRecipeApi.dataRecipeExecutions(entityRecord.uuid);
          case 7:
            if (loopCursor.t2 = loopCursor.sent, loopCursor.t0 = loopCursor.t1.ensureSuccess.call(loopCursor.t1, loopCursor.t2).data, loopCursor.t0) {
              loopCursor.next = 11;
              break;
            }
            loopCursor.t0 = [];
          case 11:
            componentInstance.executions = loopCursor.t0;
            loopCursor.next = 17;
            break;
          case 14:
            loopCursor.prev = 14;
            loopCursor.t3 = loopCursor.catch(3);
            __message.error(loopCursor.t3.message || componentInstance.$t("recipe.recordLoadFailed"));
          case 17:
            return loopCursor.prev = 17, componentInstance.executionLoading = false, loopCursor.finish(17);
          case 20:
          case "end":
            return loopCursor.stop();
        }
      }, resolveValue, null, [[3, 14, 17, 20]]);
    }))();
  }
  function showExecutionDetail(optionRecord: Value) {
    var componentInstance: DynamicValue = __state;
    return runTask(getTaskRuntime().mark(function resolveValue() {
      var fieldValue: DynamicValue;
      return getTaskRuntime().wrap(function (loopCursor?: DynamicValue) {
        for (;;) switch (loopCursor.prev = loopCursor.next) {
          case 0:
            if (componentInstance.currentExecutionRecipe) {
              loopCursor.next = 2;
              break;
            }
            return loopCursor.abrupt("return");
          case 2:
            return componentInstance.detailVisible = true, componentInstance.detailLoading = true, loopCursor.prev = 4, loopCursor.t0 = componentInstance, loopCursor.next = 8, dataRecipeApi.dataRecipeGetExecution(componentInstance.currentExecutionRecipe.uuid, optionRecord.uuid);
          case 8:
            loopCursor.t1 = loopCursor.sent;
            fieldValue = loopCursor.t0.ensureSuccess.call(loopCursor.t0, loopCursor.t1);
            componentInstance.details = fieldValue.data && fieldValue.data.items ? fieldValue.data.items : [];
            loopCursor.next = 17;
            break;
          case 13:
            loopCursor.prev = 13;
            loopCursor.t2 = loopCursor.catch(4);
            componentInstance.details = [];
            __message.error(loopCursor.t2.message || componentInstance.$t("recipe.recordLoadFailed"));
          case 17:
            return loopCursor.prev = 17, componentInstance.detailLoading = false, loopCursor.finish(17);
          case 20:
          case "end":
            return loopCursor.stop();
        }
      }, resolveValue, null, [[4, 13, 17, 20]]);
    }))();
  }
  function showVersions(currentRecord: Value) {
    return recipeapprovalsMod.showVersions.apply(__state, arguments as Value);
  }
  function rollback(selectedRecord: Value) {
    return recipelifecycleMod.rollback.apply(__state, arguments as Value);
  }
  function saveBlob(response?: DynamicValue, fieldValue?: DynamicValue) {
    var selectedValue: DynamicValue = response && void 0 !== response.data ? response.data : response,
      selectedValue2: DynamicValue = selectedValue instanceof Blob ? selectedValue : new Blob([selectedValue]),
      createObjectURLValue: DynamicValue = URL.createObjectURL(selectedValue2),
      createElementValue: DynamicValue = document.createElement("a");
    createElementValue.href = createObjectURLValue;
    createElementValue.download = fieldValue;
    document.body.appendChild(createElementValue);
    createElementValue.click();
    document.body.removeChild(createElementValue);
    URL.revokeObjectURL(createObjectURLValue);
  }
  function downloadTemplate() {
    var componentInstance: DynamicValue = __state;
    return runTask(getTaskRuntime().mark(function resolveValue() {
      var fieldValue: DynamicValue;
      return getTaskRuntime().wrap(function (loopCursor?: DynamicValue) {
        for (;;) switch (loopCursor.prev = loopCursor.next) {
          case 0:
            return loopCursor.prev = 0, loopCursor.next = 3, dataRecipeApi.dataRecipeTemplate();
          case 3:
            fieldValue = loopCursor.sent;
            componentInstance.saveBlob(fieldValue, "recipe-template.xlsx");
            loopCursor.next = 10;
            break;
          case 7:
            loopCursor.prev = 7;
            loopCursor.t0 = loopCursor.catch(0);
            __message.error(loopCursor.t0.message || componentInstance.$t("recipe.operationFailed"));
          case 10:
          case "end":
            return loopCursor.stop();
        }
      }, resolveValue, null, [[0, 7]]);
    }))();
  }
  function openImport() {
    __state.$refs.excelInput.value = "";
    __state.$refs.excelInput.click();
  }
  function onImportFile(event: Value) {
    var componentInstance: DynamicValue = __state;
    return runTask(getTaskRuntime().mark(function resolveValue() {
      var fieldValue: DynamicValue, fieldValue2: DynamicValue, fieldValue3: DynamicValue, fieldValue4: DynamicValue;
      return getTaskRuntime().wrap(function (loopCursor?: DynamicValue) {
        for (;;) switch (loopCursor.prev = loopCursor.next) {
          case 0:
            if (fieldValue = event.target.files && event.target.files[0]) {
              loopCursor.next = 3;
              break;
            }
            return loopCursor.abrupt("return");
          case 3:
            return loopCursor.prev = 3, loopCursor.t0 = componentInstance, loopCursor.next = 7, dataRecipeApi.dataRecipeImport(fieldValue);
          case 7:
            loopCursor.t1 = loopCursor.sent;
            fieldValue2 = loopCursor.t0.ensureSuccess.call(loopCursor.t0, loopCursor.t1);
            fieldValue3 = fieldValue2.data || {};
            fieldValue4 = fieldValue3.definition || {};
            componentInstance.editing = false;
            componentInstance.editingUuid = "";
            componentInstance.draft = Object.assign({
              name: "",
              recipeNo: "",
              description: "",
              version: "",
              stopOnError: true,
              requireApproval: false,
              items: []
            }, {
              name: fieldValue4.name || fieldValue.name.replace(/\.xlsx$/i, ""),
              recipeNo: fieldValue4.recipeNo || "",
              description: fieldValue4.description || "",
              version: "",
              requireApproval: false,
              batchNo: fieldValue3.batchNo || "",
              items: (fieldValue4.items || []).map(componentInstance.normalizeItem)
            });
            componentInstance.editorVisible = true;
            __message.success(componentInstance.$t("recipe.importSuccess"));
            loopCursor.next = 21;
            break;
          case 18:
            loopCursor.prev = 18;
            loopCursor.t2 = loopCursor.catch(3);
            __message.error(loopCursor.t2.message || componentInstance.$t("recipe.importFailed"));
          case 21:
          case "end":
            return loopCursor.stop();
        }
      }, resolveValue, null, [[3, 18]]);
    }))();
  }
  function exportRecipe(recordItem?: DynamicValue) {
    var cachedComponentState: DynamicValue = __state;
    return runTask(getTaskRuntime().mark(function resolveValue() {
      var fieldValue: DynamicValue;
      return getTaskRuntime().wrap(function (loopCursor?: DynamicValue) {
        for (;;) switch (loopCursor.prev = loopCursor.next) {
          case 0:
            return loopCursor.prev = 0, loopCursor.next = 3, dataRecipeApi.dataRecipeExport(recordItem.uuid);
          case 3:
            fieldValue = loopCursor.sent;
            cachedComponentState.saveBlob(fieldValue, "recipe-" + recordItem.uuid + ".xlsx");
            loopCursor.next = 10;
            break;
          case 7:
            loopCursor.prev = 7;
            loopCursor.t0 = loopCursor.catch(0);
            __message.error(loopCursor.t0.message || cachedComponentState.$t("recipe.operationFailed"));
          case 10:
          case "end":
            return loopCursor.stop();
        }
      }, resolveValue, null, [[0, 7]]);
    }))();
  }
  function showChainReport() {
    return recipeapprovalsMod.showChainReport.apply(__state, arguments as Value);
  }
  function showApprovals(recordItem?: DynamicValue) {
    return recipeapprovalsMod.showApprovals.apply(__state, arguments as Value);
  }
  function decideApproval(versionUuidValue: Value, fieldValue?: DynamicValue) {
    return recipeapprovalsMod.decideApproval.apply(__state, arguments as Value);
  }
  function showSchedules(fieldValue?: DynamicValue) {
    return recipeschedulesMod.showSchedules.apply(__state, arguments as Value);
  }
  function refreshSchedules() {
    return recipeschedulesMod.refreshSchedules.apply(__state, arguments as Value);
  }
  function openScheduleCreate() {
    return recipeschedulesMod.openScheduleCreate.apply(__state, arguments as Value);
  }
  function saveSchedule() {
    return recipeschedulesMod.saveSchedule.apply(__state, arguments as Value);
  }
  function toggleSchedule(recordItem?: DynamicValue, fieldValue?: DynamicValue) {
    return recipeschedulesMod.toggleSchedule.apply(__state, arguments as Value);
  }
  function removeSchedule(recordItem?: DynamicValue) {
    return recipeschedulesMod.removeSchedule.apply(__state, arguments as Value);
  }
  function recipeVerifyLabel(recordItem?: DynamicValue) {
    return recordItem.value ? recordItem.verified ? __state.$t("recipe.verified") : __state.$t("recipe.verifyNo") : "-";
  }
  function statusText(fieldValue?: DynamicValue) {
    return fieldValue === 1 ? __state.$t("recipe.published") : fieldValue === 5 ? __state.$t("recipe.approvePending") : fieldValue === 2 ? __state.$t("recipe.failed") : fieldValue === 4 ? __state.$t("recipe.running") : __state.$t("recipe.draft");
  }
  function statusColor(fieldValue?: DynamicValue) {
    return fieldValue === 1 ? "green" : fieldValue === 2 ? "red" : fieldValue === 5 ? "blue" : fieldValue === 4 ? "cyan" : "orange";
  }
  function executionStatus(fieldValue?: DynamicValue) {
    return fieldValue === 3 ? __state.$t("recipe.success") : fieldValue === 2 ? __state.$t("recipe.failed") : __state.$t("recipe.running");
  }
  function formatDate(fieldValue?: DynamicValue) {
    return fieldValue ? dateUtils.formatDateTimeValue(fieldValue, "yyyy-MM-dd hh:mm:ss") : "-";
  }
  function confirmRemove(fieldValue?: DynamicValue) {
    return recipelifecycleMod.confirmRemove.apply(__state, arguments as Value);
  }
  function remove(recordItem?: DynamicValue) {
    return recipelifecycleMod.remove.apply(__state, arguments as Value);
  }
  const __state: Record<string, Value> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return __refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return __eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => __createLegacyForm() }; }, 
    get loading() {return loading.value;},
    set loading(v: Value) {loading.value = v;},
    get saving() {return saving.value;},
    set saving(v: Value) {saving.value = v;},
    get recipes() {return recipes.value;},
    set recipes(v: Value) {recipes.value = v;},
    get editorVisible() {return editorVisible.value;},
    set editorVisible(v: Value) {editorVisible.value = v;},
    get editing() {return editing.value;},
    set editing(v: Value) {editing.value = v;},
    get editingUuid() {return editingUuid.value;},
    set editingUuid(v: Value) {editingUuid.value = v;},
    get draft() {return draft.value;},
    set draft(v: Value) {draft.value = v;},
    get feedbackTarget() {return feedbackTarget.value;},
    set feedbackTarget(v: Value) {feedbackTarget.value = v;},
    get executionVisible() {return executionVisible.value;},
    set executionVisible(v: Value) {executionVisible.value = v;},
    get executionLoading() {return executionLoading.value;},
    set executionLoading(v: Value) {executionLoading.value = v;},
    get executions() {return executions.value;},
    set executions(v: Value) {executions.value = v;},
    get currentExecutionRecipe() {return currentExecutionRecipe.value;},
    set currentExecutionRecipe(v: Value) {currentExecutionRecipe.value = v;},
    get versionVisible() {return versionVisible.value;},
    set versionVisible(v: Value) {versionVisible.value = v;},
    get versionLoading() {return versionLoading.value;},
    set versionLoading(v: Value) {versionLoading.value = v;},
    get versions() {return versions.value;},
    set versions(v: Value) {versions.value = v;},
    get currentVersionRecipe() {return currentVersionRecipe.value;},
    set currentVersionRecipe(v: Value) {currentVersionRecipe.value = v;},
    get detailVisible() {return detailVisible.value;},
    set detailVisible(v: Value) {detailVisible.value = v;},
    get detailLoading() {return detailLoading.value;},
    set detailLoading(v: Value) {detailLoading.value = v;},
    get details() {return details.value;},
    set details(v: Value) {details.value = v;},
    get batchVisible() {return batchVisible.value;},
    set batchVisible(v: Value) {batchVisible.value = v;},
    get downloadBatchNo() {return downloadBatchNo.value;},
    set downloadBatchNo(v: Value) {downloadBatchNo.value = v;},
    get currentDownloadRecipe() {return currentDownloadRecipe.value;},
    set currentDownloadRecipe(v: Value) {currentDownloadRecipe.value = v;},
    get approvalVisible() {return approvalVisible.value;},
    set approvalVisible(v: Value) {approvalVisible.value = v;},
    get approvalLoading() {return approvalLoading.value;},
    set approvalLoading(v: Value) {approvalLoading.value = v;},
    get approvals() {return approvals.value;},
    set approvals(v: Value) {approvals.value = v;},
    get currentApprovalRecipe() {return currentApprovalRecipe.value;},
    set currentApprovalRecipe(v: Value) {currentApprovalRecipe.value = v;},
    get scheduleVisible() {return scheduleVisible.value;},
    set scheduleVisible(v: Value) {scheduleVisible.value = v;},
    get scheduleLoading() {return scheduleLoading.value;},
    set scheduleLoading(v: Value) {scheduleLoading.value = v;},
    get schedules() {return schedules.value;},
    set schedules(v: Value) {schedules.value = v;},
    get currentScheduleRecipe() {return currentScheduleRecipe.value;},
    set currentScheduleRecipe(v: Value) {currentScheduleRecipe.value = v;},
    get scheduleEditorVisible() {return scheduleEditorVisible.value;},
    set scheduleEditorVisible(v: Value) {scheduleEditorVisible.value = v;},
    get scheduleSaving() {return scheduleSaving.value;},
    set scheduleSaving(v: Value) {scheduleSaving.value = v;},
    get scheduleDraft() {return scheduleDraft.value;},
    set scheduleDraft(v: Value) {scheduleDraft.value = v;},
    get chainVisible() {return chainVisible.value;},
    set chainVisible(v: Value) {chainVisible.value = v;},
    get chainReport() {return chainReport.value;},
    set chainReport(v: Value) {chainReport.value = v;},
    get recipeColumns() {return recipeColumns.value;},
    set recipeColumns(v: Value) {recipeColumns.value = v;},
    get parameterColumns() {return parameterColumns.value;},
    set parameterColumns(v: Value) {parameterColumns.value = v;},
    get executionColumns() {return executionColumns.value;},
    set executionColumns(v: Value) {executionColumns.value = v;},
    get versionColumns() {return versionColumns.value;},
    set versionColumns(v: Value) {versionColumns.value = v;},
    get detailColumns() {return detailColumns.value;},
    set detailColumns(v: Value) {detailColumns.value = v;},
    get approvalColumns() {return approvalColumns.value;},
    set approvalColumns(v: Value) {approvalColumns.value = v;},
    get scheduleColumns() {return scheduleColumns.value;},
    set scheduleColumns(v: Value) {scheduleColumns.value = v;},
    get chainColumns() {return chainColumns.value;},
    set chainColumns(v: Value) {chainColumns.value = v;},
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
  const __refsList: Record<string, Value> = { "excelInput": __ref_excelInput, "deviceDataModel": __ref_deviceDataModel };
  const __refs: DynamicValue = new Proxy({}, { get(_target?: DynamicValue, key?: DynamicValue) {if (typeof key !== "string") return undefined;const holder: DynamicValue = __refsList[key];return holder ? holder.value : undefined;}, set(_target?: DynamicValue, key?: DynamicValue, value?: DynamicValue) {if (typeof key === "string" && __refsList[key]) {__refsList[key].value = value;return true;}return false;} });
  const __i18nProxy: Value = { get locale() { return __locale.value; }, set locale(v: Value) { __locale.value = v; }, t: (...args: Value[]) => (__t as Value)(...args) };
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
    title: __state.$t("recipe.name"),
    dataIndex: "name",
    key: "name",
    width: 200
  }, {
    title: __state.$t("recipe.recipeNo"),
    dataIndex: "recipeNo",
    key: "recipeNo",
    width: 110
  }, {
    title: __state.$t("recipe.status"),
    dataIndex: "status",
    key: "status",
    scopedSlots: {
      customRender: "status"
    },
    width: 100
  }, {
    title: __state.$t("recipe.parameterCount"),
    key: "parameterCount",
    scopedSlots: {
      customRender: "parameterCount"
    },
    width: 110
  }, {
    title: __state.$t("recipe.publishedVersion"),
    dataIndex: "publishedVersion",
    key: "publishedVersion",
    width: 100
  }, {
    title: __state.$t("recipe.updatedAt"),
    dataIndex: "updatedAt",
    key: "updatedAt",
    scopedSlots: {
      customRender: "updatedAt"
    },
    width: 190
  }, {
    title: __state.$t("recipe.action"),
    key: "actions",
    scopedSlots: {
      customRender: "recipeActions"
    },
    width: 300
  }];
  parameterColumns.value = [{
    title: __state.$t("recipe.parameterName"),
    key: "parameterName",
    scopedSlots: {
      customRender: "parameterName"
    },
    width: 150
  }, {
    title: __state.$t("recipe.device"),
    key: "deviceName",
    scopedSlots: {
      customRender: "deviceName"
    },
    width: 150
  }, {
    title: __state.$t("recipe.variable"),
    key: "dataName",
    scopedSlots: {
      customRender: "dataName"
    },
    width: 150
  }, {
    title: __state.$t("recipe.setpoint"),
    key: "setpoint",
    scopedSlots: {
      customRender: "setpoint"
    },
    width: 130
  }, {
    title: __state.$t("recipe.unit"),
    key: "unit",
    scopedSlots: {
      customRender: "unit"
    },
    width: 90
  }, {
    title: __state.$t("recipe.minimumValue"),
    key: "minimumValue",
    scopedSlots: {
      customRender: "minimumValue"
    },
    width: 100
  }, {
    title: __state.$t("recipe.maximumValue"),
    key: "maximumValue",
    scopedSlots: {
      customRender: "maximumValue"
    },
    width: 100
  }, {
    title: __state.$t("recipe.verify"),
    key: "verify",
    scopedSlots: {
      customRender: "verify"
    },
    width: 90
  }, {
    title: __state.$t("recipe.feedbackPointKey"),
    key: "feedbackPointKey",
    scopedSlots: {
      customRender: "feedbackPointKey"
    },
    width: 150
  }, {
    title: __state.$t("recipe.tolerance"),
    key: "tolerance",
    scopedSlots: {
      customRender: "tolerance"
    },
    width: 90
  }, {
    title: __state.$t("recipe.verifyDelayMs"),
    key: "verifyDelayMs",
    scopedSlots: {
      customRender: "verifyDelayMs"
    },
    width: 110
  }, {
    title: __state.$t("recipe.timeoutMs"),
    key: "timeoutMs",
    scopedSlots: {
      customRender: "timeoutMs"
    },
    width: 110
  }, {
    title: __state.$t("recipe.retryCount"),
    key: "retryCount",
    scopedSlots: {
      customRender: "retryCount"
    },
    width: 90
  }, {
    title: __state.$t("recipe.action"),
    key: "actions",
    scopedSlots: {
      customRender: "parameterActions"
    },
    width: 90
  }];
  executionColumns.value = [{
    title: __state.$t("recipe.status"),
    dataIndex: "status",
    key: "status",
    scopedSlots: {
      customRender: "executionStatus"
    },
    width: 100
  }, {
    title: __state.$t("recipe.batchNo"),
    dataIndex: "batchNo",
    key: "batchNo",
    scopedSlots: {
      customRender: "executionBatchNo"
    }
  }, {
    title: __state.$t("recipe.total"),
    dataIndex: "total",
    key: "total",
    width: 90
  }, {
    title: __state.$t("recipe.succeeded"),
    dataIndex: "succeeded",
    key: "succeeded",
    width: 70
  }, {
    title: __state.$t("recipe.failed"),
    dataIndex: "failed",
    key: "failed",
    width: 70
  }, {
    title: __state.$t("recipe.startedAt"),
    dataIndex: "startedAt",
    key: "startedAt",
    scopedSlots: {
      customRender: "startedAt"
    }
  }, {
    title: __state.$t("recipe.finishedAt"),
    dataIndex: "finishedAt",
    key: "finishedAt",
    scopedSlots: {
      customRender: "finishedAt"
    }
  }, {
    title: __state.$t("recipe.action"),
    key: "actions",
    scopedSlots: {
      customRender: "executionActions"
    },
    width: 110
  }];
  versionColumns.value = [{
    title: __state.$t("recipe.version"),
    dataIndex: "version",
    key: "version",
    width: 90
  }, {
    title: __state.$t("recipe.publishedAt"),
    dataIndex: "publishedAt",
    key: "publishedAt",
    scopedSlots: {
      customRender: "versionPublishedAt"
    }
  }, {
    title: __state.$t("recipe.publishedBy"),
    dataIndex: "publishedByName",
    key: "publishedBy",
    scopedSlots: {
      customRender: "versionPublisher"
    }
  }, {
    title: __state.$t("recipe.action"),
    key: "actions",
    scopedSlots: {
      customRender: "versionActions"
    },
    width: 120
  }];
  detailColumns.value = [{
    title: __state.$t("recipe.device"),
    dataIndex: "deviceKey",
    key: "deviceKey",
    scopedSlots: {
      customRender: "detailDevice"
    }
  }, {
    title: __state.$t("recipe.variable"),
    dataIndex: "pointKey",
    key: "pointKey",
    scopedSlots: {
      customRender: "detailPoint"
    }
  }, {
    title: __state.$t("recipe.setpoint"),
    dataIndex: "value",
    key: "value"
  }, {
    title: __state.$t("recipe.actualValue"),
    dataIndex: "actualValue",
    key: "actualValue"
  }, {
    title: __state.$t("recipe.verified"),
    dataIndex: "verified",
    key: "verified",
    scopedSlots: {
      customRender: "verifiedRender"
    }
  }, {
    title: __state.$t("recipe.attempts"),
    dataIndex: "attempts",
    key: "attempts",
    scopedSlots: {
      customRender: "attemptsRender"
    },
    width: 90
  }, {
    title: __state.$t("recipe.status"),
    dataIndex: "success",
    key: "success",
    scopedSlots: {
      customRender: "itemSuccessRender"
    },
    width: 90
  }];
  approvalColumns.value = [{
    title: __state.$t("recipe.version"),
    dataIndex: "version",
    key: "version",
    scopedSlots: {
      customRender: "approvalVersion"
    }
  }, {
    title: __state.$t("recipe.decision"),
    dataIndex: "decision",
    key: "decision",
    scopedSlots: {
      customRender: "decisionRender"
    },
    width: 100
  }, {
    title: __state.$t("recipe.approvedBy"),
    dataIndex: "approvedByName",
    key: "approvedBy",
    scopedSlots: {
      customRender: "approvalApprover"
    }
  }, {
    title: __state.$t("recipe.comment"),
    dataIndex: "comment",
    key: "comment"
  }, {
    title: __state.$t("recipe.decidedAt"),
    dataIndex: "decidedAt",
    key: "decidedAt",
    scopedSlots: {
      customRender: "decidedAtRender"
    }
  }, {
    title: __state.$t("recipe.action"),
    key: "actions",
    scopedSlots: {
      customRender: "approvalActions"
    },
    width: 160
  }];
  scheduleColumns.value = [{
    title: __state.$t("recipe.scheduleName"),
    dataIndex: "name",
    key: "name"
  }, {
    title: __state.$t("recipe.cron"),
    dataIndex: "cronExpression",
    key: "cronExpression"
  }, {
    title: __state.$t("recipe.batchNo"),
    dataIndex: "batchNo",
    key: "batchNo"
  }, {
    title: __state.$t("recipe.enabled"),
    dataIndex: "enabled",
    key: "enabled",
    scopedSlots: {
      customRender: "enabledRender"
    },
    width: 90
  }, {
    title: __state.$t("recipe.lastRun"),
    dataIndex: "lastRunAt",
    key: "lastRunAt",
    scopedSlots: {
      customRender: "lastRunRender"
    }
  }, {
    title: __state.$t("recipe.action"),
    key: "actions",
    scopedSlots: {
      customRender: "scheduleActions"
    },
    width: 90
  }];
  chainColumns.value = [{
    title: __state.$t("recipe.executionDetail"),
    dataIndex: "executionUuid",
    key: "executionUuid"
  }, {
    title: __state.$t("recipe.reason"),
    dataIndex: "reason",
    key: "reason"
  }];
  __onMounted(function () {
    __state.loadRecipes();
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
    __refsList,
    __refs,
    __i18nProxy,
    __state,
  };
}

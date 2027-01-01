<template>

<a-card class="video-analysis-page view-video-analysis">
  <div class="model-page-header">
    <div class="model-page-title">
      <h2>
        {{ $t('VideoAI.modelManagement') }}</h2>
        <span class="model-count">
          {{ uploadedModels.length }}</span>
        </div>
        <a-button :loading="loadingModels" type="primary" icon="reload" @click="loadAIModels">
          {{ $t('configComponent.video.VideoRefresh') }}</a-button>
        </div>
        <div class="model-upload-bar">
          <a-upload accept=".onnx,.zip,.rknn" :show-upload-list="false" :before-upload="selectModelFile" :disabled="uploadingModel">
            <a-button icon="upload" :loading="uploadingModel">
              {{ $t('VideoAI.selectModelFile') }}</a-button>
            </a-upload>
            <span class="upload-hint">
              {{ $t('VideoAI.rknnPackageHint') }}</span>
            </div>
            <template v-if="lastAnalyzedModel">
              <section class="analysis-result">
                <h3>
                  {{ $t('VideoAI.modelDetails') }}</h3>
                  <a-descriptions size="small" :column="2">
                    <a-descriptions-item :label="$t('VideoAI.modelName')">
                      {{ lastAnalyzedModel.name }}</a-descriptions-item>
                      <a-descriptions-item :label="$t('VideoAI.fileName')">
                        {{ lastAnalyzedModel.fileName }}</a-descriptions-item>
                        <a-descriptions-item :label="$t('VideoAI.outputFormat')">
                          {{ lastAnalyzedModel.outputFormat||'-' }}</a-descriptions-item>
                          <a-descriptions-item :label="$t('VideoAI.engine')">
                            {{ formatEngine(lastAnalyzedModel) }}</a-descriptions-item>
                            <a-descriptions-item :label="$t('VideoAI.chip')">
                              {{ lastAnalyzedModel.chip||'-' }}</a-descriptions-item>
                              <a-descriptions-item :label="$t('VideoAI.classCount')">
                                {{ lastAnalyzedModel.classCount||0 }}</a-descriptions-item>
                                <a-descriptions-item :label="$t('VideoAI.confidence')">
                                  {{ lastAnalyzedModel.confidence }}</a-descriptions-item>
                                  <a-descriptions-item :label="$t('VideoAI.alarmPush')">
                                    {{ $t(lastAnalyzedModel.allowAlerts?'VideoAI.pushAlarm':'VideoAI.noPushAlarm') }}
                                  </a-descriptions-item>
                                  <a-descriptions-item :label="$t('VideoAI.inputName')">
                                    {{ lastAnalyzedModel.inputName||'-' }}</a-descriptions-item>
                                    <a-descriptions-item :label="$t('VideoAI.inputShape')">
                                      {{ formatShape(lastAnalyzedModel.inputShape) }}</a-descriptions-item>
                                      <a-descriptions-item :label="$t('VideoAI.outputName')">
                                        {{ lastAnalyzedModel.outputName||'-' }}</a-descriptions-item>
                                        <a-descriptions-item :label="$t('VideoAI.outputShape')">
                                          {{ formatShape(lastAnalyzedModel.outputShape) }}</a-descriptions-item>
                                          <a-descriptions-item :label="$t('VideoAI.classNames')" :span="2">
                                            {{ (lastAnalyzedModel.classNames||[]).join(', ')||'-' }}</a-descriptions-item>
                                          </a-descriptions>
                                          <template v-if="hasMetadata(lastAnalyzedModel.metadata)">
                                            <pre class="model-metadata">
                                              {{ formatMetadata(lastAnalyzedModel.metadata) }}</pre>
                                            </template>
                                          </section>
                                        </template>
                                        <a-table class="model-table" row-key="name" :columns="modelColumns" :data-source="uploadedModels" :loading="loadingModels" :pagination="{pageSize:10,showSizeChanger:true}" :locale="{emptyText:$t('VideoAI.noUploadedModels')}">
                                          <template #headerCell="{ column }"><span>{{ column.title || $t(column.slotName) }}</span></template>
                                            <template #inputShape="slotScope">
                                              {{ formatShape(slotScope) }}</template>
                                              <template #engine="slotScope, slotData">
                                                {{ formatEngine(slotData) }}</template>
                                                <template #outputShape="slotScope">
                                                  {{ formatShape(slotScope) }}</template>
                                                  <template #classNames="slotScope">
                                                    <a-tooltip :title="(slotScope||[]).join(', ')||'-'">
                                                      <span class="model-class-names">
                                                        {{ (slotScope||[]).join(', ')||'-' }}</span>
                                                      </a-tooltip>
                                                    </template>
                                                    <template #confidence="slotScope, slotData">
                                                      <a-input-number class="confidence-input" :value="slotScope" :min="0.01" :max="0.99" :step="0.05" :precision="2" :disabled="slotData.savingSettings" @change="(event) => { return setModelConfidence(slotData,event); }">
                                                      </a-input-number>
                                                    </template>
                                                    <template #allowAlerts="slotScope, slotData">
                                                      <a-switch :checked="slotScope" :disabled="slotData.savingSettings" @change="(event) => { return setModelAllowAlerts(slotData,event); }">
                                                      </a-switch>
                                                      <span class="model-status">
                                                        {{ $t(slotScope?'VideoAI.pushAlarm':'VideoAI.noPushAlarm') }}
                                                      </span>
                                                    </template>
                                                    <template #enabled="slotScope, slotData">
                                                      <a-switch :checked="slotScope" :loading="slotData.toggling" @change="(event) => { return toggleAIModel(slotData,event); }">
                                                      </a-switch>
                                                      <span class="model-status">
                                                        {{ $t(slotScope?'VideoAI.enabled':'VideoAI.disabled') }}</span>
                                                      </template>
                                                      <template #settings="slotScope, slotData">
                                                        <div class="model-actions">
                                                          <a-button type="primary" size="small" icon="save" :loading="slotData.savingSettings" @click="saveAIModelSettings(slotData)">
                                                            {{ $t('VideoAI.saveSettings') }}</a-button>
                                                            <a-popconfirm :title="$t('VideoAI.deleteConfirm')" @confirm="deleteAIModel(slotData)">
                                                              <a-button type="danger" size="small" icon="delete" :loading="slotData.deleting" :disabled="slotData.deleting||slotData.savingSettings" v-auth:role="'delete'">
                                                                {{ $t('VideoAI.delete') }}</a-button>
                                                              </a-popconfirm>
                                                            </div>
                                                          </template>
                                                        </a-table>
                                                        <a-modal :open="rknnModalVisible" :title="$t('VideoAI.rknnRawTitle')" :confirm-loading="uploadingModel" :mask-closable="false" @ok="confirmRKNNUpload" @cancel="cancelRKNNUpload">
                                                          <p class="rknn-file-name">
                                                            {{ rknnPendingFile?rknnPendingFile.name:'' }}</p>
                                                            <a-form layout="vertical">
                                                              <a-form-item :label="$t('VideoAI.modelName')">
                                                                <a-input v-model:value="rknnForm.name">
                                                                </a-input>
                                                              </a-form-item>
                                                              <a-form-item :label="$t('VideoAI.rknnClassNames')">
                                                                <a-textarea :rows="3" :placeholder="$t('VideoAI.rknnClassNamesPlaceholder')" v-model:value="rknnForm.classNames">
                                                                </a-textarea>
                                                              </a-form-item>
                                                              <a-form-item :label="$t('VideoAI.rknnChip')">
                                                                <a-input :placeholder="$t('VideoAI.rknnChipPlaceholder')" v-model:value="rknnForm.chip">
                                                                </a-input>
                                                              </a-form-item>
                                                            </a-form>
                                                          </a-modal>
                                                        </a-card>

</template>

<script setup lang="ts">
import { ref as __ref, computed as __computed, watch as __watch, provide as __provide, onMounted as __onMounted, onActivated as __onActivated, onBeforeUnmount as __onBeforeUnmount, onUnmounted as __onUnmounted, onUpdated as __onUpdated, onDeactivated as __onDeactivated, nextTick as __nextTick } from "vue";
import { useRoute as __useRoute, useRouter as __useRouter, onBeforeRouteLeave as __onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat as __createPiniaCompat } from "@/composables/usePiniaCompat";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { eventBus as __eventBus } from "@/utils/event-bus";
import { createLegacyForm as __createLegacyForm } from "@/composables/useForm";
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
import * as videoApi from "@/api/services/VideoApi";
import type { DynamicValue } from "@/types/dynamic";
import { setProperty as __setProperty, deleteProperty as __deleteProperty } from "@/utils/common/collection";
defineOptions({ name: "VideoAnalysis" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createPiniaCompat();
const __form_ref_form = __ref(null);
const form = __createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, DynamicValue>;
const aiModelList = __ref(undefined);
const uploadOutputFormat = __ref(undefined);
const uploadingModel = __ref(undefined);
const loadingModels = __ref(undefined);
const lastAnalyzedModel = __ref(undefined);
const rknnModalVisible = __ref(undefined);
const rknnPendingFile = __ref(undefined);
const rknnForm = __ref(undefined);
const modelColumns = __ref(undefined);
const uploadedModels = __computed(function () {
  return __state.aiModelList.filter(function (entryItem?: DynamicValue) {
    return entryItem.uploaded;
  });
});
function loadAIModels() {
  var componentInstance = __state;
  return runTask(getTaskRuntime().mark(function resolveValue() {
    var localValue: DynamicValue;
    return getTaskRuntime().wrap(function (prevValue?: DynamicValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return componentInstance.loadingModels = true, prevValue.prev = 1, prevValue.next = 4, videoApi.videoAnalysisModelList();
        case 4:
          (localValue = prevValue.sent).data && localValue.data.code === 0 ? componentInstance.aiModelList = (localValue.data.list || []).map(function (entryItemSecondary?: DynamicValue) {
            return componentInstance.prepareModel(entryItemSecondary);
          }) : __message.error(localValue.data && localValue.data.msg ? localValue.data.msg : componentInstance.$t("VideoAI.operationFailed"));
          prevValue.next = 11;
          break;
        case 8:
          prevValue.prev = 8;
          prevValue.t0 = prevValue.catch(1);
          __message.error(componentInstance.$t("VideoAI.operationFailed"));
        case 11:
          return prevValue.prev = 11, componentInstance.loadingModels = false, prevValue.finish(11);
        case 14:
        case "end":
          return prevValue.stop();
      }
    }, resolveValue, null, [[1, 8, 11, 14]]);
  }))();
}
function selectModelFile(recordItemSecondary) {
  return recordItemSecondary && /\.(onnx|zip|rknn)$/i.test(recordItemSecondary.name) ? /\.rknn$/i.test(recordItemSecondary.name) ? (__state.rknnPendingFile = recordItemSecondary, __state.rknnForm = {
    name: recordItemSecondary.name.replace(/\.rknn$/i, ""),
    classNames: "",
    chip: ""
  }, __state.rknnModalVisible = true, false) : (__state.uploadAIModel(recordItemSecondary), false) : (__message.error(__state.$t("VideoAI.unsupportedFormat")), false);
}
function splitClassNames(fieldValueSecondary) {
  return String(fieldValueSecondary || "").split(/[\n,，、;；]+/).map(function (entryItemTertiary?: DynamicValue) {
    return entryItemTertiary.trim();
  }).filter(function (entryItemQuaternary?: DynamicValue) {
    return entryItemQuaternary;
  });
}
function confirmRKNNUpload() {
  if (__state.rknnPendingFile && !__state.uploadingModel) {
    var splitClassNamesValue = __state.splitClassNames(__state.rknnForm.classNames);
    if (splitClassNamesValue.length) {
      var output_formatRecord: Record<string, DynamicValue> = {
        output_format: "yolov8",
        class_names: JSON.stringify(splitClassNamesValue),
        chip: String(__state.rknnForm.chip || "").trim(),
        name: String(__state.rknnForm.name || "").trim()
      };
      __state.uploadAIModel(__state.rknnPendingFile, output_formatRecord);
    } else __message.error(__state.$t("VideoAI.rknnClassNamesRequired"));
  }
}
function cancelRKNNUpload() {
  __state.rknnModalVisible = false;
  __state.rknnPendingFile = null;
}
function uploadAIModel(itemValue, recordData) {
  var componentInstanceSecondary = __state;
  return runTask(getTaskRuntime().mark(function resolveValueSecondary() {
    var currentFieldValueSecondary: DynamicValue, currentFieldValueTertiary: DynamicValue;
    return getTaskRuntime().wrap(function (loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          if (itemValue && !componentInstanceSecondary.uploadingModel) {
            loopCursor.next = 2;
            break;
          }
          return loopCursor.abrupt("return");
        case 2:
          return (currentFieldValueSecondary = new FormData()).append("file", itemValue), currentFieldValueSecondary.append("output_format", recordData ? recordData.output_format : componentInstanceSecondary.uploadOutputFormat), recordData && (recordData.class_names && currentFieldValueSecondary.append("class_names", recordData.class_names), recordData.chip && currentFieldValueSecondary.append("chip", recordData.chip), recordData.name && currentFieldValueSecondary.append("name", recordData.name)), componentInstanceSecondary.uploadingModel = true, loopCursor.prev = 7, loopCursor.next = 10, videoApi.videoAnalysisModelUpload(currentFieldValueSecondary);
        case 10:
          if (!(currentFieldValueTertiary = loopCursor.sent).data || currentFieldValueTertiary.data.code !== 0) {
            loopCursor.next = 20;
            break;
          }
          return componentInstanceSecondary.lastAnalyzedModel = currentFieldValueTertiary.data.model || null, componentInstanceSecondary.rknnModalVisible = false, componentInstanceSecondary.rknnPendingFile = null, __message.success(componentInstanceSecondary.$t("VideoAI.uploadSuccess")), loopCursor.next = 18, componentInstanceSecondary.loadAIModels();
        case 18:
          loopCursor.next = 21;
          break;
        case 20:
          __message.error(currentFieldValueTertiary.data && currentFieldValueTertiary.data.msg ? currentFieldValueTertiary.data.msg : componentInstanceSecondary.$t("VideoAI.uploadFailed"));
        case 21:
          loopCursor.next = 26;
          break;
        case 23:
          loopCursor.prev = 23;
          loopCursor.t0 = loopCursor.catch(7);
          __message.error(componentInstanceSecondary.$t("VideoAI.uploadFailed"));
        case 26:
          return loopCursor.prev = 26, componentInstanceSecondary.uploadingModel = false, loopCursor.finish(26);
        case 29:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValueSecondary, null, [[7, 23, 26, 29]]);
  }))();
}
function formatEngine(engineValue) {
  if (!engineValue) return "-";
  var normalizedText = String(engineValue.engine || "onnx").toLowerCase();
  return "rknn" === normalizedText ? engineValue.chip ? "rknn · " + engineValue.chip : "rknn" : normalizedText;
}
function toggleAIModel(recordItem, currentFieldValue) {
  var componentInstanceTertiary = __state;
  return runTask(getTaskRuntime().mark(function resolveValueTertiary() {
    var currentFieldValueQuaternary: DynamicValue;
    return getTaskRuntime().wrap(function (loopCursorSecondary?: DynamicValue) {
      for (;;) switch (loopCursorSecondary.prev = loopCursorSecondary.next) {
        case 0:
          return __setProperty(recordItem, "toggling", true), loopCursorSecondary.prev = 1, loopCursorSecondary.next = 4, videoApi.videoAnalysisModelEnable({
            name: recordItem.name,
            enabled: currentFieldValue
          });
        case 4:
          (currentFieldValueQuaternary = loopCursorSecondary.sent).data && currentFieldValueQuaternary.data.code === 0 ? (recordItem.enabled = currentFieldValue, __message.success(componentInstanceTertiary.$t(currentFieldValue ? "VideoAI.modelEnabled" : "VideoAI.modelDisabled"))) : __message.error(currentFieldValueQuaternary.data && currentFieldValueQuaternary.data.msg ? currentFieldValueQuaternary.data.msg : componentInstanceTertiary.$t("VideoAI.operationFailed"));
          loopCursorSecondary.next = 11;
          break;
        case 8:
          loopCursorSecondary.prev = 8;
          loopCursorSecondary.t0 = loopCursorSecondary.catch(1);
          __message.error(componentInstanceTertiary.$t("VideoAI.operationFailed"));
        case 11:
          return loopCursorSecondary.prev = 11, __setProperty(recordItem, "toggling", false), loopCursorSecondary.finish(11);
        case 14:
        case "end":
          return loopCursorSecondary.stop();
      }
    }, resolveValueTertiary, null, [[1, 8, 11, 14]]);
  }))();
}
function prepareModel(confidenceValue) {
  var selectedValue = Number(confidenceValue.confidence) || 0.45,
    booleanValue = Boolean(confidenceValue.allowAlerts);
  return Object.assign({}, confidenceValue, {
    engine: String(confidenceValue.engine || "onnx").toLowerCase(),
    confidence: selectedValue,
    allowAlerts: booleanValue,
    savedConfidence: selectedValue,
    savedAllowAlerts: booleanValue
  });
}
function setModelConfidence(fieldValue, entryValue) {
  null != entryValue && __setProperty(fieldValue, "confidence", entryValue);
}
function setModelAllowAlerts(dataValue, optionValue) {
  __setProperty(dataValue, "allowAlerts", optionValue);
}
function modelSettingsChanged(confidenceValueSecondary) {
  return Number(confidenceValueSecondary.confidence) !== Number(confidenceValueSecondary.savedConfidence) || confidenceValueSecondary.allowAlerts !== confidenceValueSecondary.savedAllowAlerts;
}
function saveAIModelSettings(recordInfo) {
  var componentInstanceQuaternary = __state;
  return runTask(getTaskRuntime().mark(function resolveValueQuaternary() {
    var currentFieldValueQuinary: DynamicValue, currentFieldValueSenary: DynamicValue;
    return getTaskRuntime().wrap(function (loopCursorTertiary?: DynamicValue) {
      for (;;) switch (loopCursorTertiary.prev = loopCursorTertiary.next) {
        case 0:
          if (componentInstanceQuaternary.modelSettingsChanged(recordInfo) && !recordInfo.savingSettings) {
            loopCursorTertiary.next = 2;
            break;
          }
          return loopCursorTertiary.abrupt("return");
        case 2:
          return __setProperty(recordInfo, "savingSettings", true), loopCursorTertiary.prev = 3, loopCursorTertiary.next = 6, videoApi.videoAnalysisModelSettings({
            name: recordInfo.name,
            confidence: Number(recordInfo.confidence),
            allowAlerts: recordInfo.allowAlerts
          });
        case 6:
          (currentFieldValueQuinary = loopCursorTertiary.sent).data && currentFieldValueQuinary.data.code === 0 ? (currentFieldValueSenary = currentFieldValueQuinary.data.model || recordInfo, __setProperty(recordInfo, "confidence", Number(currentFieldValueSenary.confidence)), __setProperty(recordInfo, "allowAlerts", Boolean(currentFieldValueSenary.allowAlerts)), __setProperty(recordInfo, "savedConfidence", Number(currentFieldValueSenary.confidence)), __setProperty(recordInfo, "savedAllowAlerts", Boolean(currentFieldValueSenary.allowAlerts)), __message.success(componentInstanceQuaternary.$t("VideoAI.settingsSaved"))) : __message.error(currentFieldValueQuinary.data && currentFieldValueQuinary.data.msg ? currentFieldValueQuinary.data.msg : componentInstanceQuaternary.$t("VideoAI.operationFailed"));
          loopCursorTertiary.next = 13;
          break;
        case 10:
          loopCursorTertiary.prev = 10;
          loopCursorTertiary.t0 = loopCursorTertiary.catch(3);
          __message.error(componentInstanceQuaternary.$t("VideoAI.operationFailed"));
        case 13:
          return loopCursorTertiary.prev = 13, __setProperty(recordInfo, "savingSettings", false), loopCursorTertiary.finish(13);
        case 16:
        case "end":
          return loopCursorTertiary.stop();
      }
    }, resolveValueQuaternary, null, [[3, 10, 13, 16]]);
  }))();
}
function deleteAIModel(recordEntry) {
  var componentInstanceQuinary = __state;
  return runTask(getTaskRuntime().mark(function resolveValueQuinary() {
    var currentFieldValueSeptenary: DynamicValue;
    return getTaskRuntime().wrap(function (loopCursorQuaternary?: DynamicValue) {
      for (;;) switch (loopCursorQuaternary.prev = loopCursorQuaternary.next) {
        case 0:
          if (recordEntry && !recordEntry.deleting) {
            loopCursorQuaternary.next = 2;
            break;
          }
          return loopCursorQuaternary.abrupt("return");
        case 2:
          return __setProperty(recordEntry, "deleting", true), loopCursorQuaternary.prev = 3, loopCursorQuaternary.next = 6, videoApi.videoAnalysisModelDelete({
            name: recordEntry.name
          });
        case 6:
          (currentFieldValueSeptenary = loopCursorQuaternary.sent).data && currentFieldValueSeptenary.data.code === 0 ? (componentInstanceQuinary.aiModelList = componentInstanceQuinary.aiModelList.filter(function (entryItemQuinary?: DynamicValue) {
            return entryItemQuinary.name !== recordEntry.name;
          }), componentInstanceQuinary.lastAnalyzedModel && componentInstanceQuinary.lastAnalyzedModel.name === recordEntry.name && (componentInstanceQuinary.lastAnalyzedModel = null), __message.success(componentInstanceQuinary.$t("VideoAI.deleteSuccess"))) : currentFieldValueSeptenary.data && "model_in_use" === currentFieldValueSeptenary.data.msg ? __message.warning(componentInstanceQuinary.$t("VideoAI.modelInUse")) : __message.error(currentFieldValueSeptenary.data && currentFieldValueSeptenary.data.msg ? currentFieldValueSeptenary.data.msg : componentInstanceQuinary.$t("VideoAI.deleteFailed"));
          loopCursorQuaternary.next = 13;
          break;
        case 10:
          loopCursorQuaternary.prev = 10;
          loopCursorQuaternary.t0 = loopCursorQuaternary.catch(3);
          __message.error(componentInstanceQuinary.$t("VideoAI.deleteFailed"));
        case 13:
          return loopCursorQuaternary.prev = 13, __setProperty(recordEntry, "deleting", false), loopCursorQuaternary.finish(13);
        case 16:
        case "end":
          return loopCursorQuaternary.stop();
      }
    }, resolveValueQuinary, null, [[3, 10, 13, 16]]);
  }))();
}
function formatShape(joinValue) {
  return Array.isArray(joinValue) ? "[" + joinValue.join(", ") + "]" : "-";
}
function hasMetadata(inputValue) {
  return inputValue && Object.keys(inputValue).length > 0;
}
function formatMetadata(resultValue) {
  return JSON.stringify(resultValue, null, 2);
}
const __state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return __refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return __eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => __createLegacyForm() }; }, 
  get aiModelList() {return aiModelList.value;},
  set aiModelList(v: DynamicValue) {aiModelList.value = v;},
  get uploadOutputFormat() {return uploadOutputFormat.value;},
  set uploadOutputFormat(v: DynamicValue) {uploadOutputFormat.value = v;},
  get uploadingModel() {return uploadingModel.value;},
  set uploadingModel(v: DynamicValue) {uploadingModel.value = v;},
  get loadingModels() {return loadingModels.value;},
  set loadingModels(v: DynamicValue) {loadingModels.value = v;},
  get lastAnalyzedModel() {return lastAnalyzedModel.value;},
  set lastAnalyzedModel(v: DynamicValue) {lastAnalyzedModel.value = v;},
  get rknnModalVisible() {return rknnModalVisible.value;},
  set rknnModalVisible(v: DynamicValue) {rknnModalVisible.value = v;},
  get rknnPendingFile() {return rknnPendingFile.value;},
  set rknnPendingFile(v: DynamicValue) {rknnPendingFile.value = v;},
  get rknnForm() {return rknnForm.value;},
  set rknnForm(v: DynamicValue) {rknnForm.value = v;},
  get modelColumns() {return modelColumns.value;},
  set modelColumns(v: DynamicValue) {modelColumns.value = v;},
  get form() {return form;},
  get uploadedModels() {return uploadedModels.value;},
  loadAIModels: loadAIModels,
  selectModelFile: selectModelFile,
  splitClassNames: splitClassNames,
  confirmRKNNUpload: confirmRKNNUpload,
  cancelRKNNUpload: cancelRKNNUpload,
  uploadAIModel: uploadAIModel,
  formatEngine: formatEngine,
  toggleAIModel: toggleAIModel,
  prepareModel: prepareModel,
  setModelConfidence: setModelConfidence,
  setModelAllowAlerts: setModelAllowAlerts,
  modelSettingsChanged: modelSettingsChanged,
  saveAIModelSettings: saveAIModelSettings,
  deleteAIModel: deleteAIModel,
  formatShape: formatShape,
  hasMetadata: hasMetadata,
  formatMetadata: formatMetadata
};
const __refsList: Record<string, DynamicValue> = {};
const __refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = __refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && __refsList[key]) {__refsList[key].value = value;return true;}return false;} });
  const __i18nProxy: DynamicValue = { get locale() { return __locale.value; }, set locale(v: DynamicValue) { __locale.value = v; }, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
aiModelList.value = [];
uploadOutputFormat.value = "";
uploadingModel.value = false;
loadingModels.value = false;
lastAnalyzedModel.value = null;
rknnModalVisible.value = false;
rknnPendingFile.value = null;
rknnForm.value = {
  name: "",
  classNames: "",
  chip: ""
};
modelColumns.value = [{
  slotName: "VideoAI.modelName",
  dataIndex: "name",
  scopedSlots: {
    title: "VideoAI.modelName"
  }
}, {
  slotName: "VideoAI.engine",
  dataIndex: "engine",
  scopedSlots: {
    title: "VideoAI.engine",
    customRender: "engine"
  }
}, {
  slotName: "VideoAI.outputFormat",
  dataIndex: "outputFormat",
  scopedSlots: {
    title: "VideoAI.outputFormat"
  }
}, {
  slotName: "VideoAI.classCount",
  dataIndex: "classCount",
  scopedSlots: {
    title: "VideoAI.classCount"
  }
}, {
  slotName: "VideoAI.classNames",
  dataIndex: "classNames",
  scopedSlots: {
    title: "VideoAI.classNames",
    customRender: "classNames"
  }
}, {
  slotName: "VideoAI.confidence",
  dataIndex: "confidence",
  scopedSlots: {
    title: "VideoAI.confidence",
    customRender: "confidence"
  }
}, {
  slotName: "VideoAI.alarmPush",
  dataIndex: "allowAlerts",
  scopedSlots: {
    title: "VideoAI.alarmPush",
    customRender: "allowAlerts"
  }
}, {
  slotName: "VideoAI.status",
  dataIndex: "enabled",
  scopedSlots: {
    title: "VideoAI.status",
    customRender: "enabled"
  }
}, {
  slotName: "VideoAI.settings",
  dataIndex: "name",
  scopedSlots: {
    title: "VideoAI.settings",
    customRender: "settings"
  }
}];
__onActivated(function () {
  __state._justCreated ? __state._justCreated = false : __state.loadAIModels();
});
(() => {
  __state.loadAIModels();
  __state._justCreated = true;
})();
defineExpose(__state);</script>
<style src="@/styles/views/video/VideoAnalysis.css"></style>

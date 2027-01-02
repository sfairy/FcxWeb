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
                                            <template #bodyCell="{ column, record, index, text }">
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;inputShape&quot;) || column.key === &quot;inputShape&quot; || column.dataIndex === &quot;inputShape&quot; || column.slotName === &quot;inputShape&quot;">
                                              {{ formatShape(text) }}          </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;engine&quot;) || column.key === &quot;engine&quot; || column.dataIndex === &quot;engine&quot; || column.slotName === &quot;engine&quot;">
                                                {{ formatEngine(record) }}          </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;outputShape&quot;) || column.key === &quot;outputShape&quot; || column.dataIndex === &quot;outputShape&quot; || column.slotName === &quot;outputShape&quot;">
                                                  {{ formatShape(text) }}          </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;classNames&quot;) || column.key === &quot;classNames&quot; || column.dataIndex === &quot;classNames&quot; || column.slotName === &quot;classNames&quot;">
                                                    <a-tooltip :title="(text||[]).join(', ')||'-'">
                                                      <span class="model-class-names">
                                                        {{ (text||[]).join(', ')||'-' }}</span>
                                                      </a-tooltip>
                                                              </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;confidence&quot;) || column.key === &quot;confidence&quot; || column.dataIndex === &quot;confidence&quot; || column.slotName === &quot;confidence&quot;">
                                                      <a-input-number class="confidence-input" :value="text" :min="0.01" :max="0.99" :step="0.05" :precision="2" :disabled="record.savingSettings" @change="(event) => { return setModelConfidence(record,event); }">
                                                      </a-input-number>
                                                              </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;allowAlerts&quot;) || column.key === &quot;allowAlerts&quot; || column.dataIndex === &quot;allowAlerts&quot; || column.slotName === &quot;allowAlerts&quot;">
                                                      <a-switch :checked="text" :disabled="record.savingSettings" @change="(event) => { return setModelAllowAlerts(record,event); }">
                                                      </a-switch>
                                                      <span class="model-status">
                                                        {{ $t(text?'VideoAI.pushAlarm':'VideoAI.noPushAlarm') }}
                                                      </span>
                                                              </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;enabled&quot;) || column.key === &quot;enabled&quot; || column.dataIndex === &quot;enabled&quot; || column.slotName === &quot;enabled&quot;">
                                                      <a-switch :checked="text" :loading="record.toggling" @change="(event) => { return toggleAIModel(record,event); }">
                                                      </a-switch>
                                                      <span class="model-status">
                                                        {{ $t(text?'VideoAI.enabled':'VideoAI.disabled') }}</span>
                                                                </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;settings&quot;) || column.key === &quot;settings&quot; || column.dataIndex === &quot;settings&quot; || column.slotName === &quot;settings&quot;">
                                                        <div class="model-actions">
                                                          <a-button type="primary" size="small" icon="save" :loading="record.savingSettings" @click="saveAIModelSettings(record)">
                                                            {{ $t('VideoAI.saveSettings') }}</a-button>
                                                            <a-popconfirm :title="$t('VideoAI.deleteConfirm')" @confirm="deleteAIModel(record)">
                                                              <a-button type="danger" size="small" icon="delete" :loading="record.deleting" :disabled="record.deleting||record.savingSettings" v-auth:role="'delete'">
                                                                {{ $t('VideoAI.delete') }}</a-button>
                                                              </a-popconfirm>
                                                            </div>
                                                                    </template>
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
import { ref, computed, watch, provide, onMounted, onActivated, onBeforeUnmount, onUnmounted, onUpdated, onDeactivated, nextTick } from "vue";
import { useRoute, useRouter, onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat } from "@/composables/usePiniaCompat";
import { message, confirm, notification } from "@/utils/feedback";
import { eventBus } from "@/utils/event-bus";
import { createLegacyForm } from "@/composables/useForm";
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
import * as videoApi from "@/api/services/VideoApi";
import type { DynamicValue } from "@/types/dynamic";
import { setProperty as __setProperty, deleteProperty as __deleteProperty } from "@/utils/common/collection";
import { isSuccessCode } from "@/utils/response";
defineOptions({ name: "VideoAnalysis" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const __route = useRoute();
const __router = useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = createPiniaCompat();
const __form_ref_form = ref(null);
const form = createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, DynamicValue>;
const aiModelList = ref(undefined);
const uploadOutputFormat = ref(undefined);
const uploadingModel = ref(undefined);
const loadingModels = ref(undefined);
const lastAnalyzedModel = ref(undefined);
const rknnModalVisible = ref(undefined);
const rknnPendingFile = ref(undefined);
const rknnForm = ref(undefined);
const modelColumns = ref(undefined);
const uploadedModels = computed(function () {
  return state.aiModelList.filter(function (entryItem?: DynamicValue) {
    return entryItem.uploaded;
  });
});
function loadAIModels() {
  return runTask(getTaskRuntime().mark(function resolveValue() {
    var localValue: DynamicValue;
    return getTaskRuntime().wrap(function (prevValue?: DynamicValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return state.loadingModels = true, prevValue.prev = 1, prevValue.next = 4, videoApi.videoAnalysisModelList();
        case 4:
          (localValue = prevValue.sent).data && isSuccessCode(localValue.data.code) ? state.aiModelList = (localValue.data.list || []).map(function (entryItem) {
            return state.prepareModel(entryItem);
          }) : message.error(localValue.data && localValue.data.msg ? localValue.data.msg : state.$t("VideoAI.operationFailed"));
          prevValue.next = 11;
          break;
        case 8:
          prevValue.prev = 8;
          prevValue.t0 = prevValue.catch(1);
          message.error(state.$t("VideoAI.operationFailed"));
        case 11:
          return prevValue.prev = 11, state.loadingModels = false, prevValue.finish(11);
        case 14:
        case "end":
          return prevValue.stop();
      }
    }, resolveValue, null, [[1, 8, 11, 14]]);
  }))();
}
function selectModelFile(recordItem) {
  return recordItem && /\.(onnx|zip|rknn)$/i.test(recordItem.name) ? /\.rknn$/i.test(recordItem.name) ? (state.rknnPendingFile = recordItem, state.rknnForm = {
    name: recordItem.name.replace(/\.rknn$/i, ""),
    classNames: "",
    chip: ""
  }, state.rknnModalVisible = true, false) : (state.uploadAIModel(recordItem), false) : (message.error(state.$t("VideoAI.unsupportedFormat")), false);
}
function splitClassNames(fieldValue) {
  return String(fieldValue || "").split(/[\n,，、;；]+/).map(function (entryItem) {
    return entryItem.trim();
  }).filter(function (entryItem) {
    return entryItem;
  });
}
function confirmRKNNUpload() {
  if (state.rknnPendingFile && !state.uploadingModel) {
    var splitClassNamesValue = state.splitClassNames(state.rknnForm.classNames);
    if (splitClassNamesValue.length) {
      var output_formatRecord: Record<string, DynamicValue> = {
        output_format: "yolov8",
        class_names: JSON.stringify(splitClassNamesValue),
        chip: String(state.rknnForm.chip || "").trim(),
        name: String(state.rknnForm.name || "").trim()
      };
      state.uploadAIModel(state.rknnPendingFile, output_formatRecord);
    } else message.error(state.$t("VideoAI.rknnClassNamesRequired"));
  }
}
function cancelRKNNUpload() {
  state.rknnModalVisible = false;
  state.rknnPendingFile = null;
}
function uploadAIModel(itemValue, recordData) {
  return runTask(getTaskRuntime().mark(function resolveValue() {
    var fieldValue, fieldValue2;
    return getTaskRuntime().wrap(function (loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          if (itemValue && !state.uploadingModel) {
            loopCursor.next = 2;
            break;
          }
          return loopCursor.abrupt("return");
        case 2:
          return (fieldValue = new FormData()).append("file", itemValue), fieldValue.append("output_format", recordData ? recordData.output_format : state.uploadOutputFormat), recordData && (recordData.class_names && fieldValue.append("class_names", recordData.class_names), recordData.chip && fieldValue.append("chip", recordData.chip), recordData.name && fieldValue.append("name", recordData.name)), state.uploadingModel = true, loopCursor.prev = 7, loopCursor.next = 10, videoApi.videoAnalysisModelUpload(fieldValue);
        case 10:
          if (!(fieldValue2 = loopCursor.sent).data || !isSuccessCode(fieldValue2.data.code)) {
            loopCursor.next = 20;
            break;
          }
          return state.lastAnalyzedModel = fieldValue2.data.model || null, state.rknnModalVisible = false, state.rknnPendingFile = null, message.success(state.$t("VideoAI.uploadSuccess")), loopCursor.next = 18, state.loadAIModels();
        case 18:
          loopCursor.next = 21;
          break;
        case 20:
          message.error(fieldValue2.data && fieldValue2.data.msg ? fieldValue2.data.msg : state.$t("VideoAI.uploadFailed"));
        case 21:
          loopCursor.next = 26;
          break;
        case 23:
          loopCursor.prev = 23;
          loopCursor.t0 = loopCursor.catch(7);
          message.error(state.$t("VideoAI.uploadFailed"));
        case 26:
          return loopCursor.prev = 26, state.uploadingModel = false, loopCursor.finish(26);
        case 29:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue, null, [[7, 23, 26, 29]]);
  }))();
}
function formatEngine(engineValue) {
  if (!engineValue) return "-";
  var normalizedText = String(engineValue.engine || "onnx").toLowerCase();
  return "rknn" === normalizedText ? engineValue.chip ? "rknn · " + engineValue.chip : "rknn" : normalizedText;
}
function toggleAIModel(recordItem, fieldValue) {
  return runTask(getTaskRuntime().mark(function resolveValue() {
    var fieldValue;
    return getTaskRuntime().wrap(function (loopCursor) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          return __setProperty(recordItem, "toggling", true), loopCursor.prev = 1, loopCursor.next = 4, videoApi.videoAnalysisModelEnable({
            name: recordItem.name,
            enabled: fieldValue
          });
        case 4:
          (fieldValue = loopCursor.sent).data && isSuccessCode(fieldValue.data.code) ? (recordItem.enabled = fieldValue, message.success(state.$t(fieldValue ? "VideoAI.modelEnabled" : "VideoAI.modelDisabled"))) : message.error(fieldValue.data && fieldValue.data.msg ? fieldValue.data.msg : state.$t("VideoAI.operationFailed"));
          loopCursor.next = 11;
          break;
        case 8:
          loopCursor.prev = 8;
          loopCursor.t0 = loopCursor.catch(1);
          message.error(state.$t("VideoAI.operationFailed"));
        case 11:
          return loopCursor.prev = 11, __setProperty(recordItem, "toggling", false), loopCursor.finish(11);
        case 14:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue, null, [[1, 8, 11, 14]]);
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
function modelSettingsChanged(confidenceValue) {
  return Number(confidenceValue.confidence) !== Number(confidenceValue.savedConfidence) || confidenceValue.allowAlerts !== confidenceValue.savedAllowAlerts;
}
function saveAIModelSettings(recordInfo) {
  return runTask(getTaskRuntime().mark(function resolveValue() {
    var fieldValue, fieldValue2;
    return getTaskRuntime().wrap(function (loopCursor) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          if (state.modelSettingsChanged(recordInfo) && !recordInfo.savingSettings) {
            loopCursor.next = 2;
            break;
          }
          return loopCursor.abrupt("return");
        case 2:
          return __setProperty(recordInfo, "savingSettings", true), loopCursor.prev = 3, loopCursor.next = 6, videoApi.videoAnalysisModelSettings({
            name: recordInfo.name,
            confidence: Number(recordInfo.confidence),
            allowAlerts: recordInfo.allowAlerts
          });
        case 6:
          (fieldValue = loopCursor.sent).data && isSuccessCode(fieldValue.data.code) ? (fieldValue2 = fieldValue.data.model || recordInfo, __setProperty(recordInfo, "confidence", Number(fieldValue2.confidence)), __setProperty(recordInfo, "allowAlerts", Boolean(fieldValue2.allowAlerts)), __setProperty(recordInfo, "savedConfidence", Number(fieldValue2.confidence)), __setProperty(recordInfo, "savedAllowAlerts", Boolean(fieldValue2.allowAlerts)), message.success(state.$t("VideoAI.settingsSaved"))) : message.error(fieldValue.data && fieldValue.data.msg ? fieldValue.data.msg : state.$t("VideoAI.operationFailed"));
          loopCursor.next = 13;
          break;
        case 10:
          loopCursor.prev = 10;
          loopCursor.t0 = loopCursor.catch(3);
          message.error(state.$t("VideoAI.operationFailed"));
        case 13:
          return loopCursor.prev = 13, __setProperty(recordInfo, "savingSettings", false), loopCursor.finish(13);
        case 16:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue, null, [[3, 10, 13, 16]]);
  }))();
}
function deleteAIModel(recordEntry) {
  return runTask(getTaskRuntime().mark(function resolveValue() {
    var fieldValue;
    return getTaskRuntime().wrap(function (loopCursor) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          if (recordEntry && !recordEntry.deleting) {
            loopCursor.next = 2;
            break;
          }
          return loopCursor.abrupt("return");
        case 2:
          return __setProperty(recordEntry, "deleting", true), loopCursor.prev = 3, loopCursor.next = 6, videoApi.videoAnalysisModelDelete({
            name: recordEntry.name
          });
        case 6:
          (fieldValue = loopCursor.sent).data && isSuccessCode(fieldValue.data.code) ? (state.aiModelList = state.aiModelList.filter(function (entryItem) {
            return entryItem.name !== recordEntry.name;
          }), state.lastAnalyzedModel && state.lastAnalyzedModel.name === recordEntry.name && (state.lastAnalyzedModel = null), message.success(state.$t("VideoAI.deleteSuccess"))) : fieldValue.data && "model_in_use" === fieldValue.data.msg ? message.warning(state.$t("VideoAI.modelInUse")) : message.error(fieldValue.data && fieldValue.data.msg ? fieldValue.data.msg : state.$t("VideoAI.deleteFailed"));
          loopCursor.next = 13;
          break;
        case 10:
          loopCursor.prev = 10;
          loopCursor.t0 = loopCursor.catch(3);
          message.error(state.$t("VideoAI.deleteFailed"));
        case 13:
          return loopCursor.prev = 13, __setProperty(recordEntry, "deleting", false), loopCursor.finish(13);
        case 16:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue, null, [[3, 10, 13, 16]]);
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
const state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => createLegacyForm() }; }, 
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
const refsList: Record<string, DynamicValue> = {};
const refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && refsList[key]) {refsList[key].value = value;return true;}return false;} });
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
onActivated(function () {
  state._justCreated ? state._justCreated = false : state.loadAIModels();
});
(() => {
  state.loadAIModels();
  state._justCreated = true;
})();
defineExpose(state);</script>
<style src="@/styles/views/video/VideoAnalysis.css"></style>

<template>
<a-card class="video-analysis-page">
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
                                          <template v-for="(item, index) in modelColumns">
                                            <template :slot="item.slotName">
                                              <span :key="index">
                                                {{ $t(item.slotName) }}</span>
                                              </template>
                                            </template>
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
                                                        <a-modal :visible="rknnModalVisible" :title="$t('VideoAI.rknnRawTitle')" :confirm-loading="uploadingModel" :mask-closable="false" @ok="confirmRKNNUpload" @cancel="cancelRKNNUpload">
                                                          <p class="rknn-file-name">
                                                            {{ rknnPendingFile?rknnPendingFile.name:'' }}</p>
                                                            <a-form layout="vertical">
                                                              <a-form-item :label="$t('VideoAI.modelName')">
                                                                <a-input v-model="rknnForm.name">
                                                                </a-input>
                                                              </a-form-item>
                                                              <a-form-item :label="$t('VideoAI.rknnClassNames')">
                                                                <a-textarea :rows="3" :placeholder="$t('VideoAI.rknnClassNamesPlaceholder')" v-model="rknnForm.classNames">
                                                                </a-textarea>
                                                              </a-form-item>
                                                              <a-form-item :label="$t('VideoAI.rknnChip')">
                                                                <a-input :placeholder="$t('VideoAI.rknnChipPlaceholder')" v-model="rknnForm.chip">
                                                                </a-input>
                                                              </a-form-item>
                                                            </a-form>
                                                          </a-modal>
                                                        </a-card>
</template>

<script>

import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import * as videoApi from "@/api/services/videoApi.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
export default {
  name: "VideoAnalysis",
  data: function () {
    return {
      aiModelList: [],
      uploadOutputFormat: "",
      uploadingModel: false,
      loadingModels: false,
      lastAnalyzedModel: null,
      rknnModalVisible: false,
      rknnPendingFile: null,
      rknnForm: {
        name: "",
        classNames: "",
        chip: ""
      },
      modelColumns: [{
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
      }]
    };
  },
  computed: {
    uploadedModels: function () {
      return this.aiModelList.filter(function (item) {
        return item.uploaded;
      });
    }
  },
  created: function () {
    this.loadAIModels();
    this._justCreated = true;
  },
  activated: function () {
    this._justCreated ? this._justCreated = false : this.loadAIModels();
  },
  methods: {
    loadAIModels: function () {
      var componentInstance = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue() {
        var localValue;
        return regeneratorRuntime.a().wrap(function (prevValue) {
          for (;;) switch (prevValue.prev = prevValue.next) {
            case 0:
              return componentInstance.loadingModels = true, prevValue.prev = 1, prevValue.next = 4, videoApi.videoAnalysisModelList();
            case 4:
              (localValue = prevValue.sent).data && localValue.data.code === 0 ? componentInstance.aiModelList = (localValue.data.list || []).map(function (item2) {
                return componentInstance.prepareModel(item2);
              }) : componentInstance.$message.error(localValue.data && localValue.data.msg ? localValue.data.msg : componentInstance.$t("VideoAI.operationFailed"));
              prevValue.next = 11;
              break;
            case 8:
              prevValue.prev = 8;
              prevValue.t0 = prevValue.catch(1);
              componentInstance.$message.error(componentInstance.$t("VideoAI.operationFailed"));
            case 11:
              return prevValue.prev = 11, componentInstance.loadingModels = false, prevValue.finish(11);
            case 14:
            case "end":
              return prevValue.stop();
          }
        }, resolveValue, null, [[1, 8, 11, 14]]);
      }))();
    },
    selectModelFile: function (record) {
      return record && /\.(onnx|zip|rknn)$/i.test(record.name) ? /\.rknn$/i.test(record.name) ? (this.rknnPendingFile = record, this.rknnForm = {
        name: record.name.replace(/\.rknn$/i, ""),
        classNames: "",
        chip: ""
      }, this.rknnModalVisible = true, false) : (this.uploadAIModel(record), false) : (this.$message.error(this.$t("VideoAI.unsupportedFormat")), false);
    },
    splitClassNames: function (value) {
      return String(value || "").split(/[\n,，、;；]+/).map(function (item3) {
        return item3.trim();
      }).filter(function (item4) {
        return item4;
      });
    },
    confirmRKNNUpload: function () {
      if (this.rknnPendingFile && !this.uploadingModel) {
        var splitClassNamesValue = this.splitClassNames(this.rknnForm.classNames);
        if (splitClassNamesValue.length) {
          var output_formatRecord = {
            output_format: "yolov8",
            class_names: JSON.stringify(splitClassNamesValue),
            chip: String(this.rknnForm.chip || "").trim(),
            name: String(this.rknnForm.name || "").trim()
          };
          this.uploadAIModel(this.rknnPendingFile, output_formatRecord);
        } else this.$message.error(this.$t("VideoAI.rknnClassNamesRequired"));
      }
    },
    cancelRKNNUpload: function () {
      this.rknnModalVisible = false;
      this.rknnPendingFile = null;
    },
    uploadAIModel: function (itemValue, recordData) {
      var componentInstance2 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue2() {
        var localValue2, localValue3;
        return regeneratorRuntime.a().wrap(function (prevValue2) {
          for (;;) switch (prevValue2.prev = prevValue2.next) {
            case 0:
              if (itemValue && !componentInstance2.uploadingModel) {
                prevValue2.next = 2;
                break;
              }
              return prevValue2.abrupt("return");
            case 2:
              return (localValue2 = new FormData()).append("file", itemValue), localValue2.append("output_format", recordData ? recordData.output_format : componentInstance2.uploadOutputFormat), recordData && (recordData.class_names && localValue2.append("class_names", recordData.class_names), recordData.chip && localValue2.append("chip", recordData.chip), recordData.name && localValue2.append("name", recordData.name)), componentInstance2.uploadingModel = true, prevValue2.prev = 7, prevValue2.next = 10, videoApi.videoAnalysisModelUpload(localValue2);
            case 10:
              if (!(localValue3 = prevValue2.sent).data || localValue3.data.code !== 0) {
                prevValue2.next = 20;
                break;
              }
              return componentInstance2.lastAnalyzedModel = localValue3.data.model || null, componentInstance2.rknnModalVisible = false, componentInstance2.rknnPendingFile = null, componentInstance2.$message.success(componentInstance2.$t("VideoAI.uploadSuccess")), prevValue2.next = 18, componentInstance2.loadAIModels();
            case 18:
              prevValue2.next = 21;
              break;
            case 20:
              componentInstance2.$message.error(localValue3.data && localValue3.data.msg ? localValue3.data.msg : componentInstance2.$t("VideoAI.uploadFailed"));
            case 21:
              prevValue2.next = 26;
              break;
            case 23:
              prevValue2.prev = 23;
              prevValue2.t0 = prevValue2.catch(7);
              componentInstance2.$message.error(componentInstance2.$t("VideoAI.uploadFailed"));
            case 26:
              return prevValue2.prev = 26, componentInstance2.uploadingModel = false, prevValue2.finish(26);
            case 29:
            case "end":
              return prevValue2.stop();
          }
        }, resolveValue2, null, [[7, 23, 26, 29]]);
      }))();
    },
    formatEngine: function (engineValue) {
      if (!engineValue) return "-";
      var normalizedText = String(engineValue.engine || "onnx").toLowerCase();
      return "rknn" === normalizedText ? engineValue.chip ? "rknn · " + engineValue.chip : "rknn" : normalizedText;
    },
    toggleAIModel: function (recordItem, currentValue) {
      var componentInstance3 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue3() {
        var localValue4;
        return regeneratorRuntime.a().wrap(function (prevValue3) {
          for (;;) switch (prevValue3.prev = prevValue3.next) {
            case 0:
              return componentInstance3.$set(recordItem, "toggling", true), prevValue3.prev = 1, prevValue3.next = 4, videoApi.videoAnalysisModelEnable({
                name: recordItem.name,
                enabled: currentValue
              });
            case 4:
              (localValue4 = prevValue3.sent).data && localValue4.data.code === 0 ? (recordItem.enabled = currentValue, componentInstance3.$message.success(componentInstance3.$t(currentValue ? "VideoAI.modelEnabled" : "VideoAI.modelDisabled"))) : componentInstance3.$message.error(localValue4.data && localValue4.data.msg ? localValue4.data.msg : componentInstance3.$t("VideoAI.operationFailed"));
              prevValue3.next = 11;
              break;
            case 8:
              prevValue3.prev = 8;
              prevValue3.t0 = prevValue3.catch(1);
              componentInstance3.$message.error(componentInstance3.$t("VideoAI.operationFailed"));
            case 11:
              return prevValue3.prev = 11, componentInstance3.$set(recordItem, "toggling", false), prevValue3.finish(11);
            case 14:
            case "end":
              return prevValue3.stop();
          }
        }, resolveValue3, null, [[1, 8, 11, 14]]);
      }))();
    },
    prepareModel: function (confidenceValue) {
      var selectedValue = Number(confidenceValue.confidence) || 0.45,
        booleanValue = Boolean(confidenceValue.allowAlerts);
      return Object.assign({}, confidenceValue, {
        engine: String(confidenceValue.engine || "onnx").toLowerCase(),
        confidence: selectedValue,
        allowAlerts: booleanValue,
        savedConfidence: selectedValue,
        savedAllowAlerts: booleanValue
      });
    },
    setModelConfidence: function (fieldValue, entryValue) {
      null != entryValue && this.$set(fieldValue, "confidence", entryValue);
    },
    setModelAllowAlerts: function (dataValue, optionValue) {
      this.$set(dataValue, "allowAlerts", optionValue);
    },
    modelSettingsChanged: function (confidenceValue2) {
      return Number(confidenceValue2.confidence) !== Number(confidenceValue2.savedConfidence) || confidenceValue2.allowAlerts !== confidenceValue2.savedAllowAlerts;
    },
    saveAIModelSettings: function (recordInfo) {
      var componentInstance4 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue4() {
        var localValue5, localValue6;
        return regeneratorRuntime.a().wrap(function (prevValue4) {
          for (;;) switch (prevValue4.prev = prevValue4.next) {
            case 0:
              if (componentInstance4.modelSettingsChanged(recordInfo) && !recordInfo.savingSettings) {
                prevValue4.next = 2;
                break;
              }
              return prevValue4.abrupt("return");
            case 2:
              return componentInstance4.$set(recordInfo, "savingSettings", true), prevValue4.prev = 3, prevValue4.next = 6, videoApi.videoAnalysisModelSettings({
                name: recordInfo.name,
                confidence: Number(recordInfo.confidence),
                allowAlerts: recordInfo.allowAlerts
              });
            case 6:
              (localValue5 = prevValue4.sent).data && localValue5.data.code === 0 ? (localValue6 = localValue5.data.model || recordInfo, componentInstance4.$set(recordInfo, "confidence", Number(localValue6.confidence)), componentInstance4.$set(recordInfo, "allowAlerts", Boolean(localValue6.allowAlerts)), componentInstance4.$set(recordInfo, "savedConfidence", Number(localValue6.confidence)), componentInstance4.$set(recordInfo, "savedAllowAlerts", Boolean(localValue6.allowAlerts)), componentInstance4.$message.success(componentInstance4.$t("VideoAI.settingsSaved"))) : componentInstance4.$message.error(localValue5.data && localValue5.data.msg ? localValue5.data.msg : componentInstance4.$t("VideoAI.operationFailed"));
              prevValue4.next = 13;
              break;
            case 10:
              prevValue4.prev = 10;
              prevValue4.t0 = prevValue4.catch(3);
              componentInstance4.$message.error(componentInstance4.$t("VideoAI.operationFailed"));
            case 13:
              return prevValue4.prev = 13, componentInstance4.$set(recordInfo, "savingSettings", false), prevValue4.finish(13);
            case 16:
            case "end":
              return prevValue4.stop();
          }
        }, resolveValue4, null, [[3, 10, 13, 16]]);
      }))();
    },
    deleteAIModel: function (recordEntry) {
      var componentInstance5 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue5() {
        var localValue7;
        return regeneratorRuntime.a().wrap(function (prevValue5) {
          for (;;) switch (prevValue5.prev = prevValue5.next) {
            case 0:
              if (recordEntry && !recordEntry.deleting) {
                prevValue5.next = 2;
                break;
              }
              return prevValue5.abrupt("return");
            case 2:
              return componentInstance5.$set(recordEntry, "deleting", true), prevValue5.prev = 3, prevValue5.next = 6, videoApi.videoAnalysisModelDelete({
                name: recordEntry.name
              });
            case 6:
              (localValue7 = prevValue5.sent).data && localValue7.data.code === 0 ? (componentInstance5.aiModelList = componentInstance5.aiModelList.filter(function (item5) {
                return item5.name !== recordEntry.name;
              }), componentInstance5.lastAnalyzedModel && componentInstance5.lastAnalyzedModel.name === recordEntry.name && (componentInstance5.lastAnalyzedModel = null), componentInstance5.$message.success(componentInstance5.$t("VideoAI.deleteSuccess"))) : localValue7.data && "model_in_use" === localValue7.data.msg ? componentInstance5.$message.warning(componentInstance5.$t("VideoAI.modelInUse")) : componentInstance5.$message.error(localValue7.data && localValue7.data.msg ? localValue7.data.msg : componentInstance5.$t("VideoAI.deleteFailed"));
              prevValue5.next = 13;
              break;
            case 10:
              prevValue5.prev = 10;
              prevValue5.t0 = prevValue5.catch(3);
              componentInstance5.$message.error(componentInstance5.$t("VideoAI.deleteFailed"));
            case 13:
              return prevValue5.prev = 13, componentInstance5.$set(recordEntry, "deleting", false), prevValue5.finish(13);
            case 16:
            case "end":
              return prevValue5.stop();
          }
        }, resolveValue5, null, [[3, 10, 13, 16]]);
      }))();
    },
    formatShape: function (joinValue) {
      return Array.isArray(joinValue) ? "[" + joinValue.join(", ") + "]" : "-";
    },
    hasMetadata: function (inputValue) {
      return inputValue && Object.keys(inputValue).length > 0;
    },
    formatMetadata: function (resultValue) {
      return JSON.stringify(resultValue, null, 2);
    }
  }
};</script>
<style>
.week-mode[data-v-e4526ea8]{overflow:hidden;-webkit-filter:invert(80%);filter:invert(80%)}.beauty-scroll[data-v-e4526ea8]{-ms-overflow-style:none;position:relative}.beauty-scroll[data-v-e4526ea8]::-webkit-scrollbar{width:3px;height:1px}.beauty-scroll[data-v-e4526ea8]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.beauty-scroll[data-v-e4526ea8]::-webkit-scrollbar-track{-webkit-box-shadow:inset 0 0 1px rgba(0,0,0,0);border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-e4526ea8],.ant-select-dropdown-menu[data-v-e4526ea8],.ant-select-tree[data-v-e4526ea8]{-ms-overflow-style:none}.ant-cascader-menu[data-v-e4526ea8]::-webkit-scrollbar,.ant-select-dropdown-menu[data-v-e4526ea8]::-webkit-scrollbar,.ant-select-tree[data-v-e4526ea8]::-webkit-scrollbar{width:3px;height:1px}.ant-cascader-menu[data-v-e4526ea8]::-webkit-scrollbar-thumb,.ant-select-dropdown-menu[data-v-e4526ea8]::-webkit-scrollbar-thumb,.ant-select-tree[data-v-e4526ea8]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.ant-cascader-menu[data-v-e4526ea8]::-webkit-scrollbar-track,.ant-select-dropdown-menu[data-v-e4526ea8]::-webkit-scrollbar-track,.ant-select-tree[data-v-e4526ea8]::-webkit-scrollbar-track{border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-e4526ea8]::-webkit-scrollbar-button,.ant-select-dropdown-menu[data-v-e4526ea8]::-webkit-scrollbar-button,.ant-select-tree[data-v-e4526ea8]::-webkit-scrollbar-button{display:none;width:0;height:0}.split-right[data-v-e4526ea8]:not(:last-child){border-right:1px solid rgba(98,98,98,.2)}.disabled[data-v-e4526ea8]{cursor:not-allowed;color:rgba(0,0,0,.25);pointer-events:none}#nprogress[data-v-e4526ea8]{pointer-events:none}#nprogress .bar[data-v-e4526ea8]{background:#13c2c2;position:fixed;z-index:1031;top:0;left:0;width:100%;height:2px}#nprogress .peg[data-v-e4526ea8]{display:block;position:absolute;right:0;width:100px;height:100%;-webkit-box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;opacity:1;-webkit-transform:rotate(3deg) translateY(-4px);transform:rotate(3deg) translateY(-4px)}#nprogress .spinner[data-v-e4526ea8]{display:block;position:fixed;z-index:1031;top:15px;right:15px}#nprogress .spinner-icon[data-v-e4526ea8]{width:18px;height:18px;-webkit-box-sizing:border-box;box-sizing:border-box;border:2px solid transparent;border-top-color:#13c2c2;border-left-color:#13c2c2;border-radius:50%;-webkit-animation:nprogress-spinner-e4526ea8 .4s linear infinite;animation:nprogress-spinner-e4526ea8 .4s linear infinite}.nprogress-custom-parent[data-v-e4526ea8]{overflow:hidden;position:relative}.nprogress-custom-parent #nprogress .bar[data-v-e4526ea8],.nprogress-custom-parent #nprogress .spinner[data-v-e4526ea8]{position:absolute}@-webkit-keyframes nprogress-spinner-e4526ea8{0%{-webkit-transform:rotate(0deg)}to{-webkit-transform:rotate(1turn)}}@keyframes nprogress-spinner-e4526ea8{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}}.model-page-header[data-v-e4526ea8]{-webkit-box-pack:justify;-ms-flex-pack:justify;justify-content:space-between;min-height:40px;margin-bottom:14px}.model-page-header[data-v-e4526ea8],.model-page-title[data-v-e4526ea8]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center}.model-page-title[data-v-e4526ea8]{gap:9px}.model-page-title h2[data-v-e4526ea8]{margin:0;color:#263746;font-size:20px;line-height:28px;font-weight:600}.model-count[data-v-e4526ea8]{display:-webkit-inline-box;display:-ms-inline-flexbox;display:inline-flex;-webkit-box-pack:center;-ms-flex-pack:center;justify-content:center;min-width:23px;height:21px;padding:0 7px;border-radius:11px;background:#edf3f6;color:#657584;font-size:12px}.model-count[data-v-e4526ea8],.model-upload-bar[data-v-e4526ea8]{-webkit-box-align:center;-ms-flex-align:center;align-items:center}.model-upload-bar[data-v-e4526ea8]{display:-webkit-box;display:-ms-flexbox;display:flex;-ms-flex-wrap:wrap;flex-wrap:wrap;gap:9px;min-height:58px;padding:11px 12px;margin-bottom:16px;border:1px solid #e3ebf1;border-radius:5px;background:#f7f9fb}.format-select[data-v-e4526ea8]{width:210px}.upload-hint[data-v-e4526ea8]{color:#71808f;font-size:12px;line-height:18px}.rknn-file-name[data-v-e4526ea8]{margin-bottom:12px;color:#526170;font-size:13px;word-break:break-all}.confidence-input[data-v-e4526ea8]{width:88px}.analysis-result[data-v-e4526ea8]{margin-bottom:16px;padding:14px 16px 12px;border:1px solid #dceaea;border-left:3px solid #13c2c2;border-radius:4px;background:#fbfefe}.analysis-result h3[data-v-e4526ea8]{margin:0 0 10px;color:#354656;font-size:16px;font-weight:600}.model-metadata[data-v-e4526ea8]{max-height:180px;margin:12px 0 0;padding:10px;overflow:auto;background:#f5f7fa;white-space:pre-wrap;overflow-wrap:anywhere;color:#526170;font-size:12px}.model-class-names[data-v-e4526ea8]{display:inline-block;max-width:170px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;vertical-align:middle}.model-status[data-v-e4526ea8]{display:block;margin-top:4px;color:#71808f;font-size:12px}.model-actions[data-v-e4526ea8]{display:-webkit-box;display:-ms-flexbox;display:flex;-ms-flex-wrap:wrap;flex-wrap:wrap;gap:6px}.model-table[data-v-e4526ea8] .ant-table-content{overflow-x:auto}.model-table[data-v-e4526ea8] .ant-table-thead>tr>th{padding:11px 12px;color:#526170;font-weight:600}.model-table[data-v-e4526ea8] .ant-table-tbody>tr>td{padding:11px 12px;vertical-align:middle}@media (max-width:640px){.model-page-header[data-v-e4526ea8]{-webkit-box-align:start;-ms-flex-align:start;align-items:flex-start;gap:10px}.model-upload-bar[data-v-e4526ea8]{-webkit-box-align:stretch;-ms-flex-align:stretch;align-items:stretch;-webkit-box-orient:vertical;-webkit-box-direction:normal;-ms-flex-direction:column;flex-direction:column}.format-select[data-v-e4526ea8]{width:100%}}
</style>


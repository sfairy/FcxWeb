<template>
<a-card class="video-analysis-page">
  <div class="model-page-header">
    <div class="model-page-title">
      <h2>
        {{ $t("VideoAI.modelManagement") }}</h2>
        <span class="model-count">
          {{ uploadedModels.length }}</span>
        </div>
        <a-button :loading="loadingModels" type="primary" icon="reload" @click="loadAIModels">
          {{ " "+$t("configComponent.video.VideoRefresh")+" " }}</a-button>
        </div>
        <div class="model-upload-bar">
          <a-upload accept=".onnx,.zip,.rknn" :show-upload-list="false" :before-upload="selectModelFile" :disabled="uploadingModel">
            <a-button icon="upload" :loading="uploadingModel">
              {{ $t("VideoAI.selectModelFile") }}</a-button>
            </a-upload>
            <span class="upload-hint">
              {{ $t("VideoAI.rknnPackageHint") }}</span>
            </div>
            <template v-if="lastAnalyzedModel">
              <section class="analysis-result">
                <h3>
                  {{ $t("VideoAI.modelDetails") }}</h3>
                  <a-descriptions size="small" column="2">
                    <a-descriptions-item :label="$t('VideoAI.modelName')">
                      {{ lastAnalyzedModel.name }}</a-descriptions-item>
                      <a-descriptions-item :label="$t('VideoAI.fileName')">
                        {{ lastAnalyzedModel.fileName }}</a-descriptions-item>
                        <a-descriptions-item :label="$t('VideoAI.outputFormat')">
                          {{ lastAnalyzedModel.outputFormat||"-" }}</a-descriptions-item>
                          <a-descriptions-item :label="$t('VideoAI.engine')">
                            {{ formatEngine(lastAnalyzedModel) }}</a-descriptions-item>
                            <a-descriptions-item :label="$t('VideoAI.chip')">
                              {{ lastAnalyzedModel.chip||"-" }}</a-descriptions-item>
                              <a-descriptions-item :label="$t('VideoAI.classCount')">
                                {{ lastAnalyzedModel.classCount||0 }}</a-descriptions-item>
                                <a-descriptions-item :label="$t('VideoAI.confidence')">
                                  {{ lastAnalyzedModel.confidence }}</a-descriptions-item>
                                  <a-descriptions-item :label="$t('VideoAI.alarmPush')">
                                    {{ $t(lastAnalyzedModel.allowAlerts?"VideoAI.pushAlarm":"VideoAI.noPushAlarm") }}
                                  </a-descriptions-item>
                                  <a-descriptions-item :label="$t('VideoAI.inputName')">
                                    {{ lastAnalyzedModel.inputName||"-" }}</a-descriptions-item>
                                    <a-descriptions-item :label="$t('VideoAI.inputShape')">
                                      {{ formatShape(lastAnalyzedModel.inputShape) }}</a-descriptions-item>
                                      <a-descriptions-item :label="$t('VideoAI.outputName')">
                                        {{ lastAnalyzedModel.outputName||"-" }}</a-descriptions-item>
                                        <a-descriptions-item :label="$t('VideoAI.outputShape')">
                                          {{ formatShape(lastAnalyzedModel.outputShape) }}</a-descriptions-item>
                                          <a-descriptions-item :label="$t('VideoAI.classNames')" span="2">
                                            {{ " "+((lastAnalyzedModel.classNames||[]).join(", ")||"-")+" " }}
                                          </a-descriptions-item>
                                        </a-descriptions>
                                        <template v-if="hasMetadata(lastAnalyzedModel.metadata)">
                                          <pre class="model-metadata">
                                            {{ formatMetadata(lastAnalyzedModel.metadata) }}</pre>
                                          </template>
                                          <template v-else>
                                          </template>
                                        </section>
                                      </template>
                                      <template v-else>
                                      </template>
                                      <a-table row-key="name" :columns="modelColumns" :data-source="uploadedModels" :loading="loadingModels" :pagination="{pageSize:10,showSizeChanger:true}" :locale="{emptyText:$t('VideoAI.noUploadedModels')}" class="model-table">
                                        <template v-for="(vforEvent, vforEvent2) in modelColumns">
                                          <template>
                                            <span :key="vforEvent2">
                                              {{ $t(vforEvent.slotName) }}</span>
                                            </template>
                                          </template>
                                          <template #inputShape="slotScope">
                                            {{ formatShape(slotScope) }}</template>
                                            <template #engine="slotScope">
                                              {{ formatEngine(slotData) }}</template>
                                              <template #outputShape="slotScope">
                                                {{ formatShape(slotScope) }}</template>
                                                <template #classNames="slotScope">
                                                  <a-tooltip :title="(slotScope||[]).join(', ')||'-'">
                                                    <span class="model-class-names">
                                                      {{ (slotScope||[]).join(", ")||"-" }}</span>
                                                    </a-tooltip>
                                                  </template>
                                                  <template #confidence="slotScope">
                                                    <a-input-number :value="slotScope" min="0.01" max="0.99" step="0.05" precision="2" :disabled="slotData.savingSettings" class="confidence-input" @change="(changeEvent) => (setModelConfidence(slotData,changeEvent))">
                                                    </a-input-number>
                                                  </template>
                                                  <template #allowAlerts="slotScope">
                                                    <a-switch :checked="slotScope" :disabled="slotData.savingSettings" @change="(changeEvent2) => (setModelAllowAlerts(slotData,changeEvent2))">
                                                    </a-switch>
                                                    <span class="model-status">
                                                      {{ $t(slotScope?"VideoAI.pushAlarm":"VideoAI.noPushAlarm") }}</span>
                                                    </template>
                                                    <template #enabled="slotScope">
                                                      <a-switch :checked="slotScope" :loading="slotData.toggling" @change="(changeEvent3) => (toggleAIModel(slotData,changeEvent3))">
                                                      </a-switch>
                                                      <span class="model-status">
                                                        {{ $t(slotScope?"VideoAI.enabled":"VideoAI.disabled") }}</span>
                                                      </template>
                                                      <template #settings="slotScope">
                                                        <div class="model-actions">
                                                          <a-button type="primary" size="small" icon="save" :loading="slotData.savingSettings" @click="(clickEvent) => (saveAIModelSettings(slotData))">
                                                            {{ $t("VideoAI.saveSettings") }}</a-button>
                                                            <a-popconfirm :title="$t('VideoAI.deleteConfirm')" @confirm="(confirmEvent) => (deleteAIModel(slotData))">
                                                              <a-button type="danger" size="small" icon="delete" :loading="slotData.deleting" :disabled="slotData.deleting||slotData.savingSettings" v-auth="`delete`">
                                                                {{ $t("VideoAI.delete") }}</a-button>
                                                              </a-popconfirm>
                                                            </div>
                                                          </template>
                                                        </a-table>
                                                        <a-modal :visible="rknnModalVisible" :title="$t('VideoAI.rknnRawTitle')" :confirm-loading="uploadingModel" :mask-closable="false" @ok="confirmRKNNUpload" @cancel="cancelRKNNUpload">
                                                          <p class="rknn-file-name">
                                                            {{ rknnPendingFile?rknnPendingFile.name:"" }}</p>
                                                            <a-form layout="vertical">
                                                              <a-form-item :label="$t('VideoAI.modelName')">
                                                                <a-input v-model="rknnForm.name">
                                                                </a-input>
                                                              </a-form-item>
                                                              <a-form-item :label="$t('VideoAI.rknnClassNames')">
                                                                <a-textarea rows="3" :placeholder="$t('VideoAI.rknnClassNamesPlaceholder')" v-model="rknnForm.classNames">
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

<script>import * as regeneratorRuntime from "@/utils/runtime/regeneratorRuntime.js";
import * as asyncToGenerator from "@/utils/runtime/asyncToGenerator.js";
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
/* 反编译自原项目编译样式 chunk-6b2ec940.css */
.week-mode {
  overflow: hidden;
  -webkit-filter: invert(80%);
  filter: invert(80%);
}
.beauty-scroll {
  -ms-overflow-style: none;
  position: relative;
}
.beauty-scroll::-webkit-scrollbar {
  width: 3px;
  height: 1px;
}
.beauty-scroll::-webkit-scrollbar-thumb {
  border-radius: 3px;
  background: #13c2c2;
}
.beauty-scroll::-webkit-scrollbar-track {
  -webkit-box-shadow: inset 0 0 1px rgba(0, 0, 0, 0);
  border-radius: 3px;
  background: #87e8de;
}
.ant-cascader-menu,
.ant-select-dropdown-menu,
.ant-select-tree {
  -ms-overflow-style: none;
}
.ant-cascader-menu::-webkit-scrollbar,
.ant-select-dropdown-menu::-webkit-scrollbar,
.ant-select-tree::-webkit-scrollbar {
  width: 3px;
  height: 1px;
}
.ant-cascader-menu::-webkit-scrollbar-thumb,
.ant-select-dropdown-menu::-webkit-scrollbar-thumb,
.ant-select-tree::-webkit-scrollbar-thumb {
  border-radius: 3px;
  background: #13c2c2;
}
.ant-cascader-menu::-webkit-scrollbar-track,
.ant-select-dropdown-menu::-webkit-scrollbar-track,
.ant-select-tree::-webkit-scrollbar-track {
  border-radius: 3px;
  background: #87e8de;
}
.ant-cascader-menu::-webkit-scrollbar-button,
.ant-select-dropdown-menu::-webkit-scrollbar-button,
.ant-select-tree::-webkit-scrollbar-button {
  display: none;
  width: 0;
  height: 0;
}
.split-right:not(:last-child) {
  border-right: 1px solid rgba(98, 98, 98, 0.2);
}
.disabled {
  cursor: not-allowed;
  color: rgba(0, 0, 0, 0.25);
  pointer-events: none;
}
#nprogress {
  pointer-events: none;
}
#nprogress .bar {
  background: #13c2c2;
  position: fixed;
  z-index: 1031;
  top: 0;
  left: 0;
  width: 100%;
  height: 2px;
}
#nprogress .peg {
  display: block;
  position: absolute;
  right: 0;
  width: 100px;
  height: 100%;
  -webkit-box-shadow: 0 0 10px #13c2c2, 0 0 5px #13c2c2;
  box-shadow: 0 0 10px #13c2c2, 0 0 5px #13c2c2;
  opacity: 1;
  -webkit-transform: rotate(3deg) translateY(-4px);
  transform: rotate(3deg) translateY(-4px);
}
#nprogress .spinner {
  display: block;
  position: fixed;
  z-index: 1031;
  top: 15px;
  right: 15px;
}
#nprogress .spinner-icon {
  width: 18px;
  height: 18px;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  border: 2px solid transparent;
  border-top-color: #13c2c2;
  border-left-color: #13c2c2;
  border-radius: 50%;
  -webkit-animation: nprogress-spinner-d872e492 0.4s linear infinite;
  animation: nprogress-spinner-d872e492 0.4s linear infinite;
}
.nprogress-custom-parent {
  overflow: hidden;
  position: relative;
}
.nprogress-custom-parent #nprogress .bar,
.nprogress-custom-parent #nprogress .spinner {
  position: absolute;
}
@-webkit-keyframes nprogress-spinner-d872e492 {
  0% {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
  }
}
@keyframes nprogress-spinner-d872e492 {
  0% {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
    transform: rotate(1turn);
  }
}
.ds-page {
  --ds-primary: #13c2c2;
  --ds-primary-deep: #0e9c9c;
  --ds-primary-soft: #e8fafa;
  --ds-text: rgba(0, 0, 0, 0.88);
  --ds-text-2: rgba(0, 0, 0, 0.5);
  --ds-text-3: rgba(0, 0, 0, 0.32);
  --ds-border: #e8eef0;
  --ds-bg-subtle: #f6fafb;
  --ds-shadow: 0 1px 2px rgba(14, 156, 156, 0.04), 0 8px 22px rgba(14, 156, 156, 0.05);
  position: relative;
  z-index: 99;
  min-height: calc(100vh - 142px);
  padding: 2px 16px 20px;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  background: transparent;
}
.ds-inner {
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
}
.ds-inner,
.ds-head {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  gap: 16px;
}
.ds-head {
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: justify;
  -ms-flex-pack: justify;
  justify-content: space-between;
  -ms-flex-wrap: wrap;
  flex-wrap: wrap;
  padding: 2px 2px 0;
}
.ds-head-main {
  min-width: 0;
}
.ds-crumb {
  font-size: 12px;
  color: var(--ds-text-3);
  margin-bottom: 4px;
}
.ds-crumb b {
  color: var(--ds-text-2);
  font-weight: 600;
}
.ds-title {
  margin: 0;
  font-size: 22px;
  font-weight: 700;
  line-height: 1.35;
  color: var(--ds-text);
}
.ds-head-side {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 12px;
}
.ds-clock {
  font-size: 12px;
  color: var(--ds-text-2);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.ds-status {
  display: -webkit-inline-box;
  display: -ms-inline-flexbox;
  display: inline-flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 8px;
  height: 30px;
  padding: 0 13px;
  border: 1px solid rgba(19, 194, 194, 0.28);
  border-radius: 16px;
  background: -webkit-gradient(linear, left top, left bottom, from(#ffffff), to(var(--ds-primary-soft)));
  background: linear-gradient(180deg, #ffffff, var(--ds-primary-soft));
  font-size: 12px;
  font-weight: 600;
  color: var(--ds-primary-deep);
  white-space: nowrap;
}
.ds-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--ds-primary);
  -webkit-animation: ds-pulse-d872e492 1.8s ease-in-out infinite;
  animation: ds-pulse-d872e492 1.8s ease-in-out infinite;
}
@-webkit-keyframes ds-pulse-d872e492 {
  0%,
  to {
    -webkit-box-shadow: 0 0 0 3px rgba(19, 194, 194, 0.16);
    box-shadow: 0 0 0 3px rgba(19, 194, 194, 0.16);
  }
  50% {
    -webkit-box-shadow: 0 0 0 6px rgba(19, 194, 194, 0);
    box-shadow: 0 0 0 6px rgba(19, 194, 194, 0);
  }
}
@keyframes ds-pulse-d872e492 {
  0%,
  to {
    -webkit-box-shadow: 0 0 0 3px rgba(19, 194, 194, 0.16);
    box-shadow: 0 0 0 3px rgba(19, 194, 194, 0.16);
  }
  50% {
    -webkit-box-shadow: 0 0 0 6px rgba(19, 194, 194, 0);
    box-shadow: 0 0 0 6px rgba(19, 194, 194, 0);
  }
}
.ds-kpis {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 12px;
}
.ds-kpi {
  position: relative;
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  gap: 10px;
  padding: 15px 15px 13px;
  border: 1px solid var(--ds-border);
  border-radius: 11px;
  background: #fff;
  -webkit-box-shadow: var(--ds-shadow);
  box-shadow: var(--ds-shadow);
  overflow: hidden;
}
.ds-kpi:after {
  content: "";
  position: absolute;
  right: -18px;
  top: -18px;
  width: 70px;
  height: 70px;
  border-radius: 50%;
  background: var(--ds-primary-soft);
  opacity: 0.55;
}
.ds-kpi-h {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: justify;
  -ms-flex-pack: justify;
  justify-content: space-between;
  gap: 8px;
  position: relative;
  z-index: 1;
}
.ds-kpi-l {
  font-size: 12px;
  font-weight: 600;
  color: var(--ds-text-2);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ds-kpi-ic {
  -ms-flex-negative: 0;
  flex-shrink: 0;
  display: -webkit-inline-box;
  display: -ms-inline-flexbox;
  display: inline-flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: center;
  -ms-flex-pack: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 8px;
  background: var(--ds-primary-soft);
  color: var(--ds-primary-deep);
  font-size: 14px;
  position: relative;
  z-index: 1;
}
.ds-kpi.kpi-1 .ds-kpi-ic {
  background: rgba(22, 163, 74, 0.1);
  color: #16a34a;
}
.ds-kpi.kpi-3 .ds-kpi-ic {
  background: rgba(239, 68, 68, 0.1);
  color: #ef4444;
}
.ds-kpi.kpi-4 .ds-kpi-ic {
  background: rgba(245, 158, 11, 0.12);
  color: #f59e0b;
}
.ds-kpi-v {
  font-size: 27px;
  font-weight: 750;
  line-height: 1.1;
  letter-spacing: -0.6px;
  color: var(--ds-text);
  font-variant-numeric: tabular-nums;
  position: relative;
  z-index: 1;
}
.ds-kpi-v small {
  margin-left: 3px;
  font-size: 12px;
  font-weight: 500;
  color: var(--ds-text-3);
}
.ds-kpi-f {
  font-size: 11.5px;
  color: var(--ds-text-3);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  position: relative;
  z-index: 1;
}
.ds-kpi-f .ft-ok {
  color: #16a34a;
  font-weight: 700;
}
.ds-kpi-f .ft-down {
  color: #ef4444;
  font-weight: 700;
}
.ds-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
}
.ds-grid2 {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}
.ds-card {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  gap: 12px;
  padding: 16px 18px;
  border: 1px solid var(--ds-border);
  border-radius: 12px;
  background: #fff;
  -webkit-box-shadow: var(--ds-shadow);
  box-shadow: var(--ds-shadow);
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  -webkit-transition: -webkit-box-shadow 0.18s;
  transition: -webkit-box-shadow 0.18s;
  transition: box-shadow 0.18s;
  transition: box-shadow 0.18s, -webkit-box-shadow 0.18s;
}
.ds-card:hover {
  -webkit-box-shadow: 0 8px 24px rgba(14, 156, 156, 0.1);
  box-shadow: 0 8px 24px rgba(14, 156, 156, 0.1);
}
.ds-card-h {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: justify;
  -ms-flex-pack: justify;
  justify-content: space-between;
  gap: 12px;
  min-height: 22px;
}
.ds-card-h b {
  font-size: 14px;
  font-weight: 700;
  color: var(--ds-text);
}
.ds-card-h > span {
  font-size: 11.5px;
  color: var(--ds-text-3);
}
.ds-card-b {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  gap: 12px;
  -webkit-box-flex: 1;
  -ms-flex: 1;
  flex: 1;
}
.ds-link {
  font-size: 11.5px;
  color: var(--ds-primary-deep);
  cursor: pointer;
  text-decoration: none;
}
.ds-link:hover {
  color: var(--ds-primary);
}
.ds-empty {
  -webkit-box-flex: 1;
  -ms-flex: 1;
  flex: 1;
  min-height: 180px;
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: center;
  -ms-flex-pack: center;
  justify-content: center;
  font-size: 12px;
  color: var(--ds-text-3);
}
.ds-donut-wrap {
  position: relative;
  width: 150px;
  height: 150px;
  margin: 2px auto 0;
}
.ds-donut {
  width: 150px;
  height: 150px;
}
.ds-donut-c {
  position: absolute;
  inset: 0;
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: center;
  -ms-flex-pack: center;
  justify-content: center;
  pointer-events: none;
}
.ds-donut-c b {
  font-size: 26px;
  font-weight: 700;
  line-height: 1;
  color: var(--ds-text);
  font-variant-numeric: tabular-nums;
}
.ds-donut-c span {
  margin-top: 6px;
  font-size: 11px;
  color: var(--ds-text-3);
}
.ds-dev-lg {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-pack: center;
  -ms-flex-pack: center;
  justify-content: center;
  gap: 22px;
  font-size: 12px;
  color: var(--ds-text-2);
}
.ds-dev-lg div {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 6px;
}
.ds-dev-lg b {
  color: var(--ds-text);
}
.lg-dot {
  width: 8px;
  height: 8px;
  border-radius: 2px;
  display: inline-block;
}
.lg-dot.on {
  background: #13c2c2;
}
.lg-dot.off {
  background: #f59e0b;
}
.lg-dot.cyan {
  background: #08979c;
}
.ds-mini-hr {
  height: 1px;
  background: var(--ds-border);
}
.ds-res {
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
}
.ds-res,
.ds-res-row {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  gap: 10px;
}
.ds-res-row {
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  font-size: 12px;
  color: var(--ds-text-2);
}
.ds-res-row > span {
  width: 40px;
  -ms-flex-negative: 0;
  flex-shrink: 0;
}
.ds-res-row > b {
  width: 38px;
  text-align: right;
  color: var(--ds-text);
  font-variant-numeric: tabular-nums;
}
.ds-res-bar {
  -webkit-box-flex: 1;
  -ms-flex: 1;
  flex: 1;
  height: 7px;
  border-radius: 4px;
  background: #eef1f3;
  overflow: hidden;
}
.ds-res-bar i {
  display: block;
  height: 100%;
  border-radius: 4px;
  background: #13c2c2;
  -webkit-transition: width 0.4s;
  transition: width 0.4s;
}
.ds-res-bar i.g {
  background: #08979c;
}
.ds-res-bar i.o {
  background: #f59e0b;
}
.ds-chart-wrap {
  position: relative;
  min-height: 260px;
}
.ds-trend {
  width: 100%;
  height: 240px;
  border-radius: 8px;
  background: -webkit-gradient(
    linear,
    left top,
    left bottom,
    from(rgba(246, 250, 251, 0.7)),
    to(rgba(255, 255, 255, 0))
  );
  background: linear-gradient(180deg, rgba(246, 250, 251, 0.7), rgba(255, 255, 255, 0));
}
.ds-lg2 {
  position: absolute;
  left: 12px;
  bottom: 0;
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  gap: 18px;
  font-size: 11.5px;
  color: var(--ds-text-2);
}
.ds-lg2 span {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 6px;
}
.ds-plist {
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  gap: 14px;
}
.ds-plist,
.ds-pi {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
}
.ds-pi {
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  padding: 4px;
  border-radius: 8px;
  -webkit-transition: background 0.15s;
  transition: background 0.15s;
}
.ds-pi:hover {
  background: var(--ds-bg-subtle);
}
.ds-pi-ic {
  -ms-flex-negative: 0;
  flex-shrink: 0;
  display: -webkit-inline-box;
  display: -ms-inline-flexbox;
  display: inline-flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: center;
  -ms-flex-pack: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border-radius: 9px;
  font-size: 15px;
  background: #e8fafa;
  color: #0e9c9c;
}
.ds-pi-ic.pi-1 {
  background: rgba(54, 207, 201, 0.12);
  color: #0fb9b1;
}
.ds-pi-ic.pi-2 {
  background: rgba(245, 158, 11, 0.12);
  color: #f59e0b;
}
.ds-pi-ic.pi-3 {
  background: rgba(167, 139, 250, 0.12);
  color: #a78bfa;
}
.ds-pi-main {
  -webkit-box-flex: 1;
  -ms-flex: 1;
  flex: 1;
  min-width: 0;
}
.ds-pi-t {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: justify;
  -ms-flex-pack: justify;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 7px;
}
.ds-pi-t b {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--ds-text);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ds-pi-t span {
  font-size: 12px;
  font-weight: 700;
  color: var(--ds-primary-deep);
}
.ds-pi-sub {
  font-size: 11px;
  color: var(--ds-text-3);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ds-pi-sub em {
  font-style: normal;
}
.ds-pi-t span {
  font-size: 11px;
  font-weight: 600;
  padding: 1px 7px;
  border-radius: 9px;
  background: #e8fafa;
  color: #0e9c9c;
}
.ds-pi-t span.st-in_progress {
  background: #e6f7ff;
  color: #1677ff;
}
.ds-pi-t span.st-paused {
  background: #fff7e6;
  color: #d46b08;
}
.ds-pi-t span.st-assigned,
.ds-pi-t span.st-pending {
  background: #f5f5f5;
  color: #8c8c8c;
}
.ds-alist {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
}
.ds-arow {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 12px;
  min-height: 52px;
  padding: 8px 4px;
  border-top: 1px dashed var(--ds-border);
  cursor: pointer;
  -webkit-transition: background 0.15s;
  transition: background 0.15s;
}
.ds-arow:hover {
  background: var(--ds-bg-subtle);
}
.ds-arow:first-child {
  border-top: 0;
}
.ds-lv {
  -ms-flex-negative: 0;
  flex-shrink: 0;
  display: -webkit-inline-box;
  display: -ms-inline-flexbox;
  display: inline-flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: center;
  -ms-flex-pack: center;
  justify-content: center;
  min-width: 40px;
  height: 22px;
  padding: 0 8px;
  border-radius: 11px;
  font-size: 11px;
  font-weight: 700;
}
.ds-lv.lv0 {
  background: #e6f7ff;
  color: #1890ff;
}
.ds-lv.lv1 {
  background: #f0f5ff;
  color: #2f54eb;
}
.ds-lv.lv2 {
  background: #fff7e6;
  color: #d46b08;
}
.ds-lv.lv3 {
  background: #fff2e8;
  color: #d4380d;
}
.ds-lv.lv4 {
  background: #fff1f0;
  color: #cf1322;
}
.ds-a-main {
  -webkit-box-flex: 1;
  -ms-flex: 1;
  flex: 1;
  min-width: 0;
  font-size: 12.5px;
  color: var(--ds-text);
}
.ds-a-main b {
  font-weight: 600;
}
.ds-a-main span {
  color: var(--ds-text-2);
}
.ds-a-dev {
  margin-top: 3px;
  font-size: 11px;
  color: var(--ds-text-3);
}
.ds-a-time {
  -ms-flex-negative: 0;
  flex-shrink: 0;
  font-size: 11.5px;
  color: var(--ds-text-3);
  font-variant-numeric: tabular-nums;
}
.ds-quick {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
  -webkit-box-flex: 1;
  -ms-flex: 1;
  flex: 1;
  -ms-flex-line-pack: center;
  align-content: center;
}
.ds-qi {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 7px;
  padding: 16px 6px;
  border: 1px solid var(--ds-border);
  border-radius: 10px;
  background: #fff;
  cursor: pointer;
  text-align: center;
  -webkit-transition: border-color 0.18s, -webkit-transform 0.18s, -webkit-box-shadow 0.18s;
  transition: border-color 0.18s, -webkit-transform 0.18s, -webkit-box-shadow 0.18s;
  transition: transform 0.18s, border-color 0.18s, box-shadow 0.18s;
  transition: transform 0.18s, border-color 0.18s, box-shadow 0.18s, -webkit-transform 0.18s, -webkit-box-shadow 0.18s;
}
.ds-qi:hover {
  -webkit-transform: translateY(-2px);
  transform: translateY(-2px);
  border-color: rgba(19, 194, 194, 0.42);
  -webkit-box-shadow: 0 6px 16px rgba(14, 156, 156, 0.1);
  box-shadow: 0 6px 16px rgba(14, 156, 156, 0.1);
}
.ds-qi b {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--ds-text);
}
.ds-qi span {
  font-size: 11px;
  color: var(--ds-text-3);
}
.ds-qi-ic {
  display: -webkit-inline-box;
  display: -ms-inline-flexbox;
  display: inline-flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: center;
  -ms-flex-pack: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 10px;
  font-size: 18px;
  background: #e8fafa;
  color: #0e9c9c;
}
.ds-qi-ic.qi-1 {
  background: rgba(167, 139, 250, 0.12);
  color: #a78bfa;
}
.ds-qi-ic.qi-2 {
  background: rgba(22, 163, 74, 0.1);
  color: #16a34a;
}
.ds-qi-ic.qi-3 {
  background: rgba(245, 158, 11, 0.13);
  color: #f59e0b;
}
.ds-runtime-sec {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  gap: 10px;
}
.ds-collapse-bar {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: justify;
  -ms-flex-pack: justify;
  justify-content: space-between;
  padding: 8px 12px;
  border: 1px solid var(--ds-border);
  border-radius: 10px;
  background: #fff;
  cursor: pointer;
}
.ds-collapse-bar b {
  font-size: 13px;
  font-weight: 700;
  color: var(--ds-text);
}
.ds-collapse-bar span {
  font-size: 11.5px;
  color: var(--ds-text-3);
}
.ds-collapse-bar:hover {
  border-color: rgba(19, 194, 194, 0.42);
}
.ds-runtime-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  -webkit-column-gap: 36px;
  -moz-column-gap: 36px;
  column-gap: 36px;
}
.ds-runtime-col {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
}
.ds-runtime-col .ds-meta-row,
.ds-runtime .ds-meta-row {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: justify;
  -ms-flex-pack: justify;
  justify-content: space-between;
  gap: 12px;
  min-height: 32px;
  font-size: 12px;
  border-top: 1px dashed var(--ds-border);
}
.ds-runtime-col .ds-meta-row:first-child,
.ds-runtime .ds-meta-row:first-child {
  border-top: 0;
}
.ds-runtime-col .ds-meta-row span,
.ds-runtime .ds-meta-row span {
  color: var(--ds-text-2);
  white-space: nowrap;
}
.ds-runtime-col .ds-meta-row b,
.ds-runtime .ds-meta-row b {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--ds-text);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
@media screen and (max-width: 1440px) {
  .ds-kpis {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  .ds-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media screen and (max-width: 1180px) {
  .ds-page {
    padding: 0 12px 16px;
  }
  .ds-grid2,
  .ds-grid {
    grid-template-columns: minmax(0, 1fr);
  }
  .ds-runtime-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    -webkit-column-gap: 24px;
    -moz-column-gap: 24px;
    column-gap: 24px;
  }
}
@media screen and (max-width: 768px) {
  .ds-kpis {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .ds-runtime-grid {
    grid-template-columns: minmax(0, 1fr);
  }
  .ds-head-side {
    width: 100%;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    -ms-flex-wrap: wrap;
    flex-wrap: wrap;
  }
  .ds-title {
    font-size: 19px;
  }
  .ds-kpi-v {
    font-size: 24px;
  }
  .ds-quick {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
<style>
/* 反编译自原项目编译样式 chunk-59a81916.css */
.week-mode {
  overflow: hidden;
  -webkit-filter: invert(80%);
  filter: invert(80%);
}
.beauty-scroll {
  -ms-overflow-style: none;
  position: relative;
}
.beauty-scroll::-webkit-scrollbar {
  width: 3px;
  height: 1px;
}
.beauty-scroll::-webkit-scrollbar-thumb {
  border-radius: 3px;
  background: #13c2c2;
}
.beauty-scroll::-webkit-scrollbar-track {
  -webkit-box-shadow: inset 0 0 1px rgba(0, 0, 0, 0);
  border-radius: 3px;
  background: #87e8de;
}
.ant-cascader-menu,
.ant-select-dropdown-menu,
.ant-select-tree {
  -ms-overflow-style: none;
}
.ant-cascader-menu::-webkit-scrollbar,
.ant-select-dropdown-menu::-webkit-scrollbar,
.ant-select-tree::-webkit-scrollbar {
  width: 3px;
  height: 1px;
}
.ant-cascader-menu::-webkit-scrollbar-thumb,
.ant-select-dropdown-menu::-webkit-scrollbar-thumb,
.ant-select-tree::-webkit-scrollbar-thumb {
  border-radius: 3px;
  background: #13c2c2;
}
.ant-cascader-menu::-webkit-scrollbar-track,
.ant-select-dropdown-menu::-webkit-scrollbar-track,
.ant-select-tree::-webkit-scrollbar-track {
  border-radius: 3px;
  background: #87e8de;
}
.ant-cascader-menu::-webkit-scrollbar-button,
.ant-select-dropdown-menu::-webkit-scrollbar-button,
.ant-select-tree::-webkit-scrollbar-button {
  display: none;
  width: 0;
  height: 0;
}
.split-right:not(:last-child) {
  border-right: 1px solid rgba(98, 98, 98, 0.2);
}
.disabled {
  cursor: not-allowed;
  color: rgba(0, 0, 0, 0.25);
  pointer-events: none;
}
#nprogress {
  pointer-events: none;
}
#nprogress .bar {
  background: #13c2c2;
  position: fixed;
  z-index: 1031;
  top: 0;
  left: 0;
  width: 100%;
  height: 2px;
}
#nprogress .peg {
  display: block;
  position: absolute;
  right: 0;
  width: 100px;
  height: 100%;
  -webkit-box-shadow: 0 0 10px #13c2c2, 0 0 5px #13c2c2;
  box-shadow: 0 0 10px #13c2c2, 0 0 5px #13c2c2;
  opacity: 1;
  -webkit-transform: rotate(3deg) translateY(-4px);
  transform: rotate(3deg) translateY(-4px);
}
#nprogress .spinner {
  display: block;
  position: fixed;
  z-index: 1031;
  top: 15px;
  right: 15px;
}
#nprogress .spinner-icon {
  width: 18px;
  height: 18px;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  border: 2px solid transparent;
  border-top-color: #13c2c2;
  border-left-color: #13c2c2;
  border-radius: 50%;
  -webkit-animation: nprogress-spinner-e4526ea8 0.4s linear infinite;
  animation: nprogress-spinner-e4526ea8 0.4s linear infinite;
}
.nprogress-custom-parent {
  overflow: hidden;
  position: relative;
}
.nprogress-custom-parent #nprogress .bar,
.nprogress-custom-parent #nprogress .spinner {
  position: absolute;
}
@-webkit-keyframes nprogress-spinner-e4526ea8 {
  0% {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
  }
}
@keyframes nprogress-spinner-e4526ea8 {
  0% {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
    transform: rotate(1turn);
  }
}
.model-page-header {
  -webkit-box-pack: justify;
  -ms-flex-pack: justify;
  justify-content: space-between;
  min-height: 40px;
  margin-bottom: 14px;
}
.model-page-header,
.model-page-title {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
}
.model-page-title {
  gap: 9px;
}
.model-page-title h2 {
  margin: 0;
  color: #263746;
  font-size: 20px;
  line-height: 28px;
  font-weight: 600;
}
.model-count {
  display: -webkit-inline-box;
  display: -ms-inline-flexbox;
  display: inline-flex;
  -webkit-box-pack: center;
  -ms-flex-pack: center;
  justify-content: center;
  min-width: 23px;
  height: 21px;
  padding: 0 7px;
  border-radius: 11px;
  background: #edf3f6;
  color: #657584;
  font-size: 12px;
}
.model-count,
.model-upload-bar {
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
}
.model-upload-bar {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -ms-flex-wrap: wrap;
  flex-wrap: wrap;
  gap: 9px;
  min-height: 58px;
  padding: 11px 12px;
  margin-bottom: 16px;
  border: 1px solid #e3ebf1;
  border-radius: 5px;
  background: #f7f9fb;
}
.format-select {
  width: 210px;
}
.upload-hint {
  color: #71808f;
  font-size: 12px;
  line-height: 18px;
}
.rknn-file-name {
  margin-bottom: 12px;
  color: #526170;
  font-size: 13px;
  word-break: break-all;
}
.confidence-input {
  width: 88px;
}
.analysis-result {
  margin-bottom: 16px;
  padding: 14px 16px 12px;
  border: 1px solid #dceaea;
  border-left: 3px solid #13c2c2;
  border-radius: 4px;
  background: #fbfefe;
}
.analysis-result h3 {
  margin: 0 0 10px;
  color: #354656;
  font-size: 16px;
  font-weight: 600;
}
.model-metadata {
  max-height: 180px;
  margin: 12px 0 0;
  padding: 10px;
  overflow: auto;
  background: #f5f7fa;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  color: #526170;
  font-size: 12px;
}
.model-class-names {
  display: inline-block;
  max-width: 170px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  vertical-align: middle;
}
.model-status {
  display: block;
  margin-top: 4px;
  color: #71808f;
  font-size: 12px;
}
.model-actions {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -ms-flex-wrap: wrap;
  flex-wrap: wrap;
  gap: 6px;
}
.model-table .ant-table-content {
  overflow-x: auto;
}
.model-table .ant-table-thead > tr > th {
  padding: 11px 12px;
  color: #526170;
  font-weight: 600;
}
.model-table .ant-table-tbody > tr > td {
  padding: 11px 12px;
  vertical-align: middle;
}
@media (max-width: 640px) {
  .model-page-header {
    -webkit-box-align: start;
    -ms-flex-align: start;
    align-items: flex-start;
    gap: 10px;
  }
  .model-upload-bar {
    -webkit-box-align: stretch;
    -ms-flex-align: stretch;
    align-items: stretch;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
  }
  .format-select {
    width: 100%;
  }
}
</style>

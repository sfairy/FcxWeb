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

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import * as videoApi from "@/api/services/VideoApi";
export default defineLooseComponent({
  name: "VideoAnalysis",
  data: function(this: any) {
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
    uploadedModels: function(this: any) {
      return this.aiModelList.filter(function(this: any, entryItem?: any) {
        return entryItem.uploaded;
      });
    }
  },
  created: function(this: any) {
    this.loadAIModels();
    this._justCreated = true;
  },
  activated: function(this: any) {
    this._justCreated ? this._justCreated = false : this.loadAIModels();
  },
  methods: {
    loadAIModels: function(this: any) {
      var componentInstance = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue(this: any) {
        var localValue: any;
        return regeneratorRuntime.a().wrap(function(this: any, prevValue?: any) {
          for (;;) switch (prevValue.prev = prevValue.next) {
            case 0:
              return componentInstance.loadingModels = true, prevValue.prev = 1, prevValue.next = 4, videoApi.videoAnalysisModelList();
            case 4:
              (localValue = prevValue.sent).data && localValue.data.code === 0 ? componentInstance.aiModelList = (localValue.data.list || []).map(function(this: any, entryItemSecondary?: any) {
                return componentInstance.prepareModel(entryItemSecondary);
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
    selectModelFile: function(this: any, recordItemSecondary?: any) {
      return recordItemSecondary && /\.(onnx|zip|rknn)$/i.test(recordItemSecondary.name) ? /\.rknn$/i.test(recordItemSecondary.name) ? (this.rknnPendingFile = recordItemSecondary, this.rknnForm = {
        name: recordItemSecondary.name.replace(/\.rknn$/i, ""),
        classNames: "",
        chip: ""
      }, this.rknnModalVisible = true, false) : (this.uploadAIModel(recordItemSecondary), false) : (this.$message.error(this.$t("VideoAI.unsupportedFormat")), false);
    },
    splitClassNames: function(this: any, fieldValueSecondary?: any) {
      return String(fieldValueSecondary || "").split(/[\n,，、;；]+/).map(function(this: any, entryItemTertiary?: any) {
        return entryItemTertiary.trim();
      }).filter(function(this: any, entryItemQuaternary?: any) {
        return entryItemQuaternary;
      });
    },
    confirmRKNNUpload: function(this: any) {
      if (this.rknnPendingFile && !this.uploadingModel) {
        var splitClassNamesValue = this.splitClassNames(this.rknnForm.classNames);
        if (splitClassNamesValue.length) {
          var output_formatRecord: Record<string, any> = {
            output_format: "yolov8",
            class_names: JSON.stringify(splitClassNamesValue),
            chip: String(this.rknnForm.chip || "").trim(),
            name: String(this.rknnForm.name || "").trim()
          };
          this.uploadAIModel(this.rknnPendingFile, output_formatRecord);
        } else this.$message.error(this.$t("VideoAI.rknnClassNamesRequired"));
      }
    },
    cancelRKNNUpload: function(this: any) {
      this.rknnModalVisible = false;
      this.rknnPendingFile = null;
    },
    uploadAIModel: function(this: any, itemValue?: any, recordData?: any) {
      var componentInstanceSecondary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSecondary(this: any) {
        var currentValueSecondary: any, currentValueTertiary: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorState?: any) {
          for (;;) switch (iteratorState.prev = iteratorState.next) {
            case 0:
              if (itemValue && !componentInstanceSecondary.uploadingModel) {
                iteratorState.next = 2;
                break;
              }
              return iteratorState.abrupt("return");
            case 2:
              return (currentValueSecondary = new FormData()).append("file", itemValue), currentValueSecondary.append("output_format", recordData ? recordData.output_format : componentInstanceSecondary.uploadOutputFormat), recordData && (recordData.class_names && currentValueSecondary.append("class_names", recordData.class_names), recordData.chip && currentValueSecondary.append("chip", recordData.chip), recordData.name && currentValueSecondary.append("name", recordData.name)), componentInstanceSecondary.uploadingModel = true, iteratorState.prev = 7, iteratorState.next = 10, videoApi.videoAnalysisModelUpload(currentValueSecondary);
            case 10:
              if (!(currentValueTertiary = iteratorState.sent).data || currentValueTertiary.data.code !== 0) {
                iteratorState.next = 20;
                break;
              }
              return componentInstanceSecondary.lastAnalyzedModel = currentValueTertiary.data.model || null, componentInstanceSecondary.rknnModalVisible = false, componentInstanceSecondary.rknnPendingFile = null, componentInstanceSecondary.$message.success(componentInstanceSecondary.$t("VideoAI.uploadSuccess")), iteratorState.next = 18, componentInstanceSecondary.loadAIModels();
            case 18:
              iteratorState.next = 21;
              break;
            case 20:
              componentInstanceSecondary.$message.error(currentValueTertiary.data && currentValueTertiary.data.msg ? currentValueTertiary.data.msg : componentInstanceSecondary.$t("VideoAI.uploadFailed"));
            case 21:
              iteratorState.next = 26;
              break;
            case 23:
              iteratorState.prev = 23;
              iteratorState.t0 = iteratorState.catch(7);
              componentInstanceSecondary.$message.error(componentInstanceSecondary.$t("VideoAI.uploadFailed"));
            case 26:
              return iteratorState.prev = 26, componentInstanceSecondary.uploadingModel = false, iteratorState.finish(26);
            case 29:
            case "end":
              return iteratorState.stop();
          }
        }, resolveValueSecondary, null, [[7, 23, 26, 29]]);
      }))();
    },
    formatEngine: function(this: any, engineValue?: any) {
      if (!engineValue) return "-";
      var normalizedText = String(engineValue.engine || "onnx").toLowerCase();
      return "rknn" === normalizedText ? engineValue.chip ? "rknn · " + engineValue.chip : "rknn" : normalizedText;
    },
    toggleAIModel: function(this: any, recordItem?: any, currentValue?: any) {
      var componentInstanceTertiary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueTertiary(this: any) {
        var currentValueQuaternary: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateSecondary?: any) {
          for (;;) switch (iteratorStateSecondary.prev = iteratorStateSecondary.next) {
            case 0:
              return componentInstanceTertiary.$set(recordItem, "toggling", true), iteratorStateSecondary.prev = 1, iteratorStateSecondary.next = 4, videoApi.videoAnalysisModelEnable({
                name: recordItem.name,
                enabled: currentValue
              });
            case 4:
              (currentValueQuaternary = iteratorStateSecondary.sent).data && currentValueQuaternary.data.code === 0 ? (recordItem.enabled = currentValue, componentInstanceTertiary.$message.success(componentInstanceTertiary.$t(currentValue ? "VideoAI.modelEnabled" : "VideoAI.modelDisabled"))) : componentInstanceTertiary.$message.error(currentValueQuaternary.data && currentValueQuaternary.data.msg ? currentValueQuaternary.data.msg : componentInstanceTertiary.$t("VideoAI.operationFailed"));
              iteratorStateSecondary.next = 11;
              break;
            case 8:
              iteratorStateSecondary.prev = 8;
              iteratorStateSecondary.t0 = iteratorStateSecondary.catch(1);
              componentInstanceTertiary.$message.error(componentInstanceTertiary.$t("VideoAI.operationFailed"));
            case 11:
              return iteratorStateSecondary.prev = 11, componentInstanceTertiary.$set(recordItem, "toggling", false), iteratorStateSecondary.finish(11);
            case 14:
            case "end":
              return iteratorStateSecondary.stop();
          }
        }, resolveValueTertiary, null, [[1, 8, 11, 14]]);
      }))();
    },
    prepareModel: function(this: any, confidenceValue?: any) {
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
    setModelConfidence: function(this: any, fieldValue?: any, entryValue?: any) {
      null != entryValue && this.$set(fieldValue, "confidence", entryValue);
    },
    setModelAllowAlerts: function(this: any, dataValue?: any, optionValue?: any) {
      this.$set(dataValue, "allowAlerts", optionValue);
    },
    modelSettingsChanged: function(this: any, confidenceValueSecondary?: any) {
      return Number(confidenceValueSecondary.confidence) !== Number(confidenceValueSecondary.savedConfidence) || confidenceValueSecondary.allowAlerts !== confidenceValueSecondary.savedAllowAlerts;
    },
    saveAIModelSettings: function(this: any, recordInfo?: any) {
      var componentInstanceQuaternary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueQuaternary(this: any) {
        var currentValueQuinary: any, currentValueSenary: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateTertiary?: any) {
          for (;;) switch (iteratorStateTertiary.prev = iteratorStateTertiary.next) {
            case 0:
              if (componentInstanceQuaternary.modelSettingsChanged(recordInfo) && !recordInfo.savingSettings) {
                iteratorStateTertiary.next = 2;
                break;
              }
              return iteratorStateTertiary.abrupt("return");
            case 2:
              return componentInstanceQuaternary.$set(recordInfo, "savingSettings", true), iteratorStateTertiary.prev = 3, iteratorStateTertiary.next = 6, videoApi.videoAnalysisModelSettings({
                name: recordInfo.name,
                confidence: Number(recordInfo.confidence),
                allowAlerts: recordInfo.allowAlerts
              });
            case 6:
              (currentValueQuinary = iteratorStateTertiary.sent).data && currentValueQuinary.data.code === 0 ? (currentValueSenary = currentValueQuinary.data.model || recordInfo, componentInstanceQuaternary.$set(recordInfo, "confidence", Number(currentValueSenary.confidence)), componentInstanceQuaternary.$set(recordInfo, "allowAlerts", Boolean(currentValueSenary.allowAlerts)), componentInstanceQuaternary.$set(recordInfo, "savedConfidence", Number(currentValueSenary.confidence)), componentInstanceQuaternary.$set(recordInfo, "savedAllowAlerts", Boolean(currentValueSenary.allowAlerts)), componentInstanceQuaternary.$message.success(componentInstanceQuaternary.$t("VideoAI.settingsSaved"))) : componentInstanceQuaternary.$message.error(currentValueQuinary.data && currentValueQuinary.data.msg ? currentValueQuinary.data.msg : componentInstanceQuaternary.$t("VideoAI.operationFailed"));
              iteratorStateTertiary.next = 13;
              break;
            case 10:
              iteratorStateTertiary.prev = 10;
              iteratorStateTertiary.t0 = iteratorStateTertiary.catch(3);
              componentInstanceQuaternary.$message.error(componentInstanceQuaternary.$t("VideoAI.operationFailed"));
            case 13:
              return iteratorStateTertiary.prev = 13, componentInstanceQuaternary.$set(recordInfo, "savingSettings", false), iteratorStateTertiary.finish(13);
            case 16:
            case "end":
              return iteratorStateTertiary.stop();
          }
        }, resolveValueQuaternary, null, [[3, 10, 13, 16]]);
      }))();
    },
    deleteAIModel: function(this: any, recordEntry?: any) {
      var componentInstanceQuinary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueQuinary(this: any) {
        var currentValueSeptenary: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateQuaternary?: any) {
          for (;;) switch (iteratorStateQuaternary.prev = iteratorStateQuaternary.next) {
            case 0:
              if (recordEntry && !recordEntry.deleting) {
                iteratorStateQuaternary.next = 2;
                break;
              }
              return iteratorStateQuaternary.abrupt("return");
            case 2:
              return componentInstanceQuinary.$set(recordEntry, "deleting", true), iteratorStateQuaternary.prev = 3, iteratorStateQuaternary.next = 6, videoApi.videoAnalysisModelDelete({
                name: recordEntry.name
              });
            case 6:
              (currentValueSeptenary = iteratorStateQuaternary.sent).data && currentValueSeptenary.data.code === 0 ? (componentInstanceQuinary.aiModelList = componentInstanceQuinary.aiModelList.filter(function(this: any, entryItemQuinary?: any) {
                return entryItemQuinary.name !== recordEntry.name;
              }), componentInstanceQuinary.lastAnalyzedModel && componentInstanceQuinary.lastAnalyzedModel.name === recordEntry.name && (componentInstanceQuinary.lastAnalyzedModel = null), componentInstanceQuinary.$message.success(componentInstanceQuinary.$t("VideoAI.deleteSuccess"))) : currentValueSeptenary.data && "model_in_use" === currentValueSeptenary.data.msg ? componentInstanceQuinary.$message.warning(componentInstanceQuinary.$t("VideoAI.modelInUse")) : componentInstanceQuinary.$message.error(currentValueSeptenary.data && currentValueSeptenary.data.msg ? currentValueSeptenary.data.msg : componentInstanceQuinary.$t("VideoAI.deleteFailed"));
              iteratorStateQuaternary.next = 13;
              break;
            case 10:
              iteratorStateQuaternary.prev = 10;
              iteratorStateQuaternary.t0 = iteratorStateQuaternary.catch(3);
              componentInstanceQuinary.$message.error(componentInstanceQuinary.$t("VideoAI.deleteFailed"));
            case 13:
              return iteratorStateQuaternary.prev = 13, componentInstanceQuinary.$set(recordEntry, "deleting", false), iteratorStateQuaternary.finish(13);
            case 16:
            case "end":
              return iteratorStateQuaternary.stop();
          }
        }, resolveValueQuinary, null, [[3, 10, 13, 16]]);
      }))();
    },
    formatShape: function(this: any, joinValue?: any) {
      return Array.isArray(joinValue) ? "[" + joinValue.join(", ") + "]" : "-";
    },
    hasMetadata: function(this: any, inputValue?: any) {
      return inputValue && Object.keys(inputValue).length > 0;
    },
    formatMetadata: function(this: any, resultValue?: any) {
      return JSON.stringify(resultValue, null, 2);
    }
  }
});
</script>
<style src="@/styles/views/video/VideoAnalysis.css"></style>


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
                    <a-descriptions-item :label="$t(&quot;VideoAI.modelName&quot;)">
                      {{ lastAnalyzedModel.name }}</a-descriptions-item>
                      <a-descriptions-item :label="$t(&quot;VideoAI.fileName&quot;)">
                        {{ lastAnalyzedModel.fileName }}</a-descriptions-item>
                        <a-descriptions-item :label="$t(&quot;VideoAI.outputFormat&quot;)">
                          {{ lastAnalyzedModel.outputFormat||"-" }}</a-descriptions-item>
                          <a-descriptions-item :label="$t(&quot;VideoAI.engine&quot;)">
                            {{ formatEngine(lastAnalyzedModel) }}</a-descriptions-item>
                            <a-descriptions-item :label="$t(&quot;VideoAI.chip&quot;)">
                              {{ lastAnalyzedModel.chip||"-" }}</a-descriptions-item>
                              <a-descriptions-item :label="$t(&quot;VideoAI.classCount&quot;)">
                                {{ lastAnalyzedModel.classCount||0 }}</a-descriptions-item>
                                <a-descriptions-item :label="$t(&quot;VideoAI.confidence&quot;)">
                                  {{ lastAnalyzedModel.confidence }}</a-descriptions-item>
                                  <a-descriptions-item :label="$t(&quot;VideoAI.alarmPush&quot;)">
                                    {{ $t(lastAnalyzedModel.allowAlerts?"VideoAI.pushAlarm":"VideoAI.noPushAlarm") }}
                                  </a-descriptions-item>
                                  <a-descriptions-item :label="$t(&quot;VideoAI.inputName&quot;)">
                                    {{ lastAnalyzedModel.inputName||"-" }}</a-descriptions-item>
                                    <a-descriptions-item :label="$t(&quot;VideoAI.inputShape&quot;)">
                                      {{ formatShape(lastAnalyzedModel.inputShape) }}</a-descriptions-item>
                                      <a-descriptions-item :label="$t(&quot;VideoAI.outputName&quot;)">
                                        {{ lastAnalyzedModel.outputName||"-" }}</a-descriptions-item>
                                        <a-descriptions-item :label="$t(&quot;VideoAI.outputShape&quot;)">
                                          {{ formatShape(lastAnalyzedModel.outputShape) }}</a-descriptions-item>
                                          <a-descriptions-item :label="$t(&quot;VideoAI.classNames&quot;)" span="2">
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
                                      <a-table row-key="name" :columns="modelColumns" :data-source="uploadedModels" :loading="loadingModels" :pagination="{pageSize:10,showSizeChanger:true}" :locale="{emptyText:$t(&quot;VideoAI.noUploadedModels&quot;)}" class="model-table">
                                        <template v-for="(event411, event412) in modelColumns">
                                          <template>
                                            <span :key="event412">
                                              {{ $t(event411.slotName) }}</span>
                                            </template>
                                          </template>
                                          <template #inputShape="slotProps">
                                            {{ formatShape(slotProps) }}</template>
                                            <template #engine="slotProps">
                                              {{ formatEngine(slotIndex) }}</template>
                                              <template #outputShape="slotProps">
                                                {{ formatShape(slotProps) }}</template>
                                                <template #classNames="slotProps">
                                                  <a-tooltip :title="(slotProps||[]).join(&quot;, &quot;)||&quot;-&quot;">
                                                    <span class="model-class-names">
                                                      {{ (slotProps||[]).join(", ")||"-" }}</span>
                                                    </a-tooltip>
                                                  </template>
                                                  <template #confidence="slotProps">
                                                    <a-input-number :value="slotProps" min="0.01" max="0.99" step="0.05" precision="2" :disabled="slotIndex.savingSettings" class="confidence-input" @change="(event389) => (setModelConfidence(slotIndex,event389))">
                                                    </a-input-number>
                                                  </template>
                                                  <template #allowAlerts="slotProps">
                                                    <a-switch :checked="slotProps" :disabled="slotIndex.savingSettings" @change="(event395) => (setModelAllowAlerts(slotIndex,event395))">
                                                    </a-switch>
                                                    <span class="model-status">
                                                      {{ $t(slotProps?"VideoAI.pushAlarm":"VideoAI.noPushAlarm") }}</span>
                                                    </template>
                                                    <template #enabled="slotProps">
                                                      <a-switch :checked="slotProps" :loading="slotIndex.toggling" @change="(event401) => (toggleAIModel(slotIndex,event401))">
                                                      </a-switch>
                                                      <span class="model-status">
                                                        {{ $t(slotProps?"VideoAI.enabled":"VideoAI.disabled") }}</span>
                                                      </template>
                                                      <template #settings="slotProps">
                                                        <div class="model-actions">
                                                          <a-button type="primary" size="small" icon="save" :loading="slotIndex.savingSettings" @click="(event407) => (saveAIModelSettings(slotIndex))">
                                                            {{ $t("VideoAI.saveSettings") }}</a-button>
                                                            <a-popconfirm :title="$t(&quot;VideoAI.deleteConfirm&quot;)" @confirm="(event409) => (deleteAIModel(slotIndex))">
                                                              <a-button type="danger" size="small" icon="delete" :loading="slotIndex.deleting" :disabled="slotIndex.deleting||slotIndex.savingSettings" v-auth="`delete`">
                                                                {{ $t("VideoAI.delete") }}</a-button>
                                                              </a-popconfirm>
                                                            </div>
                                                          </template>
                                                        </a-table>
                                                        <a-modal :visible="rknnModalVisible" :title="$t(&quot;VideoAI.rknnRawTitle&quot;)" :confirm-loading="uploadingModel" :mask-closable="false" @ok="confirmRKNNUpload" @cancel="cancelRKNNUpload">
                                                          <p class="rknn-file-name">
                                                            {{ rknnPendingFile?rknnPendingFile.name:"" }}</p>
                                                            <a-form layout="vertical">
                                                              <a-form-item :label="$t(&quot;VideoAI.modelName&quot;)">
                                                                <a-input v-model="rknnForm.name">
                                                                </a-input>
                                                              </a-form-item>
                                                              <a-form-item :label="$t(&quot;VideoAI.rknnClassNames&quot;)">
                                                                <a-textarea rows="3" :placeholder="$t(&quot;VideoAI.rknnClassNamesPlaceholder&quot;)" v-model="rknnForm.classNames">
                                                                </a-textarea>
                                                              </a-form-item>
                                                              <a-form-item :label="$t(&quot;VideoAI.rknnChip&quot;)">
                                                                <a-input :placeholder="$t(&quot;VideoAI.rknnChipPlaceholder&quot;)" v-model="rknnForm.chip">
                                                                </a-input>
                                                              </a-form-item>
                                                            </a-form>
                                                          </a-modal>
                                                        </a-card>
</template>

<script>import * as module_256 from "@/utils/runtime/c7eb.js";
import * as module_257 from "@/utils/runtime/1da1.js";
import * as module_258 from "@/api/services/2a48.js";
import * as module_260 from "@/utils/modules/2877.js";
import * as __inline_2a48 from "@/api/services/2a48.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_7429 from "@/constants/modules/7429.js";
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
      return this.aiModelList.filter(function (param271) {
        return param271.uploaded;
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
      var vm273 = this;
      return module_257.a(module_256.a().mark(function fn275() {
        var local276;
        return module_256.a().wrap(function (param279) {
          for (;;) switch (param279.prev = param279.next) {
            case 0:
              return vm273.loadingModels = true, param279.prev = 1, param279.next = 4, module_258.p();
            case 4:
              (local276 = param279.sent).data && local276.data.code === 0 ? vm273.aiModelList = (local276.data.list || []).map(function (param281) {
                return vm273.prepareModel(param281);
              }) : vm273.$message.error(local276.data && local276.data.msg ? local276.data.msg : vm273.$t("VideoAI.operationFailed"));
              param279.next = 11;
              break;
            case 8:
              param279.prev = 8;
              param279.t0 = param279.catch(1);
              vm273.$message.error(vm273.$t("VideoAI.operationFailed"));
            case 11:
              return param279.prev = 11, vm273.loadingModels = false, param279.finish(11);
            case 14:
            case "end":
              return param279.stop();
          }
        }, fn275, null, [[1, 8, 11, 14]]);
      }))();
    },
    selectModelFile: function (param283) {
      return param283 && /\.(onnx|zip|rknn)$/i.test(param283.name) ? /\.rknn$/i.test(param283.name) ? (this.rknnPendingFile = param283, this.rknnForm = {
        name: param283.name.replace(/\.rknn$/i, ""),
        classNames: "",
        chip: ""
      }, this.rknnModalVisible = true, false) : (this.uploadAIModel(param283), false) : (this.$message.error(this.$t("VideoAI.unsupportedFormat")), false);
    },
    splitClassNames: function (param285) {
      return String(param285 || "").split(/[\n,，、;；]+/).map(function (param287) {
        return param287.trim();
      }).filter(function (param289) {
        return param289;
      });
    },
    confirmRKNNUpload: function () {
      if (this.rknnPendingFile && !this.uploadingModel) {
        var local291 = this.splitClassNames(this.rknnForm.classNames);
        if (local291.length) {
          var record292 = {
            output_format: "yolov8",
            class_names: JSON.stringify(local291),
            chip: String(this.rknnForm.chip || "").trim(),
            name: String(this.rknnForm.name || "").trim()
          };
          this.uploadAIModel(this.rknnPendingFile, record292);
        } else this.$message.error(this.$t("VideoAI.rknnClassNamesRequired"));
      }
    },
    cancelRKNNUpload: function () {
      this.rknnModalVisible = false;
      this.rknnPendingFile = null;
    },
    uploadAIModel: function (param295, param296) {
      var vm297 = this;
      return module_257.a(module_256.a().mark(function fn301() {
        var local302, local303;
        return module_256.a().wrap(function (param307) {
          for (;;) switch (param307.prev = param307.next) {
            case 0:
              if (param295 && !vm297.uploadingModel) {
                param307.next = 2;
                break;
              }
              return param307.abrupt("return");
            case 2:
              return (local302 = new FormData()).append("file", param295), local302.append("output_format", param296 ? param296.output_format : vm297.uploadOutputFormat), param296 && (param296.class_names && local302.append("class_names", param296.class_names), param296.chip && local302.append("chip", param296.chip), param296.name && local302.append("name", param296.name)), vm297.uploadingModel = true, param307.prev = 7, param307.next = 10, module_258.n(local302);
            case 10:
              if (!(local303 = param307.sent).data || local303.data.code !== 0) {
                param307.next = 20;
                break;
              }
              return vm297.lastAnalyzedModel = local303.data.model || null, vm297.rknnModalVisible = false, vm297.rknnPendingFile = null, vm297.$message.success(vm297.$t("VideoAI.uploadSuccess")), param307.next = 18, vm297.loadAIModels();
            case 18:
              param307.next = 21;
              break;
            case 20:
              vm297.$message.error(local303.data && local303.data.msg ? local303.data.msg : vm297.$t("VideoAI.uploadFailed"));
            case 21:
              param307.next = 26;
              break;
            case 23:
              param307.prev = 23;
              param307.t0 = param307.catch(7);
              vm297.$message.error(vm297.$t("VideoAI.uploadFailed"));
            case 26:
              return param307.prev = 26, vm297.uploadingModel = false, param307.finish(26);
            case 29:
            case "end":
              return param307.stop();
          }
        }, fn301, null, [[7, 23, 26, 29]]);
      }))();
    },
    formatEngine: function (param309) {
      if (!param309) return "-";
      var local310 = String(param309.engine || "onnx").toLowerCase();
      return "rknn" === local310 ? param309.chip ? "rknn · " + param309.chip : "rknn" : local310;
    },
    toggleAIModel: function (param313, param314) {
      var vm315 = this;
      return module_257.a(module_256.a().mark(function fn319() {
        var local320;
        return module_256.a().wrap(function (param323) {
          for (;;) switch (param323.prev = param323.next) {
            case 0:
              return vm315.$set(param313, "toggling", true), param323.prev = 1, param323.next = 4, module_258.j({
                name: param313.name,
                enabled: param314
              });
            case 4:
              (local320 = param323.sent).data && local320.data.code === 0 ? (param313.enabled = param314, vm315.$message.success(vm315.$t(param314 ? "VideoAI.modelEnabled" : "VideoAI.modelDisabled"))) : vm315.$message.error(local320.data && local320.data.msg ? local320.data.msg : vm315.$t("VideoAI.operationFailed"));
              param323.next = 11;
              break;
            case 8:
              param323.prev = 8;
              param323.t0 = param323.catch(1);
              vm315.$message.error(vm315.$t("VideoAI.operationFailed"));
            case 11:
              return param323.prev = 11, vm315.$set(param313, "toggling", false), param323.finish(11);
            case 14:
            case "end":
              return param323.stop();
          }
        }, fn319, null, [[1, 8, 11, 14]]);
      }))();
    },
    prepareModel: function (param325) {
      var local326 = Number(param325.confidence) || 0.45,
        local327 = Boolean(param325.allowAlerts);
      return Object.assign({}, param325, {
        engine: String(param325.engine || "onnx").toLowerCase(),
        confidence: local326,
        allowAlerts: local327,
        savedConfidence: local326,
        savedAllowAlerts: local327
      });
    },
    setModelConfidence: function (param331, param332) {
      null != param332 && this.$set(param331, "confidence", param332);
    },
    setModelAllowAlerts: function (param335, param336) {
      this.$set(param335, "allowAlerts", param336);
    },
    modelSettingsChanged: function (param339) {
      return Number(param339.confidence) !== Number(param339.savedConfidence) || param339.allowAlerts !== param339.savedAllowAlerts;
    },
    saveAIModelSettings: function (param341) {
      var vm342 = this;
      return module_257.a(module_256.a().mark(function fn345() {
        var local346, local347;
        return module_256.a().wrap(function (param351) {
          for (;;) switch (param351.prev = param351.next) {
            case 0:
              if (vm342.modelSettingsChanged(param341) && !param341.savingSettings) {
                param351.next = 2;
                break;
              }
              return param351.abrupt("return");
            case 2:
              return vm342.$set(param341, "savingSettings", true), param351.prev = 3, param351.next = 6, module_258.k({
                name: param341.name,
                confidence: Number(param341.confidence),
                allowAlerts: param341.allowAlerts
              });
            case 6:
              (local346 = param351.sent).data && local346.data.code === 0 ? (local347 = local346.data.model || param341, vm342.$set(param341, "confidence", Number(local347.confidence)), vm342.$set(param341, "allowAlerts", Boolean(local347.allowAlerts)), vm342.$set(param341, "savedConfidence", Number(local347.confidence)), vm342.$set(param341, "savedAllowAlerts", Boolean(local347.allowAlerts)), vm342.$message.success(vm342.$t("VideoAI.settingsSaved"))) : vm342.$message.error(local346.data && local346.data.msg ? local346.data.msg : vm342.$t("VideoAI.operationFailed"));
              param351.next = 13;
              break;
            case 10:
              param351.prev = 10;
              param351.t0 = param351.catch(3);
              vm342.$message.error(vm342.$t("VideoAI.operationFailed"));
            case 13:
              return param351.prev = 13, vm342.$set(param341, "savingSettings", false), param351.finish(13);
            case 16:
            case "end":
              return param351.stop();
          }
        }, fn345, null, [[3, 10, 13, 16]]);
      }))();
    },
    deleteAIModel: function (param353) {
      var vm354 = this;
      return module_257.a(module_256.a().mark(function fn357() {
        var local358;
        return module_256.a().wrap(function (param361) {
          for (;;) switch (param361.prev = param361.next) {
            case 0:
              if (param353 && !param353.deleting) {
                param361.next = 2;
                break;
              }
              return param361.abrupt("return");
            case 2:
              return vm354.$set(param353, "deleting", true), param361.prev = 3, param361.next = 6, module_258.d({
                name: param353.name
              });
            case 6:
              (local358 = param361.sent).data && local358.data.code === 0 ? (vm354.aiModelList = vm354.aiModelList.filter(function (param363) {
                return param363.name !== param353.name;
              }), vm354.lastAnalyzedModel && vm354.lastAnalyzedModel.name === param353.name && (vm354.lastAnalyzedModel = null), vm354.$message.success(vm354.$t("VideoAI.deleteSuccess"))) : local358.data && "model_in_use" === local358.data.msg ? vm354.$message.warning(vm354.$t("VideoAI.modelInUse")) : vm354.$message.error(local358.data && local358.data.msg ? local358.data.msg : vm354.$t("VideoAI.deleteFailed"));
              param361.next = 13;
              break;
            case 10:
              param361.prev = 10;
              param361.t0 = param361.catch(3);
              vm354.$message.error(vm354.$t("VideoAI.deleteFailed"));
            case 13:
              return param361.prev = 13, vm354.$set(param353, "deleting", false), param361.finish(13);
            case 16:
            case "end":
              return param361.stop();
          }
        }, fn357, null, [[3, 10, 13, 16]]);
      }))();
    },
    formatShape: function (param365) {
      return Array.isArray(param365) ? "[" + param365.join(", ") + "]" : "-";
    },
    hasMetadata: function (param367) {
      return param367 && Object.keys(param367).length > 0;
    },
    formatMetadata: function (param369) {
      return JSON.stringify(param369, null, 2);
    }
  }
};</script>
<style src="@/styles/chunks/chunk-6b2ec940.css"></style>
<style src="@/styles/chunks/chunk-59a81916.css"></style>

<template>

<div class="plugin-manager view-plugin-manager">
  <a-card>
    <template #title><div class="u-font-size-16px-font-weight-600" >
      插件管理
      <span class="u-font-size-12px-font-weight-400-color-999-margin-left-12px">
        启用状态下上传新版本会自动热加载（插件动态库常驻，不卸载）</span>
      </div></template>
      <a-row class="u-margin-bottom-12px">
        <a-col :span="24">
          <a-button icon="reload" :loading="loading" @click="loadList">
            刷新</a-button>
            <a-button class="u-margin-left-8px" type="primary" icon="upload" @click="openUpload">
              上传插件</a-button>
              <a-button class="u-margin-left-8px" :loading="loading" @click="loadList">
                查询状态</a-button>
              </a-col>
            </a-row>
            <template v-if="!(0!==dataList.length||loading)">
              <a-alert class="u-margin-bottom-12px" message="暂无插件，点击“上传插件”添加动态库" type="info" show-icon="">
              </a-alert>
            </template>
            <a-table :columns="columns" :dataSource="dataList" rowKey="id" :pagination="false" :loading="loading" size="middle" :scroll="{x:1180}">
              <template #bodyCell="{ column, record, index, text }">
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;status&quot;) || column.key === &quot;status&quot; || column.dataIndex === &quot;status&quot; || column.slotName === &quot;status&quot;">
                <a-tag :color="statusColor(record)">
                  {{ statusText(record) }}</a-tag>
                          </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;activeFile&quot;) || column.key === &quot;activeFile&quot; || column.dataIndex === &quot;activeFile&quot; || column.slotName === &quot;activeFile&quot;">
                  <span :title="record.activeFile">
                    {{ baseName(record.activeFile) }}</span>
                            </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;versions&quot;) || column.key === &quot;versions&quot; || column.dataIndex === &quot;versions&quot; || column.slotName === &quot;versions&quot;">
                    <a-button type="link" size="small" @click="openVersions(record)">
                      {{ (record.versions||[]).length }} 个版本</a-button>
                              </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;describe&quot;) || column.key === &quot;describe&quot; || column.dataIndex === &quot;describe&quot; || column.slotName === &quot;describe&quot;">
                      <span :title="record.describe">
                        {{ record.describe||'-' }}</span>
                                </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;lastError&quot;) || column.key === &quot;lastError&quot; || column.dataIndex === &quot;lastError&quot; || column.slotName === &quot;lastError&quot;">
                        <span class="u-color-f5222d" :title="record.lastError">
                          {{ record.lastError||'-' }}</span>
                                  </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;action&quot;) || column.key === &quot;action&quot; || column.dataIndex === &quot;action&quot; || column.slotName === &quot;action&quot;">
                          <template v-if="record.enabled">
                            <a-popconfirm title="确认停用该插件？停用后不再接收控制通知和周期调用。" okText="确认" cancelText="取消" @confirm="handleDisable(record)">
                              <a-button type="link" size="small">
                                停用</a-button>
                              </a-popconfirm>
                            </template>
                            <template v-else>
                              <a-button type="link" size="small" @click="handleEnable(record)">
                                启用</a-button>
                              </template>
                              <a-divider type="vertical">
                              </a-divider>
                              <a-popconfirm title="确认删除该插件？注册表记录将被移除（已加载模块常驻直到进程重启）。" okText="确认" cancelText="取消" @confirm="handleDelete(record)">
                                <a-button type="link" size="small">
                                  删除</a-button>
                                </a-popconfirm>
                                        </template>
              </template>
                
                  
                    
                      
                        
                            </a-table>
                          </a-card>
                          <a-modal :open="uploadVisible" title="上传插件" :width="640" :confirmLoading="uploading" okText="上传" cancelText="取消" @cancel="(event) => { uploadVisible=false; }" @ok="submitUpload">
                            <a-alert class="u-margin-bottom-12px" message="插件 ID 只允许字母、数字、下划线、连字符（1-64 字符）。可直接上传 .dll / .so，也可上传包含动态库的 .zip 完整包。FcxWeb 不接收运行配置，点名和算法全部写在动态库里；已启用插件上传新版本会立即热加载。" type="info" show-icon="">
                            </a-alert>
                            <a-form :label-col="{span:4}" :wrapper-col="{span:19}">
                              <a-form-item label="插件 ID" required="">
                                <a-input placeholder="例如 agc_algo" v-model:value="uploadForm.id">
                                </a-input>
                              </a-form-item>
                              <a-form-item label="显示名称">
                                <a-input placeholder="例如 AGC 算法插件" v-model:value="uploadForm.name">
                                </a-input>
                              </a-form-item>
                              <a-form-item label="动态库" required="">
                                <a-upload :fileList="uploadFileList" :beforeUpload="beforeUpload" accept=".dll,.so,.zip" :multiple="false" @remove="removeUploadFile">
                                  <a-button>
                                    <AppIcon name="upload">
                                    </AppIcon>
                                    选择 .dll / .so / .zip</a-button>
                                  </a-upload>
                                </a-form-item>
                              </a-form>
                            </a-modal>
                            <a-modal :open="versionVisible" title="插件版本" :width="780" :footer="null" @cancel="(event) => { versionVisible=false; }">
                              <a-table :columns="versionColumns" :dataSource="versionRows" rowKey="file" :pagination="false" size="small">
                                <template #bodyCell="{ column, record, index, text }">
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;size&quot;) || column.key === &quot;size&quot; || column.dataIndex === &quot;size&quot; || column.slotName === &quot;size&quot;">
                                  {{ formatSize(record.size) }}          </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;active&quot;) || column.key === &quot;active&quot; || column.dataIndex === &quot;active&quot; || column.slotName === &quot;active&quot;">
                                    <a-tag :color="record.file===activeVersionRecord.activeFile?'green':'default'">
                                      {{ record.file===activeVersionRecord.activeFile?'当前活动':'历史' }}
                                    </a-tag>
                                            </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;op&quot;) || column.key === &quot;op&quot; || column.dataIndex === &quot;op&quot; || column.slotName === &quot;op&quot;">
                                    <a-button type="link" size="small" :disabled="record.file===activeVersionRecord.activeFile" @click="enableVersion(record)">
                                      启用此版本</a-button>
                                              </template>
                                </template>
                                  
                                  
                                  </a-table>
                                </a-modal>
                              </div>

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
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/ViewApi";
import type { DynamicValue } from "@/types/dynamic";
import { isSuccessCode } from "@/utils/response";
defineOptions({ name: "PluginManager" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
function resolveValue() {
  return aResult.apply(state, arguments as DynamicValue);
}
var aResult: DynamicValue = runTask(getTaskRuntime().mark(function resolveValue() {
  return getTaskRuntime().wrap(function (prevValue?: DynamicValue) {
    for (;;) switch (prevValue.prev = prevValue.next) {
      case 0:
        return prevValue.abrupt("return", request.request(routes.PLUGIN_LIST, request.httpMethods.GET));
      case 1:
      case "end":
        return prevValue.stop();
    }
  }, resolveValue);
}));
function resolveValue2(fieldValue) {
  return aResult2.apply(state, arguments as DynamicValue);
}
var aResult2 = runTask(getTaskRuntime().mark(function resolveValue(itemValue?: DynamicValue) {
  return getTaskRuntime().wrap(function (loopCursor?: DynamicValue) {
    for (;;) switch (loopCursor.prev = loopCursor.next) {
      case 0:
        return loopCursor.abrupt("return", request.request(routes.PLUGIN_UPLOAD, request.httpMethods.POST, itemValue, {
          headers: {
            "Content-Type": "multipart/form-data"
          },
          timeout: 600000
        }));
      case 1:
      case "end":
        return loopCursor.stop();
    }
  }, resolveValue);
}));
function resolveValue3(fieldValue) {
  return aResult3.apply(state, arguments as DynamicValue);
}
var aResult3 = runTask(getTaskRuntime().mark(function resolveValue(fieldValue?: DynamicValue) {
  return getTaskRuntime().wrap(function (loopCursor) {
    for (;;) switch (loopCursor.prev = loopCursor.next) {
      case 0:
        return loopCursor.abrupt("return", request.request(routes.PLUGIN_ENABLE, request.httpMethods.POST, fieldValue));
      case 1:
      case "end":
        return loopCursor.stop();
    }
  }, resolveValue);
}));
function resolveValue4(entryValue?: DynamicValue) {
  return aResult4.apply(state, arguments as DynamicValue);
}
var aResult4 = runTask(getTaskRuntime().mark(function resolveValue(dataValue?: DynamicValue) {
  return getTaskRuntime().wrap(function (loopCursor) {
    for (;;) switch (loopCursor.prev = loopCursor.next) {
      case 0:
        return loopCursor.abrupt("return", request.request(routes.PLUGIN_DISABLE, request.httpMethods.POST, dataValue));
      case 1:
      case "end":
        return loopCursor.stop();
    }
  }, resolveValue);
}));
function resolveValue5(optionValue?: DynamicValue) {
  return aResult5.apply(state, arguments as DynamicValue);
}
var aResult5 = runTask(getTaskRuntime().mark(function resolveValue(inputValue?: DynamicValue) {
  return getTaskRuntime().wrap(function (loopCursor) {
    for (;;) switch (loopCursor.prev = loopCursor.next) {
      case 0:
        return loopCursor.abrupt("return", request.request(routes.PLUGIN_DELETE, request.httpMethods.POST, inputValue));
      case 1:
      case "end":
        return loopCursor.stop();
    }
  }, resolveValue);
}));
var literalValue = /^[A-Za-z0-9_-]{1,64}$/;
const __route = useRoute();
const __router = useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = createPiniaCompat();
const __form_ref_form = ref(null);
const form = createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, DynamicValue>;
const loading = ref(undefined);
const dataList = ref(undefined);
const columns = ref(undefined);
const uploadVisible = ref(undefined);
const uploading = ref(undefined);
const uploadForm = ref(undefined);
const uploadFile = ref(undefined);
const versionVisible = ref(undefined);
const activeVersionRecord = ref(undefined);
const versionRows = ref(undefined);
const versionColumns = ref(undefined);
const uploadFileList = computed(function () {
  return state.uploadFile ? [{
    uid: "-1",
    name: state.uploadFile.name,
    status: "done"
  }] : [];
});
function ok(response, resultValue) {
  var selectedValue = response && response.data ? response.data : {};
  return !isSuccessCode(selectedValue.code) ? (message.error(selectedValue.msg || "操作失败"), false) : (resultValue && message.success(resultValue), true);
}
function fail(responseValue) {
  message.error(responseValue && responseValue.response && responseValue.response.data && responseValue.response.data.msg || "请求失败");
}
function baseName(cellValue) {
  if (!cellValue) return "-";
  var derivedList = String(cellValue).replace(/\\/g, "/").split("/");
  return derivedList[derivedList.length - 1];
}
function statusColor(recordItem) {
  return "running" === recordItem.status && recordItem.enabled ? "green" : "error" === recordItem.status ? "red" : "default";
}
function statusText(recordData) {
  return "running" === recordData.status && recordData.enabled ? "运行中" : "error" === recordData.status ? "错误" : "已停用";
}
function formatSize(rowValue) {
  return rowValue || rowValue === 0 ? rowValue < 1024 ? rowValue + " B" : rowValue < 1048576 ? (rowValue / 1024).toFixed(1) + " KB" : (rowValue / 1024 / 1024).toFixed(1) + " MB" : "-";
}
function loadList() {
  return state.loading = true, resolveValue().then(function (response) {
    state.loading = false;
    state.ok(response) && (state.dataList = response.data.data && response.data.data.list || []);
  }).catch(function (payloadValue?: DynamicValue) {
    state.loading = false;
    state.fail(payloadValue);
  });
}
function openUpload() {
  state.uploadForm = {
    id: "",
    name: ""
  };
  state.uploadFile = null;
  state.uploadVisible = true;
}
function beforeUpload(recordItem) {
  var endpointMap = recordItem && (recordItem.name || recordItem.originFileObj && recordItem.originFileObj.name) || "",
    popValue: DynamicValue = String(endpointMap).replace(/\\/g, "/").split("/").pop(),
    selectedValue = popValue.includes(".") ? popValue.split(".").pop().toLowerCase() : "";
  return "dll" !== selectedValue && "so" !== selectedValue && "zip" !== selectedValue ? (message.error("仅支持 .dll / .so 动态库或 .zip 完整包（当前：" + (popValue || "未知文件") + "）"), false) : recordItem.size === 0 || recordItem.size > 524288000 ? (message.error("文件大小非法（不能超过 500MB 且不能为空）"), false) : (state.uploadFile = recordItem.originFileObj || recordItem, false);
}
function removeUploadFile() {
  return state.uploadFile = null, true;
}
function submitUpload() {
    var normalizedText = (state.uploadForm.id || "").trim();
  if (literalValue.test(normalizedText)) {
    if (state.uploadFile) {
      var formData = new FormData();
      formData.append("id", normalizedText);
      formData.append("name", (state.uploadForm.name || "").trim());
      formData.append("file", state.uploadFile, state.uploadFile.name);
      state.uploading = true;
      resolveValue2(formData).then(function (response) {
        if (state.uploading = false, state.ok(response)) {
          var selectedValue = (response.data.data || {}).hotLoaded ? "上传成功，已热加载新版本" : "上传成功（插件当前未启用）";
          message.success(selectedValue);
          state.uploadVisible = false;
          state.loadList();
        }
      }).catch(function (fieldValue) {
        state.uploading = false;
        state.fail(fieldValue);
      });
    } else message.error("请选择动态库文件");
  } else message.error("插件 ID 只允许字母、数字、下划线、连字符（1-64 字符）");
}
function handleEnable(recordInfo) {
  resolveValue3({
    id: recordInfo.id
  }).then(function (fieldValue) {
    state.ok(fieldValue, "已启用") && state.loadList();
  }).catch(function (fieldValue) {
    return state.fail(fieldValue);
  });
}
function handleDisable(recordEntry) {
  resolveValue4({
    id: recordEntry.id
  }).then(function (fieldValue) {
    state.ok(fieldValue, "已停用") && state.loadList();
  }).catch(function (fieldValue) {
    return state.fail(fieldValue);
  });
}
function handleDelete(entityRecord) {
  resolveValue5({
    id: entityRecord.id
  }).then(function (fieldValue) {
    state.ok(fieldValue, "已删除") && state.loadList();
  }).catch(function (fieldValue) {
    return state.fail(fieldValue);
  });
}
function openVersions(versionsValue) {
  state.activeVersionRecord = versionsValue;
  state.versionRows = (versionsValue.versions || []).slice().reverse();
  state.versionVisible = true;
}
function enableVersion(fileValue) {
  resolveValue3({
    id: state.activeVersionRecord.id,
    version: fileValue.file
  }).then(function (fieldValue) {
    state.ok(fieldValue, "已切换到版本 " + state.baseName(fileValue.file)) && (state.versionVisible = false, state.loadList());
  }).catch(function (fieldValue) {
    return state.fail(fieldValue);
  });
}
const state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => createLegacyForm() }; }, 
  get loading() {return loading.value;},
  set loading(v: DynamicValue) {loading.value = v;},
  get dataList() {return dataList.value;},
  set dataList(v: DynamicValue) {dataList.value = v;},
  get columns() {return columns.value;},
  set columns(v: DynamicValue) {columns.value = v;},
  get uploadVisible() {return uploadVisible.value;},
  set uploadVisible(v: DynamicValue) {uploadVisible.value = v;},
  get uploading() {return uploading.value;},
  set uploading(v: DynamicValue) {uploading.value = v;},
  get uploadForm() {return uploadForm.value;},
  set uploadForm(v: DynamicValue) {uploadForm.value = v;},
  get uploadFile() {return uploadFile.value;},
  set uploadFile(v: DynamicValue) {uploadFile.value = v;},
  get versionVisible() {return versionVisible.value;},
  set versionVisible(v: DynamicValue) {versionVisible.value = v;},
  get activeVersionRecord() {return activeVersionRecord.value;},
  set activeVersionRecord(v: DynamicValue) {activeVersionRecord.value = v;},
  get versionRows() {return versionRows.value;},
  set versionRows(v: DynamicValue) {versionRows.value = v;},
  get versionColumns() {return versionColumns.value;},
  set versionColumns(v: DynamicValue) {versionColumns.value = v;},
  get form() {return form;},
  get uploadFileList() {return uploadFileList.value;},
  ok: ok,
  fail: fail,
  baseName: baseName,
  statusColor: statusColor,
  statusText: statusText,
  formatSize: formatSize,
  loadList: loadList,
  openUpload: openUpload,
  beforeUpload: beforeUpload,
  removeUploadFile: removeUploadFile,
  submitUpload: submitUpload,
  handleEnable: handleEnable,
  handleDisable: handleDisable,
  handleDelete: handleDelete,
  openVersions: openVersions,
  enableVersion: enableVersion
};
const refsList: Record<string, DynamicValue> = {};
const refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && refsList[key]) {refsList[key].value = value;return true;}return false;} });
  const __i18nProxy: DynamicValue = { get locale() { return __locale.value; }, set locale(v: DynamicValue) { __locale.value = v; }, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
loading.value = false;
dataList.value = [];
columns.value = [{
  title: "ID",
  dataIndex: "id",
  width: 110
}, {
  title: "名称",
  dataIndex: "name",
  width: 140
}, {
  title: "状态",
  dataIndex: "status",
  scopedSlots: {
    customRender: "status"
  },
  width: 90
}, {
  title: "活动版本",
  dataIndex: "activeFile",
  scopedSlots: {
    customRender: "activeFile"
  },
  width: 200
}, {
  title: "版本",
  dataIndex: "versions",
  scopedSlots: {
    customRender: "versions"
  },
  width: 100
}, {
  title: "描述",
  dataIndex: "describe",
  scopedSlots: {
    customRender: "describe"
  },
  width: 180
}, {
  title: "最后错误",
  dataIndex: "lastError",
  scopedSlots: {
    customRender: "lastError"
  },
  width: 180
}, {
  title: "操作",
  dataIndex: "action",
  scopedSlots: {
    customRender: "action"
  },
  width: 180
}];
uploadVisible.value = false;
uploading.value = false;
uploadForm.value = {
  id: "",
  name: ""
};
uploadFile.value = null;
versionVisible.value = false;
activeVersionRecord.value = {
  activeFile: ""
};
versionRows.value = [];
versionColumns.value = [{
  title: "文件",
  dataIndex: "file"
}, {
  title: "大小",
  dataIndex: "size",
  scopedSlots: {
    customRender: "size"
  },
  width: 100
}, {
  title: "MD5",
  dataIndex: "md5",
  width: 170
}, {
  title: "上传时间",
  dataIndex: "uploadedAt",
  width: 170
}, {
  title: "状态",
  dataIndex: "active",
  scopedSlots: {
    customRender: "active"
  },
  width: 100
}, {
  title: "操作",
  dataIndex: "op",
  scopedSlots: {
    customRender: "op"
  },
  width: 110
}];
onMounted(function () {
  state.loadList();
});
defineExpose(state);</script>
<style src="@/styles/views/ops/PluginManager.css"></style>

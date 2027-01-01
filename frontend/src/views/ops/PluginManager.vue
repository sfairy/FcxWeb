<template>

<div class="plugin-manager">
  <a-card>
    <template #title><div style="font-size: 16px; font-weight: 600" >
      插件管理
      <span style="font-size: 12px; font-weight: 400; color: #999; margin-left: 12px">
        启用状态下上传新版本会自动热加载（插件动态库常驻，不卸载）</span>
      </div></template>
      <a-row style="margin-bottom: 12px">
        <a-col :span="24">
          <a-button icon="reload" :loading="loading" @click="loadList">
            刷新</a-button>
            <a-button style="margin-left: 8px" type="primary" icon="upload" @click="openUpload">
              上传插件</a-button>
              <a-button style="margin-left: 8px" :loading="loading" @click="loadList">
                查询状态</a-button>
              </a-col>
            </a-row>
            <template v-if="!(0!==dataList.length||loading)">
              <a-alert style="margin-bottom: 12px" message="暂无插件，点击“上传插件”添加动态库" type="info" show-icon="">
              </a-alert>
            </template>
            <a-table :columns="columns" :dataSource="dataList" rowKey="id" :pagination="false" :loading="loading" size="middle" :scroll="{x:1180}">
              <template #status="slotScope, slotData">
                <a-tag :color="statusColor(slotData)">
                  {{ statusText(slotData) }}</a-tag>
                </template>
                <template #activeFile="slotScope, slotData">
                  <span :title="slotData.activeFile">
                    {{ baseName(slotData.activeFile) }}</span>
                  </template>
                  <template #versions="slotScope, slotData">
                    <a-button type="link" size="small" @click="openVersions(slotData)">
                      {{ (slotData.versions||[]).length }} 个版本</a-button>
                    </template>
                    <template #describe="slotScope, slotData">
                      <span :title="slotData.describe">
                        {{ slotData.describe||'-' }}</span>
                      </template>
                      <template #lastError="slotScope, slotData">
                        <span style="color: #f5222d" :title="slotData.lastError">
                          {{ slotData.lastError||'-' }}</span>
                        </template>
                        <template #action="slotScope, slotData">
                          <template v-if="slotData.enabled">
                            <a-popconfirm title="确认停用该插件？停用后不再接收控制通知和周期调用。" okText="确认" cancelText="取消" @confirm="handleDisable(slotData)">
                              <a-button type="link" size="small">
                                停用</a-button>
                              </a-popconfirm>
                            </template>
                            <template v-else>
                              <a-button type="link" size="small" @click="handleEnable(slotData)">
                                启用</a-button>
                              </template>
                              <a-divider type="vertical">
                              </a-divider>
                              <a-popconfirm title="确认删除该插件？注册表记录将被移除（已加载模块常驻直到进程重启）。" okText="确认" cancelText="取消" @confirm="handleDelete(slotData)">
                                <a-button type="link" size="small">
                                  删除</a-button>
                                </a-popconfirm>
                              </template>
                            </a-table>
                          </a-card>
                          <a-modal :open="uploadVisible" title="上传插件" :width="640" :confirmLoading="uploading" okText="上传" cancelText="取消" @cancel="(event) => { uploadVisible=false; }" @ok="submitUpload">
                            <a-alert style="margin-bottom: 12px" message="插件 ID 只允许字母、数字、下划线、连字符（1-64 字符）。可直接上传 .dll / .so，也可上传包含动态库的 .zip 完整包。ISM 不接收运行配置，点名和算法全部写在动态库里；已启用插件上传新版本会立即热加载。" type="info" show-icon="">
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
                                <template #size="slotScope, slotData">
                                  {{ formatSize(slotData.size) }}</template>
                                  <template #active="slotScope, slotData">
                                    <a-tag :color="slotData.file===activeVersionRecord.activeFile?'green':'default'">
                                      {{ slotData.file===activeVersionRecord.activeFile?'当前活动':'历史' }}
                                    </a-tag>
                                  </template>
                                  <template #op="slotScope, slotData">
                                    <a-button type="link" size="small" :disabled="slotData.file===activeVersionRecord.activeFile" @click="enableVersion(slotData)">
                                      启用此版本</a-button>
                                    </template>
                                  </a-table>
                                </a-modal>
                              </div>

</template>

<script setup lang="ts">
import { ref as __ref, computed as __computed, watch as __watch, provide as __provide, onMounted as __onMounted, onActivated as __onActivated, onBeforeUnmount as __onBeforeUnmount, onUnmounted as __onUnmounted, onUpdated as __onUpdated, onDeactivated as __onDeactivated, nextTick as __nextTick } from "vue";
import { useRoute as __useRoute, useRouter as __useRouter, onBeforeRouteLeave as __onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat as __createPiniaCompat } from "@/composables/usePiniaCompat";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { eventBus as __eventBus } from "@/utils/event-bus";
import { createLegacyForm as __createLegacyForm } from "@/composables/useForm";
import { getAsyncRuntime } from "@/utils/common/async-state";
import { runAsync } from "@/utils/common/async-runner";
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/ViewApi";
import type { DynamicValue } from "@/types/dynamic";
defineOptions({ name: "PluginManager" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
function resolveValue(_extraArg1?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return aResult.apply(sfcVm, arguments as DynamicValue);
}
var aResult: DynamicValue = runAsync(getAsyncRuntime().mark(function resolveValueSenary() {
  return getAsyncRuntime().wrap(function (prevValue?: DynamicValue) {
    for (;;) switch (prevValue.prev = prevValue.next) {
      case 0:
        return prevValue.abrupt("return", request.request(routes.PLUGIN_LIST, request.httpMethods.GET));
      case 1:
      case "end":
        return prevValue.stop();
    }
  }, resolveValueSenary);
}));
function resolveValueSecondary(fieldValueSecondary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return aResultSecondary.apply(sfcVm, arguments as DynamicValue);
}
var aResultSecondary: DynamicValue = runAsync(getAsyncRuntime().mark(function resolveValueSeptenary(itemValue?: DynamicValue) {
  return getAsyncRuntime().wrap(function (iteratorState?: DynamicValue) {
    for (;;) switch (iteratorState.prev = iteratorState.next) {
      case 0:
        return iteratorState.abrupt("return", request.request(routes.PLUGIN_UPLOAD, request.httpMethods.POST, itemValue, {
          headers: {
            "Content-Type": "multipart/form-data"
          },
          timeout: 600000
        }));
      case 1:
      case "end":
        return iteratorState.stop();
    }
  }, resolveValueSeptenary);
}));
function resolveValueTertiary(currentValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return aResultTertiary.apply(sfcVm, arguments as DynamicValue);
}
var aResultTertiary: DynamicValue = runAsync(getAsyncRuntime().mark(function resolveValueOctonary(fieldValue?: DynamicValue) {
  return getAsyncRuntime().wrap(function (iteratorStateSecondary?: DynamicValue) {
    for (;;) switch (iteratorStateSecondary.prev = iteratorStateSecondary.next) {
      case 0:
        return iteratorStateSecondary.abrupt("return", request.request(routes.PLUGIN_ENABLE, request.httpMethods.POST, fieldValue));
      case 1:
      case "end":
        return iteratorStateSecondary.stop();
    }
  }, resolveValueOctonary);
}));
function resolveValueQuaternary(entryValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return aResultQuaternary.apply(sfcVm, arguments as DynamicValue);
}
var aResultQuaternary: DynamicValue = runAsync(getAsyncRuntime().mark(function resolveValueNonary(dataValue?: DynamicValue) {
  return getAsyncRuntime().wrap(function (iteratorStateTertiary?: DynamicValue) {
    for (;;) switch (iteratorStateTertiary.prev = iteratorStateTertiary.next) {
      case 0:
        return iteratorStateTertiary.abrupt("return", request.request(routes.PLUGIN_DISABLE, request.httpMethods.POST, dataValue));
      case 1:
      case "end":
        return iteratorStateTertiary.stop();
    }
  }, resolveValueNonary);
}));
function resolveValueQuinary(optionValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return aResultQuinary.apply(sfcVm, arguments as DynamicValue);
}
var aResultQuinary: DynamicValue = runAsync(getAsyncRuntime().mark(function resolveValueDenary(inputValue?: DynamicValue) {
  return getAsyncRuntime().wrap(function (iteratorStateQuaternary?: DynamicValue) {
    for (;;) switch (iteratorStateQuaternary.prev = iteratorStateQuaternary.next) {
      case 0:
        return iteratorStateQuaternary.abrupt("return", request.request(routes.PLUGIN_DELETE, request.httpMethods.POST, inputValue));
      case 1:
      case "end":
        return iteratorStateQuaternary.stop();
    }
  }, resolveValueDenary);
}));
var literalValue = /^[A-Za-z0-9_-]{1,64}$/;
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createPiniaCompat();
const __form_ref_form = __ref(null);
const form = __createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, DynamicValue>;
const loading = __ref(undefined);
const dataList = __ref(undefined);
const columns = __ref(undefined);
const uploadVisible = __ref(undefined);
const uploading = __ref(undefined);
const uploadForm = __ref(undefined);
const uploadFile = __ref(undefined);
const versionVisible = __ref(undefined);
const activeVersionRecord = __ref(undefined);
const versionRows = __ref(undefined);
const versionColumns = __ref(undefined);
const uploadFileList = __computed(function () {
  return sfcVm.uploadFile ? [{
    uid: "-1",
    name: sfcVm.uploadFile.name,
    status: "done"
  }] : [];
});
function ok(response, resultValue) {
  var selectedValue = response && response.data ? response.data : {};
  return selectedValue.code !== 0 ? (__message.error(selectedValue.msg || "操作失败"), false) : (resultValue && __message.success(resultValue), true);
}
function fail(responseValue) {
  __message.error(responseValue && responseValue.response && responseValue.response.data && responseValue.response.data.msg || "请求失败");
}
function baseName(cellValue) {
  if (!cellValue) return "-";
  var derivedList = String(cellValue).replace(/\\/g, "/").split("/");
  return derivedList[derivedList.length - 1];
}
function statusColor(recordItemSecondary) {
  return "running" === recordItemSecondary.status && recordItemSecondary.enabled ? "green" : "error" === recordItemSecondary.status ? "red" : "default";
}
function statusText(recordData) {
  return "running" === recordData.status && recordData.enabled ? "运行中" : "error" === recordData.status ? "错误" : "已停用";
}
function formatSize(rowValue) {
  return rowValue || rowValue === 0 ? rowValue < 1024 ? rowValue + " B" : rowValue < 1048576 ? (rowValue / 1024).toFixed(1) + " KB" : (rowValue / 1024 / 1024).toFixed(1) + " MB" : "-";
}
function loadList() {
  var componentInstance = sfcVm;
  return sfcVm.loading = true, resolveValue().then(function (responseSecondary?: DynamicValue) {
    componentInstance.loading = false;
    componentInstance.ok(responseSecondary) && (componentInstance.dataList = responseSecondary.data.data && responseSecondary.data.data.list || []);
  }).catch(function (payloadValue?: DynamicValue) {
    componentInstance.loading = false;
    componentInstance.fail(payloadValue);
  });
}
function openUpload() {
  sfcVm.uploadForm = {
    id: "",
    name: ""
  };
  sfcVm.uploadFile = null;
  sfcVm.uploadVisible = true;
}
function beforeUpload(recordItem) {
  var selectedValueSecondary = recordItem && (recordItem.name || recordItem.originFileObj && recordItem.originFileObj.name) || "",
    popValue: DynamicValue = String(selectedValueSecondary).replace(/\\/g, "/").split("/").pop(),
    selectedValueTertiary = popValue.includes(".") ? popValue.split(".").pop().toLowerCase() : "";
  return "dll" !== selectedValueTertiary && "so" !== selectedValueTertiary && "zip" !== selectedValueTertiary ? (__message.error("仅支持 .dll / .so 动态库或 .zip 完整包（当前：" + (popValue || "未知文件") + "）"), false) : recordItem.size === 0 || recordItem.size > 524288000 ? (__message.error("文件大小非法（不能超过 500MB 且不能为空）"), false) : (sfcVm.uploadFile = recordItem.originFileObj || recordItem, false);
}
function removeUploadFile() {
  return sfcVm.uploadFile = null, true;
}
function submitUpload() {
  var componentInstanceSecondary = sfcVm,
    normalizedText = (sfcVm.uploadForm.id || "").trim();
  if (literalValue.test(normalizedText)) {
    if (sfcVm.uploadFile) {
      var formData = new FormData();
      formData.append("id", normalizedText);
      formData.append("name", (sfcVm.uploadForm.name || "").trim());
      formData.append("file", sfcVm.uploadFile, sfcVm.uploadFile.name);
      sfcVm.uploading = true;
      resolveValueSecondary(formData).then(function (responseTertiary?: DynamicValue) {
        if (componentInstanceSecondary.uploading = false, componentInstanceSecondary.ok(responseTertiary)) {
          var selectedValueQuaternary = (responseTertiary.data.data || {}).hotLoaded ? "上传成功，已热加载新版本" : "上传成功（插件当前未启用）";
          __message.success(selectedValueQuaternary);
          componentInstanceSecondary.uploadVisible = false;
          componentInstanceSecondary.loadList();
        }
      }).catch(function (fieldValueTertiary?: DynamicValue) {
        componentInstanceSecondary.uploading = false;
        componentInstanceSecondary.fail(fieldValueTertiary);
      });
    } else __message.error("请选择动态库文件");
  } else __message.error("插件 ID 只允许字母、数字、下划线、连字符（1-64 字符）");
}
function handleEnable(recordInfo) {
  var componentInstanceTertiary = sfcVm;
  resolveValueTertiary({
    id: recordInfo.id
  }).then(function (fieldValueQuaternary?: DynamicValue) {
    componentInstanceTertiary.ok(fieldValueQuaternary, "已启用") && componentInstanceTertiary.loadList();
  }).catch(function (fieldValueQuinary?: DynamicValue) {
    return componentInstanceTertiary.fail(fieldValueQuinary);
  });
}
function handleDisable(recordEntry) {
  var componentInstanceQuaternary = sfcVm;
  resolveValueQuaternary({
    id: recordEntry.id
  }).then(function (fieldValueSenary?: DynamicValue) {
    componentInstanceQuaternary.ok(fieldValueSenary, "已停用") && componentInstanceQuaternary.loadList();
  }).catch(function (fieldValueSeptenary?: DynamicValue) {
    return componentInstanceQuaternary.fail(fieldValueSeptenary);
  });
}
function handleDelete(entityRecord) {
  var componentInstanceQuinary = sfcVm;
  resolveValueQuinary({
    id: entityRecord.id
  }).then(function (fieldValueOctonary?: DynamicValue) {
    componentInstanceQuinary.ok(fieldValueOctonary, "已删除") && componentInstanceQuinary.loadList();
  }).catch(function (fieldValueNonary?: DynamicValue) {
    return componentInstanceQuinary.fail(fieldValueNonary);
  });
}
function openVersions(versionsValue) {
  sfcVm.activeVersionRecord = versionsValue;
  sfcVm.versionRows = (versionsValue.versions || []).slice().reverse();
  sfcVm.versionVisible = true;
}
function enableVersion(fileValue) {
  var componentInstanceSenary = sfcVm;
  resolveValueTertiary({
    id: sfcVm.activeVersionRecord.id,
    version: fileValue.file
  }).then(function (fieldValueDenary?: DynamicValue) {
    componentInstanceSenary.ok(fieldValueDenary, "已切换到版本 " + componentInstanceSenary.baseName(fileValue.file)) && (componentInstanceSenary.versionVisible = false, componentInstanceSenary.loadList());
  }).catch(function (fieldValueAuxiliary?: DynamicValue) {
    return componentInstanceSenary.fail(fieldValueAuxiliary);
  });
}
const __state: Record<string, DynamicValue> = {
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
const __refsList: Record<string, DynamicValue> = {};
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
__onMounted(function () {
  sfcVm.loadList();
});
defineExpose(sfcVm);</script>
<style src="@/styles/views/ops/PluginManager.css"></style>

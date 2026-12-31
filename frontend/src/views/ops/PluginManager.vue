<template>
<div class="plugin-manager">
  <a-card>
    <div style="font-size: 16px; font-weight: 600" slot="title">
      插件管理
      <span style="font-size: 12px; font-weight: 400; color: #999; margin-left: 12px">
        启用状态下上传新版本会自动热加载（插件动态库常驻，不卸载）</span>
      </div>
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
                          <a-modal :visible="uploadVisible" title="上传插件" :width="640" :confirmLoading="uploading" okText="上传" cancelText="取消" @cancel="(event) => { uploadVisible=false; }" @ok="submitUpload">
                            <a-alert style="margin-bottom: 12px" message="插件 ID 只允许字母、数字、下划线、连字符（1-64 字符）。可直接上传 .dll / .so，也可上传包含动态库的 .zip 完整包。ISM 不接收运行配置，点名和算法全部写在动态库里；已启用插件上传新版本会立即热加载。" type="info" show-icon="">
                            </a-alert>
                            <a-form :label-col="{span:4}" :wrapper-col="{span:19}">
                              <a-form-item label="插件 ID" required="">
                                <a-input placeholder="例如 agc_algo" v-model="uploadForm.id">
                                </a-input>
                              </a-form-item>
                              <a-form-item label="显示名称">
                                <a-input placeholder="例如 AGC 算法插件" v-model="uploadForm.name">
                                </a-input>
                              </a-form-item>
                              <a-form-item label="动态库" required="">
                                <a-upload :fileList="uploadFileList" :beforeUpload="beforeUpload" accept=".dll,.so,.zip" :multiple="false" @remove="removeUploadFile">
                                  <a-button>
                                    <a-icon type="upload">
                                    </a-icon>
                                    选择 .dll / .so / .zip</a-button>
                                  </a-upload>
                                </a-form-item>
                              </a-form>
                            </a-modal>
                            <a-modal :visible="versionVisible" title="插件版本" :width="780" :footer="null" @cancel="(event) => { versionVisible=false; }">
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

<script>import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/Request";
import * as componentNormalizer from "@/utils/modules/ComponentNormalizer";
function resolveValue() {
  return aResult.apply(this, arguments);
}
function aResult() {
  return (aResult = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSenary() {
    return regeneratorRuntime.a().wrap(function (prevValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return prevValue.abrupt("return", request.request(routes.PLUGIN_LIST, request.httpMethods.GET));
        case 1:
        case "end":
          return prevValue.stop();
      }
    }, resolveValueSenary);
  }))).apply(this, arguments);
}
function resolveValueSecondary(fieldValueSecondary) {
  return aResultSecondary.apply(this, arguments);
}
function aResultSecondary() {
  return (aResultSecondary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSeptenary(itemValue) {
    return regeneratorRuntime.a().wrap(function (iteratorState) {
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
  }))).apply(this, arguments);
}
function resolveValueTertiary(currentValue) {
  return aResultTertiary.apply(this, arguments);
}
function aResultTertiary() {
  return (aResultTertiary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueOctonary(fieldValue) {
    return regeneratorRuntime.a().wrap(function (iteratorStateSecondary) {
      for (;;) switch (iteratorStateSecondary.prev = iteratorStateSecondary.next) {
        case 0:
          return iteratorStateSecondary.abrupt("return", request.request(routes.PLUGIN_ENABLE, request.httpMethods.POST, fieldValue));
        case 1:
        case "end":
          return iteratorStateSecondary.stop();
      }
    }, resolveValueOctonary);
  }))).apply(this, arguments);
}
function resolveValueQuaternary(entryValue) {
  return aResultQuaternary.apply(this, arguments);
}
function aResultQuaternary() {
  return (aResultQuaternary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueNonary(dataValue) {
    return regeneratorRuntime.a().wrap(function (iteratorStateTertiary) {
      for (;;) switch (iteratorStateTertiary.prev = iteratorStateTertiary.next) {
        case 0:
          return iteratorStateTertiary.abrupt("return", request.request(routes.PLUGIN_DISABLE, request.httpMethods.POST, dataValue));
        case 1:
        case "end":
          return iteratorStateTertiary.stop();
      }
    }, resolveValueNonary);
  }))).apply(this, arguments);
}
function resolveValueQuinary(optionValue) {
  return aResultQuinary.apply(this, arguments);
}
function aResultQuinary() {
  return (aResultQuinary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueDenary(inputValue) {
    return regeneratorRuntime.a().wrap(function (iteratorStateQuaternary) {
      for (;;) switch (iteratorStateQuaternary.prev = iteratorStateQuaternary.next) {
        case 0:
          return iteratorStateQuaternary.abrupt("return", request.request(routes.PLUGIN_DELETE, request.httpMethods.POST, inputValue));
        case 1:
        case "end":
          return iteratorStateQuaternary.stop();
      }
    }, resolveValueDenary);
  }))).apply(this, arguments);
}
var literalValue = /^[A-Za-z0-9_-]{1,64}$/;
export default {
  name: "PluginManager",
  data: function () {
    return {
      loading: false,
      dataList: [],
      columns: [{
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
      }],
      uploadVisible: false,
      uploading: false,
      uploadForm: {
        id: "",
        name: ""
      },
      uploadFile: null,
      versionVisible: false,
      activeVersionRecord: {
        activeFile: ""
      },
      versionRows: [],
      versionColumns: [{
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
      }]
    };
  },
  computed: {
    uploadFileList: function () {
      return this.uploadFile ? [{
        uid: "-1",
        name: this.uploadFile.name,
        status: "done"
      }] : [];
    }
  },
  mounted: function () {
    this.loadList();
  },
  methods: {
    ok: function (response, resultValue) {
      var selectedValue = response && response.data ? response.data : {};
      return selectedValue.code !== 0 ? (this.$message.error(selectedValue.msg || "操作失败"), false) : (resultValue && this.$message.success(resultValue), true);
    },
    fail: function (responseValue) {
      this.$message.error(responseValue && responseValue.response && responseValue.response.data && responseValue.response.data.msg || "请求失败");
    },
    baseName: function (cellValue) {
      if (!cellValue) return "-";
      var derivedList = String(cellValue).replace(/\\/g, "/").split("/");
      return derivedList[derivedList.length - 1];
    },
    statusColor: function (recordItemSecondary) {
      return "running" === recordItemSecondary.status && recordItemSecondary.enabled ? "green" : "error" === recordItemSecondary.status ? "red" : "default";
    },
    statusText: function (recordData) {
      return "running" === recordData.status && recordData.enabled ? "运行中" : "error" === recordData.status ? "错误" : "已停用";
    },
    formatSize: function (rowValue) {
      return rowValue || rowValue === 0 ? rowValue < 1024 ? rowValue + " B" : rowValue < 1048576 ? (rowValue / 1024).toFixed(1) + " KB" : (rowValue / 1024 / 1024).toFixed(1) + " MB" : "-";
    },
    loadList: function () {
      var componentInstance = this;
      return this.loading = true, resolveValue().then(function (responseSecondary) {
        componentInstance.loading = false;
        componentInstance.ok(responseSecondary) && (componentInstance.dataList = responseSecondary.data.data && responseSecondary.data.data.list || []);
      }).catch(function (payloadValue) {
        componentInstance.loading = false;
        componentInstance.fail(payloadValue);
      });
    },
    openUpload: function () {
      this.uploadForm = {
        id: "",
        name: ""
      };
      this.uploadFile = null;
      this.uploadVisible = true;
    },
    beforeUpload: function (recordItem) {
      var selectedValueSecondary = recordItem && (recordItem.name || recordItem.originFileObj && recordItem.originFileObj.name) || "",
        popValue = String(selectedValueSecondary).replace(/\\/g, "/").split("/").pop(),
        selectedValueTertiary = popValue.includes(".") ? popValue.split(".").pop().toLowerCase() : "";
      return "dll" !== selectedValueTertiary && "so" !== selectedValueTertiary && "zip" !== selectedValueTertiary ? (this.$message.error("仅支持 .dll / .so 动态库或 .zip 完整包（当前：" + (popValue || "未知文件") + "）"), false) : recordItem.size === 0 || recordItem.size > 524288000 ? (this.$message.error("文件大小非法（不能超过 500MB 且不能为空）"), false) : (this.uploadFile = recordItem.originFileObj || recordItem, false);
    },
    removeUploadFile: function () {
      return this.uploadFile = null, true;
    },
    submitUpload: function () {
      var componentInstanceSecondary = this,
        normalizedText = (this.uploadForm.id || "").trim();
      if (literalValue.test(normalizedText)) {
        if (this.uploadFile) {
          var formData = new FormData();
          formData.append("id", normalizedText);
          formData.append("name", (this.uploadForm.name || "").trim());
          formData.append("file", this.uploadFile, this.uploadFile.name);
          this.uploading = true;
          resolveValueSecondary(formData).then(function (responseTertiary) {
            if (componentInstanceSecondary.uploading = false, componentInstanceSecondary.ok(responseTertiary)) {
              var selectedValueQuaternary = (responseTertiary.data.data || {}).hotLoaded ? "上传成功，已热加载新版本" : "上传成功（插件当前未启用）";
              componentInstanceSecondary.$message.success(selectedValueQuaternary);
              componentInstanceSecondary.uploadVisible = false;
              componentInstanceSecondary.loadList();
            }
          }).catch(function (fieldValueTertiary) {
            componentInstanceSecondary.uploading = false;
            componentInstanceSecondary.fail(fieldValueTertiary);
          });
        } else this.$message.error("请选择动态库文件");
      } else this.$message.error("插件 ID 只允许字母、数字、下划线、连字符（1-64 字符）");
    },
    handleEnable: function (recordInfo) {
      var componentInstanceTertiary = this;
      resolveValueTertiary({
        id: recordInfo.id
      }).then(function (fieldValueQuaternary) {
        componentInstanceTertiary.ok(fieldValueQuaternary, "已启用") && componentInstanceTertiary.loadList();
      }).catch(function (fieldValueQuinary) {
        return componentInstanceTertiary.fail(fieldValueQuinary);
      });
    },
    handleDisable: function (recordEntry) {
      var componentInstanceQuaternary = this;
      resolveValueQuaternary({
        id: recordEntry.id
      }).then(function (fieldValueSenary) {
        componentInstanceQuaternary.ok(fieldValueSenary, "已停用") && componentInstanceQuaternary.loadList();
      }).catch(function (fieldValueSeptenary) {
        return componentInstanceQuaternary.fail(fieldValueSeptenary);
      });
    },
    handleDelete: function (entityRecord) {
      var componentInstanceQuinary = this;
      resolveValueQuinary({
        id: entityRecord.id
      }).then(function (fieldValueOctonary) {
        componentInstanceQuinary.ok(fieldValueOctonary, "已删除") && componentInstanceQuinary.loadList();
      }).catch(function (fieldValueNonary) {
        return componentInstanceQuinary.fail(fieldValueNonary);
      });
    },
    openVersions: function (versionsValue) {
      this.activeVersionRecord = versionsValue;
      this.versionRows = (versionsValue.versions || []).slice().reverse();
      this.versionVisible = true;
    },
    enableVersion: function (fileValue) {
      var componentInstanceSenary = this;
      resolveValueTertiary({
        id: this.activeVersionRecord.id,
        version: fileValue.file
      }).then(function (fieldValueDenary) {
        componentInstanceSenary.ok(fieldValueDenary, "已切换到版本 " + componentInstanceSenary.baseName(fileValue.file)) && (componentInstanceSenary.versionVisible = false, componentInstanceSenary.loadList());
      }).catch(function (fieldValueAuxiliary) {
        return componentInstanceSenary.fail(fieldValueAuxiliary);
      });
    }
  }
};</script>
<style>
.plugin-manager[data-v-3de13750]{padding:8px}
</style>

<template>
<div class="plugin-manager">
  <a-card>
    <div slot="title" style="font-size: 16px; font-weight: 600">
      插件管理
      <span style="font-size: 12px; font-weight: 400; color: #999; margin-left: 12px">
        启用状态下上传新版本会自动热加载（插件动态库常驻，不卸载）</span>
      </div>
      <a-row style="margin-bottom: 12px">
        <a-col span="24">
          <a-button icon="reload" :loading="loading" @click="loadList">
            刷新</a-button>
            <a-button type="primary" icon="upload" style="margin-left: 8px" @click="openUpload">
              上传插件</a-button>
              <a-button :loading="loading" style="margin-left: 8px" @click="loadList">
                查询状态</a-button>
              </a-col>
            </a-row>
            <template v-if="0!==list.length||loading">
            </template>
            <template v-else>
              <a-alert message="暂无插件，点击“上传插件”添加动态库" type="info" show-icon="" style="margin-bottom: 12px">
              </a-alert>
            </template>
            <a-table :columns="columns" :dataSource="list" rowKey="id" :pagination="false" :loading="loading" size="middle" :scroll="{x:1180}">
              <template #status="slotScope">
                <a-tag :color="statusColor(slotData)">
                  {{ statusText(slotData) }}</a-tag>
                </template>
                <template #activeFile="slotScope">
                  <span :title="slotData.activeFile">
                    {{ baseName(slotData.activeFile) }}</span>
                  </template>
                  <template #versions="slotScope">
                    <a-button type="link" size="small" @click="(clickEvent) => (openVersions(slotData))">
                      {{ " "+(slotData.versions||[]).length+" 个版本 " }}</a-button>
                    </template>
                    <template #describe="slotScope">
                      <span :title="slotData.describe">
                        {{ slotData.describe||"-" }}</span>
                      </template>
                      <template #lastError="slotScope">
                        <span :title="slotData.lastError" style="color: #f5222d">
                          {{ slotData.lastError||"-" }}</span>
                        </template>
                        <template #action="slotScope">
                          <template v-if="slotData.enabled">
                            <a-popconfirm title="确认停用该插件？停用后不再接收控制通知和周期调用。" okText="确认" cancelText="取消" @confirm="(confirmEvent) => (handleDisable(slotData))">
                              <a-button type="link" size="small">
                                停用</a-button>
                              </a-popconfirm>
                            </template>
                            <template v-else>
                              <a-button type="link" size="small" @click="(clickEvent2) => (handleEnable(slotData))">
                                启用</a-button>
                              </template>
                              <a-divider type="vertical">
                              </a-divider>
                              <a-popconfirm title="确认删除该插件？注册表记录将被移除（已加载模块常驻直到进程重启）。" okText="确认" cancelText="取消" @confirm="(confirmEvent2) => (handleDelete(slotData))">
                                <a-button type="link" size="small">
                                  删除</a-button>
                                </a-popconfirm>
                              </template>
                            </a-table>
                          </a-card>
                          <a-modal :visible="uploadVisible" title="上传插件" width="640" :confirmLoading="uploading" okText="上传" cancelText="取消" @cancel="(cancelEvent) => { uploadVisible=false; }" @ok="submitUpload">
                            <a-alert message="插件 ID 只允许字母、数字、下划线、连字符（1-64 字符）。可直接上传 .dll / .so，也可上传包含动态库的 .zip 完整包。ISM 不接收运行配置，点名和算法全部写在动态库里；已启用插件上传新版本会立即热加载。" type="info" show-icon="" style="margin-bottom: 12px">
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
                            <a-modal :visible="versionVisible" title="插件版本" width="780" footer="" @cancel="(cancelEvent2) => { versionVisible=false; }">
                              <a-table :columns="versionColumns" :dataSource="versionRows" rowKey="file" :pagination="false" size="small">
                                <template #size="slotScope">
                                  {{ " "+formatSize(slotData.size)+" " }}</template>
                                  <template #active="slotScope">
                                    <a-tag :color="slotData.file===activeVersionRecord.activeFile?'green':'default'">
                                      {{ " "+(slotData.file===activeVersionRecord.activeFile?"当前活动":"历史")+" " }}
                                    </a-tag>
                                  </template>
                                  <template #op="slotScope">
                                    <a-button type="link" size="small" :disabled="slotData.file===activeVersionRecord.activeFile" @click="(clickEvent3) => (enableVersion(slotData))">
                                      启用此版本</a-button>
                                    </template>
                                  </a-table>
                                </a-modal>
                              </div>
</template>

<script>import * as regeneratorRuntime from "@/utils/runtime/regeneratorRuntime.js";
import * as asyncToGenerator from "@/utils/runtime/asyncToGenerator.js";
import * as routes from "@/constants/routes.js";
import * as request2 from "@/api/services/request.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
function resolveValue() {
  return aResult.apply(this, arguments);
}
function aResult() {
  return (aResult = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue6() {
    return regeneratorRuntime.a().wrap(function (prevValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return prevValue.abrupt("return", request2.request(routes.PLUGIN_LIST, request2.httpMethods.GET));
        case 1:
        case "end":
          return prevValue.stop();
      }
    }, resolveValue6);
  }))).apply(this, arguments);
}
function resolveValue2(value) {
  return aResult2.apply(this, arguments);
}
function aResult2() {
  return (aResult2 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue7(itemValue) {
    return regeneratorRuntime.a().wrap(function (prevValue2) {
      for (;;) switch (prevValue2.prev = prevValue2.next) {
        case 0:
          return prevValue2.abrupt("return", request2.request(routes.PLUGIN_UPLOAD, request2.httpMethods.POST, itemValue, {
            headers: {
              "Content-Type": "multipart/form-data"
            },
            timeout: 600000
          }));
        case 1:
        case "end":
          return prevValue2.stop();
      }
    }, resolveValue7);
  }))).apply(this, arguments);
}
function resolveValue3(currentValue) {
  return aResult3.apply(this, arguments);
}
function aResult3() {
  return (aResult3 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue8(fieldValue) {
    return regeneratorRuntime.a().wrap(function (prevValue3) {
      for (;;) switch (prevValue3.prev = prevValue3.next) {
        case 0:
          return prevValue3.abrupt("return", request2.request(routes.PLUGIN_ENABLE, request2.httpMethods.POST, fieldValue));
        case 1:
        case "end":
          return prevValue3.stop();
      }
    }, resolveValue8);
  }))).apply(this, arguments);
}
function resolveValue4(entryValue) {
  return aResult4.apply(this, arguments);
}
function aResult4() {
  return (aResult4 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue9(dataValue) {
    return regeneratorRuntime.a().wrap(function (prevValue4) {
      for (;;) switch (prevValue4.prev = prevValue4.next) {
        case 0:
          return prevValue4.abrupt("return", request2.request(routes.PLUGIN_DISABLE, request2.httpMethods.POST, dataValue));
        case 1:
        case "end":
          return prevValue4.stop();
      }
    }, resolveValue9);
  }))).apply(this, arguments);
}
function resolveValue5(optionValue) {
  return aResult5.apply(this, arguments);
}
function aResult5() {
  return (aResult5 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue10(inputValue) {
    return regeneratorRuntime.a().wrap(function (prevValue5) {
      for (;;) switch (prevValue5.prev = prevValue5.next) {
        case 0:
          return prevValue5.abrupt("return", request2.request(routes.PLUGIN_DELETE, request2.httpMethods.POST, inputValue));
        case 1:
        case "end":
          return prevValue5.stop();
      }
    }, resolveValue10);
  }))).apply(this, arguments);
}
var literalValue = /^[A-Za-z0-9_-]{1,64}$/;
export default {
  name: "PluginManager",
  data: function () {
    return {
      loading: false,
      list: [],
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
    ok: function (response2, resultValue) {
      var selectedValue = response2 && response2.data ? response2.data : {};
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
    statusColor: function (record) {
      return "running" === record.status && record.enabled ? "green" : "error" === record.status ? "red" : "default";
    },
    statusText: function (recordData) {
      return "running" === recordData.status && recordData.enabled ? "运行中" : "error" === recordData.status ? "错误" : "已停用";
    },
    formatSize: function (rowValue) {
      return rowValue || rowValue === 0 ? rowValue < 1024 ? rowValue + " B" : rowValue < 1048576 ? (rowValue / 1024).toFixed(1) + " KB" : (rowValue / 1024 / 1024).toFixed(1) + " MB" : "-";
    },
    loadList: function () {
      var componentInstance = this;
      return this.loading = true, resolveValue().then(function (response3) {
        componentInstance.loading = false;
        componentInstance.ok(response3) && (componentInstance.list = response3.data.data && response3.data.data.list || []);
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
      var selectedValue2 = recordItem && (recordItem.name || recordItem.originFileObj && recordItem.originFileObj.name) || "",
        popValue = String(selectedValue2).replace(/\\/g, "/").split("/").pop(),
        selectedValue3 = popValue.includes(".") ? popValue.split(".").pop().toLowerCase() : "";
      return "dll" !== selectedValue3 && "so" !== selectedValue3 && "zip" !== selectedValue3 ? (this.$message.error("仅支持 .dll / .so 动态库或 .zip 完整包（当前：" + (popValue || "未知文件") + "）"), false) : recordItem.size === 0 || recordItem.size > 524288000 ? (this.$message.error("文件大小非法（不能超过 500MB 且不能为空）"), false) : (this.uploadFile = recordItem.originFileObj || recordItem, false);
    },
    removeUploadFile: function () {
      return this.uploadFile = null, true;
    },
    submitUpload: function () {
      var componentInstance2 = this,
        normalizedText = (this.uploadForm.id || "").trim();
      if (literalValue.test(normalizedText)) {
        if (this.uploadFile) {
          var formData = new FormData();
          formData.append("id", normalizedText);
          formData.append("name", (this.uploadForm.name || "").trim());
          formData.append("file", this.uploadFile, this.uploadFile.name);
          this.uploading = true;
          resolveValue2(formData).then(function (response4) {
            if (componentInstance2.uploading = false, componentInstance2.ok(response4)) {
              var selectedValue4 = (response4.data.data || {}).hotLoaded ? "上传成功，已热加载新版本" : "上传成功（插件当前未启用）";
              componentInstance2.$message.success(selectedValue4);
              componentInstance2.uploadVisible = false;
              componentInstance2.loadList();
            }
          }).catch(function (valueA) {
            componentInstance2.uploading = false;
            componentInstance2.fail(valueA);
          });
        } else this.$message.error("请选择动态库文件");
      } else this.$message.error("插件 ID 只允许字母、数字、下划线、连字符（1-64 字符）");
    },
    handleEnable: function (recordInfo) {
      var componentInstance3 = this;
      resolveValue3({
        id: recordInfo.id
      }).then(function (valueB) {
        componentInstance3.ok(valueB, "已启用") && componentInstance3.loadList();
      }).catch(function (valueC) {
        return componentInstance3.fail(valueC);
      });
    },
    handleDisable: function (recordEntry) {
      var componentInstance4 = this;
      resolveValue4({
        id: recordEntry.id
      }).then(function (valueD) {
        componentInstance4.ok(valueD, "已停用") && componentInstance4.loadList();
      }).catch(function (valueE) {
        return componentInstance4.fail(valueE);
      });
    },
    handleDelete: function (entityRecord) {
      var componentInstance5 = this;
      resolveValue5({
        id: entityRecord.id
      }).then(function (valueF) {
        componentInstance5.ok(valueF, "已删除") && componentInstance5.loadList();
      }).catch(function (valueG) {
        return componentInstance5.fail(valueG);
      });
    },
    openVersions: function (versionsValue) {
      this.activeVersionRecord = versionsValue;
      this.versionRows = (versionsValue.versions || []).slice().reverse();
      this.versionVisible = true;
    },
    enableVersion: function (fileValue) {
      var componentInstance6 = this;
      resolveValue3({
        id: this.activeVersionRecord.id,
        version: fileValue.file
      }).then(function (valueH) {
        componentInstance6.ok(valueH, "已切换到版本 " + componentInstance6.baseName(fileValue.file)) && (componentInstance6.versionVisible = false, componentInstance6.loadList());
      }).catch(function (valueJ) {
        return componentInstance6.fail(valueJ);
      });
    }
  }
};</script>
<style>
/* 反编译自原项目编译样式 chunk-2d946314.css */
.plugin-manager {
  padding: 8px;
}
</style>

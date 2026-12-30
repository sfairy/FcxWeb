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
              <template #status="slotProps">
                <a-tag :color="statusColor(slotIndex)">
                  {{ statusText(slotIndex) }}</a-tag>
                </template>
                <template #activeFile="slotProps">
                  <span :title="slotIndex.activeFile">
                    {{ baseName(slotIndex.activeFile) }}</span>
                  </template>
                  <template #versions="slotProps">
                    <a-button type="link" size="small" @click="(event185) => (openVersions(slotIndex))">
                      {{ " "+(slotIndex.versions||[]).length+" 个版本 " }}</a-button>
                    </template>
                    <template #describe="slotProps">
                      <span :title="slotIndex.describe">
                        {{ slotIndex.describe||"-" }}</span>
                      </template>
                      <template #lastError="slotProps">
                        <span :title="slotIndex.lastError" style="color: #f5222d">
                          {{ slotIndex.lastError||"-" }}</span>
                        </template>
                        <template #action="slotProps">
                          <template v-if="slotIndex.enabled">
                            <a-popconfirm title="确认停用该插件？停用后不再接收控制通知和周期调用。" okText="确认" cancelText="取消" @confirm="(event199) => (handleDisable(slotIndex))">
                              <a-button type="link" size="small">
                                停用</a-button>
                              </a-popconfirm>
                            </template>
                            <template v-else>
                              <a-button type="link" size="small" @click="(event201) => (handleEnable(slotIndex))">
                                启用</a-button>
                              </template>
                              <a-divider type="vertical">
                              </a-divider>
                              <a-popconfirm title="确认删除该插件？注册表记录将被移除（已加载模块常驻直到进程重启）。" okText="确认" cancelText="取消" @confirm="(event203) => (handleDelete(slotIndex))">
                                <a-button type="link" size="small">
                                  删除</a-button>
                                </a-popconfirm>
                              </template>
                            </a-table>
                          </a-card>
                          <a-modal :visible="uploadVisible" title="上传插件" width="640" :confirmLoading="uploading" okText="上传" cancelText="取消" @cancel="(event205) => { uploadVisible=false; }" @ok="submitUpload">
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
                            <a-modal :visible="versionVisible" title="插件版本" width="780" footer="" @cancel="(event211) => { versionVisible=false; }">
                              <a-table :columns="versionColumns" :dataSource="versionRows" rowKey="file" :pagination="false" size="small">
                                <template #size="slotProps">
                                  {{ " "+formatSize(slotIndex.size)+" " }}</template>
                                  <template #active="slotProps">
                                    <a-tag :color="slotIndex.file===activeVersionRecord.activeFile?&quot;green&quot;:&quot;default&quot;">
                                      {{ " "+(slotIndex.file===activeVersionRecord.activeFile?"当前活动":"历史")+" " }}
                                    </a-tag>
                                  </template>
                                  <template #op="slotProps">
                                    <a-button type="link" size="small" :disabled="slotIndex.file===activeVersionRecord.activeFile" @click="(event225) => (enableVersion(slotIndex))">
                                      启用此版本</a-button>
                                    </template>
                                  </a-table>
                                </a-modal>
                              </div>
</template>

<script>import * as module_16 from "@/utils/runtime/c7eb.js";
import * as module_17 from "@/utils/runtime/1da1.js";
import * as module_18 from "@/constants/routes.js";
import * as module_19 from "@/api/services/b775.js";
import * as module_32 from "@/utils/modules/2877.js";
import * as __inline_5085 from "@/constants/modules/5085.js";
function fn20() {
  return fn21.apply(this, arguments);
}
function fn21() {
  return (fn21 = module_17.a(module_16.a().mark(function fn55() {
    return module_16.a().wrap(function (param57) {
      for (;;) switch (param57.prev = param57.next) {
        case 0:
          return param57.abrupt("return", module_19.g(module_18.PLUGIN_LIST, module_19.b.GET));
        case 1:
        case "end":
          return param57.stop();
      }
    }, fn55);
  }))).apply(this, arguments);
}
function fn22(param59) {
  return fn23.apply(this, arguments);
}
function fn23() {
  return (fn23 = module_17.a(module_16.a().mark(function fn62(param61) {
    return module_16.a().wrap(function (param65) {
      for (;;) switch (param65.prev = param65.next) {
        case 0:
          return param65.abrupt("return", module_19.g(module_18.PLUGIN_UPLOAD, module_19.b.POST, param61, {
            headers: {
              "Content-Type": "multipart/form-data"
            },
            timeout: 600000
          }));
        case 1:
        case "end":
          return param65.stop();
      }
    }, fn62);
  }))).apply(this, arguments);
}
function fn24(param67) {
  return fn25.apply(this, arguments);
}
function fn25() {
  return (fn25 = module_17.a(module_16.a().mark(function fn70(param69) {
    return module_16.a().wrap(function (param73) {
      for (;;) switch (param73.prev = param73.next) {
        case 0:
          return param73.abrupt("return", module_19.g(module_18.PLUGIN_ENABLE, module_19.b.POST, param69));
        case 1:
        case "end":
          return param73.stop();
      }
    }, fn70);
  }))).apply(this, arguments);
}
function fn26(param75) {
  return fn27.apply(this, arguments);
}
function fn27() {
  return (fn27 = module_17.a(module_16.a().mark(function fn78(param77) {
    return module_16.a().wrap(function (param81) {
      for (;;) switch (param81.prev = param81.next) {
        case 0:
          return param81.abrupt("return", module_19.g(module_18.PLUGIN_DISABLE, module_19.b.POST, param77));
        case 1:
        case "end":
          return param81.stop();
      }
    }, fn78);
  }))).apply(this, arguments);
}
function fn28(param83) {
  return fn29.apply(this, arguments);
}
function fn29() {
  return (fn29 = module_17.a(module_16.a().mark(function fn86(param85) {
    return module_16.a().wrap(function (param89) {
      for (;;) switch (param89.prev = param89.next) {
        case 0:
          return param89.abrupt("return", module_19.g(module_18.PLUGIN_DELETE, module_19.b.POST, param85));
        case 1:
        case "end":
          return param89.stop();
      }
    }, fn86);
  }))).apply(this, arguments);
}
var local30 = /^[A-Za-z0-9_-]{1,64}$/;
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
    ok: function (param91, param92) {
      var local93 = param91 && param91.data ? param91.data : {};
      return local93.code !== 0 ? (this.$message.error(local93.msg || "操作失败"), false) : (param92 && this.$message.success(param92), true);
    },
    fail: function (param97) {
      this.$message.error(param97 && param97.response && param97.response.data && param97.response.data.msg || "请求失败");
    },
    baseName: function (param99) {
      if (!param99) return "-";
      var local100 = String(param99).replace(/\\/g, "/").split("/");
      return local100[local100.length - 1];
    },
    statusColor: function (param103) {
      return "running" === param103.status && param103.enabled ? "green" : "error" === param103.status ? "red" : "default";
    },
    statusText: function (param105) {
      return "running" === param105.status && param105.enabled ? "运行中" : "error" === param105.status ? "错误" : "已停用";
    },
    formatSize: function (param107) {
      return param107 || param107 === 0 ? param107 < 1024 ? param107 + " B" : param107 < 1048576 ? (param107 / 1024).toFixed(1) + " KB" : (param107 / 1024 / 1024).toFixed(1) + " MB" : "-";
    },
    loadList: function () {
      var vm109 = this;
      return this.loading = true, fn20().then(function (param111) {
        vm109.loading = false;
        vm109.ok(param111) && (vm109.list = param111.data.data && param111.data.data.list || []);
      }).catch(function (param113) {
        vm109.loading = false;
        vm109.fail(param113);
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
    beforeUpload: function (param115) {
      var local116 = param115 && (param115.name || param115.originFileObj && param115.originFileObj.name) || "",
        local117 = String(local116).replace(/\\/g, "/").split("/").pop(),
        local118 = local117.includes(".") ? local117.split(".").pop().toLowerCase() : "";
      return "dll" !== local118 && "so" !== local118 && "zip" !== local118 ? (this.$message.error("仅支持 .dll / .so 动态库或 .zip 完整包（当前：" + (local117 || "未知文件") + "）"), false) : param115.size === 0 || param115.size > 524288000 ? (this.$message.error("文件大小非法（不能超过 500MB 且不能为空）"), false) : (this.uploadFile = param115.originFileObj || param115, false);
    },
    removeUploadFile: function () {
      return this.uploadFile = null, true;
    },
    submitUpload: function () {
      var vm123 = this,
        local124 = (this.uploadForm.id || "").trim();
      if (local30.test(local124)) {
        if (this.uploadFile) {
          var instance125 = new FormData();
          instance125.append("id", local124);
          instance125.append("name", (this.uploadForm.name || "").trim());
          instance125.append("file", this.uploadFile, this.uploadFile.name);
          this.uploading = true;
          fn22(instance125).then(function (param129) {
            if (vm123.uploading = false, vm123.ok(param129)) {
              var local130 = (param129.data.data || {}).hotLoaded ? "上传成功，已热加载新版本" : "上传成功（插件当前未启用）";
              vm123.$message.success(local130);
              vm123.uploadVisible = false;
              vm123.loadList();
            }
          }).catch(function (param133) {
            vm123.uploading = false;
            vm123.fail(param133);
          });
        } else this.$message.error("请选择动态库文件");
      } else this.$message.error("插件 ID 只允许字母、数字、下划线、连字符（1-64 字符）");
    },
    handleEnable: function (param135) {
      var vm136 = this;
      fn24({
        id: param135.id
      }).then(function (param139) {
        vm136.ok(param139, "已启用") && vm136.loadList();
      }).catch(function (param141) {
        return vm136.fail(param141);
      });
    },
    handleDisable: function (param143) {
      var vm144 = this;
      fn26({
        id: param143.id
      }).then(function (param147) {
        vm144.ok(param147, "已停用") && vm144.loadList();
      }).catch(function (param149) {
        return vm144.fail(param149);
      });
    },
    handleDelete: function (param151) {
      var vm152 = this;
      fn28({
        id: param151.id
      }).then(function (param155) {
        vm152.ok(param155, "已删除") && vm152.loadList();
      }).catch(function (param157) {
        return vm152.fail(param157);
      });
    },
    openVersions: function (param159) {
      this.activeVersionRecord = param159;
      this.versionRows = (param159.versions || []).slice().reverse();
      this.versionVisible = true;
    },
    enableVersion: function (param161) {
      var vm162 = this;
      fn24({
        id: this.activeVersionRecord.id,
        version: param161.file
      }).then(function (param165) {
        vm162.ok(param165, "已切换到版本 " + vm162.baseName(param161.file)) && (vm162.versionVisible = false, vm162.loadList());
      }).catch(function (param167) {
        return vm162.fail(param167);
      });
    }
  }
};</script>
<style src="@/styles/chunks/chunk-2d946314.css"></style>

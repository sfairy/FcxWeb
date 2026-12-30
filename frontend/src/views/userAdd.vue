<template>
<a-card>
  <a-modal title="选择目标系统" ok-text="下载安装包" cancel-text="取消" v-model="platformVisible" @ok="confirmBindDevice">
    <a-radio-group v-model="bindingPlatform">
      <a-radio value="windows">
        Windows</a-radio>
        <a-radio value="linux">
          Linux</a-radio>
          <a-radio value="android">
            Android</a-radio>
            <a-radio value="ios">
              iOS</a-radio>
            </a-radio-group>
            <template v-if="'android'===bindingPlatform||'ios'===bindingPlatform">
              <p class="platform-hint">
                移动端证书包由 App 自动导入，不需要在系统设置中安装证书。</p>
              </template>
              <template v-else>
                <p class="platform-hint">
                  安装包会自动导入客户端证书，安装完成后重启浏览器。</p>
                </template>
              </a-modal>
              <a-space class="operator">
                <a-button type="primary" icon="user-add" @click="UserAdd">
                  {{ $t("dataModel.newModel") }}</a-button>
                  <a-button type="default" icon="sync" :loading="refIconLoading" @click="(clickEvent) => (refresh())">
                    {{ $t("dataModel.refModel") }}</a-button>
                  </a-space>
                  <a-spin :spinning="messageShowLoad" :tip="$t('account.settings.basic.loading')" style="padding: 1px">
                    <a-table rowKey="ID" :pagination="pagination" :columns="columns" :data-source="UserList">
                      <template v-for="(vforEvent, vforEvent2) in columns">
                        <template>
                          <span :key="vforEvent2">
                            {{ $t(vforEvent.slotName) }}</span>
                          </template>
                        </template>
                        <template #role="slotScope">
                          <div>
                            <template v-if="'Operator'==slotScope">
                              <span>
                                {{ $t("account.settings.UserList.RoleOperator") }}</span>
                              </template>
                              <template v-else>
                              </template>
                              <template v-if="'User'==slotScope">
                                <span>
                                  {{ $t("account.settings.UserList.RoleUser") }}</span>
                                </template>
                                <template v-else>
                                </template>
                                <template v-if="'Operator'!=slotScope&&'User'!=slotScope">
                                  <span>
                                    {{ slotScope }}</span>
                                  </template>
                                  <template v-else>
                                  </template>
                                </div>
                              </template>
                              <template #deviceBinding="slotScope">
                                <div>
                                  <template v-if="slotData.device_bind_enabled">
                                    <a-tag color="green">
                                      已绑定</a-tag>
                                    </template>
                                    <template v-else>
                                      <a-tag>
                                        未绑定</a-tag>
                                      </template>
                                    </div>
                                  </template>
                                  <template #action="slotScope">
                                    <div>
                                      <div class="user-actions">
                                        <template v-if="slotData.device_bind_enabled">
                                          <a-button type="link" size="small" icon="download" @click="(clickEvent2) => (bindDevice(slotData))">
                                            重生成</a-button>
                                          </template>
                                          <template v-else>
                                            <a-popconfirm title="绑定后该账号只能在导入证书的电脑登录，确定继续吗？" @confirm="(confirmEvent) => (bindDevice(slotData))">
                                              <a-button type="link" size="small" icon="lock">
                                                绑定</a-button>
                                              </a-popconfirm>
                                            </template>
                                            <template v-if="slotData.device_bind_enabled">
                                              <a-popconfirm title="解绑后该账号可以在任意电脑登录，确定继续吗？" @confirm="(confirmEvent2) => (unbindDevice(slotData))">
                                                <a-button type="link" size="small" icon="unlock">
                                                  解绑</a-button>
                                                </a-popconfirm>
                                              </template>
                                              <template v-else>
                                              </template>
                                              <a-popconfirm :title="$t('dataModel.deleteConfirm')" @confirm="(confirmEvent3) => (UserDel(slotData))">
                                                <a-icon slot="icon" type="question-circle-o" style="color: red">
                                                </a-icon>
                                                <a-button type="link" size="small" icon="delete" class="danger-action">
                                                  {{ $t("dataModel.delete") }}</a-button>
                                                </a-popconfirm>
                                              </div>
                                            </div>
                                          </template>
                                        </a-table>
                                      </a-spin>
                                    </a-card>
</template>

<script>import * as userAuthApi from "@/api/services/userAuthApi.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
export default {
  name: "UserAdd",
  data: function () {
    return {
      pagination: {
        pageSize: 15,
        showSizeChanger: true
      },
      UserList: [],
      refIconLoading: false,
      messageShowLoad: false,
      platformVisible: false,
      bindingUser: null,
      bindingPlatform: "windows",
      columns: [{
        width: "7%",
        slotName: "dataModel.modelTableIndex",
        scopedSlots: {
          customRender: "serial",
          title: "dataModel.modelTableIndex"
        },
        dataIndex: "ID"
      }, {
        width: "10%",
        slotName: "account.settings.basic.UserName",
        scopedSlots: {
          customRender: "serial",
          title: "account.settings.basic.UserName"
        },
        dataIndex: "Username"
      }, {
        width: "10%",
        slotName: "account.settings.basic.name",
        scopedSlots: {
          customRender: "serial",
          title: "account.settings.basic.name"
        },
        dataIndex: "name"
      }, {
        slotName: "account.settings.basic.position",
        width: "10%",
        scopedSlots: {
          customRender: "serial",
          title: "account.settings.basic.position"
        },
        dataIndex: "job"
      }, {
        width: "10%",
        slotName: "account.settings.basic.phone",
        scopedSlots: {
          customRender: "serial",
          title: "account.settings.basic.phone"
        },
        dataIndex: "phone"
      }, {
        width: "10%",
        slotName: "account.settings.basic.email",
        scopedSlots: {
          customRender: "serial",
          title: "account.settings.basic.email"
        },
        dataIndex: "email"
      }, {
        width: "10%",
        slotName: "account.settings.basic.Role",
        scopedSlots: {
          customRender: "role",
          title: "account.settings.basic.Role"
        },
        dataIndex: "role"
      }, {
        width: "10%",
        title: "设备绑定",
        scopedSlots: {
          customRender: "deviceBinding"
        },
        dataIndex: "device_bind_enabled"
      }, {
        width: "30%",
        title: "操作",
        scopedSlots: {
          customRender: "action",
          title: "dataModel.modelTableOpt"
        }
      }]
    };
  },
  created: function () {
    this.SystemUserList();
  },
  activated: function () {
    this._hasBeenActivated && this.SystemUserList();
    this._hasBeenActivated = true;
  },
  methods: {
    resetLoading: function () {
      this.messageShowLoad = false;
      this.refIconLoading = false;
    },
    refresh: function () {
      this.refIconLoading = true;
      this.SystemUserList();
    },
    SystemUserList: function () {
      var componentInstance = this;
      componentInstance.UserList = [];
      this.messageShowLoad = true;
      userAuthApi.systemUserList().then(function (response) {
        response.data.code == 0 && (componentInstance.UserList = response.data.List);
      }).finally(function (value) {
        componentInstance.resetLoading();
      });
    },
    UserAdd: function () {
      this.$router.push("/Setting/UserAdd");
    },
    UserDel: function (record) {
      var componentInstance2 = this,
        entityRecord = {
          id: record.ID,
          Name: record.name
        };
      componentInstance2.messageShowLoad = true;
      userAuthApi.systemUserDel(entityRecord).then(function (response2) {
        response2.data.code == 200 && componentInstance2.SystemUserList();
      }).finally(function (itemValue) {
        componentInstance2.resetLoading();
      });
    },
    bindDevice: function (currentValue) {
      this.bindingUser = currentValue;
      this.bindingPlatform = "windows";
      this.platformVisible = true;
    },
    confirmBindDevice: function () {
      var componentInstance3 = this;
      componentInstance3.bindingUser && (componentInstance3.platformVisible = false, componentInstance3.messageShowLoad = true, userAuthApi.systemUserDeviceBinding({
        Uuid: componentInstance3.bindingUser.uuid,
        Enabled: true,
        Platform: componentInstance3.bindingPlatform
      }).then(function (response3) {
        if (response3.data.code == 200) {
          componentInstance3.downloadInstaller(response3.data.installer, response3.data.filename);
          var selectedValue = "android" === componentInstance3.bindingPlatform || "ios" === componentInstance3.bindingPlatform;
          componentInstance3.$message.success(selectedValue ? "移动证书包已下载，请在 App 登录页导入" : "安装包已下载，请在目标电脑运行");
          componentInstance3.SystemUserList();
        } else componentInstance3.$message.error(response3.data.msg || "证书生成失败");
      }).finally(function () {
        componentInstance3.resetLoading();
      }));
    },
    unbindDevice: function (recordData) {
      var componentInstance4 = this;
      componentInstance4.messageShowLoad = true;
      userAuthApi.systemUserDeviceBinding({
        Uuid: recordData.uuid,
        Enabled: false
      }).then(function (response4) {
        response4.data.code == 200 ? (componentInstance4.$message.success("设备绑定已解除"), componentInstance4.SystemUserList()) : componentInstance4.$message.error(response4.data.msg || "解绑失败");
      }).finally(function () {
        componentInstance4.resetLoading();
      });
    },
    downloadInstaller: function (fieldValue, entryValue) {
      for (var atobValue = window.atob(fieldValue), uint8ArrayInstance = new Uint8Array(atobValue.length), numericValue = 0; numericValue < atobValue.length; numericValue++) uint8ArrayInstance[numericValue] = atobValue.charCodeAt(numericValue);
      var blobInstance = new Blob([uint8ArrayInstance], {
          type: "application/octet-stream"
        }),
        createObjectURLValue = window.URL.createObjectURL(blobInstance),
        createElementValue = document.createElement("a");
      createElementValue.href = createObjectURLValue;
      createElementValue.download = entryValue || "device_installer.cmd";
      document.body.appendChild(createElementValue);
      createElementValue.click();
      document.body.removeChild(createElementValue);
      window.URL.revokeObjectURL(createObjectURLValue);
    }
  }
};</script>
<style>
/* 反编译自原项目编译样式 chunk-20ddf892.css */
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
  -webkit-animation: nprogress-spinner-7188c005 0.4s linear infinite;
  animation: nprogress-spinner-7188c005 0.4s linear infinite;
}
.nprogress-custom-parent {
  overflow: hidden;
  position: relative;
}
.nprogress-custom-parent #nprogress .bar,
.nprogress-custom-parent #nprogress .spinner {
  position: absolute;
}
@-webkit-keyframes nprogress-spinner-7188c005 {
  0% {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
  }
}
@keyframes nprogress-spinner-7188c005 {
  0% {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
    transform: rotate(1turn);
  }
}
.operator {
  margin-bottom: 18px;
}
.platform-hint {
  margin-top: 16px;
  color: rgba(0, 0, 0, 0.65);
}
.user-actions {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -ms-flex-wrap: wrap;
  flex-wrap: wrap;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 2px 4px;
  min-width: 190px;
  white-space: nowrap;
}
.user-actions .ant-btn {
  padding: 0 3px;
  height: 28px;
}
.user-actions .danger-action {
  color: #eb2f96;
}
.ant-table-thead > tr > th {
  padding: 10px 10px;
  overflow-wrap: break-word;
}
.ant-table-tbody > tr > td {
  padding: 7px 5px;
  overflow-wrap: break-word;
}
.ant-table-thead > tr > th {
  color: #909399;
  font-weight: 500;
  text-align: left;
  -webkit-transition: background 0.3s ease;
  transition: background 0.3s ease;
}
</style>

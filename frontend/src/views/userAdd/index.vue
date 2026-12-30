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
            <template v-if="&quot;android&quot;===bindingPlatform||&quot;ios&quot;===bindingPlatform">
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
                  <a-button type="default" icon="sync" :loading="refIconLoading" @click="(event75) => (refresh())">
                    {{ $t("dataModel.refModel") }}</a-button>
                  </a-space>
                  <a-spin :spinning="messageShowLoad" :tip="$t(&quot;account.settings.basic.loading&quot;)" style="padding: 1px">
                    <a-table rowKey="ID" :pagination="pagination" :columns="columns" :data-source="UserList">
                      <template v-for="(event95, event96) in columns">
                        <template>
                          <span :key="event96">
                            {{ $t(event95.slotName) }}</span>
                          </template>
                        </template>
                        <template #role="slotProps">
                          <div>
                            <template v-if="&quot;Operator&quot;==slotProps">
                              <span>
                                {{ $t("account.settings.UserList.RoleOperator") }}</span>
                              </template>
                              <template v-else>
                              </template>
                              <template v-if="&quot;User&quot;==slotProps">
                                <span>
                                  {{ $t("account.settings.UserList.RoleUser") }}</span>
                                </template>
                                <template v-else>
                                </template>
                                <template v-if="&quot;Operator&quot;!=slotProps&&&quot;User&quot;!=slotProps">
                                  <span>
                                    {{ slotProps }}</span>
                                  </template>
                                  <template v-else>
                                  </template>
                                </div>
                              </template>
                              <template #deviceBinding="slotProps">
                                <div>
                                  <template v-if="slotIndex.device_bind_enabled">
                                    <a-tag color="green">
                                      已绑定</a-tag>
                                    </template>
                                    <template v-else>
                                      <a-tag>
                                        未绑定</a-tag>
                                      </template>
                                    </div>
                                  </template>
                                  <template #action="slotProps">
                                    <div>
                                      <div class="user-actions">
                                        <template v-if="slotIndex.device_bind_enabled">
                                          <a-button type="link" size="small" icon="download" @click="(event87) => (bindDevice(slotIndex))">
                                            重生成</a-button>
                                          </template>
                                          <template v-else>
                                            <a-popconfirm title="绑定后该账号只能在导入证书的电脑登录，确定继续吗？" @confirm="(event89) => (bindDevice(slotIndex))">
                                              <a-button type="link" size="small" icon="lock">
                                                绑定</a-button>
                                              </a-popconfirm>
                                            </template>
                                            <template v-if="slotIndex.device_bind_enabled">
                                              <a-popconfirm title="解绑后该账号可以在任意电脑登录，确定继续吗？" @confirm="(event91) => (unbindDevice(slotIndex))">
                                                <a-button type="link" size="small" icon="unlock">
                                                  解绑</a-button>
                                                </a-popconfirm>
                                              </template>
                                              <template v-else>
                                              </template>
                                              <a-popconfirm :title="$t(&quot;dataModel.deleteConfirm&quot;)" @confirm="(event93) => (UserDel(slotIndex))">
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

<script>import * as module_10 from "@/constants/modules/93d6.js";
import * as module_12 from "@/utils/modules/2877.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_c01a from "@/constants/modules/c01a.js";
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
      var vm21 = this;
      vm21.UserList = [];
      this.messageShowLoad = true;
      module_10.k().then(function (param23) {
        param23.data.code == 0 && (vm21.UserList = param23.data.List);
      }).finally(function (param25) {
        vm21.resetLoading();
      });
    },
    UserAdd: function () {
      this.$router.push("/Setting/UserAdd");
    },
    UserDel: function (param27) {
      var vm28 = this,
        record29 = {
          id: param27.ID,
          Name: param27.name
        };
      vm28.messageShowLoad = true;
      module_10.i(record29).then(function (param33) {
        param33.data.code == 200 && vm28.SystemUserList();
      }).finally(function (param35) {
        vm28.resetLoading();
      });
    },
    bindDevice: function (param37) {
      this.bindingUser = param37;
      this.bindingPlatform = "windows";
      this.platformVisible = true;
    },
    confirmBindDevice: function () {
      var vm39 = this;
      vm39.bindingUser && (vm39.platformVisible = false, vm39.messageShowLoad = true, module_10.j({
        Uuid: vm39.bindingUser.uuid,
        Enabled: true,
        Platform: vm39.bindingPlatform
      }).then(function (param41) {
        if (param41.data.code == 200) {
          vm39.downloadInstaller(param41.data.installer, param41.data.filename);
          var local42 = "android" === vm39.bindingPlatform || "ios" === vm39.bindingPlatform;
          vm39.$message.success(local42 ? "移动证书包已下载，请在 App 登录页导入" : "安装包已下载，请在目标电脑运行");
          vm39.SystemUserList();
        } else vm39.$message.error(param41.data.msg || "证书生成失败");
      }).finally(function () {
        vm39.resetLoading();
      }));
    },
    unbindDevice: function (param45) {
      var vm46 = this;
      vm46.messageShowLoad = true;
      module_10.j({
        Uuid: param45.uuid,
        Enabled: false
      }).then(function (param49) {
        param49.data.code == 200 ? (vm46.$message.success("设备绑定已解除"), vm46.SystemUserList()) : vm46.$message.error(param49.data.msg || "解绑失败");
      }).finally(function () {
        vm46.resetLoading();
      });
    },
    downloadInstaller: function (param51, param52) {
      for (var local53 = window.atob(param51), instance54 = new Uint8Array(local53.length), local55 = 0; local55 < local53.length; local55++) instance54[local55] = local53.charCodeAt(local55);
      var instance56 = new Blob([instance54], {
          type: "application/octet-stream"
        }),
        local57 = window.URL.createObjectURL(instance56),
        local58 = document.createElement("a");
      local58.href = local57;
      local58.download = param52 || "device_installer.cmd";
      document.body.appendChild(local58);
      local58.click();
      document.body.removeChild(local58);
      window.URL.revokeObjectURL(local57);
    }
  }
};</script>
<style src="@/styles/chunks/chunk-20ddf892.css"></style>

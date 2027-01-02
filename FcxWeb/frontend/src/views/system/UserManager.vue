<template>

<a-card class="view-user-manager">
  <a-modal title="选择目标系统" ok-text="下载安装包" cancel-text="取消" v-model:open="platformVisible" @ok="confirmBindDevice">
    <a-radio-group v-model:value="bindingPlatform">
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
                  {{ $t('dataModel.newModel') }}</a-button>
                  <a-button type="default" icon="sync" :loading="refIconLoading" @click="refresh()">
                    {{ $t('dataModel.refModel') }}</a-button>
                  </a-space>
                  <a-spin class="u-padding-1px" :spinning="messageShowLoad" :tip="$t('account.settings.basic.loading')">
                    <a-table rowKey="ID" :pagination="pagination" :columns="columns" :data-source="UserList">
                      <template #headerCell="{ column }"><span>{{ column.title || $t(column.slotName) }}</span></template>
                        <template #role="slotScope">
                          <div>
                            <template v-if="'Operator'==slotScope">
                              <span>
                                {{ $t('account.settings.UserList.RoleOperator') }}</span>
                              </template>
                              <template v-if="'User'==slotScope">
                                <span>
                                  {{ $t('account.settings.UserList.RoleUser') }}</span>
                                </template>
                                <template v-if="'Operator'!=slotScope&amp;&amp;'User'!=slotScope">
                                  <span>
                                    {{ slotScope }}</span>
                                  </template>
                                </div>
                              </template>
                              <template #deviceBinding="slotScope, slotData">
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
                                  <template #action="slotScope, slotData">
                                    <div>
                                      <div class="user-actions">
                                        <template v-if="slotData.device_bind_enabled">
                                          <a-button type="link" size="small" icon="download" @click="bindDevice(slotData)">
                                            重生成</a-button>
                                          </template>
                                          <template v-else>
                                            <a-popconfirm title="绑定后该账号只能在导入证书的电脑登录，确定继续吗？" @confirm="bindDevice(slotData)">
                                              <a-button type="link" size="small" icon="lock">
                                                绑定</a-button>
                                              </a-popconfirm>
                                            </template>
                                            <template v-if="slotData.device_bind_enabled">
                                              <a-popconfirm title="解绑后该账号可以在任意电脑登录，确定继续吗？" @confirm="unbindDevice(slotData)">
                                                <a-button type="link" size="small" icon="unlock">
                                                  解绑</a-button>
                                                </a-popconfirm>
                                              </template>
                                              <a-button type="link" size="small" icon="key" @click="resetPassword(slotData)">
                                                重置密码</a-button>
                                              <a-button v-if="slotData.locked_until || slotData.failed_login_count" type="link" size="small" icon="unlock" @click="unlockUser(slotData)">
                                                解除锁定</a-button>
                                              <a-popconfirm :title="$t('dataModel.deleteConfirm')" @confirm="UserDel(slotData)">
                                                <template #icon><AppIcon class="u-color-red" name="question-circle-o" >
                                                </AppIcon></template>
                                                <a-button class="danger-action" type="link" size="small" icon="delete">
                                                  {{ $t('dataModel.delete') }}</a-button>
                                                </a-popconfirm>
                                              </div>
                                            </div>
                                          </template>
                                        </a-table>
                                      </a-spin>
                                    </a-card>

</template>

<script setup lang="ts">
import { ref as __ref, computed as __computed, watch as __watch, provide as __provide, onMounted as __onMounted, onActivated as __onActivated, onBeforeUnmount as __onBeforeUnmount, onUnmounted as __onUnmounted, onUpdated as __onUpdated, onDeactivated as __onDeactivated, nextTick as __nextTick } from "vue";
import { useRoute as __useRoute, useRouter as __useRouter, onBeforeRouteLeave as __onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat as __createPiniaCompat } from "@/composables/usePiniaCompat";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { eventBus as __eventBus } from "@/utils/event-bus";
import { createLegacyForm as __createLegacyForm } from "@/composables/useForm";
import * as userAuthApi from "@/api/services/UserAuthApi";
import type { DynamicValue } from "@/types/dynamic";
defineOptions({ name: "UserAdd" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createPiniaCompat();
const pagination = __ref(undefined);
const UserList = __ref(undefined);
const refIconLoading = __ref(undefined);
const messageShowLoad = __ref(undefined);
const platformVisible = __ref(undefined);
const bindingUser = __ref(undefined);
const bindingPlatform = __ref(undefined);
const columns = __ref(undefined);
function resetLoading() {
  __state.messageShowLoad = false;
  __state.refIconLoading = false;
}
function refresh() {
  __state.refIconLoading = true;
  __state.SystemUserList();
}
function SystemUserList() {
  var componentInstance = __state;
  componentInstance.UserList = [];
  __state.messageShowLoad = true;
  userAuthApi.systemUserList().then(function (response?: DynamicValue) {
    var payload: DynamicValue = response?.data || {};
    var data: DynamicValue = payload.data || {};
    var list: DynamicValue = payload.List || payload.list || data.items || data.list || data.rows || (Array.isArray(data) ? data : []);
    componentInstance.UserList = Array.isArray(list) ? list : [];
  }).finally(function () {
    componentInstance.resetLoading();
  });
}
function UserAdd() {
  __state.$router.push("/Setting/UserAdd");
}
function UserDel(recordItem) {
  var componentInstance = __state,
    entityRecord: Record<string, DynamicValue> = {
      id: recordItem.ID,
      Name: recordItem.name
    };
  componentInstance.messageShowLoad = true;
  userAuthApi.systemUserDel(entityRecord).then(function (response) {
    response.data.code == 200 && componentInstance.SystemUserList();
  }).finally(function () {
    componentInstance.resetLoading();
  });
}
function resetPassword(recordItem) {
  var newPassword = window.prompt("为 " + (recordItem.username || recordItem.Username || recordItem.name) + " 设置新密码（8-64 位，包含字母与数字）");
  if (!newPassword) return;
  var componentInstance = __state;
  componentInstance.messageShowLoad = true;
  userAuthApi.adminResetPassword({ uuid: recordItem.uuid, newPassword: newPassword }).then(function (response) {
    if (response?.data?.code == 200) {
      __message.success("密码已重置，该用户全部会话已失效，下次登录需改密");
      componentInstance.SystemUserList();
    } else {
      __message.error(response?.data?.msg || "重置失败");
    }
  }).catch(function (error) {
    __message.error(error?.response?.data?.msg || "重置失败");
  }).finally(function () {
    componentInstance.resetLoading();
  });
}
function unlockUser(recordItem) {
  var componentInstance = __state;
  componentInstance.messageShowLoad = true;
  userAuthApi.userUnlock({ uuid: recordItem.uuid }).then(function (response) {
    if (response?.data?.code == 200) {
      __message.success("已解除登录锁定");
      componentInstance.SystemUserList();
    } else {
      __message.error(response?.data?.msg || "操作失败");
    }
  }).catch(function (error) {
    __message.error(error?.response?.data?.msg || "操作失败");
  }).finally(function () {
    componentInstance.resetLoading();
  });
}
function bindDevice(fieldValue) {
  __state.bindingUser = fieldValue;
  __state.bindingPlatform = "windows";
  __state.platformVisible = true;
}
function confirmBindDevice() {
  var componentInstance = __state;
  componentInstance.bindingUser && (componentInstance.platformVisible = false, componentInstance.messageShowLoad = true, userAuthApi.systemUserDeviceBinding({
    Uuid: componentInstance.bindingUser.uuid,
    Enabled: true,
    Platform: componentInstance.bindingPlatform
  }).then(function (response) {
    if (response.data.code == 200) {
      componentInstance.downloadInstaller(response.data.installer, response.data.filename);
      var selectedValue = "android" === componentInstance.bindingPlatform || "ios" === componentInstance.bindingPlatform;
      __message.success(selectedValue ? "移动证书包已下载，请在 App 登录页导入" : "安装包已下载，请在目标电脑运行");
      componentInstance.SystemUserList();
    } else __message.error(response.data.msg || "证书生成失败");
  }).finally(function () {
    componentInstance.resetLoading();
  }));
}
function unbindDevice(recordData) {
  var componentInstance = __state;
  componentInstance.messageShowLoad = true;
  userAuthApi.systemUserDeviceBinding({
    Uuid: recordData.uuid,
    Enabled: false
  }).then(function (response) {
    response.data.code == 200 ? (__message.success("设备绑定已解除"), componentInstance.SystemUserList()) : __message.error(response.data.msg || "解绑失败");
  }).finally(function () {
    componentInstance.resetLoading();
  });
}
function downloadInstaller(fieldValue, entryValue) {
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
const __state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return __refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return __eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => __createLegacyForm() }; }, 
  get pagination() {return pagination.value;},
  set pagination(v: DynamicValue) {pagination.value = v;},
  get UserList() {return UserList.value;},
  set UserList(v: DynamicValue) {UserList.value = v;},
  get refIconLoading() {return refIconLoading.value;},
  set refIconLoading(v: DynamicValue) {refIconLoading.value = v;},
  get messageShowLoad() {return messageShowLoad.value;},
  set messageShowLoad(v: DynamicValue) {messageShowLoad.value = v;},
  get platformVisible() {return platformVisible.value;},
  set platformVisible(v: DynamicValue) {platformVisible.value = v;},
  get bindingUser() {return bindingUser.value;},
  set bindingUser(v: DynamicValue) {bindingUser.value = v;},
  get bindingPlatform() {return bindingPlatform.value;},
  set bindingPlatform(v: DynamicValue) {bindingPlatform.value = v;},
  get columns() {return columns.value;},
  set columns(v: DynamicValue) {columns.value = v;},
  resetLoading: resetLoading,
  refresh: refresh,
  SystemUserList: SystemUserList,
  UserAdd: UserAdd,
  UserDel: UserDel,
  resetPassword: resetPassword,
  unlockUser: unlockUser,
  bindDevice: bindDevice,
  confirmBindDevice: confirmBindDevice,
  unbindDevice: unbindDevice,
  downloadInstaller: downloadInstaller
};
const __refsList: Record<string, DynamicValue> = {};
const __refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = __refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && __refsList[key]) {__refsList[key].value = value;return true;}return false;} });
  const __i18nProxy: DynamicValue = { get locale() { return __locale.value; }, set locale(v: DynamicValue) { __locale.value = v; }, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
pagination.value = {
  pageSize: 15,
  showSizeChanger: true
};
UserList.value = [];
refIconLoading.value = false;
messageShowLoad.value = false;
platformVisible.value = false;
bindingUser.value = null;
bindingPlatform.value = "windows";
columns.value = [{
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
}];
__onActivated(function () {
  __state._hasBeenActivated && __state.SystemUserList();
  __state._hasBeenActivated = true;
});
(() => {
  __state.SystemUserList();
})();
defineExpose(__state);</script>
<style src="@/styles/views/system/UserAdd.css"></style>

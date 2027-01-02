<template>

<a-card class="view-user-manager">
  <a-modal :title="$t('account.settings.deviceBinding.platformTitle')" :ok-text="$t('account.settings.deviceBinding.downloadInstaller')" :cancel-text="$t('common.cancel')" v-model:open="platformVisible" @ok="confirmBindDevice">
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
                {{ $t('account.settings.deviceBinding.mobileHint') }}</p>
              </template>
              <template v-else>
                <p class="platform-hint">
                  {{ $t('account.settings.deviceBinding.desktopHint') }}</p>
                </template>
              </a-modal>
              <a-space class="operator">
                <a-button type="primary" icon="user-add" @click="UserAdd">
                  {{ $t('dataModel.newModel') }}</a-button>
                  <a-button type="default" icon="sync" :loading="refIconLoading" @click="refresh()">
                    {{ $t('dataModel.refModel') }}</a-button>
                  </a-space>
                  <a-spin wrapper-class-name="u-padding-1px" :spinning="messageShowLoad" :tip="$t('account.settings.basic.loading')">
                    <a-table rowKey="ID" :pagination="pagination" :columns="columns" :data-source="UserList">
                      <template #headerCell="{ column }"><span>{{ column.title || $t(column.slotName) }}</span></template>
                        <template #bodyCell="{ column, record, index, text }">
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;role&quot;) || column.key === &quot;role&quot; || column.dataIndex === &quot;role&quot; || column.slotName === &quot;role&quot;">
                          <div>
                            <template v-if="'Operator'==text">
                              <span>
                                {{ $t('account.settings.UserList.RoleOperator') }}</span>
                              </template>
                              <template v-if="'User'==text">
                                <span>
                                  {{ $t('account.settings.UserList.RoleUser') }}</span>
                                </template>
                                <template v-if="'Operator'!=text&amp;&amp;'User'!=text">
                                  <span>
                                    {{ text }}</span>
                                  </template>
                                </div>
                                        </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;deviceBinding&quot;) || column.key === &quot;deviceBinding&quot; || column.dataIndex === &quot;deviceBinding&quot; || column.slotName === &quot;deviceBinding&quot;">
                                <div>
                                  <template v-if="record.device_bind_enabled">
                                    <a-tag color="green">
                                      {{ $t('account.settings.deviceBinding.bound') }}</a-tag>
                                    </template>
                                    <template v-else>
                                      <a-tag>
                                        {{ $t('account.settings.deviceBinding.unbound') }}</a-tag>
                                      </template>
                                    </div>
                                            </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;action&quot;) || column.key === &quot;action&quot; || column.dataIndex === &quot;action&quot; || column.slotName === &quot;action&quot;">
                                    <div>
                                      <div class="user-actions">
                                        <template v-if="record.device_bind_enabled">
                                          <a-button type="link" size="small" icon="download" @click="bindDevice(record)">
                                            {{ $t('account.settings.deviceBinding.regenerate') }}</a-button>
                                          </template>
                                          <template v-else>
                                            <a-popconfirm :title="$t('account.settings.deviceBinding.bindConfirm')" @confirm="bindDevice(record)">
                                              <a-button type="link" size="small" icon="lock">
                                                {{ $t('account.settings.deviceBinding.bind') }}</a-button>
                                              </a-popconfirm>
                                            </template>
                                            <template v-if="record.device_bind_enabled">
                                              <a-popconfirm :title="$t('account.settings.deviceBinding.unbindConfirm')" @confirm="unbindDevice(record)">
                                                <a-button type="link" size="small" icon="unlock">
                                                  {{ $t('account.settings.deviceBinding.unbind') }}</a-button>
                                                </a-popconfirm>
                                              </template>
                                              <a-button type="link" size="small" icon="key" @click="resetPassword(record)">
                                                {{ $t('account.settings.userAction.resetPassword') }}</a-button>
                                              <a-button v-if="record.locked_until || record.failed_login_count" type="link" size="small" icon="unlock" @click="unlockUser(record)">
                                                {{ $t('account.settings.userAction.unlock') }}</a-button>
                                              <a-popconfirm :title="$t('dataModel.deleteConfirm')" @confirm="UserDel(record)">
                                                <template #icon><AppIcon class="u-color-red" name="question-circle-o" >
                                                </AppIcon></template>
                                                <a-button class="danger-action" type="link" size="small" icon="delete">
                                                  {{ $t('dataModel.delete') }}</a-button>
                                                </a-popconfirm>
                                              </div>
                                            </div>
                                                    </template>
                        </template>
                              
                                  
                                        </a-table>
                                      </a-spin>
                                    </a-card>

</template>

<script setup lang="ts">
import { ref, computed, watch, provide, onMounted, onActivated, onBeforeUnmount, onUnmounted, onUpdated, onDeactivated, nextTick } from "vue";
import { useRoute, useRouter, onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat } from "@/composables/usePiniaCompat";
import { message, confirm, notification } from "@/utils/feedback";
import { eventBus } from "@/utils/event-bus";
import { createLegacyForm } from "@/composables/useForm";
import * as userAuthApi from "@/api/services/UserAuthApi";
import type { DynamicValue } from "@/types/dynamic";
import { isSuccessCode } from "@/utils/response";
import { downloadBase64Installer, requiresMobileCertificate } from "@/utils/modules/DeviceBinding";
defineOptions({ name: "UserAdd" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const __route = useRoute();
const __router = useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = createPiniaCompat();
const pagination = ref(undefined);
const UserList = ref(undefined);
const refIconLoading = ref(undefined);
const messageShowLoad = ref(undefined);
const platformVisible = ref(undefined);
const bindingUser = ref(undefined);
const bindingPlatform = ref(undefined);
const columns = ref(undefined);
function resetLoading() {
  state.messageShowLoad = false;
  state.refIconLoading = false;
}
function refresh() {
  state.refIconLoading = true;
  state.SystemUserList();
}
function SystemUserList() {
  state.UserList = [];
  state.messageShowLoad = true;
  userAuthApi.systemUserList().then(function (response?: DynamicValue) {
    var payload: DynamicValue = response?.data || {};
    var data: DynamicValue = payload.data || {};
    var list: DynamicValue = payload.List || payload.list || data.items || data.list || data.rows || (Array.isArray(data) ? data : []);
    state.UserList = Array.isArray(list) ? list : [];
  }).finally(function () {
    state.resetLoading();
  });
}
function UserAdd() {
  state.$router.push("/Setting/UserAdd");
}
function UserDel(recordItem) {
    var entityRecord: Record<string, DynamicValue> = {
      id: recordItem.ID,
      Name: recordItem.name
    };
  state.messageShowLoad = true;
  userAuthApi.systemUserDel(entityRecord).then(function (response) {
    isSuccessCode(response.data.code) && state.SystemUserList();
  }).finally(function () {
    state.resetLoading();
  });
}
function resetPassword(recordItem) {
  var newPassword = window.prompt(__t("account.settings.userAction.resetPasswordPrompt", { name: recordItem.username || recordItem.Username || recordItem.name }));
  if (!newPassword) return;
  state.messageShowLoad = true;
  userAuthApi.adminResetPassword({ uuid: recordItem.uuid, newPassword: newPassword }).then(function (response) {
    if (isSuccessCode(response?.data?.code)) {
      message.success(__t("account.settings.userAction.resetPasswordSuccess"));
      state.SystemUserList();
    } else {
      message.error(response?.data?.msg || __t("account.settings.userAction.resetPasswordFailed"));
    }
  }).catch(function (error) {
    message.error(error?.response?.data?.msg || __t("account.settings.userAction.resetPasswordFailed"));
  }).finally(function () {
    state.resetLoading();
  });
}
function unlockUser(recordItem) {
  state.messageShowLoad = true;
  userAuthApi.userUnlock({ uuid: recordItem.uuid }).then(function (response) {
    if (isSuccessCode(response?.data?.code)) {
      message.success(__t("account.settings.userAction.unlockSuccess"));
      state.SystemUserList();
    } else {
      message.error(response?.data?.msg || __t("account.settings.userAction.operationFailed"));
    }
  }).catch(function (error) {
    message.error(error?.response?.data?.msg || __t("account.settings.userAction.operationFailed"));
  }).finally(function () {
    state.resetLoading();
  });
}
function bindDevice(fieldValue) {
  state.bindingUser = fieldValue;
  state.bindingPlatform = "windows";
  state.platformVisible = true;
}
function confirmBindDevice() {
  state.bindingUser && (state.platformVisible = false, state.messageShowLoad = true, userAuthApi.systemUserDeviceBinding({
    Uuid: state.bindingUser.uuid,
    Enabled: true,
    Platform: state.bindingPlatform
  }).then(function (response) {
    if (isSuccessCode(response.data.code)) {
      state.downloadInstaller(response.data.installer, response.data.filename);
      const selectedValue = requiresMobileCertificate(state.bindingPlatform);
      message.success(selectedValue ? __t("account.settings.deviceBinding.mobileDownloaded") : __t("account.settings.deviceBinding.installerDownloaded"));
      state.SystemUserList();
    } else message.error(response.data.msg || __t("account.settings.deviceBinding.certificateFailed"));
  }).finally(function () {
    state.resetLoading();
  }));
}
function unbindDevice(recordData) {
  state.messageShowLoad = true;
  userAuthApi.systemUserDeviceBinding({
    Uuid: recordData.uuid,
    Enabled: false
  }).then(function (response) {
    isSuccessCode(response.data.code) ? (message.success(__t("account.settings.deviceBinding.unbindSuccess")), state.SystemUserList()) : message.error(response.data.msg || __t("account.settings.deviceBinding.unbindFailed"));
  }).finally(function () {
    state.resetLoading();
  });
}
function downloadInstaller(fieldValue, entryValue) {
  downloadBase64Installer(fieldValue, entryValue);
}
const state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => createLegacyForm() }; }, 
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
const refsList: Record<string, DynamicValue> = {};
const refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && refsList[key]) {refsList[key].value = value;return true;}return false;} });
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
  title: __t("account.settings.deviceBinding.title"),
  scopedSlots: {
    customRender: "deviceBinding"
  },
  dataIndex: "device_bind_enabled"
}, {
  width: "30%",
  title: __t("maintenance.fields.actions"),
  scopedSlots: {
    customRender: "action",
    title: "dataModel.modelTableOpt"
  }
}];
onActivated(function () {
  state._hasBeenActivated && state.SystemUserList();
  state._hasBeenActivated = true;
});
(() => {
  state.SystemUserList();
})();
defineExpose(state);</script>
<style src="@/styles/views/system/UserAdd.css"></style>

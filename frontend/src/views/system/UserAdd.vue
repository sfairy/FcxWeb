<template>

<a-spin style="padding: 1px" :spinning="messageShowLoad" :tip="$t('account.settings.basic.loading')">
  <div class="account-settings-info-view">
    <a-row :gutter="16" type="flex" justify="center">
      <a-col :order="isMobile?2:1" :md="24" :lg="16">
        <a-card>
          <a-form ref="__form_ref_EditForm" :model="EditForm.model"  layout="vertical">
            <a-form-item :name="'UserName'" :rules="[{required:true,message:$t('account.settings.basic.UserName-message')}]" :label="$t('account.settings.basic.UserName')">
              <a-input v-model:value="EditForm.model['UserName']" :placeholder="$t('account.settings.basic.name-message')" >
              </a-input>
            </a-form-item>
            <a-form-item :name="'Role'" :rules="[{required:true,message:$t('account.settings.basic.Role'),whitespace:true}]" :label="$t('account.settings.basic.Role')">
              <a-select v-model:value="EditForm.model['Role']" >
                <template :key="item.RoleId" v-for="item in RoleList">
                  <a-select-option :value="item.RoleId" >
                    <template v-if="'Operator'==item.RoleId">
                      <span>
                        {{ $t('account.settings.UserList.RoleOperator') }}</span>
                      </template>
                      <template v-if="'User'==item.RoleId">
                        <span>
                          {{ $t('account.settings.UserList.RoleUser') }}</span>
                        </template>
                        <template v-if="'Operator'!=item.RoleId&amp;&amp;'User'!=item.RoleId">
                          <span>
                            {{ item.RoleName||item.RoleId }}</span>
                          </template>
                        </a-select-option>
                      </template>
                    </a-select>
                  </a-form-item>
                  <a-form-item :name="'NewPassword'" :rules="[{required:true,message:$t('account.settings.security.NewPassword')},{validator:validatePasswordComplexityRule},{validator:validateToNextPassword}]" :label="$t('account.settings.security.NewPassword')">
                    <a-input-password v-model:value="EditForm.model['NewPassword']" :placeholder="$t('account.settings.security.NewPassword')" >
                    </a-input-password>
                  </a-form-item>
                  <a-form-item :name="'ConfirmPassword'" :rules="[{required:true,message:$t('account.settings.security.ConfirmNewPassword-description')},{validator:compareToFirstPassword}]" :label="$t('account.settings.security.ConfirmNewPassword')">
                    <a-input-password v-model:value="EditForm.model['ConfirmPassword']" type="password" :placeholder="$t('account.settings.security.ConfirmNewPassword')"  @blur="handleConfirmBlur">
                    </a-input-password>
                  </a-form-item>
                  <a-form-item :name="'name'" :rules="[{required:true,message:$t('account.settings.basic.name-message')}]" :label="$t('account.settings.basic.name')">
                    <a-input v-model:value="EditForm.model['name']" :placeholder="$t('account.settings.basic.name-message')" >
                    </a-input>
                  </a-form-item>
                  <a-form-item :name="'job'" :rules="[{required:true,message:$t('account.settings.basic.position-message')}]" :label="$t('account.settings.basic.position')">
                    <a-input v-model:value="EditForm.model['job']" :placeholder="$t('account.settings.basic.position-message')" >
                    </a-input>
                  </a-form-item>
                  <a-form-item :name="'phone'" :rules="[{required:true,message:$t('account.settings.basic.phone-message')}]" :label="$t('account.settings.basic.phone')">
                    <a-input v-model:value="EditForm.model['phone']" :placeholder="$t('account.settings.basic.phone-message')" >
                    </a-input>
                  </a-form-item>
                  <a-form-item :name="'email'" :rules="[{required:true,message:$t('account.settings.basic.email-message')},{type:'email',message:$t('account.settings.basic.email-invalid')}]" :label="$t('account.settings.basic.email')">
                    <a-input v-model:value="EditForm.model['email']" :placeholder="$t('account.settings.basic.email-placeholder')" >
                    </a-input>
                  </a-form-item>
                  <a-form-item :name="'profile'" :rules="[{required:true,message:$t('account.settings.basic.profile-message')}]" :label="$t('account.settings.basic.profile')">
                    <a-textarea v-model:value="EditForm.model['profile']" rows="4" :placeholder="$t('account.settings.basic.profile-message')" >
                    </a-textarea>
                  </a-form-item>
                  <a-form-item>
                    <a-button type="primary" @click="AddUser">
                      {{ $t('account.settings.UserAdd.AddBtn') }}</a-button>
                      <a-button style="margin-left: 10px" type="default" @click="Back">
                        {{ $t('dataModel.back') }}</a-button>
                      </a-form-item>
                    </a-form>
                  </a-card>
                </a-col>
              </a-row>
            </div>
          </a-spin>

</template>

<script setup lang="ts">
import { ref as __ref, computed as __computed, watch as __watch, provide as __provide, onMounted as __onMounted, onActivated as __onActivated, onBeforeUnmount as __onBeforeUnmount, onUnmounted as __onUnmounted, onUpdated as __onUpdated, onDeactivated as __onDeactivated, nextTick as __nextTick } from "vue";
import { useRoute as __useRoute, useRouter as __useRouter, onBeforeRouteLeave as __onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat as __createPiniaCompat } from "@/composables/usePiniaCompat";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { eventBus as __eventBus } from "@/utils/event-bus";
import { createLegacyForm as __createLegacyForm } from "@/composables/useForm";
import { mergeRecords } from "@/utils/common/collection";
import * as userAuthApi from "@/api/services/UserAuthApi";
import * as systemApi from "@/api/services/SystemApi";
import md5 from "js-md5";
import * as passwordPolicy from "@/utils/modules/PasswordPolicy";
import type { DynamicValue } from "@/types/dynamic";
defineOptions({ name: "UserAdd" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const computedValue: DynamicValue = md5;
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createPiniaCompat();
const __form_ref_EditForm = __ref(null);
const EditForm = __createLegacyForm({ formRef: __form_ref_EditForm }) as unknown as Record<string, DynamicValue>;
const RoleList = __ref(undefined);
const messageShowLoad = __ref(undefined);
const preview = __ref(undefined);
const option = __ref(undefined);
const isMobile = __computed(() => __vuex.state["setting"]["isMobile"]);
const systemName = __computed(() => __vuex.state["setting"]["systemName"]);
function SystemRolesList() {
  var componentInstance = sfcVm;
  componentInstance.RoleList = [];
  sfcVm.messageShowLoad = true;
  systemApi.systemRolesList().then(function (response?: DynamicValue) {
    response.data.code == 0 && (componentInstance.RoleList = response.data.list);
  }).finally(function () {
    componentInstance.messageShowLoad = false;
  });
}
function AddUser() {
  var componentInstanceSecondary = sfcVm,
    componentInstanceTertiary = sfcVm;
  sfcVm.EditForm.validateFields(function (currentValue?: DynamicValue) {
    if (!currentValue) {
      var usernameRecord: Record<string, DynamicValue> = {
        Username: componentInstanceSecondary.EditForm.getFieldValue("UserName"),
        password: computedValue(componentInstanceSecondary.EditForm.getFieldValue("NewPassword")),
        name: componentInstanceSecondary.EditForm.getFieldValue("name"),
        phone: componentInstanceSecondary.EditForm.getFieldValue("phone"),
        email: componentInstanceSecondary.EditForm.getFieldValue("email"),
        job: componentInstanceSecondary.EditForm.getFieldValue("job"),
        profile: componentInstanceSecondary.EditForm.getFieldValue("profile"),
        role: componentInstanceSecondary.EditForm.getFieldValue("Role")
      };
      componentInstanceTertiary.messageShowLoad = true;
      userAuthApi.systemUserAdd(usernameRecord).then(function (responseSecondary?: DynamicValue) {
        responseSecondary.data.code == 200 ? (__message.success(componentInstanceTertiary.$t("account.settings.UserAdd.AddSuccess")), componentInstanceTertiary.$router.push("/Setting/UserManager")) : responseSecondary.data.code == 1009 ? __message.error(componentInstanceTertiary.$t("account.settings.UserAdd.AddUserExist")) : __message.error(componentInstanceTertiary.$t("account.settings.UserAdd.AddFailed"));
      }).catch(function (entryValue?: DynamicValue) {
        componentInstanceTertiary.messageShowLoad = false;
        __message.error(componentInstanceTertiary.$t("account.settings.UserAdd.AddFailed"));
      }).finally(function () {
        componentInstanceTertiary.messageShowLoad = false;
      });
    }
  });
}
function handleConfirmBlur(event) {
  var fieldValue = event.target.value;
  sfcVm.confirmDirty = sfcVm.confirmDirty || !!fieldValue;
}
function compareToFirstPassword(optionValue, inputValue, resultValue) {
  var editFormValue = sfcVm.EditForm;
  inputValue && inputValue !== editFormValue.getFieldValue("NewPassword") ? resultValue(sfcVm.$t("account.settings.security.PasswordNotSame")) : resultValue();
}
function validateToNextPassword(selectedValue, cellValue, rowValue) {
  var editFormValueSecondary = sfcVm.EditForm;
  cellValue && sfcVm.confirmDirty && editFormValueSecondary.validateFields(["ConfirmPassword"], {
    force: true
  });
  rowValue();
}
function validatePasswordComplexityRule(payloadValue, fieldValueSecondary, fieldValueTertiary) {
  fieldValueSecondary && !passwordPolicy.isValidStrongPassword(fieldValueSecondary) ? fieldValueTertiary(sfcVm.$t("account.settings.security.password-complexity")) : fieldValueTertiary();
}
function Back() {
  sfcVm.$router.push("/Setting/UserManager");
}
const __state: Record<string, DynamicValue> = {
  get RoleList() {return RoleList.value;},
  set RoleList(v: DynamicValue) {RoleList.value = v;},
  get messageShowLoad() {return messageShowLoad.value;},
  set messageShowLoad(v: DynamicValue) {messageShowLoad.value = v;},
  get preview() {return preview.value;},
  set preview(v: DynamicValue) {preview.value = v;},
  get option() {return option.value;},
  set option(v: DynamicValue) {option.value = v;},
  get EditForm() {return EditForm;},
  get isMobile() {return isMobile.value;},
  get systemName() {return systemName.value;},
  SystemRolesList: SystemRolesList,
  AddUser: AddUser,
  handleConfirmBlur: handleConfirmBlur,
  compareToFirstPassword: compareToFirstPassword,
  validateToNextPassword: validateToNextPassword,
  validatePasswordComplexityRule: validatePasswordComplexityRule,
  Back: Back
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
RoleList.value = [];
messageShowLoad.value = false;
preview.value = {};
option.value = {
  img: "/avatar2.jpg",
  info: true,
  size: 1,
  outputType: "jpeg",
  canScale: false,
  autoCrop: true,
  autoCropWidth: 180,
  autoCropHeight: 180,
  fixedBox: true,
  fixed: true,
  fixedNumber: [1, 1]
};
__onActivated(function () {
  sfcVm.SystemRolesList();
});
(() => {
  sfcVm.SystemRolesList();
})();
defineExpose(sfcVm);</script>
<style src="@/styles/views/system/UserManager.css"></style>

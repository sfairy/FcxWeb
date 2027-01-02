<template>

<a-spin wrapper-class-name="view-user-add u-padding-1px" :spinning="messageShowLoad" :tip="$t('account.settings.basic.loading')">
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
                    <a-textarea v-model:value="EditForm.model['profile']" :rows="4" :placeholder="$t('account.settings.basic.profile-message')" >
                    </a-textarea>
                  </a-form-item>
                  <a-form-item>
                    <a-button type="primary" @click="AddUser">
                      {{ $t('account.settings.UserAdd.AddBtn') }}</a-button>
                      <a-button class="u-margin-left-10px" type="default" @click="Back">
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
import { ref, computed, watch, provide, onMounted, onActivated, onBeforeUnmount, onUnmounted, onUpdated, onDeactivated, nextTick } from "vue";
import { useRoute, useRouter, onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat } from "@/composables/usePiniaCompat";
import { message, confirm, notification } from "@/utils/feedback";
import { eventBus } from "@/utils/event-bus";
import { createLegacyForm } from "@/composables/useForm";
import { mergeRecords } from "@/utils/common/collection";
import * as userAuthApi from "@/api/services/UserAuthApi";
import * as systemApi from "@/api/services/SystemApi";
import * as passwordPolicy from "@/utils/modules/PasswordPolicy";
import type { DynamicValue } from "@/types/dynamic";
import { isSuccessCode } from "@/utils/response";
defineOptions({ name: "UserAdd" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const __route = useRoute();
const __router = useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = createPiniaCompat();
const __form_ref_EditForm = ref(null);
const EditForm = createLegacyForm({ formRef: __form_ref_EditForm }) as unknown as Record<string, DynamicValue>;
const RoleList = ref(undefined);
const messageShowLoad = ref(undefined);
const preview = ref(undefined);
const option = ref(undefined);
const isMobile = computed(() => __vuex.state["setting"]["isMobile"]);
const systemName = computed(() => __vuex.state["setting"]["systemName"]);
function SystemRolesList() {
  state.RoleList = [];
  state.messageShowLoad = true;
  systemApi.systemRolesList().then(function (response?: DynamicValue) {
    isSuccessCode(response.data.code) && (state.RoleList = response.data.list);
  }).finally(function () {
    state.messageShowLoad = false;
  });
}
function AddUser() {
  state.EditForm.validateFields(function (fieldValue) {
    if (!fieldValue) {
      var usernameRecord: Record<string, DynamicValue> = {
        Username: state.EditForm.getFieldValue("UserName"),
        password: String(state.EditForm.getFieldValue("NewPassword") || ""),
        name: state.EditForm.getFieldValue("name"),
        phone: state.EditForm.getFieldValue("phone"),
        email: state.EditForm.getFieldValue("email"),
        job: state.EditForm.getFieldValue("job"),
        profile: state.EditForm.getFieldValue("profile"),
        role: state.EditForm.getFieldValue("Role")
      };
      state.messageShowLoad = true;
      userAuthApi.systemUserAdd(usernameRecord).then(function (response) {
        isSuccessCode(response.data.code) ? (message.success(state.$t("account.settings.UserAdd.AddSuccess")), state.$router.push("/Setting/UserManager")) : response.data.code == 1009 ? message.error(state.$t("account.settings.UserAdd.AddUserExist")) : message.error(state.$t("account.settings.UserAdd.AddFailed"));
      }).catch(function (entryValue?: DynamicValue) {
        state.messageShowLoad = false;
        message.error(state.$t("account.settings.UserAdd.AddFailed"));
      }).finally(function () {
        state.messageShowLoad = false;
      });
    }
  });
}
function handleConfirmBlur(event) {
  var fieldValue = event.target.value;
  state.confirmDirty = state.confirmDirty || !!fieldValue;
}
function compareToFirstPassword(optionValue, inputValue, resultValue) {
  var editFormValue = state.EditForm;
  inputValue && inputValue !== editFormValue.getFieldValue("NewPassword") ? resultValue(state.$t("account.settings.security.PasswordNotSame")) : resultValue();
}
function validateToNextPassword(selectedValue, cellValue, rowValue) {
  var editFormValue = state.EditForm;
  cellValue && state.confirmDirty && editFormValue.validateFields(["ConfirmPassword"], {
    force: true
  });
  rowValue();
}
function validatePasswordComplexityRule(payloadValue, fieldValue, fieldValue2) {
  fieldValue && !passwordPolicy.isValidStrongPassword(fieldValue) ? fieldValue2(state.$t("account.settings.security.password-complexity")) : fieldValue2();
}
function Back() {
  state.$router.push("/Setting/UserManager");
}
const state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => createLegacyForm() }; }, 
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
const refsList: Record<string, DynamicValue> = {};
const refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && refsList[key]) {refsList[key].value = value;return true;}return false;} });
  const __i18nProxy: DynamicValue = { get locale() { return __locale.value; }, set locale(v: DynamicValue) { __locale.value = v; }, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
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
onActivated(function () {
  state.SystemRolesList();
});
(() => {
  state.SystemRolesList();
})();
defineExpose(state);</script>
<style src="@/styles/views/system/UserManager.css"></style>

<template>

<common-layout class="view-login-phone">
  <div class="top">
    <div class="header">
      <img class="logo" alt="logo" :src="systemLogo"/>
    </div>
  </div>
  <div class="login">
    <a-form ref="__form_ref_form" :model="form.model"  @submit="onSubmit">
      <a-tabs class="u-padding-0-2px" size="large" :tabBarStyle="{textAlign:'center'}">
        <a-tab-pane :tab="$t('loginPage.loginTab')" key="1">
          <a-alert class="u-margin-bottom-24px" type="error" :closable="true" :message="error" showIcon="" v-show="error">
          </a-alert>
          <a-form-item :name="'name'" :rules="[{required:true,message:$t('loginPage.logonUserTips'),whitespace:true}]">
            <a-input v-model:value="form.model['name']" class="form-control" autocomplete="autocomplete" size="large" >
              <template #prefix><AppIcon class="u-position-absolute-right-neg15px-color-13c2c2-font-size-20px" name="user" >
              </AppIcon></template>
            </a-input>
          </a-form-item>
          <a-form-item :name="'password'" :rules="[{required:true,message:$t('loginPage.logonPasswordTips'),whitespace:true}]">
            <a-input v-model:value="form.model['password']" class="form-control" size="large" autocomplete="autocomplete" type="password" >
              <template #prefix><AppIcon class="u-position-absolute-right-neg15px-color-13c2c2-font-size-20px" name="lock" size="large" >
              </AppIcon></template>
            </a-input>
          </a-form-item>
        </a-tab-pane>
      </a-tabs>
      <a-form-item>
        <a-button class="login u-width-100pct-margin-top-2px" :loading="logging" size="large" htmlType="submit" type="primary">
          {{ $t('loginPage.logonBtn') }}</a-button>
        </a-form-item>
      </a-form>
      <div>
        <a-breadcrumb>
          <template :key="item.key" v-for="item in langList">
            <a-breadcrumb-item >
              <a @click="setLang(item.key)">
                {{ item.name }}</a>
              </a-breadcrumb-item>
            </template>
          </a-breadcrumb>
        </div>
      </div>
    </common-layout>

</template>

<script setup lang="ts">
import { ref, computed, watch, provide, onMounted, onActivated, onBeforeUnmount, onUnmounted, onUpdated, onDeactivated, nextTick } from "vue";
import { useRoute, useRouter, onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat } from "@/composables/usePiniaCompat";
import { message, confirm, notification } from "@/utils/feedback";
import { eventBus } from "@/utils/event-bus";
import { createLegacyForm } from "@/composables/useForm";
import { createIterator } from "@/utils/common/collection";
import { mergeRecords } from "@/utils/common/collection";
import CommonLayoutComponent from "@/components/common/CommonLayout.vue";
import * as userAuthApi from "@/api/services/UserAuthApi";
import * as request from "@/api/services/ViewApi";
import * as menuStorage from "@/utils/modules/MenuStorage";
import type { DynamicValue } from "@/types/dynamic";
import { isSuccessCode } from "@/utils/response";
defineOptions({ name: "Login" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const CommonLayout = CommonLayoutComponent;
const __route = useRoute();
const __router = useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = createPiniaCompat();
const __form_ref_form = ref(null);
const form = createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, DynamicValue>;
const logging = ref(undefined);
const error = ref(undefined);
const langList = computed(() => __vuex.state["setting"]["langList"]);
const isMobile = computed(() => __vuex.state["setting"]["isMobile"]);
const lang = computed(() => __vuex.state["setting"]["lang"]);
const systemName = computed(function () {
  return state.$store.state.setting.systemName;
});
const systemLogo = computed(function () {
  return state.$store.state.setting.SystemLogo;
});
function setLang(...args: DynamicValue[]) {return __vuex.dispatch("setting/setLang", ...args);}
function setUser(...args: DynamicValue[]) {return __vuex.dispatch("account/setUser", ...args);}
function setPermissions(...args: DynamicValue[]) {return __vuex.dispatch("account/setPermissions", ...args);}
function setRoles(...args: DynamicValue[]) {return __vuex.dispatch("account/setRoles", ...args);}
function setRoutesConfig(...args: DynamicValue[]) {return __vuex.dispatch("account/setRoutesConfig", ...args);}
function autoLogin(itemValue, fieldValue) {
    var localValue = itemValue,
    fieldValue2 = fieldValue;
  userAuthApi.login(localValue, fieldValue2).then(state.afterLogin).catch(function () {
    state.logging = false;
    message.error(state.$t("loginPage.serverError"), 3);
  });
}
async function validateLoginForm(): Promise<DynamicValue | null> {
  try {
    return await form.validateFields();
  } catch (err) {
    const errorFields = err && Array.isArray(err.errorFields) ? err.errorFields : [];
    if (errorFields.length) return null;
    if (err && err.values && typeof err.values === "object") return err.values;
    return form.getFieldsValue();
  }
}
async function onSubmit(event) {
  event.preventDefault();
  if (logging.value) return;
  const values = await validateLoginForm();
  if (!values) return;
  const getFieldValueValue = values.name !== undefined ? values.name : state.form.getFieldValue("name");
  const resolvedValue = String(
    (values.password !== undefined ? values.password : state.form.getFieldValue("password")) || ""
  );
  state.logging = true;
  try {
    const response = await userAuthApi.login(getFieldValueValue, resolvedValue);
    state.afterLogin(response);
  } catch {
    state.logging = false;
    message.error(state.$t("loginPage.serverError"), 3);
  }
}
function hasBackendMenu(optionValue) {
  if (!Array.isArray(optionValue)) return false;
  var handleAction = function (someValue?: DynamicValue): DynamicValue {
    return !!Array.isArray(someValue) && someValue.some(function (entryItem?: DynamicValue) {
      return !(!entryItem || !entryItem.router) && ("root" !== entryItem.router && "Application" !== entryItem.router || handleAction(entryItem.children));
    });
  };
  return handleAction(optionValue);
}
function getFirstMenuPath(inputValue) {
  var handleAction = function (resultValue?: DynamicValue, cellValue?: DynamicValue): DynamicValue {
    if (!Array.isArray(resultValue)) return "";
    var fieldValue2,
      computedValue = createIterator(resultValue);
    try {
      for (computedValue.s(); !(fieldValue2 = computedValue.n()).done;) {
        var fieldValue = fieldValue2.value;
        if (fieldValue && fieldValue.router) {
          var selectedValue = "root" === fieldValue.router ? "" : "".concat(cellValue, "/").concat(fieldValue.router);
          if ("root" !== fieldValue.router) return selectedValue;
          var computedValue2 = handleAction(fieldValue.children, selectedValue);
          if (computedValue2) return computedValue2;
        }
      }
    } catch (fieldValue) {
      computedValue.e(fieldValue);
    } finally {
      computedValue.f();
    }
    return "";
  };
  return handleAction(inputValue, "") || "/dashboard";
}
function afterLogin(response) {
  state.logging = false;
  var dataValue = response.data;
  if (isSuccessCode(dataValue.code)) {
    var dataValue2 = dataValue.data || {};
    var userValue: DynamicValue = dataValue2.user || {};
    var permissionsValue: DynamicValue = dataValue2.permissions || [];
    var menuValue: DynamicValue = dataValue2.Menu || dataValue2.menu || userValue.Menu || [];
    state.setUser(userValue);
    state.setRoles([userValue.role || userValue.Role || (userValue.admin ? "Admin" : "User")]);
    state.setPermissions(permissionsValue || []);
    state.setRoutesConfig(menuValue);
    menuStorage.saveMenuStorage(menuValue);
    request.markSessionActive(true);
    request.clearAuthTokens(request.authModes.AUTH1);
    if (userValue.ProjectUUID) request.setAuthToken({ token: userValue.ProjectUUID }, request.authModes.AUTH1);
    if (userValue.mustChangePassword || userValue.must_change_password || dataValue2.mustChangePassword) {
      message.warning("管理员已重置密码，请先修改密码", 3);
      state.$router.push({ path: "/Setting/Account", query: { tab: "security" } });
      return;
    }
    var hasBackendMenuValue: DynamicValue = state.hasBackendMenu(menuValue);
    if (hasBackendMenuValue) state.$router.push(state.getFirstMenuPath(menuValue));
    else if (userValue.ProjectUUID) state.$router.push("/UserDisplayList/" + userValue.Uuid);
    else state.$router.push("/project");
    message.success(state.$t("loginPage.logonSuccess"), 3);
  } else {
    message.error(state.$t("loginPage.logonFailed"), 3);
  }
}
const state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => createLegacyForm() }; }, 
  get logging() {return logging.value;},
  set logging(v: DynamicValue) {logging.value = v;},
  get error() {return error.value;},
  set error(v: DynamicValue) {error.value = v;},
  get form() {return form;},
  get langList() {return langList.value;},
  get isMobile() {return isMobile.value;},
  get lang() {return lang.value;},
  get systemName() {return systemName.value;},
  get systemLogo() {return systemLogo.value;},
  setLang: setLang,
  setUser: setUser,
  setPermissions: setPermissions,
  setRoles: setRoles,
  setRoutesConfig: setRoutesConfig,
  autoLogin: autoLogin,
  onSubmit: onSubmit,
  hasBackendMenu: hasBackendMenu,
  getFirstMenuPath: getFirstMenuPath,
  afterLogin: afterLogin
};
const refsList: Record<string, DynamicValue> = {};
const refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && refsList[key]) {refsList[key].value = value;return true;}return false;} });
  const __i18nProxy: DynamicValue = { get locale() { return __locale.value; }, set locale(v: DynamicValue) { __locale.value = v; }, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
logging.value = false;
error.value = "";
(() => {
  if (!state.isMobile) state.$router.push("/login");
})();
defineExpose(state);</script>
<style src="@/styles/views/auth/LoginPhone.css"></style>

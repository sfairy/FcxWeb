<template>

<div class="boxer view-login" :style="styleVar">
  <div class="header">
    <div class="inner-header flex">
      <div class="box1">
        <div class="middle1">
          <div class="middle_left">
            <a-skeleton :loading="skeletonLoading" active="">
              <img class="u-width-670px-height-600px-object-fit-cover" :src="systemLoginBg"/>
            </a-skeleton>
          </div>
          <div class="middle_right">
            <div class="mr_box">
              <div>
                <div>
                  <div class="login-logo">
                    <a-skeleton :loading="skeletonLoading" active="">
                      <a-avatar :size="88" :src="systemLogo || undefined" :style="systemLogo ? 'background-color:transparent;border-radius:0;overflow:visible;font-size:36px' : 'background-color:#13c2c2;font-size:36px'">
                        {{ (systemName || 'F').slice(0, 1) }}
                      </a-avatar>
                    </a-skeleton>
                  </div>
                </div>
                <h2 :title="systemName">
                  {{ systemName || $t('loginPage.logonBtn') }}</h2>
                </div>
                <a-form class="login-form" ref="__form_ref_form" :model="form.model"  @submit="onSubmit">
                  <a-alert class="u-margin-bottom-24px" type="error" :closable="true" :message="error" showIcon="" v-show="error">
                  </a-alert>
                  <a-form-item :name="'name'" :rules="[{required:true,message:$t('loginPage.logonUserTips'),whitespace:true}]">
                    <a-input v-model:value="form.model['name']" class="login-input" autocomplete="autocomplete" size="large" >
                      <template #prefix><AppIcon class="login-input-icon" name="user" >
                      </AppIcon></template>
                    </a-input>
                  </a-form-item>
                  <a-form-item :name="'password'" :rules="[{required:true,message:$t('loginPage.logonPasswordTips'),whitespace:true}]">
                    <a-input v-model:value="form.model['password']" class="login-input" size="large" autocomplete="autocomplete" type="password" >
                      <template #prefix><AppIcon class="login-input-icon" name="lock" size="large" >
                      </AppIcon></template>
                    </a-input>
                  </a-form-item>
                  <a-form-item class="login-auto-item" :name="'autologin'">
                    <a-checkbox v-model:checked="form.model['autologin']" >
                      {{ $t('loginPage.AutoLogin') }}</a-checkbox>
                  </a-form-item>
                  <a-form-item class="login-submit-item">
                    <a-button class="login" :loading="logging" size="large" htmlType="submit" type="primary">
                      {{ $t('loginPage.logonBtn') }}</a-button>
                  </a-form-item>
                </a-form>
                <div class="login-lang">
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
                  </div>
                </div>
              </div>
            </div>
            <div>
              <svg class="waves" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 24 150 28" preserveAspectRatio="none" shape-rendering="auto">
                <defs>
                  <path id="gentle-wave" d="M-160 44c30 0 58-18 88-18s 58 18 88 18 58-18 88-18 58 18 88 18 v44h-352z">
                  </path>
                </defs>
                <g class="parallax">
                  <use xlink:href="#gentle-wave" x="48" y="0" fill="rgba(255,255,255,0.7">
                  </use>
                  <use xlink:href="#gentle-wave" x="48" y="3" fill="rgba(255,255,255,0.5)">
                  </use>
                  <use xlink:href="#gentle-wave" x="48" y="5" fill="rgba(255,255,255,0.3)">
                  </use>
                  <use xlink:href="#gentle-wave" x="48" y="7" fill="#fff">
                  </use>
                </g>
              </svg>
            </div>
          </div>
        </div>

</template>

<script setup lang="ts">
import { ref as __ref, computed as __computed, watch as __watch, provide as __provide, onMounted as __onMounted, onActivated as __onActivated, onBeforeUnmount as __onBeforeUnmount, onUnmounted as __onUnmounted, onUpdated as __onUpdated, onDeactivated as __onDeactivated, nextTick as __nextTick } from "vue";
import { useRoute as __useRoute, useRouter as __useRouter, onBeforeRouteLeave as __onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat as __createPiniaCompat } from "@/composables/usePiniaCompat";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { eventBus as __eventBus } from "@/utils/event-bus";
import { createLegacyForm as __createLegacyForm } from "@/composables/useForm";
import { createIterator } from "@/utils/common/collection";
import { mergeRecords } from "@/utils/common/collection";
import * as userAuthApi from "@/api/services/UserAuthApi";
import * as request from "@/api/services/ViewApi";
import * as menuStorage from "@/utils/modules/MenuStorage";
import * as LicenseApi from "@/api/services/LicenseApi";
import type { DynamicValue } from "@/types/dynamic";
defineOptions({ name: "Login" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createPiniaCompat();
const __form_ref_form = __ref(null);
const form = __createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, DynamicValue>;
const logging = __ref(undefined);
const error = __ref(undefined);
const langList = __computed(() => __vuex.state["setting"]["langList"]);
const isMobile = __computed(() => __vuex.state["setting"]["isMobile"]);
const lang = __computed(() => __vuex.state["setting"]["lang"]);
const skeletonLoading = __computed(() => __vuex.state["setting"]["skeletonLoading"]);
const systemName = __computed(function () {
  return __state.$store.state.setting.systemName;
});
const systemLogo = __computed(function () {
  return String(__state.$store.state.setting.SystemLogo || "");
});
const systemLoginBg = __computed(function () {
  return String(__state.$store.state.setting.systemLoginBg || "/static/images/brand/login-bg.png");
});
const styleVar = __computed(function () {
  const systemBg = String(__state.$store.state.setting.systemBg || "");
  return {
    "--bgImage": systemBg ? "url('".concat(systemBg, "')") : "linear-gradient(135deg, #e6f7ff 0%, #f0f2f5 100%)"
  };
});
function setLang(...args: DynamicValue[]) {return __vuex.dispatch("setting/setLang", ...args);}
function setUser(...args: DynamicValue[]) {return __vuex.dispatch("account/setUser", ...args);}
function setPermissions(...args: DynamicValue[]) {return __vuex.dispatch("account/setPermissions", ...args);}
function setRoles(...args: DynamicValue[]) {return __vuex.dispatch("account/setRoles", ...args);}
function setRoutesConfig(...args: DynamicValue[]) {return __vuex.dispatch("account/setRoutesConfig", ...args);}
function autoLogin(itemValue, fieldValue) {
  var componentInstance = __state,
    localValue = itemValue,
    fieldValue2 = fieldValue;
  userAuthApi.login(localValue, fieldValue2).then(__state.afterLogin).catch(function () {
    componentInstance.logging = false;
    __message.error(componentInstance.$t("loginPage.serverError"), 3);
  });
}
async function validateLoginForm(): Promise<DynamicValue | null> {
  try {
    return await form.validateFields();
  } catch (err) {
    const errorFields = err && Array.isArray(err.errorFields) ? err.errorFields : [];
    if (errorFields.length) return null;
    // ant-design-vue 4 并发校验会以 outOfDate 拒绝（errorFields 为空），此时 values 仍然有效。
    if (err && err.values && typeof err.values === "object") return err.values;
    return form.getFieldsValue();
  }
}
async function onSubmit(event) {
  event.preventDefault();
  if (logging.value) return;
  const componentInstance = __state;
  const values = await validateLoginForm();
  if (!values) return;
  const getFieldValueValue = values.name !== undefined ? values.name : componentInstance.form.getFieldValue("name");
  const resolvedValue = String(
    (values.password !== undefined ? values.password : componentInstance.form.getFieldValue("password")) || ""
  );
  componentInstance.logging = true;
  try {
    const response = await userAuthApi.login(getFieldValueValue, resolvedValue);
    componentInstance.afterLogin(response);
  } catch {
    componentInstance.logging = false;
    __message.error(componentInstance.$t("loginPage.serverError"), 3);
  }
}
function resolvePostLoginRedirect(): string {
  const raw = __route.query ? __route.query.redirect : "";
  const target = Array.isArray(raw) ? raw[0] : raw;
  const text = String(target || "").trim();
  if (!text || !text.startsWith("/") || text.startsWith("//")) return "";
  const path = text.split("?")[0];
  if (path === "/login" || path === "/license" || path === "/auth") return "";
  return text;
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
  __state.logging = false;
  var dataValue = response.data;
  if (dataValue.code == 1000) {
    var dataValue2 = dataValue.data || {};
    var userValue: DynamicValue = dataValue2.user || {};
    var permissionsValue: DynamicValue = dataValue2.permissions || [];
    var menuValue: DynamicValue = dataValue2.Menu || dataValue2.menu || userValue.Menu || [];
    __state.setUser(userValue);
    __state.setRoles([userValue.role || userValue.Role || (userValue.admin ? "Admin" : "User")]);
    __state.setPermissions(permissionsValue || []);
    __state.setRoutesConfig(menuValue);
    menuStorage.saveMenuStorage(menuValue);
    request.markSessionActive(true);
    request.clearAuthTokens(request.authModes.AUTH1);
    if (userValue.ProjectUUID) request.setAuthToken({ token: userValue.ProjectUUID }, request.authModes.AUTH1);
    if (userValue.mustChangePassword || userValue.must_change_password || dataValue2.mustChangePassword) {
      __message.warning("管理员已重置密码，请先修改密码", 3);
      __state.$router.push({ path: "/Setting/Account", query: { tab: "security" } });
      return;
    }
    var hasBackendMenuValue: DynamicValue = __state.hasBackendMenu(menuValue);
    const redirectTarget = resolvePostLoginRedirect();
    if (redirectTarget) __state.$router.push(redirectTarget);
    else if (userValue.admin) __state.$router.push("/project");
    else if (hasBackendMenuValue) __state.$router.push(__state.getFirstMenuPath(menuValue));
    else if (userValue.ProjectUUID) __state.$router.push("/UserDisplayList/" + userValue.Uuid);
    else __state.$router.push("/project");
    __message.success(__state.$t("loginPage.logonSuccess"), 3);
  } else {
    __message.error(__state.$t("loginPage.logonFailed"), 3);
  }
}
function GetSystemCas() {
  var componentInstance = __state;
  // 登录页需在未登录状态下加载 OEM 品牌配置：使用公开只读的 /GetAuthLicenseInfo（GET）。
  // 原 /GetSystemParams 为 POST 且未授权/未登录时会被鉴权拦截，且 GET 空请求会命中旧版固定模板不含 OEM 字段。
  LicenseApi.getAuthLicenseInfo().then(function (response) {
    var info: DynamicValue = response && response.data && response.data.list ? response.data.list : {};
    var settingStore: DynamicValue = componentInstance.$store.state.setting;
    if (info.ProtectedID) settingStore.ProtectedID = String(info.ProtectedID);
    if (info.IsOEM !== undefined) settingStore.IsOEM = Boolean(info.IsOEM);
    if (info.IsLicense !== undefined) settingStore.IsLicense = Boolean(info.IsLicense);
    const systemNameValue = info.SystemName || info.systemName;
    if (systemNameValue) settingStore.systemName = String(systemNameValue);
    if (info.SystemLogo) settingStore.SystemLogo = String(info.SystemLogo);
    const systemLoginBgValue = info.SystemLoginBg || info.systemLoginBg;
    if (systemLoginBgValue) settingStore.systemLoginBg = String(systemLoginBgValue);
    const systemBgValue = info.SystemBg || info.systemBg;
    if (systemBgValue) settingStore.systemBg = String(systemBgValue);
    if (info.copyright) settingStore.copyright = String(info.copyright);
    if (info.SystemCompany) settingStore.SystemCompany = String(info.SystemCompany);
    if (info.SystemUrl) settingStore.SystemUrl = String(info.SystemUrl);
  }).catch(function (rowValue?: DynamicValue) {});
}
const __state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return __refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return __eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => __createLegacyForm() }; }, 
  get logging() {return logging.value;},
  set logging(v: DynamicValue) {logging.value = v;},
  get error() {return error.value;},
  set error(v: DynamicValue) {error.value = v;},
  get form() {return form;},
  get langList() {return langList.value;},
  get isMobile() {return isMobile.value;},
  get lang() {return lang.value;},
  get skeletonLoading() {return skeletonLoading.value;},
  get systemName() {return systemName.value;},
  get systemLogo() {return systemLogo.value;},
  get systemLoginBg() {return systemLoginBg.value;},
  get styleVar() {return styleVar.value;},
  setLang: setLang,
  setUser: setUser,
  setPermissions: setPermissions,
  setRoles: setRoles,
  setRoutesConfig: setRoutesConfig,
  autoLogin: autoLogin,
  onSubmit: onSubmit,
  hasBackendMenu: hasBackendMenu,
  getFirstMenuPath: getFirstMenuPath,
  afterLogin: afterLogin,
  GetSystemCas: GetSystemCas
};
const __refsList: Record<string, DynamicValue> = {};
const __refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = __refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && __refsList[key]) {__refsList[key].value = value;return true;}return false;} });
  const __i18nProxy: DynamicValue = { get locale() { return __locale.value; }, set locale(v: DynamicValue) { __locale.value = v; }, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
logging.value = false;
error.value = "";
__onMounted(function () {

});
(() => {
  __state.isMobile && __state.$router.push("/loginPhone");
  __state.GetSystemCas();
  // 严格安全模式：不再从本地存储读取或自动提交任何缓存的账号与密码。
})();
defineExpose(__state);</script>
<style src="@/styles/views/auth/Login.css"></style>

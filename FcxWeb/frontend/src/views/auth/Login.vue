<template>

<div class="boxer view-login" :style="styleVar">
  <div class="header">
    <div class="inner-header flex">
      <div class="box1">
        <div class="middle1">
          <div class="middle_left">
            <img class="u-width-670px-height-600px-object-fit-cover" :src="systemLoginBg" style="width: 670px; height: 600px;" />
          </div>
          <div class="middle_right">
            <div class="mr_box">
              <div>
                <div>
                  <div class="login-logo">
                    <img v-if="systemLogo" :src="systemLogo" alt="logo" style="width: 128px; height: 128px;" />
                    <a-avatar v-else :size="128" :style="'background-color:#13c2c2;font-size:36px'">
                      {{ (systemName || 'F').slice(0, 1) }}
                    </a-avatar>
                  </div>
                </div>
                <h2 :title="systemName">
                  {{ systemName || $t('loginPage.logonBtn') }}</h2>
                </div>
                <a-form class="login-form" ref="__form_ref_form" :model="form.model"  @submit="onSubmit">
                  <a-alert class="u-margin-bottom-24px" type="error" :closable="true" :message="error" showIcon="" v-show="error">
                  </a-alert>
                  <a-form-item class="login-name-item" :name="'name'" :rules="[{required:true,message:$t('loginPage.logonUserTips'),whitespace:true}]">
                    <a-input v-model:value="form.model['name']" class="form-control login-input" autocomplete="autocomplete" size="large" >
                      <template #prefix><AppIcon class="login-input-icon" name="user" >
                      </AppIcon></template>
                    </a-input>
                  </a-form-item>
                  <a-form-item class="login-password-item" :name="'password'" :rules="[{required:true,message:$t('loginPage.logonPasswordTips'),whitespace:true}]" style="margin-bottom: 5px;">
                    <a-input v-model:value="form.model['password']" class="form-control login-input" size="large" autocomplete="autocomplete" type="password" >
                      <template #prefix><AppIcon class="login-input-icon" name="lock" size="large" >
                      </AppIcon></template>
                    </a-input>
                  </a-form-item>
                  <a-form-item class="login-auto-item" :name="'autologin'" style="margin-bottom: 5px;">
                    <a-checkbox v-model:checked="form.model['autologin']" >
                      {{ $t('loginPage.AutoLogin') }}</a-checkbox>
                  </a-form-item>
                  <a-form-item class="login-submit-item">
                    <a-button class="login" :loading="logging" size="large" htmlType="submit" type="primary" style="width: 100%; margin-top: 2px;">
                      {{ $t('loginPage.logonBtn') }}</a-button>
                  </a-form-item>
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
                </a-form>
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
                  <use xlink:href="#gentle-wave" x="48" y="0" fill="rgba(255,255,255,0.7)">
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
import { ref, computed, watch, provide, onMounted, onActivated, onBeforeUnmount, onUnmounted, onUpdated, onDeactivated, nextTick } from "vue";
import { useRoute, useRouter, onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat } from "@/composables/usePiniaCompat";
import { message, confirm, notification } from "@/utils/feedback";
import { eventBus } from "@/utils/event-bus";
import { createLegacyForm } from "@/composables/useForm";
import { createIterator } from "@/utils/common/collection";
import { mergeRecords } from "@/utils/common/collection";
import * as userAuthApi from "@/api/services/UserAuthApi";
import * as request from "@/api/services/ViewApi";
import * as menuStorage from "@/utils/modules/MenuStorage";
import * as LicenseApi from "@/api/services/LicenseApi";
import type { DynamicValue } from "@/types/dynamic";
import { isSuccessCode } from "@/utils/response";
defineOptions({ name: "Login" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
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
const skeletonLoading = computed(() => __vuex.state["setting"]["skeletonLoading"]);
const systemName = computed(function () {
  return state.$store.state.setting.systemName;
});
const systemLogo = computed(function () {
  return String(state.$store.state.setting.SystemLogo || "");
});
const systemLoginBg = computed(function () {
  return String(state.$store.state.setting.systemLoginBg || "/static/images/brand/login-bg.png");
});
const styleVar = computed(function () {
  const systemBg = String(state.$store.state.setting.systemBg || "");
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
    // ant-design-vue 4 并发校验会以 outOfDate 拒绝（errorFields 为空），此时 values 仍然有效。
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
    const redirectTarget = resolvePostLoginRedirect();
    if (redirectTarget) state.$router.push(redirectTarget);
    else if (userValue.admin) state.$router.push("/project");
    else if (hasBackendMenuValue) state.$router.push(state.getFirstMenuPath(menuValue));
    else if (userValue.ProjectUUID) state.$router.push("/UserDisplayList/" + userValue.Uuid);
    else state.$router.push("/project");
    message.success(state.$t("loginPage.logonSuccess"), 3);
  } else {
    message.error(state.$t("loginPage.logonFailed"), 3);
  }
}
function GetSystemCas() {
  // 登录页需在未登录状态下加载 OEM 品牌配置：使用公开只读的 /GetAuthLicenseInfo（GET）。
  // 原 /GetSystemParams 为 POST 且未授权/未登录时会被鉴权拦截，且 GET 空请求会命中旧版固定模板不含 OEM 字段。
  LicenseApi.getAuthLicenseInfo().then(function (response) {
    var info: DynamicValue = response && response.data && response.data.list ? response.data.list : {};
    var settingStore: DynamicValue = state.$store.state.setting;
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
const state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => createLegacyForm() }; }, 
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
const refsList: Record<string, DynamicValue> = {};
const refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && refsList[key]) {refsList[key].value = value;return true;}return false;} });
  const __i18nProxy: DynamicValue = { get locale() { return __locale.value; }, set locale(v: DynamicValue) { __locale.value = v; }, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
logging.value = false;
error.value = "";
onMounted(function () {

});
(() => {
  state.isMobile && state.$router.push("/loginPhone");
  state.GetSystemCas();
  // 严格安全模式：不再从本地存储读取或自动提交任何缓存的账号与密码。
})();
defineExpose(state);</script>
<style src="@/styles/views/auth/Login.css"></style>

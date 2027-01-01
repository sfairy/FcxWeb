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
import { ref as __ref, computed as __computed, watch as __watch, provide as __provide, onMounted as __onMounted, onActivated as __onActivated, onBeforeUnmount as __onBeforeUnmount, onUnmounted as __onUnmounted, onUpdated as __onUpdated, onDeactivated as __onDeactivated, nextTick as __nextTick } from "vue";
import { useRoute as __useRoute, useRouter as __useRouter, onBeforeRouteLeave as __onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat as __createPiniaCompat } from "@/composables/usePiniaCompat";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { eventBus as __eventBus } from "@/utils/event-bus";
import { createLegacyForm as __createLegacyForm } from "@/composables/useForm";
import { createIterator } from "@/utils/common/collection";
import { mergeRecords } from "@/utils/common/collection";
import CommonLayoutComponent from "@/components/common/CommonLayout.vue";
import * as userAuthApi from "@/api/services/UserAuthApi";
import * as request from "@/api/services/ViewApi";
import md5 from "js-md5";
import * as menuStorage from "@/utils/modules/MenuStorage";
import type { DynamicValue } from "@/types/dynamic";
defineOptions({ name: "Login" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const computedValue: DynamicValue = md5;
const CommonLayout = CommonLayoutComponent;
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
const systemName = __computed(function () {
  return __state.$store.state.setting.systemName;
});
const systemLogo = __computed(function () {
  return __state.$store.state.setting.SystemLogo;
});
function setLang(...args: DynamicValue[]) {return __vuex.dispatch("setting/setLang", ...args);}
function setUser(...args: DynamicValue[]) {return __vuex.dispatch("account/setUser", ...args);}
function setPermissions(...args: DynamicValue[]) {return __vuex.dispatch("account/setPermissions", ...args);}
function setRoles(...args: DynamicValue[]) {return __vuex.dispatch("account/setRoles", ...args);}
function setRoutesConfig(...args: DynamicValue[]) {return __vuex.dispatch("account/setRoutesConfig", ...args);}
function autoLogin(itemValue, currentFieldValue) {
  var componentInstance = __state,
    localValue = itemValue,
    currentFieldValueSecondary = currentFieldValue;
  userAuthApi.login(localValue, currentFieldValueSecondary).then(__state.afterLogin).catch(function () {
    componentInstance.logging = false;
    __message.error(componentInstance.$t("loginPage.serverError"), 3);
  });
}
function onSubmit(event) {
  var componentInstanceSecondary = __state;
  event.preventDefault();
  __state.form.validateFields(function (entryValue?: DynamicValue) {
    if (!entryValue) {
      componentInstanceSecondary.logging = true;
      var currentFieldValueTertiary = componentInstanceSecondary,
        getFieldValueValue = componentInstanceSecondary.form.getFieldValue("name"),
        resolvedValue = computedValue(componentInstanceSecondary.form.getFieldValue("password"));
      localStorage.setItem("phoneUser", getFieldValueValue);
      localStorage.setItem("phonePassword", resolvedValue);
      userAuthApi.login(getFieldValueValue, resolvedValue).then(componentInstanceSecondary.afterLogin).catch(function () {
        currentFieldValueTertiary.logging = false;
        localStorage.removeItem("phoneUser");
        localStorage.removeItem("phonePassword");
        __message.error(currentFieldValueTertiary.$t("loginPage.serverError"), 3);
      });
    }
  });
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
  var handleActionSecondary = function (resultValue?: DynamicValue, cellValue?: DynamicValue): DynamicValue {
    if (!Array.isArray(resultValue)) return "";
    var currentFieldValueQuaternary: DynamicValue,
      computedValueSecondary = createIterator(resultValue);
    try {
      for (computedValueSecondary.s(); !(currentFieldValueQuaternary = computedValueSecondary.n()).done;) {
        var fieldValue = currentFieldValueQuaternary.value;
        if (fieldValue && fieldValue.router) {
          var selectedValue = "root" === fieldValue.router ? "" : "".concat(cellValue, "/").concat(fieldValue.router);
          if ("root" !== fieldValue.router) return selectedValue;
          var computedValueTertiary: DynamicValue = handleActionSecondary(fieldValue.children, selectedValue);
          if (computedValueTertiary) return computedValueTertiary;
        }
      }
    } catch (currentFieldValueQuinary: DynamicValue) {
      computedValueSecondary.e(currentFieldValueQuinary);
    } finally {
      computedValueSecondary.f();
    }
    return "";
  };
  return handleActionSecondary(inputValue, "") || "/dashboard";
}
function afterLogin(response) {
  __state.logging = false;
  var dataValue = response.data;
  if (dataValue.code == 1000) {
    var dataValueSecondary = dataValue.data,
      userValue = dataValueSecondary.user,
      rolesValue = dataValueSecondary.roles,
      permissionsValue = dataValueSecondary.permissions,
      hasBackendMenuValue = __state.hasBackendMenu(userValue.Menu);
    __state.setUser(userValue);
    __state.setRoles(rolesValue);
    __state.setPermissions(permissionsValue || []);
    __state.setRoutesConfig(userValue.Menu);
    menuStorage.saveMenuStorage(userValue.Menu);
    request.setAuthToken({
      token: dataValue.data.token,
      expireAt: dataValue.data.expireAt
    });
    userValue.ProjectUUID ? (request.setAuthToken({
      token: userValue.ProjectUUID
    }, request.authModes.AUTH1), hasBackendMenuValue ? __state.$router.push(__state.getFirstMenuPath(userValue.Menu)) : __state.$router.push("/UserDisplayList/" + userValue.Uuid), __message.success(__state.$t("loginPage.logonSuccess"), 3)) : (localStorage.removeItem("phoneUser"), localStorage.removeItem("phonePassword"), __message.error(__state.$t("loginPage.userLoginTips"), 3));
  } else {
    localStorage.removeItem("phoneUser");
    localStorage.removeItem("phonePassword");
    __message.error(__state.$t("loginPage.logonFailed"), 3);
  }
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
const __refsList: Record<string, DynamicValue> = {};
const __refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = __refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && __refsList[key]) {__refsList[key].value = value;return true;}return false;} });
  const __i18nProxy: DynamicValue = { get locale() { return __locale.value; }, set locale(v: DynamicValue) { __locale.value = v; }, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
logging.value = false;
error.value = "";
(() => {
  if (__state.isMobile) {
    var cachedValue = localStorage.getItem("phoneUser"),
      cachedValueSecondary = localStorage.getItem("phonePassword");
    cachedValue && cachedValueSecondary && __state.autoLogin(cachedValue, cachedValueSecondary);
  } else __state.$router.push("/login");
})();
defineExpose(__state);</script>
<style src="@/styles/views/auth/LoginPhone.css"></style>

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
                  <a-skeleton :loading="skeletonLoading" active="">
                    <img class="u-width-128px-height-128px" :src="systemLogo" alt="logo"/>
                  </a-skeleton>
                </div>
                <h2>
                  {{ $t('loginPage.logonBtn') }}</h2>
                </div>
                <a-form ref="__form_ref_form" :model="form.model"  @submit="onSubmit">
                  <a-alert class="u-margin-bottom-24px" type="error" :closable="true" :message="error" showIcon="" v-show="error">
                  </a-alert>
                  <a-form-item :name="'name'" :rules="[{required:true,message:$t('loginPage.logonUserTips'),whitespace:true}]">
                    <a-input v-model:value="form.model['name']" class="form-control" autocomplete="autocomplete" size="large" >
                      <template #prefix><AppIcon class="u-position-absolute-top-neg5px-right-neg15px-color-13c2c2-font-size-20px" name="user" >
                      </AppIcon></template>
                    </a-input>
                  </a-form-item>
                  <a-form-item class="u-margin-bottom-5px" :name="'password'" :rules="[{required:true,message:$t('loginPage.logonPasswordTips'),whitespace:true}]">
                    <a-input v-model:value="form.model['password']" class="form-control" size="large" autocomplete="autocomplete" type="password" >
                      <template #prefix><AppIcon class="u-position-absolute-top-neg5px-right-neg15px-color-13c2c2-font-size-20px" name="lock" size="large" >
                      </AppIcon></template>
                    </a-input>
                  </a-form-item>
                  <a-form-item class="u-margin-bottom-5px" :name="'autologin'">
                    <a-checkbox class="u-float-left" v-model:checked="form.model['autologin']" >
                      {{ $t('loginPage.AutoLogin') }}</a-checkbox>
                    </a-form-item>
                    <a-form-item>
                      <a-button class="login u-width-100pct-margin-top-2px" :loading="logging" size="large" htmlType="submit" type="primary">
                        {{ $t('loginPage.logonBtn') }}</a-button>
                      </a-form-item>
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
import md5 from "js-md5";
import * as systemApi from "@/api/services/SystemApi";
import type { DynamicValue } from "@/types/dynamic";
defineOptions({ name: "Login" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const computedValue: DynamicValue = md5;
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
  return __state.$store.state.setting.SystemLogo;
});
const systemLoginBg = __computed(function () {
  return __state.$store.state.setting.systemLoginBg;
});
const styleVar = __computed(function () {
  return {
    "--bgImage": "url('".concat(__state.$store.state.setting.systemBg, "')")
  };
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
        resolvedValue = computedValue(componentInstanceSecondary.form.getFieldValue("password")),
        getFieldValueValueSecondary = componentInstanceSecondary.form.getFieldValue("autologin");
      getFieldValueValueSecondary && (localStorage.setItem("autologin", getFieldValueValueSecondary), localStorage.setItem("User", getFieldValueValue), localStorage.setItem("Password", resolvedValue));
      userAuthApi.login(getFieldValueValue, resolvedValue).then(componentInstanceSecondary.afterLogin).catch(function () {
        currentFieldValueTertiary.logging = false;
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
      selectedValueSecondary = rolesValue && rolesValue[0] ? rolesValue[0].id : "",
      hasBackendMenuValue = __state.hasBackendMenu(userValue.Menu);
    if (__state.setUser(userValue), __state.setRoles(rolesValue), __state.setPermissions(permissionsValue || []), __state.setRoutesConfig(userValue.Menu), localStorage.setItem("LoginFrom", "/login"), menuStorage.saveMenuStorage(userValue.Menu), request.setAuthToken({
      token: dataValue.data.token,
      expireAt: dataValue.data.expireAt
    }), "Admin" === selectedValueSecondary) return request.clearAuthTokens(request.authModes.AUTH1), __state.$router.push("/project"), void __message.success(__state.$t("loginPage.logonSuccess"), 3);
    "Admin" !== selectedValueSecondary && userValue.ProjectUUID && request.setAuthToken({
      token: userValue.ProjectUUID
    }, request.authModes.AUTH1);
    hasBackendMenuValue ? __state.$router.push(__state.getFirstMenuPath(userValue.Menu)) : userValue.ProjectUUID ? __state.$router.push("/UserDisplayList/" + userValue.Uuid) : "Operator" == selectedValueSecondary ? __state.$router.push("/dashboard") : __state.$router.push("/project");
    __message.success(__state.$t("loginPage.logonSuccess"), 3);
  } else __message.error(__state.$t("loginPage.logonFailed"), 3);
}
function GetSystemCas() {
  var componentInstanceTertiary = __state;
  systemApi.getSystemParams().then(function (responseSecondary?: DynamicValue) {
    if (request.hasAuthToken() && null != responseSecondary.data.list.UserData) {
      var userDataValue = responseSecondary.data.list.UserData,
        userValueSecondary = userDataValue.user,
        rolesValueSecondary = userDataValue.roles,
        permissionsValueSecondary = userDataValue.permissions;
      if (componentInstanceTertiary.setUser(userValueSecondary), componentInstanceTertiary.setRoles(rolesValueSecondary), componentInstanceTertiary.setPermissions(permissionsValueSecondary || []), componentInstanceTertiary.setRoutesConfig(userValueSecondary.Menu), menuStorage.saveMenuStorage(userValueSecondary.Menu), "Admin" == rolesValueSecondary[0].id) return request.clearAuthTokens(request.authModes.AUTH1), void componentInstanceTertiary.$router.push("/project");
      "Admin" != rolesValueSecondary[0].id && userValueSecondary.ProjectUUID && request.setAuthToken({
        token: userValueSecondary.ProjectUUID
      }, request.authModes.AUTH1);
    }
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
  var cachedValue = localStorage.getItem("autologin"),
    cachedValueSecondary = localStorage.getItem("User"),
    cachedValueTertiary = localStorage.getItem("Password");
  cachedValue && cachedValueSecondary && cachedValueTertiary && __state.autoLogin(cachedValueSecondary, cachedValueTertiary);
})();
defineExpose(__state);</script>
<style src="@/styles/views/auth/Login.css"></style>

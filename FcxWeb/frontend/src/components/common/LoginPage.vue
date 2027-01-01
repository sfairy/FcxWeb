<template>

<div class="boxer" :style="styleVar">
  <div class="header">
    <div class="inner-header flex">
      <div class="box1">
        <div class="middle1">
          <div class="middle_left">
            <img class="u-width-670px-height-600px-object-fit-cover" :src="systemLoginBg"/>
          </div>
          <div class="middle_right">
            <div class="mr_box">
              <div>
                <div>
                  <img :src="systemLogo" alt="logo"/>
                </div>
                <h2>
                  {{ $t('loginPage.AuthTitle') }}</h2>
                </div>
                <a-form ref="__form_ref_form" :model="form.model"  @submit="onSubmit">
                  <a-alert class="u-margin-bottom-24px" type="error" :closable="true" :message="error" showIcon="" v-show="error">
                  </a-alert>
                  <a-form-item :label="$t('loginPage.MachineCode')">
                    <a-input class="form-control" :value="ProtectedID" autocomplete="autocomplete" size="large">
                      <template #prefix><AppIcon class="u-position-absolute-top-neg5px-right-neg15px-color-13c2c2-font-size-20px" name="code" >
                      </AppIcon></template>
                    </a-input>
                  </a-form-item>
                  <a-form-item class="u-margin-bottom-5px" :name="'license'" :rules="[{required:true,message:$t('loginPage.LicenseCodePlaceholder'),whitespace:true}]" :label="$t('loginPage.LicenseCode')">
                    <a-textarea v-model:value="form.model['license']" class="form-control" size="large" :auto-size="{minRows:3,maxRows:5}" autocomplete="autocomplete" >
                      <template #prefix><AppIcon class="u-position-absolute-top-neg5px-right-neg15px-color-13c2c2-font-size-20px" name="lock" size="large" >
                      </AppIcon></template>
                    </a-textarea>
                  </a-form-item>
                  <a-form-item>
                    <a-button class="login u-width-100pct-margin-top-2px" :loading="logging" size="large" htmlType="submit" type="primary">
                      {{ $t('loginPage.AuthButton') }}</a-button>
                    </a-form-item>
                  </a-form>
                  <div class="u-margin-top-12px u-text-align-center">
                    <a :href="storeUrl" target="_blank" rel="noopener noreferrer" style="color:#13c2c2">
                      前往 FcxWeb-Store 授权商店获取授权码
                    </a>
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
import { mergeRecords } from "@/utils/common/collection";
import * as systemApi from "@/api/services/SystemApi";
import * as LicenseApi from "@/api/services/LicenseApi";
import type { DynamicValue } from "@/types/dynamic";
defineOptions({ name: "Login" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createPiniaCompat();
const LocalLicenseInfo = __ref<DynamicValue>(null);
const __form_ref_form = __ref(null);
const form = __createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, DynamicValue>;
const logging = __ref(undefined);
const error = __ref(undefined);
const storeUrl = LicenseApi.AUTH_STORE_URL;
const langList = __computed(() => __vuex.state["setting"]["langList"]);
const isMobile = __computed(() => __vuex.state["setting"]["isMobile"]);
const lang = __computed(() => __vuex.state["setting"]["lang"]);
const systemName = __computed(function () {
  return __state.$store.state.setting.systemName;
});
const systemLogo = __computed(function () {
  return __state.$store.state.setting.SystemLogo;
});
const ProtectedID = __computed(function () {
  return __state.$store.state.setting.ProtectedID;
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
function onSubmit(event) {
  var componentInstance = __state;
  event.preventDefault();
  __state.form.validateFields(function (fieldValue?: DynamicValue) {
    if (!fieldValue) {
      componentInstance.logging = true;
      var localValue = componentInstance,
        authCodeRecord: Record<string, DynamicValue> = {
          authCode: componentInstance.form.getFieldValue("license")
        };
      systemApi.witePhysicalId(authCodeRecord).then(function (response?: DynamicValue) {
        localValue.logging = false;
        if (response.data.code == 0) {
          LicenseApi.invalidateLicenseCache();
          LocalLicenseInfo.value = null;
          localValue.$router.push("/login");
        } else {
          -5 == response.data.code ? __message.error(localValue.$t("loginPage.WriteAuthFileError"), 3) : __message.error(localValue.$t("loginPage.LicenseCodeError"), 3);
        }
      }).catch(function () {
        localValue.logging = false;
        __message.error(localValue.$t("loginPage.serverError"), 3);
      });
    }
  });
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
  get ProtectedID() {return ProtectedID.value;},
  get systemLoginBg() {return systemLoginBg.value;},
  get styleVar() {return styleVar.value;},
  setLang: setLang,
  setUser: setUser,
  setPermissions: setPermissions,
  setRoles: setRoles,
  onSubmit: onSubmit
};
const __refsList: Record<string, DynamicValue> = {};
const __refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = __refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && __refsList[key]) {__refsList[key].value = value;return true;}return false;} });
  const __i18nProxy: DynamicValue = { get locale() { return __locale.value; }, set locale(v: DynamicValue) { __locale.value = v; }, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
logging.value = false;
error.value = "";
__onMounted(function () {
  LicenseApi.getPhysicalIDCheck().then(function (response) {
    const id = response?.data?.id || response?.data?.ProtectedID;
    if (id) {
      __vuex.store.state.setting.ProtectedID = String(id);
    }
  }).catch(function () {});
  LicenseApi.getAuthLicenseInfo().then(function (response) {
    const info: DynamicValue = response?.data?.list;
    if (!info) return;
    LocalLicenseInfo.value = info;
    const setting = __vuex.store.state.setting;
    if (info.ProtectedID) setting.ProtectedID = String(info.ProtectedID);
    setting.IsOEM = Boolean(info.IsOEM);
    if (info.IsOEM) {
      if (info.SystemName) setting.systemName = String(info.SystemName);
      if (info.SystemLogo) setting.SystemLogo = String(info.SystemLogo);
      if (info.SystemLoginBg) setting.systemLoginBg = String(info.SystemLoginBg);
      if (info.SystemBg) setting.systemBg = String(info.SystemBg);
      if (info.copyright) setting.copyright = String(info.copyright);
    }
  }).catch(function () {});
});
(() => {

})();
defineExpose(__state);</script>
<style>
.week-mode{overflow:hidden;-webkit-filter:invert(80%);filter:invert(80%)}.beauty-scroll{-ms-overflow-style:none;position:relative}.beauty-scroll::-webkit-scrollbar{width:3px;height:1px}.beauty-scroll::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.beauty-scroll::-webkit-scrollbar-track{-webkit-box-shadow:inset 0 0 1px rgba(0,0,0,0);border-radius:3px;background:#87e8de}.ant-cascader-menu,.ant-select-dropdown-menu,.ant-select-tree{-ms-overflow-style:none}.ant-cascader-menu::-webkit-scrollbar,.ant-select-dropdown-menu::-webkit-scrollbar,.ant-select-tree::-webkit-scrollbar{width:3px;height:1px}.ant-cascader-menu::-webkit-scrollbar-thumb,.ant-select-dropdown-menu::-webkit-scrollbar-thumb,.ant-select-tree::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.ant-cascader-menu::-webkit-scrollbar-track,.ant-select-dropdown-menu::-webkit-scrollbar-track,.ant-select-tree::-webkit-scrollbar-track{border-radius:3px;background:#87e8de}.ant-cascader-menu::-webkit-scrollbar-button,.ant-select-dropdown-menu::-webkit-scrollbar-button,.ant-select-tree::-webkit-scrollbar-button{display:none;width:0;height:0}.split-right:not(:last-child){border-right:1px solid rgba(98,98,98,.2)}.disabled{cursor:not-allowed;color:rgba(0,0,0,.25);pointer-events:none}#nprogress{pointer-events:none}#nprogress .bar{background:#13c2c2;position:fixed;z-index:1031;top:0;left:0;width:100%;height:2px}#nprogress .peg{display:block;position:absolute;right:0;width:100px;height:100%;-webkit-box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;opacity:1;-webkit-transform:rotate(3deg) translateY(-4px);transform:rotate(3deg) translateY(-4px)}#nprogress .spinner{display:block;position:fixed;z-index:1031;top:15px;right:15px}#nprogress .spinner-icon{width:18px;height:18px;-webkit-box-sizing:border-box;box-sizing:border-box;border:2px solid transparent;border-top-color:#13c2c2;border-left-color:#13c2c2;border-radius:50%;-webkit-animation:nprogress-spinner-63c094a6 .4s linear infinite;animation:nprogress-spinner-63c094a6 .4s linear infinite}.nprogress-custom-parent{overflow:hidden;position:relative}.nprogress-custom-parent #nprogress .bar,.nprogress-custom-parent #nprogress .spinner{position:absolute}@-webkit-keyframes nprogress-spinner-63c094a6{0%{-webkit-transform:rotate(0deg)}to{-webkit-transform:rotate(1turn)}}@keyframes nprogress-spinner-63c094a6{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}}.common-layout{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-orient:vertical;-webkit-box-direction:normal;-ms-flex-direction:column;flex-direction:column;height:100vh;overflow:auto;background-color:#f0f2f5;background-image:url(https://gw.alipayobjects.com/zos/rmsportal/TVYTbAXWheQpRcWDaDMu.svg);background-repeat:no-repeat;background-position-x:center;background-position-y:110px;background-size:100%}.common-layout .content{padding:32px 0;-webkit-box-flex:1;-ms-flex:1;flex:1}@media (min-width:768px){.common-layout .content{padding:112px 0 24px}}.week-mode{overflow:hidden;-webkit-filter:invert(80%);filter:invert(80%)}.beauty-scroll{-ms-overflow-style:none;position:relative}.beauty-scroll::-webkit-scrollbar{width:3px;height:1px}.beauty-scroll::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.beauty-scroll::-webkit-scrollbar-track{-webkit-box-shadow:inset 0 0 1px rgba(0,0,0,0);border-radius:3px;background:#87e8de}.ant-cascader-menu,.ant-select-dropdown-menu,.ant-select-tree{-ms-overflow-style:none}.ant-cascader-menu::-webkit-scrollbar,.ant-select-dropdown-menu::-webkit-scrollbar,.ant-select-tree::-webkit-scrollbar{width:3px;height:1px}.ant-cascader-menu::-webkit-scrollbar-thumb,.ant-select-dropdown-menu::-webkit-scrollbar-thumb,.ant-select-tree::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.ant-cascader-menu::-webkit-scrollbar-track,.ant-select-dropdown-menu::-webkit-scrollbar-track,.ant-select-tree::-webkit-scrollbar-track{border-radius:3px;background:#87e8de}.ant-cascader-menu::-webkit-scrollbar-button,.ant-select-dropdown-menu::-webkit-scrollbar-button,.ant-select-tree::-webkit-scrollbar-button{display:none;width:0;height:0}.split-right:not(:last-child){border-right:1px solid rgba(98,98,98,.2)}.disabled{cursor:not-allowed;color:rgba(0,0,0,.25);pointer-events:none}#nprogress{pointer-events:none}#nprogress .bar{background:#13c2c2;position:fixed;z-index:1031;top:0;left:0;width:100%;height:2px}#nprogress .peg{display:block;position:absolute;right:0;width:100px;height:100%;-webkit-box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;opacity:1;-webkit-transform:rotate(3deg) translateY(-4px);transform:rotate(3deg) translateY(-4px)}#nprogress .spinner{display:block;position:fixed;z-index:1031;top:15px;right:15px}#nprogress .spinner-icon{width:18px;height:18px;-webkit-box-sizing:border-box;box-sizing:border-box;border:2px solid transparent;border-top-color:#13c2c2;border-left-color:#13c2c2;border-radius:50%;-webkit-animation:nprogress-spinner-11a01923 .4s linear infinite;animation:nprogress-spinner-11a01923 .4s linear infinite}.nprogress-custom-parent{overflow:hidden;position:relative}.nprogress-custom-parent #nprogress .bar,.nprogress-custom-parent #nprogress .spinner{position:absolute}@-webkit-keyframes nprogress-spinner-11a01923{0%{-webkit-transform:rotate(0deg)}to{-webkit-transform:rotate(1turn)}}@keyframes nprogress-spinner-11a01923{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}}.header{position:relative;text-align:center;height:90%;background-size:100% 100%;color:white}.inner-header{height:100%;width:100%;margin:0;padding:0}.flex{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-pack:center;-ms-flex-pack:center;justify-content:center;-webkit-box-align:center;-ms-flex-align:center;align-items:center;text-align:center}.waves{position:relative;width:100%;height:15vh;margin-bottom:-7px;min-height:100px;max-height:150px}.content{position:relative;height:20vh;text-align:center;background-color:white}.parallax>use{-webkit-animation:move-forever-11a01923 25s cubic-bezier(.55,.5,.45,.5) infinite;animation:move-forever-11a01923 25s cubic-bezier(.55,.5,.45,.5) infinite}.parallax>use:first-child{-webkit-animation-delay:-2s;animation-delay:-2s;-webkit-animation-duration:7s;animation-duration:7s}.parallax>use:nth-child(2){-webkit-animation-delay:-3s;animation-delay:-3s;-webkit-animation-duration:10s;animation-duration:10s}.parallax>use:nth-child(3){-webkit-animation-delay:-4s;animation-delay:-4s;-webkit-animation-duration:13s;animation-duration:13s}.parallax>use:nth-child(4){-webkit-animation-delay:-5s;animation-delay:-5s;-webkit-animation-duration:20s;animation-duration:20s}@-webkit-keyframes move-forever-11a01923{0%{-webkit-transform:translate3d(-90px,0,0);transform:translate3d(-90px,0,0)}to{-webkit-transform:translate3d(85px,0,0);transform:translate3d(85px,0,0)}}@keyframes move-forever-11a01923{0%{-webkit-transform:translate3d(-90px,0,0);transform:translate3d(-90px,0,0)}to{-webkit-transform:translate3d(85px,0,0);transform:translate3d(85px,0,0)}}@media (max-width:768px){.waves{height:40px;min-height:40px}.content{height:30vh}h1{font-size:24px}}.logo{position:absolute;top:10px;left:10px}.logo img{width:70px}.boxer{background-image:var(--bgImage);height:100%;position:relative;overflow:hidden;background-repeat:no-repeat;background-size:cover}.box1{width:1156px;margin:6% auto 0;overflow:hidden;-webkit-box-shadow:0 0 13px 5px rgba(14,25,80,.2);box-shadow:0 0 13px 5px rgba(14,25,80,.2);border-radius:10px}.middle1{overflow:hidden}.middle_left{float:left;width:500px}.middle_right{width:500px;height:600px;float:right;background:#ffffff}.mr_box{width:318px;margin:0 auto;margin-top:50px}.mr_box form{text-align:center}.mr_box h2{letter-spacing:2px;margin-bottom:50px;display:block;text-align:center;color:#13c2c2;font-size:30px}input::-webkit-input-placeholder{color:#c1c1c1}.form-group{margin-bottom:44px;position:relative}.mar_b{margin-bottom:20px}.form-control{height:30px;width:320px}.login{height:50px;line-height:50px;width:82%;border:none;border-radius:60px;background:#13c2c2;color:#fff;font-size:18px;letter-spacing:2px;cursor:pointer;margin-top:40px}.login,.login:hover{-webkit-transition:all .3s linear;transition:all .3s linear}.login:hover{background:#035757}.f_pass{height:40px;line-height:40px;padding:0 8px;margin:6px 0}.font-s{position:relative}.custom-control{position:relative;display:block;min-height:1.5rem;padding-left:1.5rem}.small,small{font-size:80%;font-weight:400;text-align:right}input[type=checkbox],input[type=radio]{-webkit-box-sizing:border-box;box-sizing:border-box;padding:0}.custom-control-input{position:absolute;z-index:-1;opacity:0}.custom-control-label{font-size:15px}.custom-control-input:not(:disabled):active~.custom-control-label:before{color:#fff;background-color:#e5ebfa;border-color:#e5ebfa}.custom-control-input:focus:not(:checked)~.custom-control-label:before{border-color:#bac8f3}.custom-control-input:focus~.custom-control-label:before{-webkit-box-shadow:0 0 0 .2rem rgba(78,115,223,.25);box-shadow:0 0 0 .2rem rgba(78,115,223,.25)}.custom-control-input:checked~.custom-control-label:before{color:#fff;border-color:#059df6;background-color:#059df6}.custom-checkbox .custom-control-label:before{border-radius:4px}.custom-control-label:before,.custom-file-label,.custom-select{-webkit-transition:background-color .15s ease-in-out,border-color .15s ease-in-out,-webkit-box-shadow .15s ease-in-out;transition:background-color .15s ease-in-out,border-color .15s ease-in-out,-webkit-box-shadow .15s ease-in-out;transition:background-color .15s ease-in-out,border-color .15s ease-in-out,box-shadow .15s ease-in-out;transition:background-color .15s ease-in-out,border-color .15s ease-in-out,box-shadow .15s ease-in-out,-webkit-box-shadow .15s ease-in-out}.custom-control-label:before{position:absolute;top:1px;right:64px;display:block;width:16px;height:16px;pointer-events:none;content:"";background-color:#fff;border:1px solid #b7b9cc}.custom-checkbox .custom-control-input:checked~.custom-control-label:after{background:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAsAAAAICAYAAAAvOAWIAAAAmElEQVQoU5XQMS7EYRQE8N8Usk6h07kEF6GhkN0LUGwisRegIqLQK2UdxWWMfPJfsY2NV71kZt7MvPjHZBe37RKXOP6T3PYKt/jEYdoe4R2vSRYbp7Zz3KE4TfIyyAf4wD5WSa7bnuNhEl4keRz7d4y2J3jDDM84m7BFkvuN20/mSbDG3gQuk9z8fsBWwbaj9bj0lGRE2ZovXvYuTzv4KnMAAAAASUVORK5CYII=) no-repeat}.custom-control-label:after{position:absolute;top:5px;right:62px;display:block;width:16px;height:16px;content:"";background:no-repeat 1% 50%}.f_pass i{margin:11px 6px 0 0}.f_pass p{color:#dc0a0a;text-align:left}@media screen and (min-width:960px) and (max-width:1200px){.box1{margin-top:144px;width:960px}.mr_box{margin-top:40px}.mr_box h2{margin-bottom:26px}.middle_left{width:560px}.middle_left img{width:100%;height:470px}.middle1{overflow:hidden;height:470px}.middle_right{width:400px;overflow:hidden;height:470px}.login{margin-top:20px}.form-group{margin-bottom:36px}}@media screen and (max-width:960px){.box1{margin-top:80px;width:418px}.mr_box{margin-top:40px}.mr_box h2{margin-bottom:34px}.middle_left{display:none;float:none}.middle_right{float:none;margin:0 auto;overflow:hidden;height:470px;width:418px}.login{margin-top:18px}.form-group{margin-bottom:28px}}
</style>

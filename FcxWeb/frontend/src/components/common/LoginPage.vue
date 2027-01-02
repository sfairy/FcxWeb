<template>
  <div class="view-auth-page" :style="styleVar">
    <div class="auth-shell">
      <div class="auth-card">
        <div class="auth-visual" :style="{ backgroundImage: `url(${systemLoginBg})` }">
          <img class="auth-visual-img" :src="systemLoginBg" alt="" />
        </div>
        <div class="auth-panel">
          <div class="auth-panel-body">
            <div class="auth-logo">
              <a-avatar
                :size="88"
                :src="systemLogo || undefined"
                :style="systemLogo
                  ? 'background-color:transparent;border-radius:0;overflow:visible;font-size:36px'
                  : 'background-color:#13c2c2;font-size:36px'"
              >
                {{ (systemName || 'F').slice(0, 1) }}
              </a-avatar>
            </div>
            <h2 class="auth-title">{{ $t('loginPage.AuthTitle') }}</h2>

            <a-form ref="__form_ref_form" class="auth-form" :model="form.model" @submit="onSubmit">
              <a-alert
                class="auth-alert"
                type="error"
                :closable="true"
                :message="error"
                show-icon
                v-show="error"
              />

              <a-form-item :label="$t('loginPage.MachineCode')">
                <a-input
                  class="auth-input auth-input--readonly"
                  :value="ProtectedID"
                  readonly
                  size="large"
                >
                  <template #prefix>
                    <AppIcon class="auth-prefix-icon" name="code" />
                  </template>
                </a-input>
              </a-form-item>

              <a-form-item
                :name="'license'"
                :rules="[{ required: true, message: $t('loginPage.LicenseCodePlaceholder'), whitespace: true }]"
                :label="$t('loginPage.LicenseCode')"
              >
                <a-textarea
                  v-model:value="form.model['license']"
                  class="auth-textarea"
                  size="large"
                  :auto-size="{ minRows: 4, maxRows: 6 }"
                  autocomplete="off"
                  :placeholder="$t('loginPage.LicenseCodePlaceholder')"
                />
              </a-form-item>

              <a-form-item class="auth-submit-item">
                <a-button
                  class="auth-submit"
                  :loading="logging"
                  size="large"
                  htmlType="submit"
                  type="primary"
                >
                  {{ $t('loginPage.AuthButton') }}
                </a-button>
              </a-form-item>
            </a-form>

            <div class="auth-store-link">
              <a v-if="storeUrl" :href="storeUrl" target="_blank" rel="noopener noreferrer">
                前往 FcxWeb-Store 授权商店获取授权码
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="auth-waves">
      <svg
        class="waves"
        xmlns="http://www.w3.org/2000/svg"
        xmlns:xlink="http://www.w3.org/1999/xlink"
        viewBox="0 24 150 28"
        preserveAspectRatio="none"
        shape-rendering="auto"
      >
        <defs>
          <path id="gentle-wave" d="M-160 44c30 0 58-18 88-18s 58 18 88 18 58-18 88-18 58 18 88 18 v44h-352z"></path>
        </defs>
        <g class="parallax">
          <use xlink:href="#gentle-wave" x="48" y="0" fill="rgba(255,255,255,0.7)"></use>
          <use xlink:href="#gentle-wave" x="48" y="3" fill="rgba(255,255,255,0.5)"></use>
          <use xlink:href="#gentle-wave" x="48" y="5" fill="rgba(255,255,255,0.3)"></use>
          <use xlink:href="#gentle-wave" x="48" y="7" fill="#fff"></use>
        </g>
      </svg>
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
  return String(__state.$store.state.setting.SystemLogo || "");
});
const ProtectedID = __computed(function () {
  return __state.$store.state.setting.ProtectedID;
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
function normalizeAuthCode(input: DynamicValue): string {
  return String(input == null ? "" : input).replace(/[\s\u200b\ufeff]+/g, "");
}
function resolveAuthErrorMessage(t: DynamicValue, code: DynamicValue, serverMsg: DynamicValue): string {
  const numericCode = Number(code);
  const msg = String(serverMsg || "").trim();
  if (numericCode === -5) return t("loginPage.WriteAuthFileError");
  if (!msg) return t("loginPage.LicenseCodeError");
  if (/XSRF|CSRF/i.test(msg)) return t("loginPage.AuthSessionExpired");
  if (/不能为空|请输入/.test(msg)) return t("loginPage.LicenseCodeEmpty");
  if (/机器码/.test(msg) && /缺少|为空/.test(msg)) return t("loginPage.MachineCodeMissing");
  if (/机器码/.test(msg) && /不匹配|不一致/.test(msg)) return t("loginPage.MachineCodeMismatch");
  if (/过期/.test(msg) || /expired/i.test(msg)) return t("loginPage.LicenseExpired");
  if (/创建时间/.test(msg)) return t("loginPage.LicenseCreateDateInvalid");
  if (/签名|密钥不受信任|未知.*密钥/.test(msg)) return t("loginPage.LicenseCodeError");
  if (/密文|格式|填充|解密|解析|无效|invalid|cipher|decrypt|padding/i.test(msg)) {
    return t("loginPage.LicenseCodeFormatError");
  }
  if (/[\u4e00-\u9fa5]/.test(msg)) return t("loginPage.LicenseCodeError");
  return msg;
}
function isSupportedAuthCode(code: string): boolean {
  if (/^FCXLSIG1\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(code)) return true;
  if (/^[0-9a-fA-F]+$/.test(code) && code.length % 32 === 0) return true;
  return /^[A-Za-z0-9+/]+={0,2}$/.test(code) && code.length % 4 === 0;
}
function buildAuthRedirect(route: DynamicValue): string {
  const raw = route && route.query ? route.query.redirect : "";
  const target = Array.isArray(raw) ? raw[0] : raw;
  const text = String(target || "").trim();
  if (!text || !text.startsWith("/") || text.startsWith("//")) return "/login";
  const path = text.split("?")[0];
  if (path === "/license" || path === "/auth" || path === "/login") return "/login";
  return text;
}
async function validateLicenseForm(): Promise<DynamicValue | null> {
  try {
    return await form.validateFields();
  } catch (err) {
    const errorFields = err && Array.isArray(err.errorFields) ? err.errorFields : [];
    if (errorFields.length) return null;
    // ant-design-vue 4 在并发校验时会以 outOfDate 拒绝（errorFields 为空），此时 values 仍然有效。
    if (err && err.values && typeof err.values === "object") return err.values;
    return form.getFieldsValue();
  }
}
async function onSubmit(event) {
  event.preventDefault();
  if (logging.value) return;
  const localValue = __state;
  const values = await validateLicenseForm();
  if (!values) return;
  const rawCode = values.license !== undefined ? values.license : localValue.form.getFieldValue("license");
  const authCode = normalizeAuthCode(rawCode);
  if (!authCode) {
    __message.warning(localValue.$t("loginPage.LicenseCodeEmpty"), 3);
    return;
  }
  if (!isSupportedAuthCode(authCode)) {
    __message.warning(localValue.$t("loginPage.LicenseCodeFormatError"), 3);
    return;
  }
  localValue.logging = true;
  try {
    let response: DynamicValue;
    try {
      response = await systemApi.witePhysicalId({ authCode });
    } catch (firstErr) {
      const status = firstErr?.response?.status;
      const msg = String(firstErr?.response?.data?.msg || "");
      if (status === 403 && /XSRF|CSRF/i.test(msg)) {
        await LicenseApi.checkLicense().catch(() => {});
        response = await systemApi.witePhysicalId({ authCode });
      } else {
        throw firstErr;
      }
    }
    const data: DynamicValue = response?.data || {};
    if (Number(data.code) === 0) {
      LicenseApi.invalidateLicenseCache();
      LocalLicenseInfo.value = null;
      __message.success(localValue.$t("loginPage.AuthSuccess"), 2);
      localValue.$router.push(buildAuthRedirect(__route));
    } else {
      __message.error(resolveAuthErrorMessage(localValue.$t, data.code, data.msg), 4);
    }
  } catch (err) {
    const data: DynamicValue = err?.response?.data || {};
    if (data.code !== undefined || data.msg) {
      __message.error(resolveAuthErrorMessage(localValue.$t, data.code, data.msg), 4);
    } else {
      __message.error(localValue.$t("loginPage.serverError"), 3);
    }
  } finally {
    localValue.logging = false;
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
<style scoped>
/* 授权激活页布局：与登录页保持一致的品牌卡片风格，修复旧版浮动布局在小屏下的错位与裁切。 */
.view-auth-page {
  position: relative;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  overflow-x: hidden;
  background-image: var(--bgImage);
  background-position: center;
  background-repeat: no-repeat;
  background-size: cover;
}
.auth-shell {
  flex: 1 1 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 48px 24px 24px;
  box-sizing: border-box;
}
.auth-card {
  display: flex;
  width: min(1100px, 100%);
  min-height: 560px;
  overflow: hidden;
  border-radius: 18px;
  background: #fff;
  box-shadow: 0 18px 48px rgba(14, 25, 80, 0.18);
}
.auth-visual {
  position: relative;
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #2cc4bb;
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
}
.auth-visual::before {
  content: "";
  position: absolute;
  inset: -28px;
  background-image: inherit;
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
  filter: blur(22px) saturate(1.05);
  transform: scale(1.08);
  pointer-events: none;
}
.auth-visual-img {
  position: relative;
  z-index: 1;
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
  object-position: center;
}
.auth-panel {
  flex: 0 0 420px;
  width: 420px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 32px 40px;
  box-sizing: border-box;
  background: #fff;
}
.auth-panel-body {
  width: 100%;
}
.auth-logo {
  display: flex;
  justify-content: center;
  margin-bottom: 14px;
}
.auth-title {
  margin: 0 0 18px;
  text-align: center;
  color: #13c2c2;
  font-size: 26px;
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: 6px;
}
.auth-form {
  text-align: left;
}
.auth-form :deep(.ant-form-item) {
  margin-bottom: 14px;
}
.auth-form :deep(.ant-form-item-label) {
  padding: 0 0 6px;
  text-align: left;
}
.auth-form :deep(.ant-form-item-label > label) {
  height: auto;
  color: #374151;
  font-size: 13px;
  font-weight: 500;
}
.auth-alert {
  margin-bottom: 16px;
}
.auth-form :deep(.ant-input-affix-wrapper) {
  width: 100%;
  height: 46px;
  padding: 0 14px;
  display: flex;
  align-items: center;
  border-radius: 10px !important;
  border-color: #d9dde3;
  box-sizing: border-box;
  background: #fff;
  box-shadow: none;
}
.auth-form :deep(.ant-input-affix-wrapper .ant-input) {
  flex: 1 1 auto;
  min-width: 0;
  width: auto !important;
  height: auto !important;
  padding: 0 !important;
  border: none !important;
  background: transparent !important;
  box-shadow: none !important;
  font-size: 15px;
  line-height: 1.4;
}
.auth-form :deep(.ant-input-affix-wrapper:hover),
.auth-form :deep(.ant-input-affix-wrapper:focus),
.auth-form :deep(.ant-input-affix-wrapper-focused) {
  border-color: #13c2c2 !important;
  box-shadow: 0 0 0 2px rgba(19, 194, 194, 0.15) !important;
}
.auth-form :deep(.ant-input-affix-wrapper .ant-input-prefix) {
  position: static !important;
  top: auto !important;
  left: auto !important;
  transform: none !important;
  flex: 0 0 auto;
  display: inline-flex;
  align-items: center;
  margin: 0 10px 0 0;
  color: #13c2c2;
  line-height: 1;
}
.auth-prefix-icon {
  position: static !important;
  display: inline-flex;
  align-items: center;
  font-size: 18px;
  line-height: 1;
  color: #13c2c2;
}
.auth-form :deep(.auth-input--readonly) {
  background: #f7f9fb;
  border-color: #e6eaef;
}
.auth-form :deep(.auth-input--readonly .ant-input) {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace;
  font-size: 16px;
  letter-spacing: 1px;
  color: #1f2937;
  cursor: default;
}
.auth-form :deep(textarea.auth-textarea) {
  width: 100%;
  min-height: 112px !important;
  padding: 12px 14px !important;
  border-radius: 10px !important;
  border-color: #d9dde3;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace;
  font-size: 13.5px;
  line-height: 1.6;
  resize: vertical;
  box-sizing: border-box;
  background: #fff;
}
.auth-form :deep(textarea.auth-textarea:hover),
.auth-form :deep(textarea.auth-textarea:focus) {
  border-color: #13c2c2 !important;
  box-shadow: 0 0 0 2px rgba(19, 194, 194, 0.15) !important;
}
.auth-form :deep(textarea.auth-textarea::placeholder) {
  color: #b8c0cc;
  font-family: inherit;
}
.auth-submit-item {
  margin-bottom: 0 !important;
}
.auth-form :deep(.ant-btn-primary.auth-submit) {
  width: 100%;
  height: 46px;
  line-height: 46px;
  margin-top: 8px;
  padding: 0 16px;
  border: none;
  border-radius: 10px !important;
  background: linear-gradient(135deg, #1cc9c9 0%, #10a8a8 100%) !important;
  font-size: 16px;
  font-weight: 500;
  letter-spacing: 2px;
  box-shadow: 0 6px 14px rgba(19, 194, 194, 0.22);
  transition: background 0.2s ease, box-shadow 0.2s ease, transform 0.1s ease;
}
.auth-form :deep(.ant-btn-primary.auth-submit:hover),
.auth-form :deep(.ant-btn-primary.auth-submit:focus) {
  background: linear-gradient(135deg, #17bcbc 0%, #0d9b9b 100%) !important;
  box-shadow: 0 8px 18px rgba(19, 194, 194, 0.28);
}
.auth-form :deep(.ant-btn-primary.auth-submit:active) {
  background: linear-gradient(135deg, #12b0b0 0%, #0b8e8e 100%) !important;
  box-shadow: 0 3px 8px rgba(19, 194, 194, 0.22);
  transform: translateY(1px);
}
.auth-form :deep(.ant-btn-primary.auth-submit:disabled),
.auth-form :deep(.ant-btn-primary.auth-submit.ant-btn-loading) {
  background: #8ee0e0 !important;
  box-shadow: none;
  transform: none;
  color: #fff;
}
.auth-store-link {
  margin-top: 14px;
  text-align: center;
  font-size: 13px;
  line-height: 1.6;
}
.auth-store-link a {
  color: #13c2c2;
  text-decoration: none;
}
.auth-store-link a:hover {
  color: #0fb0b0;
  text-decoration: underline;
}
.auth-waves {
  flex: 0 0 auto;
  width: 100%;
  line-height: 0;
  pointer-events: none;
}
.auth-waves :deep(.waves) {
  display: block;
  width: 100%;
  height: 90px;
  min-height: 60px;
  max-height: 110px;
  margin: 0;
  overflow: hidden;
}
@media screen and (max-width: 1120px) {
  .auth-panel {
    flex: 0 0 380px;
    width: 380px;
    padding: 32px 26px;
  }
}
@media screen and (max-width: 900px) {
  .auth-card {
    width: min(460px, 100%);
    min-height: 0;
  }
  .auth-visual {
    display: none;
  }
  .auth-panel {
    flex: 1 1 100%;
    width: 100%;
    padding: 40px 32px;
  }
}
@media screen and (max-width: 520px) {
  .auth-shell {
    padding: 24px 14px 12px;
  }
  .auth-panel {
    padding: 30px 22px;
  }
  .auth-title {
    margin-bottom: 20px;
    font-size: 22px;
    letter-spacing: 4px;
  }
  .auth-waves :deep(.waves) {
    height: 56px;
    min-height: 40px;
  }
}
</style>

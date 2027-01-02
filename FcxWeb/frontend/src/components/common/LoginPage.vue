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
import { ref, computed, watch, provide, onMounted, onActivated, onBeforeUnmount, onUnmounted, onUpdated, onDeactivated, nextTick } from "vue";
import { useRoute, useRouter, onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat } from "@/composables/usePiniaCompat";
import { message, confirm, notification } from "@/utils/feedback";
import { eventBus } from "@/utils/event-bus";
import { createLegacyForm } from "@/composables/useForm";
import { mergeRecords } from "@/utils/common/collection";
import * as systemApi from "@/api/services/SystemApi";
import * as LicenseApi from "@/api/services/LicenseApi";
import type { DynamicValue } from "@/types/dynamic";
defineOptions({ name: "Login" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const __route = useRoute();
const __router = useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = createPiniaCompat();
const LocalLicenseInfo = ref<DynamicValue>(null);
const __form_ref_form = ref(null);
const form = createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, DynamicValue>;
const logging = ref(undefined);
const error = ref(undefined);
const storeUrl = LicenseApi.AUTH_STORE_URL;
const langList = computed(() => __vuex.state["setting"]["langList"]);
const isMobile = computed(() => __vuex.state["setting"]["isMobile"]);
const lang = computed(() => __vuex.state["setting"]["lang"]);
const systemName = computed(function () {
  return state.$store.state.setting.systemName;
});
const systemLogo = computed(function () {
  return String(state.$store.state.setting.SystemLogo || "");
});
const ProtectedID = computed(function () {
  return state.$store.state.setting.ProtectedID;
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
  const localValue = state;
  const values = await validateLicenseForm();
  if (!values) return;
  const rawCode = values.license !== undefined ? values.license : localValue.form.getFieldValue("license");
  const authCode = normalizeAuthCode(rawCode);
  if (!authCode) {
    message.warning(localValue.$t("loginPage.LicenseCodeEmpty"), 3);
    return;
  }
  if (!isSupportedAuthCode(authCode)) {
    message.warning(localValue.$t("loginPage.LicenseCodeFormatError"), 3);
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
      message.success(localValue.$t("loginPage.AuthSuccess"), 2);
      localValue.$router.push(buildAuthRedirect(__route));
    } else {
      message.error(resolveAuthErrorMessage(localValue.$t, data.code, data.msg), 4);
    }
  } catch (err) {
    const data: DynamicValue = err?.response?.data || {};
    if (data.code !== undefined || data.msg) {
      message.error(resolveAuthErrorMessage(localValue.$t, data.code, data.msg), 4);
    } else {
      message.error(localValue.$t("loginPage.serverError"), 3);
    }
  } finally {
    localValue.logging = false;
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
  get ProtectedID() {return ProtectedID.value;},
  get systemLoginBg() {return systemLoginBg.value;},
  get styleVar() {return styleVar.value;},
  setLang: setLang,
  setUser: setUser,
  setPermissions: setPermissions,
  setRoles: setRoles,
  onSubmit: onSubmit
};
const refsList: Record<string, DynamicValue> = {};
const refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && refsList[key]) {refsList[key].value = value;return true;}return false;} });
  const __i18nProxy: DynamicValue = { get locale() { return __locale.value; }, set locale(v: DynamicValue) { __locale.value = v; }, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
logging.value = false;
error.value = "";
onMounted(function () {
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
defineExpose(state);</script>
<style src="@/styles/components/loginpage.css"></style>
<style scoped src="@/styles/components/loginpage.scoped.css"></style>

<template>

<a-card class="view-about-system" :title="$t('SystemUpgrade.about')" :headStyle="{'font-size':'20px','font-weight':600}">
  <a-list item-layout="horizontal">
    <a-list-item>
      <a-list-item-meta :description="currentVersionDes">
        <template #title><a >
          {{ systemName }}</a></template>
          <template #avatar><a-avatar :src="systemLogo" :style="systemLogo ? 'background-color:transparent;border-radius:0;overflow:visible' : ''" >
          </a-avatar></template>
        </a-list-item-meta>
      </a-list-item>
    </a-list>
    <template v-if="IsAuthTimeLimit">
      <div class="u-margin-16px-0-padding-20px-background-fff5f5-border-radius-8px-border-1px-solid-ffccc7">
        <div class="u-display-flex-align-items-center">
          <AppIcon class="u-color-ff4d4f-font-size-20px-margin-right-10px" name="exclamation-circle">
          </AppIcon>
          <div>
            <h4 class="u-margin-0-0-8px-0-font-size-15px-font-weight-600-color-2d3748">
              {{ $t('SystemUpgrade.AuthExpiredTitle') }}</h4>
              <p class="u-margin-0-font-size-14px-color-e53e3e">
                {{ $t('SystemUpgrade.AuthExpiredDesc') }}</p>
              </div>
            </div>
          </div>
        </template>
        <template v-if="IsAuthLimit&amp;&amp;!IsAuthTimeLimit">
          <div class="u-margin-16px-0-padding-20px-background-f0f7ff-border-radius-8px-border-1px-solid-dee2e6">
            <div class="u-display-flex-align-items-center-margin-bottom-16px">
              <AppIcon class="u-color-40a9ff-font-size-20px-margin-right-10px" name="clock-circle">
              </AppIcon>
              <h4 class="u-margin-0-font-size-15px-font-weight-600-color-2d3748">
                {{ $t('SystemUpgrade.RemainingLicenseTime') }}</h4>
              </div>
              <div class="u-display-flex-gap-30px-align-items-center">
                <div class="u-text-align-center">
                  <p class="u-margin-0-font-size-32px-font-weight-700-color-1890ff">
                    {{ licenseRemainDays }}</p>
                    <p class="u-margin-0-font-size-14px-color-718096">
                      {{ $t('SystemUpgrade.Days') }}</p>
                    </div>
                    <span class="u-font-size-24px-color-cbd5e0">
                      :</span>
                      <div class="u-text-align-center">
                        <p class="u-margin-0-font-size-32px-font-weight-700-color-1890ff">
                          {{ licenseRemainHours }}</p>
                          <p class="u-margin-0-font-size-14px-color-718096">
                            {{ $t('SystemUpgrade.Hours') }}</p>
                          </div>
                          <span class="u-font-size-24px-color-cbd5e0">
                            :</span>
                            <div class="u-text-align-center">
                              <p class="u-margin-0-font-size-32px-font-weight-700-color-1890ff">
                                {{ licenseRemainMinutes }}</p>
                                <p class="u-margin-0-font-size-14px-color-718096">
                                  {{ $t('SystemUpgrade.Minutes') }}</p>
                                </div>
                              </div>
                            </div>
                          </template>
                          <a-spin :spinning="messageShowLoad">
                            <a-card>
                              <template v-if="remoteVersion==systemVersion">
                                <p class="u-font-size-14px-line-height-20px-font-weight-600">
                                  {{ $t('SystemUpgrade.LastVersion') }}</p>
                                </template>
                                <template v-else>
                                  <p>
                                    <a-button type="dashed" @click="BeginUpgrade">
                                      {{ RemoteVersionDes }}</a-button>
                                    </p>
                                  </template>
                                  <template v-if="remoteVersion!=systemVersion">
                                    <div class="u-white-space-prenegwrap">
                                      {{ remoteVersionLog }}</div>
                                    </template>
                                    <p class="u-margin-top-20px">
                                      <a-button class="u-margin-right-10px" type="primary" icon="check" @click="OnlineUpgrade">
                                        {{ $t('SystemUpgrade.OnlineCheck') }}</a-button>
                                        <a-upload name="file" :multiple="false" :action="localUpgradeUrl" :showUploadList="false" :beforeUpload="beforeUpload" @change="localUpgradeCharge">
                                          <a-button type="default">
                                            <AppIcon name="upload">
                                            </AppIcon>
                                            {{ $t('SystemUpgrade.localUpgrade') }}</a-button>
                                          </a-upload>
                                        </p>
                                      </a-card>
                                    </a-spin>
                                  </a-card>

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
import * as routes from "@/constants/Routes";
import { fireUpgradeAlert } from "@/utils/modules/UpgradeAlert";
import type { DynamicValue } from "@/types/dynamic";
import { isSuccessCode } from "@/utils/response";
defineOptions({ name: "AboutSystem" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const __route = useRoute();
const __router = useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = createPiniaCompat();
const currentVersionDes = ref(undefined);
const RemoteVersionDes = ref(undefined);
const remoteVersion = ref(undefined);
const localUpgradeUrl = ref(undefined);
const remoteDate = ref(undefined);
const remoteVersionLog = ref(undefined);
const remoteIsBete = ref(undefined);
const messageShowLoad = ref(undefined);
const licenseRemainDays = ref(undefined);
const licenseRemainHours = ref(undefined);
const licenseRemainMinutes = ref(undefined);
const licenseStatus = ref(undefined);
const IsAuthLimit = ref(undefined);
const IsAuthTimeLimit = ref(undefined);
const isMobile = computed(() => __vuex.state["setting"]["isMobile"]);
const theme = computed(() => __vuex.state["setting"]["theme"]);
const layout = computed(() => __vuex.state["setting"]["layout"]);
const footerLinks = computed(() => __vuex.state["setting"]["footerLinks"]);
const systemName = computed(() => __vuex.state["setting"]["systemName"]);
const copyright = computed(() => __vuex.state["setting"]["copyright"]);
const fixedHeader = computed(() => __vuex.state["setting"]["fixedHeader"]);
const fixedSideBar = computed(() => __vuex.state["setting"]["fixedSideBar"]);
const fixedTabs = computed(() => __vuex.state["setting"]["fixedTabs"]);
const versionDate = computed(() => __vuex.state["setting"]["versionDate"]);
const versionBete = computed(() => __vuex.state["setting"]["versionBete"]);
const systemVersion = computed(() => __vuex.state["setting"]["systemVersion"]);
const systemLogo = computed(function () {
  return state.$store.state.setting.SystemLogo;
});
function beforeUpload() {
  message.loading({
    content: state.$t("dataModel.opcuaModel.ImportNodeIDLoading"),
    duration: 0
  });
}
function BeginUpgrade() {
  confirm({
    title: state.$t("SystemUpgrade.UpgradeConfirm"),
    content: state.$t("SystemUpgrade.UpgradeContent"),
    okText: state.$t("SystemUpgrade.ConfirmUpgrade"),
    cancelText: state.$t("SystemUpgrade.ConfirmCancel"),
    onOk: function () {
      message.loading(state.$t("SystemUpgrade.BeginUpgradeLoading"), 0);
      systemApi.beginUpgrade().then(function (response?: DynamicValue) {
        message.destroy();
        isSuccessCode(response.data.code) ? (state.remoteVersion = response.data.Result.currentVersion, state.remoteIsBete = response.data.Result.IsBete, state.remoteDate = response.data.Result.versionData, state.remoteVersionLog = response.data.Result.currentVersionDescribeCH, state.RemoteVersionDes = state.$t("SystemUpgrade.RemoteVersion") + ":" + state.remoteVersion + "  (" + (state.remoteIsBete ? state.$t("SystemUpgrade.BeteVersion") : state.$t("SystemUpgrade.RCVersion")) + ")    " + state.$t("SystemUpgrade.VersionDate") + ":" + state.remoteDate + "    (x64)") : response.data.code == 4006 ? message.error(state.$t("SystemUpgrade.OnlineCheckNoAuth")) : message.error(state.$t("SystemUpgrade.OnlineCheckError"));
        setTimeout(function () {
          message.destroy();
        }, 5000);
        state.messageShowLoad = false;
      }).catch(function (fieldValue?: DynamicValue) {
        state.messageShowLoad = false;
        message.success(state.$t("SystemUpgrade.BeginUpgradeLoading"));
        setTimeout(function () {
          location.reload();
        }, 10000);
      });
    }
  });
}
function OnlineUpgrade() {
    var debugEnableRecord: Record<string, DynamicValue> = {
      DebugEnable: state.DebugEnable
    };
  state.messageShowLoad = true;
  systemApi.onlineCheckUpgrade(debugEnableRecord).then(function (response) {
    isSuccessCode(response.data.code) ? (state.remoteVersion = response.data.Result.currentVersion, state.remoteIsBete = response.data.Result.IsBete, state.remoteDate = response.data.Result.versionData, state.remoteVersionLog = response.data.Result.currentVersionDescribeCH, state.RemoteVersionDes = state.$t("SystemUpgrade.RemoteVersion") + ":" + state.remoteVersion + " (" + (state.remoteIsBete ? state.$t("SystemUpgrade.BeteVersion") : state.$t("SystemUpgrade.RCVersion")) + ") " + state.$t("SystemUpgrade.VersionDate") + ":" + state.remoteDate + " (x64)", state.remoteVersion != state.systemVersion && fireUpgradeAlert({
      title: state.$t("SystemUpgrade.HaveNewVersion"),
      text: state.RemoteVersionDes,
      html: "<div style=\"white-space: pre-wrap;text-align:left\" >" + state.RemoteVersionDes + "\n\n" + state.$t("SystemUpgrade.UpgradeLogger") + "\n" + state.remoteVersionLog + "</div>",
      icon: "success",
      showCancelButton: true,
      cancelButtonText: state.$t("SystemUpgrade.ConfirmCancel"),
      confirmButtonText: state.$t("SystemUpgrade.BeginUpgrade"),
      preConfirm: function () {
        state.BeginUpgrade();
      }
    })) : (state.remoteVersion = state.systemVersion, message.error(state.$t("SystemUpgrade.OnlineCheckError")));
    state.messageShowLoad = false;
  }).catch(function (itemValue?: DynamicValue) {
    state.messageShowLoad = false;
    if (!state.remoteVersion) state.remoteVersion = state.systemVersion;
    message.error(state.$t("loginPage.serverError"), 3);
  });
}
function localUpgradeCharge(fileValue) {
  if (state.dataSource = [], state.messageShowLoad = true, "done" === fileValue.file.status) {
    var responseValue = fileValue.file.response;
    message.destroy();
    responseValue.Code == 0 ? (message.success("".concat(fileValue.file.name, " ") + state.$t("SystemUpgrade.BeginUpgradeLoading")), state.OnlineUpgrade()) : -2 == responseValue.Code ? message.error("".concat(fileValue.file.name, " ") + state.$t("SystemUpgrade.UpgradeFileError")) : message.error("".concat(fileValue.file.name, " ") + state.$t("SystemUpgrade.UpgradeFileSaveError"));
  } else {
    if ("uploading" === fileValue.file.status) {} else "error" === fileValue.file.status && (message.loading(state.$t("SystemUpgrade.BeginUpgradeLoading"), 0), setTimeout(function () {
      location.reload();
    }, 10000));
  }
  state.messageShowLoad = false;
}
function GetSystemParams() {
  systemApi.getSystemParams().then(function (response) {
    state.licenseRemainDays = response.data.list.AuthRemainingTimeDays;
    state.licenseRemainHours = response.data.list.AuthRemainingTimeHours;
    state.licenseRemainMinutes = response.data.list.AuthRemainingTimeMinutes;
    state.IsAuthLimit = response.data.list.IsAuthLimit;
    state.IsAuthTimeLimit = response.data.list.IsAuthTimeLimit;
  }).catch(function (fieldValue) {});
}
const state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => createLegacyForm() }; }, 
  get currentVersionDes() {return currentVersionDes.value;},
  set currentVersionDes(v: DynamicValue) {currentVersionDes.value = v;},
  get RemoteVersionDes() {return RemoteVersionDes.value;},
  set RemoteVersionDes(v: DynamicValue) {RemoteVersionDes.value = v;},
  get remoteVersion() {return remoteVersion.value;},
  set remoteVersion(v: DynamicValue) {remoteVersion.value = v;},
  get localUpgradeUrl() {return localUpgradeUrl.value;},
  set localUpgradeUrl(v: DynamicValue) {localUpgradeUrl.value = v;},
  get remoteDate() {return remoteDate.value;},
  set remoteDate(v: DynamicValue) {remoteDate.value = v;},
  get remoteVersionLog() {return remoteVersionLog.value;},
  set remoteVersionLog(v: DynamicValue) {remoteVersionLog.value = v;},
  get remoteIsBete() {return remoteIsBete.value;},
  set remoteIsBete(v: DynamicValue) {remoteIsBete.value = v;},
  get messageShowLoad() {return messageShowLoad.value;},
  set messageShowLoad(v: DynamicValue) {messageShowLoad.value = v;},
  get licenseRemainDays() {return licenseRemainDays.value;},
  set licenseRemainDays(v: DynamicValue) {licenseRemainDays.value = v;},
  get licenseRemainHours() {return licenseRemainHours.value;},
  set licenseRemainHours(v: DynamicValue) {licenseRemainHours.value = v;},
  get licenseRemainMinutes() {return licenseRemainMinutes.value;},
  set licenseRemainMinutes(v: DynamicValue) {licenseRemainMinutes.value = v;},
  get licenseStatus() {return licenseStatus.value;},
  set licenseStatus(v: DynamicValue) {licenseStatus.value = v;},
  get IsAuthLimit() {return IsAuthLimit.value;},
  set IsAuthLimit(v: DynamicValue) {IsAuthLimit.value = v;},
  get IsAuthTimeLimit() {return IsAuthTimeLimit.value;},
  set IsAuthTimeLimit(v: DynamicValue) {IsAuthTimeLimit.value = v;},
  get isMobile() {return isMobile.value;},
  get theme() {return theme.value;},
  get layout() {return layout.value;},
  get footerLinks() {return footerLinks.value;},
  get systemName() {return systemName.value;},
  get copyright() {return copyright.value;},
  get fixedHeader() {return fixedHeader.value;},
  get fixedSideBar() {return fixedSideBar.value;},
  get fixedTabs() {return fixedTabs.value;},
  get versionDate() {return versionDate.value;},
  get versionBete() {return versionBete.value;},
  get systemVersion() {return systemVersion.value;},
  get systemLogo() {return systemLogo.value;},
  beforeUpload: beforeUpload,
  BeginUpgrade: BeginUpgrade,
  OnlineUpgrade: OnlineUpgrade,
  localUpgradeCharge: localUpgradeCharge,
  GetSystemParams: GetSystemParams
};
const refsList: Record<string, DynamicValue> = {};
const refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && refsList[key]) {refsList[key].value = value;return true;}return false;} });
  const __i18nProxy: DynamicValue = { get locale() { return __locale.value; }, set locale(v: DynamicValue) { __locale.value = v; }, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
currentVersionDes.value = "";
RemoteVersionDes.value = "";
remoteVersion.value = "";
localUpgradeUrl.value = routes.LOCALUPGRADE;
remoteDate.value = "";
remoteVersionLog.value = "";
remoteIsBete.value = false;
messageShowLoad.value = false;
licenseRemainDays.value = 0;
licenseRemainHours.value = 0;
licenseRemainMinutes.value = 0;
licenseStatus.value = "";
IsAuthLimit.value = false;
IsAuthTimeLimit.value = false;
(() => {
  state.currentVersionDes = state.$t("SystemUpgrade.Version") + ":" + state.systemVersion + "  (" + (state.versionBete ? state.$t("SystemUpgrade.BeteVersion") : state.$t("SystemUpgrade.RCVersion")) + ")    " + state.$t("SystemUpgrade.VersionDate") + ":" + state.versionDate + "    (x64)";
  state.OnlineUpgrade();
  state.GetSystemParams();
})();
defineExpose(state);</script>
<style src="@/styles/views/auth/SystemAuth.css"></style>

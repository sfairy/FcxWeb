<template>

<a-card :title="$t('SystemUpgrade.about')" :headStyle="{'font-size':'20px','font-weight':600}">
  <a-list item-layout="horizontal">
    <a-list-item>
      <a-list-item-meta :description="currentVersionDes">
        <template #title><a >
          {{ systemName }}</a></template>
          <template #avatar><a-avatar :src="systemLogo" >
          </a-avatar></template>
        </a-list-item-meta>
      </a-list-item>
    </a-list>
    <template v-if="IsAuthTimeLimit">
      <div style="margin: 16px 0; padding: 20px; background: #fff5f5; border-radius: 8px; border: 1px solid #ffccc7">
        <div style="display: flex; align-items: center">
          <AppIcon style="color: #ff4d4f; font-size: 20px; margin-right: 10px" name="exclamation-circle">
          </AppIcon>
          <div>
            <h4 style="margin: 0 0 8px 0; font-size: 15px; font-weight: 600; color: #2d3748">
              {{ $t('SystemUpgrade.AuthExpiredTitle') }}</h4>
              <p style="margin: 0; font-size: 14px; color: #e53e3e">
                {{ $t('SystemUpgrade.AuthExpiredDesc') }}</p>
              </div>
            </div>
          </div>
        </template>
        <template v-if="IsAuthLimit&amp;&amp;!IsAuthTimeLimit">
          <div style="margin: 16px 0; padding: 20px; background: #f0f7ff; border-radius: 8px; border: 1px solid #dee2e6">
            <div style="display: flex; align-items: center; margin-bottom: 16px">
              <AppIcon style="color: #40a9ff; font-size: 20px; margin-right: 10px" name="clock-circle">
              </AppIcon>
              <h4 style="margin: 0; font-size: 15px; font-weight: 600; color: #2d3748">
                {{ $t('SystemUpgrade.RemainingLicenseTime') }}</h4>
              </div>
              <div style="display: flex; gap: 30px; align-items: center">
                <div style="text-align: center">
                  <p style="margin: 0; font-size: 32px; font-weight: 700; color: #1890ff">
                    {{ licenseRemainDays }}</p>
                    <p style="margin: 0; font-size: 14px; color: #718096">
                      {{ $t('SystemUpgrade.Days') }}</p>
                    </div>
                    <span style="font-size: 24px; color: #cbd5e0">
                      :</span>
                      <div style="text-align: center">
                        <p style="margin: 0; font-size: 32px; font-weight: 700; color: #1890ff">
                          {{ licenseRemainHours }}</p>
                          <p style="margin: 0; font-size: 14px; color: #718096">
                            {{ $t('SystemUpgrade.Hours') }}</p>
                          </div>
                          <span style="font-size: 24px; color: #cbd5e0">
                            :</span>
                            <div style="text-align: center">
                              <p style="margin: 0; font-size: 32px; font-weight: 700; color: #1890ff">
                                {{ licenseRemainMinutes }}</p>
                                <p style="margin: 0; font-size: 14px; color: #718096">
                                  {{ $t('SystemUpgrade.Minutes') }}</p>
                                </div>
                              </div>
                            </div>
                          </template>
                          <a-spin :spinning="messageShowLoad">
                            <a-card>
                              <template v-if="remoteVersion==systemVersion">
                                <p style="font-size: 14px; line-height: 20px; font-weight: 600">
                                  {{ $t('SystemUpgrade.LastVersion') }}</p>
                                </template>
                                <template v-else>
                                  <p>
                                    <a-button type="dashed" @click="BeginUpgrade">
                                      {{ RemoteVersionDes }}</a-button>
                                    </p>
                                  </template>
                                  <template v-if="remoteVersion!=systemVersion">
                                    <div style="white-space: pre-wrap">
                                      {{ remoteVersionLog }}</div>
                                    </template>
                                    <p style="margin-top: 20px">
                                      <a-button style="margin-right: 10px" type="primary" icon="check" @click="OnlineUpgrade">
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
import { ref as __ref, computed as __computed, watch as __watch, provide as __provide, onMounted as __onMounted, onActivated as __onActivated, onBeforeUnmount as __onBeforeUnmount, onUnmounted as __onUnmounted, onUpdated as __onUpdated, onDeactivated as __onDeactivated, nextTick as __nextTick } from "vue";
import { useRoute as __useRoute, useRouter as __useRouter, onBeforeRouteLeave as __onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat as __createPiniaCompat } from "@/composables/usePiniaCompat";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { eventBus as __eventBus } from "@/utils/event-bus";
import { createLegacyForm as __createLegacyForm } from "@/composables/useForm";
import { mergeRecords } from "@/utils/common/collection";
import * as systemApi from "@/api/services/SystemApi";
import * as routes from "@/constants/Routes";
import { fireUpgradeAlert } from "@/utils/modules/UpgradeAlert";
import type { DynamicValue } from "@/types/dynamic";
defineOptions({ name: "SystemParams" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createPiniaCompat();
const currentVersionDes = __ref(undefined);
const RemoteVersionDes = __ref(undefined);
const remoteVersion = __ref(undefined);
const localUpgradeUrl = __ref(undefined);
const remoteDate = __ref(undefined);
const remoteVersionLog = __ref(undefined);
const remoteIsBete = __ref(undefined);
const messageShowLoad = __ref(undefined);
const licenseRemainDays = __ref(undefined);
const licenseRemainHours = __ref(undefined);
const licenseRemainMinutes = __ref(undefined);
const licenseStatus = __ref(undefined);
const IsAuthLimit = __ref(undefined);
const IsAuthTimeLimit = __ref(undefined);
const isMobile = __computed(() => __vuex.state["setting"]["isMobile"]);
const theme = __computed(() => __vuex.state["setting"]["theme"]);
const layout = __computed(() => __vuex.state["setting"]["layout"]);
const footerLinks = __computed(() => __vuex.state["setting"]["footerLinks"]);
const systemName = __computed(() => __vuex.state["setting"]["systemName"]);
const copyright = __computed(() => __vuex.state["setting"]["copyright"]);
const fixedHeader = __computed(() => __vuex.state["setting"]["fixedHeader"]);
const fixedSideBar = __computed(() => __vuex.state["setting"]["fixedSideBar"]);
const fixedTabs = __computed(() => __vuex.state["setting"]["fixedTabs"]);
const versionDate = __computed(() => __vuex.state["setting"]["versionDate"]);
const versionBete = __computed(() => __vuex.state["setting"]["versionBete"]);
const systemVersion = __computed(() => __vuex.state["setting"]["systemVersion"]);
const systemLogo = __computed(function () {
  return sfcVm.$store.state.setting.SystemLogo;
});
function beforeUpload() {
  __message.loading({
    content: sfcVm.$t("dataModel.opcuaModel.ImportNodeIDLoading"),
    duration: 0
  });
}
function BeginUpgrade() {
  var componentInstance = sfcVm;
  __confirm({
    title: sfcVm.$t("SystemUpgrade.UpgradeConfirm"),
    content: sfcVm.$t("SystemUpgrade.UpgradeContent"),
    okText: sfcVm.$t("SystemUpgrade.ConfirmUpgrade"),
    cancelText: sfcVm.$t("SystemUpgrade.ConfirmCancel"),
    onOk: function () {
      __message.loading(componentInstance.$t("SystemUpgrade.BeginUpgradeLoading"), 0);
      systemApi.beginUpgrade().then(function (response?: DynamicValue) {
        __message.destroy();
        response.data.code == 0 ? (componentInstance.remoteVersion = response.data.Result.currentVersion, componentInstance.remoteIsBete = response.data.Result.IsBete, componentInstance.remoteDate = response.data.Result.versionData, componentInstance.remoteVersionLog = response.data.Result.currentVersionDescribeCH, componentInstance.RemoteVersionDes = componentInstance.$t("SystemUpgrade.RemoteVersion") + ":" + componentInstance.remoteVersion + "  (" + (componentInstance.remoteIsBete ? componentInstance.$t("SystemUpgrade.BeteVersion") : componentInstance.$t("SystemUpgrade.RCVersion")) + ")    " + componentInstance.$t("SystemUpgrade.VersionDate") + ":" + componentInstance.remoteDate + "    (x64)") : response.data.code == 4006 ? __message.error(componentInstance.$t("SystemUpgrade.OnlineCheckNoAuth")) : __message.error(componentInstance.$t("SystemUpgrade.OnlineCheckError"));
        setTimeout(function () {
          __message.destroy();
        }, 5000);
        componentInstance.messageShowLoad = false;
      }).catch(function (fieldValue?: DynamicValue) {
        componentInstance.messageShowLoad = false;
        __message.success(componentInstance.$t("SystemUpgrade.BeginUpgradeLoading"));
        setTimeout(function () {
          location.reload();
        }, 10000);
      });
    }
  });
}
function OnlineUpgrade() {
  var componentInstanceSecondary = sfcVm,
    debugEnableRecord: Record<string, DynamicValue> = {
      DebugEnable: sfcVm.DebugEnable
    };
  sfcVm.messageShowLoad = true;
  systemApi.onlineCheckUpgrade(debugEnableRecord).then(function (responseSecondary?: DynamicValue) {
    responseSecondary.data.code == 0 ? (componentInstanceSecondary.remoteVersion = responseSecondary.data.Result.currentVersion, componentInstanceSecondary.remoteIsBete = responseSecondary.data.Result.IsBete, componentInstanceSecondary.remoteDate = responseSecondary.data.Result.versionData, componentInstanceSecondary.remoteVersionLog = responseSecondary.data.Result.currentVersionDescribeCH, componentInstanceSecondary.RemoteVersionDes = componentInstanceSecondary.$t("SystemUpgrade.RemoteVersion") + ":" + componentInstanceSecondary.remoteVersion + " (" + (componentInstanceSecondary.remoteIsBete ? componentInstanceSecondary.$t("SystemUpgrade.BeteVersion") : componentInstanceSecondary.$t("SystemUpgrade.RCVersion")) + ") " + componentInstanceSecondary.$t("SystemUpgrade.VersionDate") + ":" + componentInstanceSecondary.remoteDate + " (x64)", componentInstanceSecondary.remoteVersion != componentInstanceSecondary.systemVersion && fireUpgradeAlert({
      title: componentInstanceSecondary.$t("SystemUpgrade.HaveNewVersion"),
      text: componentInstanceSecondary.RemoteVersionDes,
      html: "<div style=\"white-space: pre-wrap;text-align:left\" >" + componentInstanceSecondary.RemoteVersionDes + "\n\n" + componentInstanceSecondary.$t("SystemUpgrade.UpgradeLogger") + "\n" + componentInstanceSecondary.remoteVersionLog + "</div>",
      icon: "success",
      showCancelButton: true,
      cancelButtonText: componentInstanceSecondary.$t("SystemUpgrade.ConfirmCancel"),
      confirmButtonText: componentInstanceSecondary.$t("SystemUpgrade.BeginUpgrade"),
      preConfirm: function () {
        componentInstanceSecondary.BeginUpgrade();
      }
    })) : (componentInstanceSecondary.remoteVersion = componentInstanceSecondary.systemVersion, __message.error(componentInstanceSecondary.$t("SystemUpgrade.OnlineCheckError")));
    componentInstanceSecondary.messageShowLoad = false;
  }).catch(function (itemValue?: DynamicValue) {
    componentInstanceSecondary.messageShowLoad = false;
    if (!componentInstanceSecondary.remoteVersion) componentInstanceSecondary.remoteVersion = componentInstanceSecondary.systemVersion;
    __message.error(componentInstanceSecondary.$t("loginPage.serverError"), 3);
  });
}
function localUpgradeCharge(fileValue) {
  if (sfcVm.dataSource = [], sfcVm.messageShowLoad = true, "done" === fileValue.file.status) {
    var responseValue = fileValue.file.response;
    __message.destroy();
    responseValue.Code == 0 ? (__message.success("".concat(fileValue.file.name, " ") + sfcVm.$t("SystemUpgrade.BeginUpgradeLoading")), sfcVm.OnlineUpgrade()) : -2 == responseValue.Code ? __message.error("".concat(fileValue.file.name, " ") + sfcVm.$t("SystemUpgrade.UpgradeFileError")) : __message.error("".concat(fileValue.file.name, " ") + sfcVm.$t("SystemUpgrade.UpgradeFileSaveError"));
  } else {
    if ("uploading" === fileValue.file.status) {} else "error" === fileValue.file.status && (__message.loading(sfcVm.$t("SystemUpgrade.BeginUpgradeLoading"), 0), setTimeout(function () {
      location.reload();
    }, 10000));
  }
  sfcVm.messageShowLoad = false;
}
function GetSystemParams() {
  var componentInstanceTertiary = sfcVm;
  systemApi.getSystemParams().then(function (responseTertiary?: DynamicValue) {
    componentInstanceTertiary.licenseRemainDays = responseTertiary.data.list.AuthRemainingTimeDays;
    componentInstanceTertiary.licenseRemainHours = responseTertiary.data.list.AuthRemainingTimeHours;
    componentInstanceTertiary.licenseRemainMinutes = responseTertiary.data.list.AuthRemainingTimeMinutes;
    componentInstanceTertiary.IsAuthLimit = responseTertiary.data.list.IsAuthLimit;
    componentInstanceTertiary.IsAuthTimeLimit = responseTertiary.data.list.IsAuthTimeLimit;
  }).catch(function (currentValue?: DynamicValue) {});
}
const __state: Record<string, DynamicValue> = {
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
const __refsList: Record<string, DynamicValue> = {};
const __refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = __refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && __refsList[key]) {__refsList[key].value = value;return true;}return false;} });
const __i18nProxy: DynamicValue = { get locale() {return __locale.value;}, set locale(v: DynamicValue) {__locale.value = v;}, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
const sfcVm: DynamicValue = new Proxy(__state, {
  get(target, key) {
    if (typeof key !== "string") return undefined;
    if (key in target) return target[key];
    if (key === "$route") return __route;
    if (key === "$router") return __router;
    if (key === "$store") return __vuex.store;
    if (key === "$refs") return __refs;
    if (key === "$t") return __t;
    if (key === "$te") return __te;
    if (key === "$tc") return __t;
    if (key === "$i18n") return __i18nProxy;
    if (key === "$EventBus") return __eventBus;
    if (key === "$emit") return __emitDecl;
    if (key === "$form") return { createForm: () => __createLegacyForm() };
    return undefined;
  },
  set(target, key, value) {
    if (typeof key === "string") {
      const desc = Object.getOwnPropertyDescriptor(target, key);
      if (desc && desc.set) {(target as DynamicValue)[key] = value;return true;}
      if (!(key in target)) {target[key] = value;return true;}
    }
    return true;
  }
});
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
  sfcVm.currentVersionDes = sfcVm.$t("SystemUpgrade.Version") + ":" + sfcVm.systemVersion + "  (" + (sfcVm.versionBete ? sfcVm.$t("SystemUpgrade.BeteVersion") : sfcVm.$t("SystemUpgrade.RCVersion")) + ")    " + sfcVm.$t("SystemUpgrade.VersionDate") + ":" + sfcVm.versionDate + "    (x64)";
  sfcVm.OnlineUpgrade();
  sfcVm.GetSystemParams();
})();
defineExpose(sfcVm);</script>
<style src="@/styles/views/auth/SystemAuth.css"></style>

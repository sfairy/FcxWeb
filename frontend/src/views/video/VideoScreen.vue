<template>

<div :id="elementId" ref="__ref_videoDiv">
  <a-layout>
    <template v-if="!(fullScreen)">
      <a-card>
        <a-radio-group default-value="horizontal" @change="chargeVideoShow">
          <a-radio-button value="single">
            {{ $t('VideoManager.single') }}</a-radio-button>
            <a-radio-button value="four">
              {{ $t('VideoManager.four') }}</a-radio-button>
              <a-radio-button value="nine">
                {{ $t('VideoManager.nine') }}</a-radio-button>
                <a-radio-button value="sixth">
                  {{ $t('VideoManager.sixth') }}</a-radio-button>
                  <a-radio-button value="full" @click="toggleScreen">
                    <AppIcon class="action" :name="fullScreen?'fullscreen-exit':'fullscreen'">
                    </AppIcon>
                    <template v-if="fullScreen">
                      <span>
                        {{ $t('VideoManager.ExitFull') }}</span>
                      </template>
                      <template v-if="!(fullScreen)">
                        <span>
                          {{ $t('VideoManager.full') }}</span>
                        </template>
                      </a-radio-button>
                    </a-radio-group>
                  </a-card>
                </template>
                <a-layout-content style="margin: 0 0px">
                  <a-card style="padding: 0px" id="viewCard">
                    <a-list :grid="gridShow" :data-source="videoPlayerList">
                      <template #renderItem="slotScope, slotData">
                        <a-list-item>
                          <a-card class="video-cell-card" :style="videoStyle">
                            <LivePlayer :custom-buttons="$t('VideoManager.Intercom')" :video-url="slotScope.url" :video-title="slotScope.Name" :alt="VideoTitle+$t('configComponent.video.VideoOfflineTips')" aspect="fullscreen" fluent="" autoplay="" live="" stretch="" :key="slotData+'-'+(slotScope.url||'empty')">
                              <template v-if="slotScope.uuid&amp;&amp;slotScope.analysisWidth&amp;&amp;slotScope.analysisHeight">
                                <svg class="detection-overlay" :viewBox="'0 0 '+slotScope.analysisWidth+' '+slotScope.analysisHeight" preserveAspectRatio="none" aria-hidden="true">
                                  <template :key="item.modelName+'-'+item.classId+'-'+index" v-for="(item, index) in slotScope.detections">
                                    <g >
                                      <rect class="detection-box" :x="item.x1" :y="item.y1" :width="Math.max(0,item.x2-item.x1)" :height="Math.max(0,item.y2-item.y1)">
                                      </rect>
                                      <text class="detection-label" :x="item.x1" :y="Math.max(14,item.y1-4)">
                                        {{ detectionLabel(item) }}</text>
                                      </g>
                                    </template>
                                  </svg>
                                </template>
                              </LivePlayer>
                              <div class="video-close" style="display: none">
                                {{ $t('VideoManager.Close') }}</div>
                                <div class="video-close channel-selector" @click="showSystemVideoModel(slotData)">
                                  {{ $t('VideoManager.SelectChannel') }}</div>
                                </a-card>
                              </a-list-item>
                            </template>
                          </a-list>
                        </a-card>
                      </a-layout-content>
                      <system-video-model :networkVideo="videoComponentData" ref="__ref_systemVideoModel" @onSelectVideo="onSelectVideo">
                      </system-video-model>
                    </a-layout>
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
import { interopDefault } from "@/utils/Runtime";
import { mergeRecords } from "@/utils/common/collection";
import * as easyPlayer from "@/components/video/EasyPlayer";
import IndexComponent from "@/views/device/Gb28181Device.vue";
import * as webrtcStreamUtils from "@/utils/modules/WebrtcStreamUtils";
import type { DynamicValue } from "@/types/dynamic";
import { setProperty as __setProperty, deleteProperty as __deleteProperty } from "@/utils/common/collection";
defineOptions({ name: "VideoManager" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const computedValue = interopDefault(easyPlayer);
const LivePlayer = computedValue.EasyPlayer;
const systemVideoModel = IndexComponent;
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createPiniaCompat();
const __ref_videoDiv = __ref(null);
const __ref_systemVideoModel = __ref(null);
const elementId = __ref(undefined);
const fullScreen = __ref(undefined);
const windowWidth = __ref(undefined);
const windowHeight = __ref(undefined);
const videoComponentData = __ref(undefined);
const gridShow = __ref(undefined);
const VideoTitle = __ref(undefined);
const selectIndex = __ref(undefined);
const videoStyle = __ref(undefined);
const videoType = __ref(undefined);
const video_url = __ref(undefined);
const temp_video_url = __ref(undefined);
const messageShowLoad = __ref(undefined);
const width = __ref(undefined);
const height = __ref(undefined);
const videoPlayerList = __ref(undefined);
const detectionTimers = __ref(undefined);
const base = __ref(undefined);
const videoServer = __computed(() => __vuex.state["setting"]["videoServer"]);
function toggleScreen() {
  sfcVm.fullScreen ? sfcVm.outFullScreen() : sfcVm.inFullScreen();
}
function inFullScreen() {
  var videoDivValue = sfcVm.$refs.videoDiv;
  return videoDivValue.classList.add("beauty-scroll"), videoDivValue.requestFullscreen ? (videoDivValue.requestFullscreen(), true) : videoDivValue.webkitRequestFullScreen ? (videoDivValue.webkitRequestFullScreen(), true) : videoDivValue.mozRequestFullScreen ? (videoDivValue.mozRequestFullScreen(), true) : videoDivValue.msRequestFullscreen ? (videoDivValue.msRequestFullscreen(), true) : (__message.warn(sfcVm.$t("VideoManager.BrowserFullScreenUnsupported")), false);
}
function outFullScreen() {
  document.exitFullscreen ? document.exitFullscreen() : document.webkitCancelFullScreen ? document.webkitCancelFullScreen() : document.mozCancelFullScreen ? document.mozCancelFullScreen() : (document as DynamicValue).msExitFullscreen && (document as DynamicValue).msExitFullscreen();
  sfcVm.$refs.videoDiv.classList.remove("beauty-scroll");
}
function addListener() {
  document.addEventListener("fullscreenchange", sfcVm.fullScreenListener);
  document.addEventListener("webkitfullscreenchange", sfcVm.fullScreenListener);
  document.addEventListener("mozfullscreenchange", sfcVm.fullScreenListener);
  document.addEventListener("msfullscreenchange", sfcVm.fullScreenListener);
}
function removeListener() {
  document.removeEventListener("fullscreenchange", sfcVm.fullScreenListener);
  document.removeEventListener("webkitfullscreenchange", sfcVm.fullScreenListener);
  document.removeEventListener("mozfullscreenchange", sfcVm.fullScreenListener);
  document.removeEventListener("msfullscreenchange", sfcVm.fullScreenListener);
}
function fullScreenListener(event) {
  event.target.id === sfcVm.elementId && (sfcVm.fullScreen = !sfcVm.fullScreen);
}
function showSystemVideoModel(fieldValue) {
  sfcVm.$refs.systemVideoModel.showModal();
  sfcVm.selectIndex = fieldValue;
}
function chargeVideoShow(eventInfo) {
  "single" == eventInfo.target.value ? (sfcVm.gridShow.column = 1, sfcVm.videoStyle.height = sfcVm.windowHeight / 1 + "px", sfcVm.getSystemVideoList(1)) : "four" == eventInfo.target.value ? (sfcVm.gridShow.column = 2, sfcVm.videoStyle.height = sfcVm.windowHeight / 2 + "px", sfcVm.getSystemVideoList(4)) : "nine" == eventInfo.target.value ? (sfcVm.gridShow.column = 3, sfcVm.getSystemVideoList(9), sfcVm.videoStyle.height = sfcVm.windowHeight / 3 + "px") : "sixth" == eventInfo.target.value && (sfcVm.gridShow.column = 4, sfcVm.videoStyle.height = sfcVm.windowHeight / 4 + "px", sfcVm.getSystemVideoList(16));
}
function getSystemVideoList(entryValue) {
  var componentInstanceTertiary = sfcVm;
  Object.keys(componentInstanceTertiary.detectionTimers).forEach(function (entryItemSecondary?: DynamicValue) {
    return clearTimeout(componentInstanceTertiary.detectionTimers[entryItemSecondary]);
  });
  componentInstanceTertiary.detectionTimers = {};
  componentInstanceTertiary.videoPlayerList = [];
  for (var resultRecord: DynamicValue = {}, numericValue = 0; numericValue < entryValue; numericValue++) {
    resultRecord.url = "";
    resultRecord.Name = "";
    resultRecord.status = 0;
    resultRecord.uuid = "";
    resultRecord.detections = [];
    resultRecord.analysisWidth = 0;
    resultRecord.analysisHeight = 0;
    componentInstanceTertiary.videoPlayerList.push(resultRecord);
    resultRecord = {};
  }
}
function onSelectVideo(requestConfig) {
  var memberValue = sfcVm.videoPlayerList[sfcVm.selectIndex];
  memberValue && (requestConfig.type == 1 ? (__setProperty(memberValue, "url", webrtcStreamUtils.buildWebrtcStreamUrl(sfcVm.videoServer, requestConfig.key)), __setProperty(memberValue, "uuid", requestConfig.uuid || requestConfig.key)) : requestConfig.type == 3 ? (__setProperty(memberValue, "url", requestConfig.url), __setProperty(memberValue, "uuid", "")) : requestConfig.type == 4 ? (__setProperty(memberValue, "url", webrtcStreamUtils.normalizeStreamHttpUrl(requestConfig.url)), __setProperty(memberValue, "uuid", "")) : (__setProperty(memberValue, "url", requestConfig.key), __setProperty(memberValue, "uuid", "")), __setProperty(memberValue, "Name", requestConfig.name), __setProperty(memberValue, "detections", []), __setProperty(memberValue, "analysisWidth", 0), __setProperty(memberValue, "analysisHeight", 0), sfcVm.visible = false);
}
function detectionLabel(classNameValue) {
  return (classNameValue.className || classNameValue.modelName || "object") + " " + Math.round(100 * (classNameValue.confidence || 0)) + "%";
}
function onVideoDetections(deviceUuidValue) {
  var componentInstanceQuaternary = sfcVm,
    findValue = sfcVm.videoPlayerList.find(function (entryItemTertiary?: DynamicValue) {
      return entryItemTertiary.uuid && entryItemTertiary.uuid === deviceUuidValue.DeviceUuid;
    });
  findValue && (sfcVm.detectionTimers[deviceUuidValue.DeviceUuid] && clearTimeout(sfcVm.detectionTimers[deviceUuidValue.DeviceUuid]), __setProperty(findValue, "analysisWidth", deviceUuidValue.width || 0), __setProperty(findValue, "analysisHeight", deviceUuidValue.height || 0), __setProperty(findValue, "detections", Array.isArray(deviceUuidValue.detections) ? deviceUuidValue.detections : []), __setProperty(sfcVm.detectionTimers, deviceUuidValue.DeviceUuid, setTimeout(function () {
    var findValueSecondary = componentInstanceQuaternary.videoPlayerList.find(function (entryItemQuaternary?: DynamicValue) {
      return entryItemQuaternary.uuid === deviceUuidValue.DeviceUuid;
    });
    findValueSecondary && __setProperty(findValueSecondary, "detections", []);
    __deleteProperty(componentInstanceQuaternary.detectionTimers, deviceUuidValue.DeviceUuid);
  }, 5000)));
}
const __state: Record<string, DynamicValue> = {
  get elementId() {return elementId.value;},
  set elementId(v: DynamicValue) {elementId.value = v;},
  get fullScreen() {return fullScreen.value;},
  set fullScreen(v: DynamicValue) {fullScreen.value = v;},
  get windowWidth() {return windowWidth.value;},
  set windowWidth(v: DynamicValue) {windowWidth.value = v;},
  get windowHeight() {return windowHeight.value;},
  set windowHeight(v: DynamicValue) {windowHeight.value = v;},
  get videoComponentData() {return videoComponentData.value;},
  set videoComponentData(v: DynamicValue) {videoComponentData.value = v;},
  get gridShow() {return gridShow.value;},
  set gridShow(v: DynamicValue) {gridShow.value = v;},
  get VideoTitle() {return VideoTitle.value;},
  set VideoTitle(v: DynamicValue) {VideoTitle.value = v;},
  get selectIndex() {return selectIndex.value;},
  set selectIndex(v: DynamicValue) {selectIndex.value = v;},
  get videoStyle() {return videoStyle.value;},
  set videoStyle(v: DynamicValue) {videoStyle.value = v;},
  get videoType() {return videoType.value;},
  set videoType(v: DynamicValue) {videoType.value = v;},
  get video_url() {return video_url.value;},
  set video_url(v: DynamicValue) {video_url.value = v;},
  get temp_video_url() {return temp_video_url.value;},
  set temp_video_url(v: DynamicValue) {temp_video_url.value = v;},
  get messageShowLoad() {return messageShowLoad.value;},
  set messageShowLoad(v: DynamicValue) {messageShowLoad.value = v;},
  get width() {return width.value;},
  set width(v: DynamicValue) {width.value = v;},
  get height() {return height.value;},
  set height(v: DynamicValue) {height.value = v;},
  get videoPlayerList() {return videoPlayerList.value;},
  set videoPlayerList(v: DynamicValue) {videoPlayerList.value = v;},
  get detectionTimers() {return detectionTimers.value;},
  set detectionTimers(v: DynamicValue) {detectionTimers.value = v;},
  get base() {return base.value;},
  set base(v: DynamicValue) {base.value = v;},
  get videoServer() {return videoServer.value;},
  toggleScreen: toggleScreen,
  inFullScreen: inFullScreen,
  outFullScreen: outFullScreen,
  addListener: addListener,
  removeListener: removeListener,
  fullScreenListener: fullScreenListener,
  showSystemVideoModel: showSystemVideoModel,
  chargeVideoShow: chargeVideoShow,
  getSystemVideoList: getSystemVideoList,
  onSelectVideo: onSelectVideo,
  detectionLabel: detectionLabel,
  onVideoDetections: onVideoDetections
};
const __refsList: Record<string, DynamicValue> = { "videoDiv": __ref_videoDiv, "systemVideoModel": __ref_systemVideoModel };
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
elementId.value = "".concat(new Date().getTime(), "-").concat(Math.floor(10 * Math.random()));
fullScreen.value = false;
windowWidth.value = document.documentElement.clientWidth;
windowHeight.value = document.documentElement.clientHeight;
videoComponentData.value = {};
gridShow.value = {
  gutter: 0,
  column: 1
};
VideoTitle.value = "";
selectIndex.value = 0;
videoStyle.value = {
  height: "300px",
  width: "auto"
};
videoType.value = 1;
video_url.value = "";
temp_video_url.value = "";
messageShowLoad.value = false;
width.value = 600;
height.value = 600;
videoPlayerList.value = [];
detectionTimers.value = {};
base.value = {
  text: "configComponent.video.Text",
  icon: "icon-shipinjiankong",
  isFontIcon: true,
  info: {
    type: "image",
    action: [],
    dataBind: [],
    style: {
      position: {
        x: 0,
        y: 0,
        w: 200,
        h: 200
      },
      visible: 1,
      backColor: "transparent",
      zIndex: -1,
      transform: 0,
      diy: [{
        name: "configComponent.video.Token",
        type: 8,
        value: {
          type: 1,
          key: ""
        },
        key: "token"
      }]
    }
  }
};
__watch(() => sfcVm["windowHeight"], function (newValue: DynamicValue, oldValue: DynamicValue) {
  sfcVm.videoStyle.height = sfcVm.windowHeight / sfcVm.gridShow.column + "px";
});
__watch(() => sfcVm["windowWidth"], function (newValue: DynamicValue, oldValue: DynamicValue) {

});
__onMounted(function () {
  sfcVm.getSystemVideoList(1);
  sfcVm.$EventBus.$on("VideoDetections", sfcVm.onVideoDetections);
  var componentInstance = sfcVm;
  window.onresize = function () {
    return window.fullHeight = document.documentElement.clientHeight, window.fullWidth = document.documentElement.clientWidth, componentInstance.windowHeight = window.fullHeight, componentInstance.windowWidth = window.fullWidth, void (componentInstance.videoStyle.height = componentInstance.windowHeight + "px");
  };
});
__onActivated(function () {

});
__onBeforeUnmount(function () {
  var componentInstanceSecondary = sfcVm;
  sfcVm.removeListener();
  sfcVm.$EventBus.$off("VideoDetections", sfcVm.onVideoDetections);
  Object.keys(sfcVm.detectionTimers).forEach(function (entryItem?: DynamicValue) {
    return clearTimeout(componentInstanceSecondary.detectionTimers[entryItem]);
  });
});
__provide("videoDiv", sfcVm);
(() => {
  sfcVm.addListener();
  sfcVm.videoStyle.height = document.documentElement.clientHeight + "px";
})();
defineExpose(sfcVm);</script>
<style src="@/styles/views/video/VideoScreen.css"></style>

<template>
<div :id="id" ref="videoDiv">
  <a-layout>
    <template v-if="fullScreen">
    </template>
    <template v-else>
      <a-card>
        <a-radio-group default-value="horizontal" @change="chargeVideoShow">
          <a-radio-button value="single">
            {{ " "+$t("VideoManager.single")+" " }}</a-radio-button>
            <a-radio-button value="four">
              {{ " "+$t("VideoManager.four")+" " }}</a-radio-button>
              <a-radio-button value="nine">
                {{ " "+$t("VideoManager.nine")+" " }}</a-radio-button>
                <a-radio-button value="sixth">
                  {{ " "+$t("VideoManager.sixth")+" " }}</a-radio-button>
                  <a-radio-button value="full" @click="toggleScreen">
                    <a-icon :type="fullScreen?'fullscreen-exit':'fullscreen'" class="action">
                    </a-icon>
                    <template v-if="fullScreen">
                      <span>
                        {{ $t("VideoManager.ExitFull") }}</span>
                      </template>
                      <template v-else>
                      </template>
                      <template v-if="fullScreen">
                      </template>
                      <template v-else>
                        <span>
                          {{ $t("VideoManager.full") }}</span>
                        </template>
                      </a-radio-button>
                    </a-radio-group>
                  </a-card>
                </template>
                <a-layout-content style="margin: 0 0px">
                  <a-card id="viewCard" style="padding: 0px">
                    <a-list :grid="gridShow" :data-source="videoPlayerList">
                      <template #renderItem="slotScope">
                        <a-list-item>
                          <a-card :style="videoStyle" class="video-cell-card">
                            <LivePlayer :key="slotData+'-'+(slotScope.url||'empty')" :custom-buttons="$t('VideoManager.Intercom')" :video-url="slotScope.url" :video-title="slotScope.Name" :alt="VideoTitle+$t('configComponent.video.VideoOfflineTips')" aspect="fullscreen" fluent="" autoplay="" live="" stretch="">
                              <template v-if="slotScope.uuid&&slotScope.analysisWidth&&slotScope.analysisHeight">
                                <svg :viewBox="'0 0 '+slotScope.analysisWidth+' '+slotScope.analysisHeight" preserveAspectRatio="none" aria-hidden="true" class="detection-overlay">
                                </svg>
                              </template>
                              <template v-else>
                              </template>
                            </LivePlayer>
                            <div class="video-close" style="display: none">
                              {{ $t("VideoManager.Close") }}</div>
                              <div class="video-close channel-selector" @click="(clickEvent) => (showSystemVideoModel(slotData))">
                                {{ $t("VideoManager.SelectChannel") }}</div>
                              </a-card>
                            </a-list-item>
                          </template>
                        </a-list>
                      </a-card>
                    </a-layout-content>
                    <system-video-model :networkVideo="videoComponentData" ref="systemVideoModel" @onSelectVideo="onSelectVideo">
                    </system-video-model>
                  </a-layout>
                </div>
</template>

<script>import { interopDefault } from "@/utils/runtime.js";
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import * as easyPlayer from "@/constants/modules/easyPlayer.js";
import IndexComponent from "@/views/gb28181Device/index.vue";
import * as vuexHelpers from "@/constants/modules/vuexHelpers.js";
import * as webrtcStreamUtils from "@/utils/modules/webrtcStreamUtils.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
const computedValue = interopDefault(easyPlayer);
export default {
  name: "VideoManager",
  components: {
    LivePlayer: computedValue.a,
    systemVideoModel: IndexComponent
  },
  provide: function () {
    return {
      videoDiv: this
    };
  },
  data: function () {
    return {
      id: "".concat(new Date().getTime(), "-").concat(Math.floor(10 * Math.random())),
      fullScreen: false,
      windowWidth: document.documentElement.clientWidth,
      windowHeight: document.documentElement.clientHeight,
      videoComponentData: {},
      gridShow: {
        gutter: 0,
        column: 1
      },
      VideoTitle: "",
      selectIndex: 0,
      videoStyle: {
        height: "300px",
        width: "auto"
      },
      videoType: 1,
      video_url: "",
      temp_video_url: "",
      messageShowLoad: false,
      width: 600,
      height: 600,
      videoPlayerList: [],
      detectionTimers: {},
      base: {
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
      }
    };
  },
  authorize: {},
  computed: extendsHelper({}, vuexHelpers.mapState("setting", ["videoServer"])),
  mounted: function () {
    this.getSystemVideoList(1);
    this.$EventBus.$on("VideoDetections", this.onVideoDetections);
    var componentInstance = this;
    window.onresize = function () {
      return window.fullHeight = document.documentElement.clientHeight, window.fullWidth = document.documentElement.clientWidth, componentInstance.windowHeight = window.fullHeight, componentInstance.windowWidth = window.fullWidth, void (componentInstance.videoStyle.height = componentInstance.windowHeight + "px");
    };
  },
  activated: function () {},
  created: function () {
    this.addListener();
    this.videoStyle.height = document.documentElement.clientHeight + "px";
  },
  beforeDestroy: function () {
    var componentInstance2 = this;
    this.removeListener();
    this.$EventBus.$off("VideoDetections", this.onVideoDetections);
    Object.keys(this.detectionTimers).forEach(function (item) {
      return clearTimeout(componentInstance2.detectionTimers[item]);
    });
  },
  watch: {
    windowHeight: function (itemValue) {
      this.videoStyle.height = this.windowHeight / this.gridShow.column + "px";
    },
    windowWidth: function (currentValue) {}
  },
  methods: {
    toggleScreen: function () {
      this.fullScreen ? this.outFullScreen() : this.inFullScreen();
    },
    inFullScreen: function () {
      var videoDivValue = this.$refs.videoDiv;
      return videoDivValue.classList.add("beauty-scroll"), videoDivValue.requestFullscreen ? (videoDivValue.requestFullscreen(), true) : videoDivValue.webkitRequestFullScreen ? (videoDivValue.webkitRequestFullScreen(), true) : videoDivValue.mozRequestFullScreen ? (videoDivValue.mozRequestFullScreen(), true) : videoDivValue.msRequestFullscreen ? (videoDivValue.msRequestFullscreen(), true) : (this.$message.warn(this.$t("VideoManager.BrowserFullScreenUnsupported")), false);
    },
    outFullScreen: function () {
      document.exitFullscreen ? document.exitFullscreen() : document.webkitCancelFullScreen ? document.webkitCancelFullScreen() : document.mozCancelFullScreen ? document.mozCancelFullScreen() : document.msExitFullscreen && document.msExitFullscreen();
      this.$refs.videoDiv.classList.remove("beauty-scroll");
    },
    addListener: function () {
      document.addEventListener("fullscreenchange", this.fullScreenListener);
      document.addEventListener("webkitfullscreenchange", this.fullScreenListener);
      document.addEventListener("mozfullscreenchange", this.fullScreenListener);
      document.addEventListener("msfullscreenchange", this.fullScreenListener);
    },
    removeListener: function () {
      document.removeEventListener("fullscreenchange", this.fullScreenListener);
      document.removeEventListener("webkitfullscreenchange", this.fullScreenListener);
      document.removeEventListener("mozfullscreenchange", this.fullScreenListener);
      document.removeEventListener("msfullscreenchange", this.fullScreenListener);
    },
    fullScreenListener: function (event) {
      event.target.id === this.id && (this.fullScreen = !this.fullScreen);
    },
    showSystemVideoModel: function (fieldValue) {
      this.$refs.systemVideoModel.showModal();
      this.selectIndex = fieldValue;
    },
    chargeVideoShow: function (eventInfo) {
      "single" == eventInfo.target.value ? (this.gridShow.column = 1, this.videoStyle.height = this.windowHeight / 1 + "px", this.getSystemVideoList(1)) : "four" == eventInfo.target.value ? (this.gridShow.column = 2, this.videoStyle.height = this.windowHeight / 2 + "px", this.getSystemVideoList(4)) : "nine" == eventInfo.target.value ? (this.gridShow.column = 3, this.getSystemVideoList(9), this.videoStyle.height = this.windowHeight / 3 + "px") : "sixth" == eventInfo.target.value && (this.gridShow.column = 4, this.videoStyle.height = this.windowHeight / 4 + "px", this.getSystemVideoList(16));
    },
    getSystemVideoList: function (entryValue) {
      var componentInstance3 = this;
      Object.keys(componentInstance3.detectionTimers).forEach(function (item2) {
        return clearTimeout(componentInstance3.detectionTimers[item2]);
      });
      componentInstance3.detectionTimers = {};
      componentInstance3.videoPlayerList = [];
      for (var resultRecord = {}, numericValue = 0; numericValue < entryValue; numericValue++) {
        resultRecord.url = "";
        resultRecord.Name = "";
        resultRecord.status = 0;
        resultRecord.uuid = "";
        resultRecord.detections = [];
        resultRecord.analysisWidth = 0;
        resultRecord.analysisHeight = 0;
        componentInstance3.videoPlayerList.push(resultRecord);
        resultRecord = {};
      }
    },
    onSelectVideo: function (requestConfig) {
      var memberValue = this.videoPlayerList[this.selectIndex];
      memberValue && (requestConfig.type == 1 ? (this.$set(memberValue, "url", webrtcStreamUtils.buildWebrtcStreamUrl(this.videoServer, requestConfig.key)), this.$set(memberValue, "uuid", requestConfig.uuid || requestConfig.key)) : requestConfig.type == 3 ? (this.$set(memberValue, "url", requestConfig.url), this.$set(memberValue, "uuid", "")) : requestConfig.type == 4 ? (this.$set(memberValue, "url", webrtcStreamUtils.normalizeStreamHttpUrl(requestConfig.url)), this.$set(memberValue, "uuid", "")) : (this.$set(memberValue, "url", requestConfig.key), this.$set(memberValue, "uuid", "")), this.$set(memberValue, "Name", requestConfig.name), this.$set(memberValue, "detections", []), this.$set(memberValue, "analysisWidth", 0), this.$set(memberValue, "analysisHeight", 0), this.visible = false);
    },
    detectionLabel: function (classNameValue) {
      return (classNameValue.className || classNameValue.modelName || "object") + " " + Math.round(100 * (classNameValue.confidence || 0)) + "%";
    },
    onVideoDetections: function (deviceUuidValue) {
      var componentInstance4 = this,
        findValue = this.videoPlayerList.find(function (item3) {
          return item3.uuid && item3.uuid === deviceUuidValue.DeviceUuid;
        });
      findValue && (this.detectionTimers[deviceUuidValue.DeviceUuid] && clearTimeout(this.detectionTimers[deviceUuidValue.DeviceUuid]), this.$set(findValue, "analysisWidth", deviceUuidValue.width || 0), this.$set(findValue, "analysisHeight", deviceUuidValue.height || 0), this.$set(findValue, "detections", Array.isArray(deviceUuidValue.detections) ? deviceUuidValue.detections : []), this.$set(this.detectionTimers, deviceUuidValue.DeviceUuid, setTimeout(function () {
        var findValue2 = componentInstance4.videoPlayerList.find(function (item4) {
          return item4.uuid === deviceUuidValue.DeviceUuid;
        });
        findValue2 && componentInstance4.$set(findValue2, "detections", []);
        componentInstance4.$delete(componentInstance4.detectionTimers, deviceUuidValue.DeviceUuid);
      }, 5000)));
    }
  }
};</script>
<style src="@/styles/chunks/chunk-4647540c.css"></style>
<style src="@/styles/chunks/chunk-527e4031.css"></style>

<template>
<div :id="id" ref="&quot;videoDiv&quot;">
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
                    <a-icon :type="fullScreen?&quot;fullscreen-exit&quot;:&quot;fullscreen&quot;" class="action">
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
                      <template #renderItem="slotProps">
                        <a-list-item>
                          <a-card :style="videoStyle" class="video-cell-card">
                            <LivePlayer :key="slotIndex+&quot;-&quot;+(slotProps.url||&quot;empty&quot;)" :custom-buttons="$t(&quot;VideoManager.Intercom&quot;)" :video-url="slotProps.url" :video-title="slotProps.Name" :alt="VideoTitle+$t(&quot;configComponent.video.VideoOfflineTips&quot;)" aspect="fullscreen" fluent="" autoplay="" live="" stretch="">
                              <template v-if="slotProps.uuid&&slotProps.analysisWidth&&slotProps.analysisHeight">
                                <svg :viewBox="&quot;0 0 &quot;+slotProps.analysisWidth+&quot; &quot;+slotProps.analysisHeight" preserveAspectRatio="none" aria-hidden="true" class="detection-overlay">
                                </svg>
                              </template>
                              <template v-else>
                              </template>
                            </LivePlayer>
                            <div class="video-close" style="display: none">
                              {{ $t("VideoManager.Close") }}</div>
                              <div class="video-close channel-selector" @click="(event95) => (showSystemVideoModel(slotIndex))">
                                {{ $t("VideoManager.SelectChannel") }}</div>
                              </a-card>
                            </a-list-item>
                          </template>
                        </a-list>
                      </a-card>
                    </a-layout-content>
                    <system-video-model :networkVideo="videoComponentData" ref="&quot;systemVideoModel&quot;" @onSelectVideo="onSelectVideo">
                    </system-video-model>
                  </a-layout>
                </div>
</template>

<script>import { interopDefault as __interopDefault } from "@/utils/runtime.js";
import * as module_16 from "@/constants/modules/5530.js";
import * as module_17 from "@/constants/modules/3f2c.js";
import * as module_19 from "@/constants/modules/comp_dc3d.js";
import * as module_20 from "@/constants/modules/2f62.js";
import * as module_21 from "@/utils/modules/3354.js";
import * as module_23 from "@/utils/modules/2877.js";
import * as __inline_dc3d from "@/api/services/dc3d.js";
import * as __inline_3354 from "@/utils/modules/3354.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_4bc7 from "@/constants/modules/4bc7.js";
const local18 = __interopDefault(module_17);
export default {
  name: "VideoManager",
  components: {
    LivePlayer: local18.a,
    systemVideoModel: module_19.a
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
  computed: module_16.a({}, module_20.e("setting", ["videoServer"])),
  mounted: function () {
    this.getSystemVideoList(1);
    this.$EventBus.$on("VideoDetections", this.onVideoDetections);
    var vm37 = this;
    window.onresize = function () {
      return window.fullHeight = document.documentElement.clientHeight, window.fullWidth = document.documentElement.clientWidth, vm37.windowHeight = window.fullHeight, vm37.windowWidth = window.fullWidth, void (vm37.videoStyle.height = vm37.windowHeight + "px");
    };
  },
  activated: function () {},
  created: function () {
    this.addListener();
    this.videoStyle.height = document.documentElement.clientHeight + "px";
  },
  beforeDestroy: function () {
    var vm39 = this;
    this.removeListener();
    this.$EventBus.$off("VideoDetections", this.onVideoDetections);
    Object.keys(this.detectionTimers).forEach(function (param41) {
      return clearTimeout(vm39.detectionTimers[param41]);
    });
  },
  watch: {
    windowHeight: function (param43) {
      this.videoStyle.height = this.windowHeight / this.gridShow.column + "px";
    },
    windowWidth: function (param45) {}
  },
  methods: {
    toggleScreen: function () {
      this.fullScreen ? this.outFullScreen() : this.inFullScreen();
    },
    inFullScreen: function () {
      var local47 = this.$refs.videoDiv;
      return local47.classList.add("beauty-scroll"), local47.requestFullscreen ? (local47.requestFullscreen(), true) : local47.webkitRequestFullScreen ? (local47.webkitRequestFullScreen(), true) : local47.mozRequestFullScreen ? (local47.mozRequestFullScreen(), true) : local47.msRequestFullscreen ? (local47.msRequestFullscreen(), true) : (this.$message.warn(this.$t("VideoManager.BrowserFullScreenUnsupported")), false);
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
    fullScreenListener: function (param49) {
      param49.target.id === this.id && (this.fullScreen = !this.fullScreen);
    },
    showSystemVideoModel: function (param51) {
      this.$refs.systemVideoModel.showModal();
      this.selectIndex = param51;
    },
    chargeVideoShow: function (param53) {
      "single" == param53.target.value ? (this.gridShow.column = 1, this.videoStyle.height = this.windowHeight / 1 + "px", this.getSystemVideoList(1)) : "four" == param53.target.value ? (this.gridShow.column = 2, this.videoStyle.height = this.windowHeight / 2 + "px", this.getSystemVideoList(4)) : "nine" == param53.target.value ? (this.gridShow.column = 3, this.getSystemVideoList(9), this.videoStyle.height = this.windowHeight / 3 + "px") : "sixth" == param53.target.value && (this.gridShow.column = 4, this.videoStyle.height = this.windowHeight / 4 + "px", this.getSystemVideoList(16));
    },
    getSystemVideoList: function (param55) {
      var vm56 = this;
      Object.keys(vm56.detectionTimers).forEach(function (param63) {
        return clearTimeout(vm56.detectionTimers[param63]);
      });
      vm56.detectionTimers = {};
      vm56.videoPlayerList = [];
      for (var record57 = {}, local58 = 0; local58 < param55; local58++) {
        record57.url = "";
        record57.Name = "";
        record57.status = 0;
        record57.uuid = "";
        record57.detections = [];
        record57.analysisWidth = 0;
        record57.analysisHeight = 0;
        vm56.videoPlayerList.push(record57);
        record57 = {};
      }
    },
    onSelectVideo: function (param65) {
      var local66 = this.videoPlayerList[this.selectIndex];
      local66 && (param65.type == 1 ? (this.$set(local66, "url", module_21.c(this.videoServer, param65.key)), this.$set(local66, "uuid", param65.uuid || param65.key)) : param65.type == 3 ? (this.$set(local66, "url", param65.url), this.$set(local66, "uuid", "")) : param65.type == 4 ? (this.$set(local66, "url", module_21.b(param65.url)), this.$set(local66, "uuid", "")) : (this.$set(local66, "url", param65.key), this.$set(local66, "uuid", "")), this.$set(local66, "Name", param65.name), this.$set(local66, "detections", []), this.$set(local66, "analysisWidth", 0), this.$set(local66, "analysisHeight", 0), this.visible = false);
    },
    detectionLabel: function (param69) {
      return (param69.className || param69.modelName || "object") + " " + Math.round(100 * (param69.confidence || 0)) + "%";
    },
    onVideoDetections: function (param71) {
      var vm72 = this,
        local73 = this.videoPlayerList.find(function (param77) {
          return param77.uuid && param77.uuid === param71.DeviceUuid;
        });
      local73 && (this.detectionTimers[param71.DeviceUuid] && clearTimeout(this.detectionTimers[param71.DeviceUuid]), this.$set(local73, "analysisWidth", param71.width || 0), this.$set(local73, "analysisHeight", param71.height || 0), this.$set(local73, "detections", Array.isArray(param71.detections) ? param71.detections : []), this.$set(this.detectionTimers, param71.DeviceUuid, setTimeout(function () {
        var local79 = vm72.videoPlayerList.find(function (param81) {
          return param81.uuid === param71.DeviceUuid;
        });
        local79 && vm72.$set(local79, "detections", []);
        vm72.$delete(vm72.detectionTimers, param71.DeviceUuid);
      }, 5000)));
    }
  }
};</script>
<style src="@/styles/chunks/chunk-4647540c.css"></style>
<style src="@/styles/chunks/chunk-527e4031.css"></style>

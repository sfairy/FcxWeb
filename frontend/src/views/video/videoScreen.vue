<template>
<div :id="id" ref="videoDiv">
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
                    <a-icon class="action" :type="fullScreen?'fullscreen-exit':'fullscreen'">
                    </a-icon>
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
                                  <template v-for="(item, index) in slotScope.detections">
                                    <g :key="item.modelName+'-'+item.classId+'-'+index">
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
                      <system-video-model :networkVideo="videoComponentData" ref="systemVideoModel" @onSelectVideo="onSelectVideo">
                      </system-video-model>
                    </a-layout>
                  </div>
</template>

<script>import { interopDefault } from "@/utils/runtime.js";
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import * as easyPlayer from "@/components/video/EasyPlayer.js";
import IndexComponent from "@/views/device/gb28181Device.vue";
import * as vuexHelpers from "vuex";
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
<style>
/* 反编译自原项目编译样式 chunk-4647540c.css */
.week-mode {
  overflow: hidden;
  -webkit-filter: invert(80%);
  filter: invert(80%);
}
.beauty-scroll {
  -ms-overflow-style: none;
  position: relative;
}
.beauty-scroll::-webkit-scrollbar {
  width: 3px;
  height: 1px;
}
.beauty-scroll::-webkit-scrollbar-thumb {
  border-radius: 3px;
  background: #13c2c2;
}
.beauty-scroll::-webkit-scrollbar-track {
  -webkit-box-shadow: inset 0 0 1px rgba(0, 0, 0, 0);
  border-radius: 3px;
  background: #87e8de;
}
.ant-cascader-menu,
.ant-select-dropdown-menu,
.ant-select-tree {
  -ms-overflow-style: none;
}
.ant-cascader-menu::-webkit-scrollbar,
.ant-select-dropdown-menu::-webkit-scrollbar,
.ant-select-tree::-webkit-scrollbar {
  width: 3px;
  height: 1px;
}
.ant-cascader-menu::-webkit-scrollbar-thumb,
.ant-select-dropdown-menu::-webkit-scrollbar-thumb,
.ant-select-tree::-webkit-scrollbar-thumb {
  border-radius: 3px;
  background: #13c2c2;
}
.ant-cascader-menu::-webkit-scrollbar-track,
.ant-select-dropdown-menu::-webkit-scrollbar-track,
.ant-select-tree::-webkit-scrollbar-track {
  border-radius: 3px;
  background: #87e8de;
}
.ant-cascader-menu::-webkit-scrollbar-button,
.ant-select-dropdown-menu::-webkit-scrollbar-button,
.ant-select-tree::-webkit-scrollbar-button {
  display: none;
  width: 0;
  height: 0;
}
.split-right:not(:last-child) {
  border-right: 1px solid rgba(98, 98, 98, 0.2);
}
.disabled {
  cursor: not-allowed;
  color: rgba(0, 0, 0, 0.25);
  pointer-events: none;
}
#nprogress {
  pointer-events: none;
}
#nprogress .bar {
  background: #13c2c2;
  position: fixed;
  z-index: 1031;
  top: 0;
  left: 0;
  width: 100%;
  height: 2px;
}
#nprogress .peg {
  display: block;
  position: absolute;
  right: 0;
  width: 100px;
  height: 100%;
  -webkit-box-shadow: 0 0 10px #13c2c2, 0 0 5px #13c2c2;
  box-shadow: 0 0 10px #13c2c2, 0 0 5px #13c2c2;
  opacity: 1;
  -webkit-transform: rotate(3deg) translateY(-4px);
  transform: rotate(3deg) translateY(-4px);
}
#nprogress .spinner {
  display: block;
  position: fixed;
  z-index: 1031;
  top: 15px;
  right: 15px;
}
#nprogress .spinner-icon {
  width: 18px;
  height: 18px;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  border: 2px solid transparent;
  border-top-color: #13c2c2;
  border-left-color: #13c2c2;
  border-radius: 50%;
  -webkit-animation: nprogress-spinner-5fe1246f 0.4s linear infinite;
  animation: nprogress-spinner-5fe1246f 0.4s linear infinite;
}
.nprogress-custom-parent {
  overflow: hidden;
  position: relative;
}
.nprogress-custom-parent #nprogress .bar,
.nprogress-custom-parent #nprogress .spinner {
  position: absolute;
}
@-webkit-keyframes nprogress-spinner-5fe1246f {
  0% {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
  }
}
@keyframes nprogress-spinner-5fe1246f {
  0% {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
    transform: rotate(1turn);
  }
}
.operator {
  margin-bottom: 18px;
}
.ant-table-thead > tr > th {
  padding: 10px 10px;
  overflow-wrap: break-word;
}
.ant-table-tbody > tr > td {
  padding: 7px 5px;
  overflow-wrap: break-word;
}
.ant-table-thead > tr > th {
  color: #909399;
  font-weight: 500;
  text-align: left;
  -webkit-transition: background 0.3s ease;
  transition: background 0.3s ease;
}
.permission-block {
  margin-bottom: 8px;
}
.permission-title {
  margin-bottom: 10px;
  color: #606266;
  font-weight: 500;
}
.menu-permission-panel {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  gap: 12px;
  min-height: 320px;
}
.menu-operation-pane,
.menu-tree-pane {
  max-height: 470px;
  overflow-y: auto;
  overflow-x: hidden;
  border: 1px solid #ebeef5;
  border-radius: 4px;
  background: #fff;
}
.menu-tree-pane {
  padding: 8px 8px 8px 4px;
  min-height: 310px;
}
.menu-operation-pane {
  padding: 10px 12px;
  max-height: none;
}
.menu-operation-title {
  margin-bottom: 10px;
  color: #606266;
  font-size: 13px;
  font-weight: 500;
}
.menu-operation-list {
  display: block;
}
.menu-operation-row {
  display: grid;
  grid-template-columns: minmax(120px, 160px) 1fr;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 16px;
  min-height: 38px;
  padding: 4px 0;
}
.menu-operation-name {
  min-width: 0;
  overflow: hidden;
  color: #303133;
  font-size: 13px;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.menu-operation-group {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  min-width: 0;
  -webkit-column-gap: 22px;
  -moz-column-gap: 22px;
  column-gap: 22px;
  -ms-flex-wrap: nowrap;
  flex-wrap: nowrap;
  white-space: nowrap;
}
.menu-operation-group .ant-checkbox-wrapper {
  margin-left: 0;
  line-height: 24px;
  white-space: nowrap;
}
.device-permission-block {
  height: 100%;
  margin-bottom: 0;
}
.device-permission-tip {
  margin-bottom: 8px;
  color: #909399;
  font-size: 12px;
}
.device-tree-pane {
  height: 430px;
  overflow-y: auto;
  overflow-x: hidden;
  border: 1px solid #ebeef5;
  border-radius: 4px;
  padding: 8px 8px 8px 4px;
  background: #fff;
}
</style>
<style>
/* 反编译自原项目编译样式 chunk-527e4031.css */
.week-mode {
  overflow: hidden;
  -webkit-filter: invert(80%);
  filter: invert(80%);
}
.beauty-scroll {
  -ms-overflow-style: none;
  position: relative;
}
.beauty-scroll::-webkit-scrollbar {
  width: 3px;
  height: 1px;
}
.beauty-scroll::-webkit-scrollbar-thumb {
  border-radius: 3px;
  background: #13c2c2;
}
.beauty-scroll::-webkit-scrollbar-track {
  -webkit-box-shadow: inset 0 0 1px rgba(0, 0, 0, 0);
  border-radius: 3px;
  background: #87e8de;
}
.ant-cascader-menu,
.ant-select-dropdown-menu,
.ant-select-tree {
  -ms-overflow-style: none;
}
.ant-cascader-menu::-webkit-scrollbar,
.ant-select-dropdown-menu::-webkit-scrollbar,
.ant-select-tree::-webkit-scrollbar {
  width: 3px;
  height: 1px;
}
.ant-cascader-menu::-webkit-scrollbar-thumb,
.ant-select-dropdown-menu::-webkit-scrollbar-thumb,
.ant-select-tree::-webkit-scrollbar-thumb {
  border-radius: 3px;
  background: #13c2c2;
}
.ant-cascader-menu::-webkit-scrollbar-track,
.ant-select-dropdown-menu::-webkit-scrollbar-track,
.ant-select-tree::-webkit-scrollbar-track {
  border-radius: 3px;
  background: #87e8de;
}
.ant-cascader-menu::-webkit-scrollbar-button,
.ant-select-dropdown-menu::-webkit-scrollbar-button,
.ant-select-tree::-webkit-scrollbar-button {
  display: none;
  width: 0;
  height: 0;
}
.split-right:not(:last-child) {
  border-right: 1px solid rgba(98, 98, 98, 0.2);
}
.disabled {
  cursor: not-allowed;
  color: rgba(0, 0, 0, 0.25);
  pointer-events: none;
}
#nprogress {
  pointer-events: none;
}
#nprogress .bar {
  background: #13c2c2;
  position: fixed;
  z-index: 1031;
  top: 0;
  left: 0;
  width: 100%;
  height: 2px;
}
#nprogress .peg {
  display: block;
  position: absolute;
  right: 0;
  width: 100px;
  height: 100%;
  -webkit-box-shadow: 0 0 10px #13c2c2, 0 0 5px #13c2c2;
  box-shadow: 0 0 10px #13c2c2, 0 0 5px #13c2c2;
  opacity: 1;
  -webkit-transform: rotate(3deg) translateY(-4px);
  transform: rotate(3deg) translateY(-4px);
}
#nprogress .spinner {
  display: block;
  position: fixed;
  z-index: 1031;
  top: 15px;
  right: 15px;
}
#nprogress .spinner-icon {
  width: 18px;
  height: 18px;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  border: 2px solid transparent;
  border-top-color: #13c2c2;
  border-left-color: #13c2c2;
  border-radius: 50%;
  -webkit-animation: nprogress-spinner-46ad8935 0.4s linear infinite;
  animation: nprogress-spinner-46ad8935 0.4s linear infinite;
}
.nprogress-custom-parent {
  overflow: hidden;
  position: relative;
}
.nprogress-custom-parent #nprogress .bar,
.nprogress-custom-parent #nprogress .spinner {
  position: absolute;
}
@-webkit-keyframes nprogress-spinner-46ad8935 {
  0% {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
  }
}
@keyframes nprogress-spinner-46ad8935 {
  0% {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
    transform: rotate(1turn);
  }
}
.ant-card-body {
  padding: 0;
  zoom: 1;
}
.ant-card-bordered {
  border: 1px solid #f0f0f0;
}
.ant-list-grid .ant-col > .ant-list-item {
  margin-bottom: 0;
}
.video-close,
.video-title {
  position: absolute;
  top: 5px;
  color: #fff;
  background-color: hsla(0, 0%, 50%, 0.5);
  padding: 2px 5px;
  border-radius: 2px;
  max-width: 120px;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.view-list .video-show {
  border-left-color: transparent;
}
.video-close {
  font-size: 12px;
  cursor: pointer;
}
.h5video {
  position: relative;
  border: 1px solid black;
  background-color: #000000;
}
.h5video1 {
  width: 100%;
  height: 100%;
  border: 1px solid black;
  background-color: #000000;
}
.h5videodiv {
  border: 1px solid black;
  background-color: #000000;
  position: relative;
}
.s-full {
  position: absolute;
  left: 35%;
  top: 45%;
  color: white;
  z-index: 999;
  font-size: 20px;
  cursor: pointer;
}
.h5videodiv1 {
  width: 100%;
  height: 100%;
  position: relative;
  background-color: #000000;
}
.video-cell-card {
  position: relative;
  overflow: hidden;
}
.video-cell-card > .ant-card-body {
  height: 100%;
}
.video-cell-card .player-wrapper,
.video-cell-card .video-inner,
.video-cell-card .video-js,
.video-cell-card .video-wrapper {
  width: 100% !important;
  height: 100% !important;
}
.detection-overlay {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 2;
  pointer-events: none;
}
.detection-box {
  fill: none;
  stroke: #00ff00;
  stroke-width: 1.5;
  vector-effect: non-scaling-stroke;
}
.detection-label {
  fill: #00ff00;
  stroke: #111;
  stroke-width: 0.5;
  paint-order: stroke;
  font-size: 18px;
  font-weight: 700;
}
</style>

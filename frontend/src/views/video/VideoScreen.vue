<template>
<div :id="elementId" ref="videoDiv">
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

<script>import { interopDefault } from "@/utils/Runtime";
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import * as easyPlayer from "@/components/video/EasyPlayer.js";
import IndexComponent from "@/views/device/Gb28181Device.vue";
import * as vuexHelpers from "vuex";
import * as webrtcStreamUtils from "@/utils/modules/WebrtcStreamUtils";
import * as componentNormalizer from "@/utils/modules/ComponentNormalizer";
const computedValue = interopDefault(easyPlayer);
export default {
  name: "VideoManager",
  components: {
    LivePlayer: computedValue.EasyPlayer,
    systemVideoModel: IndexComponent
  },
  provide: function () {
    return {
      videoDiv: this
    };
  },
  data: function () {
    return {
      elementId: "".concat(new Date().getTime(), "-").concat(Math.floor(10 * Math.random())),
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
    var componentInstanceSecondary = this;
    this.removeListener();
    this.$EventBus.$off("VideoDetections", this.onVideoDetections);
    Object.keys(this.detectionTimers).forEach(function (entryItem) {
      return clearTimeout(componentInstanceSecondary.detectionTimers[entryItem]);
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
      event.target.id === this.elementId && (this.fullScreen = !this.fullScreen);
    },
    showSystemVideoModel: function (fieldValue) {
      this.$refs.systemVideoModel.showModal();
      this.selectIndex = fieldValue;
    },
    chargeVideoShow: function (eventInfo) {
      "single" == eventInfo.target.value ? (this.gridShow.column = 1, this.videoStyle.height = this.windowHeight / 1 + "px", this.getSystemVideoList(1)) : "four" == eventInfo.target.value ? (this.gridShow.column = 2, this.videoStyle.height = this.windowHeight / 2 + "px", this.getSystemVideoList(4)) : "nine" == eventInfo.target.value ? (this.gridShow.column = 3, this.getSystemVideoList(9), this.videoStyle.height = this.windowHeight / 3 + "px") : "sixth" == eventInfo.target.value && (this.gridShow.column = 4, this.videoStyle.height = this.windowHeight / 4 + "px", this.getSystemVideoList(16));
    },
    getSystemVideoList: function (entryValue) {
      var componentInstanceTertiary = this;
      Object.keys(componentInstanceTertiary.detectionTimers).forEach(function (entryItemSecondary) {
        return clearTimeout(componentInstanceTertiary.detectionTimers[entryItemSecondary]);
      });
      componentInstanceTertiary.detectionTimers = {};
      componentInstanceTertiary.videoPlayerList = [];
      for (var resultRecord = {}, numericValue = 0; numericValue < entryValue; numericValue++) {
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
    },
    onSelectVideo: function (requestConfig) {
      var memberValue = this.videoPlayerList[this.selectIndex];
      memberValue && (requestConfig.type == 1 ? (this.$set(memberValue, "url", webrtcStreamUtils.buildWebrtcStreamUrl(this.videoServer, requestConfig.key)), this.$set(memberValue, "uuid", requestConfig.uuid || requestConfig.key)) : requestConfig.type == 3 ? (this.$set(memberValue, "url", requestConfig.url), this.$set(memberValue, "uuid", "")) : requestConfig.type == 4 ? (this.$set(memberValue, "url", webrtcStreamUtils.normalizeStreamHttpUrl(requestConfig.url)), this.$set(memberValue, "uuid", "")) : (this.$set(memberValue, "url", requestConfig.key), this.$set(memberValue, "uuid", "")), this.$set(memberValue, "Name", requestConfig.name), this.$set(memberValue, "detections", []), this.$set(memberValue, "analysisWidth", 0), this.$set(memberValue, "analysisHeight", 0), this.visible = false);
    },
    detectionLabel: function (classNameValue) {
      return (classNameValue.className || classNameValue.modelName || "object") + " " + Math.round(100 * (classNameValue.confidence || 0)) + "%";
    },
    onVideoDetections: function (deviceUuidValue) {
      var componentInstanceQuaternary = this,
        findValue = this.videoPlayerList.find(function (entryItemTertiary) {
          return entryItemTertiary.uuid && entryItemTertiary.uuid === deviceUuidValue.DeviceUuid;
        });
      findValue && (this.detectionTimers[deviceUuidValue.DeviceUuid] && clearTimeout(this.detectionTimers[deviceUuidValue.DeviceUuid]), this.$set(findValue, "analysisWidth", deviceUuidValue.width || 0), this.$set(findValue, "analysisHeight", deviceUuidValue.height || 0), this.$set(findValue, "detections", Array.isArray(deviceUuidValue.detections) ? deviceUuidValue.detections : []), this.$set(this.detectionTimers, deviceUuidValue.DeviceUuid, setTimeout(function () {
        var findValueSecondary = componentInstanceQuaternary.videoPlayerList.find(function (entryItemQuaternary) {
          return entryItemQuaternary.uuid === deviceUuidValue.DeviceUuid;
        });
        findValueSecondary && componentInstanceQuaternary.$set(findValueSecondary, "detections", []);
        componentInstanceQuaternary.$delete(componentInstanceQuaternary.detectionTimers, deviceUuidValue.DeviceUuid);
      }, 5000)));
    }
  }
};</script>
<style>
.week-mode[data-v-0cb3bd88]{overflow:hidden;-webkit-filter:invert(80%);filter:invert(80%)}.beauty-scroll[data-v-0cb3bd88]{-ms-overflow-style:none;position:relative}.beauty-scroll[data-v-0cb3bd88]::-webkit-scrollbar{width:3px;height:1px}.beauty-scroll[data-v-0cb3bd88]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.beauty-scroll[data-v-0cb3bd88]::-webkit-scrollbar-track{-webkit-box-shadow:inset 0 0 1px rgba(0,0,0,0);border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-0cb3bd88],.ant-select-dropdown-menu[data-v-0cb3bd88],.ant-select-tree[data-v-0cb3bd88]{-ms-overflow-style:none}.ant-cascader-menu[data-v-0cb3bd88]::-webkit-scrollbar,.ant-select-dropdown-menu[data-v-0cb3bd88]::-webkit-scrollbar,.ant-select-tree[data-v-0cb3bd88]::-webkit-scrollbar{width:3px;height:1px}.ant-cascader-menu[data-v-0cb3bd88]::-webkit-scrollbar-thumb,.ant-select-dropdown-menu[data-v-0cb3bd88]::-webkit-scrollbar-thumb,.ant-select-tree[data-v-0cb3bd88]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.ant-cascader-menu[data-v-0cb3bd88]::-webkit-scrollbar-track,.ant-select-dropdown-menu[data-v-0cb3bd88]::-webkit-scrollbar-track,.ant-select-tree[data-v-0cb3bd88]::-webkit-scrollbar-track{border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-0cb3bd88]::-webkit-scrollbar-button,.ant-select-dropdown-menu[data-v-0cb3bd88]::-webkit-scrollbar-button,.ant-select-tree[data-v-0cb3bd88]::-webkit-scrollbar-button{display:none;width:0;height:0}.split-right[data-v-0cb3bd88]:not(:last-child){border-right:1px solid rgba(98,98,98,.2)}.disabled[data-v-0cb3bd88]{cursor:not-allowed;color:rgba(0,0,0,.25);pointer-events:none}#nprogress[data-v-0cb3bd88]{pointer-events:none}#nprogress .bar[data-v-0cb3bd88]{background:#13c2c2;position:fixed;z-index:1031;top:0;left:0;width:100%;height:2px}#nprogress .peg[data-v-0cb3bd88]{display:block;position:absolute;right:0;width:100px;height:100%;-webkit-box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;opacity:1;-webkit-transform:rotate(3deg) translateY(-4px);transform:rotate(3deg) translateY(-4px)}#nprogress .spinner[data-v-0cb3bd88]{display:block;position:fixed;z-index:1031;top:15px;right:15px}#nprogress .spinner-icon[data-v-0cb3bd88]{width:18px;height:18px;-webkit-box-sizing:border-box;box-sizing:border-box;border:2px solid transparent;border-top-color:#13c2c2;border-left-color:#13c2c2;border-radius:50%;-webkit-animation:nprogress-spinner-0cb3bd88 .4s linear infinite;animation:nprogress-spinner-0cb3bd88 .4s linear infinite}.nprogress-custom-parent[data-v-0cb3bd88]{overflow:hidden;position:relative}.nprogress-custom-parent #nprogress .bar[data-v-0cb3bd88],.nprogress-custom-parent #nprogress .spinner[data-v-0cb3bd88]{position:absolute}@-webkit-keyframes nprogress-spinner-0cb3bd88{0%{-webkit-transform:rotate(0deg)}to{-webkit-transform:rotate(1turn)}}@keyframes nprogress-spinner-0cb3bd88{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}}[data-v-0cb3bd88] .ant-card-body{padding:0;zoom:1}[data-v-0cb3bd88] .ant-card-bordered{border:1px solid #f0f0f0}[data-v-0cb3bd88] .ant-list-grid .ant-col>.ant-list-item{margin-bottom:0}.video-close[data-v-0cb3bd88],.video-title[data-v-0cb3bd88]{position:absolute;top:5px;color:#fff;background-color:hsla(0,0%,50%,.5);padding:2px 5px;border-radius:2px;max-width:120px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.view-list .video-show[data-v-0cb3bd88]{border-left-color:transparent}.video-close[data-v-0cb3bd88]{font-size:12px;cursor:pointer}.h5video[data-v-0cb3bd88]{position:relative;border:1px solid black;background-color:#000000}.h5video1[data-v-0cb3bd88]{width:100%;height:100%;border:1px solid black;background-color:#000000}.h5videodiv[data-v-0cb3bd88]{border:1px solid black;background-color:#000000;position:relative}.s-full[data-v-0cb3bd88]{position:absolute;left:35%;top:45%;color:white;z-index:999;font-size:20px;cursor:pointer}.h5videodiv1[data-v-0cb3bd88]{width:100%;height:100%;position:relative;background-color:#000000}.video-cell-card[data-v-0cb3bd88]{position:relative;overflow:hidden}[data-v-0cb3bd88] .video-cell-card>.ant-card-body{height:100%}[data-v-0cb3bd88] .video-cell-card .player-wrapper,[data-v-0cb3bd88] .video-cell-card .video-inner,[data-v-0cb3bd88] .video-cell-card .video-js,[data-v-0cb3bd88] .video-cell-card .video-wrapper{width:100%!important;height:100%!important}.detection-overlay[data-v-0cb3bd88]{position:absolute;inset:0;width:100%;height:100%;z-index:2;pointer-events:none}.detection-box[data-v-0cb3bd88]{fill:none;stroke:#00ff00;stroke-width:1.5;vector-effect:non-scaling-stroke}.detection-label[data-v-0cb3bd88]{fill:#00ff00;stroke:#111;stroke-width:.5;paint-order:stroke;font-size:18px;font-weight:700}
</style>


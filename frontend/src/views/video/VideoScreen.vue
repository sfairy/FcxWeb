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

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import { interopDefault } from "@/utils/Runtime";
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import * as easyPlayer from "@/components/video/EasyPlayer";
import IndexComponent from "@/views/device/Gb28181Device.vue";
import * as vuexHelpers from "vuex";
import * as webrtcStreamUtils from "@/utils/modules/WebrtcStreamUtils";
const computedValue = interopDefault(easyPlayer);
export default defineLooseComponent({
  name: "VideoManager",
  components: {
    LivePlayer: computedValue.EasyPlayer,
    systemVideoModel: IndexComponent
  },
  provide: function(this: any) {
    return {
      videoDiv: this
    };
  },
  data: function(this: any) {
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
  mounted: function(this: any) {
    this.getSystemVideoList(1);
    this.$EventBus.$on("VideoDetections", this.onVideoDetections);
    var componentInstance = this;
    window.onresize = function(this: any) {
      return window.fullHeight = document.documentElement.clientHeight, window.fullWidth = document.documentElement.clientWidth, componentInstance.windowHeight = window.fullHeight, componentInstance.windowWidth = window.fullWidth, void (componentInstance.videoStyle.height = componentInstance.windowHeight + "px");
    };
  },
  activated: function(this: any) {},
  created: function(this: any) {
    this.addListener();
    this.videoStyle.height = document.documentElement.clientHeight + "px";
  },
  beforeDestroy: function(this: any) {
    var componentInstanceSecondary = this;
    this.removeListener();
    this.$EventBus.$off("VideoDetections", this.onVideoDetections);
    Object.keys(this.detectionTimers).forEach(function(this: any, entryItem?: any) {
      return clearTimeout(componentInstanceSecondary.detectionTimers[entryItem]);
    });
  },
  watch: {
    windowHeight: function(this: any, itemValue?: any) {
      this.videoStyle.height = this.windowHeight / this.gridShow.column + "px";
    },
    windowWidth: function(this: any, currentValue?: any) {}
  },
  methods: {
    toggleScreen: function(this: any) {
      this.fullScreen ? this.outFullScreen() : this.inFullScreen();
    },
    inFullScreen: function(this: any) {
      var videoDivValue = this.$refs.videoDiv;
      return videoDivValue.classList.add("beauty-scroll"), videoDivValue.requestFullscreen ? (videoDivValue.requestFullscreen(), true) : videoDivValue.webkitRequestFullScreen ? (videoDivValue.webkitRequestFullScreen(), true) : videoDivValue.mozRequestFullScreen ? (videoDivValue.mozRequestFullScreen(), true) : videoDivValue.msRequestFullscreen ? (videoDivValue.msRequestFullscreen(), true) : (this.$message.warn(this.$t("VideoManager.BrowserFullScreenUnsupported")), false);
    },
    outFullScreen: function(this: any) {
      document.exitFullscreen ? document.exitFullscreen() : document.webkitCancelFullScreen ? document.webkitCancelFullScreen() : document.mozCancelFullScreen ? document.mozCancelFullScreen() : (document as any).msExitFullscreen && (document as any).msExitFullscreen();
      this.$refs.videoDiv.classList.remove("beauty-scroll");
    },
    addListener: function(this: any) {
      document.addEventListener("fullscreenchange", this.fullScreenListener);
      document.addEventListener("webkitfullscreenchange", this.fullScreenListener);
      document.addEventListener("mozfullscreenchange", this.fullScreenListener);
      document.addEventListener("msfullscreenchange", this.fullScreenListener);
    },
    removeListener: function(this: any) {
      document.removeEventListener("fullscreenchange", this.fullScreenListener);
      document.removeEventListener("webkitfullscreenchange", this.fullScreenListener);
      document.removeEventListener("mozfullscreenchange", this.fullScreenListener);
      document.removeEventListener("msfullscreenchange", this.fullScreenListener);
    },
    fullScreenListener: function(this: any, event?: any) {
      event.target.id === this.elementId && (this.fullScreen = !this.fullScreen);
    },
    showSystemVideoModel: function(this: any, fieldValue?: any) {
      this.$refs.systemVideoModel.showModal();
      this.selectIndex = fieldValue;
    },
    chargeVideoShow: function(this: any, eventInfo?: any) {
      "single" == eventInfo.target.value ? (this.gridShow.column = 1, this.videoStyle.height = this.windowHeight / 1 + "px", this.getSystemVideoList(1)) : "four" == eventInfo.target.value ? (this.gridShow.column = 2, this.videoStyle.height = this.windowHeight / 2 + "px", this.getSystemVideoList(4)) : "nine" == eventInfo.target.value ? (this.gridShow.column = 3, this.getSystemVideoList(9), this.videoStyle.height = this.windowHeight / 3 + "px") : "sixth" == eventInfo.target.value && (this.gridShow.column = 4, this.videoStyle.height = this.windowHeight / 4 + "px", this.getSystemVideoList(16));
    },
    getSystemVideoList: function(this: any, entryValue?: any) {
      var componentInstanceTertiary = this;
      Object.keys(componentInstanceTertiary.detectionTimers).forEach(function(this: any, entryItemSecondary?: any) {
        return clearTimeout(componentInstanceTertiary.detectionTimers[entryItemSecondary]);
      });
      componentInstanceTertiary.detectionTimers = {};
      componentInstanceTertiary.videoPlayerList = [];
      for (var resultRecord: any = {}, numericValue = 0; numericValue < entryValue; numericValue++) {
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
    onSelectVideo: function(this: any, requestConfig?: any) {
      var memberValue = this.videoPlayerList[this.selectIndex];
      memberValue && (requestConfig.type == 1 ? (this.$set(memberValue, "url", webrtcStreamUtils.buildWebrtcStreamUrl(this.videoServer, requestConfig.key)), this.$set(memberValue, "uuid", requestConfig.uuid || requestConfig.key)) : requestConfig.type == 3 ? (this.$set(memberValue, "url", requestConfig.url), this.$set(memberValue, "uuid", "")) : requestConfig.type == 4 ? (this.$set(memberValue, "url", webrtcStreamUtils.normalizeStreamHttpUrl(requestConfig.url)), this.$set(memberValue, "uuid", "")) : (this.$set(memberValue, "url", requestConfig.key), this.$set(memberValue, "uuid", "")), this.$set(memberValue, "Name", requestConfig.name), this.$set(memberValue, "detections", []), this.$set(memberValue, "analysisWidth", 0), this.$set(memberValue, "analysisHeight", 0), this.visible = false);
    },
    detectionLabel: function(this: any, classNameValue?: any) {
      return (classNameValue.className || classNameValue.modelName || "object") + " " + Math.round(100 * (classNameValue.confidence || 0)) + "%";
    },
    onVideoDetections: function(this: any, deviceUuidValue?: any) {
      var componentInstanceQuaternary = this,
        findValue = this.videoPlayerList.find(function(this: any, entryItemTertiary?: any) {
          return entryItemTertiary.uuid && entryItemTertiary.uuid === deviceUuidValue.DeviceUuid;
        });
      findValue && (this.detectionTimers[deviceUuidValue.DeviceUuid] && clearTimeout(this.detectionTimers[deviceUuidValue.DeviceUuid]), this.$set(findValue, "analysisWidth", deviceUuidValue.width || 0), this.$set(findValue, "analysisHeight", deviceUuidValue.height || 0), this.$set(findValue, "detections", Array.isArray(deviceUuidValue.detections) ? deviceUuidValue.detections : []), this.$set(this.detectionTimers, deviceUuidValue.DeviceUuid, setTimeout(function(this: any) {
        var findValueSecondary = componentInstanceQuaternary.videoPlayerList.find(function(this: any, entryItemQuaternary?: any) {
          return entryItemQuaternary.uuid === deviceUuidValue.DeviceUuid;
        });
        findValueSecondary && componentInstanceQuaternary.$set(findValueSecondary, "detections", []);
        componentInstanceQuaternary.$delete(componentInstanceQuaternary.detectionTimers, deviceUuidValue.DeviceUuid);
      }, 5000)));
    }
  }
});
</script>
<style src="@/styles/views/video/VideoScreen.css"></style>


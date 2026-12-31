<template>
<div class="gb-talk-panel" :class="{'gb-talk-panel-compact':compact}">
  <div class="gb-talk-toolbar">
    <strong>
      {{ $t('SystemParams.GB28181Server.TalkControl') }}</strong>
      <span class="gb-talk-target" :title="deviceId">
        {{ deviceId }}</span>
        <a-select style="width: 120px" size="small" :disabled="active||starting" v-model="talkMode">
          <a-select-option value="talk">
            {{ $t('SystemParams.GB28181Server.TalkModeTalk') }}</a-select-option>
            <a-select-option value="broadcast">
              {{ $t('SystemParams.GB28181Server.TalkModeBroadcast') }}</a-select-option>
            </a-select>
            <template v-if="active">
              <a-button size="small" type="danger" @click="stopTalk(false)">
                {{ $t('SystemParams.GB28181Server.TalkStop') }}</a-button>
              </template>
              <template v-else>
                <a-button size="small" type="primary" :loading="starting" @click="startTalk">
                  {{ $t('SystemParams.GB28181Server.TalkStart') }}</a-button>
                </template>
                <span class="gb-talk-state" :class="{'gb-talk-state-active':active}">
                  {{ active?$t('SystemParams.GB28181Server.TalkActive'):$t('SystemParams.GB28181Server.TalkIdle') }}
                </span>
              </div>
              <template v-if="error">
                <div class="gb-talk-error">
                  {{ error }}</div>
                </template>
                <div class="gb-talk-tip">
                  {{ $t('SystemParams.GB28181Server.TalkTip') }}</div>
                </div>
</template>

<script>import * as systemApi from "@/api/services/SystemApi";
import * as componentNormalizer from "@/utils/modules/ComponentNormalizer";
var numericValue = 160;
function resolveValue(fieldValueSecondary) {
  var numericValueSecondary = 0,
    localValue = fieldValueSecondary;
  localValue < 0 ? localValue = -localValue : numericValueSecondary = 128;
  localValue > 32767 && (localValue = 32767);
  localValue >>= 3;
  for (var numericValueTertiary = 0, numericValueQuaternary = 32; numericValueTertiary < 7 && localValue >= numericValueQuaternary;) {
    numericValueTertiary++;
    numericValueQuaternary <<= 1;
  }
  return 85 ^ (numericValueSecondary | numericValueTertiary << 4 | localValue >> numericValueTertiary + 1 & 15);
}
function btoaResult(lengthValue) {
  for (var textValue = "", numericValueQuinary = 0; numericValueQuinary < lengthValue.length; numericValueQuinary += 32768) textValue += String.fromCharCode.apply(null, lengthValue.subarray(numericValueQuinary, numericValueQuinary + 32768));
  return btoa(textValue);
}
export default {
  name: "GB28181TalkPanel",
  props: {
    deviceId: {
      type: String,
      default: ""
    },
    compact: {
      type: Boolean,
      default: false
    }
  },
  data: function () {
    return {
      talkMode: "talk",
      active: false,
      starting: false,
      error: "",
      audioContext: null,
      processor: null,
      stream: null,
      source: null,
      resamplePos: 0,
      frame: [],
      queue: [],
      sending: false,
      failCount: 0
    };
  },
  destroyed: function () {
    this.releaseAudio();
    this.active && (this.active = false, systemApi.gb28181ServerStopTalk({
      deviceId: this.deviceId
    }).catch(function () {}));
  },
  methods: {
    payloadOf: function (response) {
      return response && void 0 !== response.data ? response.data : response;
    },
    releaseAudio: function () {
      if (this.processor) {
        try {
          this.processor.disconnect();
        } catch (currentValueSecondary) {}
        this.processor.onaudioprocess = null;
        this.processor = null;
      }
      if (this.source) {
        try {
          this.source.disconnect();
        } catch (currentValueTertiary) {}
        this.source = null;
      }
      if (this.stream && (this.stream.getTracks().forEach(function (entryItem) {
        try {
          entryItem.stop();
        } catch (currentValueQuaternary) {}
      }), this.stream = null), this.audioContext) {
        var audioContextValue = this.audioContext;
        this.audioContext = null;
        audioContextValue.close && audioContextValue.close().catch(function () {});
      }
      this.frame = [];
      this.queue = [];
      this.sending = false;
      this.resamplePos = 0;
      this.failCount = 0;
    },
    startTalk: function () {
      var componentInstance = this;
      !this.deviceId || this.starting || this.active || (this.error = "", navigator.mediaDevices && navigator.mediaDevices.getUserMedia ? (this.starting = true, navigator.mediaDevices.getUserMedia({
        audio: {
          channelCount: 1,
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true
        }
      }).then(function (itemValue) {
        return componentInstance.stream = itemValue, systemApi.gb28181ServerStartTalk({
          deviceId: componentInstance.deviceId,
          mode: componentInstance.talkMode
        }).then(function (currentValue) {
          var payloadOfValue = componentInstance.payloadOf(currentValue);
          if (payloadOfValue && payloadOfValue.code !== 0) throw new Error(payloadOfValue.msg || payloadOfValue.result || "start talk failed");
          return itemValue;
        });
      }).then(function (fieldValue) {
        var selectedValue = window.AudioContext || window.webkitAudioContext;
        if (!selectedValue) throw new Error("AudioContext unsupported");
        var selectedValueInstance = new selectedValue();
        componentInstance.audioContext = selectedValueInstance;
        componentInstance.source = selectedValueInstance.createMediaStreamSource(fieldValue);
        componentInstance.processor = selectedValueInstance.createScriptProcessor(1024, 1, 1);
        componentInstance.processor.onaudioprocess = componentInstance.onAudioProcess;
        componentInstance.source.connect(componentInstance.processor);
        componentInstance.processor.connect(selectedValueInstance.destination);
        componentInstance.active = true;
        componentInstance.starting = false;
        componentInstance.$emit("change", true);
      }).catch(function (messageValue) {
        componentInstance.releaseAudio();
        componentInstance.starting = false;
        componentInstance.active = false;
        componentInstance.error = messageValue && messageValue.message || componentInstance.$t("SystemParams.GB28181Server.TalkStartFailed");
      })) : this.error = this.$t("SystemParams.GB28181Server.TalkMicDenied"));
    },
    onAudioProcess: function (inputBufferValue) {
      if (this.active) {
        var getChannelDataValue = inputBufferValue.inputBuffer.getChannelData(0);
        if (getChannelDataValue && getChannelDataValue.length && this.audioContext) {
          for (var computedValue = (this.audioContext.sampleRate || 44100) / 8000, resamplePosValue = this.resamplePos; resamplePosValue < getChannelDataValue.length;) {
            var floorValue = Math.floor(resamplePosValue),
              computedValueSecondary = resamplePosValue - floorValue,
              selectedValueSecondary = getChannelDataValue[floorValue] || 0,
              selectedValueTertiary = void 0 !== getChannelDataValue[floorValue + 1] ? getChannelDataValue[floorValue + 1] : selectedValueSecondary;
            if (this.frame.push(Math.max(-1, Math.min(1, selectedValueSecondary + (selectedValueTertiary - selectedValueSecondary) * computedValueSecondary))), this.frame.length >= numericValue) {
              var spliceValue = this.frame.splice(0, numericValue);
              this.queue.length >= 5 && this.queue.shift();
              this.queue.push(spliceValue);
              this.flushQueue();
            }
            resamplePosValue += computedValue;
          }
          this.resamplePos = resamplePosValue - getChannelDataValue.length;
        }
      }
    },
    flushQueue: function () {
      var componentInstanceSecondary = this;
      if (!this.sending && this.active && this.queue.length) {
        for (var shiftValue = this.queue.shift(), uint8ArrayInstance = new Uint8Array(numericValue), numericValueSenary = 0; numericValueSenary < numericValue; numericValueSenary++) uint8ArrayInstance[numericValueSenary] = resolveValue(Math.round(32767 * shiftValue[numericValueSenary]));
        this.sending = true;
        systemApi.gb28181ServerPushTalkAudio({
          deviceId: this.deviceId,
          data: btoaResult(uint8ArrayInstance)
        }).then(function (entryValue) {
          var payloadOfValueSecondary = componentInstanceSecondary.payloadOf(entryValue);
          payloadOfValueSecondary && payloadOfValueSecondary.code === 0 ? componentInstanceSecondary.failCount = 0 : componentInstanceSecondary.failCount++;
        }).catch(function () {
          componentInstanceSecondary.failCount++;
        }).finally(function () {
          componentInstanceSecondary.sending = false;
          componentInstanceSecondary.active && componentInstanceSecondary.queue.length && componentInstanceSecondary.flushQueue();
        });
      }
    },
    stopTalk: function (dataValue) {
      if (this.active || this.starting) {
        this.active = false;
        this.releaseAudio();
        var deviceIdValue = this.deviceId;
        deviceIdValue && true !== dataValue && (systemApi.gb28181ServerStopTalk({
          deviceId: deviceIdValue
        }).catch(function () {}), this.$emit("change", false));
      }
    }
  }
};</script>
<style>
/* 反编译自原项目编译样式 chunk-4b1a4b2e.css */
.gb-webrtc-player {
  position: relative;
  width: 100%;
  height: 100%;
  background: #000;
}
.gb-webrtc-video {
  width: 100%;
  height: 100%;
  -o-object-fit: contain;
  object-fit: contain;
}
.gb-webrtc-msg {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 8px 12px;
  background: rgba(0, 0, 0, 0.6);
  color: #ffccc7;
  font-size: 12px;
}
.gb-hls-player {
  position: relative;
  width: 100%;
  height: 100%;
  background: #000;
}
.gb-hls-video {
  width: 100%;
  height: 100%;
  -o-object-fit: contain;
  object-fit: contain;
}
.gb-hls-title {
  position: absolute;
  top: 8px;
  right: 8px;
  padding: 2px 8px;
  background: rgba(0, 0, 0, 0.6);
  color: #fff;
  font-size: 12px;
  pointer-events: none;
}
.gb-hls-msg {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 8px 12px;
  background: rgba(0, 0, 0, 0.6);
  color: #ffccc7;
  font-size: 12px;
}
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
  -webkit-animation: nprogress-spinner-3a07f211 0.4s linear infinite;
  animation: nprogress-spinner-3a07f211 0.4s linear infinite;
}
.nprogress-custom-parent {
  overflow: hidden;
  position: relative;
}
.nprogress-custom-parent #nprogress .bar,
.nprogress-custom-parent #nprogress .spinner {
  position: absolute;
}
@-webkit-keyframes nprogress-spinner-3a07f211 {
  0% {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
  }
}
@keyframes nprogress-spinner-3a07f211 {
  0% {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
    transform: rotate(1turn);
  }
}
.gb-talk-panel {
  background: #fff;
  border: 1px solid #e8e8e8;
  border-radius: 4px;
  padding: 8px 10px;
  font-size: 12px;
}
.gb-talk-toolbar {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -ms-flex-wrap: wrap;
  flex-wrap: wrap;
  gap: 6px;
}
.gb-talk-target {
  color: #999;
  max-width: 180px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.gb-talk-state {
  color: #999;
}
.gb-talk-state-active {
  color: #52c41a;
  font-weight: 600;
}
.gb-talk-error {
  color: #f5222d;
  margin-top: 6px;
}
.gb-talk-tip {
  color: #999;
  margin-top: 4px;
}
.gb-device-header {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-pack: justify;
  -ms-flex-pack: justify;
  justify-content: space-between;
  -webkit-box-align: start;
  -ms-flex-align: start;
  align-items: flex-start;
  -ms-flex-wrap: wrap;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 16px;
}
.gb-device-title {
  font-size: 16px;
  font-weight: 600;
}
.gb-device-desc {
  color: #999;
  font-size: 12px;
  margin-top: 6px;
}
.gb-device-tools {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -ms-flex-wrap: wrap;
  flex-wrap: wrap;
  gap: 12px;
}
.gb-device-auto {
  color: #666;
  font-size: 12px;
}
.gb-device-auto .ant-switch {
  margin-right: 6px;
}
.gb-device-summary {
  margin-bottom: 12px;
}
.gb-metric {
  background: #fafafa;
  border: 1px solid #f0f0f0;
  border-radius: 4px;
  padding: 12px 16px;
}
.gb-metric-label {
  color: #999;
  font-size: 12px;
}
.gb-metric-value {
  font-size: 20px;
  font-weight: 600;
  margin-top: 6px;
}
.gb-probe {
  color: #666;
  font-size: 12px;
  background: #fafafa;
  border: 1px solid #f0f0f0;
  border-radius: 4px;
  padding: 8px 12px;
}
.gb-split {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: stretch;
  -ms-flex-align: stretch;
  align-items: stretch;
  gap: 12px;
  margin-top: 14px;
}
.gb-split-pane {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  min-width: 0;
  background: #fff;
  border: 1px solid #f0f0f0;
  border-radius: 4px;
  padding: 12px;
}
.gb-device-pane {
  -webkit-box-flex: 0;
  -ms-flex: 0 0 380px;
  flex: 0 0 380px;
}
.gb-channel-pane {
  -webkit-box-flex: 1;
  -ms-flex: 1 1 auto;
  flex: 1 1 auto;
}
.gb-pane-header {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: justify;
  -ms-flex-pack: justify;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 10px;
}
.gb-section-title {
  font-size: 14px;
  font-weight: 600;
  color: #1f2d3d;
  line-height: 18px;
  padding-left: 10px;
  border-left: 3px solid #1890ff;
}
.gb-pane-scope {
  color: #555;
  font-size: 12px;
  max-width: 55%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  background: #f5f5f5;
  border-radius: 3px;
  padding: 2px 8px;
}
.gb-device-filter {
  margin-bottom: 10px;
}
.gb-device-filter .ant-input {
  width: 100%;
}
.gb-device-status-filter {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  margin-top: 8px;
}
.gb-device-status-filter .ant-radio-button-wrapper {
  -webkit-box-flex: 1;
  -ms-flex: 1 1 0px;
  flex: 1 1 0;
  padding: 0 4px;
  text-align: center;
  white-space: nowrap;
}
.gb-device-list {
  -webkit-box-flex: 1;
  -ms-flex: 1 1 auto;
  flex: 1 1 auto;
  height: 420px;
  overflow-y: auto;
  padding-right: 4px;
}
.gb-device-item {
  border: 1px solid #f0f0f0;
  border-radius: 4px;
  padding: 8px 10px;
  margin-bottom: 8px;
  cursor: pointer;
  -webkit-transition: border-color 0.2s, background 0.2s;
  transition: border-color 0.2s, background 0.2s;
}
.gb-device-item:hover {
  border-color: #91d5ff;
  background: #fafcff;
}
.gb-device-item-active {
  border-color: #1890ff;
  background: #e6f7ff;
}
.gb-device-item-all {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: justify;
  -ms-flex-pack: justify;
  justify-content: space-between;
}
.gb-device-item-title {
  font-size: 13px;
  font-weight: 600;
  color: #1f2d3d;
}
.gb-device-item-count {
  color: #999;
  font-size: 12px;
}
.gb-device-item-head {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 6px;
}
.gb-status-dot {
  -webkit-box-flex: 0;
  -ms-flex: none;
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 50%;
}
.gb-status-dot-online {
  background: #52c41a;
}
.gb-status-dot-offline {
  background: #ff4d4f;
}
.gb-device-item-code {
  -webkit-box-flex: 1;
  -ms-flex: 1;
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: #1f2d3d;
  font-size: 12px;
  font-weight: 600;
}
.gb-device-item-channels {
  -webkit-box-flex: 0;
  -ms-flex: none;
  flex: none;
  color: #1890ff;
  font-size: 11px;
  background: #e6f7ff;
  border-radius: 3px;
  padding: 1px 6px;
}
.gb-device-item-active .gb-device-item-channels {
  background: #d0e9ff;
}
.gb-device-item-foot,
.gb-device-item-meta {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: justify;
  -ms-flex-pack: justify;
  justify-content: space-between;
  gap: 8px;
  margin-top: 6px;
  color: #999;
  font-size: 11px;
  white-space: nowrap;
}
.gb-device-item-foot > span:first-child {
  overflow: hidden;
  text-overflow: ellipsis;
}
.gb-device-item-foot .gb-action-links {
  font-size: 12px;
}
.gb-device-item-foot .ant-divider-vertical {
  margin: 0 6px;
}
.gb-channel-filter {
  color: #666;
  font-size: 12px;
  margin-bottom: 10px;
  -webkit-box-pack: justify;
  -ms-flex-pack: justify;
  justify-content: space-between;
  -ms-flex-wrap: wrap;
  flex-wrap: wrap;
}
.gb-channel-filter,
.gb-channel-filter-left {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 12px;
}
.gb-channel-filter-left {
  min-width: 0;
}
.gb-action-links {
  display: -webkit-inline-box;
  display: -ms-inline-flexbox;
  display: inline-flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  white-space: nowrap;
}
.gb-table .ant-table-content {
  overflow-x: auto;
}
.gb-table .ant-table-content table {
  min-width: 1180px;
}
.gb-table .ant-table-tbody > tr > td,
.gb-table .ant-table-thead > tr > th {
  white-space: nowrap;
}
.gb-pane-pager,
.gb-table-pager {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-pack: end;
  -ms-flex-pack: end;
  justify-content: flex-end;
  padding-top: 8px;
}
.gb-device-row-selected {
  background: #e6f7ff;
}
.gb-channel-table .ant-table-tbody > tr {
  cursor: pointer;
}
@media (max-width: 1200px) {
  .gb-split {
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
  }
  .gb-device-pane {
    -webkit-box-flex: 0;
    -ms-flex: none;
    flex: none;
  }
  .gb-device-list {
    height: 220px;
  }
}
.gb-player-toolbar {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
  color: #666;
  font-size: 12px;
}
.gb-player-url {
  -webkit-box-flex: 1;
  -ms-flex: 1;
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: #999;
  font-size: 12px;
}
.gb-player-url-inline {
  margin-top: 10px;
  color: #91d5ff;
  font-size: 12px;
  word-break: break-all;
}
.gb-ptz-panel {
  margin-top: 12px;
  border-top: 1px solid #f0f0f0;
  padding-top: 10px;
  color: #666;
  font-size: 12px;
}
.gb-ptz-toolbar {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 10px;
  -ms-flex-wrap: wrap;
  flex-wrap: wrap;
  margin-bottom: 10px;
}
.gb-ptz-target {
  color: #999;
  max-width: 220px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.gb-ptz-body {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: start;
  -ms-flex-align: start;
  align-items: flex-start;
  gap: 20px;
  -ms-flex-wrap: wrap;
  flex-wrap: wrap;
}
.gb-ptz-pad {
  width: 190px;
}
.gb-ptz-row {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  gap: 4px;
  margin-bottom: 4px;
}
.gb-ptz-row .ant-btn {
  width: 60px;
  padding: 0 2px;
}
.gb-ptz-zoom {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  gap: 4px;
}
.gb-ptz-precise {
  -webkit-box-flex: 1;
  -ms-flex: 1;
  flex: 1;
  min-width: 260px;
}
.gb-ptz-readout {
  margin-bottom: 8px;
  color: #333;
}
.gb-ptz-inputs {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  gap: 6px;
  -ms-flex-wrap: wrap;
  flex-wrap: wrap;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
}
.gb-player-stage {
  position: relative;
  width: 100%;
  height: 540px;
  background: #000;
  overflow: hidden;
}
.gb-player-stage .player-wrapper,
.gb-player-stage .video-js,
.gb-player-stage .video-wrapper {
  width: 100%;
  height: 100%;
}
.gb-player-error {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  -webkit-box-pack: center;
  -ms-flex-pack: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.75);
  color: #fff;
  font-size: 14px;
  text-align: center;
  padding: 20px;
}
.gb-player-error,
.gb-event-toolbar {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
}
.gb-event-toolbar {
  -ms-flex-wrap: wrap;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 12px;
}
.gb-latest-position {
  margin-bottom: 12px;
  padding: 8px 12px;
  background: #e6f7ff;
  border: 1px solid #91d5ff;
  border-radius: 4px;
  color: #0958d9;
  font-size: 12px;
}
.gb-channel-name-cell {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 4px;
  min-width: 0;
}
.gb-channel-name-text {
  -webkit-box-flex: 0;
  -ms-flex: 0 1 auto;
  flex: 0 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.gb-channel-analysis-tag {
  -webkit-box-flex: 0;
  -ms-flex: 0 0 auto;
  flex: 0 0 auto;
  margin: 0;
  padding: 0 4px;
  font-size: 11px;
  line-height: 16px;
}
.gb-analysis-row {
  margin-bottom: 14px;
}
.gb-analysis-label {
  margin-bottom: 8px;
  color: #333;
  font-weight: 500;
}
.gb-analysis-models {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  gap: 6px;
  max-height: 240px;
  overflow-y: auto;
}
.gb-analysis-models .ant-checkbox-wrapper {
  margin-left: 0;
}
.gb-analysis-model-disabled {
  color: #999;
  font-size: 12px;
  margin-left: 4px;
}
.gb-analysis-empty {
  color: #999;
  font-size: 12px;
}
.gb-analysis-state {
  padding: 8px 10px;
  background: #fafafa;
  border: 1px solid #f0f0f0;
  border-radius: 4px;
  color: #555;
  font-size: 12px;
  word-break: break-all;
}
</style>

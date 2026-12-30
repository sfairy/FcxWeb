<template>
<div :class="{'gb-talk-panel-compact':compact}" class="gb-talk-panel">
  <div class="gb-talk-toolbar">
    <strong>
      {{ $t("SystemParams.GB28181Server.TalkControl") }}</strong>
      <span :title="deviceId" class="gb-talk-target">
        {{ deviceId }}</span>
        <a-select size="small" :disabled="active||starting" v-model="talkMode" style="width: 120px">
          <a-select-option value="talk">
            {{ $t("SystemParams.GB28181Server.TalkModeTalk") }}</a-select-option>
            <a-select-option value="broadcast">
              {{ $t("SystemParams.GB28181Server.TalkModeBroadcast") }}</a-select-option>
            </a-select>
            <template v-if="active">
              <a-button size="small" type="danger" @click="(clickEvent) => (stopTalk(false))">
                {{ " "+$t("SystemParams.GB28181Server.TalkStop")+" " }}</a-button>
              </template>
              <template v-else>
                <a-button size="small" type="primary" :loading="starting" @click="startTalk">
                  {{ " "+$t("SystemParams.GB28181Server.TalkStart")+" " }}</a-button>
                </template>
                <span :class="{'gb-talk-state-active':active}" class="gb-talk-state">
                  {{ " "+(active?$t("SystemParams.GB28181Server.TalkActive"):$t("SystemParams.GB28181Server.TalkIdle"))+" " }}
                </span>
              </div>
              <template v-if="error">
                <div class="gb-talk-error">
                  {{ error }}</div>
                </template>
                <template v-else>
                </template>
                <div class="gb-talk-tip">
                  {{ $t("SystemParams.GB28181Server.TalkTip") }}</div>
                </div>
</template>

<script>import * as systemApi from "@/api/services/systemApi.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
var numericValue = 160;
function resolveValue(value) {
  var numericValue2 = 0,
    localValue = value;
  localValue < 0 ? localValue = -localValue : numericValue2 = 128;
  localValue > 32767 && (localValue = 32767);
  localValue >>= 3;
  for (var numericValue3 = 0, numericValue4 = 32; numericValue3 < 7 && localValue >= numericValue4;) {
    numericValue3++;
    numericValue4 <<= 1;
  }
  return 85 ^ (numericValue2 | numericValue3 << 4 | localValue >> numericValue3 + 1 & 15);
}
function btoaResult(lengthValue) {
  for (var textValue = "", numericValue5 = 0; numericValue5 < lengthValue.length; numericValue5 += 32768) textValue += String.fromCharCode.apply(null, lengthValue.subarray(numericValue5, numericValue5 + 32768));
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
        } catch (localValue2) {}
        this.processor.onaudioprocess = null;
        this.processor = null;
      }
      if (this.source) {
        try {
          this.source.disconnect();
        } catch (localValue3) {}
        this.source = null;
      }
      if (this.stream && (this.stream.getTracks().forEach(function (item) {
        try {
          item.stop();
        } catch (localValue4) {}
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
              computedValue2 = resamplePosValue - floorValue,
              selectedValue2 = getChannelDataValue[floorValue] || 0,
              selectedValue3 = void 0 !== getChannelDataValue[floorValue + 1] ? getChannelDataValue[floorValue + 1] : selectedValue2;
            if (this.frame.push(Math.max(-1, Math.min(1, selectedValue2 + (selectedValue3 - selectedValue2) * computedValue2))), this.frame.length >= numericValue) {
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
      var componentInstance2 = this;
      if (!this.sending && this.active && this.queue.length) {
        for (var shiftValue = this.queue.shift(), uint8ArrayInstance = new Uint8Array(numericValue), numericValue6 = 0; numericValue6 < numericValue; numericValue6++) uint8ArrayInstance[numericValue6] = resolveValue(Math.round(32767 * shiftValue[numericValue6]));
        this.sending = true;
        systemApi.gb28181ServerPushTalkAudio({
          deviceId: this.deviceId,
          data: btoaResult(uint8ArrayInstance)
        }).then(function (entryValue) {
          var payloadOfValue2 = componentInstance2.payloadOf(entryValue);
          payloadOfValue2 && payloadOfValue2.code === 0 ? componentInstance2.failCount = 0 : componentInstance2.failCount++;
        }).catch(function () {
          componentInstance2.failCount++;
        }).finally(function () {
          componentInstance2.sending = false;
          componentInstance2.active && componentInstance2.queue.length && componentInstance2.flushQueue();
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
<style src="@legacy-styles/chunks/chunk-4b1a4b2e.css"></style>

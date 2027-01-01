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

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import * as systemApi from "@/api/services/SystemApi";
var numericValue = 160;
function resolveValue(this: any, fieldValueSecondary?: any) {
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
function btoaResult(this: any, lengthValue?: any) {
  for (var textValue = "", numericValueQuinary = 0; numericValueQuinary < lengthValue.length; numericValueQuinary += 32768) textValue += String.fromCharCode.apply(null, lengthValue.subarray(numericValueQuinary, numericValueQuinary + 32768));
  return btoa(textValue);
}
export default defineLooseComponent({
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
  data: function(this: any) {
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
  destroyed: function(this: any) {
    this.releaseAudio();
    this.active && (this.active = false, systemApi.gb28181ServerStopTalk({
      deviceId: this.deviceId
    }).catch(function(this: any) {}));
  },
  methods: {
    payloadOf: function(this: any, response?: any) {
      return response && void 0 !== response.data ? response.data : response;
    },
    releaseAudio: function(this: any) {
      if (this.processor) {
        try {
          this.processor.disconnect();
        } catch (currentValueSecondary: any) {}
        this.processor.onaudioprocess = null;
        this.processor = null;
      }
      if (this.source) {
        try {
          this.source.disconnect();
        } catch (currentValueTertiary: any) {}
        this.source = null;
      }
      if (this.stream && (this.stream.getTracks().forEach(function(this: any, entryItem?: any) {
        try {
          entryItem.stop();
        } catch (currentValueQuaternary: any) {}
      }), this.stream = null), this.audioContext) {
        var audioContextValue = this.audioContext;
        this.audioContext = null;
        audioContextValue.close && audioContextValue.close().catch(function(this: any) {});
      }
      this.frame = [];
      this.queue = [];
      this.sending = false;
      this.resamplePos = 0;
      this.failCount = 0;
    },
    startTalk: function(this: any) {
      var componentInstance = this;
      !this.deviceId || this.starting || this.active || (this.error = "", navigator.mediaDevices && navigator.mediaDevices.getUserMedia ? (this.starting = true, navigator.mediaDevices.getUserMedia({
        audio: {
          channelCount: 1,
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true
        }
      }).then(function(this: any, itemValue?: any) {
        return componentInstance.stream = itemValue, systemApi.gb28181ServerStartTalk({
          deviceId: componentInstance.deviceId,
          mode: componentInstance.talkMode
        }).then(function(this: any, currentValue?: any) {
          var payloadOfValue = componentInstance.payloadOf(currentValue);
          if (payloadOfValue && payloadOfValue.code !== 0) throw new Error(payloadOfValue.msg || payloadOfValue.result || "start talk failed");
          return itemValue;
        });
      }).then(function(this: any, fieldValue?: any) {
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
      }).catch(function(this: any, messageValue?: any) {
        componentInstance.releaseAudio();
        componentInstance.starting = false;
        componentInstance.active = false;
        componentInstance.error = messageValue && messageValue.message || componentInstance.$t("SystemParams.GB28181Server.TalkStartFailed");
      })) : this.error = this.$t("SystemParams.GB28181Server.TalkMicDenied"));
    },
    onAudioProcess: function(this: any, inputBufferValue?: any) {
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
    flushQueue: function(this: any) {
      var componentInstanceSecondary = this;
      if (!this.sending && this.active && this.queue.length) {
        for (var shiftValue = this.queue.shift(), uint8ArrayInstance = new Uint8Array(numericValue), numericValueSenary = 0; numericValueSenary < numericValue; numericValueSenary++) uint8ArrayInstance[numericValueSenary] = resolveValue(Math.round(32767 * shiftValue[numericValueSenary]));
        this.sending = true;
        systemApi.gb28181ServerPushTalkAudio({
          deviceId: this.deviceId,
          data: btoaResult(uint8ArrayInstance)
        }).then(function(this: any, entryValue?: any) {
          var payloadOfValueSecondary = componentInstanceSecondary.payloadOf(entryValue);
          payloadOfValueSecondary && payloadOfValueSecondary.code === 0 ? componentInstanceSecondary.failCount = 0 : componentInstanceSecondary.failCount++;
        }).catch(function(this: any) {
          componentInstanceSecondary.failCount++;
        }).finally(function(this: any) {
          componentInstanceSecondary.sending = false;
          componentInstanceSecondary.active && componentInstanceSecondary.queue.length && componentInstanceSecondary.flushQueue();
        });
      }
    },
    stopTalk: function(this: any, dataValue?: any) {
      if (this.active || this.starting) {
        this.active = false;
        this.releaseAudio();
        var deviceIdValue = this.deviceId;
        deviceIdValue && true !== dataValue && (systemApi.gb28181ServerStopTalk({
          deviceId: deviceIdValue
        }).catch(function(this: any) {}), this.$emit("change", false));
      }
    }
  }
});
</script>
<style src="@/styles/views/device/DeviceLibraryConfig.css"></style>

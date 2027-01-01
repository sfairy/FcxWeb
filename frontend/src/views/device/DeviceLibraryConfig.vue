<template>

<div class="gb-talk-panel" :class="{'gb-talk-panel-compact':compact}">
  <div class="gb-talk-toolbar">
    <strong>
      {{ $t('SystemParams.GB28181Server.TalkControl') }}</strong>
      <span class="gb-talk-target" :title="deviceId">
        {{ deviceId }}</span>
        <a-select style="width: 120px" size="small" :disabled="active||starting" v-model:value="talkMode">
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

<script setup lang="ts">
import { ref as __ref, computed as __computed, watch as __watch, provide as __provide, onMounted as __onMounted, onActivated as __onActivated, onBeforeUnmount as __onBeforeUnmount, onUnmounted as __onUnmounted, onUpdated as __onUpdated, onDeactivated as __onDeactivated, nextTick as __nextTick } from "vue";
import { useRoute as __useRoute, useRouter as __useRouter, onBeforeRouteLeave as __onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createVuexCompatible as __createVuexCompatible } from "@/stores/vuex-compat";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { eventBus as __eventBus } from "@/utils/event-bus";
import { createLegacyForm as __createLegacyForm } from "@/composables/useForm";
import * as systemApi from "@/api/services/SystemApi";
import type { DynamicValue } from "@/types/dynamic";
defineOptions({ name: "GB28181TalkPanel" });
const __propsDecl = defineProps({
  deviceId: {
    type: String,
    default: ""
  },
  compact: {
    type: Boolean,
    default: false
  }
});
const __emitDecl = defineEmits(["change"]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue { const parts = pathValue.split("."); let cur = obj; for (const part of parts) { if (cur == null) return undefined; cur = cur[part]; } return cur; }
var numericValue = 160;
function resolveValue(fieldValueSecondary?: DynamicValue) {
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
function btoaResult(lengthValue?: DynamicValue) {
  for (var textValue = "", numericValueQuinary = 0; numericValueQuinary < lengthValue.length; numericValueQuinary += 32768) textValue += String.fromCharCode.apply(null, lengthValue.subarray(numericValueQuinary, numericValueQuinary + 32768));
  return btoa(textValue);
}
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createVuexCompatible();
const deviceId = __computed(() => __propsDecl["deviceId"]);
const compact = __computed(() => __propsDecl["compact"]);
const talkMode = __ref(undefined);
const active = __ref(undefined);
const starting = __ref(undefined);
const error = __ref(undefined);
const audioContext = __ref(undefined);
const processor = __ref(undefined);
const stream = __ref(undefined);
const source = __ref(undefined);
const resamplePos = __ref(undefined);
const frame = __ref(undefined);
const queue = __ref(undefined);
const sending = __ref(undefined);
const failCount = __ref(undefined);
function payloadOf(response) {
return response && void 0 !== response.data ? response.data : response;
}
function releaseAudio() {
if (__vm.processor) {
  try {
    __vm.processor.disconnect();
  } catch (currentValueSecondary: DynamicValue) {}
  __vm.processor.onaudioprocess = null;
  __vm.processor = null;
}
if (__vm.source) {
  try {
    __vm.source.disconnect();
  } catch (currentValueTertiary: DynamicValue) {}
  __vm.source = null;
}
if (__vm.stream && (__vm.stream.getTracks().forEach(function (entryItem?: DynamicValue) {
  try {
    entryItem.stop();
  } catch (currentValueQuaternary: DynamicValue) {}
}), __vm.stream = null), __vm.audioContext) {
  var audioContextValue = __vm.audioContext;
  __vm.audioContext = null;
  audioContextValue.close && audioContextValue.close().catch(function () {});
}
__vm.frame = [];
__vm.queue = [];
__vm.sending = false;
__vm.resamplePos = 0;
__vm.failCount = 0;
}
function startTalk() {
var componentInstance = __vm;
!__vm.deviceId || __vm.starting || __vm.active || (__vm.error = "", navigator.mediaDevices && navigator.mediaDevices.getUserMedia ? (__vm.starting = true, navigator.mediaDevices.getUserMedia({
  audio: {
    channelCount: 1,
    echoCancellation: true,
    noiseSuppression: true,
    autoGainControl: true
  }
}).then(function (itemValue?: DynamicValue) {
  return componentInstance.stream = itemValue, systemApi.gb28181ServerStartTalk({
    deviceId: componentInstance.deviceId,
    mode: componentInstance.talkMode
  }).then(function (currentValue?: DynamicValue) {
    var payloadOfValue = componentInstance.payloadOf(currentValue);
    if (payloadOfValue && payloadOfValue.code !== 0) throw new Error(payloadOfValue.msg || payloadOfValue.result || "start talk failed");
    return itemValue;
  });
}).then(function (fieldValue?: DynamicValue) {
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
}).catch(function (messageValue?: DynamicValue) {
  componentInstance.releaseAudio();
  componentInstance.starting = false;
  componentInstance.active = false;
  componentInstance.error = messageValue && messageValue.message || componentInstance.$t("SystemParams.GB28181Server.TalkStartFailed");
})) : __vm.error = __vm.$t("SystemParams.GB28181Server.TalkMicDenied"));
}
function onAudioProcess(inputBufferValue) {
if (__vm.active) {
  var getChannelDataValue = inputBufferValue.inputBuffer.getChannelData(0);
  if (getChannelDataValue && getChannelDataValue.length && __vm.audioContext) {
    for (var computedValue = (__vm.audioContext.sampleRate || 44100) / 8000, resamplePosValue = __vm.resamplePos; resamplePosValue < getChannelDataValue.length;) {
      var floorValue = Math.floor(resamplePosValue),
        computedValueSecondary = resamplePosValue - floorValue,
        selectedValueSecondary = getChannelDataValue[floorValue] || 0,
        selectedValueTertiary = void 0 !== getChannelDataValue[floorValue + 1] ? getChannelDataValue[floorValue + 1] : selectedValueSecondary;
      if (__vm.frame.push(Math.max(-1, Math.min(1, selectedValueSecondary + (selectedValueTertiary - selectedValueSecondary) * computedValueSecondary))), __vm.frame.length >= numericValue) {
        var spliceValue = __vm.frame.splice(0, numericValue);
        __vm.queue.length >= 5 && __vm.queue.shift();
        __vm.queue.push(spliceValue);
        __vm.flushQueue();
      }
      resamplePosValue += computedValue;
    }
    __vm.resamplePos = resamplePosValue - getChannelDataValue.length;
  }
}
}
function flushQueue() {
var componentInstanceSecondary = __vm;
if (!__vm.sending && __vm.active && __vm.queue.length) {
  for (var shiftValue = __vm.queue.shift(), uint8ArrayInstance = new Uint8Array(numericValue), numericValueSenary = 0; numericValueSenary < numericValue; numericValueSenary++) uint8ArrayInstance[numericValueSenary] = resolveValue(Math.round(32767 * shiftValue[numericValueSenary]));
  __vm.sending = true;
  systemApi.gb28181ServerPushTalkAudio({
    deviceId: __vm.deviceId,
    data: btoaResult(uint8ArrayInstance)
  }).then(function (entryValue?: DynamicValue) {
    var payloadOfValueSecondary = componentInstanceSecondary.payloadOf(entryValue);
    payloadOfValueSecondary && payloadOfValueSecondary.code === 0 ? componentInstanceSecondary.failCount = 0 : componentInstanceSecondary.failCount++;
  }).catch(function () {
    componentInstanceSecondary.failCount++;
  }).finally(function () {
    componentInstanceSecondary.sending = false;
    componentInstanceSecondary.active && componentInstanceSecondary.queue.length && componentInstanceSecondary.flushQueue();
  });
}
}
function stopTalk(dataValue) {
if (__vm.active || __vm.starting) {
  __vm.active = false;
  __vm.releaseAudio();
  var deviceIdValue = __vm.deviceId;
  deviceIdValue && true !== dataValue && (systemApi.gb28181ServerStopTalk({
    deviceId: deviceIdValue
  }).catch(function () {}), __vm.$emit("change", false));
}
}
const __state: Record<string, DynamicValue> = {
  get deviceId() { return deviceId.value; },
  get compact() { return compact.value; },
  get talkMode() { return talkMode.value; },
  set talkMode(v: DynamicValue) { talkMode.value = v; },
  get active() { return active.value; },
  set active(v: DynamicValue) { active.value = v; },
  get starting() { return starting.value; },
  set starting(v: DynamicValue) { starting.value = v; },
  get error() { return error.value; },
  set error(v: DynamicValue) { error.value = v; },
  get audioContext() { return audioContext.value; },
  set audioContext(v: DynamicValue) { audioContext.value = v; },
  get processor() { return processor.value; },
  set processor(v: DynamicValue) { processor.value = v; },
  get stream() { return stream.value; },
  set stream(v: DynamicValue) { stream.value = v; },
  get source() { return source.value; },
  set source(v: DynamicValue) { source.value = v; },
  get resamplePos() { return resamplePos.value; },
  set resamplePos(v: DynamicValue) { resamplePos.value = v; },
  get frame() { return frame.value; },
  set frame(v: DynamicValue) { frame.value = v; },
  get queue() { return queue.value; },
  set queue(v: DynamicValue) { queue.value = v; },
  get sending() { return sending.value; },
  set sending(v: DynamicValue) { sending.value = v; },
  get failCount() { return failCount.value; },
  set failCount(v: DynamicValue) { failCount.value = v; },
  payloadOf: payloadOf,
  releaseAudio: releaseAudio,
  startTalk: startTalk,
  onAudioProcess: onAudioProcess,
  flushQueue: flushQueue,
  stopTalk: stopTalk,
};
const __refsList: Record<string, DynamicValue> = {};
const __refs = new Proxy({}, { get(_target, key) { if (typeof key !== "string") return undefined; const holder = __refsList[key]; return holder ? holder.value : undefined; }, set(_target, key, value) { if (typeof key === "string" && __refsList[key]) { __refsList[key].value = value; return true; } return false; } });
const __i18nProxy: DynamicValue = { get locale() { return __locale.value; }, set locale(v: DynamicValue) { __locale.value = v; }, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
const __vm: DynamicValue = new Proxy(__state, {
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
      if (desc && desc.set) { (target as DynamicValue)[key] = value; return true; }
      if (!(key in target)) { target[key] = value; return true; }
    }
    return true;
  }
});
talkMode.value = ("talk");
active.value = (false);
starting.value = (false);
error.value = ("");
audioContext.value = (null);
processor.value = (null);
stream.value = (null);
source.value = (null);
resamplePos.value = (0);
frame.value = ([]);
queue.value = ([]);
sending.value = (false);
failCount.value = (0);
__onUnmounted(function() {
__vm.releaseAudio();
__vm.active && (__vm.active = false, systemApi.gb28181ServerStopTalk({
  deviceId: __vm.deviceId
}).catch(function () {}));
});
defineExpose(__vm);
</script>
<style src="@/styles/views/device/DeviceLibraryConfig.css"></style>

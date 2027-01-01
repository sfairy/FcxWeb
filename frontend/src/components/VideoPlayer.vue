<template>

  <div class="video-player">
    <div v-if="mode === 'jessibuca'" ref="__ref_jessibuca" class="video-player__holder"></div>
    <video
      v-else-if="mode === 'flv' || mode === 'hls' || mode === 'mp4'"
      ref="__ref_video"
      class="video-player__video"
      controls
      autoplay
      muted
      playsinline
    ></video>
    <div v-else class="video-player__empty">暂不支持的播放地址：{{ src }}</div>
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
import type { DynamicValue } from "@/types/dynamic";
defineOptions({ name: "VideoPlayer" });
const __propsDecl = defineProps({
  src: {
    type: String,
    default: ""
  },
  type: {
    type: String,
    default: ""
  },
  // ws-flv | flv | hls | mp4
  height: {
    type: String,
    default: "360px"
  }
});
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createPiniaCompat();
const __ref_jessibuca = __ref(null);
const __ref_video = __ref(null);
const src = __computed(() => __propsDecl["src"]);
const type = __computed(() => __propsDecl["type"]);
const height = __computed(() => __propsDecl["height"]);
const player = __ref(undefined);
const mode = __ref(undefined);
const resolvedMode = __computed(function () {
  if (sfcVm.type) return sfcVm.type;
  const lowerSource = (sfcVm.src || "").toLowerCase();
  if (lowerSource.startsWith("ws") || lowerSource.indexOf(".flv") >= 0 && lowerSource.startsWith("ws")) return "ws-flv";
  if (lowerSource.indexOf(".m3u8") >= 0) return "hls";
  if (lowerSource.indexOf(".flv") >= 0) return "flv";
  return "mp4";
});
function destroy() {
  if (sfcVm.player) {
    try {
      sfcVm.player.destroy && sfcVm.player.destroy();
    } catch (caughtError: DynamicValue) {/* ignore */}
    sfcVm.player = null;
  }
}
function init() {
  sfcVm.destroy();
  if (!sfcVm.src) return;
  const mode = sfcVm.resolvedMode;
  sfcVm.mode = mode === "ws-flv" ? "jessibuca" : mode;
  if (mode === "ws-flv") {
    // 优先使用原项目 static/jessibuca/jessibuca.js 全局对象
    if (window.Jessibuca && sfcVm.$refs.jessibuca) {
      sfcVm.player = new window.Jessibuca({
        container: sfcVm.$refs.jessibuca,
        videoBuffer: 0.2,
        isResize: true,
        showBandwidth: true,
        decoding: "wasm"
      });
      sfcVm.player.play(sfcVm.src);
    }
    return;
  }
  const video = sfcVm.$refs.video;
  if (!video) return;
  if (mode === "flv") {
    import("flv.js").then((loadedModule?: DynamicValue) => {
      if (loadedModule.default && loadedModule.default.isSupported()) {
        sfcVm.player = loadedModule.default.createPlayer({
          type: "flv",
          url: sfcVm.src,
          isLive: true
        });
        sfcVm.player.attachMediaElement(video);
        sfcVm.player.load();
        sfcVm.player.play().catch(() => {});
      }
    });
  } else if (mode === "hls") {
    import("hls.js").then((loadedModuleSecondary?: DynamicValue) => {
      const Hls = loadedModuleSecondary.default;
      if (Hls && Hls.isSupported()) {
        sfcVm.player = new Hls();
        sfcVm.player.loadSource(sfcVm.src);
        sfcVm.player.attachMedia(video);
        video.play().catch(() => {});
      } else {
        video.src = sfcVm.src;
      }
    });
  } else {
    video.src = sfcVm.src;
    video.play().catch(() => {});
  }
}
const __state: Record<string, DynamicValue> = {
  get src() {return src.value;},
  get type() {return type.value;},
  get height() {return height.value;},
  get player() {return player.value;},
  set player(v: DynamicValue) {player.value = v;},
  get mode() {return mode.value;},
  set mode(v: DynamicValue) {mode.value = v;},
  get resolvedMode() {return resolvedMode.value;},
  destroy: destroy,
  init: init
};
const __refsList: Record<string, DynamicValue> = { "jessibuca": __ref_jessibuca, "video": __ref_video };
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
player.value = null;
mode.value = "mp4";
__watch(() => sfcVm["resolvedMode"], function (newValue: DynamicValue, oldValue: DynamicValue) {
  __nextTick(() => sfcVm.init());
});
__onMounted(function () {
  __nextTick(() => sfcVm.init());
});
__onBeforeUnmount(function () {
  sfcVm.destroy();
});
defineExpose(sfcVm);</script>
<style>
.video-player { width: 100%; background: #000; border-radius: 2px; overflow: hidden; }
.video-player__holder,
.video-player__video { width: 100%; height: 100%; min-height: 200px; }
.video-player__empty { color: #bbb; padding: 24px; text-align: center; }
</style>

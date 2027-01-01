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
import { ensureJessibucaAssets } from "@/utils/appLibraries";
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
  if (__state.type) return __state.type;
  const lowerSource = (__state.src || "").toLowerCase();
  if (lowerSource.startsWith("ws") || lowerSource.indexOf(".flv") >= 0 && lowerSource.startsWith("ws")) return "ws-flv";
  if (lowerSource.indexOf(".m3u8") >= 0) return "hls";
  if (lowerSource.indexOf(".flv") >= 0) return "flv";
  return "mp4";
});
let disposed = false;
let initSequence = 0;
function disposePlayer() {
  if (__state.player) {
    try {
      __state.player.destroy && __state.player.destroy();
    } catch {/* ignore */}
    __state.player = null;
  }
}
function destroy() {
  initSequence += 1;
  disposePlayer();
}
async function init() {
  disposePlayer();
  const requestId = ++initSequence;
  if (!__state.src) return;
  const mode = __state.resolvedMode;
  __state.mode = mode === "ws-flv" ? "jessibuca" : mode;
  await __nextTick();
  if (requestId !== initSequence || disposed) return;
  if (mode === "ws-flv") {
    try {
      await ensureJessibucaAssets();
    } catch {
      return;
    }
    if (requestId !== initSequence || disposed) return;
    const holder = __state.$refs.jessibuca;
    if (window.Jessibuca && holder) {
      const playerInstance = new window.Jessibuca({
        container: holder,
        videoBuffer: 0.2,
        isResize: true,
        showBandwidth: true,
        decoding: "wasm"
      });
      if (requestId !== initSequence || disposed) {
        try {
          playerInstance.destroy && playerInstance.destroy();
        } catch {/* ignore */}
        return;
      }
      __state.player = playerInstance;
      playerInstance.play(__state.src);
    }
    return;
  }
  const video = __state.$refs.video;
  if (!video) return;
  if (mode === "flv") {
    let loadedModule: DynamicValue;
    try {
      loadedModule = await import("flv.js");
    } catch {
      return;
    }
    if (requestId !== initSequence || disposed) return;
    const currentVideo = __state.$refs.video;
    if (!currentVideo) return;
    if (loadedModule.default && loadedModule.default.isSupported()) {
      const playerInstance = loadedModule.default.createPlayer({
        type: "flv",
        url: __state.src,
        isLive: true
      });
      if (requestId !== initSequence || disposed) {
        try {
          playerInstance.destroy && playerInstance.destroy();
        } catch {/* ignore */}
        return;
      }
      __state.player = playerInstance;
      playerInstance.attachMediaElement(currentVideo);
      playerInstance.load();
      playerInstance.play().catch(() => {});
    }
  } else if (mode === "hls") {
    let loadedModule: DynamicValue;
    try {
      loadedModule = await import("hls.js");
    } catch {
      return;
    }
    if (requestId !== initSequence || disposed) return;
    const currentVideo = __state.$refs.video;
    if (!currentVideo) return;
    const Hls = loadedModule.default;
    if (Hls && Hls.isSupported()) {
      const playerInstance = new Hls();
      if (requestId !== initSequence || disposed) {
        try {
          playerInstance.destroy && playerInstance.destroy();
        } catch {/* ignore */}
        return;
      }
      __state.player = playerInstance;
      playerInstance.loadSource(__state.src);
      playerInstance.attachMedia(currentVideo);
      currentVideo.play().catch(() => {});
    } else {
      currentVideo.src = __state.src;
      currentVideo.play().catch(() => {});
    }
  } else {
    video.src = __state.src;
    video.play().catch(() => {});
  }
}
const __state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return __refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return __eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => __createLegacyForm() }; }, 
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
  const __i18nProxy: DynamicValue = { get locale() { return __locale.value; }, set locale(v: DynamicValue) { __locale.value = v; }, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
player.value = null;
mode.value = "mp4";
__watch(() => [__state["src"], __state["resolvedMode"]], function () {
  void __nextTick(() => { void __state.init(); });
});
__onMounted(function () {
  void __nextTick(() => { void __state.init(); });
});
__onBeforeUnmount(function () {
  disposed = true;
  __state.destroy();
});
defineExpose(__state);</script>
<style>
.video-player { width: 100%; background: #000; border-radius: 2px; overflow: hidden; }
.video-player__holder,
.video-player__video { width: 100%; height: 100%; min-height: 200px; }
.video-player__empty { color: #bbb; padding: 24px; text-align: center; }
</style>

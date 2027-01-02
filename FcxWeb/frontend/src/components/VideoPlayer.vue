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
import { ref, computed, watch, provide, onMounted, onActivated, onBeforeUnmount, onUnmounted, onUpdated, onDeactivated, nextTick } from "vue";
import { useRoute, useRouter, onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat } from "@/composables/usePiniaCompat";
import { message, confirm, notification } from "@/utils/feedback";
import { eventBus } from "@/utils/event-bus";
import { createLegacyForm } from "@/composables/useForm";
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
const __route = useRoute();
const __router = useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = createPiniaCompat();
const __ref_jessibuca = ref(null);
const __ref_video = ref(null);
const src = computed(() => __propsDecl["src"]);
const type = computed(() => __propsDecl["type"]);
const height = computed(() => __propsDecl["height"]);
const player = ref(undefined);
const mode = ref(undefined);
const resolvedMode = computed(function () {
  if (state.type) return state.type;
  const lowerSource = (state.src || "").toLowerCase();
  if (lowerSource.startsWith("ws") || lowerSource.indexOf(".flv") >= 0 && lowerSource.startsWith("ws")) return "ws-flv";
  if (lowerSource.indexOf(".m3u8") >= 0) return "hls";
  if (lowerSource.indexOf(".flv") >= 0) return "flv";
  return "mp4";
});
let disposed = false;
let initSequence = 0;
function disposePlayer() {
  if (state.player) {
    try {
      state.player.destroy && state.player.destroy();
    } catch {/* ignore */}
    state.player = null;
  }
}
function destroy() {
  initSequence += 1;
  disposePlayer();
}
async function init() {
  disposePlayer();
  const requestId = ++initSequence;
  if (!state.src) return;
  const mode = state.resolvedMode;
  state.mode = mode === "ws-flv" ? "jessibuca" : mode;
  await nextTick();
  if (requestId !== initSequence || disposed) return;
  if (mode === "ws-flv") {
    try {
      await ensureJessibucaAssets();
    } catch {
      return;
    }
    if (requestId !== initSequence || disposed) return;
    const holder = state.$refs.jessibuca;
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
      state.player = playerInstance;
      playerInstance.play(state.src);
    }
    return;
  }
  const video = state.$refs.video;
  if (!video) return;
  if (mode === "flv") {
    let loadedModule: DynamicValue;
    try {
      loadedModule = await import("flv.js");
    } catch {
      return;
    }
    if (requestId !== initSequence || disposed) return;
    const currentVideo = state.$refs.video;
    if (!currentVideo) return;
    if (loadedModule.default && loadedModule.default.isSupported()) {
      const playerInstance = loadedModule.default.createPlayer({
        type: "flv",
        url: state.src,
        isLive: true
      });
      if (requestId !== initSequence || disposed) {
        try {
          playerInstance.destroy && playerInstance.destroy();
        } catch {/* ignore */}
        return;
      }
      state.player = playerInstance;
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
    const currentVideo = state.$refs.video;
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
      state.player = playerInstance;
      playerInstance.loadSource(state.src);
      playerInstance.attachMedia(currentVideo);
      currentVideo.play().catch(() => {});
    } else {
      currentVideo.src = state.src;
      currentVideo.play().catch(() => {});
    }
  } else {
    video.src = state.src;
    video.play().catch(() => {});
  }
}
const state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => createLegacyForm() }; }, 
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
const refsList: Record<string, DynamicValue> = { "jessibuca": __ref_jessibuca, "video": __ref_video };
const refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && refsList[key]) {refsList[key].value = value;return true;}return false;} });
  const __i18nProxy: DynamicValue = { get locale() { return __locale.value; }, set locale(v: DynamicValue) { __locale.value = v; }, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
player.value = null;
mode.value = "mp4";
watch(() => [state["src"], state["resolvedMode"]], function () {
  void nextTick(() => { void state.init(); });
});
onMounted(function () {
  void nextTick(() => { void state.init(); });
});
onBeforeUnmount(function () {
  disposed = true;
  state.destroy();
});
defineExpose(state);</script>
<style src="@/styles/components/videoplayer.css"></style>

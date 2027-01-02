<template>
  <div class="ism-live-player" :class="{ 'is-error': error, 'is-playing': playing, 'is-paused': showPauseIcon }">
    <video
      ref="videoEl"
      class="ism-live-player__video"
      :poster="poster || undefined"
      :muted="muted"
      :loop="loop"
      :controls="controls"
      playsinline
      preload="metadata"
      @playing="onPlaying"
      @waiting="onWaiting"
      @error="onVideoError"
    ></video>
    <div v-if="!src" class="ism-live-player__placeholder">
      <slot name="placeholder">
        <span class="ism-live-player__icon">▶</span>
        <span>{{ placeholderText || $t('editor.auto.liveVideo') }}</span>
      </slot>
    </div>
    <div v-else-if="error" class="ism-live-player__error">
      <span>{{ $t('editor.auto.videoLoadFailed') }}</span>
      <button type="button" class="ism-live-player__retry" @click.stop="reload">{{ $t('editor.auto.retry') }}</button>
    </div>
    <div v-if="showPauseIcon" class="ism-live-player__paused-overlay">
      <span class="ism-live-player__pause-icon">❚❚</span>
    </div>
    <slot name="overlay"></slot>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { useI18nLocale } from "@/composables/useI18nLocale";
const { t } = useI18nLocale();

defineOptions({ name: "LivePlayer" });

const props = withDefaults(
  defineProps<{
    src?: string;
    poster?: string;
    autoplay?: boolean;
    loop?: boolean;
    muted?: boolean;
    controls?: boolean;
    fit?: "cover" | "contain" | "fill";
    paused?: boolean;
    placeholderText?: string;
    /** 变化时强制重建播放器 */
    reloadToken?: string | number;
    /** 封面降级提示 */
    fallbackText?: string;
  }>(),
  {
    src: "",
    poster: "",
    autoplay: true,
    loop: true,
    muted: true,
    controls: false,
    fit: "cover",
    paused: false,
    placeholderText: "",
    reloadToken: 0,
    fallbackText: ""
  }
);

const emit = defineEmits<{
  (event: "playing"): void;
  (event: "error", message: string): void;
  (event: "ended"): void;
}>();

const videoEl = ref<HTMLVideoElement | null>(null);
const playing = ref(false);
const error = ref(false);
const showPauseIcon = computed(() => props.paused);

let flvPlayer: any = null;
let hlsPlayer: any = null;
let reconnectTimer: ReturnType<typeof setTimeout> | null = null;
let disposed = false;
let instanceToken = 0;
let retryCount = 0;

function detectMode(): "flv" | "hls" | "video" {
  const lower = String(props.src || "").toLowerCase().split("?")[0];
  if (lower.endsWith(".flv") || lower.includes(".flv") || lower.startsWith("ws://") || lower.startsWith("wss://")) return "flv";
  if (lower.endsWith(".m3u8") || lower.includes(".m3u8")) return "hls";
  return "video";
}

function destroyPlayers() {
  if (flvPlayer) {
    try {
      flvPlayer.pause?.();
      flvPlayer.unload?.();
      flvPlayer.detachMediaElement?.();
      flvPlayer.destroy?.();
    } catch {
      /* ignore */
    }
    flvPlayer = null;
  }
  if (hlsPlayer) {
    try {
      hlsPlayer.destroy?.();
    } catch {
      /* ignore */
    }
    hlsPlayer = null;
  }
  if (reconnectTimer) {
    clearTimeout(reconnectTimer);
    reconnectTimer = null;
  }
}

function scheduleReconnect() {
  if (disposed || retryCount >= 3) return;
  retryCount++;
  const delay = 1500 * retryCount;
  reconnectTimer = setTimeout(() => {
    if (!disposed) initPlayer();
  }, delay);
}

async function initPlayer() {
  destroyPlayers();
  error.value = false;
  playing.value = false;
  const token = ++instanceToken;
  if (!props.src) return;
  await nextTick();
  const video = videoEl.value;
  if (!video || token !== instanceToken || disposed) return;
  const mode = detectMode();
  try {
    if (mode === "flv") {
      let flvModule: any;
      try {
        flvModule = await import("flv.js");
      } catch {
        flvModule = null;
      }
      if (token !== instanceToken || disposed) return;
      const flvjs = flvModule?.default || flvModule;
      if (flvjs?.isSupported?.() && !String(props.src).startsWith("ws")) {
        flvPlayer = flvjs.createPlayer({ type: "flv", url: props.src, isLive: true }, { enableStashBuffer: false, autoCleanupSourceBuffer: true });
        flvPlayer.attachMediaElement(video);
        flvPlayer.on?.("error", onPlayerError);
        flvPlayer.load();
        if (props.autoplay) flvPlayer.play?.()?.catch?.(() => undefined);
      } else {
        // ws-flv 或 flv.js 不支持时由浏览器原生尝试
        video.src = props.src;
        if (props.autoplay) await video.play().catch(() => undefined);
      }
    } else if (mode === "hls") {
      let hlsModule: any;
      try {
        hlsModule = await import("hls.js");
      } catch {
        hlsModule = null;
      }
      if (token !== instanceToken || disposed) return;
      const Hls = hlsModule?.default || hlsModule;
      if (Hls?.isSupported?.()) {
        hlsPlayer = new Hls({ enableWorker: true, lowLatencyMode: true });
        hlsPlayer.loadSource(props.src);
        hlsPlayer.attachMedia(video);
        hlsPlayer.on?.(Hls.Events?.ERROR || "hlsError", (_evt: any, data: any) => {
          if (data?.fatal) onPlayerError(data);
        });
        if (props.autoplay) await video.play().catch(() => undefined);
      } else {
        video.src = props.src;
        if (props.autoplay) await video.play().catch(() => undefined);
      }
    } else {
      video.src = props.src;
      if (props.autoplay) await video.play().catch(() => undefined);
    }
  } catch {
    scheduleReconnect();
  }
}

function onPlayerError() {
  error.value = true;
  emit("error", t('editor.auto.videoPlaybackFailed'));
  scheduleReconnect();
}

function onVideoError() {
  if (!props.src) return;
  onPlayerError();
}

function onPlaying() {
  playing.value = true;
  error.value = false;
  retryCount = 0;
  emit("playing");
}

function onWaiting() {
  playing.value = false;
}

function play() {
  if (!props.src) return;
  if (flvPlayer) flvPlayer.play?.()?.catch?.(() => undefined);
  else videoEl.value?.play().catch(() => undefined);
}

function pause() {
  if (flvPlayer) flvPlayer.pause?.();
  else videoEl.value?.pause();
  playing.value = false;
}

function reload() {
  retryCount = 0;
  initPlayer();
}

watch(
  () => [props.src, props.reloadToken],
  () => {
    retryCount = 0;
    initPlayer();
  }
);

watch(
  () => props.paused,
  (value) => {
    if (value) pause();
    else if (props.autoplay) play();
  }
);

watch(
  () => [props.muted, props.loop],
  () => {
    const video = videoEl.value;
    if (!video) return;
    video.muted = props.muted;
    video.loop = props.loop;
  }
);

onMounted(() => initPlayer());
onBeforeUnmount(() => {
  disposed = true;
  instanceToken++;
  destroyPlayers();
});

defineExpose({ play, pause, reload });
</script>

<style src="@/styles/views/device/editor/shared/components/LivePlayer.css" scoped></style>

import { defineComponent, h, onMounted, onBeforeUnmount, ref, watch, nextTick } from "vue";
import type { DynamicValue } from "@/types/dynamic";
import { ensureLivePlayerAssets } from "@/utils/appLibraries";

/**
 * Vue 3 版 LivePlayer 外壳。
 *
 * public/static/player/player-component.min.js 是 Vue 2 编译产物（依赖
 * _c/_v/_s/$createElement 等 Vue 2 运行时），直接在 Vue 3 中渲染会触发
 * “Invalid vnode type / vnode is null” 一类错误。这里改用同一套
 * player-lib（videojs + flvjs/webrtc tech）在 Vue 3 下创建播放器。
 */
function normalizeSrc(raw: string): string {
  const value = String(raw || "").trim();
  if (!value) return "";
  if (value.startsWith("//")) return window.location.protocol + value;
  if (value.startsWith("/")) return `${window.location.protocol}//${window.location.host}${value}`;
  return value;
}

function streamInfo(src: string): { type: string; techOrder: string[]; flv: boolean; webrtc: boolean; hls: boolean } {
  const lower = src.toLowerCase();
  const webrtc = lower.startsWith("webrtc");
  const flv = (lower.startsWith("http") || lower.startsWith("ws")) && /\.flv(\?|$)/.test(lower);
  const hls = /\.m3u8(\?|$)/.test(lower);
  let type = "video/mp4";
  const techOrder = ["html5"];
  if (webrtc) {
    type = "video/webrtc";
    techOrder.unshift("webrtc");
  } else if (flv) {
    type = "video/x-flv";
    techOrder.unshift("flvjs");
  } else if (hls) {
    type = "application/x-mpegURL";
  }
  return { type, techOrder, flv, webrtc, hls };
}

export const EasyPlayer: DynamicValue = defineComponent({
  name: "LivePlayer",
  inheritAttrs: false,
  props: {
    videoUrl: { type: String, default: "" },
    videoTitle: { type: String, default: "" },
    poster: { type: String, default: "" },
    alt: { type: String, default: "无信号" },
    aspect: { type: String, default: "16:9" },
    autoplay: { type: Boolean, default: true },
    live: { type: Boolean, default: false },
    muted: { type: Boolean, default: true },
    controls: { type: Boolean, default: true },
    stretch: { type: Boolean, default: false },
    loop: { type: Boolean, default: false },
    debug: { type: Boolean, default: false },
    cors: { type: Boolean, default: true },
    withCredentials: { type: Boolean, default: false },
    customButtons: { type: String, default: "" }
  },
  setup(props: DynamicValue, { slots }: DynamicValue) {
    const innerRef = ref<HTMLElement | null>(null);
    const showSlot = ref(false);
    let player: DynamicValue = null;
    let disposed = false;
    let sequence = 0;

    function disposePlayer() {
      if (player) {
        try {
          player.dispose && player.dispose();
        } catch {
          // ignore dispose failures
        }
        player = null;
      }
      showSlot.value = false;
    }

    function wrapperStyle(): Record<string, string> {
      const aspect = String(props.aspect || "");
      if (aspect === "100%" || aspect === "fullscreen") {
        return { width: "100%", height: "100%", position: "relative" };
      }
      const parts = aspect.split(":");
      const width = parseInt(parts[0], 10) || 16;
      const height = parseInt(parts[1], 10) || 9;
      return { paddingBottom: `${(height / width) * 100}%`, position: "relative", width: "100%", overflow: "hidden" };
    }

    async function init() {
      const token = ++sequence;
      disposePlayer();
      const src = normalizeSrc(String(props.videoUrl || ""));
      if (!src) return;
      try {
        await ensureLivePlayerAssets();
      } catch {
        return;
      }
      if (disposed || token !== sequence) return;
      await nextTick();
      const holder = innerRef.value;
      if (!holder || disposed || token !== sequence) return;
      const videojs: DynamicValue = (window as DynamicValue).videojs;
      if (!videojs) return;

      holder.innerHTML = "";
      const video = document.createElement("video");
      video.className = "video-js vjs-default-skin vjs-big-play-centered";
      video.setAttribute("playsinline", "");
      video.setAttribute("webkit-playsinline", "");
      video.setAttribute("x-webkit-airplay", "allow");
      video.setAttribute("x5-playsinline", "");
      video.setAttribute("preload", "auto");
      video.style.width = "100%";
      video.style.height = "100%";
      if (props.poster) video.setAttribute("poster", String(props.poster));
      if (props.stretch) video.style.objectFit = "fill";
      const source = document.createElement("source");
      const info = streamInfo(src);
      source.setAttribute("src", src);
      source.setAttribute("type", info.type);
      video.appendChild(source);
      holder.appendChild(video);

      const common: DynamicValue = {
        controls: props.controls,
        autoplay: props.autoplay,
        muted: props.muted,
        loop: props.loop,
        stretch: props.stretch,
        techOrder: info.techOrder
      };
      if (info.flv) {
        common.flvjs = {
          mediaDataSource: {
            isLive: props.live,
            cors: props.cors,
            withCredentials: props.withCredentials
          },
          config: { enableWorker: false, enableStashBuffer: false }
        };
      }
      if (info.webrtc) {
        common.webrtc = { debug: props.debug, autoplay: props.autoplay };
      }

      try {
        player = videojs(video, common);
      } catch {
        disposePlayer();
        return;
      }
      if (disposed || token !== sequence) {
        disposePlayer();
        return;
      }
      showSlot.value = true;
      player.one("ready", () => {
        if (disposed || token !== sequence) return;
        if (props.muted) {
          try {
            player.muted(true);
          } catch {
            // ignore
          }
        }
        if (props.autoplay) {
          try {
            const playResult = player.play && player.play();
            if (playResult && typeof playResult.catch === "function") playResult.catch(() => {});
          } catch {
            // ignore autoplay failures
          }
        }
      });
    }

    onMounted(() => {
      void init();
    });

    watch(
      () => props.videoUrl,
      () => {
        void init();
      }
    );

    onBeforeUnmount(() => {
      disposed = true;
      sequence += 1;
      disposePlayer();
    });

    return () => {
      const slotsNode = showSlot.value && slots.default ? slots.default() : null;
      const titleNode = props.videoTitle
        ? h("span", { class: "video-title", title: String(props.videoTitle) }, String(props.videoTitle))
        : null;
      return h("div", { class: "player-wrapper" }, [
        h(
          "div",
          { class: ["video-wrapper", { "video-wrapper-stretch": props.stretch }], style: wrapperStyle() },
          [
            h("div", { ref: innerRef, class: ["video-inner", { live: props.live }], style: { position: "absolute", top: "0", bottom: "0", left: "0", right: "0" } }),
            h("div", { class: "video-slot", style: { display: showSlot.value ? "block" : "none" } }, slotsNode),
            titleNode
          ]
        )
      ]);
    };
  }
});
export const LivePlayer: DynamicValue = EasyPlayer;
export default EasyPlayer;

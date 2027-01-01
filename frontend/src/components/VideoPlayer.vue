<template>
  <div class="video-player">
    <div v-if="mode === 'jessibuca'" ref="jessibuca" class="video-player__holder"></div>
    <video
      v-else-if="mode === 'flv' || mode === 'hls' || mode === 'mp4'"
      ref="video"
      class="video-player__video"
      controls
      autoplay
      muted
      playsinline
    ></video>
    <div v-else class="video-player__empty">暂不支持的播放地址：{{ src }}</div>
  </div>
</template>

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
// 视频播放器：按地址自动选择 Jessibuca(wasm WS/FLV/WebRTC)、flv.js 或 hls.js。
export default defineLooseComponent({
  name: "VideoPlayer",
  props: {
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
  },
  data() {
    return {
      player: null,
      mode: "mp4"
    };
  },
  computed: {
    resolvedMode() {
      if (this.type) return this.type;
      const lowerSource = (this.src || "").toLowerCase();
      if (lowerSource.startsWith("ws") || lowerSource.indexOf(".flv") >= 0 && lowerSource.startsWith("ws")) return "ws-flv";
      if (lowerSource.indexOf(".m3u8") >= 0) return "hls";
      if (lowerSource.indexOf(".flv") >= 0) return "flv";
      return "mp4";
    }
  },
  watch: {
    src: {
      immediate: true,
      handler() {
        this.$nextTick(() => this.init());
      }
    },
    resolvedMode() {
      this.$nextTick(() => this.init());
    }
  },
  mounted() {
    this.$nextTick(() => this.init());
  },
  beforeDestroy() {
    this.destroy();
  },
  methods: {
    destroy() {
      if (this.player) {
        try {
          this.player.destroy && this.player.destroy();
        } catch (caughtError: any) {/* ignore */}
        this.player = null;
      }
    },
    init() {
      this.destroy();
      if (!this.src) return;
      const mode = this.resolvedMode;
      this.mode = mode === "ws-flv" ? "jessibuca" : mode;
      if (mode === "ws-flv") {
        // 优先使用原项目 static/jessibuca/jessibuca.js 全局对象
        if (window.Jessibuca && this.$refs.jessibuca) {
          this.player = new window.Jessibuca({
            container: this.$refs.jessibuca,
            videoBuffer: 0.2,
            isResize: true,
            showBandwidth: true,
            decoding: "wasm"
          });
          this.player.play(this.src);
        }
        return;
      }
      const video = this.$refs.video;
      if (!video) return;
      if (mode === "flv") {
        import("flv.js").then((loadedModule?: any) => {
          if (loadedModule.default && loadedModule.default.isSupported()) {
            this.player = loadedModule.default.createPlayer({
              type: "flv",
              url: this.src,
              isLive: true
            });
            this.player.attachMediaElement(video);
            this.player.load();
            this.player.play().catch(() => {});
          }
        });
      } else if (mode === "hls") {
        import("hls.js").then((loadedModuleSecondary?: any) => {
          const Hls = loadedModuleSecondary.default;
          if (Hls && Hls.isSupported()) {
            this.player = new Hls();
            this.player.loadSource(this.src);
            this.player.attachMedia(video);
            video.play().catch(() => {});
          } else {
            video.src = this.src;
          }
        });
      } else {
        video.src = this.src;
        video.play().catch(() => {});
      }
    }
  }
});
</script>
<style scoped>
.video-player { width: 100%; background: #000; border-radius: 2px; overflow: hidden; }
.video-player__holder,
.video-player__video { width: 100%; height: 100%; min-height: 200px; }
.video-player__empty { color: #bbb; padding: 24px; text-align: center; }
</style>

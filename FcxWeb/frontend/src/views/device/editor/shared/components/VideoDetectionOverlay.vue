<template>
  <div class="ism-detection-overlay video-detection-overlay detection-overlay" :class="{ 'is-visible': visible && boxes.length > 0 }">
    <div
      v-for="(box, index) in normalizedBoxes"
      :key="`${box.label || 'box'}-${index}`"
      class="ism-detection-box video-detection-box detection-box"
      :style="{
        left: `${box.x * 100}%`,
        top: `${box.y * 100}%`,
        width: `${box.w * 100}%`,
        height: `${box.h * 100}%`,
        borderColor: box.color || '#00ff9d',
        boxShadow: `0 0 8px ${box.color || '#00ff9d'}88`
      }"
    >
      <span v-if="showLabels" class="ism-detection-label video-detection-label detection-label" :style="{ background: box.color || '#00ff9d' }">
        {{ box.label || $t('editor.auto.target') }}{{ box.confidence !== undefined ? ` ${Math.round(Number(box.confidence) * 100)}%` : '' }}
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";

defineOptions({ name: "VideoDetectionOverlay" });

interface DetectionBox {
  x: number;
  y: number;
  w?: number;
  h?: number;
  width?: number;
  height?: number;
  label?: string;
  confidence?: number;
  color?: string;
  /** 像素坐标模式 */
  pixel?: boolean;
}

const props = withDefaults(
  defineProps<{
    boxes?: DetectionBox[];
    visible?: boolean;
    showLabels?: boolean;
    /** 视频分辨率/容器尺寸，用于把像素坐标归一化 */
    videoWidth?: number;
    videoHeight?: number;
  }>(),
  {
    boxes: () => [],
    visible: true,
    showLabels: true,
    videoWidth: 1920,
    videoHeight: 1080
  }
);

const normalizedBoxes = computed(() => {
  const vw = Math.max(1, Number(props.videoWidth) || 1);
  const vh = Math.max(1, Number(props.videoHeight) || 1);
  return (Array.isArray(props.boxes) ? props.boxes : []).map((raw) => {
    const x = Number(raw.x) || 0;
    const y = Number(raw.y) || 0;
    const w = Number(raw.w ?? raw.width ?? 0);
    const h = Number(raw.h ?? raw.height ?? 0);
    const pixel = raw.pixel || w > 1 || h > 1 || x > 1 || y > 1;
    if (pixel) {
      return { ...raw, x: x / vw, y: y / vh, w: w / vw, h: h / vh };
    }
    return { ...raw, x, y, w, h };
  });
});
</script>

<style src="@/styles/views/device/editor/shared/components/VideoDetectionOverlay.css" scoped></style>

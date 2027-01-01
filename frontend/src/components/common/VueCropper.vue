<template>
  <div class="vue-cropper">
    <img ref="imageRef" :src="srcUrl" alt="crop" />
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
import Cropper from "cropperjs";
import type { DynamicValue } from "@/types/dynamic";

const props = withDefaults(defineProps<{
  img?: string | Blob;
  showInfo?: boolean;
  autoCrop?: boolean;
  autoCropWidth?: number;
  autoCropHeight?: number;
  fixedBox?: boolean;
}>(), {
  img: "",
  showInfo: false,
  autoCrop: true,
  autoCropWidth: 0,
  autoCropHeight: 0,
  fixedBox: false
});
const emit = defineEmits<{ realTime: [payload: { w: number; h: number }] }>();

const imageRef = ref<HTMLImageElement | null>(null);
let cropper: DynamicValue = null;
let objectUrl = "";
const scale = ref(1);

const srcUrl = computed(() => {
  if (typeof props.img === "string") return props.img;
  if (props.img instanceof Blob) {
    if (objectUrl) URL.revokeObjectURL(objectUrl);
    objectUrl = URL.createObjectURL(props.img);
    return objectUrl;
  }
  return "";
});

function init() {
  if (!srcUrl.value || !imageRef.value) return;
  if (cropper) {
    cropper.replace(srcUrl.value);
    return;
  }
  const options: DynamicValue = {
    viewMode: 1,
    dragMode: "move",
    autoCrop: props.autoCrop,
    fixedBox: props.fixedBox,
    background: false
  };
  if (props.autoCropWidth > 0) options.autoCropArea = 1;
  if (props.autoCropWidth > 0 && props.autoCropHeight > 0) options.aspectRatio = props.autoCropWidth / props.autoCropHeight;
  cropper = new Cropper(imageRef.value, options);
  cropper.$cropper = cropper;
  if (props.showInfo) emit("realTime", { w: props.autoCropWidth, h: props.autoCropHeight });
}

function changeScale(step = 1) {
  if (!cropper) return;
  const next = Math.max(0.1, scale.value + (step > 0 ? 0.1 : -0.1));
  cropper.zoom(next / scale.value - 1);
  scale.value = next;
}
function rotateLeft() { if (cropper?.rotate) cropper.rotate(-90); }
function rotateRight() { if (cropper?.rotate) cropper.rotate(90); }
function getCropBlob(callback?: (blob: Blob | null) => void) {
  if (cropper?.getCroppedCanvas) {
    const canvas = cropper.getCroppedCanvas();
    if (canvas?.toBlob) { canvas.toBlob((blob: Blob | null) => callback?.(blob)); return; }
  }
  callback?.(null);
}
function getCropData(callback?: (data: string) => void) {
  if (cropper?.getCroppedCanvas) {
    const canvas = cropper.getCroppedCanvas();
    if (canvas && callback) { callback(canvas.toDataURL("image/png")); return; }
  }
  callback?.("");
}

watch(srcUrl, () => init());
onMounted(() => init());
onBeforeUnmount(() => {
  if (cropper) { cropper.destroy(); cropper = null; }
  if (objectUrl) { URL.revokeObjectURL(objectUrl); objectUrl = ""; }
});

defineExpose({ changeScale, rotateLeft, rotateRight, getCropBlob, getCropData });
</script>

<style>
.vue-cropper { width: 100%; height: 100%; }
.vue-cropper img { display: block; max-width: 100%; }
</style>

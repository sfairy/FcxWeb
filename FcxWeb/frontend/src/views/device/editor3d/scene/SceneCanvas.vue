<template>
  <div ref="containerRef" class="scene-canvas-root" :class="{ 'is-runtime': !editMode, 'is-pipe-mode': drawPipeMode }">
    <canvas ref="canvasRef" class="scene-canvas-webgl"></canvas>
    <div class="overlay-2d-layer"></div>

    <div v-if="editMode && selectedId && selectedName" class="selected-indicator">
      <i class="fas fa-hand-pointer" style="margin-right: 6px"></i>{{ selectedName }}
    </div>

    <!-- 3D 场景内的 2D/UI/媒体/网页叠加层 -->
    <div
      v-for="item in overlayItems"
      :key="item.object.id"
      class="scene-overlay-item"
      :class="{
        selected: editMode && item.object.id === selectedId,
        runtime: !editMode,
        [`overlay-${item.kind}`]: true
      }"
      :style="item.style"
      @pointerdown.stop="onOverlayPointerDown($event, item)"
      @click.stop="onOverlayClick(item)"
    >
      <template v-if="item.kind === 'uiLabel'">
        <div class="scene-ui-label" :style="labelStyle(item.object)">
          {{ item.object.textContent || item.object.name || $t('editor.auto.uiLabel') }}
        </div>
      </template>

      <template v-else-if="item.kind === 'uiImage'">
        <img v-if="item.object.imageUrl || item.object.mediaUrl" class="scene-ui-image" :src="item.object.imageUrl || item.object.mediaUrl" :alt="item.object.name" draggable="false" />
        <div v-else class="scene-ui-placeholder">
          <span>{{ item.object.name || $t('editor.auto.uiImage') }}</span>
        </div>
      </template>

      <template v-else-if="item.kind === 'webEmbed'">
        <iframe
          v-if="item.object.webUrl || item.object.mediaUrl"
          class="scene-web-embed"
          :src="item.object.webUrl || item.object.mediaUrl"
          frameborder="0"
          :title="item.object.name || $t('editor.auto.webEmbed')"
        ></iframe>
        <div v-else class="scene-ui-placeholder">
          <span>{{ $t('editor.auto.pleaseConfigureTheWebAddress') }}</span>
        </div>
      </template>

      <template v-else-if="item.kind === 'video'">
        <LivePlayer
          :src="item.object.videoUrl || item.object.mediaUrl || ''"
          :poster="item.object.imageUrl || ''"
          :autoplay="item.object.mediaAutoplay !== false"
          :loop="item.object.mediaLoop !== false"
          :muted="item.object.mediaMuted !== false"
          :controls="!editMode"
          :placeholder-text="item.object.name || $t('editor.auto.liveVideoTitle')"
        />
      </template>

      <template v-else-if="item.kind === '2d'">
        <ISM2DNodeRenderer
          :object="item.object"
          :edit-mode="editMode"
          :selected="editMode && item.object.id === selectedId"
          @trigger="(payload: any) => on2DTrigger(item.object, payload)"
          @navigate="(payload: any) => on2DTrigger(item.object, payload)"
        />
      </template>

      <template v-if="editMode && item.object.id === selectedId">
        <span class="scene-overlay-badge">{{ item.title }}</span>
        <span class="scene-overlay-handle" :title="$t('editor.auto.dragToResize')" @pointerdown.stop="onResizeStart($event, item)"></span>
      </template>
    </div>

    <!-- 流动管道绘制辅助 -->
    <div v-if="drawPipeMode" class="scene-pipe-tip">
      <span>{{ $t('editor.auto.flowPipeNodeAddedPrefix') }}{{ drawPoints.length }}{{ $t('editor.auto.flowPipeNodeAddedSuffix') }}</span>
      <span>{{ $t('editor.auto.flowPipeFinishHint') }}</span>
    </div>

    <div v-if="emptyTip" class="scene-empty-tip">
      <div class="scene-empty-title">{{ emptyTip }}</div>
    </div>

    <svg viewBox="0 0 70 70" xmlns="http://www.w3.org/2000/svg" class="axis-indicator">
      <circle cx="35" cy="35" r="4" fill="#13c2c2" fill-opacity="0.85"></circle>
      <line x1="35" y1="35" x2="35" y2="8" stroke="#00ffcc" stroke-width="2.2"></line>
      <text x="30" y="10" fill="#00ffcc" font-size="10" font-family="Arial">Y</text>
      <line x1="35" y1="35" x2="10" y2="46" stroke="#6655ff" stroke-width="2.2"></line>
      <text x="3" y="50" fill="#6655ff" font-size="10" font-family="Arial">Z</text>
      <line x1="35" y1="35" x2="58" y2="52" stroke="#ff3399" stroke-width="2.2"></line>
      <text x="60" y="56" fill="#ff3399" font-size="10" font-family="Arial">X</text>
    </svg>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, reactive, ref, watch } from "vue";
import * as THREE from "three";
import type { AnyRec, Display3DSceneSettings } from "@/views/device/editor/shared/legacyTypes";
import { ThreeSceneEngine } from "./engine";
import type { TransformToolMode } from "./transformRig";
import type { CameraPreset } from "./cameraViews";
import ISM2DNodeRenderer from "./ISM2DNodeRenderer.vue";
import LivePlayer from "@/views/device/editor/shared/components/LivePlayer.vue";
import { useI18nLocale } from "@/composables/useI18nLocale";
const { t } = useI18nLocale();

defineOptions({ name: "SceneCanvas3D" });

const props = withDefaults(
  defineProps<{
    objects: AnyRec[];
    settings: Display3DSceneSettings;
    selectedId?: string | null;
    editMode?: boolean;
    runtimeEnabled?: boolean;
    toolMode?: TransformToolMode;
    drawPipeMode?: boolean;
    emptyTip?: string;
  }>(),
  {
    selectedId: null,
    editMode: true,
    runtimeEnabled: false,
    toolMode: "select",
    drawPipeMode: false,
    emptyTip: ""
  }
);

const emit = defineEmits<{
  (e: "select", id: string | null): void;
  (e: "transform-start", id: string): void;
  (e: "transform-change", id: string, patch: AnyRec): void;
  (e: "transform-end", id: string): void;
  (e: "gltf-animations", id: string, clips: string[]): void;
  (e: "gltf-error", id: string, error: unknown): void;
  (e: "object-event", id: string, eventName: string): void;
  (e: "double-click", id: string): void;
  (e: "update-object", id: string, patch: AnyRec): void;
  (e: "pipe-complete", points: Array<{ x: number; y: number; z: number }>): void;
  (e: "camera-change"): void;
  (e: "ready"): void;
}>();

const containerRef = ref<HTMLElement | null>(null);
const canvasRef = ref<HTMLCanvasElement | null>(null);
const frame = ref(0);
const overlayPositions = reactive<Record<string, { x: number; y: number; visible: boolean; scale: number }>>({});
let engine: ThreeSceneEngine | null = null;
let resizeObserver: ResizeObserver | null = null;
let rafId = 0;
let structureSignature = "";
let overlayDrag: { mode: "move" | "resize"; id: string; startX: number; startY: number; origX: number; origY: number; origW: number; origH: number; item: any } | null = null;
let overlayRaf = 0;

const drawPoints = ref<Array<{ x: number; y: number; z: number }>>([]);
let drawMarkers: THREE.Group | null = null;

const selectedName = computed(() => {
  const selected = (props.objects || []).find((o: any) => o.id === props.selectedId);
  return selected?.name || selected?.type || "";
});

const overlayItems = computed(() => {
  void frame.value;
  const list: any[] = [];
  for (const object of props.objects || []) {
    const kind = resolveOverlayKind(object);
    if (!kind) continue;
    if (object.visible === false) continue;
    const width = Number(object.uiWidth || (kind === "2d" ? object.source2D?.style?.position?.w : 0) || (kind === "video" ? object.mediaWidth : 0) || 180);
    const height = Number(object.uiHeight || (kind === "2d" ? object.source2D?.style?.position?.h : 0) || (kind === "video" ? width / Number(object.mediaAspect || 1.6) : 44));
    let x = Number(object.uiX ?? 24);
    let y = Number(object.uiY ?? 24);
    if (kind === "2d" || kind === "video") {
      const projected = overlayPositions[object.id];
      if (projected) {
        x = projected.x - width / 2;
        y = projected.y - height / 2;
      }
    }
    const style: Record<string, string> = {
      left: `${Math.round(x)}px`,
      top: `${Math.round(y)}px`,
      width: `${Math.round(width)}px`,
      height: `${Math.round(height)}px`,
      opacity: String(object.opacity ?? 1)
    };
    if (Number(object.uiRotation || 0) !== 0) style.transform = `rotate(${Number(object.uiRotation || 0)}deg)`;
    list.push({
      object,
      kind,
      style,
      title: kind === "2d" ? t('editor.auto.component2d') : kind === "uiLabel" ? t('editor.auto.uiLabel') : kind === "uiImage" ? t('editor.auto.uiImage') : kind === "webEmbed" ? t('editor.auto.webEmbed') : t('editor.auto.liveVideoTitle')
    });
  }
  return list;
});

function resolveOverlayKind(object: AnyRec): string | null {
  if (object.is2DComponent || object.type === "2dComponent") return "2d";
  if (object.type === "uiLabel") return "uiLabel";
  if (object.type === "uiImage") return "uiImage";
  if (object.type === "webEmbed") return "webEmbed";
  if (object.type === "video3d") return "video";
  return null;
}

function labelStyle(object: AnyRec): Record<string, string> {
  const style: Record<string, string> = {
    color: object.color || "#ffffff",
    fontSize: `${Math.max(10, Math.min(120, Number(object.fontSize) || 24))}px`,
    fontFamily: object.labelFontFamily && object.labelFontFamily !== "系统默认" ? `"${object.labelFontFamily}", sans-serif` : "sans-serif",
    opacity: String(object.labelOpacity ?? 1)
  };
  if (object.textBgColor && object.textBgColor !== "#00000000" && object.textBgColor !== "transparent") style.background = object.textBgColor;
  if (object.textBgOpacity !== undefined) style.opacity = String(Number(object.textBgOpacity) * Number(object.labelOpacity ?? 1));
  if (object.labelShowBorder) style.border = `${Number(object.labelBorderWidth) || 1}px solid ${object.labelBorderColor || "#ffffff"}`;
  return style;
}

function createEngine() {
  if (!canvasRef.value || !containerRef.value) return;
  try {
    engine = new ThreeSceneEngine({
      editMode: props.editMode,
      runtimeEnabled: props.runtimeEnabled,
      onSelect: (id) => emit("select", id),
      onTransformStart: (id) => emit("transform-start", id),
      onTransformChange: (id, patch) => emit("transform-change", id, patch),
      onTransformEnd: (id) => emit("transform-end", id),
      onGltfAnimations: (id, clips) => emit("gltf-animations", id, clips),
      onGltfError: (id, error) => emit("gltf-error", id, error),
      onObjectEvent: (id, eventName) => emit("object-event", id, eventName),
      onDoubleClick: (id) => emit("double-click", id),
      onCameraMove: () => emit("camera-change")
    });
    engine.mount(canvasRef.value, containerRef.value);
    syncScene(true);
    if (props.selectedId) engine.select(props.selectedId, false);
    if (props.toolMode) engine.setToolMode(props.toolMode);
    emit("ready");
  } catch (error: any) {
    emit("gltf-error", "", error);
  }
}

function computeSignature(objects: AnyRec[], settings: AnyRec): string {
  return JSON.stringify({
    settings: { ...settings, cameraPosition: undefined, cameraTarget: undefined, cameraFov: undefined },
    objects: objects.map((o) => {
      const clone: AnyRec = { ...o };
      for (const key of ["x", "y", "z", "rx", "ry", "rz", "sx", "sy", "sz", "visible", "uiX", "uiY", "uiWidth", "uiHeight", "uiRotation", "labelOpacity"]) delete clone[key];
      return clone;
    })
  });
}

function syncScene(force = false) {
  if (!engine) return;
  const signature = computeSignature(props.objects || [], props.settings as any);
  const needRebuild = force || signature !== structureSignature;
  structureSignature = signature;
  engine.objects = props.objects;
  engine.setScene(props.objects || [], props.settings, { rebuildAll: needRebuild });
}

function onOverlayClick(item: any) {
  if (props.editMode) {
    emit("select", item.object.id);
    engine?.select(item.object.id, false);
  } else {
    engine?.runActionsFor(item.object.id, "click");
    if (item.kind !== "2d") emit("object-event", item.object.id, "click");
  }
}

function on2DTrigger(object: AnyRec, payload: AnyRec) {
  if (props.editMode) return;
  const eventName = String(payload?.trigger || payload?.action || payload?.type || "click");
  engine?.runActionsFor(object.id, eventName);
  emit("object-event", object.id, eventName);
}

function overlayMetrics(item: any): { x: number; y: number; w: number; h: number } {
  const styleLeft = parseFloat(String(item.style.left)) || 0;
  const styleTop = parseFloat(String(item.style.top)) || 0;
  const w = parseFloat(String(item.style.width)) || 160;
  const h = parseFloat(String(item.style.height)) || 44;
  return { x: styleLeft, y: styleTop, w, h };
}

function onOverlayPointerDown(event: PointerEvent, item: any) {
  if (!props.editMode) return;
  const metrics = overlayMetrics(item);
  overlayDrag = {
    mode: "move",
    id: item.object.id,
    startX: event.clientX,
    startY: event.clientY,
    origX: Number(item.object.uiX ?? metrics.x),
    origY: Number(item.object.uiY ?? metrics.y),
    origW: metrics.w,
    origH: metrics.h,
    item
  };
  window.addEventListener("pointermove", onOverlayPointerMove);
  window.addEventListener("pointerup", onOverlayPointerUp);
}

function onResizeStart(event: PointerEvent, item: any) {
  const metrics = overlayMetrics(item);
  overlayDrag = {
    mode: "resize",
    id: item.object.id,
    startX: event.clientX,
    startY: event.clientY,
    origX: Number(item.object.uiX ?? metrics.x),
    origY: Number(item.object.uiY ?? metrics.y),
    origW: metrics.w,
    origH: metrics.h,
    item
  };
  window.addEventListener("pointermove", onOverlayPointerMove);
  window.addEventListener("pointerup", onOverlayPointerUp);
}

function onOverlayPointerMove(event: PointerEvent) {
  const drag = overlayDrag;
  if (!drag) return;
  const dx = event.clientX - drag.startX;
  const dy = event.clientY - drag.startY;
  if (drag.mode === "move") {
    const patch: AnyRec = { uiX: Math.round(drag.origX + dx), uiY: Math.round(drag.origY + dy) };
    if (drag.item.kind === "2d" && drag.item.object.label2D?.style?.position) {
      drag.item.object.label2D.style.position.x = 0;
      drag.item.object.label2D.style.position.y = 0;
    }
    emit("update-object", drag.id, patch);
  } else {
    const width = Math.max(40, Math.round(drag.origW + dx));
    const height = Math.max(24, Math.round(drag.origH + dy));
    emit("update-object", drag.id, { uiWidth: width, uiHeight: height });
    if (drag.item.kind === "2d" && drag.item.object.label2D?.style?.position) {
      drag.item.object.label2D.style.position.w = width;
      drag.item.object.label2D.style.position.h = height;
    }
  }
}

function onOverlayPointerUp() {
  overlayDrag = null;
  window.removeEventListener("pointermove", onOverlayPointerMove);
  window.removeEventListener("pointerup", onOverlayPointerUp);
}

function updateProjections() {
  overlayRaf = requestAnimationFrame(updateProjections);
  if (!engine || !containerRef.value || !engine.camera) return;
  const width = containerRef.value.clientWidth;
  const height = containerRef.value.clientHeight;
  if (!width || !height) return;
  const cam = engine.camera;
  for (const object of props.objects || []) {
    if (!object.is2DComponent && object.type !== "2dComponent" && object.type !== "video3d") continue;
    const world = new THREE.Vector3(Number(object.x) || 0, Number(object.y) || 0, Number(object.z) || 0);
    const projected = world.clone().project(cam);
    overlayPositions[object.id] = {
      x: (projected.x * 0.5 + 0.5) * width,
      y: (-projected.y * 0.5 + 0.5) * height,
      visible: projected.z < 1,
      scale: 1
    };
  }
  frame.value++;
}

/* ------------------------------ 流动管道绘制 ------------------------------ */
function planeIntersect(clientX: number, clientY: number): { x: number; y: number; z: number } | null {
  if (!engine?.camera || !canvasRef.value) return null;
  const rect = canvasRef.value.getBoundingClientRect();
  const ndc = new THREE.Vector2(((clientX - rect.left) / rect.width) * 2 - 1, -((clientY - rect.top) / rect.height) * 2 + 1);
  const raycaster = new THREE.Raycaster();
  raycaster.setFromCamera(ndc, engine.camera);
  const selected = props.objects.find((o) => o.id === props.selectedId);
  const planeY = Number(selected?.y ?? 1) || 1;
  const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -planeY);
  const point = new THREE.Vector3();
  if (!raycaster.ray.intersectPlane(plane, point)) return null;
  return { x: Number(point.x.toFixed(2)), y: planeY, z: Number(point.z.toFixed(2)) };
}

function refreshPipeMarkers() {
  if (!engine?.scene) return;
  if (drawMarkers) {
    engine.scene.remove(drawMarkers);
    drawMarkers.traverse((child) => {
      const mesh = child as THREE.Mesh;
      if (mesh.geometry) mesh.geometry.dispose();
      if (mesh.material) (mesh.material as THREE.Material).dispose();
    });
    drawMarkers = null;
  }
  if (!drawPoints.value.length) return;
  drawMarkers = new THREE.Group();
  const mat = new THREE.MeshBasicMaterial({ color: 0xff6a00 });
  for (const p of drawPoints.value) {
    const sphere = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 10), mat);
    sphere.position.set(p.x, p.y, p.z);
    drawMarkers.add(sphere);
  }
  if (drawPoints.value.length >= 2) {
    const geometry = new THREE.BufferGeometry().setFromPoints(drawPoints.value.map((p) => new THREE.Vector3(p.x, p.y, p.z)));
    drawMarkers.add(new THREE.Line(geometry, new THREE.LineBasicMaterial({ color: 0xff6a00 })));
  }
  engine.scene.add(drawMarkers);
}

function onDrawPointerDown(event: PointerEvent) {
  if (!props.drawPipeMode || !props.editMode || event.button !== 0) return;
  const point = planeIntersect(event.clientX, event.clientY);
  if (!point) return;
  const last = drawPoints.value[drawPoints.value.length - 1];
  if (last && Math.hypot(last.x - point.x, last.z - point.z) < 0.05) return;
  if (drawPoints.value.length >= 2) {
    const prev = drawPoints.value[drawPoints.value.length - 2];
    // 忽略双击产生的重复末尾点
    if (Math.hypot(prev.x - point.x, prev.z - point.z) < 0.05) return;
  }
  drawPoints.value.push(point);
  refreshPipeMarkers();
}

function onDrawDoubleClick() {
  if (!props.drawPipeMode || drawPoints.value.length < 2) return;
  const points = drawPoints.value.slice();
  emit("pipe-complete", points);
  drawPoints.value = [];
  refreshPipeMarkers();
}

function cancelPipeDrawing() {
  drawPoints.value = [];
  refreshPipeMarkers();
}

function onDrawKeyDown(event: KeyboardEvent) {
  if (!props.drawPipeMode) return;
  if (event.key === "Escape") {
    cancelPipeDrawing();
  } else if (event.key === "Enter" && drawPoints.value.length >= 2) {
    emit("pipe-complete", drawPoints.value.slice());
    drawPoints.value = [];
    refreshPipeMarkers();
  }
}

watch(
  () => props.drawPipeMode,
  (active) => {
    if (active) {
      window.addEventListener("keydown", onDrawKeyDown);
    } else {
      window.removeEventListener("keydown", onDrawKeyDown);
      cancelPipeDrawing();
    }
  }
);

watch(
  () => [props.objects, props.settings],
  () => {
    syncScene(false);
  },
  { deep: true }
);

watch(
  () => props.selectedId,
  (id) => {
    engine?.select(id || null, false);
  }
);

watch(
  () => props.toolMode,
  (mode) => {
    engine?.setToolMode(mode);
  }
);

watch(
  () => props.runtimeEnabled,
  (enabled) => {
    engine?.setRuntimeEnabled(enabled);
  }
);

defineExpose({
  focusObject: (id?: string | null) => engine?.focusObject(id),
  applyCameraPreset: (preset: CameraPreset) => engine?.applyCameraPreset(preset),
  getCameraState: () => engine?.getCameraState(),
  applyCameraView: (view: AnyRec) => engine?.applyCameraView(view),
  computeBounds: () => engine?.computeBounds(),
  getEngine: () => engine,
  setAutoRotate: (enabled: boolean, speed = 1.2) => engine?.setAutoRotate(enabled, speed),
  cancelPipeDrawing
});

onMounted(() => {
  nextTick(() => {
    createEngine();
    if (canvasRef.value) {
      canvasRef.value.addEventListener("pointerdown", onDrawPointerDown);
      canvasRef.value.addEventListener("dblclick", onDrawDoubleClick);
    }
    updateProjections();
  });
});

onBeforeUnmount(() => {
  cancelAnimationFrame(overlayRaf);
  window.removeEventListener("pointermove", onOverlayPointerMove);
  window.removeEventListener("pointerup", onOverlayPointerUp);
  window.removeEventListener("keydown", onDrawKeyDown);
  canvasRef.value?.removeEventListener("pointerdown", onDrawPointerDown);
  canvasRef.value?.removeEventListener("dblclick", onDrawDoubleClick);
  resizeObserver?.disconnect();
  engine?.dispose();
  engine = null;
});
</script>

<style src="@/styles/views/device/editor3d/scene/SceneCanvas.css" scoped></style>

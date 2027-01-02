<template>
  <div class="d3p-root">
    <div ref="viewportEl" class="d3p-viewport">
      <canvas ref="canvasEl" class="d3p-canvas"></canvas>

      <div v-if="webglError" class="d3p-center-tip error">{{ webglError }}</div>

      <div v-if="loading" class="d3p-center-tip">
        <span class="d3p-spinner"></span>
        <span>正在加载 3D 数字孪生场景...</span>
      </div>

      <div v-else-if="errorMessage" class="d3p-center-tip error">
        <span>{{ errorMessage }}</span>
        <button class="d3p-btn" type="button" @click="reload">重新加载</button>
      </div>

      <template v-else-if="currentPage && !currentPage.objects.length && !webglError">
        <div class="d3p-center-tip">
          <span>当前页面暂无 3D 对象</span>
        </div>
      </template>

      <header class="d3p-topbar">
        <div class="d3p-topbar-left">
          <span class="d3p-brand">{{ modelName || "3D 数字孪生" }}</span>
          <span v-if="currentPage" class="d3p-page-name">{{ currentPage.name }}</span>
        </div>
        <div class="d3p-topbar-right">
          <button class="d3p-btn" type="button" @click="resetView">重置视角</button>
          <button class="d3p-btn" :class="{ active: autoRotate }" type="button" @click="toggleAutoRotate">
            {{ autoRotate ? "暂停巡览" : "自动巡览" }}
          </button>
          <button class="d3p-btn" type="button" @click="toggleFullscreen">全屏</button>
        </div>
      </header>

      <div v-if="!loading && !errorMessage && pages.length > 1" class="d3p-pages">
        <button
          v-for="page in pages"
          :key="page.id"
          class="d3p-page-tab"
          :class="{ active: page.id === currentPageId }"
          type="button"
          @click="switchPage(page.id)"
        >
          {{ page.name }}
        </button>
      </div>

      <div v-if="!loading && !errorMessage && !webglError && currentPage && currentPage.objects.length" class="d3p-help">
        <span>左键旋转视角</span>
        <span>滚轮缩放</span>
        <span>右键平移</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { useRoute } from "vue-router";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import * as displayModelApi from "@/api/services/DisplayModelApi";
import {
  createObjectGroup,
  createSceneBackground,
  createSceneEnvironment,
  createSceneLightRig,
  disposeEnvironment,
  disposeObject3D,
  fitCameraToObjects,
  updateSceneLightRig,
  type SceneEnvironmentGroup,
  type SceneLightRig
} from "./threeScene";
import {
  default3DSettings,
  extractPageList,
  normalize3DPage,
  type Display3DPage
} from "./displayScene";

defineOptions({ name: "Display3DPreview" });

const props = withDefaults(
  defineProps<{
    uid?: string;
    previewMode?: boolean;
    shareToken?: string;
  }>(),
  {
    uid: "",
    previewMode: false,
    shareToken: ""
  }
);

const route = useRoute();
const resolvedUid = computed(() => String(props.uid || route.params.uid || route.query.uid || ""));
const resolvedShareToken = computed(() => String(props.shareToken || route.params.token || route.query.token || ""));

const pages = ref<Display3DPage[]>([]);
const currentPageId = ref("");
const modelName = ref("");
const loading = ref(true);
const errorMessage = ref("");
const webglError = ref("");
const autoRotate = ref(false);

const currentPage = computed<Display3DPage | null>(() => pages.value.find((page) => page.id === currentPageId.value) || null);
const viewportEl = ref<HTMLElement | null>(null);
const canvasEl = ref<HTMLCanvasElement | null>(null);

let scene: THREE.Scene | null = null;
let camera: THREE.PerspectiveCamera | null = null;
let renderer: THREE.WebGLRenderer | null = null;
let controls: OrbitControls | null = null;
let objectRoot: THREE.Group | null = null;
let lightsRig: SceneLightRig | null = null;
let environmentGroup: SceneEnvironmentGroup | null = null;
let backgroundTexture: THREE.Texture | null = null;
let animationId = 0;
let resizeObserver: ResizeObserver | null = null;
const objectNodes = new Map<string, THREE.Group>();

function initThree() {
  const canvas = canvasEl.value;
  const container = viewportEl.value;
  if (!canvas || !container) return;
  try {
    scene = new THREE.Scene();
    scene.background = new THREE.Color("#0b1a2b");
    camera = new THREE.PerspectiveCamera(45, 1, 0.1, 5000);
    camera.position.set(34, 16, 42);
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.screenSpacePanning = true;
    controls.minDistance = 1;
    controls.maxDistance = 1800;
    controls.target.set(0, 0, 0);
    controls.autoRotateSpeed = 1.2;
    controls.update();

    objectRoot = new THREE.Group();
    objectRoot.name = "__objects";
    scene.add(objectRoot);

    lightsRig = createSceneLightRig(default3DSettings());
    scene.add(lightsRig.group);

    resizeRenderer();
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(() => resizeRenderer());
      resizeObserver.observe(container);
    }
    animate();
  } catch (error) {
    webglError.value = "当前浏览器无法创建 WebGL 场景，请确认已开启硬件加速";
  }
}

function resizeRenderer() {
  const container = viewportEl.value;
  if (!container || !renderer || !camera) return;
  const width = Math.max(1, container.clientWidth);
  const height = Math.max(1, container.clientHeight);
  renderer.setSize(width, height, false);
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
}

function animate() {
  animationId = requestAnimationFrame(animate);
  if (controls) controls.update();
  if (renderer && scene && camera) renderer.render(scene, camera);
}

function applySceneEnvironment() {
  if (!scene) return;
  if (environmentGroup) {
    scene.remove(environmentGroup.group);
    disposeEnvironment(environmentGroup);
    environmentGroup = null;
  }
  if (backgroundTexture) {
    backgroundTexture.dispose();
    backgroundTexture = null;
  }
  const settings = currentPage.value?.settings || default3DSettings();
  const background = createSceneBackground(settings);
  if (background.texture) {
    backgroundTexture = background.texture;
    scene.background = backgroundTexture;
  } else {
    scene.background = new THREE.Color(settings.backgroundColor || "#0b1a2b");
  }
  if (lightsRig) updateSceneLightRig(lightsRig, settings);
  environmentGroup = createSceneEnvironment(settings);
  scene.add(environmentGroup.group);
}

function rebuildObjects() {
  if (!objectRoot) return;
  for (const child of [...objectRoot.children]) {
    objectRoot.remove(child);
    disposeObject3D(child);
  }
  objectNodes.clear();
  const page = currentPage.value;
  if (!page) return;
  for (const obj of page.objects) {
    if (obj.visible === false) continue;
    const node = createObjectGroup(obj);
    objectRoot.add(node);
    objectNodes.set(obj.id, node);
  }
}

function fitView() {
  if (!camera || !controls || !objectRoot) return;
  const settings = currentPage.value?.settings;
  const nodes = objectRoot.children;
  if (nodes.length && (currentPage.value?.objects.length || 0) > 0) {
    fitCameraToObjects(camera, controls.target, objectRoot, null);
    controls.update();
    return;
  }
  if (settings?.cameraPosition && settings?.cameraTarget) {
    camera.position.set(settings.cameraPosition.x, settings.cameraPosition.y, settings.cameraPosition.z);
    controls.target.set(settings.cameraTarget.x, settings.cameraTarget.y, settings.cameraTarget.z);
    controls.update();
    return;
  }
  camera.position.set(34, 16, 42);
  controls.target.set(0, 0, 0);
  controls.update();
}

function resetView() {
  autoRotate.value = false;
  if (controls) controls.autoRotate = false;
  fitView();
}

function toggleAutoRotate() {
  autoRotate.value = !autoRotate.value;
  if (controls) controls.autoRotate = autoRotate.value;
}

function toggleFullscreen() {
  const el = viewportEl.value?.parentElement || viewportEl.value;
  if (!el) return;
  if (document.fullscreenElement) {
    document.exitFullscreen().catch(() => undefined);
  } else {
    el.requestFullscreen?.().catch(() => undefined);
  }
}

async function fetchPagesData() {
  const params: Record<string, unknown> = {
    muid: resolvedUid.value,
    pageType: 2
  };
  if (resolvedShareToken.value) params.token = resolvedShareToken.value;
  const response = await displayModelApi.getDisplayModelLayerData(params as never);
  const data = response?.data || {};
  const list = extractPageList(data).map((raw: unknown) => normalize3DPage(raw));
  if (data.model && typeof data.model === "object") {
    const info = data.model as Record<string, unknown>;
    const name = String(info.name || info.ModelName || "");
    if (name) modelName.value = name;
  }
  pages.value = list;
  const home = list.find((page) => page.isHome);
  currentPageId.value = home ? home.id : list[0]?.id || "";
  objectRoot?.children.forEach((child) => {
    objectRoot?.remove(child);
    disposeObject3D(child);
  });
  objectNodes.clear();
  await nextTick();
  rebuildObjects();
  applySceneEnvironment();
  resizeRenderer();
  fitView();
}

async function load() {
  if (!resolvedUid.value) {
    loading.value = false;
    errorMessage.value = "缺少数字孪生应用标识";
    return;
  }
  loading.value = true;
  errorMessage.value = "";
  try {
    await fetchPagesData();
    if (!pages.value.length) {
      errorMessage.value = "未找到该数字孪生应用的页面数据";
    }
  } catch (error) {
    errorMessage.value = "加载 3D 数字孪生场景失败";
  } finally {
    loading.value = false;
  }
}

function reload() {
  load();
}

async function switchPage(pageId: string) {
  if (pageId === currentPageId.value) return;
  if (!pages.value.some((page) => page.id === pageId)) return;
  currentPageId.value = pageId;
  rebuildObjects();
  applySceneEnvironment();
  await nextTick();
  resizeRenderer();
  fitView();
}

watch(
  () => [route.params.uid, route.params.token, route.query.uid, route.query.token, props.uid, props.shareToken],
  () => {
    load();
  }
);

onMounted(() => {
  initThree();
  load();
});

onBeforeUnmount(() => {
  cancelAnimationFrame(animationId);
  resizeObserver?.disconnect();
  resizeObserver = null;
  if (objectRoot) {
    for (const child of [...objectRoot.children]) {
      objectRoot.remove(child);
      disposeObject3D(child);
    }
  }
  objectNodes.clear();
  if (environmentGroup) disposeEnvironment(environmentGroup);
  if (backgroundTexture) backgroundTexture.dispose();
  controls?.dispose();
  renderer?.dispose();
  scene = null;
  camera = null;
  renderer = null;
  controls = null;
  objectRoot = null;
  lightsRig = null;
  environmentGroup = null;
  backgroundTexture = null;
});
</script>

<style scoped>
.d3p-root {
  position: fixed;
  inset: 0;
  background: #0a111b;
  color: #e6f0fa;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Microsoft YaHei", sans-serif;
  overflow: hidden;
}

.d3p-viewport {
  position: relative;
  width: 100%;
  height: 100%;
}

.d3p-canvas {
  display: block;
  width: 100%;
  height: 100%;
  outline: none;
}

.d3p-topbar {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 16px;
  background: linear-gradient(180deg, rgba(8, 17, 28, 0.9), rgba(8, 17, 28, 0));
  pointer-events: none;
  z-index: 5;
  box-sizing: border-box;
}

.d3p-topbar-left,
.d3p-topbar-right {
  display: flex;
  align-items: center;
  gap: 10px;
  pointer-events: auto;
  min-width: 0;
}

.d3p-brand {
  font-size: 15px;
  font-weight: 600;
  color: #f0f7ff;
  max-width: 300px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  text-shadow: 0 1px 4px rgba(0, 0, 0, 0.5);
}

.d3p-page-name {
  font-size: 12px;
  color: #7dd3fc;
  padding: 2px 8px;
  border-radius: 10px;
  background: rgba(54, 207, 201, 0.15);
  border: 1px solid rgba(54, 207, 201, 0.35);
}

.d3p-btn {
  height: 28px;
  padding: 0 10px;
  border-radius: 4px;
  border: 1px solid rgba(125, 170, 210, 0.35);
  background: rgba(13, 27, 43, 0.8);
  color: #dbe7f3;
  font-size: 12px;
  cursor: pointer;
  white-space: nowrap;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.d3p-btn:hover {
  border-color: #36cfc9;
  color: #ffffff;
}

.d3p-btn.active {
  background: rgba(54, 207, 201, 0.2);
  border-color: rgba(54, 207, 201, 0.65);
  color: #5cdbd3;
}

.d3p-center-tip {
  position: absolute;
  inset: 0;
  z-index: 6;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  color: #a9c3db;
  font-size: 14px;
  background: rgba(8, 15, 24, 0.55);
  padding: 24px;
  text-align: center;
}

.d3p-center-tip.error {
  color: #ff9c9c;
}

.d3p-spinner {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  border: 2px solid rgba(54, 207, 201, 0.25);
  border-top-color: #36cfc9;
  animation: d3p-spin 0.8s linear infinite;
}

@keyframes d3p-spin {
  to {
    transform: rotate(360deg);
  }
}

.d3p-pages {
  position: absolute;
  left: 50%;
  bottom: 18px;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 8px;
  border-radius: 8px;
  background: rgba(8, 17, 28, 0.82);
  border: 1px solid rgba(125, 170, 210, 0.25);
  backdrop-filter: blur(6px);
  z-index: 5;
  max-width: 90%;
  overflow-x: auto;
}

.d3p-page-tab {
  height: 28px;
  padding: 0 12px;
  border-radius: 4px;
  border: 1px solid transparent;
  background: transparent;
  color: #9db8d2;
  font-size: 12px;
  cursor: pointer;
  white-space: nowrap;
}

.d3p-page-tab:hover {
  color: #dbe7f3;
}

.d3p-page-tab.active {
  background: rgba(54, 207, 201, 0.16);
  border-color: rgba(54, 207, 201, 0.55);
  color: #5cdbd3;
}

.d3p-help {
  position: absolute;
  left: 16px;
  bottom: 16px;
  display: flex;
  gap: 12px;
  padding: 4px 10px;
  border-radius: 4px;
  background: rgba(8, 16, 26, 0.7);
  color: #7f9ab5;
  font-size: 11px;
  z-index: 4;
  pointer-events: none;
}
</style>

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

<style src="@/styles/views/device/Display3DPreview.css"></style>

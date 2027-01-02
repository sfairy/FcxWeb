<template>
  <div class="ism-3d-editor" tabindex="0">
    <Editor3DToolbar
      :model-name="modelName"
      :dirty="dirty"
      :save-status="saveStatus"
      :saving="saving"
      :disabled="loading || !currentPage"
      :can-undo="undoStack.length > 0"
      :can-redo="redoStack.length > 0"
      :has-selection="Boolean(selectedObject)"
      :tool-mode="toolMode"
      :active-panel="activePanel"
      @action="onToolbarAction"
    />

    <Editor3DPageBar
      :pages="pages"
      :current-page-id="currentPageId"
      :loading="loading"
      @select-page="switchPage"
      @add="openPageDialog(false)"
      @add-login="openPageDialog(true)"
      @rename="openPageDialog(false, currentPage)"
      @copy="copyCurrentPage"
      @set-home="setCurrentHome"
      @delete="deleteCurrentPage"
      @move="movePage"
    />

    <div class="editor-main">
      <aside class="editor-left-panels" :class="{ collapsed: leftCollapsed }">
        <button type="button" class="left-panel-toggle" :title="leftCollapsed ? '展开工具箱' : '收起工具箱'" @click="leftCollapsed = !leftCollapsed">
          <i class="fas" :class="leftCollapsed ? 'fa-chevron-right' : 'fa-chevron-left'"></i>
        </button>
        <div class="left-panel editor-toolbox">
          <ToolboxPanel
            :objects="currentObjects"
            :selected-id="selectedObjectId || null"
            :local-models="localModels"
            @add="addCatalogItem"
            @add-2d="add2DComponent"
            @draw-pipe="startDrawPipe"
            @load-model="triggerModelLoad('add')"
            @upload-model="triggerModelLoad('library')"
            @upload-model-file="(file: File) => handleModelFile(file, 'library')"
            @add-local="addLocalModelToScene"
            @remove-local="removeLocalModel"
            @polyhaven-ready="onPolyHavenReady"
            @notify="(msg: string, type?: string) => notify(msg, type)"
            @select-object="selectObject"
            @focus-object="focusObjectById"
            @toggle-visible="toggleObjectVisible"
            @toggle-lock="toggleObjectLock"
            @delete-object="deleteObjectById"
          />
        </div>
      </aside>

      <main
        class="editor-canvas-container"
        @dragover.prevent="onCanvasDragOver"
        @drop.prevent="onCanvasDrop"
      >
        <div class="center-panel">
          <div class="canvas-toolbar">
          <button type="button" class="toolbar-btn" :class="{ active: activeCameraView === 'perspective' }" @click="selectCanvasView('perspective')">
            <i class="fas fa-camera"></i> 透视
          </button>
          <button type="button" class="toolbar-btn" :class="{ active: activeCameraView === 'top' }" @click="selectCanvasView('top')">
            <i class="fas fa-arrow-down"></i> 顶视
          </button>
          <button type="button" class="toolbar-btn" :class="{ active: activeCameraView === 'front' }" @click="selectCanvasView('front')">
            <i class="fas fa-arrow-right"></i> 正视
          </button>
          <button type="button" class="toolbar-btn" :class="{ active: activeCameraView === 'side' }" @click="selectCanvasView('side')">
            <i class="fas fa-arrow-left"></i> 侧视
          </button>
          <div class="toolbar-divider"></div>
          <button type="button" class="toolbar-btn" :disabled="!selectedObject" @click="focusSelected">
            <i class="fas fa-crosshairs"></i> 聚焦对象
          </button>
          <button type="button" class="toolbar-btn" :class="{ active: activeCameraView === 'panorama' }" @click="selectCanvasView('panorama')">
            <i class="fas fa-compress-arrows-alt"></i> 全景
          </button>
          <div class="canvas-info">
            <span title="帧率">FPS: 60</span>
            <span title="对象数">对象: {{ currentObjects.length }}</span>
          </div>
        </div>
        <SceneCanvas3D
          ref="canvasRef"
          :objects="currentObjects"
          :settings="currentSettings"
          :selected-id="selectedObjectId || null"
          :tool-mode="toolMode"
          :draw-pipe-mode="drawPipeMode"
          edit-mode
          :runtime-enabled="false"
          :empty-tip="!loading && currentPage && !currentObjects.length ? '画布为空，从左侧组件库点击或拖拽添加 3D 对象 / 2D 组件' : ''"
          @select="selectObject"
          @transform-start="onTransformStart"
          @transform-change="onTransformChange"
          @transform-end="onTransformEnd"
          @gltf-animations="onGltfAnimations"
          @gltf-error="onGltfError"
          @double-click="onObjectDoubleClick"
          @update-object="onOverlayUpdateObject"
          @pipe-complete="onPipeComplete"
        />

        <div v-if="loading || modelLoading" class="editor-page-loading-mask">
          <span class="page-spinner"></span>
          <span>{{ loading ? "正在加载 3D 场景数据..." : "正在处理模型文件..." }}</span>
        </div>

        <div v-if="drawPipeMode" class="pipe-mode-banner">
          <span>流动管道绘制模式：点击场景添加节点，双击或 Enter 完成，Esc 取消</span>
          <button type="button" class="btn small" @click="cancelDrawPipe">取消</button>
        </div>
          <div class="canvas-overlay-hint">
            左键操作 Gizmo · 右键旋转视角 · 滚轮缩放 · W/E/R/S 切换模式 · 右键菜单
          </div>
          <div class="status-bar">
            <span><i class="fas fa-circle" style="font-size: 7px; color: #13c2c2"></i> {{ selectedObject ? "选中" : "就绪" }}</span>
            <span v-if="selectedObject">选中: {{ selectedObject.name || selectedObject.type }}</span>
            <span v-if="selectedObject">位置: ({{ formatAxis(selectedObject.x) }}, {{ formatAxis(selectedObject.y) }}, {{ formatAxis(selectedObject.z) }})</span>
            <span style="margin-left: auto; opacity: 0.7">{{ toolModeLabel }}</span>
          </div>
        </div>
      </main>

      <aside class="editor-right-panels" :class="{ collapsed: rightCollapsed }">
        <button type="button" class="right-panel-toggle" :title="rightCollapsed ? '展开属性面板' : '收起属性面板'" @click="rightCollapsed = !rightCollapsed">
          <i class="fas" :class="rightCollapsed ? 'fa-chevron-left' : 'fa-chevron-right'"></i>
        </button>
        <div class="right-panel editor-properties">
          <PropertiesPanel
            :item="selectedObject"
            :objects="currentObjects"
            :pages="pages"
            :scripts="[]"
            :cells="[]"
            @update="onPropertyUpdate"
            @focus="focusSelected"
            @redraw-pipe="startDrawPipe"
            @action="onPropertyAction"
            @open-device-data="openDeviceDataDialog"
            @open-link-dialog="openLinkDialog"
          />
        </div>
      </aside>

      <!-- 原生右侧/顶部下拉面板 -->
      <div v-if="activePanel" class="light-settings-dropdown" @pointerdown.self="closeActivePanel">
        <div class="panel-dropdown-card" :class="`panel-card-${activePanel}`" :style="{ left: `${panelLeft}px`, transform: 'none' }">
          <SceneSettingsPanel
            v-if="activePanel === 'sceneSettings'"
            :settings="currentSettings"
            :extras="currentExtras"
            @update="updateSceneSettings"
            @update-extras="updateSceneExtras"
            @apply-env="applyEnvironmentSetting"
            @open-light="togglePanel('lightSettings')"
            @reset="resetSceneSettings"
            @close="closeActivePanel"
          />
          <LightSettingsPanel
            v-else-if="activePanel === 'lightSettings'"
            :settings="currentSettings"
            @update="updateSceneSettings"
            @apply-preset="applyLightingPreset"
            @reset-light="resetLightSettings"
            @close="closeActivePanel"
          />
          <InspectPanel
            v-else-if="activePanel === 'inspect'"
            :objects="currentObjects"
            :extras="currentExtras"
            :model-name="modelName"
            @action="onInspectAction"
            @focus-object="focusObjectById"
            @close="closeActivePanel"
          />
          <AdvancedWorkbench
            v-else-if="activePanel === 'advanced'"
            :extras="currentExtras"
            :objects="currentObjects"
            @update-extras="updateSceneExtras"
            @apply-camera="applyCameraView"
            @apply-camera-preset="applyCameraPreset"
            @capture-camera="captureCameraView"
            @close="closeActivePanel"
          />
        </div>
      </div>
    </div>

    <input ref="importInput" class="editor-hidden-file-input" type="file" accept=".json,.fcx3d.json,application/json,text/plain" @change="onImportFile" />
    <input
      ref="modelInput"
      class="editor-hidden-file-input"
      type="file"
      accept=".gltf,.glb,.fbx,.obj,.stl,.ply,model/gltf+json,model/gltf-binary"
      @change="onModelFileChange"
    />

    <a-modal v-model:open="pageDialog.visible" :title="pageDialogTitle" width="420px" @ok="confirmPageDialog">
      <a-input
        ref="pageDialogInput"
        v-model:value="pageDialog.name"
        placeholder="请输入页面名称"
        :maxlength="40"
        @press-enter="confirmPageDialog"
      />
    </a-modal>

    <SceneTemplatePicker v-model:open="templatePickerOpen" @select="applySceneTemplate" />
    <HelpDialog v-model:open="helpOpen" />
    <DeviceDataModelDialog
      v-model:open="deviceDialog.open"
      :device-sn="deviceDialog.deviceSN"
      @update:device-sn="(sn: string) => (deviceDialog.deviceSN = sn)"
      @select="onDevicePointSelect"
    />
    <LinkDialog v-model:open="linkDialog.open" :link="linkDialog.link" :pages="pages" />
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, reactive, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { confirm, message } from "@/utils/feedback";
import * as displayModelApi from "@/api/services/DisplayModelApi";
import { encryptSm, decryptSm } from "@/utils/modules/Sm4Crypto";
import Editor3DToolbar from "./editor3d/EditorToolbar.vue";
import Editor3DPageBar from "./editor3d/PageBar.vue";
import ToolboxPanel from "./editor3d/ToolboxPanel.vue";
import PropertiesPanel from "./editor3d/PropertiesPanel.vue";
import SceneSettingsPanel from "./editor3d/SceneSettingsPanel.vue";
import LightSettingsPanel from "./editor3d/LightSettingsPanel.vue";
import InspectPanel from "./editor3d/InspectPanel.vue";
import AdvancedWorkbench from "./editor3d/AdvancedWorkbench.vue";
import SceneTemplatePicker from "./editor3d/SceneTemplatePicker.vue";
import HelpDialog from "./editor3d/HelpDialog.vue";
import SceneCanvas3D from "./editor3d/scene/SceneCanvas.vue";
import DeviceDataModelDialog from "./editor2d/dialogs/DeviceDataModelDialog.vue";
import LinkDialog from "./editor2d/dialogs/LinkDialog.vue";
import {
  build3DTemplateScene,
  create3DObject,
  get2DComponentMeta,
  get3DModelMeta
} from "./editor/shared/componentRegistry";
import {
  create2DCellFromShape,
  createDefault3DSettings,
  createEmpty3DPage,
  deepClone,
  extractPageList,
  makeId,
  normalize3DExtras,
  normalize3DObject,
  normalize3DPayload,
  normalize3DSettings,
  serialize3DScene,
  serialize3DPayload
} from "./editor/shared/displayPayload";
import type {
  AnyRec,
  Display3DPageModel,
  Display3DSceneExtras,
  Display3DSceneSettings
} from "./editor/shared/legacyTypes";
import type { CameraPreset } from "./editor3d/scene/cameraViews";
import DEMO3D_STARTER from "./editor/shared/generated/demo3dStarter.json";
import { createCameraView } from "./editor3d/scene/cameraViews";
import { applyEnvironmentPreset } from "./editor3d/scene/sceneSettings";
import {
  fetchLocalModelManifest,
  loadGltfFromFile,
  uploadModelFile
} from "./editor3d/scene/loaders";

defineOptions({ name: "Display3DEditor" });

type ToolMode = "select" | "translate" | "rotate" | "scale";
type PanelKey = "" | "sceneSettings" | "lightSettings" | "inspect" | "advanced";

interface LocalModel {
  id: string;
  name: string;
  url: string;
  dataUrl?: string;
  format?: string;
  source?: string;
}

interface Snapshot3D {
  objects: AnyRec[];
  settings: Display3DSceneSettings;
  extras: Display3DSceneExtras;
}

const LOCAL_MODEL_KEY = "fcxweb.display3d.localModels";
const LIGHTING_PRESET_VALUES: Record<string, AnyRec> = {
  day: { ambientColor: "#ffffff", ambientIntensity: 1, directionalColor: "#ffffff", directionalIntensity: 1, envIntensity: 1 },
  evening: { ambientColor: "#ffd9b3", ambientIntensity: 0.8, directionalColor: "#ffb56b", directionalIntensity: 1.1, envIntensity: 0.8 },
  night: { ambientColor: "#b0d8e8", ambientIntensity: 1, directionalColor: "#9fb9d6", directionalIntensity: 1.2, envIntensity: 1.4 },
  studio: { ambientColor: "#ffffff", ambientIntensity: 1.2, directionalColor: "#ffffff", directionalIntensity: 1.3, envIntensity: 1.5 },
  industrial: { ambientColor: "#dfe8ef", ambientIntensity: 0.9, directionalColor: "#ffe9c7", directionalIntensity: 1.4, envIntensity: 0.9 }
};

const route = useRoute();
const router = useRouter();
const uid = computed(() => String(route.params.uid || ""));

const pages = ref<Display3DPageModel[]>([]);
const currentPageId = ref("");
const selectedObjectId = ref("");
const modelName = ref("");
const loading = ref(false);
const saving = ref(false);
const modelLoading = ref(false);
const dirty = ref(false);
const saveStatus = ref("已保存");
const toolMode = ref<ToolMode>("select");
const activePanel = ref<PanelKey>("");
const panelLeft = ref(0);
const drawPipeMode = ref(false);
const leftCollapsed = ref(false);
const rightCollapsed = ref(false);
const activeCameraView = ref<CameraPreset>("perspective");
const templatePickerOpen = ref(false);
const helpOpen = ref(false);
const localModels = ref<LocalModel[]>([]);
const undoStack = ref<Snapshot3D[]>([]);
const redoStack = ref<Snapshot3D[]>([]);

const canvasRef = ref<any>(null);
const importInput = ref<HTMLInputElement | null>(null);
const modelInput = ref<HTMLInputElement | null>(null);
const pageDialogInput = ref<any>(null);
let modelInputMode: "add" | "library" = "add";

const pageDialog = reactive({
  visible: false,
  mode: "add" as "add" | "rename",
  isLogin: false,
  pageId: "",
  name: ""
});
const deviceDialog = reactive<{ open: boolean; deviceSN: string; context: AnyRec | null }>({
  open: false,
  deviceSN: "",
  context: null
});
const linkDialog = reactive<{ open: boolean; link: AnyRec | null }>({ open: false, link: null });

let lastPropHistoryAt = 0;
let lastPropHistoryId = "";

const currentPage = computed<Display3DPageModel | null>(
  () => pages.value.find((page) => page.id === currentPageId.value) || null
);
const currentObjects = computed<AnyRec[]>(() => currentPage.value?.scene.objects || []);
const currentSettings = computed<Display3DSceneSettings>(
  () => currentPage.value?.scene.sceneSettings || createDefault3DSettings()
);
const currentExtras = computed<Display3DSceneExtras>(
  () => currentPage.value?.scene.sceneExtras || normalize3DExtras({})
);
const selectedObject = computed<AnyRec | null>(() => {
  if (!selectedObjectId.value) return null;
  return currentObjects.value.find((obj) => obj.id === selectedObjectId.value) || null;
});
const toolModeLabel = computed(() => {
  const map: Record<string, string> = { select: "选择模式", move: "移动模式", rotate: "旋转模式", scale: "缩放模式" };
  return map[toolMode.value] || "选择模式";
});

function formatAxis(value: any) {
  const num = Number(value);
  return Number.isFinite(num) ? num.toFixed(2) : "0.00";
}

const pageDialogTitle = computed(() => {
  if (pageDialog.mode === "rename") return "重命名页面";
  return pageDialog.isLogin ? "新建登录页" : "新建页面";
});

/* ------------------------------ 状态与历史 ------------------------------ */

function markDirty() {
  dirty.value = true;
  saveStatus.value = "未保存";
}

function captureSnapshot(): Snapshot3D {
  const page = currentPage.value;
  if (!page) {
    return { objects: [], settings: createDefault3DSettings(), extras: normalize3DExtras({}) };
  }
  return {
    objects: deepClone(page.scene.objects),
    settings: deepClone(page.scene.sceneSettings),
    extras: deepClone(page.scene.sceneExtras)
  };
}

function recordSnapshot(snapshot: Snapshot3D) {
  undoStack.value.push(snapshot);
  if (undoStack.value.length > 60) undoStack.value.shift();
  redoStack.value = [];
}

function pushHistory() {
  if (!currentPage.value) return;
  recordSnapshot(captureSnapshot());
}

function resetHistory() {
  undoStack.value = [];
  redoStack.value = [];
}

function restoreSnapshot(snapshot: Snapshot3D) {
  const page = currentPage.value;
  if (!page) return;
  page.scene.objects = deepClone(snapshot.objects).map((obj: AnyRec, index: number) => normalize3DObject(obj, index));
  page.scene.sceneSettings = normalize3DSettings(deepClone(snapshot.settings));
  page.scene.sceneExtras = normalize3DExtras(deepClone(snapshot.extras));
  if (selectedObjectId.value && !page.scene.objects.some((obj: AnyRec) => obj.id === selectedObjectId.value)) {
    selectedObjectId.value = "";
  }
  markDirty();
}

function undo() {
  if (!currentPage.value || !undoStack.value.length) return;
  redoStack.value.push(captureSnapshot());
  restoreSnapshot(undoStack.value.pop() as Snapshot3D);
}

function redo() {
  if (!currentPage.value || !redoStack.value.length) return;
  undoStack.value.push(captureSnapshot());
  restoreSnapshot(redoStack.value.pop() as Snapshot3D);
}

/* ------------------------------ 数据加载与保存 ------------------------------ */

function applyDemoStarterIfEmpty() {
  if (!pages.value.length) return;
  if (pages.value.some((page: AnyRec) => (page.scene?.objects?.length || 0) > 0)) return;
  const page = pages.value.find((entry: AnyRec) => entry.isHome) || pages.value[0];
  if (!page) return;
  page.scene.objects = deepClone((DEMO3D_STARTER as AnyRec).objects || []).map((obj: AnyRec, index: number) =>
    normalize3DObject(obj, index)
  );
  page.scene.sceneSettings = normalize3DSettings(deepClone((DEMO3D_STARTER as AnyRec).settings || {}));
  page.scene.objectCount = page.scene.objects.length;
}

async function fetchPages(selectId?: string, preserveCurrent = false, fitView = false) {
  const response: any = await displayModelApi.getDisplayModelLayerData({ muid: uid.value, pageType: 2 });
  const data = response?.data || {};
  const rawList = extractPageList(data);
  const normalized = rawList.map((raw: any) => normalize3DPayload(raw));
  const modelInfo = data.model || data.Model || data.displayModel;
  if (modelInfo && typeof modelInfo === "object") {
    const name = modelInfo.name || modelInfo.ModelName || modelInfo.Name || modelInfo.title;
    if (name) modelName.value = String(name);
  }
  if (!modelName.value) modelName.value = String(data.AppName || data.ModelName || data.name || "3D 数字孪生");
  if (normalized.length) {
    pages.value = normalized;
  } else if (!pages.value.length) {
    pages.value = [normalize3DPayload(createEmpty3DPage(makeId("page"), "主页", true))];
    pages.value[0].isHome = true;
  } else {
    return;
  }
  applyDemoStarterIfEmpty();
  let nextId = "";
  if (selectId && pages.value.some((page) => page.id === selectId)) nextId = selectId;
  if (!nextId && preserveCurrent && pages.value.some((page) => page.id === currentPageId.value)) nextId = currentPageId.value;
  if (!nextId) nextId = (pages.value.find((page) => page.isHome) || pages.value[0]).id;
  currentPageId.value = nextId;
  selectedObjectId.value = "";
  resetHistory();
  dirty.value = false;
  saveStatus.value = "已保存";
  await nextTick();
  restoreCameraForCurrentPage(fitView);
}

function restoreCameraForCurrentPage(fitView = false) {
  const page = currentPage.value;
  const canvas = canvasRef.value;
  if (!page || !canvas) return;
  const settings: AnyRec = page.scene.sceneSettings || {};
  if (settings.cameraPosition && settings.cameraTarget) {
    const ok = canvas.applyCameraView?.({
      position: settings.cameraPosition,
      target: settings.cameraTarget,
      fov: settings.cameraFov
    });
    if (ok) return;
  }
  if (fitView) {
    if (page.scene.objects.length) canvas.applyCameraPreset?.("focus" as CameraPreset);
    else canvas.applyCameraPreset?.("panorama" as CameraPreset);
  }
}

async function loadModel() {
  if (!uid.value) {
    message.error("缺少数字孪生应用标识");
    return;
  }
  loading.value = true;
  pages.value = [];
  currentPageId.value = "";
  modelName.value = "";
  selectedObjectId.value = "";
  resetHistory();
  dirty.value = false;
  try {
    await fetchPages(undefined, false, true);
  } catch {
    message.error("加载 3D 场景数据失败");
    if (!pages.value.length) {
      const page = normalize3DPayload(createEmpty3DPage(makeId("page"), "主页", true));
      page.isHome = true;
      pages.value = [page];
      applyDemoStarterIfEmpty();
      currentPageId.value = page.id;
      await nextTick();
      restoreCameraForCurrentPage(true);
    }
  } finally {
    loading.value = false;
    await nextTick();
    if (currentPage.value && currentPage.value.scene.objects.length) {
      canvasRef.value?.applyCameraPreset?.("focus" as CameraPreset);
    }
  }
}

async function saveCurrentPage(silent = false): Promise<boolean> {
  const page = currentPage.value;
  if (!page || !uid.value) return false;
  if (saving.value) return false;
  saving.value = true;
  saveStatus.value = "保存中...";
  try {
    const cameraState = canvasRef.value?.getCameraState?.();
    if (cameraState) {
      const pos = cameraState.position;
      const target = cameraState.target;
      if (Array.isArray(pos)) {
        page.scene.sceneSettings.cameraPosition = { x: Number(pos[0]) || 0, y: Number(pos[1]) || 0, z: Number(pos[2]) || 0 };
      }
      if (Array.isArray(target)) {
        page.scene.sceneSettings.cameraTarget = { x: Number(target[0]) || 0, y: Number(target[1]) || 0, z: Number(target[2]) || 0 };
      }
      if (cameraState.fov !== undefined) page.scene.sceneSettings.cameraFov = Number(cameraState.fov) || 45;
    }
    const scene = serialize3DScene(page.scene);
    const serialized = serialize3DPayload(page, uid.value);
    const response: any = await displayModelApi.saveDisplayModelLayerData({
      uuid: uid.value,
      muid: uid.value,
      pageid: page.id,
      pageName: page.name,
      pageType: 2,
      isHome: page.isHome ? 1 : 0,
      LayerData: serialized.LayerData,
      saveData: scene
    });
    const data = response?.data || {};
    const code = Number(data.code);
    if (code === 0 || code === 200 || code === 1000) {
      dirty.value = false;
      saveStatus.value = "已保存";
      if (!silent) message.success("保存成功");
      return true;
    }
    saveStatus.value = "保存失败";
    message.error(data.msg || "保存失败");
    return false;
  } catch {
    saveStatus.value = "保存失败";
    message.error("保存失败，请检查网络连接");
    return false;
  } finally {
    saving.value = false;
  }
}

/* ------------------------------ 页面 CRUD ------------------------------ */

async function switchPage(pageId: string) {
  if (pageId === currentPageId.value) return;
  if (dirty.value) await saveCurrentPage(true);
  if (!pages.value.some((page) => page.id === pageId)) return;
  currentPageId.value = pageId;
  selectedObjectId.value = "";
  resetHistory();
  dirty.value = false;
  saveStatus.value = "已保存";
  await nextTick();
  restoreCameraForCurrentPage(false);
  if (currentPage.value?.scene.objects.length) {
    const settings: AnyRec = currentPage.value.scene.sceneSettings || {};
    if (!settings.cameraPosition) canvasRef.value?.applyCameraPreset?.("focus" as CameraPreset);
  }
}

function openPageDialog(isLogin = false, page?: Display3DPageModel | null) {
  if (page) {
    pageDialog.mode = "rename";
    pageDialog.isLogin = false;
    pageDialog.pageId = page.id;
    pageDialog.name = page.name;
  } else {
    pageDialog.mode = "add";
    pageDialog.isLogin = isLogin;
    pageDialog.pageId = "";
    pageDialog.name = isLogin ? "登录页" : `页面 ${pages.value.length + 1}`;
  }
  pageDialog.visible = true;
  nextTick(() => pageDialogInput.value?.focus?.());
}

async function confirmPageDialog() {
  const name = pageDialog.name.trim();
  if (!name) {
    message.warning("页面名称不能为空");
    return;
  }
  const mode = pageDialog.mode;
  const isLogin = pageDialog.isLogin;
  const targetId = pageDialog.pageId;
  pageDialog.visible = false;
  if (mode === "add") {
    if (isLogin && pages.value.some((page) => page.isLogin)) {
      message.warning("登录页已存在，每个应用仅允许一个登录页");
      return;
    }
    if (dirty.value) await saveCurrentPage(true);
    try {
      const response: any = await displayModelApi.displayModelPageAdd({
        muid: uid.value,
        pageName: name,
        pageType: 2,
        isLogin: isLogin ? 1 : 0
      });
      const data = response?.data || {};
      if (Number(data.code) !== 0) {
        message.error(data.msg || "新增页面失败");
        return;
      }
      const newId = String(data.pageId || data.PageId || data.page_id || data.page?.PageId || data.page?.pageId || "");
      await fetchPages(newId || undefined);
      message.success("页面已添加");
    } catch {
      message.error("新增页面失败");
    }
    return;
  }
  if (!targetId) return;
  try {
    const response: any = await displayModelApi.displayModelPageEdit({ pageid: targetId, pageName: name });
    const data = response?.data || {};
    if (Number(data.code) !== 0) {
      message.error(data.msg || "重命名失败");
      return;
    }
    const page = pages.value.find((entry) => entry.id === targetId);
    if (page) page.name = name;
    markDirty();
    message.success("页面已重命名");
  } catch {
    message.error("重命名失败");
  }
}

async function copyCurrentPage() {
  const page = currentPage.value;
  if (!page || !uid.value) return;
  if (dirty.value) await saveCurrentPage(true);
  const oldIds = new Set(pages.value.map((entry) => entry.id));
  try {
    const response: any = await displayModelApi.displayModelPageCopy({ muid: uid.value, pageid: page.id });
    const data = response?.data || {};
    if (Number(data.code) !== 0) {
      message.error(data.msg || "复制页面失败");
      return;
    }
    const createdId = String(data.pageId || data.PageId || data.page_id || data.page?.PageId || data.page?.pageId || "");
    if (createdId && !oldIds.has(createdId)) {
      await fetchPages(createdId);
    } else {
      const listResponse: any = await displayModelApi.getDisplayModelLayerData({ muid: uid.value, pageType: 2 });
      const list = extractPageList(listResponse?.data || {}).map((raw: any) => normalize3DPayload(raw));
      const created = list.find((entry: Display3DPageModel) => !oldIds.has(entry.id));
      await fetchPages(created ? created.id : undefined);
    }
    message.success("页面已复制");
  } catch {
    message.error("复制页面失败");
  }
}

async function setCurrentHome() {
  const page = currentPage.value;
  if (!page || page.isHome || !uid.value) return;
  try {
    const response: any = await displayModelApi.displayModelPageSetHome({ muid: uid.value, pageid: page.id });
    const data = response?.data || {};
    if (Number(data.code) !== 0) {
      message.error(data.msg || "设置首页失败");
      return;
    }
    pages.value.forEach((entry) => {
      entry.isHome = entry.id === page.id;
    });
    markDirty();
    message.success("已设为首页");
  } catch {
    message.error("设置首页失败");
  }
}

function deleteCurrentPage() {
  const page = currentPage.value;
  if (!page || pages.value.length <= 1) return;
  confirm({
    title: "删除页面",
    content: `确定删除页面「${page.name}」吗？此操作不可恢复。`,
    okText: "删除",
    cancelText: "取消",
    okType: "danger",
    onOk: async () => {
      try {
        const response: any = await displayModelApi.displayModelPageDel({ pageid: page.id, muid: uid.value });
        const data = response?.data || {};
        if (Number(data.code) !== 0) {
          message.error(data.msg || "删除页面失败");
          return;
        }
        await fetchPages();
        message.success("页面已删除");
      } catch {
        message.error("删除页面失败");
      }
    }
  });
}

async function movePage(direction: number) {
  const index = pages.value.findIndex((page) => page.id === currentPageId.value);
  const targetIndex = index + direction;
  if (index < 0 || targetIndex < 0 || targetIndex >= pages.value.length) return;
  const list = [...pages.value];
  const [moved] = list.splice(index, 1);
  list.splice(targetIndex, 0, moved);
  list.forEach((page, order) => {
    page.sortOrder = order;
  });
  pages.value = list;
  markDirty();
  try {
    await displayModelApi.displayModelPageSort({
      muid: uid.value,
      pages: list.map((page, order) => ({
        page_id: page.id,
        page_id_str: page.id,
        pageId: page.id,
        sort_order: order,
        sortOrder: order
      }))
    });
  } catch {
    // 本地已排序
  }
}

/* ------------------------------ 选中与对象操作 ------------------------------ */

function selectObject(id: string | null | undefined) {
  selectedObjectId.value = id || "";
}

function focusObjectById(id: string) {
  if (!id) return;
  selectObject(id);
  nextTick(() => canvasRef.value?.focusObject?.(id));
}

function focusSelected() {
  if (selectedObjectId.value) canvasRef.value?.focusObject?.(selectedObjectId.value);
}

function duplicateSelectedObject() {
  const page = currentPage.value;
  const src = selectedObject.value;
  if (!page || !src) return;
  pushHistory();
  const copy = deepClone(src) as AnyRec;
  copy.id = makeId("obj");
  copy.name = uniqueObjectName(`${src.name || src.type} 副本`);
  copy.x = Number(src.x || 0) + 1.5;
  copy.z = Number(src.z || 0) + 1.5;
  copy.locked = false;
  if (copy.label2D) {
    copy.label2D.identifier = copy.id;
    copy.label2D.name = copy.name;
  }
  page.scene.objects.push(copy);
  selectedObjectId.value = copy.id;
  markDirty();
}

function deleteSelectedObject() {
  if (!selectedObjectId.value) return;
  deleteObjectById(selectedObjectId.value);
}

function deleteObjectById(id: string) {
  const page = currentPage.value;
  if (!page || !id) return;
  const index = page.scene.objects.findIndex((obj: AnyRec) => obj.id === id);
  if (index < 0) return;
  pushHistory();
  page.scene.objects.splice(index, 1);
  if (selectedObjectId.value === id) selectedObjectId.value = "";
  markDirty();
}

function uniqueObjectName(baseName: string): string {
  const base = String(baseName || "对象").trim() || "对象";
  const names = new Set(currentObjects.value.map((obj: AnyRec) => String(obj.name || "")));
  if (!names.has(base)) return base;
  let idx = 2;
  while (names.has(`${base} ${idx}`)) idx++;
  return `${base} ${idx}`;
}

function toggleObjectVisible(id: string) {
  const obj = currentObjects.value.find((entry: AnyRec) => entry.id === id);
  if (!obj) return;
  pushHistory();
  obj.visible = obj.visible === false;
  markDirty();
}

function toggleObjectLock(id: string) {
  const obj = currentObjects.value.find((entry: AnyRec) => entry.id === id);
  if (!obj) return;
  pushHistory();
  obj.locked = !obj.locked;
  markDirty();
}

function onTransformStart() {
  pushHistory();
}

function onTransformChange(id: string, patch: AnyRec) {
  const obj = currentObjects.value.find((entry: AnyRec) => entry.id === id);
  if (!obj) return;
  Object.assign(obj, patch);
  markDirty();
}

function onTransformEnd() {
  markDirty();
}

function onPropertyUpdate(patch: AnyRec) {
  const obj = selectedObject.value;
  if (!obj) return;
  if (patch && Object.keys(patch).length) {
    const now = Date.now();
    if (now - lastPropHistoryAt > 500 || lastPropHistoryId !== obj.id) {
      pushHistory();
      lastPropHistoryAt = now;
      lastPropHistoryId = obj.id;
    }
    Object.assign(obj, patch);
  }
  markDirty();
}

function onOverlayUpdateObject(id: string, patch: AnyRec) {
  const obj = currentObjects.value.find((entry: AnyRec) => entry.id === id);
  if (!obj) return;
  const now = Date.now();
  if (now - lastPropHistoryAt > 400 || lastPropHistoryId !== id) {
    pushHistory();
    lastPropHistoryAt = now;
    lastPropHistoryId = id;
  }
  Object.assign(obj, patch);
  markDirty();
}

function onPropertyAction(action: string) {
  if (action === "duplicate") duplicateSelectedObject();
  else if (action === "delete") deleteSelectedObject();
  else if (action === "focus") focusSelected();
}

function onObjectDoubleClick(id: string) {
  focusObjectById(id);
}

/* ------------------------------ 组件添加 ------------------------------ */

function nextSpawnPosition(index: number) {
  const cols = 5;
  return {
    x: ((index % cols) - (cols - 1) / 2) * 4.2,
    y: 1,
    z: (Math.floor(index / cols) - 0.5) * 4.2
  };
}

function addCatalogItem(item: AnyRec) {
  const page = currentPage.value;
  if (!page || !item) return;
  const type = String(item.type || "");
  if (type === "gltf") {
    triggerModelLoad("add");
    return;
  }
  pushHistory();
  const meta: AnyRec = get3DModelMeta(type) || {};
  const spawn = nextSpawnPosition(page.scene.objects.length);
  const overrides: AnyRec = {
    name: uniqueObjectName(String(item.label || meta.label || type || "对象")),
    x: spawn.x,
    y: type === "dtGroundGrid" || type === "dtRoad" || type === "dtPark" ? 0 : 1.2,
    z: spawn.z
  };
  if (/^point_light$|^spot_light$|^ambient_light$|^directional_light$/.test(type)) {
    overrides.lightType = type.includes("spot") ? "spot" : type.includes("ambient") ? "ambient" : type.includes("directional") ? "directional" : "point";
    overrides.lightIntensity = 1;
    overrides.lightDistance = 20;
    overrides.lightAngle = Math.PI / 4;
    overrides.color = "#ffdd66";
    overrides.y = 4;
  }
  if (type === "flowPipe") {
    overrides.y = 1.5;
    overrides.points = [
      { x: spawn.x, y: 1.5, z: spawn.z },
      { x: spawn.x + 4, y: 1.5, z: spawn.z }
    ];
  }
  if (type === "webEmbed") {
    overrides.uiX = 24;
    overrides.uiY = 24;
    overrides.uiWidth = 360;
    overrides.uiHeight = 220;
  }
  const object = create3DObject(type, overrides);
  page.scene.objects.push(object);
  selectedObjectId.value = object.id;
  markDirty();
}

function add2DComponent(item: AnyRec) {
  const page = currentPage.value;
  if (!page || !item) return;
  const shape = String(item.shape || item.type || "view-svg-rect");
  const meta: AnyRec = item.label || item.imageURL ? { ...(get2DComponentMeta(shape) || {}), ...item } : get2DComponentMeta(shape) || {};
  const cell = create2DCellFromShape(shape, meta);
  const detail: AnyRec = cell.data?.detail || cell.detail || {};
  if (detail.style?.position) {
    detail.style.position.x = 0;
    detail.style.position.y = 0;
  }
  pushHistory();
  const index = page.scene.objects.length;
  const object = create3DObject("2dComponent", {
    name: uniqueObjectName(String(item.label || item.text || detail.name || shape)),
    is2DComponent: true,
    label2D: detail,
    uiWidth: Number(detail.style?.position?.w) || 160,
    uiHeight: Number(detail.style?.position?.h) || 100,
    uiX: 32 + (index % 6) * 24,
    uiY: 32 + (index % 6) * 24,
    x: 0,
    y: 3,
    z: 0
  });
  detail.identifier = object.id;
  object.typeName = "2D组件";
  page.scene.objects.push(object);
  selectedObjectId.value = object.id;
  markDirty();
}

/* ------------------------------ 场景设置 ------------------------------ */

function updateSceneSettings(patch: AnyRec) {
  const page = currentPage.value;
  if (!page || !patch) return;
  page.scene.sceneSettings = normalize3DSettings({ ...page.scene.sceneSettings, ...patch });
  markDirty();
}

function updateSceneExtras(patch: AnyRec) {
  const page = currentPage.value;
  if (!page || !patch) return;
  page.scene.sceneExtras = normalize3DExtras({ ...page.scene.sceneExtras, ...patch });
  markDirty();
}

function applyEnvironmentSetting(preset: string) {
  const page = currentPage.value;
  if (!page) return;
  const next = deepClone(page.scene.sceneSettings);
  applyEnvironmentPreset(next, preset);
  page.scene.sceneSettings = normalize3DSettings(next);
  markDirty();
}

function applyLightingPreset(preset: string) {
  const page = currentPage.value;
  if (!page) return;
  const presetValues = LIGHTING_PRESET_VALUES[preset] || LIGHTING_PRESET_VALUES.day;
  const settings = deepClone(page.scene.sceneSettings);
  settings.lightingPreset = preset;
  settings.lightSettings = { ...(settings.lightSettings || {}), ...presetValues };
  page.scene.sceneSettings = normalize3DSettings(settings);
  markDirty();
}

function resetLightSettings() {
  const page = currentPage.value;
  if (!page) return;
  const base = createDefault3DSettings();
  page.scene.sceneSettings = normalize3DSettings({
    ...page.scene.sceneSettings,
    lightingPreset: base.lightingPreset,
    lightSettings: deepClone(base.lightSettings)
  });
  markDirty();
}

function resetSceneSettings() {
  const page = currentPage.value;
  if (!page) return;
  pushHistory();
  page.scene.sceneSettings = normalize3DSettings(deepClone(createDefault3DSettings()));
  markDirty();
}

function onInspectAction(action: string) {
  const page = currentPage.value;
  if (!page) return;
  if (action === "showAll") {
    pushHistory();
    page.scene.objects.forEach((obj: AnyRec) => (obj.visible = true));
  } else if (action === "unlockAll") {
    pushHistory();
    page.scene.objects.forEach((obj: AnyRec) => (obj.locked = false));
  } else if (action === "cleanInvalidKeyframes") {
    pushHistory();
    const tracks = Array.isArray(page.scene.sceneExtras.timelineTracks) ? page.scene.sceneExtras.timelineTracks : [];
    for (const track of tracks) {
      if (!track || !Array.isArray(track.keyframes)) continue;
      track.keyframes = track.keyframes.filter(
        (kf: AnyRec) => kf && typeof kf === "object" && kf.time !== undefined && kf.time !== null && Number.isFinite(Number(kf.time))
      );
    }
    message.success("已清理无效关键帧");
  } else if (action === "cleanInvalidEvents") {
    pushHistory();
    const validActions = new Set(["link", "SetValue", "visible", "SysScript", "DeviceView", "RestApi", "Animation"]);
    for (const obj of page.scene.objects) {
      if (!Array.isArray(obj.action)) continue;
      obj.action = obj.action.filter((act: AnyRec) => act && typeof act === "object" && act.type && validActions.has(String(act.action || "")));
    }
    message.success("已清理无效事件");
  }
  markDirty();
}

/* ------------------------------ 相机与视角 ------------------------------ */

function applyCameraPreset(preset: string) {
  canvasRef.value?.applyCameraPreset?.(preset as CameraPreset);
}

function selectCanvasView(preset: CameraPreset) {
  activeCameraView.value = preset;
  canvasRef.value?.applyCameraPreset?.(preset);
}

function applyCameraView(view: AnyRec) {
  const ok = canvasRef.value?.applyCameraView?.(view);
  if (!ok) {
    message.warning("无法应用所选相机视角");
    return;
  }
  message.success(`已应用视角：${view?.name || "预设"}`);
}

function captureCameraView(payload: { name?: string; updateId?: string }) {
  const state = canvasRef.value?.getCameraState?.();
  if (!state) {
    message.error("当前无法读取相机状态");
    return;
  }
  const views = Array.isArray(currentExtras.value.cameraViews) ? deepClone(currentExtras.value.cameraViews) : [];
  if (payload?.updateId) {
    const idx = views.findIndex((entry: AnyRec) => entry.id === payload.updateId);
    if (idx >= 0) {
      const next = createCameraView(payload.name || views[idx].name || `视角 ${idx + 1}`, state);
      views[idx] = { ...views[idx], ...next, id: views[idx].id, name: payload.name || views[idx].name };
      updateSceneExtras({ cameraViews: views });
      message.success("已更新相机视角");
      return;
    }
  }
  const view = createCameraView(payload?.name || `视角 ${views.length + 1}`, state);
  views.push(view);
  const patch: AnyRec = { cameraViews: views };
  if (!currentExtras.value.defaultCameraId) patch.defaultCameraId = view.id;
  updateSceneExtras(patch);
  message.success("已保存当前相机视角");
}

function startDrawPipe() {
  if (!currentPage.value) return;
  activePanel.value = "";
  drawPipeMode.value = true;
  message.info("请在场景中依次单击添加管道节点，双击或按 Enter 完成");
}

function cancelDrawPipe() {
  drawPipeMode.value = false;
  canvasRef.value?.cancelPipeDrawing?.();
}

function onPipeComplete(points: Array<{ x: number; y: number; z: number }>) {
  const page = currentPage.value;
  drawPipeMode.value = false;
  if (!page || !Array.isArray(points) || points.length < 2) return;
  pushHistory();
  const first = points[0];
  const object = create3DObject("flowPipe", {
    name: uniqueObjectName(`流动管道 ${page.scene.objects.length + 1}`),
    x: first.x,
    y: first.y,
    z: first.z,
    points: deepClone(points)
  });
  page.scene.objects.push(object);
  selectedObjectId.value = object.id;
  markDirty();
  message.success("流动管道创建成功");
}

/* ------------------------------ 模板 ------------------------------ */

function applySceneTemplate(templateId: string) {
  const page = currentPage.value;
  if (!page) return;
  pushHistory();
  if (templateId === "__blank__") {
    page.scene.objects = [];
    page.scene.sceneSettings = createDefault3DSettings();
    page.scene.sceneExtras = normalize3DExtras({});
  } else {
    const templateScene = build3DTemplateScene(templateId);
    page.scene.objects = deepClone(templateScene.objects).map((obj: AnyRec, index: number) => normalize3DObject(obj, index));
    page.scene.sceneSettings = normalize3DSettings(deepClone(templateScene.sceneSettings));
    page.scene.sceneExtras = normalize3DExtras(deepClone(templateScene.sceneExtras));
  }
  page.scene.objectCount = page.scene.objects.length;
  selectedObjectId.value = "";
  markDirty();
  message.success(templateId === "__blank__" ? "已切换为空白场景" : "场景模板已应用");
  nextTick(() => {
    if (page.scene.objects.length) canvasRef.value?.applyCameraPreset?.("focus" as CameraPreset);
    else canvasRef.value?.applyCameraPreset?.("panorama" as CameraPreset);
  });
}

/* ------------------------------ 外部模型 ------------------------------ */

function triggerModelLoad(mode: "add" | "library") {
  modelInputMode = mode;
  if (modelInput.value) {
    modelInput.value.value = "";
    modelInput.value.click();
  }
}

function baseFileName(name: string) {
  return String(name || "model").replace(/\.[^.]+$/, "") || "model";
}

function fileExt(name: string) {
  const idx = String(name || "").lastIndexOf(".");
  return idx >= 0 ? String(name).slice(idx + 1).toLowerCase() : "glb";
}

function onModelFileChange(event: Event) {
  const input = event.target as HTMLInputElement;
  const file = input.files?.[0];
  if (!file) return;
  handleModelFile(file, modelInputMode);
  input.value = "";
}

async function handleModelFile(file: File, mode: "add" | "library") {
  const supported = ["gltf", "glb", "fbx", "obj", "stl", "ply"];
  const ext = fileExt(file.name);
  if (!supported.includes(ext)) {
    message.warning("仅支持 GLTF / GLB / FBX / OBJ / STL / PLY 模型文件");
    return;
  }
  if (file.size > 60 * 1024 * 1024) {
    message.warning("模型文件过大（超过 60MB）");
    return;
  }
  modelLoading.value = true;
  try {
    const uploaded = await uploadModelFile(file);
    let clips: string[] = [];
    try {
      const loaded = await loadGltfFromFile(file);
      clips = (loaded.result.animations || []).map((anim: AnyRec) => String(anim.name || "")).filter(Boolean);
    } catch {
      // 非 GLTF 或检测失败时忽略动画片段
    }
    const name = baseFileName(file.name);
    const url = uploaded.url || uploaded.dataUrl;
    if (mode === "library") {
      const entry: LocalModel = {
        id: makeId("local"),
        name,
        url,
        dataUrl: uploaded.dataUrl,
        format: ext.toUpperCase(),
        source: "local"
      };
      if (file.size <= 8 * 1024 * 1024) localModels.value = [entry, ...localModels.value];
    }
    await addExternalModelObject({ name, fileName: file.name, url, clips });
    message.success(mode === "library" ? "模型已上传并添加到场景" : "模型已加载到场景");
  } catch (error: AnyRec) {
    message.error(`模型加载失败：${error?.message || "文件格式不正确"}`);
  } finally {
    modelLoading.value = false;
  }
}

async function addExternalModelObject(payload: { name: string; fileName?: string; url: string; clips?: string[] }) {
  const page = currentPage.value;
  if (!page) return;
  pushHistory();
  const index = page.scene.objects.length;
  const spawn = nextSpawnPosition(index);
  const object = create3DObject("gltf", {
    name: uniqueObjectName(payload.name || "外部模型"),
    modelName: payload.name || "外部模型",
    modelPath: payload.fileName || payload.name || "",
    modelUrl: payload.url,
    isExternalModel: true,
    x: spawn.x,
    y: 0,
    z: spawn.z,
    gltfAnimations: payload.clips || [],
    gltfAnimationGroups: []
  });
  page.scene.objects.push(object);
  selectedObjectId.value = object.id;
  markDirty();
}

function addLocalModelToScene(model: LocalModel) {
  if (!model) return;
  addExternalModelObject({
    name: model.name,
    fileName: `${model.name}.${String(model.format || "glb").toLowerCase()}`,
    url: model.dataUrl || model.url
  });
}

function removeLocalModel(id: string) {
  localModels.value = localModels.value.filter((m) => m.id !== id);
}

function onPolyHavenReady(payload: { url: string; dataUrl: string; name: string; source: string }) {
  const name = baseFileName(payload.name || "polyhaven");
  const entry: LocalModel = {
    id: makeId("local"),
    name,
    url: payload.url || payload.dataUrl,
    dataUrl: payload.dataUrl,
    format: "GLB",
    source: payload.source || "polyhaven"
  };
  localModels.value = [entry, ...localModels.value];
  addExternalModelObject({ name, fileName: `${name}.glb`, url: entry.url });
}

function onGltfAnimations(id: string, clips: string[]) {
  const obj = currentObjects.value.find((entry: AnyRec) => entry.id === id);
  if (!obj) return;
  obj.gltfAnimations = clips.slice();
}

function onGltfError(id: string, error: unknown) {
  const text = error instanceof Error ? error.message : String(error || "");
  if (id) message.warning(`模型加载失败：${text || "请检查模型地址"}`);
}

function notify(text: string, type = "info") {
  const fn = (message as AnyRec)[type] || message.info;
  fn(text);
}

function persistLocalModels() {
  try {
    const list = localModels.value.map(({ id, name, url, format, source }) => ({ id, name, url, format, source }));
    window.localStorage.setItem(LOCAL_MODEL_KEY, JSON.stringify(list));
  } catch {
    // 忽略本地缓存失败
  }
}

async function initLocalModels() {
  let saved: LocalModel[] = [];
  try {
    const raw = window.localStorage.getItem(LOCAL_MODEL_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    if (Array.isArray(parsed)) {
      saved = parsed
        .filter((m: AnyRec) => m && m.url)
        .map((m: AnyRec) => ({
          id: String(m.id || makeId("local")),
          name: String(m.name || "模型"),
          url: String(m.url),
          format: m.format ? String(m.format) : fileExt(String(m.url)).toUpperCase(),
          source: m.source ? String(m.source) : "local"
        }));
    }
  } catch {
    saved = [];
  }
  const seen = new Set(saved.map((m) => m.url));
  try {
    const manifest = await fetchLocalModelManifest();
    for (const entry of manifest) {
      if (!entry.url || seen.has(entry.url)) continue;
      seen.add(entry.url);
      saved.push({
        id: makeId("manifest"),
        name: baseFileName(entry.name || entry.url),
        url: entry.url,
        format: fileExt(entry.url).toUpperCase(),
        source: "manifest"
      });
    }
  } catch {
    // manifest 可选
  }
  localModels.value = saved;
}

/* ------------------------------ 2D 桥接对话框 ------------------------------ */

function openDeviceDataDialog(payload: AnyRec) {
  deviceDialog.context = payload || {};
  deviceDialog.deviceSN = payload?.bind?.deviceSN || payload?.condition?.deviceSN || payload?.deviceSN || "";
  deviceDialog.open = true;
}

function onDevicePointSelect(point: AnyRec) {
  const ctx = deviceDialog.context;
  if (ctx) {
    if (ctx.__mode === "3dMain" || ctx.__mode === "3dAxis") {
      const obj = currentObjects.value.find((entry: AnyRec) => entry.id === ctx.objectId);
      if (obj) {
        if (ctx.__mode === "3dMain") {
          obj.dataID = point.dataID;
          obj.dataName = point.dataName;
          obj.deviceSN = point.deviceSN;
          obj.isBandDevice = Boolean(point.deviceSN);
          if (obj.dataUnit === undefined) obj.dataUnit = point.dataUnit;
        } else if (ctx.axis) {
          const prev = obj.positionBindings?.[ctx.axis] || {};
          obj.positionBindings = {
            ...(obj.positionBindings || {}),
            [ctx.axis]: {
              ...prev,
              dataID: point.dataID,
              dataName: point.dataName,
              deviceSN: point.deviceSN,
              bindTransform: prev.bindTransform || "direct"
            }
          };
        }
        markDirty();
      }
    } else {
      for (const target of [ctx.bind, ctx.condition]) {
        if (!target) continue;
        target.dataID = point.dataID;
        target.dataName = point.dataName;
        target.deviceSN = point.deviceSN;
        target.isBandDevice = Boolean(point.deviceSN);
        if (target.dataUnit === undefined) target.dataUnit = point.dataUnit;
      }
      markDirty();
    }
  }
  deviceDialog.open = false;
}

function openLinkDialog(act: AnyRec) {
  if (!act) return;
  if (!act.link) {
    act.link = {
      linkType: "Inside",
      isPopUp: false,
      width: 800,
      height: 600,
      title: "",
      autoClose: false,
      External: "",
      ExternalSource: { Url: "", Page: "" },
      OpenExternalType: "Current",
      Inside: { displayUUID: "", pageUUID: "", displayType: 1 }
    };
  }
  if (!act.link.Inside) act.link.Inside = { displayUUID: "", pageUUID: "", displayType: 1 };
  if (!act.link.ExternalSource) act.link.ExternalSource = { Url: act.link.External || "", Page: "" };
  linkDialog.link = act.link;
  linkDialog.open = true;
}

/* ------------------------------ 导入导出 ------------------------------ */

function exportScene() {
  const page = currentPage.value;
  if (!page) return;
  try {
    const payload = {
      version: 1,
      pageName: page.name,
      layer: { backColor: page.scene.sceneSettings.backgroundColor || "#0b1a2b" },
      components: serialize3DScene(page.scene)
    };
    const encrypted = String(encryptSm(JSON.stringify(payload)));
    const safeName = (page.name || "scene").replace(/[\\/:*?"<>|]/g, "_");
    const blob = new Blob([encrypted], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${safeName}.fcx3d.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    message.success("3D 场景已导出");
  } catch {
    message.error("导出失败");
  }
}

function onImportFile(event: Event) {
  const input = event.target as HTMLInputElement;
  const file = input.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const text = String(reader.result || "").trim();
      let payload: AnyRec;
      try {
        payload = JSON.parse(String(decryptSm(text)));
      } catch {
        payload = JSON.parse(text);
      }
      const root = payload && typeof payload === "object" ? payload : {};
      const saveData = root.saveData && typeof root.saveData === "object" ? root.saveData : root;
      const normalized = normalize3DPayload({
        pages: undefined,
        objects: Array.isArray(saveData.objects) ? saveData.objects : undefined,
        sceneSettings: saveData.sceneSettings,
        sceneExtras: saveData.sceneExtras,
        components: saveData.components || (payload.components ? payload.components : undefined),
        layer: payload.layer
      });
      const page = currentPage.value;
      if (!page) return;
      const objects = normalized.scene.objects;
      const hasObjects = objects.length > 0;
      pushHistory();
      page.scene.objects = deepClone(objects).map((obj: AnyRec, index: number) => normalize3DObject(obj, index));
      if (normalized.scene.sceneSettings) page.scene.sceneSettings = normalize3DSettings(deepClone(normalized.scene.sceneSettings));
      if (normalized.scene.sceneExtras) page.scene.sceneExtras = normalize3DExtras(deepClone(normalized.scene.sceneExtras));
      page.scene.objectCount = page.scene.objects.length;
      selectedObjectId.value = "";
      markDirty();
      nextTick(() => {
        if (hasObjects) canvasRef.value?.applyCameraPreset?.("focus" as CameraPreset);
      });
      message.success("3D 场景已导入");
    } catch {
      message.error("导入失败：文件格式不正确或已损坏");
    }
  };
  reader.readAsText(file);
  input.value = "";
}

/* ------------------------------ 工具栏与面板 ------------------------------ */

function closeActivePanel() {
  activePanel.value = "";
}

const PANEL_BUTTON_TITLES: Record<string, string> = {
  sceneSettings: "场景设置",
  lightSettings: "灯光设置",
  inspect: "检查",
  advanced: "高级"
};

watch(activePanel, async (key) => {
  if (!key) return;
  await nextTick();
  const title = PANEL_BUTTON_TITLES[key];
  if (!title) return;
  const btn = Array.from(document.querySelectorAll<HTMLElement>(".ism-3d-editor .editor-header .toolbar-btn")).find(
    (el) => el.getAttribute("title") === title
  );
  if (btn) {
    panelLeft.value = btn.getBoundingClientRect().left;
  }
});

function togglePanel(key: Exclude<PanelKey, "">) {
  activePanel.value = activePanel.value === key ? "" : key;
}

function onToolbarAction(action: string) {
  switch (action) {
    case "back":
      goBack();
      break;
    case "save":
      saveCurrentPage();
      break;
    case "import":
      importInput.value?.click();
      break;
    case "export":
      exportScene();
      break;
    case "loadModel":
      triggerModelLoad("add");
      break;
    case "undo":
      undo();
      break;
    case "redo":
      redo();
      break;
    case "duplicate":
      duplicateSelectedObject();
      break;
    case "focus":
      focusSelected();
      break;
    case "delete":
      deleteSelectedObject();
      break;
    case "select":
      toolMode.value = "select";
      break;
    case "translate":
      toolMode.value = "translate";
      break;
    case "rotate":
      toolMode.value = "rotate";
      break;
    case "scale":
      toolMode.value = "scale";
      break;
    case "sceneSettings":
    case "lightSettings":
    case "inspect":
    case "advanced":
      togglePanel(action);
      break;
    case "templates":
      templatePickerOpen.value = true;
      break;
    case "preview":
      previewApp();
      break;
    case "help":
      helpOpen.value = true;
      break;
    default:
      break;
  }
}

async function previewApp() {
  if (dirty.value) {
    const saved = await saveCurrentPage(true);
    if (!saved) return;
  }
  const resolved = router.resolve(`/DisPlay3DRunApp/${uid.value}`);
  window.open(resolved.href, "_blank");
}

function goBack() {
  if (!dirty.value) {
    router.push("/DigitalTwin");
    return;
  }
  confirm({
    title: "返回数字孪生列表",
    content: "当前场景有未保存的修改，确定放弃修改并返回吗？",
    okText: "放弃并返回",
    cancelText: "继续编辑",
    onOk: () => {
      router.push("/DigitalTwin");
    }
  });
}

/* ------------------------------ 拖拽画布 ------------------------------ */

function onCanvasDragOver(event: DragEvent) {
  if (!event.dataTransfer) return;
  const types = Array.from(event.dataTransfer.types || []);
  if (types.includes("application/x-ism3d-component") || types.includes("application/x-ism2d-component")) {
    event.dataTransfer.dropEffect = "copy";
  }
}

function onCanvasDrop(event: DragEvent) {
  const data = event.dataTransfer;
  if (!data) return;
  const payload3d = data.getData("application/x-ism3d-component");
  if (payload3d) {
    try {
      addCatalogItem(JSON.parse(payload3d));
    } catch {
      // ignore
    }
    return;
  }
  const payload2d = data.getData("application/x-ism2d-component");
  if (payload2d) {
    try {
      add2DComponent(JSON.parse(payload2d));
    } catch {
      // ignore
    }
    return;
  }
  const files = Array.from(data.files || []);
  const modelFile = files.find((f) => ["gltf", "glb", "fbx", "obj", "stl", "ply"].includes(fileExt(f.name)));
  if (modelFile) handleModelFile(modelFile, "add");
}

/* ------------------------------ 键盘快捷键 ------------------------------ */

function onKeyDown(event: KeyboardEvent) {
  const target = event.target as HTMLElement | null;
  const tagName = target?.tagName ? target.tagName.toLowerCase() : "";
  const editing =
    tagName === "input" || tagName === "textarea" || tagName === "select" || Boolean(target?.isContentEditable);
  const ctrl = event.ctrlKey || event.metaKey;

  if (ctrl && event.key.toLowerCase() === "s") {
    event.preventDefault();
    saveCurrentPage();
    return;
  }
  if (editing || pageDialog.visible) return;

  if (ctrl && event.key.toLowerCase() === "z") {
    event.preventDefault();
    if (event.shiftKey) redo();
    else undo();
    return;
  }
  if (ctrl && event.key.toLowerCase() === "y") {
    event.preventDefault();
    redo();
    return;
  }
  if (ctrl && event.key.toLowerCase() === "d") {
    event.preventDefault();
    duplicateSelectedObject();
    return;
  }
  if (event.key === "Escape") {
    if (activePanel.value) {
      activePanel.value = "";
      return;
    }
    if (drawPipeMode.value) {
      cancelDrawPipe();
      return;
    }
    selectObject("");
    return;
  }
  if (event.key === "Delete" || event.key === "Backspace") {
    if (selectedObject.value) {
      event.preventDefault();
      deleteSelectedObject();
    }
    return;
  }
  const key = event.key.toLowerCase();
  if (key === "w" || key === "q") toolMode.value = "select";
  else if (key === "e") toolMode.value = "translate";
  else if (key === "r") toolMode.value = "rotate";
  else if (key === "s") toolMode.value = "scale";
  else if (key === "g" || key === "f") {
    if (selectedObjectId.value) canvasRef.value?.focusObject?.(selectedObjectId.value);
    else canvasRef.value?.applyCameraPreset?.("panorama" as CameraPreset);
  } else if (key === "h" || key === "?") {
    helpOpen.value = true;
  }
}

watch(
  localModels,
  () => {
    persistLocalModels();
  },
  { deep: true }
);

onMounted(() => {
  window.addEventListener("keydown", onKeyDown);
  initLocalModels();
  loadModel();
});

onBeforeUnmount(() => {
  window.removeEventListener("keydown", onKeyDown);
});
</script>

<style src="@/styles/views/device/Display3DEditor.css"></style>
<style scoped>
.ism-3d-editor .pipe-mode-banner {
  position: absolute;
  left: 50%;
  bottom: 18px;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 14px;
  background: rgba(7, 18, 28, 0.86);
  border: 1px solid rgba(116, 217, 239, 0.45);
  border-radius: 8px;
  color: #e8fdff;
  font-size: 12px;
  z-index: 30;
  pointer-events: auto;
}
.ism-3d-editor .panel-dropdown-card {
  position: absolute;
  top: 6px;
  right: auto;
  max-height: calc(100vh - 80px);
  overflow: visible;
  background: transparent;
  border-radius: 10px;
}
.ism-3d-editor .panel-dropdown-card > * {
  position: relative !important;
  top: auto !important;
  left: auto !important;
}
.ism-3d-editor .editor-toolbox {
  width: 100%;
  height: 100%;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}
.ism-3d-editor .editor-properties {
  height: 100%;
  overflow: auto;
}
.ism-3d-editor .editor-page-loading-mask .page-spinner {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  border: 2px solid rgba(19, 194, 194, 0.25);
  border-top-color: #13c2c2;
  animation: spin 0.8s linear infinite;
}
.ism-3d-editor .editor-left-panels.collapsed .panel-collapse-btn.left-collapse-btn {
  left: 0;
}
.ism-3d-editor .editor-right-panels.collapsed .panel-collapse-btn.right-collapse-btn {
  right: 0;
}
@keyframes spin {
  to {
    transform: rotate(1turn);
  }
}
</style>

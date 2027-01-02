<template>
  <div class="d3p-root" :class="{ 'is-share': !!resolvedShareToken }">
    <div ref="viewportEl" class="d3p-viewport">
      <SceneCanvas
        v-if="!loading && !errorMessage && currentPage"
        ref="canvasRef"
        :objects="currentPage.scene.objects"
        :settings="currentPage.scene.sceneSettings"
        :edit-mode="false"
        :runtime-enabled="true"
        :empty-tip="emptyTip"
        @ready="onSceneReady"
        @gltf-error="onSceneError"
        @object-event="onObjectEvent"
      />

      <div v-if="webglError" class="d3p-center-tip error">{{ webglError }}</div>

      <div v-if="loading" class="d3p-center-tip">
        <span class="d3p-spinner"></span>
        <span>{{ $t('editor.auto.loading3dDigitalTwinScene') }}</span>
      </div>

      <div v-else-if="errorMessage" class="d3p-center-tip error">
        <span>{{ errorMessage }}</span>
        <button class="d3p-btn" type="button" @click="reload">{{ $t('editor.auto.reload') }}</button>
      </div>

      <header class="d3p-topbar">
        <div class="d3p-topbar-left">
          <span class="d3p-brand">{{ modelName || $t('editor.auto.digitalTwin3d') }}</span>
          <span v-if="currentPage" class="d3p-page-name">{{ currentPage.name }}</span>
        </div>
        <div class="d3p-topbar-right">
          <select
            v-if="cameraViews.length"
            class="d3p-select"
            :value="activeCameraViewId"
            :title="$t('editor.auto.switchView')"
            @change="onCameraViewChange"
          >
            <option value="">{{ $t('editor.auto.defaultView') }}</option>
            <option v-for="view in cameraViews" :key="viewKey(view)" :value="viewKey(view)">
              {{ view.name || view.title || viewKey(view) }}
            </option>
          </select>
          <button class="d3p-btn" type="button" @click="resetView">{{ $t('editor.auto.resetView') }}</button>
          <button class="d3p-btn" :class="{ active: autoRotate }" type="button" @click="toggleAutoRotate">
            {{ autoRotate ? $t('editor.auto.pauseTour') : $t('editor.auto.autoTour') }}
          </button>
          <button class="d3p-btn" type="button" @click="toggleFullscreen">{{ $t('editor.auto.fullscreen') }}</button>
        </div>
      </header>

      <div v-if="!loading && !errorMessage && !webglError && pages.length > 1" class="d3p-pages">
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

      <div v-if="!loading && !errorMessage && !webglError && currentPage" class="d3p-help">
        <span>{{ $t('editor.auto.leftDragToRotateView') }}</span>
        <span>{{ $t('editor.auto.wheelToZoom') }}</span>
        <span>{{ $t('editor.auto.rightDragToPan') }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { useRoute } from "vue-router";
import * as displayModelApi from "@/api/services/DisplayModelApi";
import SceneCanvas from "./editor3d/scene/SceneCanvas.vue";
import { runtimeData } from "./editor/shared/runtimeData";
import {
  createEmpty3DPage,
  extractPageList,
  normalize3DPayload
} from "./editor/shared/displayPayload";
import type { AnyRec, Display3DPageModel } from "./editor/shared/legacyTypes";
import { useI18nLocale } from "@/composables/useI18nLocale";
const { t } = useI18nLocale();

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

const pages = ref<Display3DPageModel[]>([]);
const currentPageId = ref("");
const modelName = ref("");
const loading = ref(true);
const errorMessage = ref("");
const webglError = ref("");
const autoRotate = ref(false);
const activeCameraViewId = ref("");
const canvasRef = ref<InstanceType<typeof SceneCanvas> | null>(null);
const viewportEl = ref<HTMLElement | null>(null);

const currentPage = computed<Display3DPageModel | null>(
  () => pages.value.find((page) => page.id === currentPageId.value) || null
);

const cameraViews = computed<AnyRec[]>(() => {
  const extras = currentPage.value?.scene?.sceneExtras || {};
  const list = Array.isArray(extras.cameraViews) ? extras.cameraViews : [];
  return list.filter((view: AnyRec) => view && typeof view === "object");
});

const emptyTip = computed(() =>
  !loading.value && !errorMessage.value && currentPage.value && !currentPage.value.scene.objects.length
    ? t('editor.auto.no3dObjectsOnTheCurrentPage')
    : ""
);

function viewKey(view: AnyRec): string {
  return String(view.id || view.Id || view.viewId || view.name || view.title || "");
}

function resetAutoRotate() {
  autoRotate.value = false;
  canvasRef.value?.setAutoRotate?.(false);
}

function applyDefaultCamera() {
  const page = currentPage.value;
  if (!page || !canvasRef.value) return;
  const settings: AnyRec = page.scene.sceneSettings || {};
  resetAutoRotate();
  activeCameraViewId.value = "";
  if (settings.cameraPosition && settings.cameraTarget) {
    const ok = canvasRef.value.applyCameraView?.({
      position: settings.cameraPosition,
      target: settings.cameraTarget,
      fov: settings.cameraFov
    });
    if (ok) return;
  }
  const extras: AnyRec = page.scene.sceneExtras || {};
  if (extras.defaultCameraId) {
    const view = cameraViews.value.find((entry) => viewKey(entry) === String(extras.defaultCameraId));
    if (view) {
      activeCameraViewId.value = viewKey(view);
      if (canvasRef.value.applyCameraView?.(view)) return;
    }
  }
  if (page.scene.objects.length) {
    canvasRef.value.applyCameraPreset?.("focus");
  } else {
    canvasRef.value.applyCameraPreset?.("panorama");
  }
}

function onSceneReady() {
  nextTick(() => applyDefaultCamera());
}

function onSceneError(id: string, error: unknown) {
  if (id) {
    // 单个模型加载失败不阻塞整个预览
    return;
  }
  const err = error as AnyRec | Error | undefined;
  webglError.value = String((err && (err as AnyRec).message) || t('editor.auto.webglCreateSceneFailed'));
}

function onObjectEvent(_id: string, _eventName: string) {
  // 交互动作已由 ThreeSceneEngine.runActionsFor 在运行时引擎内部执行
}

function onCameraViewChange(event: Event) {
  const value = (event.target as HTMLSelectElement).value;
  activeCameraViewId.value = value;
  resetAutoRotate();
  if (!value) {
    applyDefaultCamera();
    return;
  }
  const view = cameraViews.value.find((entry) => viewKey(entry) === value);
  if (view) canvasRef.value?.applyCameraView?.(view);
}

function resetView() {
  applyDefaultCamera();
}

function toggleAutoRotate() {
  autoRotate.value = !autoRotate.value;
  const page = currentPage.value;
  const extras: AnyRec = page?.scene?.sceneExtras || {};
  const speed = Number(extras.autoRotateSpeed ?? extras.tourSpeed ?? 1.2) || 1.2;
  canvasRef.value?.setAutoRotate?.(autoRotate.value, speed);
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
  const params: AnyRec = {
    muid: resolvedUid.value,
    pageType: 2
  };
  if (resolvedShareToken.value) params.token = resolvedShareToken.value;
  const response: AnyRec = await displayModelApi.getDisplayModelLayerData(params as never);
  const data: AnyRec = response?.data || {};
  if (data.code !== undefined && Number(data.code) < 0) {
    throw new Error(String(data.msg || t('editor.auto.failedToLoad3dTwinScene')));
  }
  const list = extractPageList(data).map((raw: AnyRec) => normalize3DPayload(raw));
  if (!list.length && data.uuid) {
    list.push(normalize3DPayload(data));
  }
  const modelInfo = data.model || data.Model || data.displayModel;
  if (modelInfo && typeof modelInfo === "object") {
    const info = modelInfo as AnyRec;
    const name = String(info.name || info.ModelName || info.Name || info.title || "");
    if (name) modelName.value = name;
  }
  if (!modelName.value) {
    modelName.value = String(data.AppName || data.ModelName || data.name || t('editor.auto.digitalTwin3d'));
  }
  if (!list.length) {
    const blank = normalize3DPayload(createEmpty3DPage("page-home", "主页", true));
    blank.isHome = true;
    pages.value = [blank];
  } else {
    pages.value = list;
  }
  const requested = String(route.query.pageId || route.query.pageid || route.query.page || "");
  const target =
    pages.value.find((page) => page.id === requested) ||
    pages.value.find((page) => page.isHome) ||
    pages.value[0];
  currentPageId.value = target ? target.id : "";
}

async function load() {
  if (!resolvedUid.value) {
    loading.value = false;
    errorMessage.value = t('editor.auto.missingDigitalTwinId');
    return;
  }
  loading.value = true;
  errorMessage.value = "";
  webglError.value = "";
  try {
    await fetchPagesData();
    if (!pages.value.length) {
      errorMessage.value = t('editor.auto.digitalTwinPageDataNotFound');
    }
  } catch (error) {
    const err = error as Error;
    errorMessage.value = err?.message || t('editor.auto.failedToLoad3dTwinScene');
  } finally {
    loading.value = false;
    await nextTick();
  }
}

function reload() {
  load();
}

async function switchPage(pageId: string) {
  if (pageId === currentPageId.value) return;
  if (!pages.value.some((page) => page.id === pageId)) return;
  resetAutoRotate();
  currentPageId.value = pageId;
  activeCameraViewId.value = "";
  await nextTick();
  applyDefaultCamera();
}

function onGlobalNavigate(event: Event) {
  const detail = (event as CustomEvent).detail as AnyRec;
  const targetId = String(detail?.pageId || detail?.PageId || detail?.pageUUID || detail?.id || "");
  if (targetId && pages.value.some((page) => page.id === targetId)) {
    switchPage(targetId);
  }
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === "Escape" && document.fullscreenElement) {
    document.exitFullscreen?.().catch(() => undefined);
  }
  if (event.key.toLowerCase() === "r" && !event.ctrlKey && !event.metaKey) {
    resetView();
  }
}

onMounted(() => {
  document.title = t('editor.auto.ismMonitoringTitle', { p0: (route.meta && (route.meta.title as string)) || t('editor.auto.scenePreview3d') });
  void runtimeData.loadAuxiliary();
  window.addEventListener("ism-navigate", onGlobalNavigate);
  window.addEventListener("keydown", onKeydown);
  load();
});

onBeforeUnmount(() => {
  resetAutoRotate();
  window.removeEventListener("ism-navigate", onGlobalNavigate);
  window.removeEventListener("keydown", onKeydown);
});

watch(
  () => route.params.uid,
  (next, prev) => {
    if (next && next !== prev) load();
  }
);

watch(
  () => route.query.pageId ?? route.query.pageid,
  (next) => {
    if (next) switchPage(String(next));
  }
);

defineExpose({ reload, switchPage });
</script>

<style src="@/styles/views/device/Display3DPreview.css"></style>

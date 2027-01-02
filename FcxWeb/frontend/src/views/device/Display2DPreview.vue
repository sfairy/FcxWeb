<template>
  <div class="d2p-root">
    <header class="d2p-topbar">
      <div class="d2p-topbar-left">
        <button class="d2p-btn" type="button" @click="goBack">{{ $t('editor.auto.back') }}</button>
        <span class="d2p-title">{{ modelName || $t('editor.auto.runtime2dTitle') }}</span>
        <span v-if="currentPage" class="d2p-page-name">/ {{ currentPage.name }}</span>
      </div>
      <div class="d2p-pages">
        <button
          v-for="page in pages"
          :key="page.id"
          class="d2p-page-btn"
          :class="{ active: page.id === currentPageId }"
          type="button"
          @click="switchPage(page.id)"
        >
          {{ page.name }}
        </button>
      </div>
      <div class="d2p-topbar-right">
        <button class="d2p-btn" type="button" @click="fitMode = fitMode === 'fit' ? 'actual' : 'fit'">
          {{ fitMode === "fit" ? $t('editor.auto.fitScreen') : "100%" }}
        </button>
        <button class="d2p-btn" type="button" @click="toggleFullscreen">{{ $t('editor.auto.fullscreen') }}</button>
      </div>
    </header>

    <div ref="viewportRef" class="d2p-viewport" @mousedown.self="noop">
      <div v-if="loading" class="d2p-center">
        <span class="d2p-spinner"></span>
        <span>{{ $t('editor.auto.loadingRuntimeScreen') }}</span>
      </div>
      <div v-else-if="errorText" class="d2p-center d2p-error">
        <span>{{ errorText }}</span>
        <button class="d2p-btn" type="button" @click="loadScene">{{ $t('editor.auto.reload') }}</button>
      </div>
      <div v-else-if="currentPage" class="d2p-stage-holder" :style="holderStyle">
        <div class="d2p-stage-box" :style="stageBoxStyle">
          <Display2DScene
            :layer="currentPage.layer"
            :cells="currentPage.cells"
            @cell-click="onCellClick"
            @cell-navigate="onCellNavigate"
          />
        </div>
      </div>
      <div v-else class="d2p-center">{{ $t('editor.auto.noRunnablePage') }}</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { message } from "@/utils/feedback";
import * as displayModelApi from "@/api/services/DisplayModelApi";
import Display2DScene from "./Display2DScene.vue";
import {
  createEmpty2DPage,
  extractPageList,
  normalize2DPayload
} from "./editor/shared/displayPayload";
import { runtimeData } from "./editor/shared/runtimeData";
import type { AnyRec, Display2DPageModel, ISM2DCell } from "./editor/shared/legacyTypes";
import { useI18nLocale } from "@/composables/useI18nLocale";
const { t } = useI18nLocale();

defineOptions({ name: "Display2DPreview" });

const props = withDefaults(
  defineProps<{
    uid?: string;
    shareToken?: string;
  }>(),
  { uid: "", shareToken: "" }
);

const route = useRoute();
const router = useRouter();
const uid = computed(() => String(props.uid || route.params.uid || route.query.uid || ""));
const shareToken = computed(() => String(props.shareToken || route.params.token || route.query.token || ""));

const loading = ref(true);
const errorText = ref("");
const modelName = ref("");
const pages = ref<Display2DPageModel[]>([]);
const currentPageId = ref("");
const fitMode = ref<"fit" | "actual">("fit");
const viewportRef = ref<HTMLElement | null>(null);
const scale = ref(1);
let resizeObserver: ResizeObserver | null = null;
let runtimeTimer: number | null = null;

const currentPage = computed<Display2DPageModel | null>(
  () => pages.value.find((page) => page.id === currentPageId.value) || pages.value[0] || null
);

const holderStyle = computed(() => {
  const page = currentPage.value;
  if (!page) return {};
  return {
    width: `${Math.round(page.layer.width * scale.value)}px`,
    height: `${Math.round(page.layer.height * scale.value)}px`
  };
});

const stageBoxStyle = computed(() => {
  const page = currentPage.value;
  if (!page) return {};
  return {
    transform: `scale(${scale.value})`,
    transformOrigin: "top left",
    width: `${page.layer.width}px`,
    height: `${page.layer.height}px`
  };
});

function refreshScale() {
  const container = viewportRef.value;
  const page = currentPage.value;
  if (!container || !page) return;
  if (fitMode.value === "actual") {
    scale.value = 1;
    return;
  }
  const availableWidth = Math.max(100, container.clientWidth - 32);
  const availableHeight = Math.max(100, container.clientHeight - 32);
  scale.value = Math.max(0.05, Math.min(availableWidth / page.layer.width, availableHeight / page.layer.height, 2));
}

function syncRuntimeValues() {
  const globalBag = (window as unknown as Record<string, unknown>).__FCXWEB_RUNTIME_VALUES__;
  if (!globalBag || typeof globalBag !== "object") return;
  Object.entries(globalBag as Record<string, unknown>).forEach(([key, value]) => {
    runtimeData.setVariable(key, value, "global");
  });
}

function switchPage(pageId: string) {
  if (!pageId || !pages.value.some((page) => page.id === pageId)) return;
  currentPageId.value = pageId;
  nextTick(refreshScale);
}

function resolveRequestedPageId(): string {
  return String(route.query.pageId || route.query.pageid || route.query.page || "");
}

function selectInitialPage() {
  const requested = resolveRequestedPageId();
  const target =
    pages.value.find((page) => page.id === requested) ||
    pages.value.find((page) => page.isHome) ||
    pages.value[0];
  currentPageId.value = target ? target.id : "";
}

function readPreviewCache(): Display2DPageModel | null {
  try {
    const raw = window.localStorage.getItem(`ism:2d-preview:${uid.value}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return null;
    const pageId = String(parsed.pageId || parsed.sceneId || parsed.PageId || "preview-cache");
    const pageName = String(parsed.pageName || parsed.sceneName || parsed.PageName || t('editor.auto.currentPage'));
    return normalize2DPayload(parsed, { id: pageId, name: pageName });
  } catch {
    return null;
  }
}

function applyPreviewCache(list: Display2DPageModel[]): { list: Display2DPageModel[]; cachedId: string } {
  const cached = readPreviewCache();
  if (!cached) return { list, cachedId: "" };
  const index = list.findIndex((page) => page.id === cached.id);
  if (index >= 0) {
    const merged = list.slice();
    merged[index] = { ...cached, isHome: cached.isHome || list[index].isHome };
    return { list: merged, cachedId: cached.id };
  }
  return { list: [cached, ...list], cachedId: cached.id };
}

async function loadScene() {
  if (!uid.value) {
    errorText.value = t('editor.auto.missingApplicationIdentifier');
    loading.value = false;
    return;
  }
  loading.value = true;
  errorText.value = "";
  try {
    const params: AnyRec = { muid: uid.value, pageType: 1 };
    if (shareToken.value) params.token = shareToken.value;
    const response: AnyRec = shareToken.value
      ? await displayModelApi.getDisplayModelLayerDataByToken(params as never)
      : await displayModelApi.getDisplayModelLayerData(params as never);
    const data: AnyRec = response?.data || {};
    if (data.code !== undefined && Number(data.code) < 0) {
      errorText.value = String(data.msg || t('editor.auto.failedToLoadApplication'));
      return;
    }
    let list = extractPageList(data).map((raw: AnyRec) => normalize2DPayload(raw));
    if (!list.length && data.uuid) {
      // 兼容单页直接返回 layer/components 的 payload
      list.push(normalize2DPayload(data));
    }
    const modelInfo = data.model || data.Model || data.displayModel;
    if (modelInfo && typeof modelInfo === "object") {
      const info = modelInfo as AnyRec;
      modelName.value = String(info.name || info.ModelName || info.Name || info.title || "");
    }
    if (!modelName.value) {
      modelName.value = String(data.AppName || data.ModelName || data.name || t('editor.auto.runtime2dTitle'));
    }
    const cachedApplied = shareToken.value ? { list, cachedId: "" } : applyPreviewCache(list);
    list = cachedApplied.list;
    pages.value = list;
    selectInitialPage();
    if (cachedApplied.cachedId && !resolveRequestedPageId()) {
      const cachedPage = pages.value.find((page) => page.id === cachedApplied.cachedId);
      if (cachedPage) currentPageId.value = cachedPage.id;
    }
    if (!list.length) {
      const blank = normalize2DPayload(createEmpty2DPage("page-home", "主页", true));
      blank.isHome = true;
      pages.value = [blank];
      currentPageId.value = blank.id;
    }
  } catch {
    const cached = shareToken.value ? null : readPreviewCache();
    if (cached) {
      pages.value = [cached];
      currentPageId.value = cached.id;
      modelName.value = modelName.value || t('editor.auto.runtime2dTitle');
      errorText.value = "";
    } else {
      errorText.value = t('editor.auto.runtimeScreenLoadFailedNetwork');
      message.error(t('editor.auto.failedToLoadRuntimeScreen'));
    }
  } finally {
    loading.value = false;
    await nextTick();
    refreshScale();
  }
}

function pageIdFromPayload(payload: AnyRec | undefined): string {
  if (!payload) return "";
  return String(
    payload.pageId ||
      payload.PageId ||
      payload.pageUUID ||
      payload.PageUUID ||
      payload.pageUuid ||
      payload.id ||
      payload.value ||
      ""
  );
}

function onCellNavigate(cell: ISM2DCell, payload: AnyRec) {
  const targetId = pageIdFromPayload(payload);
  if (targetId && pages.value.some((page) => page.id === targetId)) {
    switchPage(targetId);
    return;
  }
  const targetName = String(payload?.name || payload?.PageName || payload?.label || payload?.title || "");
  if (targetName) {
    const page = pages.value.find((entry) => entry.name === targetName);
    if (page) {
      switchPage(page.id);
      return;
    }
  }
  onCellClick(cell, payload);
}

function onCellClick(cell: ISM2DCell, payload?: AnyRec | MouseEvent) {
  const page = currentPage.value;
  if (!page) return;
  const raw = cell as AnyRec;
  const detail = cell.data?.detail as AnyRec | undefined;
  const targetId = String(
    raw.pageId ||
      raw.targetPageId ||
      raw.linkPageId ||
      detail?.pageId ||
      detail?.linkPageId ||
      (payload && !(payload instanceof MouseEvent) ? pageIdFromPayload(payload) : "") ||
      ""
  );
  if (targetId && pages.value.some((entry) => entry.id === targetId)) {
    switchPage(targetId);
    return;
  }
}

function onGlobalNavigate(event: Event) {
  const detail = (event as CustomEvent).detail as AnyRec;
  const targetId = pageIdFromPayload(detail);
  if (targetId && pages.value.some((page) => page.id === targetId)) {
    switchPage(targetId);
  }
}

function goBack() {
  if (window.history.length > 1) {
    router.back();
  } else {
    router.push("/Application");
  }
}

function toggleFullscreen() {
  const root = document.documentElement;
  if (!document.fullscreenElement) {
    root.requestFullscreen?.().catch(() => undefined);
  } else {
    document.exitFullscreen?.().catch(() => undefined);
  }
}

function noop() {
  // 点击画布空白区域无操作，仅用于阻止事件冒泡。
}

onMounted(() => {
  document.title = t('editor.auto.ismMonitoringTitle', { p0: (route.meta && (route.meta.title as string)) || t('editor.auto.runtime2dDocumentTitle') });
  runtimeData.acquire();
  void runtimeData.loadAuxiliary();
  syncRuntimeValues();
  loadScene();
  runtimeTimer = window.setInterval(syncRuntimeValues, 1000);
  window.addEventListener("ism-navigate", onGlobalNavigate);
  if (typeof ResizeObserver !== "undefined" && viewportRef.value) {
    resizeObserver = new ResizeObserver(() => refreshScale());
    resizeObserver.observe(viewportRef.value);
  }
  window.addEventListener("resize", refreshScale);
});

onBeforeUnmount(() => {
  if (runtimeTimer !== null) window.clearInterval(runtimeTimer);
  window.removeEventListener("ism-navigate", onGlobalNavigate);
  resizeObserver?.disconnect();
  resizeObserver = null;
  window.removeEventListener("resize", refreshScale);
  runtimeData.release();
});

watch(fitMode, () => nextTick(refreshScale));
watch(
  () => route.query.pageId ?? route.query.pageid,
  () => {
    const requested = resolveRequestedPageId();
    if (requested) {
      switchPage(requested);
      return;
    }
    selectInitialPage();
    nextTick(refreshScale);
  }
);
watch(
  () => route.params.uid,
  (next, prev) => {
    if (next && next !== prev) loadScene();
  }
);

defineExpose({ loadScene, refreshScale });
</script>

<style src="@/styles/views/device/Display2DPreview.css"></style>

<template>
  <div class="d2p-root">
    <header class="d2p-topbar">
      <div class="d2p-topbar-left">
        <button class="d2p-btn" type="button" @click="goBack">返回</button>
        <span class="d2p-title">{{ modelName || "2D 组态运行" }}</span>
        <span v-if="currentPage" class="d2p-page-name">/ {{ currentPage.name }}</span>
      </div>
      <div class="d2p-pages">
        <button
          v-for="page in pages"
          :key="page.id"
          class="d2p-page-btn"
          :class="{ active: page.id === currentPageId }"
          type="button"
          @click="currentPageId = page.id"
        >
          {{ page.name }}
        </button>
      </div>
      <div class="d2p-topbar-right">
        <button class="d2p-btn" type="button" @click="fitMode = fitMode === 'fit' ? 'actual' : 'fit'">
          {{ fitMode === "fit" ? "适应屏幕" : "100%" }}
        </button>
        <button class="d2p-btn" type="button" @click="toggleFullscreen">全屏</button>
      </div>
    </header>

    <div ref="viewportRef" class="d2p-viewport" @mousedown.self="noop">
      <div v-if="loading" class="d2p-center">
        <span class="d2p-spinner"></span>
        <span>正在加载运行画面...</span>
      </div>
      <div v-else-if="errorText" class="d2p-center d2p-error">
        <span>{{ errorText }}</span>
        <button class="d2p-btn" type="button" @click="loadScene">重新加载</button>
      </div>
      <div v-else-if="currentPage" class="d2p-stage-holder" :style="holderStyle">
        <div class="d2p-stage-box" :style="stageBoxStyle">
          <Display2DScene :layer="currentPage.layer" :cells="currentPage.cells" :runtime-values="runtimeValues" @cell-click="onCellClick" />
        </div>
      </div>
      <div v-else class="d2p-center">暂无可运行页面</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { message } from "@/utils/feedback";
import * as displayModelApi from "@/api/services/DisplayModelApi";
import Display2DScene from "./Display2DScene.vue";
import { extractPageList, normalize2DPage, type Display2DCell, type Display2DPage } from "./displayScene";

defineOptions({ name: "Display2DPreview" });

const route = useRoute();
const router = useRouter();
const uid = computed(() => String(route.params.uid || ""));

const loading = ref(true);
const errorText = ref("");
const modelName = ref("");
const pages = ref<Display2DPage[]>([]);
const currentPageId = ref("");
const fitMode = ref<"fit" | "actual">("fit");
const viewportRef = ref<HTMLElement | null>(null);
const scale = ref(1);
const runtimeValues = ref<Record<string, unknown>>({});
let resizeObserver: ResizeObserver | null = null;
let runtimeTimer: number | null = null;

const currentPage = computed<Display2DPage | null>(() => pages.value.find((page) => page.id === currentPageId.value) || pages.value[0] || null);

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

function loadRuntimeValues() {
  const globalBag = (window as unknown as Record<string, unknown>).__FCXWEB_RUNTIME_VALUES__;
  if (globalBag && typeof globalBag === "object") {
    runtimeValues.value = { ...(globalBag as Record<string, unknown>) };
  }
}

async function loadScene() {
  if (!uid.value) {
    errorText.value = "缺少应用标识";
    loading.value = false;
    return;
  }
  loading.value = true;
  errorText.value = "";
  try {
    const response = await displayModelApi.getDisplayModelLayerData({ muid: uid.value, pageType: 1 });
    const data = response?.data || {};
    if (data.code !== undefined && Number(data.code) < 0) {
      errorText.value = String(data.msg || "加载应用失败");
      return;
    }
    const list = extractPageList(data).map((raw: unknown) => normalize2DPage(raw));
    pages.value = list;
    if (data.model && typeof data.model === "object") {
      const info = data.model as Record<string, unknown>;
      modelName.value = String(info.name || info.ModelName || "2D 组态运行");
    }
    const queryPageId = String(route.query.pageid || route.query.pageId || "");
    const target = list.find((page) => page.id === queryPageId) || list.find((page) => page.isHome) || list[0];
    currentPageId.value = target ? target.id : "";
    if (!list.length) {
      errorText.value = "暂无可运行页面";
    }
  } catch (error) {
    errorText.value = "加载运行画面失败，请检查网络连接";
    message.error("加载运行画面失败");
  } finally {
    loading.value = false;
    await nextTick();
    refreshScale();
  }
}

function onCellClick(cell: Display2DCell) {
  const page = currentPage.value;
  if (!page) return;
  const shape = String(cell.shape || cell.type || "");
  const targetPageId = String((cell as Record<string, unknown>).pageId || (cell as Record<string, unknown>).targetPageId || (cell as Record<string, unknown>).linkPageId || "");
  if (targetPageId && pages.value.some((entry) => entry.id === targetPageId)) {
    currentPageId.value = targetPageId;
    nextTick(refreshScale);
    return;
  }
  if (shape === "switch" && cell.dataBinding) {
    runtimeValues.value = {
      ...runtimeValues.value,
      [cell.dataBinding]: !Boolean(runtimeValues.value[cell.dataBinding])
    };
    return;
  }
  if (shape === "button" && cell.dataBinding) {
    runtimeValues.value = {
      ...runtimeValues.value,
      [cell.dataBinding]: !Boolean(runtimeValues.value[cell.dataBinding])
    };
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
  document.title = `ISM 组态监控软件 | ${(route.meta && (route.meta.title as string)) || "2D组态运行"}`;
  loadRuntimeValues();
  loadScene();
  runtimeTimer = window.setInterval(loadRuntimeValues, 1000);
  if (typeof ResizeObserver !== "undefined" && viewportRef.value) {
    resizeObserver = new ResizeObserver(() => refreshScale());
    resizeObserver.observe(viewportRef.value);
  }
  window.addEventListener("resize", refreshScale);
});

onBeforeUnmount(() => {
  if (runtimeTimer !== null) window.clearInterval(runtimeTimer);
  resizeObserver?.disconnect();
  resizeObserver = null;
  window.removeEventListener("resize", refreshScale);
});

watch(fitMode, () => nextTick(refreshScale));
watch(
  () => route.params.uid,
  (next, prev) => {
    if (next && next !== prev) loadScene();
  }
);

defineExpose({ loadScene, refreshScale });
</script>

<style src="@/styles/views/device/Display2DPreview.css"></style>

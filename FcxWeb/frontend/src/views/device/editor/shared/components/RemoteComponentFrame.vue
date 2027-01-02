<template>
  <div class="ism-remote-component" :class="{ 'is-edit': editMode }">
    <iframe
      v-if="frameSrc"
      ref="frameEl"
      class="ism-remote-component__frame"
      :src="frameSrc"
      :sandbox="sandbox"
      allow="autoplay; fullscreen; clipboard-read; clipboard-write"
      @load="onFrameLoad"
    ></iframe>
    <div v-else class="ism-remote-component__placeholder">
      <span class="ism-remote-component__badge">WebComponent</span>
      <span class="ism-remote-component__name">{{ componentTitle }}</span>
      <span class="ism-remote-component__hint">{{ $t('editor.auto.webComponentAssetHint') }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
import type { AnyRec } from "../legacyTypes";
import type { RuntimeDataStore } from "../runtimeData";
import { runtimeData } from "../runtimeData";
import { ensureWebComponentHostBridge, IFRAME_HISTORY_PROXY_SCRIPT } from "../webComponentBridge";
import { useI18nLocale } from "@/composables/useI18nLocale";
const { t } = useI18nLocale();

defineOptions({ name: "RemoteComponentFrame" });

const props = withDefaults(
  defineProps<{
    detail?: AnyRec;
    editMode?: boolean;
    isToolBox?: boolean;
    src?: string;
    componentProps?: AnyRec;
    runtime?: RuntimeDataStore;
  }>(),
  {
    detail: () => ({}),
    editMode: false,
    isToolBox: false,
    src: "",
    componentProps: () => ({}),
    runtime: undefined
  }
);

const emit = defineEmits<{
  (event: "component-event", payload: AnyRec): void;
  (event: "ready"): void;
  (event: "trigger", payload: AnyRec): void;
}>();

const frameEl = ref<HTMLIFrameElement | null>(null);
const ready = ref(false);

function diyValue(keys: string[]): any {
  const diy = props.detail?.style?.diy;
  if (!Array.isArray(diy)) return undefined;
  for (const key of keys) {
    const field = diy.find((item: AnyRec) => item?.key === key);
    if (field && field.value !== undefined && field.value !== "" && field.value !== null) return field.value;
  }
  return undefined;
}

function resolveFrameUrl(): string {
  if (props.src) return props.src;
  const detail = props.detail || {};
  const candidates = [
    detail.componentUrl,
    detail.frameUrl,
    detail.url,
    detail.webComponent?.url,
    detail.style?.imageURL,
    diyValue(["componentUrl", "frameUrl", "url", "src", "assetUrl", "entry"])
  ];
  for (const candidate of candidates) {
    const text = String(candidate || "").trim();
    if (text && /^(https?:|\/|\.\/|data:text\/html)/i.test(text)) return text;
  }
  const html = detail.html || detail.srcdoc || diyValue(["html", "srcdoc"]);
  if (typeof html === "string" && html.trim()) {
    return `data:text/html;charset=utf-8,${encodeURIComponent(injectBridge(html))}`;
  }
  return "";
}

function injectBridge(html: string): string {
  if (html.includes("IFRAME_HISTORY_PROXY")) return html;
  const openTag = `<scr${"ipt"} data-role="IFRAME_HISTORY_PROXY">`;
  const closeTag = `</scr${"ipt"}>`;
  const script = `${openTag}${IFRAME_HISTORY_PROXY_SCRIPT}${closeTag}`;
  const bodyClose = `</body>`;
  if (/<\/body>/i.test(html)) return html.replace(/<\/body>/i, `${script}${bodyClose}`);
  return `${html}${script}`;
}

const frameSrc = computed(() => resolveFrameUrl());
const componentTitle = computed(() => String(props.detail?.name || props.detail?.identifier || t('editor.auto.customComponent')));
// 同源资源允许脚本执行；跨域资源不放宽 allow-same-origin 以外权限
const sandbox = computed(() => {
  const url = frameSrc.value;
  if (!url) return undefined;
  if (url.startsWith("data:")) return "allow-scripts allow-forms allow-popups allow-modals allow-downloads";
  return "allow-scripts allow-same-origin allow-forms allow-popups allow-modals allow-downloads";
});

const store = computed(() => props.runtime || runtimeData);

function buildUpdatePayload(): AnyRec {
  const detail = props.detail || {};
  return {
    type: "ism:update",
    event: "ism-component-update",
    detail,
    style: detail.style || {},
    editMode: !!props.editMode,
    isToolBox: !!props.isToolBox,
    componentProps: { ...(detail.componentProps || {}), ...props.componentProps },
    properties: { ...(detail.properties || {}), ...props.componentProps },
    runtimeData: store.value.state
  };
}

function postUpdate() {
  const win = frameEl.value?.contentWindow;
  if (!win) return;
  const payload = buildUpdatePayload();
  try {
    // 主协议 + 兼容原版 wrapper 的自定义事件名（同时下发两种消息类型）
    win.postMessage(payload, "*");
    win.postMessage({ ...payload, type: "ism-component-update" }, "*");
  } catch {
    /* ignore */
  }
}

function onFrameLoad() {
  ready.value = true;
  postUpdate();
  emit("ready");
}

async function onMessage(event: MessageEvent) {
  if (!frameEl.value || event.source !== frameEl.value.contentWindow) return;
  const data = event.data;
  if (!data || typeof data !== "object") return;
  const type = String(data.type ?? data.event ?? "");
  if (type === "ism:ready") {
    postUpdate();
    return;
  }
  if (type === "ism:event" || type === "ism-component-event") {
    const payload = data.detail && typeof data.detail === "object" ? data.detail : data;
    emit("component-event", payload);
    const trigger = String(payload.trigger ?? payload.action ?? payload.event ?? "").toLowerCase();
    if (trigger) {
      emit("trigger", { trigger, payload });
    }
    return;
  }
  if (type === "ism:dispose") {
    ready.value = false;
  }
}

function reload() {
  const el = frameEl.value;
  if (!el) return;
  const src = el.src;
  el.src = "about:blank";
  setTimeout(() => {
    el.src = src;
  }, 20);
}

watch(
  () => [props.detail, props.componentProps, props.editMode, props.isToolBox],
  () => {
    if (ready.value) postUpdate();
  },
  { deep: true }
);

watch(frameSrc, () => {
  ready.value = false;
});

onMounted(() => {
  ensureWebComponentHostBridge();
  window.addEventListener("message", onMessage);
});

onBeforeUnmount(() => {
  window.removeEventListener("message", onMessage);
});

defineExpose({ postUpdate, reload });
</script>

<style src="@/styles/views/device/editor/shared/components/RemoteComponentFrame.css" scoped></style>

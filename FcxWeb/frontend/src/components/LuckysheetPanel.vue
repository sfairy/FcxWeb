<template>

  <div class="luckysheet-panel">
    <div ref="__ref_sheet" class="luckysheet-panel__sheet" :style="{ '--panel-height': height }"></div>
  </div>

</template>

<script setup lang="ts">
import { ref, computed, watch, provide, onMounted, onActivated, onBeforeUnmount, onUnmounted, onUpdated, onDeactivated, nextTick } from "vue";
import { useRoute, useRouter, onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat } from "@/composables/usePiniaCompat";
import { message, confirm, notification } from "@/utils/feedback";
import { eventBus } from "@/utils/event-bus";
import { createLegacyForm } from "@/composables/useForm";
import type { DynamicValue } from "@/types/dynamic";
import { ensureLuckysheetAssets } from "@/utils/appLibraries";
defineOptions({ name: "LuckysheetPanel" });
const __propsDecl = defineProps({
  sheetData: {
    type: Array,
    default: () => []
  },
  title: {
    type: String,
    default: "Sheet1"
  },
  height: {
    type: String,
    default: "600px"
  },
  containerId: {
    type: String,
    default: "luckysheet"
  }
});
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue { const parts = pathValue.split("."); let cur = obj; for (const part of parts) { if (cur == null) return undefined; cur = cur[part]; } return cur; }
const __route = useRoute();
const __router = useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = createPiniaCompat();
const __ref_sheet = ref(null);
const sheetData = computed(() => __propsDecl["sheetData"]);
const title = computed(() => __propsDecl["title"]);
const height = computed(() => __propsDecl["height"]);
const containerId = computed(() => __propsDecl["containerId"]);
let disposed = false;
async function render() {
if (disposed) return;
try {
  await ensureLuckysheetAssets();
} catch {
  return;
}
if (disposed) return;
if (!window.luckysheet || !window.luckysheet.create) return;
const elementNode = state.$refs.sheet;
if (elementNode && elementNode.id !== state.containerId) elementNode.id = state.containerId;
const sheets = state.sheetData && state.sheetData.length ? state.sheetData : [{
  name: state.title,
  celldata: [{
    r: 0,
    c: 0,
    v: {
      v: "",
      m: ""
    }
  }],
  status: 1
}];
window.luckysheet.create({
  container: state.containerId,
  lang: "zh",
  data: sheets,
  showinfobar: false,
  allowCopy: true,
  enableAddRow: false
});
}
const state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => createLegacyForm() }; }, 
  get sheetData() { return sheetData.value; },
  get title() { return title.value; },
  get height() { return height.value; },
  get containerId() { return containerId.value; },
  render: render,
};
const refsList: Record<string, DynamicValue> = { "sheet": __ref_sheet };
const refs = new Proxy({}, { get(_target, key) { if (typeof key !== "string") return undefined; const holder = refsList[key]; return holder ? holder.value : undefined; }, set(_target, key, value) { if (typeof key === "string" && refsList[key]) { refsList[key].value = value; return true; } return false; } });
  const __i18nProxy: DynamicValue = { get locale() { return __locale.value; }, set locale(v: DynamicValue) { __locale.value = v; }, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
onMounted(function() {
state.render();
});
onBeforeUnmount(function() {
disposed = true;
if (window.luckysheet && window.luckysheet.destroy) {
  try {
    window.luckysheet.destroy();
  } catch (caughtError: DynamicValue) {/* ignore */}
}
});
defineExpose(state);
</script>
<style src="@/styles/components/luckysheetpanel.css"></style>

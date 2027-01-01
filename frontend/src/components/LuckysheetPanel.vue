<template>

  <div class="luckysheet-panel">
    <div ref="__ref_sheet" class="luckysheet-panel__sheet" :style="{ height: height }"></div>
  </div>

</template>

<script setup lang="ts">
import { ref as __ref, computed as __computed, watch as __watch, provide as __provide, onMounted as __onMounted, onActivated as __onActivated, onBeforeUnmount as __onBeforeUnmount, onUnmounted as __onUnmounted, onUpdated as __onUpdated, onDeactivated as __onDeactivated, nextTick as __nextTick } from "vue";
import { useRoute as __useRoute, useRouter as __useRouter, onBeforeRouteLeave as __onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat as __createPiniaCompat } from "@/composables/usePiniaCompat";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { eventBus as __eventBus } from "@/utils/event-bus";
import { createLegacyForm as __createLegacyForm } from "@/composables/useForm";
import type { DynamicValue } from "@/types/dynamic";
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
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createPiniaCompat();
const __ref_sheet = __ref(null);
const sheetData = __computed(() => __propsDecl["sheetData"]);
const title = __computed(() => __propsDecl["title"]);
const height = __computed(() => __propsDecl["height"]);
const containerId = __computed(() => __propsDecl["containerId"]);
function render() {
if (!window.luckysheet || !window.luckysheet.create) return;
const elementNode = sfcVm.$refs.sheet;
if (elementNode && elementNode.id !== sfcVm.containerId) elementNode.id = sfcVm.containerId;
const sheets = sfcVm.sheetData && sfcVm.sheetData.length ? sfcVm.sheetData : [{
  name: sfcVm.title,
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
  container: sfcVm.containerId,
  lang: "zh",
  data: sheets,
  showinfobar: false,
  allowCopy: true,
  enableAddRow: false
});
}
const __state: Record<string, DynamicValue> = {
  get sheetData() { return sheetData.value; },
  get title() { return title.value; },
  get height() { return height.value; },
  get containerId() { return containerId.value; },
  render: render,
};
const __refsList: Record<string, DynamicValue> = { "sheet": __ref_sheet };
const __refs = new Proxy({}, { get(_target, key) { if (typeof key !== "string") return undefined; const holder = __refsList[key]; return holder ? holder.value : undefined; }, set(_target, key, value) { if (typeof key === "string" && __refsList[key]) { __refsList[key].value = value; return true; } return false; } });
const __i18nProxy: DynamicValue = { get locale() { return __locale.value; }, set locale(v: DynamicValue) { __locale.value = v; }, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
const sfcVm: DynamicValue = new Proxy(__state, {
  get(target, key) {
    if (typeof key !== "string") return undefined;
    if (key in target) return target[key];
    if (key === "$route") return __route;
    if (key === "$router") return __router;
    if (key === "$store") return __vuex.store;
    if (key === "$refs") return __refs;
    if (key === "$t") return __t;
    if (key === "$te") return __te;
    if (key === "$tc") return __t;
    if (key === "$i18n") return __i18nProxy;
    if (key === "$EventBus") return __eventBus;
    if (key === "$emit") return __emitDecl;
    if (key === "$form") return { createForm: () => __createLegacyForm() };
    return undefined;
  },
  set(target, key, value) {
    if (typeof key === "string") {
      const desc = Object.getOwnPropertyDescriptor(target, key);
      if (desc && desc.set) { (target as DynamicValue)[key] = value; return true; }
      if (!(key in target)) { target[key] = value; return true; }
    }
    return true;
  }
});
__onMounted(function() {
sfcVm.render();
});
__onBeforeUnmount(function() {
if (window.luckysheet && window.luckysheet.destroy) {
  try {
    window.luckysheet.destroy();
  } catch (caughtError: DynamicValue) {/* ignore */}
}
});
defineExpose(sfcVm);
</script>
<style>
.luckysheet-panel { width: 100%; position: relative; }
.luckysheet-panel__sheet { position: relative; width: 100%; margin: 0 auto; }
</style>

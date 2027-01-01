<template>

  <div ref="__ref_chart" class="chart-panel" :style="{ height: height }"></div>

</template>

<script setup lang="ts">
import { ref as __ref, shallowRef as __shallowRef, computed as __computed, watch as __watch, provide as __provide, onMounted as __onMounted, onActivated as __onActivated, onBeforeUnmount as __onBeforeUnmount, onUnmounted as __onUnmounted, onUpdated as __onUpdated, onDeactivated as __onDeactivated, nextTick as __nextTick } from "vue";
import { useRoute as __useRoute, useRouter as __useRouter, onBeforeRouteLeave as __onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat as __createPiniaCompat } from "@/composables/usePiniaCompat";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { eventBus as __eventBus } from "@/utils/event-bus";
import { createLegacyForm as __createLegacyForm } from "@/composables/useForm";
import * as echarts from "echarts";

// 通用 ECharts 图表容器：option 变更自动重绘，窗口尺寸变化自适应。
import type { DynamicValue } from "@/types/dynamic";
defineOptions({ name: "ChartPanel" });
const __propsDecl = defineProps({
  option: {
    type: Object,
    required: true
  },
  height: {
    type: String,
    default: "320px"
  }
});
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue { const parts = pathValue.split("."); let cur = obj; for (const part of parts) { if (cur == null) return undefined; cur = cur[part]; } return cur; }
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createPiniaCompat();
const __ref_chart = __ref(null);
const option = __computed(() => __propsDecl["option"]);
const height = __computed(() => __propsDecl["height"]);
const chart = __shallowRef(undefined);
function render() {
if (sfcVm.chart && sfcVm.option) sfcVm.chart.setOption(sfcVm.option, true);
}
function resize() {
if (sfcVm.chart) sfcVm.chart.resize();
}
const __state: Record<string, DynamicValue> = {
  get option() { return option.value; },
  get height() { return height.value; },
  get chart() { return chart.value; },
  set chart(v: DynamicValue) { chart.value = v; },
  render: render,
  resize: resize,
};
const __refsList: Record<string, DynamicValue> = { "chart": __ref_chart };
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
chart.value = (null);
__onMounted(function() {
sfcVm.chart = echarts.init(sfcVm.$refs.chart);
sfcVm.render();
window.addEventListener("resize", sfcVm.resize);
});
__onBeforeUnmount(function() {
window.removeEventListener("resize", sfcVm.resize);
if (sfcVm.chart) {
  sfcVm.chart.dispose();
  sfcVm.chart = null;
}
});
defineExpose(sfcVm);
</script>
<style>
.chart-panel { width: 100%; min-height: 200px; }
</style>

<template>

<div class="exception-page">
  <div class="img">
    <img :src="config[type].img"/>
  </div>
  <div class="content">
    <h1>
      {{ config[type].title }}</h1>
      <div class="desc">
        {{ $t(config[type].descKey) }}</div>
        <div class="action">
          <a-button type="primary" @click="backHome">
            {{ $t('exception.backHome') }}</a-button>
          </div>
        </div>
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
defineOptions({ name: "ExceptionPage" });
const __propsDecl = defineProps(["type", "homeRoute"]);
const __emitDecl = defineEmits(["backHome"]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue { const parts = pathValue.split("."); let cur = obj; for (const part of parts) { if (cur == null) return undefined; cur = cur[part]; } return cur; }
var resultRecord: Record<string, DynamicValue> = {
  403: {
    img: "https://gw.alipayobjects.com/zos/rmsportal/wZcnGqRDyhPOEYFcZDnb.svg",
    title: "403",
    descKey: "exception.forbidden"
  },
  404: {
    img: "https://gw.alipayobjects.com/zos/rmsportal/KpnpchXsobRgLElEozzI.svg",
    title: "404",
    descKey: "exception.notFound"
  },
  500: {
    img: "https://gw.alipayobjects.com/zos/rmsportal/RVRUAYdCGeYNBWoKiIwB.svg",
    title: "500",
    descKey: "exception.serverError"
  }
};
const __route = useRoute();
const __router = useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = createPiniaCompat();
const type = computed(() => __propsDecl["type"]);
const homeRoute = computed(() => __propsDecl["homeRoute"]);
const config = ref(undefined);
function backHome() {
state.homeRoute && state.$router.push(state.homeRoute);
state.$emit("backHome", state.type);
}
const state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => createLegacyForm() }; }, 
  get type() { return type.value; },
  get homeRoute() { return homeRoute.value; },
  get config() { return config.value; },
  set config(v: DynamicValue) { config.value = v; },
  backHome: backHome,
};
const refsList: Record<string, DynamicValue> = {};
const refs = new Proxy({}, { get(_target, key) { if (typeof key !== "string") return undefined; const holder = refsList[key]; return holder ? holder.value : undefined; }, set(_target, key, value) { if (typeof key === "string" && refsList[key]) { refsList[key].value = value; return true; } return false; } });
  const __i18nProxy: DynamicValue = { get locale() { return __locale.value; }, set locale(v: DynamicValue) { __locale.value = v; }, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
config.value = (resultRecord);
defineExpose(state);
</script>
<style src="@/styles/components/exceptionpage.css"></style>

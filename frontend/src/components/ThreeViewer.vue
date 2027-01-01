<template>

  <div ref="__ref_holder" class="three-viewer" :style="{ height: height }"></div>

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
defineOptions({ name: "ThreeViewer" });
const __propsDecl = defineProps({
  height: {
    type: String,
    default: "540px"
  },
  modelUrl: {
    type: String,
    default: ""
  }
});
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue { const parts = pathValue.split("."); let cur = obj; for (const part of parts) { if (cur == null) return undefined; cur = cur[part]; } return cur; }
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createPiniaCompat();
const __ref_holder = __ref(null);
const height = __computed(() => __propsDecl["height"]);
const modelUrl = __computed(() => __propsDecl["modelUrl"]);
const disposed = __ref(undefined);
const init = async function () {
  const THREE: DynamicValue = await import("three");
  const holder = sfcVm.$refs.holder;
  if (!holder || sfcVm.disposed) return;
  const width = holder.clientWidth || 800;
  const height = holder.clientHeight || 540;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0b1a2b);
  const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
  camera.position.set(4, 4, 8);
  camera.lookAt(0, 0, 0);
  const renderer = new THREE.WebGLRenderer({
    antialias: true
  });
  renderer.setSize(width, height);
  renderer.setPixelRatio(window.devicePixelRatio || 1);
  holder.appendChild(renderer.domElement);
  sfcVm.renderer = renderer;
  const light = new THREE.AmbientLight(0xffffff, 0.7);
  scene.add(light);
  const dir = new THREE.DirectionalLight(0xffffff, 0.8);
  dir.position.set(5, 10, 7);
  scene.add(dir);
  const grid = new THREE.GridHelper(20, 20, 0x2b6cb0, 0x1e3a5f);
  scene.add(grid);
  const cube = new THREE.Mesh(new THREE.BoxGeometry(2, 2, 2), new THREE.MeshStandardMaterial({
    color: 0x1890ff,
    wireframe: false
  }));
  cube.position.y = 1;
  scene.add(cube);
  const animate = () => {
    if (sfcVm.disposed) return;
    cube.rotation.y += 0.01;
    renderer.render(scene, camera);
    sfcVm.raf = window.requestAnimationFrame(animate);
  };
  animate();
};
const __state: Record<string, DynamicValue> = {
  get height() { return height.value; },
  get modelUrl() { return modelUrl.value; },
  get disposed() { return disposed.value; },
  set disposed(v: DynamicValue) { disposed.value = v; },
  init: init,
};
const __refsList: Record<string, DynamicValue> = { "holder": __ref_holder };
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
disposed.value = (false);
__onMounted(function() {
sfcVm.init();
});
__onBeforeUnmount(function() {
sfcVm.disposed = true;
if (sfcVm.renderer) sfcVm.renderer.dispose();
});
defineExpose(sfcVm);
</script>
<style>
.three-viewer { width: 100%; background: #0b1a2b; border-radius: 2px; overflow: hidden; }
</style>

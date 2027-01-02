<template>

  <div ref="__ref_holder" class="three-viewer" :style="{ '--panel-height': height }"></div>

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
const __route = useRoute();
const __router = useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = createPiniaCompat();
const __ref_holder = ref(null);
const height = computed(() => __propsDecl["height"]);
const modelUrl = computed(() => __propsDecl["modelUrl"]);
const disposed = ref(undefined);
const init = async function () {
  const THREE: DynamicValue = await import("three");
  const holder = state.$refs.holder;
  if (!holder || state.disposed) return;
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
  state.renderer = renderer;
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
    if (state.disposed) return;
    cube.rotation.y += 0.01;
    renderer.render(scene, camera);
    state.raf = window.requestAnimationFrame(animate);
  };
  animate();
};
const state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => createLegacyForm() }; }, 
  get height() { return height.value; },
  get modelUrl() { return modelUrl.value; },
  get disposed() { return disposed.value; },
  set disposed(v: DynamicValue) { disposed.value = v; },
  init: init,
};
const refsList: Record<string, DynamicValue> = { "holder": __ref_holder };
const refs = new Proxy({}, { get(_target, key) { if (typeof key !== "string") return undefined; const holder = refsList[key]; return holder ? holder.value : undefined; }, set(_target, key, value) { if (typeof key === "string" && refsList[key]) { refsList[key].value = value; return true; } return false; } });
  const __i18nProxy: DynamicValue = { get locale() { return __locale.value; }, set locale(v: DynamicValue) { __locale.value = v; }, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
disposed.value = (false);
onMounted(function() {
state.init();
});
onBeforeUnmount(function() {
state.disposed = true;
if (state.renderer) state.renderer.dispose();
});
defineExpose(state);
</script>
<style src="@/styles/components/threeviewer.css"></style>

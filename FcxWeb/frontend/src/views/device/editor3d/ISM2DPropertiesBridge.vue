<template>
  <div class="ism2d-properties-bridge">
    <div class="bridge-3d-head">
      <span class="bridge-title">{{ $t('editor.auto.positionInfo3d') }}</span>
      <span class="bridge-sub">{{ object?.name }} · {{ object?.type }}</span>
    </div>
    <div class="bridge-grid">
      <label>X<input type="number" :value="object?.x ?? 0" step="0.1" @change="onNumber('x', $event)" /></label>
      <label>Y<input type="number" :value="object?.y ?? 0" step="0.1" @change="onNumber('y', $event)" /></label>
      <label>Z<input type="number" :value="object?.z ?? 0" step="0.1" @change="onNumber('z', $event)" /></label>
      <label>{{ $t('editor.auto.rotateY') }}<input type="number" :value="object?.ry ?? 0" step="1" @change="onNumber('ry', $event)" /></label>
    </div>
    <div class="bridge-2d-section">
      <div class="bridge-3d-head">
        <span class="bridge-title">{{ $t('editor.auto.componentPropertyBridge2d') }}</span>
        <span class="bridge-sub">{{ $t('editor.auto.sharesPropertyTabsWith2d') }}</span>
      </div>
      <div class="ism-properties-tabs bridge-tabs">
        <button
          v-for="tab in tabs"
          :key="tab.key"
          type="button"
          class="ism-properties-tab"
          :class="{ active: activeTab === tab.key }"
          @click="activeTab = tab.key"
        >
          {{ tab.label }}
        </button>
      </div>
      <div class="bridge-tab-body">
        <StylePropertiesTab v-if="activeTab === 'style'" :detail="detail" :cell="cell" :pages="pages" @change="emitChange" />
        <DataPropertiesTab v-else-if="activeTab === 'data'" :detail="detail" @change="emitChange" @open-device-data="(p: any) => emit('open-device-data', p)" />
        <BehaviorPropertiesTab v-else-if="activeTab === 'behavior'" :detail="detail" :pages="pages" :cells="cells" :scripts="scripts" @change="emitChange" @open-link-dialog="(a: any) => emit('open-link-dialog', a)" />
        <ActivePropertiesTab v-else-if="activeTab === 'active'" :detail="detail" :pages="pages" @change="emitChange" @open-device-data="(p: any) => emit('open-device-data', p)" />
        <AnimatePropertiesTab v-else-if="activeTab === 'animate'" :detail="detail" @change="emitChange" @open-device-data="(p: any) => emit('open-device-data', p)" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from "vue";
import type { AnyRec } from "@/views/device/editor/shared/legacyTypes";
import StylePropertiesTab from "@/views/device/editor2d/tabs/StylePropertiesTab.vue";
import DataPropertiesTab from "@/views/device/editor2d/tabs/DataPropertiesTab.vue";
import BehaviorPropertiesTab from "@/views/device/editor2d/tabs/BehaviorPropertiesTab.vue";
import ActivePropertiesTab from "@/views/device/editor2d/tabs/ActivePropertiesTab.vue";
import AnimatePropertiesTab from "@/views/device/editor2d/tabs/AnimatePropertiesTab.vue";
import { useI18nLocale } from "@/composables/useI18nLocale";
const { t } = useI18nLocale();

defineOptions({ name: "ISM2DPropertiesBridge" });

const props = withDefaults(
  defineProps<{
    object?: AnyRec | null;
    pages?: AnyRec[];
    cells?: AnyRec[];
    scripts?: AnyRec[];
    openDeviceData?: (payload: any) => void;
    openLinkDialog?: (act: any) => void;
  }>(),
  { object: null, pages: () => [], cells: () => [], scripts: () => [] }
);

const emit = defineEmits<{
  (e: "change"): void;
  (e: "update-object", patch: AnyRec): void;
  (e: "open-device-data", payload: any): void;
  (e: "open-link-dialog", act: any): void;
}>();

const activeTab = ref("style");
const tabs = [
  { key: "style", get label() { return t('editor.auto.styleTab'); } },
  { key: "data", get label() { return t('editor.auto.data'); } },
  { key: "behavior", get label() { return t('editor.auto.behavior'); } },
  { key: "active", get label() { return t('editor.auto.status'); } },
  { key: "animate", get label() { return t('editor.auto.animation'); } }
];

const sourceMeta = computed<AnyRec>(() => props.object?.source2DMeta || props.object?.source2D || props.object?.label2D || {});
const detail = computed<AnyRec>(() => {
  if (!props.object) return {};
  if (!props.object.label2D) {
    props.object.label2D = {
      identifier: props.object.id,
      name: props.object.name,
      type: "view-svg-rect",
      style: {
        position: { x: 0, y: 0, w: props.object.uiWidth || 160, h: props.object.uiHeight || 100 },
        visible: 1,
        backColor: "#0e2a3a",
        foreColor: "#ffffff",
        borderColor: "#13c2c2",
        borderWidth: 1,
        opacity: 1,
        zIndex: 1,
        transform: 0,
        text: props.object.textContent || props.object.name || t('editor.auto.component2d'),
        diy: []
      },
      dataBind: [],
      action: [],
      active: [],
      animate: {}
    };
  }
  return props.object.label2D;
});
const shape = computed(() => String(detail.value?.type || detail.value?.identifier || "view-svg-rect"));
const cell = computed<any>(() => ({ id: props.object?.id || "3d-2d", shape: shape.value, data: { detail: detail.value } }));

function onNumber(key: string, event: Event) {
  const value = Number((event.target as HTMLInputElement).value);
  emit("update-object", { [key]: Number.isFinite(value) ? value : 0 });
}
function emitChange() {
  emit("change");
}

watch(
  () => props.object?.id,
  () => {
    activeTab.value = "style";
  }
);
</script>

<style src="@/styles/views/device/editor3d/ISM2DPropertiesBridge.css" scoped></style>

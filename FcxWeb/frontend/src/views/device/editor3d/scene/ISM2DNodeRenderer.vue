<template>
  <div
    class="ism2d-node-renderer ism-popup-render ism-render"
    :style="wrapperStyle"
    @click.stop="onWrapperClick"
  >
    <div class="ism-render-wrapper" :class="{ 'ism-render-wrapper-clickable': clickable }">
      <ISM2DNode
        :shape="shape"
        :detail="detail"
        :cell="cell"
        :edit-mode="editMode"
        :selected="selected"
        :runtime="runtime"
        @trigger="(payload: any) => emit('trigger', payload)"
        @navigate="(payload: any) => emit('navigate', payload)"
        @change="(payload: any) => emit('change', payload)"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import type { AnyRec } from "@/views/device/editor/shared/legacyTypes";
import ISM2DNode from "@/views/device/editor/shared/components/ISM2DNode.vue";
import { useI18nLocale } from "@/composables/useI18nLocale";
const { t } = useI18nLocale();

defineOptions({ name: "ISM2DNodeRenderer" });

const props = withDefaults(
  defineProps<{
    object?: AnyRec;
    detail?: AnyRec;
    shape?: string;
    width?: number;
    height?: number;
    editMode?: boolean;
    selected?: boolean;
    runtime?: any;
    clickable?: boolean;
  }>(),
  { object: () => ({}), detail: () => ({}), shape: "", width: 0, height: 0, editMode: false, selected: false, runtime: undefined, clickable: undefined }
);

const emit = defineEmits<{
  (e: "trigger", payload: AnyRec): void;
  (e: "navigate", payload: AnyRec): void;
  (e: "change", payload: AnyRec): void;
}>();

const sourceMeta = computed<AnyRec>(() => props.object?.source2DMeta || props.object?.source2D || props.object?.label2D || {});
const detail = computed<AnyRec>(() => {
  const base = sourceMeta.value?.detail || props.detail || sourceMeta.value || {};
  const w = props.width || Number(base?.style?.position?.w) || 160;
  const h = props.height || Number(base?.style?.position?.h) || 100;
  return {
    ...base,
    identifier: base.identifier || props.object?.id || "3d-2d-node",
    name: base.name || props.object?.name || t('editor.auto.component2d'),
    type: base.type || props.shape || "view-svg-rect",
    style: {
      ...(base.style || {}),
      position: { ...(base.style?.position || {}), x: 0, y: 0, w, h }
    }
  };
});
const shape = computed(() => String(props.shape || detail.value.type || detail.value.identifier || props.object?.source2D?.shape || "view-svg-rect"));
const cell = computed<any>(() => ({
  id: props.object?.id || detail.value.identifier,
  shape: shape.value,
  data: { detail: detail.value }
}));
const wrapperStyle = computed(() => ({
  width: `${props.width || Number(detail.value?.style?.position?.w) || 160}px`,
  height: `${props.height || Number(detail.value?.style?.position?.h) || 100}px`
}));
const clickable = computed<boolean>(() => {
  if (props.clickable !== undefined) return props.clickable;
  const meta = sourceMeta.value || {};
  const behaviors = meta.behaviors || meta.eventList || meta.events || detail.value?.behaviors || detail.value?.events;
  if (Array.isArray(behaviors) && behaviors.length) return true;
  return Boolean(meta.clickable || meta.interactive || meta.eventList?.length);
});
function onWrapperClick(event: MouseEvent) {
  emit("trigger", { type: "popup-click", object: props.object, detail: detail.value, event });
}
</script>

<style src="@/styles/views/device/editor3d/scene/ISM2DNodeRenderer.css" scoped></style>

<template>
  <div class="inspect-settings-card">
    <div class="light-settings-header">
      <span class="light-settings-title">
        <i class="fas fa-search" style="margin-right: 6px; color: rgb(19, 194, 194)"></i>{{ $t('editor.auto.inspect') }}</span>
    </div>
    <div class="inspect-panel-body">
      <div class="metric-grid inspect-metric-grid">
        <div v-for="item in metricCards" :key="item.key">
          <b>{{ item.value }}</b>
          <span>{{ item.label }}</span>
        </div>
      </div>
      <div class="inspect-actions">
        <a-button size="small" :disabled="metrics.hiddenObjects <= 0" @click="emit('action', 'showAll')">{{ $t('editor.auto.showAll') }}</a-button>
        <a-button size="small" :disabled="metrics.lockedObjects <= 0" @click="emit('action', 'unlockAll')">{{ $t('editor.auto.unlockAll') }}</a-button>
        <a-button size="small" :disabled="metrics.invalidKeyframes <= 0" @click="emit('action', 'cleanInvalidKeyframes')">{{ $t('editor.auto.cleanInvalidKeyframes') }}</a-button>
        <a-button size="small" :disabled="metrics.invalidEvents <= 0" @click="emit('action', 'cleanInvalidEvents')">{{ $t('editor.auto.cleanInvalidEvents') }}</a-button>
      </div>
      <a-alert type="warning" show-icon :message="alertMessage" style="margin-bottom: 6px" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useI18nLocale } from "@/composables/useI18nLocale";
const { t } = useI18nLocale();

defineOptions({ name: "Editor3DInspectPanel" });

const props = withDefaults(
  defineProps<{
    objects?: any[];
    extras?: any;
    modelName?: string;
  }>(),
  { objects: () => [], extras: () => ({}), modelName: "" }
);

const emit = defineEmits<{
  (e: "action", action: string): void;
  (e: "focus-object", id: string): void;
  (e: "close"): void;
}>();

const metrics = computed(() => {
  const objects = props.objects || [];
  const tracks = Array.isArray(props.extras?.timelineTracks) ? props.extras.timelineTracks : [];
  let invalidKeyframes = 0;
  for (const track of tracks) {
    const keyframes = Array.isArray(track?.keyframes) ? track.keyframes : [];
    for (const kf of keyframes) {
      if (!kf || typeof kf !== "object") invalidKeyframes++;
      else if (kf.time === undefined || kf.time === null || !Number.isFinite(Number(kf.time))) invalidKeyframes++;
    }
  }
  let invalidEvents = 0;
  const validActions = new Set(["link", "SetValue", "visible", "SysScript", "DeviceView", "RestApi", "Animation"]);
  for (const obj of objects) {
    const actions = Array.isArray(obj?.action) ? obj.action : [];
    for (const act of actions) {
      if (!act || typeof act !== "object") invalidEvents++;
      else if (!act.type || !validActions.has(String(act.action || ""))) invalidEvents++;
    }
  }
  return {
    totalObjects: objects.length,
    externalModels: objects.filter((o: any) => o.isExternalModel || o.type === "gltf").length,
    animatedObjects: objects.filter(
      (o: any) =>
        o.autoRotate ||
        o.floatAnim ||
        o.blink ||
        (Array.isArray(o.gltfAnimationGroups) &&
          o.gltfAnimationGroups.some(
            (g: any) => g?.playing || (Array.isArray(g?.animationNames) && g.animationNames.length > 0)
          )) ||
        (o.animate &&
          (o.animate.selected?.length ||
            ["deviceSN", "dataID", "dataName", "operator", "OperatorValue", "OperatorMaxValue"].some(
              (k) => String(o.animate.condition?.[k] ?? "").trim() !== ""
            )))
    ).length,
    hiddenObjects: objects.filter((o: any) => o.visible === false).length,
    lockedObjects: objects.filter((o: any) => o.locked).length,
    invalidKeyframes,
    invalidEvents,
    resourceLibraryCount: Array.isArray(props.extras?.resourceLibrary) ? props.extras.resourceLibrary.length : 0
  };
});

const metricCards = computed(() => {
  const m = metrics.value;
  return [
    { key: "totalObjects", get label() { return t('editor.auto.objectLabel'); }, value: m.totalObjects },
    { key: "externalModels", get label() { return t('editor.auto.externalModels'); }, value: m.externalModels },
    { key: "animatedObjects", get label() { return t('editor.auto.animatedObjects'); }, value: m.animatedObjects },
    { key: "hiddenObjects", get label() { return t('editor.auto.hideObject'); }, value: m.hiddenObjects },
    { key: "lockedObjects", get label() { return t('editor.auto.lockObject'); }, value: m.lockedObjects },
    { key: "invalidKeyframes", get label() { return t('editor.auto.invalidKeyframes'); }, value: m.invalidKeyframes },
    { key: "invalidEvents", get label() { return t('editor.auto.invalidEvents'); }, value: m.invalidEvents },
    { key: "resourceLibraryCount", get label() { return t('editor.auto.resources'); }, value: m.resourceLibraryCount }
  ];
});

const alertMessage = computed(() => {
  const m = metrics.value;
  const total = m.totalObjects;
  if (total === 0) return t('editor.auto.emptySceneHint');
  if (total > 500) return t('editor.auto.sceneComplexityWarning');
  return t('editor.auto.sceneComplexityIsNormal');
});
</script>

<style src="@/styles/views/device/editor3d/InspectPanel.css" scoped></style>

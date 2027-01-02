<template>
  <div v-if="item" class="props-form">
    <a-divider orientation="left">{{ $t('editor.auto.externalModelInfo') }}</a-divider>
    <div class="model-info">
      <div class="info-row"><span>{{ $t('editor.auto.modelName') }}</span><span>{{ item.modelName || item.name || "-" }}</span></div>
      <div class="info-row"><span>{{ $t('editor.auto.modelType') }}</span><span>{{ item.isExternalModel || item.type === "gltf" ? "GLTF / GLB" : item.type }}</span></div>
      <div class="info-row"><span>{{ $t('editor.auto.dataSource') }}</span><span>{{ sourceLabel }}</span></div>
      <div class="info-row"><span>{{ $t('editor.auto.dataSize') }}</span><span>{{ sourceSize }}</span></div>
    </div>
    <div v-if="!isExternal" class="muted-tip">{{ $t('editor.auto.proceduralModelAnimationHint') }}</div>

    <template v-if="isExternal">
      <a-divider orientation="left">{{ $t('editor.auto.animationClipsPrefix') }}{{ availableClips.length }}）</a-divider>
      <div v-if="availableClips.length" class="clip-tags">
        <span v-for="clip in availableClips" :key="clip" class="clip-tag">{{ clip }}</span>
      </div>
      <div v-else class="muted-tip">{{ $t('editor.auto.noAnimationClipsHint') }}</div>

      <div class="group-toolbar">
        <span class="group-count">{{ $t('editor.auto.animationGroup') }}{{ groups.length }}{{ $t('editor.auto.animationGroupCountSuffix') }}</span>
        <a-button size="small" type="primary" @click="addGroup">{{ $t('editor.auto.addAnimationGroup') }}</a-button>
      </div>

      <div v-if="!groups.length" class="muted-tip">{{ $t('editor.auto.defaultAnimationGroupHint') }}</div>

      <div v-for="(group, idx) in groups" :key="idx" class="group-card">
        <div class="group-head">
          <a-input :value="group.name || ''" size="small" :placeholder="$t('editor.auto.animationGroupName')" style="flex: 1" @update:value="(v: string) => patchGroup(idx, { name: v })" />
          <a-switch size="small" :checked="group.playing !== false" :title="$t('editor.auto.enablePlayback')" @update:checked="(v: boolean) => patchGroup(idx, { playing: v })" />
          <a-button size="small" danger type="text" @click="removeGroup(idx)">{{ $t('editor.auto.delete') }}</a-button>
        </div>
        <div class="form-row">
          <label>{{ $t('editor.auto.includedAnimationClips') }}</label>
          <a-select
            :value="group.clips || []"
            mode="multiple"
            size="small"
            :placeholder="$t('editor.auto.selectAnimationClipsHint')"
            style="width: 100%"
            @update:value="(v: any) => patchGroup(idx, { clips: v })"
          >
            <a-select-option v-for="clip in availableClips" :key="clip" :value="clip">{{ clip }}</a-select-option>
          </a-select>
        </div>
        <div class="form-grid-2">
          <div class="form-row">
            <label>{{ $t('editor.auto.playbackSpeed') }}</label>
            <a-input-number :value="group.playSpeed ?? 1" :min="0.05" :max="10" :step="0.1" size="small" style="width: 100%" @update:value="(v: any) => patchGroup(idx, { playSpeed: Number(v) || 1 })" />
          </div>
          <div class="form-row switch-row">
            <label>{{ $t('editor.auto.loopPlayback') }}</label>
            <a-switch size="small" :checked="group.loop !== false" @update:checked="(v: boolean) => patchGroup(idx, { loop: v })" />
          </div>
        </div>
        <div class="form-row switch-row">
          <label>{{ $t('editor.auto.playWhenConditionMet') }}</label>
          <a-switch size="small" :checked="!!group.conditionEnabled" @update:checked="(v: boolean) => patchGroup(idx, { conditionEnabled: v, condition: { ...conditionOf(group), conditionEnabled: v } })" />
        </div>
        <template v-if="group.conditionEnabled">
          <div class="form-row switch-row">
            <label>{{ $t('editor.auto.expressionMode') }}</label>
            <a-switch size="small" :checked="!!conditionOf(group).isExpression" @update:checked="(v: boolean) => patchCondition(idx, group, { isExpression: v })" />
          </div>
          <template v-if="conditionOf(group).isExpression">
            <div class="form-row">
              <label>{{ $t('editor.auto.expression') }}</label>
              <a-textarea :value="conditionOf(group).expression || ''" :rows="2" size="small" @update:value="(v: string) => patchCondition(idx, group, { expression: v })" />
            </div>
          </template>
          <template v-else>
            <div class="form-grid-2">
              <div class="form-row">
                <label>{{ $t('editor.auto.deviceSn') }}</label>
                <a-input :value="conditionOf(group).deviceSN || ''" size="small" @update:value="(v: string) => patchCondition(idx, group, { deviceSN: v })" />
              </div>
              <div class="form-row">
                <label>{{ $t('editor.auto.dataPointId') }}</label>
                <a-input :value="conditionOf(group).dataID || ''" size="small" @update:value="(v: string) => patchCondition(idx, group, { dataID: v })" />
              </div>
              <div class="form-row">
                <label>{{ $t('editor.auto.dataPointName') }}</label>
                <a-input :value="conditionOf(group).dataName || ''" size="small" @update:value="(v: string) => patchCondition(idx, group, { dataName: v })" />
              </div>
              <div class="form-row">
                <label>{{ $t('editor.auto.comparisonOperatorLabel') }}</label>
                <a-select :value="conditionOf(group).operator || ''" size="small" style="width: 100%" @update:value="(v: any) => patchCondition(idx, group, { operator: v })">
                  <a-select-option value="">{{ $t('editor.auto.unconditional') }}</a-select-option>
                  <a-select-option v-for="op in operators" :key="op" :value="op">{{ op }}</a-select-option>
                </a-select>
              </div>
              <div class="form-row">
                <label>{{ $t('editor.auto.comparisonValue') }}</label>
                <a-input :value="conditionOf(group).OperatorValue || ''" size="small" @update:value="(v: string) => patchCondition(idx, group, { OperatorValue: v })" />
              </div>
              <div class="form-row">
                <label>{{ $t('editor.auto.maxRangeLabel') }}</label>
                <a-input :value="conditionOf(group).OperatorMaxValue || ''" size="small" @update:value="(v: string) => patchCondition(idx, group, { OperatorMaxValue: v })" />
              </div>
            </div>
          </template>
        </template>
      </div>
    </template>
  </div>
  <div v-else class="props-empty">{{ $t('editor.auto.pleaseSelectAnObject') }}</div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { DEFAULT_DATA_CONDITION } from "@/views/device/editor/shared/componentRegistry";
import { useI18nLocale } from "@/composables/useI18nLocale";
const { t } = useI18nLocale();

defineOptions({ name: "Editor3DModelAnimationPropertiesTab" });

const props = defineProps<{ item: any }>();
const emit = defineEmits<{ (e: "update", patch: Record<string, any>): void }>();

const operators = ["==", "!=", ">", ">=", "<", "<=", "between", t('editor.auto.contains'), t('editor.auto.equals')];

const isExternal = computed(() => Boolean(props.item?.isExternalModel || props.item?.type === "gltf"));
const groups = computed<any[]>(() => (Array.isArray(props.item?.gltfAnimationGroups) ? props.item.gltfAnimationGroups : []));
const availableClips = computed<string[]>(() => {
  const set = new Set<string>();
  const fromObject = props.item?.gltfAnimations;
  if (Array.isArray(fromObject)) fromObject.forEach((c: any) => set.add(String(c)));
  groups.value.forEach((g) => {
    if (Array.isArray(g.clips)) g.clips.forEach((c: any) => set.add(String(c)));
  });
  return Array.from(set);
});
const sourceLabel = computed(() => {
  const url = String(props.item?.modelUrl || props.item?.modelPath || "");
  if (!url) return t('editor.auto.none');
  if (url.startsWith("data:")) return t('editor.auto.localUploadBase64');
  if (url.startsWith("blob:")) return t('editor.auto.localTemporaryObject');
  return t('editor.auto.remoteUrl');
});
const sourceSize = computed(() => {
  const url = String(props.item?.modelUrl || props.item?.modelPath || "");
  if (!url) return "-";
  const kb = Math.max(0, (url.length * 3) / 4 / 1024);
  return kb > 1024 ? `${(kb / 1024).toFixed(2)} MB` : `${kb.toFixed(1)} KB`;
});

function conditionOf(group: any) {
  return { ...DEFAULT_DATA_CONDITION, ...(group?.condition || {}) };
}

function commit(next: any[]) {
  emit("update", { gltfAnimationGroups: next });
}

function addGroup() {
  const clips = availableClips.value.slice();
  commit([
    ...groups.value,
    {
      id: `anim_${Date.now().toString(36)}`,
      name: t('editor.auto.animationGroupItemLabel', { p0: groups.value.length + 1 }),
      clips,
      playing: true,
      loop: true,
      playSpeed: 1,
      conditionEnabled: false,
      condition: { ...DEFAULT_DATA_CONDITION }
    }
  ]);
}

function removeGroup(idx: number) {
  commit(groups.value.filter((_, i) => i !== idx));
}

function patchGroup(idx: number, patch: Record<string, any>) {
  const next = [...groups.value];
  next[idx] = { ...next[idx], ...patch };
  commit(next);
}

function patchCondition(idx: number, group: any, patch: Record<string, any>) {
  const cond = { ...conditionOf(group), ...patch, conditionEnabled: true };
  patchGroup(idx, { condition: cond });
}
</script>

<style src="@/styles/views/device/editor3d/tabs/ModelAnimationPropertiesTab.css" scoped></style>

<template>
  <div class="scene-settings-card">
    <div class="light-settings-header">
      <span class="light-settings-title">
        <i class="fas fa-cog" style="margin-right: 6px; color: rgb(19, 194, 194)"></i>{{ $t('editor.auto.sceneSettings') }}</span>
      <i :title="$t('editor.auto.sceneEnvironmentHint')" class="far fa-question-circle" style="color: #999; cursor: pointer; font-size: 13px"></i>
    </div>
    <div class="light-settings-body scene-settings-body">
      <a-tabs v-model:activeKey="activeTab" class="scene-settings-tabs" size="small" :animated="false">
        <a-tab-pane key="basic" :tab="$t('editor.auto.basic')">
          <div class="light-section">
            <div class="light-section-title">
              <i class="fas fa-cube" style="margin-right: 6px; color: #666"></i>{{ $t('editor.auto.modelOptimization3d') }}</div>
            <a-switch size="small" :checked="!!settings.modelOptimize" @update:checked="(v: boolean) => patch({ modelOptimize: v })" />
          </div>
          <div class="light-section">
            <div class="light-section-title">
              <i class="fas fa-image" style="margin-right: 6px; color: #666"></i>{{ $t('editor.auto.backgroundType') }}</div>
            <a-radio-group :value="normalizeBackgroundMode(settings.backgroundMode)" size="small" @update:value="(v: any) => patch({ backgroundMode: v })">
              <a-radio-button value="solid">{{ $t('editor.auto.solidColor') }}</a-radio-button>
              <a-radio-button value="gradient">{{ $t('editor.auto.gradient') }}</a-radio-button>
              <a-radio-button value="image">{{ $t('editor.auto.image') }}</a-radio-button>
            </a-radio-group>
            <div v-if="normalizeBackgroundMode(settings.backgroundMode) === 'gradient'" class="light-row" style="margin-top: 6px">
              <span class="light-label">{{ $t('editor.auto.gradientColor') }}</span>
              <div class="light-color-wrap">
                <input
                  type="color"
                  class="light-color-input"
                  :value="safeColor(settings.backgroundColor2, '#c7d2ce')"
                  @input="(e: any) => patch({ backgroundColor2: e.target.value })"
                />
                <button type="button" :title="$t('editor.auto.clearColor')" class="light-clear-btn" @click="patch({ backgroundColor2: '' })">
                  <i class="fas fa-times"></i>
                </button>
              </div>
            </div>
          </div>
          <div class="light-section">
            <div class="light-section-title">
              <i class="fas fa-globe" style="margin-right: 6px; color: #666"></i>{{ $t('editor.auto.environmentPreset') }}</div>
            <a-radio-group :value="settings.environmentPreset || 'sky'" size="small" @update:value="(v: any) => emit('apply-env', v)">
              <a-radio-button v-for="p in environmentOptions" :key="p.value" :value="p.value">{{ p.label }}</a-radio-button>
            </a-radio-group>
            <a-select
              size="small"
              style="margin-top: 6px; width: 100%"
              :value="settings.sceneEnvironmentPreset || 'clearSky'"
              @update:value="(v: any) => patch({ sceneEnvironmentPreset: v })"
            >
              <a-select-option v-for="p in environmentOptions" :key="p.value" :value="p.value">{{ p.label }}</a-select-option>
            </a-select>
          </div>
        </a-tab-pane>

        <a-tab-pane key="environment" :tab="$t('editor.auto.skyGround')">
          <div class="light-section">
            <div class="light-section-title">
              <i class="fas fa-cloud" style="margin-right: 6px; color: #666"></i>{{ $t('editor.auto.skybox') }}</div>
            <div class="light-row">
              <span class="light-label">{{ $t('editor.auto.enable') }}</span>
              <a-switch size="small" :checked="settings.skyboxEnabled !== false" @update:checked="(v: boolean) => patch({ skyboxEnabled: v })" />
            </div>
            <div class="light-row">
              <span class="light-label">{{ $t('editor.auto.style') }}</span>
              <a-select
                :value="settings.skyboxPreset || 'blueSky'"
                size="small"
                style="flex: 1"
                @update:value="(v: any) => patch({ skyboxPreset: v })"
              >
                <a-select-option v-for="p in skyboxPresets" :key="p.value" :value="p.value">{{ p.label }}</a-select-option>
              </a-select>
            </div>
            <div v-if="settings.skyboxPreset === 'customImage'" class="light-row">
              <span class="light-label">{{ $t('editor.auto.texture') }}</span>
              <a-input size="small" :value="settings.skyboxImage || ''" :placeholder="$t('editor.auto.imageUrl')" @update:value="(v: string) => patch({ skyboxImage: v })" />
            </div>
            <div v-if="settings.skyboxPreset === 'customHdri'" class="light-row">
              <span class="light-label">HDRI</span>
              <a-input size="small" :value="settings.skyboxHdri || ''" placeholder="HDRI URL" @update:value="(v: string) => patch({ skyboxHdri: v })" />
            </div>
          </div>
          <div class="light-section">
            <div class="light-section-title">
              <i class="fas fa-mountain" style="margin-right: 6px; color: #666"></i>{{ $t('editor.auto.ground') }}</div>
            <div class="light-row">
              <span class="light-label">{{ $t('editor.auto.enable') }}</span>
              <a-switch size="small" :checked="settings.groundEnabled !== false" @update:checked="(v: boolean) => patch({ groundEnabled: v })" />
            </div>
            <div class="light-row">
              <span class="light-label">{{ $t('editor.auto.style') }}</span>
              <a-select
                :value="settings.groundStyle || 'slate'"
                size="small"
                style="flex: 1"
                @update:value="(v: any) => patch({ groundStyle: v })"
              >
                <a-select-option v-for="g in groundStyles" :key="g.value" :value="g.value">{{ g.label }}</a-select-option>
              </a-select>
            </div>
            <template v-if="settings.groundStyle === 'tunnelSection'">
              <div class="light-row">
                <span class="light-label">{{ $t('editor.auto.length') }}</span>
                <a-input-number
                  size="small"
                  :value="settings.sectionLength ?? 220"
                  :min="10"
                  style="flex: 1"
                  @update:value="(v: any) => patch({ sectionLength: Number(v) || 10 })"
                />
              </div>
              <div class="light-row">
                <span class="light-label">{{ $t('editor.auto.radius') }}</span>
                <a-input-number
                  size="small"
                  :value="settings.tunnelRadius ?? 18"
                  :min="1"
                  style="flex: 1"
                  @update:value="(v: any) => patch({ tunnelRadius: Number(v) || 1 })"
                />
              </div>
            </template>
            <template v-if="settings.groundStyle === 'geologySection'">
              <div class="light-row">
                <span class="light-label">{{ $t('editor.auto.length') }}</span>
                <a-input-number
                  size="small"
                  :value="settings.sectionLength ?? 220"
                  :min="1"
                  style="flex: 1"
                  @update:value="(v: any) => patch({ sectionLength: Number(v) || 1 })"
                />
              </div>
              <div class="light-row">
                <span class="light-label">{{ $t('editor.auto.widthLabel') }}</span>
                <a-input-number
                  size="small"
                  :value="settings.sectionWidth ?? 36"
                  :min="1"
                  style="flex: 1"
                  @update:value="(v: any) => patch({ sectionWidth: Number(v) || 1 })"
                />
              </div>
              <div class="light-row">
                <span class="light-label">{{ $t('editor.auto.heightLabel') }}</span>
                <a-input-number
                  size="small"
                  :value="settings.sectionHeight ?? 18"
                  :min="1"
                  style="flex: 1"
                  @update:value="(v: any) => patch({ sectionHeight: Number(v) || 1 })"
                />
              </div>
            </template>
          </div>
        </a-tab-pane>

        <a-tab-pane key="lighting" :tab="$t('editor.auto.lighting')">
          <div class="light-section">
            <div class="light-section-title">
              <i class="fas fa-sun" style="margin-right: 6px; color: #666"></i>{{ $t('editor.auto.sceneLighting') }}</div>
            <a-select
              :value="settings.lightingPreset || 'day'"
              size="small"
              style="width: 100%"
              @update:value="(v: any) => patch({ lightingPreset: v })"
            >
              <a-select-option v-for="p in lightingPresets" :key="p.value" :value="p.value">{{ p.label }}</a-select-option>
            </a-select>
          </div>
          <div class="light-section">
            <div class="light-section-title">
              <i class="fas fa-layer-group" style="margin-right: 6px; color: #666"></i>{{ $t('editor.auto.floorReflection') }}</div>
            <a-radio-group :value="settings.floorReflection || 'none'" size="small" @update:value="(v: any) => patch({ floorReflection: v })">
              <a-radio-button v-for="r in floorReflections" :key="r.value" :value="r.value">{{ r.label }}</a-radio-button>
            </a-radio-group>
          </div>
          <div class="light-section">
            <div class="light-section-title">
              <i class="fas fa-expand" style="margin-right: 6px; color: #666"></i>{{ $t('editor.auto.enhanceDepth') }}</div>
            <a-switch size="small" :checked="settings.enhanceDepth !== false" @update:checked="(v: boolean) => patch({ enhanceDepth: v })" />
          </div>
        </a-tab-pane>

        <a-tab-pane key="background" :tab="$t('editor.auto.background')">
          <div class="light-section">
            <div class="light-section-title">
              <i class="fas fa-fill-drip" style="margin-right: 6px; color: #666"></i>{{ $t('editor.auto.backgroundColor') }}</div>
            <div class="light-row">
              <div class="light-color-wrap">
                <input
                  type="color"
                  class="light-color-input"
                  :value="safeColor(settings.backgroundColor, '#e3eeee')"
                  @input="(e: any) => patch({ backgroundColor: e.target.value })"
                />
                <button type="button" :title="$t('editor.auto.clearColor')" class="light-clear-btn" @click="patch({ backgroundColor: '' })">
                  <i class="fas fa-times"></i>
                </button>
              </div>
              <span style="color: #999; font-size: 11px">{{ safeColor(settings.backgroundColor, '#e3eeee') }}</span>
            </div>
          </div>
          <div class="light-section">
            <div class="light-section-title">
              <i class="fas fa-cloud-upload-alt" style="margin-right: 6px; color: #666"></i>{{ $t('editor.auto.backgroundModel') }}</div>
            <div
              class="scene-bg-model-drop"
              :class="{ dragover: bgModelDragOver }"
              @click="triggerBgModelPick"
              @dragover.prevent="bgModelDragOver = true"
              @dragleave.prevent="bgModelDragOver = false"
              @drop.prevent="onBgModelDrop"
            >
              <i class="fas fa-image"></i>
              <div class="scene-bg-model-title">{{ $t('editor.auto.loadGlbGltfModel') }}</div>
              <div class="scene-bg-model-hint">{{ $t('editor.auto.dropOrClickToSelectGlbGltf') }}</div>
            </div>
            <input ref="bgModelInput" type="file" accept=".glb,.gltf" class="editor-hidden-file-input" @change="onBgModelPicked" />
          </div>
        </a-tab-pane>

        <a-tab-pane key="grid" :tab="$t('editor.auto.grid')">
          <div class="light-section">
            <div class="light-section-title">
              <i class="fas fa-border-all" style="margin-right: 6px; color: #666"></i>{{ $t('editor.auto.gridSettings') }}</div>
            <div class="light-row">
              <span class="light-label">{{ $t('editor.auto.widthHeight') }}</span>
              <a-input-number
                size="small"
                :value="settings.size ?? 260"
                :min="10"
                :max="2000"
                :step="10"
                style="flex: 1"
                @update:value="(v: any) => patch({ size: Number(v) || 260 })"
              />
            </div>
            <div class="light-row">
              <span class="light-label">{{ $t('editor.auto.segments') }}</span>
              <a-input-number
                size="small"
                :value="settings.divisions ?? 100"
                :min="2"
                :max="400"
                :step="2"
                style="flex: 1"
                @update:value="(v: any) => patch({ divisions: Number(v) || 100 })"
              />
            </div>
            <div class="light-row">
              <span class="light-label">{{ $t('editor.auto.color') }}</span>
              <div class="light-color-wrap">
                <input
                  type="color"
                  class="light-color-input"
                  :value="safeColor(settings.colorGrid, '#4f7e89')"
                  @input="(e: any) => patch({ colorGrid: e.target.value })"
                />
                <button type="button" :title="$t('editor.auto.clearColor')" class="light-clear-btn" @click="patch({ colorGrid: '' })">
                  <i class="fas fa-times"></i>
                </button>
              </div>
            </div>
            <div class="light-row">
              <span class="light-label">{{ $t('editor.auto.centerLine') }}</span>
              <div class="light-color-wrap">
                <input
                  type="color"
                  class="light-color-input"
                  :value="safeColor(settings.colorCenterLine, '#74d9ef')"
                  @input="(e: any) => patch({ colorCenterLine: e.target.value })"
                />
                <button type="button" :title="$t('editor.auto.clearColor')" class="light-clear-btn" @click="patch({ colorCenterLine: '' })">
                  <i class="fas fa-times"></i>
                </button>
              </div>
            </div>
            <div class="light-row">
              <span class="light-label">{{ $t('editor.auto.show') }}</span>
              <a-switch size="small" :checked="settings.showGrid !== false" @update:checked="(v: boolean) => patch({ showGrid: v })" />
            </div>
          </div>
        </a-tab-pane>
      </a-tabs>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import {
  ENVIRONMENT_PRESET_OPTIONS,
  FLOOR_REFLECTIONS,
  GROUND_STYLES,
  LIGHTING_PRESETS,
  SKYBOX_PRESETS
} from "./scene/sceneSettings";

defineOptions({ name: "Editor3DSceneSettingsPanel" });

const props = withDefaults(
  defineProps<{
    settings: any;
    extras?: any;
  }>(),
  { extras: () => ({}) }
);

const emit = defineEmits<{
  (e: "update", patch: Record<string, any>): void;
  (e: "update-extras", patch: Record<string, any>): void;
  (e: "apply-env", preset: string): void;
  (e: "open-light"): void;
  (e: "reset"): void;
  (e: "close"): void;
}>();

const activeTab = ref("basic");
const bgModelDragOver = ref(false);
const bgModelInput = ref<HTMLInputElement | null>(null);

const environmentOptions = ENVIRONMENT_PRESET_OPTIONS;
const skyboxPresets = SKYBOX_PRESETS;
const groundStyles = GROUND_STYLES;
const lightingPresets = LIGHTING_PRESETS;
const floorReflections = FLOOR_REFLECTIONS;

function normalizeBackgroundMode(mode: any) {
  if (mode === "solid" || mode === "image") return mode;
  return "gradient";
}

function patch(p: Record<string, any>) {
  emit("update", p);
}

function safeColor(color: any, fallback: string) {
  const v = String(color || "");
  if (/^#[0-9a-fA-F]{6}$/.test(v)) return v;
  if (/^#[0-9a-fA-F]{8}$/.test(v)) return `#${v.slice(1, 7)}`;
  if (/^#[0-9a-fA-F]{3}$/.test(v)) return `#${v[1]}${v[1]}${v[2]}${v[2]}${v[3]}${v[3]}`;
  return fallback;
}

function triggerBgModelPick() {
  bgModelInput.value?.click();
}

function onBgModelDrop(event: DragEvent) {
  bgModelDragOver.value = false;
  const file = event.dataTransfer?.files?.[0];
  if (file) loadBgModelFile(file);
}

function onBgModelPicked(event: Event) {
  const input = event.target as HTMLInputElement;
  const file = input.files?.[0];
  if (file) loadBgModelFile(file);
  input.value = "";
}

function loadBgModelFile(file: File) {
  if (!/\.(glb|gltf)$/i.test(file.name)) return;
  const reader = new FileReader();
  reader.onload = () => patch({ backgroundModel: String(reader.result || ""), backgroundModelName: file.name });
  reader.readAsDataURL(file);
}
</script>

<style src="@/styles/views/device/editor3d/SceneSettingsPanel.css" scoped></style>

<template>
  <div class="light-settings-card">
    <div class="light-settings-header">
      <span class="light-settings-title">
        <i class="fas fa-lightbulb" style="margin-right: 6px; color: rgb(19, 194, 194)"></i>{{ $t('editor.auto.lightSettings') }}</span>
      <i :title="$t('editor.auto.adjustSceneLightingEffects')" class="far fa-question-circle" style="color: #999; cursor: pointer; font-size: 13px"></i>
    </div>
    <div class="light-settings-body">
      <div class="light-section">
        <div class="light-section-title">
          <i class="fas fa-globe" style="margin-right: 6px; color: #666"></i>{{ $t('editor.auto.hdriEnvironment') }}</div>
        <div class="light-row">
          <span class="light-label">{{ $t('editor.auto.intensity') }}</span>
          <div class="light-slider-wrap">
            <input
              type="range"
              min="0"
              max="5"
              step="0.1"
              class="light-slider"
              :value="num(light.envIntensity, 1)"
              @input="(e: any) => patchLight({ envIntensity: Number(e.target.value) })"
            />
          </div>
          <span class="light-value">{{ fmt(num(light.envIntensity, 1)) }}</span>
        </div>
      </div>
      <div class="light-section">
        <div class="light-section-title">
          <i class="far fa-lightbulb" style="margin-right: 6px; color: #666"></i>{{ $t('editor.auto.ambientLight') }}</div>
        <div class="light-row">
          <span class="light-label">{{ $t('editor.auto.color') }}</span>
          <div class="light-color-wrap">
            <input
              type="color"
              class="light-color-input"
              :value="safeColor(light.ambientColor, '#ffffff')"
              @input="(e: any) => patchLight({ ambientColor: e.target.value })"
            />
            <button type="button" :title="$t('editor.auto.clearColor')" class="light-clear-btn" @click="patchLight({ ambientColor: '' })">
              <i class="fas fa-times"></i>
            </button>
          </div>
        </div>
        <div class="light-row">
          <span class="light-label">{{ $t('editor.auto.intensity') }}</span>
          <div class="light-slider-wrap">
            <input
              type="range"
              min="0"
              max="3"
              step="0.1"
              class="light-slider"
              :value="num(light.ambientIntensity, 1)"
              @input="(e: any) => patchLight({ ambientIntensity: Number(e.target.value) })"
            />
          </div>
          <span class="light-value">{{ fmt(num(light.ambientIntensity, 1)) }}</span>
        </div>
      </div>
      <div class="light-section">
        <div class="light-section-title">
          <i class="fas fa-sun" style="margin-right: 6px; color: #666"></i>{{ $t('editor.auto.directionalLight') }}</div>
        <div class="light-row">
          <span class="light-label">{{ $t('editor.auto.color') }}</span>
          <div class="light-color-wrap">
            <input
              type="color"
              class="light-color-input"
              :value="safeColor(light.directionalColor, '#ffffff')"
              @input="(e: any) => patchLight({ directionalColor: e.target.value })"
            />
            <button type="button" :title="$t('editor.auto.clearColor')" class="light-clear-btn" @click="patchLight({ directionalColor: '' })">
              <i class="fas fa-times"></i>
            </button>
          </div>
        </div>
        <div class="light-row">
          <span class="light-label">{{ $t('editor.auto.intensity') }}</span>
          <div class="light-slider-wrap">
            <input
              type="range"
              min="0"
              max="3"
              step="0.1"
              class="light-slider"
              :value="num(light.directionalIntensity, 0.9)"
              @input="(e: any) => patchLight({ directionalIntensity: Number(e.target.value) })"
            />
          </div>
          <span class="light-value">{{ fmt(num(light.directionalIntensity, 0.9)) }}</span>
        </div>
      </div>
      <div class="light-hint">
        <i class="fas fa-info-circle" style="margin-right: 4px; color: rgb(19, 194, 194)"></i>{{ $t('editor.auto.sunIconDragHint') }}</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";

defineOptions({ name: "Editor3DLightSettingsPanel" });

const props = withDefaults(
  defineProps<{
    settings?: any;
  }>(),
  { settings: () => ({ lightSettings: {} }) }
);

const emit = defineEmits<{
  (e: "update", patch: Record<string, any>): void;
  (e: "apply-preset", preset: string): void;
  (e: "reset-light"): void;
  (e: "close"): void;
}>();

const light = computed<any>(() => props.settings?.lightSettings || {});

function num(v: any, fallback = 0) {
  const n = Number(v);
  return Number.isFinite(n) ? n : fallback;
}

function fmt(v: any) {
  return num(v).toFixed(1);
}

function safeColor(color: any, fallback: string) {
  const v = String(color || "");
  if (/^#[0-9a-fA-F]{6}$/.test(v)) return v;
  if (/^#[0-9a-fA-F]{8}$/.test(v)) return `#${v.slice(1, 7)}`;
  if (/^#[0-9a-fA-F]{3}$/.test(v)) return `#${v[1]}${v[1]}${v[2]}${v[2]}${v[3]}${v[3]}`;
  return fallback;
}

function patchLight(patch: Record<string, any>) {
  emit("update", { lightSettings: { ...light.value, ...patch } });
}
</script>

<style src="@/styles/views/device/editor3d/LightSettingsPanel.css" scoped></style>

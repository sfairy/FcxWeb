<template>
  <div class="light-settings-panel">
    <div class="panel-head">
      <span class="panel-title">☀ 灯光设置</span>
      <button type="button" class="panel-close" title="关闭" @click="emit('close')">✕</button>
    </div>
    <div class="light-body">
      <div class="field-row">
        <label>光照预设</label>
        <div class="preset-row">
          <button
            v-for="p in presets"
            :key="p.value"
            type="button"
            class="preset-btn"
            :class="{ active: settings.lightingPreset === p.value }"
            @click="emit('apply-preset', p.value)"
          >
            {{ p.label }}
          </button>
        </div>
      </div>

      <a-divider orientation="left">环境光</a-divider>
      <div class="field-row">
        <label>环境光强度 <span class="val">{{ fmt(light.envIntensity) }}</span></label>
        <a-slider :value="num(light.envIntensity, 1)" :min="0" :max="5" :step="0.1" @update:value="(v: number) => patchLight({ envIntensity: v })" />
      </div>
      <div class="field-grid-2">
        <div class="field-row">
          <label>环境光颜色</label>
          <input type="color" class="color-input" :value="safeColor(light.ambientColor, '#ffffff')" @input="(e: any) => patchLight({ ambientColor: e.target.value })" />
        </div>
        <div class="field-row">
          <label>环境光色值</label>
          <a-input :value="light.ambientColor || '#ffffff'" size="small" @update:value="(v: string) => patchLight({ ambientColor: v })" />
        </div>
      </div>
      <div class="field-row">
        <label>环境光强度(精确)</label>
        <a-input-number :value="num(light.ambientIntensity, 1)" :min="0" :max="3" :step="0.1" style="width: 100%" @update:value="(v: any) => patchLight({ ambientIntensity: Number(v) || 0 })" />
      </div>

      <a-divider orientation="left">主方向光</a-divider>
      <div class="field-grid-2">
        <div class="field-row">
          <label>方向光颜色</label>
          <input type="color" class="color-input" :value="safeColor(light.directionalColor, '#ffffff')" @input="(e: any) => patchLight({ directionalColor: e.target.value })" />
        </div>
        <div class="field-row">
          <label>方向光色值</label>
          <a-input :value="light.directionalColor || '#ffffff'" size="small" @update:value="(v: string) => patchLight({ directionalColor: v })" />
        </div>
      </div>
      <div class="field-row">
        <label>方向光强度 <span class="val">{{ fmt(light.directionalIntensity) }}</span></label>
        <a-slider :value="num(light.directionalIntensity, 0.9)" :min="0" :max="3" :step="0.1" @update:value="(v: number) => patchLight({ directionalIntensity: v })" />
      </div>
      <div class="field-row">
        <label>方向光强度(精确)</label>
        <a-input-number :value="num(light.directionalIntensity, 0.9)" :min="0" :max="3" :step="0.1" style="width: 100%" @update:value="(v: any) => patchLight({ directionalIntensity: Number(v) || 0 })" />
      </div>

      <a-divider orientation="left">太阳位置</a-divider>
      <div class="vector-row">
        <a-input-number v-for="axis in (['x', 'y', 'z'] as const)" :key="axis" :value="sunPosition[axis]" :step="5" :addon-before="axis.toUpperCase()" style="width: 33%" @update:value="(v: any) => patchSun(axis, v)" />
      </div>
      <div class="hint-box">太阳位置控制主方向光照射角度，适合调整阴影方向。</div>

      <a-divider orientation="left">快捷操作</a-divider>
      <div class="quick-row">
        <a-button size="small" @click="emit('reset-light')">重置灯光</a-button>
        <a-button size="small" @click="emit('update', { lightingPreset: 'day' })">恢复白天</a-button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { LIGHTING_PRESETS } from "./scene/sceneSettings";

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

const presets = LIGHTING_PRESETS;
const light = computed<any>(() => props.settings?.lightSettings || {});
const sunPosition = computed(() => {
  const raw = props.settings?.sunPosition;
  return {
    x: Number(raw?.x ?? raw?.[0] ?? 30),
    y: Number(raw?.y ?? raw?.[1] ?? 48),
    z: Number(raw?.z ?? raw?.[2] ?? 26)
  };
});

function num(v: any, fallback = 0) {
  const n = Number(v);
  return Number.isFinite(n) ? n : fallback;
}
function fmt(v: any) {
  return num(v).toFixed(2);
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

function patchSun(axis: "x" | "y" | "z", v: any) {
  emit("update", { sunPosition: { ...sunPosition.value, [axis]: Number(v) || 0 } });
}
</script>

<style src="@/styles/views/device/editor3d/LightSettingsPanel.css" scoped></style>

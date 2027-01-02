<template>
  <div class="scene-settings-panel">
    <div class="panel-head">
      <span class="panel-title">🌄 场景设置</span>
      <button type="button" class="panel-close" title="关闭" @click="emit('close')">✕</button>
    </div>
    <div class="settings-tabs">
      <button v-for="t in tabs" :key="t.key" type="button" class="settings-tab" :class="{ active: activeTab === t.key }" @click="activeTab = t.key">
        {{ t.label }}
      </button>
    </div>
    <div class="settings-body">
      <!-- 基础 / 网格 -->
      <template v-if="activeTab === 'basic' || activeTab === 'grid'">
        <div class="field-row switch-row">
          <label>显示地面网格</label>
          <a-switch size="small" :checked="settings.showGrid !== false" @update:checked="(v: boolean) => patch({ showGrid: v })" />
        </div>
        <div class="field-row">
          <label>网格尺寸</label>
          <a-input-number :value="settings.size ?? 260" :min="10" :max="2000" :step="10" style="width: 100%" @update:value="(v: any) => patch({ size: Number(v) || 260 })" />
        </div>
        <div class="field-row">
          <label>网格分割数</label>
          <a-input-number :value="settings.divisions ?? 100" :min="2" :max="400" :step="2" style="width: 100%" @update:value="(v: any) => patch({ divisions: Number(v) || 100 })" />
        </div>
        <div class="field-grid-2">
          <div class="field-row">
            <label>中心线颜色</label>
            <input type="color" class="color-input" :value="safeColor(settings.colorCenterLine, '#74d9ef')" @input="(e: any) => patch({ colorCenterLine: e.target.value })" />
          </div>
          <div class="field-row">
            <label>网格线颜色</label>
            <input type="color" class="color-input" :value="safeColor(settings.colorGrid, '#4f7e89')" @input="(e: any) => patch({ colorGrid: e.target.value })" />
          </div>
        </div>
        <div class="field-row">
          <label>网格中心线色值</label>
          <a-input :value="settings.colorCenterLine || '#74d9ef'" @update:value="(v: string) => patch({ colorCenterLine: v })" />
        </div>
        <div class="field-row">
          <label>网格线色值</label>
          <a-input :value="settings.colorGrid || '#4f7e89'" @update:value="(v: string) => patch({ colorGrid: v })" />
        </div>
      </template>

      <!-- 背景 -->
      <template v-else-if="activeTab === 'background'">
        <div class="field-row">
          <label>背景模式</label>
          <a-radio-group :value="settings.backgroundMode || 'gradient'" size="small" button-style="solid" @update:value="(v: any) => patch({ backgroundMode: v })">
            <a-radio-button value="gradient">渐变</a-radio-button>
            <a-radio-button value="solid">纯色</a-radio-button>
            <a-radio-button value="image">图片</a-radio-button>
          </a-radio-group>
        </div>
        <div class="field-grid-2">
          <div class="field-row">
            <label>背景色 1</label>
            <input type="color" class="color-input" :value="safeColor(settings.backgroundColor, '#e3eeee')" @input="(e: any) => patch({ backgroundColor: e.target.value })" />
          </div>
          <div class="field-row">
            <label>背景色 2</label>
            <input type="color" class="color-input" :value="safeColor(settings.backgroundColor2, '#c7d2ce')" @input="(e: any) => patch({ backgroundColor2: e.target.value })" />
          </div>
        </div>
        <div class="field-row">
          <label>背景色 1 色值</label>
          <a-input :value="settings.backgroundColor || ''" @update:value="(v: string) => patch({ backgroundColor: v })" />
        </div>
        <div class="field-row">
          <label>背景色 2 色值</label>
          <a-input :value="settings.backgroundColor2 || ''" @update:value="(v: string) => patch({ backgroundColor2: v })" />
        </div>
        <template v-if="settings.backgroundMode === 'image'">
          <div class="field-row">
            <label>背景图片地址</label>
            <a-input :value="settings.backgroundImage || ''" placeholder="https://... 或上传" @update:value="(v: string) => patch({ backgroundImage: v })" />
          </div>
          <div class="field-row">
            <label>上传背景图片</label>
            <input type="file" accept="image/*" @change="(e: any) => onUploadImage(e, 'backgroundImage')" />
          </div>
        </template>
      </template>

      <!-- 环境 -->
      <template v-else-if="activeTab === 'environment'">
        <div class="field-row">
          <label>场景环境预设</label>
          <a-select :value="settings.sceneEnvironmentPreset || 'clearSky'" style="width: 100%" @update:value="(v: any) => patch({ sceneEnvironmentPreset: v })">
            <a-select-option value="clearSky">晴空 clearSky</a-select-option>
            <a-select-option value="day">白天 day</a-select-option>
            <a-select-option value="sunset">日落 sunset</a-select-option>
            <a-select-option value="night">夜晚 night</a-select-option>
            <a-select-option value="overcast">阴天 overcast</a-select-option>
            <a-select-option value="studio">影棚 studio</a-select-option>
          </a-select>
        </div>
        <div class="field-row">
          <label>天空氛围预设</label>
          <a-select :value="settings.environmentPreset || 'sky'" style="width: 100%" @update:value="(v: any) => emit('apply-env', v)">
            <a-select-option v-for="p in environmentOptions" :key="p.value" :value="p.value">{{ p.label }}</a-select-option>
          </a-select>
        </div>
        <div class="field-row switch-row">
          <label>启用天空盒</label>
          <a-switch size="small" :checked="settings.skyboxEnabled !== false" @update:checked="(v: boolean) => patch({ skyboxEnabled: v })" />
        </div>
        <template v-if="settings.skyboxEnabled !== false">
          <div class="field-row">
            <label>天空盒预设</label>
            <a-select :value="settings.skyboxPreset || 'blueSky'" style="width: 100%" @update:value="(v: any) => patch({ skyboxPreset: v })">
              <a-select-option v-for="p in skyboxPresets" :key="p.value" :value="p.value">{{ p.label }}</a-select-option>
            </a-select>
          </div>
          <div v-if="settings.skyboxPreset === 'customImage'" class="field-row">
            <label>天空盒图片</label>
            <a-input :value="settings.skyboxImage || ''" placeholder="图片 URL" @update:value="(v: string) => patch({ skyboxImage: v })" />
            <input type="file" accept="image/*" @change="(e: any) => onUploadImage(e, 'skyboxImage')" />
          </div>
          <div v-if="settings.skyboxPreset === 'customHdri'" class="field-row">
            <label>HDRI 地址</label>
            <a-input :value="settings.skyboxHdri || ''" placeholder="HDRI URL" @update:value="(v: string) => patch({ skyboxHdri: v })" />
          </div>
        </template>
      </template>

      <!-- 地面 / 地形 -->
      <template v-else-if="activeTab === 'ground'">
        <div class="field-row switch-row">
          <label>启用地面 / 地形</label>
          <a-switch size="small" :checked="settings.groundEnabled !== false" @update:checked="(v: boolean) => patch({ groundEnabled: v })" />
        </div>
        <template v-if="settings.groundEnabled !== false">
          <div class="field-row">
            <label>地面样式</label>
            <a-select :value="settings.groundStyle || 'slate'" style="width: 100%" @update:value="(v: any) => patch({ groundStyle: v })">
              <a-select-option v-for="g in groundStyles" :key="g.value" :value="g.value">
                <span class="swatch-dot" :style="{ background: g.color }"></span>{{ g.label }}
              </a-select-option>
            </a-select>
          </div>
          <template v-if="settings.groundStyle === 'tunnelSection'">
            <div class="field-row">
              <label>隧道长度</label>
              <a-input-number :value="settings.sectionLength ?? 220" :min="10" style="width: 100%" @update:value="(v: any) => patch({ sectionLength: Number(v) || 10 })" />
            </div>
            <div class="field-row">
              <label>隧道半径</label>
              <a-input-number :value="settings.tunnelRadius ?? 18" :min="1" style="width: 100%" @update:value="(v: any) => patch({ tunnelRadius: Number(v) || 1 })" />
            </div>
          </template>
          <template v-if="settings.groundStyle === 'geologySection'">
            <div class="field-row">
              <label>剖面长度</label>
              <a-input-number :value="settings.sectionLength ?? 220" :min="1" style="width: 100%" @update:value="(v: any) => patch({ sectionLength: Number(v) || 1 })" />
            </div>
            <div class="field-row">
              <label>剖面宽度</label>
              <a-input-number :value="settings.sectionWidth ?? 36" :min="1" style="width: 100%" @update:value="(v: any) => patch({ sectionWidth: Number(v) || 1 })" />
            </div>
            <div class="field-row">
              <label>剖面高度</label>
              <a-input-number :value="settings.sectionHeight ?? 18" :min="1" style="width: 100%" @update:value="(v: any) => patch({ sectionHeight: Number(v) || 1 })" />
            </div>
          </template>
        </template>
      </template>

      <!-- 渲染 / 后期 -->
      <template v-else-if="activeTab === 'lighting'">
        <div class="field-row">
          <label>光照预设</label>
          <a-select :value="settings.lightingPreset || 'day'" style="width: 100%" @update:value="(v: any) => patch({ lightingPreset: v })">
            <a-select-option v-for="p in lightingPresets" :key="p.value" :value="p.value">{{ p.label }}</a-select-option>
          </a-select>
        </div>
        <div class="field-row">
          <label>地面反射</label>
          <a-select :value="settings.floorReflection || 'none'" style="width: 100%" @update:value="(v: any) => patch({ floorReflection: v })">
            <a-select-option v-for="r in floorReflections" :key="r.value" :value="r.value">{{ r.label }}</a-select-option>
          </a-select>
        </div>
        <div class="field-row switch-row">
          <label>增强景深（对比度）</label>
          <a-switch size="small" :checked="settings.enhanceDepth !== false" @update:checked="(v: boolean) => patch({ enhanceDepth: v })" />
        </div>
        <div class="field-row switch-row">
          <label>模型优化</label>
          <a-switch size="small" :checked="!!settings.modelOptimize" @update:checked="(v: boolean) => patch({ modelOptimize: v })" />
        </div>
        <div class="field-row">
          <label>灯光设置</label>
          <a-button size="small" data-target="lightSettings" @click="emit('open-light')">打开灯光设置</a-button>
        </div>
        <div class="field-row switch-row">
          <label>启用雾效</label>
          <a-switch size="small" :checked="!!extras.fogEnabled" @update:checked="(v: boolean) => emit('update-extras', { fogEnabled: v })" />
        </div>
        <template v-if="extras.fogEnabled">
          <div class="field-row">
            <label>雾颜色</label>
            <input type="color" class="color-input" :value="safeColor(extras.fogColor, '#d8e4f0')" @input="(e: any) => emit('update-extras', { fogColor: e.target.value })" />
          </div>
        </template>
      </template>

      <!-- 相机 -->
      <template v-else-if="activeTab === 'camera'">
        <div class="field-row">
          <label>相机视野 FOV</label>
          <div class="slider-row">
            <a-slider :value="settings.cameraFov ?? 45" :min="15" :max="100" :step="1" style="flex: 1" @update:value="(v: number) => patch({ cameraFov: v })" />
            <span class="slider-val">{{ settings.cameraFov ?? 45 }}°</span>
          </div>
        </div>
        <div class="field-row">
          <label>近裁剪面</label>
          <a-input-number :value="settings.cameraNear ?? 0.05" :min="0.001" :step="0.05" style="width: 100%" @update:value="(v: any) => patch({ cameraNear: Number(v) || 0.05 })" />
        </div>
        <div class="field-row">
          <label>远裁剪面</label>
          <a-input-number :value="settings.cameraFar ?? 8000" :min="100" :step="100" style="width: 100%" @update:value="(v: any) => patch({ cameraFar: Number(v) || 8000 })" />
        </div>
        <div class="hint-box">视角的新增、切换与保存请打开顶部「高级」工作台。</div>
      </template>
    </div>
    <div class="panel-footer">
      <a-button size="small" @click="emit('reset')">恢复默认场景</a-button>
      <a-button size="small" type="primary" @click="emit('close')">完成</a-button>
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
const tabs = [
  { key: "basic", label: "基础" },
  { key: "grid", label: "网格" },
  { key: "background", label: "背景" },
  { key: "environment", label: "环境" },
  { key: "ground", label: "地面" },
  { key: "lighting", label: "灯光" },
  { key: "camera", label: "相机" }
];

const environmentOptions = ENVIRONMENT_PRESET_OPTIONS;
const skyboxPresets = SKYBOX_PRESETS;
const groundStyles = GROUND_STYLES;
const lightingPresets = LIGHTING_PRESETS;
const floorReflections = FLOOR_REFLECTIONS;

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

function onUploadImage(event: Event, key: string) {
  const input = event.target as HTMLInputElement;
  const file = input.files?.[0];
  if (!file) return;
  if (file.size > 8 * 1024 * 1024) {
    input.value = "";
    return;
  }
  const reader = new FileReader();
  reader.onload = () => patch({ [key]: String(reader.result || "") });
  reader.readAsDataURL(file);
  input.value = "";
}
</script>

<style src="@/styles/views/device/editor3d/SceneSettingsPanel.css" scoped></style>

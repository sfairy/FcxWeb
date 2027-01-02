<template>
  <div v-if="item" class="props-form material-props-form">
    <div class="tab-section material-section">
      <form class="material-form ant-form ant-form-horizontal" size="small">
        <div class="ant-row ant-form-item">
          <div class="ant-col ant-col-5 ant-form-item-label">
            <label title="材质库">材质库</label>
          </div>
          <div class="ant-col ant-col-18 ant-form-item-control-wrapper">
            <div class="ant-form-item-control">
              <span class="ant-form-item-children">
                <div class="material-library-entry">
                  <a-button type="primary" size="small" ghost @click="showLibrary = true">打开材质库</a-button>
                  <a-button size="small" @click="restoreMaterial">恢复原始</a-button>
                </div>
              </span>
            </div>
          </div>
        </div>

        <div class="ant-row ant-form-item">
          <div class="ant-col ant-col-5 ant-form-item-label">
            <label title="颜色">颜色</label>
          </div>
          <div class="ant-col ant-col-18 ant-form-item-control-wrapper">
            <div class="ant-form-item-control">
              <span class="ant-form-item-children">
                <div class="color-row">
                  <input type="color" class="cip" :value="safeColor(item.color)" @input="(e: any) => onColorChange(e.target.value)" />
                  <div class="color-input-wrap">
                    <input type="text" class="ant-input" :value="item.color || ''" @input="(e: any) => onColorChange(e.target.value)" />
                    <button type="button" title="清除" class="clear-btn" @click="onColorChange('#4a90d9')"><i class="fas fa-times"></i></button>
                  </div>
                </div>
              </span>
            </div>
          </div>
        </div>

        <div class="ant-row ant-form-item">
          <div class="ant-col ant-col-5 ant-form-item-label">
            <label title="透明度">透明度</label>
          </div>
          <div class="ant-col ant-col-18 ant-form-item-control-wrapper">
            <div class="ant-form-item-control">
              <span class="ant-form-item-children">
                <a-slider :value="num(item.opacity ?? 1)" :min="0" :max="1" :step="0.01" style="width: 100%" @update:value="(v: number) => emit('update', { opacity: v, materialOverridden: true })" />
              </span>
            </div>
          </div>
        </div>

        <div class="ant-row ant-form-item">
          <div class="ant-col ant-col-5 ant-form-item-label">
            <label title="金属度">金属度</label>
          </div>
          <div class="ant-col ant-col-18 ant-form-item-control-wrapper">
            <div class="ant-form-item-control">
              <span class="ant-form-item-children">
                <a-slider :value="num(item.metalness ?? 0.6)" :min="0" :max="1" :step="0.01" style="width: 100%" @update:value="(v: number) => emit('update', { metalness: v, materialOverridden: true })" />
              </span>
            </div>
          </div>
        </div>

        <div class="ant-row ant-form-item">
          <div class="ant-col ant-col-5 ant-form-item-label">
            <label title="粗糙度">粗糙度</label>
          </div>
          <div class="ant-col ant-col-18 ant-form-item-control-wrapper">
            <div class="ant-form-item-control">
              <span class="ant-form-item-children">
                <a-slider :value="num(item.roughness ?? 0.3)" :min="0" :max="1" :step="0.01" style="width: 100%" @update:value="(v: number) => emit('update', { roughness: v, materialOverridden: true })" />
              </span>
            </div>
          </div>
        </div>

        <div class="ant-row ant-form-item">
          <div class="ant-col ant-col-5 ant-form-item-label">
            <label title="自发光">自发光</label>
          </div>
          <div class="ant-col ant-col-18 ant-form-item-control-wrapper">
            <div class="ant-form-item-control">
              <span class="ant-form-item-children">
                <div class="color-row">
                  <input type="color" class="cip" :value="safeColor(item.emissive, '#000000')" @input="(e: any) => emit('update', { emissive: e.target.value, materialOverridden: true })" />
                  <div class="color-input-wrap">
                    <input type="text" class="ant-input" :value="item.emissive || '#000000'" @input="(e: any) => emit('update', { emissive: e.target.value, materialOverridden: true })" />
                    <button type="button" title="清除" class="clear-btn" @click="emit('update', { emissive: '#000000', materialOverridden: true })"><i class="fas fa-times"></i></button>
                  </div>
                </div>
              </span>
            </div>
          </div>
        </div>

        <div class="ant-row ant-form-item">
          <div class="ant-col ant-col-5 ant-form-item-label">
            <label title="线框">线框</label>
          </div>
          <div class="ant-col ant-col-18 ant-form-item-control-wrapper">
            <div class="ant-form-item-control">
              <span class="ant-form-item-children">
                <a-switch size="small" :checked="!!item.wireframe" @update:checked="(v: boolean) => emit('update', { wireframe: v })" />
              </span>
            </div>
          </div>
        </div>

        <div class="ant-row ant-form-item">
          <div class="ant-col ant-col-5 ant-form-item-label">
            <label title="显示阴影">显示阴影</label>
          </div>
          <div class="ant-col ant-col-18 ant-form-item-control-wrapper">
            <div class="ant-form-item-control">
              <span class="ant-form-item-children">
                <a-switch size="small" :checked="item.showShadow !== false" @update:checked="(v: boolean) => emit('update', { showShadow: v })" />
              </span>
            </div>
          </div>
        </div>

        <div role="separator" class="ant-divider ant-divider-horizontal" style="margin: 4px 0 6px"></div>

        <div class="ant-row ant-form-item">
          <div class="ant-col ant-col-5 ant-form-item-label">
            <label title="贴图">贴图</label>
          </div>
          <div class="ant-col ant-col-18 ant-form-item-control-wrapper">
            <div class="ant-form-item-control">
              <span class="ant-form-item-children">
                <div class="texture-row">
                  <div class="texture-preview" title="点击选择贴图" @click="openTexturePicker">
                    <img v-if="item.textureData" :src="item.textureData" alt="texture" />
                    <i v-else class="fas fa-image" style="font-size: 24px; color: #ccc"></i>
                  </div>
                  <div class="texture-actions">
                    <a-button size="small" @click="openTexturePicker">
                      <i class="anticon anticon-picture"><PictureOutlined /></i>
                      <span>选择图片</span>
                    </a-button>
                    <a-button v-if="item.textureData" size="small" danger type="text" @click="emit('update', { textureData: '' })">清除</a-button>
                  </div>
                </div>
              </span>
            </div>
          </div>
        </div>
      </form>
    </div>

    <input ref="textureInput" type="file" accept="image/*" style="display: none" @change="(e: any) => onUploadTexture('textureData', e)" />

    <a-modal v-model:open="showLibrary" title="材质库" :destroy-on-close="true" width="560px" @ok="showLibrary = false">
      <div class="material-library-modal">
        <div class="library-section-title">材质预设</div>
        <div class="preset-grid">
          <button
            v-for="p in presets"
            :key="p.id"
            type="button"
            class="preset-card"
            :class="{ active: item.materialPresetId === p.id }"
            :title="p.label"
            @click="applyPreset(p.id)"
          >
            <span class="preset-swatch" :style="{ background: p.color }"></span>
            <span class="preset-label">{{ p.label }}</span>
          </button>
        </div>

        <div class="library-section-title">我的材质库</div>
        <div v-if="!library.length" class="muted-tip">暂无自定义材质，可保存当前材质参数以便复用。</div>
        <div v-else class="library-list">
          <div v-for="m in library" :key="m.id" class="library-item">
            <span class="preset-swatch" :style="{ background: m.color, opacity: m.opacity ?? 1 }"></span>
            <span class="library-name">{{ m.name }}</span>
            <a-button size="small" type="link" @click="applyLibrary(m)">应用</a-button>
            <a-button size="small" type="link" danger @click="removeLibrary(m.id)">删除</a-button>
          </div>
        </div>

        <div class="library-save-row">
          <a-input v-model:value="saveName" size="small" placeholder="材质名称" style="flex: 1" />
          <a-button size="small" type="primary" @click="saveToLibrary">保存当前材质</a-button>
        </div>
      </div>
    </a-modal>
  </div>
  <div v-else class="props-empty">请选择一个对象</div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { PictureOutlined } from "@ant-design/icons-vue";
import { listMaterialPresets, restoreOriginalMaterial, type MaterialPresetItem } from "../scene/materials";

defineOptions({ name: "Editor3DMaterialPropertiesTab" });

interface LibraryItem {
  id: string;
  name: string;
  color: string;
  opacity: number;
  metalness: number;
  roughness: number;
  emissive: string;
  emissiveIntensity?: number;
}

const LIBRARY_KEY = "fcxweb.3d.materialLibrary";

const props = defineProps<{ item: any }>();
const emit = defineEmits<{ (e: "update", patch: Record<string, any>): void }>();

const presets = ref<MaterialPresetItem[]>(listMaterialPresets());
const library = ref<LibraryItem[]>(loadLibrary());
const showLibrary = ref(false);
const saveName = ref("");
const textureInput = ref<HTMLInputElement | null>(null);

function loadLibrary(): LibraryItem[] {
  try {
    const raw = localStorage.getItem(LIBRARY_KEY);
    const list = raw ? JSON.parse(raw) : [];
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

function persistLibrary() {
  try {
    localStorage.setItem(LIBRARY_KEY, JSON.stringify(library.value));
  } catch {
    /* ignore */
  }
}

function safeColor(color: any, fallback = "#4a90d9") {
  const v = String(color || "");
  if (/^#[0-9a-fA-F]{6}$/.test(v)) return v;
  if (/^#[0-9a-fA-F]{8}$/.test(v)) return `#${v.slice(1, 7)}`;
  if (/^#[0-9a-fA-F]{3}$/.test(v)) return `#${v[1]}${v[1]}${v[2]}${v[2]}${v[3]}${v[3]}`;
  return fallback;
}

function num(v: any, fallback = 0) {
  const n = Number(v);
  return Number.isFinite(n) ? n : fallback;
}

function onColorChange(color: string) {
  emit("update", { color, materialOverridden: true });
}

function applyPreset(id: string) {
  const p = presets.value.find((x) => x.id === id);
  if (!p) return;
  emit("update", {
    color: p.color,
    opacity: p.opacity ?? 1,
    metalness: p.metalness ?? 0.6,
    roughness: p.roughness ?? 0.3,
    emissive: p.emissive ?? "#000000",
    materialPresetId: id,
    materialOverridden: true
  });
  showLibrary.value = false;
}

function restoreMaterial() {
  const next = restoreOriginalMaterial({ ...(props.item || {}) });
  emit("update", {
    materialOverridden: next.materialOverridden,
    materialPresetId: next.materialPresetId,
    textureData: next.textureData,
    normalMapData: next.normalMapData,
    roughnessMapData: next.roughnessMapData,
    aoMapData: next.aoMapData,
    displacementMapData: next.displacementMapData,
    metalnessMapData: next.metalnessMapData,
    color: "#4a90d9",
    opacity: 1,
    metalness: 0.6,
    roughness: 0.3,
    emissive: "#000000"
  });
}

function saveToLibrary() {
  const name = saveName.value.trim() || `材质-${library.value.length + 1}`;
  const item = props.item || {};
  library.value = [
    ...library.value,
    {
      id: `mat_${Date.now().toString(36)}`,
      name,
      color: safeColor(item.color),
      opacity: num(item.opacity ?? 1),
      metalness: num(item.metalness ?? 0.6),
      roughness: num(item.roughness ?? 0.3),
      emissive: safeColor(item.emissive, "#000000"),
      emissiveIntensity: num(item.emissiveIntensity ?? 1)
    }
  ];
  persistLibrary();
  saveName.value = "";
}

function applyLibrary(m: LibraryItem) {
  emit("update", {
    color: m.color,
    opacity: m.opacity,
    metalness: m.metalness,
    roughness: m.roughness,
    emissive: m.emissive,
    emissiveIntensity: m.emissiveIntensity ?? 1,
    materialOverridden: true
  });
  showLibrary.value = false;
}

function removeLibrary(id: string) {
  library.value = library.value.filter((m) => m.id !== id);
  persistLibrary();
}

function openTexturePicker() {
  textureInput.value?.click();
}

function onUploadTexture(key: string, event: Event) {
  const input = event.target as HTMLInputElement;
  const file = input.files?.[0];
  if (!file) return;
  if (file.size > 6 * 1024 * 1024) {
    input.value = "";
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    emit("update", { [key]: String(reader.result || ""), materialOverridden: true });
  };
  reader.readAsDataURL(file);
  input.value = "";
}
</script>

<style src="@/styles/views/device/editor3d/tabs/MaterialPropertiesTab.css" scoped></style>

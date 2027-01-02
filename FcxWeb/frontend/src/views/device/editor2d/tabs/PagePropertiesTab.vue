<template>
  <div v-if="page" class="ism-properties-section page-attr-tab">
    <div class="prop-group-title">{{ $t('editor.auto.pageProperties') }}</div>
    <div class="prop-row">
      <label>{{ $t('editor.auto.pageName') }}</label>
      <a-input :value="page.name" size="small" @change="(e: any) => setPageName(e.target.value)" />
    </div>
    <div class="prop-row">
      <label>PageBackColor</label>
      <div class="prop-color-row">
        <input type="color" :value="validColor(layer.backColor)" @input="(e: any) => { layer.backColor = e.target.value; emit('change'); }" />
        <a-input v-model:value="layer.backColor" size="small" @change="emit('change')" />
      </div>
    </div>
    <div class="prop-row">
      <label>PageBackImage</label>
      <a-input v-model:value="layer.backgroundImage" size="small" :placeholder="$t('editor.auto.backgroundImageUrl')" @change="emit('change')" />
      <a-button size="small" style="margin-top: 4px" @click="emit('open-gallery', 'page')">{{ $t('editor.auto.selectFromSystemGallery') }}</a-button>
    </div>
    <div class="prop-row">
      <label>PageResolution</label>
      <a-select :value="resolutionValue" size="small" @change="onResolutionChange">
        <a-select-option v-for="r in resolutions" :key="r" :value="r">{{ r }}</a-select-option>
        <a-select-option value="Custom">{{ $t('editor.auto.customOption') }}</a-select-option>
      </a-select>
    </div>
    <div class="prop-grid-2">
      <div class="prop-row"><label>{{ $t('editor.auto.pageWidth') }}</label><a-input-number v-model:value="layer.width" size="small" :min="300" :max="7680" @change="emit('change')" /></div>
      <div class="prop-row"><label>{{ $t('editor.auto.pageHeight') }}</label><a-input-number v-model:value="layer.height" size="small" :min="300" :max="4320" @change="emit('change')" /></div>
    </div>
    <div class="prop-row prop-row-inline"><label>AutoSize</label><a-switch v-model:checked="layer.autoSize" size="small" @change="emit('change')" /></div>
    <div class="prop-row prop-row-inline"><label>Padding</label><a-switch v-model:checked="layer.Padding" size="small" @change="emit('change')" /></div>
    <div class="prop-row prop-row-inline"><label>ComponentAnimate</label><a-switch v-model:checked="layer.ComponentAnimate" size="small" @change="emit('change')" /></div>
    <div class="prop-row prop-row-inline"><label>virtuallyKey</label><a-switch v-model:checked="layer.virtuallyKey" size="small" @change="emit('change')" /></div>
    <div class="prop-group-title">{{ $t('editor.auto.pageInformation') }}</div>
    <div class="prop-info-box">
      <div>PageId：{{ page.id }}</div>
      <div>PageType：{{ page.pageType ?? layer.PageType ?? 1 }}</div>
      <div>IsLogin：{{ page.isLogin ? 1 : 0 }}</div>
      <div>isHome：{{ page.isHome ? 1 : 0 }}</div>
      <div>{{ $t('editor.auto.componentCountLabel') }}{{ (page.cells || []).length }}</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { EDITOR_REFERENCE } from "@/views/device/editor/shared/componentRegistry";

defineOptions({ name: "PagePropertiesTab" });

const props = defineProps<{ page: any }>();
const emit = defineEmits<{ (e: "change"): void; (e: "open-gallery", dir: string): void }>();

const resolutions: string[] = EDITOR_REFERENCE?.editor2d?.pageResolutions || [
  "1024x768", "1366x768", "1280x800", "1440x900", "1600x900", "1920x1080", "Custom"
];

const layer = computed<any>(() => props.page?.layer || {});

const resolutionValue = computed(() => {
  const key = `${layer.value.width}x${layer.value.height}`;
  return resolutions.includes(key) ? key : "Custom";
});

function validColor(v: any) {
  return /^#[0-9a-fA-F]{6}$/.test(String(v || "")) ? String(v) : "#ffffff";
}

function setPageName(v: string) {
  props.page.name = v;
  if (props.page.layer) props.page.layer.PageName = v;
  emit("change");
}

function onResolutionChange(v: string) {
  if (v === "Custom") return;
  const [w, h] = v.split("x").map(Number);
  if (w && h) {
    layer.value.width = w;
    layer.value.height = h;
    layer.value.PageResolution = v;
    emit("change");
  }
}
</script>

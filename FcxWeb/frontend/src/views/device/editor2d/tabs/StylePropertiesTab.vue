<template>
  <div v-if="detail" class="ism-properties-section style-tab">
    <div class="prop-group-title">{{ $t('editor.auto.41654e0268') }}</div>
    <div class="prop-row">
      <label>{{ $t('editor.auto.10d7307858') }}</label>
      <a-input v-model:value="detail.name" size="small" @change="emit('change')" />
    </div>
    <div class="prop-row prop-row-inline">
      <label>{{ $t('editor.auto.fcafc66aea') }}</label>
      <a-switch :checked="Number(style.visible) !== 0" size="small" @change="(v: any) => setVisible(v)" />
      <label class="prop-inline-label">{{ $t('editor.auto.0b707d6dcc') }}</label>
      <a-switch :checked="!!cell?.data?.locked" size="small" @change="(v: any) => setLocked(v)" />
    </div>
    <div class="prop-grid-2">
      <div class="prop-row"><label>X</label><a-input-number v-model:value="style.position.x" size="small" @change="emit('change')" /></div>
      <div class="prop-row"><label>Y</label><a-input-number v-model:value="style.position.y" size="small" @change="emit('change')" /></div>
      <div class="prop-row"><label>{{ $t('editor.auto.6395f44b73') }}</label><a-input-number v-model:value="style.position.w" :min="1" size="small" @change="emit('change')" /></div>
      <div class="prop-row"><label>{{ $t('editor.auto.b096b3f5ac') }}</label><a-input-number v-model:value="style.position.h" :min="1" size="small" @change="emit('change')" /></div>
    </div>

    <div class="prop-group-title">{{ $t('editor.auto.82e9781396') }}</div>
    <div class="prop-row"><label>{{ $t('editor.auto.b4efb6cdcf') }}</label><a-slider :value="Number(style.opacity ?? 1)" :min="0" :max="1" :step="0.05" @change="(v: any) => { style.opacity = Number(v); emit('change'); }" /></div>
    <div class="prop-grid-2">
      <div class="prop-row"><label>{{ $t('editor.auto.0154fbf6cf') }}</label><a-input-number v-model:value="style.zIndex" size="small" @change="emit('change')" /></div>
      <div class="prop-row"><label>{{ $t('editor.auto.cb165f5ca1') }}</label><a-input-number v-model:value="style.transform" size="small" :step="1" @change="emit('change')" /></div>
    </div>
    <div class="prop-row">
      <label>{{ $t('editor.auto.498e30003d') }}</label>
      <div class="prop-color-row">
        <input type="color" :value="validColor(style.backColor)" @input="(e: any) => { style.backColor = e.target.value; emit('change'); }" />
        <a-input v-model:value="style.backColor" size="small" @change="emit('change')" />
        <a-button size="small" @click="style.backColor = 'transparent'; emit('change')">{{ $t('editor.auto.b1a302e2c2') }}</a-button>
      </div>
    </div>
    <div class="prop-row">
      <label>{{ $t('editor.auto.fabf2342e4') }}</label>
      <div class="prop-color-row">
        <input type="color" :value="validColor(style.foreColor)" @input="(e: any) => { style.foreColor = e.target.value; emit('change'); }" />
        <a-input v-model:value="style.foreColor" size="small" @change="emit('change')" />
      </div>
    </div>
    <div class="prop-row">
      <label>{{ $t('editor.auto.26f728406a') }}</label>
      <div class="prop-border-grid">
        <a-input-number v-model:value="style.borderWidth" size="small" :min="0" :max="30" @change="emit('change')" />
        <a-select v-model:value="style.borderStyle" size="small" @change="emit('change')">
          <a-select-option value="solid">{{ $t('editor.auto.16e1976944') }}</a-select-option>
          <a-select-option value="dashed">{{ $t('editor.auto.60576def5e') }}</a-select-option>
          <a-select-option value="dotted">{{ $t('editor.auto.e97b28b9c4') }}</a-select-option>
        </a-select>
        <a-input v-model:value="style.borderColor" size="small" @change="emit('change')" />
      </div>
    </div>
    <div class="prop-row">
      <label>BorderEdges</label>
      <div class="prop-edge-grid">
        <a-checkbox
          v-for="(edge, idx) in normalizeEdges(style.BorderEdges)"
          :key="idx"
          :checked="!!edge"
          @change="(e: any) => { style.BorderEdges = normalizeEdges(style.BorderEdges).map((v, i) => i === idx ? (e.target.checked ? 1 : 0) : v); emit('change'); }"
        />
      </div>
    </div>
    <div class="prop-grid-2">
      <div class="prop-row"><label>{{ $t('editor.auto.9978b8a700') }}</label><a-input-number v-model:value="style.radius" size="small" :min="0" @change="emit('change')" /></div>
      <div class="prop-row"><label>{{ $t('editor.auto.2db492304a') }}</label><a-input-number v-model:value="style.lineWidth" size="small" :min="0" @change="emit('change')" /></div>
      <div class="prop-row"><label>{{ $t('editor.auto.8f7c4fca59') }}</label><a-input-number v-model:value="style.setLineDash" size="small" :min="0" @change="emit('change')" /></div>
    </div>

    <div class="prop-group-title">{{ $t('editor.auto.f1926e9b33') }}</div>
    <div class="prop-row">
      <label>{{ $t('editor.auto.1ed3344f35') }}</label>
      <a-textarea v-model:value="style.text" size="small" :rows="2" @change="emit('change')" />
    </div>
    <div class="prop-row">
      <label>{{ $t('editor.auto.72582dc34e') }}</label>
      <a-input v-model:value="style.imageURL" size="small" :placeholder="$t('editor.auto.0db3019573')" @change="emit('change')" />
    </div>
    <div class="prop-grid-2">
      <div class="prop-row">
        <label>{{ $t('editor.auto.6ff4e8934c') }}</label>
        <a-select v-model:value="style.textAlign" size="small" @change="emit('change')">
          <a-select-option value="left">{{ $t('editor.auto.413f8db65f') }}</a-select-option>
          <a-select-option value="center">{{ $t('editor.auto.5009324782') }}</a-select-option>
          <a-select-option value="right">{{ $t('editor.auto.70fe40dec2') }}</a-select-option>
        </a-select>
      </div>
      <div class="prop-row">
        <label>{{ $t('editor.auto.b50d4d8352') }}</label>
        <a-select v-model:value="style.fontFamily" size="small" show-search @change="emit('change')">
          <a-select-option v-for="f in fonts" :key="f" :value="f">{{ f }}</a-select-option>
        </a-select>
      </div>
      <div class="prop-row"><label>{{ $t('editor.auto.576ccdb1f1') }}</label><a-input-number v-model:value="style.fontSize" size="small" :min="8" @change="emit('change')" /></div>
      <div class="prop-row"><label>{{ $t('editor.auto.b361526fa3') }}</label><a-input-number v-model:value="style.fontWeight" size="small" :min="100" :max="900" :step="100" @change="emit('change')" /></div>
      <div class="prop-row"><label>{{ $t('editor.auto.c86f1b361f') }}</label><a-input-number v-model:value="style.letterSpacing" size="small" @change="emit('change')" /></div>
      <div class="prop-row prop-row-inline">
        <label>{{ $t('editor.auto.af5a2c8bff') }}</label>
        <a-switch :checked="!!style.italic" size="small" @change="(v: any) => { style.italic = v ? 1 : 0; emit('change'); }" />
      </div>
    </div>

    <template v-if="diyFields.length">
      <div class="prop-group-title">{{ $t('editor.auto.f31c2795a3') }}</div>
      <template v-for="(field, idx) in diyFields" :key="`${field.key}-${idx}`">
        <template v-if="showField(field)">
          <div v-if="Number(field.type) === 15" class="diy-section-title">{{ field.key || field.name }}</div>
          <div v-else class="prop-row">
            <label :title="field.name || field.key">{{ field.key || field.name }}</label>
            <template v-if="[1].includes(Number(field.type))">
              <a-input-number v-model:value="field.value" size="small" :min="field.min" :max="field.max" :step="field.step || 1" @change="emit('change')" />
            </template>
            <template v-else-if="[7].includes(Number(field.type))">
              <a-input-number v-model:value="field.value" size="small" :min="field.min" :max="field.max" :step="field.step || 0.1" @change="emit('change')" />
            </template>
            <template v-else-if="Number(field.type) === 2">
              <div class="prop-color-row">
                <input type="color" :value="validColor(field.value)" @input="(e: any) => { field.value = e.target.value; emit('change'); }" />
                <a-input v-model:value="field.value" size="small" @change="emit('change')" />
              </div>
            </template>
            <template v-else-if="Number(field.type) === 3">
              <a-select v-model:value="field.value" size="small" show-search @change="emit('change')">
                <a-select-option v-for="f in fonts" :key="f" :value="f">{{ f }}</a-select-option>
              </a-select>
            </template>
            <template v-else-if="Number(field.type) === 6">
              <a-select v-model:value="field.value" size="small" @change="emit('change')">
                <a-select-option v-for="opt in field.enumList || []" :key="String(opt.value)" :value="opt.value">
                  {{ opt.label || opt.text || opt.option || opt.value }}
                </a-select-option>
              </a-select>
            </template>
            <template v-else-if="Number(field.type) === 13">
              <a-select v-model:value="field.value" size="small" @change="emit('change')">
                <a-select-option value="">{{ $t('editor.auto.0e1bd26baf') }}</a-select-option>
                <a-select-option v-for="p in pages" :key="p.id" :value="p.id">{{ p.name }}</a-select-option>
              </a-select>
            </template>
            <template v-else-if="[9, 11, 14, 30].includes(Number(field.type))">
              <a-textarea v-model:value="field.value" size="small" :rows="3" @change="emit('change')" />
            </template>
            <template v-else-if="[31, 32].includes(Number(field.type))">
              <a-select v-model:value="field.value" size="small" show-search @change="emit('change')">
                <a-select-option value="">{{ $t('editor.auto.382f4b5559') }}</a-select-option>
                <a-select-option v-for="item in fieldOptions(field)" :key="item.value" :value="item.value">{{ item.label }}</a-select-option>
              </a-select>
            </template>
            <template v-else>
              <a-input v-model:value="field.value" size="small" @change="emit('change')" />
            </template>
          </div>
        </template>
      </template>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { FONTS_2D, EDITOR_REFERENCE } from "@/views/device/editor/shared/componentRegistry";

defineOptions({ name: "StylePropertiesTab" });

const props = withDefaults(
  defineProps<{
    detail: any;
    cell?: any;
    pages?: any[];
    scripts?: any[];
    sqlReports?: any[];
  }>(),
  { cell: null, pages: () => [], scripts: () => [], sqlReports: () => [] }
);

const emit = defineEmits<{
  (e: "change"): void;
}>();

const style = computed<any>(() => props.detail?.style || {});
const fonts = FONTS_2D.length ? FONTS_2D : ["Microsoft YaHei", "Arial", "SimHei"];
const diyFields = computed<any[]>(() => (Array.isArray(style.value.diy) ? style.value.diy : []));
const diyTypeMap: Record<number, string> = {};
for (const t of EDITOR_REFERENCE?.editor2d?.diyTypes || []) {
  if (typeof t === "number") diyTypeMap[t] = String(t);
}

function validColor(v: any) {
  const s = String(v || "");
  return /^#[0-9a-fA-F]{6}$/.test(s) ? s : "#ffffff";
}

function normalizeEdges(raw: any): number[] {
  const arr = Array.isArray(raw) ? raw : [1, 1, 1, 1];
  return [0, 1, 2, 3].map((i) => (arr[i] === undefined ? 1 : Number(arr[i]) ? 1 : 0));
}

function setVisible(v: boolean) {
  style.value.visible = v ? 1 : 0;
  emit("change");
}

function setLocked(v: boolean) {
  if (props.cell?.data) props.cell.data.locked = Boolean(v);
  emit("change");
}

function showField(field: any) {
  const cond = field?.showWhen;
  if (!cond) return true;
  const source = cond.key ? diyFields.value.find((f) => f.key === cond.key) : null;
  const value = cond.field && style.value[cond.field] !== undefined ? style.value[cond.field] : source?.value;
  if (Array.isArray(cond.values)) return cond.values.map(String).includes(String(value));
  if (cond.value !== undefined) return String(value) === String(cond.value);
  return true;
}

function fieldOptions(field: any) {
  if (Number(field.type) === 31) {
    return props.scripts.map((s: any) => ({ value: s.id || s.ScriptID || s.name, label: s.name || s.ScriptName || s.id }));
  }
  if (Number(field.type) === 32) {
    return props.sqlReports.map((s: any) => ({ value: s.id || s.ID || s.name, label: s.name || s.Name || s.id }));
  }
  return (field?.enumList || []).map((opt: any) => ({
    value: String(opt.value),
    label: opt.label || opt.text || opt.option || String(opt.value)
  }));
}
</script>

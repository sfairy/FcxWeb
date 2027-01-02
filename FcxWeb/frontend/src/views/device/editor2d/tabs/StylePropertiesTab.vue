<template>
  <div v-if="detail" class="ism-properties-section style-tab">
    <div class="prop-group-title">基础信息</div>
    <div class="prop-row">
      <label>元素名称</label>
      <a-input v-model:value="detail.name" size="small" @change="emit('change')" />
    </div>
    <div class="prop-row prop-row-inline">
      <label>可见</label>
      <a-switch :checked="Number(style.visible) !== 0" size="small" @change="(v: any) => setVisible(v)" />
      <label class="prop-inline-label">锁定</label>
      <a-switch :checked="!!cell?.data?.locked" size="small" @change="(v: any) => setLocked(v)" />
    </div>
    <div class="prop-grid-2">
      <div class="prop-row"><label>X</label><a-input-number v-model:value="style.position.x" size="small" @change="emit('change')" /></div>
      <div class="prop-row"><label>Y</label><a-input-number v-model:value="style.position.y" size="small" @change="emit('change')" /></div>
      <div class="prop-row"><label>宽</label><a-input-number v-model:value="style.position.w" :min="1" size="small" @change="emit('change')" /></div>
      <div class="prop-row"><label>高</label><a-input-number v-model:value="style.position.h" :min="1" size="small" @change="emit('change')" /></div>
    </div>

    <div class="prop-group-title">样式与边框</div>
    <div class="prop-row"><label>不透明度</label><a-slider :value="Number(style.opacity ?? 1)" :min="0" :max="1" :step="0.05" @change="(v: any) => { style.opacity = Number(v); emit('change'); }" /></div>
    <div class="prop-grid-2">
      <div class="prop-row"><label>层级 zIndex</label><a-input-number v-model:value="style.zIndex" size="small" @change="emit('change')" /></div>
      <div class="prop-row"><label>旋转角度</label><a-input-number v-model:value="style.transform" size="small" :step="1" @change="emit('change')" /></div>
    </div>
    <div class="prop-row">
      <label>背景色</label>
      <div class="prop-color-row">
        <input type="color" :value="validColor(style.backColor)" @input="(e: any) => { style.backColor = e.target.value; emit('change'); }" />
        <a-input v-model:value="style.backColor" size="small" @change="emit('change')" />
        <a-button size="small" @click="style.backColor = 'transparent'; emit('change')">透明</a-button>
      </div>
    </div>
    <div class="prop-row">
      <label>前景色</label>
      <div class="prop-color-row">
        <input type="color" :value="validColor(style.foreColor)" @input="(e: any) => { style.foreColor = e.target.value; emit('change'); }" />
        <a-input v-model:value="style.foreColor" size="small" @change="emit('change')" />
      </div>
    </div>
    <div class="prop-row">
      <label>边框</label>
      <div class="prop-border-grid">
        <a-input-number v-model:value="style.borderWidth" size="small" :min="0" :max="30" @change="emit('change')" />
        <a-select v-model:value="style.borderStyle" size="small" @change="emit('change')">
          <a-select-option value="solid">实线 solid</a-select-option>
          <a-select-option value="dashed">虚线 dashed</a-select-option>
          <a-select-option value="dotted">点线 dotted</a-select-option>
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
      <div class="prop-row"><label>圆角</label><a-input-number v-model:value="style.radius" size="small" :min="0" @change="emit('change')" /></div>
      <div class="prop-row"><label>线宽</label><a-input-number v-model:value="style.lineWidth" size="small" :min="0" @change="emit('change')" /></div>
      <div class="prop-row"><label>虚线间隔</label><a-input-number v-model:value="style.setLineDash" size="small" :min="0" @change="emit('change')" /></div>
    </div>

    <div class="prop-group-title">文本</div>
    <div class="prop-row">
      <label>文本内容</label>
      <a-textarea v-model:value="style.text" size="small" :rows="2" @change="emit('change')" />
    </div>
    <div class="prop-row">
      <label>图片地址</label>
      <a-input v-model:value="style.imageURL" size="small" placeholder="URL / 系统图库" @change="emit('change')" />
    </div>
    <div class="prop-grid-2">
      <div class="prop-row">
        <label>对齐</label>
        <a-select v-model:value="style.textAlign" size="small" @change="emit('change')">
          <a-select-option value="left">左对齐</a-select-option>
          <a-select-option value="center">居中</a-select-option>
          <a-select-option value="right">右对齐</a-select-option>
        </a-select>
      </div>
      <div class="prop-row">
        <label>字体</label>
        <a-select v-model:value="style.fontFamily" size="small" show-search @change="emit('change')">
          <a-select-option v-for="f in fonts" :key="f" :value="f">{{ f }}</a-select-option>
        </a-select>
      </div>
      <div class="prop-row"><label>字号</label><a-input-number v-model:value="style.fontSize" size="small" :min="8" @change="emit('change')" /></div>
      <div class="prop-row"><label>字重</label><a-input-number v-model:value="style.fontWeight" size="small" :min="100" :max="900" :step="100" @change="emit('change')" /></div>
      <div class="prop-row"><label>字距</label><a-input-number v-model:value="style.letterSpacing" size="small" @change="emit('change')" /></div>
      <div class="prop-row prop-row-inline">
        <label>斜体</label>
        <a-switch :checked="!!style.italic" size="small" @change="(v: any) => { style.italic = v ? 1 : 0; emit('change'); }" />
      </div>
    </div>

    <template v-if="diyFields.length">
      <div class="prop-group-title">组件专属配置</div>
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
                <a-select-option value="">请选择页面</a-select-option>
                <a-select-option v-for="p in pages" :key="p.id" :value="p.id">{{ p.name }}</a-select-option>
              </a-select>
            </template>
            <template v-else-if="[9, 11, 14, 30].includes(Number(field.type))">
              <a-textarea v-model:value="field.value" size="small" :rows="3" @change="emit('change')" />
            </template>
            <template v-else-if="[31, 32].includes(Number(field.type))">
              <a-select v-model:value="field.value" size="small" show-search @change="emit('change')">
                <a-select-option value="">请选择</a-select-option>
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

<template>
  <div v-if="detail" class="ism-properties-section animate-tab">
    <div class="prop-group-title">{{ $t('editor.auto.69b4692ce4') }}</div>
    <div class="prop-row">
      <label>{{ $t('editor.auto.6f960cf45e') }}</label>
      <a-select :value="animate.selected" @update:value="(v: any) => { animate.selected = v; emit('change'); }" mode="multiple" size="small" style="width: 100%" @change="emit('change')">
        <a-select-option v-for="opt in animationOptions" :key="opt.value" :value="opt.value">{{ opt.label }}</a-select-option>
      </a-select>
    </div>
    <div class="prop-grid-2">
      <div class="prop-row prop-row-inline">
        <label>{{ $t('editor.auto.c5bdfd421d') }}</label>
        <a-switch :checked="!!animate.condition?.operator || !!animate.condition?.dataName" size="small" @change="toggleCondition" />
      </div>
      <div class="prop-row prop-row-inline">
        <label>{{ $t('editor.auto.513c1c6355') }}</label>
        <a-switch v-model:checked="animate.isExpression" size="small" @change="emit('change')" />
      </div>
    </div>
    <div class="prop-sub-title">{{ $t('editor.auto.ec0df11507') }}</div>
    <div class="prop-grid-2">
      <div class="prop-row"><label>{{ $t('editor.auto.2e4a5e849e') }}</label><a-input :value="ensureCond().deviceSN" @update:value="(v: any) => { ensureCond().deviceSN = v; emit('change'); }" size="small" @change="emit('change')" /></div>
      <div class="prop-row prop-row-inline">
        <label>{{ $t('editor.auto.ff50e6883e') }}</label>
        <a-switch :checked="!!ensureCond().isBandDevice" @update:checked="(v: any) => { ensureCond().isBandDevice = v; emit('change'); }" size="small" @change="emit('change')" />
      </div>
      <div class="prop-row"><label>{{ $t('editor.auto.fbd84b5d7e') }}</label><a-input :value="ensureCond().dataName" @update:value="(v: any) => { ensureCond().dataName = v; emit('change'); }" size="small" @change="emit('change')" /></div>
      <div class="prop-row"><label>{{ $t('editor.auto.e5bdc9519c') }}</label><a-input :value="ensureCond().dataID" @update:value="(v: any) => { ensureCond().dataID = v; emit('change'); }" size="small" @change="emit('change')" /></div>
      <div class="prop-row">
        <label>{{ $t('editor.auto.b02b0ce5f6') }}</label>
        <a-select :value="ensureCond().operator" @update:value="(v: any) => { ensureCond().operator = v; emit('change'); }" size="small" @change="emit('change')">
          <a-select-option value="">{{ $t('editor.auto.382f4b5559') }}</a-select-option>
          <a-select-option v-for="op in operators" :key="op" :value="op">{{ op }}</a-select-option>
        </a-select>
      </div>
      <div class="prop-row"><label>{{ $t('editor.auto.f4643126b8') }}</label><a-input :value="ensureCond().OperatorValue" @update:value="(v: any) => { ensureCond().OperatorValue = v; emit('change'); }" size="small" @change="emit('change')" /></div>
      <div class="prop-row"><label>{{ $t('editor.auto.c0dcee5ad1') }}</label><a-input :value="ensureCond().OperatorMaxValue" @update:value="(v: any) => { ensureCond().OperatorMaxValue = v; emit('change'); }" size="small" @change="emit('change')" /></div>
    </div>
    <a-button size="small" @click="emit('open-device-data', { mode: 'animate', condition: ensureCond() })">{{ $t('editor.auto.8e712983d2') }}</a-button>

    <template v-if="animate.selected?.includes('animateMove')">
      <div class="prop-sub-title">{{ $t('editor.auto.ae7cec4b03') }}</div>
      <div class="prop-grid-2">
        <div class="prop-row"><label>{{ $t('editor.auto.11e0963d57') }}</label><a-input :value="ensureMove().x.dataName" @update:value="(v: any) => { ensureMove().x.dataName = v; emit('change'); }" size="small" @change="emit('change')" /></div>
        <div class="prop-row"><label>{{ $t('editor.auto.c355922c72') }}</label><a-input :value="ensureMove().y.dataName" @update:value="(v: any) => { ensureMove().y.dataName = v; emit('change'); }" size="small" @change="emit('change')" /></div>
        <div class="prop-row"><label>{{ $t('editor.auto.6f31a7d392') }}</label><a-input-number :value="ensureMove().x.scale" @update:value="(v: any) => { ensureMove().x.scale = v; emit('change'); }" size="small" :step="0.1" @change="emit('change')" /></div>
        <div class="prop-row"><label>{{ $t('editor.auto.9d6880e55f') }}</label><a-input-number :value="ensureMove().y.scale" @update:value="(v: any) => { ensureMove().y.scale = v; emit('change'); }" size="small" :step="0.1" @change="emit('change')" /></div>
        <div class="prop-row"><label>{{ $t('editor.auto.cd97d9cafb') }}</label><a-input-number :value="ensureMove().x.offset" @update:value="(v: any) => { ensureMove().x.offset = v; emit('change'); }" size="small" :step="0.1" @change="emit('change')" /></div>
        <div class="prop-row"><label>{{ $t('editor.auto.9d63ee89c6') }}</label><a-input-number :value="ensureMove().y.offset" @update:value="(v: any) => { ensureMove().y.offset = v; emit('change'); }" size="small" :step="0.1" @change="emit('change')" /></div>
        <div class="prop-row"><label>{{ $t('editor.auto.aa395e6c79') }}</label><a-input-number :value="ensureMove().delay" @update:value="(v: any) => { ensureMove().delay = v; emit('change'); }" size="small" :min="0" @change="emit('change')" /></div>
        <div class="prop-row"><label>{{ $t('editor.auto.f2fdffbb9e') }}</label><a-input-number :value="ensureMove().speed" @update:value="(v: any) => { ensureMove().speed = v; emit('change'); }" size="small" :min="0.1" :step="0.1" @change="emit('change')" /></div>
      </div>
    </template>

    <div class="prop-group-title">{{ $t('editor.auto.9db69e8f1a') }}</div>
    <template v-for="el in animateElements" :key="el.id">
      <div class="prop-card">
        <div class="prop-card-head"><span>{{ el.id }}</span></div>
        <div class="prop-grid-2">
          <div v-for="param in elementParams(el)" :key="param.key" class="prop-row">
            <label>{{ param.name || param.key }}</label>
            <template v-if="Number(param.type) === 2">
              <div class="prop-color-row">
                <input type="color" :value="validColor(param.value)" @input="(e: any) => { param.value = e.target.value; emit('change'); }" />
                <a-input :value="param.value" @update:value="(v: any) => { param.value = v; emit('change'); }" size="small" @change="emit('change')" />
              </div>
            </template>
            <template v-else-if="Number(param.type) === 6">
              <a-select :value="param.value" @update:value="(v: any) => { param.value = v; emit('change'); }" size="small" @change="emit('change')">
                <a-select-option v-for="o in param.enumList || []" :key="String(o.value)" :value="o.value">{{ o.option || o.label || o.value }}</a-select-option>
              </a-select>
            </template>
            <template v-else>
              <a-input-number :value="param.value" @update:value="(v: any) => { param.value = v; emit('change'); }" size="small" :min="param.min ?? 0.1" :step="param.step || 0.1" @change="emit('change')" />
            </template>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { EDITOR_REFERENCE, DEFAULT_DATA_CONDITION } from "@/views/device/editor/shared/componentRegistry";

defineOptions({ name: "AnimatePropertiesTab" });

const props = defineProps<{ detail: any }>();
const emit = defineEmits<{ (e: "change"): void; (e: "open-device-data", payload: any): void }>();
const operators: string[] = EDITOR_REFERENCE?.editor2d?.operators || ["==", ">", ">=", "<", "<=", "<>", "!=", "<!>"];

const animationOptions = [
  { value: "Forbidden", label: "禁用动画" },
  { value: "blink", label: "闪烁 blink" },
  { value: "animateMove", label: "移动 animateMove" },
  { value: "millcolorGrad", label: "颜色渐变 millcolorGrad" },
  { value: "Zoom", label: "缩放 Zoom" },
  { value: "animateSpin", label: "旋转 animateSpin" },
  { value: "visible", label: "显隐 visible" }
];

const animate = computed<any>(() => {
  const d = props.detail;
  if (!d.animate || typeof d.animate !== "object") d.animate = {};
  const a = d.animate;
  if (!Array.isArray(a.selected)) a.selected = [];
  if (!a.condition || typeof a.condition !== "object") a.condition = { ...JSON.parse(JSON.stringify(DEFAULT_DATA_CONDITION)) };
  if (!Array.isArray(a.animateElement)) {
    a.animateElement = [
      { id: "blink", elementList: [{ name: "component.public.animateSpeed", type: 7, value: 1, min: 0.1, key: "blinkSpeed" }] },
      {
        id: "millcolorGrad",
        elementList: [
          { name: "component.public.startColor", type: 2, value: "#74f808", key: "startColor" },
          { name: "component.public.stopColor", type: 2, value: "#f30b0b", key: "stopColor" },
          { name: "component.public.animateSpeed", type: 7, value: 1, min: 0.1, key: "animateSpeed" }
        ]
      },
      {
        id: "animateSpin",
        elementList: [
          { name: "component.public.animateSpinSpeed", type: 7, value: 1, min: 0.1, key: "spinSpeed" },
          {
            name: "configComponent.bigScreen.border.border89Direction",
            type: 6,
            value: 0,
            enumList: [
              { value: 0, option: "顺时针" },
              { value: 1, option: "逆时针" }
            ],
            key: "spinDirection"
          }
        ]
      }
    ];
  }
  if (!Array.isArray(a.animateList)) a.animateList = [];
  return a;
});

const animateElements = computed<any[]>(() => animate.value.animateElement || []);

function ensureCond() {
  return animate.value.condition;
}

function ensureMove() {
  const a = animate.value;
  if (!a.move || typeof a.move !== "object") a.move = {};
  const m = a.move;
  if (!m.x) m.x = { dataName: "", dataID: "", scale: 1, offset: 0 };
  if (!m.y) m.y = { dataName: "", dataID: "", scale: 1, offset: 0 };
  if (m.delay === undefined) m.delay = 0;
  if (m.speed === undefined) m.speed = 1;
  return m;
}

function toggleCondition(v: boolean) {
  if (!v) {
    animate.value.condition = { ...JSON.parse(JSON.stringify(DEFAULT_DATA_CONDITION)) };
  }
  emit("change");
}

function elementParams(el: any) {
  if (!Array.isArray(el.elementList)) el.elementList = [];
  return el.elementList;
}

function validColor(v: any) {
  return /^#[0-9a-fA-F]{6}$/.test(String(v || "")) ? String(v) : "#ffffff";
}
</script>

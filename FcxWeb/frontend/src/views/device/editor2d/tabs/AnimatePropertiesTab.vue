<template>
  <div v-if="detail" class="ism-properties-section animate-tab">
    <div class="prop-group-title">{{ $t('editor.auto.animationScene') }}</div>
    <div class="prop-row">
      <label>{{ $t('editor.auto.enabledAnimations') }}</label>
      <a-select :value="animate.selected" @update:value="(v: any) => { animate.selected = v; emit('change'); }" mode="multiple" size="small" style="width: 100%" @change="emit('change')">
        <a-select-option v-for="opt in animationOptions" :key="opt.value" :value="opt.value">{{ opt.label }}</a-select-option>
      </a-select>
    </div>
    <div class="prop-grid-2">
      <div class="prop-row prop-row-inline">
        <label>{{ $t('editor.auto.enableCondition') }}</label>
        <a-switch :checked="!!animate.condition?.operator || !!animate.condition?.dataName" size="small" @change="toggleCondition" />
      </div>
      <div class="prop-row prop-row-inline">
        <label>{{ $t('editor.auto.expression') }}</label>
        <a-switch v-model:checked="animate.isExpression" size="small" @change="emit('change')" />
      </div>
    </div>
    <div class="prop-sub-title">{{ $t('editor.auto.animationTriggerCondition') }}</div>
    <div class="prop-grid-2">
      <div class="prop-row"><label>{{ $t('editor.auto.deviceSn') }}</label><a-input :value="ensureCond().deviceSN" @update:value="(v: any) => { ensureCond().deviceSN = v; emit('change'); }" size="small" @change="emit('change')" /></div>
      <div class="prop-row prop-row-inline">
        <label>{{ $t('editor.auto.bindDevice') }}</label>
        <a-switch :checked="!!ensureCond().isBandDevice" @update:checked="(v: any) => { ensureCond().isBandDevice = v; emit('change'); }" size="small" @change="emit('change')" />
      </div>
      <div class="prop-row"><label>{{ $t('editor.auto.dataPointName') }}</label><a-input :value="ensureCond().dataName" @update:value="(v: any) => { ensureCond().dataName = v; emit('change'); }" size="small" @change="emit('change')" /></div>
      <div class="prop-row"><label>{{ $t('editor.auto.dataPointId') }}</label><a-input :value="ensureCond().dataID" @update:value="(v: any) => { ensureCond().dataID = v; emit('change'); }" size="small" @change="emit('change')" /></div>
      <div class="prop-row">
        <label>{{ $t('editor.auto.operator') }}</label>
        <a-select :value="ensureCond().operator" @update:value="(v: any) => { ensureCond().operator = v; emit('change'); }" size="small" @change="emit('change')">
          <a-select-option value="">{{ $t('editor.auto.pleaseSelect') }}</a-select-option>
          <a-select-option v-for="op in operators" :key="op" :value="op">{{ op }}</a-select-option>
        </a-select>
      </div>
      <div class="prop-row"><label>{{ $t('editor.auto.comparisonValue') }}</label><a-input :value="ensureCond().OperatorValue" @update:value="(v: any) => { ensureCond().OperatorValue = v; emit('change'); }" size="small" @change="emit('change')" /></div>
      <div class="prop-row"><label>{{ $t('editor.auto.rangeValue') }}</label><a-input :value="ensureCond().OperatorMaxValue" @update:value="(v: any) => { ensureCond().OperatorMaxValue = v; emit('change'); }" size="small" @change="emit('change')" /></div>
    </div>
    <a-button size="small" @click="emit('open-device-data', { mode: 'animate', condition: ensureCond() })">{{ $t('editor.auto.selectFromDeviceDataPoints') }}</a-button>

    <template v-if="animate.selected?.includes('animateMove')">
      <div class="prop-sub-title">{{ $t('editor.auto.moveBinding') }}</div>
      <div class="prop-grid-2">
        <div class="prop-row"><label>{{ $t('editor.auto.xDataPoint') }}</label><a-input :value="ensureMove().x.dataName" @update:value="(v: any) => { ensureMove().x.dataName = v; emit('change'); }" size="small" @change="emit('change')" /></div>
        <div class="prop-row"><label>{{ $t('editor.auto.yDataPoint') }}</label><a-input :value="ensureMove().y.dataName" @update:value="(v: any) => { ensureMove().y.dataName = v; emit('change'); }" size="small" @change="emit('change')" /></div>
        <div class="prop-row"><label>{{ $t('editor.auto.xFactor') }}</label><a-input-number :value="ensureMove().x.scale" @update:value="(v: any) => { ensureMove().x.scale = v; emit('change'); }" size="small" :step="0.1" @change="emit('change')" /></div>
        <div class="prop-row"><label>{{ $t('editor.auto.yFactor') }}</label><a-input-number :value="ensureMove().y.scale" @update:value="(v: any) => { ensureMove().y.scale = v; emit('change'); }" size="small" :step="0.1" @change="emit('change')" /></div>
        <div class="prop-row"><label>{{ $t('editor.auto.xOffset') }}</label><a-input-number :value="ensureMove().x.offset" @update:value="(v: any) => { ensureMove().x.offset = v; emit('change'); }" size="small" :step="0.1" @change="emit('change')" /></div>
        <div class="prop-row"><label>{{ $t('editor.auto.yOffset') }}</label><a-input-number :value="ensureMove().y.offset" @update:value="(v: any) => { ensureMove().y.offset = v; emit('change'); }" size="small" :step="0.1" @change="emit('change')" /></div>
        <div class="prop-row"><label>{{ $t('editor.auto.animationDelayMs') }}</label><a-input-number :value="ensureMove().delay" @update:value="(v: any) => { ensureMove().delay = v; emit('change'); }" size="small" :min="0" @change="emit('change')" /></div>
        <div class="prop-row"><label>{{ $t('editor.auto.speed') }}</label><a-input-number :value="ensureMove().speed" @update:value="(v: any) => { ensureMove().speed = v; emit('change'); }" size="small" :min="0.1" :step="0.1" @change="emit('change')" /></div>
      </div>
    </template>

    <div class="prop-group-title">{{ $t('editor.auto.animationParameters') }}</div>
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
import { useI18nLocale } from "@/composables/useI18nLocale";
const { t } = useI18nLocale();

defineOptions({ name: "AnimatePropertiesTab" });

const props = defineProps<{ detail: any }>();
const emit = defineEmits<{ (e: "change"): void; (e: "open-device-data", payload: any): void }>();
const operators: string[] = EDITOR_REFERENCE?.editor2d?.operators || ["==", ">", ">=", "<", "<=", "<>", "!=", "<!>"];

const animationOptions = [
  { value: "Forbidden", get label() { return t('editor.auto.disableAnimation'); } },
  { value: "blink", get label() { return t('editor.auto.animationBlinkOption'); } },
  { value: "animateMove", get label() { return t('editor.auto.animationMoveOption'); } },
  { value: "millcolorGrad", get label() { return t('editor.auto.animationColorGradientOption'); } },
  { value: "Zoom", get label() { return t('editor.auto.animationZoomOption'); } },
  { value: "animateSpin", get label() { return t('editor.auto.animationSpinOption'); } },
  { value: "visible", get label() { return t('editor.auto.animationVisibilityOption'); } }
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
              { value: 0, get option() { return t('editor.auto.clockwise'); } },
              { value: 1, get option() { return t('editor.auto.counterclockwise'); } }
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

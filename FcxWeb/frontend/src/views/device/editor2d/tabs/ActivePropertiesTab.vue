<template>
  <div v-if="detail" class="ism-properties-section active-tab">
    <div class="prop-group-title">
      <span>{{ $t('editor.auto.de22f59a1d') }}</span>
      <a-button size="small" type="primary" @click="addCondition">{{ $t('editor.auto.1e07df813c') }}</a-button>
    </div>
    <div v-if="!conditions.length" class="prop-empty">{{ $t('editor.auto.db11d02393') }}</div>
    <div v-for="(item, idx) in conditions" :key="idx" class="prop-card">
      <div class="prop-card-head">
        <span>{{ $t('editor.auto.62e951a692') }}{{ idx + 1 }}</span>
        <a-button size="small" danger type="text" @click="removeCondition(idx)">{{ $t('editor.auto.3755f56f2f') }}</a-button>
      </div>
      <div class="prop-row">
        <label>{{ $t('editor.auto.1be7ae4fc2') }}</label>
        <a-input :value="item.name" @update:value="(v: any) => { item.name = v; emit('change'); }" size="small" @change="emit('change')" />
      </div>
      <div class="prop-row">
        <label>{{ $t('editor.auto.7da807cf5f') }}</label>
        <a-input :value="item.result" @update:value="(v: any) => { item.result = v; emit('change'); }" size="small" @change="emit('change')" />
      </div>
      <div class="prop-row">
        <label>{{ $t('editor.auto.b9848d1d4d') }}</label>
        <a-select :value="stateType(item)" size="small" @change="(v: any) => setStateType(item, v)">
          <a-select-option value="isStatus">{{ $t('editor.auto.81f90d4ec6') }}</a-select-option>
          <a-select-option value="isMenu">{{ $t('editor.auto.76e28ce140') }}</a-select-option>
          <a-select-option value="isSwitch">{{ $t('editor.auto.0a5dc69ff5') }}</a-select-option>
          <a-select-option value="isExpression">{{ $t('editor.auto.b772fc1c46') }}</a-select-option>
        </a-select>
      </div>

      <div class="prop-sub-title">{{ $t('editor.auto.72f1cf759c') }}</div>
      <div class="prop-grid-2">
        <div class="prop-row prop-row-inline">
          <label>{{ $t('editor.auto.ff50e6883e') }}</label>
          <a-switch :checked="!!item.condition?.isBandDevice" size="small" @change="(v: any) => { ensureCond(item).isBandDevice = v; emit('change'); }" />
        </div>
        <div class="prop-row"><label>{{ $t('editor.auto.2e4a5e849e') }}</label><a-input :value="ensureCond(item).deviceSN" @update:value="(v: any) => { ensureCond(item).deviceSN = v; emit('change'); }" size="small" @change="emit('change')" /></div>
        <div class="prop-row"><label>{{ $t('editor.auto.fbd84b5d7e') }}</label><a-input :value="ensureCond(item).dataName" @update:value="(v: any) => { ensureCond(item).dataName = v; emit('change'); }" size="small" @change="emit('change')" /></div>
        <div class="prop-row"><label>{{ $t('editor.auto.e5bdc9519c') }}</label><a-input :value="ensureCond(item).dataID" @update:value="(v: any) => { ensureCond(item).dataID = v; emit('change'); }" size="small" @change="emit('change')" /></div>
        <div class="prop-row">
          <label>{{ $t('editor.auto.b02b0ce5f6') }}</label>
          <a-select :value="ensureCond(item).operator" @update:value="(v: any) => { ensureCond(item).operator = v; emit('change'); }" size="small" @change="emit('change')">
            <a-select-option value="">{{ $t('editor.auto.382f4b5559') }}</a-select-option>
            <a-select-option v-for="op in operators" :key="op" :value="op">{{ op }}</a-select-option>
          </a-select>
        </div>
        <div class="prop-row"><label>{{ $t('editor.auto.f4643126b8') }}</label><a-input :value="ensureCond(item).OperatorValue" @update:value="(v: any) => { ensureCond(item).OperatorValue = v; emit('change'); }" size="small" @change="emit('change')" /></div>
        <div class="prop-row"><label>{{ $t('editor.auto.c0dcee5ad1') }}</label><a-input :value="ensureCond(item).OperatorMaxValue" @update:value="(v: any) => { ensureCond(item).OperatorMaxValue = v; emit('change'); }" size="small" @change="emit('change')" /></div>
      </div>
      <div class="prop-row prop-row-inline">
        <label>{{ $t('editor.auto.70a74bb7c2') }}</label>
        <a-switch :checked="!!item.isExpression" size="small" @change="(v: any) => { item.isExpression = v; emit('change'); }" />
      </div>
      <div v-if="item.isExpression" class="prop-row">
        <label>{{ $t('editor.auto.513c1c6355') }}</label>
        <a-textarea :value="item.result" @update:value="(v: any) => { item.result = v; emit('change'); }" size="small" :rows="2" @change="emit('change')" />
      </div>
      <div class="prop-row">
        <a-button size="small" @click="emit('open-device-data', { mode: 'active', condition: ensureCond(item) })">{{ $t('editor.auto.8e712983d2') }}</a-button>
      </div>

      <template v-if="stateType(item) === 'isStatus'">
        <div class="prop-sub-title">
          <span>{{ $t('editor.auto.0a049dbc47') }}</span>
          <a-button size="small" @click="addStatusRow(item)">{{ $t('editor.auto.1e261ebf58') }}</a-button>
        </div>
        <div v-for="(row, rIdx) in ensureStatusList(item)" :key="rIdx" class="prop-inline-card">
          <div class="prop-grid-2">
            <div class="prop-row"><label>{{ $t('editor.auto.321b955840') }}</label><a-input :value="row.value" @update:value="(v: any) => { row.value = v; emit('change'); }" size="small" @change="emit('change')" /></div>
            <div class="prop-row"><label>{{ $t('editor.auto.f1926e9b33') }}</label><a-input :value="row.text" @update:value="(v: any) => { row.text = v; emit('change'); }" size="small" @change="emit('change')" /></div>
            <div class="prop-row"><label>{{ $t('editor.auto.8ef4886033') }}</label><a-input :value="row.color" @update:value="(v: any) => { row.color = v; emit('change'); }" size="small" @change="emit('change')" /></div>
            <div class="prop-row"><label>{{ $t('editor.auto.be8da62ea1') }}</label><a-input :value="row.image" @update:value="(v: any) => { row.image = v; emit('change'); }" size="small" @change="emit('change')" /></div>
          </div>
          <a-button size="small" type="text" danger @click="ensureStatusList(item).splice(rIdx, 1); emit('change')">{{ $t('editor.auto.90e1474383') }}</a-button>
        </div>
      </template>

      <template v-else-if="stateType(item) === 'isMenu'">
        <div class="prop-sub-title">
          <span>{{ $t('editor.auto.fd5ecd98ca') }}</span>
          <a-button size="small" @click="addPageRow(item)">{{ $t('editor.auto.a6e20194c0') }}</a-button>
        </div>
        <div v-for="(row, rIdx) in ensurePageList(item)" :key="rIdx" class="prop-inline-card">
          <div class="prop-grid-2">
            <div class="prop-row">
              <label>{{ $t('editor.auto.06dfb846bd') }}</label>
              <a-select :value="row.pageId" @update:value="(v: any) => { row.pageId = v; emit('change'); }" size="small" @change="() => { row.name = pages.find((p: any) => p.id === row.pageId)?.name || row.name; emit('change'); }">
                <a-select-option value="">{{ $t('editor.auto.0e1bd26baf') }}</a-select-option>
                <a-select-option v-for="p in pages" :key="p.id" :value="p.id">{{ p.name }}</a-select-option>
              </a-select>
            </div>
            <div class="prop-row"><label>{{ $t('editor.auto.2637dede68') }}</label><a-input :value="row.name" @update:value="(v: any) => { row.name = v; emit('change'); }" size="small" @change="emit('change')" /></div>
          </div>
          <a-button size="small" type="text" danger @click="ensurePageList(item).splice(rIdx, 1); emit('change')">{{ $t('editor.auto.661cc5dfca') }}</a-button>
        </div>
      </template>

      <template v-else-if="stateType(item) === 'isSwitch'">
        <div class="prop-sub-title">{{ $t('editor.auto.49c9d61db6') }}</div>
        <div class="prop-grid-2">
          <div class="prop-row"><label>{{ $t('editor.auto.2fb8711fcb') }}</label><a-input :value="ensureCond(item).AutoSetValue" @update:value="(v: any) => { ensureCond(item).AutoSetValue = v; emit('change'); }" size="small" @change="emit('change')" /></div>
          <div class="prop-row"><label>{{ $t('editor.auto.560165a6d7') }}</label><a-input :value="ensureCond(item).actionAuth" @update:value="(v: any) => { ensureCond(item).actionAuth = v; emit('change'); }" size="small" @change="emit('change')" /></div>
          <div class="prop-row"><label>{{ $t('editor.auto.c839a8ff17') }}</label><a-input-password :value="ensureCond(item).SetPassword" @update:value="(v: any) => { ensureCond(item).SetPassword = v; emit('change'); }" size="small" @change="emit('change')" /></div>
        </div>
        <div class="prop-row prop-checks">
          <a-checkbox :checked="!!ensureCond(item).actionVoice" @change="(e: any) => { ensureCond(item).actionVoice = e.target.checked; emit('change'); }">{{ $t('editor.auto.8159d8aa1a') }}</a-checkbox>
          <a-checkbox :checked="!!ensureCond(item).actionConfirm" @change="(e: any) => { ensureCond(item).actionConfirm = e.target.checked; emit('change'); }">{{ $t('editor.auto.06a5845f83') }}</a-checkbox>
          <a-checkbox :checked="!!ensureCond(item).AutoSet" @change="(e: any) => { ensureCond(item).AutoSet = e.target.checked; emit('change'); }">{{ $t('editor.auto.c353108b85') }}</a-checkbox>
        </div>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { EDITOR_REFERENCE, DEFAULT_DATA_CONDITION } from "@/views/device/editor/shared/componentRegistry";

defineOptions({ name: "ActivePropertiesTab" });

const props = withDefaults(defineProps<{ detail: any; pages?: any[] }>(), { pages: () => [] });
const emit = defineEmits<{ (e: "change"): void; (e: "open-device-data", payload: any): void }>();
const operators: string[] = EDITOR_REFERENCE?.editor2d?.operators || ["==", ">", ">=", "<", "<=", "<>", "!=", "<!>"];

const conditions = computed<any[]>(() => {
  if (!props.detail) return [];
  if (!Array.isArray(props.detail.active)) props.detail.active = [];
  return props.detail.active;
});

function ensureCond(item: any) {
  if (!item.condition || typeof item.condition !== "object") item.condition = { ...JSON.parse(JSON.stringify(DEFAULT_DATA_CONDITION)) };
  return item.condition;
}

function stateType(item: any) {
  const cond = ensureCond(item);
  if (item.isStatus || cond.isStatus) return "isStatus";
  if (item.isMenu || cond.isMenu) return "isMenu";
  if (item.isSwitch || cond.isSwitch) return "isSwitch";
  if (item.isExpression) return "isExpression";
  return "isStatus";
}

function setStateType(item: any, type: string) {
  const cond = ensureCond(item);
  item.isStatus = type === "isStatus";
  item.isMenu = type === "isMenu";
  item.isSwitch = type === "isSwitch";
  item.isExpression = type === "isExpression";
  delete cond.isStatus;
  delete cond.isMenu;
  delete cond.isSwitch;
  if (type === "isStatus") ensureStatusList(item);
  if (type === "isMenu") ensurePageList(item);
  emit("change");
}

function ensureStatusList(item: any) {
  const cond = ensureCond(item);
  if (!Array.isArray(cond.StatusList)) cond.StatusList = [];
  return cond.StatusList;
}
function ensurePageList(item: any) {
  const cond = ensureCond(item);
  if (!Array.isArray(cond.PageList)) cond.PageList = [];
  return cond.PageList;
}
function addStatusRow(item: any) {
  ensureStatusList(item).push({ value: "", text: "", color: "#1677ff", image: "" });
  emit("change");
}
function addPageRow(item: any) {
  ensurePageList(item).push({ pageId: "", name: "" });
  emit("change");
}
function addCondition() {
  conditions.value.push({
    id: `state-${Date.now()}`,
    name: "",
    result: "",
    isExpression: false,
    isStatus: true,
    condition: { ...JSON.parse(JSON.stringify(DEFAULT_DATA_CONDITION)), StatusList: [], PageList: [] }
  });
  emit("change");
}
function removeCondition(idx: number) {
  conditions.value.splice(idx, 1);
  emit("change");
}
</script>

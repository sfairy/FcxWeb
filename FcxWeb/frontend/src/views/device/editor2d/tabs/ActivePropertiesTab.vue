<template>
  <div v-if="detail" class="ism-properties-section active-tab">
    <div class="prop-group-title">
      <span>状态条件</span>
      <a-button size="small" type="primary" @click="addCondition">添加状态</a-button>
    </div>
    <div v-if="!conditions.length" class="prop-empty">暂无状态映射，点击“添加状态”配置设备条件与状态输出。</div>
    <div v-for="(item, idx) in conditions" :key="idx" class="prop-card">
      <div class="prop-card-head">
        <span>状态 {{ idx + 1 }}</span>
        <a-button size="small" danger type="text" @click="removeCondition(idx)">删除</a-button>
      </div>
      <div class="prop-row">
        <label>名称</label>
        <a-input :value="item.name" @update:value="(v: any) => { item.name = v; emit('change'); }" size="small" @change="emit('change')" />
      </div>
      <div class="prop-row">
        <label>输出结果</label>
        <a-input :value="item.result" @update:value="(v: any) => { item.result = v; emit('change'); }" size="small" @change="emit('change')" />
      </div>
      <div class="prop-row">
        <label>状态类型</label>
        <a-select :value="stateType(item)" size="small" @change="(v: any) => setStateType(item, v)">
          <a-select-option value="isStatus">值状态映射 isStatus</a-select-option>
          <a-select-option value="isMenu">菜单页 isMenu</a-select-option>
          <a-select-option value="isSwitch">开关控制 isSwitch</a-select-option>
          <a-select-option value="isExpression">表达式 isExpression</a-select-option>
        </a-select>
      </div>

      <div class="prop-sub-title">条件</div>
      <div class="prop-grid-2">
        <div class="prop-row prop-row-inline">
          <label>绑定设备</label>
          <a-switch :checked="!!item.condition?.isBandDevice" size="small" @change="(v: any) => { ensureCond(item).isBandDevice = v; emit('change'); }" />
        </div>
        <div class="prop-row"><label>设备 SN</label><a-input :value="ensureCond(item).deviceSN" @update:value="(v: any) => { ensureCond(item).deviceSN = v; emit('change'); }" size="small" @change="emit('change')" /></div>
        <div class="prop-row"><label>数据点名称</label><a-input :value="ensureCond(item).dataName" @update:value="(v: any) => { ensureCond(item).dataName = v; emit('change'); }" size="small" @change="emit('change')" /></div>
        <div class="prop-row"><label>数据点 ID</label><a-input :value="ensureCond(item).dataID" @update:value="(v: any) => { ensureCond(item).dataID = v; emit('change'); }" size="small" @change="emit('change')" /></div>
        <div class="prop-row">
          <label>操作符</label>
          <a-select :value="ensureCond(item).operator" @update:value="(v: any) => { ensureCond(item).operator = v; emit('change'); }" size="small" @change="emit('change')">
            <a-select-option value="">请选择</a-select-option>
            <a-select-option v-for="op in operators" :key="op" :value="op">{{ op }}</a-select-option>
          </a-select>
        </div>
        <div class="prop-row"><label>比较值</label><a-input :value="ensureCond(item).OperatorValue" @update:value="(v: any) => { ensureCond(item).OperatorValue = v; emit('change'); }" size="small" @change="emit('change')" /></div>
        <div class="prop-row"><label>区间值</label><a-input :value="ensureCond(item).OperatorMaxValue" @update:value="(v: any) => { ensureCond(item).OperatorMaxValue = v; emit('change'); }" size="small" @change="emit('change')" /></div>
      </div>
      <div class="prop-row prop-row-inline">
        <label>表达式模式</label>
        <a-switch :checked="!!item.isExpression" size="small" @change="(v: any) => { item.isExpression = v; emit('change'); }" />
      </div>
      <div v-if="item.isExpression" class="prop-row">
        <label>表达式</label>
        <a-textarea :value="item.result" @update:value="(v: any) => { item.result = v; emit('change'); }" size="small" :rows="2" @change="emit('change')" />
      </div>
      <div class="prop-row">
        <a-button size="small" @click="emit('open-device-data', { mode: 'active', condition: ensureCond(item) })">从设备数据点选择</a-button>
      </div>

      <template v-if="stateType(item) === 'isStatus'">
        <div class="prop-sub-title">
          <span>状态映射表</span>
          <a-button size="small" @click="addStatusRow(item)">添加映射</a-button>
        </div>
        <div v-for="(row, rIdx) in ensureStatusList(item)" :key="rIdx" class="prop-inline-card">
          <div class="prop-grid-2">
            <div class="prop-row"><label>值</label><a-input :value="row.value" @update:value="(v: any) => { row.value = v; emit('change'); }" size="small" @change="emit('change')" /></div>
            <div class="prop-row"><label>文本</label><a-input :value="row.text" @update:value="(v: any) => { row.text = v; emit('change'); }" size="small" @change="emit('change')" /></div>
            <div class="prop-row"><label>颜色</label><a-input :value="row.color" @update:value="(v: any) => { row.color = v; emit('change'); }" size="small" @change="emit('change')" /></div>
            <div class="prop-row"><label>图片</label><a-input :value="row.image" @update:value="(v: any) => { row.image = v; emit('change'); }" size="small" @change="emit('change')" /></div>
          </div>
          <a-button size="small" type="text" danger @click="ensureStatusList(item).splice(rIdx, 1); emit('change')">删除映射</a-button>
        </div>
      </template>

      <template v-else-if="stateType(item) === 'isMenu'">
        <div class="prop-sub-title">
          <span>菜单页面 PageList</span>
          <a-button size="small" @click="addPageRow(item)">添加页面</a-button>
        </div>
        <div v-for="(row, rIdx) in ensurePageList(item)" :key="rIdx" class="prop-inline-card">
          <div class="prop-grid-2">
            <div class="prop-row">
              <label>页面</label>
              <a-select :value="row.pageId" @update:value="(v: any) => { row.pageId = v; emit('change'); }" size="small" @change="() => { row.name = pages.find((p: any) => p.id === row.pageId)?.name || row.name; emit('change'); }">
                <a-select-option value="">请选择页面</a-select-option>
                <a-select-option v-for="p in pages" :key="p.id" :value="p.id">{{ p.name }}</a-select-option>
              </a-select>
            </div>
            <div class="prop-row"><label>菜单名称</label><a-input :value="row.name" @update:value="(v: any) => { row.name = v; emit('change'); }" size="small" @change="emit('change')" /></div>
          </div>
          <a-button size="small" type="text" danger @click="ensurePageList(item).splice(rIdx, 1); emit('change')">删除页面</a-button>
        </div>
      </template>

      <template v-else-if="stateType(item) === 'isSwitch'">
        <div class="prop-sub-title">开关配置</div>
        <div class="prop-grid-2">
          <div class="prop-row"><label>写值</label><a-input :value="ensureCond(item).AutoSetValue" @update:value="(v: any) => { ensureCond(item).AutoSetValue = v; emit('change'); }" size="small" @change="emit('change')" /></div>
          <div class="prop-row"><label>权限</label><a-input :value="ensureCond(item).actionAuth" @update:value="(v: any) => { ensureCond(item).actionAuth = v; emit('change'); }" size="small" @change="emit('change')" /></div>
          <div class="prop-row"><label>密码</label><a-input-password :value="ensureCond(item).SetPassword" @update:value="(v: any) => { ensureCond(item).SetPassword = v; emit('change'); }" size="small" @change="emit('change')" /></div>
        </div>
        <div class="prop-row prop-checks">
          <a-checkbox :checked="!!ensureCond(item).actionVoice" @change="(e: any) => { ensureCond(item).actionVoice = e.target.checked; emit('change'); }">语音提示</a-checkbox>
          <a-checkbox :checked="!!ensureCond(item).actionConfirm" @change="(e: any) => { ensureCond(item).actionConfirm = e.target.checked; emit('change'); }">二次确认</a-checkbox>
          <a-checkbox :checked="!!ensureCond(item).AutoSet" @change="(e: any) => { ensureCond(item).AutoSet = e.target.checked; emit('change'); }">自动写值</a-checkbox>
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

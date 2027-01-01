<template>
  <div class="flow-field-editor" :class="`editor-${editorType}`">
    <a-switch v-if="editorType === 'bool'" :checked="Boolean(value)" :disabled="field?.disabled" @change="emitValue" />

    <div v-else-if="editorType === 'slider'" class="slider-editor">
      <a-slider :value="numberValue" :min="component.min" :max="component.max" :step="component.step" :disabled="field?.disabled" @change="emitValue" />
      <a-input-number v-if="component.showInput !== false" :value="numberValue" :min="component.min" :max="component.max" :step="component.step" :disabled="field?.disabled" @change="emitValue" />
    </div>

    <a-input-number v-else-if="editorType === 'number'" :value="numberValue" :min="component.min" :max="component.max" :step="component.step" :disabled="field?.disabled" style="width: 100%" @change="emitValue" />

    <a-select
      v-else-if="editorType === 'select'"
      :value="selectValue"
      :mode="selectMode"
      :show-search="component.filterable !== false"
      :allow-clear="component.clearable !== false && !field?.required"
      :disabled="field?.disabled"
      :placeholder="component.placeholder || field?.label"
      option-filter-prop="children"
      style="width: 100%"
      @change="handleSelect"
    >
      <a-select-option v-for="item in selectOptions" :key="String(item.value)" :value="item.value">
        {{ optionText(item) }}
      </a-select-option>
    </a-select>

    <a-select v-else-if="editorType === 'ruleChainSelector'" :value="value" show-search allow-clear option-filter-prop="children" :disabled="field?.disabled" style="width: 100%" @change="emitValue">
      <a-select-option v-for="item in ruleChainOptions || []" :key="item.value" :value="item.value">
        {{ item.label }}
      </a-select-option>
    </a-select>

    <a-textarea
      v-else-if="editorType === 'textarea' || editorType === 'code' || editorType === 'json'"
      :class="{ 'code-editor': editorType === 'code' || editorType === 'json' }"
      :value="stringValue"
      :rows="component.rows || (editorType === 'code' || editorType === 'json' ? 8 : 4)"
      :placeholder="component.placeholder"
      :disabled="field?.disabled"
      @change="onTextChange"
    />

    <div v-else-if="editorType === 'struct'" class="nested-editor">
      <div v-for="item in nestedFields" :key="item.name" class="nested-field">
        <label>{{ labelText(item) }}<span v-if="isRequired(item)" class="required"> *</span></label>
        <FlowFieldEditor
          :field="item"
          :value="objectValue[item.name]"
          :labeler="labeler"
          :option-labeler="optionLabeler"
          :rule-chain-options="ruleChainOptions"
          :node-options="nodeOptions"
          :tool-options="toolOptions"
          @input="(val) => setObjectField(item.name, val)"
        />
        <small v-if="descText(item)">{{ descText(item) }}</small>
      </div>
    </div>

    <div v-else-if="editorType === 'tools'" class="tools-editor">
      <div v-for="(recordInfo, index) in toolsValue" :key="index" class="tool-row-card">
        <div class="tool-row-head">
          <a-select :value="recordInfo.type || 'builtin'" style="width: 110px" @change="(val) => setTool(index, 'type', val)">
            <a-select-option value="builtin">{{ t("FlowManager.toolBuiltin") }}</a-select-option>
            <a-select-option value="rulechain">{{ t("FlowManager.toolRuleChain") }}</a-select-option>
          </a-select>
          <a-select
            v-if="(recordInfo.type || 'builtin') === 'builtin'"
            :value="recordInfo.name"
            show-search
            allow-clear
            option-filter-prop="children"
            style="flex: 1"
            @change="(val) => setBuiltinTool(index, val)"
          >
            <a-select-option v-for="item in toolOptions || []" :key="toolOptionValue(item)" :value="toolOptionValue(item)">
              {{ toolOptionLabel(item) }}
            </a-select-option>
          </a-select>
          <a-select v-else :value="recordInfo.targetId" show-search allow-clear option-filter-prop="children" style="flex: 1" @change="(val) => setRuleChainToolTarget(index, val)">
            <a-select-option v-for="item in ruleChainOptions || []" :key="item.value" :value="item.value">
              {{ item.label }}
            </a-select-option>
          </a-select>
          <a-button @click="removeTool(index)">删除</a-button>
        </div>
        <div class="tool-detail-fields">
          <label>{{ t("FlowManager.toolName") }}</label>
          <a-input :value="recordInfo.name" :disabled="(recordInfo.type || 'builtin') === 'builtin'" @change="(e) => setTool(index, 'name', e.target.value)" />
          <label>{{ t("FlowManager.description") }}</label>
          <a-textarea :value="recordInfo.description" :rows="2" @change="(e) => setTool(index, 'description', e.target.value)" />
          <template v-if="(recordInfo.type || 'builtin') !== 'builtin'">
            <label>{{ t("FlowManager.toolParameters") }}</label>
            <a-textarea class="code-editor" :value="recordInfo.parameters || '{}'" :rows="5" @change="(e) => setTool(index, 'parameters', e.target.value)" />
          </template>
          <template v-if="toolFields(recordInfo).length">
            <label>{{ t("FlowManager.toolConfiguration") }}</label>
            <div class="nested-editor">
              <div v-for="fieldDef in toolFields(recordInfo)" :key="fieldDef.name" class="nested-field">
                <label>{{ labelText(fieldDef) }}<span v-if="isRequired(fieldDef)" class="required"> *</span></label>
                <FlowFieldEditor
                  :field="fieldDef"
                  :value="(recordInfo.config || {})[fieldDef.name]"
                  :labeler="labeler"
                  :option-labeler="optionLabeler"
                  :rule-chain-options="ruleChainOptions"
                  :node-options="nodeOptions"
                  :tool-options="toolOptions"
                  @input="(val) => setToolConfigField(index, fieldDef.name, val)"
                />
                <small v-if="descText(fieldDef)">{{ descText(fieldDef) }}</small>
              </div>
            </div>
          </template>
        </div>
      </div>
      <a-button block @click="addTool">{{ addText }}</a-button>
    </div>

    <div v-else-if="editorType === 'table'" class="table-editor">
      <div v-for="(row, index) in arrayValue" :key="index" class="table-row-card">
        <div class="table-row-head">
          <span>{{ index + 1 }}</span>
          <a-button class="remove-row" type="link" @click="removeArrayRow(index)">删除</a-button>
        </div>
        <div v-for="fieldDef in tableFields" :key="fieldDef.name" class="nested-field">
          <label>{{ labelText(fieldDef) }}<span v-if="isRequired(fieldDef)" class="required"> *</span></label>
          <FlowFieldEditor
            :field="fieldDef"
            :value="row && row[fieldDef.name]"
            :labeler="labeler"
            :option-labeler="optionLabeler"
            :rule-chain-options="ruleChainOptions"
            :node-options="nodeOptions"
            :tool-options="toolOptions"
            @input="(val) => setTableCell(index, fieldDef.name, val)"
          />
          <small v-if="descText(fieldDef)">{{ descText(fieldDef) }}</small>
        </div>
      </div>
      <a-button block @click="addArrayRow">{{ addText }}</a-button>
    </div>

    <a-select v-else-if="editorType === 'array'" :value="arrayValue" mode="tags" :disabled="field?.disabled" style="width: 100%" @change="emitValue" />

    <div v-else-if="editorType === 'map'" class="map-editor">
      <div v-for="(entry, index) in mapEntries" :key="`${entry.key}-${index}`" class="map-row">
        <a-input :value="entry.key" :placeholder="mapKeyText" @change="(e) => setMapEntry(index, 'key', e.target.value)" />
        <a-input :value="entry.value" :placeholder="mapValueText" @change="(e) => setMapEntry(index, 'value', e.target.value)" />
        <a-button @click="removeMapEntry(index)">删除</a-button>
      </div>
      <a-button block @click="addMapEntry">{{ addText }}</a-button>
    </div>

    <a-input v-else :value="stringValue" :type="isPassword ? 'password' : 'text'" :placeholder="component.placeholder" :disabled="field?.disabled" @change="(e) => emitValue(e.target.value)" />
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useI18nLocale } from "@/composables/useI18nLocale";
import type { DynamicValue } from "@/types/dynamic";

defineOptions({ name: "FlowFieldEditor" });

const props = defineProps<{
  field: DynamicValue;
  value?: DynamicValue;
  labeler?: DynamicValue;
  optionLabeler?: DynamicValue;
  ruleChainOptions?: DynamicValue[];
  nodeOptions?: DynamicValue[];
  toolOptions?: DynamicValue[];
}>();
const emit = defineEmits<{ input: [value: DynamicValue] }>();
const { t } = useI18nLocale();

const component = computed<DynamicValue>(() => props.field?.component || {});

function mapType(type: string): string {
  const normalized = String(type || "").toLowerCase();
  if (["bool", "boolean", "switch"].includes(normalized)) return "bool";
  if (normalized === "slider") return "slider";
  if (["int", "integer", "number", "float", "double", "int64", "uint", "long"].includes(normalized)) return "number";
  if (["select", "enum", "dropdown"].includes(normalized)) return "select";
  if (["textarea", "code", "json", "json-editor", "text"].includes(normalized)) return "textarea";
  if (["struct", "object"].includes(normalized)) return "struct";
  if (["tools", "subagents"].includes(normalized)) return "tools";
  if (normalized === "table") return "table";
  if (normalized === "array") return "array";
  if (normalized === "map") return "map";
  if (normalized === "rulechainselector") return "ruleChainSelector";
  return "input";
}
const editorType = computed(() => String(component.value.type || mapType(props.field?.type)));
const numberValue = computed(() => Number(props.value ?? props.field?.defaultValue ?? 0));
const stringValue = computed(() => (props.value == null ? "" : typeof props.value === "string" ? props.value : String(props.value)));
const objectValue = computed<DynamicValue>(() => (props.value && typeof props.value === "object" && !Array.isArray(props.value) ? props.value : {}));
const arrayValue = computed<DynamicValue[]>(() => (Array.isArray(props.value) ? props.value : []));
const toolsValue = computed<DynamicValue[]>(() => (Array.isArray(props.value) ? props.value : []));
const nestedFields = computed<DynamicValue[]>(() => props.field?.fields || []);
const tableFields = computed<DynamicValue[]>(() => props.field?.fields || props.field?.columns || []);
const isPassword = computed(() => String(component.value.type || "").includes("password"));
const addText = computed(() => t("FlowManager.Add"));
const mapKeyText = computed(() => String(props.field?.keyPlaceholder || "key"));
const mapValueText = computed(() => String(props.field?.valuePlaceholder || "value"));
const selectMode = computed(() => (component.value.multiple || component.value.mode === "multiple" ? "multiple" : undefined));

const selectOptions = computed<DynamicValue[]>(() => {
  if (Array.isArray(component.value.options)) return component.value.options;
  if (Array.isArray(props.field?.options)) return props.field.options;
  if (Array.isArray(props.nodeOptions) && ["ref", "node", "nodeRef", "endpoint", "ruleChain"].includes(String(props.field?.type))) {
    return props.nodeOptions;
  }
  return [];
});
const selectValue = computed(() => {
  if (selectMode.value === "multiple") return Array.isArray(props.value) ? props.value : [];
  return props.value;
});
const mapEntries = computed<Array<{ key: string; value: string }>>(() => {
  if (Array.isArray(props.value)) return props.value.map((item) => ({ key: String(item?.key ?? ""), value: String(item?.value ?? "") }));
  const obj = props.value && typeof props.value === "object" ? props.value : {};
  return Object.keys(obj).map((key) => ({ key, value: String(obj[key] ?? "") }));
});

function emitValue(value: DynamicValue) { emit("input", value); }
function emitStructured(text: string) {
  try { emit("input", JSON.parse(text)); } catch { emit("input", text); }
}
function onTextChange(event: DynamicValue) {
  const value = event?.target?.value ?? event;
  if (editorType.value === "json" || component.value.type === "json-editor" || component.value.type === "tools" || component.value.type === "subAgents") {
    emitStructured(value);
  } else {
    emitValue(value);
  }
}
function handleSelect(value: DynamicValue) {
  emit("input", selectMode.value === "multiple" && !Array.isArray(value) ? [value] : value);
}
function optionText(item: DynamicValue) {
  if (typeof props.optionLabeler === "function") {
    const labeled = props.optionLabeler(item);
    if (labeled !== undefined && labeled !== null) return labeled;
  }
  return item?.label ?? item?.name ?? item?.title ?? item?.value ?? item;
}
function labelText(field: DynamicValue) {
  if (typeof props.labeler === "function") {
    const labeled = props.labeler(field);
    if (labeled) return labeled;
  }
  return field?.label || field?.name || "";
}
function descText(field: DynamicValue) { return field?.desc || field?.description || ""; }
function isRequired(field: DynamicValue) { return Boolean(field?.required); }

function setObjectField(name: string, value: DynamicValue) { emitValue({ ...(objectValue.value || {}), [name]: value }); }
function toolFields(recordInfo: DynamicValue): DynamicValue[] {
  if (!recordInfo) return [];
  if (Array.isArray(recordInfo.fields)) return recordInfo.fields;
  const matched = (props.toolOptions || []).find((item) => toolOptionValue(item) === recordInfo.name || item?.name === recordInfo.name);
  return matched?.fields || matched?.component?.fields || matched?.configFields || [];
}
function toolOptionValue(item: DynamicValue) { return item?.value ?? item?.name ?? item?.id ?? ""; }
function toolOptionLabel(item: DynamicValue) { return item?.label ?? item?.title ?? item?.name ?? item?.value ?? ""; }
function setTool(index: number, key: string, value: DynamicValue) {
  const next = toolsValue.value.slice();
  next[index] = { ...(next[index] || {}), [key]: value };
  emitValue(next);
}
function setToolConfigField(index: number, name: string, value: DynamicValue) {
  const next = toolsValue.value.slice();
  next[index] = { ...(next[index] || {}), config: { ...(next[index]?.config || {}), [name]: value } };
  emitValue(next);
}
function setBuiltinTool(index: number, name: DynamicValue) { setTool(index, "name", name); }
function setRuleChainToolTarget(index: number, targetId: DynamicValue) { setTool(index, "targetId", targetId); }
function removeTool(index: number) {
  const next = toolsValue.value.slice();
  next.splice(index, 1);
  emitValue(next);
}
function addTool() { emitValue([...toolsValue.value, { type: "builtin", name: "", description: "", config: {} }]); }

function setTableCell(rowIndex: number, name: string, value: DynamicValue) {
  const next = arrayValue.value.slice();
  next[rowIndex] = { ...(next[rowIndex] || {}), [name]: value };
  emitValue(next);
}
function addArrayRow() { emitValue([...arrayValue.value, {}]); }
function removeArrayRow(index: number) {
  const next = arrayValue.value.slice();
  next.splice(index, 1);
  emitValue(next);
}
function setMapEntry(index: number, key: "key" | "value", value: string) {
  const entries = mapEntries.value.slice();
  entries[index] = { ...entries[index], [key]: value };
  emitValue(entries);
}
function addMapEntry() { emitValue([...mapEntries.value, { key: "", value: "" }]); }
function removeMapEntry(index: number) {
  const entries = mapEntries.value.slice();
  entries.splice(index, 1);
  emitValue(entries);
}
</script>

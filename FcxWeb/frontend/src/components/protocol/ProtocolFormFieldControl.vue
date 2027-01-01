<template>
  <a-tooltip :title="field.tooltipKey ? $t(field.tooltipKey) : undefined" placement="top">
    <a-input-number
      v-if="field.kind === 'number'"
      :value="value"
      class="protocol-full-width"
      :min="field.min"
      autocomplete="autocomplete"
      @update:value="onUpdate"
    />
    <a-textarea
      v-else-if="field.kind === 'textarea'"
      :value="value"
      autocomplete="autocomplete"
      @update:value="onUpdate"
    />
    <a-select
      v-else-if="field.kind === 'templateSelect'"
      :value="value"
      class="protocol-full-width"
      allow-clear
      show-search
      :filter-option="false"
      @update:value="onUpdate"
      @change="onChange"
      @search="onSearch"
      @popup-scroll="onPopupScroll"
    >
      <a-select-option v-for="option in normalizedOptions" :key="option.value" :value="option.value">
        {{ option.labelKey ? $t(option.labelKey) : option.label }}
      </a-select-option>
    </a-select>
    <a-select
      v-else-if="field.kind === 'select'"
      :value="value"
      class="protocol-type-select"
      autocomplete="autocomplete"
      @update:value="onUpdate"
      @change="onChange"
    >
      <a-select-option v-for="option in normalizedOptions" :key="option.value" :value="option.value">
        {{ option.labelKey ? $t(option.labelKey) : option.label }}
      </a-select-option>
    </a-select>
    <a-input v-else :value="value" autocomplete="autocomplete" @update:value="onUpdate" />
  </a-tooltip>
</template>

<script setup lang="ts">
import { computed } from "vue";
import type { ProtocolFieldOption, ProtocolFormField, ProtocolFormValue, ProtocolTemplateOption } from "@/features/protocol/types";

const props = defineProps<{
  field: ProtocolFormField;
  value: ProtocolFormValue;
  fieldOptions?: ProtocolFieldOption[];
  templateOptions?: ProtocolTemplateOption[];
}>();

const emit = defineEmits<{
  (event: "update:value", value: ProtocolFormValue): void;
  (event: "change", value: ProtocolFormValue): void;
  (event: "search", value: string): void;
  (event: "popupScroll", value: Event): void;
}>();

const normalizedOptions = computed<ProtocolFieldOption[]>(() => {
  if (props.field.kind === "templateSelect") {
    return (props.templateOptions || []).map((item) => ({
      value: item.name,
      labelKey: item.name
    }));
  }
  return props.fieldOptions || props.field.options || [];
});

function onUpdate(value: ProtocolFormValue) {
  emit("update:value", value);
}

function onChange(value: ProtocolFormValue) {
  emit("update:value", value);
  emit("change", value);
}

function onSearch(value: string) {
  emit("search", value);
}

function onPopupScroll(event: Event) {
  emit("popupScroll", event);
}
</script>

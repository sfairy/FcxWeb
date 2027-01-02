<template>
  <div class="textarea-wrapper">
    <a-textarea
      class="m-textarea"
      :value="modelValue"
      v-bind="normalizedAttrs"
      @update:value="onUpdate"
      @change="onChange"
    />
    <template v-if="showWordLimit">
      <span class="m-count">
        {{ textLength }}/{{ maxLengthValue }}
      </span>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed, useAttrs } from "vue";

defineOptions({ name: "TextareaWithCount" });

const props = withDefaults(
  defineProps<{
    modelValue?: string;
    showWordLimit?: boolean;
  }>(),
  { modelValue: "", showWordLimit: false }
);

const emit = defineEmits<{
  (e: "update:modelValue", value: string): void;
  (e: "update:value", value: string): void;
  (e: "change", event: Event): void;
}>();

const attrs = useAttrs();

// 透传 attrs 时把 rows 规范成 Number，避免静态写法 rows="4" 触发 a-textarea 的 prop 类型告警。
const normalizedAttrs = computed(() => {
  const merged: Record<string, unknown> = { ...attrs };
  if (merged.rows !== undefined && merged.rows !== null && merged.rows !== "") {
    const parsed = Number(merged.rows);
    if (Number.isFinite(parsed)) merged.rows = parsed;
  }
  return merged;
});

const textLength = computed(() => String(props.modelValue || "").length);
const maxLengthValue = computed(() => {
  const raw = attrs.maxLength ?? attrs.maxlength;
  return raw === undefined || raw === null ? "" : String(raw);
});

function onUpdate(value: string) {
  emit("update:modelValue", value);
  emit("update:value", value);
}

function onChange(event: Event) {
  emit("change", event);
}
</script>
<style src="@/styles/components/textareawithcount.css"></style>

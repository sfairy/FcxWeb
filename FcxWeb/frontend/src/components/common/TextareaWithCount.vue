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
<style>
.week-mode{overflow:hidden;-webkit-filter:invert(80%);filter:invert(80%)}.beauty-scroll{-ms-overflow-style:none;position:relative}.beauty-scroll::-webkit-scrollbar{width:3px;height:1px}.beauty-scroll::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.beauty-scroll::-webkit-scrollbar-track{-webkit-box-shadow:inset 0 0 1px rgba(0,0,0,0);border-radius:3px;background:#87e8de}.ant-cascader-menu,.ant-select-dropdown-menu,.ant-select-tree{-ms-overflow-style:none}.ant-cascader-menu::-webkit-scrollbar,.ant-select-dropdown-menu::-webkit-scrollbar,.ant-select-tree::-webkit-scrollbar{width:3px;height:1px}.ant-cascader-menu::-webkit-scrollbar-thumb,.ant-select-dropdown-menu::-webkit-scrollbar-thumb,.ant-select-tree::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.ant-cascader-menu::-webkit-scrollbar-track,.ant-select-dropdown-menu::-webkit-scrollbar-track,.ant-select-tree::-webkit-scrollbar-track{border-radius:3px;background:#87e8de}.ant-cascader-menu::-webkit-scrollbar-button,.ant-select-dropdown-menu::-webkit-scrollbar-button,.ant-select-tree::-webkit-scrollbar-button{display:none;width:0;height:0}.split-right:not(:last-child){border-right:1px solid rgba(98,98,98,.2)}.disabled{cursor:not-allowed;color:rgba(0,0,0,.25);pointer-events:none}#nprogress{pointer-events:none}#nprogress .bar{background:#13c2c2;position:fixed;z-index:1031;top:0;left:0;width:100%;height:2px}#nprogress .peg{display:block;position:absolute;right:0;width:100px;height:100%;-webkit-box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;opacity:1;-webkit-transform:rotate(3deg) translateY(-4px);transform:rotate(3deg) translateY(-4px)}#nprogress .spinner{display:block;position:fixed;z-index:1031;top:15px;right:15px}#nprogress .spinner-icon{width:18px;height:18px;-webkit-box-sizing:border-box;box-sizing:border-box;border:2px solid transparent;border-top-color:#13c2c2;border-left-color:#13c2c2;border-radius:50%;-webkit-animation:nprogress-spinner-b9c09c60 .4s linear infinite;animation:nprogress-spinner-b9c09c60 .4s linear infinite}.nprogress-custom-parent{overflow:hidden;position:relative}.nprogress-custom-parent #nprogress .bar,.nprogress-custom-parent #nprogress .spinner{position:absolute}@-webkit-keyframes nprogress-spinner-b9c09c60{0%{-webkit-transform:rotate(0deg)}to{-webkit-transform:rotate(1turn)}}@keyframes nprogress-spinner-b9c09c60{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}}.textarea-wrapper{position:relative;display:block}.textarea-wrapper .m-textarea{padding:8px 12px;height:100%}.textarea-wrapper .m-count{color:#808080;background:#fff;position:absolute;font-size:12px;bottom:8px;right:12px}.ant-table-thead>tr>th{padding:10px 10px;overflow-wrap:break-word}.ant-table-tbody>tr>td{padding:7px 5px;overflow-wrap:break-word}.ant-table-thead>tr>th{color:#909399;font-weight:500;text-align:left;-webkit-transition:background .3s ease;transition:background .3s ease}.ant-form-item{margin-bottom:5px}
</style>

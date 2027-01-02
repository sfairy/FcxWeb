<template>
  <a-modal
    :open="open"
    :title="title || '代码编辑'"
    :width="fullscreen ? '96vw' : '760px'"
    :wrap-class-name="fullscreen ? 'code-editor-fullscreen' : ''"
    :footer="null"
    @cancel="close"
  >
    <div class="code-editor-dialog" :class="{ fullscreen }">
      <div class="code-editor-toolbar">
        <span class="code-editor-mode">{{ mode }}</span>
        <div class="code-editor-toolbar-actions">
          <a-button size="small" @click="validate">校验语法</a-button>
          <a-button size="small" @click="fullscreen = !fullscreen">{{ fullscreen ? "退出全屏" : "全屏" }}</a-button>
        </div>
      </div>
      <div ref="hostRef" class="code-editor-host"></div>
      <div class="dialog-footer">
        <span v-if="errorText" class="code-editor-error">{{ errorText }}</span>
        <span v-else class="code-editor-hint">Ctrl+S 保存 · Esc 取消</span>
        <a-button @click="close">取消</a-button>
        <a-button type="primary" @click="confirm">确定</a-button>
      </div>
    </div>
  </a-modal>
</template>

<script setup lang="ts">
import { nextTick, onBeforeUnmount, ref, watch } from "vue";
import codemirror from "codemirror";
import { message } from "@/utils/feedback";

defineOptions({ name: "CodeEditorDialog" });

const props = withDefaults(
  defineProps<{
    open?: boolean;
    modelValue?: string;
    title?: string;
    mode?: "javascript" | "json" | "sql" | "html" | "text";
  }>(),
  { open: false, modelValue: "", title: "", mode: "javascript" }
);

const emit = defineEmits<{
  (e: "update:open", v: boolean): void;
  (e: "update:modelValue", v: string): void;
  (e: "confirm", v: string): void;
}>();

const hostRef = ref<HTMLElement | null>(null);
const fullscreen = ref(false);
const errorText = ref("");
let editor: any = null;

watch(
  () => props.open,
  (v) => {
    if (v) {
      errorText.value = "";
      nextTick(initEditor);
    } else {
      destroyEditor();
    }
  }
);

watch(
  () => props.modelValue,
  (v) => {
    if (editor && editor.getValue() !== v) editor.setValue(v || "");
  }
);

function initEditor() {
  destroyEditor();
  if (!hostRef.value) return;
  editor = codemirror(hostRef.value, {
    value: props.modelValue || "",
    mode: props.mode === "json" ? { name: "javascript", json: true } : props.mode === "sql" ? "text/x-sql" : props.mode === "html" ? "htmlmixed" : props.mode === "javascript" ? "javascript" : null,
    lineNumbers: true,
    lineWrapping: true,
    tabSize: 2,
    indentUnit: 2,
    gutters: ["CodeMirror-linenumbers"],
    extraKeys: {
      "Ctrl-S": () => confirm(),
      "Cmd-S": () => confirm(),
      Esc: () => close()
    }
  });
  editor.on("change", () => emit("update:modelValue", editor.getValue()));
}

function destroyEditor() {
  if (editor) {
    try {
      editor.toTextArea();
    } catch {
      // ignore
    }
    editor = null;
  }
  if (hostRef.value) hostRef.value.innerHTML = "";
}

function validate() {
  const value = editor ? editor.getValue() : props.modelValue;
  if (props.mode === "json") {
    try {
      JSON.parse(value || "{}");
      errorText.value = "";
      message.success("JSON 格式正确");
    } catch (e: any) {
      errorText.value = `JSON 无效：${e?.message || e}`;
      message.error(errorText.value);
    }
  } else if (props.mode === "javascript") {
    try {
      // eslint-disable-next-line no-new-func
      new Function(value || "");
      errorText.value = "";
      message.success("脚本语法正确");
    } catch (e: any) {
      errorText.value = `脚本无效：${e?.message || e}`;
      message.error(errorText.value);
    }
  } else {
    message.success("校验通过");
  }
}

function confirm() {
  const value = editor ? editor.getValue() : props.modelValue;
  emit("update:modelValue", value);
  emit("confirm", value);
  emit("update:open", false);
}

function close() {
  emit("update:open", false);
}

onBeforeUnmount(destroyEditor);
</script>

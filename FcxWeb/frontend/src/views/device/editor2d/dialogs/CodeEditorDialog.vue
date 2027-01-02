<template>
  <a-modal
    :open="open"
    :title="title || $t('editor.auto.codeEditor')"
    :width="fullscreen ? '96vw' : '760px'"
    :wrap-class-name="fullscreen ? 'code-editor-fullscreen' : ''"
    :footer="null"
    @cancel="close"
  >
    <div class="code-editor-dialog" :class="{ fullscreen }">
      <div class="code-editor-toolbar">
        <span class="code-editor-mode">{{ mode }}</span>
        <div class="code-editor-toolbar-actions">
          <a-button size="small" @click="validate">{{ $t('editor.auto.validateSyntax') }}</a-button>
          <a-button size="small" @click="fullscreen = !fullscreen">{{ fullscreen ? $t('editor.auto.exitFullscreen') : $t('editor.auto.fullscreen') }}</a-button>
        </div>
      </div>
      <div ref="hostRef" class="code-editor-host"></div>
      <div class="dialog-footer">
        <span v-if="errorText" class="code-editor-error">{{ errorText }}</span>
        <span v-else class="code-editor-hint">{{ $t('editor.auto.saveOrCancelHint') }}</span>
        <a-button @click="close">{{ $t('editor.auto.cancel') }}</a-button>
        <a-button type="primary" @click="confirm">{{ $t('editor.auto.confirm') }}</a-button>
      </div>
    </div>
  </a-modal>
</template>

<script setup lang="ts">
import { nextTick, onBeforeUnmount, ref, watch } from "vue";
import codemirror from "codemirror";
import { message } from "@/utils/feedback";
import { useI18nLocale } from "@/composables/useI18nLocale";
const { t } = useI18nLocale();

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
      message.success(t('editor.auto.jsonFormatIsValid'));
    } catch (e: any) {
      errorText.value = t('editor.auto.invalidJsonMessage', { p0: e?.message || e });
      message.error(errorText.value);
    }
  } else if (props.mode === "javascript") {
    try {
      // eslint-disable-next-line no-new-func
      new Function(value || "");
      errorText.value = "";
      message.success(t('editor.auto.scriptSyntaxIsValid'));
    } catch (e: any) {
      errorText.value = t('editor.auto.invalidScriptMessage', { p0: e?.message || e });
      message.error(errorText.value);
    }
  } else {
    message.success(t('editor.auto.validationPassed'));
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

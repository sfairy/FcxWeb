<template>

<div className="common-editor">
  <textarea v-model="editorValue" ref="__ref_textarea">
  </textarea>
</div>

</template>

<script setup lang="ts">
import { ref, computed, watch, provide, onMounted, onActivated, onBeforeUnmount, onUnmounted, onUpdated, onDeactivated, nextTick } from "vue";
import { useRoute, useRouter, onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat } from "@/composables/usePiniaCompat";
import { message, confirm, notification } from "@/utils/feedback";
import { eventBus } from "@/utils/event-bus";
import { createLegacyForm } from "@/composables/useForm";
import codemirror from "codemirror";
import type { DynamicValue } from "@/types/dynamic";
defineOptions({ name: "CommonEditor" });
const __propsDecl = defineProps({
  editorValue: {
    type: String,
    default: ""
  },
  language: {
    type: String,
    default: null
  },
  dHeight: {
    type: Number,
    default: 300
  }
});
const __emitDecl = defineEmits(["input","language-change"]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue { const parts = pathValue.split("."); let cur = obj; for (const part of parts) { if (cur == null) return undefined; cur = cur[part]; } return cur; }
const __route = useRoute();
const __router = useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = createPiniaCompat();
const __ref_textarea = ref(null);
const editorValue = computed(() => __propsDecl["editorValue"]);
const language = computed(() => __propsDecl["language"]);
const dHeight = computed(() => __propsDecl["dHeight"]);
const CommonEditor = ref(undefined);
const code = ref(undefined);
const coder = ref(undefined);
const mode = ref(undefined);
const theme = ref(undefined);
const modes = ref(undefined);
const coderOptions = computed(function() {
return {
  line: true,
  styleActiveLine: true,
  mode: "application/json",
  theme: "blackboard",
  tabSize: 1,
  fullScreen: false,
  lineNumbers: true,
  cursorHeight: 0.8,
  autoCloseBrackets: true,
  autoComplete: false,
  matchBrackets: true,
  lineWrapping: "wrap",
  showCursorWhenSelecting: true,
  smartIndent: true,
  completeSingle: false
};
});
function initialize() {
state.coder = codemirror.fromTextArea(state.$refs.textarea, state.coderOptions);
state.coder.on("inputRead", function () {
  state.coder.showHint();
});
state.editorValue || state.code ? state.setCodeContent(state.editorValue || state.code) : state.coder.setValue("");
state.coder.on("change", function (getValueValue?: DynamicValue) {
  state.code = getValueValue.getValue();
  state.$emit && state.$emit("input", state.code);
});
}
function setCodeContent(fieldValue) {
setTimeout(function () {
  fieldValue ? state.coder.setValue(fieldValue) : state.coder.setValue("");
}, 300);
}
function getCoder() {
return new Promise(function (fieldValue?: DynamicValue) {
  void function resolveValue() {
    state.coder ? fieldValue(state.coder) : setTimeout(resolveValue, 10);
  }();
});
}
function getLanguage(toLowerCaseValue) {
return state.modes.find(function (entryItem?: DynamicValue) {
  var normalizedText = toLowerCaseValue.toLowerCase(),
    normalizedText2 = entryItem.label.toLowerCase(),
    normalizedText3 = entryItem.value.toLowerCase();
  return normalizedText2 === normalizedText || normalizedText3 === normalizedText;
});
}
function changeMode(entryValue) {
state.coder.setOption("mode", "text/".concat(entryValue));
var normalizedText = state.getLanguage(entryValue).label.toLowerCase();
state.$emit("language-change", normalizedText);
}
const state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => createLegacyForm() }; }, 
  get editorValue() { return editorValue.value; },
  get language() { return language.value; },
  get dHeight() { return dHeight.value; },
  get CommonEditor() { return CommonEditor.value; },
  set CommonEditor(v: DynamicValue) { CommonEditor.value = v; },
  get code() { return code.value; },
  set code(v: DynamicValue) { code.value = v; },
  get coder() { return coder.value; },
  set coder(v: DynamicValue) { coder.value = v; },
  get mode() { return mode.value; },
  set mode(v: DynamicValue) { mode.value = v; },
  get theme() { return theme.value; },
  set theme(v: DynamicValue) { theme.value = v; },
  get modes() { return modes.value; },
  set modes(v: DynamicValue) { modes.value = v; },
  get coderOptions() { return coderOptions.value; },
  initialize: initialize,
  setCodeContent: setCodeContent,
  getCoder: getCoder,
  getLanguage: getLanguage,
  changeMode: changeMode,
};
const refsList: Record<string, DynamicValue> = { "textarea": __ref_textarea };
const refs = new Proxy({}, { get(_target, key) { if (typeof key !== "string") return undefined; const holder = refsList[key]; return holder ? holder.value : undefined; }, set(_target, key, value) { if (typeof key === "string" && refsList[key]) { refsList[key].value = value; return true; } return false; } });
  const __i18nProxy: DynamicValue = { get locale() { return __locale.value; }, set locale(v: DynamicValue) { __locale.value = v; }, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
CommonEditor.value = (false);
code.value = ("");
coder.value = (null);
mode.value = ("javascript");
theme.value = ("default");
modes.value = ([{
  value: "javascript",
  label: "Javascript"
}, {
  value: "x-java",
  label: "Java"
}, {
  value: "x-python",
  label: "Python"
}, {
  value: "x-sql",
  label: "SQL"
}, {
  value: "x-shell",
  label: "Shell"
}, {
  value: "x-powershell",
  label: "PowerShell"
}, {
  value: "x-php",
  label: "PHP"
}]);
watch(() => state["language"], function(newValue: DynamicValue, oldValue: DynamicValue) {
state.getCoder().then(function () {
  if (newValue) {
    var getLanguageValue = state.getLanguage(newValue);
    getLanguageValue && (state.mode = getLanguageValue.label, state.coder.setOption("mode", "text/".concat(getLanguageValue.value)));
  }
});
}, { immediate: true });
onMounted(function() {
state.initialize();
});
defineExpose(state);
</script>
<style src="@/styles/components/commoneditor.css"></style>

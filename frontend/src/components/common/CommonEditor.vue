<template>

<div className="common-editor">
  <textarea v-model="editorValue" ref="__ref_textarea">
  </textarea>
</div>

</template>

<script setup lang="ts">
import { ref as __ref, computed as __computed, watch as __watch, provide as __provide, onMounted as __onMounted, onActivated as __onActivated, onBeforeUnmount as __onBeforeUnmount, onUnmounted as __onUnmounted, onUpdated as __onUpdated, onDeactivated as __onDeactivated, nextTick as __nextTick } from "vue";
import { useRoute as __useRoute, useRouter as __useRouter, onBeforeRouteLeave as __onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat as __createPiniaCompat } from "@/composables/usePiniaCompat";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { eventBus as __eventBus } from "@/utils/event-bus";
import { createLegacyForm as __createLegacyForm } from "@/composables/useForm";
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
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createPiniaCompat();
const __ref_textarea = __ref(null);
const editorValue = __computed(() => __propsDecl["editorValue"]);
const language = __computed(() => __propsDecl["language"]);
const dHeight = __computed(() => __propsDecl["dHeight"]);
const CommonEditor = __ref(undefined);
const code = __ref(undefined);
const coder = __ref(undefined);
const mode = __ref(undefined);
const theme = __ref(undefined);
const modes = __ref(undefined);
const coderOptions = __computed(function() {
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
var componentInstanceSecondary = sfcVm;
sfcVm.coder = codemirror.fromTextArea(sfcVm.$refs.textarea, sfcVm.coderOptions);
sfcVm.coder.on("inputRead", function () {
  componentInstanceSecondary.coder.showHint();
});
sfcVm.editorValue || sfcVm.code ? sfcVm.setCodeContent(sfcVm.editorValue || sfcVm.code) : sfcVm.coder.setValue("");
sfcVm.coder.on("change", function (getValueValue?: DynamicValue) {
  componentInstanceSecondary.code = getValueValue.getValue();
  componentInstanceSecondary.$emit && componentInstanceSecondary.$emit("input", componentInstanceSecondary.code);
});
}
function setCodeContent(currentValue) {
var componentInstanceTertiary = sfcVm;
setTimeout(function () {
  currentValue ? componentInstanceTertiary.coder.setValue(currentValue) : componentInstanceTertiary.coder.setValue("");
}, 300);
}
function getCoder() {
var componentInstanceQuaternary = sfcVm;
return new Promise(function (fieldValue?: DynamicValue) {
  void function resolveValue() {
    componentInstanceQuaternary.coder ? fieldValue(componentInstanceQuaternary.coder) : setTimeout(resolveValue, 10);
  }();
});
}
function getLanguage(toLowerCaseValue) {
return sfcVm.modes.find(function (entryItem?: DynamicValue) {
  var normalizedText = toLowerCaseValue.toLowerCase(),
    normalizedTextSecondary = entryItem.label.toLowerCase(),
    normalizedTextTertiary = entryItem.value.toLowerCase();
  return normalizedTextSecondary === normalizedText || normalizedTextTertiary === normalizedText;
});
}
function changeMode(entryValue) {
sfcVm.coder.setOption("mode", "text/".concat(entryValue));
var normalizedTextQuaternary = sfcVm.getLanguage(entryValue).label.toLowerCase();
sfcVm.$emit("language-change", normalizedTextQuaternary);
}
const __state: Record<string, DynamicValue> = {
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
const __refsList: Record<string, DynamicValue> = { "textarea": __ref_textarea };
const __refs = new Proxy({}, { get(_target, key) { if (typeof key !== "string") return undefined; const holder = __refsList[key]; return holder ? holder.value : undefined; }, set(_target, key, value) { if (typeof key === "string" && __refsList[key]) { __refsList[key].value = value; return true; } return false; } });
const __i18nProxy: DynamicValue = { get locale() { return __locale.value; }, set locale(v: DynamicValue) { __locale.value = v; }, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
const sfcVm: DynamicValue = new Proxy(__state, {
  get(target, key) {
    if (typeof key !== "string") return undefined;
    if (key in target) return target[key];
    if (key === "$route") return __route;
    if (key === "$router") return __router;
    if (key === "$store") return __vuex.store;
    if (key === "$refs") return __refs;
    if (key === "$t") return __t;
    if (key === "$te") return __te;
    if (key === "$tc") return __t;
    if (key === "$i18n") return __i18nProxy;
    if (key === "$EventBus") return __eventBus;
    if (key === "$emit") return __emitDecl;
    if (key === "$form") return { createForm: () => __createLegacyForm() };
    return undefined;
  },
  set(target, key, value) {
    if (typeof key === "string") {
      const desc = Object.getOwnPropertyDescriptor(target, key);
      if (desc && desc.set) { (target as DynamicValue)[key] = value; return true; }
      if (!(key in target)) { target[key] = value; return true; }
    }
    return true;
  }
});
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
__watch(() => sfcVm["language"], function(newValue: DynamicValue, oldValue: DynamicValue) {
var componentInstance = sfcVm;
sfcVm.getCoder().then(function () {
  if (newValue) {
    var getLanguageValue = componentInstance.getLanguage(newValue);
    getLanguageValue && (componentInstance.mode = getLanguageValue.label, componentInstance.coder.setOption("mode", "text/".concat(getLanguageValue.value)));
  }
});
}, { immediate: true });
__onMounted(function() {
sfcVm.initialize();
});
defineExpose(sfcVm);
</script>
<style>
.week-mode{overflow:hidden;-webkit-filter:invert(80%);filter:invert(80%)}.beauty-scroll{-ms-overflow-style:none;position:relative}.beauty-scroll::-webkit-scrollbar{width:3px;height:1px}.beauty-scroll::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.beauty-scroll::-webkit-scrollbar-track{-webkit-box-shadow:inset 0 0 1px rgba(0,0,0,0);border-radius:3px;background:#87e8de}.ant-cascader-menu,.ant-select-dropdown-menu,.ant-select-tree{-ms-overflow-style:none}.ant-cascader-menu::-webkit-scrollbar,.ant-select-dropdown-menu::-webkit-scrollbar,.ant-select-tree::-webkit-scrollbar{width:3px;height:1px}.ant-cascader-menu::-webkit-scrollbar-thumb,.ant-select-dropdown-menu::-webkit-scrollbar-thumb,.ant-select-tree::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.ant-cascader-menu::-webkit-scrollbar-track,.ant-select-dropdown-menu::-webkit-scrollbar-track,.ant-select-tree::-webkit-scrollbar-track{border-radius:3px;background:#87e8de}.ant-cascader-menu::-webkit-scrollbar-button,.ant-select-dropdown-menu::-webkit-scrollbar-button,.ant-select-tree::-webkit-scrollbar-button{display:none;width:0;height:0}.split-right:not(:last-child){border-right:1px solid rgba(98,98,98,.2)}.disabled{cursor:not-allowed;color:rgba(0,0,0,.25);pointer-events:none}#nprogress{pointer-events:none}#nprogress .bar{background:#13c2c2;position:fixed;z-index:1031;top:0;left:0;width:100%;height:2px}#nprogress .peg{display:block;position:absolute;right:0;width:100px;height:100%;-webkit-box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;opacity:1;-webkit-transform:rotate(3deg) translateY(-4px);transform:rotate(3deg) translateY(-4px)}#nprogress .spinner{display:block;position:fixed;z-index:1031;top:15px;right:15px}#nprogress .spinner-icon{width:18px;height:18px;-webkit-box-sizing:border-box;box-sizing:border-box;border:2px solid transparent;border-top-color:#13c2c2;border-left-color:#13c2c2;border-radius:50%;-webkit-animation:nprogress-spinner-4c0d1130 .4s linear infinite;animation:nprogress-spinner-4c0d1130 .4s linear infinite}.nprogress-custom-parent{overflow:hidden;position:relative}.nprogress-custom-parent #nprogress .bar,.nprogress-custom-parent #nprogress .spinner{position:absolute}@-webkit-keyframes nprogress-spinner-4c0d1130{0%{-webkit-transform:rotate(0deg)}to{-webkit-transform:rotate(1turn)}}@keyframes nprogress-spinner-4c0d1130{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}}.common-editor{width:100%;height:100%}.common-editor .CodeMirror{direction:ltr;line-height:20px;width:100%;height:100%}.common-editor .CodeMirror-hints{z-index:9999!important}.common-editor .custom-class .CodeMirror{width:100%}.CodeMirror-hints{z-index:1000}.week-mode{overflow:hidden;-webkit-filter:invert(80%);filter:invert(80%)}.beauty-scroll{-ms-overflow-style:none;position:relative}.beauty-scroll::-webkit-scrollbar{width:3px;height:1px}.beauty-scroll::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.beauty-scroll::-webkit-scrollbar-track{-webkit-box-shadow:inset 0 0 1px rgba(0,0,0,0);border-radius:3px;background:#87e8de}.ant-cascader-menu,.ant-select-dropdown-menu,.ant-select-tree{-ms-overflow-style:none}.ant-cascader-menu::-webkit-scrollbar,.ant-select-dropdown-menu::-webkit-scrollbar,.ant-select-tree::-webkit-scrollbar{width:3px;height:1px}.ant-cascader-menu::-webkit-scrollbar-thumb,.ant-select-dropdown-menu::-webkit-scrollbar-thumb,.ant-select-tree::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.ant-cascader-menu::-webkit-scrollbar-track,.ant-select-dropdown-menu::-webkit-scrollbar-track,.ant-select-tree::-webkit-scrollbar-track{border-radius:3px;background:#87e8de}.ant-cascader-menu::-webkit-scrollbar-button,.ant-select-dropdown-menu::-webkit-scrollbar-button,.ant-select-tree::-webkit-scrollbar-button{display:none;width:0;height:0}.split-right:not(:last-child){border-right:1px solid rgba(98,98,98,.2)}.disabled{cursor:not-allowed;color:rgba(0,0,0,.25);pointer-events:none}#nprogress{pointer-events:none}#nprogress .bar{background:#13c2c2;position:fixed;z-index:1031;top:0;left:0;width:100%;height:2px}#nprogress .peg{display:block;position:absolute;right:0;width:100px;height:100%;-webkit-box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;opacity:1;-webkit-transform:rotate(3deg) translateY(-4px);transform:rotate(3deg) translateY(-4px)}#nprogress .spinner{display:block;position:fixed;z-index:1031;top:15px;right:15px}#nprogress .spinner-icon{width:18px;height:18px;-webkit-box-sizing:border-box;box-sizing:border-box;border:2px solid transparent;border-top-color:#13c2c2;border-left-color:#13c2c2;border-radius:50%;-webkit-animation:nprogress-spinner-56e4b4d4 .4s linear infinite;animation:nprogress-spinner-56e4b4d4 .4s linear infinite}.nprogress-custom-parent{overflow:hidden;position:relative}.nprogress-custom-parent #nprogress .bar,.nprogress-custom-parent #nprogress .spinner{position:absolute}@-webkit-keyframes nprogress-spinner-56e4b4d4{0%{-webkit-transform:rotate(0deg)}to{-webkit-transform:rotate(1turn)}}@keyframes nprogress-spinner-56e4b4d4{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}} .fullscreen-btn{position:fixed;bottom:20px;right:20px;z-index:9999} .editor-fullscreen{position:fixed;top:0;left:0;right:0;bottom:0;height:auto;z-index:9000} .search{margin-bottom:54px} .ant-form-item, .ant-row .ant-form-item{margin-bottom:1px} .fold{width:calc(100% - 216px);display:inline-block} .operator{margin-bottom:18px}@media screen and (max-width:900px){.fold{width:100%}} .ant-form-item{margin-bottom:10px} .ant-table-thead>tr>th{padding:10px 10px;overflow-wrap:break-word} .ant-table-tbody>tr>td{padding:7px 5px;overflow-wrap:break-word} .ant-table-thead>tr>th{color:#909399;font-weight:500;text-align:left;-webkit-transition:background .3s ease;transition:background .3s ease}
</style>

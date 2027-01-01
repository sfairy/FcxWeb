<template>
<div className="common-editor">
  <textarea v-model="editorValue" ref="textarea">
  </textarea>
</div>
</template>

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import codemirror from "codemirror";
export default defineLooseComponent({
  name: "CommonEditor",
  props: {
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
  },
  data: function(this: any) {
    return {
      CommonEditor: false,
      code: "",
      coder: null,
      mode: "javascript",
      theme: "default",
      modes: [{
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
      }]
    };
  },
  watch: {
    language: {
      handler: function(this: any, itemValue?: any) {
        var componentInstance = this;
        this.getCoder().then(function(this: any) {
          if (itemValue) {
            var getLanguageValue = componentInstance.getLanguage(itemValue);
            getLanguageValue && (componentInstance.mode = getLanguageValue.label, componentInstance.coder.setOption("mode", "text/".concat(getLanguageValue.value)));
          }
        });
      },
      immediate: true
    }
  },
  computed: {
    coderOptions: function(this: any) {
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
    }
  },
  mounted: function(this: any) {
    this.initialize();
  },
  methods: {
    initialize: function(this: any) {
      var componentInstanceSecondary = this;
      this.coder = codemirror.fromTextArea(this.$refs.textarea, this.coderOptions);
      this.coder.on("inputRead", function(this: any) {
        componentInstanceSecondary.coder.showHint();
      });
      this.editorValue || this.code ? this.setCodeContent(this.editorValue || this.code) : this.coder.setValue("");
      this.coder.on("change", function(this: any, getValueValue?: any) {
        componentInstanceSecondary.code = getValueValue.getValue();
        componentInstanceSecondary.$emit && componentInstanceSecondary.$emit("input", componentInstanceSecondary.code);
      });
    },
    setCodeContent: function(this: any, currentValue?: any) {
      var componentInstanceTertiary = this;
      setTimeout(function(this: any) {
        currentValue ? componentInstanceTertiary.coder.setValue(currentValue) : componentInstanceTertiary.coder.setValue("");
      }, 300);
    },
    getCoder: function(this: any) {
      var componentInstanceQuaternary = this;
      return new Promise(function(this: any, fieldValue?: any) {
        void function resolveValue(this: any) {
          componentInstanceQuaternary.coder ? fieldValue(componentInstanceQuaternary.coder) : setTimeout(resolveValue, 10);
        }();
      });
    },
    getLanguage: function(this: any, toLowerCaseValue?: any) {
      return this.modes.find(function(this: any, entryItem?: any) {
        var normalizedText = toLowerCaseValue.toLowerCase(),
          normalizedTextSecondary = entryItem.label.toLowerCase(),
          normalizedTextTertiary = entryItem.value.toLowerCase();
        return normalizedTextSecondary === normalizedText || normalizedTextTertiary === normalizedText;
      });
    },
    changeMode: function(this: any, entryValue?: any) {
      this.coder.setOption("mode", "text/".concat(entryValue));
      var normalizedTextQuaternary = this.getLanguage(entryValue).label.toLowerCase();
      this.$emit("language-change", normalizedTextQuaternary);
    }
  }
});
</script>
<style>
.week-mode[data-v-4c0d1130]{overflow:hidden;-webkit-filter:invert(80%);filter:invert(80%)}.beauty-scroll[data-v-4c0d1130]{-ms-overflow-style:none;position:relative}.beauty-scroll[data-v-4c0d1130]::-webkit-scrollbar{width:3px;height:1px}.beauty-scroll[data-v-4c0d1130]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.beauty-scroll[data-v-4c0d1130]::-webkit-scrollbar-track{-webkit-box-shadow:inset 0 0 1px rgba(0,0,0,0);border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-4c0d1130],.ant-select-dropdown-menu[data-v-4c0d1130],.ant-select-tree[data-v-4c0d1130]{-ms-overflow-style:none}.ant-cascader-menu[data-v-4c0d1130]::-webkit-scrollbar,.ant-select-dropdown-menu[data-v-4c0d1130]::-webkit-scrollbar,.ant-select-tree[data-v-4c0d1130]::-webkit-scrollbar{width:3px;height:1px}.ant-cascader-menu[data-v-4c0d1130]::-webkit-scrollbar-thumb,.ant-select-dropdown-menu[data-v-4c0d1130]::-webkit-scrollbar-thumb,.ant-select-tree[data-v-4c0d1130]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.ant-cascader-menu[data-v-4c0d1130]::-webkit-scrollbar-track,.ant-select-dropdown-menu[data-v-4c0d1130]::-webkit-scrollbar-track,.ant-select-tree[data-v-4c0d1130]::-webkit-scrollbar-track{border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-4c0d1130]::-webkit-scrollbar-button,.ant-select-dropdown-menu[data-v-4c0d1130]::-webkit-scrollbar-button,.ant-select-tree[data-v-4c0d1130]::-webkit-scrollbar-button{display:none;width:0;height:0}.split-right[data-v-4c0d1130]:not(:last-child){border-right:1px solid rgba(98,98,98,.2)}.disabled[data-v-4c0d1130]{cursor:not-allowed;color:rgba(0,0,0,.25);pointer-events:none}#nprogress[data-v-4c0d1130]{pointer-events:none}#nprogress .bar[data-v-4c0d1130]{background:#13c2c2;position:fixed;z-index:1031;top:0;left:0;width:100%;height:2px}#nprogress .peg[data-v-4c0d1130]{display:block;position:absolute;right:0;width:100px;height:100%;-webkit-box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;opacity:1;-webkit-transform:rotate(3deg) translateY(-4px);transform:rotate(3deg) translateY(-4px)}#nprogress .spinner[data-v-4c0d1130]{display:block;position:fixed;z-index:1031;top:15px;right:15px}#nprogress .spinner-icon[data-v-4c0d1130]{width:18px;height:18px;-webkit-box-sizing:border-box;box-sizing:border-box;border:2px solid transparent;border-top-color:#13c2c2;border-left-color:#13c2c2;border-radius:50%;-webkit-animation:nprogress-spinner-4c0d1130 .4s linear infinite;animation:nprogress-spinner-4c0d1130 .4s linear infinite}.nprogress-custom-parent[data-v-4c0d1130]{overflow:hidden;position:relative}.nprogress-custom-parent #nprogress .bar[data-v-4c0d1130],.nprogress-custom-parent #nprogress .spinner[data-v-4c0d1130]{position:absolute}@-webkit-keyframes nprogress-spinner-4c0d1130{0%{-webkit-transform:rotate(0deg)}to{-webkit-transform:rotate(1turn)}}@keyframes nprogress-spinner-4c0d1130{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}}.common-editor[data-v-4c0d1130]{width:100%;height:100%}.common-editor .CodeMirror[data-v-4c0d1130]{direction:ltr;line-height:20px;width:100%;height:100%}.common-editor .CodeMirror-hints[data-v-4c0d1130]{z-index:9999!important}.common-editor .custom-class .CodeMirror[data-v-4c0d1130]{width:100%}.CodeMirror-hints[data-v-4c0d1130]{z-index:1000}.week-mode[data-v-56e4b4d4]{overflow:hidden;-webkit-filter:invert(80%);filter:invert(80%)}.beauty-scroll[data-v-56e4b4d4]{-ms-overflow-style:none;position:relative}.beauty-scroll[data-v-56e4b4d4]::-webkit-scrollbar{width:3px;height:1px}.beauty-scroll[data-v-56e4b4d4]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.beauty-scroll[data-v-56e4b4d4]::-webkit-scrollbar-track{-webkit-box-shadow:inset 0 0 1px rgba(0,0,0,0);border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-56e4b4d4],.ant-select-dropdown-menu[data-v-56e4b4d4],.ant-select-tree[data-v-56e4b4d4]{-ms-overflow-style:none}.ant-cascader-menu[data-v-56e4b4d4]::-webkit-scrollbar,.ant-select-dropdown-menu[data-v-56e4b4d4]::-webkit-scrollbar,.ant-select-tree[data-v-56e4b4d4]::-webkit-scrollbar{width:3px;height:1px}.ant-cascader-menu[data-v-56e4b4d4]::-webkit-scrollbar-thumb,.ant-select-dropdown-menu[data-v-56e4b4d4]::-webkit-scrollbar-thumb,.ant-select-tree[data-v-56e4b4d4]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.ant-cascader-menu[data-v-56e4b4d4]::-webkit-scrollbar-track,.ant-select-dropdown-menu[data-v-56e4b4d4]::-webkit-scrollbar-track,.ant-select-tree[data-v-56e4b4d4]::-webkit-scrollbar-track{border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-56e4b4d4]::-webkit-scrollbar-button,.ant-select-dropdown-menu[data-v-56e4b4d4]::-webkit-scrollbar-button,.ant-select-tree[data-v-56e4b4d4]::-webkit-scrollbar-button{display:none;width:0;height:0}.split-right[data-v-56e4b4d4]:not(:last-child){border-right:1px solid rgba(98,98,98,.2)}.disabled[data-v-56e4b4d4]{cursor:not-allowed;color:rgba(0,0,0,.25);pointer-events:none}#nprogress[data-v-56e4b4d4]{pointer-events:none}#nprogress .bar[data-v-56e4b4d4]{background:#13c2c2;position:fixed;z-index:1031;top:0;left:0;width:100%;height:2px}#nprogress .peg[data-v-56e4b4d4]{display:block;position:absolute;right:0;width:100px;height:100%;-webkit-box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;opacity:1;-webkit-transform:rotate(3deg) translateY(-4px);transform:rotate(3deg) translateY(-4px)}#nprogress .spinner[data-v-56e4b4d4]{display:block;position:fixed;z-index:1031;top:15px;right:15px}#nprogress .spinner-icon[data-v-56e4b4d4]{width:18px;height:18px;-webkit-box-sizing:border-box;box-sizing:border-box;border:2px solid transparent;border-top-color:#13c2c2;border-left-color:#13c2c2;border-radius:50%;-webkit-animation:nprogress-spinner-56e4b4d4 .4s linear infinite;animation:nprogress-spinner-56e4b4d4 .4s linear infinite}.nprogress-custom-parent[data-v-56e4b4d4]{overflow:hidden;position:relative}.nprogress-custom-parent #nprogress .bar[data-v-56e4b4d4],.nprogress-custom-parent #nprogress .spinner[data-v-56e4b4d4]{position:absolute}@-webkit-keyframes nprogress-spinner-56e4b4d4{0%{-webkit-transform:rotate(0deg)}to{-webkit-transform:rotate(1turn)}}@keyframes nprogress-spinner-56e4b4d4{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}}[data-v-56e4b4d4] .fullscreen-btn{position:fixed;bottom:20px;right:20px;z-index:9999}[data-v-56e4b4d4] .editor-fullscreen{position:fixed;top:0;left:0;right:0;bottom:0;height:auto;z-index:9000}[data-v-56e4b4d4] .search{margin-bottom:54px}[data-v-56e4b4d4] .ant-form-item,[data-v-56e4b4d4] .ant-row .ant-form-item{margin-bottom:1px}[data-v-56e4b4d4] .fold{width:calc(100% - 216px);display:inline-block}[data-v-56e4b4d4] .operator{margin-bottom:18px}@media screen and (max-width:900px){.fold[data-v-56e4b4d4]{width:100%}}[data-v-56e4b4d4] .ant-form-item{margin-bottom:10px}[data-v-56e4b4d4] .ant-table-thead>tr>th{padding:10px 10px;overflow-wrap:break-word}[data-v-56e4b4d4] .ant-table-tbody>tr>td{padding:7px 5px;overflow-wrap:break-word}[data-v-56e4b4d4] .ant-table-thead>tr>th{color:#909399;font-weight:500;text-align:left;-webkit-transition:background .3s ease;transition:background .3s ease}
</style>

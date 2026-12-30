<template>
<div className="common-editor">
  <textarea v-model="value" ref="textarea" @input="(inputEvent) => { inputEvent.target.composing||(value=inputEvent.target.value); }">
  </textarea>
</div>
</template>

<script>import * as codemirror from "@/constants/modules/codemirror.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
export default {
  name: "CommonEditor",
  props: {
    value: {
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
  data: function () {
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
      handler: function (itemValue) {
        var componentInstance = this;
        this.getCoder().then(function () {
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
    coderOptions: function () {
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
  mounted: function () {
    this.initialize();
  },
  methods: {
    initialize: function () {
      var componentInstance2 = this;
      this.coder = codemirror.fromTextArea(this.$refs.textarea, this.coderOptions);
      this.coder.on("inputRead", function () {
        componentInstance2.coder.showHint();
      });
      this.value || this.code ? this.setCodeContent(this.value || this.code) : this.coder.setValue("");
      this.coder.on("change", function (getValueValue) {
        componentInstance2.code = getValueValue.getValue();
        componentInstance2.$emit && componentInstance2.$emit("input", componentInstance2.code);
      });
    },
    setCodeContent: function (currentValue) {
      var componentInstance3 = this;
      setTimeout(function () {
        currentValue ? componentInstance3.coder.setValue(currentValue) : componentInstance3.coder.setValue("");
      }, 300);
    },
    getCoder: function () {
      var componentInstance4 = this;
      return new Promise(function (fieldValue) {
        !function resolveValue() {
          componentInstance4.coder ? fieldValue(componentInstance4.coder) : setTimeout(resolveValue, 10);
        }();
      });
    },
    getLanguage: function (toLowerCaseValue) {
      return this.modes.find(function (item) {
        var normalizedText = toLowerCaseValue.toLowerCase(),
          normalizedText2 = item.label.toLowerCase(),
          normalizedText3 = item.value.toLowerCase();
        return normalizedText2 === normalizedText || normalizedText3 === normalizedText;
      });
    },
    changeMode: function (entryValue) {
      this.coder.setOption("mode", "text/".concat(entryValue));
      var normalizedText4 = this.getLanguage(entryValue).label.toLowerCase();
      this.$emit("language-change", normalizedText4);
    }
  }
};</script>
<style src="@/styles/chunks/chunk-7a570b72.css"></style>

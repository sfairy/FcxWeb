<template>
<div className="common-editor">
  <textarea v-model="value" ref="&quot;textarea&quot;" @input="(event201) => { event201.target.composing||(value=event201.target.value); }">
  </textarea>
</div>
</template>

<script>import * as module_152 from "@/constants/modules/56b3.js";
import * as module_154 from "@/utils/modules/2877.js";
import * as __inline_884c from "@/constants/modules/884c.js";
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
      handler: function (param163) {
        var vm164 = this;
        this.getCoder().then(function () {
          if (param163) {
            var local167 = vm164.getLanguage(param163);
            local167 && (vm164.mode = local167.label, vm164.coder.setOption("mode", "text/".concat(local167.value)));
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
      var vm169 = this;
      this.coder = module_152.fromTextArea(this.$refs.textarea, this.coderOptions);
      this.coder.on("inputRead", function () {
        vm169.coder.showHint();
      });
      this.value || this.code ? this.setCodeContent(this.value || this.code) : this.coder.setValue("");
      this.coder.on("change", function (param171) {
        vm169.code = param171.getValue();
        vm169.$emit && vm169.$emit("input", vm169.code);
      });
    },
    setCodeContent: function (param173) {
      var vm174 = this;
      setTimeout(function () {
        param173 ? vm174.coder.setValue(param173) : vm174.coder.setValue("");
      }, 300);
    },
    getCoder: function () {
      var vm177 = this;
      return new Promise(function (param179) {
        !function fn181() {
          vm177.coder ? param179(vm177.coder) : setTimeout(fn181, 10);
        }();
      });
    },
    getLanguage: function (param183) {
      return this.modes.find(function (param185) {
        var local186 = param183.toLowerCase(),
          local187 = param185.label.toLowerCase(),
          local188 = param185.value.toLowerCase();
        return local187 === local186 || local188 === local186;
      });
    },
    changeMode: function (param193) {
      this.coder.setOption("mode", "text/".concat(param193));
      var local194 = this.getLanguage(param193).label.toLowerCase();
      this.$emit("language-change", local194);
    }
  }
};</script>
<style src="@/styles/chunks/chunk-7a570b72.css"></style>

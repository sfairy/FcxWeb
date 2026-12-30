<template>
<div className="common-editor">
  <textarea v-model="value" ref="&quot;textarea&quot;" @input="(event53) => { event53.target.composing||(value=event53.target.value); }">
  </textarea>
</div>
</template>

<script>import * as module_4 from "@/constants/modules/56b3.js";
import * as module_6 from "@/utils/modules/2877.js";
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
      handler: function (param15) {
        var vm16 = this;
        this.getCoder().then(function () {
          if (param15) {
            var local19 = vm16.getLanguage(param15);
            local19 && (vm16.mode = local19.label, vm16.coder.setOption("mode", "text/".concat(local19.value)));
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
      var vm21 = this;
      this.coder = module_4.fromTextArea(this.$refs.textarea, this.coderOptions);
      this.coder.on("inputRead", function () {
        vm21.coder.showHint();
      });
      this.value || this.code ? this.setCodeContent(this.value || this.code) : this.coder.setValue("");
      this.coder.on("change", function (param23) {
        vm21.code = param23.getValue();
        vm21.$emit && vm21.$emit("input", vm21.code);
      });
    },
    setCodeContent: function (param25) {
      var vm26 = this;
      setTimeout(function () {
        param25 ? vm26.coder.setValue(param25) : vm26.coder.setValue("");
      }, 300);
    },
    getCoder: function () {
      var vm29 = this;
      return new Promise(function (param31) {
        !function fn33() {
          vm29.coder ? param31(vm29.coder) : setTimeout(fn33, 10);
        }();
      });
    },
    getLanguage: function (param35) {
      return this.modes.find(function (param37) {
        var local38 = param35.toLowerCase(),
          local39 = param37.label.toLowerCase(),
          local40 = param37.value.toLowerCase();
        return local39 === local38 || local40 === local38;
      });
    },
    changeMode: function (param45) {
      this.coder.setOption("mode", "text/".concat(param45));
      var local46 = this.getLanguage(param45).label.toLowerCase();
      this.$emit("language-change", local46);
    }
  }
};</script>
<style src="@/styles/chunks/chunk-19ce8902.css"></style>

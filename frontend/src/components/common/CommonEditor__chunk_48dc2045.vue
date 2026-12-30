<template>
<div className="common-editor">
  <textarea v-model="value" ref="&quot;textarea&quot;" @input="(event59) => { event59.target.composing||(value=event59.target.value); }">
  </textarea>
</div>
</template>

<script>import * as module_10 from "@/constants/modules/56b3.js";
import * as module_12 from "@/utils/modules/2877.js";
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
      handler: function (param21) {
        var vm22 = this;
        this.getCoder().then(function () {
          if (param21) {
            var local25 = vm22.getLanguage(param21);
            local25 && (vm22.mode = local25.label, vm22.coder.setOption("mode", "text/".concat(local25.value)));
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
      var vm27 = this;
      this.coder = module_10.fromTextArea(this.$refs.textarea, this.coderOptions);
      this.coder.on("inputRead", function () {
        vm27.coder.showHint();
      });
      this.value || this.code ? this.setCodeContent(this.value || this.code) : this.coder.setValue("");
      this.coder.on("change", function (param29) {
        vm27.code = param29.getValue();
        vm27.$emit && vm27.$emit("input", vm27.code);
      });
    },
    setCodeContent: function (param31) {
      var vm32 = this;
      setTimeout(function () {
        param31 ? vm32.coder.setValue(param31) : vm32.coder.setValue("");
      }, 300);
    },
    getCoder: function () {
      var vm35 = this;
      return new Promise(function (param37) {
        !function fn39() {
          vm35.coder ? param37(vm35.coder) : setTimeout(fn39, 10);
        }();
      });
    },
    getLanguage: function (param41) {
      return this.modes.find(function (param43) {
        var local44 = param41.toLowerCase(),
          local45 = param43.label.toLowerCase(),
          local46 = param43.value.toLowerCase();
        return local45 === local44 || local46 === local44;
      });
    },
    changeMode: function (param51) {
      this.coder.setOption("mode", "text/".concat(param51));
      var local52 = this.getLanguage(param51).label.toLowerCase();
      this.$emit("language-change", local52);
    }
  }
};</script>
<style src="@/styles/chunks/chunk-48dc2045.css"></style>

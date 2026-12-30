<template>
<div className="common-editor">
  <textarea v-model="value" ref="&quot;textarea&quot;" @input="(event391) => { event391.target.composing||(value=event391.target.value); }">
  </textarea>
</div>
</template>

<script>import * as module_342 from "@/constants/modules/56b3.js";
import * as module_344 from "@/utils/modules/2877.js";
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
      handler: function (param353) {
        var vm354 = this;
        this.getCoder().then(function () {
          if (param353) {
            var local357 = vm354.getLanguage(param353);
            local357 && (vm354.mode = local357.label, vm354.coder.setOption("mode", "text/".concat(local357.value)));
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
      var vm359 = this;
      this.coder = module_342.fromTextArea(this.$refs.textarea, this.coderOptions);
      this.coder.on("inputRead", function () {
        vm359.coder.showHint();
      });
      this.value || this.code ? this.setCodeContent(this.value || this.code) : this.coder.setValue("");
      this.coder.on("change", function (param361) {
        vm359.code = param361.getValue();
        vm359.$emit && vm359.$emit("input", vm359.code);
      });
    },
    setCodeContent: function (param363) {
      var vm364 = this;
      setTimeout(function () {
        param363 ? vm364.coder.setValue(param363) : vm364.coder.setValue("");
      }, 300);
    },
    getCoder: function () {
      var vm367 = this;
      return new Promise(function (param369) {
        !function fn371() {
          vm367.coder ? param369(vm367.coder) : setTimeout(fn371, 10);
        }();
      });
    },
    getLanguage: function (param373) {
      return this.modes.find(function (param375) {
        var local376 = param373.toLowerCase(),
          local377 = param375.label.toLowerCase(),
          local378 = param375.value.toLowerCase();
        return local377 === local376 || local378 === local376;
      });
    },
    changeMode: function (param383) {
      this.coder.setOption("mode", "text/".concat(param383));
      var local384 = this.getLanguage(param383).label.toLowerCase();
      this.$emit("language-change", local384);
    }
  }
};</script>
<style src="@/styles/chunks/chunk-3b168c95.css"></style>

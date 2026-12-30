// Recovered external module daf8 (mapped from original bundle evidence).
// Extracted shared module daf8
import * as module_237 from "@/utils/modules/2877";
var record236 = {
    props: {
      showWordLimit: {
        type: Boolean,
        default: false
      }
    },
    model: {
      prop: "value",
      event: "change"
    },
    computed: {
      textLength: function () {
        return (this.$attrs.value || "").length;
      }
    },
    methods: {
      onChange: function (param245) {
        this.$emit("change", param245.target.value);
      }
    }
  },
  local238 = module_237.a(record236, function () {
    var vm247 = this,
      local248 = vm247._self._c;
    return local248("div", {
      staticClass: "textarea-wrapper"
    }, [local248("a-textarea", vm247._b({
      staticClass: "m-textarea",
      on: {
        change: vm247.onChange
      },
      model: {
        value: vm247.$attrs.value,
        callback: function (param251) {
          vm247.$set(vm247.$attrs, "value", param251);
        },
        expression: "$attrs.value"
      }
    }, "a-textarea", vm247.$attrs, false)), vm247.showWordLimit ? local248("span", {
      staticClass: "m-count"
    }, [vm247._v(vm247._s(vm247.textLength) + "/"), vm247.$attrs.maxLength ? [vm247._v(vm247._s(vm247.$attrs.maxLength))] : vm247._e()], 2) : vm247._e()], 1);
  }, [], false, null, "b9c09c60", null);
export default local238.exports;

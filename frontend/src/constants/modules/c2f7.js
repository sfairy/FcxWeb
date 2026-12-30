// Recovered external module c2f7 (mapped from original bundle evidence).
// Extracted shared module c2f7
import * as module_241 from "@/utils/modules/2877";
var record240 = {
    name: "VueHoverMask",
    methods: {
      handleClick: function () {
        this.$emit("click");
      }
    }
  },
  local242 = module_241.a(record240, function () {
    var vm249 = this,
      local250 = vm249._self._c;
    return local250("div", {
      staticClass: "vue-hover-mask"
    }, [vm249._t("default"), local250("span", {
      staticClass: "vue-hover-mask_action",
      on: {
        click: vm249.handleClick
      }
    }, [vm249._t("action")], 2)], 2);
  }, [], false, null, null, null);
export default local242.exports;

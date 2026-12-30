// Recovered external module d808 (mapped from original bundle evidence).
// Extracted shared module d808
import * as module_134 from "@/constants/modules/5530";
import * as module_135 from "@/utils/modules/613e";
import * as module_136 from "@/constants/modules/2f62";
import * as module_138 from "@/utils/modules/2877";
var record137 = {
    name: "CommonLayout",
    components: {
      PageFooter: module_135.a
    },
    computed: module_134.a({}, module_136.e("setting", ["footerLinks", "copyright"]))
  },
  local139 = module_138.a(record137, function () {
    var vm149 = this,
      local150 = vm149._self._c;
    return local150("div", {
      staticClass: "common-layout"
    }, [local150("div", {
      staticClass: "content"
    }, [vm149._t("default")], 2), local150("page-footer", {
      attrs: {
        "link-list": vm149.footerLinks,
        copyright: vm149.copyright
      }
    })], 1);
  }, [], false, null, "63c094a6", null);
export default local139.exports;

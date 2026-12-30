// Recovered webpack module ea78 from chunk-d1f5f36c.
// Extracted shared module ea78
import * as module_16 from "@/constants/modules/5530";
import * as module_17 from "@/constants/routes";
import * as module_18 from "@/api/services/b775";
var handler19 = function (param43) {
    return module_18.g(module_17.FINS_MODEL_ADD, module_18.b.POST, param43);
  },
  handler20 = function (param45) {
    return module_18.g(module_17.FINS_MODEL_DEL, module_18.b.POST, param45);
  },
  handler21 = function (param47) {
    return module_18.g(module_17.FINS_MODEL_EDIT, module_18.b.POST, param47);
  },
  handler22 = function (param49) {
    return module_18.g(module_17.FINS_MODEL_LIST, module_18.b.POST, param49);
  },
  handler23 = function (param51) {
    return module_18.g(module_17.FINS_DATA_ADD, module_18.b.POST, param51);
  },
  handler24 = function (param53) {
    return module_18.g(module_17.FINS_DATA_DEL, module_18.b.POST, param53);
  },
  handler25 = function (param55) {
    return module_18.g(module_17.FINS_DATA_EDIT, module_18.b.POST, param55);
  },
  handler26 = function (param57) {
    return module_18.g(module_17.FINS_DATA_LIST, module_18.b.POST, param57);
  },
  handler27 = function (param59, param60) {
    var local61 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
    return module_18.g("".concat(module_17.FINS_DATA_IMPORT, "/").concat(encodeURIComponent(param59)), module_18.b.POST, param60, module_16.a({
      timeout: 120000
    }, local61));
  };
export { handler19 as f };
export { handler20 as g };
export { handler21 as h };
export { handler22 as i };
export { handler23 as a };
export { handler24 as b };
export { handler25 as c };
export { handler26 as e };
export { handler27 as d };

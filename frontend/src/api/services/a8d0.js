// Recovered webpack module a8d0 from chunk-399678a0.
// Extracted shared module a8d0
import * as module_306 from "@/utils/runtime/c7eb";
import * as module_307 from "@/utils/runtime/1da1";
import * as module_308 from "@/constants/routes";
import * as module_309 from "@/api/services/b775";
function fn310() {
  return fn311.apply(this, arguments);
}
function fn311() {
  return (fn311 = module_307.a(module_306.a().mark(function fn325() {
    return module_306.a().wrap(function (param327) {
      for (;;) switch (param327.prev = param327.next) {
        case 0:
          return param327.abrupt("return", module_309.g(module_308.SYSTEMIMAGELIST, module_309.b.POST));
        case 1:
        case "end":
          return param327.stop();
      }
    }, fn325);
  }))).apply(this, arguments);
}
function fn312(param329) {
  return fn313.apply(this, arguments);
}
function fn313() {
  return (fn313 = module_307.a(module_306.a().mark(function fn332(param331) {
    return module_306.a().wrap(function (param335) {
      for (;;) switch (param335.prev = param335.next) {
        case 0:
          return param335.abrupt("return", module_309.g(module_308.SYSTEMIMAGEDEL, module_309.b.POST, param331));
        case 1:
        case "end":
          return param335.stop();
      }
    }, fn332);
  }))).apply(this, arguments);
}
export { fn310 as b };
export { fn312 as a };

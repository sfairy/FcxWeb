// Recovered webpack module 7278 from chunk-df2dd9fc.
import { interopDefault as __interopDefault } from "@/utils/runtime";
// Extracted shared module 7278
import * as module_10 from "@/constants/modules/7f45";
import * as module_12 from "@/utils/modules/cadb";
const local11 = __interopDefault(module_10.a !== undefined ? module_10.a : module_10.default !== undefined ? module_10.default : module_10);
var local13 = "YYYY-MM-DD",
  local14 = "YYYY-MM-DD HH:mm:ss";
function fn15() {
  return local11.a.tz(module_12.e()).startOf("day");
}
function fn16() {
  return local11.a.tz(module_12.e());
}
function fn17(param35) {
  var local36 = module_12.e();
  return local11.a.isMoment(param35) ? local11.a.tz([param35.year(), param35.month(), param35.date(), param35.hour(), param35.minute(), param35.second(), param35.millisecond()], local36) : param35 instanceof Date ? local11.a.tz([param35.getFullYear(), param35.getMonth(), param35.getDate(), param35.getHours(), param35.getMinutes(), param35.getSeconds(), param35.getMilliseconds()], local36) : local11.a.tz(param35, [local14, local13], true, local36);
}
function fn18(param39) {
  var local40 = null == param39 ? fn15() : fn17(param39);
  return local40.isValid() ? [local40.clone().startOf("isoWeek").format(local13), local40.clone().endOf("isoWeek").format(local13)] : [];
}
function fn19(param43) {
  var local44 = null == param43 ? fn15() : fn17(param43);
  return local44.isValid() ? [local44.clone().subtract(1, "day").startOf("day"), local44.clone().endOf("day")] : [];
}
function fn20(param47) {
  if (!Array.isArray(param47) || param47.length !== 2) return [];
  var local48 = fn17(param47[0]),
    local49 = fn17(param47[1]);
  return local48.isValid() && local49.isValid() ? [local48.format(local14), local49.format(local14)] : [];
}
export { fn16 as d };
export { fn18 as c };
export { fn19 as b };
export { fn20 as a };

// Recovered webpack module 7278 from chunk-df2dd9fc.
import { interopDefault } from "@/utils/runtime";
// Extracted shared module 7278
import * as momentTimezone2 from "@/constants/modules/momentTimezone";
import * as dateTime from "@/utils/modules/dateTime";
const computedValue = interopDefault(momentTimezone2.momentTimezone !== undefined ? momentTimezone2.momentTimezone : momentTimezone2.default !== undefined ? momentTimezone2.default : momentTimezone2);
var textValue = "YYYY-MM-DD",
  textValue2 = "YYYY-MM-DD HH:mm:ss";
function tzResult() {
  return computedValue.tz(dateTime.getCurrentTimezone()).startOf("day");
}
function getCurrentTimezoneMoment2() {
  return computedValue.tz(dateTime.getCurrentTimezone());
}
function isMomentResult(yearValue) {
  var getCurrentTimezoneValue = dateTime.getCurrentTimezone();
  return computedValue.isMoment(yearValue) ? computedValue.tz([yearValue.year(), yearValue.month(), yearValue.date(), yearValue.hour(), yearValue.minute(), yearValue.second(), yearValue.millisecond()], getCurrentTimezoneValue) : yearValue instanceof Date ? computedValue.tz([yearValue.getFullYear(), yearValue.getMonth(), yearValue.getDate(), yearValue.getHours(), yearValue.getMinutes(), yearValue.getSeconds(), yearValue.getMilliseconds()], getCurrentTimezoneValue) : computedValue.tz(yearValue, [textValue2, textValue], true, getCurrentTimezoneValue);
}
function getWeekDateRange2(value) {
  var selectedValue = null == value ? tzResult() : isMomentResult(value);
  return selectedValue.isValid() ? [selectedValue.clone().startOf("isoWeek").format(textValue), selectedValue.clone().endOf("isoWeek").format(textValue)] : [];
}
function getDayDateRange2(itemValue) {
  var selectedValue2 = null == itemValue ? tzResult() : isMomentResult(itemValue);
  return selectedValue2.isValid() ? [selectedValue2.clone().subtract(1, "day").startOf("day"), selectedValue2.clone().endOf("day")] : [];
}
function formatDateRangeWithTimezone2(lengthValue) {
  if (!Array.isArray(lengthValue) || lengthValue.length !== 2) return [];
  var computedValue2 = isMomentResult(lengthValue[0]),
    computedValue3 = isMomentResult(lengthValue[1]);
  return computedValue2.isValid() && computedValue3.isValid() ? [computedValue2.format(textValue2), computedValue3.format(textValue2)] : [];
}
export { getCurrentTimezoneMoment2 as getCurrentTimezoneMoment };
export { getWeekDateRange2 as getWeekDateRange };
export { getDayDateRange2 as getDayDateRange };
export { formatDateRangeWithTimezone2 as formatDateRangeWithTimezone };
// Recovered webpack module 7278 from chunk-df2dd9fc.
// Extracted shared module 7278
import type { DynamicValue } from "@/types/dynamic";
import momentTimezone from "moment-timezone";
import * as dateTime from "@/utils/modules/DateTime";
const computedValue: DynamicValue = momentTimezone;
var textValue: DynamicValue = "YYYY-MM-DD",
  textValueSecondary: DynamicValue = "YYYY-MM-DD HH:mm:ss";
function tzResult() {
  return computedValue.tz(dateTime.getCurrentTimezone()).startOf("day");
}
function getCurrentTimezoneMoment() {
  return computedValue.tz(dateTime.getCurrentTimezone());
}
function isMomentResult(yearValue?: DynamicValue) {
  var getCurrentTimezoneValue: DynamicValue = dateTime.getCurrentTimezone();
  return computedValue.isMoment(yearValue) ? computedValue.tz([yearValue.year(), yearValue.month(), yearValue.date(), yearValue.hour(), yearValue.minute(), yearValue.second(), yearValue.millisecond()], getCurrentTimezoneValue) : yearValue instanceof Date ? computedValue.tz([yearValue.getFullYear(), yearValue.getMonth(), yearValue.getDate(), yearValue.getHours(), yearValue.getMinutes(), yearValue.getSeconds(), yearValue.getMilliseconds()], getCurrentTimezoneValue) : computedValue.tz(yearValue, [textValueSecondary, textValue], true, getCurrentTimezoneValue);
}
function getWeekDateRange(fieldValue?: DynamicValue) {
  var selectedValue: DynamicValue = null == fieldValue ? tzResult() : isMomentResult(fieldValue);
  return selectedValue.isValid() ? [selectedValue.clone().startOf("isoWeek").format(textValue), selectedValue.clone().endOf("isoWeek").format(textValue)] : [];
}
function getDayDateRange(itemValue?: DynamicValue) {
  var selectedValueSecondary: DynamicValue = null == itemValue ? tzResult() : isMomentResult(itemValue);
  return selectedValueSecondary.isValid() ? [selectedValueSecondary.clone().subtract(1, "day").startOf("day"), selectedValueSecondary.clone().endOf("day")] : [];
}
function formatDateRangeWithTimezone(lengthValue?: DynamicValue) {
  if (!Array.isArray(lengthValue) || lengthValue.length !== 2) return [];
  var computedValueSecondary: DynamicValue = isMomentResult(lengthValue[0]),
    computedValueTertiary: DynamicValue = isMomentResult(lengthValue[1]);
  return computedValueSecondary.isValid() && computedValueTertiary.isValid() ? [computedValueSecondary.format(textValueSecondary), computedValueTertiary.format(textValueSecondary)] : [];
}
export { getCurrentTimezoneMoment };
export { getWeekDateRange };
export { getDayDateRange };
export { formatDateRangeWithTimezone };
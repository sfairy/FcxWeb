// any-boundary: restored decompiled module surface
// Recovered webpack module 7278 from chunk-df2dd9fc.
// Extracted shared module 7278
import momentTimezone from "moment-timezone";
import * as dateTime from "@/utils/modules/DateTime";
const computedValue: any = momentTimezone;
var  textValue: any = "YYYY-MM-DD", 
  textValueSecondary: any = "YYYY-MM-DD HH:mm:ss";
function tzResult() {
  return computedValue.tz(dateTime.getCurrentTimezone()).startOf("day");
}
function getCurrentTimezoneMoment() {
  return computedValue.tz(dateTime.getCurrentTimezone());
}
function isMomentResult(yearValue?: any) {
  var  getCurrentTimezoneValue: any = dateTime.getCurrentTimezone();
  return computedValue.isMoment(yearValue) ? computedValue.tz([yearValue.year(), yearValue.month(), yearValue.date(), yearValue.hour(), yearValue.minute(), yearValue.second(), yearValue.millisecond()], getCurrentTimezoneValue) : yearValue instanceof Date ? computedValue.tz([yearValue.getFullYear(), yearValue.getMonth(), yearValue.getDate(), yearValue.getHours(), yearValue.getMinutes(), yearValue.getSeconds(), yearValue.getMilliseconds()], getCurrentTimezoneValue) : computedValue.tz(yearValue, [textValueSecondary, textValue], true, getCurrentTimezoneValue);
}
function getWeekDateRange(fieldValue?: any) {
  var  selectedValue: any = null == fieldValue ? tzResult() : isMomentResult(fieldValue);
  return selectedValue.isValid() ? [selectedValue.clone().startOf("isoWeek").format(textValue), selectedValue.clone().endOf("isoWeek").format(textValue)] : [];
}
function getDayDateRange(itemValue?: any) {
  var  selectedValueSecondary: any = null == itemValue ? tzResult() : isMomentResult(itemValue);
  return selectedValueSecondary.isValid() ? [selectedValueSecondary.clone().subtract(1, "day").startOf("day"), selectedValueSecondary.clone().endOf("day")] : [];
}
function formatDateRangeWithTimezone(lengthValue?: any) {
  if (!Array.isArray(lengthValue) || lengthValue.length !== 2) return [];
  var  computedValueSecondary: any = isMomentResult(lengthValue[0]), 
    computedValueTertiary: any = isMomentResult(lengthValue[1]);
  return computedValueSecondary.isValid() && computedValueTertiary.isValid() ? [computedValueSecondary.format(textValueSecondary), computedValueTertiary.format(textValueSecondary)] : [];
}
export { getCurrentTimezoneMoment };
export { getWeekDateRange };
export { getDayDateRange };
export { formatDateRangeWithTimezone };
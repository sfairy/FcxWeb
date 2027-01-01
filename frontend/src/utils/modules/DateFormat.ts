// Date/time value formatter using moment.
import type { DynamicValue } from "@/types/dynamic";
import moment from "moment";
function formatDateTimeValue(fieldValue?: DynamicValue, fmt?: DynamicValue) {
  if (fieldValue === undefined || fieldValue === null || fieldValue === "") return "";
  const parsedMoment: DynamicValue = moment(fieldValue);
  if (!parsedMoment.isValid()) return String(fieldValue);
  let formatPattern: DynamicValue = fmt || "YYYY-MM-DD HH:mm:ss";
  formatPattern = formatPattern.replace(/yyyy/g, "YYYY").replace(/dd/g, "DD").replace(/hh/g, "HH").replace(/mm/g, "mm").replace(/ss/g, "ss");
  return parsedMoment.format(formatPattern);
}
export { formatDateTimeValue };
export default formatDateTimeValue;
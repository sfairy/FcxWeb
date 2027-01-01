// any-boundary: restored decompiled module surface
// Date/time value formatter using moment.
import moment from "moment";
function formatDateTimeValue(fieldValue?: any, fmt?: any) {
  if (fieldValue === undefined || fieldValue === null || fieldValue === "") return "";
  const parsedMoment: any = moment(fieldValue);
  if (!parsedMoment.isValid()) return String(fieldValue);
  let  formatPattern: any = fmt || "YYYY-MM-DD HH:mm:ss";
  formatPattern = formatPattern.replace(/yyyy/g, "YYYY").replace(/dd/g, "DD").replace(/hh/g, "HH").replace(/mm/g, "mm").replace(/ss/g, "ss");
  return parsedMoment.format(formatPattern);
}
export { formatDateTimeValue };
export default formatDateTimeValue;
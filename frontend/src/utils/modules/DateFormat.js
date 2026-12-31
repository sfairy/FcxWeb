// Date/time value formatter using moment.
import moment from "moment";
function formatDateTimeValue(fieldValue, fmt) {
  if (fieldValue === undefined || fieldValue === null || fieldValue === "") return "";
  const parsedMoment = moment(fieldValue);
  if (!parsedMoment.isValid()) return String(fieldValue);
  let formatPattern = fmt || "YYYY-MM-DD HH:mm:ss";
  formatPattern = formatPattern.replace(/yyyy/g, "YYYY").replace(/dd/g, "DD").replace(/hh/g, "HH").replace(/mm/g, "mm").replace(/ss/g, "ss");
  return parsedMoment.format(formatPattern);
}
export { formatDateTimeValue };
export default formatDateTimeValue;
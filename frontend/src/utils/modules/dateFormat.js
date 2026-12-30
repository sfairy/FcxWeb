// Date/time value formatter using moment.
import moment from "moment";
function formatDateTimeValue(value, fmt) {
  if (value === undefined || value === null || value === "") return "";
  const m = moment(value);
  if (!m.isValid()) return String(value);
  let f = fmt || "YYYY-MM-DD HH:mm:ss";
  f = f.replace(/yyyy/g, "YYYY").replace(/dd/g, "DD").replace(/hh/g, "HH").replace(/mm/g, "mm").replace(/ss/g, "ss");
  return m.format(f);
}
export { formatDateTimeValue };
export default formatDateTimeValue;
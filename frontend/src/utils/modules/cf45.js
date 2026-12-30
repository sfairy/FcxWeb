// Recovered external module cf45 (mapped from original bundle evidence).
import moment from "moment";
export function a(value, fmt) {
  if (value === undefined || value === null || value === "") return "";
  const m = moment(value);
  if (!m.isValid()) return String(value);
  let f = fmt || "YYYY-MM-DD HH:mm:ss";
  f = f.replace(/yyyy/g, "YYYY").replace(/dd/g, "DD").replace(/hh/g, "HH").replace(/mm/g, "mm").replace(/ss/g, "ss");
  return m.format(f);
}
export default a;

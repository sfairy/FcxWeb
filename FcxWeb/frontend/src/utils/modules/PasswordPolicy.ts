// 密码强度校验策略（还原 webpack 模块 df9b）：至少 6 位且同时包含字母与数字。
import type { DynamicValue } from "@/types/dynamic";
export function isValidStrongPassword(fieldValue?: DynamicValue) {
  return "string" == typeof fieldValue && fieldValue.length >= 6 && /[A-Za-z]/.test(fieldValue) && /\d/.test(fieldValue);
}
export default isValidStrongPassword;
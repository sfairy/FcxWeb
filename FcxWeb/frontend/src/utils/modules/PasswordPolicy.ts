// 密码强度校验策略：与服务端 ValidatePasswordPolicy 保持一致（8-64 位、字母+数字、无首尾空白）。
import type { DynamicValue } from "@/types/dynamic";
export function isValidStrongPassword(fieldValue?: DynamicValue) {
  if (typeof fieldValue !== "string") return false;
  if (fieldValue.length < 8 || fieldValue.length > 64) return false;
  if (fieldValue !== fieldValue.trim()) return false;
  return /[A-Za-z]/.test(fieldValue) && /\d/.test(fieldValue) && !/\s/.test(fieldValue);
}
export default isValidStrongPassword;
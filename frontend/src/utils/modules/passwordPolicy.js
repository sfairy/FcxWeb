// 密码强度校验策略（还原 webpack 模块 df9b）：至少 6 位且同时包含字母与数字。
export function isValidStrongPassword(value) {
  return "string" == typeof value && value.length >= 6 && /[A-Za-z]/.test(value) && /\d/.test(value);
}
export default isValidStrongPassword;

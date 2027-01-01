// i18n 多语言消息格式化（还原 webpack 模块 3266）：按当前 locale 取对应文案。
import type { DynamicValue } from "@/types/dynamic";
export function formatLocalizedMessage(message?: DynamicValue, locale?: DynamicValue) {
  if (!message) return "";
  if (typeof message === "string") return message;
  if (Array.isArray(message)) return message.join(" / ");
  if (typeof message === "object") return message[locale] || message.zh || message.en || message["zh-CN"] || message["en-US"] || Object.values(message)[0] || "";
  return String(message);
}
export function translateLocalizedMessage(entityName?: DynamicValue, locale?: DynamicValue) {
  return formatLocalizedMessage(entityName, locale);
}
export default {
  formatLocalizedMessage,
  translateLocalizedMessage
};
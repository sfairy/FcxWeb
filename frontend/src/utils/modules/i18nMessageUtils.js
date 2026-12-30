// i18n message value formatter (semantic replacement for webpack module 3266).
export function formatLocalizedMessage(message, locale) {
  if (!message) return "";
  if (typeof message === "string") return message;
  if (Array.isArray(message)) return message.join(" / ");
  if (typeof message === "object") return message[locale] || message.zh || message.en || message["zh-CN"] || message["en-US"] || Object.values(message)[0] || "";
  return String(message);
}
export function translateLocalizedMessage(name, locale) { return formatLocalizedMessage(name, locale); }
export default { formatLocalizedMessage, translateLocalizedMessage };

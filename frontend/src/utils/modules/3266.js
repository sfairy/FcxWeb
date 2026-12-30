// Recovered external module 3266 (mapped from original bundle evidence).
export function a(message, locale) {
  if (!message) return "";
  if (typeof message === "string") return message;
  if (Array.isArray(message)) return message.join(" / ");
  if (typeof message === "object") return message[locale] || message.zh || message.en || message["zh-CN"] || message["en-US"] || Object.values(message)[0] || "";
  return String(message);
}
export function b(name, locale) { return a(name, locale); }
export default { a, b };

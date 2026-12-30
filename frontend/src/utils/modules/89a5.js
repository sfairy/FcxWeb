// Recovered external module 89a5 (mapped from original bundle evidence).
export function d(menu) {
  try { localStorage.setItem("Menu", JSON.stringify(menu || [])); } catch (_) {}
  return menu;
}
export function b(menu) {
  try { const raw = localStorage.getItem("Menu"); if (raw) return JSON.parse(raw); } catch (_) {}
  return menu || [];
}
export default { b, d };

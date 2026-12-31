// Menu localStorage persistence helper (semantic replacement for webpack module 89a5).
export function saveMenuStorage(menu) {
  try {
    localStorage.setItem("Menu", JSON.stringify(menu || []));
  } catch (_) {}
  return menu;
}
export function loadMenuStorage(menu) {
  try {
    const raw = localStorage.getItem("Menu");
    if (raw) return JSON.parse(raw);
  } catch (_) {}
  return menu || [];
}
export default {
  saveMenuStorage,
  loadMenuStorage
};

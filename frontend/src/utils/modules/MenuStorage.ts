// any-boundary: restored decompiled module surface
// Menu localStorage persistence helper (semantic replacement for webpack module 89a5).
export function saveMenuStorage(menu?: any) {
  try {
    localStorage.setItem("Menu", JSON.stringify(menu || []));
  } catch (_: any) {}
  return menu;
}
export function loadMenuStorage(menu?: any) {
  try {
    const raw: any = localStorage.getItem("Menu");
    if (raw) return JSON.parse(raw);
  } catch (_: any) {}
  return menu || [];
}
export default {
  saveMenuStorage,
  loadMenuStorage
};

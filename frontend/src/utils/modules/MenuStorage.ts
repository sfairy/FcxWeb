// Menu localStorage persistence helper (semantic replacement for webpack module 89a5).
import type { DynamicValue } from "@/types/dynamic";
export function saveMenuStorage(menu?: DynamicValue) {
  try {
    localStorage.setItem("Menu", JSON.stringify(menu || []));
  } catch (_: DynamicValue) {}
  return menu;
}
export function loadMenuStorage(menu?: DynamicValue) {
  try {
    const raw: DynamicValue = localStorage.getItem("Menu");
    if (raw) return JSON.parse(raw);
  } catch (_: DynamicValue) {}
  return menu || [];
}
export default {
  saveMenuStorage,
  loadMenuStorage
};
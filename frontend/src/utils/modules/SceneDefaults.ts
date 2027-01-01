// Scene options normalization helpers (semantic replacement for webpack module b20c).
import type { DynamicValue } from "@/types/dynamic";
export function normalizeScene(scene?: DynamicValue) {
  return scene || {};
}
export function resolveScene(scene?: DynamicValue) {
  return scene || {};
}
export default {
  resolveScene,
  normalizeScene
};
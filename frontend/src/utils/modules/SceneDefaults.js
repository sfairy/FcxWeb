// Scene options normalization helpers (semantic replacement for webpack module b20c).
export function normalizeScene(scene) {
  return scene || {};
}
export function resolveScene(scene) {
  return scene || {};
}
export default {
  resolveScene,
  normalizeScene
};

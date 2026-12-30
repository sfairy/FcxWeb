// Univer spreadsheet runtime facade.
// The original bundle imported Univer from the unavailable entry bundle; this semantic facade keeps
// the same call shape and delegates to a global Univer bridge if one is provided at runtime.
export function createUniverPreset(options) {
  return options || {};
}
export function createUniver(config) {
  const runtime = typeof window !== "undefined" && window.UniverKit;
  if (runtime && typeof runtime.createUniver === "function") return runtime.createUniver(config);
  return { univer: {}, univerAPI: {} };
}
export const univerZhCNLocale = {};
export default { createUniver, createUniverPreset, univerZhCNLocale };

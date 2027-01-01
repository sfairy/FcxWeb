// any-boundary: restored decompiled module surface
// Recovered webpack module d4d9 from chunk-1a3d0350.
// Extracted shared module d4d9

function normalizeFilePath(trimValue?: any) {
  if ("string" != typeof trimValue) return trimValue;
  var  normalizedText: any = trimValue.trim().replace(/\\/g, "/");
  if (!normalizedText) return "";
  if ("undefined" == typeof window || !window.location) return normalizedText;
  try {
    return new URL(normalizedText, "".concat(window.location.origin, "/")).href;
  } catch (localValue: any) {
    return normalizedText;
  }
}
export { normalizeFilePath };
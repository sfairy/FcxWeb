// Recovered webpack module d4d9 from chunk-1a3d0350.
// Extracted shared module d4d9

import type { DynamicValue } from "@/types/dynamic";
function normalizeFilePath(trimValue?: DynamicValue) {
  if ("string" != typeof trimValue) return trimValue;
  var normalizedText: DynamicValue = trimValue.trim().replace(/\\/g, "/");
  if (!normalizedText) return "";
  if ("undefined" == typeof window || !window.location) return normalizedText;
  try {
    return new URL(normalizedText, "".concat(window.location.origin, "/")).href;
  } catch (localValue: DynamicValue) {
    return normalizedText;
  }
}
export { normalizeFilePath };
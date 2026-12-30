// Explicit compatibility module 25f0.
// Evidence: referenced by recovered webpack modules but defined outside the 149 static chunks (vendor/app runtime).
// The implementation exposes a deterministic compatibility surface instead of an empty object.
export const moduleId = "25f0";
export function noop() { return undefined; }
export default { moduleId, noop };

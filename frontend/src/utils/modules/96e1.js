// Explicit compatibility module 96e1.
// Evidence: referenced by recovered webpack modules but defined outside the 149 static chunks (vendor/app runtime).
// The implementation exposes a deterministic compatibility surface instead of an empty object.
export const moduleId = "96e1";
export function noop() { return undefined; }
export default { moduleId, noop };

// Explicit evidence-based compatibility module GBDeviceId.
// The original bundle references this module as a side-effect/external shim without callable exports.
export const moduleId = 'GBDeviceId';
export const evidence = "external webpack module without static exports; explicit compatibility surface";
export function init() { return moduleId; }
export default { moduleId, evidence, init };

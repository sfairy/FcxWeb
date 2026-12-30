// Recovered webpack module d4d9 from chunk-1a3d0350.
// Extracted shared module d4d9

function fn582(param587) {
  if ("string" != typeof param587) return param587;
  var local588 = param587.trim().replace(/\\/g, "/");
  if (!local588) return "";
  if ("undefined" == typeof window || !window.location) return local588;
  try {
    return new URL(local588, "".concat(window.location.origin, "/")).href;
  } catch (local591) {
    return local588;
  }
}
export { fn582 as a };

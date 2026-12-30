// Recovered webpack module 3354 from chunk-4b676efd.
// Extracted shared module 3354

function fn256() {
  return "undefined" != typeof window && "https:" === window.location.protocol;
}
function fn257(param271) {
  return String(param271 || "").replace(/\/+$/, "");
}
function fn258(param273, param274) {
  var local275 = fn257(param273 || window.location.host).replace(/^(?:webrtcs?|https?):\/\//i, ""),
    local276 = fn256() ? "webrtcs" : "webrtc";
  return "".concat(local276, "://").concat(local275, "/webrtcstream/").concat(encodeURIComponent(param274));
}
function fn259(param281) {
  if ("string" != typeof param281 || "" === param281) return param281;
  var instance282 = new URL(param281.replace(/^\/+/, ""), "".concat(window.location.origin, "/"));
  return fn256() && "http:" === instance282.protocol && instance282.host === window.location.host && (instance282.protocol = "https:"), instance282.toString();
}
function fn260(param285, param286) {
  var local287 = String(param286 || "").split("/").map(encodeURIComponent).join("/"),
    local288 = "hdl/".concat(local287, ".flv"),
    local289 = fn257(param285);
  return !fn256() || /^https:\/\//i.test(local289) ? "".concat(local289, "/").concat(local288) : "".concat(window.location.origin, "/gb28181/").concat(local288);
}
function fn261(param295) {
  if (!fn256() || "string" != typeof param295 || !/^http:\/\//i.test(param295)) return param295;
  try {
    var instance296 = new URL(param295),
      local297 = instance296.pathname.match(/\/hdl\/(.+?\.flv)$/i);
    return local297 ? "".concat(window.location.origin, "/gb28181/hdl/").concat(local297[1]).concat(instance296.search) : param295;
  } catch (local301) {
    return param295;
  }
}
export { fn258 as c };
export { fn259 as b };
export { fn260 as a };
export { fn261 as d };

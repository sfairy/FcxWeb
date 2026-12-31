// Recovered webpack module 3354 from chunk-4b676efd.
// Extracted shared module 3354

function formattedText() {
  return "undefined" != typeof window && "https:" === window.location.protocol;
}
function stringResult(fieldValueSecondary) {
  return String(fieldValueSecondary || "").replace(/\/+$/, "");
}
function buildWebrtcStreamUrl(itemValue, currentValue) {
  var normalizedText = stringResult(itemValue || window.location.host).replace(/^(?:webrtcs?|https?):\/\//i, ""),
    selectedValue = formattedText() ? "webrtcs" : "webrtc";
  return "".concat(selectedValue, "://").concat(normalizedText, "/webrtcstream/").concat(encodeURIComponent(currentValue));
}
function normalizeStreamHttpUrl(replaceValue) {
  if ("string" != typeof replaceValue || "" === replaceValue) return replaceValue;
  var urlValue = new URL(replaceValue.replace(/^\/+/, ""), "".concat(window.location.origin, "/"));
  return formattedText() && "http:" === urlValue.protocol && urlValue.host === window.location.host && (urlValue.protocol = "https:"), urlValue.toString();
}
function buildGb28181HdlFlvUrl(fieldValue, entryValue) {
  var joinedText = String(entryValue || "").split("/").map(encodeURIComponent).join("/"),
    derivedList = "hdl/".concat(joinedText, ".flv"),
    computedValue = stringResult(fieldValue);
  return !formattedText() || /^https:\/\//i.test(computedValue) ? "".concat(computedValue, "/").concat(derivedList) : "".concat(window.location.origin, "/gb28181/").concat(derivedList);
}
function upgradeFlvStreamUrl(dataValue) {
  if (!formattedText() || "string" != typeof dataValue || !/^http:\/\//i.test(dataValue)) return dataValue;
  try {
    var urlValueSecondary = new URL(dataValue),
      matchValue = urlValueSecondary.pathname.match(/\/hdl\/(.+?\.flv)$/i);
    return matchValue ? "".concat(window.location.origin, "/gb28181/hdl/").concat(matchValue[1]).concat(urlValueSecondary.search) : dataValue;
  } catch (localValue) {
    return dataValue;
  }
}
export { buildWebrtcStreamUrl };
export { normalizeStreamHttpUrl };
export { buildGb28181HdlFlvUrl };
export { upgradeFlvStreamUrl };
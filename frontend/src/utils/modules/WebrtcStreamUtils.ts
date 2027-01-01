// any-boundary: restored decompiled module surface
// Recovered webpack module 3354 from chunk-4b676efd.
// Extracted shared module 3354

function formattedText() {
  return "undefined" != typeof window && "https:" === window.location.protocol;
}
function stringResult(fieldValueSecondary?: any) {
  return String(fieldValueSecondary || "").replace(/\/+$/, "");
}
function buildWebrtcStreamUrl(itemValue?: any, currentValue?: any) {
  var  normalizedText: any = stringResult(itemValue || window.location.host).replace(/^(?:webrtcs?|https?):\/\//i, ""), 
    selectedValue: any = formattedText() ? "webrtcs" : "webrtc";
  return "".concat(selectedValue, "://").concat(normalizedText, "/webrtcstream/").concat(encodeURIComponent(currentValue));
}
function normalizeStreamHttpUrl(replaceValue?: any) {
  if ("string" != typeof replaceValue || "" === replaceValue) return replaceValue;
  var  urlValue: any = new URL(replaceValue.replace(/^\/+/, ""), "".concat(window.location.origin, "/"));
  return formattedText() && "http:" === urlValue.protocol && urlValue.host === window.location.host && (urlValue.protocol = "https:"), urlValue.toString();
}
function buildGb28181HdlFlvUrl(fieldValue?: any, entryValue?: any) {
  var  joinedText: any = String(entryValue || "").split("/").map(encodeURIComponent).join("/"), 
    derivedList: any = "hdl/".concat(joinedText, ".flv"), 
    computedValue: any = stringResult(fieldValue);
  return !formattedText() || /^https:\/\//i.test(computedValue) ? "".concat(computedValue, "/").concat(derivedList) : "".concat(window.location.origin, "/gb28181/").concat(derivedList);
}
function upgradeFlvStreamUrl(dataValue?: any) {
  if (!formattedText() || "string" != typeof dataValue || !/^http:\/\//i.test(dataValue)) return dataValue;
  try {
    var  urlValueSecondary: any = new URL(dataValue), 
      matchValue: any = urlValueSecondary.pathname.match(/\/hdl\/(.+?\.flv)$/i);
    return matchValue ? "".concat(window.location.origin, "/gb28181/hdl/").concat(matchValue[1]).concat(urlValueSecondary.search) : dataValue;
  } catch (localValue: any) {
    return dataValue;
  }
}
export { buildWebrtcStreamUrl };
export { normalizeStreamHttpUrl };
export { buildGb28181HdlFlvUrl };
export { upgradeFlvStreamUrl };
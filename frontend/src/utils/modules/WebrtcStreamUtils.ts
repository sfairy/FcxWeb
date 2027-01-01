// Recovered webpack module 3354 from chunk-4b676efd.
// Extracted shared module 3354

import type { DynamicValue } from "@/types/dynamic";
function formattedText() {
  return "undefined" != typeof window && "https:" === window.location.protocol;
}
function stringResult(fieldValueSecondary?: DynamicValue) {
  return String(fieldValueSecondary || "").replace(/\/+$/, "");
}
function buildWebrtcStreamUrl(itemValue?: DynamicValue, currentFieldValue?: DynamicValue) {
  var normalizedText: DynamicValue = stringResult(itemValue || window.location.host).replace(/^(?:webrtcs?|https?):\/\//i, ""),
    selectedValue: DynamicValue = formattedText() ? "webrtcs" : "webrtc";
  return "".concat(selectedValue, "://").concat(normalizedText, "/webrtcstream/").concat(encodeURIComponent(currentFieldValue));
}
function normalizeStreamHttpUrl(replaceValue?: DynamicValue) {
  if ("string" != typeof replaceValue || "" === replaceValue) return replaceValue;
  var urlValue: DynamicValue = new URL(replaceValue.replace(/^\/+/, ""), "".concat(window.location.origin, "/"));
  return formattedText() && "http:" === urlValue.protocol && urlValue.host === window.location.host && (urlValue.protocol = "https:"), urlValue.toString();
}
function buildGb28181HdlFlvUrl(fieldValue?: DynamicValue, entryValue?: DynamicValue) {
  var joinedText: DynamicValue = String(entryValue || "").split("/").map(encodeURIComponent).join("/"),
    derivedList: DynamicValue = "hdl/".concat(joinedText, ".flv"),
    computedValue: DynamicValue = stringResult(fieldValue);
  return !formattedText() || /^https:\/\//i.test(computedValue) ? "".concat(computedValue, "/").concat(derivedList) : "".concat(window.location.origin, "/gb28181/").concat(derivedList);
}
function upgradeFlvStreamUrl(dataValue?: DynamicValue) {
  if (!formattedText() || "string" != typeof dataValue || !/^http:\/\//i.test(dataValue)) return dataValue;
  try {
    var urlValueSecondary: DynamicValue = new URL(dataValue),
      matchValue: DynamicValue = urlValueSecondary.pathname.match(/\/hdl\/(.+?\.flv)$/i);
    return matchValue ? "".concat(window.location.origin, "/gb28181/hdl/").concat(matchValue[1]).concat(urlValueSecondary.search) : dataValue;
  } catch (localValue: DynamicValue) {
    return dataValue;
  }
}
export { buildWebrtcStreamUrl };
export { normalizeStreamHttpUrl };
export { buildGb28181HdlFlvUrl };
export { upgradeFlvStreamUrl };
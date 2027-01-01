// Recovered webpack module a8d0 from chunk-399678a0.
// Extracted shared module a8d0
import type { DynamicValue } from "@/types/dynamic";
import * as routes from "@/constants/Routes";
import * as request from "@/api/client";
function systemImageList() {
  return request.request(routes.SYSTEMIMAGELIST, request.httpMethods.POST);
}
function systemImageDel(itemValue?: DynamicValue) {
  return request.request(routes.SYSTEMIMAGEDEL, request.httpMethods.POST, itemValue);
}
export { systemImageList };
export { systemImageDel };
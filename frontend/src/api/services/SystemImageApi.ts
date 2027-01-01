// any-boundary: restored decompiled module surface
// Recovered webpack module a8d0 from chunk-399678a0.
// Extracted shared module a8d0
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/Request";
function systemImageList(_extraArg1?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.SYSTEMIMAGELIST, request.httpMethods.POST);
}
function systemImageDel(itemValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.SYSTEMIMAGEDEL, request.httpMethods.POST, itemValue);
}
export { systemImageList };
export { systemImageDel };
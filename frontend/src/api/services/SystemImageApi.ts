// Recovered webpack module a8d0 from chunk-399678a0.
// Extracted shared module a8d0
import type { DynamicValue } from "@/types/dynamic";
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/Request";
function systemImageList(_extraArg1?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.SYSTEMIMAGELIST, request.httpMethods.POST);
}
function systemImageDel(itemValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.SYSTEMIMAGEDEL, request.httpMethods.POST, itemValue);
}
export { systemImageList };
export { systemImageDel };
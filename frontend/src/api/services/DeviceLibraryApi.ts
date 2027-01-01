import type { DynamicValue } from "@/types/dynamic";
import * as request from "@/api/services/Request";
import * as ROUTES from "@/constants/Routes";

function supportDeviceList(payloadData?: DynamicValue) {
  return request.request(ROUTES.SUPPORTDEVICELIST, request.httpMethods.GET, payloadData);
}

function monitorTree(payloadData?: DynamicValue) {
  return request.request(ROUTES.MONITORTREE, request.httpMethods.POST, payloadData);
}

export { supportDeviceList, monitorTree };

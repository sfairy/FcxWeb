// Recovered webpack module 95ad from chunk-9d01ef58.
// Extracted shared module 95ad
import type { DynamicValue } from "@/types/dynamic";
import * as routes from "@/constants/Routes";
import * as request from "@/api/client";
function iec61850ModelAdd2(itemValue?: DynamicValue) {
  return request.request(routes.IEC61850MODELADD, request.httpMethods.POST, itemValue);
}
function iec61850ModelDel2(fieldValue?: DynamicValue) {
  return request.request(routes.IEC61850MODELDEL, request.httpMethods.POST, fieldValue);
}
function iec61850ModelEdit2(dataValue?: DynamicValue) {
  return request.request(routes.IEC61850MODELEDIT, request.httpMethods.POST, dataValue);
}
function iec61850ModelList2(inputValue?: DynamicValue) {
  return request.request(routes.IEC61850MODELLIST, request.httpMethods.POST, inputValue);
}
function iec61850ModelNodeIDAdd2(selectedValue?: DynamicValue) {
  return request.request(routes.IEC61850MODELNODEIDADD, request.httpMethods.POST, selectedValue);
}
function iec61850ModelNodeIDDel2(rowValue?: DynamicValue) {
  return request.request(routes.IEC61850MODELNODEIDDEL, request.httpMethods.POST, rowValue);
}
function iec61850ModelNodeIDEdit2(fieldValue?: DynamicValue) {
  return request.request(routes.IEC61850MODELNODEIDEDIT, request.httpMethods.POST, fieldValue);
}
function iec61850ModelNodeIDList2(fieldValue?: DynamicValue) {
  return request.request(routes.IEC61850MODELNODEIDLIST, request.httpMethods.POST, fieldValue);
}
export { iec61850ModelAdd2 as iec61850ModelAdd };
export { iec61850ModelDel2 as iec61850ModelDel };
export { iec61850ModelEdit2 as iec61850ModelEdit };
export { iec61850ModelList2 as iec61850ModelList };
export { iec61850ModelNodeIDAdd2 as iec61850ModelNodeIDAdd };
export { iec61850ModelNodeIDDel2 as iec61850ModelNodeIDDel };
export { iec61850ModelNodeIDEdit2 as iec61850ModelNodeIDEdit };
export { iec61850ModelNodeIDList2 as iec61850ModelNodeIDList };
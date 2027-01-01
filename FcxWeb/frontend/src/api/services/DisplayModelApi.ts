// Recovered webpack module 456a from original app bundle.
import type { DynamicValue } from "@/types/dynamic";
import * as request from "@/api/client";
import * as ROUTES from "@/constants/Routes";
function displayModelAdd(payloadData?: DynamicValue) {
  return request.request(ROUTES.DISPLAYMODELADD, request.httpMethods.POST, payloadData);
}
export { displayModelAdd };
function displayModelEdit(payloadData?: DynamicValue) {
  return request.request(ROUTES.DISPLAYMODELEDIT, request.httpMethods.POST, payloadData);
}
export { displayModelEdit };
function displayModelList(payloadData?: DynamicValue) {
  return request.request(ROUTES.DISPLAYMODELLIST, request.httpMethods.POST, payloadData);
}
export { displayModelList };
function displayModelDel(payloadData?: DynamicValue) {
  return request.request(ROUTES.DISPLAYMODELDELETE, request.httpMethods.POST, payloadData);
}
export { displayModelDel };
function downloadDisplayModelToRuntime(payloadData?: DynamicValue) {
  return request.request(ROUTES.DISPLAYMODELDOWNLOADRUNTIME, request.httpMethods.POST, payloadData);
}
export { downloadDisplayModelToRuntime };
function discoverLvglRuntimeDevices(payloadData?: DynamicValue) {
  return request.request(ROUTES.DISCOVERLVGLRUNTIMEDEVICES, request.httpMethods.POST, payloadData);
}
export { discoverLvglRuntimeDevices };
function getDisplayModelPageLayerData(payloadData?: DynamicValue) {
  return request.request(ROUTES.GETDISPLAYMODELPAGERLAYERDATA, request.httpMethods.POST, payloadData, {
    timeout: 60000
  });
}
export { getDisplayModelPageLayerData };
function getDisplayModelLayerData(payloadData?: DynamicValue) {
  return request.request(ROUTES.GETDISPLAYMODELLAYERDATA, request.httpMethods.POST, payloadData, {
    timeout: 60000
  });
}
export { getDisplayModelLayerData };
function getDisplayModelLayerDataByToken(payloadData?: DynamicValue) {
  return request.request(ROUTES.GETDISPLAYMODELLAYERDATABYTOKEN, request.httpMethods.POST, payloadData, {
    timeout: 60000
  });
}
export { getDisplayModelLayerDataByToken };
function saveDisplayModelLayerData(payloadData?: DynamicValue) {
  return request.request(ROUTES.SAVEDISPLAYMODELLAYERDATA, request.httpMethods.POST, payloadData, {
    timeout: 60000
  });
}
export { saveDisplayModelLayerData };
function displayModelPageAdd(payloadData?: DynamicValue) {
  return request.request(ROUTES.DISPLAYMODELPAGEADD, request.httpMethods.POST, payloadData);
}
export { displayModelPageAdd };
function displayModelPageDel(payloadData?: DynamicValue) {
  return request.request(ROUTES.DISPLAYMODELPAGEDEL, request.httpMethods.POST, payloadData);
}
export { displayModelPageDel };
function displayModelPageEdit(payloadData?: DynamicValue) {
  return request.request(ROUTES.DISPLAYMODELPAGEEDIT, request.httpMethods.POST, payloadData);
}
export { displayModelPageEdit };
function displayModelPageSort(payloadData?: DynamicValue) {
  return request.request(ROUTES.DISPLAYMODELPAGESORT, request.httpMethods.POST, payloadData);
}
export { displayModelPageSort };
function displayModelPageSetHome(payloadData?: DynamicValue) {
  return request.request(ROUTES.DISPLAYMODELPAGESETHOME, request.httpMethods.POST, payloadData);
}
export { displayModelPageSetHome };
function displayModelPageCopy(payloadData?: DynamicValue) {
  return request.request(ROUTES.DISPLAYMODELPAGECOPY, request.httpMethods.POST, payloadData);
}
export { displayModelPageCopy };
function getUserDisplayList(payloadData?: DynamicValue) {
  return request.request(ROUTES.GETUSERDISPLAYLIST, request.httpMethods.POST, payloadData);
}
export { getUserDisplayList };
function modelAddUser(payloadData?: DynamicValue) {
  return request.request(ROUTES.MODELADDUSER, request.httpMethods.POST, payloadData);
}
export { modelAddUser };
function modelDelUser(payloadData?: DynamicValue) {
  return request.request(ROUTES.MODELDELUSER, request.httpMethods.POST, payloadData);
}
export { modelDelUser };
function getModelUsers(payloadData?: DynamicValue) {
  return request.request(ROUTES.GETMODELUSERS, request.httpMethods.POST, payloadData);
}
export { getModelUsers };
export default {
  displayModelAdd,
  displayModelEdit,
  displayModelList,
  displayModelDel,
  downloadDisplayModelToRuntime,
  discoverLvglRuntimeDevices,
  getDisplayModelPageLayerData,
  getDisplayModelLayerData,
  getDisplayModelLayerDataByToken,
  saveDisplayModelLayerData,
  displayModelPageAdd,
  displayModelPageDel,
  displayModelPageEdit,
  displayModelPageSort,
  displayModelPageSetHome,
  displayModelPageCopy,
  getUserDisplayList,
  modelAddUser,
  modelDelUser,
  getModelUsers
};
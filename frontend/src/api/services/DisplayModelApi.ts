// any-boundary: restored decompiled module surface
// Recovered webpack module 456a from original app bundle.
import * as request from "@/api/services/Request";
import * as ROUTES from "@/constants/Routes";
function displayModelAdd(payloadData?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(ROUTES.DISPLAYMODELADD, request.httpMethods.POST, payloadData);
}
export { displayModelAdd };
function displayModelEdit(payloadDataSecondary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(ROUTES.DISPLAYMODELEDIT, request.httpMethods.POST, payloadDataSecondary);
}
export { displayModelEdit };
function displayModelList(payloadDataTertiary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(ROUTES.DISPLAYMODELLIST, request.httpMethods.POST, payloadDataTertiary);
}
export { displayModelList };
function displayModelDel(payloadDataQuaternary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(ROUTES.DISPLAYMODELDELETE, request.httpMethods.POST, payloadDataQuaternary);
}
export { displayModelDel };
function downloadDisplayModelToRuntime(payloadDataQuinary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(ROUTES.DISPLAYMODELDOWNLOADRUNTIME, request.httpMethods.POST, payloadDataQuinary);
}
export { downloadDisplayModelToRuntime };
function discoverLvglRuntimeDevices(payloadDataSenary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(ROUTES.DISCOVERLVGLRUNTIMEDEVICES, request.httpMethods.POST, payloadDataSenary);
}
export { discoverLvglRuntimeDevices };
function getDisplayModelPageLayerData(payloadDataSeptenary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(ROUTES.GETDISPLAYMODELPAGERLAYERDATA, request.httpMethods.POST, payloadDataSeptenary, {
    timeout: 60000
  });
}
export { getDisplayModelPageLayerData };
function getDisplayModelLayerData(payloadDataOctonary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(ROUTES.GETDISPLAYMODELLAYERDATA, request.httpMethods.POST, payloadDataOctonary, {
    timeout: 60000
  });
}
export { getDisplayModelLayerData };
function getDisplayModelLayerDataByToken(payloadDataNonary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(ROUTES.GETDISPLAYMODELLAYERDATABYTOKEN, request.httpMethods.POST, payloadDataNonary, {
    timeout: 60000
  });
}
export { getDisplayModelLayerDataByToken };
function saveDisplayModelLayerData(payloadDataDenary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(ROUTES.SAVEDISPLAYMODELLAYERDATA, request.httpMethods.POST, payloadDataDenary, {
    timeout: 60000
  });
}
export { saveDisplayModelLayerData };
function displayModelPageAdd(payloadDataAuxiliary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(ROUTES.DISPLAYMODELPAGEADD, request.httpMethods.POST, payloadDataAuxiliary);
}
export { displayModelPageAdd };
function displayModelPageDel(payloadDataAlternate?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(ROUTES.DISPLAYMODELPAGEDEL, request.httpMethods.POST, payloadDataAlternate);
}
export { displayModelPageDel };
function displayModelPageEdit(payloadDataBackup?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(ROUTES.DISPLAYMODELPAGEEDIT, request.httpMethods.POST, payloadDataBackup);
}
export { displayModelPageEdit };
function displayModelPageSort(payloadDataCached?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(ROUTES.DISPLAYMODELPAGESORT, request.httpMethods.POST, payloadDataCached);
}
export { displayModelPageSort };
function displayModelPageSetHome(payloadDataCandidate?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(ROUTES.DISPLAYMODELPAGESETHOME, request.httpMethods.POST, payloadDataCandidate);
}
export { displayModelPageSetHome };
function displayModelPageCopy(payloadDataCaptured?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(ROUTES.DISPLAYMODELPAGECOPY, request.httpMethods.POST, payloadDataCaptured);
}
export { displayModelPageCopy };
function getUserDisplayList(payloadDataCombined?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(ROUTES.GETUSERDISPLAYLIST, request.httpMethods.POST, payloadDataCombined);
}
export { getUserDisplayList };
function modelAddUser(payloadDataCompact?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(ROUTES.MODELADDUSER, request.httpMethods.POST, payloadDataCompact);
}
export { modelAddUser };
function modelDelUser(payloadDataComputed?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(ROUTES.MODELDELUSER, request.httpMethods.POST, payloadDataComputed);
}
export { modelDelUser };
function getModelUsers(payloadDataContextual?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(ROUTES.GETMODELUSERS, request.httpMethods.POST, payloadDataContextual);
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
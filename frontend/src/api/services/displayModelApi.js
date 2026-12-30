// Recovered webpack module 456a from original app bundle.
import * as request from "@/api/services/request";
import * as ROUTES from "@/constants/routes";
function displayModelAdd(data) {
  return request.request(ROUTES.DISPLAYMODELADD, request.httpMethods.POST, data);
}
export { displayModelAdd };
function displayModelEdit(data) {
  return request.request(ROUTES.DISPLAYMODELEDIT, request.httpMethods.POST, data);
}
export { displayModelEdit };
function displayModelList(data) {
  return request.request(ROUTES.DISPLAYMODELLIST, request.httpMethods.POST, data);
}
export { displayModelList };
function displayModelDel(data) {
  return request.request(ROUTES.DISPLAYMODELDELETE, request.httpMethods.POST, data);
}
export { displayModelDel };
function downloadDisplayModelToRuntime(data) {
  return request.request(ROUTES.DISPLAYMODELDOWNLOADRUNTIME, request.httpMethods.POST, data);
}
export { downloadDisplayModelToRuntime };
function discoverLvglRuntimeDevices(data) {
  return request.request(ROUTES.DISCOVERLVGLRUNTIMEDEVICES, request.httpMethods.POST, data);
}
export { discoverLvglRuntimeDevices };
function getDisplayModelPageLayerData(data) {
  return request.request(ROUTES.GETDISPLAYMODELPAGERLAYERDATA, request.httpMethods.POST, data, {
    timeout: 60000
  });
}
export { getDisplayModelPageLayerData };
function getDisplayModelLayerData(data) {
  return request.request(ROUTES.GETDISPLAYMODELLAYERDATA, request.httpMethods.POST, data, {
    timeout: 60000
  });
}
export { getDisplayModelLayerData };
function getDisplayModelLayerDataByToken(data) {
  return request.request(ROUTES.GETDISPLAYMODELLAYERDATABYTOKEN, request.httpMethods.POST, data, {
    timeout: 60000
  });
}
export { getDisplayModelLayerDataByToken };
function saveDisplayModelLayerData(data) {
  return request.request(ROUTES.SAVEDISPLAYMODELLAYERDATA, request.httpMethods.POST, data, {
    timeout: 60000
  });
}
export { saveDisplayModelLayerData };
function displayModelPageAdd(data) {
  return request.request(ROUTES.DISPLAYMODELPAGEADD, request.httpMethods.POST, data);
}
export { displayModelPageAdd };
function displayModelPageDel(data) {
  return request.request(ROUTES.DISPLAYMODELPAGEDEL, request.httpMethods.POST, data);
}
export { displayModelPageDel };
function displayModelPageEdit(data) {
  return request.request(ROUTES.DISPLAYMODELPAGEEDIT, request.httpMethods.POST, data);
}
export { displayModelPageEdit };
function displayModelPageSort(data) {
  return request.request(ROUTES.DISPLAYMODELPAGESORT, request.httpMethods.POST, data);
}
export { displayModelPageSort };
function displayModelPageSetHome(data) {
  return request.request(ROUTES.DISPLAYMODELPAGESETHOME, request.httpMethods.POST, data);
}
export { displayModelPageSetHome };
function displayModelPageCopy(data) {
  return request.request(ROUTES.DISPLAYMODELPAGECOPY, request.httpMethods.POST, data);
}
export { displayModelPageCopy };
function getUserDisplayList(data) {
  return request.request(ROUTES.GETUSERDISPLAYLIST, request.httpMethods.POST, data);
}
export { getUserDisplayList };
function modelAddUser(data) {
  return request.request(ROUTES.MODELADDUSER, request.httpMethods.POST, data);
}
export { modelAddUser };
function modelDelUser(data) {
  return request.request(ROUTES.MODELDELUSER, request.httpMethods.POST, data);
}
export { modelDelUser };
function getModelUsers(data) {
  return request.request(ROUTES.GETMODELUSERS, request.httpMethods.POST, data);
}
export { getModelUsers };
export default {
  m: displayModelAdd,
  o: displayModelEdit,
  p: displayModelList,
  n: displayModelDel,
  j: downloadDisplayModelToRuntime,
  a: discoverLvglRuntimeDevices,
  r: getDisplayModelPageLayerData,
  q: getDisplayModelLayerData,
  s: getDisplayModelLayerDataByToken,
  t: saveDisplayModelLayerData,
  d: displayModelPageAdd,
  f: displayModelPageDel,
  g: displayModelPageEdit,
  i: displayModelPageSort,
  h: displayModelPageSetHome,
  e: displayModelPageCopy,
  l: getUserDisplayList,
  b: modelAddUser,
  c: modelDelUser,
  k: getModelUsers
};
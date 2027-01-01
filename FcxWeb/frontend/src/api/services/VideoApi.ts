// Recovered webpack module 2a48 from chunk-59a81916.
// Extracted shared module 2a48
import type { DynamicValue } from "@/types/dynamic";
import * as routes from "@/constants/Routes";
import * as request from "@/api/client";
function getVideoList(itemValue?: DynamicValue) {
  return request.request(routes.VIDEOLIST, request.httpMethods.POST, itemValue);
}
function videoAnalysisModelList() {
  return request.request(routes.VIDEOANALYSISMODELLIST, request.httpMethods.POST);
}
function videoAnalysisModelUpload(fieldValue?: DynamicValue) {
  return request.request(routes.VIDEOANALYSISMODELUPLOAD, request.httpMethods.POST, fieldValue);
}
function videoAnalysisModelEnable(dataValue?: DynamicValue) {
  return request.request(routes.VIDEOANALYSISMODELENABLE, request.httpMethods.POST, dataValue);
}
function videoAnalysisModelSettings(inputValue?: DynamicValue) {
  return request.request(routes.VIDEOANALYSISMODELSETTINGS, request.httpMethods.POST, inputValue);
}
function videoAnalysisModelDelete(selectedValue?: DynamicValue) {
  return request.request(routes.VIDEOANALYSISMODELDELETE, request.httpMethods.POST, selectedValue);
}
function videoAnalysisChannelModels(rowValue?: DynamicValue) {
  return request.request(routes.VIDEOANALYSISCHANNELMODELS, request.httpMethods.POST, rowValue);
}
function getGB28181HistoryVideoList(fieldValue?: DynamicValue) {
  return request.request(routes.HISTORYVIDEOLIST, request.httpMethods.POST, fieldValue);
}
function getSnapVideoTree(fieldValue?: DynamicValue) {
  return request.request(routes.SNAPHISTORYIMAGESLIST, request.httpMethods.POST, fieldValue);
}
function getSnapTree(fieldValue?: DynamicValue) {
  return request.request(routes.HISTORYIMAGESLIST, request.httpMethods.POST, fieldValue);
}
function delVideo(fieldValue?: DynamicValue) {
  return request.request(routes.VIDEODEL, request.httpMethods.POST, fieldValue);
}
function addVideo(fieldValue?: DynamicValue) {
  return request.request(routes.VIDEOADD, request.httpMethods.POST, fieldValue);
}
function getLocalCameras() {
  return request.request(routes.LOCALCAMERALIST, request.httpMethods.POST);
}
function addLocalCamera(fieldValue?: DynamicValue) {
  return request.request(routes.LOCALCAMERAADD, request.httpMethods.POST, fieldValue);
}
function setVideoRecord(fieldValue?: DynamicValue) {
  return request.request(routes.VIDEORECORDSETTING, request.httpMethods.POST, fieldValue);
}
function editVideo(fieldValue?: DynamicValue) {
  return request.request(routes.VIDEOEDIT, request.httpMethods.POST, fieldValue);
}
function getVideoStatus(fieldValue?: DynamicValue) {
  return request.request(routes.GETVIDEOSTATUS, request.httpMethods.POST, fieldValue);
}
function setVideoStopOrStart(fieldValue?: DynamicValue) {
  return request.request(routes.SETVIDEOSTOPORSTART, request.httpMethods.POST, fieldValue);
}
function ptzControl(fieldValue?: DynamicValue) {
  return request.request(routes.PTZCONTROL, request.httpMethods.POST, fieldValue);
}
function getGB28181VideoList(fieldValue?: DynamicValue) {
  return request.request(routes.GETGB28181VIDEOLIST, request.httpMethods.POST, fieldValue);
}
function getMonibucaVideoList(_payload?: DynamicValue) {
  return request.request("/GetMonibucaVideoList", request.httpMethods.POST, _payload);
}
export { getMonibucaVideoList };
export { getVideoList };
export { videoAnalysisModelList };
export { videoAnalysisModelUpload };
export { videoAnalysisModelEnable };
export { videoAnalysisModelSettings };
export { videoAnalysisModelDelete };
export { videoAnalysisChannelModels };
export { getGB28181HistoryVideoList };
export { getSnapVideoTree };
export { getSnapTree };
export { delVideo };
export { addVideo };
export { getLocalCameras };
export { addLocalCamera };
export { setVideoRecord };
export { editVideo };
export { getVideoStatus };
export { setVideoStopOrStart };
export { ptzControl };
export { getGB28181VideoList };
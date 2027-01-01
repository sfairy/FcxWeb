// any-boundary: restored decompiled module surface
// Recovered webpack module 2a48 from chunk-59a81916.
// Extracted shared module 2a48
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/Request";
function getVideoList(itemValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.VIDEOLIST, request.httpMethods.POST, itemValue);
}
function videoAnalysisModelList(_extraArg1?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.VIDEOANALYSISMODELLIST, request.httpMethods.POST);
}
function videoAnalysisModelUpload(fieldValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.VIDEOANALYSISMODELUPLOAD, request.httpMethods.POST, fieldValue);
}
function videoAnalysisModelEnable(dataValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.VIDEOANALYSISMODELENABLE, request.httpMethods.POST, dataValue);
}
function videoAnalysisModelSettings(inputValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.VIDEOANALYSISMODELSETTINGS, request.httpMethods.POST, inputValue);
}
function videoAnalysisModelDelete(selectedValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.VIDEOANALYSISMODELDELETE, request.httpMethods.POST, selectedValue);
}
function videoAnalysisChannelModels(rowValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.VIDEOANALYSISCHANNELMODELS, request.httpMethods.POST, rowValue);
}
function getGB28181HistoryVideoList(fieldValueTertiary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.HISTORYVIDEOLIST, request.httpMethods.POST, fieldValueTertiary);
}
function getSnapVideoTree(fieldValueQuinary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.SNAPHISTORYIMAGESLIST, request.httpMethods.POST, fieldValueQuinary);
}
function getSnapTree(fieldValueSeptenary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.HISTORYIMAGESLIST, request.httpMethods.POST, fieldValueSeptenary);
}
function delVideo(fieldValueNonary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.VIDEODEL, request.httpMethods.POST, fieldValueNonary);
}
function addVideo(fieldValueAuxiliary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.VIDEOADD, request.httpMethods.POST, fieldValueAuxiliary);
}
function getLocalCameras(_extraArg1?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.LOCALCAMERALIST, request.httpMethods.POST);
}
function addLocalCamera(fieldValueBackup?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.LOCALCAMERAADD, request.httpMethods.POST, fieldValueBackup);
}
function setVideoRecord(fieldValueCandidate?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.VIDEORECORDSETTING, request.httpMethods.POST, fieldValueCandidate);
}
function editVideo(fieldValueCombined?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.VIDEOEDIT, request.httpMethods.POST, fieldValueCombined);
}
function getVideoStatus(fieldValueComputed?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.GETVIDEOSTATUS, request.httpMethods.POST, fieldValueComputed);
}
function setVideoStopOrStart(fieldValueCurrent?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.SETVIDEOSTOPORSTART, request.httpMethods.POST, fieldValueCurrent);
}
function ptzControl(fieldValueDetailed?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.PTZCONTROL, request.httpMethods.POST, fieldValueDetailed);
}
function getGB28181VideoList(fieldValueExpanded?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return request.request(routes.GETGB28181VIDEOLIST, request.httpMethods.POST, fieldValueExpanded);
}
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
// Recovered webpack module 2a48 from chunk-59a81916.
// Extracted shared module 2a48
import type { DynamicValue } from "@/types/dynamic";
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/Request";
function getVideoList(itemValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.VIDEOLIST, request.httpMethods.POST, itemValue);
}
function videoAnalysisModelList(_extraArg1?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.VIDEOANALYSISMODELLIST, request.httpMethods.POST);
}
function videoAnalysisModelUpload(fieldValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.VIDEOANALYSISMODELUPLOAD, request.httpMethods.POST, fieldValue);
}
function videoAnalysisModelEnable(dataValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.VIDEOANALYSISMODELENABLE, request.httpMethods.POST, dataValue);
}
function videoAnalysisModelSettings(inputValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.VIDEOANALYSISMODELSETTINGS, request.httpMethods.POST, inputValue);
}
function videoAnalysisModelDelete(selectedValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.VIDEOANALYSISMODELDELETE, request.httpMethods.POST, selectedValue);
}
function videoAnalysisChannelModels(rowValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.VIDEOANALYSISCHANNELMODELS, request.httpMethods.POST, rowValue);
}
function getGB28181HistoryVideoList(fieldValueTertiary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.HISTORYVIDEOLIST, request.httpMethods.POST, fieldValueTertiary);
}
function getSnapVideoTree(fieldValueQuinary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.SNAPHISTORYIMAGESLIST, request.httpMethods.POST, fieldValueQuinary);
}
function getSnapTree(fieldValueSeptenary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.HISTORYIMAGESLIST, request.httpMethods.POST, fieldValueSeptenary);
}
function delVideo(fieldValueNonary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.VIDEODEL, request.httpMethods.POST, fieldValueNonary);
}
function addVideo(fieldValueAuxiliary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.VIDEOADD, request.httpMethods.POST, fieldValueAuxiliary);
}
function getLocalCameras(_extraArg1?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.LOCALCAMERALIST, request.httpMethods.POST);
}
function addLocalCamera(fieldValueBackup?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.LOCALCAMERAADD, request.httpMethods.POST, fieldValueBackup);
}
function setVideoRecord(fieldValueCandidate?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.VIDEORECORDSETTING, request.httpMethods.POST, fieldValueCandidate);
}
function editVideo(fieldValueCombined?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.VIDEOEDIT, request.httpMethods.POST, fieldValueCombined);
}
function getVideoStatus(fieldValueComputed?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.GETVIDEOSTATUS, request.httpMethods.POST, fieldValueComputed);
}
function setVideoStopOrStart(fieldValueCurrent?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.SETVIDEOSTOPORSTART, request.httpMethods.POST, fieldValueCurrent);
}
function ptzControl(fieldValueDetailed?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.PTZCONTROL, request.httpMethods.POST, fieldValueDetailed);
}
function getGB28181VideoList(fieldValueExpanded?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.GETGB28181VIDEOLIST, request.httpMethods.POST, fieldValueExpanded);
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
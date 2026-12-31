// Recovered webpack module 2a48 from chunk-59a81916.
// Extracted shared module 2a48
import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/Request";
function getVideoList(fieldValueSecondary) {
  return aResult.apply(this, arguments);
}
function aResult() {
  return (aResult = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue(itemValue) {
    return regeneratorRuntime.a().wrap(function (prevValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return prevValue.abrupt("return", request.request(routes.VIDEOLIST, request.httpMethods.POST, itemValue));
        case 1:
        case "end":
          return prevValue.stop();
      }
    }, resolveValue);
  }))).apply(this, arguments);
}
function videoAnalysisModelList() {
  return aResultSecondary.apply(this, arguments);
}
function aResultSecondary() {
  return (aResultSecondary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSecondary() {
    return regeneratorRuntime.a().wrap(function (iteratorState) {
      for (;;) switch (iteratorState.prev = iteratorState.next) {
        case 0:
          return iteratorState.abrupt("return", request.request(routes.VIDEOANALYSISMODELLIST, request.httpMethods.POST));
        case 1:
        case "end":
          return iteratorState.stop();
      }
    }, resolveValueSecondary);
  }))).apply(this, arguments);
}
function videoAnalysisModelUpload(currentValue) {
  return aResultTertiary.apply(this, arguments);
}
function aResultTertiary() {
  return (aResultTertiary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueTertiary(fieldValue) {
    return regeneratorRuntime.a().wrap(function (iteratorStateSecondary) {
      for (;;) switch (iteratorStateSecondary.prev = iteratorStateSecondary.next) {
        case 0:
          return iteratorStateSecondary.abrupt("return", request.request(routes.VIDEOANALYSISMODELUPLOAD, request.httpMethods.POST, fieldValue));
        case 1:
        case "end":
          return iteratorStateSecondary.stop();
      }
    }, resolveValueTertiary);
  }))).apply(this, arguments);
}
function videoAnalysisModelEnable(entryValue) {
  return aResultQuaternary.apply(this, arguments);
}
function aResultQuaternary() {
  return (aResultQuaternary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueQuaternary(dataValue) {
    return regeneratorRuntime.a().wrap(function (iteratorStateTertiary) {
      for (;;) switch (iteratorStateTertiary.prev = iteratorStateTertiary.next) {
        case 0:
          return iteratorStateTertiary.abrupt("return", request.request(routes.VIDEOANALYSISMODELENABLE, request.httpMethods.POST, dataValue));
        case 1:
        case "end":
          return iteratorStateTertiary.stop();
      }
    }, resolveValueQuaternary);
  }))).apply(this, arguments);
}
function videoAnalysisModelSettings(optionValue) {
  return aResultQuinary.apply(this, arguments);
}
function aResultQuinary() {
  return (aResultQuinary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueQuinary(inputValue) {
    return regeneratorRuntime.a().wrap(function (iteratorStateQuaternary) {
      for (;;) switch (iteratorStateQuaternary.prev = iteratorStateQuaternary.next) {
        case 0:
          return iteratorStateQuaternary.abrupt("return", request.request(routes.VIDEOANALYSISMODELSETTINGS, request.httpMethods.POST, inputValue));
        case 1:
        case "end":
          return iteratorStateQuaternary.stop();
      }
    }, resolveValueQuinary);
  }))).apply(this, arguments);
}
function videoAnalysisModelDelete(resultValue) {
  return aResultSenary.apply(this, arguments);
}
function aResultSenary() {
  return (aResultSenary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSenary(selectedValue) {
    return regeneratorRuntime.a().wrap(function (iteratorStateQuinary) {
      for (;;) switch (iteratorStateQuinary.prev = iteratorStateQuinary.next) {
        case 0:
          return iteratorStateQuinary.abrupt("return", request.request(routes.VIDEOANALYSISMODELDELETE, request.httpMethods.POST, selectedValue));
        case 1:
        case "end":
          return iteratorStateQuinary.stop();
      }
    }, resolveValueSenary);
  }))).apply(this, arguments);
}
function videoAnalysisChannelModels(cellValue) {
  return aResultSeptenary.apply(this, arguments);
}
function aResultSeptenary() {
  return (aResultSeptenary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSeptenary(rowValue) {
    return regeneratorRuntime.a().wrap(function (iteratorStateSenary) {
      for (;;) switch (iteratorStateSenary.prev = iteratorStateSenary.next) {
        case 0:
          return iteratorStateSenary.abrupt("return", request.request(routes.VIDEOANALYSISCHANNELMODELS, request.httpMethods.POST, rowValue));
        case 1:
        case "end":
          return iteratorStateSenary.stop();
      }
    }, resolveValueSeptenary);
  }))).apply(this, arguments);
}
function getGB28181HistoryVideoList(payloadValue) {
  return aResultOctonary.apply(this, arguments);
}
function aResultOctonary() {
  return (aResultOctonary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueOctonary(fieldValueTertiary) {
    return regeneratorRuntime.a().wrap(function (iteratorStateSeptenary) {
      for (;;) switch (iteratorStateSeptenary.prev = iteratorStateSeptenary.next) {
        case 0:
          return iteratorStateSeptenary.abrupt("return", request.request(routes.HISTORYVIDEOLIST, request.httpMethods.POST, fieldValueTertiary));
        case 1:
        case "end":
          return iteratorStateSeptenary.stop();
      }
    }, resolveValueOctonary);
  }))).apply(this, arguments);
}
function getSnapVideoTree(fieldValueQuaternary) {
  return aResultNonary.apply(this, arguments);
}
function aResultNonary() {
  return (aResultNonary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueNonary(fieldValueQuinary) {
    return regeneratorRuntime.a().wrap(function (iteratorStateOctonary) {
      for (;;) switch (iteratorStateOctonary.prev = iteratorStateOctonary.next) {
        case 0:
          return iteratorStateOctonary.abrupt("return", request.request(routes.SNAPHISTORYIMAGESLIST, request.httpMethods.POST, fieldValueQuinary));
        case 1:
        case "end":
          return iteratorStateOctonary.stop();
      }
    }, resolveValueNonary);
  }))).apply(this, arguments);
}
function getSnapTree(fieldValueSenary) {
  return aResultDenary.apply(this, arguments);
}
function aResultDenary() {
  return (aResultDenary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueDenary(fieldValueSeptenary) {
    return regeneratorRuntime.a().wrap(function (iteratorStateNonary) {
      for (;;) switch (iteratorStateNonary.prev = iteratorStateNonary.next) {
        case 0:
          return iteratorStateNonary.abrupt("return", request.request(routes.HISTORYIMAGESLIST, request.httpMethods.POST, fieldValueSeptenary));
        case 1:
        case "end":
          return iteratorStateNonary.stop();
      }
    }, resolveValueDenary);
  }))).apply(this, arguments);
}
function delVideo(fieldValueOctonary) {
  return aResultAuxiliary.apply(this, arguments);
}
function aResultAuxiliary() {
  return (aResultAuxiliary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueAuxiliary(fieldValueNonary) {
    return regeneratorRuntime.a().wrap(function (iteratorStateDenary) {
      for (;;) switch (iteratorStateDenary.prev = iteratorStateDenary.next) {
        case 0:
          return iteratorStateDenary.abrupt("return", request.request(routes.VIDEODEL, request.httpMethods.POST, fieldValueNonary));
        case 1:
        case "end":
          return iteratorStateDenary.stop();
      }
    }, resolveValueAuxiliary);
  }))).apply(this, arguments);
}
function addVideo(fieldValueDenary) {
  return aResultAlternate.apply(this, arguments);
}
function aResultAlternate() {
  return (aResultAlternate = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueAlternate(fieldValueAuxiliary) {
    return regeneratorRuntime.a().wrap(function (iteratorStateAuxiliary) {
      for (;;) switch (iteratorStateAuxiliary.prev = iteratorStateAuxiliary.next) {
        case 0:
          return iteratorStateAuxiliary.abrupt("return", request.request(routes.VIDEOADD, request.httpMethods.POST, fieldValueAuxiliary));
        case 1:
        case "end":
          return iteratorStateAuxiliary.stop();
      }
    }, resolveValueAlternate);
  }))).apply(this, arguments);
}
function getLocalCameras() {
  return aResultBackup.apply(this, arguments);
}
function aResultBackup() {
  return (aResultBackup = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueBackup() {
    return regeneratorRuntime.a().wrap(function (iteratorStateAlternate) {
      for (;;) switch (iteratorStateAlternate.prev = iteratorStateAlternate.next) {
        case 0:
          return iteratorStateAlternate.abrupt("return", request.request(routes.LOCALCAMERALIST, request.httpMethods.POST));
        case 1:
        case "end":
          return iteratorStateAlternate.stop();
      }
    }, resolveValueBackup);
  }))).apply(this, arguments);
}
function addLocalCamera(fieldValueAlternate) {
  return aResultCached.apply(this, arguments);
}
function aResultCached() {
  return (aResultCached = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueCached(fieldValueBackup) {
    return regeneratorRuntime.a().wrap(function (iteratorStateBackup) {
      for (;;) switch (iteratorStateBackup.prev = iteratorStateBackup.next) {
        case 0:
          return iteratorStateBackup.abrupt("return", request.request(routes.LOCALCAMERAADD, request.httpMethods.POST, fieldValueBackup));
        case 1:
        case "end":
          return iteratorStateBackup.stop();
      }
    }, resolveValueCached);
  }))).apply(this, arguments);
}
function setVideoRecord(fieldValueCached) {
  return aResultCandidate.apply(this, arguments);
}
function aResultCandidate() {
  return (aResultCandidate = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueCandidate(fieldValueCandidate) {
    return regeneratorRuntime.a().wrap(function (iteratorStateCached) {
      for (;;) switch (iteratorStateCached.prev = iteratorStateCached.next) {
        case 0:
          return iteratorStateCached.abrupt("return", request.request(routes.VIDEORECORDSETTING, request.httpMethods.POST, fieldValueCandidate));
        case 1:
        case "end":
          return iteratorStateCached.stop();
      }
    }, resolveValueCandidate);
  }))).apply(this, arguments);
}
function editVideo(fieldValueCaptured) {
  return aResultCaptured.apply(this, arguments);
}
function aResultCaptured() {
  return (aResultCaptured = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueCaptured(fieldValueCombined) {
    return regeneratorRuntime.a().wrap(function (iteratorStateCandidate) {
      for (;;) switch (iteratorStateCandidate.prev = iteratorStateCandidate.next) {
        case 0:
          return iteratorStateCandidate.abrupt("return", request.request(routes.VIDEOEDIT, request.httpMethods.POST, fieldValueCombined));
        case 1:
        case "end":
          return iteratorStateCandidate.stop();
      }
    }, resolveValueCaptured);
  }))).apply(this, arguments);
}
function getVideoStatus(fieldValueCompact) {
  return aResultCombined.apply(this, arguments);
}
function aResultCombined() {
  return (aResultCombined = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueCombined(fieldValueComputed) {
    return regeneratorRuntime.a().wrap(function (iteratorStateCaptured) {
      for (;;) switch (iteratorStateCaptured.prev = iteratorStateCaptured.next) {
        case 0:
          return iteratorStateCaptured.abrupt("return", request.request(routes.GETVIDEOSTATUS, request.httpMethods.POST, fieldValueComputed));
        case 1:
        case "end":
          return iteratorStateCaptured.stop();
      }
    }, resolveValueCombined);
  }))).apply(this, arguments);
}
function setVideoStopOrStart(fieldValueContextual) {
  return aResultCompact.apply(this, arguments);
}
function aResultCompact() {
  return (aResultCompact = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueCompact(fieldValueCurrent) {
    return regeneratorRuntime.a().wrap(function (iteratorStateCombined) {
      for (;;) switch (iteratorStateCombined.prev = iteratorStateCombined.next) {
        case 0:
          return iteratorStateCombined.abrupt("return", request.request(routes.SETVIDEOSTOPORSTART, request.httpMethods.POST, fieldValueCurrent));
        case 1:
        case "end":
          return iteratorStateCombined.stop();
      }
    }, resolveValueCompact);
  }))).apply(this, arguments);
}
function ptzControl(fieldValueDerived) {
  return aResultComputed.apply(this, arguments);
}
function aResultComputed() {
  return (aResultComputed = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueComputed(fieldValueDetailed) {
    return regeneratorRuntime.a().wrap(function (iteratorStateCompact) {
      for (;;) switch (iteratorStateCompact.prev = iteratorStateCompact.next) {
        case 0:
          return iteratorStateCompact.abrupt("return", request.request(routes.PTZCONTROL, request.httpMethods.POST, fieldValueDetailed));
        case 1:
        case "end":
          return iteratorStateCompact.stop();
      }
    }, resolveValueComputed);
  }))).apply(this, arguments);
}
function getGB28181VideoList(fieldValueEffective) {
  return aResultContextual.apply(this, arguments);
}
function aResultContextual() {
  return (aResultContextual = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueContextual(fieldValueExpanded) {
    return regeneratorRuntime.a().wrap(function (iteratorStateComputed) {
      for (;;) switch (iteratorStateComputed.prev = iteratorStateComputed.next) {
        case 0:
          return iteratorStateComputed.abrupt("return", request.request(routes.GETGB28181VIDEOLIST, request.httpMethods.POST, fieldValueExpanded));
        case 1:
        case "end":
          return iteratorStateComputed.stop();
      }
    }, resolveValueContextual);
  }))).apply(this, arguments);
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
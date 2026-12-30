// Recovered webpack module 2a48 from chunk-59a81916.
// Extracted shared module 2a48
import * as regeneratorRuntime from "@/utils/runtime/regeneratorRuntime";
import * as asyncToGenerator from "@/utils/runtime/asyncToGenerator";
import * as routes from "@/constants/routes";
import * as request2 from "@/api/services/request";
function getVideoList2(value) {
  return aResult.apply(this, arguments);
}
function aResult() {
  return (aResult = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue(itemValue) {
    return regeneratorRuntime.a().wrap(function (prevValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return prevValue.abrupt("return", request2.request(routes.VIDEOLIST, request2.httpMethods.POST, itemValue));
        case 1:
        case "end":
          return prevValue.stop();
      }
    }, resolveValue);
  }))).apply(this, arguments);
}
function videoAnalysisModelList2() {
  return aResult2.apply(this, arguments);
}
function aResult2() {
  return (aResult2 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue2() {
    return regeneratorRuntime.a().wrap(function (prevValue2) {
      for (;;) switch (prevValue2.prev = prevValue2.next) {
        case 0:
          return prevValue2.abrupt("return", request2.request(routes.VIDEOANALYSISMODELLIST, request2.httpMethods.POST));
        case 1:
        case "end":
          return prevValue2.stop();
      }
    }, resolveValue2);
  }))).apply(this, arguments);
}
function videoAnalysisModelUpload2(currentValue) {
  return aResult3.apply(this, arguments);
}
function aResult3() {
  return (aResult3 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue3(fieldValue) {
    return regeneratorRuntime.a().wrap(function (prevValue3) {
      for (;;) switch (prevValue3.prev = prevValue3.next) {
        case 0:
          return prevValue3.abrupt("return", request2.request(routes.VIDEOANALYSISMODELUPLOAD, request2.httpMethods.POST, fieldValue));
        case 1:
        case "end":
          return prevValue3.stop();
      }
    }, resolveValue3);
  }))).apply(this, arguments);
}
function videoAnalysisModelEnable2(entryValue) {
  return aResult4.apply(this, arguments);
}
function aResult4() {
  return (aResult4 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue4(dataValue) {
    return regeneratorRuntime.a().wrap(function (prevValue4) {
      for (;;) switch (prevValue4.prev = prevValue4.next) {
        case 0:
          return prevValue4.abrupt("return", request2.request(routes.VIDEOANALYSISMODELENABLE, request2.httpMethods.POST, dataValue));
        case 1:
        case "end":
          return prevValue4.stop();
      }
    }, resolveValue4);
  }))).apply(this, arguments);
}
function videoAnalysisModelSettings2(optionValue) {
  return aResult5.apply(this, arguments);
}
function aResult5() {
  return (aResult5 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue5(inputValue) {
    return regeneratorRuntime.a().wrap(function (prevValue5) {
      for (;;) switch (prevValue5.prev = prevValue5.next) {
        case 0:
          return prevValue5.abrupt("return", request2.request(routes.VIDEOANALYSISMODELSETTINGS, request2.httpMethods.POST, inputValue));
        case 1:
        case "end":
          return prevValue5.stop();
      }
    }, resolveValue5);
  }))).apply(this, arguments);
}
function videoAnalysisModelDelete2(resultValue) {
  return aResult6.apply(this, arguments);
}
function aResult6() {
  return (aResult6 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue6(selectedValue) {
    return regeneratorRuntime.a().wrap(function (prevValue6) {
      for (;;) switch (prevValue6.prev = prevValue6.next) {
        case 0:
          return prevValue6.abrupt("return", request2.request(routes.VIDEOANALYSISMODELDELETE, request2.httpMethods.POST, selectedValue));
        case 1:
        case "end":
          return prevValue6.stop();
      }
    }, resolveValue6);
  }))).apply(this, arguments);
}
function videoAnalysisChannelModels2(cellValue) {
  return aResult7.apply(this, arguments);
}
function aResult7() {
  return (aResult7 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue7(rowValue) {
    return regeneratorRuntime.a().wrap(function (prevValue7) {
      for (;;) switch (prevValue7.prev = prevValue7.next) {
        case 0:
          return prevValue7.abrupt("return", request2.request(routes.VIDEOANALYSISCHANNELMODELS, request2.httpMethods.POST, rowValue));
        case 1:
        case "end":
          return prevValue7.stop();
      }
    }, resolveValue7);
  }))).apply(this, arguments);
}
function getGB28181HistoryVideoList2(payloadValue) {
  return aResult8.apply(this, arguments);
}
function aResult8() {
  return (aResult8 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue8(valueA) {
    return regeneratorRuntime.a().wrap(function (prevValue8) {
      for (;;) switch (prevValue8.prev = prevValue8.next) {
        case 0:
          return prevValue8.abrupt("return", request2.request(routes.HISTORYVIDEOLIST, request2.httpMethods.POST, valueA));
        case 1:
        case "end":
          return prevValue8.stop();
      }
    }, resolveValue8);
  }))).apply(this, arguments);
}
function getSnapVideoTree2(valueB) {
  return aResult9.apply(this, arguments);
}
function aResult9() {
  return (aResult9 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue9(valueC) {
    return regeneratorRuntime.a().wrap(function (prevValue9) {
      for (;;) switch (prevValue9.prev = prevValue9.next) {
        case 0:
          return prevValue9.abrupt("return", request2.request(routes.SNAPHISTORYIMAGESLIST, request2.httpMethods.POST, valueC));
        case 1:
        case "end":
          return prevValue9.stop();
      }
    }, resolveValue9);
  }))).apply(this, arguments);
}
function getSnapTree2(valueD) {
  return aResult10.apply(this, arguments);
}
function aResult10() {
  return (aResult10 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue10(valueE) {
    return regeneratorRuntime.a().wrap(function (prevValue10) {
      for (;;) switch (prevValue10.prev = prevValue10.next) {
        case 0:
          return prevValue10.abrupt("return", request2.request(routes.HISTORYIMAGESLIST, request2.httpMethods.POST, valueE));
        case 1:
        case "end":
          return prevValue10.stop();
      }
    }, resolveValue10);
  }))).apply(this, arguments);
}
function delVideo2(valueF) {
  return aResult11.apply(this, arguments);
}
function aResult11() {
  return (aResult11 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue11(valueG) {
    return regeneratorRuntime.a().wrap(function (prevValue11) {
      for (;;) switch (prevValue11.prev = prevValue11.next) {
        case 0:
          return prevValue11.abrupt("return", request2.request(routes.VIDEODEL, request2.httpMethods.POST, valueG));
        case 1:
        case "end":
          return prevValue11.stop();
      }
    }, resolveValue11);
  }))).apply(this, arguments);
}
function addVideo2(valueH) {
  return aResult12.apply(this, arguments);
}
function aResult12() {
  return (aResult12 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue12(valueJ) {
    return regeneratorRuntime.a().wrap(function (prevValue12) {
      for (;;) switch (prevValue12.prev = prevValue12.next) {
        case 0:
          return prevValue12.abrupt("return", request2.request(routes.VIDEOADD, request2.httpMethods.POST, valueJ));
        case 1:
        case "end":
          return prevValue12.stop();
      }
    }, resolveValue12);
  }))).apply(this, arguments);
}
function getLocalCameras2() {
  return aResult13.apply(this, arguments);
}
function aResult13() {
  return (aResult13 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue13() {
    return regeneratorRuntime.a().wrap(function (prevValue13) {
      for (;;) switch (prevValue13.prev = prevValue13.next) {
        case 0:
          return prevValue13.abrupt("return", request2.request(routes.LOCALCAMERALIST, request2.httpMethods.POST));
        case 1:
        case "end":
          return prevValue13.stop();
      }
    }, resolveValue13);
  }))).apply(this, arguments);
}
function addLocalCamera2(valueK) {
  return aResult14.apply(this, arguments);
}
function aResult14() {
  return (aResult14 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue14(valueL) {
    return regeneratorRuntime.a().wrap(function (prevValue14) {
      for (;;) switch (prevValue14.prev = prevValue14.next) {
        case 0:
          return prevValue14.abrupt("return", request2.request(routes.LOCALCAMERAADD, request2.httpMethods.POST, valueL));
        case 1:
        case "end":
          return prevValue14.stop();
      }
    }, resolveValue14);
  }))).apply(this, arguments);
}
function setVideoRecord2(valueM) {
  return aResult15.apply(this, arguments);
}
function aResult15() {
  return (aResult15 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue15(valueN) {
    return regeneratorRuntime.a().wrap(function (prevValue15) {
      for (;;) switch (prevValue15.prev = prevValue15.next) {
        case 0:
          return prevValue15.abrupt("return", request2.request(routes.VIDEORECORDSETTING, request2.httpMethods.POST, valueN));
        case 1:
        case "end":
          return prevValue15.stop();
      }
    }, resolveValue15);
  }))).apply(this, arguments);
}
function editVideo2(valueP) {
  return aResult16.apply(this, arguments);
}
function aResult16() {
  return (aResult16 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue16(valueQ) {
    return regeneratorRuntime.a().wrap(function (prevValue16) {
      for (;;) switch (prevValue16.prev = prevValue16.next) {
        case 0:
          return prevValue16.abrupt("return", request2.request(routes.VIDEOEDIT, request2.httpMethods.POST, valueQ));
        case 1:
        case "end":
          return prevValue16.stop();
      }
    }, resolveValue16);
  }))).apply(this, arguments);
}
function getVideoStatus2(valueR) {
  return aResult17.apply(this, arguments);
}
function aResult17() {
  return (aResult17 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue17(valueS) {
    return regeneratorRuntime.a().wrap(function (prevValue17) {
      for (;;) switch (prevValue17.prev = prevValue17.next) {
        case 0:
          return prevValue17.abrupt("return", request2.request(routes.GETVIDEOSTATUS, request2.httpMethods.POST, valueS));
        case 1:
        case "end":
          return prevValue17.stop();
      }
    }, resolveValue17);
  }))).apply(this, arguments);
}
function setVideoStopOrStart2(valueT) {
  return aResult18.apply(this, arguments);
}
function aResult18() {
  return (aResult18 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue18(valueU) {
    return regeneratorRuntime.a().wrap(function (prevValue18) {
      for (;;) switch (prevValue18.prev = prevValue18.next) {
        case 0:
          return prevValue18.abrupt("return", request2.request(routes.SETVIDEOSTOPORSTART, request2.httpMethods.POST, valueU));
        case 1:
        case "end":
          return prevValue18.stop();
      }
    }, resolveValue18);
  }))).apply(this, arguments);
}
function ptzControl2(valueV) {
  return aResult19.apply(this, arguments);
}
function aResult19() {
  return (aResult19 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue19(valueW) {
    return regeneratorRuntime.a().wrap(function (prevValue19) {
      for (;;) switch (prevValue19.prev = prevValue19.next) {
        case 0:
          return prevValue19.abrupt("return", request2.request(routes.PTZCONTROL, request2.httpMethods.POST, valueW));
        case 1:
        case "end":
          return prevValue19.stop();
      }
    }, resolveValue19);
  }))).apply(this, arguments);
}
function getGB28181VideoList2(valueX) {
  return aResult20.apply(this, arguments);
}
function aResult20() {
  return (aResult20 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue20(valueY) {
    return regeneratorRuntime.a().wrap(function (prevValue20) {
      for (;;) switch (prevValue20.prev = prevValue20.next) {
        case 0:
          return prevValue20.abrupt("return", request2.request(routes.GETGB28181VIDEOLIST, request2.httpMethods.POST, valueY));
        case 1:
        case "end":
          return prevValue20.stop();
      }
    }, resolveValue20);
  }))).apply(this, arguments);
}
export { getVideoList2 as getVideoList };
export { videoAnalysisModelList2 as videoAnalysisModelList };
export { videoAnalysisModelUpload2 as videoAnalysisModelUpload };
export { videoAnalysisModelEnable2 as videoAnalysisModelEnable };
export { videoAnalysisModelSettings2 as videoAnalysisModelSettings };
export { videoAnalysisModelDelete2 as videoAnalysisModelDelete };
export { videoAnalysisChannelModels2 as videoAnalysisChannelModels };
export { getGB28181HistoryVideoList2 as getGB28181HistoryVideoList };
export { getSnapVideoTree2 as getSnapVideoTree };
export { getSnapTree2 as getSnapTree };
export { delVideo2 as delVideo };
export { addVideo2 as addVideo };
export { getLocalCameras2 as getLocalCameras };
export { addLocalCamera2 as addLocalCamera };
export { setVideoRecord2 as setVideoRecord };
export { editVideo2 as editVideo };
export { getVideoStatus2 as getVideoStatus };
export { setVideoStopOrStart2 as setVideoStopOrStart };
export { ptzControl2 as ptzControl };
export { getGB28181VideoList2 as getGB28181VideoList };
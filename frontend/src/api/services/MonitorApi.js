// Recovered webpack module 600d (device monitoring / realtime read-write APIs from original app bundle).
import * as request from "@/api/services/Request";
import * as ROUTES from "@/constants/Routes";
function authSnapshot() {
  return [request.getAuthToken(), request.getAuthToken(request.authModes.AUTH1), request.getAuthToken(request.authModes.AUTH3)].join("\0");
}
function isHttpOk(responseResult) {
  return Number.isInteger(responseResult && responseResult.status) && responseResult.status >= 200 && responseResult.status < 300;
}
function monitorTree() {
  return request.request(ROUTES.MONITORTREE, request.httpMethods.POST);
}
export { monitorTree };
function monitorAdd(payloadData) {
  return request.request(ROUTES.MONITORADD, request.httpMethods.POST, payloadData, {
    timeout: 12000000
  });
}
export { monitorAdd };
function ping(payloadDataSecondary) {
  return request.request(ROUTES.PINGICMP, request.httpMethods.POST, payloadDataSecondary, {
    timeout: 12000000
  });
}
export { ping };
function monitorEdit(payloadDataTertiary) {
  return request.request(ROUTES.MONITOREDIT, request.httpMethods.POST, payloadDataTertiary, {
    timeout: 12000000
  });
}
export { monitorEdit };
function monitorDel(payloadDataQuaternary) {
  return request.request(ROUTES.MONITORDEL, request.httpMethods.POST, payloadDataQuaternary, {
    timeout: 12000000
  });
}
export { monitorDel };
async function fetchMonitorRealData(payloadDataQuinary) {
  const snapshot = authSnapshot();
  const responseResultSecondary = await request.request(ROUTES.MONITORREALDATA, request.httpMethods.POST, payloadDataQuinary);
  return snapshot === authSnapshot() ? responseResultSecondary : Object.assign({}, responseResultSecondary, {
    data: {
      code: -1,
      realData: []
    }
  });
}
export { fetchMonitorRealData };
async function fetchMonitorRealDataByUuid(payloadDataSenary, config) {
  const snapshot = authSnapshot();
  const responseResultTertiary = await request.request(ROUTES.MONITORREALDATABYUUID, request.httpMethods.POST, payloadDataSenary, config);
  return snapshot === authSnapshot() ? responseResultTertiary : Object.assign({}, responseResultTertiary, {
    data: {
      code: -1,
      realData: []
    }
  });
}
export { fetchMonitorRealDataByUuid };
function supportDevice(payloadDataSeptenary) {
  return request.request(ROUTES.SUPPORTDEVICELIST, request.httpMethods.POST, payloadDataSeptenary);
}
export { supportDevice };
function setData(responseResultQuaternary) {
  const body = responseResultQuaternary == null ? undefined : responseResultQuaternary.data;
  return isHttpOk(responseResultQuaternary) && (body == null ? undefined : body.code) === 0 && (body.WriteOutcome == null || body.WriteOutcome === "accepted");
}
export { setData };
async function writeMonitorDeviceDataWithNotify(payloadDataOctonary, componentContext) {
  const notification = componentContext && componentContext.$notification;
  const entryKey = `device-write-${Date.now()}`;
  const notify = status => {
    if (!notification) return;
    const labelMap = {
      sending: "SetSending",
      pending: "SetWaitingForFeedback",
      confirmed: "SetFeedbackConfirmed",
      unconfirmed: "SetFeedbackUnconfirmed",
      event: "SetNoConfirmer",
      accepted: "SetSuccess",
      rejected: "SetFailed",
      unknown: "SetResultUnknown"
    };
    const label = labelMap[status];
    if (label && componentContext && typeof componentContext.$t === "function") {
      const type = status === "confirmed" || status === "accepted" ? "success" : status === "rejected" ? "error" : status === "unconfirmed" || status === "unknown" ? "warning" : "info";
      notification[type]({
        key: entryKey,
        message: componentContext.$t(`readData.${label}`),
        duration: status === "sending" || status === "pending" ? 0 : 4
      });
    } else if (typeof notification.close === "function") {
      notification.close(entryKey);
    }
  };
  notify("sending");
  try {
    const responseResultQuinary = await request.request(ROUTES.SETDATA, request.httpMethods.POST, payloadDataOctonary, {
      timeout: 10000
    });
    if (isHttpOk(responseResultQuinary) && typeof (responseResultQuinary.data && responseResultQuinary.data.code) === "number") {
      if (responseResultQuinary.data.WriteOutcome === "unknown") notify("unknown");else if (setData(responseResultQuinary)) notify("accepted");else notify("rejected");
    } else {
      notify("unknown");
    }
    return responseResultQuinary;
  } catch (err) {
    const writeOutcome = err && err.response && err.response.data && err.response.data.WriteOutcome;
    if (writeOutcome === "unknown") notify("unknown");else if (writeOutcome === "rejected" || [400, 401, 403, 404, 405, 413, 415, 422, 429].includes(err && err.response && err.response.status)) notify("rejected");else notify("unknown");
    throw err;
  }
}
export { writeMonitorDeviceDataWithNotify };
function getDeviceModelDataList(payloadDataNonary) {
  return request.request(ROUTES.GETDEVICEMODELDATALIST, request.httpMethods.POST, payloadDataNonary);
}
export { getDeviceModelDataList };
function setDeviceStartOrStop(payloadDataDenary) {
  return request.request(ROUTES.SETDEVICESTARTORSTOP, request.httpMethods.POST, payloadDataDenary);
}
export { setDeviceStartOrStop };
function monitorCopy(payloadDataAuxiliary) {
  return request.request(ROUTES.MONITORCOPY, request.httpMethods.POST, payloadDataAuxiliary, {
    timeout: 12000000
  });
}
export { monitorCopy };
function monitorAllDel(payloadDataAlternate) {
  return request.request(ROUTES.MONITORDELALL, request.httpMethods.POST, payloadDataAlternate, {
    timeout: 12000000
  });
}
export { monitorAllDel };
function getRealDataByUuid(payloadDataBackup) {
  return request.request(ROUTES.GETREALDATATOTABLE, request.httpMethods.POST, payloadDataBackup, {
    timeout: 12000000
  });
}
export { getRealDataByUuid };
export default {
  monitorCopy,
  getDeviceModelDataList,
  getRealDataByUuid,
  setDeviceStartOrStop,
  ping,
  monitorAdd,
  monitorAllDel,
  monitorDel,
  monitorEdit,
  monitorTree,
  fetchMonitorRealData,
  fetchMonitorRealDataByUuid,
  supportDevice,
  setData,
  writeMonitorDeviceDataWithNotify
};
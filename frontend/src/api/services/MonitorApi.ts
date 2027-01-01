// Recovered webpack module 600d (device monitoring / realtime read-write APIs from original app bundle).
import type { DynamicValue } from "@/types/dynamic";
import * as request from "@/api/services/Request";
import * as ROUTES from "@/constants/Routes";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
function authSnapshot(_extraArg1?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return [request.getAuthToken(), request.getAuthToken(request.authModes.AUTH1), request.getAuthToken(request.authModes.AUTH3)].join("\0");
}
function isHttpOk(responseResult?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return Number.isInteger(responseResult && responseResult.status) && responseResult.status >= 200 && responseResult.status < 300;
}
function monitorTree(_extraArg1?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.MONITORTREE, request.httpMethods.POST);
}
export { monitorTree };
function monitorAdd(payloadData?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.MONITORADD, request.httpMethods.POST, payloadData, {
    timeout: 12000000
  });
}
export { monitorAdd };
function ping(payloadDataSecondary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.PINGICMP, request.httpMethods.POST, payloadDataSecondary, {
    timeout: 12000000
  });
}
export { ping };
function monitorEdit(payloadDataTertiary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.MONITOREDIT, request.httpMethods.POST, payloadDataTertiary, {
    timeout: 12000000
  });
}
export { monitorEdit };
function monitorDel(payloadDataQuaternary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.MONITORDEL, request.httpMethods.POST, payloadDataQuaternary, {
    timeout: 12000000
  });
}
export { monitorDel };
async function fetchMonitorRealData(payloadDataQuinary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  const snapshot: DynamicValue = authSnapshot();
  const responseResultSecondary: DynamicValue = await request.request(ROUTES.MONITORREALDATA, request.httpMethods.POST, payloadDataQuinary);
  return snapshot === authSnapshot() ? responseResultSecondary : Object.assign({}, responseResultSecondary, {
    data: {
      code: -1,
      realData: []
    }
  });
}
export { fetchMonitorRealData };
async function fetchMonitorRealDataByUuid(payloadDataSenary?: DynamicValue, config?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  const snapshot: DynamicValue = authSnapshot();
  const responseResultTertiary: DynamicValue = await request.request(ROUTES.MONITORREALDATABYUUID, request.httpMethods.POST, payloadDataSenary, config);
  return snapshot === authSnapshot() ? responseResultTertiary : Object.assign({}, responseResultTertiary, {
    data: {
      code: -1,
      realData: []
    }
  });
}
export { fetchMonitorRealDataByUuid };
function supportDevice(payloadDataSeptenary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.SUPPORTDEVICELIST, request.httpMethods.POST, payloadDataSeptenary);
}
export { supportDevice };
function setData(responseResultQuaternary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  const body: DynamicValue = responseResultQuaternary == null ? undefined : responseResultQuaternary.data;
  return isHttpOk(responseResultQuaternary) && (body == null ? undefined : body.code) === 0 && (body.WriteOutcome == null || body.WriteOutcome === "accepted");
}
export { setData };
async function writeMonitorDeviceDataWithNotify(payloadDataOctonary?: DynamicValue, componentContext?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  const notification: DynamicValue = componentContext && __notification;
  const entryKey: DynamicValue = `device-write-${Date.now()}`;
  const notify: DynamicValue = (status?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) => {
    if (!notification) return;
    const labelMap: DynamicValue = {
      sending: "SetSending",
      pending: "SetWaitingForFeedback",
      confirmed: "SetFeedbackConfirmed",
      unconfirmed: "SetFeedbackUnconfirmed",
      event: "SetNoConfirmer",
      accepted: "SetSuccess",
      rejected: "SetFailed",
      unknown: "SetResultUnknown"
    };
    const label: DynamicValue = labelMap[status];
    if (label && componentContext && typeof componentContext.$t === "function") {
      const type: DynamicValue = status === "confirmed" || status === "accepted" ? "success" : status === "rejected" ? "error" : status === "unconfirmed" || status === "unknown" ? "warning" : "info";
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
    const responseResultQuinary: DynamicValue = await request.request(ROUTES.SETDATA, request.httpMethods.POST, payloadDataOctonary, {
      timeout: 10000
    });
    if (isHttpOk(responseResultQuinary) && typeof (responseResultQuinary.data && responseResultQuinary.data.code) === "number") {
      if (responseResultQuinary.data.WriteOutcome === "unknown") notify("unknown");else if (setData(responseResultQuinary)) notify("accepted");else notify("rejected");
    } else {
      notify("unknown");
    }
    return responseResultQuinary;
  } catch (err: DynamicValue) {
    const writeOutcome: DynamicValue = err && err.response && err.response.data && err.response.data.WriteOutcome;
    if (writeOutcome === "unknown") notify("unknown");else if (writeOutcome === "rejected" || [400, 401, 403, 404, 405, 413, 415, 422, 429].includes(err && err.response && err.response.status)) notify("rejected");else notify("unknown");
    throw err;
  }
}
export { writeMonitorDeviceDataWithNotify };
function getDeviceModelDataList(payloadDataNonary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.GETDEVICEMODELDATALIST, request.httpMethods.POST, payloadDataNonary);
}
export { getDeviceModelDataList };
function setDeviceStartOrStop(payloadDataDenary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.SETDEVICESTARTORSTOP, request.httpMethods.POST, payloadDataDenary);
}
export { setDeviceStartOrStop };
function monitorCopy(payloadDataAuxiliary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.MONITORCOPY, request.httpMethods.POST, payloadDataAuxiliary, {
    timeout: 12000000
  });
}
export { monitorCopy };
function monitorAllDel(payloadDataAlternate?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(ROUTES.MONITORDELALL, request.httpMethods.POST, payloadDataAlternate, {
    timeout: 12000000
  });
}
export { monitorAllDel };
function getRealDataByUuid(payloadDataBackup?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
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
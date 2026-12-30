// Recovered webpack module 600d (device monitoring / realtime read-write APIs from original app bundle).
import * as request from "@/api/services/request";
import * as ROUTES from "@/constants/routes";
function authSnapshot() {
  return [request.getAuthToken(), request.getAuthToken(request.authModes.AUTH1), request.getAuthToken(request.authModes.AUTH3)].join("\0");
}
function isHttpOk(res) {
  return Number.isInteger(res && res.status) && res.status >= 200 && res.status < 300;
}
function monitorTree() {
  return request.request(ROUTES.MONITORTREE, request.httpMethods.POST);
}
export { monitorTree };
function monitorAdd(data) {
  return request.request(ROUTES.MONITORADD, request.httpMethods.POST, data, {
    timeout: 12000000
  });
}
export { monitorAdd };
function ping(data) {
  return request.request(ROUTES.PINGICMP, request.httpMethods.POST, data, {
    timeout: 12000000
  });
}
export { ping };
function monitorEdit(data) {
  return request.request(ROUTES.MONITOREDIT, request.httpMethods.POST, data, {
    timeout: 12000000
  });
}
export { monitorEdit };
function monitorDel(data) {
  return request.request(ROUTES.MONITORDEL, request.httpMethods.POST, data, {
    timeout: 12000000
  });
}
export { monitorDel };
export async function k(data) {
  const snapshot = authSnapshot();
  const res = await request.request(ROUTES.MONITORREALDATA, request.httpMethods.POST, data);
  return snapshot === authSnapshot() ? res : Object.assign({}, res, {
    data: {
      code: -1,
      realData: []
    }
  });
}
export async function l(data, config) {
  const snapshot = authSnapshot();
  const res = await request.request(ROUTES.MONITORREALDATABYUUID, request.httpMethods.POST, data, config);
  return snapshot === authSnapshot() ? res : Object.assign({}, res, {
    data: {
      code: -1,
      realData: []
    }
  });
}
function supportDevice(data) {
  return request.request(ROUTES.SUPPORTDEVICELIST, request.httpMethods.POST, data);
}
export { supportDevice };
function setData(res) {
  const body = res == null ? undefined : res.data;
  return isHttpOk(res) && (body == null ? undefined : body.code) === 0 && (body.WriteOutcome == null || body.WriteOutcome === "accepted");
}
export { setData };
export async function o(data, vm) {
  const notification = vm && vm.$notification;
  const key = `device-write-${Date.now()}`;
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
    if (label && vm && typeof vm.$t === "function") {
      const type = status === "confirmed" || status === "accepted" ? "success" : status === "rejected" ? "error" : status === "unconfirmed" || status === "unknown" ? "warning" : "info";
      notification[type]({
        key,
        message: vm.$t(`readData.${label}`),
        duration: status === "sending" || status === "pending" ? 0 : 4
      });
    } else if (typeof notification.close === "function") {
      notification.close(key);
    }
  };
  notify("sending");
  try {
    const res = await request.request(ROUTES.SETDATA, request.httpMethods.POST, data, {
      timeout: 10000
    });
    if (isHttpOk(res) && typeof (res.data && res.data.code) === "number") {
      if (res.data.WriteOutcome === "unknown") notify("unknown");else if (setData(res)) notify("accepted");else notify("rejected");
    } else {
      notify("unknown");
    }
    return res;
  } catch (err) {
    const writeOutcome = err && err.response && err.response.data && err.response.data.WriteOutcome;
    if (writeOutcome === "unknown") notify("unknown");else if (writeOutcome === "rejected" || [400, 401, 403, 404, 405, 413, 415, 422, 429].includes(err && err.response && err.response.status)) notify("rejected");else notify("unknown");
    throw err;
  }
}
function getDeviceModelDataList(data) {
  return request.request(ROUTES.GETDEVICEMODELDATALIST, request.httpMethods.POST, data);
}
export { getDeviceModelDataList };
function setDeviceStartOrStop(data) {
  return request.request(ROUTES.SETDEVICESTARTORSTOP, request.httpMethods.POST, data);
}
export { setDeviceStartOrStop };
function monitorCopy(data) {
  return request.request(ROUTES.MONITORCOPY, request.httpMethods.POST, data, {
    timeout: 12000000
  });
}
export { monitorCopy };
function monitorAllDel(data) {
  return request.request(ROUTES.MONITORDELALL, request.httpMethods.POST, data, {
    timeout: 12000000
  });
}
export { monitorAllDel };
function getRealDataByUuid(data) {
  return request.request(ROUTES.GETREALDATATOTABLE, request.httpMethods.POST, data, {
    timeout: 12000000
  });
}
export { getRealDataByUuid };
export default {
  a: monitorCopy,
  b: getDeviceModelDataList,
  c: getRealDataByUuid,
  d: setDeviceStartOrStop,
  e: ping,
  f: monitorAdd,
  g: monitorAllDel,
  h: monitorDel,
  i: monitorEdit,
  j: monitorTree,
  k,
  l,
  m: supportDevice,
  n: setData,
  o
};
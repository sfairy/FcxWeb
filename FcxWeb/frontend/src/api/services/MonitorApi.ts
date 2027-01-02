// Recovered webpack module 600d (device monitoring / realtime read-write APIs from original app bundle).
import type { DynamicValue } from "@/types/dynamic";
import * as request from "@/api/client";
import * as ROUTES from "@/constants/Routes";
import { message, confirm, notification as __notification } from "@/utils/feedback";
function authSnapshot() {
  return [request.getAuthToken(), request.getAuthToken(request.authModes.AUTH1), request.getAuthToken(request.authModes.AUTH3)].join("\0");
}
function isHttpOk(responseResult?: DynamicValue) {
  return Number.isInteger(responseResult && responseResult.status) && responseResult.status >= 200 && responseResult.status < 300;
}
function toLegacyTreeNodes(nodes: DynamicValue[]): DynamicValue[] {
  return nodes.map((node: DynamicValue) => {
    if (!node || typeof node !== "object") return node;
    const raw = node as Record<string, unknown>;
    const mapped: Record<string, unknown> = {
      ...raw,
      key: raw.key ?? raw.uuid ?? raw._id ?? raw.id,
      text: raw.text ?? raw.name ?? ""
    };
    if (Array.isArray(raw.children)) mapped.children = toLegacyTreeNodes(raw.children as DynamicValue[]);
    return mapped;
  });
}
function normalizeMonitorTree(responseResult?: DynamicValue) {
  const data = responseResult?.data;
  if (!data || typeof data !== "object") return responseResult;
  const list = Array.isArray(data.list) ? data.list : Array.isArray(data.data) ? data.data : undefined;
  if (!list) return responseResult;
  const mapped = toLegacyTreeNodes(list);
  if (Array.isArray(data.data)) data.data = mapped;
  data.list = mapped;
  data.items = mapped;
  data.rows = mapped;
  return responseResult;
}
function monitorTree() {
  return request.request(ROUTES.MONITORTREE, request.httpMethods.POST).then(normalizeMonitorTree);
}
export { monitorTree };
function monitorAdd(payloadData?: DynamicValue) {
  return request.request(ROUTES.MONITORADD, request.httpMethods.POST, payloadData, {
    timeout: 12000000
  });
}
export { monitorAdd };
function ping(payloadData?: DynamicValue) {
  return request.request(ROUTES.PINGICMP, request.httpMethods.POST, payloadData, {
    timeout: 12000000
  });
}
export { ping };
function monitorEdit(payloadData?: DynamicValue) {
  return request.request(ROUTES.MONITOREDIT, request.httpMethods.POST, payloadData, {
    timeout: 12000000
  });
}
export { monitorEdit };
function monitorDel(payloadData?: DynamicValue) {
  return request.request(ROUTES.MONITORDEL, request.httpMethods.POST, payloadData, {
    timeout: 12000000
  });
}
export { monitorDel };
async function fetchMonitorRealData(payloadData?: DynamicValue) {
  const snapshot: DynamicValue = authSnapshot();
  const responseResult: DynamicValue = await request.request(ROUTES.MONITORREALDATA, request.httpMethods.POST, payloadData);
  return snapshot === authSnapshot() ? responseResult : Object.assign({}, responseResult, {
    data: {
      code: -1,
      realData: []
    }
  });
}
export { fetchMonitorRealData };
async function fetchMonitorRealDataByUuid(payloadData?: DynamicValue, config?: DynamicValue) {
  const snapshot: DynamicValue = authSnapshot();
  const responseResult: DynamicValue = await request.request(ROUTES.MONITORREALDATABYUUID, request.httpMethods.POST, payloadData, config);
  return snapshot === authSnapshot() ? responseResult : Object.assign({}, responseResult, {
    data: {
      code: -1,
      realData: []
    }
  });
}
export { fetchMonitorRealDataByUuid };
function supportDevice(payloadData?: DynamicValue) {
  return request.request(ROUTES.SUPPORTDEVICELIST, request.httpMethods.POST, payloadData);
}
export { supportDevice };
function setData(responseResult?: DynamicValue) {
  const body: DynamicValue = responseResult == null ? undefined : responseResult.data;
  return isHttpOk(responseResult) && (body == null ? undefined : body.code) === 0 && (body.WriteOutcome == null || body.WriteOutcome === "accepted");
}
export { setData };
async function writeMonitorDeviceDataWithNotify(payloadData?: DynamicValue, componentContext?: DynamicValue) {
  const notification: DynamicValue = componentContext && __notification;
  const entryKey: DynamicValue = `device-write-${Date.now()}`;
  const notify: DynamicValue = (status?: DynamicValue) => {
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
    const responseResult: DynamicValue = await request.request(ROUTES.SETDATA, request.httpMethods.POST, payloadData, {
      timeout: 10000
    });
    if (isHttpOk(responseResult) && typeof (responseResult.data && responseResult.data.code) === "number") {
      if (responseResult.data.WriteOutcome === "unknown") notify("unknown");else if (setData(responseResult)) notify("accepted");else notify("rejected");
    } else {
      notify("unknown");
    }
    return responseResult;
  } catch (err: DynamicValue) {
    const writeOutcome: DynamicValue = err && err.response && err.response.data && err.response.data.WriteOutcome;
    if (writeOutcome === "unknown") notify("unknown");else if (writeOutcome === "rejected" || [400, 401, 403, 404, 405, 413, 415, 422, 429].includes(err && err.response && err.response.status)) notify("rejected");else notify("unknown");
    throw err;
  }
}
export { writeMonitorDeviceDataWithNotify };
function getDeviceModelDataList(payloadData?: DynamicValue) {
  return request.request(ROUTES.GETDEVICEMODELDATALIST, request.httpMethods.POST, payloadData);
}
export { getDeviceModelDataList };
function setDeviceStartOrStop(payloadData?: DynamicValue) {
  return request.request(ROUTES.SETDEVICESTARTORSTOP, request.httpMethods.POST, payloadData);
}
export { setDeviceStartOrStop };
function monitorCopy(payloadData?: DynamicValue) {
  return request.request(ROUTES.MONITORCOPY, request.httpMethods.POST, payloadData, {
    timeout: 12000000
  });
}
export { monitorCopy };
function monitorAllDel(payloadData?: DynamicValue) {
  return request.request(ROUTES.MONITORDELALL, request.httpMethods.POST, payloadData, {
    timeout: 12000000
  });
}
export { monitorAllDel };
function getRealDataByUuid(payloadData?: DynamicValue) {
  return request.request(ROUTES.GETREALDATATOTABLE, request.httpMethods.POST, payloadData, {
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
// Recovered webpack module 600d (device monitoring / realtime read-write APIs from original app bundle).
import * as request from "@/api/services/b775";
import * as ROUTES from "@/constants/routes";

function authSnapshot() {
  return [
    request.d(),
    request.d(request.a.AUTH1),
    request.d(request.a.AUTH3)
  ].join("\0");
}

function isHttpOk(res) {
  return Number.isInteger(res && res.status) && res.status >= 200 && res.status < 300;
}

export function j() {
  return request.g(ROUTES.MONITORTREE, request.b.POST);
}

export function f(data) {
  return request.g(ROUTES.MONITORADD, request.b.POST, data, { timeout: 12000000 });
}

export function e(data) {
  return request.g(ROUTES.PINGICMP, request.b.POST, data, { timeout: 12000000 });
}

export function i(data) {
  return request.g(ROUTES.MONITOREDIT, request.b.POST, data, { timeout: 12000000 });
}

export function h(data) {
  return request.g(ROUTES.MONITORDEL, request.b.POST, data, { timeout: 12000000 });
}

export async function k(data) {
  const snapshot = authSnapshot();
  const res = await request.g(ROUTES.MONITORREALDATA, request.b.POST, data);
  return snapshot === authSnapshot()
    ? res
    : Object.assign({}, res, { data: { code: -1, realData: [] } });
}

export async function l(data, config) {
  const snapshot = authSnapshot();
  const res = await request.g(ROUTES.MONITORREALDATABYUUID, request.b.POST, data, config);
  return snapshot === authSnapshot()
    ? res
    : Object.assign({}, res, { data: { code: -1, realData: [] } });
}

export function m(data) {
  return request.g(ROUTES.SUPPORTDEVICELIST, request.b.POST, data);
}

export function n(res) {
  const body = res == null ? undefined : res.data;
  return isHttpOk(res) && (body == null ? undefined : body.code) === 0 &&
    (body.WriteOutcome == null || body.WriteOutcome === "accepted");
}

export async function o(data, vm) {
  const notification = vm && vm.$notification;
  const key = `device-write-${Date.now()}`;
  const notify = (status) => {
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
      const type = status === "confirmed" || status === "accepted" ? "success"
        : status === "rejected" ? "error"
        : status === "unconfirmed" || status === "unknown" ? "warning" : "info";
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
    const res = await request.g(ROUTES.SETDATA, request.b.POST, data, { timeout: 10000 });
    if (isHttpOk(res) && typeof (res.data && res.data.code) === "number") {
      if (res.data.WriteOutcome === "unknown") notify("unknown");
      else if (n(res)) notify("accepted");
      else notify("rejected");
    } else {
      notify("unknown");
    }
    return res;
  } catch (err) {
    const writeOutcome = err && err.response && err.response.data && err.response.data.WriteOutcome;
    if (writeOutcome === "unknown") notify("unknown");
    else if (writeOutcome === "rejected" || [400, 401, 403, 404, 405, 413, 415, 422, 429].includes(err && err.response && err.response.status)) notify("rejected");
    else notify("unknown");
    throw err;
  }
}

export function b(data) {
  return request.g(ROUTES.GETDEVICEMODELDATALIST, request.b.POST, data);
}

export function d(data) {
  return request.g(ROUTES.SETDEVICESTARTORSTOP, request.b.POST, data);
}

export function a(data) {
  return request.g(ROUTES.MONITORCOPY, request.b.POST, data, { timeout: 12000000 });
}

export function g(data) {
  return request.g(ROUTES.MONITORDELALL, request.b.POST, data, { timeout: 12000000 });
}

export function c(data) {
  return request.g(ROUTES.GETREALDATATOTABLE, request.b.POST, data, { timeout: 12000000 });
}

export default { a, b, c, d, e, f, g, h, i, j, k, l, m, n, o };

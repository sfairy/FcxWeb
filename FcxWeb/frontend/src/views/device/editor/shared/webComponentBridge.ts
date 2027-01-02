/**
 * WebComponent（ism-remote-component）宿主桥：
 * - 安装 window.ism.history.query({property,startTime,endTime,limit})：35s 超时、参数校验（由 runtimeData.queryHistory 实现）；
 * - 监听 iframe 的 history 查询消息并回传 history:response；
 * - 供 2D/3D 预览与编辑器复用。
 */
import { runtimeData, type HistoryQuery } from "./runtimeData";

let installed = false;

function postHistoryResponse(target: Window | null | undefined, requestId: string, payload: { result?: unknown; error?: string }, origin = "*") {
  if (!target) return;
  try {
    target.postMessage({ type: "history:response", requestId, ...payload }, origin);
    target.postMessage({ type: "ism:history-response", requestId, ...payload }, origin);
  } catch {
    /* ignore */
  }
}

async function handleHistoryRequest(source: MessageEventSource | null, data: any) {
  const requestId = String(data?.requestId ?? data?.id ?? "");
  const query: HistoryQuery = data?.query || data?.params || data?.payload || {
    property: data?.property,
    startTime: data?.startTime,
    endTime: data?.endTime,
    limit: data?.limit
  };
  try {
    const result = await runtimeData.queryHistory(query);
    postHistoryResponse(source as Window, requestId, { result });
  } catch (error: any) {
    postHistoryResponse(source as Window, requestId, { error: error?.message || "history query failed" });
  }
}

export function ensureWebComponentHostBridge() {
  if (installed || typeof window === "undefined") return;
  installed = true;

  const host = window as any;
  host.ism = host.ism || {};
  host.ism.history = host.ism.history || {};
  if (typeof host.ism.history.query !== "function") {
    host.ism.history.query = async (query: HistoryQuery) => {
      const result = await runtimeData.queryHistory(query);
      try {
        window.dispatchEvent(new CustomEvent("history:response", { detail: { query, result } }));
      } catch {
        /* ignore */
      }
      return result;
    };
  }

  window.addEventListener("message", (event: MessageEvent) => {
    const data = event.data;
    if (!data || typeof data !== "object") return;
    const type = String(data.type ?? data.event ?? "");
    if (type === "ism:history-query" || type === "imm:history-query" || type === "history:query" || type === "ism:history-request" || type === "ism-component-history-query") {
      void handleHistoryRequest(event.source, data);
      return;
    }
    if (type === "ism:history-request") {
      void handleHistoryRequest(event.source, data);
    }
  });
}

/** 为 iframe 内联脚本（srcdoc）注入的 history 查询代理脚本。 */
export const IFRAME_HISTORY_PROXY_SCRIPT = `
(function(){
  if (window.ism && window.ism.history && typeof window.ism.history.query === "function") return;
  var pending = {};
  var seq = 0;
  window.addEventListener("message", function(event){
    var data = event.data;
    if (!data || typeof data !== "object") return;
    if (data.type === "history:response" || data.type === "ism:history-response") {
      var entry = pending[data.requestId];
      if (!entry) return;
      delete pending[data.requestId];
      clearTimeout(entry.timer);
      if (data.error) entry.reject(new Error(data.error));
      else entry.resolve(data.result);
    }
  });
  window.ism = window.ism || {};
  window.ism.history = {
    query: function(query){
      return new Promise(function(resolve, reject){
        var requestId = "hq-" + (++seq) + "-" + Date.now();
        var timer = setTimeout(function(){
          delete pending[requestId];
          reject(new Error("history query timeout"));
        }, 35000);
        pending[requestId] = { resolve: resolve, reject: reject, timer: timer };
        try {
          window.parent.postMessage({ type: "ism:history-query", requestId: requestId, query: query }, "*");
        } catch (error) {
          clearTimeout(timer);
          delete pending[requestId];
          reject(error);
        }
      });
    }
  };
})();
`;

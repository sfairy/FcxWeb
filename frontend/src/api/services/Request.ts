// 兼容层：保留旧 `@/api/services/Request` 的模块契约，具体实现统一在 `@/api/client`。
import {
  authModes,
  httpMethods,
  hasAuthToken,
  getAuthToken,
  registerInterceptors,
  clearAuthTokens,
  request,
  setAuthToken
} from "@/api/client";

export {
  authModes,
  httpMethods,
  hasAuthToken,
  getAuthToken,
  registerInterceptors,
  clearAuthTokens,
  request,
  setAuthToken
};

interface LegacyRequestConfig {
  url?: string;
  method?: string;
  data?: unknown;
  params?: unknown;
  headers?: Record<string, unknown>;
  responseType?: string;
  [key: string]: unknown;
}

function requestCompat(config?: LegacyRequestConfig): Promise<unknown> {
  const cfg = config || {};
  const method = String(cfg.method || "post").toLowerCase();
  const isQuery = method === "get" || method === "delete" || method === "head" || method === "options";
  return request(cfg.url, method, isQuery ? cfg.data : cfg.data, {
    params: cfg.params as Record<string, unknown> | undefined,
    headers: cfg.headers as Record<string, string> | undefined,
    responseType: cfg.responseType as "blob" | undefined
  });
}

const defaultRequest = Object.assign(requestCompat, {
  authModes,
  httpMethods,
  hasAuthToken,
  getAuthToken,
  registerInterceptors,
  clearAuthTokens,
  request,
  setAuthToken
});

export default defaultRequest;

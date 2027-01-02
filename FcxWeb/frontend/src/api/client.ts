import axios from "axios";
import type { DynamicValue } from "@/types/dynamic";
import type { AxiosError, AxiosInstance, AxiosRequestConfig, AxiosResponse, InternalAxiosRequestConfig } from "axios";

export interface RequestOptions extends AxiosRequestConfig {
  timeout?: number;
}

export interface RequestInterceptorEntry {
  onFulfilled?: (value: unknown, option?: unknown) => unknown;
  onRejected?: (error: unknown, option?: unknown) => unknown;
}

export interface RequestInterceptors {
  request?: RequestInterceptorEntry[];
  response?: RequestInterceptorEntry[];
}

export const authModes: DynamicValue = {
  BEARER: "Bearer",
  BASIC: "basic",
  AUTH1: "auth1",
  AUTH2: "auth2",
  AUTH3: "auth3"
} as const;

export const httpMethods: DynamicValue = {
  GET: "get",
  POST: "post"
} as const;

export type AuthMode = (typeof authModes)[keyof typeof authModes];

interface TokenPayloadObject {
  token?: string;
  expireAt?: Date | number | string;
}

type TokenPayload = string | TokenPayloadObject;

const PROJECT_KEY: DynamicValue = "fcxweb-project";

/**
 * 严格安全模式：会话令牌只保存在 HttpOnly Cookie 中，JS 不持久化任何密码或访问令牌。
 * 这里仅保留运行期内存标记（用于当前页面生命周期内判断是否已建立会话），
 * 刷新页面后由路由守卫通过 HttpOnly Cookie 探针恢复会话。
 */
let memorySession = false;
let memoryProject = "";
const LEGACY_LOCAL_KEYS: DynamicValue[] = [
  "fcxweb-token",
  "fcxweb-user",
  "fcxweb-menu",
  "fcxweb-roles",
  "fcxweb-permissions",
  "expireAt",
  "admin.routes",
  "admin.permissions",
  "admin.roles",
  "admin.user",
  "phoneUser",
  "phonePassword",
  "autologin",
  "User",
  "Password",
  "LoginFrom"
];

function readCookie(name: string): string {
  if (typeof document === "undefined") return "";
  const parts: DynamicValue = document.cookie ? document.cookie.split("; ") : [];
  for (const part of parts) {
    const index: DynamicValue = part.indexOf("=");
    if (index === -1) continue;
    if (part.slice(0, index) === name) {
      try {
        return decodeURIComponent(part.slice(index + 1));
      } catch {
        return part.slice(index + 1);
      }
    }
  }
  return "";
}

function localGet(name: string): string {
  try {
    return (typeof localStorage !== "undefined" && localStorage.getItem(name)) || "";
  } catch {
    return "";
  }
}

function localSet(name: string, value: unknown): void {
  try {
    if (typeof localStorage !== "undefined") localStorage.setItem(name, value == null ? "" : String(value));
  } catch {
    // ignore storage errors
  }
}

function localRemove(name: string): void {
  try {
    if (typeof localStorage !== "undefined") localStorage.removeItem(name);
  } catch {
    // ignore storage errors
  }
}

function getStoredProject(): string {
  return memoryProject || localGet(PROJECT_KEY);
}

export function setAuthToken(payload?: TokenPayload, mode?: string): string | undefined {
  const resolvedMode: DynamicValue = mode || authModes.BEARER;
  const payloadData: TokenPayloadObject =
    payload && typeof payload === "object" ? payload : { token: payload };
  const token: DynamicValue = payloadData.token != null ? payloadData.token : (payload as unknown as string | undefined);
  if (resolvedMode === authModes.BEARER) {
    memorySession = Boolean(token);
    return token || undefined;
  }
  if (resolvedMode === authModes.AUTH1) {
    memoryProject = token ? String(token) : "";
    if (memoryProject) localSet(PROJECT_KEY, memoryProject);
    else localRemove(PROJECT_KEY);
    return memoryProject;
  }
  return token;
}

export function markSessionActive(active: boolean): void {
  memorySession = Boolean(active);
}

export function clearAuthTokens(mode?: string): void {
  const resolvedMode: DynamicValue = mode || authModes.BEARER;
  if (resolvedMode === authModes.BEARER) {
    memorySession = false;
    memoryProject = "";
    LEGACY_LOCAL_KEYS.forEach((key: string) => localRemove(key));
    localRemove(PROJECT_KEY);
    try {
      if (typeof sessionStorage !== "undefined") {
        ["Authorization", "ProjectUuid", "ShareAppToken", "fcxweb-token", "fcxweb-project"].forEach((key) =>
          sessionStorage.removeItem(key)
        );
      }
    } catch {
      // ignore storage errors
    }
  } else if (resolvedMode === authModes.AUTH1) {
    memoryProject = "";
    localRemove(PROJECT_KEY);
  }
}

export function getAuthToken(mode?: string): string {
  const resolvedMode: DynamicValue = mode || authModes.BEARER;
  if (resolvedMode === authModes.BEARER) {
    return memorySession ? "cookie-session" : "";
  }
  if (resolvedMode === authModes.AUTH1) {
    return getStoredProject();
  }
  if (resolvedMode === authModes.AUTH3) {
    return readCookie("ShareAppToken") || "";
  }
  return "";
}

export function hasAuthToken(mode?: string): boolean {
  return !!getAuthToken(mode);
}

/** 唯一的 Axios 实例：Cookie 会话、XSRF、项目上下文与 401/403 处理均在此统一挂载。 */
export const httpClient: AxiosInstance = axios.create({
  baseURL: "",
  timeout: 60000,
  withCredentials: true
});

httpClient.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const headers: DynamicValue = config.headers as Record<string, unknown>;
  const xsrf: DynamicValue = readCookie("XSRF-TOKEN");
  if (xsrf && headers["X-XSRF-TOKEN"] === undefined) headers["X-XSRF-TOKEN"] = xsrf;
  const projectUuid: DynamicValue = getStoredProject();
  if (projectUuid && headers.ProjectUuid === undefined) headers.ProjectUuid = projectUuid;
  const method: DynamicValue = String(config.method || "get").toLowerCase();
  if (["get", "delete", "head", "options"].includes(method) && projectUuid) {
    const params: DynamicValue = (config.params && typeof config.params === "object" ? config.params : {}) as Record<string, unknown>;
    if (params.project_uuid === undefined && params.ProjectUuid === undefined) {
      config.params = { ...params, project_uuid: projectUuid };
    }
  }
  return config;
});

/**
 * 兼容旧页面与新版网关的分页响应结构：
 * 新版网关常把列表放在 data: { list/items/rows } 中，旧页面直接读取 payload.list/total。
 * 保留 data 原始结构，同时在顶层补齐同名字段，避免列表页出现空表或 records.forEach 错误。
 */
function normalizeResponsePayload(response?: DynamicValue): DynamicValue {
  const payload = response && response.data;
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) return response;
  const data = payload.data;
  if (Array.isArray(data)) {
    if (payload.list === undefined) payload.list = data;
    if (payload.items === undefined) payload.items = data;
    if (payload.rows === undefined) payload.rows = data;
  } else if (data && typeof data === "object") {
    const nested = data as Record<string, unknown>;
    const list = Array.isArray(nested.list)
      ? nested.list
      : Array.isArray(nested.items)
        ? nested.items
        : Array.isArray(nested.rows)
          ? nested.rows
          : undefined;
    if (list) {
      if (payload.list === undefined) payload.list = list;
      if (payload.items === undefined) payload.items = list;
      if (payload.rows === undefined) payload.rows = list;
    }
    if (payload.total === undefined && nested.total !== undefined) payload.total = nested.total;
    if (payload.page === undefined && nested.page !== undefined) payload.page = nested.page;
    if (payload.page_size === undefined && nested.page_size !== undefined) payload.page_size = nested.page_size;
  }
  return response;
}

httpClient.interceptors.response.use(
  (response?: DynamicValue) => normalizeResponsePayload(response),
  (error: AxiosError<{ msg?: string; message?: string; code?: number; isLicense?: boolean }>) => {
    const status: DynamicValue = error.response?.status;
    if (status === 401 || status === 403) {
      const payload: DynamicValue = error.response?.data as Record<string, unknown> | undefined;
      const licenseBlocked = status === 403 && (Number(payload?.code) === 4030 || payload?.isLicense === false);
      if (status === 401 || licenseBlocked) {
        clearAuthTokens(authModes.BEARER);
        if (typeof window !== "undefined") {
          const target: DynamicValue = licenseBlocked ? "/license" : "/login";
          if (window.location.pathname !== target) window.location.href = target;
        }
      }
      // 普通 403（RBAC 拒绝）不注销会话，交由调用方提示无权限。
    }
    return Promise.reject(error);
  }
);

export function registerInterceptors(interceptors?: RequestInterceptors, option?: unknown): void {
  const req: DynamicValue = interceptors?.request || [];
  const res: DynamicValue = interceptors?.response || [];
  req.forEach((entry?: DynamicValue) => {
    const onFulfilled: DynamicValue =
      typeof entry.onFulfilled === "function" ? entry.onFulfilled : (value: unknown) => value;
    const onRejected: DynamicValue =
      typeof entry.onRejected === "function" ? entry.onRejected : (err: unknown) => Promise.reject(err);
    httpClient.interceptors.request.use(
      (cfg?: DynamicValue) => onFulfilled(cfg, option) as InternalAxiosRequestConfig,
      (err?: DynamicValue) => onRejected(err, option) as never
    );
  });
  res.forEach((entry?: DynamicValue) => {
    const onFulfilled: DynamicValue =
      typeof entry.onFulfilled === "function" ? entry.onFulfilled : (value: unknown) => value;
    const onRejected: DynamicValue =
      typeof entry.onRejected === "function" ? entry.onRejected : (err: unknown) => Promise.reject(err);
    httpClient.interceptors.response.use(
      (resp?: DynamicValue) => onFulfilled(resp, option) as AxiosResponse,
      (err?: DynamicValue) => onRejected(err, option) as never
    );
  });
}

export function request<T = DynamicValue>(
  url?: string,
  method?: string,
  payload?: unknown,
  config?: RequestOptions
): Promise<AxiosResponse<T>> {
  const requestMethod: DynamicValue = String(method || httpMethods.POST).toLowerCase();
  const cfg: RequestOptions = config && typeof config === "object" ? { ...config } : {};
  const opts: RequestOptions = {
    ...cfg,
    url,
    method: requestMethod,
    withCredentials: true
  };
  if (["get", "delete", "head", "options"].includes(requestMethod)) {
    opts.params = {
      ...(payload && typeof payload === "object" ? (payload as Record<string, unknown>) : {}),
      ...(cfg.params || {})
    };
    delete opts.data;
  } else {
    opts.data = payload;
  }
  return httpClient.request<T>(opts) as Promise<AxiosResponse<T>>;
}

export function requestByConfig<T = DynamicValue>(config?: RequestOptions): Promise<AxiosResponse<T>> {
  const cfg: DynamicValue = config || {};
  const method: DynamicValue = String(cfg.method || "post").toLowerCase();
  const isQuery: DynamicValue = ["get", "delete", "head", "options"].includes(method);
  return request<T>(cfg.url, method, isQuery ? (cfg as Record<string, unknown>).data : cfg.data, {
    params: cfg.params as Record<string, unknown> | undefined,
    headers: cfg.headers,
    responseType: cfg.responseType,
    timeout: cfg.timeout
  });
}

export default httpClient;

export const legacyRequestApi: DynamicValue = {
  authModes,
  httpMethods,
  hasAuthToken,
  getAuthToken,
  registerInterceptors,
  clearAuthTokens,
  request,
  setAuthToken
};

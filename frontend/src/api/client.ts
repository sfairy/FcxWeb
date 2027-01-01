import axios from "axios";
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

export const authModes = {
  BEARER: "Bearer",
  BASIC: "basic",
  AUTH1: "auth1",
  AUTH2: "auth2",
  AUTH3: "auth3"
} as const;

export const httpMethods = {
  GET: "get",
  POST: "post"
} as const;

export type AuthMode = (typeof authModes)[keyof typeof authModes];

interface TokenPayloadObject {
  token?: string;
  expireAt?: Date | number | string;
}

type TokenPayload = string | TokenPayloadObject;

const COOKIE_AUTH = "Authorization";
const COOKIE_PROJECT = "ProjectUuid";
const COOKIE_SHARE = "ShareAppToken";
const MODES: Record<string, string> = {
  [authModes.BEARER]: COOKIE_AUTH,
  [authModes.AUTH1]: COOKIE_PROJECT,
  [authModes.AUTH2]: "",
  [authModes.AUTH3]: COOKIE_SHARE
};
const AUTH_HEADER_LOWER = "authorization";

function readCookie(name: string): string {
  if (typeof document === "undefined") return "";
  const parts = document.cookie ? document.cookie.split("; ") : [];
  for (const part of parts) {
    const index = part.indexOf("=");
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

function writeCookie(name: string, value: unknown, expireAt?: Date | number | string): void {
  if (typeof document === "undefined") return;
  let expires = "";
  let date: Date | null = null;
  if (expireAt instanceof Date) date = expireAt;
  else if (typeof expireAt === "number" && Number.isFinite(expireAt)) {
    date = new Date(expireAt < 1e12 ? Date.now() + expireAt * 1000 : expireAt);
  } else if (typeof expireAt === "string" && expireAt) {
    const parsed = Date.parse(expireAt);
    if (Number.isFinite(parsed)) date = new Date(parsed);
  }
  if (date) {
    expires = "; expires=" + date.toUTCString();
  } else if (typeof expireAt === "number" && Number.isFinite(expireAt)) {
    const expiryDate = new Date();
    expiryDate.setTime(expiryDate.getTime() + expireAt * 86400000);
    expires = "; expires=" + expiryDate.toUTCString();
  }
  document.cookie =
    name +
    "=" +
    encodeURIComponent(value == null ? "" : String(value)) +
    expires +
    "; path=/; SameSite=Lax";
}

function removeCookie(name: string): void {
  if (typeof document === "undefined") return;
  document.cookie = name + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
}

function sessionGet(name: string): string {
  try {
    return (typeof sessionStorage !== "undefined" && sessionStorage.getItem(name)) || "";
  } catch {
    return "";
  }
}

function sessionSet(name: string, value: unknown): void {
  try {
    if (typeof sessionStorage !== "undefined") {
      sessionStorage.setItem(name, value == null ? "" : String(value));
    }
  } catch {
    // ignore storage errors
  }
}

function sessionRemove(name: string): void {
  try {
    if (typeof sessionStorage !== "undefined") sessionStorage.removeItem(name);
  } catch {
    // ignore storage errors
  }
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

function resolveMode(mode?: string): AuthMode {
  return mode && MODES[mode] !== undefined ? (mode as AuthMode) : authModes.BEARER;
}

export function setAuthToken(payload?: TokenPayload, mode?: string): string | undefined {
  const resolvedMode = resolveMode(mode);
  const payloadData: TokenPayloadObject =
    payload && typeof payload === "object" ? payload : { token: payload };
  const token = payloadData.token != null ? payloadData.token : (payload as unknown as string | undefined);
  const cookieName = MODES[resolvedMode];
  if (cookieName) {
    writeCookie(cookieName, token, payloadData.expireAt);
    sessionSet(cookieName, token);
  }
  if (resolvedMode === authModes.BEARER) {
    localSet("fcxweb-token", token);
    if (payloadData.expireAt !== undefined) localSet("expireAt", payloadData.expireAt);
  } else if (resolvedMode === authModes.AUTH1) {
    localSet("fcxweb-project", token);
  }
  return token;
}

export function clearAuthTokens(mode?: string): void {
  const resolvedMode = resolveMode(mode);
  if (resolvedMode === authModes.BEARER) {
    [COOKIE_AUTH, COOKIE_PROJECT, COOKIE_SHARE].forEach((name) => {
      removeCookie(name);
      sessionRemove(name);
    });
    localRemove("fcxweb-token");
    localRemove("expireAt");
    localRemove("fcxweb-project");
  } else if (resolvedMode === authModes.AUTH1) {
    removeCookie(COOKIE_PROJECT);
    sessionRemove(COOKIE_PROJECT);
    localRemove("fcxweb-project");
  } else if (resolvedMode === authModes.AUTH3) {
    removeCookie(COOKIE_SHARE);
    sessionRemove(COOKIE_SHARE);
  }
}

export function getAuthToken(mode?: string): string {
  const resolvedMode = resolveMode(mode);
  if (resolvedMode === authModes.BEARER) {
    return readCookie(COOKIE_AUTH) || sessionGet(COOKIE_AUTH) || localGet("fcxweb-token") || "";
  }
  if (resolvedMode === authModes.AUTH1) {
    return readCookie(COOKIE_PROJECT) || sessionGet(COOKIE_PROJECT) || localGet("fcxweb-project") || "";
  }
  if (resolvedMode === authModes.AUTH3) {
    return readCookie(COOKIE_SHARE) || sessionGet(COOKIE_SHARE) || "";
  }
  return "";
}

export function hasAuthToken(mode?: string): boolean {
  return !!getAuthToken(mode);
}

/** 唯一的 Axios 实例：鉴权、XSRF、项目上下文与 401/403 处理均在此统一挂载。 */
export const httpClient: AxiosInstance = axios.create({
  baseURL: "",
  timeout: 60000,
  withCredentials: true
});

httpClient.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const headers = config.headers as Record<string, unknown>;
  const token = getAuthToken(authModes.BEARER);
  if (token && headers[AUTH_HEADER_LOWER] === undefined) headers.authorization = token;
  const xsrf = readCookie("XSRF-TOKEN");
  if (xsrf && headers["X-XSRF-TOKEN"] === undefined) headers["X-XSRF-TOKEN"] = xsrf;
  const projectUuid = getAuthToken(authModes.AUTH1);
  if (projectUuid && headers.ProjectUuid === undefined) headers.ProjectUuid = projectUuid;
  const method = String(config.method || "get").toLowerCase();
  if (["get", "delete", "head", "options"].includes(method) && projectUuid) {
    const params = (config.params && typeof config.params === "object" ? config.params : {}) as Record<string, unknown>;
    if (params.project_uuid === undefined && params.ProjectUuid === undefined) {
      config.params = { ...params, project_uuid: projectUuid };
    }
  }
  return config;
});

httpClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<{ msg?: string; message?: string }>) => {
    const status = error.response?.status;
    if (status === 401 || status === 403) {
      clearAuthTokens(authModes.BEARER);
      if (typeof window !== "undefined" && window.location.pathname !== "/login") {
        window.location.href = "/login";
      }
    }
    if (status && status >= 400 && typeof error.response?.data === "object") {
      const messageText = error.response?.data?.msg || error.response?.data?.message;
      if (messageText === undefined) return Promise.reject(error);
    }
    return Promise.reject(error);
  }
);

export function registerInterceptors(interceptors?: RequestInterceptors, option?: unknown): void {
  const req = interceptors?.request || [];
  const res = interceptors?.response || [];
  req.forEach((entry) => {
    const onFulfilled =
      typeof entry.onFulfilled === "function" ? entry.onFulfilled : (value: unknown) => value;
    const onRejected =
      typeof entry.onRejected === "function" ? entry.onRejected : (err: unknown) => Promise.reject(err);
    httpClient.interceptors.request.use(
      (cfg) => onFulfilled(cfg, option) as InternalAxiosRequestConfig,
      (err) => onRejected(err, option) as never
    );
  });
  res.forEach((entry) => {
    const onFulfilled =
      typeof entry.onFulfilled === "function"
        ? entry.onFulfilled
        : (value: unknown) => value;
    const onRejected =
      typeof entry.onRejected === "function" ? entry.onRejected : (err: unknown) => Promise.reject(err);
    httpClient.interceptors.response.use(
      (resp) => onFulfilled(resp, option) as AxiosResponse,
      (err) => onRejected(err, option) as never
    );
  });
}

export function request<T = unknown>(
  url?: string,
  method?: string,
  payload?: unknown,
  config?: RequestOptions
): Promise<AxiosResponse<T>> {
  const requestMethod = String(method || httpMethods.POST).toLowerCase();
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

/** 兼容旧 `@/api/services/Request` 默认导出的配置对象调用形态。 */
export function requestByConfig<T = unknown>(config?: RequestOptions): Promise<AxiosResponse<T>> {
  const cfg = config || {};
  const method = String(cfg.method || "post").toLowerCase();
  const isQuery = ["get", "delete", "head", "options"].includes(method);
  return request<T>(
    cfg.url,
    method,
    isQuery ? (cfg as Record<string, unknown>).data : cfg.data,
    {
      params: cfg.params as Record<string, unknown> | undefined,
      headers: cfg.headers,
      responseType: cfg.responseType,
      timeout: cfg.timeout
    }
  );
}

export default httpClient;

export const legacyRequestApi = {
  authModes,
  httpMethods,
  hasAuthToken,
  getAuthToken,
  registerInterceptors,
  clearAuthTokens,
  request,
  setAuthToken
};

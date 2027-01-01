import axios from "axios";
import type { AxiosError, AxiosInstance, AxiosRequestConfig, AxiosResponse, InternalAxiosRequestConfig } from "axios";
import { message } from "@/utils/feedback";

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

const service: AxiosInstance = axios.create({
  baseURL: "",
  timeout: 30000,
  withCredentials: true
});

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
    localSet("ism-token", token);
    if (payloadData.expireAt !== undefined) localSet("expireAt", payloadData.expireAt);
  } else if (resolvedMode === authModes.AUTH1) {
    localSet("ism-project", token);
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
    localRemove("ism-token");
    localRemove("expireAt");
    localRemove("ism-project");
  } else if (resolvedMode === authModes.AUTH1) {
    removeCookie(COOKIE_PROJECT);
    sessionRemove(COOKIE_PROJECT);
    localRemove("ism-project");
  } else if (resolvedMode === authModes.AUTH3) {
    removeCookie(COOKIE_SHARE);
    sessionRemove(COOKIE_SHARE);
  }
}

export function getAuthToken(mode?: string): string {
  const resolvedMode = resolveMode(mode);
  if (resolvedMode === authModes.BEARER) {
    return readCookie(COOKIE_AUTH) || sessionGet(COOKIE_AUTH) || localGet("ism-token") || "";
  }
  if (resolvedMode === authModes.AUTH1) {
    return readCookie(COOKIE_PROJECT) || sessionGet(COOKIE_PROJECT) || localGet("ism-project") || "";
  }
  if (resolvedMode === authModes.AUTH3) {
    return readCookie(COOKIE_SHARE) || sessionGet(COOKIE_SHARE) || "";
  }
  return "";
}

export function hasAuthToken(mode?: string): boolean {
  return !!getAuthToken(mode);
}

export function registerInterceptors(interceptors?: RequestInterceptors, option?: unknown): void {
  const req = interceptors?.request || [];
  const res = interceptors?.response || [];
  req.forEach((entry) => {
    const onFulfilled =
      typeof entry.onFulfilled === "function" ? entry.onFulfilled : (value: unknown) => value;
    const onRejected =
      typeof entry.onRejected === "function" ? entry.onRejected : (err: unknown) => Promise.reject(err);
    service.interceptors.request.use(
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
    service.interceptors.response.use(
      (resp) => onFulfilled(resp, option) as AxiosResponse,
      (err) => onRejected(err, option) as never
    );
  });
}

const AUTH_HEADER_LOWER = "authorization";

export function request<T = unknown>(
  url?: string,
  method?: string,
  payload?: unknown,
  config?: RequestOptions
): Promise<AxiosResponse<T>> {
  const requestMethod = String(method || httpMethods.POST).toLowerCase();
  const cfg: RequestOptions = config && typeof config === "object" ? { ...config } : {};
  const headers: Record<string, unknown> = { ...(cfg.headers || {}) };
  const token = getAuthToken(authModes.BEARER);
  if (token && headers[AUTH_HEADER_LOWER] === undefined) headers.authorization = token;
  const xsrf = readCookie("XSRF-TOKEN");
  if (xsrf) headers["X-XSRF-TOKEN"] = xsrf;
  const projectUuid = getAuthToken(authModes.AUTH1);
  if (projectUuid && headers.ProjectUuid === undefined) headers.ProjectUuid = projectUuid;
  const opts: RequestOptions = {
    ...cfg,
    url,
    method: requestMethod,
    headers: headers as unknown as RequestOptions["headers"],
    withCredentials: true
  };
  if (
    requestMethod === "get" ||
    requestMethod === "delete" ||
    requestMethod === "head" ||
    requestMethod === "options"
  ) {
    const requestParams: Record<string, unknown> = {
      ...(payload && typeof payload === "object" ? (payload as Record<string, unknown>) : {}),
      ...(cfg.params || {})
    };
    if (projectUuid && requestParams.project_uuid === undefined && requestParams.ProjectUuid === undefined) {
      requestParams.project_uuid = projectUuid;
    }
    opts.params = requestParams;
    delete opts.data;
  } else {
    opts.data = payload;
  }
  return service.request<T>(opts) as Promise<AxiosResponse<T>>;
}

// Default instance: preserves the original utils/Request behavior (returns response body data).
const defaultService: AxiosInstance = axios.create({
  baseURL: "",
  timeout: 60000,
  withCredentials: true
});

defaultService.interceptors.request.use((config) => {
  const token = localStorage.getItem("ism-token");
  if (token) {
    config.headers["authorization"] = token;
  }
  const cookies = document.cookie ? document.cookie.split("; ") : [];
  const xsrf = cookies.find((entry) => entry.indexOf("XSRF-TOKEN=") === 0);
  if (xsrf) {
    config.headers["X-XSRF-TOKEN"] = decodeURIComponent(xsrf.split("=")[1] || "");
  }
  const project = localStorage.getItem("ism-project");
  if (project && config.method === "get") {
    config.params = {
      project_uuid: project,
      ...(config.params || {})
    };
  }
  return config;
});

defaultService.interceptors.response.use(
  (response) => {
    const body = response.data as unknown;
    if (response.config.responseType === "blob") return response;
    if (body && typeof body === "object" && "code" in body) {
      const result = body as { code?: number; msg?: string; message?: string };
      if (result.code !== 1000 && result.code !== 0 && result.code !== 200) {
        const error = new Error(result.msg || result.message || "请求失败") as Error & {
          responseData?: unknown;
        };
        error.responseData = result;
        if (result.code === 401 || result.code === 403) {
          localStorage.removeItem("ism-token");
        }
        return Promise.reject(error);
      }
    }
    return body as unknown as AxiosResponse;
  },
  (error: AxiosError<{ msg?: string; message?: string }>) => {
    const status = error.response?.status;
    if (status === 401 || status === 403) {
      localStorage.removeItem("ism-token");
      if (window.location.pathname !== "/login") window.location.href = "/login";
    }
    const messageText =
      error.response?.data?.msg || error.response?.data?.message || error.message || "网络错误";
    if (message) message.error(messageText);
    return Promise.reject(error);
  }
);

export default defaultService;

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

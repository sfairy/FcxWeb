// any-boundary: axios request/response interceptor dispatch surface
// Recovered webpack module b775 (request/auth helper from original app bundle).
// Preserves the original cookie/session token modes (Authorization/ProjectUuid/ShareAppToken)
// while keeping the ism-token localStorage bridge used by the restored Vue app shell.
import axios from "axios"
import type { AxiosError, AxiosInstance, AxiosRequestConfig, AxiosResponse } from "axios"

export interface RequestOptions extends AxiosRequestConfig {
  timeout?: number
}

export interface RequestInterceptorEntry {
  onFulfilled?: (value: any, option?: unknown) => any
  onRejected?: (error: unknown, option?: unknown) => any
}

export interface RequestInterceptors {
  request?: RequestInterceptorEntry[]
  response?: RequestInterceptorEntry[]
}

const authModes = {
  BEARER: "Bearer",
  BASIC: "basic",
  AUTH1: "auth1",
  AUTH2: "auth2",
  AUTH3: "auth3"
} as const
export { authModes }

const httpMethods = {
  GET: "get",
  POST: "post"
} as const
export { httpMethods }

type AuthMode = (typeof authModes)[keyof typeof authModes]
type TokenPayload = string | {
  token?: string
  expireAt?: Date | number | string
}

const COOKIE_AUTH = "Authorization"
const COOKIE_PROJECT = "ProjectUuid"
const COOKIE_SHARE = "ShareAppToken"
const MODES: Record<string, string> = {
  [authModes.BEARER]: COOKIE_AUTH,
  [authModes.AUTH1]: COOKIE_PROJECT,
  [authModes.AUTH2]: "",
  [authModes.AUTH3]: COOKIE_SHARE
}

function readCookie(entityName?: string): string {
  if (typeof document === "undefined") return ""
  const parts = document.cookie ? document.cookie.split("; ") : []
  for (const part of parts) {
    const itemIndex = part.indexOf("=")
    if (itemIndex === -1) continue
    if (part.slice(0, itemIndex) === entityName) {
      try {
        return decodeURIComponent(part.slice(itemIndex + 1))
      } catch (_: any) {
        return part.slice(itemIndex + 1)
      }
    }
  }
  return ""
}

function writeCookie(entityNameSecondary?: string, fieldValue?: unknown, expireAt?: Date | number | string): void {
  if (typeof document === "undefined") return
  let expires = ""
  let date: Date | null = null
  if (expireAt instanceof Date) date = expireAt
  else if (typeof expireAt === "number" && Number.isFinite(expireAt)) {
    date = new Date(expireAt < 1e12 ? Date.now() + expireAt * 1000 : expireAt)
  } else if (typeof expireAt === "string" && expireAt) {
    const parsed = Date.parse(expireAt)
    if (Number.isFinite(parsed)) date = new Date(parsed)
  }
  if (date) {
    expires = "; expires=" + date.toUTCString()
  } else if (typeof expireAt === "number" && Number.isFinite(expireAt)) {
    const expiryDate = new Date()
    expiryDate.setTime(expiryDate.getTime() + expireAt * 86400000)
    expires = "; expires=" + expiryDate.toUTCString()
  }
  document.cookie = entityNameSecondary + "=" + encodeURIComponent(fieldValue == null ? "" : String(fieldValue)) + expires + "; path=/; SameSite=Lax"
}

function removeCookie(entityNameTertiary?: string): void {
  if (typeof document === "undefined") return
  document.cookie = entityNameTertiary + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/"
}

function sessionGet(entityNameQuaternary?: string): string {
  try {
    return (typeof sessionStorage !== "undefined" && sessionStorage.getItem(entityNameQuaternary!)) || ""
  } catch (_: any) {
    return ""
  }
}

function sessionSet(entityNameQuinary?: string, fieldValueSecondary?: unknown): void {
  try {
    if (typeof sessionStorage !== "undefined") sessionStorage.setItem(entityNameQuinary!, fieldValueSecondary == null ? "" : String(fieldValueSecondary))
  } catch (_: any) {}
}

function sessionRemove(entityNameSenary?: string): void {
  try {
    if (typeof sessionStorage !== "undefined") sessionStorage.removeItem(entityNameSenary!)
  } catch (_: any) {}
}

function localGet(entityNameSeptenary?: string): string {
  try {
    return (typeof localStorage !== "undefined" && localStorage.getItem(entityNameSeptenary!)) || ""
  } catch (_: any) {
    return ""
  }
}

function localSet(entityNameOctonary?: string, fieldValueTertiary?: unknown): void {
  try {
    if (typeof localStorage !== "undefined") localStorage.setItem(entityNameOctonary!, fieldValueTertiary == null ? "" : String(fieldValueTertiary))
  } catch (_: any) {}
}

function localRemove(entityNameNonary?: string): void {
  try {
    if (typeof localStorage !== "undefined") localStorage.removeItem(entityNameNonary!)
  } catch (_: any) {}
}

const service: AxiosInstance = axios.create({
  baseURL: "",
  timeout: 30000,
  withCredentials: true
})

function resolveMode(mode?: string): AuthMode {
  return mode && MODES[mode] !== undefined ? (mode as AuthMode) : authModes.BEARER
}

function setAuthToken(payload?: TokenPayload, mode?: string): string | undefined {
  const resolvedMode = resolveMode(mode)
  const payloadData = (payload && typeof payload === "object" ? payload : { token: payload }) as Exclude<TokenPayload, string>
  const token = payloadData.token != null ? payloadData.token : payloadData
  const cookieName = MODES[resolvedMode]
  if (cookieName) {
    writeCookie(cookieName, token, payloadData.expireAt)
    sessionSet(cookieName, token)
  }
  if (resolvedMode === authModes.BEARER) {
    localSet("ism-token", token)
    if (payloadData.expireAt !== undefined) localSet("expireAt", payloadData.expireAt)
  } else if (resolvedMode === authModes.AUTH1) {
    localSet("ism-project", token)
  }
  return token as string | undefined
}
export { setAuthToken }

function clearAuthTokens(mode?: string): void {
  const resolvedModeSecondary = resolveMode(mode)
  if (resolvedModeSecondary === authModes.BEARER) {
    [COOKIE_AUTH, COOKIE_PROJECT, COOKIE_SHARE].forEach((entityNameDenary?: any) => {
      removeCookie(entityNameDenary)
      sessionRemove(entityNameDenary)
    })
    localRemove("ism-token")
    localRemove("expireAt")
    localRemove("ism-project")
  } else if (resolvedModeSecondary === authModes.AUTH1) {
    removeCookie(COOKIE_PROJECT)
    sessionRemove(COOKIE_PROJECT)
    localRemove("ism-project")
  } else if (resolvedModeSecondary === authModes.AUTH3) {
    removeCookie(COOKIE_SHARE)
    sessionRemove(COOKIE_SHARE)
  }
}
export { clearAuthTokens }

function getAuthToken(mode?: string): string {
  const resolvedModeTertiary = resolveMode(mode)
  if (resolvedModeTertiary === authModes.BEARER) {
    return readCookie(COOKIE_AUTH) || sessionGet(COOKIE_AUTH) || localGet("ism-token") || ""
  }
  if (resolvedModeTertiary === authModes.AUTH1) {
    return readCookie(COOKIE_PROJECT) || sessionGet(COOKIE_PROJECT) || localGet("ism-project") || ""
  }
  if (resolvedModeTertiary === authModes.AUTH3) {
    return readCookie(COOKIE_SHARE) || sessionGet(COOKIE_SHARE) || ""
  }
  return ""
}
export { getAuthToken }

function hasAuthToken(mode?: string): boolean {
  return !!getAuthToken(mode)
}
export { hasAuthToken }

function registerInterceptors(interceptors?: RequestInterceptors | undefined, option?: unknown): void {
  const req = (interceptors && interceptors.request) || []
  const responseResult = (interceptors && interceptors.response) || []
  req.forEach((entryItem?: any) => {
    const onFulfilled: any = entryItem && typeof entryItem.onFulfilled === "function" ? entryItem.onFulfilled : (interceptorValue?: AxiosRequestConfig) => interceptorValue
    const onRejected: any = entryItem && typeof entryItem.onRejected === "function" ? entryItem.onRejected : (err?: unknown) => Promise.reject(err)
    service.interceptors.request.use((cfg?: AxiosRequestConfig) => onFulfilled(cfg, option) as AxiosRequestConfig, (err?: unknown) => onRejected(err, option) as never)
  })
  responseResult.forEach((entryItemSecondary?: any) => {
    const onFulfilled: any = entryItemSecondary && typeof entryItemSecondary.onFulfilled === "function" ? entryItemSecondary.onFulfilled : (interceptorValueSecondary?: AxiosResponse) => interceptorValueSecondary
    const onRejected: any = entryItemSecondary && typeof entryItemSecondary.onRejected === "function" ? entryItemSecondary.onRejected : (err?: unknown) => Promise.reject(err)
    service.interceptors.response.use((resp?: AxiosResponse) => onFulfilled(resp, option) as AxiosResponse, (err?: AxiosError) => onRejected(err, option) as never)
  })
}
export { registerInterceptors }

const AUTH_HEADER_LOWER = "authorization"

function request<T = unknown>(url?: string, method?: string, payloadDataSecondary?: unknown, config?: RequestOptions): Promise<AxiosResponse<T>> {
  const requestMethod = String(method || httpMethods.POST || "post").toLowerCase()
  const cfg: RequestOptions = config && typeof config === "object" ? Object.assign({}, config) : {}
  const headers: Record<string, unknown> = Object.assign({}, cfg.headers || {})
  const token = getAuthToken(authModes.BEARER)
  if (token && headers[AUTH_HEADER_LOWER] === undefined) headers.authorization = token
  const xsrf = readCookie("XSRF-TOKEN")
  if (xsrf) headers["X-XSRF-TOKEN"] = xsrf
  const projectUuid = getAuthToken(authModes.AUTH1)
  if (projectUuid && headers.ProjectUuid === undefined) headers.ProjectUuid = projectUuid
  const opts: RequestOptions = Object.assign({}, cfg, {
    url,
    method: requestMethod,
    headers,
    withCredentials: true
  })
  if (requestMethod === "get" || requestMethod === "delete" || requestMethod === "head" || requestMethod === "options") {
    const requestParams: Record<string, unknown> = Object.assign(
      {},
      payloadDataSecondary && typeof payloadDataSecondary === "object" ? payloadDataSecondary as Record<string, unknown> : {},
      cfg.params || {}
    )
    if (projectUuid && requestParams.project_uuid === undefined && requestParams.ProjectUuid === undefined) requestParams.project_uuid = projectUuid
    opts.params = requestParams
    delete opts.data
  } else {
    opts.data = payloadDataSecondary
  }
  return service.request<T>(opts) as Promise<AxiosResponse<T>>
}
export { request }

export default {
  authModes,
  httpMethods,
  hasAuthToken,
  getAuthToken,
  registerInterceptors,
  clearAuthTokens,
  request,
  setAuthToken
}

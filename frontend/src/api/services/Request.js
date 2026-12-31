// Recovered webpack module b775 (request/auth helper from original app bundle).
// Preserves the original cookie/session token modes (Authorization/ProjectUuid/ShareAppToken)
// while keeping the ism-token localStorage bridge used by the restored Vue app shell.
import axios from "axios";
const authModes = {
  BEARER: "Bearer",
  BASIC: "basic",
  AUTH1: "auth1",
  AUTH2: "auth2",
  AUTH3: "auth3"
};
export { authModes };
const httpMethods = {
  GET: "get",
  POST: "post"
};
export { httpMethods };
const COOKIE_AUTH = "Authorization";
const COOKIE_PROJECT = "ProjectUuid";
const COOKIE_SHARE = "ShareAppToken";
const MODES = {
  [authModes.BEARER]: COOKIE_AUTH,
  [authModes.AUTH1]: COOKIE_PROJECT,
  [authModes.AUTH2]: "",
  [authModes.AUTH3]: COOKIE_SHARE
};
function readCookie(entityName) {
  if (typeof document === "undefined") return "";
  const parts = document.cookie ? document.cookie.split("; ") : [];
  for (const part of parts) {
    const itemIndex = part.indexOf("=");
    if (itemIndex === -1) continue;
    if (part.slice(0, itemIndex) === entityName) {
      try {
        return decodeURIComponent(part.slice(itemIndex + 1));
      } catch (_) {
        return part.slice(itemIndex + 1);
      }
    }
  }
  return "";
}
function writeCookie(entityNameSecondary, fieldValue, expireAt) {
  if (typeof document === "undefined") return;
  let expires = "";
  let date = null;
  if (expireAt instanceof Date) date = expireAt;else if (typeof expireAt === "number" && Number.isFinite(expireAt)) {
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
  document.cookie = entityNameSecondary + "=" + encodeURIComponent(fieldValue == null ? "" : String(fieldValue)) + expires + "; path=/; SameSite=Lax";
}
function removeCookie(entityNameTertiary) {
  if (typeof document === "undefined") return;
  document.cookie = entityNameTertiary + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
}
function sessionGet(entityNameQuaternary) {
  try {
    return typeof sessionStorage !== "undefined" && sessionStorage.getItem(entityNameQuaternary) || "";
  } catch (_) {
    return "";
  }
}
function sessionSet(entityNameQuinary, fieldValueSecondary) {
  try {
    if (typeof sessionStorage !== "undefined") sessionStorage.setItem(entityNameQuinary, fieldValueSecondary == null ? "" : String(fieldValueSecondary));
  } catch (_) {}
}
function sessionRemove(entityNameSenary) {
  try {
    if (typeof sessionStorage !== "undefined") sessionStorage.removeItem(entityNameSenary);
  } catch (_) {}
}
function localGet(entityNameSeptenary) {
  try {
    return typeof localStorage !== "undefined" && localStorage.getItem(entityNameSeptenary) || "";
  } catch (_) {
    return "";
  }
}
function localSet(entityNameOctonary, fieldValueTertiary) {
  try {
    if (typeof localStorage !== "undefined") localStorage.setItem(entityNameOctonary, fieldValueTertiary == null ? "" : String(fieldValueTertiary));
  } catch (_) {}
}
function localRemove(entityNameNonary) {
  try {
    if (typeof localStorage !== "undefined") localStorage.removeItem(entityNameNonary);
  } catch (_) {}
}
const service = axios.create({
  baseURL: "",
  timeout: 30000,
  withCredentials: true
});
function resolveMode(mode) {
  return mode && MODES[mode] !== undefined ? mode : authModes.BEARER;
}
function setAuthToken(payload, mode) {
  const resolvedMode = resolveMode(mode);
  const payloadData = payload && typeof payload === "object" ? payload : {
    token: payload
  };
  const token = payloadData.token != null ? payloadData.token : payloadData;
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
export { setAuthToken };
function clearAuthTokens(mode) {
  const resolvedModeSecondary = resolveMode(mode);
  if (resolvedModeSecondary === authModes.BEARER) {
    [COOKIE_AUTH, COOKIE_PROJECT, COOKIE_SHARE].forEach(entityNameDenary => {
      removeCookie(entityNameDenary);
      sessionRemove(entityNameDenary);
    });
    localRemove("ism-token");
    localRemove("expireAt");
    localRemove("ism-project");
  } else if (resolvedModeSecondary === authModes.AUTH1) {
    removeCookie(COOKIE_PROJECT);
    sessionRemove(COOKIE_PROJECT);
    localRemove("ism-project");
  } else if (resolvedModeSecondary === authModes.AUTH3) {
    removeCookie(COOKIE_SHARE);
    sessionRemove(COOKIE_SHARE);
  }
}
export { clearAuthTokens };
function getAuthToken(mode) {
  const resolvedModeTertiary = resolveMode(mode);
  if (resolvedModeTertiary === authModes.BEARER) {
    return readCookie(COOKIE_AUTH) || sessionGet(COOKIE_AUTH) || localGet("ism-token") || "";
  }
  if (resolvedModeTertiary === authModes.AUTH1) {
    return readCookie(COOKIE_PROJECT) || sessionGet(COOKIE_PROJECT) || localGet("ism-project") || "";
  }
  if (resolvedModeTertiary === authModes.AUTH3) {
    return readCookie(COOKIE_SHARE) || sessionGet(COOKIE_SHARE) || "";
  }
  return "";
}
export { getAuthToken };
function hasAuthToken(mode) {
  return !!getAuthToken(mode);
}
export { hasAuthToken };
function registerInterceptors(interceptors, option) {
  const req = interceptors && interceptors.request || [];
  const responseResult = interceptors && interceptors.response || [];
  req.forEach(entryItem => {
    const onFulfilled = entryItem && typeof entryItem.onFulfilled === "function" ? entryItem.onFulfilled : interceptorValue => interceptorValue;
    const onRejected = entryItem && typeof entryItem.onRejected === "function" ? entryItem.onRejected : err => Promise.reject(err);
    service.interceptors.request.use(cfg => onFulfilled(cfg, option), err => onRejected(err, option));
  });
  responseResult.forEach(entryItemSecondary => {
    const onFulfilled = entryItemSecondary && typeof entryItemSecondary.onFulfilled === "function" ? entryItemSecondary.onFulfilled : interceptorValueSecondary => interceptorValueSecondary;
    const onRejected = entryItemSecondary && typeof entryItemSecondary.onRejected === "function" ? entryItemSecondary.onRejected : err => Promise.reject(err);
    service.interceptors.response.use(resp => onFulfilled(resp, option), err => onRejected(err, option));
  });
}
export { registerInterceptors };
function request(url, method, payloadDataSecondary, config) {
  const requestMethod = String(method || httpMethods.POST || "post").toLowerCase();
  const cfg = config && typeof config === "object" ? Object.assign({}, config) : {};
  const headers = Object.assign({}, cfg.headers || {});
  const token = getAuthToken(authModes.BEARER);
  if (token && headers[AUTH_HEADER_LOWER] === undefined) headers.authorization = token;
  const xsrf = readCookie("XSRF-TOKEN");
  if (xsrf) headers["X-XSRF-TOKEN"] = xsrf;
  const projectUuid = getAuthToken(authModes.AUTH1);
  if (projectUuid && headers.ProjectUuid === undefined) headers.ProjectUuid = projectUuid;
  const opts = Object.assign({}, cfg, {
    url,
    method: requestMethod,
    headers,
    withCredentials: true
  });
  if (requestMethod === "get" || requestMethod === "delete" || requestMethod === "head" || requestMethod === "options") {
    const requestParams = Object.assign({}, payloadDataSecondary && typeof payloadDataSecondary === "object" ? payloadDataSecondary : {}, cfg.params || {});
    if (projectUuid && requestParams.project_uuid === undefined && requestParams.ProjectUuid === undefined) requestParams.project_uuid = projectUuid;
    opts.params = requestParams;
    delete opts.data;
  } else {
    opts.data = payloadDataSecondary;
  }
  return service(opts);
}
export { request };
const AUTH_HEADER_LOWER = "authorization";
export default {
  authModes,
  httpMethods,
  hasAuthToken,
  getAuthToken,
  registerInterceptors,
  clearAuthTokens,
  request,
  setAuthToken
};
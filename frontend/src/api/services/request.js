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
function readCookie(name) {
  if (typeof document === "undefined") return "";
  const parts = document.cookie ? document.cookie.split("; ") : [];
  for (const part of parts) {
    const idx = part.indexOf("=");
    if (idx === -1) continue;
    if (part.slice(0, idx) === name) {
      try {
        return decodeURIComponent(part.slice(idx + 1));
      } catch (_) {
        return part.slice(idx + 1);
      }
    }
  }
  return "";
}
function writeCookie(name, value, expireAt) {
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
    const d = new Date();
    d.setTime(d.getTime() + expireAt * 86400000);
    expires = "; expires=" + d.toUTCString();
  }
  document.cookie = name + "=" + encodeURIComponent(value == null ? "" : String(value)) + expires + "; path=/; SameSite=Lax";
}
function removeCookie(name) {
  if (typeof document === "undefined") return;
  document.cookie = name + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
}
function sessionGet(name) {
  try {
    return typeof sessionStorage !== "undefined" && sessionStorage.getItem(name) || "";
  } catch (_) {
    return "";
  }
}
function sessionSet(name, value) {
  try {
    if (typeof sessionStorage !== "undefined") sessionStorage.setItem(name, value == null ? "" : String(value));
  } catch (_) {}
}
function sessionRemove(name) {
  try {
    if (typeof sessionStorage !== "undefined") sessionStorage.removeItem(name);
  } catch (_) {}
}
function localGet(name) {
  try {
    return typeof localStorage !== "undefined" && localStorage.getItem(name) || "";
  } catch (_) {
    return "";
  }
}
function localSet(name, value) {
  try {
    if (typeof localStorage !== "undefined") localStorage.setItem(name, value == null ? "" : String(value));
  } catch (_) {}
}
function localRemove(name) {
  try {
    if (typeof localStorage !== "undefined") localStorage.removeItem(name);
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
  const m = resolveMode(mode);
  const data = payload && typeof payload === "object" ? payload : {
    token: payload
  };
  const token = data.token != null ? data.token : data;
  const cookieName = MODES[m];
  if (cookieName) {
    writeCookie(cookieName, token, data.expireAt);
    sessionSet(cookieName, token);
  }
  if (m === authModes.BEARER) {
    localSet("ism-token", token);
    if (data.expireAt !== undefined) localSet("expireAt", data.expireAt);
  } else if (m === authModes.AUTH1) {
    localSet("ism-project", token);
  }
  return token;
}
export { setAuthToken };
function clearAuthTokens(mode) {
  const m = resolveMode(mode);
  if (m === authModes.BEARER) {
    [COOKIE_AUTH, COOKIE_PROJECT, COOKIE_SHARE].forEach(name => {
      removeCookie(name);
      sessionRemove(name);
    });
    localRemove("ism-token");
    localRemove("expireAt");
    localRemove("ism-project");
  } else if (m === authModes.AUTH1) {
    removeCookie(COOKIE_PROJECT);
    sessionRemove(COOKIE_PROJECT);
    localRemove("ism-project");
  } else if (m === authModes.AUTH3) {
    removeCookie(COOKIE_SHARE);
    sessionRemove(COOKIE_SHARE);
  }
}
export { clearAuthTokens };
function getAuthToken(mode) {
  const m = resolveMode(mode);
  if (m === authModes.BEARER) {
    return readCookie(COOKIE_AUTH) || sessionGet(COOKIE_AUTH) || localGet("ism-token") || "";
  }
  if (m === authModes.AUTH1) {
    return readCookie(COOKIE_PROJECT) || sessionGet(COOKIE_PROJECT) || localGet("ism-project") || "";
  }
  if (m === authModes.AUTH3) {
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
  const res = interceptors && interceptors.response || [];
  req.forEach(item => {
    const onFulfilled = item && typeof item.onFulfilled === "function" ? item.onFulfilled : v => v;
    const onRejected = item && typeof item.onRejected === "function" ? item.onRejected : err => Promise.reject(err);
    service.interceptors.request.use(cfg => onFulfilled(cfg, option), err => onRejected(err, option));
  });
  res.forEach(item => {
    const onFulfilled = item && typeof item.onFulfilled === "function" ? item.onFulfilled : v => v;
    const onRejected = item && typeof item.onRejected === "function" ? item.onRejected : err => Promise.reject(err);
    service.interceptors.response.use(resp => onFulfilled(resp, option), err => onRejected(err, option));
  });
}
export { registerInterceptors };
function request(url, method, data, config) {
  const m = String(method || httpMethods.POST || "post").toLowerCase();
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
    method: m,
    headers,
    withCredentials: true
  });
  if (m === "get" || m === "delete" || m === "head" || m === "options") {
    const params = Object.assign({}, data && typeof data === "object" ? data : {}, cfg.params || {});
    if (projectUuid && params.project_uuid === undefined && params.ProjectUuid === undefined) params.project_uuid = projectUuid;
    opts.params = params;
    delete opts.data;
  } else {
    opts.data = data;
  }
  return service(opts);
}
export { request };
const AUTH_HEADER_LOWER = "authorization";
export default {
  a: authModes,
  b: httpMethods,
  c: hasAuthToken,
  d: getAuthToken,
  e: registerInterceptors,
  f: clearAuthTokens,
  g: request,
  h: setAuthToken
};
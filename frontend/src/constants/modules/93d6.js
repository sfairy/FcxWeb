// Recovered webpack module 93d6 from original app bundle.
import * as request from "@/api/services/b775";
import * as ROUTES from "@/constants/routes";

export function e() {
  return request.g(ROUTES.GETUSERINFO, request.b.POST);
}

export function f(data) {
  return request.g(ROUTES.SETUSERINFO, request.b.POST, data);
}

export function g(data) {
  return request.g(ROUTES.SETUSERPASSWORD, request.b.POST, data);
}

export function a(data) {
  return request.g(ROUTES.SYSTEMUSERADD, request.b.POST, data);
}

export function i(data) {
  return request.g(ROUTES.SYSTEMUSERDEL, request.b.POST, data);
}

export function k() {
  return request.g(ROUTES.SYSTEMUSERLIST, request.b.POST);
}

export function j(data) {
  return request.g(ROUTES.SYSTEMUSERDEVICEBINDING, request.b.POST, data);
}

export function h() {
  return request.g(ROUTES.SYSTEMDISPLAYUSERLIST, request.b.POST);
}

export function d(data) {
  return request.g(ROUTES.GETTOKENLIST, request.b.POST, data);
}

export function b(data) {
  return request.g(ROUTES.CREATETOKENLIST, request.b.POST, data);
}

export function c(data) {
  return request.g(ROUTES.DELTOKENLIST, request.b.POST, data);
}

export function l(data) {
  return request.g(ROUTES.USERUNLOCK, request.b.POST, data);
}

export function m(Username, password, appid) {
  return request.g(ROUTES.LOGIN, request.b.POST, { Username, password, appid: appid || "" });
}

export function n() {
  localStorage.removeItem("admin.routes");
  localStorage.removeItem("admin.permissions");
  localStorage.removeItem("admin.roles");
  localStorage.removeItem("admin.user");
  localStorage.removeItem("phoneUser");
  localStorage.removeItem("phonePassword");
  localStorage.removeItem("autologin");
  localStorage.removeItem("User");
  localStorage.removeItem("Password");
  request.f();
}

export default { m, n,  e, f, g, a, i, k, j, h, d, b, c, l };

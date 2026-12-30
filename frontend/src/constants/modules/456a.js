// Recovered webpack module 456a from original app bundle.
import * as request from "@/api/services/b775";
import * as ROUTES from "@/constants/routes";

export function m(data) {
  return request.g(ROUTES.DISPLAYMODELADD, request.b.POST, data);
}

export function o(data) {
  return request.g(ROUTES.DISPLAYMODELEDIT, request.b.POST, data);
}

export function p(data) {
  return request.g(ROUTES.DISPLAYMODELLIST, request.b.POST, data);
}

export function n(data) {
  return request.g(ROUTES.DISPLAYMODELDELETE, request.b.POST, data);
}

export function j(data) {
  return request.g(ROUTES.DISPLAYMODELDOWNLOADRUNTIME, request.b.POST, data);
}

export function a(data) {
  return request.g(ROUTES.DISCOVERLVGLRUNTIMEDEVICES, request.b.POST, data);
}

export function r(data) {
  return request.g(ROUTES.GETDISPLAYMODELPAGERLAYERDATA, request.b.POST, data, { timeout: 60000 });
}

export function q(data) {
  return request.g(ROUTES.GETDISPLAYMODELLAYERDATA, request.b.POST, data, { timeout: 60000 });
}

export function s(data) {
  return request.g(ROUTES.GETDISPLAYMODELLAYERDATABYTOKEN, request.b.POST, data, { timeout: 60000 });
}

export function t(data) {
  return request.g(ROUTES.SAVEDISPLAYMODELLAYERDATA, request.b.POST, data, { timeout: 60000 });
}

export function d(data) {
  return request.g(ROUTES.DISPLAYMODELPAGEADD, request.b.POST, data);
}

export function f(data) {
  return request.g(ROUTES.DISPLAYMODELPAGEDEL, request.b.POST, data);
}

export function g(data) {
  return request.g(ROUTES.DISPLAYMODELPAGEEDIT, request.b.POST, data);
}

export function i(data) {
  return request.g(ROUTES.DISPLAYMODELPAGESORT, request.b.POST, data);
}

export function h(data) {
  return request.g(ROUTES.DISPLAYMODELPAGESETHOME, request.b.POST, data);
}

export function e(data) {
  return request.g(ROUTES.DISPLAYMODELPAGECOPY, request.b.POST, data);
}

export function l(data) {
  return request.g(ROUTES.GETUSERDISPLAYLIST, request.b.POST, data);
}

export function b(data) {
  return request.g(ROUTES.MODELADDUSER, request.b.POST, data);
}

export function c(data) {
  return request.g(ROUTES.MODELDELUSER, request.b.POST, data);
}

export function k(data) {
  return request.g(ROUTES.GETMODELUSERS, request.b.POST, data);
}

export default { m, o, p, n, j, a, r, q, s, t, d, f, g, i, h, e, l, b, c, k };

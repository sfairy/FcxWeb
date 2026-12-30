// Recovered webpack module 1432 from original app bundle.
import * as request from "@/api/services/b775";
import * as ROUTES from "@/constants/routes";

export function c(data) {
  return request.g(ROUTES.AI2DGENERATEIMAGE, request.b.POST, data, { timeout: 600000 });
}

export function d(data) {
  return request.g(ROUTES.AI3DGENERATEIMAGE, request.b.POST, data, { timeout: 600000 });
}

export function e(data) {
  return request.g(ROUTES.AIFLOWGENERATE, request.b.POST, data, { timeout: 600000 });
}

export function g(data) {
  return request.g(ROUTES.AISCRIPTGENERATE, request.b.POST, data, { timeout: 600000 });
}

export function i(data) {
  return request.g(ROUTES.AISCRIPTDATASOURCES, request.b.POST, {}, { timeout: 30000 });
}

export function h(data) {
  return request.g(ROUTES.GETAICONFIG, request.b.POST, data);
}

export function b(data) {
  return request.g(ROUTES.GETAIMODELS, request.b.POST, data, { timeout: 30000 });
}

export function j(data) {
  return request.g(ROUTES.SAVEAICONFIG, request.b.POST, data);
}

export function f(data) {
  return request.g(ROUTES.AIREPORTGENERATE, request.b.POST, data, { timeout: 600000 });
}

export function a(data, config) {
  return request.g(ROUTES.AIHELPCHAT, request.b.POST, data, Object.assign({ timeout: 300000 }, config || {}));
}

export default { a,  c, d, e, g, i, h, b, j, f };

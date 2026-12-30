// Recovered webpack module 3d15 from original app bundle.
import * as request from "@/api/services/b775";
import * as ROUTES from "@/constants/routes";

export function a(data) {
  return request.g(ROUTES.ALARMTRIGGERADD, request.b.POST, data);
}

export function c(data) {
  return request.g(ROUTES.ALARMTRIGGEREDIT, request.b.POST, data);
}

export function b(data) {
  return request.g(ROUTES.ALARMTRIGGERDEL, request.b.POST, data);
}

export function d() {
  return request.g(ROUTES.ALARMTRIGGERLIST, request.b.POST);
}

export function e(data) {
  return request.g(ROUTES.CURRENTALARMLIST, request.b.POST, data);
}

export function g(data) {
  return request.g(ROUTES.UPDATECURRENTALARM, request.b.POST, data);
}

export function f(data) {
  return request.g(ROUTES.SHIELDALARMLIST, request.b.POST, data);
}

export default { a, c, b, d, e, g, f };

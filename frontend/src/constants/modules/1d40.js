// Recovered webpack module 1d40 from original app bundle.
import * as request from "@/api/services/b775";
import * as ROUTES from "@/constants/routes";

export function lb() {
  return request.g(ROUTES.SYSTEMROLESLIST, request.b.POST);
}

export function fb(data) {
  return request.g(ROUTES.SYSTEMROLEADD, request.b.POST, data);
}

export function hb(data) {
  return request.g(ROUTES.SYSTEMROLEEDIT, request.b.POST, data);
}

export function gb(data) {
  return request.g(ROUTES.SYSTEMROLEDEL, request.b.POST, data);
}

export function ib(data) {
  return request.g(ROUTES.SYSTEMROLEPERMISSIONS, request.b.POST, data);
}

export function kb(data) {
  return request.g(ROUTES.SYSTEMROLEUPDATEPERMISSIONS, request.b.POST, data);
}

export function bb(data) {
  return request.g(ROUTES.PROJECTMENUGET, request.b.POST, data);
}

export function db(data) {
  return request.g(ROUTES.PROJECTMENUSAVE, request.b.POST, data);
}

export function cb() {
  return request.g(ROUTES.PROJECTMENUGETPOOL, request.b.POST);
}

export function jb(data) {
  return request.g(ROUTES.SYSTEMROLEUPDATEDEVICEPERMISSIONS, request.b.POST, data);
}

export function eb() {
  return request.g(ROUTES.SYSTEMFONTS, request.b.POST);
}

export function x() {
  return request.g(ROUTES.GETSYSTEMDATAMODEL, request.b.POST);
}

export function k(data) {
  return request.g(ROUTES.GETDATAMODELDATA, request.b.POST, data);
}

export function I() {
  return request.g(ROUTES.ONLINECHECKUPGRADE, request.b.POST, { timeout: 12000000 });
}

export function a() {
  return request.g(ROUTES.BEGINUPGRADE, request.b.POST);
}

export function m(data) {
  return request.g(ROUTES.DISPLAYLOGINPAGE, request.b.POST, data);
}

export function c(data) {
  return request.g(ROUTES.EXECSYSTEMSCRIPT, request.b.POST, data);
}

export function b(data) {
  return request.g(ROUTES.DISABLESYSTEMSCRIPT, request.b.POST, data);
}

export function F() {
  return request.g(ROUTES.GETCUSTOMPEL, request.b.POST);
}

export function l() {
  return request.g(ROUTES.GETDEVICEINFO, request.b.POST);
}

export function u() {
  return request.g(ROUTES.GETSYSTEMANALYSIS, request.b.POST);
}

export function D() {
  return request.g(ROUTES.SYSTEMPARAMS, request.b.POST);
}

export function w(data) {
  return request.g(ROUTES.SYSTECODE, request.b.POST, data);
}

export function ab(data) {
  return request.g(ROUTES.SYSTECODEWRITE, request.b.POST, data);
}

export function B(data) {
  return request.g(ROUTES.GETSYSTEMNETWORK, request.b.POST, data);
}

export function L(data) {
  return request.g(ROUTES.REBOOTSYSTEM, request.b.POST, data);
}

export function R(data) {
  return request.g(ROUTES.SAVENETWORKINFO, request.b.POST, data);
}

export function E(data) {
  return request.g(ROUTES.GETSYSTEMPARAMS, request.b.POST, data);
}

export function U(data) {
  return request.g(ROUTES.SAVESYSTEMPARAMS, request.b.POST, data);
}

export function K(data) {
  return request.g(ROUTES.REBOOTISMSYSTEM, request.b.POST, data);
}

export function A(data) {
  return request.g(ROUTES.GETSYSTEMMQTTDATA, request.b.POST, data);
}

export function Q(data) {
  return request.g(ROUTES.SAVESYSTEMMQTTDATA, request.b.POST, data);
}

export function z(data) {
  return request.g(ROUTES.GETSYSTEMMODBUSDATA, request.b.POST, data);
}

export function P(data) {
  return request.g(ROUTES.SAVESYSTEMMODBUSDATA, request.b.POST, data);
}

export function y(data) {
  return request.g(ROUTES.GETSYSTEMHISTORYCONFIG, request.b.POST, data);
}

export function O(data) {
  return request.g(ROUTES.SAVESYSTEMHISTORYCONFIG, request.b.POST, data);
}

export function G(data) {
  return request.g(ROUTES.SAVESYSEXECSQLQUERY, request.b.POST, data);
}

export function T(data) {
  return request.g(ROUTES.SAVESYSTIME, request.b.POST, data);
}

export function Y(data) {
  return request.g(ROUTES.TESTSYSNTPCONFIG, request.b.POST, data);
}

export function C(data) {
  return request.g(ROUTES.GETSYSTEMOPCUADATA, request.b.POST, data);
}

export function S(data) {
  return request.g(ROUTES.SAVESSYSTEMOPCUADATA, request.b.POST, data);
}

export function o(data) {
  return request.g(ROUTES.GETGB28181DATA, request.b.POST, data);
}

export function M(data) {
  return request.g(ROUTES.SAVEGB28181DATA, request.b.POST, data);
}

export function t(data) {
  return request.g(ROUTES.GETGB28181STATUS, request.b.POST, data);
}

export function q(data) {
  return request.g(ROUTES.GETGB28181SERVERDATA, request.b.POST, data);
}

export function N(data) {
  return request.g(ROUTES.SAVEGB28181SERVERDATA, request.b.POST, data);
}

export function s(data) {
  return request.g(ROUTES.GETGB28181SERVERSTATUS, request.b.POST, data);
}

export function r(data) {
  return request.g(ROUTES.GETGB28181SERVERHEALTH, request.b.POST, data);
}

export function Z(data) {
  return request.g(ROUTES.GB28181SERVERUNREGISTERDEVICE, request.b.POST, data);
}

export function H(data) {
  return request.g(ROUTES.GB28181SERVERIMPORTDEVICE, request.b.POST, data);
}

export function n(data) {
  return request.g(ROUTES.GB28181SERVERALARMEVENTS, request.b.POST, data);
}

export function p(data) {
  return request.g(ROUTES.GB28181SERVERPOSITIONS, request.b.POST, data);
}

export function X(data) {
  return request.g(ROUTES.GB28181SERVERSUBSCRIBEEVENT, request.b.POST, data);
}

export function g(data) {
  return request.g(ROUTES.GB28181SERVERPTZCONTROL, request.b.POST, data);
}

export function j(data) {
  return request.g(ROUTES.GB28181SERVERPTZPRECISECONTROL, request.b.POST, data);
}

export function h(data) {
  return request.g(ROUTES.GB28181SERVERPTZPOSITIONQUERY, request.b.POST, data);
}

export function i(data) {
  return request.g(ROUTES.GB28181SERVERPTZPOSITIONSUBSCRIBE, request.b.POST, data);
}

export function V(data) {
  return request.g(ROUTES.GB28181SERVERSTARTTALK, request.b.POST, data);
}

export function W(data) {
  return request.g(ROUTES.GB28181SERVERSTOPTALK, request.b.POST, data);
}

export function J(data) {
  return request.g(ROUTES.GB28181SERVERPUSHTALKAUDIO, request.b.POST, data);
}

export function e(data) {
  return request.g(ROUTES.GB28181CHANNELANALYSISLIST, request.b.POST, data || {});
}

export function f(data) {
  return request.g(ROUTES.GB28181CHANNELANALYSISSET, request.b.POST, data);
}

export function d(data) {
  return request.g(ROUTES.GB28181CHANNELANALYSISDELETE, request.b.POST, data);
}

export function v(data) {
  return request.g(ROUTES.SYSTEMAUTHINFO, request.b.GET, data, { timeout: 12000000 });
}

export default { v,  lb, fb, hb, gb, ib, kb, bb, db, cb, jb, eb, x, k, I, a, m, c, b, F, l, u, D, w, ab, B, L, R, E, U, K, A, Q, z, P, y, O, G, T, Y, C, S, o, M, t, q, N, s, r, Z, H, n, p, X, g, j, h, i, V, W, J, e, f, d };

// 流动管道点列与连接器工具（编辑器画布与运行时共用）
import * as THREE from "three";
import type { AnyRec } from "@/views/device/editor/shared/legacyTypes";
import { createObjectGroup3D } from "./modelFactory";

export interface FlowPipePoint {
  x: number;
  y: number;
  z: number;
}

export function normalizePipePoint(p: any): FlowPipePoint {
  if (Array.isArray(p)) return { x: Number(p[0]) || 0, y: Number(p[1]) || 0, z: Number(p[2]) || 0 };
  return { x: Number(p?.x) || 0, y: Number(p?.y) || 0, z: Number(p?.z) || 0 };
}

export function normalizePipePoints(points: any): FlowPipePoint[] {
  const list = Array.isArray(points) ? points : [];
  return list.map(normalizePipePoint);
}

export function createFlowPipeObject(overrides: AnyRec = {}): AnyRec {
  const start = normalizePipePoint(overrides.points?.[0] || { x: 0, y: 1, z: 0 });
  const end = normalizePipePoint(overrides.points?.[overrides.points.length - 1] || { x: 4, y: 1, z: 0 });
  return {
    id: overrides.id || `pipe-${Date.now().toString(36)}`,
    type: "flowPipe",
    name: overrides.name || "流动管道",
    typeName: "FlowPipe",
    x: 0,
    y: 0,
    z: 0,
    rx: 0,
    ry: 0,
    rz: 0,
    sx: 1,
    sy: 1,
    sz: 1,
    color: overrides.color || "#4a90d9",
    highlightColor: overrides.highlightColor || "#ff6a00",
    opacity: 1,
    metalness: 0.6,
    roughness: 0.3,
    visible: true,
    locked: false,
    radius: Number(overrides.radius ?? 0.5),
    flowSpeed: Number(overrides.flowSpeed ?? 1),
    flowDirection: overrides.flowDirection || "forward",
    flowAnim: overrides.flowAnim !== false,
    flowDashLength: Number(overrides.flowDashLength ?? 3),
    points: [start, end],
    startConnector: overrides.startConnector || "",
    endConnector: overrides.endConnector || "",
    startConnectorOffset: overrides.startConnectorOffset || { x: 0, y: 0, z: 0 },
    endConnectorOffset: overrides.endConnectorOffset || { x: 0, y: 0, z: 0 },
    ...overrides
  };
}

export function addPipePoint(object: AnyRec, point: FlowPipePoint) {
  const points = normalizePipePoints(object.points);
  points.push(point);
  object.points = points;
}

export function updatePipePoint(object: AnyRec, index: number, point: Partial<FlowPipePoint>) {
  const points = normalizePipePoints(object.points);
  if (index < 0 || index >= points.length) return;
  points[index] = { ...points[index], ...normalizePipePoint({ ...points[index], ...point }) };
  object.points = points;
}

export function removePipePoint(object: AnyRec, index: number) {
  const points = normalizePipePoints(object.points);
  if (points.length <= 2) return false;
  points.splice(index, 1);
  object.points = points;
  return true;
}

export function createFlowPipeGroup(object: AnyRec): THREE.Group {
  return createObjectGroup3D(object as any);
}

export function buildPipePreviewLine(points: FlowPipePoint[], color = "#ff6a00"): THREE.Line {
  const vectors = normalizePipePoints(points).map((p) => new THREE.Vector3(p.x, p.y, p.z));
  const geometry = new THREE.BufferGeometry().setFromPoints(vectors);
  const material = new THREE.LineBasicMaterial({ color });
  return new THREE.Line(geometry, material);
}

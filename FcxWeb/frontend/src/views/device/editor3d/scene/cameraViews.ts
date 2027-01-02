// 相机视角保存/应用/重命名/删除与视角预设
import * as THREE from "three";
import type { AnyRec } from "@/views/device/editor/shared/legacyTypes";
import { makeId, deepClone } from "@/views/device/editor/shared/displayPayload";

export interface CameraViewpoint {
  id: string;
  name: string;
  position: [number, number, number];
  target: [number, number, number];
  fov?: number;
}

export type CameraPreset = "perspective" | "top" | "front" | "side" | "focus" | "focusObject" | "panorama";

export function readCameraState(camera: THREE.PerspectiveCamera, target: THREE.Vector3): Omit<CameraViewpoint, "id" | "name"> {
  return {
    position: [Number(camera.position.x.toFixed(3)), Number(camera.position.y.toFixed(3)), Number(camera.position.z.toFixed(3))],
    target: [Number(target.x.toFixed(3)), Number(target.y.toFixed(3)), Number(target.z.toFixed(3))],
    fov: camera.fov
  };
}

export function applyCameraState(camera: THREE.PerspectiveCamera, target: THREE.Vector3, view: AnyRec): boolean {
  if (!view) return false;
  const pos = view.position;
  const tgt = view.target;
  if (Array.isArray(pos) && pos.length >= 3) camera.position.set(Number(pos[0]) || 0, Number(pos[1]) || 0, Number(pos[2]) || 0);
  else if (pos && typeof pos === "object") camera.position.set(Number(pos.x) || 0, Number(pos.y) || 0, Number(pos.z) || 0);
  if (Array.isArray(tgt) && tgt.length >= 3) target.set(Number(tgt[0]) || 0, Number(tgt[1]) || 0, Number(tgt[2]) || 0);
  else if (tgt && typeof tgt === "object") target.set(Number(tgt.x) || 0, Number(tgt.y) || 0, Number(tgt.z) || 0);
  if (view.fov !== undefined) {
    camera.fov = Number(view.fov) || 45;
    camera.updateProjectionMatrix();
  }
  camera.lookAt(target);
  return true;
}

export function applyPresetCamera(
  camera: THREE.PerspectiveCamera,
  target: THREE.Vector3,
  preset: CameraPreset,
  objectRoot?: THREE.Object3D | null,
  selected?: THREE.Object3D | null,
  sceneBounds?: { center: THREE.Vector3; radius: number } | null
) {
  const center = sceneBounds?.center || new THREE.Vector3(0, 0, 0);
  const radius = Math.max(4, sceneBounds?.radius || 12);
  switch (preset) {
    case "top":
      target.set(center.x, center.y, center.z);
      camera.position.set(center.x, center.y + radius * 2.4, center.z + 0.01);
      break;
    case "front":
      target.set(center.x, center.y, center.z);
      camera.position.set(center.x, center.y + radius * 0.3, center.z + radius * 2.4);
      break;
    case "side":
      target.set(center.x, center.y, center.z);
      camera.position.set(center.x + radius * 2.4, center.y + radius * 0.3, center.z);
      break;
    case "focus":
    case "focusObject":
    case "panorama": {
      const node = preset === "panorama" ? objectRoot : selected || objectRoot;
      const box = new THREE.Box3();
      if (node) {
        if (node === objectRoot && node.children.length > 1) {
          for (const child of node.children) {
            if ((child as any).visible === false) continue;
            const b = new THREE.Box3().setFromObject(child);
            if (!b.isEmpty()) box.union(b);
          }
        } else {
          box.setFromObject(node);
        }
      }
      if (box.isEmpty()) {
        target.copy(center);
        camera.position.set(center.x + radius * 1.8, center.y + radius, center.z + radius * 1.8);
      } else {
        const c = new THREE.Vector3();
        const size = new THREE.Vector3();
        box.getCenter(c);
        box.getSize(size);
        const dim = Math.max(size.x, size.y, size.z, 1);
        const dist = preset === "panorama" ? dim * 2.4 : dim * 1.9;
        if (preset === "panorama") camera.position.set(0, dim * 1.4, dim * 2.4);
        else camera.position.set(c.x + dist, c.y + dist * 0.6, c.z + dist);
        target.copy(c);
      }
      break;
    }
    case "perspective":
    default:
      target.set(center.x, center.y, center.z);
      camera.position.set(center.x + radius * 1.6, center.y + radius, center.z + radius * 1.6);
  }
  camera.lookAt(target);
}

export function createCameraView(name: string, state: Omit<CameraViewpoint, "id" | "name">): CameraViewpoint {
  return { id: makeId("cam"), name: name || "视角", ...deepClone(state) };
}

function toVec3Tuple(value: any): [number, number, number] {
  if (Array.isArray(value)) {
    return [Number(value[0]) || 0, Number(value[1]) || 0, Number(value[2]) || 0];
  }
  return [Number(value?.x) || 0, Number(value?.y) || 0, Number(value?.z) || 0];
}

export function normalizeCameraViews(raw: any): CameraViewpoint[] {
  if (!Array.isArray(raw)) return [];
  return raw.map((item: AnyRec, idx: number) => ({
    id: String(item.id || makeId("cam")),
    name: String(item.name || `视角 ${idx + 1}`),
    position: toVec3Tuple(item.position),
    target: toVec3Tuple(item.target),
    fov: Number(item.fov ?? 45)
  }));
}

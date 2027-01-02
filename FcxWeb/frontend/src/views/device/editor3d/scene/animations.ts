// 3D 逐帧动画：自旋、浮动、闪烁、特效脉冲、标签面向相机、流动管道
import * as THREE from "three";
import type { AnyRec } from "@/views/device/editor/shared/legacyTypes";
import type { Runtime3DResolution } from "./interaction";

const AXIS_MAP: Record<string, "x" | "y" | "z"> = { x: "x", y: "y", z: "z" };

export function applyPerFrameAnimation(
  group: THREE.Group,
  object: AnyRec,
  resolution: Runtime3DResolution,
  time: number,
  delta: number,
  camera?: THREE.Camera | null
) {
  const active = new Set(resolution.selectedAnimations || []);
  const allowAll = resolution.animateEnabled;
  const baseY = Number(object.y) || 0;
  const baseScaleX = Number(object.sx ?? 1) || 1;
  const baseScaleY = Number(object.sy ?? 1) || 1;
  const baseScaleZ = Number(object.sz ?? 1) || 1;

  // 自旋
  if (object.autoRotate && allowAll && (active.size === 0 || active.has("autoRotate"))) {
    const axis = AXIS_MAP[object.rotateAxis || "y"] || "y";
    const speed = Number(object.rotateSpeed ?? 1);
    group.rotation[axis] += degToRad(45 * speed) * delta;
  } else if (object.autoRotate) {
    // 未在 animate.condition 绑定状态下，也支持直接自旋开关
    const axis = AXIS_MAP[object.rotateAxis || "y"] || "y";
    const speed = Number(object.rotateSpeed ?? 1);
    if (resolution.animateEnabled) group.rotation[axis] += degToRad(45 * speed) * delta;
  }

  // 浮动
  let offsetY = 0;
  if (object.floatAnim && allowAll) {
    const range = Number(object.floatRange ?? 0.15);
    const speed = Number(object.floatSpeed ?? 2);
    offsetY = Math.sin(time * speed) * range;
  }

  // 闪烁
  let opacity = resolution.opacity !== undefined ? resolution.opacity : Number(object.opacity ?? 1);
  if (object.blink && allowAll) {
    const speed = Math.max(0.1, Number(object.blinkSpeed ?? 6));
    const min = Math.max(0, Math.min(0.95, Number(object.blinkMin ?? 0.2)));
    opacity *= min + (1 - min) * (0.5 + 0.5 * Math.sin(time * speed));
  }

  // 缩放绑定
  let sx = baseScaleX;
  let sy = baseScaleY;
  let sz = baseScaleZ;
  if (resolution.scale !== undefined && (object.bindProp === "scale" || object.bindTransform === "scale")) {
    const factor = Math.max(0.01, resolution.scale);
    sx = baseScaleX * factor;
    sy = baseScaleY * factor;
    sz = baseScaleZ * factor;
  }

  // 位置绑定
  let px = Number(object.x) || 0;
  let py = baseY + offsetY;
  let pz = Number(object.z) || 0;
  if (resolution.positionBindings) {
    if (resolution.positionBindings.x !== undefined) px = resolution.positionBindings.x;
    if (resolution.positionBindings.y !== undefined) py = resolution.positionBindings.y + offsetY;
    if (resolution.positionBindings.z !== undefined) pz = resolution.positionBindings.z;
  }
  group.position.set(px, py, pz);
  group.scale.set(sx, sy, sz);

  // 应用颜色/透明度
  if (resolution.color && resolution.color !== object.color) {
    const color = new THREE.Color(resolution.color);
    group.traverse((child) => {
      const mesh = child as THREE.Mesh;
      if (!mesh.isMesh) return;
      const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      for (const mat of mats) {
        if (mat instanceof THREE.MeshStandardMaterial) {
          mat.color.copy(color);
          mat.needsUpdate = true;
        }
      }
    });
  }
  group.traverse((child) => {
    const mesh = child as THREE.Mesh;
    if (!mesh.isMesh) return;
    const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
    for (const mat of mats) {
      if (mat instanceof THREE.MeshStandardMaterial) {
        mat.opacity = opacity;
        mat.transparent = opacity < 1;
      } else if (mat instanceof THREE.MeshBasicMaterial && mesh.name !== "__label3d") {
        const base = mat.userData?.baseOpacity;
        mat.opacity = opacity;
      }
    }
  });
  group.visible = resolution.visible;

  // 特效脉冲 / 自转
  if (group.userData.animateKind === "spin") group.rotation.y += delta * 1.2;
  if (group.userData.animateKind === "pulse") {
    const s = 1 + 0.15 * Math.sin(time * 3);
    group.scale.set(sx * s, sy, sz * s);
  }

  // 流动管道虚线光环
  const dash = group.getObjectByName("__flowDash") as THREE.Mesh | undefined;
  if (dash) {
    const speed = Number(object.flowSpeed ?? 1);
    const anim = object.flowAnim !== false && allowAll;
    dash.visible = anim;
    if (anim) {
      dash.scale.setScalar(1 + 0.06 * Math.sin(time * Math.max(0.2, speed) * 4));
      dash.rotation.z += (object.flowDirection === "reverse" ? -1 : 1) * delta * speed * 0.8;
    }
  }

  // 标签面向相机
  const label = group.getObjectByName("__label3d") as THREE.Mesh | undefined;
  if (label && camera && object.labelFaceCamera) {
    const worldPos = new THREE.Vector3();
    label.getWorldPosition(worldPos);
    label.lookAt(camera.position);
  }
}

function degToRad(v: number): number {
  return (v * Math.PI) / 180;
}

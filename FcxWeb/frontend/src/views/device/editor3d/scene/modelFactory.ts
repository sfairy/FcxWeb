// 3D 模型/特效工厂：覆盖 13 大类 345 项 3D 类型 + 文本/UI/媒体/管道/灯光/外部模型
import * as THREE from "three";
import type { Display3DObject } from "@/views/device/editor/shared/legacyTypes";
import { MATERIAL_PRESETS } from "@/views/device/editor/shared/componentRegistry";
import { loadExternalModel, loadTextureSafe } from "./loaders";

export interface CreateObjectOptions3D {
  runtimeText?: string;
  runtimeVisible?: boolean;
  onGltfLoaded?: (animations: THREE.AnimationClip[], group: THREE.Group) => void;
  onGltfError?: (error: unknown) => void;
  onVideoElement?: (video: HTMLVideoElement | null, objectId: string) => void;
}

export const MODEL_MATERIAL_COLOR_PRESETS = MATERIAL_PRESETS;

export function degToRad(deg: number): number {
  return ((Number(deg) || 0) * Math.PI) / 180;
}

export function radToDeg(rad: number): number {
  return ((Number(rad) || 0) * 180) / Math.PI;
}

export function resolvePresetMaterial(presetId: string): Partial<Display3DObject> | null {
  const found = MATERIAL_PRESETS.find((p: any) => p.id === presetId);
  return found ? { ...found } : null;
}

export function createMaterialForObject(object: Display3DObject, overrides?: Partial<THREE.MeshStandardMaterialParameters>): THREE.MeshStandardMaterial {
  const opacity = Math.max(0, Math.min(1, Number(object.opacity ?? 1)));
  const color = new THREE.Color(object.color || "#4a90d9");
  const material = new THREE.MeshStandardMaterial({
    color,
    metalness: Number(object.metalness ?? 0.6),
    roughness: Number(object.roughness ?? 0.3),
    transparent: opacity < 1,
    opacity,
    wireframe: Boolean(object.wireframe),
    emissive: new THREE.Color(object.emissive || "#000000"),
    emissiveIntensity: Number((object as any).emissiveIntensity ?? 1),
    side: THREE.DoubleSide,
    ...(overrides || {})
  });
  if (object.textureData) {
    loadTextureSafe(object.textureData, (tex) => {
      material.map = tex;
      material.needsUpdate = true;
    });
  }
  if ((object as any).normalMapData) {
    loadTextureSafe((object as any).normalMapData, (tex) => {
      material.normalMap = tex;
      material.needsUpdate = true;
    });
  }
  if ((object as any).roughnessMapData) {
    loadTextureSafe((object as any).roughnessMapData, (tex) => {
      material.roughnessMap = tex;
      material.needsUpdate = true;
    });
  }
  if ((object as any).aoMapData) {
    loadTextureSafe((object as any).aoMapData, (tex) => {
      material.aoMap = tex;
      material.needsUpdate = true;
    });
  }
  if ((object as any).metalnessMapData) {
    loadTextureSafe((object as any).metalnessMapData, (tex) => {
      material.metalnessMap = tex;
      material.needsUpdate = true;
    });
  }
  return material;
}

export function applyObjectTransform(group: THREE.Object3D, object: Display3DObject) {
  group.position.set(Number(object.x) || 0, Number(object.y) || 0, Number(object.z) || 0);
  group.rotation.set(degToRad(object.rx), degToRad(object.ry), degToRad(object.rz));
  group.scale.set(Number(object.sx ?? 1) || 0.0001, Number(object.sy ?? 1) || 0.0001, Number(object.sz ?? 1) || 0.0001);
  group.visible = object.visible !== false;
  group.userData.objectId = object.id;
  group.userData.objectType = object.type;
}

function addMesh(
  parent: THREE.Object3D,
  geometry: THREE.BufferGeometry,
  material: THREE.Material | THREE.Material[],
  position?: [number, number, number],
  rotation?: [number, number, number],
  scale?: [number, number, number]
): THREE.Mesh {
  const mesh = new THREE.Mesh(geometry, material);
  if (position) mesh.position.set(...position);
  if (rotation) mesh.rotation.set(...rotation);
  if (scale) mesh.scale.set(...scale);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

function hashString(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function createLabelCanvasTexture(text: string, object: Display3DObject): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  const width = 512;
  const height = 128;
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.clearRect(0, 0, width, height);
    const bg = object.textBgColor || "transparent";
    if (bg && bg !== "transparent" && !/^#00000000$/.test(bg)) {
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);
    }
    if (object.labelShowBorder) {
      ctx.strokeStyle = object.labelBorderColor || "#ffffff";
      ctx.lineWidth = Number(object.labelBorderWidth) || 1;
      ctx.strokeRect(1, 1, width - 2, height - 2);
    }
    const px = Math.max(12, Math.min(96, Number(object.fontSize) || 48));
    const family = object.labelFontFamily && object.labelFontFamily !== "系统默认" ? `"${object.labelFontFamily}", sans-serif` : "sans-serif";
    ctx.font = `bold ${px}px ${family}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = object.color || "#ffffff";
    const maxWidth = width - 24;
    const lines = String(text || "文本").split(/\n/).slice(0, 4);
    lines.forEach((line, idx) => {
      const y = height / 2 + (idx - (lines.length - 1) / 2) * (px + 5);
      ctx.fillText(line, width / 2, y, maxWidth);
    });
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

function createLabelMesh(text: string, object: Display3DObject, material: THREE.Material): THREE.Mesh {
  const texture = createLabelCanvasTexture(text, object);
  const mat = new THREE.MeshBasicMaterial({
    map: texture,
    transparent: true,
    opacity: Math.max(0, Math.min(1, Number(object.labelOpacity ?? 1))),
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const height = Math.max(0.5, (Number(object.labelPixelHeight) || 36) / 36);
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(height * 4, height), mat);
  mesh.name = "__label3d";
  mesh.userData.isLabel = true;
  return mesh;
}

function buildTextObject(object: Display3DObject, text: string): THREE.Group {
  const group = new THREE.Group();
  const material = createMaterialForObject(object);
  const label = createLabelMesh(text, object, material);
  label.position.y = 0.6;
  group.add(label);
  if (object.type === "text3d") {
    const extrude = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.08, 0.9), material);
    extrude.position.y = 0;
    group.add(extrude);
  }
  return group;
}

function buildUiOrMediaObject(object: Display3DObject): THREE.Group {
  const group = new THREE.Group();
  const material = createMaterialForObject(object);
  if (object.type === "image3d") {
    const mat = new THREE.MeshBasicMaterial({ color: new THREE.Color(object.color || "#ffffff"), transparent: true, opacity: Number(object.opacity ?? 1), side: THREE.DoubleSide });
    const mesh = addMesh(group, new THREE.PlaneGeometry(3, 2), mat, [0, 1, 0]);
    const url = object.imageUrl || object.mediaUrl || "";
    if (url) {
      loadTextureSafe(url, (tex) => {
        mat.map = tex;
        mat.color.set("#ffffff");
        mat.needsUpdate = true;
      });
    }
    void mesh;
  } else if (object.type === "video3d") {
    const mat = createMaterialForObject(object, { color: new THREE.Color("#111111") });
    addMesh(group, new THREE.PlaneGeometry(Number(object.mediaWidth || 320) / 80, Number(object.mediaWidth || 320) / 80 / Number(object.mediaAspect || 1.6)), mat, [0, 1.2, 0]);
  } else if (object.type === "flowPipe") {
    const points = Array.isArray(object.points) && object.points.length >= 2 ? object.points : [
      { x: 0, y: 0.5, z: 0 },
      { x: 4, y: 0.5, z: 0 }
    ];
    const vectors = points.map((p: any) => new THREE.Vector3(Number(p.x) || 0, Number(p.y) || 0, Number(p.z) || 0));
    const curve = new THREE.CatmullRomCurve3(vectors);
    const radius = Math.max(0.05, Number(object.radius ?? 0.5));
    const tubeGeo = new THREE.TubeGeometry(curve, Math.max(8, vectors.length * 16), radius, 8, false);
    const pipeMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(object.color || "#4a90d9"),
      metalness: Number(object.metalness ?? 0.6),
      roughness: Number(object.roughness ?? 0.3),
      emissive: new THREE.Color(object.color || "#4a90d9"),
      emissiveIntensity: 0.35,
      transparent: Number(object.opacity ?? 1) < 1,
      opacity: Number(object.opacity ?? 1)
    });
    addMesh(group, tubeGeo, pipeMat);
    const dashGeo = new THREE.TubeGeometry(curve, Math.max(8, vectors.length * 16), radius * 1.08, 8, false);
    const dashMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(object.highlightColor || "#ff6a00"),
      transparent: true,
      opacity: 0.85,
      wireframe: false
    });
    const dash = addMesh(group, dashGeo, dashMat);
    dash.name = "__flowDash";
    dash.userData.flowSpeed = Number(object.flowSpeed ?? 1);
    dash.userData.flowDirection = object.flowDirection || "forward";
    dash.userData.flowDashLength = Number(object.flowDashLength ?? 3);
  }
  return group;
}

function buildEffect(object: Display3DObject, material: THREE.Material): THREE.Group {
  const group = new THREE.Group();
  const color = new THREE.Color(object.color || "#13c2c2");
  const emissiveMat = material instanceof THREE.MeshStandardMaterial ? material : createMaterialForObject(object);
  if (emissiveMat instanceof THREE.MeshStandardMaterial) {
    emissiveMat.emissive = color;
    emissiveMat.emissiveIntensity = 1.4;
  }
  switch (object.type) {
    case "dtBuilding":
    case "dtBuildingTall":
    case "dtBuildingWide":
    case "dtBuildingComplex": {
      const dims: Record<string, [number, number, number]> = {
        dtBuilding: [4, 6, 4],
        dtBuildingTall: [3, 12, 3],
        dtBuildingWide: [8, 4, 4],
        dtBuildingComplex: [7, 8, 7]
      };
      const [w, h, d] = dims[object.type] || [4, 6, 4];
      addMesh(group, new THREE.BoxGeometry(w, h, d), material, [0, h / 2, 0]);
      const edge = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(w * 1.01, h * 1.01, d * 1.01)), new THREE.LineBasicMaterial({ color }));
      edge.position.y = h / 2;
      group.add(edge);
      break;
    }
    case "dtGroundGrid": {
      const grid = new THREE.GridHelper(24, 24, color, color);
      (grid.material as any).transparent = true;
      (grid.material as any).opacity = 0.6;
      group.add(grid);
      break;
    }
    case "dtScanRing":
      addMesh(group, new THREE.TorusGeometry(3, 0.08, 8, 48), emissiveMat, [0, 0.1, 0], [Math.PI / 2, 0, 0]);
      group.userData.animateKind = "spin";
      break;
    case "dtScanLine":
      addMesh(group, new THREE.CylinderGeometry(0.06, 0.06, 8, 8), emissiveMat, [0, 4, 0]);
      group.userData.animateKind = "pulse";
      break;
    case "dtDataPanel": {
      const tex = createLabelCanvasTexture(object.textContent || "DATA PANEL", object);
      const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide });
      addMesh(group, new THREE.PlaneGeometry(3.2, 1.6), mat, [0, 1.6, 0]);
      break;
    }
    case "dtFlowLine": {
      const pts = [new THREE.Vector3(-4, 0.3, 0), new THREE.Vector3(0, 1.8, 1), new THREE.Vector3(4, 0.3, 0)];
      const curve = new THREE.CatmullRomCurve3(pts);
      addMesh(group, new THREE.TubeGeometry(curve, 32, 0.06, 6, false), emissiveMat);
      break;
    }
    case "dtParticleField": {
      const positions = new Float32Array(240 * 3);
      let seed = hashString(object.id || "particles");
      for (let i = 0; i < 240; i++) {
        seed = (seed * 1664525 + 1013904223) >>> 0;
        positions[i * 3] = ((seed % 1000) / 1000 - 0.5) * 12;
        seed = (seed * 1664525 + 1013904223) >>> 0;
        positions[i * 3 + 1] = ((seed % 1000) / 1000) * 8;
        seed = (seed * 1664525 + 1013904223) >>> 0;
        positions[i * 3 + 2] = ((seed % 1000) / 1000 - 0.5) * 12;
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color, size: 0.15, transparent: true, opacity: 0.85 }));
      group.add(pts);
      break;
    }
    case "dtHologram": {
      const geo = new THREE.ConeGeometry(1.8, 3.5, 16, 4, true);
      const mat = new THREE.MeshBasicMaterial({ color, wireframe: true, transparent: true, opacity: 0.75 });
      addMesh(group, geo, mat, [0, 1.8, 0]);
      break;
    }
    case "dtRoad":
      addMesh(group, new THREE.PlaneGeometry(18, 4), material, [0, 0.05, 0], [-Math.PI / 2, 0, 0]);
      break;
    case "dtPark": {
      addMesh(group, new THREE.BoxGeometry(10, 0.2, 8), material, [0, 0.1, 0]);
      for (let i = 0; i < 4; i++) addMesh(group, new THREE.ConeGeometry(0.8, 2.4, 8), new THREE.MeshStandardMaterial({ color: "#2e9e6a" }), [-3 + i * 2, 1.4, i % 2 ? 2 : -2]);
      break;
    }
    case "dtStreetLightDT":
      addMesh(group, new THREE.CylinderGeometry(0.08, 0.12, 5, 8), material, [0, 2.5, 0]);
      addMesh(group, new THREE.SphereGeometry(0.22, 12, 8), new THREE.MeshBasicMaterial({ color: "#ffe7a8" }), [0.4, 5, 0]);
      break;
    case "dtBaseStation":
      addMesh(group, new THREE.CylinderGeometry(0.15, 0.35, 9, 8), material, [0, 4.5, 0]);
      addMesh(group, new THREE.BoxGeometry(1.2, 0.2, 0.2), material, [0, 7.6, 0]);
      break;
    default:
      addMesh(group, new THREE.BoxGeometry(3, 3, 3), material, [0, 1.5, 0]);
  }
  group.userData.effect = true;
  return group;
}

function buildLightObject(object: Display3DObject): THREE.Group {
  const group = new THREE.Group();
  const color = new THREE.Color(object.color || "#ffdd66");
  const intensity = Number((object as any).lightIntensity ?? 1);
  const distance = Number((object as any).lightDistance ?? 20);
  const type = String((object as any).lightType || (object.type.includes("spot") ? "spot" : object.type.includes("ambient") ? "ambient" : object.type.includes("directional") ? "directional" : "point"));
  if (type === "ambient") group.add(new THREE.AmbientLight(color, intensity));
  else if (type === "directional") group.add(new THREE.DirectionalLight(color, intensity));
  else if (type === "spot") {
    const spot = new THREE.SpotLight(color, intensity, distance, Number((object as any).lightAngle ?? Math.PI / 4), 0.4, 1);
    spot.position.set(0, 4, 0);
    spot.target.position.set(0, 0, 0);
    group.add(spot, spot.target);
    addMesh(group, new THREE.SphereGeometry(0.15, 8, 8), new THREE.MeshBasicMaterial({ color }), [0, 4, 0]);
  } else {
    const point = new THREE.PointLight(color, intensity, distance);
    point.position.set(0, 2, 0);
    group.add(point);
    addMesh(group, new THREE.SphereGeometry(0.15, 8, 8), new THREE.MeshBasicMaterial({ color }), [0, 2, 0]);
  }
  return group;
}

function buildPrimitiveExact(type: string, material: THREE.Material): THREE.Group | null {
  const group = new THREE.Group();
  switch (type) {
    case "box":
      addMesh(group, new THREE.BoxGeometry(1, 1, 1), material, [0, 0.5, 0]);
      return group;
    case "sphere":
      addMesh(group, new THREE.SphereGeometry(0.5, 32, 24), material, [0, 0.5, 0]);
      return group;
    case "cylinder":
      addMesh(group, new THREE.CylinderGeometry(0.5, 0.5, 1, 32), material, [0, 0.5, 0]);
      return group;
    case "cone":
      addMesh(group, new THREE.ConeGeometry(0.5, 1, 32), material, [0, 0.5, 0]);
      return group;
    case "torus":
      addMesh(group, new THREE.TorusGeometry(0.5, 0.18, 16, 48), material, [0, 0.5, 0]);
      return group;
    case "plane":
      addMesh(group, new THREE.PlaneGeometry(4, 4), material, [0, 0.01, 0], [-Math.PI / 2, 0, 0]);
      return group;
    default:
      return null;
  }
}

function buildGenericModel(type: string, object: Display3DObject, material: THREE.MeshStandardMaterial): THREE.Group {
  const group = new THREE.Group();
  const lower = type.toLowerCase();
  const seed = hashString(type);
  const tint = new THREE.Color().setHSL(((seed % 360) / 360), 0.45, 0.5);
  const accent = new THREE.MeshStandardMaterial({ color: tint, metalness: 0.4, roughness: 0.5 });

  if (/pipe|elbow|tee|cross|valve|flange|bend|hose/.test(lower)) {
    addMesh(group, new THREE.CylinderGeometry(0.32, 0.32, 3, 20), material, [0, 0.45, 0], [0, 0, Math.PI / 2]);
    if (/tee|cross/.test(lower)) addMesh(group, new THREE.CylinderGeometry(0.28, 0.28, 1.4, 16), material, [0, 0.75, 0]);
    if (/valve/.test(lower)) addMesh(group, new THREE.TorusGeometry(0.36, 0.08, 8, 20), accent, [0, 0.45, 0]);
    if (/elbow|bend/.test(lower)) addMesh(group, new THREE.TorusGeometry(0.6, 0.28, 12, 20, Math.PI / 2), material, [1.3, 0.45, 0]);
    return group;
  }
  if (/pump|motor|fan|compressor|blower|mixer|agitator/.test(lower)) {
    addMesh(group, new THREE.BoxGeometry(1.8, 0.2, 1), material, [0, 0.1, 0]);
    addMesh(group, new THREE.CylinderGeometry(0.46, 0.46, 1.1, 20), material, [0, 0.68, 0], [0, 0, Math.PI / 2]);
    addMesh(group, new THREE.CylinderGeometry(0.16, 0.16, 0.7, 12), accent, [0.7, 0.68, 0], [0, 0, Math.PI / 2]);
    if (/fan|blower/.test(lower)) {
      for (let i = 0; i < 4; i++) {
        addMesh(group, new THREE.BoxGeometry(0.06, 0.9, 0.28), accent, [-0.7, 0.68, 0], [i * Math.PI / 4, 0, 0]);
      }
    }
    return group;
  }
  if (/tank|vessel|tower|reactor|column|drum|silo|basin/.test(lower)) {
    const h = /tower|column/.test(lower) ? 4.5 : 2.4;
    addMesh(group, new THREE.CylinderGeometry(0.85, 0.85, h, 24), material, [0, h / 2, 0]);
    addMesh(group, new THREE.ConeGeometry(0.9, 0.4, 24), accent, [0, h + 0.2, 0]);
    if (/tower|column/.test(lower)) {
      for (let i = 0; i < 4; i++) addMesh(group, new THREE.CylinderGeometry(0.9, 0.9, 0.12, 24), accent, [0, 0.8 + i * 1.1, 0]);
    }
    return group;
  }
  if (/heat|exchanger|condenser|cooler|separator|filter|boiler|chiller|evaporator/.test(lower)) {
    addMesh(group, new THREE.BoxGeometry(2.4, 1.2, 1.4), material, [0, 0.7, 0]);
    for (let i = 0; i < 5; i++) addMesh(group, new THREE.CylinderGeometry(0.1, 0.1, 1.5, 8), accent, [-0.8 + i * 0.4, 0.7, 0], [0, 0, Math.PI / 2]);
    return group;
  }
  if (/conveyor|belt|rack|shelf|storage|warehouse|forklift|agv/.test(lower)) {
    if (/rack|shelf|warehouse/.test(lower)) {
      addMesh(group, new THREE.BoxGeometry(2.4, 0.1, 1), material, [0, 0.1, 0]);
      for (let i = 0; i < 4; i++) addMesh(group, new THREE.BoxGeometry(2.4, 0.08, 0.9), accent, [0, 0.7 + i * 0.7, 0]);
      for (let i = 0; i < 3; i++) addMesh(group, new THREE.BoxGeometry(0.1, 3, 0.1), material, [-1.15 + i * 1.15, 1.5, 1], [0, 0, 0]);
      for (let i = 0; i < 3; i++) addMesh(group, new THREE.BoxGeometry(0.1, 3, 0.1), material, [-1.15 + i * 1.15, 1.5, -1], [0, 0, 0]);
    } else if (/forklift|agv/.test(lower)) {
      addMesh(group, new THREE.BoxGeometry(1.4, 0.5, 0.9), material, [0, 0.45, 0]);
      addMesh(group, new THREE.BoxGeometry(1, 0.8, 0.8), accent, [-0.1, 0.95, 0]);
      addMesh(group, new THREE.BoxGeometry(0.08, 1.8, 0.06), material, [0.85, 0.9, 0.25]);
      addMesh(group, new THREE.BoxGeometry(0.08, 1.8, 0.06), material, [0.85, 0.9, -0.25]);
      addMesh(group, new THREE.BoxGeometry(0.5, 0.06, 0.6), material, [1.1, 0.1, 0]);
    } else {
      addMesh(group, new THREE.BoxGeometry(3.4, 0.22, 0.9), material, [0, 0.55, 0]);
      for (let i = 0; i < 5; i++) addMesh(group, new THREE.CylinderGeometry(0.14, 0.14, 0.95, 12), accent, [-1.5 + i * 0.75, 0.2, 0], [0, 0, Math.PI / 2]);
    }
    return group;
  }
  if (/building|apartment|factory|office|house|shop|hospital|school|station|plant/.test(lower)) {
    const floorCount = /tall|apartment|office/.test(lower) ? 3 : 1;
    const w = 2.4 + (seed % 30) / 30;
    const d = 2.0 + ((seed >> 3) % 20) / 20;
    for (let f = 0; f < floorCount; f++) {
      const block = addMesh(group, new THREE.BoxGeometry(w, 1.4, d), f === 0 ? material : accent, [0, 0.7 + f * 1.4, 0]);
      if (f > 0) block.scale.setScalar(1 - f * 0.08);
    }
    return group;
  }
  if (/car|suv|truck|bus|van|train|tram|aircraft|plane|boat|ship/.test(lower)) {
    addMesh(group, new THREE.BoxGeometry(2.2, 0.5, 1), material, [0, 0.45, 0]);
    addMesh(group, new THREE.BoxGeometry(1.1, 0.45, 0.85), accent, [-0.1, 0.92, 0]);
    for (const x of [-0.7, 0.7]) for (const z of [-0.55, 0.55]) addMesh(group, new THREE.CylinderGeometry(0.22, 0.22, 0.18, 12), new THREE.MeshStandardMaterial({ color: "#1b1e22" }), [x, 0.22, z], [Math.PI / 2, 0, 0]);
    return group;
  }
  if (/tree|bush|hedge|grass|flower|garden|lawn|plantTree|forest/.test(lower)) {
    addMesh(group, new THREE.CylinderGeometry(0.12, 0.16, 1.4, 8), new THREE.MeshStandardMaterial({ color: "#6b4a2d" }), [0, 0.7, 0]);
    addMesh(group, new THREE.ConeGeometry(0.8, 1.8, 10), new THREE.MeshStandardMaterial({ color: "#2e8b57" }), [0, 2.2, 0]);
    addMesh(group, new THREE.ConeGeometry(0.58, 1.2, 10), new THREE.MeshStandardMaterial({ color: "#3fa46a" }), [0, 3.1, 0]);
    return group;
  }
  if (/door|window|stairs|desk|chair|sofa|bed|table|cabinet|sink|toilet|shower|shelf|locker|bench/.test(lower)) {
    addMesh(group, new THREE.BoxGeometry(1.6, 0.15, 0.8), material, [0, 0.75, 0]);
    for (const x of [-0.68, 0.68]) for (const z of [-0.3, 0.3]) addMesh(group, new THREE.BoxGeometry(0.1, 0.75, 0.1), accent, [x, 0.38, z]);
    if (/desk|table/.test(lower)) addMesh(group, new THREE.BoxGeometry(0.7, 0.5, 0.06), accent, [0, 1.1, 0]);
    if (/chair|sofa|bed/.test(lower)) addMesh(group, new THREE.BoxGeometry(1.4, 0.8, 0.2), accent, [0, 1.2, -0.3]);
    return group;
  }
  if (/gauge|meter|sensor|panel|display|monitor|screen|controller|instrument/.test(lower)) {
    addMesh(group, new THREE.BoxGeometry(1.2, 1.2, 0.3), material, [0, 1.5, 0]);
    const face = new THREE.MeshBasicMaterial({ color: "#7df9ff" });
    addMesh(group, new THREE.CircleGeometry(0.42, 24), face, [0, 1.5, 0.16]);
    addMesh(group, new THREE.CylinderGeometry(0.08, 0.1, 1.4, 8), material, [0, 0.5, 0]);
    return group;
  }
  if (/server|datacenter|cabinet|switch|transformer|power|generator|battery|charger/.test(lower)) {
    addMesh(group, new THREE.BoxGeometry(1.2, 2.4, 1), material, [0, 1.2, 0]);
    for (let i = 0; i < 6; i++) addMesh(group, new THREE.BoxGeometry(0.9, 0.12, 0.05), accent, [0, 0.45 + i * 0.34, 0.52]);
    return group;
  }
  if (/robot|arm|crane|gantry|lift|elevator|escalator/.test(lower)) {
    addMesh(group, new THREE.CylinderGeometry(0.5, 0.7, 0.5, 16), material, [0, 0.25, 0]);
    addMesh(group, new THREE.BoxGeometry(0.3, 1.8, 0.3), accent, [0, 1.3, 0], [0, 0, 0.25]);
    addMesh(group, new THREE.BoxGeometry(0.25, 1.4, 0.25), material, [0.8, 2.2, 0], [0, 0, -0.7]);
    addMesh(group, new THREE.BoxGeometry(0.5, 0.2, 0.5), accent, [1.4, 1.7, 0]);
    return group;
  }
  if (/light|spot|sun|lamp|streetlight/.test(lower)) {
    addMesh(group, new THREE.CylinderGeometry(0.08, 0.12, 4, 8), material, [0, 2, 0]);
    addMesh(group, new THREE.SphereGeometry(0.24, 12, 8), new THREE.MeshBasicMaterial({ color: "#ffe6a0" }), [0.45, 4.1, 0]);
    return group;
  }
  // 通用设备：基座 + 圆柱/箱体组合
  addMesh(group, new THREE.BoxGeometry(2.0, 0.2, 1.4), material, [0, 0.1, 0]);
  addMesh(group, new THREE.BoxGeometry(1.6, 1.2, 1.1), accent, [0, 0.8, 0]);
  addMesh(group, new THREE.CylinderGeometry(0.35, 0.35, 1.5, 16), material, [0.1, 1.4, 0], [Math.PI / 2, 0, 0]);
  return group;
}

export function createObjectGroup3D(object: Display3DObject, options: CreateObjectOptions3D = {}): THREE.Group {
  const group = new THREE.Group();
  group.userData.objectId = object.id;
  group.userData.objectType = object.type;
  group.userData.object = object;
  const type = object.type;
  const typeLower = type.toLowerCase();

  // 2D 桥接 / UI 叠加 / 网页 / 实时视频使用 DOM 叠层
  if (type === "uiLabel" || type === "uiImage" || type === "webEmbed" || type === "2dComponent" || object.is2DComponent) {
    return group;
  }

  const material = createMaterialForObject(object);
  if (/^point_light$|^spot_light$|^ambient_light$|^directional_light$|^light$/.test(typeLower)) {
    group.add(buildLightObject(object));
    applyObjectTransform(group, object);
    return group;
  }

  if (type === "text3d" || type === "textPlain3d" || type === "dataText") {
    const text = options.runtimeText !== undefined
      ? options.runtimeText
      : type === "dataText"
        ? formatRuntimeText(object)
        : object.textContent || object.name || "文本";
    group.add(buildTextObject(object, text));
    applyObjectTransform(group, object);
    return group;
  }

  if (type === "image3d" || type === "video3d" || type === "flowPipe") {
    group.add(buildUiOrMediaObject(object));
    const videoUrl = object.videoUrl || object.mediaUrl || "";
    if (type === "video3d" && videoUrl && typeof document !== "undefined") {
      const video = document.createElement("video");
      video.src = videoUrl;
      video.crossOrigin = "anonymous";
      video.loop = object.mediaLoop !== false;
      video.muted = object.mediaMuted !== false;
      video.autoplay = object.mediaAutoplay !== false;
      video.playsInline = true;
      video.addEventListener("loadeddata", () => {
        try {
          const tex = new THREE.VideoTexture(video);
          const mesh = group.children[0] as THREE.Mesh;
          if (mesh) {
            const mat = mesh.material as THREE.MeshBasicMaterial;
            mat.map = tex;
            mat.color.set("#ffffff");
            mat.needsUpdate = true;
          }
          video.play().catch(() => undefined);
        } catch {
          // 忽略视频纹理失败
        }
      });
      options.onVideoElement?.(video, object.id);
    }
    applyObjectTransform(group, object);
    return group;
  }

  if (type.startsWith("dt") || /effect|effect$/.test(typeLower)) {
    group.add(buildEffect(object, material));
    applyObjectTransform(group, object);
    return group;
  }

  if (type === "gltf" || object.isExternalModel) {
    const placeholder = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.4, 1.4), material);
    placeholder.position.y = 0.7;
    group.add(placeholder);
    const url = object.modelUrl || object.modelPath || "";
    if (url) {
      loadExternalModel(url, object.modelPath || object.modelUrl || "")
        .then((loaded) => {
          const model = loaded.group;
          model.traverse((child) => {
            const mesh = child as THREE.Mesh;
            if (mesh.isMesh) {
              mesh.castShadow = true;
              mesh.receiveShadow = true;
            }
          });
          const box = new THREE.Box3().setFromObject(model);
          const size = new THREE.Vector3();
          box.getSize(size);
          const center = new THREE.Vector3();
          box.getCenter(center);
          const maxDim = Math.max(size.x, size.y, size.z) || 1;
          const fit = 3 / maxDim;
          model.position.sub(center).multiplyScalar(fit);
          model.position.y += (size.y * fit) / 2;
          model.scale.multiplyScalar(fit);
          group.remove(placeholder);
          placeholder.geometry.dispose();
          (placeholder.material as THREE.Material).dispose();
          group.add(model);
          group.userData.gltfAnimations = loaded.animations;
          options.onGltfLoaded?.(loaded.animations, group);
        })
        .catch((error) => {
          options.onGltfError?.(error);
        });
    }
    applyObjectTransform(group, object);
    return group;
  }

  const primitive = buildPrimitiveExact(type, material);
  if (primitive) {
    group.add(primitive);
  } else {
    group.add(buildGenericModel(type, object, material));
  }
  applyObjectTransform(group, object);
  return group;
}

export function formatRuntimeText(object: any): string {
  const value = object.realTimeValue === undefined || object.realTimeValue === null || object.realTimeValue === "" ? (object.textContent || "") : String(object.realTimeValue);
  const template = String(object.dataFormat || "{value}");
  return template.replace(/\{value\}/g, value).replace(/\{name\}/g, object.name || "");
}

export function applyObjectAppearance(group: THREE.Object3D, object: Display3DObject) {
  const color = new THREE.Color(object.color || "#4a90d9");
  const emissive = new THREE.Color(object.emissive || "#000000");
  const opacity = Math.max(0, Math.min(1, Number(object.opacity ?? 1)));
  group.traverse((child) => {
    const mesh = child as THREE.Mesh;
    if (!mesh.isMesh) return;
    const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
    for (const mat of mats) {
      if (mat instanceof THREE.MeshStandardMaterial) {
        mat.color.copy(color);
        mat.emissive.copy(emissive);
        mat.metalness = Number(object.metalness ?? 0.6);
        mat.roughness = Number(object.roughness ?? 0.3);
        mat.wireframe = Boolean(object.wireframe);
        mat.transparent = opacity < 1;
        mat.opacity = opacity;
        mat.needsUpdate = true;
      }
    }
    mesh.castShadow = object.showShadow !== false;
  });
  const label = group.getObjectByName("__label3d") as THREE.Mesh | undefined;
  if (label) {
    const mat = label.material as THREE.MeshBasicMaterial;
    mat.opacity = Math.max(0, Math.min(1, Number(object.labelOpacity ?? 1)));
    if (object.labelFaceCamera) label.lookAt(label.parent ? label.parent.position : new THREE.Vector3());
  }
  if (object.labelFixedSize) {
    group.userData.labelFixedSize = true;
  }
}

export function disposeObject3D(root: THREE.Object3D) {
  root.traverse((child) => {
    const mesh = child as THREE.Mesh;
    if (mesh.geometry) mesh.geometry.dispose();
    if (mesh.material) {
      const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      for (const mat of mats) {
        const map = (mat as any)?.map;
        if (map && typeof map.dispose === "function") map.dispose();
        (mat as any)?.dispose?.();
      }
    }
  });
}

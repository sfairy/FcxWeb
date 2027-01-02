// Three.js 场景构建工具：2D/3D 编辑器与 3D 运行预览共用。
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import {
  normalize3DObject,
  sceneEnvironmentColors,
  type Display3DObject,
  type Display3DSceneSettings
} from "./displayScene";

export const TRANSFORM_MODES = ["translate", "rotate", "scale"] as const;
export type TransformMode = (typeof TRANSFORM_MODES)[number];

export function degToRad(value: number): number {
  return (Number(value) || 0) * (Math.PI / 180);
}

export function radToDeg(value: number): number {
  return ((Number(value) || 0) * 180) / Math.PI;
}

function createStandardMaterial(obj: Display3DObject): THREE.MeshStandardMaterial {
  const material = new THREE.MeshStandardMaterial({
    color: new THREE.Color(obj.color || "#4a90d9"),
    metalness: Number.isFinite(obj.metalness) ? obj.metalness : 0.25,
    roughness: Number.isFinite(obj.roughness) ? obj.roughness : 0.55,
    transparent: (obj.opacity ?? 1) < 1,
    opacity: obj.opacity ?? 1
  });
  return material;
}

function buildPrimitive(type: string, material: THREE.Material): THREE.Object3D | null {
  switch (type) {
    case "box":
      return new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), material);
    case "sphere":
      return new THREE.Mesh(new THREE.SphereGeometry(0.5, 32, 24), material);
    case "cylinder":
      return new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 1, 32), material);
    case "cone":
      return new THREE.Mesh(new THREE.ConeGeometry(0.5, 1, 32), material);
    case "torus":
      return new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.18, 16, 48), material);
    case "plane": {
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(4, 4), material);
      mesh.rotation.x = -Math.PI / 2;
      return mesh;
    }
    default:
      return null;
  }
}

function addMesh(parent: THREE.Object3D, geometry: THREE.BufferGeometry, material: THREE.Material, position?: [number, number, number], rotation?: [number, number, number]): THREE.Mesh {
  const mesh = new THREE.Mesh(geometry, material);
  if (position) mesh.position.set(position[0], position[1], position[2]);
  if (rotation) mesh.rotation.set(rotation[0], rotation[1], rotation[2]);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

function buildIndustrial(type: string, material: THREE.Material): THREE.Group | null {
  const group = new THREE.Group();
  // 统一以中心为参考，便于缩放和旋转。
  switch (type) {
    case "motor": {
      addMesh(group, new THREE.CylinderGeometry(0.38, 0.38, 1.1, 24), material, [0, 0.45, 0], [0, 0, Math.PI / 2]);
      addMesh(group, new THREE.BoxGeometry(0.25, 0.5, 0.5), material, [-0.75, 0.3, 0]);
      addMesh(group, new THREE.BoxGeometry(1.3, 0.16, 0.8), material, [0, 0.08, 0]);
      addMesh(group, new THREE.CylinderGeometry(0.08, 0.08, 0.5, 16), material, [0.7, 0.45, 0], [0, 0, Math.PI / 2]);
      break;
    }
    case "pump": {
      addMesh(group, new THREE.BoxGeometry(1.55, 0.18, 0.9), material, [0, 0.09, 0]);
      addMesh(group, new THREE.CylinderGeometry(0.42, 0.42, 0.55, 24), material, [-0.1, 0.55, 0], [0, 0, Math.PI / 2]);
      addMesh(group, new THREE.CylinderGeometry(0.2, 0.2, 0.5, 20), material, [-0.1, 0.85, 0]);
      addMesh(group, new THREE.BoxGeometry(0.55, 0.4, 0.45), material, [-0.65, 0.45, 0]);
      addMesh(group, new THREE.CylinderGeometry(0.12, 0.12, 0.4, 16), material, [0.45, 0.55, 0], [0, 0, Math.PI / 2]);
      break;
    }
    case "tank": {
      addMesh(group, new THREE.CylinderGeometry(0.75, 0.75, 1.9, 28), material, [0, 0.95, 0]);
      addMesh(group, new THREE.ConeGeometry(0.78, 0.35, 28), material, [0, 2.05, 0]);
      addMesh(group, new THREE.CylinderGeometry(0.08, 0.08, 0.45, 12), material, [0.35, 2.25, 0]);
      addMesh(group, new THREE.BoxGeometry(0.16, 0.2, 0.16), material, [-0.45, 0.1, 0]);
      addMesh(group, new THREE.BoxGeometry(0.16, 0.2, 0.16), material, [0.45, 0.1, 0]);
      break;
    }
    case "pipe": {
      addMesh(group, new THREE.CylinderGeometry(0.16, 0.16, 2.4, 24), material, [0, 0.4, 0], [0, 0, Math.PI / 2]);
      addMesh(group, new THREE.CylinderGeometry(0.24, 0.24, 0.1, 24), material, [-1.1, 0.4, 0], [0, 0, Math.PI / 2]);
      addMesh(group, new THREE.CylinderGeometry(0.24, 0.24, 0.1, 24), material, [1.1, 0.4, 0], [0, 0, Math.PI / 2]);
      addMesh(group, new THREE.BoxGeometry(0.12, 0.35, 0.5), material, [-0.75, 0.1, 0]);
      addMesh(group, new THREE.BoxGeometry(0.12, 0.35, 0.5), material, [0.75, 0.1, 0]);
      break;
    }
    case "valve": {
      addMesh(group, new THREE.CylinderGeometry(0.14, 0.14, 1.3, 20), material, [0, 0.4, 0], [0, 0, Math.PI / 2]);
      addMesh(group, new THREE.ConeGeometry(0.4, 0.5, 20), material, [-0.25, 0.4, 0], [0, 0, -Math.PI / 2]);
      addMesh(group, new THREE.ConeGeometry(0.4, 0.5, 20), material, [0.25, 0.4, 0], [0, 0, Math.PI / 2]);
      addMesh(group, new THREE.CylinderGeometry(0.07, 0.07, 0.6, 12), material, [0, 0.9, 0]);
      addMesh(group, new THREE.TorusGeometry(0.28, 0.05, 10, 24), material, [0, 1.22, 0], [Math.PI / 2, 0, 0]);
      break;
    }
    case "fan":
    case "hvac": {
      addMesh(group, new THREE.CylinderGeometry(0.55, 0.55, 0.7, 24), material, [0, 0.55, 0], [Math.PI / 2, 0, 0]);
      addMesh(group, new THREE.CylinderGeometry(0.16, 0.16, 0.85, 16), material, [0, 0.55, 0], [Math.PI / 2, 0, 0]);
      for (let i = 0; i < 4; i += 1) {
        const blade = addMesh(group, new THREE.BoxGeometry(0.72, 0.16, 0.06), material, [0, 0.55, 0.25]);
        blade.rotation.z = (Math.PI / 2) * i;
      }
      addMesh(group, new THREE.BoxGeometry(1.3, 0.16, 0.9), material, [0, 0.08, 0]);
      break;
    }
    case "mixer": {
      addMesh(group, new THREE.CylinderGeometry(0.72, 0.72, 1.6, 26), material, [0, 0.9, 0]);
      addMesh(group, new THREE.ConeGeometry(0.75, 0.3, 26), material, [0, 1.85, 0]);
      addMesh(group, new THREE.CylinderGeometry(0.08, 0.08, 1.9, 12), material, [0, 1.05, 0]);
      addMesh(group, new THREE.BoxGeometry(1.05, 0.08, 0.18), material, [0, 0.35, 0]);
      addMesh(group, new THREE.BoxGeometry(0.18, 0.08, 1.05), material, [0, 0.55, 0]);
      addMesh(group, new THREE.BoxGeometry(0.6, 0.35, 0.6), material, [0, 2.15, 0]);
      break;
    }
    case "building": {
      addMesh(group, new THREE.BoxGeometry(2.2, 2.6, 2.2), material, [0, 1.3, 0]);
      addMesh(group, new THREE.BoxGeometry(2.35, 0.18, 2.35), material, [0, 2.7, 0]);
      addMesh(group, new THREE.BoxGeometry(0.7, 0.9, 0.1), material, [0, 0.45, 1.12]);
      break;
    }
    case "boiler": {
      addMesh(group, new THREE.CylinderGeometry(0.68, 0.68, 1.8, 26), material, [0, 1.05, 0]);
      addMesh(group, new THREE.SphereGeometry(0.68, 24, 16), material, [0, 1.95, 0]);
      addMesh(group, new THREE.BoxGeometry(1.5, 0.15, 1.2), material, [0, 0.08, 0]);
      addMesh(group, new THREE.CylinderGeometry(0.14, 0.14, 0.9, 16), material, [0.5, 2.4, 0]);
      break;
    }
    case "coolingTower": {
      addMesh(group, new THREE.CylinderGeometry(0.85, 1.0, 1.5, 28), material, [0, 0.75, 0]);
      addMesh(group, new THREE.CylinderGeometry(0.95, 0.7, 0.45, 28), material, [0, 1.75, 0]);
      addMesh(group, new THREE.TorusGeometry(0.62, 0.08, 10, 28), material, [0, 2.05, 0], [Math.PI / 2, 0, 0]);
      break;
    }
    case "compressor": {
      addMesh(group, new THREE.BoxGeometry(1.3, 0.85, 0.95), material, [0, 0.5, 0]);
      addMesh(group, new THREE.CylinderGeometry(0.3, 0.3, 0.35, 22), material, [0, 1.08, 0]);
      addMesh(group, new THREE.CylinderGeometry(0.1, 0.1, 0.5, 16), material, [0.55, 0.8, 0], [0, 0, Math.PI / 2]);
      addMesh(group, new THREE.BoxGeometry(1.5, 0.14, 1.15), material, [0, 0.07, 0]);
      break;
    }
    case "conveyor": {
      addMesh(group, new THREE.BoxGeometry(2.6, 0.18, 0.8), material, [0, 0.55, 0]);
      addMesh(group, new THREE.CylinderGeometry(0.16, 0.16, 0.85, 18), material, [-1.25, 0.55, 0], [Math.PI / 2, 0, 0]);
      addMesh(group, new THREE.CylinderGeometry(0.16, 0.16, 0.85, 18), material, [1.25, 0.55, 0], [Math.PI / 2, 0, 0]);
      addMesh(group, new THREE.BoxGeometry(0.12, 0.55, 0.12), material, [-0.9, 0.28, 0.3]);
      addMesh(group, new THREE.BoxGeometry(0.12, 0.55, 0.12), material, [0.9, 0.28, 0.3]);
      addMesh(group, new THREE.BoxGeometry(0.12, 0.55, 0.12), material, [-0.9, 0.28, -0.3]);
      addMesh(group, new THREE.BoxGeometry(0.12, 0.55, 0.12), material, [0.9, 0.28, -0.3]);
      break;
    }
    case "sensor": {
      addMesh(group, new THREE.CylinderGeometry(0.06, 0.06, 0.8, 14), material, [0, 0.4, 0]);
      addMesh(group, new THREE.SphereGeometry(0.22, 22, 16), material, [0, 0.92, 0]);
      addMesh(group, new THREE.BoxGeometry(0.3, 0.08, 0.3), material, [0, 0.04, 0]);
      break;
    }
    default:
      return null;
  }
  return group;
}

function disposeMaterial(material: THREE.Material | THREE.Material[]) {
  const list = Array.isArray(material) ? material : [material];
  for (const item of list) {
    const record = item as THREE.MeshStandardMaterial;
    record.map?.dispose?.();
    item.dispose();
  }
}

export function disposeObject3D(object: THREE.Object3D) {
  object.traverse((child) => {
    const mesh = child as THREE.Mesh;
    if (mesh.geometry) mesh.geometry.dispose();
    if (mesh.material) disposeMaterial(mesh.material);
  });
}

function createPlaceholder(material: THREE.Material): THREE.Mesh {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), material);
  mesh.position.y = 0.5;
  mesh.userData.isPlaceholder = true;
  return mesh;
}

export function applyObjectTransform(group: THREE.Object3D, object: Display3DObject) {
  group.position.set(Number(object.x) || 0, Number(object.y) || 0, Number(object.z) || 0);
  group.rotation.set(degToRad(object.rx), degToRad(object.ry), degToRad(object.rz));
  group.scale.set(Number(object.sx) || 1, Number(object.sy) || 1, Number(object.sz) || 1);
  group.visible = object.visible !== false;
  group.name = object.name || object.id;
}

export function applyObjectAppearance(group: THREE.Object3D, object: Display3DObject) {
  const isExternal = Boolean(object.isExternalModel) || object.type === "gltf";
  group.visible = object.visible !== false;
  group.traverse((child) => {
    const mesh = child as THREE.Mesh;
    const material = mesh.material as THREE.MeshStandardMaterial | undefined;
    if (!material || !("color" in material)) return;
    const allowColor = !isExternal || object.materialOverridden;
    if (allowColor && material.color) {
      material.color.set(object.color || "#4a90d9");
    }
    if (!isExternal || object.materialOverridden) {
      material.metalness = Number.isFinite(object.metalness) ? object.metalness : 0.25;
      material.roughness = Number.isFinite(object.roughness) ? object.roughness : 0.55;
    }
    material.transparent = (object.opacity ?? 1) < 1;
    material.opacity = object.opacity ?? 1;
    material.needsUpdate = true;
  });
}

export interface CreateObjectOptions {
  onGltfLoaded?: (group: THREE.Group) => void;
  onGltfError?: (error: unknown) => void;
}

export function createObjectGroup(object: Display3DObject, options: CreateObjectOptions = {}): THREE.Group {
  const group = new THREE.Group();
  group.userData.objectId = object.id;
  group.userData.objectType = object.type;
  group.userData.modelName = object.modelName || "";
  const material = createStandardMaterial(object);
  const type = object.type;
  const isExternal = Boolean(object.isExternalModel) || type === "gltf" || Boolean(object.modelUrl || object.modelPath);

  if (isExternal) {
    const placeholder = createPlaceholder(material);
    group.add(placeholder);
    const url = object.modelUrl || object.modelPath || "";
    if (url) {
      const loader = new GLTFLoader();
      loader.load(
        url,
        (gltf) => {
          const model = gltf.scene;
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
          const maxDim = Math.max(size.x, size.y, size.z);
          model.position.sub(center);
          if (maxDim > 1e-5) {
            const fitScale = 2 / maxDim;
            model.scale.multiplyScalar(fitScale);
            model.position.multiplyScalar(fitScale);
          }
          group.remove(placeholder);
          placeholder.geometry.dispose();
          disposeMaterial(placeholder.material as THREE.Material);
          group.add(model);
          applyObjectTransform(group, object);
          applyObjectAppearance(group, object);
          options.onGltfLoaded?.(group);
        },
        undefined,
        (error) => {
          options.onGltfError?.(error);
        }
      );
    }
  } else {
    const primitive = buildPrimitive(type, material);
    if (primitive) {
      const mesh = primitive as THREE.Mesh;
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      group.add(primitive);
    } else {
      const industrial = buildIndustrial(type, material);
      if (industrial) {
        group.add(industrial);
      } else {
        const fallback = createPlaceholder(material);
        group.add(fallback);
      }
    }
  }

  applyObjectTransform(group, object);
  applyObjectAppearance(group, object);
  return group;
}

export function normalizeObjectListForSave(objects: Display3DObject[]): Display3DObject[] {
  return objects.map((object, index) => normalize3DObject(object, index));
}

export interface SceneBackgroundResult {
  texture: THREE.Texture | null;
}

export function createSceneBackground(settings: Display3DSceneSettings): SceneBackgroundResult {
  const isGradient = settings.backgroundMode !== "solid" && settings.backgroundColor !== settings.backgroundColor2;
  if (!isGradient) {
    return { texture: null };
  }
  if (typeof document === "undefined") return { texture: null };
  const canvas = document.createElement("canvas");
  canvas.width = 8;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (!ctx) return { texture: null };
  const gradient = ctx.createLinearGradient(0, 0, 0, 256);
  gradient.addColorStop(0, settings.backgroundColor || "#0b1a2b");
  gradient.addColorStop(1, settings.backgroundColor2 || settings.backgroundColor || "#162a44");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 8, 256);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return { texture };
}

export interface SceneEnvironmentGroup {
  group: THREE.Group;
  grid: THREE.GridHelper | null;
  ground: THREE.Mesh | null;
}

const groundColors: Record<string, string> = {
  slate: "#243447",
  sand: "#8a7a5c",
  oceanDark: "#0f2638",
  grass: "#2f4a32"
};

export function createSceneEnvironment(settings: Display3DSceneSettings): SceneEnvironmentGroup {
  const group = new THREE.Group();
  group.name = "__environment";
  let grid: THREE.GridHelper | null = null;
  let ground: THREE.Mesh | null = null;

  if (settings.groundEnabled) {
    const groundColor = groundColors[settings.groundStyle] || "#243447";
    const groundMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color(groundColor),
      roughness: 0.9,
      metalness: 0.05
    });
    ground = new THREE.Mesh(new THREE.PlaneGeometry(Math.max(80, settings.size * 1.6), Math.max(80, settings.size * 1.6)), groundMaterial);
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.02;
    ground.receiveShadow = true;
    group.add(ground);
  }

  const size = Math.max(10, Number(settings.size) || 260);
  const divisions = Math.max(2, Math.min(240, Math.round(Number(settings.divisions) || 100)));
  grid = new THREE.GridHelper(size, divisions, new THREE.Color(settings.colorCenterLine || "#74d9ef"), new THREE.Color(settings.colorGrid || "#4f7e89"));
  grid.position.y = 0.005;
  const gridMaterial = grid.material as THREE.Material | THREE.Material[];
  const gridList = Array.isArray(gridMaterial) ? gridMaterial : [gridMaterial];
  for (const item of gridList) {
    item.transparent = true;
    item.opacity = 0.75;
  }
  group.add(grid);
  return { group, grid, ground };
}

export function disposeEnvironment(environment: SceneEnvironmentGroup | null) {
  if (!environment) return;
  environment.group.traverse((child) => {
    const mesh = child as THREE.Mesh;
    if (mesh.geometry) mesh.geometry.dispose();
    if (mesh.material) disposeMaterial(mesh.material);
  });
}

export interface SceneLightRig {
  group: THREE.Group;
  ambient: THREE.AmbientLight;
  hemisphere: THREE.HemisphereLight;
  directional: THREE.DirectionalLight;
}

export function createSceneLightRig(settings: Display3DSceneSettings): SceneLightRig {
  const group = new THREE.Group();
  group.name = "__lights";
  const light = settings.lightSettings;
  const ambient = new THREE.AmbientLight(new THREE.Color(light.ambientColor || "#ffffff"), Number(light.ambientIntensity) || 1);
  const hemisphere = new THREE.HemisphereLight(
    new THREE.Color(light.ambientColor || "#ffffff"),
    new THREE.Color(settings.backgroundColor2 || settings.backgroundColor || "#223344"),
    Number(light.envIntensity) || 1
  );
  const directional = new THREE.DirectionalLight(new THREE.Color(light.directionalColor || "#ffffff"), Number(light.directionalIntensity) || 0.9);
  directional.position.set(28, 46, 24);
  directional.castShadow = true;
  directional.shadow.mapSize.set(1024, 1024);
  directional.shadow.camera.near = 1;
  directional.shadow.camera.far = 260;
  directional.shadow.camera.left = -80;
  directional.shadow.camera.right = 80;
  directional.shadow.camera.top = 80;
  directional.shadow.camera.bottom = -80;
  group.add(ambient);
  group.add(hemisphere);
  group.add(directional);
  return { group, ambient, hemisphere, directional };
}

export function updateSceneLightRig(rig: SceneLightRig, settings: Display3DSceneSettings) {
  const light = settings.lightSettings;
  rig.ambient.color.set(light.ambientColor || "#ffffff");
  rig.ambient.intensity = Number(light.ambientIntensity) || 0;
  rig.hemisphere.color.set(light.ambientColor || "#ffffff");
  rig.hemisphere.groundColor.set(settings.backgroundColor2 || settings.backgroundColor || "#223344");
  rig.hemisphere.intensity = Number(light.envIntensity) || 0;
  rig.directional.color.set(light.directionalColor || "#ffffff");
  rig.directional.intensity = Number(light.directionalIntensity) || 0;
}

export function applyEnvironmentPreset(settings: Display3DSceneSettings, preset: string) {
  const colors = sceneEnvironmentColors(preset);
  settings.backgroundColor = colors.backgroundColor;
  settings.backgroundColor2 = colors.backgroundColor2;
  settings.environmentPreset = preset;
}

export function fitCameraToObjects(camera: THREE.PerspectiveCamera, controlsTarget: THREE.Vector3, root: THREE.Object3D, onlySelected?: THREE.Object3D | null) {
  const targetObject = onlySelected || root;
  const box = new THREE.Box3();
  if (onlySelected) {
    box.setFromObject(onlySelected);
  } else {
    for (const child of root.children) {
      const childBox = new THREE.Box3().setFromObject(child);
      if (!childBox.isEmpty()) box.union(childBox);
    }
  }
  if (box.isEmpty()) {
    controlsTarget.set(0, 0, 0);
    camera.position.set(34, 16, 42);
    camera.lookAt(controlsTarget);
    return;
  }
  const center = new THREE.Vector3();
  const size = new THREE.Vector3();
  box.getCenter(center);
  box.getSize(size);
  const maxDim = Math.max(size.x, size.y, size.z, 2);
  const distance = maxDim * 1.8;
  const direction = new THREE.Vector3(1, 0.55, 1).normalize();
  controlsTarget.copy(center);
  camera.position.copy(center).addScaledVector(direction, distance);
  camera.near = Math.max(0.1, distance / 1000);
  camera.far = Math.max(2000, distance * 20);
  camera.updateProjectionMatrix();
  camera.lookAt(center);
}

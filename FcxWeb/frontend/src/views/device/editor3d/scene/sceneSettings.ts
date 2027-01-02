// 3D 场景设置、预设与背景/环境/灯光应用（编辑器与预览共用）
import * as THREE from "three";
import type { Display3DSceneSettings } from "@/views/device/editor/shared/legacyTypes";

export const ENVIRONMENT_PRESETS: Array<{ value: string; label: string; colors: [string, string] }> = [
  { value: "sky", label: "晴空", colors: ["#e3eeee", "#c7d2ce"] },
  { value: "sunset", label: "黄昏", colors: ["#ffb56b", "#6b3f69"] },
  { value: "ocean", label: "海洋", colors: ["#0a3d62", "#1e6f9f"] },
  { value: "forest", label: "森林", colors: ["#1d3b2a", "#3a6b45"] },
  { value: "twilight", label: "暮光", colors: ["#1a1e3a", "#3c2a5c"] },
  { value: "night", label: "深夜", colors: ["#080e1a", "#1a2a3a"] }
];

export const SKYBOX_PRESETS = [
  { value: "blueSky", label: "蓝天", path: "/static/ism3d/skyboxes/blue-sky.jpg" },
  { value: "sunsetGlow", label: "晚霞", path: "/static/ism3d/skyboxes/sunset-glow.jpg" },
  { value: "deepNight", label: "深夜", path: "/static/ism3d/skyboxes/deep-night.jpg" },
  { value: "customImage", label: "自定义图片", path: "" },
  { value: "customHdri", label: "自定义 HDRI", path: "" }
];

export const GROUND_STYLES = [
  { value: "slate", label: "石板", color: "#243447" },
  { value: "sand", label: "沙地", color: "#b9a57c" },
  { value: "oceanDark", label: "深海", color: "#0b2b3c" },
  { value: "tunnelSection", label: "隧道剖面", color: "#384652" },
  { value: "geologySection", label: "地质剖面", color: "#5b4a37" }
];

export const LIGHTING_PRESETS = [
  { value: "day", label: "白天" },
  { value: "evening", label: "傍晚" },
  { value: "night", label: "夜晚" },
  { value: "studio", label: "工作室" },
  { value: "industrial", label: "工业" }
];

export const FLOOR_REFLECTIONS = [
  { value: "none", label: "无" },
  { value: "matte", label: "哑光" },
  { value: "low", label: "低" },
  { value: "medium", label: "中" },
  { value: "strong", label: "强" },
  { value: "soft", label: "柔和" }
];

export const ENVIRONMENT_PRESET_OPTIONS = [
  { value: "sky", label: "天空" },
  { value: "sunset", label: "日落" },
  { value: "ocean", label: "海洋" },
  { value: "forest", label: "森林" },
  { value: "twilight", label: "暮色" },
  { value: "night", label: "夜晚" },
  { value: "studio", label: "影棚" },
  { value: "clearSky", label: "晴空" }
];

export function environmentColors(preset: string): { backgroundColor: string; backgroundColor2: string } {
  const found = ENVIRONMENT_PRESETS.find((p) => p.value === preset);
  const colors = found ? found.colors : (["#e3eeee", "#c7d2ce"] as [string, string]);
  return { backgroundColor: colors[0], backgroundColor2: colors[1] };
}

export function applyEnvironmentPreset(settings: Display3DSceneSettings, preset: string) {
  settings.environmentPreset = preset;
  const colors = environmentColors(preset);
  settings.backgroundColor = colors.backgroundColor;
  settings.backgroundColor2 = colors.backgroundColor2;
  if (preset === "night") {
    settings.lightingPreset = "night";
    settings.lightSettings.ambientColor = "#b0d8e8";
    settings.lightSettings.ambientIntensity = 1;
    settings.lightSettings.directionalColor = "#9fb9d6";
    settings.lightSettings.directionalIntensity = 1.2;
    settings.lightSettings.envIntensity = 1.4;
  } else if (preset === "sunset") {
    settings.lightingPreset = "evening";
    settings.lightSettings.directionalColor = "#ffd2a1";
  } else if (preset === "day" || preset === "sky") {
    settings.lightingPreset = "day";
    settings.lightSettings.ambientColor = "#ffffff";
    settings.lightSettings.directionalColor = "#ffffff";
    settings.lightSettings.directionalIntensity = 1;
  }
}

export interface SceneBackgroundHandle {
  texture: THREE.Texture | null;
  dispose: () => void;
}

export function applySceneBackground(scene: THREE.Scene, settings: Display3DSceneSettings): SceneBackgroundHandle {
  let texture: THREE.Texture | null = null;
  const mode = settings.backgroundMode || "gradient";
  if (mode === "solid") {
    scene.background = new THREE.Color(settings.backgroundColor || "#080e1a");
  } else if (mode === "image" && settings.backgroundImage) {
    texture = new THREE.TextureLoader().load(settings.backgroundImage);
    texture.colorSpace = THREE.SRGBColorSpace;
    scene.background = texture;
  } else {
    const canvas = document.createElement("canvas");
    canvas.width = 8;
    canvas.height = 256;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      const grad = ctx.createLinearGradient(0, 0, 0, 256);
      grad.addColorStop(0, settings.backgroundColor || "#080e1a");
      grad.addColorStop(1, settings.backgroundColor2 || settings.backgroundColor || "#1a2a3a");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 8, 256);
      texture = new THREE.CanvasTexture(canvas);
      texture.colorSpace = THREE.SRGBColorSpace;
      scene.background = texture;
    } else {
      scene.background = new THREE.Color(settings.backgroundColor || "#080e1a");
    }
  }
  return {
    texture,
    dispose: () => {
      if (texture) texture.dispose();
    }
  };
}

export interface EnvironmentHandle {
  group: THREE.Group;
  grid: THREE.GridHelper | null;
  ground: THREE.Mesh | null;
  section: THREE.Group | null;
  dispose: () => void;
}

export function buildSceneEnvironment(settings: Display3DSceneSettings): EnvironmentHandle {
  const group = new THREE.Group();
  group.name = "__environment3d";
  let grid: THREE.GridHelper | null = null;
  let ground: THREE.Mesh | null = null;
  let section: THREE.Group | null = null;

  if (settings.showGrid !== false) {
    const gridSize = Number(settings.size) || 260;
    const divisions = Math.max(2, Number(settings.divisions) || 100);
    grid = new THREE.GridHelper(gridSize, divisions, new THREE.Color(settings.colorCenterLine || "#74d9ef"), new THREE.Color(settings.colorGrid || "#4f7e89"));
    grid.position.y = 0.01;
    group.add(grid);
  }

  if (settings.groundEnabled) {
    const style = GROUND_STYLES.find((g) => g.value === settings.groundStyle) || GROUND_STYLES[0];
    const groundColor = style.color;
    const mat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(groundColor),
      roughness: settings.floorReflection && settings.floorReflection !== "none" ? 0.35 : 0.85,
      metalness: settings.floorReflection && settings.floorReflection !== "none" ? 0.35 : 0.05
    });
    if (settings.groundStyle === "tunnelSection") {
      const length = Number(settings.sectionLength) || 220;
      const radius = Number(settings.tunnelRadius) || 18;
      const tunnel = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, length, 32, 1, true, 0, Math.PI), mat);
      tunnel.rotation.z = Math.PI / 2;
      tunnel.position.set(0, radius * 0.2, 0);
      tunnel.material.side = THREE.BackSide;
      section = new THREE.Group();
      section.add(tunnel);
      group.add(section);
    } else if (settings.groundStyle === "geologySection") {
      const length = Number(settings.sectionLength) || 220;
      const width = Number(settings.sectionWidth) || 36;
      const height = Number(settings.sectionHeight) || 18;
      const slice = new THREE.Mesh(new THREE.BoxGeometry(length, height, width), mat);
      slice.position.set(0, -height / 2, 0);
      section = new THREE.Group();
      section.add(slice);
      group.add(section);
    } else {
      const size = Math.max(Number(settings.size) || 260, 60);
      ground = new THREE.Mesh(new THREE.PlaneGeometry(size, size), mat);
      ground.rotation.x = -Math.PI / 2;
      ground.receiveShadow = true;
      group.add(ground);
    }
  }

  return {
    group,
    grid,
    ground,
    section,
    dispose: () => {
      group.traverse((child) => {
        const mesh = child as THREE.Mesh;
        if (mesh.isMesh) {
          mesh.geometry?.dispose();
          const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
          mats.forEach((m: any) => m?.dispose?.());
        }
      });
    }
  };
}

export interface LightRig3D {
  group: THREE.Group;
  ambient: THREE.AmbientLight;
  hemisphere: THREE.HemisphereLight;
  directional: THREE.DirectionalLight;
  update: (settings: Display3DSceneSettings) => void;
  setSunPosition: (x: number, y: number, z: number) => void;
}

export function buildLightRig(settings: Display3DSceneSettings): LightRig3D {
  const group = new THREE.Group();
  group.name = "__lights3d";
  const light = settings.lightSettings || ({} as any);
  const ambient = new THREE.AmbientLight(new THREE.Color(light.ambientColor || "#ffffff"), Number(light.ambientIntensity ?? 1));
  const hemisphere = new THREE.HemisphereLight(
    new THREE.Color(light.ambientColor || "#ffffff"),
    new THREE.Color(settings.backgroundColor2 || "#223344"),
    Number(light.envIntensity ?? 1)
  );
  const directional = new THREE.DirectionalLight(new THREE.Color(light.directionalColor || "#ffffff"), Number(light.directionalIntensity ?? 0.9));
  directional.position.set(30, 48, 26);
  directional.castShadow = true;
  directional.shadow.mapSize.set(1024, 1024);
  directional.shadow.camera.near = 0.5;
  directional.shadow.camera.far = 400;
  directional.shadow.camera.left = -100;
  directional.shadow.camera.right = 100;
  directional.shadow.camera.top = 100;
  directional.shadow.camera.bottom = -100;
  group.add(ambient, hemisphere, directional);

  const update = (next: Display3DSceneSettings) => {
    const l = next.lightSettings || ({} as any);
    ambient.color.set(l.ambientColor || "#ffffff");
    ambient.intensity = Number(l.ambientIntensity ?? 1);
    hemisphere.color.set(l.ambientColor || "#ffffff");
    hemisphere.groundColor.set(next.backgroundColor2 || "#223344");
    hemisphere.intensity = Number(l.envIntensity ?? 1);
    directional.color.set(l.directionalColor || "#ffffff");
    directional.intensity = Number(l.directionalIntensity ?? 0.9);
  };
  update(settings);

  return {
    group,
    ambient,
    hemisphere,
    directional,
    update,
    setSunPosition: (x: number, y: number, z: number) => {
      directional.position.set(x, y, z);
    }
  };
}

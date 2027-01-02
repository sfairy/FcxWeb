// 材质库与材质预设（编辑器与预览共用）
import type { AnyRec } from "@/views/device/editor/shared/legacyTypes";
import { MATERIAL_PRESETS } from "@/views/device/editor/shared/componentRegistry";
import { deepClone } from "@/views/device/editor/shared/displayPayload";

export const MATERIAL_TEXTURE_CATEGORIES: Array<{ key: string; label: string }> = [
  { key: "Brick", label: "砖墙 Brick" },
  { key: "Paving", label: "铺装 Paving" },
  { key: "Concrete", label: "混凝土 Concrete" },
  { key: "Wood", label: "木材 Wood" },
  { key: "Metal", label: "金属 Metal" }
];

export interface MaterialPresetItem {
  id: string;
  label: string;
  color: string;
  opacity?: number;
  metalness?: number;
  roughness?: number;
  emissive?: string;
}

const PRESET_LABELS: Record<string, string> = {
  steel: "不锈钢",
  glass: "玻璃",
  warning: "警示橙",
  rubber: "橡胶",
  emissive: "自发光"
};

export function listMaterialPresets(): MaterialPresetItem[] {
  return MATERIAL_PRESETS.map((p: AnyRec) => ({
    id: String(p.id),
    label: PRESET_LABELS[String(p.id)] || String(p.id),
    color: p.color || "#9aa4ad",
    opacity: p.opacity,
    metalness: p.metalness,
    roughness: p.roughness,
    emissive: p.emissive
  }));
}

export function materialFieldKeys(): string[] {
  return [
    "color",
    "opacity",
    "metalness",
    "roughness",
    "emissive",
    "wireframe",
    "showShadow",
    "textureData",
    "normalMapData",
    "roughnessMapData",
    "aoMapData",
    "displacementMapData",
    "metalnessMapData"
  ];
}

export function applyMaterialPreset(object: AnyRec, presetId: string): AnyRec {
  const preset = MATERIAL_PRESETS.find((p: AnyRec) => p.id === presetId);
  if (!preset) return object;
  object.color = preset.color ?? object.color;
  object.opacity = preset.opacity ?? 1;
  object.metalness = preset.metalness ?? 0.6;
  object.roughness = preset.roughness ?? 0.3;
  object.emissive = preset.emissive ?? "#000000";
  object.materialPresetId = presetId;
  object.materialOverridden = true;
  return object;
}

export function restoreOriginalMaterial(object: AnyRec, originalColor?: string): AnyRec {
  object.materialOverridden = false;
  object.materialPresetId = "";
  object.textureData = "";
  object.normalMapData = "";
  object.roughnessMapData = "";
  object.aoMapData = "";
  object.displacementMapData = "";
  object.metalnessMapData = "";
  if (originalColor) object.color = originalColor;
  return object;
}

export function saveObjectMaterialSnapshot(object: AnyRec): AnyRec {
  const snapshot: AnyRec = {};
  for (const key of materialFieldKeys()) snapshot[key] = deepClone(object[key]);
  return snapshot;
}

export async function listAmbientCgTextures(category: string): Promise<Array<{ id: string; name: string; url: string }>> {
  // 演示站资源目录为静态贴图集合，本地不存在时保持空列表降级
  try {
    const res = await fetch(`/static/materials/ambientcg/${category}/index.json`, { cache: "no-store" });
    if (!res.ok) return [];
    const data = await res.json();
    const list = Array.isArray(data) ? data : Array.isArray(data.items) ? data.items : [];
    return list.map((item: any) => ({
      id: String(item.id || item.name || ""),
      name: String(item.name || item.id || ""),
      url: String(item.url || `/static/materials/ambientcg/${category}/${item.file || ""}`)
    }));
  } catch {
    return [];
  }
}

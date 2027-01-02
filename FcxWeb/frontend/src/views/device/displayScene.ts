// 2D 组态应用与 3D 数字孪生场景的数据结构、默认值与归一化工具。
// 2D 场景：layer = 画布属性，components = { cells: Display2DCell[] }
// 3D 场景：layer = { backColor }，components = { objects: Display3DObject[], sceneSettings }
import type { DynamicValue } from "@/types/dynamic";

export interface Display2DLayer {
  width: number;
  height: number;
  backColor: string;
  backImage: string;
  autoFit: boolean;
  [key: string]: DynamicValue;
}

export interface Display2DCell {
  id: string;
  shape: string;
  type: string;
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  text: string;
  fontSize: number;
  color: string;
  bgColor: string;
  borderColor: string;
  borderWidth: number;
  borderRadius: number;
  opacity: number;
  dataBinding: string;
  unit: string;
  decimals: number;
  imageUrl: string;
  visible: boolean;
  zIndex: number;
  [key: string]: DynamicValue;
}

export interface Display2DPage {
  id: string;
  name: string;
  isHome: boolean;
  isLogin: boolean;
  sortOrder: number;
  layer: Display2DLayer;
  cells: Display2DCell[];
  [key: string]: DynamicValue;
}

export interface Display3DObject {
  id: string;
  type: string;
  name: string;
  x: number;
  y: number;
  z: number;
  rx: number;
  ry: number;
  rz: number;
  sx: number;
  sy: number;
  sz: number;
  color: string;
  visible: boolean;
  modelPath: string;
  modelUrl: string;
  modelName: string;
  isExternalModel: boolean;
  materialOverridden: boolean;
  metalness: number;
  roughness: number;
  opacity: number;
  dataBinding: string;
  [key: string]: DynamicValue;
}

export interface Display3DLightSettings {
  envIntensity: number;
  ambientColor: string;
  ambientIntensity: number;
  directionalColor: string;
  directionalIntensity: number;
  [key: string]: DynamicValue;
}

export interface Display3DSceneSettings {
  size: number;
  divisions: number;
  colorCenterLine: string;
  colorGrid: string;
  backgroundColor: string;
  backgroundColor2: string;
  backgroundMode: string;
  backgroundImage: string;
  sceneEnvironmentPreset: string;
  environmentPreset: string;
  skyboxEnabled: boolean;
  skyboxPreset: string;
  skyboxImage: string;
  groundEnabled: boolean;
  groundStyle: string;
  lightingPreset: string;
  floorReflection: string;
  enhanceDepth: boolean;
  modelOptimize: boolean;
  lightSettings: Display3DLightSettings;
  [key: string]: DynamicValue;
}

export interface Display3DPage {
  id: string;
  name: string;
  isHome: boolean;
  isLogin: boolean;
  sortOrder: number;
  layer: DynamicValue;
  objects: Display3DObject[];
  settings: Display3DSceneSettings;
  [key: string]: DynamicValue;
}

export function makeId(prefix = "id"): string {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

export function deepClone<T>(value: T): T {
  try {
    return JSON.parse(JSON.stringify(value)) as T;
  } catch {
    return value;
  }
}

export function parseMaybeJson(value: DynamicValue, fallback: DynamicValue = null): DynamicValue {
  if (value == null || value === "") return fallback;
  if (typeof value === "string") {
    const text = value.trim();
    if (!text) return fallback;
    try {
      return JSON.parse(text);
    } catch {
      return fallback;
    }
  }
  return value;
}

function pick(obj: DynamicValue, keys: string[], fallback: DynamicValue = undefined): DynamicValue {
  if (!obj || typeof obj !== "object") return fallback;
  for (const key of keys) {
    if (obj[key] !== undefined && obj[key] !== null && obj[key] !== "") return obj[key];
  }
  return fallback;
}

function toText(value: DynamicValue, fallback = ""): string {
  if (value == null) return fallback;
  if (typeof value === "string") return value;
  if (typeof value === "number" || typeof value === "boolean") return String(value);
  return fallback;
}

function toNumber(value: DynamicValue, fallback: number): number {
  const num = typeof value === "number" ? value : Number(value);
  return Number.isFinite(num) ? num : fallback;
}

function toBool(value: DynamicValue, fallback: boolean): boolean {
  if (value === undefined || value === null || value === "") return fallback;
  if (typeof value === "boolean") return value;
  if (typeof value === "number") return value !== 0;
  const text = String(value).trim().toLowerCase();
  if (["1", "true", "yes", "on"].includes(text)) return true;
  if (["0", "false", "no", "off"].includes(text)) return false;
  return fallback;
}

function normalizeColor(value: DynamicValue, fallback: string): string {
  const text = toText(value).trim();
  if (!text) return fallback;
  if (/^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(text)) return text;
  return fallback;
}

export function default2DLayer(): Display2DLayer {
  return {
    width: 1920,
    height: 1080,
    backColor: "#061321",
    backImage: "",
    autoFit: true
  };
}

export function default3DLayer(): DynamicValue {
  return { backColor: "#0b1a2b" };
}

export function default3DSettings(): Display3DSceneSettings {
  return {
    size: 260,
    divisions: 100,
    colorCenterLine: "#74d9ef",
    colorGrid: "#4f7e89",
    backgroundColor: "#0b1a2b",
    backgroundColor2: "#162a44",
    backgroundMode: "gradient",
    backgroundImage: "",
    sceneEnvironmentPreset: "clearSky",
    environmentPreset: "sky",
    skyboxEnabled: true,
    skyboxPreset: "blueSky",
    skyboxImage: "",
    groundEnabled: true,
    groundStyle: "slate",
    lightingPreset: "day",
    floorReflection: "none",
    enhanceDepth: true,
    modelOptimize: false,
    lightSettings: {
      envIntensity: 1,
      ambientColor: "#ffffff",
      ambientIntensity: 1,
      directionalColor: "#ffffff",
      directionalIntensity: 0.9
    }
  };
}

export function normalize2DCell(raw: DynamicValue, index = 0): Display2DCell {
  const source: DynamicValue = raw && typeof raw === "object" ? raw : {};
  const shape = toText(pick(source, ["shape", "type", "cellType", "widget"], "rect"), "rect").trim() || "rect";
  const defaults = defaultCellStyle(shape);
  const width = Math.max(8, toNumber(source.width ?? source.w, defaults.width));
  const height = Math.max(8, toNumber(source.height ?? source.h, defaults.height));
  const x = toNumber(source.x, 40 + (index % 8) * 24);
  const y = toNumber(source.y, 40 + (index % 8) * 24);
  const normalized: Display2DCell = {
    ...source,
    id: toText(pick(source, ["id", "cellId", "key", "uid"]), makeId("cell")),
    shape,
    type: shape,
    name: toText(pick(source, ["name", "title", "label"]), defaults.name),
    x,
    y,
    width,
    height,
    rotation: toNumber(source.rotation, 0),
    text: toText(pick(source, ["text", "content", "value", "label"]), defaults.text),
    fontSize: Math.max(8, toNumber(source.fontSize ?? source.font, defaults.fontSize)),
    color: normalizeColor(source.color ?? source.textColor ?? source.fontColor, defaults.color),
    bgColor: normalizeColor(source.bgColor ?? source.backgroundColor ?? source.fill, defaults.bgColor),
    borderColor: normalizeColor(source.borderColor ?? source.stroke, defaults.borderColor),
    borderWidth: Math.max(0, toNumber(source.borderWidth ?? source.strokeWidth, defaults.borderWidth)),
    borderRadius: Math.max(0, toNumber(source.borderRadius ?? source.radius, defaults.borderRadius)),
    opacity: Math.min(1, Math.max(0.05, toNumber(source.opacity, 1))),
    dataBinding: toText(pick(source, ["dataBinding", "binding", "variable", "dataSource", "tag"]), ""),
    unit: toText(source.unit, ""),
    decimals: Math.max(0, Math.min(6, Math.round(toNumber(source.decimals, 0)))),
    imageUrl: toText(pick(source, ["imageUrl", "image", "src", "url"]), ""),
    visible: toBool(source.visible, true),
    zIndex: Math.round(toNumber(source.zIndex, index))
  };
  return normalized;
}

function defaultCellStyle(shape: string): { width: number; height: number; name: string; text: string; fontSize: number; color: string; bgColor: string; borderColor: string; borderWidth: number; borderRadius: number } {
  if (["chart:line", "chart:bar", "chart:pie", "chart:gauge", "chart:history", "chart:scatter", "chart:relation", "lineChart", "barChart", "pieChart", "gaugeChart", "historyCurve", "relationChart", "scatterChart"].includes(shape)) {
    return { width: 360, height: 220, name: "图表", text: "图表", fontSize: 14, color: "#d9f4ff", bgColor: "#0d2238", borderColor: "#1f4b6e", borderWidth: 1, borderRadius: 6 };
  }
  if (["image", "video", "web"].includes(shape)) {
    return { width: 320, height: 200, name: shape === "video" ? "视频" : shape === "web" ? "Web组件" : "图片", text: shape === "video" ? "视频" : shape === "web" ? "Web 组件" : "图片", fontSize: 14, color: "#d9f4ff", bgColor: "#0b1b2b", borderColor: "#1f4b6e", borderWidth: 1, borderRadius: 4 };
  }
  if (["button"].includes(shape)) {
    return { width: 130, height: 42, name: "按钮", text: "按钮", fontSize: 15, color: "#ffffff", bgColor: "#1677ff", borderColor: "#1677ff", borderWidth: 1, borderRadius: 6 };
  }
  if (["value"].includes(shape)) {
    return { width: 170, height: 54, name: "数值", text: "--", fontSize: 26, color: "#36cfc9", bgColor: "transparent", borderColor: "transparent", borderWidth: 0, borderRadius: 0 };
  }
  if (["lamp", "switch", "progress"].includes(shape)) {
    return { width: 86, height: 86, name: shape === "lamp" ? "指示灯" : shape === "switch" ? "开关" : "进度条", text: shape === "lamp" ? "运行" : shape === "switch" ? "开关" : "65%", fontSize: 13, color: "#d9f4ff", bgColor: shape === "progress" ? "#0d2238" : "transparent", borderColor: "#2f6d92", borderWidth: 1, borderRadius: shape === "progress" ? 8 : 6 };
  }
  if (["input"].includes(shape)) {
    return { width: 190, height: 38, name: "输入框", text: "请输入", fontSize: 14, color: "#9fb8c9", bgColor: "#0b1b2b", borderColor: "#2f6d92", borderWidth: 1, borderRadius: 4 };
  }
  if (shape.startsWith("shape:") || ["rect", "circle", "ellipse", "triangle", "diamond", "arrow"].includes(shape)) {
    return { width: 140, height: 100, name: "图形", text: "", fontSize: 14, color: "#d9f4ff", bgColor: "#1677ff", borderColor: "#69c0ff", borderWidth: 1, borderRadius: 4 };
  }
  if (["motor", "pump", "fan", "valve", "pipe", "tank", "mixer", "hvac", "electric", "conveyor", "sensor", "boiler", "coolingTower", "compressor"].includes(shape) || shape.startsWith("symbol:")) {
    return { width: 100, height: 100, name: "工业设备", text: "设备", fontSize: 13, color: "#9fe8ff", bgColor: "transparent", borderColor: "transparent", borderWidth: 0, borderRadius: 0 };
  }
  return { width: 160, height: 40, name: "文本", text: "文本标签", fontSize: 16, color: "#d9f4ff", bgColor: "transparent", borderColor: "transparent", borderWidth: 0, borderRadius: 0 };
}

function normalize2DLayer(raw: DynamicValue): Display2DLayer {
  const source = parseMaybeJson(raw, {});
  const base = default2DLayer();
  const width = Math.max(64, Math.round(toNumber(source?.width, base.width)));
  const height = Math.max(64, Math.round(toNumber(source?.height, base.height)));
  return {
    ...base,
    ...(source && typeof source === "object" ? source : {}),
    width,
    height,
    backColor: normalizeColor(pick(source, ["backColor", "backgroundColor", "bgColor"]), base.backColor),
    backImage: toText(pick(source, ["backImage", "backgroundImage", "bgImage"]), ""),
    autoFit: toBool(source?.autoFit, true)
  };
}

export function normalize2DPage(raw: DynamicValue): Display2DPage {
  const source: DynamicValue = raw && typeof raw === "object" ? raw : {};
  const id = toText(pick(source, ["PageId", "pageId", "page_id", "pageid", "pageUuid", "id"]), makeId("page"));
  const name = toText(pick(source, ["PageName", "pageName", "page_name", "PageIDName", "name"]), "主页");
  const layer = normalize2DLayer(pick(source, ["Layer", "layer", "layerData"], {}));
  const componentsRaw = parseMaybeJson(pick(source, ["Components", "components", "componentsData"], {}), {});
  let cellsRaw: DynamicValue = [];
  if (Array.isArray(componentsRaw)) cellsRaw = componentsRaw;
  else if (Array.isArray(componentsRaw?.cells)) cellsRaw = componentsRaw.cells;
  else if (Array.isArray(componentsRaw?.elements)) cellsRaw = componentsRaw.elements;
  else if (typeof componentsRaw?.cells === "string") {
    const parsed = parseMaybeJson(componentsRaw.cells, []);
    cellsRaw = Array.isArray(parsed) ? parsed : [];
  }
  const cells = (Array.isArray(cellsRaw) ? cellsRaw : []).map((cell: DynamicValue, index: number) => normalize2DCell(cell, index));
  const page: Display2DPage = {
    ...(source && typeof source === "object" ? source : {}),
    id,
    name,
    isHome: toBool(pick(source, ["IsHome", "isHome", "is_home"], false), false),
    isLogin: toBool(pick(source, ["IsLogin", "isLogin", "is_login"], false), false),
    sortOrder: Math.round(toNumber(pick(source, ["SortOrder", "sortOrder", "sort_order"], 0), 0)),
    layer,
    cells
  };
  return page;
}

export function createEmpty2DPage(id: string, name = "页面", isHome = false): Display2DPage {
  return {
    id,
    name,
    isHome,
    isLogin: false,
    sortOrder: 0,
    layer: default2DLayer(),
    cells: []
  };
}

export function normalize3DObject(raw: DynamicValue, index = 0): Display3DObject {
  const source: DynamicValue = raw && typeof raw === "object" ? raw : {};
  const type = toText(pick(source, ["type", "shape", "modelType"], "box"), "box").trim().toLowerCase() || "box";
  const pos = Array.isArray(source.position) ? source.position : [];
  const rot = Array.isArray(source.rotation) ? source.rotation : [];
  const scaleRaw = source.scale;
  const scale = Array.isArray(scaleRaw) ? scaleRaw : [];
  const scaleUniform = typeof scaleRaw === "number" ? scaleRaw : undefined;
  const sxRaw = source.sx ?? source.scaleX ?? scale[0] ?? scaleUniform ?? 1;
  const syRaw = source.sy ?? source.scaleY ?? scale[1] ?? scaleUniform ?? 1;
  const szRaw = source.sz ?? source.scaleZ ?? scale[2] ?? scaleUniform ?? 1;
  const modelUrl = toText(pick(source, ["modelUrl", "modelPath", "assetUrl", "url", "src"]), "");
  const id = toText(pick(source, ["id", "objectId", "uuid", "key"]), makeId("obj"));
  const name = toText(pick(source, ["name", "title", "label"]), defaultObjectName(type, index));
  const object: Display3DObject = {
    ...source,
    id,
    type,
    name,
    x: toNumber(source.x ?? pos[0], 0),
    y: toNumber(source.y ?? pos[1], defaultObjectY(type)),
    z: toNumber(source.z ?? pos[2], 0),
    rx: toNumber(source.rx ?? source.rotationX ?? rot[0], 0),
    ry: toNumber(source.ry ?? source.rotationY ?? rot[1], 0),
    rz: toNumber(source.rz ?? source.rotationZ ?? rot[2], 0),
    sx: toNumber(sxRaw, 1),
    sy: toNumber(syRaw, 1),
    sz: toNumber(szRaw, 1),
    color: normalizeColor(source.color ?? source.baseColor, "#4a90d9"),
    visible: toBool(source.visible, true),
    modelPath: modelUrl,
    modelUrl,
    modelName: toText(source.modelName, ""),
    isExternalModel: toBool(source.isExternalModel, type === "gltf" || !!modelUrl),
    materialOverridden: toBool(source.materialOverridden, false),
    metalness: toNumber(source.metalness, 0.25),
    roughness: toNumber(source.roughness, 0.55),
    opacity: Math.min(1, Math.max(0.05, toNumber(source.opacity, 1))),
    dataBinding: toText(pick(source, ["dataBinding", "binding", "variable", "tag"]), "")
  };
  return object;
}

export function defaultObjectName(type: string, index = 0): string {
  const map: Record<string, string> = {
    box: "立方体",
    sphere: "球体",
    cylinder: "圆柱体",
    cone: "圆锥体",
    torus: "圆环体",
    plane: "平面",
    gltf: "外部模型",
    pump: "水泵",
    motor: "电机",
    tank: "储罐",
    pipe: "管道",
    valve: "阀门",
    fan: "风机",
    building: "建筑",
    boiler: "锅炉",
    coolingTower: "冷却塔",
    compressor: "压缩机",
    conveyor: "传送带"
  };
  return `${map[type] || "对象"} ${index + 1}`;
}

function defaultObjectY(type: string): number {
  if (["box", "sphere", "cylinder", "torus"].includes(type)) return 0.5;
  return 0;
}

export function normalize3DSettings(raw: DynamicValue): Display3DSceneSettings {
  const source = parseMaybeJson(raw, {});
  const base = default3DSettings();
  const lightSource = source && typeof source === "object" ? parseMaybeJson(source.lightSettings, {}) : {};
  const safeSource: DynamicValue = source && typeof source === "object" ? source : {};
  const settings: Display3DSceneSettings = {
    ...base,
    ...safeSource,
    size: Math.max(10, Math.min(2000, toNumber(safeSource.size ?? safeSource.gridSize, base.size))),
    divisions: Math.max(2, Math.min(240, Math.round(toNumber(safeSource.divisions ?? safeSource.gridDivisions, base.divisions)))),
    colorCenterLine: normalizeColor(safeSource.colorCenterLine ?? safeSource.gridColorCenterLine, base.colorCenterLine),
    colorGrid: normalizeColor(safeSource.colorGrid ?? safeSource.gridColorGrid, base.colorGrid),
    backgroundColor: normalizeColor(safeSource.backgroundColor, base.backgroundColor),
    backgroundColor2: normalizeColor(safeSource.backgroundColor2, base.backgroundColor2),
    backgroundMode: toText(safeSource.backgroundMode, base.backgroundMode) || "gradient",
    backgroundImage: toText(safeSource.backgroundImage, ""),
    sceneEnvironmentPreset: toText(safeSource.sceneEnvironmentPreset, base.sceneEnvironmentPreset),
    environmentPreset: toText(safeSource.environmentPreset, base.environmentPreset),
    skyboxEnabled: toBool(safeSource.skyboxEnabled, base.skyboxEnabled),
    skyboxPreset: toText(safeSource.skyboxPreset, base.skyboxPreset),
    skyboxImage: toText(safeSource.skyboxImage, ""),
    groundEnabled: toBool(safeSource.groundEnabled, base.groundEnabled),
    groundStyle: toText(safeSource.groundStyle, base.groundStyle),
    lightingPreset: toText(safeSource.lightingPreset, base.lightingPreset),
    floorReflection: toText(safeSource.floorReflection, base.floorReflection),
    enhanceDepth: toBool(safeSource.enhanceDepth, base.enhanceDepth),
    modelOptimize: toBool(safeSource.modelOptimize, base.modelOptimize),
    lightSettings: {
      envIntensity: toNumber(lightSource?.envIntensity, base.lightSettings.envIntensity),
      ambientColor: normalizeColor(lightSource?.ambientColor, base.lightSettings.ambientColor),
      ambientIntensity: toNumber(lightSource?.ambientIntensity, base.lightSettings.ambientIntensity),
      directionalColor: normalizeColor(lightSource?.directionalColor, base.lightSettings.directionalColor),
      directionalIntensity: toNumber(lightSource?.directionalIntensity, base.lightSettings.directionalIntensity)
    }
  };
  return settings;
}

export function normalize3DPage(raw: DynamicValue): Display3DPage {
  const source: DynamicValue = raw && typeof raw === "object" ? raw : {};
  const id = toText(pick(source, ["PageId", "pageId", "page_id", "pageid", "pageUuid", "id"]), makeId("page"));
  const name = toText(pick(source, ["PageName", "pageName", "page_name", "PageIDName", "name"]), "主页");
  const layerRaw = parseMaybeJson(pick(source, ["Layer", "layer", "layerData"], {}), {});
  const layer: DynamicValue = layerRaw && typeof layerRaw === "object" ? { ...default3DLayer(), ...layerRaw } : default3DLayer();
  const componentsRaw = parseMaybeJson(pick(source, ["Components", "components", "componentsData"], {}), {});
  let components: DynamicValue = componentsRaw && typeof componentsRaw === "object" ? componentsRaw : {};
  if (typeof componentsRaw === "string") {
    components = parseMaybeJson(componentsRaw, {}) || {};
  }
  const objectsRaw = Array.isArray(components.objects) ? components.objects : Array.isArray(components) ? components : [];
  const objects = objectsRaw.map((item: DynamicValue, index: number) => normalize3DObject(item, index));
  const settingsRaw = parseMaybeJson(components.sceneSettings, components.settings || {});
  const settings = normalize3DSettings(settingsRaw);
  if (!settingsRaw || !settingsRaw.backgroundColor) {
    settings.backgroundColor = normalizeColor(layer.backColor, settings.backgroundColor);
  }
  if (!settingsRaw || !settingsRaw.backgroundColor2) {
    settings.backgroundColor2 = settings.backgroundColor;
  }
  layer.backColor = settings.backgroundColor;
  const page: Display3DPage = {
    ...(source && typeof source === "object" ? source : {}),
    id,
    name,
    isHome: toBool(pick(source, ["IsHome", "isHome", "is_home"], false), false),
    isLogin: toBool(pick(source, ["IsLogin", "isLogin", "is_login"], false), false),
    sortOrder: Math.round(toNumber(pick(source, ["SortOrder", "sortOrder", "sort_order"], 0), 0)),
    layer,
    objects,
    settings
  };
  return page;
}

export function createEmpty3DPage(id: string, name = "页面", isHome = false): Display3DPage {
  return {
    id,
    name,
    isHome,
    isLogin: false,
    sortOrder: 0,
    layer: default3DLayer(),
    objects: [],
    settings: default3DSettings()
  };
}

export function extractPageList(responseData: DynamicValue): DynamicValue[] {
  if (!responseData || typeof responseData !== "object") return [];
  if (Array.isArray(responseData.layer)) return responseData.layer;
  if (Array.isArray(responseData.pages)) return responseData.pages;
  if (Array.isArray(responseData.list)) return responseData.list;
  if (responseData.data && Array.isArray(responseData.data.layer)) return responseData.data.layer;
  if (responseData.data && Array.isArray(responseData.data.pages)) return responseData.data.pages;
  return [];
}

export function sceneEnvironmentColors(preset: string): { backgroundColor: string; backgroundColor2: string } {
  const presets: Record<string, { backgroundColor: string; backgroundColor2: string }> = {
    sky: { backgroundColor: "#e8f5ff", backgroundColor2: "#b7ddff" },
    sunset: { backgroundColor: "#fff0d9", backgroundColor2: "#ffb36f" },
    ocean: { backgroundColor: "#e5fbff", backgroundColor2: "#8fd8ef" },
    forest: { backgroundColor: "#ecf8ed", backgroundColor2: "#9fd6ad" },
    twilight: { backgroundColor: "#f0ecff", backgroundColor2: "#b6a7ff" },
    night: { backgroundColor: "#101827", backgroundColor2: "#273452" }
  };
  return presets[preset] || presets.sky;
}

/** 计算 2D 组件外框样式（编辑器画布与运行预览共用）。 */
export function cellOuterStyle(cell: Display2DCell): Record<string, string | number> {
  const shape = String(cell.shape || cell.type || "");
  const style: Record<string, string | number> = {
    position: "absolute",
    left: `${cell.x}px`,
    top: `${cell.y}px`,
    width: `${cell.width}px`,
    height: `${cell.height}px`,
    boxSizing: "border-box",
    transform: cell.rotation ? `rotate(${cell.rotation}deg)` : undefined as unknown as string,
    transformOrigin: "center center",
    opacity: cell.opacity ?? 1,
    color: cell.color,
    fontSize: `${cell.fontSize}px`,
    backgroundColor: cell.bgColor && cell.bgColor !== "transparent" ? cell.bgColor : "transparent",
    borderWidth: `${cell.borderWidth || 0}px`,
    borderStyle: cell.borderWidth ? "solid" : "none",
    borderColor: cell.borderColor,
    borderRadius: `${cell.borderRadius || 0}px`,
    zIndex: cell.zIndex ?? 0
  };
  if (shape === "circle" || shape === "ellipse" || shape === "shape:circle" || shape === "shape:ellipse") {
    style.borderRadius = "50%";
  }
  if (shape === "triangle" || shape === "shape:triangle") {
    style.clipPath = "polygon(50% 0%, 100% 100%, 0% 100%)";
  }
  if (shape === "diamond" || shape === "shape:diamond") {
    style.clipPath = "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)";
  }
  if (shape === "line" || shape === "shape:line") {
    style.height = `${Math.max(2, cell.borderWidth || 2)}px`;
  }
  if (cell.rotation === 0 || !cell.rotation) delete style.transform;
  return style;
}

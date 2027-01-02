/**
 * 2D / 3D 组件注册表：统一维护组件元信息、默认值、工具箱分组、3D 模型目录与模板生成。
 * 数据基准来自 scripts/alignment/extract-editor-reference.mjs 导出的 generated/editorReference.json。
 */
import referenceJson from "./generated/editorReference.json";
import staticAssetsJson from "./generated/staticAssets.json";
import { getBigScreenChartBase, getBigScreenChartPreset } from "./bigScreenChartEngine.js";
import type { AnyRec, Display2DDiyField, Display2DDetail, Display2DScene, Display2DScene as Display2DSceneType, Display3DObject, Display3DScene, Display3DSceneSettings } from "./legacyTypes";

export const EDITOR_REFERENCE: AnyRec = referenceJson;
export const STATIC_ASSETS: Record<string, string[]> = staticAssetsJson as Record<string, string[]>;
export const TWO_D_COMPONENTS: AnyRec[] = EDITOR_REFERENCE.editor2d.components || [];
export const THREE_D_GROUPS: AnyRec[] = EDITOR_REFERENCE.editor3d.catalogGroups || [];
export const THREE_D_TEMPLATES: AnyRec[] = EDITOR_REFERENCE.editor3d.templates || [];
export const TWO_D_TEMPLATES: AnyRec[] = EDITOR_REFERENCE.editor2d.templates || [];
export const FONTS_2D: string[] = EDITOR_REFERENCE.editor2d.fonts || [];
export const THREE_D_OBJECT_DEFAULTS: AnyRec = EDITOR_REFERENCE.editor3d.objectDefaults || {};
export const THREE_D_SCENE_DEFAULTS: Display3DSceneSettings = EDITOR_REFERENCE.editor3d.sceneSettingsDefaults;
export const THREE_D_EXTRAS_DEFAULTS: AnyRec = EDITOR_REFERENCE.editor3d.sceneExtrasDefaults || {};
export const MATERIAL_PRESETS: AnyRec[] = EDITOR_REFERENCE.editor3d.materialPresets || [];
export const FONT_3D_OPTIONS = [
  "系统默认",
  "Microsoft YaHei",
  "PingFang SC",
  "SimHei",
  "KaiTi",
  "LiSu",
  "SimSun",
  "DIN",
  "Digital-7",
  "Arial",
  "Helvetica",
  "Verdana",
  "Tahoma",
  "Georgia",
  "Times New Roman",
  "Courier New",
  "Impact",
  "Consolas"
];

const componentMap = new Map<string, AnyRec>();
for (const item of TWO_D_COMPONENTS) componentMap.set(String(item.name), item);

export function get2DComponentMeta(shape: string): AnyRec | undefined {
  return componentMap.get(shape);
}

export function listAll2DShapes(): string[] {
  return [...componentMap.keys()];
}

/* ----------------------------- 2D 默认值构建 ----------------------------- */

export const DEFAULT_DATA_CONDITION: AnyRec = {
  deviceSN: "",
  selectVideoType: 0,
  isBandDevice: false,
  bandType: 1,
  dataID: "",
  dataName: "",
  operator: "",
  OperatorValue: "",
  OperatorMaxValue: ""
};

export const DEFAULT_ANIMATE: AnyRec = {
  selected: [],
  condition: { ...DEFAULT_DATA_CONDITION },
  isExpression: false,
  animateList: [
    { id: "blink", name: "component.public.animateBlink" },
    { id: "Zoom", name: "component.public.Zoom" },
    { id: "animateSpin", name: "component.public.animateSpin" }
  ],
  animateElement: []
};

export function createDefault2DStyle(shape: string): AnyRec {
  const meta = get2DComponentMeta(shape);
  const ds = meta?.defaultStyle || {};
  const pos = ds.position || { x: 0, y: 0, w: 160, h: 100 };
  return {
    position: { x: Number(pos.x) || 0, y: Number(pos.y) || 0, w: Number(pos.w) || 160, h: Number(pos.h) || 100 },
    points: [],
    visible: ds.visible !== undefined ? ds.visible : 1,
    zIndex: ds.zIndex !== undefined ? ds.zIndex : 1,
    transform: ds.transform !== undefined ? ds.transform : 0,
    backColor: ds.backColor !== undefined ? ds.backColor : "transparent",
    foreColor: ds.foreColor !== undefined ? ds.foreColor : "#000000",
    borderWidth: 0,
    BorderEdges: [1, 1, 1, 1],
    opacity: 1,
    borderStyle: "solid",
    borderColor: "#ccccff",
    textAlign: ds.textAlign || "center",
    fontFamily: ds.fontFamily || "Microsoft YaHei",
    fontWeight: 400,
    italic: 0,
    letterSpacing: 0,
    fontSize: ds.fontSize || 18,
    radius: 0,
    lineWidth: 1,
    setLineDash: 0,
    text: ds.text !== undefined ? ds.text : "",
    imageURL: "",
    diy: Array.isArray(ds.diyKeys)
      ? ds.diyKeys.map((d: AnyRec) => ({
          name: d.name,
          type: d.type,
          value: d.value,
          key: d.key
        }))
      : []
  };
}

export function createDefaultDetail(shape: string, metaOverride?: AnyRec): Display2DDetail {
  const meta = metaOverride || get2DComponentMeta(shape);
  const detail: AnyRec = {
    identifier: `ism-${shape}`,
    name: meta?.text || (shape === "DataHistoryReportComponents" ? "数据历史查询报表" : shape),
    type: shape,
    isCanvas: false,
    style: createDefault2DStyle(shape),
    dataBind: [],
    action: [],
    active: [],
    animate: JSON.parse(JSON.stringify(DEFAULT_ANIMATE))
  };
  if (shape === "DataHistoryReportComponents" && !meta) {
    detail.style.position = { x: 0, y: 0, w: 600, h: 400 };
    detail.style.zIndex = 1;
  }
  if (shape.startsWith("ism-view-big-screen-")) {
    const presetId = shape.slice("ism-view-big-screen-".length);
    try {
      const preset = getBigScreenChartPreset(presetId);
      if (preset && preset.id === presetId) {
        detail.chart = { presetId, version: 2 };
        const base = getBigScreenChartBase(presetId);
        if (base?.style) {
          const baseStyle = JSON.parse(JSON.stringify(base.style));
          const currentPosition = detail.style.position;
          detail.style = {
            ...detail.style,
            ...baseStyle,
            position: meta ? currentPosition : baseStyle.position || currentPosition
          };
          if (!meta && base.info?.animate) detail.animate = JSON.parse(JSON.stringify(base.info.animate));
        }
      }
    } catch {
      /* ignore preset lookup failure */
    }
  }
  return detail as Display2DDetail;
}

/* ----------------------------- 2D 工具箱分组 ----------------------------- */

const BASE_SHAPES = [
  "view-svg-text",
  "view-svg-text-status",
  "view-svg-image",
  "view-svg-image-status",
  "view-svg-input-text",
  "view-svg-switch",
  "view-svg-time",
  "view-svg-variable",
  "view-svg-voice-status",
  "view-svg-user-status",
  "view-svg-sql-query",
  "view-svg-line",
  "view-svg-html",
  "view-svg-button",
  "view-data-table",
  "view-real-data-table",
  "view-device-real-data-table",
  "view-progress-bars",
  "view-3d-model",
  "view-barrage",
  "ism-view-pdf",
  "ism-view-docx",
  "ism-view-xls",
  "ism-view-sql-xls",
  "ism-view-weather",
  "ism-view-url",
  "view-com-box-status",
  "view-drop-down",
  "view-menu-nav",
  "view-slide",
  "view-slider",
  "ism-view-pager-container",
  "ism-view-base-video",
  "ism-view-measuring",
  "view-device-alarm-list"
];

const VIDEO_SHAPES = [
  "ism-view-base-video",
  "ism-view-play-video-list",
  "ism-view-play-history-video-list",
  "ism-view-history-images-list",
  "ism-view-snap-history-video-list"
];

const LOGIN_SHAPES = [
  "view-svg-login-user-name",
  "view-svg-login-password",
  "view-svg-login-button",
  "view-svg-login-out-button"
];

const MAP_SHAPES = ["view-svg-map-1", "view-svg-map-3d", "view-svg-map-gis", "view-svg-map-indoor", "view-svg-device-map"];

const DIAGRAM_SHAPES = TWO_D_COMPONENTS.map((c) => c.name).filter(
  (n: string) =>
    /^view-svg-(rect|circle|ellipse|diamond|triangle|cone|line|funnel-2|half-pie)$/.test(n) ||
    /^view-svg-3d-/.test(n) ||
    /^view-svg-flow-charting-/.test(n)
);

const HISTORY_SHAPES = TWO_D_COMPONENTS.map((c) => c.name).filter(
  (n: string) => /^ism-view-history-/.test(n) || /^ism-view-alarm/.test(n)
);

const CHART_SHAPES = TWO_D_COMPONENTS.map((c) => c.name).filter(
  (n: string) => /^ism-view-chart-/.test(n) || /^ism-view-real-data-/.test(n)
);

const ARROW_SHAPES = TWO_D_COMPONENTS.map((c) => c.name)
  .filter((n: string) => /^view-svg-arrows\d+$/.test(n))
  .sort((a: string, b: string) => Number(a.replace(/\D+/g, "")) - Number(b.replace(/\D+/g, "")));

const ELECTRIC_SHAPES = TWO_D_COMPONENTS.map((c) => c.name)
  .filter((n: string) => /^view-svg-electric\d+$/.test(n))
  .sort((a: string, b: string) => Number(a.replace(/\D+/g, "")) - Number(b.replace(/\D+/g, "")));

const BIG_SCREEN_CHART_SHAPES: string[] = ((EDITOR_REFERENCE.editor2d.bigScreenCharts || []) as string[]).map((name) =>
  name.startsWith("ism-") ? name : name.startsWith("vchart-") ? `ism-view-big-screen-${name}` : `ism-view-chart-${name}`
);

const BORDER_SHAPES = TWO_D_COMPONENTS.map((c) => c.name).filter((n: string) => /^dv-border-box/.test(n));
const DECORATION_SHAPES = TWO_D_COMPONENTS.map((c) => c.name).filter((n: string) => /^dv-decoration/.test(n));

const ASSET_GROUPS = ["HVAC", "ElectricMachinery", "Fan", "Mercury", "Blender"];

function shapeMetaOrStub(shape: string, label?: string, imageURL = ""): AnyRec {
  const meta = get2DComponentMeta(shape);
  return {
    shape,
    text: meta?.text || label || shape,
    label,
    icon: meta?.icon || "icon-tupian",
    isImageIcon: !!meta?.isImageIcon,
    imageURL: imageURL || undefined,
    infoType: meta?.infoType || "image",
    defaultStyle: meta?.defaultStyle || null,
    isStaticAsset: !!imageURL
  };
}

function staticAssetItems(dir: string): AnyRec[] {
  const files = STATIC_ASSETS[dir] || [];
  return files.map((file, index) => ({
    shape: "ism-view-png-image",
    text: `${dir} ${index + 1}`,
    label: `${dir}-${index + 1}`,
    icon: "icon-tupian",
    imageURL: file,
    staticDir: dir,
    infoType: "image",
    defaultStyle: null,
    isStaticAsset: true
  }));
}

export interface ToolboxGroup {
  key: string;
  titleKey: string;
  icon: string;
  items: AnyRec[];
}

function mapShapes(shapes: string[]): AnyRec[] {
  return shapes.map((s) => shapeMetaOrStub(s));
}

export function create2DToolboxGroups(bigScreenChartOnly = false): ToolboxGroup[] {
  if (bigScreenChartOnly) {
    return [
      {
        key: "bigScreenCharts",
        titleKey: "displayConfig.ToolBox.BigScreenCharts.title",
        icon: "icon-chart-big-screen",
        items: mapShapes(BIG_SCREEN_CHART_SHAPES)
      }
    ];
  }
  return [
    { key: "Base", titleKey: "displayConfig.ToolBox.Base.title", icon: "icon-iconset0335", items: mapShapes(BASE_SHAPES) },
    { key: "Video", titleKey: "displayConfig.ToolBox.Video.title", icon: "icon-video", items: mapShapes(VIDEO_SHAPES) },
    { key: "login", titleKey: "displayConfig.ToolBox.login.title", icon: "icon-user", items: mapShapes(LOGIN_SHAPES) },
    { key: "Diagram", titleKey: "displayConfig.ToolBox.Diagram.title", icon: "icon-shape", items: mapShapes(DIAGRAM_SHAPES) },
    { key: "Map", titleKey: "displayConfig.ToolBox.Map", icon: "icon-map", items: mapShapes(MAP_SHAPES) },
    { key: "HistoryCharts", titleKey: "displayConfig.ToolBox.HistoryCharts", icon: "icon-chart", items: mapShapes(HISTORY_SHAPES) },
    { key: "Charts", titleKey: "displayConfig.ToolBox.Charts.title", icon: "icon-chart", items: mapShapes(CHART_SHAPES) },
    { key: "MesStandard", titleKey: "displayConfig.ToolBox.MesStandard.title", icon: "icon-standard-chart-bar", items: mapShapes(["ism-mes-table"]) },
    { key: "Arrows", titleKey: "displayConfig.ToolBox.Arrows", icon: "icon-standard-arrows", items: mapShapes(ARROW_SHAPES) },
    { key: "Electric", titleKey: "displayConfig.ToolBox.Electric", icon: "icon-electric", items: mapShapes(ELECTRIC_SHAPES) },
    { key: "bigScreen.Container", titleKey: "displayConfig.ToolBox.bigScreen.Container", icon: "icon-border", items: mapShapes(BORDER_SHAPES) },
    { key: "bigScreen.Decorate", titleKey: "displayConfig.ToolBox.bigScreen.Decorate", icon: "icon-decoration", items: mapShapes(DECORATION_SHAPES) },
    {
      key: "bigScreen.BackgroundBar",
      titleKey: "displayConfig.ToolBox.bigScreen.BackgroundBar",
      icon: "icon-bg",
      items: staticAssetItems("page").slice(0, 12)
    },
    { key: "bigScreen.Edging1", titleKey: "displayConfig.ToolBox.bigScreen.Edging1", icon: "icon-border", items: staticAssetItems("cool") },
    {
      key: "bigScreen.Edging2",
      titleKey: "displayConfig.ToolBox.bigScreen.Edging2",
      icon: "icon-border",
      items: staticAssetItems("page").slice(12)
    },
    { key: "bigScreen.Edging3", titleKey: "displayConfig.ToolBox.bigScreen.Edging3", icon: "icon-border", items: staticAssetItems("Conduit").slice(0, 12) },
    { key: "bigScreen.3D_MODEL", titleKey: "displayConfig.ToolBox.bigScreen.3D_MODEL", icon: "icon-cube", items: [] },
    { key: "bigScreen.TeIcon", titleKey: "displayConfig.ToolBox.bigScreen.TeIcon", icon: "icon-star", items: [] },
    { key: "bigScreen.Illustration", titleKey: "displayConfig.ToolBox.bigScreen.Illustration", icon: "icon-picture", items: [] },
    { key: "device.Container", titleKey: "displayConfig.ToolBox.device.Container", icon: "icon-border", items: staticAssetItems("Conduit") },
    ...ASSET_GROUPS.map((name) => ({
      key: name,
      titleKey: `displayConfig.ToolBox.${name}`,
      icon: "icon-tupian",
      items: staticAssetItems(name)
    })),
    {
      key: "webComponentGroup",
      titleKey: "displayConfig.ToolBox.webComponentGroup",
      icon: "icon-code",
      items: mapShapes(["ism-remote-component"])
    }
  ];
}

export interface SystemImageGroup {
  key: string;
  titleKey: string;
  items: AnyRec[];
}

export function createSystemImageGroups(): SystemImageGroup[] {
  const groups = EDITOR_REFERENCE.editor2d.systemImageGroups || [];
  const labels: Record<string, string> = {
    Button: "按钮",
    SafeImage: "安全图片",
    WasteWaterTreatment: "污水处理",
    Icon: "图标",
    Background: "背景",
    Switch: "开关"
  };
  return groups.map((key: string, gi: number) => {
    const dirMap: Record<string, string> = {
      Button: "button",
      SafeImage: "safe",
      WasteWaterTreatment: "WasteWaterTreatment",
      Icon: "icon",
      Background: "background",
      Switch: "switch"
    };
    const dir = dirMap[key] || key.toLowerCase();
    const files = (STATIC_ASSETS.systemImage || []).filter((f) => f.toLowerCase().includes(dir.toLowerCase()));
    const items = (files.length ? files : Object.values(STATIC_ASSETS).flat().slice(gi * 4, gi * 4 + 4)).map((file, index) => ({
      shape: "view-svg-image",
      text: `${labels[key] || key}-${index + 1}`,
      label: `${labels[key] || key}-${index + 1}`,
      icon: "icon-tupian",
      imageURL: file,
      infoType: "image",
      defaultStyle: null,
      isStaticAsset: true
    }));
    return { key, titleKey: `component.systemImageModel.${key}`, items };
  });
}

export const PAGE_CANVAS_ITEMS: AnyRec[] = [
  { shape: "ism-view-pager-container", text: "页面容器", icon: "icon-rongqi" },
  { shape: "view-svg-button", text: "普通按钮", icon: "icon-button" },
  { shape: "view-svg-input-text", text: "输入框", icon: "icon-input" },
  { shape: "view-drop-down", text: "下拉框", icon: "icon-select" },
  { shape: "view-menu-nav", text: "导航菜单", icon: "icon-menu" },
  { shape: "view-slide", text: "轮播图", icon: "icon-slide" },
  { shape: "view-slider", text: "滑块", icon: "icon-slider" },
  { shape: "view-progress-bars", text: "进度条", icon: "icon-progress" },
  { shape: "view-barrage", text: "滚动字幕", icon: "icon-message" }
].map((item) => shapeMetaOrStub(item.shape, item.text, item.icon));

/* ----------------------------- 3D 目录与默认值 ----------------------------- */

export const CATALOG_FLAT: AnyRec[] = THREE_D_GROUPS.flatMap((group: AnyRec) =>
  (group.items || []).map((item: AnyRec) => ({
    ...item,
    group: group.name,
    groupKey: group.key
  }))
);

export function get3DModelMeta(type: string): AnyRec | undefined {
  if (type === "flowPipe") return { type, label: "流动管道", icon: "fas fa-project-diagram", color: "cyan", typeName: "FlowPipe", group: "基础组件" };
  if (type === "2dComponent") return { type, label: "2D组件", icon: "fas fa-object-group", color: "purple", typeName: "2DComponent", group: "基础组件" };
  if (type === "light") return { type, label: "灯光", icon: "fas fa-lightbulb", color: "yellow", typeName: "Light", group: "基础组件" };
  return CATALOG_FLAT.find((item) => item.type === type);
}

export const SIDE_NAV_FAMILY_MAP: Record<string, string[]> = {
  basic: ["basicGeometry", "基础几何", "basicComponents", "基础组件"],
  industrial: [
    "pumpValvePipe",
    "泵阀管件",
    "containerTank",
    "容器储罐",
    "heatExchange",
    "换热分离",
    "conveyStorage",
    "输送存储",
    "instrumentMeter",
    "仪器仪表",
    "pipeSupport",
    "管道支架",
    "otherEquipment",
    "其他设备",
    "industrialLine",
    "工业流水线",
    "工业扩展"
  ],
  city: [
    "smartCity",
    "智慧城市",
    "仓储物流",
    "交通设施",
    "室内设施",
    "消防安防",
    "绿化景观"
  ],
  domain: [
    "数字孪生",
    "能源电力",
    "医疗设施",
    "农业设施",
    "水利水务",
    "运动休闲",
    "实验室"
  ],
  effect: ["灯光", "视觉特效"],
  external: ["externalModels", "外部模型"],
  local: []
};

export function groupsForFamily(family: string): AnyRec[] {
  if (family === "local") return [];
  const keys = SIDE_NAV_FAMILY_MAP[family] || [];
  return THREE_D_GROUPS.filter((g: AnyRec) => keys.includes(g.key) || keys.includes(g.name));
}

export function catalogItemsForFamily(family: string): AnyRec[] {
  return groupsForFamily(family).flatMap((g: AnyRec) =>
    (g.items || []).map((it: AnyRec) => ({ ...it, group: g.name }))
  );
}

export function create3DObject(
  type: string,
  overrides: AnyRec = {}
): Display3DObject {
  const meta = get3DModelMeta(type) || {};
  const id = overrides.id || `obj-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
  const name = overrides.name || meta.label || meta.typeName || type;
  const defaults = THREE_D_OBJECT_DEFAULTS;
  const isExternal = type === "gltf";
  const colorByType: Record<string, string> = {
    text3d: "#13c2c2",
    textPlain3d: "#ffffff",
    dataText: "#4dfff0",
    uiLabel: "#ffffff",
    uiImage: "#ffffff",
    image3d: "#ffffff",
    video3d: "#ffffff",
    webEmbed: "#ffffff",
    light: "#ffdd66"
  };
  const obj: Display3DObject = {
    ...JSON.parse(JSON.stringify(defaults)),
    id,
    type,
    name,
    typeName: meta.typeName || type,
    x: 0,
    y: type === "dtGroundGrid" || type === "dtRoad" || type === "dtPark" ? 0 : 1,
    z: 0,
    rx: 0,
    ry: 0,
    rz: 0,
    sx: 1,
    sy: 1,
    sz: 1,
    color: colorByType[type] || "#4a90d9",
    opacity: 1,
    metalness: 0.6,
    roughness: 0.3,
    wireframe: false,
    visible: true,
    locked: false,
    emissive: "#000000",
    fontSize: 48,
    textBgColor: "#00000000",
    autoRotate: false,
    rotateSpeed: 1,
    rotateAxis: "y",
    floatAnim: false,
    floatRange: 0.15,
    floatSpeed: 2,
    blink: false,
    blinkSpeed: 6,
    blinkMin: 0.2,
    bindTransform: "direct",
    bindScale: 1,
    bindOffset: 0,
    dataFormat: "{value}",
    realTimeValue: "",
    materialOverridden: false,
    action: [],
    is2DComponent: false,
    isExternalModel: isExternal,
    isBackground: false,
    modelPath: "",
    modelUrl: "",
    modelName: "",
    emissiveIntensity: 1,
    showShadow: true,
    textureData: "",
    normalMapData: "",
    roughnessMapData: "",
    aoMapData: "",
    displacementMapData: "",
    metalnessMapData: "",
    materialPresetId: "",
    ...overrides
  };
  if (type === "text3d" || type === "textPlain3d") {
    obj.textContent = obj.textContent || name;
  }
  if (type === "dataText") {
    obj.textContent = obj.textContent || "数据";
    obj.bindProp = obj.bindProp || "textContent";
  }
  if (type === "uiLabel") {
    obj.textContent = obj.textContent || "UI Label";
    obj.uiX = obj.uiX ?? 24;
    obj.uiY = obj.uiY ?? 24;
    obj.uiWidth = obj.uiWidth ?? 180;
    obj.uiHeight = obj.uiHeight ?? 40;
    obj.uiRotation = obj.uiRotation ?? 0;
  }
  if (type === "uiImage") {
    obj.uiX = obj.uiX ?? 24;
    obj.uiY = obj.uiY ?? 100;
    obj.uiWidth = obj.uiWidth ?? 200;
    obj.uiHeight = obj.uiHeight ?? 120;
  }
  if (type === "video3d") {
    obj.mediaAutoplay = true;
    obj.mediaLoop = true;
    obj.mediaMuted = true;
  }
  if (type === "flowPipe") {
    obj.points = obj.points || [
      { x: obj.x, y: obj.y, z: obj.z },
      { x: obj.x + 4, y: obj.y, z: obj.z }
    ];
    obj.radius = obj.radius ?? 0.5;
    obj.flowSpeed = obj.flowSpeed ?? 1;
    obj.flowDirection = obj.flowDirection ?? "forward";
    obj.flowAnim = obj.flowAnim ?? true;
    obj.highlightColor = obj.highlightColor ?? "#ff6a00";
    obj.flowDashLength = obj.flowDashLength ?? 3;
  }
  if (type === "gltf") {
    obj.gltfAnimationGroups = obj.gltfAnimationGroups || [];
  }
  return obj;
}

export function build3DTemplateScene(templateId: string): Display3DScene {
  const meta = THREE_D_TEMPLATES.find((t: AnyRec) => t.id === templateId) || THREE_D_TEMPLATES[0];
  const sceneSettings: Display3DSceneSettings = {
    ...JSON.parse(JSON.stringify(THREE_D_SCENE_DEFAULTS)),
    backgroundMode: "gradient",
    backgroundColor: "#080e1a",
    backgroundColor2: "#1a2a3a",
    environmentPreset: "night",
    lightingPreset: "night",
    floorReflection: "soft",
    enhanceDepth: true,
    size: 20,
    divisions: 30,
    colorCenterLine: "#13c2c244",
    colorGrid: "#13c2c222",
    cameraFov: 38,
    lightSettings: {
      envIntensity: 1.6,
      ambientColor: "#b0d8e8",
      ambientIntensity: 1.1,
      directionalColor: "#ffffff",
      directionalIntensity: 1.2
    }
  } as Display3DSceneSettings;
  const categoryPrefs: Record<string, string[]> = {
    智慧城市: ["dtBuilding", "dtBuildingTall", "dtBuildingComplex", "dtRoad", "dtPark", "dtStreetLightDT", "dtBaseStation", "cityTree", "streetLight", "building"],
    工业场景: ["pump", "tank", "heatExchanger", "valve", "coolingTower", "conveyor", "pipe", "motor"],
    工业流水线: ["robotarm", "conveyorbelt", "assemblystation", "weldingrobot", "inspectioncam", "packmachine", "palletizer", "agv"],
    数字孪生: ["dtGroundGrid", "dtScanRing", "dtScanLine", "dtDataPanel", "dtFlowLine", "dtHologram", "serverrack", "dataCenter"],
    能源电力: ["transformer", "dtBaseStation", "dtFlowLine", "solarPanel", "windTurbine", "powerTower"],
    仓储物流: ["shelf", "agv", "conveyorbelt", "pallet", "forklift", "dtGroundGrid"],
    交通设施: ["dtRoad", "dtPark", "busStop", "bridge", "trafficLight", "car"],
    室内设施: ["desk", "officeChair", "monitor", "dtDataPanel", "bench", "cabinet"],
    消防安防: ["fireExtinguisher", "surveilCam", "hydrant", "dtScanRing", "dtHologram"],
    绿化景观: ["dtPark", "cityTree", "fountain", "bench", "rock", "pavilion"],
    医疗设施: ["mri", "ct", "hospitalBed", "monitor", "instrument"],
    农业设施: ["greenhouse", "irrigation", "weatherStation", "drone", "tractor"],
    水利水务: ["tank", "pump", "dtFlowLine", "valve", "waterPool", "pipe"],
    运动休闲: ["stadium", "basketballCourt", "dtGroundGrid", "scoreboard", "lightPole"],
    实验室: ["labBench", "fumeHood", "incubator", "analyzer", "dtDataPanel"]
  };
  const prefs = categoryPrefs[meta.category] || categoryPrefs["智慧城市"];
  const types = prefs.filter((t) => CATALOG_FLAT.some((it: AnyRec) => it.type === t) || t.startsWith("dt"));
  const fallback = ["box", "cylinder", "sphere", "cone", "torus"];
  const baseTypes = types.length >= 4 ? types : [...types, ...fallback];
  const targetCount = Math.max(1, Number(meta?.previewCount) || 20);
  const modelCount = Math.max(1, targetCount - (meta?.name ? 1 : 0));
  const useTypes = Array.from({ length: modelCount }, (_, i) => baseTypes[i % baseTypes.length]);
  const objects = useTypes.map((type, index) => {
    const cols = 5;
    const col = index % cols;
    const row = Math.floor(index / cols);
    const x = (col - (cols - 1) / 2) * 7;
    const z = (row - 0.5) * 7;
    const isGround = /Ground|Road|Park/.test(type);
    const y = isGround ? 0 : 1.2;
    const meta2 = get3DModelMeta(type);
    const scale = isGround ? 1.6 : 1;
    return create3DObject(type, {
      x,
      y,
      z,
      sx: scale,
      sy: scale,
      sz: scale,
      color: colorFor3DType(type, index),
      emissive: "#081828",
      metalness: 0.7,
      roughness: 0.2,
      name: meta2?.label || type,
      autoRotate: /Scan|Hologram/i.test(type),
      floatAnim: /Hologram|DataPanel|FlowLine/i.test(type)
    });
  });
  if (meta?.name) {
    objects.push(
      create3DObject("text3d", {
        name: `${meta.name}标题`,
        textContent: meta.name,
        x: 0,
        y: 9,
        z: -10,
        fontSize: 48,
        color: "#13c2c2",
        textBgColor: "#080e1acc"
      })
    );
  }
  return {
    version: 1,
    generator: "ISM3DEditor",
    objectCount: objects.length,
    sceneSettings,
    objects,
    sceneExtras: {
      ...JSON.parse(JSON.stringify(THREE_D_EXTRAS_DEFAULTS)),
      defaultCameraId: "cam-default",
      cameraViews: [
        {
          id: "cam-default",
          name: "全景视角",
          position: { x: 12, y: 10, z: 12 },
          target: { x: 0, y: 3, z: 0 },
          fov: 45
        }
      ]
    }
  };
}

function colorFor3DType(type: string, index: number): string {
  const palette = ["#4da6ff", "#4dffa6", "#ffaa4d", "#c17bff", "#ff7bb5", "#4dfff0", "#fffb4d", "#ff4d4f"];
  if (/dt|Scan|Hologram|Flow/i.test(type)) return "#13c2c2";
  return palette[index % palette.length];
}

/* ----------------------------- 2D 模板场景生成 ----------------------------- */

export function build2DTemplateScene(templateId: string, width = 1920, height = 1080): Display2DScene {
  const meta = TWO_D_TEMPLATES.find((t: AnyRec) => t.id === templateId) || TWO_D_TEMPLATES[0];
  const seed = String(meta?.id || "template");
  const makeCell = (shape: string, id: string, style: AnyRec, extra: AnyRec = {}) => {
    const detail = createDefaultDetail(shape);
    detail.name = extra.name || detail.name;
    detail.style = { ...detail.style, ...style, position: style.position || detail.style.position } as any;
    if (extra.style) detail.style = { ...detail.style, ...extra.style } as any;
    if (extra.dataBind) detail.dataBind = extra.dataBind;
    if (extra.active) detail.active = extra.active;
    if (extra.action) detail.action = extra.action;
    return {
      id,
      shape,
      position: { x: detail.style.position.x, y: detail.style.position.y },
      size: { width: detail.style.position.w, height: detail.style.position.h },
      angle: 0,
      zIndex: detail.style.zIndex,
      attrs: { body: { fill: detail.style.backColor } },
      data: { locked: false, editMode: true, IsToolBox: false, showDeviceUuid: false, UpdateNodeFlag: 0, detail }
    };
  };
  const layers: any[] = [
    makeCell("view-svg-rect", `${seed}-bg`, { position: { x: 0, y: 0, w: width, h: height }, backColor: "#061321", zIndex: 0 }),
    makeCell("view-svg-rect", `${seed}-header`, { position: { x: 0, y: 0, w: width, h: 88 }, backColor: "#0b1e3a", zIndex: 1 }),
    makeCell(
      "view-svg-text",
      `${seed}-title`,
      {
        position: { x: width / 2 - 400, y: 18, w: 800, h: 52 },
        text: meta?.name || "组态模板",
        fontSize: 38,
        fontWeight: 700,
        foreColor: "#d6f4ff",
        zIndex: 3
      },
      { name: "模板标题" }
    ),
    makeCell("dv-border-box-12", `${seed}-frame`, { position: { x: 560, y: 220, w: width - 600, h: 380 }, backColor: "transparent", zIndex: 2 }),
    makeCell("dv-decoration-7", `${seed}-deco`, { position: { x: 20, y: 100, w: 260, h: 36 }, backColor: "transparent", zIndex: 3 }),
    makeCell("ism-view-big-screen-vchart-line", `${seed}-trend`, { position: { x: 600, y: 260, w: width - 680, h: 320 }, zIndex: 4 }, { name: "实时趋势" }),
    makeCell("ism-view-big-screen-vchart-pie", `${seed}-pie`, { position: { x: 20, y: 620, w: 460, h: 360 }, zIndex: 4 }, { name: "占比分析" }),
    makeCell("ism-view-big-screen-basic-bar", `${seed}-bar`, { position: { x: 500, y: 620, w: 620, h: 360 }, zIndex: 4 }, { name: "分类统计" }),
    makeCell("view-data-table", `${seed}-table`, { position: { x: 1140, y: 620, w: width - 1170, h: 360 }, zIndex: 4 }, { name: "数据列表" })
  ];
  const kpiLabels = [
    ["设备总数", "128", "#1677ff", "156"],
    ["在线设备", "116", "#13c2c2", "122"],
    ["今日告警", "9", "#fa8c16", "238"],
    ["今日能耗", "1280", "#52c41a", "282"]
  ];
  kpiLabels.forEach(([label, value, color], i) => {
    layers.push(
      makeCell("ism-view-png-image", `${seed}-kpi-bg-${i}`, {
        position: { x: 20 + i * 246, y: 300, w: 224, h: 150 },
        backColor: "#0d2440",
        borderWidth: 1,
        borderColor: color,
        radius: 6,
        zIndex: 3
      }, { name: `${label}卡片` }),
      makeCell("view-svg-text", `${seed}-kpi-label-${i}`, {
        position: { x: 32 + i * 246, y: 316, w: 190, h: 30 },
        text: label,
        fontSize: 15,
        foreColor: "#9fc3e0",
        textAlign: "left",
        zIndex: 4
      }, { name: label }),
      makeCell("view-svg-text-status", `${seed}-kpi-val-${i}`, {
        position: { x: 32 + i * 246, y: 354, w: 190, h: 70 },
        text: value,
        fontSize: 40,
        fontWeight: 700,
        foreColor: color,
        textAlign: "left",
        zIndex: 4,
        diy: []
      }, {
        name: `${label}数值`,
        dataBind: [{ property: "value", dataName: `metric.${i}`, dataID: `dp-${i}`, isBandDevice: false, deviceSN: "" }],
        active: [
          {
            id: `status-${i}`,
            name: "数值映射",
            result: "",
            isExpression: false,
            condition: { ...DEFAULT_DATA_CONDITION, isBandDevice: false, operator: ">", OperatorValue: "0", StatusList: [{ value: "0", text: "0", color, image: "" }], PageList: [] }
          }
        ]
      })
    );
  });
  layers.push(
    makeCell("view-svg-button", `${seed}-btn`, {
      position: { x: width - 200, y: 22, w: 160, h: 44 },
      text: "进入监控",
      fontSize: 16,
      foreColor: "#ffffff",
      backColor: "#1677ff",
      radius: 6,
      zIndex: 4
    }, { name: "欢迎按钮" })
  );
  return {
    layer: {
      width,
      height,
      backColor: "#061321",
      backgroundImage: "",
      autoSize: true,
      Padding: true,
      ComponentAnimate: false,
      virtuallyKey: false
    },
    components: { cells: layers }
  };
}

export function getChartThemeList(): string[] {
  return ["dark", "default", "macarons", "walden", "purple-passion", "vintage", "chalk", "westeros", "wonderland", "essos", "shine", "roma", "infographic"];
}

export function getChartDataModes(): Array<{ value: string; label: string }> {
  return [
    { value: "static", label: "静态数据" },
    { value: "realtimeSnapshot", label: "实时快照" },
    { value: "realtimeTrend", label: "实时趋势" },
    { value: "history", label: "历史数据" },
    { value: "historyRealtime", label: "历史+实时" },
    { value: "historyAggregate", label: "历史聚合" }
  ];
}

export function getDiyTypeLabel(type: number): string {
  const map: Record<number, string> = {
    1: "数字",
    2: "颜色",
    3: "字体",
    4: "文本",
    5: "图片",
    6: "枚举",
    7: "浮点",
    8: "视频",
    9: "多行文本",
    10: "3D 模型",
    11: "脚本",
    12: "3D 模型库资源",
    13: "组态页面",
    14: "JSON",
    15: "分隔标题",
    30: "SQL 编辑器",
    31: "系统脚本",
    32: "SQL 报表模板"
  };
  return map[type] || `类型 ${type}`;
}

export function createDiyField(type: number, key = "field"): Display2DDiyField {
  switch (type) {
    case 1:
      return { name: "数值", type: 1, value: 0, key, min: 0, max: 100, step: 1 };
    case 2:
      return { name: "颜色", type: 2, value: "#1677ff", key };
    case 3:
      return { name: "字体", type: 3, value: "Microsoft YaHei", key };
    case 4:
      return { name: "文本", type: 4, value: "", key };
    case 5:
      return { name: "图片", type: 5, value: "", key };
    case 6:
      return { name: "枚举", type: 6, value: "", key, enumList: [] };
    case 7:
      return { name: "浮点", type: 7, value: 0, key, min: 0, max: 100, step: 0.1 };
    case 8:
      return { name: "视频", type: 8, value: "", key };
    case 9:
      return { name: "多行文本", type: 9, value: "", key };
    case 10:
      return { name: "3D 模型", type: 10, value: "", key };
    case 11:
      return { name: "脚本", type: 11, value: "", key };
    case 12:
      return { name: "3D 模型库资源", type: 12, value: "", key };
    case 13:
      return { name: "组态页面", type: 13, value: "", key };
    case 14:
      return { name: "JSON", type: 14, value: "{}", key };
    case 15:
      return { name: "分隔标题", type: 15, value: "", key };
    case 30:
      return { name: "SQL", type: 30, value: "", key };
    case 31:
      return { name: "系统脚本", type: 31, value: "", key };
    case 32:
      return { name: "SQL 报表模板", type: 32, value: "", key };
    default:
      return { name: "字段", type, value: "", key };
  }
}

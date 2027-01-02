/**
 * 2D / 3D 组态数据协议解析、归一化、序列化与旧数据迁移。
 * 写入只产出演示站原始协议；读取同时兼容演示站结构、历史嵌套 JSON 字符串与本地旧简化结构。
 */
import {
  createDefaultDetail,
  createDefault2DStyle,
  create3DObject,
  THREE_D_EXTRAS_DEFAULTS,
  THREE_D_OBJECT_DEFAULTS,
  THREE_D_SCENE_DEFAULTS
} from "./componentRegistry";
import type {
  AnyRec,
  Display2DDetail,
  Display2DLayer,
  Display2DPageModel,
  Display2DScene,
  Display3DPageModel,
  Display3DScene,
  Display3DSceneExtras,
  Display3DSceneSettings,
  ISM2DCell
} from "./legacyTypes";

export function makeId(prefix = "id"): string {
  return `${prefix}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
}

export function deepClone<T>(value: T): T {
  if (value === undefined) return value;
  try {
    return JSON.parse(JSON.stringify(value)) as T;
  } catch {
    return value;
  }
}

export function deepEqual(a: any, b: any): boolean {
  if (a === b) return true;
  if (typeof a !== typeof b) return false;
  if (a == null || b == null) return false;
  if (typeof a !== "object") return false;
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  if (Array.isArray(a)) {
    if (a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) if (!deepEqual(a[i], b[i])) return false;
    return true;
  }
  const ak = Object.keys(a);
  const bk = Object.keys(b);
  if (ak.length !== bk.length) return false;
  for (const key of ak) {
    if (!Object.prototype.hasOwnProperty.call(b, key)) return false;
    if (!deepEqual(a[key], b[key])) return false;
  }
  return true;
}

export function parseMaybeJson<T = any>(value: any, fallback: T): any {
  if (value === undefined || value === null || value === "") return fallback;
  if (typeof value !== "string") return value;
  let current: any = value;
  for (let i = 0; i < 5 && typeof current === "string"; i++) {
    const trimmed = current.trim();
    if (!trimmed) return fallback;
    try {
      current = JSON.parse(trimmed);
    } catch {
      return fallback;
    }
  }
  return current ?? fallback;
}

function num(value: any, fallback: number): number {
  if (value === null || value === undefined || value === "") return fallback;
  const n = Number(value);
  return Number.isFinite(n) ? n : fallback;
}

function text(value: any, fallback = ""): string {
  if (value === null || value === undefined) return fallback;
  if (typeof value === "string") return value;
  if (typeof value === "number" || typeof value === "boolean") return String(value);
  return fallback;
}

function bool(value: any, fallback: boolean): boolean {
  if (value === undefined || value === null || value === "") return fallback;
  if (typeof value === "boolean") return value;
  if (typeof value === "number") return value !== 0;
  const t = String(value).trim().toLowerCase();
  if (["1", "true", "yes", "on"].includes(t)) return true;
  if (["0", "false", "no", "off"].includes(t)) return false;
  return fallback;
}

function pick(obj: any, keys: string[], fallback?: any): any {
  if (!obj || typeof obj !== "object") return fallback;
  for (const key of keys) {
    const value = obj[key];
    if (value !== undefined && value !== null && value !== "") return value;
  }
  return fallback;
}

/* ------------------------------- 2D ------------------------------- */

export function createDefault2DLayer(overrides: AnyRec = {}): Display2DLayer {
  return {
    width: 1920,
    height: 1080,
    backColor: "#061321",
    backgroundImage: "",
    autoSize: true,
    Padding: true,
    ComponentAnimate: false,
    virtuallyKey: false,
    ...overrides
  };
}

export function normalize2DLayer(raw: any): Display2DLayer {
  const source = parseMaybeJson(raw, {}) || {};
  return {
    ...source,
    width: Math.max(64, Math.round(num(pick(source, ["width", "PageWidth"]), 1920))),
    height: Math.max(64, Math.round(num(pick(source, ["height", "PageHeight"]), 1080))),
    backColor: text(pick(source, ["backColor", "PageBackColor", "backgroundColor"]), "#061321"),
    backgroundImage: text(pick(source, ["backgroundImage", "PageBackImage", "backImage"]), ""),
    autoSize: bool(pick(source, ["autoSize", "AutoSize", "autoFit"]), true),
    Padding: bool(pick(source, ["Padding", "padding", "dragScale"], true), true),
    ComponentAnimate: bool(pick(source, ["ComponentAnimate", "componentAnimate"], false), false),
    virtuallyKey: bool(pick(source, ["virtuallyKey", "softKeyboard"], false), false)
  };
}

export function normalize2DStyle(shape: string, rawStyle: any): AnyRec {
  const base = createDefault2DStyle(shape);
  const source = rawStyle && typeof rawStyle === "object" ? rawStyle : {};
  const positionRaw = source.position && typeof source.position === "object" ? source.position : {};
  const isEdge = shape === "edge";
  const minSize = isEdge ? 0 : 4;
  const position = {
    x: num(positionRaw.x ?? source.x, base.position.x),
    y: num(positionRaw.y ?? source.y, base.position.y),
    w: Math.max(minSize, num(positionRaw.w ?? positionRaw.width ?? source.w ?? source.width, base.position.w)),
    h: Math.max(minSize, num(positionRaw.h ?? positionRaw.height ?? source.h ?? source.height, base.position.h))
  };
  const diy = Array.isArray(source.diy) ? deepClone(source.diy) : [];
  return {
    ...base,
    ...source,
    position,
    points: Array.isArray(source.points) ? source.points : base.points,
    BorderEdges: Array.isArray(source.BorderEdges) ? source.BorderEdges : base.BorderEdges,
    diy
  };
}

export function normalize2DDetail(shape: string, rawDetail: any, fallbackName?: string): Display2DDetail {
  const base = createDefaultDetail(shape);
  const source = rawDetail && typeof rawDetail === "object" ? rawDetail : {};
  const style = normalize2DStyle(shape, source.style);
  const animateRaw = source.animate && typeof source.animate === "object" ? source.animate : {};
  const result: Display2DDetail = {
    ...base,
    ...source,
    identifier: text(source.identifier ?? source.id, base.identifier),
    name: text(source.name, fallbackName ?? base.name),
    type: text(source.type, shape),
    isCanvas: bool(source.isCanvas, false),
    style,
    dataBind: Array.isArray(source.dataBind) ? deepClone(source.dataBind) : [],
    action: Array.isArray(source.action) ? deepClone(source.action) : [],
    active: Array.isArray(source.active) ? deepClone(source.active) : [],
    animate: {
      selected: Array.isArray(animateRaw.selected) ? animateRaw.selected : [],
      condition:
        animateRaw.condition && typeof animateRaw.condition === "object"
          ? deepClone(animateRaw.condition)
          : deepClone(base.animate.condition || {}),
      isExpression: bool(animateRaw.isExpression, false),
      animateList: Array.isArray(animateRaw.animateList) ? animateRaw.animateList : base.animate.animateList || [],
      animateElement: Array.isArray(animateRaw.animateElement) ? animateRaw.animateElement : [],
      ...(animateRaw.move ? { move: deepClone(animateRaw.move) } : {})
    }
  };
  return result;
}

/** 将旧简化结构（flat Display2DCell）转换为演示站 X6 cell。 */
function migrateLegacy2DCell(raw: AnyRec, index: number): ISM2DCell {
  const shape = text(pick(raw, ["shape", "type", "cellType", "widget"], "view-svg-rect"), "view-svg-rect");
  const detail = createDefaultDetail(shape);
  detail.name = text(pick(raw, ["name", "title", "label"]), detail.name);
  detail.style = {
    ...detail.style,
    position: {
      x: num(raw.x, 40 + (index % 8) * 24),
      y: num(raw.y, 40 + (index % 8) * 24),
      w: Math.max(4, num(pick(raw, ["width", "w"]), 160)),
      h: Math.max(4, num(pick(raw, ["height", "h"]), 80))
    },
    transform: num(pick(raw, ["rotation", "angle"]), 0),
    text: text(pick(raw, ["text", "content", "value", "label"]), ""),
    fontSize: num(raw.fontSize, detail.style.fontSize),
    foreColor: text(pick(raw, ["color", "textColor", "fontColor"]), detail.style.foreColor),
    backColor: text(pick(raw, ["bgColor", "backgroundColor", "fill"]), detail.style.backColor),
    borderColor: text(pick(raw, ["borderColor", "stroke"]), detail.style.borderColor),
    borderWidth: num(pick(raw, ["borderWidth", "strokeWidth"]), 0),
    radius: num(pick(raw, ["borderRadius", "radius"]), 0),
    opacity: Math.min(1, Math.max(0.05, num(raw.opacity, 1))),
    visible: bool(raw.visible, true) ? 1 : 0,
    zIndex: Math.round(num(raw.zIndex, index)),
    imageURL: text(pick(raw, ["imageUrl", "image", "src", "url"]), "")
  } as any;
  if (pick(raw, ["dataBinding", "binding", "variable", "dataSource", "tag"])) {
    detail.dataBind.push({
      property: "value",
      dataName: text(pick(raw, ["dataBinding", "binding", "variable", "dataSource", "tag"]), ""),
      dataID: "",
      isBandDevice: false,
      deviceSN: ""
    });
  }
  return {
    id: text(pick(raw, ["id", "cellId", "key", "uid"]), makeId("cell")),
    shape,
    position: { x: detail.style.position.x, y: detail.style.position.y },
    size: { width: detail.style.position.w, height: detail.style.position.h },
    angle: detail.style.transform || 0,
    zIndex: detail.style.zIndex,
    attrs: { body: { fill: detail.style.backColor } },
    data: {
      locked: false,
      editMode: true,
      IsToolBox: false,
      showDeviceUuid: false,
      UpdateNodeFlag: 0,
      detail
    }
  };
}

export function normalize2DCell(raw: any, index = 0): ISM2DCell {
  const source = raw && typeof raw === "object" ? raw : {};
  const rawDetail = source.data && typeof source.data === "object" ? source.data.detail : undefined;
  // 旧简化结构：无 data.detail 且以 x/y/width/height 存储
  if (!rawDetail && source.data === undefined && (source.x !== undefined || source.width !== undefined)) {
    return migrateLegacy2DCell(source, index);
  }
  const shape = text(pick(source, ["shape", "type"]), text(rawDetail?.type, "view-svg-rect"));
  const detail = normalize2DDetail(shape, rawDetail, text(source.name, undefined));
  const cellPos = source.position && typeof source.position === "object" ? source.position : {};
  const cellSize = source.size && typeof source.size === "object" ? source.size : {};
  // detail.style.position 为唯一真源；若缺失则以 X6 cell position/size 回填
  if (!rawDetail?.style?.position) {
    detail.style.position = {
      x: num(cellPos.x, detail.style.position.x),
      y: num(cellPos.y, detail.style.position.y),
      w: Math.max(4, num(cellSize.width, detail.style.position.w)),
      h: Math.max(4, num(cellSize.height, detail.style.position.h))
    };
  }
  const cell: ISM2DCell = {
    ...source,
    id: text(pick(source, ["id", "cellId", "key", "uid"]), makeId("cell")),
    shape,
    position: { x: detail.style.position.x, y: detail.style.position.y },
    size: { width: detail.style.position.w, height: detail.style.position.h },
    angle: num(source.angle, num(detail.style.transform, 0)),
    zIndex: Math.round(num(source.zIndex, num(detail.style.zIndex, index))),
    attrs: source.attrs && typeof source.attrs === "object" ? source.attrs : { body: { fill: detail.style.backColor } },
    data: {
      locked: bool(source.data?.locked, false),
      editMode: bool(source.data?.editMode, true),
      IsToolBox: bool(source.data?.IsToolBox, false),
      showDeviceUuid: bool(source.data?.showDeviceUuid, false),
      UpdateNodeFlag: num(source.data?.UpdateNodeFlag, 0),
      ...(source.data && typeof source.data === "object" ? source.data : {}),
      detail
    }
  };
  if (cell.shape === "edge" || source.source || source.target) {
    if (source.vertices) cell.vertices = deepClone(source.vertices);
    if (source.router) cell.router = deepClone(source.router);
    if (source.connector) cell.connector = deepClone(source.connector);
    if (source.source) cell.source = deepClone(source.source);
    if (source.target) cell.target = deepClone(source.target);
  }
  return cell;
}

function unwrap2DSource(raw: any): AnyRec {
  let source = parseMaybeJson(raw, {});
  if (!source || typeof source !== "object") source = {};
  if (source.LayerData || source.layerData) {
    const inner = parseMaybeJson(source.LayerData ?? source.layerData, {});
    if (inner && typeof inner === "object") {
      source = { ...source, ...inner, layer: inner.layer ?? source.layer, components: inner.components ?? source.components };
    }
  }
  if (source.saveData && typeof source.saveData === "object") {
    source = { ...source, ...source.saveData };
  }
  return source;
}

export function normalize2DPayload(raw: any, metaOverride: Partial<Display2DPageModel> = {}): Display2DPageModel {
  const source = unwrap2DSource(raw);
  const id = text(
    metaOverride.id ?? pick(source, ["PageId", "pageId", "page_id", "pageid", "pageUuid", "id"]),
    makeId("page")
  );
  const name = text(metaOverride.name ?? pick(source, ["PageName", "pageName", "page_name", "PageIDName", "name"]), "主页");
  const layerSource = pick(source, ["layer", "Layer", "layerData"], {});
  const layer = normalize2DLayer(layerSource);
  const componentsSource = parseMaybeJson(pick(source, ["components", "Components", "componentsData"], {}), {});
  let cellsRaw: any[] = [];
  if (Array.isArray(componentsSource)) cellsRaw = componentsSource;
  else if (Array.isArray(componentsSource?.cells)) cellsRaw = componentsSource.cells;
  else if (Array.isArray(componentsSource?.elements)) cellsRaw = componentsSource.elements;
  else if (typeof componentsSource?.cells === "string") {
    const parsed = parseMaybeJson(componentsSource.cells, []);
    cellsRaw = Array.isArray(parsed) ? parsed : [];
  }
  if (!cellsRaw.length && Array.isArray(source.cells)) cellsRaw = source.cells;
  const cells = (Array.isArray(cellsRaw) ? cellsRaw : []).map((cell, index) => normalize2DCell(cell, index));
  const page: Display2DPageModel = {
    id,
    name,
    isHome: bool(metaOverride.isHome ?? pick(source, ["IsHome", "isHome", "is_home"], false), false),
    isLogin: bool(metaOverride.isLogin ?? pick(source, ["IsLogin", "isLogin", "is_login"], false), false),
    sortOrder: Math.round(num(metaOverride.sortOrder ?? pick(source, ["SortOrder", "sortOrder", "sort_order"], 0), 0)),
    pageType: num(pick(source, ["PageType", "page_type"], 1), 1),
    layer: {
      ...layer,
      PageId: id,
      PageName: name,
      PageType: 1,
      IsLogin: bool(pick(source, ["IsLogin", "isLogin", "is_login"], false), false) ? 1 : 0,
      isHome: bool(pick(source, ["IsHome", "isHome", "is_home"], false), false) ? 1 : 0,
      modelId: text(pick(source, ["modelId", "model_id"]), undefined as any)
    },
    cells
  };
  return page;
}

export function createEmpty2DPage(id = makeId("page"), name = "主页", isHome = false): Display2DPageModel {
  return {
    id,
    name,
    isHome,
    isLogin: false,
    sortOrder: 0,
    pageType: 1,
    layer: {
      ...createDefault2DLayer(),
      PageId: id,
      PageName: name,
      PageType: 1,
      isHome: isHome ? 1 : 0,
      IsLogin: 0
    },
    cells: []
  };
}

export function serialize2DScene(layer: Display2DLayer, cells: ISM2DCell[]): Display2DScene {
  const cleanLayer = deepClone(layer);
  const cleanCells = deepClone(cells).map((cell) => {
    const clone: AnyRec = { ...cell };
    for (const key of Object.keys(clone)) {
      if (key.startsWith("__")) delete clone[key];
    }
    const pos = clone.data?.detail?.style?.position;
    if (pos && clone.shape !== "edge") {
      clone.position = { x: num(pos.x, 0), y: num(pos.y, 0) };
      clone.size = { width: Math.max(4, num(pos.w, 160)), height: Math.max(4, num(pos.h, 80)) };
      clone.angle = num(clone.data?.detail?.style?.transform, num(clone.angle, 0));
      clone.zIndex = Math.round(num(clone.data?.detail?.style?.zIndex, num(clone.zIndex, 0)));
      clone.attrs = { ...(clone.attrs || {}), body: { ...(clone.attrs?.body || {}), fill: clone.data?.detail?.style?.backColor } };
    }
    if (clone.data?.detail?.style) {
      const style = clone.data.detail.style;
      delete style.__editing;
    }
    return clone as ISM2DCell;
  });
  return { layer: cleanLayer, components: { cells: cleanCells } };
}

export function serialize2DPayload(page: Display2DPageModel, modelId = ""): AnyRec {
  const scene = serialize2DScene(page.layer, page.cells);
  const layer = {
    ...scene.layer,
    PageId: page.id,
    PageName: page.name,
    PageType: 1,
    IsLogin: page.isLogin ? 1 : 0,
    isHome: page.isHome ? 1 : 0,
    modelId: modelId || text(page.layer.modelId, "")
  };
  return {
    uuid: modelId || text(page.layer.modelId, ""),
    PageType: 1,
    LayerData: {
      layer,
      components: scene.components
    }
  };
}

/* ------------------------------- 3D ------------------------------- */

export function createDefault3DSettings(overrides: AnyRec = {}): Display3DSceneSettings {
  const base = deepClone(THREE_D_SCENE_DEFAULTS);
  const light = (overrides.lightSettings && typeof overrides.lightSettings === "object" ? overrides.lightSettings : {}) as AnyRec;
  return {
    ...base,
    ...deepClone(overrides),
    lightSettings: { ...base.lightSettings, ...deepClone(light) }
  };
}

export function normalize3DSettings(raw: any): Display3DSceneSettings {
  const source = parseMaybeJson(raw, {}) || {};
  const base = createDefault3DSettings();
  const light = parseMaybeJson(source.lightSettings, {}) || {};
  return {
    ...base,
    ...source,
    size: Math.max(10, Math.min(2000, num(source.size ?? source.gridSize, base.size))),
    divisions: Math.max(2, Math.min(400, Math.round(num(source.divisions ?? source.gridDivisions, base.divisions)))),
    colorCenterLine: text(source.colorCenterLine ?? source.gridColorCenterLine, base.colorCenterLine),
    colorGrid: text(source.colorGrid ?? source.gridColorGrid, base.colorGrid),
    backgroundColor: text(source.backgroundColor, base.backgroundColor),
    backgroundColor2: text(source.backgroundColor2, base.backgroundColor2),
    backgroundMode: text(source.backgroundMode, base.backgroundMode) || "gradient",
    backgroundImage: text(source.backgroundImage, ""),
    sceneEnvironmentPreset: text(source.sceneEnvironmentPreset, base.sceneEnvironmentPreset),
    environmentPreset: text(source.environmentPreset, base.environmentPreset),
    skyboxEnabled: bool(source.skyboxEnabled, base.skyboxEnabled),
    skyboxPreset: text(source.skyboxPreset, base.skyboxPreset),
    skyboxImage: text(source.skyboxImage, ""),
    skyboxHdri: text(source.skyboxHdri, ""),
    groundEnabled: bool(source.groundEnabled, base.groundEnabled),
    groundStyle: text(source.groundStyle, base.groundStyle),
    sectionLength: num(source.sectionLength, base.sectionLength),
    sectionWidth: num(source.sectionWidth, base.sectionWidth),
    sectionHeight: num(source.sectionHeight, base.sectionHeight),
    tunnelRadius: num(source.tunnelRadius, base.tunnelRadius),
    lightingPreset: text(source.lightingPreset, base.lightingPreset),
    floorReflection: text(source.floorReflection, base.floorReflection),
    enhanceDepth: bool(source.enhanceDepth, base.enhanceDepth),
    modelOptimize: bool(source.modelOptimize, base.modelOptimize),
    lightSettings: {
      envIntensity: num(light.envIntensity, base.lightSettings.envIntensity),
      ambientColor: text(light.ambientColor, base.lightSettings.ambientColor),
      ambientIntensity: num(light.ambientIntensity, base.lightSettings.ambientIntensity),
      directionalColor: text(light.directionalColor, base.lightSettings.directionalColor),
      directionalIntensity: num(light.directionalIntensity, base.lightSettings.directionalIntensity)
    }
  };
}

export function normalize3DExtras(raw: any): Display3DSceneExtras {
  const source = parseMaybeJson(raw, {}) || {};
  return {
    ...deepClone(THREE_D_EXTRAS_DEFAULTS),
    ...deepClone(source),
    cameraViews: Array.isArray(source.cameraViews) ? deepClone(source.cameraViews) : [],
    eventFlows: Array.isArray(source.eventFlows) ? deepClone(source.eventFlows) : [],
    timelineTracks: Array.isArray(source.timelineTracks) ? deepClone(source.timelineTracks) : [],
    resourceLibrary: Array.isArray(source.resourceLibrary) ? deepClone(source.resourceLibrary) : []
  };
}

export function normalize3DObject(raw: any, index = 0): AnyRec {
  const source = raw && typeof raw === "object" ? raw : {};
  const type = text(pick(source, ["type", "shape", "modelType"], "box"), "box");
  const meta = source.typeName ? { type } : { type };
  const base = create3DObject(type, { ...meta });
  const position = Array.isArray(source.position) ? source.position : [];
  const rotation = Array.isArray(source.rotation) ? source.rotation : [];
  const scaleRaw = source.scale;
  const scaleArr = Array.isArray(scaleRaw) ? scaleRaw : [];
  const uniform = typeof scaleRaw === "number" ? scaleRaw : undefined;
  const obj: AnyRec = {
    ...base,
    ...deepClone(source),
    id: text(pick(source, ["id", "objectId", "uuid", "key"]), makeId("obj")),
    type,
    name: text(pick(source, ["name", "title", "label"]), base.name),
    typeName: text(source.typeName, base.typeName),
    x: num(source.x ?? position[0], 0),
    y: num(source.y ?? position[1], base.y ?? 0),
    z: num(source.z ?? position[2], 0),
    rx: num(source.rx ?? source.rotationX ?? rotation[0], 0),
    ry: num(source.ry ?? source.rotationY ?? rotation[1], 0),
    rz: num(source.rz ?? source.rotationZ ?? rotation[2], 0),
    sx: num(source.sx ?? source.scaleX ?? scaleArr[0] ?? uniform, 1),
    sy: num(source.sy ?? source.scaleY ?? scaleArr[1] ?? uniform, 1),
    sz: num(source.sz ?? source.scaleZ ?? scaleArr[2] ?? uniform, 1),
    color: text(source.color ?? source.baseColor, base.color),
    opacity: Math.min(1, Math.max(0, num(source.opacity, 1))),
    metalness: num(source.metalness, num(THREE_D_OBJECT_DEFAULTS.metalness, 0.6)),
    roughness: num(source.roughness, num(THREE_D_OBJECT_DEFAULTS.roughness, 0.3)),
    visible: bool(source.visible, true),
    locked: bool(source.locked, false),
    modelPath: text(pick(source, ["modelPath", "modelUrl", "modelBase64"]), ""),
    modelUrl: text(pick(source, ["modelUrl", "modelPath"]), ""),
    modelName: text(source.modelName, ""),
    isExternalModel: bool(source.isExternalModel, type === "gltf"),
    materialOverridden: bool(source.materialOverridden, false),
    action: Array.isArray(source.action) ? deepClone(source.action) : [],
    dataFormat: text(source.dataFormat, "{value}"),
    bindTransform: text(source.bindTransform, "direct"),
    bindScale: num(source.bindScale, 1),
    bindOffset: num(source.bindOffset, 0),
    labelFaceCamera: bool(source.labelFaceCamera, true),
    labelFixedSize: bool(source.labelFixedSize, true),
    labelRenderMode: text(source.labelRenderMode, "component"),
    labelOpacity: num(source.labelOpacity, 1),
    labelFontFamily: text(source.labelFontFamily, "系统默认"),
    fontSize: num(source.fontSize, 48),
    textBgColor: text(source.textBgColor, "#00000000"),
    rotateSpeed: num(source.rotateSpeed, 1),
    rotateAxis: text(source.rotateAxis, "y"),
    floatRange: num(source.floatRange, 0.15),
    floatSpeed: num(source.floatSpeed, 2),
    blinkSpeed: num(source.blinkSpeed, 6),
    blinkMin: num(source.blinkMin, 0.2)
  };
  if (type === "dataText") {
    obj.positionBindings = obj.positionBindings || {
      x: { bindProp: "", bindTransform: "direct", bindScale: 1, bindOffset: 0 },
      y: { bindProp: "", bindTransform: "direct", bindScale: 1, bindOffset: 0 },
      z: { bindProp: "", bindTransform: "direct", bindScale: 1, bindOffset: 0 }
    };
  }
  if (type === "flowPipe") {
    obj.points = Array.isArray(source.points) ? deepClone(source.points) : obj.points;
    obj.startConnector = text(source.startConnector, obj.startConnector || "");
    obj.endConnector = text(source.endConnector, obj.endConnector || "");
    obj.startConnectorOffset = source.startConnectorOffset || { x: 0, y: 0, z: 0 };
    obj.endConnectorOffset = source.endConnectorOffset || { x: 0, y: 0, z: 0 };
    obj.radius = num(source.radius, 0.5);
    obj.flowSpeed = num(source.flowSpeed, 1);
    obj.flowDirection = text(source.flowDirection, "forward");
    obj.flowAnim = bool(source.flowAnim, true);
    obj.highlightColor = text(source.highlightColor, "#ff6a00");
    obj.flowDashLength = num(source.flowDashLength, 3);
  }
  if (type === "gltf" || obj.isExternalModel) {
    obj.gltfAnimationGroups = Array.isArray(source.gltfAnimationGroups) ? deepClone(source.gltfAnimationGroups) : [];
  }
  if (type === "light") {
    obj.lightType = text(source.lightType, "point");
    obj.lightIntensity = num(source.lightIntensity, 1);
    obj.lightDistance = num(source.lightDistance, 20);
    obj.lightAngle = num(source.lightAngle, Math.PI / 4);
  }
  return obj as any;
}

export function normalize3DScene(raw: any): Display3DScene {
  let top = parseMaybeJson(raw, {}) || {};
  // 兼容 { LayerData: { layer, components } } 包装
  if (top && typeof top === "object" && top.LayerData && !top.objects) {
    const inner = parseMaybeJson(top.LayerData, {});
    if (inner && typeof inner === "object") top = { ...top, ...inner };
  }
  // API 页面结构：{ layer, components: { objects, sceneSettings, sceneExtras } }
  const components = parseMaybeJson(pick(top, ["components", "Components", "componentsData"], {}), {}) || {};
  const sceneSource = components.objects || components.sceneSettings || components.sceneExtras ? components : top;
  const layerSource = parseMaybeJson(pick(top, ["layer", "Layer"], {}), {}) || {};
  const settingsRaw = pick(sceneSource, ["sceneSettings"], layerSource.sceneSettings ?? {});
  const sceneSettings = normalize3DSettings(settingsRaw);
  if (!sceneSettings.backgroundColor && layerSource.backColor) sceneSettings.backgroundColor = text(layerSource.backColor, sceneSettings.backgroundColor);
  const objectsRaw = Array.isArray(sceneSource.objects)
    ? sceneSource.objects
    : Array.isArray(sceneSource.cells)
      ? sceneSource.cells
      : [];
  const objects = objectsRaw.map((obj: any, index: number) => normalize3DObject(obj, index));
  const sceneExtras = normalize3DExtras(sceneSource.sceneExtras ?? top.sceneExtras ?? {});
  return {
    version: num(sceneSource.version, 1),
    generator: text(sceneSource.generator, "ISM3DEditor"),
    objectCount: objects.length,
    sceneSettings,
    objects,
    sceneExtras
  };
}

export function normalize3DPayload(raw: any, metaOverride: Partial<Display3DPageModel> = {}): Display3DPageModel {
  const top = parseMaybeJson(raw, {}) || {};
  const id = text(
    metaOverride.id ?? pick(top, ["PageId", "pageId", "page_id", "pageid", "pageUuid", "id"]),
    makeId("page")
  );
  const name = text(metaOverride.name ?? pick(top, ["PageName", "pageName", "page_name", "PageIDName", "name"]), "主页");
  const scene = normalize3DScene(top);
  return {
    id,
    name,
    isHome: bool(metaOverride.isHome ?? pick(top, ["IsHome", "isHome", "is_home"], false), false),
    isLogin: bool(metaOverride.isLogin ?? pick(top, ["IsLogin", "isLogin", "is_login"], false), false),
    sortOrder: Math.round(num(metaOverride.sortOrder ?? pick(top, ["SortOrder", "sortOrder", "sort_order"], 0), 0)),
    scene
  };
}

export function createEmpty3DPage(id = makeId("page"), name = "主页", isHome = false): Display3DPageModel {
  return {
    id,
    name,
    isHome,
    isLogin: false,
    sortOrder: 0,
    scene: {
      version: 1,
      generator: "ISM3DEditor",
      objectCount: 0,
      sceneSettings: createDefault3DSettings(),
      objects: [],
      sceneExtras: normalize3DExtras({})
    }
  };
}

export function serialize3DScene(scene: Display3DScene): AnyRec {
  const objects = deepClone(scene.objects).map((obj: AnyRec) => {
    const clone = { ...obj };
    for (const key of Object.keys(clone)) {
      if (key.startsWith("__")) delete clone[key];
    }
    const meta = normalize3DObject(clone);
    return meta;
  });
  return {
    version: 1,
    generator: "ISM3DEditor",
    objectCount: objects.length,
    sceneSettings: normalize3DSettings(scene.sceneSettings),
    objects,
    sceneExtras: normalize3DExtras(scene.sceneExtras)
  };
}

export function serialize3DPayload(page: Display3DPageModel, modelId = ""): AnyRec {
  const components = serialize3DScene(page.scene);
  return {
    uuid: modelId,
    PageType: 2,
    LayerData: {
      layer: { backColor: components.sceneSettings.backgroundColor || "#0b1a2b" },
      components
    }
  };
}

/* ----------------------------- 页面列表提取 ----------------------------- */

export function extractPageList(responseData: any): AnyRec[] {
  const data = parseMaybeJson(responseData, responseData);
  if (!data) return [];
  if (Array.isArray(data)) return data;
  if (Array.isArray(data.layer)) return data.layer;
  if (Array.isArray(data.pages)) return data.pages;
  if (Array.isArray(data.list)) return data.list;
  if (Array.isArray(data.Layer)) return data.Layer;
  if (data.data) {
    const nested = parseMaybeJson(data.data, data.data);
    if (Array.isArray(nested)) return nested;
    if (nested && typeof nested === "object") {
      if (Array.isArray(nested.layer)) return nested.layer;
      if (Array.isArray(nested.pages)) return nested.pages;
      if (Array.isArray(nested.list)) return nested.list;
    }
  }
  return [];
}

/* ----------------------------- 2D 编辑辅助 ----------------------------- */

export function create2DCellFromShape(shape: string, meta?: AnyRec, at?: { x: number; y: number }): ISM2DCell {
  const detail = createDefaultDetail(shape);
  if (meta?.isStaticAsset) {
    detail.name = String(meta.label || meta.text || shape);
    detail.style.imageURL = String(meta.imageURL || "");
    if (meta.staticDir === "page") {
      detail.style.position = { x: at?.x ?? 0, y: at?.y ?? 0, w: 480, h: 270 };
    } else {
      const w = 160;
      const h = 160;
      detail.style.position = { x: at?.x ?? 0, y: at?.y ?? 0, w, h };
    }
  } else if (meta?.text) {
    detail.name = String(meta.label || meta.text);
  }
  if (at) {
    detail.style.position.x = at.x;
    detail.style.position.y = at.y;
  }
  detail.style.zIndex = 1;
  const id = makeId("cell");
  return {
    id,
    shape,
    position: { x: detail.style.position.x, y: detail.style.position.y },
    size: { width: detail.style.position.w, height: detail.style.position.h },
    angle: 0,
    zIndex: detail.style.zIndex,
    attrs: { body: { fill: detail.style.backColor } },
    data: {
      locked: false,
      editMode: true,
      IsToolBox: false,
      showDeviceUuid: false,
      UpdateNodeFlag: 0,
      detail
    }
  };
}

export function clone2DCell(src: ISM2DCell, offset = 24): ISM2DCell {
  const clone = deepClone(src);
  clone.id = makeId("cell");
  clone.data.detail.style.position.x += offset;
  clone.data.detail.style.position.y += offset;
  clone.position = { x: clone.data.detail.style.position.x, y: clone.data.detail.style.position.y };
  clone.size = { width: clone.data.detail.style.position.w, height: clone.data.detail.style.position.h };
  return clone;
}

export function cellBounds(cell: ISM2DCell): { x: number; y: number; w: number; h: number } {
  const pos = cell.data.detail.style.position;
  return { x: num(pos.x, 0), y: num(pos.y, 0), w: Math.max(0, num(pos.w, 0)), h: Math.max(0, num(pos.h, 0)) };
}

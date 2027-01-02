#!/usr/bin/env node
/**
 * 导出演示站 2D / 3D 组态编辑器基准：
 *  - docs/alignment/editor-inventory.json           控件/工具/属性/模型/模板清单 + 样式类
 *  - docs/alignment/fixtures/display2d-demo.json    2D 真实协议夹具
 *  - docs/alignment/fixtures/display3d-demo.json    3D 真实协议夹具
 *  - FcxWeb/frontend/src/views/device/editor/shared/generated/editorReference.json
 *
 * 数据来源优先级：本地 .cache/alignment → 演示站静态资源（需可访问网络 / 本地代理）→ /tmp 缓存。
 */
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const OUT_DIR = path.join(ROOT, "docs/alignment");
const FIXTURE_DIR = path.join(OUT_DIR, "fixtures");
const CACHE_DIR = path.join(ROOT, ".cache/alignment");
const FRONTEND_GENERATED = path.join(ROOT, "FcxWeb/frontend/src/views/device/editor/shared/generated");
const DEMO = process.env.DEMO_BASE || "http://demo.ismctl.cn:8081";
const PROXY = process.env.DEMO_PROXY || "http://127.0.0.1:33211";

for (const dir of [OUT_DIR, FIXTURE_DIR, CACHE_DIR, FRONTEND_GENERATED]) fs.mkdirSync(dir, { recursive: true });

function curl(url) {
  const args = ["-s", "-m", "25", "-f", url];
  const withProxy = ["-s", "-m", "25", "-f", "-x", PROXY, url];
  for (const a of [args, withProxy]) {
    try {
      return execFileSync("curl", a, { encoding: "utf8", maxBuffer: 256 * 1024 * 1024 });
    } catch {
      // try next transport
    }
  }
  throw new Error(`download failed: ${url}`);
}

function loadSource(name, urls) {
  const cached = path.join(CACHE_DIR, name);
  if (fs.existsSync(cached) && fs.statSync(cached).size > 0) return fs.readFileSync(cached, "utf8");
  const tmp = path.join("/tmp", name);
  if (fs.existsSync(tmp) && fs.statSync(tmp).size > 0) {
    const text = fs.readFileSync(tmp, "utf8");
    fs.writeFileSync(cached, text);
    return text;
  }
  for (const url of urls) {
    try {
      const text = curl(url);
      if (text && text.length > 100) {
        fs.writeFileSync(cached, text);
        return text;
      }
    } catch {
      // next url
    }
  }
  return "";
}

function readChunk(name, fallbackNames = []) {
  const urls = [];
  for (const n of [name, ...fallbackNames]) {
    urls.push(`${DEMO}/static/js/${n}`);
  }
  return loadSource(name, urls);
}

function readCss(name, fallbackNames = []) {
  const urls = [];
  for (const n of [name, ...fallbackNames]) urls.push(`${DEMO}/static/css/${n}`);
  return loadSource(name, urls);
}

const sources = {
  js2dMain: readChunk("chunk-7bfa97bb.js", ["chunk-7bfa97bb.7efc92ab.js"]),
  js2dLib: readChunk("chunk-72e8c9a2.js", ["chunk-72e8c9a2.f756a778.js"]),
  js3d: readChunk("chunk-e65136da.js", ["chunk-e65136da.0745874f.js"]),
  css2d: readCss("chunk-7bfa97bb.css", ["chunk-7bfa97bb.cbe12929.css"]),
  css3d: readCss("chunk-e65136da.css", ["chunk-e65136da.856ed34f.css"])
};

/* ------------------------------ 通用解析辅助 ------------------------------ */

function matchBalanced(text, openIndex) {
  const open = text[openIndex];
  const close = open === "[" ? "]" : "}";
  let depth = 0;
  let quote = null;
  let escaped = false;
  for (let i = openIndex; i < text.length; i++) {
    const ch = text[i];
    if (quote) {
      if (escaped) escaped = false;
      else if (ch === "\\") escaped = true;
      else if (ch === quote) quote = null;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === "`") {
      quote = ch;
      continue;
    }
    if (ch === open) depth++;
    else if (ch === close) {
      depth--;
      if (depth === 0) return text.slice(openIndex, i + 1);
    }
  }
  return "";
}

function stripComments(src) {
  return src.replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|[^:])\/\/[^\n"'`]*/g, "$1");
}

function uniq(list) {
  return [...new Set(list)];
}

/* ------------------------------ 2D 编辑器基准 ------------------------------ */

const GROUP3D_LABELS = {
  basicGeometry: "基础几何",
  pumpValvePipe: "泵阀管道",
  containerTank: "储罐容器",
  heatExchange: "换热设备",
  conveyStorage: "输送存储",
  instrumentMeter: "仪表面板",
  pipeSupport: "管道支架",
  otherEquipment: "其他设备",
  smartCity: "智慧城市",
  basicComponents: "基础组件",
  externalModels: "外部模型",
  digitalTwinEffects: "数字孪生特效",
  box: "立方体",
  sphere: "球体",
  cylinder: "圆柱体",
  cone: "圆锥体",
  torus: "圆环体",
  plane: "平面",
  pipe: "直管",
  elbow: "弯头",
  teePipe: "三通",
  crossPipe: "四通",
  reducerPipe: "变径管",
  pipeCap: "管帽",
  flange: "法兰",
  valve: "阀门",
  ballValve: "球阀",
  butterflyValve: "蝶阀",
  checkValve: "止回阀",
  safetyValve: "安全阀",
  gateValve: "闸阀",
  pump: "离心泵",
  centrifugalPump: "离心泵(立式)",
  gearPump: "齿轮泵",
  motor: "电机",
  fan: "风机",
  coolingFanUnit: "冷却风机",
  compressor: "压缩机",
  tank: "储罐",
  pressureVessel: "压力容器",
  reactor: "反应釜",
  boiler: "锅炉",
  bufferTank: "缓冲罐",
  mixingTank: "搅拌罐",
  airReceiver: "储气罐",
  silo: "料仓",
  hopper: "料斗",
  heatExchanger: "换热器",
  condenser: "冷凝器",
  evaporator: "蒸发器",
  coolingTower: "冷却塔",
  separator: "分离器",
  mixer: "混合器",
  cyclone: "旋风分离器",
  filterUnit: "过滤器",
  dustCollector: "除尘器",
  scrubber: "洗涤塔",
  dryer: "干燥机",
  furnace: "加热炉",
  chimney: "烟囱",
  conveyor: "皮带输送机",
  screwConveyor: "螺旋输送机",
  bucketElevator: "斗式提升机",
  bin: "料箱",
  funnel: "漏斗",
  gauge: "压力表",
  sensor: "传感器",
  thermometer: "温度计",
  pressureGauge: "压力表",
  flowMeter: "流量计",
  levelGauge: "液位计",
  pipeBracket: "管道支架",
  flare: "火炬",
  silencer: "消音器",
  building: "厂房",
  apartment: "住宅楼",
  factoryBld: "工厂建筑",
  streetLight: "路灯",
  trafficLight: "红绿灯",
  bridge: "桥梁",
  tunnel: "隧道",
  road: "道路",
  parkingSpot: "停车位",
  busStop: "公交站",
  bench: "长椅",
  trashBin: "垃圾桶",
  cityTree: "行道树",
  fountain: "喷泉",
  surveilCam: "监控摄像头",
  billboard: "广告牌",
  solarPanel: "光伏板",
  windTurbine: "风力发电机",
  telecomTower: "通信塔",
  manhole: "井盖",
  hydrant: "消防栓",
  bollard: "路桩",
  flagpole: "旗杆",
  text3dLabel: "3D文字",
  image3dLabel: "3D图片",
  textPlain3dLabel: "3D平面文字",
  dataTextLabel: "3D数据文字",
  uiLabelLabel: "UI标签",
  uiImageLabel: "UI图片",
  video3dLabel: "3D视频",
  webEmbedLabel: "网页嵌入",
  loadModelLabel: "加载外部模型"
};

function extract3DCatalog(src) {
  const start = src.indexOf('var A=[{name:u("basicGeometry")');
  if (start < 0) return [];
  const open = src.indexOf("[", start);
  const literal = matchBalanced(src, open);
  if (!literal) return [];
  let groups = [];
  try {
    const fn = new Function("u", `return ${stripComments(literal)}`);
    groups = fn((key) => GROUP3D_LABELS[key] || key);
  } catch (err) {
    console.warn("[extract] 3D catalog eval failed:", err.message);
    return [];
  }
  return groups.map((g) => ({
    name: GROUP3D_LABELS[g.name] || g.name,
    key: Object.keys(GROUP3D_LABELS).find((k) => GROUP3D_LABELS[k] === g.name && /^[a-zA-Z]/.test(k)) || g.name,
    items: g.items.map((it) => ({
      type: it.type,
      label: GROUP3D_LABELS[it.label] || it.label,
      typeName: it.typeName,
      icon: it.icon,
      color: it.color
    }))
  }));
}

function extract3DTemplates(src) {
  const matches = [
    ...src.matchAll(/\{id:"([a-z0-9-]+)",name:"([^"]+)",icon:"([^"]+)",category:"([^"]+)",description:"([^"]*)"/g)
  ];
  const seen = new Map();
  for (const m of matches) {
    if (!seen.has(m[1])) {
      seen.set(m[1], {
        id: m[1],
        name: m[2],
        icon: m[3],
        category: m[4],
        description: m[5]
      });
    }
  }
  return [...seen.values()];
}

const TOOLBAR_GROUPS_2D = [
  {
    key: "file",
    className: "toolbar-group-file",
    buttons: [
      { key: "Import", icon: "icon-daoru", action: "import" },
      { key: "Export", icon: "icon-peizhidaochu", action: "export" },
      { key: "Save", icon: "icon-baocun", action: "save" },
      { key: "DownloadLvgl", label: "下载到LVGL运行时", icon: "download", action: "lvgl" }
    ]
  },
  {
    key: "assets",
    className: "toolbar-group-assets",
    buttons: [
      { key: "PicTemplete", icon: "icon-tupian", action: "gallery" },
      { key: "Template2D.title", icon: "appstore", action: "template2d" },
      { key: "View", icon: "icon-yunhang", action: "preview" }
    ]
  },
  {
    key: "edit",
    className: "toolbar-group-edit",
    buttons: [
      { key: "aiSceneTitle", icon: "thunderbolt", action: "aiScene" },
      { key: "Delete", icon: "icon-shanchu", action: "delete" },
      { key: "Format", icon: "icon-geshishua", action: "formatPainter" },
      { key: "Undo", icon: "icon-jurassic_laststep", action: "undo" },
      { key: "Redo", icon: "icon-jurassic_nextstep", action: "redo" }
    ]
  },
  {
    key: "zoom",
    className: "toolbar-group-zoom",
    buttons: [
      { key: "ZoomOut", icon: "icon-suoxiao", action: "zoomOut" },
      { key: "Zoom", control: "zoomSelect", action: "zoom" },
      { key: "ZoomIn", icon: "icon-fangda", action: "zoomIn" }
    ]
  },
  {
    key: "layer",
    className: "toolbar-group-layer",
    buttons: [
      { key: "MoveUpOneIndex", icon: "icon-shangyiyiceng1", action: "moveUp" },
      { key: "MoveDownOneIndex", icon: "icon-xiayiyiceng2", action: "moveDown" },
      { key: "MoveFront", icon: "icon-zhiding", action: "moveFront" },
      { key: "MoveBack", icon: "icon-zhidi", action: "moveBack" }
    ]
  },
  {
    key: "transform",
    className: "toolbar-group-transform",
    buttons: [
      { key: "Canvas.menu.Revolve", icon: "icon-shunshizhen", action: "rotateCw" },
      { key: "Canvas.menu.Reverse", icon: "icon-nishizhen", action: "rotateCcw" },
      { key: "Canvas.menu.FlipVertical", icon: "icon-chuizhifanzhuan", action: "flipVertical" },
      { key: "Canvas.menu.FlipHorizontally", icon: "icon-shuipingfanzhuan", action: "flipHorizontal" }
    ]
  },
  {
    key: "align",
    className: "toolbar-group-align",
    buttons: [
      { key: "Canvas.menu.VerticalEquidistant", icon: "icon-chuizhidengju", action: "distributeVertical" },
      { key: "Canvas.menu.HorizontalEquidistant", icon: "icon-shuipingdengju", action: "distributeHorizontal" },
      { key: "Canvas.menu.topAlign", icon: "icon-shangduiqi", action: "alignTop" },
      { key: "Canvas.menu.bottomAlign", icon: "icon-xiaduiqi", action: "alignBottom" },
      { key: "Canvas.menu.rightAlign", icon: "icon-youduiqi", action: "alignRight" },
      { key: "Canvas.menu.leftAlign", icon: "icon-zuoduiqi", action: "alignLeft" }
    ]
  },
  {
    key: "select",
    className: "toolbar-group-select",
    buttons: [
      { key: "Canvas.menu.AllSelect", icon: "icon-quanxuan", action: "selectAll" },
      { key: "Canvas.menu.Lock", icon: "icon-suoding", action: "lock" },
      { key: "Canvas.menu.UnLockAll", icon: "icon-jiesuo", action: "unlockAll" }
    ]
  },
  {
    key: "combine",
    className: "toolbar-group-combine",
    buttons: [
      { key: "Canvas.menu.GroupTogether", icon: "icon-zuhe", action: "group" },
      { key: "Canvas.menu.UnGroup", icon: "icon-quxiaozuhe", action: "ungroup" }
    ]
  }
];

const CONTEXT_MENU_2D = [
  "Paste",
  "Copy",
  "Delete",
  "Lock",
  "UnLock",
  "PageAttr",
  "Group",
  "GroupTogether",
  "UnGroup",
  "AllSelect",
  "topAlign",
  "bottomAlign",
  "leftAlign",
  "rightAlign",
  "VerticalEquidistant",
  "HorizontalEquidistant",
  "Revolve",
  "Reverse",
  "FlipVertical",
  "FlipHorizontally",
  "ConnectShow",
  "ConnectHide",
  "AuxiliaryLine",
  "AuxiliaryLineClose",
  "ShowMinMap",
  "HideMinMap",
  "DeleteVertex"
];

const LEFT_MENUS_2D = [
  { key: "ISMResources", titleKey: "PageIcoTitle", icon: "icon-iconset0335" },
  { key: "ISMToolBox", titleKey: "ToolIcoTitle", icon: "icon-zuhe" },
  { key: "ISMPageCanvas", titleKey: "ToolIcoPageCanvasTitle", icon: "icon-pingmu" },
  { key: "ISMDiyToolBox", titleKey: "ToolIcoDiyTitle", icon: "icon-diy" },
  { key: "ISMMESToolBox", titleKey: "ToolIcoMESTitle", icon: "icon-mes" },
  { key: "ISMBigScreenChartBox", titleKey: "ToolIcoBigScreenChartTitle", icon: "icon-chart-big-screen" }
];

const TOOLBOX_GROUPS_2D = [
  "Base",
  "Video",
  "login",
  "Diagram",
  "Map",
  "HistoryCharts",
  "Charts",
  "MesStandard",
  "Arrows",
  "Electric",
  "bigScreen.Container",
  "bigScreen.Decorate",
  "bigScreen.BackgroundBar",
  "bigScreen.Edging1",
  "bigScreen.Edging2",
  "bigScreen.Edging3",
  "bigScreen.3D_MODEL",
  "bigScreen.TeIcon",
  "bigScreen.Illustration",
  "device.Container",
  "HVAC",
  "ElectricMachinery",
  "Fan",
  "Mercury",
  "Blender",
  "webComponentGroup"
];

const SYSTEM_IMAGE_GROUPS_2D = [
  "Button",
  "SafeImage",
  "WasteWaterTreatment",
  "Icon",
  "Background",
  "Switch"
];

const DI_TYPES_2D = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 30, 31, 32];

const BIG_SCREEN_CHARTS_2D = [
  "vchart-area",
  "vchart-line",
  "vchart-bar",
  "vchart-pie",
  "vchart-stacked-bar",
  "vchart-horizontal-bar",
  "vchart-grouped-bar",
  "vchart-percent-area",
  "vchart-scatter",
  "vchart-funnel",
  "vchart-word-cloud",
  "area",
  "line",
  "bar",
  "pie",
  "ring-pie",
  "stacked-bar",
  "horizontal-bar",
  "grouped",
  "percent-area",
  "dual-gradient-area-line",
  "linear-gradient-line",
  "gradient-bar",
  "gradient-area-line",
  "ranking",
  "gauge",
  "progress",
  "liquid-fill",
  "radar",
  "funnel",
  "word-cloud",
  "heatmap",
  "sankey",
  "treemap",
  "graph",
  "scatter",
  "bar-line",
  "capsule",
  "logarithmic-regression-scatter"
];

const TEMPLATES_2D = [
  { id: "drainage-flood-control", name: "智慧城市排水防涝", category: "智慧城市", description: "排水防涝一张图：液位/流量监测、泵站状态与告警列表" },
  { id: "pv-storage-charging-energy", name: "光伏储能充电", category: "能源电力", description: "光储充一体化监控：发电曲线、储能 SOC、充电桩状态" },
  { id: "factory-dashboard", name: "智慧工厂监控", category: "工业制造", description: "产线设备运行状态、产量趋势与能耗监控" },
  { id: "power-room", name: "配电房监控", category: "能源电力", description: "配电房回路状态、温湿度、电流电压趋势" },
  { id: "energy-overview", name: "能耗总览", category: "能源电力", description: "分项能耗占比、趋势与同环比分析" },
  { id: "crushing-line", name: "破碎产线", category: "工业制造", description: "破碎机/皮带机流程与运行参数总览" },
  { id: "water-treatment", name: "水处理工艺", category: "水利水务", description: "水处理工艺流程、池体液位与水质指标" },
  { id: "chiller-plant", name: "冷站监控", category: "暖通空调", description: "冷冻站主机/水泵/冷却塔运行与能效" },
  { id: "warehouse-logistics", name: "仓储物流", category: "仓储物流", description: "库位占用、出入库趋势与 AGV 状态" }
];

const FONTS_2D = [
  "Microsoft YaHei",
  "SimSun",
  "SimHei",
  "KaiTi",
  "FangSong",
  "Arial",
  "Helvetica",
  "Verdana",
  "Tahoma",
  "Georgia",
  "Times New Roman",
  "Courier New",
  "PingFang SC",
  "Source Han Sans CN",
  "DIN",
  "Digital-7"
];

const EVENTS = ["click", "dblclick", "mousedown", "mouseup", "mouseenter", "mouseleave"];
const ACTIONS = ["link", "SetValue", "visible", "SysScript", "DeviceView", "RestApi", "Animation"];
const ACTIONS_3D = ["link", "SetValue", "visible", "SysScript", "RestApi", "Animation"];
const OPERATORS = ["==", ">", ">=", "<", "<=", "<>", "!=", "<!>"];

function extract2DComponents(src) {
  const comps = new Map();
  const nameRe = /name:"([a-zA-Z][a-zA-Z0-9_-]+)"/g;
  const matches = [...src.matchAll(nameRe)].filter((m) =>
    /^(view|ism|dv|vchart|chart|big-screen)/.test(m[1])
  );
  for (let idx = 0; idx < matches.length; idx++) {
    const m = matches[idx];
    const name = m[1];
    if (comps.has(name)) continue;
    const next = matches[idx + 1];
    const segment = src.slice(m.index, Math.min(src.length, next ? next.index : m.index + 16000));
    const bi = segment.indexOf("base:{");
    if (bi < 0) continue;
    const literal = matchBalanced(segment, segment.indexOf("{", bi));
    if (!literal) continue;
    let base = null;
    try {
      base = new Function(`return ${stripComments(literal)}`)();
    } catch {
      continue;
    }
    if (!base || !base.text) continue;
    const style = base.info && base.info.style ? base.info.style : null;
    const hasImageIcon = typeof base.icon === "string" && base.icon.startsWith("data:");
    comps.set(name, {
      name,
      text: base.text,
      icon: hasImageIcon ? "" : base.icon || "",
      isImageIcon: hasImageIcon,
      isFontIcon: !!base.isFontIcon,
      infoType: base.info ? base.info.type : "",
      defaultStyle: style
        ? {
            position: style.position || { x: 0, y: 0, w: 160, h: 80 },
            visible: style.visible !== undefined ? style.visible : 1,
            backColor: style.backColor,
            foreColor: style.foreColor,
            fontSize: style.fontSize,
            fontFamily: style.fontFamily,
            textAlign: style.textAlign,
            text: style.text,
            zIndex: style.zIndex,
            transform: style.transform,
            diyKeys: Array.isArray(style.diy) ? style.diy.map((d) => ({ key: d.key, name: d.name, type: d.type, value: d.value })) : []
          }
        : null,
      infoKeys: base.info ? Object.keys(base.info) : [],
      defaultActive: base.info && Array.isArray(base.info.active) ? base.info.active : [],
      defaultDataBind: base.info && Array.isArray(base.info.dataBind) ? base.info.dataBind : [],
      defaultAnimate: base.info ? base.info.animate || null : null,
      defaultAction: base.info && Array.isArray(base.info.action) ? base.info.action : []
    });
  }
  return [...comps.values()];
}

function fallbackComponent(name, text) {
  return {
    name,
    text,
    icon: "",
    isImageIcon: false,
    isFontIcon: true,
    infoType: "image",
    defaultStyle: {
      position: { x: 0, y: 0, w: 160, h: 100 },
      visible: 1,
      backColor: "transparent",
      zIndex: -1,
      transform: 0,
      diyKeys: []
    },
    infoKeys: ["type", "action", "dataBind", "animate", "style"],
    defaultActive: [],
    defaultDataBind: [],
    defaultAnimate: null,
    defaultAction: []
  };
}

function extractCssClasses(css) {
  const cls = new Set();
  for (const m of css.matchAll(/\.([a-zA-Z][a-zA-Z0-9_-]+)/g)) cls.add(m[1]);
  return [...cls].sort();
}

const components2dRaw = extract2DComponents(sources.js2dLib);
const components2dMap = new Map(components2dRaw.map((c) => [c.name, c]));
// 补齐在独立分包中定义、主库扫描不到的 2D 组件
const EXTRA_2D = [
  ["ism-view-png-image", "configComponent.image.Text"],
  ["ism-view-chart-big-screen-core", "displayConfig.ToolBox.BigScreenCharts.title"],
  ["ism-view-big-screen-vchart-grouped-bar", "displayConfig.ToolBox.BigScreenCharts.Line"],
  ["ism-view-big-screen-radar", "displayConfig.ToolBox.BigScreenCharts.Relation"],
  ["ism-view-big-screen-ranking-bar", "displayConfig.ToolBox.BigScreenCharts.Bar"],
  ["ism-view-big-screen-bar-line", "displayConfig.ToolBox.BigScreenCharts.Bar"],
  ["ism-view-big-screen-vchart-scatter", "displayConfig.ToolBox.BigScreenCharts.Scatter"],
  ["ism-view-big-screen-liquid-fill", "displayConfig.ToolBox.BigScreenCharts.Indicator"],
  ["view-svg-map-gis", "configComponent.Map.GISMap.title"],
  ["view-svg-map-indoor", "configComponent.Map.PlaneMap.title"],
  ["ism-mes-table", "displayConfig.ToolBox.MesStandard.title"],
  ["ism-remote-component", "displayConfig.ToolBox.webComponentGroup"]
];
for (const [name, text] of EXTRA_2D) {
  if (!components2dMap.has(name)) components2dMap.set(name, fallbackComponent(name, text));
}
const components2d = [...components2dMap.values()];

/* ------------------------------ 3D 场景设置 / 对象默认值 ------------------------------ */

const SCENE_SETTINGS_DEFAULTS = {
  size: 260,
  divisions: 100,
  colorCenterLine: "#74d9ef",
  colorGrid: "#4f7e89",
  backgroundColor: "#e3eeee",
  backgroundColor2: "#c7d2ce",
  backgroundImage: "",
  backgroundMode: "gradient",
  sceneEnvironmentPreset: "clearSky",
  environmentPreset: "sky",
  skyboxEnabled: true,
  skyboxPreset: "blueSky",
  skyboxImage: "",
  skyboxHdri: "",
  groundEnabled: true,
  groundStyle: "slate",
  sectionLength: 220,
  sectionWidth: 36,
  sectionHeight: 18,
  tunnelRadius: 18,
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

const SCENE_SETTINGS_TABS = {
  basic: ["size", "divisions", "colorCenterLine", "colorGrid"],
  environment: [
    "sceneEnvironmentPreset",
    "environmentPreset",
    "skyboxEnabled",
    "skyboxPreset",
    "skyboxImage",
    "skyboxHdri",
    "groundEnabled",
    "groundStyle",
    "sectionLength",
    "sectionWidth",
    "sectionHeight",
    "tunnelRadius"
  ],
  lighting: ["lightingPreset", "floorReflection", "enhanceDepth", "modelOptimize", "lightSettings"],
  background: ["backgroundMode", "backgroundColor", "backgroundColor2", "backgroundImage"],
  grid: ["size", "divisions", "colorCenterLine", "colorGrid"]
};

const LIGHT_SETTINGS_FIELDS = [
  { key: "envIntensity", min: 0, max: 5, step: 0.1 },
  { key: "ambientColor", type: "color" },
  { key: "ambientIntensity", min: 0, max: 3, step: 0.1 },
  { key: "directionalColor", type: "color" },
  { key: "directionalIntensity", min: 0, max: 3, step: 0.1 }
];

const INSPECT_METRICS = [
  "totalObjects",
  "externalModels",
  "animatedObjects",
  "hiddenObjects",
  "lockedObjects",
  "invalidKeyframes",
  "invalidEvents",
  "resourceLibraryCount"
];

const INSPECT_ACTIONS = ["showAll", "unlockAll", "cleanInvalidKeyframes", "cleanInvalidEvents"];

const OBJECT_DEFAULTS_3D = {
  sx: 1,
  sy: 1,
  sz: 1,
  color: "#4a90d9",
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
  materialOverridden: false,
  is2DComponent: false,
  isExternalModel: false,
  isBackground: false,
  labelOpacity: 1,
  labelFontFamily: "系统默认",
  labelFaceCamera: true,
  labelFixedSize: true,
  labelRenderMode: "component",
  labelShowBorder: false,
  labelBorderWidth: 1,
  labelBorderColor: "#ffffff",
  labelPixelHeight: 36,
  textBgOpacity: 1,
  mediaWidth: 320,
  mediaAspect: 1.6,
  mediaAutoplay: true,
  mediaLoop: true,
  mediaMuted: true,
  radius: 0.5,
  flowSpeed: 1,
  flowDirection: "forward",
  flowAnim: true,
  highlightColor: "#ff6a00",
  flowDashLength: 3
};

/* ------------------------------ 夹具生成 ------------------------------ */

function cell(shape, detailOverrides, extra = {}) {
  const w = detailOverrides?.style?.position?.w ?? 160;
  const h = detailOverrides?.style?.position?.h ?? 80;
  const detail = {
    identifier: `demo-${shape}`,
    name: detailOverrides?.name || shape,
    type: shape,
    isCanvas: false,
    style: {
      position: { x: 40, y: 40, w, h },
      points: [],
      visible: 1,
      zIndex: 1,
      transform: 0,
      backColor: "transparent",
      foreColor: "#ffffff",
      borderWidth: 0,
      BorderEdges: [1, 1, 1, 1],
      opacity: 1,
      borderStyle: "solid",
      borderColor: "#ccccff",
      textAlign: "center",
      fontFamily: "Microsoft YaHei",
      fontWeight: 400,
      italic: 0,
      letterSpacing: 0,
      fontSize: 18,
      radius: 0,
      lineWidth: 1,
      setLineDash: 0,
      text: "",
      imageURL: "",
      diy: [],
      ...(detailOverrides?.style || {})
    },
    dataBind: detailOverrides?.dataBind || [],
    action: detailOverrides?.action || [],
    active: detailOverrides?.active || [],
    animate: detailOverrides?.animate || {
      selected: [],
      condition: {
        deviceSN: "",
        selectVideoType: 0,
        isBandDevice: false,
        bandType: 1,
        dataID: "",
        dataName: "",
        operator: "",
        OperatorValue: "",
        OperatorMaxValue: ""
      },
      isExpression: false,
      animateList: [],
      animateElement: []
    }
  };
  return {
    id: extra.id || `cell-${shape}`,
    shape,
    position: { x: detail.style.position.x, y: detail.style.position.y },
    size: { width: detail.style.position.w, height: detail.style.position.h },
    angle: extra.angle || 0,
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

function build2DFixture() {
  const cells = [
    cell("view-svg-rect", {
      name: "标题背景",
      style: { position: { x: 0, y: 0, w: 1920, h: 96 }, backColor: "#0b1e3a", zIndex: 0 }
    }, { id: "title-bg" }),
    cell("view-svg-text", {
      name: "主标题",
      style: {
        position: { x: 40, y: 16, w: 1840, h: 64 },
        text: "智慧园区监控中心",
        fontSize: 40,
        fontWeight: 700,
        foreColor: "#d6f4ff",
        textAlign: "center"
      }
    }, { id: "title-text" }),
    cell("view-svg-text-status", {
      name: "在线设备数",
      style: {
        position: { x: 60, y: 140, w: 240, h: 100 },
        backColor: "#102a4a",
        borderWidth: 2,
        borderStyle: "solid",
        borderColor: "#1f6fd0",
        text: "0",
        fontSize: 36
      },
      dataBind: [{ property: "value", dataName: "device.online", dataID: "dp-1", isBandDevice: true, deviceSN: "GW-001" }],
      active: [
        {
          id: "status-1",
          name: "数值映射",
          result: "",
          isExpression: false,
          condition: {
            deviceSN: "GW-001",
            selectVideoType: 0,
            isBandDevice: true,
            bandType: 1,
            dataID: "dp-1",
            dataUnit: "",
            dataName: "device.online",
            operator: ">",
            OperatorValue: "0",
            OperatorMaxValue: "",
            actionAuth: "",
            actionVoice: false,
            SetPassword: "",
            StatusList: [{ value: "0", text: "0", color: "#ff4d4f", image: "" }],
            PageList: []
          }
        }
      ]
    }, { id: "online-card", angle: 0 }),
    cell("view-svg-button", {
      name: "进入系统",
      style: {
        position: { x: 620, y: 140, w: 160, h: 48 },
        text: "进入系统",
        backColor: "#1677ff",
        foreColor: "#ffffff",
        radius: 6,
        fontSize: 18
      },
      action: [
        {
          type: "click",
          actionAuth: "",
          ActionPassword: "",
          actionVoice: false,
          actionConfirm: false,
          SetDelay: 0,
          action: "link",
          link: {
            linkType: "Inside",
            isPopUp: false,
            width: 1280,
            height: 720,
            title: "",
            autoClose: false,
            External: "",
            ExternalSource: "Url",
            ExternalPage: "",
            OpenExternalType: "NewWindow",
            Inside: { displayUUID: "", pageUUID: "", displayType: 1 }
          }
        }
      ]
    }, { id: "enter-button" }),
    cell("ism-view-big-screen-vchart-line", {
      name: "实时趋势",
      style: { position: { x: 60, y: 300, w: 760, h: 360 }, zIndex: 2 },
      dataBind: [{ property: "series", dataName: "power.trend", dataID: "dp-2", isBandDevice: true, deviceSN: "GW-001" }]
    }, { id: "trend-chart" }),
    cell("dv-border-box-12", {
      name: "大屏边框",
      style: { position: { x: 860, y: 300, w: 480, h: 300 }, backColor: "#0d2440", borderWidth: 1 }
    }, { id: "border-box" }),
    cell("view-svg-map-gis", {
      name: "园区地图",
      style: { position: { x: 1380, y: 300, w: 480, h: 360 } },
      dataBind: []
    }, { id: "gis-map" }),
    cell("view-ism-group-node", {
      name: "组合",
      style: { position: { x: 60, y: 720, w: 420, h: 220 }, transform: -1099 }
    }, { id: "group-1" }),
    cell("ism-remote-component", {
      name: "远程组件",
      style: { position: { x: 520, y: 720, w: 320, h: 200 } },
      dataBind: [{ property: "data", dataName: "device.status", dataID: "dp-3", isBandDevice: true, deviceSN: "GW-001" }]
    }, { id: "remote-component" })
  ];
  // 额外补充一个流动连接线 cell
  cells.push({
    id: "flow-line-1",
    shape: "edge",
    source: { cell: "online-card" },
    target: { cell: "trend-chart" },
    router: { name: "manhattan" },
    connector: { name: "rounded" },
    vertices: [{ x: 340, y: 260 }],
    data: {
      detail: {
        identifier: "demo-edge",
        name: "流动连接线",
        type: "edge",
        style: { position: { x: 0, y: 0, w: 0, h: 0 }, lineWidth: 2, foreColor: "#13c2c2", points: [{ x: 340, y: 260 }] },
        dataBind: [],
        action: [],
        active: [],
        animate: { selected: [], condition: {}, isExpression: false, animateList: [], animateElement: [] }
      }
    }
  });
  return {
    uuid: "d0e2577a-0606-c2ff-9d35-e4bd6c82272a",
    PageType: 1,
    layer: {
      width: 1920,
      height: 1080,
      backColor: "#06162b",
      backgroundImage: "",
      autoSize: true,
      Padding: true,
      ComponentAnimate: false,
      virtuallyKey: false,
      PageId: "page-2d-home",
      PageName: "首页",
      PageType: 1,
      IsLogin: 0,
      isHome: 1,
      modelId: "d0e2577a-0606-c2ff-9d35-e4bd6c82272a",
      AppName: "智慧园区监控"
    },
    components: { cells }
  };
}

function create3DObject(id, type, name, typeName, x, y, z, color, extra = {}) {
  return {
    id,
    type,
    name,
    typeName,
    x,
    y,
    z,
    rx: 0,
    ry: 0,
    rz: 0,
    sx: 1,
    sy: 1,
    sz: 1,
    color,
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
    materialOverridden: false,
    action: [],
    is2DComponent: false,
    isExternalModel: false,
    isBackground: false,
    ...extra
  };
}

function build3DFixture() {
  const objects = [
    create3DObject("obj-ground", "dtGroundGrid", "发光地面网格", "DTGroundGrid", 0, 0, 0, "#13c2c2"),
    create3DObject("obj-building", "dtBuilding", "发光建筑", "DTBuilding", -12, 4, -8, "#4da6ff", {
      sx: 4,
      sy: 8,
      sz: 4,
      emissive: "#081828",
      autoRotate: false
    }),
    create3DObject("obj-pump", "pump", "离心泵", "Pump", 6, 1, 4, "#ffaa4d", {
      autoRotate: true,
      rotateSpeed: 1.5,
      rotateAxis: "y",
      animate: {
        selected: ["autoRotate"],
        condition: {
          isBandDevice: true,
          deviceSN: "GW-001",
          DeviceName: "1#泵",
          dataID: "dp-1",
          dataName: "pump.run",
          operator: "==",
          OperatorValue: "1",
          OperatorMaxValue: ""
        }
      },
      bindProp: "visible",
      dataFormat: "{value} rpm"
    }),
    create3DObject("obj-tank", "tank", "储罐", "Tank", 12, 2, -4, "#4da6ff", { sx: 3, sy: 5, sz: 3, metalness: 0.8, roughness: 0.2 }),
    create3DObject("obj-title", "text3d", "主标题", "Text3D", 0, 10, 0, "#13c2c2", {
      textContent: "智慧园区数字孪生",
      fontSize: 56,
      textBgColor: "#080e1acc",
      labelOpacity: 1,
      labelFontFamily: "Microsoft YaHei",
      labelFaceCamera: true,
      labelFixedSize: true,
      labelRenderMode: "component",
      labelShowBorder: false,
      labelPixelHeight: 48
    }),
    create3DObject("obj-data", "dataText", "实时功率", "DataText", 0, 7, 0, "#4dfff0", {
      textContent: "实时功率",
      dataFormat: "{value} kW",
      realTimeValue: "182.5",
      bindProp: "textContent",
      bindTransform: "direct",
      bindScale: 1,
      bindOffset: 0,
      positionBindings: {
        x: { bindProp: "", bindTransform: "direct", bindScale: 1, bindOffset: 0 },
        y: { bindProp: "", bindTransform: "direct", bindScale: 1, bindOffset: 0 },
        z: { bindProp: "", bindTransform: "direct", bindScale: 1, bindOffset: 0 }
      }
    }),
    create3DObject("obj-ui", "uiLabel", "UI标签", "UILabel", 0, 0, 0, "#ffffff", {
      textContent: "UI Label",
      uiX: 24,
      uiY: 24,
      uiWidth: 180,
      uiHeight: 40,
      uiRotation: 0
    }),
    create3DObject("obj-pipe", "flowPipe", "流动管道", "FlowPipe", 0, 1, 2, "#4da6ff", {
      points: [
        { x: -6, y: 1, z: 2 },
        { x: 0, y: 1, z: 2 },
        { x: 6, y: 1, z: 2 }
      ],
      radius: 0.5,
      flowSpeed: 1,
      flowDirection: "forward",
      flowAnim: true,
      highlightColor: "#ff6a00",
      flowDashLength: 3,
      startConnector: "",
      endConnector: "",
      startConnectorOffset: { x: 0, y: 0, z: 0 },
      endConnectorOffset: { x: 0, y: 0, z: 0 }
    }),
    create3DObject("obj-2d", "2dComponent", "2D组件", "2DComponent", 4, 3, 0, "#ffffff", {
      is2DComponent: true,
      source2D: {
        shape: "view-svg-text",
        id: "2d-node-1",
        data: {
          detail: {
            name: "温度",
            type: "view-svg-text",
            style: { position: { x: 0, y: 0, w: 160, h: 60 }, text: "温度 26℃", fontSize: 24, foreColor: "#ffffff" },
            dataBind: [],
            action: [],
            active: [],
            animate: { selected: [], condition: {}, isExpression: false, animateList: [], animateElement: [] }
          }
        }
      },
      source2DMeta: { width: 160, height: 60 }
    }),
    create3DObject("obj-gltf", "gltf", "外部模型", "GLTFModel", 0, 0, 0, "#ffffff", {
      isExternalModel: true,
      modelPath: "",
      modelUrl: "",
      gltfAnimationGroups: [
        {
          id: "anim-1",
          name: "默认动画",
          playing: true,
          clips: [],
          playSpeed: 1,
          loop: true,
          conditionEnabled: false,
          condition: {
            isBandDevice: false,
            deviceSN: "",
            DeviceName: "",
            dataID: "",
            dataName: "",
            operator: "==",
            OperatorValue: "",
            OperatorMaxValue: ""
          }
        }
      ]
    })
  ];

  return {
    version: 1,
    generator: "ISM3DEditor",
    objectCount: objects.length,
    sceneSettings: {
      ...SCENE_SETTINGS_DEFAULTS,
      lightSettings: { ...SCENE_SETTINGS_DEFAULTS.lightSettings }
    },
    objects,
    sceneExtras: {
      environment: "studio",
      fogEnabled: false,
      fogColor: "#d8e4f0",
      defaultCameraId: "cam-1",
      cameraViews: [
        {
          id: "cam-1",
          name: "全景视角",
          position: { x: 12, y: 10, z: 12 },
          target: { x: 0, y: 3, z: 0 },
          fov: 45
        }
      ],
      eventFlows: [],
      timelineEnabled: false,
      timelineSpeed: 1,
      timelineLoop: true,
      timelineDuration: 0,
      timelineTracks: [],
      resourceLibrary: []
    }
  };
}

/* ------------------------------ 组装并写出 ------------------------------ */

const catalog3d = extract3DCatalog(sources.js3d);
const templates3d = extract3DTemplates(sources.js3d);
const total3dModels = catalog3d.reduce((sum, g) => sum + g.items.length, 0);

const inventory = {
  generatedAt: new Date().toISOString(),
  sources: {
    demo: DEMO,
    chunks: Object.fromEntries(
      Object.entries(sources).map(([k, v]) => [k, { bytes: v.length }])
    )
  },
  editor2d: {
    headerHeight: 36,
    siderWidth: 430,
    railWidth: 44,
    toolbarGroups: TOOLBAR_GROUPS_2D,
    zoomLevels: [25, 50, 75, 100, 125, 150, 175, 200],
    leftMenus: LEFT_MENUS_2D,
    toolboxGroups: TOOLBOX_GROUPS_2D,
    systemImageGroups: SYSTEM_IMAGE_GROUPS_2D,
    bigScreenCharts: BIG_SCREEN_CHARTS_2D,
    contextMenu: CONTEXT_MENU_2D,
    propertyTabs: ["TabHeaterStyle", "TabHeaterData", "TabHeaterBehavior", "TabHeaterActive", "TabHeaterAnimate"],
    pageAttrFields: [
      "PageName",
      "PageBackColor",
      "PageBackImage",
      "PageResolution",
      "AutoSize",
      "Padding",
      "ComponentAnimate",
      "virtuallyKey"
    ],
    pageResolutions: ["1024x768", "1366x768", "1280x800", "1440x900", "1600x900", "1920x1080", "Custom"],
    diyTypes: DI_TYPES_2D,
    fonts: FONTS_2D,
    events: EVENTS,
    actions: ACTIONS,
    operators: OPERATORS,
    components: components2d,
    templates: TEMPLATES_2D,
    templatesCount: TEMPLATES_2D.length,
    aiScene: {
      maxImages: 4,
      maxImageDimension: 1024,
      jpegQuality: 0.8,
      modes: ["replace", "append"],
      widthRange: [300, 7680],
      heightRange: [300, 4320],
      defaultWidth: 1920,
      defaultHeight: 1080
    },
    lvglRuntime: {
      columns: ["name", "ip", "version", "device"],
      operations: ["discover", "download", "upgrade"]
    }
  },
  editor3d: {
    toolbarButtons: [
      "save",
      "import",
      "export",
      "loadModel",
      "undo",
      "redo",
      "duplicate",
      "focus",
      "delete",
      "select",
      "move",
      "rotate",
      "scale",
      "sceneSettings",
      "lightSettings",
      "inspect",
      "advanced",
      "templates",
      "preview",
      "help"
    ],
    pageBarActions: ["select", "add", "addLogin", "rename", "copy", "setHome", "delete"],
    toolboxTabs: ["components", "2d", "sceneTree"],
    sideNavGroups: [
      { key: "basic", labelKey: "ISM3DEditor.categoryBasic" },
      { key: "industrial", labelKey: "ISM3DEditor.categoryIndustrial" },
      { key: "city", labelKey: "ISM3DEditor.categoryCity" },
      { key: "domain", labelKey: "ISM3DEditor.categoryDomain" },
      { key: "effect", labelKey: "ISM3DEditor.categoryEffect" },
      { key: "external", labelKey: "ISM3DEditor.categoryExternal" },
      { key: "local", labelKey: "ISM3DEditor.categoryLocal" }
    ],
    catalogGroups: catalog3d,
    catalogGroupCount: catalog3d.length,
    catalogTotal: total3dModels,
    templates: templates3d,
    templatesCount: templates3d.length,
    propertyTabs: ["style", "events", "material", "data", "animate", "modelAnimation"],
    sceneSettingsTabs: ["basic", "environment", "lighting", "background", "grid"],
    sceneSettingsDefaults: SCENE_SETTINGS_DEFAULTS,
    sceneSettingsTabFields: SCENE_SETTINGS_TABS,
    sceneExtrasDefaults: {
      environment: "studio",
      fogEnabled: false,
      fogColor: "#d8e4f0",
      defaultCameraId: "",
      cameraViews: [],
      eventFlows: [],
      timelineEnabled: false,
      timelineSpeed: 1,
      timelineLoop: true,
      timelineDuration: 0,
      timelineTracks: [],
      resourceLibrary: []
    },
    objectDefaults: OBJECT_DEFAULTS_3D,
    events: EVENTS,
    actions: ACTIONS_3D,
    operators: OPERATORS,
    lightSettingsFields: LIGHT_SETTINGS_FIELDS,
    inspectMetrics: INSPECT_METRICS,
    inspectActions: INSPECT_ACTIONS,
    advancedTabs: ["camera"],
    assetCategories: {
      materialPresets: [
        { id: "steel", color: "#9aa4ad", metalness: 0.85, roughness: 0.28 },
        { id: "glass", color: "#8bd3ff", opacity: 0.38, metalness: 0, roughness: 0.05 },
        { id: "warning", color: "#ff8a1c", metalness: 0.35, roughness: 0.45 },
        { id: "rubber", color: "#202428", metalness: 0.05, roughness: 0.9 },
        { id: "emissive", color: "#13c2c2", emissive: "#13c2c2", metalness: 0.2, roughness: 0.3 }
      ],
      ambientcgCategories: ["Brick", "Paving", "Concrete", "Wood", "Metal"]
    }
  },
  cssClasses: {
    editor2d: extractCssClasses(sources.css2d),
    editor3d: extractCssClasses(sources.css3d)
  }
};

const fixture2d = build2DFixture();
const fixture3d = build3DFixture();

fs.writeFileSync(path.join(OUT_DIR, "editor-inventory.json"), JSON.stringify(inventory, null, 2));
fs.writeFileSync(path.join(FIXTURE_DIR, "display2d-demo.json"), JSON.stringify(fixture2d, null, 2));
fs.writeFileSync(path.join(FIXTURE_DIR, "display3d-demo.json"), JSON.stringify(fixture3d, null, 2));

// 前端运行时直接引用的精简基准（避免打包完整 inventory）
const runtimeReference = {
  generatedAt: inventory.generatedAt,
  editor2d: {
    toolbarGroups: TOOLBAR_GROUPS_2D,
    zoomLevels: [25, 50, 75, 100, 125, 150, 175, 200],
    leftMenus: LEFT_MENUS_2D,
    toolboxGroups: TOOLBOX_GROUPS_2D,
    systemImageGroups: SYSTEM_IMAGE_GROUPS_2D,
    bigScreenCharts: BIG_SCREEN_CHARTS_2D,
    contextMenu: CONTEXT_MENU_2D,
    diyTypes: DI_TYPES_2D,
    fonts: FONTS_2D,
    events: EVENTS,
    actions: ACTIONS,
    operators: OPERATORS,
    templates: TEMPLATES_2D,
    components: components2d.map((c) => ({
      name: c.name,
      text: c.text,
      icon: c.icon,
      isFontIcon: c.isFontIcon,
      infoType: c.infoType,
      defaultStyle: c.defaultStyle
    }))
  },
  editor3d: {
    catalogGroups: catalog3d,
    templates: templates3d,
    sceneSettingsDefaults: SCENE_SETTINGS_DEFAULTS,
    sceneSettingsTabFields: SCENE_SETTINGS_TABS,
    sceneExtrasDefaults: inventory.editor3d.sceneExtrasDefaults,
    objectDefaults: OBJECT_DEFAULTS_3D,
    sideNavGroups: inventory.editor3d.sideNavGroups,
    lightSettingsFields: LIGHT_SETTINGS_FIELDS,
    inspectMetrics: INSPECT_METRICS,
    inspectActions: INSPECT_ACTIONS,
    materialPresets: inventory.editor3d.assetCategories.materialPresets,
    events: EVENTS,
    actions: ACTIONS_3D,
    operators: OPERATORS
  }
};
fs.writeFileSync(path.join(FRONTEND_GENERATED, "editorReference.json"), JSON.stringify(runtimeReference, null, 2));

console.log(
  JSON.stringify(
    {
      wrote: [
        "docs/alignment/editor-inventory.json",
        "docs/alignment/fixtures/display2d-demo.json",
        "docs/alignment/fixtures/display3d-demo.json",
        "FcxWeb/frontend/src/views/device/editor/shared/generated/editorReference.json"
      ],
      components2d: components2d.length,
      catalog3dGroups: catalog3d.length,
      catalog3dTotal: total3dModels,
      templates3d: templates3d.length,
      templates2d: TEMPLATES_2D.length,
      fixtures: {
        cells2d: fixture2d.components.cells.length,
        objects3d: fixture3d.objects.length
      }
    },
    null,
    2
  )
);

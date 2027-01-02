/**
 * 2D / 3D 组态编辑器原始数据协议类型（对齐演示站 X6 cells / ISM3DEditor payload）。
 * 字段允许透传未知扩展，保证演示站新增字段保存往返不丢。
 */
export type AnyRec = Record<string, any>;

/* ------------------------------- 2D 协议 ------------------------------- */

export interface Display2DPosition {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface Display2DDiyField {
  name: string;
  type: number;
  value: any;
  key: string;
  min?: number;
  max?: number;
  enumList?: Array<{ value: any; option?: string; label?: string; text?: string }>;
  showWhen?: AnyRec;
  [key: string]: any;
}

export interface Display2DStyle {
  position: Display2DPosition;
  points: Array<{ x: number; y: number }>;
  visible: number;
  zIndex: number;
  transform: number;
  backColor: string;
  foreColor: string;
  borderWidth: number;
  BorderEdges: number[] | boolean[];
  opacity: number;
  borderStyle: "solid" | "dashed" | "dotted" | string;
  borderColor: string;
  textAlign: "left" | "center" | "right" | string;
  fontFamily: string;
  fontWeight: number | string;
  italic: number | boolean;
  letterSpacing: number;
  fontSize: number;
  radius: number;
  lineWidth: number;
  setLineDash: any;
  text: string;
  imageURL: string;
  diy: Display2DDiyField[];
  [key: string]: any;
}

export interface Display2DCondition {
  deviceSN: string;
  selectVideoType: number;
  isBandDevice: boolean;
  bandType: number;
  dataID: string;
  dataUnit?: string;
  dataName: string;
  operator: string;
  OperatorValue: string;
  OperatorMaxValue: string;
  actionAuth?: string;
  actionVoice?: boolean;
  SetPassword?: string;
  StatusList?: AnyRec[];
  PageList?: AnyRec[];
  [key: string]: any;
}

export interface Display2DDataBind {
  property: string;
  dataName: string;
  dataID: string;
  isBandDevice: boolean;
  deviceSN: string;
  [key: string]: any;
}

export interface Display2DAction {
  type: string;
  actionAuth: string;
  ActionPassword: string;
  actionVoice: boolean;
  actionConfirm: boolean;
  SetDelay: number;
  action: string;
  link?: AnyRec;
  setValue?: AnyRec[];
  showItems?: AnyRec[];
  hideItems?: AnyRec[];
  ScriptList?: AnyRec[];
  RestApi?: AnyRec;
  animationStatus?: any;
  [key: string]: any;
}

export interface Display2DAnimate {
  selected: string[];
  condition: Display2DCondition;
  isExpression: boolean;
  animateList: AnyRec[];
  animateElement: AnyRec[];
  move?: AnyRec;
  [key: string]: any;
}

export interface Display2DDetail {
  identifier: string;
  name: string;
  type: string;
  isCanvas: boolean;
  style: Display2DStyle;
  dataBind: Display2DDataBind[];
  action: Display2DAction[];
  active: AnyRec[];
  animate: Display2DAnimate;
  [key: string]: any;
}

export interface ISM2DCellData {
  locked: boolean;
  editMode: boolean;
  IsToolBox: boolean;
  showDeviceUuid: boolean;
  UpdateNodeFlag: number;
  detail: Display2DDetail;
  [key: string]: any;
}

export interface ISM2DCell {
  id: string;
  shape: string;
  position?: { x: number; y: number };
  size?: { width: number; height: number };
  angle?: number;
  zIndex?: number;
  attrs?: AnyRec;
  data: ISM2DCellData;
  source?: any;
  target?: any;
  vertices?: Array<{ x: number; y: number }>;
  router?: AnyRec;
  connector?: AnyRec;
  ports?: AnyRec;
  parent?: string;
  children?: string[];
  [key: string]: any;
}

export interface Display2DLayer {
  width: number;
  height: number;
  backColor: string;
  backgroundImage: string;
  autoSize: boolean;
  Padding: boolean;
  ComponentAnimate: boolean;
  virtuallyKey: boolean;
  PageId?: string;
  PageName?: string;
  PageType?: number;
  IsLogin?: number;
  isHome?: number;
  modelId?: string;
  AppName?: string;
  [key: string]: any;
}

export interface Display2DScene {
  layer: Display2DLayer;
  components: { cells: ISM2DCell[] };
}

export interface Display2DPageMeta {
  id: string;
  name: string;
  isHome: boolean;
  isLogin: boolean;
  sortOrder: number;
  pageType?: number;
}

export interface Display2DPageModel extends Display2DPageMeta {
  layer: Display2DLayer;
  cells: ISM2DCell[];
}

/* ------------------------------- 3D 协议 ------------------------------- */

export interface Display3DLightSettings {
  envIntensity: number;
  ambientColor: string;
  ambientIntensity: number;
  directionalColor: string;
  directionalIntensity: number;
  [key: string]: any;
}

export interface Display3DSceneSettings {
  size: number;
  divisions: number;
  colorCenterLine: string;
  colorGrid: string;
  backgroundColor: string;
  backgroundColor2: string;
  backgroundImage: string;
  backgroundMode: string;
  sceneEnvironmentPreset: string;
  environmentPreset: string;
  skyboxEnabled: boolean;
  skyboxPreset: string;
  skyboxImage: string;
  skyboxHdri: string;
  groundEnabled: boolean;
  groundStyle: string;
  sectionLength: number;
  sectionWidth: number;
  sectionHeight: number;
  tunnelRadius: number;
  lightingPreset: string;
  floorReflection: string;
  enhanceDepth: boolean;
  modelOptimize: boolean;
  lightSettings: Display3DLightSettings;
  [key: string]: any;
}

export interface Display3DSceneExtras {
  environment: string;
  fogEnabled: boolean;
  fogColor: string;
  defaultCameraId: string;
  cameraViews: AnyRec[];
  eventFlows: AnyRec[];
  timelineEnabled: boolean;
  timelineSpeed: number;
  timelineLoop: boolean;
  timelineDuration: number;
  timelineTracks: AnyRec[];
  resourceLibrary: AnyRec[];
  [key: string]: any;
}

export interface Display3DObject {
  id: string;
  type: string;
  name: string;
  typeName: string;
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
  opacity: number;
  metalness: number;
  roughness: number;
  wireframe: boolean;
  visible: boolean;
  locked: boolean;
  emissive: string;
  fontSize: number;
  textBgColor: string;
  autoRotate: boolean;
  rotateSpeed: number;
  rotateAxis: string;
  floatAnim: boolean;
  floatRange: number;
  floatSpeed: number;
  blink: boolean;
  blinkSpeed: number;
  blinkMin: number;
  bindTransform: string;
  bindScale: number;
  bindOffset: number;
  dataFormat: string;
  materialOverridden: boolean;
  action: Display2DAction[];
  is2DComponent: boolean;
  isExternalModel: boolean;
  isBackground: boolean;
  [key: string]: any;
}

export interface Display3DScene {
  version: number;
  generator: string;
  objectCount: number;
  sceneSettings: Display3DSceneSettings;
  objects: Display3DObject[];
  sceneExtras: Display3DSceneExtras;
}

export interface Display3DPageModel {
  id: string;
  name: string;
  isHome: boolean;
  isLogin: boolean;
  sortOrder: number;
  scene: Display3DScene;
}

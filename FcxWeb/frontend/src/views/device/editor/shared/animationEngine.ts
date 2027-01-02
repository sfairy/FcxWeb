/**
 * 2D 组态动画引擎：
 * - animate.selected 支持 Forbidden / blink / Zoom / animateSpin / millcolorGrad / animateMove / visible；
 * - animateElement 参数读取（blinkSpeed / spinSpeed / spinDirection / startColor / stopColor / animateSpeed）；
 * - animate.move.x / move.y 数据绑定位移（x/y 数据点、系数、偏移）；
 * - 行为动作 Animation（start/stop）通过运行时覆盖状态控制动画启停。
 * 同时导出 3D 动画/条件判断通用工具，供 3D 编辑器与预览复用。
 */
import { reactive } from "vue";
import { evaluateCondition, runtimeData, type ConditionLike, type RuntimeDataStore } from "./runtimeData";
import type { AnyRec } from "./legacyTypes";

const KEYFRAME_ID = "ism-shared-animation-keyframes";

const KEYFRAMES_CSS = `
@keyframes ism-animate-blink { 0%, 100% { opacity: 1; } 50% { opacity: 0.18; } }
@keyframes ism-animate-zoom { 0%, 100% { transform: var(--ism-anim-base-transform, none) scale(1); } 50% { transform: var(--ism-anim-base-transform, none) scale(1.12); } }
@keyframes ism-animate-spin { from { transform: var(--ism-anim-base-transform, none) rotate(0deg); } to { transform: var(--ism-anim-base-transform, none) rotate(360deg); } }
@keyframes ism-animate-spin-reverse { from { transform: var(--ism-anim-base-transform, none) rotate(0deg); } to { transform: var(--ism-anim-base-transform, none) rotate(-360deg); } }
@keyframes ism-animate-color { 0%, 100% { filter: saturate(1) hue-rotate(0deg); } 50% { filter: saturate(1.4) hue-rotate(25deg); } }
`;

export interface NodeAnimationResult {
  /** 是否需要隐藏节点 */
  hidden: boolean;
  /** 动画是否运行中 */
  running: boolean;
  /** 应用到节点外壳的 CSS 属性 */
  style: Record<string, string>;
  /** 位移结果（animate.move 生效时） */
  position?: { x: number; y: number };
  /** 颜色渐变起止色（millcolorGrad） */
  gradient?: { startColor: string; stopColor: string };
  /** 当前启用的动画 id 列表 */
  activeIds: string[];
}

function ensureKeyframes() {
  if (typeof document === "undefined") return;
  if (document.getElementById(KEYFRAME_ID)) return;
  const styleEl = document.createElement("style");
  styleEl.id = KEYFRAME_ID;
  styleEl.textContent = KEYFRAMES_CSS;
  document.head.appendChild(styleEl);
}

class AnimationEngine {
  /** id -> 动作覆盖状态（"start" | "stop" | ""） */
  state = reactive({
    overrides: {} as Record<string, string>,
    revision: 0
  });

  setStatus(id: string, status: any) {
    if (!id) return;
    const text = status === true ? "start" : status === false ? "stop" : String(status ?? "");
    if (!text) {
      delete this.state.overrides[id];
    } else {
      this.state.overrides[id] = text;
    }
    this.state.revision++;
  }

  getStatus(id?: string): string {
    if (!id) return "";
    return this.state.overrides[id] || "";
  }

  clear() {
    this.state.overrides = {};
    this.state.revision++;
  }

  private paramValue(animate: AnyRec, effectId: string, key: string, fallback: any): any {
    const elements: AnyRec[] = Array.isArray(animate?.animateElement) ? animate.animateElement : [];
    const effect = elements.find((item) => item?.id === effectId);
    const field = effect?.elementList?.find((item: AnyRec) => item?.key === key);
    if (field && field.value !== undefined && field.value !== null && field.value !== "") return field.value;
    if (animate?.[key] !== undefined) return animate[key];
    if (effect?.[key] !== undefined) return effect[key];
    return fallback;
  }

  /** 计算 2D 节点的动画/位移/显隐结果。 */
  computeNodeAnimation(detail: AnyRec | undefined, sourceId?: string, store: RuntimeDataStore = runtimeData): NodeAnimationResult {
    const result: NodeAnimationResult = { hidden: false, running: false, style: {}, activeIds: [] };
    const animate: AnyRec = detail?.animate;
    if (!animate) return result;
    const selectedRaw = animate.selected;
    const selected: string[] = Array.isArray(selectedRaw) ? selectedRaw.map(String) : [];
    if (!selected.length) return result;

    const override = this.getStatus(sourceId || String(detail?.identifier ?? ""));
    let running = !selected.includes("Forbidden");
    // 条件绑定：animate.isExpression 为 true 时需满足条件才启用动画
    const condition: ConditionLike = animate.condition || {};
    if (animate.isExpression && running) {
      const hasBinding = Boolean(condition?.dataID || condition?.dataName || condition?.deviceSN || condition?.operator);
      if (hasBinding) running = evaluateCondition(condition, store);
    }
    if (override === "stop") running = false;
    if (override === "start") running = true;
    result.running = running;

    // visible 动画：条件不满足时隐藏
    if (selected.includes("visible") && animate.isExpression && !running) {
      result.hidden = true;
    }
    if (!running) return result;

    ensureKeyframes();
    const style: Record<string, string> = {};
    const animations: string[] = [];

    if (selected.includes("blink")) {
      const speed = Math.max(0.1, Number(this.paramValue(animate, "blink", "blinkSpeed", 1)) || 1);
      animations.push(`ism-animate-blink ${(1 / speed).toFixed(3)}s ease-in-out infinite`);
      result.activeIds.push("blink");
    }
    if (selected.includes("Zoom")) {
      const speed = Math.max(0.1, Number(this.paramValue(animate, "Zoom", "animateSpeed", 1)) || 1);
      animations.push(`ism-animate-zoom ${(1.6 / speed).toFixed(3)}s ease-in-out infinite`);
      result.activeIds.push("Zoom");
    }
    if (selected.includes("animateSpin")) {
      const speed = Math.max(0.1, Number(this.paramValue(animate, "animateSpin", "spinSpeed", 1)) || 1);
      const direction = Number(this.paramValue(animate, "animateSpin", "spinDirection", 0)) || 0;
      animations.push(`${direction === 1 ? "ism-animate-spin-reverse" : "ism-animate-spin"} ${(2 / speed).toFixed(3)}s linear infinite`);
      result.activeIds.push("animateSpin");
    }
    if (selected.includes("millcolorGrad")) {
      const speed = Math.max(0.1, Number(this.paramValue(animate, "millcolorGrad", "animateSpeed", 1)) || 1);
      const startColor = String(this.paramValue(animate, "millcolorGrad", "startColor", "#74f808"));
      const stopColor = String(this.paramValue(animate, "millcolorGrad", "stopColor", "#f30b0b"));
      animations.push(`ism-animate-color ${(1.6 / speed).toFixed(3)}s ease-in-out infinite`);
      result.gradient = { startColor, stopColor };
      result.activeIds.push("millcolorGrad");
    }
    if (animations.length) style.animation = animations.join(", ");

    if (selected.includes("animateMove") && animate.move) {
      const pos = { ...(detail?.style?.position || {}) };
      let moved = false;
      (["x", "y"] as const).forEach((axis) => {
        const cfg = animate.move?.[axis];
        if (!cfg) return;
        const hasBinding = Boolean(cfg.dataID || cfg.dataName || cfg.deviceSN);
        if (!hasBinding) return;
        const point = store.findPoint(cfg);
        if (!point) return;
        const num = Number(point.value);
        if (!Number.isFinite(num)) return;
        const scale = cfg.scale ?? cfg.Scale ?? 1;
        const offset = cfg.offset ?? cfg.Offset ?? 0;
        let value = num;
        if (Number.isFinite(Number(scale)) && Number(scale) !== 0) value = num * Number(scale);
        value += Number(offset) || 0;
        pos[axis] = value;
        moved = true;
      });
      if (moved) {
        result.position = { x: Number(pos.x) || 0, y: Number(pos.y) || 0 };
        result.activeIds.push("animateMove");
      }
    }
    result.style = style;
    return result;
  }
}

export const animationEngine = new AnimationEngine();

/* ------------------------------ 3D 动画条件工具 ------------------------------ */

export interface AnimationConditionConfig {
  isBandDevice?: boolean;
  deviceSN?: string;
  dataID?: string;
  dataName?: string;
  operator?: string;
  OperatorValue?: string | number;
  OperatorMaxValue?: string | number;
}

/** 3D 对象 animate.condition 是否满足；未配置绑定时返回 true（始终启用）。 */
export function is3DAnimationEnabled(object: AnyRec, store: RuntimeDataStore = runtimeData): boolean {
  const animate = object?.animate;
  const condition: AnimationConditionConfig | undefined = animate?.condition;
  if (!condition) return true;
  const hasBinding = Boolean(
    condition.isBandDevice || condition.dataID || condition.dataName || condition.operator || condition.OperatorValue
  );
  if (!hasBinding) return true;
  return evaluateCondition(condition as ConditionLike, store);
}

/** GLTF 动画组条件判断。 */
export function isGltfAnimationGroupEnabled(group: AnyRec, store: RuntimeDataStore = runtimeData): boolean {
  if (!group) return true;
  const condition = group.condition || group;
  if (!condition.conditionEnabled && group.conditionEnabled !== true) {
    if (!condition.isBandDevice && !condition.dataID && !condition.dataName && !condition.operator && !condition.OperatorValue) {
      return true;
    }
  }
  return evaluateCondition(condition as ConditionLike, store);
}

export {
  evaluateCondition,
  compareOperator,
  formatTemplate,
  runtimeData,
  type RuntimeDataStore
} from "./runtimeData";

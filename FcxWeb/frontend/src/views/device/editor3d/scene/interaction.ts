// 3D 数据绑定运行时与交互动作（编辑器与预览共用）
import type { AnyRec } from "@/views/device/editor/shared/legacyTypes";
import {
  boolValue,
  evaluateCondition,
  formatTemplate,
  runtimeData,
  RuntimeDataStore
} from "@/views/device/editor/shared/runtimeData";
import {
  is3DAnimationEnabled,
  isGltfAnimationGroupEnabled
} from "@/views/device/editor/shared/animationEngine";
import { runActionList, type ActionExecutionContext } from "@/views/device/editor/shared/actionEngine";
import { formatRuntimeText } from "./modelFactory";

export interface Runtime3DResolution {
  value: string;
  valueNumber: number;
  visible: boolean;
  color?: string;
  opacity?: number;
  scale?: number;
  textContent: string;
  animateEnabled: boolean;
  selectedAnimations: string[];
  gltfGroups: AnyRec[];
  positionBindings?: Record<string, number>;
}

function refValue(object: AnyRec, store: RuntimeDataStore, ref?: AnyRec): string {
  const source = ref || object;
  const value = store.getValue(
    {
      dataID: source.dataID,
      dataName: source.dataName,
      deviceSN: source.deviceSN,
      isBandDevice: source.isBandDevice
    },
    source.realTimeValue ?? ""
  );
  return value === undefined || value === null ? "" : String(value);
}

export function resolveObjectRuntime(object: AnyRec, store: RuntimeDataStore = runtimeData): Runtime3DResolution {
  const rawValue = refValue(object, store);
  const valueNumber = Number(rawValue);
  const baseScale = rawValue !== "" && Number.isFinite(valueNumber) ? applyBindingTransform(valueNumber, object) : undefined;
  const selected = Array.isArray(object.animate?.selected) ? object.animate.selected : [];
  const animateEnabled = is3DAnimationEnabled(object, store);
  const gltfGroups = Array.isArray(object.gltfAnimationGroups)
    ? object.gltfAnimationGroups.filter((g: AnyRec) => isGltfAnimationGroupEnabled(g, store))
    : [];
  const resolution: Runtime3DResolution = {
    value: rawValue,
    valueNumber,
    visible: object.visible !== false,
    opacity: Number(object.opacity ?? 1),
    color: object.color,
    scale: baseScale,
    textContent: formatRuntimeText({ ...object, realTimeValue: rawValue }),
    animateEnabled,
    selectedAnimations: animateEnabled ? selected : [],
    gltfGroups
  };

  const bindProp = String(object.bindProp || "");
  if (bindProp === "visible") resolution.visible = object.visible !== false && boolValue(rawValue);
  if (bindProp === "color" && rawValue) resolution.color = rawValue;
  if (bindProp === "opacity" && Number.isFinite(valueNumber) && rawValue !== "") {
    resolution.opacity = Math.max(0, Math.min(1, valueNumber > 1 ? valueNumber / 100 : valueNumber));
  }
  if (bindProp === "scale" && baseScale !== undefined) resolution.scale = baseScale;
  if (bindProp === "textContent") resolution.textContent = formatTemplate(object.dataFormat, rawValue, { name: object.name });

  const positionBindings = object.positionBindings;
  if (positionBindings && typeof positionBindings === "object") {
    const computed: Record<string, number> = {};
    for (const axis of ["x", "y", "z"]) {
      const binding = positionBindings[axis];
      if (!binding) continue;
      const axisValue = refValue(object, store, binding);
      if (axisValue === "") continue;
      const numeric = Number(axisValue);
      if (!Number.isFinite(numeric)) continue;
      const mode = binding.bindTransform || "direct";
      const scale = Number(binding.bindScale ?? 1);
      const offset = Number(binding.bindOffset ?? 0);
      if (mode === "direct") computed[axis] = Number(object[axis] ?? 0);
      else if (mode === "scale") computed[axis] = numeric * scale + offset;
      else if (mode === "offset") computed[axis] = Number(object[axis] ?? 0) + numeric + offset;
    }
    resolution.positionBindings = computed;
  }

  const condition = object.animate?.condition;
  if (condition && (condition.isBandDevice || condition.dataID || condition.dataName || condition.operator || condition.OperatorValue)) {
    const matched = evaluateCondition(condition, store);
    resolution.animateEnabled = matched;
    if (!matched) resolution.selectedAnimations = [];
  }
  return resolution;
}

export function applyBindingTransform(value: number, object: AnyRec): number {
  const mode = object.bindTransform || "direct";
  const scale = Number(object.bindScale ?? 1);
  const offset = Number(object.bindOffset ?? 0);
  if (mode === "scale") return value * scale;
  if (mode === "offset") return value + offset;
  return Number(object.sx ?? 1) || 1;
}

export function resolveDataTextObject(object: AnyRec, store: RuntimeDataStore = runtimeData): string {
  const raw = refValue(object, store);
  return formatTemplate(object.dataFormat || "{value}", raw, { name: object.name });
}

export function runObjectActions(object: AnyRec, eventName: string, ctx: ActionExecutionContext = {}): void {
  const list = Array.isArray(object?.action) ? object.action : [];
  if (!list.length) return;
  runActionList(list, eventName, {
    sourceId: object.id,
    source: object,
    runtime: runtimeData,
    ...ctx
  }).catch(() => undefined);
}

export function eventNamesForObject(object: AnyRec): string[] {
  const list = Array.isArray(object?.action) ? object.action : [];
  return Array.from(new Set(list.map((a: AnyRec) => String(a.type || "click"))));
}

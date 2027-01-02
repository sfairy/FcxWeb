<template>
  <div class="d2-cell-view d2-cell-view--registry" :class="[`shape-${shapeClass}`]">
    <ISM2DNode :shape="resolvedShape" :detail="detail" :cell="legacyCell" :runtime="runtimeData" />
  </div>
</template>

<script setup lang="ts">
import { computed, watch } from "vue";
import type { Display2DCell } from "./displayScene";
import ISM2DNode from "./editor/shared/components/ISM2DNode.vue";
import { createDefaultDetail, get2DComponentMeta } from "./editor/shared/componentRegistry";
import { runtimeData } from "./editor/shared/runtimeData";
import type { AnyRec } from "./editor/shared/legacyTypes";

defineOptions({ name: "Display2DCellView" });

const props = withDefaults(
  defineProps<{
    cell: Display2DCell;
    runtimeValue?: string | number | boolean | null;
  }>(),
  { runtimeValue: undefined }
);

const SHAPE_MAP: Record<string, string> = {
  text: "view-svg-text",
  label: "view-svg-text",
  title: "view-svg-text",
  value: "view-svg-text-status",
  button: "view-svg-button",
  input: "view-svg-input-text",
  switch: "view-svg-switch",
  lamp: "view-svg-text-status",
  progress: "view-progress-bars",
  image: "view-svg-image",
  video: "ism-view-base-video",
  web: "ism-remote-component",
  "chart:line": "ism-view-chart-line",
  lineChart: "ism-view-chart-line",
  "chart:history": "ism-view-history-chart-single",
  historyCurve: "ism-view-history-chart-single",
  "chart:scatter": "ism-view-chart-scatter",
  scatterChart: "ism-view-chart-scatter",
  "chart:relation": "ism-view-chart-relation",
  relationChart: "ism-view-chart-relation",
  "chart:bar": "ism-view-chart-bar",
  barChart: "ism-view-chart-bar",
  "chart:pie": "ism-view-chart-pie",
  pieChart: "ism-view-chart-pie",
  "chart:gauge": "ism-view-chart-gauge-1",
  gaugeChart: "ism-view-chart-gauge-1",
  arrow: "view-svg-arrows1",
  map: "view-svg-map-gis",
  rect: "view-svg-rect",
  circle: "view-svg-circle",
  ellipse: "view-svg-ellipse",
  triangle: "view-svg-triangle",
  diamond: "view-svg-diamond",
  line: "view-svg-line",
  motor: "view-svg-flow-charting-1",
  pump: "view-svg-flow-charting-2",
  fan: "view-svg-flow-charting-3",
  hvac: "view-svg-flow-charting-4",
  valve: "view-svg-flow-charting-5",
  pipe: "view-svg-flow-charting-6",
  tank: "view-svg-flow-charting-7",
  mixer: "view-svg-flow-charting-8",
  conveyor: "view-svg-flow-charting-9",
  electric: "view-svg-flow-charting-10",
  sensor: "view-svg-flow-charting-1",
  boiler: "view-svg-flow-charting-7",
  coolingTower: "view-svg-flow-charting-7",
  compressor: "view-svg-flow-charting-2"
};

const rawShape = computed(() => String(props.cell.shape || props.cell.type || "text"));

const shapeClass = computed(() => {
  const shape = rawShape.value;
  if (shape.startsWith("shape:")) return shape.slice(6);
  if (shape.startsWith("symbol:")) return shape.slice(7);
  if (shape === "chart:line" || shape === "lineChart") return "lineChart";
  if (shape === "chart:history" || shape === "historyCurve") return "historyCurve";
  if (shape === "chart:bar" || shape === "barChart") return "barChart";
  if (shape === "chart:pie" || shape === "pieChart") return "pieChart";
  if (shape === "chart:gauge" || shape === "gaugeChart") return "gaugeChart";
  if (shape === "chart:scatter" || shape === "scatterChart") return "scatterChart";
  if (shape === "chart:relation" || shape === "relationChart") return "relationChart";
  if (shape === "text" || shape === "label" || shape === "title") return "text";
  return shape;
});

const resolvedShape = computed(() => {
  const mapped = SHAPE_MAP[shapeClass.value] || SHAPE_MAP[rawShape.value];
  if (mapped) return mapped;
  if (shapeClass.value.startsWith("ism-") || shapeClass.value.startsWith("view-") || shapeClass.value.startsWith("dv-")) return shapeClass.value;
  return "view-svg-text";
});

const legacyCell = computed<AnyRec>(() => props.cell as unknown as AnyRec);

const syntheticKey = computed(() => `__legacy_cell__:${String(props.cell.id || props.cell.shape || "cell")}`);

const detail = computed<AnyRec>(() => {
  const cell = props.cell as unknown as AnyRec;
  const shape = resolvedShape.value;
  const meta = get2DComponentMeta(shape);
  const base = createDefaultDetail(shape, meta);
  const width = Number(cell.width) || Number(base.style.position.w) || 160;
  const height = Number(cell.height) || Number(base.style.position.h) || 100;
  const bindingName = String(cell.dataBinding || "").trim();
  const useRuntime = !!bindingName || (props.runtimeValue !== undefined && props.runtimeValue !== null);
  return {
    ...base,
    identifier: String(cell.id || base.identifier),
    name: String(cell.name || base.name),
    type: shape,
    style: {
      ...base.style,
      position: { x: Number(cell.x) || 0, y: Number(cell.y) || 0, w: width, h: height },
      transform: Number(cell.rotation) || 0,
      visible: cell.visible === false ? 0 : 1,
      zIndex: Number(cell.zIndex) || 0,
      backColor: String(cell.bgColor || base.style.backColor || "transparent"),
      foreColor: String(cell.color || base.style.foreColor || "#d9f4ff"),
      borderColor: String(cell.borderColor || base.style.borderColor || "#ccccff"),
      borderWidth: Number(cell.borderWidth) || 0,
      radius: Number(cell.borderRadius) || 0,
      opacity: cell.opacity !== undefined ? Number(cell.opacity) : 1,
      fontSize: Number(cell.fontSize) || base.style.fontSize,
      text: String(cell.text || ""),
      imageURL: String(cell.imageUrl || cell.imageURL || ""),
      diy: Array.isArray(base.style.diy) ? base.style.diy : []
    },
    dataBind: useRuntime
      ? [
          {
            property: "value",
            dataID: bindingName || syntheticKey.value,
            dataName: bindingName || syntheticKey.value,
            isBandDevice: false,
            deviceSN: "",
            dataUnit: String(cell.unit || "")
          }
        ]
      : [],
    action: Array.isArray(cell.action) ? cell.action : [],
    active: Array.isArray(cell.active) ? cell.active : [],
    animate: cell.animate && typeof cell.animate === "object" ? cell.animate : base.animate
  };
});

watch(
  () => [props.runtimeValue, syntheticKey.value] as const,
  ([value, key]) => {
    if (value !== undefined && value !== null) {
      runtimeData.setVariable(key, value, "legacy");
    }
  },
  { immediate: true }
);
</script>

<style>
.d2-cell-view.d2-cell-view--registry {
  width: 100%;
  height: 100%;
  position: relative;
  display: block;
  overflow: hidden;
}
</style>

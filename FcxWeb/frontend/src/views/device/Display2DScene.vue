<template>
  <div class="d2-scene" :style="stageStyle" @click="onSceneClick">
    <div v-if="showGrid" class="d2-scene-grid"></div>
    <div
      v-for="cell in sortedCells"
      :key="cell.id"
      class="d2-scene-cell"
      :class="{ interactive: isInteractive(cell) }"
      :style="cellWrapperStyle(cell)"
      :data-cell-id="cell.id"
      :data-identifier="cell.data?.detail?.identifier || cell.id"
    >
      <ISM2DNode
        :shape="cell.shape"
        :detail="cell.data?.detail"
        :cell="cell"
        :edit-mode="false"
        :runtime="runtimeData"
        @trigger="(payload: any) => onCellTrigger(cell, payload)"
        @navigate="(payload: any) => emit('cell-navigate', cell, payload)"
      />
    </div>
    <div v-if="resolvedEdges.length" class="d2-scene-edges">
      <svg :width="layer.width" :height="layer.height" viewBox="0 0 ${layer.width} ${layer.height}">
        <g v-for="edge in resolvedEdges" :key="edge.cell.id">
          <path
            :d="edge.path"
            fill="none"
            :stroke="edge.stroke"
            :stroke-width="edge.width"
            :stroke-dasharray="edge.dashed ? '8 6' : undefined"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </g>
      </svg>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import ISM2DNode from "./editor/shared/components/ISM2DNode.vue";
import { runtimeData } from "./editor/shared/runtimeData";
import type { AnyRec, Display2DLayer, ISM2DCell } from "./editor/shared/legacyTypes";

defineOptions({ name: "Display2DScene" });

const props = withDefaults(
  defineProps<{
    layer: Display2DLayer;
    cells: ISM2DCell[];
    showGrid?: boolean;
  }>(),
  { showGrid: false }
);

const emit = defineEmits<{
  (event: "cell-click", cell: ISM2DCell, payload: MouseEvent | AnyRec): void;
  (event: "cell-trigger", cell: ISM2DCell, payload: AnyRec): void;
  (event: "cell-navigate", cell: ISM2DCell, payload: AnyRec): void;
  (event: "scene-click", payload: MouseEvent): void;
}>();

function positionOf(cell: ISM2DCell) {
  const style = cell.data?.detail?.style || {};
  const pos = style.position || {};
  const x = Number(pos.x ?? cell.position?.x ?? 0);
  const y = Number(pos.y ?? cell.position?.y ?? 0);
  const w = Math.max(0, Number(pos.w ?? cell.size?.width ?? 100));
  const h = Math.max(0, Number(pos.h ?? cell.size?.height ?? 40));
  const rotation = Number(style.transform ?? cell.angle ?? 0);
  const opacity = style.opacity !== undefined && style.opacity !== "" ? Number(style.opacity) : 1;
  const visible = style.visible !== false && style.display !== "none";
  return { x, y, w, h, rotation, opacity: Number.isFinite(opacity) ? opacity : 1, visible };
}

const stageStyle = computed<Record<string, string | number>>(() => {
  const style: Record<string, string | number> = {
    width: `${props.layer.width}px`,
    height: `${props.layer.height}px`,
    backgroundColor: props.layer.backColor || "#061321"
  };
  const bg = props.layer.backgroundImage || props.layer.backImage;
  if (bg) {
    style.backgroundImage = `url(${bg})`;
    style.backgroundSize = "100% 100%";
    style.backgroundRepeat = "no-repeat";
  }
  return style;
});

const nodeCells = computed(() =>
  (props.cells || [])
    .filter((cell) => cell && cell.shape !== "edge" && !cell.source && !cell.target)
    .filter((cell) => positionOf(cell).visible)
    .sort((a, b) => {
      const za = Number(a.data?.detail?.style?.zIndex ?? a.zIndex ?? 0);
      const zb = Number(b.data?.detail?.style?.zIndex ?? b.zIndex ?? 0);
      return za - zb;
    })
);

const sortedCells = computed(() => nodeCells.value);

const clickableShapes = ["button", "switch", "input", "select", "menu", "slider"];

function isInteractive(cell: ISM2DCell) {
  const shape = String(cell.shape || "");
  if (clickableShapes.some((item) => shape.includes(item))) return true;
  const actions = cell.data?.detail?.action;
  return Array.isArray(actions) ? actions.length > 0 : Boolean(actions);
}

function cellWrapperStyle(cell: ISM2DCell): Record<string, string | number> {
  const p = positionOf(cell);
  const style: Record<string, string | number> = {
    position: "absolute",
    left: `${p.x}px`,
    top: `${p.y}px`,
    width: `${p.w}px`,
    height: `${p.h}px`,
    boxSizing: "border-box",
    opacity: p.opacity,
    zIndex: Math.round(Number(cell.data?.detail?.style?.zIndex ?? cell.zIndex ?? 0))
  };
  if (p.rotation) {
    style.transform = `rotate(${p.rotation}deg)`;
    style.transformOrigin = "center center";
  }
  return style;
}

function resolveEdgeNode(cell: ISM2DCell, ref: AnyRec | string | undefined): ISM2DCell | null {
  if (!ref) return null;
  const id = typeof ref === "string" ? ref : String(ref.id ?? ref.cell ?? ref.cellId ?? "");
  if (!id) return null;
  return (props.cells || []).find((item) => item.id === id) || null;
}

function centerOf(cell: ISM2DCell) {
  const p = positionOf(cell);
  return { x: p.x + p.w / 2, y: p.y + p.h / 2 };
}

const resolvedEdges = computed(() => {
  const list: Array<{ cell: ISM2DCell; path: string; stroke: string; width: number; dashed: boolean }> = [];
  for (const cell of props.cells || []) {
    if (cell.shape !== "edge" && !cell.source && !cell.target) continue;
    const source = resolveEdgeNode(cell, cell.source);
    const target = resolveEdgeNode(cell, cell.target);
    const points: Array<{ x: number; y: number }> = [];
    if (source) points.push(centerOf(source));
    if (Array.isArray(cell.vertices)) {
      for (const v of cell.vertices) {
        const x = Number(v.x);
        const y = Number(v.y);
        if (Number.isFinite(x) && Number.isFinite(y)) points.push({ x, y });
      }
    }
    if (target) points.push(centerOf(target));
    if (points.length < 2) continue;
    const path = points.map((pt, index) => `${index === 0 ? "M" : "L"} ${pt.x} ${pt.y}`).join(" ");
    const detail = cell.data?.detail || {};
    const style = detail.style || {};
    list.push({
      cell,
      path,
      stroke: String(style.lineColor || style.borderColor || style.foreColor || "#36cfc9"),
      width: Math.max(1, Number(style.borderWidth || style.lineWidth || 2)),
      dashed: style.borderStyle === "dashed" || style.lineStyle === "dashed"
    });
  }
  return list;
});

function onCellTrigger(cell: ISM2DCell, payload: AnyRec) {
  emit("cell-trigger", cell, payload);
  if (payload?.event === "click" || payload?.event === undefined) {
    emit("cell-click", cell, payload);
  }
}

function onSceneClick(event: MouseEvent) {
  emit("scene-click", event);
}
</script>

<style src="@/styles/views/device/Display2DScene.css"></style>

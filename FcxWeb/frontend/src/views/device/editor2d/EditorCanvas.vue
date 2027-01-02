<template>
  <div class="ism-canvas-wrap" :class="{ 'show-guides': showGuides }">
    <div
      ref="scrollerRef"
      class="x6-container"
      :style="rulerVars"
      @scroll.passive="onScroll"
      @dragover.prevent
      @drop="onDrop"
      @mousedown.self="onBackgroundDown"
      @wheel="onWheel"
      @contextmenu.prevent="openContextMenu($event, null)"
    >
      <div class="canvas-scroll-content" :style="scrollContentStyle">
        <div ref="rulerHRef" class="ruler-horizontal" @mousedown.stop="startGuideDrag($event, 'h')">
          <div class="ruler-tick" v-for="tick in horizontalTicks" :key="tick" :style="{ left: tick * zoom + 'px' }">{{ tick }}</div>
        </div>
        <div ref="rulerVRef" class="ruler-vertical" @mousedown.stop="startGuideDrag($event, 'v')">
          <div class="ruler-tick" v-for="tick in verticalTicks" :key="tick" :style="{ top: tick * zoom + 'px' }">{{ tick }}</div>
        </div>
        <div
          ref="stageRef"
          class="graph-container ism-stage"
          :data-page-id="page?.id"
          :style="stageStyle"
          @mousedown.self="onBackgroundDown"
          @contextmenu.prevent.self="openContextMenu($event, null)"
        >
          <div v-if="showGrid" class="ism-stage-grid" :style="gridStyle"></div>
          <div class="x6-backstage" ref="x6BackstageRef"></div>

          <div
            v-for="cell in renderCells"
            :key="cell.id"
            class="ism-stage-cell"
            :class="{
              selected: selectedIds.includes(cell.id),
              locked: cell.data?.locked,
              hidden: cell.data?.detail?.style?.visible === 0
            }"
            :data-cell-id="cell.id"
            :style="cellWrapperStyle(cell)"
            @mousedown.stop="startCellDrag($event, cell)"
            @dblclick.stop="onCellDblClick(cell)"
            @contextmenu.prevent.stop="openContextMenu($event, cell)"
          >
            <ISM2DNode
              :shape="cell.shape"
              :detail="cell.data?.detail"
              :cell="cell"
              :selected="selectedIds.includes(cell.id)"
              edit-mode
              @trigger="onNodeTrigger(cell, $event)"
              @navigate="onNodeNavigate(cell, $event)"
            />
          </div>

          <!-- 连接线（edge cells） -->
          <div v-if="resolvedEdges.length" class="ism-stage-edges">
            <svg :width="stageWidth" :height="stageHeight" :viewBox="`0 0 ${stageWidth} ${stageHeight}`">
              <g v-for="edge in resolvedEdges" :key="`edge-${edge.cell.id}`">
                <path
                  :d="edge.path"
                  fill="none"
                  :stroke="selectedIds.includes(edge.cell.id) ? '#14a0c4' : edge.stroke"
                  :stroke-width="Math.max(1, edge.width + (selectedIds.includes(edge.cell.id) ? 1 : 0))"
                  :stroke-dasharray="edge.dashed ? '8 6' : undefined"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="ism-stage-edge-path"
                  @mousedown.stop.prevent="selectOnly(edge.cell.id)"
                  @contextmenu.prevent.stop="openContextMenu($event, edge.cell)"
                />
                <template v-if="selectedIds.includes(edge.cell.id)">
                  <circle
                    v-for="(vtx, vIdx) in edge.handles"
                    :key="`vtx-${edge.cell.id}-${vIdx}`"
                    :cx="vtx.x"
                    :cy="vtx.y"
                    r="5"
                    class="ism-stage-edge-vertex"
                    @mousedown.stop.prevent="startVertexDrag($event, edge.cell, vIdx)"
                    @contextmenu.prevent.stop="openContextMenu($event, edge.cell)"
                  />
                </template>
              </g>
            </svg>
          </div>

          <!-- 参考线 -->
          <template v-if="showGuides">
            <div
              v-for="(g, idx) in guides"
              :key="`guide-${idx}`"
              class="ism-guide-line"
              :class="g.axis === 'h' ? 'guide-h' : 'guide-v'"
              :style="guideStyle(g)"
              @mousedown.stop="startExistingGuideDrag($event, g)"
            ></div>
          </template>

          <!-- 选中框 & 手柄 -->
          <template v-if="selectionBox">
            <div class="ism-selection-box" :style="selectionBoxStyle"></div>
            <template v-for="handle in resizeHandles" :key="handle">
              <span
                class="ism-resize-handle"
                :class="`handle-${handle}`"
                :style="handleStyle(handle)"
                @mousedown.stop.prevent="startResize($event, handle)"
              ></span>
            </template>
            <span class="ism-rotate-handle" :style="rotateHandleStyle" :title="$t('editor.auto.rotate')" @mousedown.stop.prevent="startRotate($event)"></span>
          </template>

          <div v-if="isFormatPainter" class="format-painter-hint">{{ $t('editor.auto.formatPainterEnabledBanner') }}</div>
        </div>
      </div>

      <div v-if="showMinimap && page" class="canvas-minimap" @mousedown.stop>
        <div class="canvas-minimap-title">{{ $t('editor.auto.minimap') }}</div>
        <div class="canvas-minimap-stage" :style="minimapStageStyle" @click="onMinimapClick">
          <div
            v-for="cell in page.cells"
            :key="`mini-${cell.id}`"
            class="canvas-minimap-cell"
            :class="{ selected: selectedIds.includes(cell.id) }"
            :style="minimapCellStyle(cell)"
          ></div>
          <div class="canvas-minimap-view" :style="minimapViewStyle"></div>
        </div>
      </div>

      <div
        v-if="contextMenu.visible"
        class="ism-context-menu"
        :style="{ left: contextMenu.x + 'px', top: contextMenu.y + 'px' }"
        @mousedown.stop
      >
        <button
          v-for="item in contextMenuItems"
          :key="item.key"
          type="button"
          class="context-menu-item"
          :class="{ danger: ['Delete'].includes(item.key), disabled: contextItemDisabled(item.key) }"
          :disabled="contextItemDisabled(item.key)"
          @click="onContextMenuClick(item.key)"
        >
          {{ contextLabel(item.key) }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, reactive, ref, shallowRef, watch } from "vue";
import { Graph } from "@antv/x6";
import ISM2DNode from "@/views/device/editor/shared/components/ISM2DNode.vue";
import { EDITOR_REFERENCE } from "@/views/device/editor/shared/componentRegistry";
import { makeId, deepClone } from "@/views/device/editor/shared/displayPayload";
import { useI18nLocale } from "@/composables/useI18nLocale";
const { t } = useI18nLocale();

defineOptions({ name: "Editor2DCanvas" });

const props = withDefaults(
  defineProps<{
    page: any;
    selectedIds?: string[];
    zoom?: number;
    showGrid?: boolean;
    showGuides?: boolean;
    showMinimap?: boolean;
    snap?: boolean;
    isFormatPainter?: boolean;
  }>(),
  {
    selectedIds: () => [],
    zoom: 1,
    showGrid: true,
    showGuides: true,
    showMinimap: true,
    snap: true,
    isFormatPainter: false
  }
);

const emit = defineEmits<{
  (e: "select", ids: string[]): void;
  (e: "before-change"): void;
  (e: "change"): void;
  (e: "drop-component", payload: { item: any; x: number; y: number }): void;
  (e: "cell-dblclick", cell: any): void;
  (e: "context-action", action: string, cell: any): void;
  (e: "node-trigger", cell: any, payload: any): void;
  (e: "node-navigate", cell: any, payload: any): void;
}>();

const rootRef = ref<HTMLElement | null>(null);
const scrollerRef = ref<HTMLElement | null>(null);
const stageRef = ref<HTMLElement | null>(null);
const rulerHRef = ref<HTMLElement | null>(null);
const rulerVRef = ref<HTMLElement | null>(null);
const x6BackstageRef = ref<HTMLElement | null>(null);
const x6Graph = shallowRef<Graph | null>(null);
const scrollState = reactive({ left: 0, top: 0, width: 0, height: 0 });

const GRID_SIZE = 8;
const resizeHandles = ["nw", "n", "ne", "e", "se", "s", "sw", "w"] as const;
const guides = reactive<Array<{ axis: "h" | "v"; pos: number }>>([
  { axis: "h", pos: 80 },
  { axis: "v", pos: 80 }
]);

interface DragState {
  mode: "move" | "resize" | "rotate" | "guide" | "existing-guide" | "vertex";
  startX: number;
  startY: number;
  cellId?: string;
  handle?: string;
  starts: Array<{ id: string; x: number; y: number; w: number; h: number; angle: number }>;
  guide?: { axis: "h" | "v"; pos: number };
  vertexIndex?: number;
  origVertex?: { x: number; y: number };
  moved: boolean;
  pushed: boolean;
}
let dragState: DragState | null = null;

const contextMenu = reactive({ visible: false, x: 0, y: 0, cell: null as any });
const contextMenuKeys: string[] = (EDITOR_REFERENCE?.editor2d?.contextMenu as string[]) || [];

const renderCells = computed(() => {
  const cells = props.page?.cells || [];
  return [...cells]
    .filter((c) => c.shape !== "edge")
    .sort((a, b) => Number(a.zIndex ?? 0) - Number(b.zIndex ?? 0));
});

const selectedCells = computed(() => {
  const ids = new Set(props.selectedIds);
  return (props.page?.cells || []).filter((c: any) => ids.has(c.id));
});

const selectionBox = computed(() => {
  const cells = selectedCells.value.filter((cell: any) => cell.shape !== "edge" && !cell.source && !cell.target);
  if (!cells.length) return null;
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  for (const cell of cells) {
    const p = cell.data?.detail?.style?.position || {};
    const x = Number(p.x) || 0;
    const y = Number(p.y) || 0;
    const w = Number(p.w) || 0;
    const h = Number(p.h) || 0;
    minX = Math.min(minX, x);
    minY = Math.min(minY, y);
    maxX = Math.max(maxX, x + w);
    maxY = Math.max(maxY, y + h);
  }
  return { x: minX, y: minY, w: maxX - minX, h: maxY - minY };
});

const scrollContentStyle = computed(() => {
  const page = props.page;
  if (!page) return {};
  const w = (Number(page.layer?.width) || 1920) * props.zoom;
  const h = (Number(page.layer?.height) || 1080) * props.zoom;
  return { width: `${w + 40}px`, height: `${h + 40}px` };
});

const rulerVars = computed(() => {
  const page = props.page;
  const w = (Number(page?.layer?.width) || 1920) * props.zoom;
  const h = (Number(page?.layer?.height) || 1080) * props.zoom;
  return {
    "--rulerWidth": `${Math.max(0, w - 20)}px`,
    "--rulerHeight": `${Math.max(0, h - 20)}px`
  } as Record<string, string>;
});

const stageStyle = computed(() => {
  const page = props.page;
  if (!page) return {};
  const layer = page.layer || {};
  const style: Record<string, string> = {
    width: `${Number(layer.width) || 1920}px`,
    height: `${Number(layer.height) || 1080}px`,
    backgroundColor: layer.backColor || "#ffffff",
    transform: `scale(${props.zoom})`,
    transformOrigin: "top left"
  };
  if (layer.backgroundImage) {
    style.backgroundImage = `url(${layer.backgroundImage})`;
    style.backgroundSize = "100% 100%";
    style.backgroundRepeat = "no-repeat";
  }
  return style;
});

const gridStyle = computed(() => {
  const layer = props.page?.layer || {};
  const w = Number(layer.width) || 1920;
  const h = Number(layer.height) || 1080;
  return {
    width: `${w}px`,
    height: `${h}px`,
    backgroundSize: `${GRID_SIZE * 2}px ${GRID_SIZE * 2}px, ${GRID_SIZE}px ${GRID_SIZE}px, ${GRID_SIZE}px ${GRID_SIZE}px`,
    backgroundImage:
      "linear-gradient(to right, rgba(19,194,194,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(19,194,194,0.16) 1px, transparent 1px), linear-gradient(to right, rgba(120,140,150,0.09) 1px, transparent 1px), linear-gradient(to bottom, rgba(120,140,150,0.09) 1px, transparent 1px)"
  };
});

const horizontalTicks = computed(() => {
  const max = Math.max(0, (Number(props.page?.layer?.width) || 1920) - 20);
  const out: number[] = [];
  for (let i = 0; i <= max; i += 100) out.push(i);
  return out;
});
const verticalTicks = computed(() => {
  const max = Math.max(0, (Number(props.page?.layer?.height) || 1080) - 20);
  const out: number[] = [];
  for (let i = 0; i <= max; i += 100) out.push(i);
  return out;
});

const selectionBoxStyle = computed(() => {
  const box = selectionBox.value;
  if (!box) return {};
  return {
    left: `${box.x}px`,
    top: `${box.y}px`,
    width: `${box.w}px`,
    height: `${box.h}px`
  };
});

const rotateHandleStyle = computed(() => {
  const box = selectionBox.value;
  if (!box) return {};
  return {
    left: `${box.x + box.w / 2}px`,
    top: `${box.y - 26}px`
  };
});

function handleStyle(handle: string) {
  const box = selectionBox.value;
  if (!box) return {};
  const left = handle.includes("w") ? box.x : handle.includes("e") ? box.x + box.w : box.x + box.w / 2;
  const top = handle.includes("n") ? box.y : handle.includes("s") ? box.y + box.h : box.y + box.h / 2;
  return { left: `${left}px`, top: `${top}px` };
}

function cellWrapperStyle(cell: any) {
  const style = cell.data?.detail?.style || {};
  const pos = style.position || {};
  const w = Number(pos.w) || 100;
  const h = Number(pos.h) || 100;
  const angle = Number(style.transform) || 0;
  let transform = "";
  if (Number(style.transform) === -1099) transform = "perspective(800px) rotateY(180deg)";
  else if (Number(style.transform) === -1098) transform = "perspective(800px) rotateX(180deg)";
  else if (angle) transform = `rotate(${angle}deg)`;
  return {
    left: `${Number(pos.x) || 0}px`,
    top: `${Number(pos.y) || 0}px`,
    width: `${w}px`,
    height: `${h}px`,
    zIndex: Number(style.zIndex ?? cell.zIndex ?? 0),
    opacity: style.visible === 0 ? 0.35 : Number(style.opacity ?? 1),
    transform
  };
}

const stageWidth = computed(() => Number(props.page?.layer?.width) || 1920);
const stageHeight = computed(() => Number(props.page?.layer?.height) || 1080);

function resolveEdgeNode(cell: any, ref: any) {
  if (!ref) return null;
  const id = typeof ref === "string" ? ref : String(ref.cell ?? ref.id ?? ref.cellId ?? "");
  if (!id) return null;
  return (props.page?.cells || []).find((item: any) => item.id === id) || null;
}

function nodeCenter(cell: any) {
  const pos = cell.data?.detail?.style?.position || {};
  return {
    x: (Number(pos.x) || 0) + (Number(pos.w) || 0) / 2,
    y: (Number(pos.y) || 0) + (Number(pos.h) || 0) / 2
  };
}

function edgeVertexList(cell: any): Array<{ x: number; y: number }> {
  const raw = Array.isArray(cell.vertices) && cell.vertices.length
    ? cell.vertices
    : Array.isArray(cell.data?.detail?.style?.points)
      ? cell.data.detail.style.points
      : [];
  return raw
    .map((v: any) => ({ x: Number(v?.x), y: Number(v?.y) }))
    .filter((v: any) => Number.isFinite(v.x) && Number.isFinite(v.y));
}

const resolvedEdges = computed(() => {
  const list: Array<{ cell: any; path: string; stroke: string; width: number; dashed: boolean; handles: Array<{ x: number; y: number }> }> = [];
  for (const cell of props.page?.cells || []) {
    if (cell.shape !== "edge" && !cell.source && !cell.target) continue;
    const source = resolveEdgeNode(cell, cell.source);
    const target = resolveEdgeNode(cell, cell.target);
    const handles = edgeVertexList(cell);
    const points: Array<{ x: number; y: number }> = [];
    if (source) points.push(nodeCenter(source));
    points.push(...handles);
    if (target) points.push(nodeCenter(target));
    if (points.length < 2) continue;
    const path = points.map((pt, index) => `${index === 0 ? "M" : "L"} ${pt.x} ${pt.y}`).join(" ");
    const style = cell.data?.detail?.style || {};
    list.push({
      cell,
      path,
      stroke: String(style.foreColor || style.lineColor || style.borderColor || "#13c2c2"),
      width: Math.max(1, Number(style.lineWidth || style.borderWidth || 2)),
      dashed: style.borderStyle === "dashed" || style.lineStyle === "dashed",
      handles
    });
  }
  return list;
});

function startVertexDrag(event: MouseEvent, cell: any, index: number) {
  if (event.button !== 0) return;
  if (cell.data?.locked) {
    selectOnly(cell.id);
    return;
  }
  selectOnly(cell.id);
  const handles = edgeVertexList(cell);
  const orig = handles[index];
  if (!orig) return;
  if (!Array.isArray(cell.vertices) || !cell.vertices.length) {
    cell.vertices = handles.map((v) => ({ ...v }));
  }
  dragState = {
    mode: "vertex",
    startX: event.clientX,
    startY: event.clientY,
    cellId: cell.id,
    vertexIndex: index,
    origVertex: { ...orig },
    starts: [],
    moved: false,
    pushed: false
  };
  attachDragListeners();
}

function guideStyle(g: { axis: "h" | "v"; pos: number }) {
  return g.axis === "h"
    ? { top: `${g.pos}px`, left: "0px", width: "100%", height: "1px" }
    : { left: `${g.pos}px`, top: "0px", height: "100%", width: "1px" };
}

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v));
}

function snapValue(v: number) {
  return props.snap ? Math.round(v / GRID_SIZE) * GRID_SIZE : Math.round(v);
}

function selectOnly(id: string) {
  emit("select", [id]);
}

function startCellDrag(event: MouseEvent, cell: any) {
  if (event.button !== 0) return;
  const detail = cell.data?.detail;
  const style = detail?.style || {};
  if (props.isFormatPainter) {
    emit("context-action", "apply-format", cell);
    return;
  }
  if (cell.data?.locked) {
    selectOnly(cell.id);
    return;
  }
  const multi = event.shiftKey || event.ctrlKey || event.metaKey;
  if (multi) {
    const set = new Set(props.selectedIds);
    if (set.has(cell.id)) set.delete(cell.id);
    else set.add(cell.id);
    emit("select", [...set]);
  } else if (!props.selectedIds.includes(cell.id)) {
    selectOnly(cell.id);
  }
  const ids = new Set(props.selectedIds);
  ids.add(cell.id);
  const starts = (props.page?.cells || [])
    .filter((c: any) => ids.has(c.id) && !c.data?.locked)
    .map((c: any) => {
      const p = c.data?.detail?.style?.position || {};
      return {
        id: c.id,
        x: Number(p.x) || 0,
        y: Number(p.y) || 0,
        w: Number(p.w) || 0,
        h: Number(p.h) || 0,
        angle: Number(c.data?.detail?.style?.transform) || 0
      };
    });
  dragState = {
    mode: "move",
    startX: event.clientX,
    startY: event.clientY,
    cellId: cell.id,
    starts,
    moved: false,
    pushed: false
  };
  attachDragListeners();
}

function startResize(event: MouseEvent, handle: string) {
  const cells = selectedCells.value;
  if (!cells.length || cells.some((c: any) => c.data?.locked)) return;
  const starts = cells.map((c: any) => {
    const p = c.data?.detail?.style?.position || {};
    return {
      id: c.id,
      x: Number(p.x) || 0,
      y: Number(p.y) || 0,
      w: Number(p.w) || 0,
      h: Number(p.h) || 0,
      angle: Number(c.data?.detail?.style?.transform) || 0
    };
  });
  dragState = {
    mode: "resize",
    startX: event.clientX,
    startY: event.clientY,
    handle,
    starts,
    moved: false,
    pushed: false
  };
  attachDragListeners();
}

function startRotate(event: MouseEvent) {
  const cells = selectedCells.value;
  if (!cells.length) return;
  dragState = {
    mode: "rotate",
    startX: event.clientX,
    startY: event.clientY,
    starts: cells.map((c: any) => {
      const p = c.data?.detail?.style?.position || {};
      return {
        id: c.id,
        x: Number(p.x) || 0,
        y: Number(p.y) || 0,
        w: Number(p.w) || 0,
        h: Number(p.h) || 0,
        angle: Number(c.data?.detail?.style?.transform) || 0
      };
    }),
    moved: false,
    pushed: false
  };
  attachDragListeners();
}

function findCell(id: string) {
  return (props.page?.cells || []).find((c: any) => c.id === id);
}

function onDragMove(event: MouseEvent) {
  const state = dragState;
  const page = props.page;
  if (!state || !page) return;
  const dx = (event.clientX - state.startX) / props.zoom;
  const dy = (event.clientY - state.startY) / props.zoom;
  if (!state.moved && (Math.abs(dx) > 1 || Math.abs(dy) > 1)) {
    if (!state.pushed) {
      emit("before-change");
      state.pushed = true;
    }
    state.moved = true;
  }
  if (!state.moved) return;
  const canvasW = Number(page.layer?.width) || 1920;
  const canvasH = Number(page.layer?.height) || 1080;

  if (state.mode === "move") {
    for (const s of state.starts) {
      const cell = findCell(s.id);
      if (!cell) continue;
      const pos = cell.data.detail.style.position;
      pos.x = clamp(snapValue(s.x + dx), 0, Math.max(0, canvasW - s.w));
      pos.y = clamp(snapValue(s.y + dy), 0, Math.max(0, canvasH - s.h));
      syncCellBox(cell);
    }
  } else if (state.mode === "resize") {
    const handle = state.handle || "se";
    const s = state.starts[0];
    if (!s) return;
    const cell = findCell(s.id);
    if (!cell) return;
    const pos = cell.data.detail.style.position;
    let x = s.x, y = s.y, w = s.w, h = s.h;
    if (handle.includes("e")) w = s.w + dx;
    if (handle.includes("s")) h = s.h + dy;
    if (handle.includes("w")) { w = s.w - dx; x = s.x + dx; }
    if (handle.includes("n")) { h = s.h - dy; y = s.y + dy; }
    w = Math.max(8, snapValue(w));
    h = Math.max(8, snapValue(h));
    if (handle.includes("w")) x = s.x + s.w - w;
    if (handle.includes("n")) y = s.y + s.h - h;
    pos.x = clamp(Math.round(x), 0, canvasW - 8);
    pos.y = clamp(Math.round(y), 0, canvasH - 8);
    pos.w = clamp(Math.round(w), 8, canvasW - pos.x);
    pos.h = clamp(Math.round(h), 8, canvasH - pos.y);
    syncCellBox(cell);
  } else if (state.mode === "rotate") {
    const cell = findCell(state.starts[0]?.id);
    if (!cell) return;
    const delta = Math.round(dx * 0.8);
    cell.data.detail.style.transform = ((Number(state.starts[0].angle) || 0) + delta) % 360;
  } else if (state.mode === "vertex" && state.origVertex && state.vertexIndex !== undefined) {
    const cell = findCell(state.cellId);
    if (!cell) return;
    if (!Array.isArray(cell.vertices)) cell.vertices = [];
    const x = clamp(snapValue(state.origVertex.x + dx), 0, canvasW);
    const y = clamp(snapValue(state.origVertex.y + dy), 0, canvasH);
    const v = { x, y };
    if (cell.vertices[state.vertexIndex]) Object.assign(cell.vertices[state.vertexIndex], v);
    else cell.vertices[state.vertexIndex] = v;
    if (cell.data?.detail?.style) {
      if (!Array.isArray(cell.data.detail.style.points)) cell.data.detail.style.points = [];
      if (cell.data.detail.style.points[state.vertexIndex]) Object.assign(cell.data.detail.style.points[state.vertexIndex], v);
      else cell.data.detail.style.points[state.vertexIndex] = v;
    }
  } else if ((state.mode === "guide" || state.mode === "existing-guide") && state.guide) {
    const stageRect = stageRef.value?.getBoundingClientRect();
    if (!stageRect) return;
    if (state.guide.axis === "h") {
      state.guide.pos = clamp(Math.round((event.clientY - stageRect.top) / props.zoom), 0, canvasH);
    } else {
      state.guide.pos = clamp(Math.round((event.clientX - stageRect.left) / props.zoom), 0, canvasW);
    }
  }
  emit("change");
}

function syncCellBox(cell: any) {
  const pos = cell.data.detail.style.position;
  cell.position = { x: pos.x, y: pos.y };
  cell.size = { width: pos.w, height: pos.h };
  cell.attrs = cell.attrs || { body: {} };
  if (cell.attrs.body) cell.attrs.body.fill = cell.data.detail.style.backColor;
}

function onDragEnd() {
  detachDragListeners();
  dragState = null;
}

function attachDragListeners() {
  window.addEventListener("mousemove", onDragMove);
  window.addEventListener("mouseup", onDragEnd);
}
function detachDragListeners() {
  window.removeEventListener("mousemove", onDragMove);
  window.removeEventListener("mouseup", onDragEnd);
}

function startGuideDrag(event: MouseEvent, axis: "h" | "v") {
  if (!props.showGuides) return;
  event.preventDefault();
  const stageRect = stageRef.value?.getBoundingClientRect();
  if (!stageRect) return;
  const pos = axis === "h" ? Math.round((event.clientY - stageRect.top) / props.zoom) : Math.round((event.clientX - stageRect.left) / props.zoom);
  const g = { axis, pos: Math.max(0, pos) };
  guides.push(g);
  dragState = { mode: "guide", startX: event.clientX, startY: event.clientY, starts: [], guide: g, moved: true, pushed: true };
  attachDragListeners();
}

function startExistingGuideDrag(event: MouseEvent, g: { axis: "h" | "v"; pos: number }) {
  dragState = { mode: "existing-guide", startX: event.clientX, startY: event.clientY, starts: [], guide: g, moved: false, pushed: true };
  attachDragListeners();
}

function resolveCellAt(target: EventTarget | null) {
  const el = (target as HTMLElement | null)?.closest?.("[data-cell-id]") as HTMLElement | null;
  if (!el) return null;
  const id = el.getAttribute("data-cell-id");
  return (props.page?.cells || []).find((c: any) => c.id === id) || null;
}

function onBackgroundDown(event: MouseEvent) {
  if (event.button !== 0) return;
  contextMenu.visible = false;
  emit("select", []);
}

function openContextMenu(event: MouseEvent, cell: any) {
  contextMenu.visible = true;
  contextMenu.x = event.clientX;
  contextMenu.y = event.clientY;
  contextMenu.cell = cell || resolveCellAt(event.target);
  if (contextMenu.cell && !props.selectedIds.includes(contextMenu.cell.id)) {
    selectOnly(contextMenu.cell.id);
  }
}

function contextLabel(key: string) {
  const labels: Record<string, string> = {
    Paste: t('editor.auto.paste'),
    Copy: t('editor.auto.copy'),
    Delete: t('editor.auto.delete'),
    Lock: t('editor.auto.lock'),
    UnLock: t('editor.auto.unlock'),
    PageAttr: t('editor.auto.pageProperties'),
    Group: t('editor.auto.group'),
    GroupTogether: t('editor.auto.group'),
    UnGroup: t('editor.auto.ungroup'),
    AllSelect: t('editor.auto.selectAll'),
    topAlign: t('editor.auto.alignTop'),
    bottomAlign: t('editor.auto.alignBottom'),
    leftAlign: t('editor.auto.alignLeft'),
    rightAlign: t('editor.auto.alignRight'),
    VerticalEquidistant: t('editor.auto.distributeVertically'),
    HorizontalEquidistant: t('editor.auto.distributeHorizontally'),
    Revolve: t('editor.auto.rotateClockwise'),
    Reverse: t('editor.auto.rotateCounterclockwise'),
    FlipVertical: t('editor.auto.flipVertical'),
    FlipHorizontally: t('editor.auto.flipHorizontal'),
    ConnectShow: t('editor.auto.showConnectionPoints'),
    ConnectHide: t('editor.auto.hideConnectionPoints'),
    AuxiliaryLine: t('editor.auto.showGuides'),
    AuxiliaryLineClose: t('editor.auto.hideGuides'),
    ShowMinMap: t('editor.auto.showMinimap'),
    HideMinMap: t('editor.auto.hideMinimap'),
    DeleteVertex: t('editor.auto.deleteVertex')
  };
  return labels[key] || key;
}

function contextItems() {
  return contextMenuKeys.length ? contextMenuKeys : Object.keys({
    Paste: 1, Copy: 1, Delete: 1, Lock: 1, UnLock: 1, PageAttr: 1, GroupTogether: 1, UnGroup: 1, AllSelect: 1
  });
}
const contextMenuItems = computed(() => contextItems().map((key) => ({ key })));

function contextItemDisabled(key: string) {
  if (!contextMenu.cell) return !["Paste", "PageAttr", "AllSelect", "AuxiliaryLine", "AuxiliaryLineClose", "ShowMinMap", "HideMinMap"].includes(key);
  if (key === "DeleteVertex") {
    return !(contextMenu.cell.shape === "edge" && edgeVertexList(contextMenu.cell).length > 0);
  }
  return false;
}

function onContextMenuClick(key: string) {
  const cell = contextMenu.cell;
  contextMenu.visible = false;
  emit("context-action", key, cell);
}

function onCellDblClick(cell: any) {
  emit("cell-dblclick", cell);
}

function onNodeTrigger(cell: any, payload: any) {
  emit("node-trigger", cell, payload);
}

function onNodeNavigate(cell: any, payload: any) {
  emit("node-navigate", cell, payload);
}

function onDrop(event: DragEvent) {
  const raw = event.dataTransfer?.getData("application/x-ism2d-component");
  if (!raw) return;
  let item: any = null;
  try {
    item = JSON.parse(raw);
  } catch {
    return;
  }
  const stage = stageRef.value;
  if (!stage) return;
  const rect = stage.getBoundingClientRect();
  const x = (event.clientX - rect.left) / props.zoom;
  const y = (event.clientY - rect.top) / props.zoom;
  emit("drop-component", { item, x, y });
}

function onWheel(event: WheelEvent) {
  if (!event.ctrlKey && !event.metaKey) return;
  event.preventDefault();
  emit("context-action", event.deltaY < 0 ? "zoomIn" : "zoomOut", null);
}

function onScroll() {
  const scroller = scrollerRef.value;
  if (!scroller) return;
  scrollState.left = scroller.scrollLeft;
  scrollState.top = scroller.scrollTop;
}

/* ------------------------------ 小地图 ------------------------------ */
const minimapScale = computed(() => {
  const layer = props.page?.layer || {};
  const w = Number(layer.width) || 1920;
  const h = Number(layer.height) || 1080;
  return Math.min(168 / w, 100 / h);
});
const minimapStageStyle = computed(() => {
  const layer = props.page?.layer || {};
  const w = Number(layer.width) || 1920;
  const h = Number(layer.height) || 1080;
  const s = minimapScale.value;
  return { width: `${w * s}px`, height: `${h * s}px` };
});
function minimapCellStyle(cell: any) {
  const pos = cell.data?.detail?.style?.position || {};
  const s = minimapScale.value;
  return {
    left: `${(Number(pos.x) || 0) * s}px`,
    top: `${(Number(pos.y) || 0) * s}px`,
    width: `${Math.max(1, (Number(pos.w) || 0) * s)}px`,
    height: `${Math.max(1, (Number(pos.h) || 0) * s)}px`
  };
}
const minimapViewStyle = computed(() => {
  const layer = props.page?.layer || {};
  const s = minimapScale.value;
  const scroller = scrollerRef.value;
  const vw = scroller?.clientWidth || 800;
  const vh = scroller?.clientHeight || 600;
  return {
    left: `${(scrollState.left / props.zoom) * s}px`,
    top: `${(scrollState.top / props.zoom) * s}px`,
    width: `${(vw / props.zoom) * s}px`,
    height: `${(vh / props.zoom) * s}px`
  };
});
function onMinimapClick(event: MouseEvent) {
  const scroller = scrollerRef.value;
  const el = event.currentTarget as HTMLElement;
  if (!scroller) return;
  const rect = el.getBoundingClientRect();
  const s = minimapScale.value;
  const x = (event.clientX - rect.left) / s;
  const y = (event.clientY - rect.top) / s;
  scroller.scrollLeft = x * props.zoom - scroller.clientWidth / 2;
  scroller.scrollTop = y * props.zoom - scroller.clientHeight / 2;
}

/* ------------------------------ X6 同步 ------------------------------ */
function initX6() {
  if (!x6BackstageRef.value) return;
  try {
    x6Graph.value = new Graph({
      container: x6BackstageRef.value,
      width: 1920,
      height: 1080,
      grid: { size: 8, visible: false },
      interacting: false,
      background: { color: "transparent" }
    });
  } catch {
    x6Graph.value = null;
  }
}

function syncX6() {
  const graph = x6Graph.value;
  const page = props.page;
  if (!graph || !page) return;
  try {
    graph.resize(Math.max(1, Number(page.layer?.width) || 1920), Math.max(1, Number(page.layer?.height) || 1080));
    const existing = new Set(graph.getCells().map((c: any) => c.id));
    const nextIds = new Set<string>();
    for (const cell of page.cells || []) {
      nextIds.add(cell.id);
      const pos = cell.data?.detail?.style?.position || {};
      const x = Number(pos.x) || 0;
      const y = Number(pos.y) || 0;
      const w = Math.max(1, Number(pos.w) || 1);
      const h = Math.max(1, Number(pos.h) || 1);
      const node = graph.getCellById(cell.id);
      if (node) {
        node.setPosition(x, y);
        node.setSize(w, h);
      } else {
        graph.addNode({
          id: cell.id,
          shape: "rect",
          x,
          y,
          width: w,
          height: h,
          attrs: { body: { fill: "transparent", stroke: "transparent" } }
        });
      }
      if (existing.has(cell.id)) existing.delete(cell.id);
    }
    for (const stale of existing) {
      const c = graph.getCellById(stale);
      if (c) graph.removeCell(c);
    }
  } catch {
    // X6 仅作为几何后端；异常时不影响画布渲染
  }
}

function syncCellSelection() {
  const graph = x6Graph.value;
  if (!graph) return;
  try {
    const selected = new Set(props.selectedIds);
    for (const cell of graph.getCells()) {
      if (!selected.has(cell.id)) continue;
      const pos = cell.getPosition();
      cell.setData({ ...(cell.getData() || {}), selected: true }, { overwrite: true });
      cell.setPosition(pos.x, pos.y);
    }
  } catch {
    // ignore
  }
}

let resizeObserver: ResizeObserver | null = null;

watch(
  () => [props.page?.cells, props.page?.layer?.width, props.page?.layer?.height],
  () => {
    nextTick(syncX6);
  },
  { deep: true }
);
watch(() => props.selectedIds, syncCellSelection, { deep: true });
watch(
  () => props.page?.id,
  () => nextTick(syncX6)
);

onMounted(() => {
  initX6();
  nextTick(syncX6);
  if (typeof ResizeObserver !== "undefined" && scrollerRef.value) {
    resizeObserver = new ResizeObserver(() => onScroll());
    resizeObserver.observe(scrollerRef.value);
  }
  window.addEventListener("mousedown", onGlobalMouseDown);
});

onBeforeUnmount(() => {
  detachDragListeners();
  window.removeEventListener("mousedown", onGlobalMouseDown);
  resizeObserver?.disconnect();
  resizeObserver = null;
  try {
    x6Graph.value?.dispose();
  } catch {
    // ignore
  }
  x6Graph.value = null;
});

function onGlobalMouseDown(event: MouseEvent) {
  if (!contextMenu.visible) return;
  const target = event.target as HTMLElement | null;
  if (target?.closest(".ism-context-menu")) return;
  contextMenu.visible = false;
}

defineExpose({
  scrollToCell(cell: any) {
    const scroller = scrollerRef.value;
    if (!scroller || !cell) return;
    const pos = cell.data?.detail?.style?.position || {};
    scroller.scrollTo({
      left: Math.max(0, (Number(pos.x) || 0) * props.zoom - scroller.clientWidth / 2),
      top: Math.max(0, (Number(pos.y) || 0) * props.zoom - scroller.clientHeight / 2),
      behavior: "smooth"
    });
  },
  getStageRect() {
    return stageRef.value?.getBoundingClientRect() || null;
  }
});
</script>

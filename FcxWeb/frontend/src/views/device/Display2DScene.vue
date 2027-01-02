<template>
  <div class="d2-scene" :style="stageStyle" @click="onSceneClick">
    <div v-if="showGrid" class="d2-scene-grid"></div>
    <div
      v-for="cell in sortedCells"
      :key="cell.id"
      class="d2-scene-cell"
      :class="{ interactive: clickableShapes.includes(cell.shape || cell.type) }"
      :style="cellOuterStyle(cell)"
      :data-cell-id="cell.id"
      @click.stop="onCellClick(cell, $event)"
    >
      <Display2DCellView :cell="cell" :runtime-value="resolveRuntime(cell)" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import Display2DCellView from "./Display2DCellView.vue";
import { cellOuterStyle, type Display2DCell, type Display2DLayer } from "./displayScene";

defineOptions({ name: "Display2DScene" });

const props = withDefaults(
  defineProps<{
    layer: Display2DLayer;
    cells: Display2DCell[];
    runtimeValues?: Record<string, unknown>;
    showGrid?: boolean;
  }>(),
  { runtimeValues: () => ({}), showGrid: false }
);

const emit = defineEmits<{
  (event: "cell-click", cell: Display2DCell, payload: MouseEvent): void;
  (event: "scene-click", payload: MouseEvent): void;
}>();

const clickableShapes = ["button", "switch", "input"];

const stageStyle = computed<Record<string, string | number>>(() => {
  const style: Record<string, string | number> = {
    width: `${props.layer.width}px`,
    height: `${props.layer.height}px`,
    backgroundColor: props.layer.backColor || "#061321"
  };
  if (props.layer.backImage) {
    style.backgroundImage = `url(${props.layer.backImage})`;
    style.backgroundSize = "100% 100%";
    style.backgroundRepeat = "no-repeat";
  }
  return style;
});

const sortedCells = computed(() =>
  [...(props.cells || [])].filter((cell) => cell.visible !== false).sort((a, b) => Number(a.zIndex ?? 0) - Number(b.zIndex ?? 0))
);

function resolveRuntime(cell: Display2DCell): string | number | boolean | null {
  const key = cell.dataBinding;
  if (!key) return null;
  const bag = props.runtimeValues || {};
  if (Object.prototype.hasOwnProperty.call(bag, key)) return bag[key] as string | number | boolean | null;
  return null;
}

function onCellClick(cell: Display2DCell, event: MouseEvent) {
  emit("cell-click", cell, event);
}

function onSceneClick(event: MouseEvent) {
  emit("scene-click", event);
}
</script>

<style scoped>
.d2-scene {
  position: relative;
  overflow: hidden;
  user-select: none;
  flex-shrink: 0;
}

.d2-scene-grid {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image: linear-gradient(rgba(255, 255, 255, 0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.06) 1px, transparent 1px);
  background-size: 24px 24px;
}

.d2-scene-cell {
  overflow: hidden;
}

.d2-scene-cell.interactive {
  cursor: pointer;
}
</style>

<template>
  <div class="d2-cell-view" :class="[`shape-${shapeClass}`]">
    <template v-if="shapeClass === 'value'">
      <span class="d2-value-text">{{ displayText }}</span>
      <span v-if="cell.unit" class="d2-value-unit">{{ cell.unit }}</span>
    </template>

    <template v-else-if="shapeClass === 'button'">
      <span class="d2-button-text">{{ cell.text || cell.name || "按钮" }}</span>
    </template>

    <template v-else-if="shapeClass === 'input'">
      <input class="d2-input" type="text" :value="cell.text" :placeholder="cell.name" readonly />
    </template>

    <template v-else-if="shapeClass === 'switch'">
      <div class="d2-switch-wrap">
        <div class="d2-switch-track" :class="{ on: switchOn }">
          <span class="d2-switch-knob"></span>
        </div>
        <span class="d2-switch-label">{{ cell.text || "开关" }}</span>
      </div>
    </template>

    <template v-else-if="shapeClass === 'lamp'">
      <div class="d2-lamp-wrap">
        <span class="d2-lamp" :class="{ on: lampOn }"></span>
        <span class="d2-lamp-label">{{ cell.text || "指示" }}</span>
      </div>
    </template>

    <template v-else-if="shapeClass === 'progress'">
      <div class="d2-progress-wrap">
        <div class="d2-progress-track">
          <div class="d2-progress-bar" :style="{ width: progressValue + '%' }"></div>
        </div>
        <span class="d2-progress-label">{{ displayText }}</span>
      </div>
    </template>

    <template v-else-if="shapeClass === 'image'">
      <img v-if="cell.imageUrl" class="d2-image" :src="cell.imageUrl" alt="" draggable="false" />
      <div v-else class="d2-media-placeholder">
        <svg viewBox="0 0 64 64" class="d2-placeholder-icon" aria-hidden="true">
          <rect x="8" y="12" width="48" height="40" rx="4" fill="none" stroke="currentColor" stroke-width="2" />
          <circle cx="22" cy="25" r="4" fill="currentColor" />
          <path d="M12 45 L26 32 L36 40 L43 34 L52 44" fill="none" stroke="currentColor" stroke-width="2.5" />
        </svg>
        <span>{{ cell.text || "图片" }}</span>
      </div>
    </template>

    <template v-else-if="shapeClass === 'video'">
      <div class="d2-media-placeholder d2-video">
        <span class="d2-play"></span>
        <span>{{ cell.text || "视频" }}</span>
      </div>
    </template>

    <template v-else-if="shapeClass === 'web'">
      <div class="d2-web-box">
        <span class="d2-web-dot"></span>
        <span>{{ cell.text || cell.imageUrl || "Web 组件" }}</span>
      </div>
    </template>

    <template v-else-if="shapeClass === 'lineChart' || shapeClass === 'historyCurve' || shapeClass === 'scatterChart' || shapeClass === 'relationChart'">
      <svg class="d2-chart-svg" viewBox="0 0 360 200" preserveAspectRatio="none" aria-hidden="true">
        <g stroke="currentColor" stroke-opacity="0.15" stroke-width="1">
          <line v-for="y in 4" :key="'h' + y" x1="16" :y1="y * 40" x2="344" :y2="y * 40" />
          <line x1="16" y1="16" x2="16" y2="184" />
          <line x1="344" y1="16" x2="344" y2="184" />
        </g>
        <template v-if="shapeClass === 'scatterChart' || shapeClass === 'relationChart'">
          <g v-if="shapeClass === 'relationChart'" stroke="#36cfc9" stroke-opacity="0.45" stroke-width="1.5">
            <line x1="80" y1="60" x2="180" y2="110" />
            <line x1="180" y1="110" x2="280" y2="70" />
            <line x1="180" y1="110" x2="220" y2="155" />
            <line x1="80" y1="60" x2="120" y2="150" />
          </g>
          <circle cx="80" cy="60" r="9" fill="#36cfc9" />
          <circle cx="180" cy="110" r="12" fill="#1677ff" />
          <circle cx="280" cy="70" r="8" fill="#faad14" />
          <circle cx="120" cy="150" r="7" fill="#ff7a45" />
          <circle cx="220" cy="155" r="9" fill="#9254de" />
        </template>
        <template v-else>
          <polyline
            points="20,160 74,118 128,132 182,64 236,96 288,42 338,72"
            fill="none"
            :stroke="lineColor"
            stroke-width="3"
            stroke-linejoin="round"
            stroke-linecap="round"
          />
          <polyline
            points="20,174 74,150 128,158 182,108 236,128 288,92 338,112"
            fill="none"
            stroke="#36cfc9"
            stroke-opacity="0.7"
            stroke-width="2"
            stroke-dasharray="6 5"
            stroke-linejoin="round"
          />
        </template>
      </svg>
      <span v-if="cell.text" class="d2-chart-title">{{ cell.text }}</span>
    </template>

    <template v-else-if="shapeClass === 'barChart'">
      <div class="d2-chart-wrap">
        <div class="d2-bars">
          <span v-for="(height, index) in barHeights" :key="index" class="d2-bar" :style="{ height: height + '%', background: barColors[index % barColors.length] }"></span>
        </div>
        <span v-if="cell.text" class="d2-chart-title">{{ cell.text }}</span>
      </div>
    </template>

    <template v-else-if="shapeClass === 'pieChart'">
      <div class="d2-pie-wrap">
        <div class="d2-pie"></div>
        <span v-if="cell.text" class="d2-chart-title">{{ cell.text }}</span>
      </div>
    </template>

    <template v-else-if="shapeClass === 'gaugeChart'">
      <div class="d2-gauge-wrap">
        <svg viewBox="0 0 200 130" class="d2-gauge-svg" aria-hidden="true">
          <path d="M 28 110 A 74 74 0 0 1 172 110" fill="none" stroke="currentColor" stroke-opacity="0.18" stroke-width="14" stroke-linecap="round" />
          <path d="M 28 110 A 74 74 0 0 1 118 38" fill="none" :stroke="lineColor" stroke-width="14" stroke-linecap="round" />
          <line x1="100" y1="104" x2="140" y2="58" :stroke="cell.color || '#d9f4ff'" stroke-width="4" stroke-linecap="round" />
          <circle cx="100" cy="104" r="8" :fill="cell.color || '#d9f4ff'" />
        </svg>
        <span class="d2-gauge-value">{{ displayText }}</span>
      </div>
    </template>

    <template v-else-if="shapeClass === 'arrow'">
      <svg viewBox="0 0 100 40" class="d2-arrow-svg" preserveAspectRatio="none" aria-hidden="true">
        <path d="M4 16 H64 V6 L96 20 L64 34 V24 H4 Z" :fill="cell.color || '#69c0ff'" />
      </svg>
    </template>

    <template v-else-if="isIndustrial">
      <div class="d2-industrial-wrap">
        <svg viewBox="0 0 64 64" class="d2-industrial-svg" aria-hidden="true">
          <template v-if="shapeClass === 'motor'">
            <circle cx="32" cy="32" r="22" fill="none" stroke="currentColor" stroke-width="3" />
            <path d="M22 43 V21 L32 36 L42 21 V43" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
          </template>
          <template v-else-if="shapeClass === 'pump'">
            <circle cx="32" cy="32" r="22" fill="none" stroke="currentColor" stroke-width="3" />
            <path d="M22 20 L22 44 L42 32 Z" fill="currentColor" fill-opacity="0.25" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round" />
            <path d="M42 20 H52 M42 44 H52" stroke="currentColor" stroke-width="3" stroke-linecap="round" />
          </template>
          <template v-else-if="shapeClass === 'fan' || shapeClass === 'hvac'">
            <circle cx="32" cy="32" r="22" fill="none" stroke="currentColor" stroke-width="3" />
            <path d="M32 32 C24 18 34 10 42 16 C42 24 36 28 32 32 Z" fill="currentColor" fill-opacity="0.4" />
            <path d="M32 32 C46 24 54 34 48 42 C40 42 36 36 32 32 Z" fill="currentColor" fill-opacity="0.4" />
            <path d="M32 32 C24 46 14 36 20 28 C28 28 30 30 32 32 Z" fill="currentColor" fill-opacity="0.4" />
            <circle cx="32" cy="32" r="4" fill="currentColor" />
          </template>
          <template v-else-if="shapeClass === 'valve'">
            <path d="M14 20 L32 32 L14 44 Z M50 20 L32 32 L50 44 Z" fill="currentColor" fill-opacity="0.3" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round" />
            <path d="M32 32 V14 M24 14 H40" stroke="currentColor" stroke-width="3" stroke-linecap="round" />
          </template>
          <template v-else-if="shapeClass === 'pipe'">
            <path d="M4 22 H60 V42 H4 Z" fill="currentColor" fill-opacity="0.18" stroke="currentColor" stroke-width="3" />
            <path d="M12 18 V46 M52 18 V46" stroke="currentColor" stroke-width="3" />
          </template>
          <template v-else-if="shapeClass === 'tank'">
            <rect x="14" y="10" width="36" height="44" rx="7" fill="none" stroke="currentColor" stroke-width="3" />
            <path d="M16 34 Q32 28 48 34 V46 Q32 50 16 46 Z" fill="currentColor" fill-opacity="0.28" />
            <path d="M32 10 V4" stroke="currentColor" stroke-width="2.5" />
          </template>
          <template v-else-if="shapeClass === 'mixer'">
            <rect x="16" y="14" width="32" height="40" rx="6" fill="none" stroke="currentColor" stroke-width="3" />
            <path d="M32 8 V48 M20 44 L44 44 M24 38 L40 38" stroke="currentColor" stroke-width="3" stroke-linecap="round" />
          </template>
          <template v-else-if="shapeClass === 'electric'">
            <path d="M36 6 L16 36 H30 L26 58 L48 26 H34 Z" fill="currentColor" fill-opacity="0.35" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round" />
          </template>
          <template v-else>
            <rect x="12" y="14" width="40" height="38" rx="6" fill="none" stroke="currentColor" stroke-width="3" />
            <path d="M20 44 L28 28 L36 40 L44 22" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" />
          </template>
        </svg>
        <span v-if="cell.text" class="d2-industrial-label">{{ cell.text }}</span>
      </div>
    </template>

    <template v-else-if="shapeClass === 'rect' || shapeClass === 'circle' || shapeClass === 'ellipse' || shapeClass === 'triangle' || shapeClass === 'diamond'">
      <span v-if="cell.text" class="d2-shape-text">{{ cell.text }}</span>
    </template>

    <template v-else-if="shapeClass === 'map'">
      <div class="d2-map-wrap">
        <div class="d2-map-grid"></div>
        <span class="d2-map-pin"></span>
        <span class="d2-map-label">{{ cell.text || "地图" }}</span>
      </div>
    </template>

    <template v-else>
      <span class="d2-plain-text">{{ cell.text || cell.name }}</span>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import type { Display2DCell } from "./displayScene";

defineOptions({ name: "Display2DCellView" });

const props = withDefaults(
  defineProps<{
    cell: Display2DCell;
    runtimeValue?: string | number | boolean | null;
  }>(),
  { runtimeValue: undefined }
);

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

const isIndustrial = computed(() =>
  [
    "motor",
    "pump",
    "fan",
    "valve",
    "pipe",
    "tank",
    "mixer",
    "hvac",
    "electric",
    "conveyor",
    "sensor",
    "boiler",
    "coolingTower",
    "compressor"
  ].includes(shapeClass.value)
);

const switchOn = computed(() => {
  if (props.runtimeValue !== undefined && props.runtimeValue !== null) return Boolean(props.runtimeValue);
  return Boolean((props.cell as Record<string, unknown>).active ?? false);
});

const lampOn = computed(() => {
  if (props.runtimeValue !== undefined && props.runtimeValue !== null) return Boolean(props.runtimeValue);
  return Boolean((props.cell as Record<string, unknown>).active ?? false);
});

const progressValue = computed(() => {
  const raw = props.runtimeValue !== undefined && props.runtimeValue !== null ? Number(props.runtimeValue) : Number((props.cell as Record<string, unknown>).value ?? 65);
  if (!Number.isFinite(raw)) return 65;
  return Math.max(0, Math.min(100, raw));
});

const lineColor = computed(() => props.cell.color || "#36cfc9");
const barHeights = [46, 72, 38, 88, 58, 76];
const barColors = ["#1677ff", "#36cfc9", "#faad14", "#ff7a45", "#9254de", "#52c41a"];

const displayText = computed(() => {
  let value: unknown = props.runtimeValue;
  if (value === undefined || value === null || value === "") value = props.cell.text;
  if (value === undefined || value === null || value === "") return "--";
  if (typeof value === "number" && Number.isFinite(value)) {
    const decimals = Number(props.cell.decimals ?? 0);
    if (decimals > 0) return value.toFixed(decimals);
    return String(value);
  }
  return String(value);
});
</script>

<style src="@/styles/views/device/Display2DCellView.css"></style>

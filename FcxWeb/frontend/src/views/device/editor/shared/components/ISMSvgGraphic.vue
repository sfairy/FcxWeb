<template>
  <svg
    class="ism-svg-graphic"
    :viewBox="isArrow ? '0 0 100 40' : '0 0 100 100'"
    :preserveAspectRatio="isArrow || shape.includes('arrows') ? 'none' : 'none'"
    aria-hidden="true"
  >
    <!-- 基础图形 -->
    <template v-if="kind === 'rect'">
      <rect x="1" y="1" width="98" height="98" :rx="cornerRadius" :fill="fill" :stroke="stroke" :stroke-width="strokeWidth" />
    </template>
    <template v-else-if="kind === 'circle'">
      <circle cx="50" cy="50" r="47" :fill="fill" :stroke="stroke" :stroke-width="strokeWidth" />
    </template>
    <template v-else-if="kind === 'ellipse'">
      <ellipse cx="50" cy="50" rx="48" ry="34" :fill="fill" :stroke="stroke" :stroke-width="strokeWidth" />
    </template>
    <template v-else-if="kind === 'diamond'">
      <polygon points="50,3 97,50 50,97 3,50" :fill="fill" :stroke="stroke" :stroke-width="strokeWidth" />
    </template>
    <template v-else-if="kind === 'triangle'">
      <polygon points="50,5 95,93 5,93" :fill="fill" :stroke="stroke" :stroke-width="strokeWidth" />
    </template>
    <template v-else-if="kind === 'line'">
      <line x1="3" y1="50" x2="97" y2="50" :stroke="stroke || foreColor" :stroke-width="Math.max(2, strokeWidth)" stroke-linecap="round" />
    </template>
    <template v-else-if="kind === 'cone'">
      <path d="M50 5 L92 78 A42 16 0 0 1 8 78 Z" :fill="fill" :stroke="stroke" :stroke-width="strokeWidth" />
      <ellipse cx="50" cy="78" rx="42" ry="16" fill="none" :stroke="stroke" :stroke-width="strokeWidth" />
    </template>
    <template v-else-if="kind === 'cylinder'">
      <path d="M10 20 V80 A40 13 0 0 0 90 80 V20 Z" :fill="fill" :stroke="stroke" :stroke-width="strokeWidth" />
      <ellipse cx="50" cy="20" rx="40" ry="13" :fill="fill" :stroke="stroke" :stroke-width="strokeWidth" />
    </template>
    <template v-else-if="kind === 'half-pie'">
      <path d="M8 88 A10 10 0 0 1 92 88 Z" :fill="fill" :stroke="stroke" :stroke-width="strokeWidth" />
      <path d="M8 88 L92 88" :stroke="stroke" :stroke-width="strokeWidth" />
    </template>
    <template v-else-if="kind === 'funnel'">
      <polygon points="6,8 94,8 60,55 60,94 40,94 40,55" :fill="fill" :stroke="stroke" :stroke-width="strokeWidth" />
    </template>
    <template v-else-if="kind === 'funnel-2'">
      <path d="M5 10 H95 L62 48 V92 H38 V48 Z" :fill="fill" :stroke="stroke" :stroke-width="strokeWidth" />
      <line x1="26" y1="30" x2="74" y2="30" :stroke="stroke" :stroke-width="strokeWidth" />
    </template>

    <!-- 3D 图形 -->
    <template v-else-if="kind === 'cube'">
      <template v-if="variant === 2">
        <polygon points="50,4 96,26 50,48 4,26" :fill="fill" :stroke="stroke" :stroke-width="strokeWidth" />
        <polygon points="4,26 50,48 50,96 4,72" :fill="lighten(fill, 0.18)" :stroke="stroke" :stroke-width="strokeWidth" />
        <polygon points="96,26 50,48 50,96 96,72" :fill="darken(fill)" :stroke="stroke" :stroke-width="strokeWidth" />
      </template>
      <template v-else-if="variant === 3">
        <polygon points="50,6 94,28 50,50 6,28" :fill="fill" :stroke="stroke" :stroke-width="strokeWidth" opacity="0.9" />
        <polygon points="6,28 50,50 50,94 6,72" :fill="lighten(fill, 0.25)" :stroke="stroke" :stroke-width="strokeWidth" />
        <polygon points="94,28 50,50 50,94 94,72" :fill="darken(fill)" :stroke="stroke" :stroke-width="strokeWidth" />
        <line x1="50" y1="50" x2="50" y2="94" :stroke="stroke" :stroke-width="strokeWidth" opacity="0.5" />
      </template>
      <template v-else>
        <polygon points="12,28 50,8 88,28 50,48" :fill="fill" :stroke="stroke" :stroke-width="strokeWidth" />
        <polygon points="12,28 50,48 50,92 12,72" :fill="lighten(fill, 0.18)" :stroke="stroke" :stroke-width="strokeWidth" />
        <polygon points="88,28 50,48 50,92 88,72" :fill="darken(fill)" :stroke="stroke" :stroke-width="strokeWidth" />
      </template>
    </template>
    <template v-else-if="kind === 'hexagon3d' || kind === 'octagon3d' || kind === 'pentagon3d' || kind === 'parallelogram3d'">
      <polygon :points="polygonPoints" :fill="fill" :stroke="stroke" :stroke-width="strokeWidth" />
      <polygon :points="innerPolygonPoints" :fill="lighten(fill, 0.22)" :stroke="stroke" :stroke-width="strokeWidth" opacity="0.85" />
      <line x1="50" y1="50" x2="50" y2="94" :stroke="stroke" :stroke-width="strokeWidth" opacity="0.5" />
    </template>
    <template v-else-if="kind === 'cylinder3d'">
      <path d="M14 24 V76 A36 12 0 0 0 86 76 V24 Z" :fill="fill" :stroke="stroke" :stroke-width="strokeWidth" />
      <ellipse cx="50" cy="24" rx="36" ry="12" :fill="lighten(fill, 0.25)" :stroke="stroke" :stroke-width="strokeWidth" />
    </template>

    <!-- 流程图形 -->
    <template v-else-if="kind === 'flowchart'">
      <template v-if="variant === 2">
        <polygon points="50,4 96,50 50,96 4,50" :fill="fill" :stroke="stroke" :stroke-width="strokeWidth" />
      </template>
      <template v-else-if="variant === 3">
        <polygon points="24,8 96,8 76,92 4,92" :fill="fill" :stroke="stroke" :stroke-width="strokeWidth" />
      </template>
      <template v-else-if="variant === 4">
        <polygon points="24,8 76,8 96,50 76,92 24,92 4,50" :fill="fill" :stroke="stroke" :stroke-width="strokeWidth" />
      </template>
      <template v-else-if="variant === 5">
        <circle cx="50" cy="50" r="46" :fill="fill" :stroke="stroke" :stroke-width="strokeWidth" />
      </template>
      <template v-else-if="variant === 6">
        <rect x="4" y="10" width="92" height="80" rx="18" :fill="fill" :stroke="stroke" :stroke-width="strokeWidth" />
      </template>
      <template v-else-if="variant === 7">
        <path d="M8 12 H92 V82 H52 L36 94 L38 82 H8 Z" :fill="fill" :stroke="stroke" :stroke-width="strokeWidth" />
      </template>
      <template v-else-if="variant === 8">
        <path d="M18 22 C18 6 82 6 82 22 V78 C82 94 18 94 18 78 Z" :fill="fill" :stroke="stroke" :stroke-width="strokeWidth" />
        <ellipse cx="50" cy="22" rx="32" ry="10" fill="none" :stroke="stroke" :stroke-width="strokeWidth" />
      </template>
      <template v-else-if="variant === 9">
        <polygon points="6,30 76,30 94,70 24,70" :fill="fill" :stroke="stroke" :stroke-width="strokeWidth" />
      </template>
      <template v-else-if="variant === 10">
        <polygon points="14,10 86,10 96,50 86,90 14,90 4,50" :fill="fill" :stroke="stroke" :stroke-width="strokeWidth" />
        <line x1="14" y1="10" x2="14" y2="90" :stroke="stroke" :stroke-width="strokeWidth" opacity="0.6" />
        <line x1="86" y1="10" x2="86" y2="90" :stroke="stroke" :stroke-width="strokeWidth" opacity="0.6" />
      </template>
      <template v-else>
        <rect x="4" y="8" width="92" height="84" :rx="cornerRadius" :fill="fill" :stroke="stroke" :stroke-width="strokeWidth" />
      </template>
    </template>

    <!-- 箭头 1-54 -->
    <template v-else-if="kind === 'arrow'">
      <g :transform="`rotate(${arrowRotate} 50 20)`">
        <template v-if="variant % 3 === 0">
          <path d="M4 20 H70" :stroke="stroke" :stroke-width="4" fill="none" stroke-linecap="round" />
          <polygon points="70,8 96,20 70,32" :fill="fill" :stroke="stroke" :stroke-width="1.5" />
        </template>
        <template v-else-if="variant % 3 === 1">
          <path d="M6 12 H50 V4 L74 20 L50 36 V28 H6 Z" :fill="fill" :stroke="stroke" :stroke-width="1.5" />
          <path d="M74 8 L96 20 L74 32" fill="none" :stroke="stroke" :stroke-width="3" />
        </template>
        <template v-else>
          <path d="M6 30 Q50 2 94 30" fill="none" :stroke="stroke" :stroke-width="4" stroke-linecap="round" />
          <polygon points="94,22 98,36 84,32" :fill="fill" :stroke="stroke" :stroke-width="1" />
        </template>
      </g>
    </template>

    <!-- 电控图标 1-8 -->
    <template v-else-if="kind === 'electric'">
      <g :fill="fill" :stroke="stroke" :stroke-width="strokeWidth">
        <template v-if="variant === 1">
          <polygon points="58,4 22,54 46,54 38,96 80,42 54,42" />
        </template>
        <template v-else-if="variant === 2">
          <circle cx="50" cy="50" r="30" />
          <path d="M32 42 V58 M68 42 V58" fill="none" />
          <path d="M50 20 V32 M50 68 V80" fill="none" />
        </template>
        <template v-else-if="variant === 3">
          <rect x="22" y="22" width="56" height="56" rx="6" />
          <path d="M50 36 V64 M36 50 H64" fill="none" />
        </template>
        <template v-else-if="variant === 4">
          <rect x="16" y="30" width="68" height="40" rx="6" />
          <path d="M28 30 V20 M44 30 V20 M72 30 V22" fill="none" />
        </template>
        <template v-else-if="variant === 5">
          <circle cx="50" cy="50" r="34" />
          <path d="M38 30 L62 50 L38 70 Z" />
        </template>
        <template v-else-if="variant === 6">
          <path d="M18 72 L50 22 L82 72 Z" />
          <line x1="26" y1="70" x2="74" y2="70" />
        </template>
        <template v-else-if="variant === 7">
          <rect x="14" y="26" width="72" height="48" rx="8" />
          <path d="M32 50 H68 M50 36 V64" fill="none" />
        </template>
        <template v-else>
          <circle cx="50" cy="50" r="30" />
          <path d="M50 20 V44 M50 58 V80" fill="none" />
        </template>
      </g>
    </template>

    <!-- 大屏边框 -->
    <template v-else-if="kind === 'border'">
      <rect x="2" y="2" width="96" height="96" rx="2" fill="none" :stroke="stroke" stroke-width="1.5" opacity="0.55" />
      <path d="M2 20 V2 H20 M80 2 H98 V20 M98 80 V98 H80 M20 98 H2 V80" fill="none" :stroke="stroke" stroke-width="3.2" />
      <template v-if="variant % 4 === 0">
        <path d="M10 10 H36 M64 10 H90 M10 90 H36 M64 90 H90" :stroke="stroke" stroke-width="1.2" opacity="0.65" />
      </template>
      <template v-else-if="variant % 4 === 1">
        <rect x="8" y="8" width="84" height="84" fill="none" :stroke="stroke" stroke-width="1" stroke-dasharray="4 4" opacity="0.6" />
      </template>
      <template v-else-if="variant % 4 === 2">
        <path d="M4 26 L18 12 M82 12 L96 26 M4 74 L18 88 M82 88 L96 74" fill="none" :stroke="stroke" stroke-width="2" opacity="0.7" />
      </template>
      <template v-else>
        <path d="M2 50 H10 M90 50 H98 M50 2 V10 M50 90 V98" fill="none" :stroke="stroke" stroke-width="2.4" />
      </template>
    </template>

    <!-- 大屏装饰 -->
    <template v-else-if="kind === 'decoration'">
      <g :stroke="stroke" :fill="fill">
        <template v-if="variant % 4 === 0">
          <line x1="4" y1="50" x2="96" y2="50" stroke-width="2" />
          <polygon points="50,44 56,50 50,56 44,50" />
          <line x1="10" y1="42" x2="10" y2="58" stroke-width="3" />
          <line x1="90" y1="42" x2="90" y2="58" stroke-width="3" />
        </template>
        <template v-else-if="variant % 4 === 1">
          <path d="M4 70 H40 L50 30 L60 70 H96" fill="none" stroke-width="2.2" />
          <circle cx="50" cy="30" r="4" :fill="stroke" />
        </template>
        <template v-else-if="variant % 4 === 2">
          <rect x="12" y="34" width="76" height="32" rx="4" fill="none" stroke-width="1.6" />
          <path d="M20 46 H80 M20 56 H64" stroke-width="2" opacity="0.7" />
        </template>
        <template v-else>
          <circle cx="22" cy="50" r="12" fill="none" stroke-width="2" />
          <circle cx="50" cy="50" r="12" fill="none" stroke-width="2" />
          <circle cx="78" cy="50" r="12" fill="none" stroke-width="2" />
          <line x1="34" y1="50" x2="38" y2="50" stroke-width="2" />
          <line x1="62" y1="50" x2="66" y2="50" stroke-width="2" />
        </template>
      </g>
    </template>

    <!-- 兜底图形 -->
    <template v-else>
      <rect x="2" y="2" width="96" height="96" :rx="cornerRadius" :fill="fill" :stroke="stroke" :stroke-width="strokeWidth" />
      <path d="M18 76 L36 48 L52 66 L68 36 L84 76" fill="none" :stroke="stroke" stroke-width="2.4" opacity="0.75" />
    </template>
  </svg>
</template>

<script setup lang="ts">
import { computed } from "vue";
import type { AnyRec } from "../legacyTypes";

defineOptions({ name: "ISMSvgGraphic" });

const props = withDefaults(
  defineProps<{
    shape: string;
    detail?: AnyRec;
  }>(),
  { detail: () => ({}) }
);

const shape = computed(() => String(props.shape || "").toLowerCase());
const style = computed<AnyRec>(() => props.detail?.style || {});
const foreColor = computed(() => String(style.value.foreColor || "#d9f4ff"));
const rawFill = computed(() => String(style.value.backColor || "transparent"));
const fill = computed(() => {
  const raw = rawFill.value;
  if (!raw || raw === "transparent") return "rgba(24, 144, 255, 0.22)";
  return raw;
});
const stroke = computed(() => {
  const raw = String(style.value.borderColor || "");
  if (raw && raw !== "#ccccff") return raw;
  return foreColor.value;
});
const strokeWidth = computed(() => Math.max(0.8, Number(style.value.borderWidth?.[0] ?? style.value.borderWidth ?? 1) || 1));
const cornerRadius = computed(() => Math.max(0, Number(style.value.radius) || 0));
const variant = computed(() => {
  const match = shape.value.match(/(\d+)$/);
  return match ? Number(match[1]) : 0;
});
const isArrow = computed(() => shape.value.includes("arrow"));

const kind = computed(() => {
  const s = shape.value;
  if (s.includes("arrows")) return "arrow";
  if (s.includes("electric")) return "electric";
  if (s.includes("dv-border-box")) return "border";
  if (s.includes("dv-decoration")) return "decoration";
  if (s.includes("flow-charting")) return "flowchart";
  if (s.includes("3d-cube")) return "cube";
  if (s.includes("3d-cylinder")) return "cylinder3d";
  if (s.includes("3d-hexagon")) return "hexagon3d";
  if (s.includes("3d-octagon")) return "octagon3d";
  if (s.includes("3d-pentagon")) return "pentagon3d";
  if (s.includes("3d-parallelogram")) return "parallelogram3d";
  if (s.includes("3d-funnel")) return "funnel";
  if (s.includes("funnel-2")) return "funnel-2";
  if (s.includes("funnel")) return "funnel";
  if (s.includes("half-pie")) return "half-pie";
  if (s.includes("cone")) return "cone";
  if (s.includes("cylinder")) return "cylinder";
  if (s.includes("circle")) return "circle";
  if (s.includes("ellipse")) return "ellipse";
  if (s.includes("diamond")) return "diamond";
  if (s.includes("triangle")) return "triangle";
  if (s.includes("line")) return "line";
  if (s.includes("rect")) return "rect";
  return "unknown";
});

const arrowRotate = computed(() => {
  // 54 个箭头按 8 个方向循环，保证每个 ID 都有稳定差异
  return ((variant.value - 1) % 8) * 45;
});

function parseColor(color: string): [number, number, number] {
  const raw = color.trim();
  if (raw.startsWith("#")) {
    let hex = raw.slice(1);
    if (hex.length === 3) hex = hex.split("").map((c) => c + c).join("");
    if (hex.length >= 6) {
      const r = parseInt(hex.slice(0, 2), 16);
      const g = parseInt(hex.slice(2, 4), 16);
      const b = parseInt(hex.slice(4, 6), 16);
      if ([r, g, b].every(Number.isFinite)) return [r, g, b];
    }
  }
  const match = raw.match(/rgba?\((\d+)[,\s]+(\d+)[,\s]+(\d+)/);
  if (match) return [Number(match[1]), Number(match[2]), Number(match[3])];
  return [24, 144, 255];
}

function adjust(color: string, amount: number): string {
  const [r, g, b] = parseColor(color);
  const mix = (channel: number) => Math.max(0, Math.min(255, Math.round(channel + (amount > 0 ? (255 - channel) * amount : channel * amount))));
  return `rgb(${mix(r)}, ${mix(g)}, ${mix(b)})`;
}

function lighten(color: string, amount: number): string {
  if (color.startsWith("rgba")) return color.replace(/rgba\(([^)]+),\s*([\d.]+)\)/, (_m, rgb, alpha) => `rgba(${rgb}, ${Math.min(1, Number(alpha) + 0.15)})`);
  return adjust(color, amount);
}

function darken(color: string): string {
  if (color.startsWith("rgba")) return color;
  return adjust(color, -0.28);
}

const polygonPoints = computed(() => {
  if (kind.value === "hexagon3d") return "50,6 92,28 92,72 50,94 8,72 8,28";
  if (kind.value === "octagon3d") return "30,6 70,6 94,30 94,70 70,94 30,94 6,70 6,30";
  if (kind.value === "pentagon3d") return "50,4 94,38 78,92 22,92 6,38";
  return "24,10 96,10 76,90 4,90";
});

const innerPolygonPoints = computed(() => {
  if (kind.value === "hexagon3d") return "50,24 76,38 76,62 50,76 24,62 24,38";
  if (kind.value === "octagon3d") return "36,24 64,24 76,36 76,64 64,76 36,76 24,64 24,36";
  if (kind.value === "pentagon3d") return "50,24 74,42 66,72 34,72 26,42";
  return "34,26 82,26 68,72 20,72";
});
</script>

<style src="@/styles/views/device/editor/shared/components/ISMSvgGraphic.css" scoped></style>

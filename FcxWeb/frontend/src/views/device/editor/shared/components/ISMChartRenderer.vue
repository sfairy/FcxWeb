<template>
  <div class="ism-chart-renderer" :style="containerStyle">
    <div v-show="!liquidState" ref="chartEl" class="ism-chart-renderer__canvas" :style="canvasStyle"></div>
    <svg
      v-if="liquidState"
      class="ism-liquid-fill__svg"
      :viewBox="`0 0 ${svgW} ${svgH}`"
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <linearGradient :id="liquidState.gradId" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" :stop-color="liquidState.colorTop" />
          <stop offset="100%" :stop-color="liquidState.colorBottom" />
        </linearGradient>
        <clipPath :id="liquidState.clipId">
          <circle :cx="liquidState.cx" :cy="liquidState.cy" :r="liquidState.r" />
        </clipPath>
      </defs>
      <circle
        :cx="liquidState.cx"
        :cy="liquidState.cy"
        :r="liquidState.r"
        :fill="liquidState.bgColor"
        :stroke="liquidState.borderColor"
        stroke-width="1"
      />
      <g :clip-path="`url(#${liquidState.clipId})`">
        <rect
          :x="liquidState.cx - liquidState.r"
          :y="liquidState.waveY"
          :width="liquidState.r * 2"
          :height="liquidState.cy + liquidState.r - liquidState.waveY + 2"
          :fill="`url(#${liquidState.gradId})`"
        />
        <ellipse
          :cx="liquidState.cx"
          :cy="liquidState.waveY"
          :rx="liquidState.r * 0.55"
          :ry="liquidState.r * 0.045"
          :fill="liquidState.colorTop"
          opacity="0.55"
        >
          <animate
            attributeName="rx"
            :values="`${liquidState.r * 0.35};${liquidState.r * 0.65};${liquidState.r * 0.35}`"
            dur="2.8s"
            repeatCount="indefinite"
          />
        </ellipse>
      </g>
      <text
        :x="liquidState.cx"
        :y="liquidState.cy"
        text-anchor="middle"
        dominant-baseline="central"
        :fill="liquidState.labelColor"
        :font-size="liquidState.labelFontSize"
        :font-family="liquidState.labelFontFamily"
      >{{ liquidState.label }}</text>
    </svg>
  </div>
</template>

<script setup lang="ts">
import { computed, getCurrentInstance, onBeforeUnmount, onMounted, ref, watch } from "vue";
import * as echarts from "echarts";
import type { AnyRec } from "../legacyTypes";
import { buildBigScreenChartOption, getBigScreenChartPreset, mergeBigScreenChartOption } from "../bigScreenChartEngine.js";
import { i18n } from "@/locales";
import { useI18nLocale } from "@/composables/useI18nLocale";
const { t } = useI18nLocale();

defineOptions({ name: "ISMChartRenderer" });

const props = withDefaults(
  defineProps<{
    shape: string;
    detail?: AnyRec;
    width?: number;
    height?: number;
    dataValue?: unknown;
    runtimeData?: unknown;
    editMode?: boolean;
  }>(),
  {
    detail: () => ({}),
    width: 360,
    height: 220,
    dataValue: undefined,
    runtimeData: undefined,
    editMode: false
  }
);

const chartEl = ref<HTMLDivElement | null>(null);
let chart: echarts.ECharts | null = null;
let chartTheme: string | null | undefined = undefined;
let resizeObserver: ResizeObserver | null = null;
const instanceUid = getCurrentInstance()?.uid ?? 0;

const palette = ["#13c2c2", "#1890ff", "#faad14", "#ff7a45", "#9254de", "#52c41a", "#eb2f96", "#2f54eb"];

const containerStyle = computed<Record<string, string>>(() => {
  const style = props.detail?.style || {};
  const color = style.foreColor || "#d9f4ff";
  const background = style.backColor && style.backColor !== "transparent" ? style.backColor : "transparent";
  return { width: "100%", height: "100%", color, background, overflow: "hidden", position: "relative" };
});

const canvasStyle = computed<Record<string, string>>(() => ({
  width: "100%",
  height: "100%",
  position: "absolute",
  inset: "0"
}));

function normalizeShape(): string {
  return String(props.shape || "").toLowerCase();
}

function diyMap(): Map<string, any> {
  const map = new Map<string, any>();
  const diy = props.detail?.style?.diy;
  if (Array.isArray(diy)) {
    for (const item of diy) {
      if (item && item.key !== undefined) map.set(String(item.key), item.value);
    }
  }
  return map;
}

function diyValue(keys: string[]): any {
  const diy = props.detail?.style?.diy;
  if (!Array.isArray(diy)) return undefined;
  for (const key of keys) {
    const field = diy.find((item: AnyRec) => item?.key === key);
    if (field && field.value !== undefined && field.value !== "" && field.value !== null) return field.value;
  }
  return undefined;
}

function parseNumbers(raw: unknown): number[] | null {
  if (raw === null || raw === undefined || raw === "") return null;
  if (typeof raw === "number" && Number.isFinite(raw)) return [raw];
  if (Array.isArray(raw)) {
    const nums = raw
      .map((item) => (typeof item === "object" && item !== null ? Number((item as AnyRec).value ?? (item as AnyRec).y ?? (item as AnyRec).v) : Number(item)))
      .filter((n) => Number.isFinite(n));
    return nums.length ? nums : null;
  }
  if (typeof raw === "string") {
    const text = raw.trim();
    if (!text) return null;
    try {
      const parsed = JSON.parse(text);
      return parseNumbers(parsed);
    } catch {
      const nums = text
        .split(/[,，\s]+/)
        .map((item) => Number(item))
        .filter((n) => Number.isFinite(n));
      return nums.length ? nums : null;
    }
  }
  if (typeof raw === "object" && raw !== null) {
    const rec = raw as AnyRec;
    if (Array.isArray(rec.series)) {
      const first = rec.series[0];
      if (first && Array.isArray(first.data)) return parseNumbers(first.data);
    }
    if (Array.isArray(rec.data)) return parseNumbers(rec.data);
    if (rec.value !== undefined) return parseNumbers(rec.value);
  }
  return null;
}

function sampleNumbers(count = 7): number[] {
  return [24, 38, 31, 52, 44, 63, 49, 58, 67, 55].slice(0, count);
}

function isGaugeShape(shape: string): boolean {
  return /gauge|liquid-fill|capsule|progress|circularflow|cylindricalflow|animationring/.test(shape);
}

/* ---------------------- 演示站大屏图表预设引擎 ---------------------- */

function splitLines(raw: any): string[] {
  return String(raw ?? "")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line !== "");
}

function toNumber(raw: any, fallback: number): number {
  if (raw === "" || raw === null || raw === undefined) return fallback;
  const num = Number(raw);
  return Number.isFinite(num) ? num : fallback;
}

function normalizeTheme(raw: any): string {
  const value = String(raw ?? "").trim();
  if (value === "goview" || value === "dark-blue") return "dark";
  if (value === "light") return "default";
  return value || "dark";
}

function resolvePresetId(): string {
  const shape = String(props.shape || "");
  const explicit = props.detail?.chart?.presetId;
  const candidates: string[] = [];
  if (explicit) candidates.push(String(explicit));
  if (shape.startsWith("ism-view-big-screen-")) candidates.push(shape.slice("ism-view-big-screen-".length));
  candidates.push(shape);
  for (const id of candidates) {
    try {
      const preset = getBigScreenChartPreset(id);
      if (preset && preset.id === id) {
        return id;
      }
    } catch {
      /* ignore */
    }
  }
  return "";
}

const bigScreenPresetId = computed(() => {
  if (props.detail?.chart?.presetId) {
    try {
      const preset = getBigScreenChartPreset(String(props.detail.chart.presetId));
      if (preset && preset.id === String(props.detail.chart.presetId)) return preset.id;
    } catch {
      /* ignore */
    }
  }
  if (normalizeShape().startsWith("ism-view-big-screen-")) return resolvePresetId();
  return "";
});

function readBigScreenSettings() {
  const preset = getBigScreenChartPreset(bigScreenPresetId.value);
  const get = (key: string, fallback: any) => {
    const map = diyMap();
    return map.has(key) && map.get(key) !== undefined ? map.get(key) : fallback;
  };
  return {
    mode: String(get("BigScreenDataMode", preset.defaultMode) || preset.defaultMode),
    theme: normalizeTheme(get("BigScreenTheme", "dark")),
    title: String(get("ChartTitle", "") || ""),
    subtitle: String(get("ChartSubtitle", "") || ""),
    titlePosition: String(get("ChartTitlePosition", "left") || "left"),
    titleFontSize: Math.max(8, toNumber(get("ChartTitleFontSize", 18), 18)),
    categoryNames: splitLines(get("ChartCategoryNames", "")),
    seriesNames: splitLines(get("ChartSeriesNames", "")),
    staticValueRows: String(get("ChartStaticValues", "") || "")
      .split(/\r?\n/)
      .map((line) =>
        line
          .split(/[,，;；\s]+/)
          .filter((item) => item !== "")
          .map((item) => Number(item))
          .filter((num) => Number.isFinite(num))
      )
      .filter((row) => row.length > 0),
    unitSuffix: String(get("ChartUnitSuffix", "") || ""),
    showTooltip: String(get("ChartShowTooltip", "auto") || "auto"),
    showLegend: String(get("ChartShowLegend", "auto") || "auto"),
    legendPosition: String(get("ChartLegendPosition", "auto") || "auto"),
    legendFontSize: Math.max(8, toNumber(get("ChartLegendFontSize", 14), 14)),
    showDataLabel: String(get("ChartShowDataLabel", "auto") || "auto"),
    dataLabelPosition: String(get("ChartDataLabelPosition", "auto") || "auto"),
    dataLabelContent: String(get("ChartDataLabelContent", "auto") || "auto"),
    labelFontSize: Math.max(
      8,
      toNumber(
        get("ChartLabelFontSize", { "ring-pie": 30, gauge: 28, "liquid-fill": 50, progress: 28 }[preset.id] || 12),
        { "ring-pie": 30, gauge: 28, "liquid-fill": 50, progress: 28 }[preset.id] || 12
      )
    ),
    xAxisName: String(get("ChartXAxisName", "") || ""),
    yAxisName: String(get("ChartYAxisName", "") || ""),
    showXAxisLabel: String(get("ChartShowXAxisLabel", "auto") || "auto"),
    showYAxisLabel: String(get("ChartShowYAxisLabel", "auto") || "auto"),
    xAxisRotate: Math.max(-90, Math.min(90, toNumber(get("ChartXAxisRotate", 0), 0))),
    axisFontSize: Math.max(8, toNumber(get("ChartAxisFontSize", 12), 12)),
    valueMax: Math.max(1, toNumber(get("ChartMaxValue", 100), 100)),
    optionPatch: get("BigScreenOptionPatch", "{}")
  };
}

function makeBigScreenSampleSeries(preset: any) {
  const sources: any[] =
    Array.isArray(preset.sampleSeries) && preset.sampleSeries.length > 0
      ? preset.sampleSeries
      : [{ name: translatePresetTitle(preset.title), values: preset.sample }];
  const now = Date.now();
  return sources.map((series: any, index: number) => {
    const values: number[] = Array.isArray(series.values)
      ? series.values
      : Array.isArray(series.data)
        ? series.data.map((item: any) => Number(item))
        : [];
    return {
      id: `sample-${index + 1}`,
      name: series.name,
      unit: series.unit || "",
      data: values.map((value: number, valueIndex: number) => [
        now - 60 * (values.length - valueIndex - 1) * 1000,
        value
      ])
    };
  });
}

function translatePresetTitle(titleKey: string): string {
  if (!titleKey) return "";
  try {
    return String(i18n.global.t(titleKey));
  } catch {
    return titleKey;
  }
}

function buildBigScreenContext() {
  const preset = getBigScreenChartPreset(bigScreenPresetId.value);
  const settings = readBigScreenSettings();
  let categories: AnyRec[] = [];
  let series: AnyRec[] = [];
  const boundNumbers = parseNumbers(props.dataValue ?? props.runtimeData);
  const hasBound = boundNumbers !== null && boundNumbers.length > 0;

  if (preset.kind === "time") {
    series = makeBigScreenSampleSeries(preset);
    if (hasBound && boundNumbers) {
      const now = Date.now();
      const values = boundNumbers;
      series = [
        {
          ...(series[0] || { id: "sample-1", name: "", unit: settings.unitSuffix }),
          name: settings.seriesNames[0] || series[0]?.name || translatePresetTitle(preset.title),
          unit: settings.unitSuffix || series[0]?.unit || "",
          data: values.map((value, index) => [now - 60 * (values.length - index - 1) * 1000, value])
        }
      ];
    }
  } else {
    categories = Array.isArray(preset.sample) ? preset.sample.map((item: AnyRec) => ({ ...item })) : [];
    const rows = settings.staticValueRows.reduce((acc: number[], row: number[]) => acc.concat(row), []);
    const total = Math.max(categories.length, rows.length, settings.categoryNames.length);
    categories = Array.from({ length: total }, (_item, index) => {
      const base = categories[index] || { name: String(index + 1), value: 0, unit: "" };
      return {
        ...base,
        name: settings.categoryNames[index] || base.name,
        value: rows[index] === undefined ? base.value : rows[index],
        unit: settings.unitSuffix || base.unit || ""
      };
    });
    if (hasBound && boundNumbers) {
      categories = boundNumbers.map((value, index) => ({
        name: settings.categoryNames[index] || categories[index]?.name || String(index + 1),
        value,
        unit: settings.unitSuffix || ""
      }));
      series = [];
    }
  }
  const style = props.detail?.style || {};
  return {
    title: settings.title,
    subtitle: settings.subtitle,
    titlePosition: settings.titlePosition,
    titleFontSize: settings.titleFontSize,
    displayName: translatePresetTitle(preset.title) || preset.title,
    theme: settings.theme,
    fontSize: Number(style.fontSize) || 14,
    fontFamily: style.fontFamily || "Arial",
    showTooltip: settings.showTooltip,
    showLegend: settings.showLegend,
    legendPosition: settings.legendPosition,
    legendFontSize: settings.legendFontSize,
    showDataLabel: settings.showDataLabel,
    dataLabelPosition: settings.dataLabelPosition,
    dataLabelContent: settings.dataLabelContent,
    labelFontSize: settings.labelFontSize,
    xAxisName: settings.xAxisName,
    yAxisName: settings.yAxisName,
    showXAxisLabel: settings.showXAxisLabel,
    showYAxisLabel: settings.showYAxisLabel,
    xAxisRotate: settings.xAxisRotate,
    axisFontSize: settings.axisFontSize,
    seriesNames: hasBound ? [] : settings.seriesNames,
    unitSuffix: hasBound ? "" : settings.unitSuffix,
    valueMax: settings.valueMax,
    categories,
    series,
    empty: false,
    emptyText: ""
  };
}

function buildPresetOption(): AnyRec | null {
  if (!bigScreenPresetId.value) return null;
  try {
    const option = buildBigScreenChartOption(bigScreenPresetId.value, buildBigScreenContext()) as AnyRec;
    const patchRaw = diyMap().get("BigScreenOptionPatch");
    if (patchRaw) {
      try {
        const patch = typeof patchRaw === "string" ? JSON.parse(patchRaw) : patchRaw;
        if (patch && typeof patch === "object") mergeBigScreenChartOption(option, patch);
      } catch {
        /* ignore invalid option patch */
      }
    }
    return option;
  } catch {
    return null;
  }
}

/* ---------------------- 通用图表（非大屏预设） ---------------------- */

function buildGenericOption() {
  const shape = normalizeShape();
  const style = props.detail?.style || {};
  const foreColor = style.foreColor || "#d9f4ff";
  const axisColor = "rgba(217, 244, 255, 0.55)";
  const splitColor = "rgba(217, 244, 255, 0.14)";
  const numbers = parseNumbers(props.dataValue ?? props.runtimeData);
  const values = numbers && numbers.length ? numbers : sampleNumbers();

  if (isGaugeShape(shape)) {
    const value = numbers && numbers.length ? numbers[0] : diyValue(["value", "numValue", "progressValue"]) ?? 68;
    return {
      animationDuration: 500,
      series: [
        {
          type: "gauge",
          startAngle: 210,
          endAngle: -30,
          min: 0,
          max: Math.max(100, Number(value) || 100),
          progress: { show: true, width: 10, itemStyle: { color: palette[0] } },
          axisLine: { lineStyle: { width: 10, color: [[1, "rgba(255,255,255,0.12)"]] } },
          axisTick: { show: false },
          splitLine: { show: false },
          axisLabel: { show: false },
          pointer: { show: false },
          anchor: { show: false },
          title: { show: false },
          detail: {
            valueAnimation: true,
            formatter: "{value}",
            color: foreColor,
            fontSize: Math.max(14, Math.min(28, (props.width || 160) / 8)),
            offsetCenter: [0, "10%"]
          },
          data: [{ value: Number(value) || 0 }]
        }
      ]
    };
  }

  if (/pie|ring/.test(shape)) {
    const labels = [t('editor.auto.online'), t('editor.auto.offline'), t('editor.auto.alarm'), t('editor.auto.standby')];
    return {
      color: palette,
      tooltip: { trigger: "item" },
      legend: { show: false },
      series: [
        {
          type: "pie",
          radius: shape.includes("ring") ? ["45%", "72%"] : "68%",
          center: ["50%", "50%"],
          label: { show: true, color: foreColor, fontSize: 11, formatter: "{b}" },
          labelLine: { length: 6, length2: 4, lineStyle: { color: axisColor } },
          data: values.slice(0, 4).map((value, index) => ({ value, name: labels[index] || t('editor.auto.itemNameWithIndex', { p0: index + 1 }) }))
        }
      ]
    };
  }

  if (/radar/.test(shape)) {
    return {
      color: palette,
      radar: {
        indicator: [t('editor.auto.indicatorA'), t('editor.auto.indicatorB'), t('editor.auto.indicatorC'), t('editor.auto.indicatorD'), t('editor.auto.indicatorE')].map((name) => ({ name, max: 100 })),
        axisName: { color: foreColor, fontSize: 11 },
        splitLine: { lineStyle: { color: splitColor } },
        splitArea: { areaStyle: { color: ["rgba(19,194,194,0.05)", "rgba(19,194,194,0.1)"] } },
        axisLine: { lineStyle: { color: splitColor } }
      },
      series: [
        {
          type: "radar",
          areaStyle: { opacity: 0.25 },
          data: [{ value: values.slice(0, 5).map((n) => Math.max(0, Math.min(100, n))), get name() { return t('editor.auto.indicator'); } }]
        }
      ]
    };
  }

  if (/funnel/.test(shape)) {
    const labels = [t('editor.auto.visitCount'), t('editor.auto.clickCount'), t('editor.auto.consultationCount'), t('editor.auto.orderCount')];
    return {
      color: palette.slice(0, 4),
      series: [
        {
          type: "funnel",
          left: "12%",
          right: "12%",
          top: 12,
          bottom: 12,
          label: { color: foreColor, fontSize: 11 },
          data: values.slice(0, 4).map((value, index) => ({ value, name: labels[index] || t('editor.auto.stageNameWithIndex', { p0: index + 1 }) }))
        }
      ]
    };
  }

  if (/scatter/.test(shape)) {
    return {
      color: palette,
      grid: { left: 36, right: 16, top: 18, bottom: 28 },
      xAxis: { type: "value", axisLabel: { color: axisColor, fontSize: 10 }, splitLine: { lineStyle: { color: splitColor } } },
      yAxis: { type: "value", axisLabel: { color: axisColor, fontSize: 10 }, splitLine: { lineStyle: { color: splitColor } } },
      series: [
        {
          type: "scatter",
          symbolSize: 8,
          data: values.map((value, index) => [index + 1, value])
        }
      ]
    };
  }

  if (/treemap/.test(shape)) {
    return {
      color: palette,
      series: [
        {
          type: "treemap",
          roam: false,
          nodeClick: false,
          breadcrumb: { show: false },
          label: { color: "#fff", fontSize: 11 },
          data: values.slice(0, 5).map((value, index) => ({ name: t('editor.auto.regionNameWithIndex', { p0: index + 1 }), value }))
        }
      ]
    };
  }

  const horizontal = /horizontal-bar|ranking/.test(shape);
  const isBar = /bar|ranking/.test(shape);
  const isArea = /area|history|trend/.test(shape);
  const isCombo = /bar-line/.test(shape);
  const categories = values.map((_v, index) => `${index + 1}`);

  const grid = { left: 38, right: 16, top: 20, bottom: 26 };
  const xAxis = horizontal
    ? { type: "value", axisLabel: { color: axisColor, fontSize: 10 }, splitLine: { lineStyle: { color: splitColor } } }
    : { type: "category", data: categories, axisLabel: { color: axisColor, fontSize: 10 }, axisLine: { lineStyle: { color: splitColor } } };
  const yAxis = horizontal
    ? { type: "category", data: categories, axisLabel: { color: axisColor, fontSize: 10 }, axisLine: { lineStyle: { color: splitColor } } }
    : { type: "value", axisLabel: { color: axisColor, fontSize: 10 }, splitLine: { lineStyle: { color: splitColor } } };

  const series: AnyRec[] = [];
  if (isBar || isCombo) {
    series.push({
      type: "bar",
      data: values,
      barMaxWidth: 26,
      itemStyle: {
        borderRadius: horizontal ? [0, 4, 4, 0] : [4, 4, 0, 0],
        color: {
          type: "linear",
          x: 0,
          y: 0,
          x2: horizontal ? 1 : 0,
          y2: horizontal ? 0 : 1,
          colorStops: [
            { offset: 0, color: palette[0] },
            { offset: 1, color: palette[1] }
          ]
        }
      }
    });
  }
  if (!isBar || isCombo) {
    series.push({
      type: "line",
      smooth: true,
      symbol: "circle",
      symbolSize: 5,
      data: values,
      lineStyle: { width: 2, color: palette[0] },
      itemStyle: { color: palette[0] },
      areaStyle: isArea
        ? {
            color: {
              type: "linear",
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: [
                { offset: 0, color: "rgba(19,194,194,0.35)" },
                { offset: 1, color: "rgba(19,194,194,0.02)" }
              ]
            }
          }
        : undefined
    });
  }

  return {
    color: palette,
    grid,
    tooltip: { trigger: "axis" },
    xAxis,
    yAxis,
    series
  };
}

/* ---------------------- 水球图（liquidFill 预设） ---------------------- */

const liquidState = ref<AnyRec | null>(null);

function buildLiquidState(option: AnyRec | null) {
  if (!option || !Array.isArray(option.series)) {
    liquidState.value = null;
    return;
  }
  const series = option.series.find((item: AnyRec) => item && item.type === "liquidFill");
  if (!series) {
    liquidState.value = null;
    return;
  }
  const rawData = Array.isArray(series.data) ? series.data[0] : 0;
  const ratio = Math.max(0, Math.min(1, Number(rawData?.value ?? rawData) || 0));
  const w = Math.max(1, Number(props.width) || 300);
  const h = Math.max(1, Number(props.height) || 300);
  const radiusRaw = String(series.radius ?? "90%");
  const radiusFactor = radiusRaw.endsWith("%") ? Number(radiusRaw.slice(0, -1)) / 100 : 0.9;
  const r = (Math.min(w, h) / 2) * (Number.isFinite(radiusFactor) ? radiusFactor : 0.9);
  const cx = w / 2;
  const cy = h / 2;
  const colorConf = Array.isArray(series.color) ? series.color[0] : series.color;
  let colorTop = "#446bf5";
  let colorBottom = "#2ca3e2";
  if (colorConf && typeof colorConf === "object" && Array.isArray(colorConf.colorStops)) {
    colorTop = colorConf.colorStops[0]?.color || colorTop;
    colorBottom = colorConf.colorStops[colorConf.colorStops.length - 1]?.color || colorBottom;
  } else if (typeof colorConf === "string") {
    colorTop = colorConf;
    colorBottom = colorConf;
  }
  const bgStyle = series.backgroundStyle || {};
  const label = series.label || {};
  const formatterRaw = label.formatter;
  let labelText = `${(ratio * 100).toFixed(1)}`;
  if (typeof formatterRaw === "string") {
    labelText = formatterRaw.replace("{value}", String(rawData?.value ?? rawData ?? ""));
  }
  liquidState.value = {
    uid: instanceUid,
    gradId: `ism-liquid-grad-${instanceUid}`,
    clipId: `ism-liquid-clip-${instanceUid}`,
    w,
    h,
    cx,
    cy,
    r,
    ratio,
    waveY: cy + r - 2 * r * ratio,
    colorTop,
    colorBottom,
    bgColor: bgStyle.color || "rgba(51, 66, 127, 0.7)",
    borderColor: bgStyle.borderColor || (bgStyle.borderWidth ? bgStyle.borderColor : "rgba(51, 66, 127, 0.9)"),
    label: labelText,
    labelColor: label.color || "#ffffff",
    labelFontSize: Number(label.fontSize) || 50,
    labelFontFamily: label.fontFamily || "Arial"
  };
}

const svgW = computed(() => liquidState.value?.w || 300);
const svgH = computed(() => liquidState.value?.h || 300);

/* ---------------------- 渲染 ---------------------- */

function formatAxisTime(value: number): string {
  const date = new Date(value);
  if (!Number.isFinite(date.getTime())) return String(value ?? "");
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
}

function ensureChart(theme: string | null) {
  if (!chartEl.value) return null;
  if (chart && chartTheme === theme) return chart;
  if (chart) {
    try {
      chart.dispose();
    } catch {
      /* ignore */
    }
    chart = null;
  }
  chart = echarts.init(chartEl.value, theme || undefined);
  chartTheme = theme;
  return chart;
}

function renderChart() {
  if (!chartEl.value) return;
  const presetOption = buildPresetOption();
  if (presetOption) {
    buildLiquidState(presetOption);
    if (liquidState.value) {
      return;
    }
    const settings = readBigScreenSettings();
    const themeName = settings.theme === "default" ? null : settings.theme;
    const instance = ensureChart(themeName);
    if (!instance) return;
    const option = presetOption;
    const axes = Array.isArray(option.xAxis) ? option.xAxis : option.xAxis ? [option.xAxis] : [];
    let hasTimeAxis = false;
    for (const axis of axes) {
      if (axis && axis.type === "time") {
        hasTimeAxis = true;
        axis.axisLabel = axis.axisLabel || {};
        if (!axis.axisLabel.formatter) axis.axisLabel.formatter = formatAxisTime;
      }
    }
    if (hasTimeAxis && option.tooltip) {
      option.tooltip.formatter = (params: AnyRec) => {
        const list = Array.isArray(params) ? params : [params];
        const first = list[0];
        const head = first?.value?.[0] ? formatAxisTime(first.value[0]) : "";
        const lines = list.map((item: AnyRec) => {
          const value = Array.isArray(item.value) ? item.value[1] : item.value;
          return `${item.marker || ""}${item.seriesName || ""}: ${value ?? ""}`;
        });
        return [head, ...lines].filter(Boolean).join("<br/>");
      };
    }
    instance.setOption(option as any, true);
    instance.resize();
    return;
  }
  liquidState.value = null;
  const instance = ensureChart(null);
  if (!instance) return;
  instance.setOption(buildGenericOption() as any, true);
  instance.resize();
}

onMounted(() => {
  renderChart();
  if (typeof ResizeObserver !== "undefined" && chartEl.value) {
    resizeObserver = new ResizeObserver(() => {
      if (liquidState.value) {
        renderChart();
      } else if (chart) {
        chart.resize();
      }
    });
    resizeObserver.observe(chartEl.value);
  }
});

watch(
  () => [props.shape, props.dataValue, props.runtimeData, props.width, props.height, props.detail],
  () => {
    renderChart();
  },
  { deep: true }
);

onBeforeUnmount(() => {
  resizeObserver?.disconnect();
  resizeObserver = null;
  chart?.dispose();
  chart = null;
});
</script>

<style src="@/styles/views/device/editor/shared/components/ISMChartRenderer.css" scoped></style>

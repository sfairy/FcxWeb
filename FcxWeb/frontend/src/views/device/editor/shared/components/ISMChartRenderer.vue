<template>
  <div ref="chartEl" class="ism-chart-renderer" :style="containerStyle"></div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
import * as echarts from "echarts";
import type { AnyRec } from "../legacyTypes";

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
let resizeObserver: ResizeObserver | null = null;

const palette = ["#13c2c2", "#1890ff", "#faad14", "#ff7a45", "#9254de", "#52c41a", "#eb2f96", "#2f54eb"];

const containerStyle = computed<Record<string, string>>(() => {
  const style = props.detail?.style || {};
  const color = style.foreColor || "#d9f4ff";
  return { width: "100%", height: "100%", color };
});

function normalizeShape(): string {
  return String(props.shape || "").toLowerCase();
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

function buildOption() {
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
    const labels = ["在线", "离线", "告警", "待机"];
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
          data: values.slice(0, 4).map((value, index) => ({ value, name: labels[index] || `项${index + 1}` }))
        }
      ]
    };
  }

  if (/radar/.test(shape)) {
    return {
      color: palette,
      radar: {
        indicator: ["指标A", "指标B", "指标C", "指标D", "指标E"].map((name) => ({ name, max: 100 })),
        axisName: { color: foreColor, fontSize: 11 },
        splitLine: { lineStyle: { color: splitColor } },
        splitArea: { areaStyle: { color: ["rgba(19,194,194,0.05)", "rgba(19,194,194,0.1)"] } },
        axisLine: { lineStyle: { color: splitColor } }
      },
      series: [
        {
          type: "radar",
          areaStyle: { opacity: 0.25 },
          data: [{ value: values.slice(0, 5).map((n) => Math.max(0, Math.min(100, n))), name: "指标" }]
        }
      ]
    };
  }

  if (/funnel/.test(shape)) {
    const labels = ["访问", "点击", "咨询", "下单"];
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
          data: values.slice(0, 4).map((value, index) => ({ value, name: labels[index] || `阶段${index + 1}` }))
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
          data: values.slice(0, 5).map((value, index) => ({ name: `区域${index + 1}`, value }))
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

function renderChart() {
  if (!chartEl.value) return;
  if (!chart) {
    chart = echarts.init(chartEl.value);
  }
  chart.setOption(buildOption() as any, true);
  chart.resize();
}

onMounted(() => {
  renderChart();
  if (typeof ResizeObserver !== "undefined" && chartEl.value) {
    resizeObserver = new ResizeObserver(() => {
      if (chart) chart.resize();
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

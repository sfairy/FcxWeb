<template>
  <div class="ism-2d-map" :class="`is-${mapKind}`" :style="wrapStyle">
    <div class="ism-2d-map__canvas">
      <!-- GIS 栅格底图示意（离线可用） -->
      <template v-if="mapKind === 'gis'">
        <div class="ism-2d-map__tiles" :class="`is-layer-${activeLayer}`"></div>
        <svg class="ism-2d-map__roads" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path d="M-5 78 C25 62 45 70 62 55 S88 38 105 42" fill="none" stroke="#2a6f97" stroke-width="1.6" opacity="0.75" />
          <path d="M18 -5 C24 25 34 44 30 105" fill="none" stroke="#2a6f97" stroke-width="1.2" opacity="0.6" />
          <path d="M66 -5 C70 30 80 52 96 100" fill="none" stroke="#2a6f97" stroke-width="1" opacity="0.5" />
        </svg>
        <div class="ism-2d-map__water"></div>
        <div class="ism-2d-map__town">{{ $t('editor.auto.urbanArea') }}</div>
        <div class="ism-2d-map__road-label" style="left: 40%; top: 70%">{{ $t('editor.auto.binheAvenue') }}</div>
      </template>
      <template v-else>
        <div class="ism-2d-map__floor">
          <div class="ism-2d-map__room" style="left: 6%; top: 8%; width: 38%; height: 36%">{{ $t('editor.auto.pumpRoom1f') }}</div>
          <div class="ism-2d-map__room" style="left: 48%; top: 8%; width: 46%; height: 28%">{{ $t('editor.auto.distributionRoom1f') }}</div>
          <div class="ism-2d-map__room" style="left: 6%; top: 50%; width: 26%; height: 42%">{{ $t('editor.auto.controlRoom2f') }}</div>
          <div class="ism-2d-map__room" style="left: 36%; top: 50%; width: 58%; height: 42%">{{ $t('editor.auto.dosingRoom2f') }}</div>
          <div class="ism-2d-map__corridor"></div>
        </div>
      </template>

      <!-- 设备点位 -->
      <div
        v-for="(marker, index) in markers"
        :key="index"
        class="ism-2d-map__marker"
        :class="{ 'is-alarm': marker.alarm, 'is-selected': marker.selected }"
        :style="{ left: `${marker.x}%`, top: `${marker.y}%`, '--marker-color': marker.color }"
        :title="marker.name"
      >
        <span class="ism-2d-map__pin"></span>
        <span v-if="marker.name" class="ism-2d-map__marker-label">{{ marker.name }}</span>
      </div>

      <!-- 楼层/底图切换控件 -->
      <div class="ism-2d-map__controls">
        <button type="button" class="ism-2d-map__btn" @click.stop="zoom = Math.min(2.5, zoom + 0.15)">＋</button>
        <button type="button" class="ism-2d-map__btn" @click.stop="zoom = Math.max(0.6, zoom - 0.15)">－</button>
        <button type="button" class="ism-2d-map__btn" @click.stop="zoom = 1">⟲</button>
      </div>
      <div class="ism-2d-map__footer">
        <span>{{ mapKind === "gis" ? mapLayerLabel : $t('editor.auto.floor1fLabel') }}</span>
        <div v-if="mapKind === 'gis'" class="ism-gis-map__toolbar">
          <button type="button" class="ism-2d-map__btn" @click.stop="zoom = Math.min(2.5, zoom + 0.15)">＋</button>
          <button type="button" class="ism-2d-map__btn" @click.stop="zoom = Math.max(0.6, zoom - 0.15)">－</button>
          <button type="button" class="ism-2d-map__btn" @click.stop="zoom = 1">⟲</button>
        </div>
        <span v-if="mapKind === 'gis' && showLayerControl" class="ism-2d-map__layers">
          <button
            v-for="layer in gisLayers"
            :key="layer.key"
            type="button"
            class="ism-2d-map__layer"
            :class="{ active: layer.key === activeLayer }"
            @click.stop="activeLayer = layer.key"
          >
            {{ layer.label }}
          </button>
        </span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";
import type { AnyRec } from "../legacyTypes";
import { useI18nLocale } from "@/composables/useI18nLocale";
const { t } = useI18nLocale();

defineOptions({ name: "ISM2DMap" });

const props = withDefaults(
  defineProps<{
    shape: string;
    detail?: AnyRec;
    dataValue?: unknown;
  }>(),
  { detail: () => ({}), dataValue: undefined }
);

const zoom = ref(1);
const activeLayer = ref("vector");
const gisLayers = [
  { key: "vector", get label() { return t('configComponent.Map.GISMap.amapVector'); } },
  { key: "image", get label() { return t('configComponent.Map.GISMap.amapImage'); } },
  { key: "both", get label() { return t('configComponent.Map.GISMap.amapBoth'); } }
];

const style = computed<AnyRec>(() => props.detail?.style || {});
const mapKind = computed(() => (String(props.shape || "").toLowerCase().includes("indoor") ? "indoor" : "gis"));
const mapLayerLabel = computed(() => gisLayers.find((layer) => layer.key === activeLayer.value)?.label || t('configComponent.Map.GISMap.amapVector'));
const showLayerControl = computed(() => diyValue(["showLayerControl", "layerControl", "showLayers"], true) !== false);

const wrapStyle = computed<Record<string, string>>(() => ({
  background: style.value.backColor && style.value.backColor !== "transparent" ? style.value.backColor : "#081a2b",
  color: style.value.foreColor || "#d9f4ff",
  borderColor: style.value.borderColor || "rgba(105, 192, 255, 0.4)"
}));

function diyValue(keys: string[]): any {
  const diy = style.value.diy;
  if (!Array.isArray(diy)) return undefined;
  for (const key of keys) {
    const field = diy.find((item: AnyRec) => item?.key === key);
    if (field && field.value !== undefined && field.value !== "" && field.value !== null) return field.value;
  }
  return undefined;
}

interface Marker {
  x: number;
  y: number;
  name: string;
  color: string;
  alarm?: boolean;
  selected?: boolean;
}

function normalizeMarker(item: AnyRec, index: number): Marker {
  const x = Number(item.x ?? item.left ?? item.lng ?? item.longitude ?? 0);
  const y = Number(item.y ?? item.top ?? item.lat ?? item.latitude ?? 0);
  // 经纬度坐标归一化到 12%-88%
  const isGeo = Math.abs(x) > 180 || Math.abs(y) > 90 || (Math.abs(x) > 12 && Math.abs(y) > 8 && (x > 80 || y > 20));
  const px = isGeo ? 12 + ((x - 100) % 1 + 1) % 1 * 76 : Math.max(4, Math.min(96, x));
  const py = isGeo ? 12 + ((y - 20) % 1 + 1) % 1 * 76 : Math.max(4, Math.min(96, y));
  const status = String(item.status ?? item.alarm ?? "");
  const alarm = Boolean(item.alarm) || /alarm|告警|异常|offline|离线|true/i.test(status) || Number(item.quality) >= 1;
  return {
    x: Number.isFinite(px) ? px : 20 + index * 12,
    y: Number.isFinite(py) ? py : 30 + index * 10,
    name: String(item.name ?? item.title ?? item.label ?? t('editor.auto.deviceNameWithIndex', { p0: index + 1 })),
    color: String(item.color || (alarm ? "#ff4d4f" : "#13c2c2")),
    alarm,
    selected: Boolean(item.selected)
  };
}

const markers = computed<Marker[]>(() => {
  let raw: any = props.dataValue;
  if (typeof raw === "string") {
    try {
      raw = JSON.parse(raw);
    } catch {
      raw = undefined;
    }
  }
  if (raw && typeof raw === "object" && Array.isArray((raw as AnyRec).markers)) raw = (raw as AnyRec).markers;
  if (Array.isArray(raw) && raw.length) {
    return (raw as AnyRec[]).map((item, index) => normalizeMarker(item, index));
  }
  const clickData = diyValue(["clickData", "SaveData", "markers"]);
  if (typeof clickData === "string") {
    try {
      const parsed = JSON.parse(clickData);
      if (Array.isArray(parsed) && parsed.length) return parsed.map((item: AnyRec, index: number) => normalizeMarker(item, index));
    } catch {
      /* ignore */
    }
  }
  if (mapKind.value === "indoor") {
    return [
      { x: 22, y: 26, get name() { return t('editor.auto.pump1Name'); }, color: "#13c2c2" },
      { x: 70, y: 22, get name() { return t('editor.auto.distributionCabinet'); }, color: "#13c2c2" },
      { x: 22, y: 68, get name() { return t('editor.auto.controlDesk'); }, color: "#faad14" },
      { x: 60, y: 72, get name() { return t('editor.auto.dosingPump'); }, color: "#ff4d4f", alarm: true }
    ];
  }
  return [
    { x: 28, y: 36, get name() { return t('editor.auto.pumpStationA'); }, color: "#13c2c2" },
    { x: 62, y: 48, get name() { return t('editor.auto.waterPlantB'); }, color: "#13c2c2" },
    { x: 46, y: 68, get name() { return t('editor.auto.monitoringPoint03Name'); }, color: "#faad14" },
    { x: 78, y: 28, get name() { return t('editor.auto.alarmPoint'); }, color: "#ff4d4f", alarm: true }
  ];
});
</script>

<style src="@/styles/views/device/editor/shared/components/ISM2DMap.css" scoped></style>
<style>
.ism-2d-map__tiles.is-layer-vector {
  background-color: #0d2438;
  filter: saturate(1) contrast(1);
}
.ism-2d-map__tiles.is-layer-image {
  background-color: #14211a;
  background-image:
    radial-gradient(circle at 25% 25%, rgba(76, 175, 80, 0.28), transparent 45%),
    radial-gradient(circle at 72% 62%, rgba(46, 125, 50, 0.25), transparent 50%),
    linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px);
  filter: saturate(1.35) contrast(1.1) hue-rotate(12deg);
}
.ism-2d-map__tiles.is-layer-both {
  background-color: #0f2536;
  background-image:
    radial-gradient(circle at 30% 35%, rgba(19, 194, 194, 0.22), transparent 48%),
    linear-gradient(rgba(74, 144, 217, 0.16) 1px, transparent 1px),
    linear-gradient(90deg, rgba(74, 144, 217, 0.16) 1px, transparent 1px);
  filter: saturate(1.2) contrast(1.06);
}
.ism-2d-map__tiles.is-layer-satellite { filter: saturate(1.35) contrast(1.1) hue-rotate(12deg); }
.ism-2d-map__tiles.is-layer-offline { filter: grayscale(0.35) contrast(1.05); }
.ism-2d-map__tiles.is-layer-amap { filter: saturate(1.05); }
.ism-gis-map__toolbar { display: inline-flex; gap: 4px; margin-left: 8px; }
</style>

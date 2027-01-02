<template>
  <div class="usr-table-wrapper ism-2d-table table-container" :style="wrapStyle">
    <div v-if="isDocumentViewer" class="viewer-container">
      <div class="viewer-canvas">
        <div v-for="(line, index) in documentLines" :key="index" class="viewer-line">{{ line }}</div>
        <div v-if="!documentLines.length" class="viewer-empty">-</div>
      </div>
      <div class="table-pagination-bar viewer-bar visible">
        <span>{{ currentPage }} / {{ totalPages }}</span>
        <button type="button" class="btn-query" :disabled="currentPage <= 1" @click="prevPage">‹</button>
        <button type="button" class="btn-query" :disabled="currentPage >= totalPages" @click="nextPage">›</button>
      </div>
    </div>
    <div v-else class="table-scroll usr-table-scroll">
    <table class="ism-2d-table__table table-inner usr_table_style">
      <thead>
        <tr>
          <th v-for="col in columns" :key="col.key" :style="{ color: foreColor }">{{ col.title }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(row, rowIndex) in pagedRows" :key="rowIndex">
          <td v-for="col in columns" :key="col.key" :style="{ color: foreColor }">
            <span v-if="col.key === 'status'" class="ism-2d-table__status" :class="statusClass(row[col.key])">{{ row[col.key] }}</span>
            <template v-else>{{ row[col.key] }}</template>
          </td>
        </tr>
        <tr v-if="!pagedRows.length">
          <td :colspan="columns.length" class="ism-2d-table__empty">{{ $t('editor.table.empty') }}</td>
        </tr>
      </tbody>
    </table>
    </div>
    <div v-if="showFooter && !isDocumentViewer" class="ism-2d-table__footer table-pagination-bar" :class="{ visible: totalPages > 1 }">
      <span>{{ $t('editor.table.total', { total }) }}</span>
      <span class="table-pagination-actions">
        <button type="button" class="btn-query" :disabled="currentPage <= 1" @click="prevPage">‹</button>
        <span>{{ currentPage }} / {{ totalPages }}</span>
        <button type="button" class="btn-query" :disabled="currentPage >= totalPages" @click="nextPage">›</button>
        <select class="ism-2d-table__page-size" :value="pageSize" @change="onPageSizeChange">
          <option v-for="size in pageSizeOptions" :key="size" :value="size">{{ size }}</option>
        </select>
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from "vue";
import type { AnyRec } from "../legacyTypes";
import { useI18nLocale } from "@/composables/useI18nLocale";
const { t } = useI18nLocale();

defineOptions({ name: "ISM2DTable" });

interface Column {
  key: string;
  title: string;
}

const props = withDefaults(
  defineProps<{
    shape: string;
    detail?: AnyRec;
    dataValue?: unknown;
  }>(),
  { detail: () => ({}), dataValue: undefined }
);

const style = computed<AnyRec>(() => props.detail?.style || {});
const foreColor = computed(() => String(style.value.foreColor || "#d9f4ff"));

const wrapStyle = computed<Record<string, string>>(() => ({
  color: foreColor.value,
  background: style.value.backColor && style.value.backColor !== "transparent" ? style.value.backColor : "rgba(6, 19, 33, 0.72)",
  borderColor: style.value.borderColor || "rgba(105, 192, 255, 0.35)",
  fontSize: `${Math.max(10, Math.min(18, Number(style.value.fontSize) || 13))}px`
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

const shape = computed(() => String(props.shape || "").toLowerCase());

const defaultColumns = computed<Column[]>(() => {
  const s = shape.value;
  if (s.includes("alarm")) {
    return [
      { key: "time", get title() { return t('editor.auto.time'); } },
      { key: "device", get title() { return t('editor.auto.device'); } },
      { key: "content", get title() { return t('editor.auto.alarmContent'); } },
      { key: "level", get title() { return t('editor.auto.alarmLevel'); } },
      { key: "status", get title() { return t('editor.auto.status'); } }
    ];
  }
  if (s.includes("mes")) {
    return [
      { key: "order", get title() { return t('editor.auto.workOrderNo'); } },
      { key: "line", get title() { return t('editor.auto.productionLine'); } },
      { key: "product", get title() { return t('editor.auto.product'); } },
      { key: "progress", get title() { return t('editor.auto.progress'); } },
      { key: "status", get title() { return t('editor.auto.status'); } }
    ];
  }
  return [
    { key: "name", get title() { return t('editor.auto.pointName'); } },
    { key: "value", get title() { return t('editor.auto.currentValue'); } },
    { key: "unit", get title() { return t('editor.auto.unit'); } },
    { key: "time", get title() { return t('editor.auto.updateTime'); } },
    { key: "status", get title() { return t('editor.auto.status'); } }
  ];
});

const columns = computed<Column[]>(() => {
  const custom = diyValue(["columns", "tableColumns", "headers"]);
  if (Array.isArray(custom) && custom.length) {
    return custom.map((col: AnyRec, index: number) => {
      if (typeof col === "string") return { key: col, title: col };
      const key = String(col.key ?? col.dataIndex ?? col.field ?? col.prop ?? `col${index}`);
      return { key, title: String(col.title ?? col.label ?? col.name ?? key) };
    });
  }
  if (typeof custom === "string") {
    try {
      const parsed = JSON.parse(custom);
      if (Array.isArray(parsed) && parsed.length) {
        return parsed.map((col: AnyRec, index: number) => {
          if (typeof col === "string") return { key: col, title: col };
          const key = String(col.key ?? col.dataIndex ?? col.field ?? col.prop ?? `col${index}`);
          return { key, title: String(col.title ?? col.label ?? col.name ?? key) };
        });
      }
    } catch {
      /* ignore */
    }
  }
  if (Array.isArray(props.dataValue) && props.dataValue.length && typeof props.dataValue[0] === "object") {
    return Object.keys(props.dataValue[0] as AnyRec).slice(0, 8).map((key) => ({ key, title: key }));
  }
  return defaultColumns.value;
});

const parsedData = computed<AnyRec[]>(() => {
  const raw = props.dataValue;
  if (raw === null || raw === undefined || raw === "") return [];
  let value: any = raw;
  if (typeof raw === "string") {
    try {
      value = JSON.parse(raw);
    } catch {
      return [];
    }
  }
  if (Array.isArray(value)) return value.filter((item) => item && typeof item === "object") as AnyRec[];
  if (value && typeof value === "object" && Array.isArray((value as AnyRec).list)) return (value as AnyRec).list;
  if (value && typeof value === "object" && Array.isArray((value as AnyRec).rows)) return (value as AnyRec).rows;
  return [];
});

function sampleRows(): AnyRec[] {
  const now = new Date();
  const clock = (offsetMin: number) => {
    const date = new Date(now.getTime() - offsetMin * 60000);
    return `${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")} ${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`;
  };
  const s = shape.value;
  if (s.includes("alarm")) {
    return [
      { time: clock(2), get device() { return t('editor.auto.boosterPump01Name'); }, get content() { return t('editor.auto.outletPressureHighAlarm'); }, get level() { return t('editor.auto.important'); }, get status() { return t('editor.auto.unacknowledged'); } },
      { time: clock(8), get device() { return t('editor.auto.coolingTower02Name'); }, get content() { return t('editor.auto.fanFrequencyAbnormal'); }, get level() { return t('editor.auto.normalLevel'); }, get status() { return t('editor.auto.acknowledged'); } },
      { time: clock(21), get device() { return t('editor.auto.tank03Name'); }, get content() { return t('editor.auto.lowLevelAlarm'); }, get level() { return t('editor.auto.important'); }, get status() { return t('editor.auto.restored'); } },
      { time: clock(45), get device() { return t('editor.auto.pipe05Name'); }, get content() { return t('editor.auto.flowFluctuationOutOfRange'); }, get level() { return t('editor.auto.tip'); }, get status() { return t('editor.auto.restored'); } }
    ];
  }
  if (s.includes("mes")) {
    return [
      { order: "WO-20260102-001", get line() { return t('editor.auto.fillingLine1Name'); }, get product() { return t('editor.auto.bottleTypeA'); }, progress: "82%", get status() { return t('editor.auto.inProduction'); } },
      { order: "WO-20260102-002", get line() { return t('editor.auto.fillingLine2Name'); }, get product() { return t('editor.auto.bottleTypeB'); }, progress: "45%", get status() { return t('editor.auto.inProduction'); } },
      { order: "WO-20260101-018", get line() { return t('editor.auto.packagingLine'); }, get product() { return t('editor.auto.giftBox'); }, progress: "100%", get status() { return t('editor.auto.completed'); } },
      { order: "WO-20260101-017", get line() { return t('editor.auto.fillingLine1Name'); }, get product() { return t('editor.auto.bottleTypeA'); }, progress: "100%", get status() { return t('editor.auto.completed'); } }
    ];
  }
  if (s.includes("history-images")) {
    return [
      { get name() { return t('editor.auto.snapshot001Name'); }, value: "camera-01", get unit() { return t('editor.auto.imageCountUnit'); }, time: clock(1), get status() { return t('editor.auto.normalStatus'); } },
      { get name() { return t('editor.auto.snapshot002Name'); }, value: "camera-02", get unit() { return t('editor.auto.imageCountUnit'); }, time: clock(6), get status() { return t('editor.auto.normalStatus'); } }
    ];
  }
  return [
    { get name() { return t('editor.auto.inletFlow'); }, value: "128.6", unit: "m³/h", time: clock(0), get status() { return t('editor.auto.normalStatus'); } },
    { get name() { return t('editor.auto.outletPressure'); }, value: "0.42", unit: "MPa", time: clock(0), get status() { return t('editor.auto.normalStatus'); } },
    { get name() { return t('editor.auto.pump1Frequency'); }, value: "38.5", unit: "Hz", time: clock(1), get status() { return t('editor.auto.normalStatus'); } },
    { get name() { return t('editor.auto.tankLevel'); }, value: "72.4", unit: "%", time: clock(1), get status() { return t('editor.auto.warning'); } },
    { get name() { return t('editor.auto.residualChlorine'); }, value: "0.36", unit: "mg/L", time: clock(2), get status() { return t('editor.auto.normalStatus'); } }
  ];
}

const rows = computed<AnyRec[]>(() => {
  const data = parsedData.value;
  return (data.length ? data : sampleRows()).slice(0, 60);
});

const total = computed(() => parsedData.value.length || rows.value.length);
const currentPage = ref(1);
const pageSizeOptions = [10, 20, 50];
const configuredPageSize = computed(() => Math.max(1, Number(diyValue(["pageSize", "page_size", "rowsPerPage"])) || 10));
const pageSize = ref(configuredPageSize.value);
watch(configuredPageSize, (size) => { pageSize.value = size; currentPage.value = 1; });
const totalPages = computed(() => isDocumentViewer.value ? documentTotalPages.value : Math.max(1, Math.ceil(rows.value.length / Math.max(1, pageSize.value))));
const pagedRows = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value;
  return rows.value.slice(start, start + pageSize.value);
});
const showFooter = computed(() => Number(diyValue(["showPagination", "showFooter"])) !== 0 && (Number(style.value.position?.h) || 160) >= 130);
const isDocumentViewer = computed(() => {
  const viewer = diyValue(["viewer", "documentViewer", "viewMode"]);
  return Boolean(viewer) || shape.value.includes("document") || shape.value.includes("doc-view");
});
const documentLines = computed(() => {
  const raw = diyValue(["content", "document", "text"]);
  const text = raw === undefined ? rows.value.map((row) => Object.values(row).join(" | ")).join("\n") : String(raw);
  return text.split(/\r?\n/).filter((line) => line.length > 0).slice((currentPage.value - 1) * 12, currentPage.value * 12);
});
const documentTotalPages = computed(() => {
  const raw = diyValue(["content", "document", "text"]);
  const text = raw === undefined ? rows.value.map((row) => Object.values(row).join(" | ")).join("\n") : String(raw);
  return Math.max(1, Math.ceil(text.split(/\r?\n/).filter((line) => line.length > 0).length / 12));
});
watch(total, () => {
  currentPage.value = Math.min(currentPage.value, Math.max(1, isDocumentViewer.value ? documentTotalPages.value : totalPages.value));
});
watch([() => props.shape, () => props.dataValue], () => { currentPage.value = 1; });
function goPage(page: number) {
  const max = Math.max(1, isDocumentViewer.value ? documentTotalPages.value : totalPages.value);
  currentPage.value = Math.min(max, Math.max(1, page));
}
function goToPage(page: number) { goPage(page); }
function prevPage() { goPage(currentPage.value - 1); }
function nextPage() { goPage(currentPage.value + 1); }
function onPageSizeChange(event: Event) {
  const value = Number((event.target as HTMLSelectElement).value);
  if (Number.isFinite(value) && value > 0) {
    pageSize.value = value;
    currentPage.value = 1;
  }
}

function statusClass(status: unknown): string {
  const text = String(status ?? "");
  if (/正常|已完成|已恢复|生产中|在线/.test(text)) return "is-ok";
  if (/预警|未确认|待处理|一般/.test(text)) return "is-warn";
  if (/告警|异常|重要|离线/.test(text)) return "is-danger";
  return "";
}
</script>

<style src="@/styles/views/device/editor/shared/components/ISM2DTable.css" scoped></style>

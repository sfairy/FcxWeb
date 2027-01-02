<template>
  <div class="usr-table-wrapper ism-2d-table table-container" :style="wrapStyle">
    <div v-if="isDocumentViewer" class="viewer-container">
      <div class="viewer-canvas">
        <div v-for="(line, index) in documentLines" :key="index" class="viewer-line">{{ line }}</div>
        <div v-if="!documentLines.length" class="viewer-empty">-</div>
      </div>
      <div class="table-pagination-bar viewer-bar">
        <span>{{ currentPage }} / {{ totalPages }}</span>
        <button type="button" class="btn-query" :disabled="currentPage <= 1" @click="goPage(currentPage - 1)">‹</button>
        <button type="button" class="btn-query" :disabled="currentPage >= totalPages" @click="goPage(currentPage + 1)">›</button>
      </div>
    </div>
    <div v-else class="table-scroll">
    <table class="ism-2d-table__table table-inner">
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
    <div v-if="showFooter && !isDocumentViewer" class="ism-2d-table__footer table-pagination-bar">
      <span>{{ $t('editor.table.total', { total }) }}</span>
      <span class="table-pagination-actions">
        <button type="button" class="btn-query" :disabled="currentPage <= 1" @click="goPage(currentPage - 1)">‹</button>
        <span>{{ currentPage }} / {{ totalPages }}</span>
        <button type="button" class="btn-query" :disabled="currentPage >= totalPages" @click="goPage(currentPage + 1)">›</button>
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from "vue";
import type { AnyRec } from "../legacyTypes";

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
      { key: "time", title: "时间" },
      { key: "device", title: "设备" },
      { key: "content", title: "告警内容" },
      { key: "level", title: "级别" },
      { key: "status", title: "状态" }
    ];
  }
  if (s.includes("mes")) {
    return [
      { key: "order", title: "工单号" },
      { key: "line", title: "产线" },
      { key: "product", title: "产品" },
      { key: "progress", title: "进度" },
      { key: "status", title: "状态" }
    ];
  }
  return [
    { key: "name", title: "点位名称" },
    { key: "value", title: "当前值" },
    { key: "unit", title: "单位" },
    { key: "time", title: "更新时间" },
    { key: "status", title: "状态" }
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
      { time: clock(2), device: "加压泵-01", content: "出口压力高于上限", level: "重要", status: "未确认" },
      { time: clock(8), device: "冷却塔-02", content: "风机频率异常", level: "一般", status: "已确认" },
      { time: clock(21), device: "储罐-03", content: "液位低限报警", level: "重要", status: "已恢复" },
      { time: clock(45), device: "管道-05", content: "流量波动超限", level: "提示", status: "已恢复" }
    ];
  }
  if (s.includes("mes")) {
    return [
      { order: "WO-20260102-001", line: "一号灌装线", product: "A 型瓶装", progress: "82%", status: "生产中" },
      { order: "WO-20260102-002", line: "二号灌装线", product: "B 型瓶装", progress: "45%", status: "生产中" },
      { order: "WO-20260101-018", line: "包装线", product: "礼盒装", progress: "100%", status: "已完成" },
      { order: "WO-20260101-017", line: "一号灌装线", product: "A 型瓶装", progress: "100%", status: "已完成" }
    ];
  }
  if (s.includes("history-images")) {
    return [
      { name: "抓拍图片-001", value: "camera-01", unit: "张", time: clock(1), status: "正常" },
      { name: "抓拍图片-002", value: "camera-02", unit: "张", time: clock(6), status: "正常" }
    ];
  }
  return [
    { name: "进水流量", value: "128.6", unit: "m³/h", time: clock(0), status: "正常" },
    { name: "出水压力", value: "0.42", unit: "MPa", time: clock(0), status: "正常" },
    { name: "1# 泵频率", value: "38.5", unit: "Hz", time: clock(1), status: "正常" },
    { name: "储罐液位", value: "72.4", unit: "%", time: clock(1), status: "预警" },
    { name: "余氯", value: "0.36", unit: "mg/L", time: clock(2), status: "正常" }
  ];
}

const rows = computed<AnyRec[]>(() => {
  const data = parsedData.value;
  return (data.length ? data : sampleRows()).slice(0, 60);
});

const total = computed(() => parsedData.value.length || rows.value.length);
const currentPage = ref(1);
const configuredPageSize = computed(() => Math.max(1, Number(diyValue(["pageSize", "page_size", "rowsPerPage"])) || 10));
const totalPages = computed(() => isDocumentViewer.value ? documentTotalPages.value : Math.max(1, Math.ceil(rows.value.length / configuredPageSize.value)));
const pagedRows = computed(() => {
  const start = (currentPage.value - 1) * configuredPageSize.value;
  return rows.value.slice(start, start + configuredPageSize.value);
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
watch(total, () => { currentPage.value = Math.min(currentPage.value, Math.max(1, isDocumentViewer.value ? documentTotalPages.value : totalPages.value)); });
function goPage(page: number) {
  const max = Math.max(1, isDocumentViewer.value ? documentTotalPages.value : totalPages.value);
  currentPage.value = Math.min(max, Math.max(1, page));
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

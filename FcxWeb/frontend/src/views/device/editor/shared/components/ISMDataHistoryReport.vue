<template>
  <div class="data-history-report" :style="rootStyle">
    <div class="data-history-report__card">
      <div class="data-history-report__body">
        <form class="data-history-form" @submit.prevent>
          <div class="data-history-row">
            <div class="data-history-col data-history-col-8">
              <div class="data-history-item">
                <label class="data-history-label">{{ $t('editor.auto.selectDevice') }}</label>
                <div class="data-history-control">
                  <div class="data-history-select" :class="{ 'is-placeholder': !deviceValue }">
                    <span class="data-history-select__value">{{ deviceValue || $t('editor.auto.selectDevice') }}</span>
                  </div>
                </div>
              </div>
            </div>
            <div class="data-history-col data-history-col-8">
              <div class="data-history-item">
                <label class="data-history-label">{{ $t('editor.auto.selectData') }}</label>
                <div class="data-history-control">
                  <div class="data-history-select" :class="{ 'is-placeholder': !dataValueText }">
                    <span class="data-history-select__value">{{ dataValueText || $t('editor.auto.selectData') }}</span>
                  </div>
                </div>
              </div>
            </div>
            <div class="data-history-col data-history-col-8">
              <div class="data-history-item data-history-item--date-type">
                <label class="data-history-label">{{ $t('editor.auto.dateType') }}</label>
                <div class="data-history-control">
                  <div class="data-history-radio-group">
                    <label
                      v-for="option in dateTypeOptions"
                      :key="option.value"
                      class="data-history-radio"
                      :class="{ 'is-checked': dateType === option.value }"
                    >
                      <input
                        v-model="dateType"
                        type="radio"
                        class="data-history-radio__input"
                        :value="option.value"
                        @change="onDateTypeChange"
                      />
                      <span>{{ option.label }}</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="data-history-row data-history-row--second">
            <div class="data-history-col data-history-col-8">
              <div class="data-history-item">
                <label class="data-history-label">{{ $t('editor.auto.selectDate') }}</label>
                <div class="data-history-control">
                  <input
                    class="data-history-input data-history-date-input"
                    type="text"
                    readonly
                    :value="selectDate"
                    :placeholder="datePlaceholder"
                  />
                  <span class="data-history-date-icon" aria-hidden="true"></span>
                </div>
              </div>
            </div>
            <div class="data-history-col data-history-col-8 data-history-col--window">
              <div class="data-history-item data-history-item--window">
                <label class="data-history-label">{{ $t('editor.auto.timeWindowS') }}</label>
                <div class="data-history-control data-history-control--window">
                  <input v-model="timeWindow" class="data-history-input" type="text" />
                </div>
              </div>
            </div>
            <div class="data-history-col data-history-col-2 data-history-col--action">
              <button type="button" class="data-history-btn data-history-btn--primary" :disabled="loading" @click="onQuery">{{ $t('editor.auto.query') }}</button>
            </div>
            <div class="data-history-col data-history-col-2 data-history-col--action">
              <button
                type="button"
                class="data-history-btn data-history-btn--primary data-history-btn--export"
                :disabled="!rows.length || loading"
                @click="onExport"
              >{{ $t('editor.auto.exportReport') }}</button>
            </div>
          </div>
        </form>
        <div class="data-history-table-area">
          <div v-if="rows.length" class="data-history-table-scroll">
            <table class="data-history-table">
              <thead>
                <tr>
                  <th v-for="col in columns" :key="col.key">{{ col.title }}</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(row, rowIndex) in rows" :key="rowIndex">
                  <td v-for="col in columns" :key="col.key">{{ row[col.key] }}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div v-else class="data-history-empty">{{ $t('editor.auto.noData') }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";
import type { AnyRec } from "../legacyTypes";
import { useI18nLocale } from "@/composables/useI18nLocale";
const { t } = useI18nLocale();

defineOptions({ name: "ISMDataHistoryReport" });

const props = withDefaults(
  defineProps<{
    shape?: string;
    detail?: AnyRec;
    dataValue?: unknown;
    editMode?: boolean;
  }>(),
  { shape: "DataHistoryReportComponents", detail: () => ({}), dataValue: undefined, editMode: false }
);

type DateType = "Day" | "Weekly" | "Month" | "Diy";

const dateTypeOptions: Array<{ value: DateType; label: string }> = [
  { value: "Day", get label() { return t('editor.auto.dailyReport'); } },
  { value: "Weekly", get label() { return t('editor.auto.weeklyReport'); } },
  { value: "Month", get label() { return t('editor.auto.monthlyReport'); } },
  { value: "Diy", get label() { return t('editor.auto.custom'); } }
];

function formatDate(date: Date, pattern: string): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  const map: Record<string, string> = {
    YYYY: String(date.getFullYear()),
    MM: pad(date.getMonth() + 1),
    DD: pad(date.getDate())
  };
  return pattern.replace(/YYYY|MM|DD/g, (token) => map[token] || token);
}

function initialDateFor(type: DateType): string {
  const now = new Date();
  if (type === "Month") return formatDate(now, "YYYY-MM");
  if (type === "Weekly") {
    const start = new Date(now.getTime() - 6 * 24 * 60 * 60 * 1000);
    return `${formatDate(start, "YYYY-MM-DD")} ~ ${formatDate(now, "YYYY-MM-DD")}`;
  }
  if (type === "Diy") {
    const start = new Date(now.getTime() - 24 * 60 * 60 * 1000);
    return `${formatDate(start, "YYYY-MM-DD")} ~ ${formatDate(now, "YYYY-MM-DD")}`;
  }
  return formatDate(now, "YYYY-MM-DD");
}

const dateType = ref<DateType>("Day");
const selectDate = ref(initialDateFor("Day"));
const timeWindow = ref("30");
const loading = ref(false);

const datePlaceholder = computed(() => {
  return dateTypeOptions.find((item) => item.value === dateType.value)?.label || t('editor.auto.dailyReport');
});

function onDateTypeChange() {
  selectDate.value = initialDateFor(dateType.value);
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

const deviceValue = computed<string>(() => {
  const raw = diyValue(["DeviceNames", "HistoryDevice", "DeviceName", "deviceName"]);
  if (Array.isArray(raw)) return raw.map((item) => (typeof item === "object" ? item?.name || item?.label || "" : String(item))).join("、");
  return raw ? String(raw) : "";
});

const dataValueText = computed<string>(() => {
  const raw = diyValue(["DataNames", "HistoryData", "DataName", "dataName"]);
  if (Array.isArray(raw)) return raw.map((item) => (typeof item === "object" ? item?.name || item?.label || "" : String(item))).join("、");
  return raw ? String(raw) : "";
});

const explicitWindow = diyValue(["TimeWindow", "QueryTimeWindow", "timeWindow"]);
if (explicitWindow !== undefined && explicitWindow !== null && explicitWindow !== "") {
  timeWindow.value = String(explicitWindow);
}

const parsedRows = computed<AnyRec[]>(() => {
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
  if (value && typeof value === "object") {
    const rec = value as AnyRec;
    if (Array.isArray(rec.list)) return rec.list as AnyRec[];
    if (Array.isArray(rec.rows)) return rec.rows as AnyRec[];
    if (Array.isArray(rec.data)) return rec.data as AnyRec[];
  }
  return [];
});

const rows = computed<AnyRec[]>(() => parsedRows.value.slice(0, 100));

const columns = computed<Array<{ key: string; title: string }>>(() => {
  const first = rows.value[0];
  if (!first) return [];
  return Object.keys(first)
    .slice(0, 12)
    .map((key) => ({ key, title: key }));
});

function onQuery() {
  loading.value = true;
  setTimeout(() => {
    loading.value = false;
  }, 200);
}

function onExport() {
  if (!rows.value.length) return;
  const header = columns.value.map((col) => col.title).join(",");
  const body = rows.value.map((row) => columns.value.map((col) => JSON.stringify(row[col.key] ?? "")).join(",")).join("\n");
  const blob = new Blob([`\uFEFF${header}\n${body}`], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = t('editor.auto.dataHistoryExportFileName', { p0: Date.now() });
  link.click();
  URL.revokeObjectURL(url);
}

const rootStyle = computed<Record<string, string>>(() => {
  const height = Number(props.detail?.style?.position?.h) || 400;
  return {
    height: `${height}px`,
    "--foreColor": "#1f2a37",
    "--backColor": "#f8fbff",
    "--hoverColor": "#dbeafe",
    "--selectedTextColor": "#1f4fc9",
    "--TextFontSize": "14px",
    "--tableHeaderColor": "#16324f",
    "--tableHeaderBackColor": "#e7f0fb",
    "--tableSplitColor": "#d7e2ee",
    "--tableHoverColor": "#dbeafe"
  } as Record<string, string>;
});
</script>

<style src="@/styles/views/device/editor/shared/components/ISMDataHistoryReport.css" scoped></style>

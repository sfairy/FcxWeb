<template>
  <div class="cron-editor">
    <a-form-item :label="t('cronEditor.cronLabel')" required>
      <a-select class="u-width-100pct" v-model:value="mode" @change="onModeChange">
        <a-select-option v-for="item in modeOptions" :key="item.value" :value="item.value">
          {{ t("cronEditor." + item.label) }}
        </a-select-option>
      </a-select>
    </a-form-item>

    <a-form-item v-if="mode === 'minute'" :label="t('cronEditor.every')">
      <a-row :gutter="8">
        <a-col :span="12">
          <a-input-number class="u-width-100pct" v-model:value="minuteStep" :min="1" :max="59" />
        </a-col>
        <a-col :span="12" class="cron-static">{{ t('cronEditor.minutes') }}</a-col>
      </a-row>
    </a-form-item>

    <a-form-item v-else-if="mode === 'hour'" :label="t('cronEditor.every')">
      <a-row :gutter="8">
        <a-col :span="8">
          <a-input-number class="u-width-100pct" v-model:value="hourStep" :min="1" :max="23" />
        </a-col>
        <a-col :span="4" class="cron-static">{{ t('cronEditor.hours') }}</a-col>
        <a-col :span="8">
          <a-input-number class="u-width-100pct" v-model:value="atMinute" :min="0" :max="59" />
        </a-col>
        <a-col :span="4" class="cron-static">{{ t('cronEditor.minuteLabel') }}</a-col>
      </a-row>
    </a-form-item>

    <a-form-item v-else-if="mode === 'day' || mode === 'week'" :label="t('cronEditor.atTime')">
      <a-time-picker class="u-width-100pct" v-model:value="timeValue" format="HH:mm" />
    </a-form-item>

    <a-form-item v-if="mode === 'week'" :label="t('cronEditor.onWeekday')">
      <a-select class="u-width-100pct"
        v-model:value="weekdays"
        mode="multiple"
        :placeholder="t('cronEditor.selectWeekday')"
      >
        <a-select-option v-for="item in weekdayOptions" :key="item.value" :value="item.value">
          {{ t("cronEditor." + item.label) }}
        </a-select-option>
      </a-select>
    </a-form-item>

    <a-form-item v-else-if="mode === 'month'" :label="t('cronEditor.onDayOfMonth')">
      <a-row :gutter="8">
        <a-col :span="12">
          <a-input-number class="u-width-100pct" v-model:value="monthDay" :min="1" :max="31" />
        </a-col>
        <a-col :span="12" class="cron-static">{{ t('cronEditor.daySuffix') }}</a-col>
      </a-row>
    </a-form-item>

    <a-form-item v-if="mode === 'month'" :label="t('cronEditor.atTime')">
      <a-time-picker class="u-width-100pct" v-model:value="timeValue" format="HH:mm" />
    </a-form-item>

    <a-form-item>
      <div class="cron-preview">
        <span class="cron-preview-label">{{ t('cronEditor.expression') }}：</span>
        <code>{{ expression }}</code>
        <div class="cron-format-hint">{{ t('cronEditor.formatHint') }}</div>
      </div>
    </a-form-item>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, ref, watch } from "vue";
import type { Dayjs } from "dayjs";
import { dayjs, toDayjs } from "@/utils/date";
import { useI18nLocale } from "@/composables/useI18nLocale";
import { toArray, toPair } from "@/utils/common/collection";

defineOptions({ name: "CronEditor" });

const props = withDefaults(defineProps<{ cronExpression?: string }>(), { cronExpression: "" });
const emit = defineEmits<{ "update:cronExpression": [value: string] }>();
const { t } = useI18nLocale();

const mode = ref("day");
const minuteStep = ref(5);
const hourStep = ref(1);
const atMinute = ref(0);
const timeValue = ref<Dayjs | null>(toDayjs("09:00", "HH:mm") || dayjs("09:00", "HH:mm"));
const weekdays = ref<number[]>([1]);
const monthDay = ref(1);
let internalUpdate = false;

const modeOptions = [
  { value: "minute", label: "everyMinute" },
  { value: "hour", label: "everyHour" },
  { value: "day", label: "daily" },
  { value: "week", label: "weekly" },
  { value: "month", label: "monthly" }
];
const weekdayOptions = [
  { value: 0, label: "sun" }, { value: 1, label: "mon" }, { value: 2, label: "tue" },
  { value: 3, label: "wed" }, { value: 4, label: "thu" }, { value: 5, label: "fri" }, { value: 6, label: "sat" }
];

const hhmm = computed(() => {
  const selected = timeValue.value || dayjs("09:00", "HH:mm");
  return { h: selected.hour(), m: selected.minute() };
});

const expression = computed(() => {
  const { h, m } = hhmm.value;
  switch (mode.value) {
    case "minute": return `0 */${minuteStep.value} * * * *`;
    case "hour": return `0 ${atMinute.value} */${hourStep.value} * * *`;
    case "day": return `0 ${m} ${h} * * *`;
    case "week": {
      const days = weekdays.value && weekdays.value.length
        ? toArray(weekdays.value).sort((a, b) => a - b).join(",")
        : "*";
      return `0 ${m} ${h} * * ${days}`;
    }
    case "month": return `0 ${m} ${h} ${monthDay.value} * *`;
    default: return "";
  }
});

function onModeChange() {
  // mode is handled by v-model:value
}

function applyExpression(raw?: string) {
  const parts = String(raw || "").trim().split(/\s+/);
  if (parts.length < 5 || parts.length > 6) return;
  const six = parts.length === 6 ? parts : ["0", ...toArray(parts)];
  const [sec, min, hour, dom, mon, dow] = toPair(six, 6);
  void sec;
  const parsed = dayjs(`${String(hour).padStart(2, "0")}:${String(min).padStart(2, "0")}`, "HH:mm");
  if (parsed.isValid()) timeValue.value = parsed;
  const dowValue = dow || "*";
  if (dowValue !== "*" && !dowValue.includes("/") && /^[\d,?-]+$/.test(dowValue)) {
    const days = dowValue.split(",").map(Number).filter((item) => item >= 0 && item <= 6);
    if (days.length) { mode.value = "week"; weekdays.value = days; return; }
  }
  if (mon === "*" && dom === "*") {
    if (hour !== "*") {
      const numeric = Number(hour);
      if (numeric >= 1 && numeric <= 31) { mode.value = "month"; monthDay.value = numeric; return; }
    }
    if (String(min).startsWith("*/")) {
      const step = Number(String(min).slice(2));
      if (step >= 1 && step <= 59) { mode.value = "minute"; minuteStep.value = step; return; }
    }
    if (String(hour).startsWith("*/")) {
      const step = Number(String(hour).slice(2));
      if (step >= 1 && step <= 23) {
        mode.value = "hour";
        hourStep.value = step;
        atMinute.value = Number(min) || 0;
        return;
      }
    }
    mode.value = "day";
  }
}

watch(() => props.cronExpression, (value) => {
  if (!internalUpdate && value) applyExpression(value);
}, { immediate: true });

watch(expression, (value) => {
  if (internalUpdate) return;
  internalUpdate = true;
  emit("update:cronExpression", value);
  nextTick(() => { internalUpdate = false; });
});
</script>

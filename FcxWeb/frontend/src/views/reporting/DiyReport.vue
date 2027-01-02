<template>
  <a-card>
    <div>
      <a-form layout="horizontal">
        <div :class="advanced ? null : 'fold'">
          <a-row>
            <a-col :md="8" :sm="24">
              <a-form-item :label="$t('reporting.AlarmHistory.DeviceList')" :labelCol="{ span: 5 }" :wrapperCol="{ span: 18, offset: 1 }">
                <a-tree-select class="u-width-100pct"
                  show-search
                  tree-node-filter-prop="title"
                  allow-clear
                  popup-class-name="tree-dropdown-scroll-400"
                  :tree-data="deviceTreeData"
                  :field-names="{ value: 'key', title: 'text' }"
                  :placeholder="$t('reporting.AlarmHistory.DeviceList')"
                  tree-default-expand-all
                  v-model:value="SelectDevice"
                />
              </a-form-item>
            </a-col>
            <a-col :md="8" :sm="24">
              <a-form-item :label="$t('diyReport.TimeGe')" :labelCol="{ span: 5 }" :wrapperCol="{ span: 18, offset: 1 }">
                <a-select class="u-width-100pct" v-model:value="SelectAlarmData">
                  <a-select-option v-for="(item, index) in TimeGeList" :key="index" :value="item.value">
                    {{ $t(item.name) }}
                  </a-select-option>
                </a-select>
              </a-form-item>
            </a-col>
            <a-col :md="8" :sm="24">
              <a-form-item :label="$t('reporting.AlarmHistory.DateType')" :labelCol="{ span: 5 }" :wrapperCol="{ span: 18, offset: 1 }">
                <a-radio-group v-model:value="SelectDateType" @change="chargeDateType">
                  <a-radio-button value="Day">{{ $t('reporting.AlarmHistory.DateDayType') }}</a-radio-button>
                  <a-radio-button value="Weekly">{{ $t('reporting.AlarmHistory.DateWeeklyType') }}</a-radio-button>
                  <a-radio-button value="Month">{{ $t('reporting.AlarmHistory.DateMonthType') }}</a-radio-button>
                  <a-radio-button value="Diy">{{ $t('reporting.AlarmHistory.DateDiyType') }}</a-radio-button>
                </a-radio-group>
              </a-form-item>
            </a-col>
          </a-row>
          <a-row>
            <a-col :md="8" :sm="24">
              <a-form-item :label="$t('reporting.AlarmHistory.SelectDate')" :labelCol="{ span: 5 }" :wrapperCol="{ span: 18, offset: 1 }">
                <a-date-picker class="u-width-100pct" v-if="'Day' == SelectDateType" :defaultValue="dayjs(formatChartTime(Date.now(), 'YYYY-MM-DD'), 'YYYY-MM-DD')" size="default" :placeholder="$t('reporting.AlarmHistory.DateDayType')" @change="onDateChange" />
                <a-month-picker class="u-width-100pct" v-if="'Month' == SelectDateType" :defaultValue="dayjs(formatChartTime(Date.now(), 'YYYY-MM-DD'), 'YYYY-MM-DD')" size="default" :placeholder="$t('reporting.AlarmHistory.DateMonthType')" @change="onDateChange" />
                <a-week-picker class="u-width-100pct" v-if="'Weekly' == SelectDateType" :defaultValue="dayjs(formatChartTime(Date.now(), 'YYYY-MM-DD'), 'YYYY-MM-DD')" size="default" :placeholder="$t('reporting.AlarmHistory.DateWeeklyType')" @change="onWeeklyDateChange" />
                <a-range-picker v-if="'Diy' == SelectDateType" popupClassName="report-date-picker-dropdown" :showTime="{ defaultValue: [dayjs('00:00:00', 'HH:mm:ss'), dayjs('23:59:59', 'HH:mm:ss')] }" format="YYYY-MM-DD HH:mm:ss" size="default" v-model:value="DiyDateValue" @change="onCustomDateChange" />
              </a-form-item>
            </a-col>
            <a-col v-if="'Diy' == SelectDateType" :md="4" :sm="24">
              <span class="u-float-right-margin-top-3px">
                <a-button :disabled="messageShowLoad" type="primary" @click="QueryHistoryDataList">{{ $t('reporting.AlarmHistory.Query') }}</a-button>
              </span>
            </a-col>
            <a-col v-else :md="2" :sm="24">
              <span class="u-float-right-margin-top-3px">
                <a-button :disabled="messageShowLoad" type="primary" @click="QueryHistoryDataList">{{ $t('reporting.AlarmHistory.Query') }}</a-button>
              </span>
            </a-col>
            <a-col :md="2" :sm="24">
              <span class="u-margin-left-10px-float-left-margin-top-3px">
                <a-button type="default" @click="loadTemplete">{{ $t('diyReportTemplete.Load') }}</a-button>
              </span>
            </a-col>
            <a-col :md="10" :sm="24">
              <span class="u-float-right-margin-top-3px">
                <a-alert v-if="'' != TempleteName" :message="TempleteName" type="info" show-icon />
              </span>
            </a-col>
          </a-row>
        </div>
      </a-form>
    </div>
    <div class="hello">
      <div class="u-margin-0px-padding-0px-height-600px-width-100pct-left-0px-top-100px-bottom-0px" id="luckysheetQuery"></div>
      <a-modal v-model:open="templateVisible" :title="$t('diyReportTemplete.TempleteList')" :footer="null" width="800px" wrapClassName="report-template-modal">
        <a-spin tip="Loading..." :spinning="templateLoading">
          <a-table rowKey="Name" :pagination="pagination" :columns="templateColumns" :data-source="templateList">
            <template #bodyCell="{ column, record }">
              <template v-if="column.slotName === 'diyReportTemplete.TempleteList'">
                <a class="u-cursor-pointer-color-13c2c2-1" @click="onSelectTemplete(record)">
                  <AppIcon name="download" />
                  <span class="u-margin-left-2px">{{ $t('diyReportTemplete.Load') }}</span>
                </a>
              </template>
            </template>
          </a-table>
        </a-spin>
      </a-modal>
    </div>
  </a-card>
</template>

<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref } from "vue";
import { dayjs } from "@/utils/date";
import { message } from "@/utils/feedback";
import { useI18nLocale } from "@/composables/useI18nLocale";
import * as monitorApi from "@/api/services/MonitorApi";
import * as dataHistoryApi from "@/api/services/DataHistoryApi";
import * as reportTemplateApi from "@/api/services/ReportTemplateApi";
import type { DynamicValue } from "@/types/dynamic";
import { ensureLuckysheetAssets } from "@/utils/appLibraries";
import { isSuccessCode } from "@/utils/response";

defineOptions({ name: "DiyReport" });

const { t, locale } = useI18nLocale();
const advanced = ref(true);
const deviceTreeData = ref<DynamicValue[]>([]);
const SelectDevice = ref<DynamicValue>(undefined);
const SelectAlarmData = ref<number>(7);
const SelectDateType = ref("Day");
const SelectDateRange = ref<DynamicValue>("");
const DiyDateValue = ref<DynamicValue[]>([]);
const messageShowLoad = ref(false);
const TempleteName = ref("");
const templeteUuid = ref("");
const templateVisible = ref(false);
const templateLoading = ref(false);
const templateList = ref<DynamicValue[]>([]);
const pagination = { pageSize: 15, showSizeChanger: true };

const TimeGeList = [
  { value: 1, name: "diyReport.TimeGeOneMin" },
  { value: 2, name: "diyReport.TimeGeFiveMin" },
  { value: 3, name: "diyReport.TimeGeTenMin" },
  { value: 4, name: "diyReport.TimeGeTenFiveMin" },
  { value: 5, name: "diyReport.TimeGeTenThreeMin" },
  { value: 6, name: "diyReport.TimeGeTenOneHour" },
  { value: 7, name: "diyReport.TimeGeTenOneDay" }
];

const templateColumns = [
  { slotName: "diyReportTemplete.Name", dataIndex: "Name", width: "20%", scopedSlots: { customRender: "Name", title: "diyReportTemplete.Name" } },
  { slotName: "diyReportTemplete.Describe", dataIndex: "Describe", width: "20%", scopedSlots: { customRender: "Describe", title: "diyReportTemplete.Describe" } },
  { slotName: "diyReportTemplete.TempleteList", width: "10%" }
];

function formatChartTime(value: DynamicValue, format: string) {
  return dayjs(value).format(format);
}

let luckysheetDisposed = false;
async function initLuckysheet() {
  try {
    await ensureLuckysheetAssets();
  } catch {
    return;
  }
  if (luckysheetDisposed) return;
  await nextTick();
  if (luckysheetDisposed) return;
  const luckysheet = window.luckysheet;
  if (!luckysheet || !luckysheet.create) return;
  try {
    luckysheet.destroy?.();
  } catch (_error) {
    // ignore
  }
  luckysheet.create({
    container: "luckysheetQuery",
    lang: locale.value === "en" ? "en" : "zh",
    plugins: ["chart"],
    allowEdit: false,
    showinfobar: false,
    showtoolbar: false
  });
}

function chargeDateType() {
  if (SelectDateType.value === "Day") SelectDateRange.value = formatChartTime(Date.now(), "YYYY-MM-DD");
  else if (SelectDateType.value === "Weekly") SelectDateRange.value = [dayjs().startOf("isoWeek").format("YYYY-MM-DD"), dayjs().endOf("isoWeek").format("YYYY-MM-DD")];
  else if (SelectDateType.value === "Month") SelectDateRange.value = formatChartTime(Date.now(), "YYYY-MM");
  else SelectDateRange.value = [dayjs().subtract(1, "day").format("YYYY-MM-DD"), dayjs().format("YYYY-MM-DD")];
}

function onDateChange(_value: DynamicValue, dateString: DynamicValue) {
  SelectDateRange.value = dateString;
}

function onWeeklyDateChange(value: DynamicValue) {
  SelectDateRange.value = value ? [dayjs(value).startOf("isoWeek").format("YYYY-MM-DD"), dayjs(value).endOf("isoWeek").format("YYYY-MM-DD")] : [];
}

function onCustomDateChange(value: DynamicValue) {
  DiyDateValue.value = Array.isArray(value) ? value : [];
  SelectDateRange.value = DiyDateValue.value.length === 2 ? [dayjs(DiyDateValue.value[0]).format("YYYY-MM-DD HH:mm:ss"), dayjs(DiyDateValue.value[1]).format("YYYY-MM-DD HH:mm:ss")] : [];
}

function getMonitorTree() {
  deviceTreeData.value = [];
  monitorApi.monitorTree().then((response: DynamicValue) => {
    if (isSuccessCode(response.data.code)) deviceTreeData.value = response.data.list || [];
  });
}

function getReportTempleteList() {
  templateLoading.value = true;
  templateList.value = [];
  reportTemplateApi.getReportTemplete().then((response: DynamicValue) => {
    templateLoading.value = false;
    if (isSuccessCode(response.data.code)) templateList.value = response.data.list || [];
  }).catch(() => {
    templateLoading.value = false;
  });
}

function loadTemplete() {
  templateVisible.value = true;
  getReportTempleteList();
}

function onSelectTemplete(record: DynamicValue) {
  TempleteName.value = t("diyReportTemplete.LoadTempleteName") + record.Name;
  templeteUuid.value = record.Uuid;
  templateVisible.value = false;
}

function QueryHistoryDataList() {
  if (!templeteUuid.value) {
    message.error(t("diyReportTemplete.TempleteEmpty"));
    return;
  }
  const dateRange = SelectDateType.value === "Diy" ? SelectDateRange.value : SelectDateRange.value;
  if (!dateRange || !dateRange[0]) {
    message.error(t("reporting.DataHistory.SelectDateError"));
    return;
  }
  if (!SelectDevice.value) {
    message.error(t("diyReport.SelectDeviceTips"));
    return;
  }
  if (!SelectAlarmData.value) {
    message.error(t("diyReport.SelectInTips"));
    return;
  }
  messageShowLoad.value = true;
  message.loading({ content: t("diyReport.QueryLoading"), duration: 0 });
  dataHistoryApi.getDataHistoryReport({
    deviceList: Array.isArray(SelectDevice.value) ? SelectDevice.value : [SelectDevice.value],
    dataList: SelectAlarmData.value,
    dateRange,
    dateType: SelectDateType.value,
    timeIn: SelectAlarmData.value,
    tUuid: templeteUuid.value
  }).then((response: DynamicValue) => {
    messageShowLoad.value = false;
    message.destroy();
    if (isSuccessCode(response.data.code) && response.data.path) {
      const anchor = document.createElement("a");
      anchor.href = response.data.path;
      anchor.setAttribute("download", "export.xlsx");
      anchor.style.display = "none";
      document.body.appendChild(anchor);
      setTimeout(() => {
        anchor.click();
        document.body.removeChild(anchor);
      }, 66);
    }
  }).catch(() => {
    messageShowLoad.value = false;
    message.destroy();
    message.error(t("loginPage.serverError"));
  });
}

onMounted(() => {
  chargeDateType();
  getMonitorTree();
  void initLuckysheet();
});

onBeforeUnmount(() => {
  luckysheetDisposed = true;
  try {
    window.luckysheet?.destroy?.();
  } catch (_error) {
    // ignore
  }
});
</script>

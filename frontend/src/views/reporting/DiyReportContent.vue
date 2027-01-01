<template>
  <a-card>
    <a-row>
      <a-col :span="8">
        <a-button style="margin-left: 10px; margin-top: 10px; margin-bottom: 10px" icon="save" type="primary" @click="saveReportTemplete">
          {{ $t("diyReportTemplete.Save") }}
        </a-button>
        <a-button style="margin-left: 10px; margin-top: 10px; margin-bottom: 10px" icon="reload" type="default" @click="loadReportTemplete">
          {{ $t("diyReportTemplete.Reload") }}
        </a-button>
        <a-button style="margin-left: 10px; margin-top: 10px; margin-bottom: 10px" icon="backward" type="default" @click="back">
          {{ $t("dataModel.modbusModel.Back") }}
        </a-button>
      </a-col>
      <a-col :span="12">
        <div style="margin-left: 10px; margin-top: 10px; margin-bottom: 10px; margin-right: 10px">
          <a-alert :message="$t('diyReportTemplete.TempleteTips')" type="info" show-icon />
        </div>
      </a-col>
    </a-row>
    <div class="hello">
      <div id="luckysheetContent" style="margin: 0px; padding: 0px; height: 600px; top: 5px; z-index: -1"></div>
      <div
        v-show="isMaskShow"
        style="position: absolute; z-index: 1000000; left: 0px; top: 0px; bottom: 0px; right: 0px; background: rgba(255, 255, 255, 0.8); text-align: center; font-size: 40px; align-items: center; justify-content: center; display: flex"
      >
        Downloading
      </div>
    </div>
  </a-card>
</template>

<script setup lang="ts">
import { nextTick, onActivated, onBeforeUnmount, onDeactivated, onMounted, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { message } from "@/utils/feedback";
import { useI18nLocale } from "@/composables/useI18nLocale";
import * as reportTemplateApi from "@/api/services/ReportTemplateApi";
import type { DynamicValue } from "@/types/dynamic";

defineOptions({ name: "DiyReportContent" });

const route = useRoute();
const router = useRouter();
const { t } = useI18nLocale();

const isMaskShow = ref(false);
const sheetOptions: Record<string, DynamicValue> = {
  container: "luckysheetContent",
  title: "luckysheetContent",
  gridKey: "",
  plugins: ["chart"],
  showinfobar: false,
  showtoolbar: false
};
let reportActive = true;
let sheetStopped = false;
let hasBeenActivated = false;
let loadRequestId = 0;

function stopLuckysheet() {
  reportActive = false;
  sheetStopped = true;
  try {
    window.luckysheet?.destroy?.();
  } catch (_error) {
    // ignore
  }
}

function initLuckysheet() {
  if (!reportActive || sheetStopped) return;
  const requestId = ++loadRequestId;
  const uuid = String(route.params.uuid || "");
  const url = `/static/reportTemplete/${uuid}.xlsx?${new Date().getMilliseconds()}`;
  nextTick(() => {
    const luckysheet = window.luckysheet;
    if (!luckysheet || !luckysheet.create) return;
    const transform = (window as DynamicValue).Luckysheet?.transformExcelToLuckyByUrl;
    if (typeof transform === "function") {
      transform(url, uuid, (excel: DynamicValue) => {
        if (!reportActive || loadRequestId !== requestId || !excel || !Array.isArray(excel.sheets) || excel.sheets.length === 0) return;
        sheetOptions.data = excel.sheets;
        sheetOptions.title = excel.info?.name || "luckysheetContent";
        sheetOptions.userInfo = excel.info?.name?.creator || "";
        try {
          luckysheet.destroy?.();
        } catch (_error) {
          // ignore
        }
        luckysheet.create({ ...sheetOptions, lang: "zh" });
      });
    } else {
      sheetOptions.gridKey = uuid;
      luckysheet.create({ ...sheetOptions, lang: "zh", data: [{ name: "Sheet1", data: [] }] });
    }
  });
}

function loadReportTemplete() {
  stopLuckysheet();
  reportActive = true;
  sheetStopped = false;
  nextTick(() => initLuckysheet());
}

function back() {
  router.push("/Reporting/DiyReportTemplete");
}

function saveReportTemplete() {
  const files = window.luckysheet?.getluckysheetfile?.() || [];
  const payload = { Uuid: route.params.uuid, sheetData: files };
  isMaskShow.value = true;
  reportTemplateApi.saveReportTemplete(payload).then((response: DynamicValue) => {
    if (response.data.code == 0) message.success(t("diyReportTemplete.SaveSuccess"), 3);
    isMaskShow.value = false;
  }).catch(() => {
    isMaskShow.value = false;
    message.destroy();
    message.error(t("loginPage.serverError"), 3);
  });
}

onMounted(() => {
  reportActive = true;
  sheetStopped = false;
  initLuckysheet();
});

onActivated(() => {
  reportActive = true;
  sheetStopped = false;
  if (hasBeenActivated) initLuckysheet();
  hasBeenActivated = true;
});

onDeactivated(() => {
  stopLuckysheet();
});

onBeforeUnmount(() => {
  stopLuckysheet();
});
</script>

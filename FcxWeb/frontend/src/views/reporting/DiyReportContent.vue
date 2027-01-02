<template>
  <a-card>
    <a-row>
      <a-col :span="8">
        <a-button class="u-margin-left-10px-margin-top-10px-margin-bottom-10px" icon="save" type="primary" @click="saveReportTemplete">
          {{ $t("diyReportTemplete.Save") }}
        </a-button>
        <a-button class="u-margin-left-10px-margin-top-10px-margin-bottom-10px" icon="reload" type="default" @click="loadReportTemplete">
          {{ $t("diyReportTemplete.Reload") }}
        </a-button>
        <a-button class="u-margin-left-10px-margin-top-10px-margin-bottom-10px" icon="backward" type="default" @click="back">
          {{ $t("dataModel.modbusModel.Back") }}
        </a-button>
      </a-col>
      <a-col :span="12">
        <div class="u-margin-left-10px-margin-top-10px-margin-bottom-10px-margin-right-10px">
          <a-alert :message="$t('diyReportTemplete.TempleteTips')" type="info" show-icon />
        </div>
      </a-col>
    </a-row>
    <div class="hello">
      <div class="u-margin-0px-padding-0px-height-600px-top-5px-z-index-neg1" id="luckysheetContent"></div>
      <div class="u-position-absolute-z-index-1000000-left-0px-top-0px-bottom-0px-right-0px-background-rgbaneg255neg255neg255neg0-8-text-align-center-font-size-40px-align-items-center-justify-content-center-display-flex"
        v-show="isMaskShow"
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
import { ensureLuckysheetAssets } from "@/utils/appLibraries";
import { isSuccessCode } from "@/utils/response";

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

async function initLuckysheet() {
  if (!reportActive || sheetStopped) return;
  const requestId = ++loadRequestId;
  const uuid = String(route.params.uuid || "");
  const url = `/static/reportTemplete/${uuid}.xlsx?${new Date().getMilliseconds()}`;
  try {
    await ensureLuckysheetAssets();
  } catch {
    return;
  }
  if (!reportActive || sheetStopped || loadRequestId !== requestId) return;
  await nextTick();
  if (!reportActive || sheetStopped || loadRequestId !== requestId) return;
  const luckysheet = window.luckysheet;
  if (!luckysheet || !luckysheet.create) return;
  const transform = (window as DynamicValue).Luckysheet?.transformExcelToLuckyByUrl;
  if (typeof transform === "function") {
    transform(url, uuid, (excel: DynamicValue) => {
      if (!reportActive || sheetStopped || loadRequestId !== requestId || !excel || !Array.isArray(excel.sheets) || excel.sheets.length === 0) return;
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
}

function loadReportTemplete() {
  stopLuckysheet();
  reportActive = true;
  sheetStopped = false;
  nextTick(() => { void initLuckysheet(); });
}

function back() {
  router.push("/Reporting/DiyReportTemplete");
}

function saveReportTemplete() {
  const files = window.luckysheet?.getluckysheetfile?.() || [];
  const payload = { Uuid: route.params.uuid, sheetData: files };
  isMaskShow.value = true;
  reportTemplateApi.saveReportTemplete(payload).then((response: DynamicValue) => {
    if (isSuccessCode(response.data.code)) message.success(t("diyReportTemplete.SaveSuccess"), 3);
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
  void initLuckysheet();
});

onActivated(() => {
  reportActive = true;
  sheetStopped = false;
  if (hasBeenActivated) void initLuckysheet();
  hasBeenActivated = true;
});

onDeactivated(() => {
  stopLuckysheet();
});

onBeforeUnmount(() => {
  stopLuckysheet();
});
</script>

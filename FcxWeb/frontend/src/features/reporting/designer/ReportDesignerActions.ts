/* eslint-disable */
// Extracted setup logic for frontend/src/views/reporting/CustomReportDesigner.vue
import { ref, computed, watch, provide, onMounted, onActivated, onBeforeUnmount, onUnmounted, onUpdated, onDeactivated, nextTick } from "vue";
import { useRoute, useRouter, onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat } from "@/composables/usePiniaCompat";
import { message, confirm, notification } from "@/utils/feedback";
import { eventBus } from "@/utils/event-bus";
import { createLegacyForm } from "@/composables/useForm";
import * as univerEditorModule from "@/utils/modules/UniverReportEditor";
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
import { mergeRecords } from "@/utils/common/collection";
import ReportQueryControlsComponent from "@/components/report/ReportQueryControls.vue";
import CustomReportExternalControlsComponent from "@/components/report/CustomReportExternalControls.vue";
import CustomReportDataSourceManagerComponent from "@/components/report/CustomReportDataSourceManager.vue";
import IndexComponent from "@/views/reporting/Reporting.vue";
import { dayjs } from "@/utils/date";
import * as customReportApi from "@/api/services/CustomReportApi";
import * as historyDataSeries from "@/utils/modules/HistoryDataSeries";
import * as reportTemplateWorkbook from "@/utils/modules/ReportTemplateWorkbook";
import * as reportBindingUtils from "@/utils/modules/ReportBindingUtils";
import * as reportparametersMod from "@/features/reporting/shared/ReportParameters";
import * as reportaiplanMod from "@/features/reporting/designer/ReportAiPlan";
import * as reportfieldsMod from "@/features/reporting/designer/ReportFields";
import * as reportpanelayoutMod from "@/features/reporting/designer/ReportPaneLayout";
import * as reportpersistenceMod from "@/features/reporting/designer/ReportPersistence";
import { getLocale } from "@/locales";

export 
type Value = ReturnType<typeof JSON.parse>;

export function normaliseParameters(this: Value, filterValue: Value) {
  const ctx: Value = this;
    return reportparametersMod.normaliseParameters.apply(ctx, arguments as Value);
  
}

export function serialiseParameters(this: Value) {
  const ctx: Value = this;
    return reportparametersMod.serialiseParameters.apply(ctx, arguments as Value);
  
}

export function normaliseConditionRules(this: Value, optionValue: Value) {
  const ctx: Value = this;
    return reportparametersMod.normaliseConditionRules.apply(ctx, arguments as Value);
  
}

export function serialiseConditionRules(this: Value) {
  const ctx: Value = this;
    return reportparametersMod.serialiseConditionRules.apply(ctx, arguments as Value);
  
}

export function addConditionRule(this: Value) {
  const ctx: Value = this;
    return reportparametersMod.addConditionRule.apply(ctx, arguments as Value);
  
}

export function removeConditionRule(this: Value, inputValue: Value) {
  const ctx: Value = this;
    return reportparametersMod.removeConditionRule.apply(ctx, arguments as Value);
  
}

export function addParameter(this: Value) {
  const ctx: Value = this;
    return reportparametersMod.addParameter.apply(ctx, arguments as Value);
  
}

export function removeParameter(this: Value, resultValue: Value) {
  const ctx: Value = this;
    return reportparametersMod.removeParameter.apply(ctx, arguments as Value);
  
}

export function save(this: Value) {
  const ctx: Value = this;
    return reportpersistenceMod.save.apply(ctx, arguments as Value);
  
}

export function publish(this: Value) {
  const ctx: Value = this;
    return reportpersistenceMod.publish.apply(ctx, arguments as Value);
  
}

export function openVersions(this: Value) {
  const ctx: Value = this;
    return reportpersistenceMod.openVersions.apply(ctx, arguments as Value);
  
}

export function restoreVersion(this: Value, recordEntry: Value) {
  const ctx: Value = this;
    return reportpersistenceMod.restoreVersion.apply(ctx, arguments as Value);
  
}

export function formatDate(this: Value, fieldValue?: Value) {
  const ctx: Value = this;
    return fieldValue ? new Date(fieldValue).toLocaleString() : "-";
  
}

export function backToList(this: Value) {
  const ctx: Value = this;
    ctx.$router.push("/CustomReport");
  
}

export function copyTemplate(this: Value) {
  const ctx: Value = this;
    return reportpersistenceMod.copyTemplate.apply(ctx, arguments as Value);
  
}

export function openImport(this: Value) {
  const ctx: Value = this;
    ctx.$refs.importInput && ctx.$refs.importInput.click();
  
}

export function importTemplate(this: Value, eventTarget: Value) {
  const ctx: Value = this;
    return reportpersistenceMod.importTemplate.apply(ctx, arguments as Value);
  
}

export function exportTemplate(this: Value) {
  const ctx: Value = this;
    return reportpersistenceMod.exportTemplate.apply(ctx, arguments as Value);
  
}

export function openJsonImport(this: Value) {
  const ctx: Value = this;
    ctx.$refs.jsonInput && ctx.$refs.jsonInput.click();
  
}

export function exportSchemaJson(this: Value) {
  const ctx: Value = this;
    return reportpersistenceMod.exportSchemaJson.apply(ctx, arguments as Value);
  
}

export function importSchemaJson(this: Value, nodeEvent: Value) {
  const ctx: Value = this;
    return reportpersistenceMod.importSchemaJson.apply(ctx, arguments as Value);
  
}

export function scheduleRefresh(this: Value) {
  const ctx: Value = this;
if (ctx.clearRefreshTimer(), ctx.runtimeOptions.autoRefresh) {
      var minValue: Value = Math.min(Math.max(Number(ctx.runtimeOptions.refreshSeconds) || 10, 1), 3600);
      ctx.refreshTimer = window.setInterval(function () {
        ctx.previewLoading || ctx.loadPreviewRows();
      }, 1000 * minValue);
    }
  
}

export function clearRefreshTimer(this: Value) {
  const ctx: Value = this;
    ctx.refreshTimer && (window.clearInterval(ctx.refreshTimer), ctx.refreshTimer = null);
  
}

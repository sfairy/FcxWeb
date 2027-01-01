/* eslint-disable */
// Extracted setup logic for frontend/src/views/reporting/CustomReportDesigner.vue
import { ref as __ref, computed as __computed, watch as __watch, provide as __provide, onMounted as __onMounted, onActivated as __onActivated, onBeforeUnmount as __onBeforeUnmount, onUnmounted as __onUnmounted, onUpdated as __onUpdated, onDeactivated as __onDeactivated, nextTick as __nextTick } from "vue";
import { useRoute as __useRoute, useRouter as __useRouter, onBeforeRouteLeave as __onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat as __createPiniaCompat } from "@/composables/usePiniaCompat";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { eventBus as __eventBus } from "@/utils/event-bus";
import { createLegacyForm as __createLegacyForm } from "@/composables/useForm";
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
import { getLocale as __getLocale } from "@/locales";

export 
type Value = ReturnType<typeof JSON.parse>;

export function normaliseParameters(this: Value, filterValue: Value) {
  const __viewContext: Value = this;
    return reportparametersMod.normaliseParameters.apply(__viewContext, arguments as Value);
  
}

export function serialiseParameters(this: Value) {
  const __viewContext: Value = this;
    return reportparametersMod.serialiseParameters.apply(__viewContext, arguments as Value);
  
}

export function normaliseConditionRules(this: Value, optionValue: Value) {
  const __viewContext: Value = this;
    return reportparametersMod.normaliseConditionRules.apply(__viewContext, arguments as Value);
  
}

export function serialiseConditionRules(this: Value) {
  const __viewContext: Value = this;
    return reportparametersMod.serialiseConditionRules.apply(__viewContext, arguments as Value);
  
}

export function addConditionRule(this: Value) {
  const __viewContext: Value = this;
    return reportparametersMod.addConditionRule.apply(__viewContext, arguments as Value);
  
}

export function removeConditionRule(this: Value, inputValue: Value) {
  const __viewContext: Value = this;
    return reportparametersMod.removeConditionRule.apply(__viewContext, arguments as Value);
  
}

export function addParameter(this: Value) {
  const __viewContext: Value = this;
    return reportparametersMod.addParameter.apply(__viewContext, arguments as Value);
  
}

export function removeParameter(this: Value, resultValue: Value) {
  const __viewContext: Value = this;
    return reportparametersMod.removeParameter.apply(__viewContext, arguments as Value);
  
}

export function save(this: Value) {
  const __viewContext: Value = this;
    return reportpersistenceMod.save.apply(__viewContext, arguments as Value);
  
}

export function publish(this: Value) {
  const __viewContext: Value = this;
    return reportpersistenceMod.publish.apply(__viewContext, arguments as Value);
  
}

export function openVersions(this: Value) {
  const __viewContext: Value = this;
    return reportpersistenceMod.openVersions.apply(__viewContext, arguments as Value);
  
}

export function restoreVersion(this: Value, recordEntry: Value) {
  const __viewContext: Value = this;
    return reportpersistenceMod.restoreVersion.apply(__viewContext, arguments as Value);
  
}

export function formatDate(this: Value, fieldValueDenary: Value) {
  const __viewContext: Value = this;
    return fieldValueDenary ? new Date(fieldValueDenary).toLocaleString() : "-";
  
}

export function backToList(this: Value) {
  const __viewContext: Value = this;
    __viewContext.$router.push("/CustomReport");
  
}

export function copyTemplate(this: Value) {
  const __viewContext: Value = this;
    return reportpersistenceMod.copyTemplate.apply(__viewContext, arguments as Value);
  
}

export function openImport(this: Value) {
  const __viewContext: Value = this;
    __viewContext.$refs.importInput && __viewContext.$refs.importInput.click();
  
}

export function importTemplate(this: Value, eventTarget: Value) {
  const __viewContext: Value = this;
    return reportpersistenceMod.importTemplate.apply(__viewContext, arguments as Value);
  
}

export function exportTemplate(this: Value) {
  const __viewContext: Value = this;
    return reportpersistenceMod.exportTemplate.apply(__viewContext, arguments as Value);
  
}

export function openJsonImport(this: Value) {
  const __viewContext: Value = this;
    __viewContext.$refs.jsonInput && __viewContext.$refs.jsonInput.click();
  
}

export function exportSchemaJson(this: Value) {
  const __viewContext: Value = this;
    return reportpersistenceMod.exportSchemaJson.apply(__viewContext, arguments as Value);
  
}

export function importSchemaJson(this: Value, nodeEvent: Value) {
  const __viewContext: Value = this;
    return reportpersistenceMod.importSchemaJson.apply(__viewContext, arguments as Value);
  
}

export function scheduleRefresh(this: Value) {
  const __viewContext: Value = this;
    var componentInstanceLocal = __viewContext;
    if (__viewContext.clearRefreshTimer(), __viewContext.runtimeOptions.autoRefresh) {
      var minValue = Math.min(Math.max(Number(__viewContext.runtimeOptions.refreshSeconds) || 10, 1), 3600);
      __viewContext.refreshTimer = window.setInterval(function () {
        componentInstanceLocal.previewLoading || componentInstanceLocal.loadPreviewRows();
      }, 1000 * minValue);
    }
  
}

export function clearRefreshTimer(this: Value) {
  const __viewContext: Value = this;
    __viewContext.refreshTimer && (window.clearInterval(__viewContext.refreshTimer), __viewContext.refreshTimer = null);
  
}

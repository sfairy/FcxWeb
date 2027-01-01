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

export function openAiPrompt(this: Value) {
  const __viewContext: Value = this;
    __viewContext.aiError = "";
    __viewContext.aiApplied = "";
    __viewContext.aiPendingImages = [];
    __viewContext.aiPromptVisible = true;
  
}

export function onAiPromptEnter(this: Value, eventPayload: Value) {
  const __viewContext: Value = this;
    eventPayload && eventPayload.shiftKey || (eventPayload && eventPayload.preventDefault(), __viewContext.generateAiReport());
  
}

export function onAiPaste(this: Value, eventData: Value) {
  const __viewContext: Value = this;
    var componentInstanceSenary = __viewContext,
      clipboardDataValue = eventData.clipboardData,
      selectedValueQuinary = clipboardDataValue && clipboardDataValue.items;
    if (selectedValueQuinary && selectedValueQuinary.length) {
      for (var secondaryUuidList: Value[] = [], numericValueSecondary = 0; numericValueSecondary < selectedValueQuinary.length; numericValueSecondary++) {
        var numericValue2Value = selectedValueQuinary[numericValueSecondary];
        if ("file" === numericValue2Value.kind && String(numericValue2Value.type || "").indexOf("image/") === 0) {
          var getAsFileValue = numericValue2Value.getAsFile();
          getAsFileValue && secondaryUuidList.push(getAsFileValue);
        }
      }
      secondaryUuidList.length && (eventData.preventDefault(), secondaryUuidList.forEach(function (entryItemCombined?: Value) {
        return componentInstanceSenary.addAiImageFile(entryItemCombined);
      }));
    }
  
}

export function aiPickImage(this: Value) {
  const __viewContext: Value = this;
    __viewContext.aiPendingImages.length >= __viewContext.maxImages ? __message.warning("最多附带 " + __viewContext.maxImages + " 张图片") : __viewContext.$refs.aiImageInput && __viewContext.$refs.aiImageInput.click();
  
}

export function onAiImagePicked(this: Value, eventObject: Value) {
  const __viewContext: Value = this;
    var componentInstanceSeptenary = __viewContext;
    (eventObject && eventObject.target && eventObject.target.files ? Array.from(eventObject.target.files) : []).forEach(function (entryItemCompact?: Value) {
      return componentInstanceSeptenary.addAiImageFile(entryItemCompact);
    });
    eventObject && eventObject.target && (eventObject.target.value = "");
  
}

export function addAiImageFile(this: Value, recordData: Value) {
  const __viewContext: Value = this;
    var componentInstanceOctonary = __viewContext;
    if (recordData) {
      if (__viewContext.aiPendingImages.length >= __viewContext.maxImages) __message.warning("最多附带 " + __viewContext.maxImages + " 张图片");else {
        if (-1 !== ["image/png", "image/jpeg", "image/gif", "image/webp"].indexOf(recordData.type)) {
          if (recordData.size > __viewContext.maxImageBytes) __message.warning("单张图片不能超过 4MB，请压缩后重试");else {
            var fileReaderInstance = new FileReader();
            fileReaderInstance.onload = function () {
              componentInstanceOctonary.aiPendingImages.length >= componentInstanceOctonary.maxImages ? __message.warning("最多附带 " + componentInstanceOctonary.maxImages + " 张图片") : componentInstanceOctonary.aiPendingImages.push({
                id: "ai-img-" + Date.now() + "-" + Math.random().toString(36).slice(2, 8),
                name: recordData.name || "image",
                dataUrl: fileReaderInstance.result
              });
            };
            fileReaderInstance.onerror = function () {
              return __message.error("图片读取失败，请重试");
            };
            fileReaderInstance.readAsDataURL(recordData);
          }
        } else __message.warning("只支持 PNG / JPG / GIF / WebP 图片");
      }
    }
  
}

export function removeAiImage(this: Value, cellValue: Value) {
  const __viewContext: Value = this;
    __viewContext.aiPendingImages = __viewContext.aiPendingImages.filter(function (entryItemComputed?: Value) {
      return entryItemComputed.id !== cellValue;
    });
  
}

export function buildAiContext(this: Value) {
  const __viewContext: Value = this;
    return reportaiplanMod.buildAiContext.apply(__viewContext, arguments as Value);
  
}

export function generateAiReport(this: Value) {
  const __viewContext: Value = this;
    return reportaiplanMod.generateAiReport.apply(__viewContext, arguments as Value);
  
}

export function parseAiPlan(this: Value, rowValue: Value) {
  const __viewContext: Value = this;
    return reportaiplanMod.parseAiPlan.apply(__viewContext, arguments as Value);
  
}

export function applyAiReport(this: Value) {
  const __viewContext: Value = this;
    return reportaiplanMod.applyAiReport.apply(__viewContext, arguments as Value);
  
}

export function openImageImport(this: Value) {
  const __viewContext: Value = this;
    __viewContext.$refs.imageInput && __viewContext.$refs.imageInput.click();
  
}

export function insertImageFile(this: Value, eventSecondary: Value) {
  const __viewContext: Value = this;
    var componentInstanceLinked = __viewContext,
      targetValueSecondary = eventSecondary.target,
      selectedValueAuxiliary = targetValueSecondary.files && targetValueSecondary.files[0];
    if (selectedValueAuxiliary) {
      if (__viewContext.images.reduce(function (accumulatorTertiary?: Value, currentItemTertiary?: Value) {
        return accumulatorTertiary + 0.75 * String(currentItemTertiary.dataUrl || "").length;
      }, 0) + selectedValueAuxiliary.size > 5242880) return __message.warning(__viewContext.$t("customReport.designerImageSizeLimit")), void (targetValueSecondary.value = "");
      var fileReaderInstanceTertiary = new FileReader();
      fileReaderInstanceTertiary.onload = function () {
        componentInstanceLinked.editor && componentInstanceLinked.editor.insertImage && (componentInstanceLinked.editor.insertImage(fileReaderInstanceTertiary.result, selectedValueAuxiliary.name), __message.success(componentInstanceLinked.$t("customReport.designerImageInserted")));
        targetValueSecondary.value = "";
      };
      fileReaderInstanceTertiary.onerror = function () {
        __message.error(componentInstanceLinked.$t("customReport.designerImageReadFailed"));
        targetValueSecondary.value = "";
      };
      fileReaderInstanceTertiary.readAsDataURL(selectedValueAuxiliary);
    }
  
}

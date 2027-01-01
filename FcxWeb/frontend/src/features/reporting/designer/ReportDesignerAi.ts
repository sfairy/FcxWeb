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
    var componentInstance: Value = __viewContext,
      clipboardDataValue: Value = eventData.clipboardData,
      selectedValue: Value = clipboardDataValue && clipboardDataValue.items;
    if (selectedValue && selectedValue.length) {
      for (var secondaryUuidList: Value[] = [], numericValue: Value = 0; numericValue < selectedValue.length; numericValue++) {
        var numericValue2Value: Value = selectedValue[numericValue];
        if ("file" === numericValue2Value.kind && String(numericValue2Value.type || "").indexOf("image/") === 0) {
          var getAsFileValue: Value = numericValue2Value.getAsFile();
          getAsFileValue && secondaryUuidList.push(getAsFileValue);
        }
      }
      secondaryUuidList.length && (eventData.preventDefault(), secondaryUuidList.forEach(function (entryItem?: Value) {
        return componentInstance.addAiImageFile(entryItem);
      }));
    }
  
}

export function aiPickImage(this: Value) {
  const __viewContext: Value = this;
    __viewContext.aiPendingImages.length >= __viewContext.maxImages ? __message.warning("最多附带 " + __viewContext.maxImages + " 张图片") : __viewContext.$refs.aiImageInput && __viewContext.$refs.aiImageInput.click();
  
}

export function onAiImagePicked(this: Value, eventObject: Value) {
  const __viewContext: Value = this;
    var componentInstance: Value = __viewContext;
    (eventObject && eventObject.target && eventObject.target.files ? Array.from(eventObject.target.files) : []).forEach(function (entryItem?: Value) {
      return componentInstance.addAiImageFile(entryItem);
    });
    eventObject && eventObject.target && (eventObject.target.value = "");
  
}

export function addAiImageFile(this: Value, recordData: Value) {
  const __viewContext: Value = this;
    var componentInstance: Value = __viewContext;
    if (recordData) {
      if (__viewContext.aiPendingImages.length >= __viewContext.maxImages) __message.warning("最多附带 " + __viewContext.maxImages + " 张图片");else {
        if (-1 !== ["image/png", "image/jpeg", "image/gif", "image/webp"].indexOf(recordData.type)) {
          if (recordData.size > __viewContext.maxImageBytes) __message.warning("单张图片不能超过 4MB，请压缩后重试");else {
            var fileReaderInstance: Value = new FileReader();
            fileReaderInstance.onload = function () {
              componentInstance.aiPendingImages.length >= componentInstance.maxImages ? __message.warning("最多附带 " + componentInstance.maxImages + " 张图片") : componentInstance.aiPendingImages.push({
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
    __viewContext.aiPendingImages = __viewContext.aiPendingImages.filter(function (entryItem?: Value) {
      return entryItem.id !== cellValue;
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

export function insertImageFile(this: Value, event?: Value) {
  const __viewContext: Value = this;
    var componentInstance: Value = __viewContext,
      targetValue: Value = event.target,
      selectedValue: Value = targetValue.files && targetValue.files[0];
    if (selectedValue) {
      if (__viewContext.images.reduce(function (accumulator?: Value, currentItem?: Value) {
        return accumulator + 0.75 * String(currentItem.dataUrl || "").length;
      }, 0) + selectedValue.size > 5242880) return __message.warning(__viewContext.$t("customReport.designerImageSizeLimit")), void (targetValue.value = "");
      var fileReaderInstance: Value = new FileReader();
      fileReaderInstance.onload = function () {
        componentInstance.editor && componentInstance.editor.insertImage && (componentInstance.editor.insertImage(fileReaderInstance.result, selectedValue.name), __message.success(componentInstance.$t("customReport.designerImageInserted")));
        targetValue.value = "";
      };
      fileReaderInstance.onerror = function () {
        __message.error(componentInstance.$t("customReport.designerImageReadFailed"));
        targetValue.value = "";
      };
      fileReaderInstance.readAsDataURL(selectedValue);
    }
  
}

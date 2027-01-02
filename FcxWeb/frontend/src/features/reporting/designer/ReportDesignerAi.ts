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

export function openAiPrompt(this: Value) {
  const ctx: Value = this;
    ctx.aiError = "";
    ctx.aiApplied = "";
    ctx.aiPendingImages = [];
    ctx.aiPromptVisible = true;
  
}

export function onAiPromptEnter(this: Value, eventPayload: Value) {
  const ctx: Value = this;
    eventPayload && eventPayload.shiftKey || (eventPayload && eventPayload.preventDefault(), ctx.generateAiReport());
  
}

export function onAiPaste(this: Value, eventData: Value) {
  const ctx: Value = this;
      var clipboardDataValue: Value = eventData.clipboardData,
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
        return ctx.addAiImageFile(entryItem);
      }));
    }
  
}

export function aiPickImage(this: Value) {
  const ctx: Value = this;
    ctx.aiPendingImages.length >= ctx.maxImages ? message.warning("最多附带 " + ctx.maxImages + " 张图片") : ctx.$refs.aiImageInput && ctx.$refs.aiImageInput.click();
  
}

export function onAiImagePicked(this: Value, eventObject: Value) {
  const ctx: Value = this;
(eventObject && eventObject.target && eventObject.target.files ? Array.from(eventObject.target.files) : []).forEach(function (entryItem?: Value) {
      return ctx.addAiImageFile(entryItem);
    });
    eventObject && eventObject.target && (eventObject.target.value = "");
  
}

export function addAiImageFile(this: Value, recordData: Value) {
  const ctx: Value = this;
if (recordData) {
      if (ctx.aiPendingImages.length >= ctx.maxImages) message.warning("最多附带 " + ctx.maxImages + " 张图片");else {
        if (-1 !== ["image/png", "image/jpeg", "image/gif", "image/webp"].indexOf(recordData.type)) {
          if (recordData.size > ctx.maxImageBytes) message.warning("单张图片不能超过 4MB，请压缩后重试");else {
            var fileReaderInstance: Value = new FileReader();
            fileReaderInstance.onload = function () {
              ctx.aiPendingImages.length >= ctx.maxImages ? message.warning("最多附带 " + ctx.maxImages + " 张图片") : ctx.aiPendingImages.push({
                id: "ai-img-" + Date.now() + "-" + Math.random().toString(36).slice(2, 8),
                name: recordData.name || "image",
                dataUrl: fileReaderInstance.result
              });
            };
            fileReaderInstance.onerror = function () {
              return message.error("图片读取失败，请重试");
            };
            fileReaderInstance.readAsDataURL(recordData);
          }
        } else message.warning("只支持 PNG / JPG / GIF / WebP 图片");
      }
    }
  
}

export function removeAiImage(this: Value, cellValue: Value) {
  const ctx: Value = this;
    ctx.aiPendingImages = ctx.aiPendingImages.filter(function (entryItem?: Value) {
      return entryItem.id !== cellValue;
    });
  
}

export function buildAiContext(this: Value) {
  const ctx: Value = this;
    return reportaiplanMod.buildAiContext.apply(ctx, arguments as Value);
  
}

export function generateAiReport(this: Value) {
  const ctx: Value = this;
    return reportaiplanMod.generateAiReport.apply(ctx, arguments as Value);
  
}

export function parseAiPlan(this: Value, rowValue: Value) {
  const ctx: Value = this;
    return reportaiplanMod.parseAiPlan.apply(ctx, arguments as Value);
  
}

export function applyAiReport(this: Value) {
  const ctx: Value = this;
    return reportaiplanMod.applyAiReport.apply(ctx, arguments as Value);
  
}

export function openImageImport(this: Value) {
  const ctx: Value = this;
    ctx.$refs.imageInput && ctx.$refs.imageInput.click();
  
}

export function insertImageFile(this: Value, event?: Value) {
  const ctx: Value = this;
      var targetValue: Value = event.target,
      selectedValue: Value = targetValue.files && targetValue.files[0];
    if (selectedValue) {
      if (ctx.images.reduce(function (accumulator?: Value, currentItem?: Value) {
        return accumulator + 0.75 * String(currentItem.dataUrl || "").length;
      }, 0) + selectedValue.size > 5242880) return message.warning(ctx.$t("customReport.designerImageSizeLimit")), void (targetValue.value = "");
      var fileReaderInstance: Value = new FileReader();
      fileReaderInstance.onload = function () {
        ctx.editor && ctx.editor.insertImage && (ctx.editor.insertImage(fileReaderInstance.result, selectedValue.name), message.success(ctx.$t("customReport.designerImageInserted")));
        targetValue.value = "";
      };
      fileReaderInstance.onerror = function () {
        message.error(ctx.$t("customReport.designerImageReadFailed"));
        targetValue.value = "";
      };
      fileReaderInstance.readAsDataURL(selectedValue);
    }
  
}

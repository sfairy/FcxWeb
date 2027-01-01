import { mergeRecords } from "@/utils/common/collection";
import * as customReportApi from "@/api/services/CustomReportApi";
import { message as __message } from "@/utils/feedback";
import { nextTick as __nextTick } from "vue";
import { type RuntimeContext, runtimeErrorMessage } from "./runtimeContext";

export function destroyUniverPreview(this: RuntimeContext): void {
  this.previewGeneration += 1;
  if (this.univerPreviewEditor) {
    this.univerPreviewEditor.destroy();
    this.univerPreviewEditor = null;
  }
  this.univerReady = false;
}

export async function mountUniverPreview(this: RuntimeContext): Promise<void> {
  const component: DynamicValue = this;
  if (!component.isUniverSchema) return;
  await __nextTick();
  if (!component.$refs.univerPreviewContainer) return;
  const previewGeneration: DynamicValue = component.previewGeneration + 1;
  component.previewGeneration = previewGeneration;
  if (component.univerPreviewEditor) {
    component.univerPreviewEditor.destroy();
    component.univerPreviewEditor = null;
  }
  component.univerReady = false;
  component.$refs.univerPreviewContainer.innerHTML = "";
  try {
    const editorModule: DynamicValue = await import("@/utils/modules/UniverReportEditor");
    const createReportPreview: DynamicValue = editorModule.createReportPreview;
    const editorSchema: DynamicValue =
      component.runtimeLayoutSnapshot || component.runtimeWorkbook
        ? mergeRecords(mergeRecords(mergeRecords({}, component.schema), component.runtimeLayoutSnapshot || {}), {}, {
            workbook:
              component.runtimeWorkbook ||
              (component.runtimeLayoutSnapshot && component.runtimeLayoutSnapshot.workbook) ||
              component.schema.workbook,
            previewExpanded: true
          })
        : component.schema;
    const candidate: DynamicValue = await createReportPreview(
      component.$refs.univerPreviewContainer,
      editorSchema,
      component.rows,
      {
        overlayContainer: component.$refs.univerPreviewOverlay,
        editable: component.runtimeEditing,
        onWarn(warningValue?: RuntimeContext) {
          return __message.warning(String(warningValue || "").replace(/^\[Univer\] /, ""), 3);
        }
      }
    );
    if (previewGeneration !== component.previewGeneration) {
      candidate.destroy();
      return;
    }
    component.univerPreviewEditor = candidate;
    component.univerReady = true;
  } catch {
    __message.error(component.$t("customReport.previewPreviewLoadFailed"));
  }
}

export async function toggleRuntimeEditing(this: RuntimeContext): Promise<void> {
  const component: DynamicValue = this;
  if (!component.runtimeEditing) {
    component.runtimeWorkbook = JSON.parse(JSON.stringify(component.schema.workbook));
    component.runtimeLayoutSnapshot = JSON.parse(JSON.stringify(component.schema));
    component.runtimeEditing = true;
    await component.mountUniverPreview();
    const captured: DynamicValue = await component.captureRuntimeLayout();
    component.runtimeLayoutSnapshot = captured;
    component.runtimeWorkbook = captured.workbook;
    component.runtimeLayoutBaseline = JSON.stringify(captured);
    return;
  }
  component.runtimeLayoutSnapshot = await component.captureRuntimeLayout();
  component.runtimeWorkbook = component.runtimeLayoutSnapshot.workbook;
  component.runtimeEditing = !component.runtimeEditing;
  if (component.isUniverSchema) await component.mountUniverPreview();
}

export async function captureRuntimeLayout(this: RuntimeContext): Promise<RuntimeContext> {
  const component: DynamicValue = this;
  const editor: DynamicValue = component.univerPreviewEditor;
  if (editor && typeof editor.save === "function") {
    const saved: DynamicValue = await editor.save({
      dataset: component.dataset,
      datasetOptions: component.schema.datasetOptions,
      parameters: component.schema.parameters,
      print: component.schema.print,
      runtime: component.schema.runtime
    });
    if (saved && saved.workbook) return saved;
  }
  const workbook: DynamicValue = editor && editor.getWorkbook();
  const savedWorkbook: DynamicValue =
    workbook && typeof workbook.save === "function"
      ? workbook.save()
      : component.runtimeWorkbook;
  return mergeRecords(
    mergeRecords({}, component.runtimeLayoutSnapshot || component.schema),
    {},
    { workbook: savedWorkbook }
  );
}

export async function saveRuntimeLayout(this: RuntimeContext): Promise<void> {
  const component: DynamicValue = this;
  if (
    component.savingLayout ||
    component.runtimeEditing ||
    !component.layoutDirty ||
    component.publishedMode ||
    !component.report.uuid
  ) {
    return;
  }
  const schemaSnapshot: DynamicValue = mergeRecords(
    mergeRecords(mergeRecords({}, component.schema), component.runtimeLayoutSnapshot || {}),
    {},
    { workbook: component.runtimeWorkbook }
  );
  delete schemaSnapshot.previewExpanded;
  component.savingLayout = true;
  try {
    const response: RuntimeContext = await customReportApi.updateCustomReportTemplate(
      component.report.uuid,
      {
        name: component.report.name,
        description: component.report.description || "",
        groupUuid: component.report.groupUuid || "",
        status: "draft",
        schema: schemaSnapshot
      }
    );
    const body: DynamicValue = response && response.data;
    if (!body || Number(body.code) !== 0 || !body.data) {
      throw new Error(
        (body && (body.error || body.msg)) ||
          component.$t("customReport.previewLayoutSaveFailed")
      );
    }
    component.report = body.data;
    component.schema = schemaSnapshot;
    component.runtimeWorkbook = null;
    component.runtimeLayoutSnapshot = null;
    component.runtimeLayoutBaseline = "";
    await component.mountUniverPreview();
    __message.success(component.$t("customReport.previewLayoutSavedAsDraft"));
  } catch (error) {
    __message.error(
      runtimeErrorMessage(error, component.$t("customReport.previewLayoutSaveFailed"))
    );
  } finally {
    component.savingLayout = false;
  }
}

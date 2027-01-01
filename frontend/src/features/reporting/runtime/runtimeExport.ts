import * as customReportApi from "@/api/services/CustomReportApi";
import { message as __message } from "@/utils/feedback";
import type { RuntimeContext } from "./runtimeContext";

export async function download(this: RuntimeContext, recordInfo?: RuntimeContext): Promise<void> {
  const component: DynamicValue = this;
  try {
    const response: DynamicValue = await customReportApi.customReportRun(recordInfo.uuid);
    const blobPayload: DynamicValue =
      response.data instanceof Blob ? response.data : new Blob([response.data as BlobPart]);
    const url: DynamicValue = window.URL.createObjectURL(blobPayload);
    const anchor: DynamicValue = document.createElement("a");
    anchor.href = url;
    const fileBase: DynamicValue = component.templateName || component.templateUuid;
    const timestamp: DynamicValue = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
    anchor.download = `${fileBase}_${timestamp}.${recordInfo.outputFormat || "xlsx"}`;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    window.setTimeout(() => window.URL.revokeObjectURL(url), 0);
  } catch {
    __message.error(component.$t("customReport.runtimeRunDownloadFailed"));
  }
}

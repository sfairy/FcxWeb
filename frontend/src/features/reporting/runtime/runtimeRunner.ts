import { typeOfValue, mergeRecords } from "@/utils/common/collection";
import * as customReportApi from "@/api/services/CustomReportApi";
import * as chartRangeOptions from "@/utils/modules/ChartRangeOptions";
import { message as __message } from "@/utils/feedback";
import { type RuntimeContext, runtimeErrorMessage } from "./runtimeContext";

export async function retry(this: RuntimeContext, recordItem?: RuntimeContext): Promise<void> {
  const component: DynamicValue = this;
  try {
    const response: RuntimeContext = await customReportApi.retryCustomReportRun(recordItem.uuid);
    const body: DynamicValue = response && response.data;
    if (!body || Number(body.code) !== 0) {
      throw new Error(body && body.error ? body.error : component.$t("customReport.runtimeRunRetryFailed"));
    }
    await component.loadRuns();
  } catch (error) {
    __message.error(runtimeErrorMessage(error, component.$t("customReport.runtimeRunRetryFailed")));
  }
}

export async function execute(this: RuntimeContext): Promise<void> {
  const component: DynamicValue = this;
  if (component.executing) return;
  let parsedParameters: Record<string, unknown> = {};
  if (component.runParametersText) {
    try {
      const parsed: DynamicValue = JSON.parse(component.runParametersText);
      if (!parsed || typeOfValue(parsed) !== "object" || Array.isArray(parsed)) throw new Error();
      parsedParameters = parsed;
    } catch {
      __message.warning(component.$t("customReport.runtimeParamInvalid"));
      return;
    }
  }
  let rangeSelection: RuntimeContext;
  try {
    rangeSelection = chartRangeOptions.createChartRangeSelection(
      {},
      component.runParameterDefinitions,
      mergeRecords(mergeRecords({}, component.runParameterValues), parsedParameters)
    );
  } catch (error) {
    __message.warning(runtimeErrorMessage(error, component.$t("customReport.runtimeParamLoading")));
    component.runParameterVisible = true;
    return;
  }
  component.executing = true;
  try {
    const response: RuntimeContext = await customReportApi.runCustomReportTemplate(component.templateUuid, {
      format: component.runFormat,
      parameters: rangeSelection
    });
    const result: DynamicValue = response && response.data;
    if (!result || Number(result.code) !== 0) {
      throw new Error(
        component.friendlyError(result && result.error, component.$t("customReport.runtimeRunFailed"))
      );
    }
    __message.success(component.$t("customReport.runtimeRunGenerateSuccess"));
  } catch (error) {
    __message.error(
      component.friendlyError(error, component.$t("customReport.runtimeRunGenerateFailed"))
    );
  } finally {
    component.executing = false;
    component.runsPagination.current = 1;
    await component.loadRuns();
  }
}

export async function saveRetention(this: RuntimeContext): Promise<void> {
  const component: DynamicValue = this;
  component.retentionSaving = true;
  try {
    const payload: DynamicValue = mergeRecords(mergeRecords({}, component.retention), {}, { archivePath: "" });
    const response: RuntimeContext = await customReportApi.setCustomReportRetention(payload);
    const body: DynamicValue = response && response.data;
    if (!body || Number(body.code) !== 0) {
      throw new Error(
        body && body.error ? body.error : component.$t("customReport.runtimeRetentionSaveFailed")
      );
    }
    __message.success(component.$t("customReport.runtimeRetentionSaveSuccess"));
  } catch (error) {
    __message.error(
      runtimeErrorMessage(error, component.$t("customReport.runtimeRetentionSaveFailed"))
    );
  } finally {
    component.retentionSaving = false;
  }
}

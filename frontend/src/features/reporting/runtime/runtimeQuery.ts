import * as historyDataSeries from "@/utils/modules/HistoryDataSeries";
import { mergeRecords } from "@/utils/common/collection";
import * as customReportApi from "@/api/services/CustomReportApi";
import * as chartRangeOptions from "@/utils/modules/ChartRangeOptions";
import { message as __message } from "@/utils/feedback";
import { type RuntimeContext, runtimeErrorMessage } from "./runtimeContext";

export async function loadReport(this: RuntimeContext): Promise<void> {
  const component: DynamicValue = this;
  const generation: DynamicValue =
    (component.reportLoadGeneration = component.reportLoadGeneration + 1);
  component.dataGeneration += 1;
  component.loading = false;
  component.clearRefreshTimer();
  component.runtimeEditing = false;
  component.runtimeWorkbook = null;
  component.runtimeLayoutSnapshot = null;
  component.runtimeLayoutBaseline = "";
  component.showQueryModal = false;
  component.queryDialogSnapshot = null;
  const loadingPromise: DynamicValue = (async () => {
    component.reportLoaded = false;
    component.dataLoaded = false;
    component.queryError = "";
    component.queryTruncated = false;
    component.sourceRows = 0;
    component.resultSignature = "";
    component.rawRows = [];
    component.rows = [];
    component.destroyUniverPreview();
    const templateResponse: RuntimeContext = await customReportApi.getCustomReportTemplate(
      component.$route.params.uuid
    );
    if (generation !== component.reportLoadGeneration) return;
    component.report =
      templateResponse.data && templateResponse.data.data ? templateResponse.data.data : {};
    try {
      component.schema = JSON.parse(component.report.schema || "{}");
    } catch {
      component.schema = {};
    }
    if (component.$route.query.mode === "published") {
      const versionResponse: RuntimeContext =
        await customReportApi.getCustomReportTemplatePublishedVersion(component.report.uuid);
      if (generation !== component.reportLoadGeneration) return;
      const versionData: DynamicValue = versionResponse && versionResponse.data;
      if (!versionData || Number(versionData.code) !== 0 || !versionData.data) {
        throw new Error(component.$t("customReport.previewVersionReadFailed"));
      }
      component.schema =
        typeof versionData.data.schema === "string"
          ? JSON.parse(versionData.data.schema)
          : versionData.data.schema;
    }
    component.savedWorkbookSnapshot = "";
    const datasetOptions: DynamicValue = component.schema.datasetOptions || {};
    component.dataset = component.schema.dataset || "history";
    component.initialiseParameters(datasetOptions);
    component.query = mergeRecords(
      mergeRecords(mergeRecords({}, component.query), datasetOptions),
      {},
      {
        deviceUuids: datasetOptions.deviceUuids || datasetOptions.deviceUuidsText || [],
        dataUuids: datasetOptions.dataUuids || datasetOptions.dataUuidsText || [],
        range: datasetOptions.range || "last24h",
        limit: Number(datasetOptions.limit) || 200
      }
    );
    delete component.query.deviceUuidsText;
    delete component.query.dataUuidsText;
    let fieldCatalog: RuntimeContext = [];
    try {
      const fieldsResponse: RuntimeContext = await customReportApi.customReportDatasetFields(
        component.dataset,
        { table: component.query.externalTable }
      );
      fieldCatalog =
        fieldsResponse.data && Array.isArray(fieldsResponse.data.fields)
          ? fieldsResponse.data.fields
          : [];
    } catch {
      fieldCatalog = [];
    }
    component.fieldCatalog = fieldCatalog;
    if (generation !== component.reportLoadGeneration) return;
    await component.loadData();
    if (generation !== component.reportLoadGeneration) return;
    component.scheduleRefresh();
    component.reportLoaded = true;
  })();
  component.reportLoadingPromise = loadingPromise;
  try {
    await loadingPromise;
  } catch {
    __message.error(component.$t("customReport.previewLoadFailed"));
  } finally {
    if (component.reportLoadingPromise === loadingPromise) {
      component.reportLoadingPromise = null;
    }
  }
}

export async function loadData(this: RuntimeContext): Promise<boolean | undefined> {
  const component: DynamicValue = this;
  if (component.loading) return false;
  const generation: DynamicValue = ++component.dataGeneration;
  const effectiveQuery: DynamicValue = component.parameterizedQuery();
  const missingParameter: DynamicValue = component.parameterDefinitions.find(
    (definition: RuntimeContext) =>
      definition.required &&
      (component.parameters[definition.name] === undefined ||
        component.parameters[definition.name] === null ||
        component.parameters[definition.name] === "" ||
        (Array.isArray(component.parameters[definition.name]) &&
          component.parameters[definition.name].length === 0))
  );
  if (missingParameter) {
    __message.warning(
      component.$t("customReport.previewPleaseFill", {
        name: missingParameter.label || missingParameter.name
      })
    );
    return false;
  }
  if (
    component.isExternalDataset &&
    !effectiveQuery.externalTable &&
    !effectiveQuery.externalSql
  ) {
    __message.warning(component.$t("customReport.previewSelectExternalTable"));
    return false;
  }
  if (
    component.dataset === "realtime" &&
    effectiveQuery.periodType === "custom" &&
    !(effectiveQuery.startTime && effectiveQuery.endTime)
  ) {
    __message.warning(component.$t("customReport.previewSelectTimeRange"));
    return false;
  }
  if (
    effectiveQuery.sampleIntervalSeconds > 0 &&
    effectiveQuery.aggregate &&
    effectiveQuery.aggregate !== "none"
  ) {
    __message.warning(component.$t("customReport.previewSampleAndAggExclusive"));
    return false;
  }
  component.loading = true;
  component.queryError = "";
  try {
    const response: RuntimeContext = await customReportApi.customReportDatasetPreview(
      chartRangeOptions.buildChartRangeParams(component.dataset, effectiveQuery, {
        range: effectiveQuery.range
      })
    );
    if (generation !== component.dataGeneration) return;
    const body: DynamicValue = response && response.data;
    if (!body || Number(body.code) !== 0) {
      const failure: DynamicValue =
        body && body.code !== undefined
          ? component.$t("customReport.previewFailedCode", { code: body.code })
          : "";
      throw new Error(failure || component.$t("customReport.previewDataQueryFailed"));
    }
    if (!Array.isArray(body.rows)) {
      throw new Error(component.$t("customReport.previewDataQueryNoRows"));
    }
    const rows: DynamicValue = body.rows.map((row: RuntimeContext, index: number) =>
      mergeRecords(mergeRecords({}, row), {}, { _row: index })
    );
    if (
      effectiveQuery.aggregate &&
      effectiveQuery.aggregate !== "none" &&
      !body.aggregated
    ) {
      throw new Error(component.$t("customReport.previewStatsIncomplete"));
    }
    component.rawRows = rows;
    component.runtimeWorkbook = null;
    component.query = mergeRecords(mergeRecords({}, component.query), effectiveQuery);
    component.rows = body.aggregated
      ? rows
      : historyDataSeries.buildHistoryDataSeries(rows, effectiveQuery);
    component.sourceRows = Number(body.sourceRows) || rows.length;
    component.queryTruncated = Boolean(body.truncated || body.complete === false);
    component.dataLoaded = true;
    component.resultSignature = JSON.stringify([component.query, component.parameters]);
    if (component.isUniverSchema) await component.mountUniverPreview();
    return true;
  } catch (error) {
    if (generation !== component.dataGeneration) return;
    component.rawRows = [];
    component.rows = [];
    component.sourceRows = 0;
    component.queryTruncated = false;
    component.dataLoaded = false;
    component.resultSignature = "";
    component.queryError = runtimeErrorMessage(
      error,
      component.$t("customReport.previewDataQueryFailed")
    );
    if (component.isUniverSchema) component.destroyUniverPreview();
    __message.error(runtimeErrorMessage(error, component.$t("customReport.previewDataLoadFailed")));
    return false;
  } finally {
    if (generation === component.dataGeneration) component.loading = false;
  }
}

export function scheduleRefresh(this: RuntimeContext): void {
  const component: DynamicValue = this;
  this.clearRefreshTimer();
  const runtime: DynamicValue = this.schema.runtime || {};
  if (runtime.autoRefresh) {
    const refreshSeconds: DynamicValue = Math.min(Math.max(Number(runtime.refreshSeconds) || 10, 1), 3600);
    this.refreshTimer = window.setInterval(() => {
      if (!component.showQueryModal && !component.loading) {
        component.loadData();
      }
    }, 1000 * refreshSeconds);
  }
}

export function clearRefreshTimer(this: RuntimeContext): void {
  if (this.refreshTimer) {
    window.clearInterval(this.refreshTimer);
    this.refreshTimer = null;
  }
}

import { computed, nextTick, onMounted, reactive, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useI18nLocale } from "@/composables/useI18nLocale";
import { message } from "@/utils/feedback";
import * as routes from "@/constants/Routes";
import * as excelExportUtils from "@/utils/modules/ExcelExportUtils";
import type {
  LegacyProtocolConfig,
  ProtocolColumnConfig,
  ProtocolFormField,
  ProtocolFormValue,
  ProtocolRecord,
  ProtocolResponseData,
  ProtocolTemplateOption
} from "@/features/protocol/types";

interface FormExpose {
  validateFields?: () => Promise<Record<string, unknown>>;
  clearValidate?: () => void;
  resetFields?: () => void;
}

interface TableColumn extends ProtocolColumnConfig {
  title: string;
  slotName: string;
  scopedSlots?: Record<string, string>;
  slots?: Record<string, string>;
  onFilter?: (value: string, record: ProtocolRecord) => boolean;
  onFilterDropdownVisibleChange?: (visible: boolean) => void;
}

export function useProtocolNodeIdPage(config: LegacyProtocolConfig) {
  const route: DynamicValue = useRoute();
  const router: DynamicValue = useRouter();
  const { t } = useI18nLocale();

  const formRef: DynamicValue = ref<FormExpose | null>(null);
  const form: DynamicValue = reactive<Record<string, ProtocolFormValue>>({});
  const rows: DynamicValue = ref<ProtocolRecord[]>([]);
  const loading: DynamicValue = ref(false);
  const drawerVisible: DynamicValue = ref(false);
  const isEdit: DynamicValue = ref(false);
  const editingKey: DynamicValue = ref<string | undefined>(undefined);
  const alarmStatus: DynamicValue = ref(0);
  const recordStatus: DynamicValue = ref(0);
  const dataRecordType: DynamicValue = ref(0);
  const searchText: DynamicValue = ref("");
  const searchedColumn: DynamicValue = ref("");
  const searchInput: DynamicValue = ref<{ focus?: () => void } | null>(null);
  const templateData: DynamicValue = ref<ProtocolTemplateOption[]>([]);
  const templateKeyword: DynamicValue = ref("");

  const pagination: DynamicValue = { pageSize: 15, showSizeChanger: true };
  const uid: DynamicValue = computed(() => String(route.params.uid ?? ""));
  const localUpgradeUrl: DynamicValue = computed(() => `${routes.LOCALUPGATEDATAMODEL}/${uid.value}`);
  const nodeImportUrl: DynamicValue = computed(() =>
    config.nodeImport ? `${config.nodeImport.routePath}/${uid.value}` : ""
  );

  const tableColumns: DynamicValue = computed<TableColumn[]>(() =>
    config.columns.map((column?: DynamicValue) => {
      const title: DynamicValue = t(column.titleKey);
      const built: TableColumn = {
        ...column,
        title,
        slotName: title,
        slots: column.filterable
          ? { filterDropdown: "filterDropdown", filterIcon: "filterIcon" }
          : undefined
      };
      if (column.filterable) {
        built.onFilter = (value: string, record: ProtocolRecord) =>
          String(record.name ?? "")
            .toLowerCase()
            .includes(String(value).toLowerCase());
        built.onFilterDropdownVisibleChange = (visible: boolean) => {
          if (visible) {
            setTimeout(() => searchInput.value?.focus?.(), 0);
          }
        };
      }
      return built;
    })
  );

  function responseData(response: { data?: unknown }): ProtocolResponseData {
    return (response?.data ?? {}) as ProtocolResponseData;
  }

  function clearForm() {
    Object.keys(form).forEach((key?: DynamicValue) => {
      delete form[key];
    });
  }

  function resetForm() {
    clearForm();
    Object.assign(form, config.formInitialValues);
    formRef.value?.clearValidate?.();
  }

  function onFieldChange(fieldKey: string, field: ProtocolFormField, value: unknown) {
    if (field.onChange === "alarm") {
      alarmStatus.value = parseInt(String(value ?? "0"));
      nextTick(() => {
        form.AlarmLevel = "0";
      });
    } else if (field.onChange === "record") {
      recordStatus.value = parseInt(String(value ?? "0"));
    } else if (field.onChange === "recordType") {
      dataRecordType.value = parseInt(String(value ?? "0"));
    } else if (fieldKey === "NodeIDDataType") {
      // keep reactive model sync; generic handler
    }
  }

  function onTemplateNameChange(value: unknown) {
    const name: DynamicValue = String(value ?? "");
    const matched: DynamicValue =
      templateData.value.find((item?: DynamicValue) => String(item.name) === name) ||
      templateData.value.find((item?: DynamicValue) => name && String(item.name).includes(name));
    if (!matched) return;
    form.Identifier = matched.code;
    form.NodeIDDataType = String(matched.type).toLowerCase() === "float" ? "3" : "1";
    form.dataUnit = matched.unit;
  }

  function onTemplateSourceOptions() {
    const keyword: DynamicValue = templateKeyword.value;
    const source: DynamicValue = keyword
      ? templateData.value.filter((item?: DynamicValue) => String(item.name ?? "").includes(keyword))
      : templateData.value;
    return source;
  }

  function onTemplateSearch(value: string) {
    templateKeyword.value = value;
    visibleTemplateCount.value = 100;
  }

  function onTemplatePopupScroll(event: Event) {
    const target: DynamicValue = event.target as HTMLElement | null;
    if (!target) return;
    const nearBottom: DynamicValue = target.scrollHeight - target.scrollTop < target.clientHeight + 5;
    if (!nearBottom) return;
    const source: DynamicValue = onTemplateSourceOptions();
    if (visibleTemplateCount.value >= source.length) return;
    visibleTemplateCount.value = Math.min(source.length, visibleTemplateCount.value + 100);
  }

  const visibleTemplateCount: DynamicValue = ref(100);

  const templateOptions: DynamicValue = computed(() => onTemplateSourceOptions().slice(0, visibleTemplateCount.value));

  function fieldRules(field: ProtocolFormField) {
    const messageText: DynamicValue = t(field.messageKey || field.labelKey);
    if (field.noSpecialCharacters) {
      return [
        {
          required: true,
          whitespace: true,
          message: messageText,
          validator: (
            _rule: unknown,
            value: string,
            callback: (error?: Error) => void
          ) => {
            if (value !== null && value !== undefined && value !== "") {
              const first: DynamicValue = value.charAt(0);
              const invalid: DynamicValue =
                /[~!@#$%^&*<>|'-]/gi.test(value) ||
                value.indexOf(" ") !== -1 ||
                (!isNaN(parseFloat(first)) && isFinite(Number(first)));
              if (invalid) {
                callback(new Error(t("status.noSpecialCharOrSpace")));
                return;
              }
            }
            callback();
          }
        }
      ];
    }
    return [
      {
        required: Boolean(field.required),
        whitespace: Boolean(field.whitespace),
        message: messageText
      }
    ];
  }

  function fieldLabel(fieldKey: string, field: ProtocolFormField): string {
    if (fieldKey === "dataRecordChargeValue" && dataRecordType.value === 3 && field.chargeRateLabelKey) {
      return t(field.chargeRateLabelKey);
    }
    return t(field.labelKey);
  }

  function isFieldVisible(fieldKey: string): boolean {
    if (fieldKey === "AlarmLevel" || fieldKey === "AlarmMessage" || fieldKey === "AlarmClearMessage") {
      return alarmStatus.value === 1;
    }
    if (fieldKey === "dataRecordType") return recordStatus.value === 1;
    if (fieldKey === "dataRecordChargeValue") {
      return recordStatus.value === 1 && (dataRecordType.value === 0 || dataRecordType.value === 3);
    }
    if (fieldKey === "dataRecordTime") {
      return recordStatus.value === 1 && dataRecordType.value === 1;
    }
    if (fieldKey === "dataRecordExactlyInterval") {
      return recordStatus.value === 1 && dataRecordType.value === 4;
    }
    return true;
  }

  function highlightParts(value: string) {
    const needle: DynamicValue = searchText.value;
    if (!needle) return [{ text: value, match: false }];
    const lowerValue: DynamicValue = value.toLowerCase();
    const lowerNeedle: DynamicValue = needle.toLowerCase();
    const parts: Array<{ text: string; match: boolean }> = [];
    let cursor: DynamicValue = 0;
    while (cursor < value.length) {
      const index: DynamicValue = lowerValue.indexOf(lowerNeedle, cursor);
      if (index === -1) {
        parts.push({ text: value.slice(cursor), match: false });
        break;
      }
      if (index > cursor) parts.push({ text: value.slice(cursor, index), match: false });
      parts.push({ text: value.slice(index, index + needle.length), match: true });
      cursor = index + needle.length;
    }
    return parts.length ? parts : [{ text: value, match: false }];
  }

  function handleSearch(
    selectedKeys: Array<string | number>,
    confirm: () => void,
    dataIndex: string
  ) {
    confirm();
    searchText.value = String(selectedKeys[0] ?? "");
    searchedColumn.value = dataIndex;
  }

  function handleReset(clearFilters?: () => void) {
    clearFilters?.();
    searchText.value = "";
    searchedColumn.value = "";
  }

  function setSearchInput(el: unknown) {
    searchInput.value = (el as { focus?: () => void } | null) ?? null;
  }

  function handleExport() {
    const exportRows: DynamicValue = rows.value.map((record?: DynamicValue) => {
      const mapped: Record<string, unknown> = {};
      for (const header of Object.keys(config.exportFields)) {
        const spec: DynamicValue = config.exportFields[header];
        if (typeof spec === "string") {
          mapped[header] = record[spec];
        } else {
          const raw: DynamicValue = record[spec.field];
          mapped[header] = spec.callback ? spec.callback(raw) : raw;
        }
      }
      return mapped;
    });
    excelExportUtils.cloneExportDescriptor(
      exportRows,
      config.exportFields,
      config.exportName,
      "",
      false
    );
  }

  function beforeUpload() {
    message.loading({
      content: t("dataModel.opcuaModel.ImportNodeIDLoading"),
      duration: 0
    });
  }

  function nodeidImport(file: { file?: { status?: string; response?: Record<string, unknown>; name?: string } }) {
    const status: DynamicValue = file?.file?.status;
    const response: DynamicValue = file?.file?.response;
    loading.value = true;
    if (status === "done") {
      message.destroy();
      if (response && Number(response.Code) === 0) {
        loadList();
        message.success(t("dataModel.opcuaModel.ImportNodeIDSuccess"));
        setTimeout(() => message.destroy(), 1000);
      } else {
        message.error(t("dataModel.opcuaModel.ImportNodeIDFailed"));
        setTimeout(() => message.destroy(), 1000);
      }
    }
    loading.value = false;
  }

  function localUpgradeCharge(file: { file?: { status?: string; response?: Record<string, unknown>; name?: string } }) {
    loading.value = true;
    if (file?.file?.status === "done") {
      const response: DynamicValue = file.file.response;
      message.destroy();
      if (response && Number(response.Code) === 0) {
        message.success(`${file.file.name ?? ""} ${t("dataModel.importSuccess")}`);
        loadList();
      } else if (response && Number(response.Code) === -2) {
        message.error(`${file.file.name ?? ""} ${t("dataModel.FormatError")}`);
      } else {
        message.error(`${file.file.name ?? ""} ${t("SystemUpgrade.UpgradeFileSaveError")}`);
      }
    }
    loading.value = false;
  }

  function openAdd() {
    isEdit.value = false;
    editingKey.value = undefined;
    resetForm();
    alarmStatus.value = 0;
    recordStatus.value = 0;
    dataRecordType.value = parseInt(String(config.formInitialValues.dataRecordType ?? "0"), 10) || 0;
    drawerVisible.value = true;
  }

  function onClose() {
    drawerVisible.value = false;
  }

  function edit(record: ProtocolRecord) {
    isEdit.value = true;
    editingKey.value = record.uuid;
    resetForm();
    const alarm: DynamicValue = parseInt(String(record.alarm ?? 0), 10) || 0;
    const recordFlag: DynamicValue = parseInt(String(record.record ?? 0), 10) || 0;
    const recordType: DynamicValue = parseInt(String(record.RecordType ?? 0), 10) || 0;
    const recordInterval: DynamicValue =
      record.recordInterval === undefined || Number(record.recordInterval) === 0
        ? 1
        : Number(record.recordInterval);
    Object.assign(form, {
      NodeIDName: record.name === undefined ? "" : String(record.name),
      NodeIDDataType: record.type === undefined ? "" : String(record.type),
      NodeIDAccessLevel: record.auth === undefined ? "" : String(record.auth),
      dataUnit: record.unit === undefined ? "" : String(record.unit),
      ConversionExpression:
        record.conversionExpression === undefined ? "" : String(record.conversionExpression),
      NodeIDDec: record.Description === undefined ? "" : String(record.Description),
      dataAlarm: String(alarm),
      dataRecord: String(recordFlag),
      AlarmLevel: record.alarmLevel === undefined ? "0" : String(record.alarmLevel),
      AlarmMessage: record.AlarmMessage === undefined ? "" : String(record.AlarmMessage),
      AlarmClearMessage:
        record.AlarmClearMessage === undefined ? "" : String(record.AlarmClearMessage),
      dataRecordType: String(recordType),
      dataRecordChargeValue:
        record.RecordDataCharge === undefined ? "" : String(record.RecordDataCharge),
      dataRecordTime: String(recordInterval)
    });
    if (config.fields.dataRecordExactlyInterval) {
      form.dataRecordExactlyInterval =
        record.RecordDataTimely === undefined ? "" : String(record.RecordDataTimely);
    }
    config.recordFormFields(record, form);
    alarmStatus.value = alarm;
    recordStatus.value = recordFlag;
    dataRecordType.value = recordType;
    drawerVisible.value = true;
  }

  async function validateForm(): Promise<boolean> {
    if (!formRef.value?.validateFields) return true;
    try {
      await formRef.value.validateFields();
      return true;
    } catch {
      return false;
    }
  }

  function buildBasePayload() {
    const protocolFields: DynamicValue = config.payloadBeforeAuth(form);
    const extraTypeFields: DynamicValue = config.payloadAfterType ? config.payloadAfterType(form) : {};
    return {
      ...protocolFields,
      ...extraTypeFields,
      name: form.NodeIDName,
      auth: form.NodeIDAccessLevel,
      type: form.NodeIDDataType,
      unit: form.dataUnit,
      conversionExpression: form.ConversionExpression,
      alarm: parseInt(String(form.dataAlarm ?? "0"), 10),
      record: parseInt(String(form.dataRecord ?? "0"), 10),
      Description: form.NodeIDDec
    };
  }

  async function addNode() {
    if (!(await validateForm())) return;
    loading.value = true;
    const base: DynamicValue = buildBasePayload();
    const data: Record<string, unknown> = {
      muid: uid.value,
      modeltype: config.modelType,
      ...base,
      alarmLevel: parseInt(String(form.AlarmLevel ?? "0"), 10),
      AlarmMessage: form.AlarmMessage ?? "",
      AlarmClearMessage: form.AlarmClearMessage ?? "",
      RecordType: form.dataRecordType ? parseInt(String(form.dataRecordType), 10) : 0,
      recordInterval: form.dataRecordTime ? parseInt(String(form.dataRecordTime), 10) : 0,
      RecordDataCharge: form.dataRecordChargeValue ? String(form.dataRecordChargeValue) : ""
    };
    if (config.payloadRecordExtra) Object.assign(data, config.payloadRecordExtra(form));
    try {
      const response: DynamicValue = await config.api.add(data);
      const code: DynamicValue = responseData(response).code;
      if (code === 2002) {
        drawerVisible.value = false;
        message.success(t("dataModel.saveSuccess"));
        loadList();
      } else if (code === 2001) {
        message.error(t("dataModel.modbusModel.RegisterExist"));
      } else {
        message.error(t("dataModel.saveFailed"));
      }
    } catch {
      message.error(t("loginPage.serverError"), 3);
    } finally {
      loading.value = false;
    }
  }

  async function saveEdit() {
    if (!(await validateForm())) return;
    loading.value = true;
    const data: Record<string, unknown> = buildBasePayload();
    if (data.alarm === 1) {
      data.alarmLevel = parseInt(String(form.AlarmLevel ?? "0"), 10);
      data.AlarmMessage = form.AlarmMessage ?? "";
      data.AlarmClearMessage = form.AlarmClearMessage ?? "";
    }
    if (data.record === 1) {
      data.recordInterval = parseInt(String(form.dataRecordTime ?? "0"), 10);
      data.RecordType = parseInt(String(form.dataRecordType ?? "0"), 10);
      data.RecordDataCharge = form.dataRecordChargeValue ? String(form.dataRecordChargeValue) : "";
      if (config.payloadRecordExtra) Object.assign(data, config.payloadRecordExtra(form));
    }
    try {
      const response: DynamicValue = await config.api.edit({
        uuid: editingKey.value,
        muid: uid.value,
        data
      });
      if (responseData(response).code === 2002) {
        drawerVisible.value = false;
        message.success(t("dataModel.saveSuccess"));
        loadList();
      } else {
        message.error(t("dataModel.saveFailed"));
      }
    } catch {
      message.error(t("loginPage.serverError"), 3);
    } finally {
      loading.value = false;
    }
  }

  function deleteRecord(uuid: string | undefined, muid: string | undefined) {
    config.api.del({ uuid, muid }).then((response?: DynamicValue) => {
      if (responseData(response).code === 200) {
        message.success(t("dataModel.deleteSuccess"));
        loadList();
      } else {
        message.error(t("dataModel.deleteFailed"));
      }
    });
  }

  function onBlackCLK() {
    router.push(config.backRoute);
  }

  function typeLabel(value: unknown): string {
    return config.typeDisplay[String(value)] ?? String(value ?? "");
  }

  function zoneLabel(value: unknown): string {
    const zone: DynamicValue = config.zoneLabels?.find((item?: DynamicValue) => item.value === String(value));
    return zone ? t(zone.labelKey) : String(value ?? "");
  }

  async function loadList() {
    loading.value = true;
    drawerVisible.value = false;
    rows.value = [];
    try {
      const response: DynamicValue = await config.api.list({ muid: uid.value });
      const data: DynamicValue = responseData(response);
      if (data.code === 0) {
        rows.value = Array.isArray(data.list) ? data.list : [];
      }
    } catch {
      message.error(t("loginPage.serverError"), 3);
    } finally {
      loading.value = false;
    }
  }

  async function loadTemplates() {
    if (!config.templateSelect) return;
    try {
      const response: DynamicValue = await config.templateSelect.load();
      const data: DynamicValue = responseData(response);
      if (data.code === 0 && Array.isArray(data.list)) {
        templateData.value = data.list as unknown as ProtocolTemplateOption[];
      }
    } catch {
      message.error(t("loginPage.serverError"), 3);
    }
  }

  onMounted(() => {
    loadList();
    loadTemplates();
  });

  return {
    formRef,
    form,
    rows,
    loading,
    drawerVisible,
    isEdit,
    alarmStatus,
    recordStatus,
    dataRecordType,
    searchText,
    searchedColumn,
    pagination,
    tableColumns,
    templateOptions,
    uid,
    localUpgradeUrl,
    nodeImportUrl,
    fields: config.fields,
    config,
    fieldRules,
    fieldLabel,
    isFieldVisible,
    highlightParts,
    handleSearch,
    handleReset,
    handleExport,
    beforeUpload,
    nodeidImport,
    localUpgradeCharge,
    openAdd,
    onClose,
    edit,
    addNode,
    saveEdit,
    deleteRecord,
    onBlackCLK,
    typeLabel,
    zoneLabel,
    onFieldChange,
    onTemplateNameChange,
    onTemplateSearch,
    onTemplatePopupScroll,
    setSearchInput
  };
}

import { computed, reactive, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useI18nLocale } from "@/composables/useI18nLocale";
import { message } from "@/utils/feedback";
import * as finsApi from "@/api/services/FinsApi";
import * as excelExportUtils from "@/utils/modules/ExcelExportUtils";
import { isSuccessCode } from "@/utils/response";

export interface FinsPointRecord {
  uuid?: string;
  muid?: string;
  name?: string;
  area?: string;
  emBank?: number | string;
  address?: number | string;
  bit?: number | string;
  wordCount?: number | string;
  wordOrder?: string;
  bytePosition?: string;
  type?: string;
  auth?: string;
  stringMaxLength?: number | string;
  isHaveUnsigned?: number | string;
  unit?: string;
  conversionExpression?: string;
  alarm?: number | string;
  alarmLevel?: number | string;
  AlarmMessage?: string;
  AlarmClearMessage?: string;
  record?: number | string;
  RecordType?: number | string;
  recordInterval?: number | string;
  RecordDataCharge?: string;
  Description?: string;
  modeltype?: number;
}

export interface FinsFormState {
  uuid?: string;
  name: string;
  area: string;
  emBank: number;
  address: number;
  bit: number;
  wordCount: number;
  wordOrder: string;
  bytePosition: string;
  type: string;
  auth: string;
  stringMaxLength: number;
  isHaveUnsigned: number;
  unit: string;
  conversionExpression: string;
  alarmLevel: number;
  AlarmMessage: string;
  AlarmClearMessage: string;
  RecordType: number;
  recordInterval: number;
  RecordDataCharge: string;
  Description: string;
}

export type FinsFieldErrors = Record<string, string | undefined>;

export interface FinsPointPayload {
  muid: string;
  name: string;
  area: string;
  emBank: number;
  address: number;
  bit: number;
  wordCount: number;
  wordOrder: string;
  bytePosition: string;
  type: string;
  auth: string;
  stringMaxLength: number;
  isHaveUnsigned: number;
  unit: string;
  conversionExpression: string;
  alarm: number;
  alarmLevel: number;
  AlarmMessage: string;
  AlarmClearMessage: string;
  record: number;
  RecordType: number;
  recordInterval: number;
  RecordDataCharge: string;
  Description: string;
}

interface FinsUploadFile {
  name?: string;
  size?: number;
}

interface FinsUploadOptions {
  file: FinsUploadFile;
  onProgress?: (event: { percent: number }, file: unknown) => void;
  onSuccess?: (body: unknown, file: unknown) => void;
  onError?: (error: Error) => void;
}

const defaultForm: FinsFormState = {
  name: "",
  area: "DM",
  emBank: 0,
  address: 0,
  bit: 0,
  wordCount: 1,
  wordOrder: "low",
  bytePosition: "low",
  type: "3",
  auth: "ReadOnly",
  stringMaxLength: 0,
  isHaveUnsigned: 0,
  unit: "",
  conversionExpression: "",
  alarmLevel: 0,
  AlarmMessage: "",
  AlarmClearMessage: "",
  RecordType: 0,
  recordInterval: 0,
  RecordDataCharge: "",
  Description: ""
};

const nameRecord: Record<string, string> = {
  Name: "name",
  "Memory Area": "area",
  "EM Bank": "emBank",
  Address: "address",
  Bit: "bit",
  "Buffer Words": "wordCount",
  "Word Order": "wordOrder",
  "Byte Position": "bytePosition",
  "Data Type": "type",
  Access: "auth",
  "Maximum Characters": "stringMaxLength",
  "BYTE Unsigned (0/1)": "isHaveUnsigned",
  Unit: "unit",
  Conversion: "conversionExpression",
  "Alarm (0/1)": "alarm",
  "Alarm Level (0-4)": "alarmLevel",
  "Alarm Message": "AlarmMessage",
  "Alarm Clear Message": "AlarmClearMessage",
  "History (0/1)": "record",
  "Record Mode (0-3)": "RecordType",
  "Record Interval (seconds)": "recordInterval",
  "Trigger Value": "RecordDataCharge",
  Description: "Description",
  "Model Type (Do Not Modify)": "modeltype",
  "Data ID (Do Not Modify, Leave Empty to Add)": "uuid"
};

const areas: DynamicValue = ["CIO", "DM", "WR", "HR", "AR", "EM"];
const emBanks: DynamicValue = Array.from({ length: 25 }, (_item?: DynamicValue, index?: DynamicValue) => ({
  value: index,
  label: `E${index.toString(16).toUpperCase()}`
}));
const stringTypes: DynamicValue = ["16", "17"];
const maxStoredStringLength: DynamicValue = 250;
const byteTypes: DynamicValue = ["1", "2", "5", "22"];
const multiWordTypes: DynamicValue = ["4", "7", "8", "9", "10", "18", "20", "21"];
const numericTypes: DynamicValue = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "18", "19", "20", "21"];
const types: Record<string, string> = {
  "0": "BOOL",
  "1": "BYTE",
  "2": "SINT",
  "3": "INT",
  "4": "DINT",
  "5": "USINT",
  "6": "UINT",
  "7": "UDINT",
  "8": "LINT",
  "9": "REAL",
  "10": "LREAL",
  "16": "WSTRING",
  "17": "STRING",
  "18": "ULINT",
  "19": "WORD",
  "20": "DWORD",
  "21": "LWORD",
  "22": "CHAR",
  "23": "WCHAR"
};

function integerOrDefault(value: unknown, fallback: number): number {
  if (value === null || value === undefined) return fallback;
  if (typeof value === "string" && value.trim() === "") return fallback;
  const numeric: DynamicValue = Number(value);
  return Number.isInteger(numeric) ? numeric : fallback;
}

function requiredNumber(value: unknown): number {
  if (value === null || value === undefined) return NaN;
  if (typeof value === "string" && value.trim() === "") return NaN;
  return Number(value);
}

function charLength(value: unknown): number {
  return Array.from(String(value ?? "")).length;
}

function responseData(response: { data?: unknown } | undefined): Record<string, unknown> {
  return ((response?.data ?? {}) as Record<string, unknown>) || {};
}

export function useFinsModelDataPage() {
  const route: DynamicValue = useRoute();
  const router: DynamicValue = useRouter();
  const { t } = useI18nLocale();

  const form: DynamicValue = reactive<FinsFormState>({ ...defaultForm });
  const tableRows: DynamicValue = ref<FinsPointRecord[]>([]);
  const loading: DynamicValue = ref(false);
  const importing: DynamicValue = ref(false);
  const submitting: DynamicValue = ref(false);
  const visible: DynamicValue = ref(false);
  const editing: DynamicValue = ref(false);
  const recordStatus: DynamicValue = ref(0);
  const alarmStatus: DynamicValue = ref(0);
  const errors: DynamicValue = ref<FinsFieldErrors>({});
  const pagination: DynamicValue = { pageSize: 15, showSizeChanger: true };

  const columns: DynamicValue = computed(() => [
    { title: t("fins.name"), dataIndex: "name", key: "name" },
    { title: t("fins.address"), key: "address" },
    { title: t("fins.dataType"), dataIndex: "type", key: "type" },
    { title: t("fins.auth"), dataIndex: "auth", key: "auth" },
    { title: t("fins.action"), key: "action", width: 130 }
  ]);

  const uid: DynamicValue = computed(() => String(route.params.uid ?? ""));

  function authName(value: unknown): string {
    const key: DynamicValue = ({
      ReadOnly: "fins.readOnly",
      ReadWrite: "fins.readWrite",
      WriteOnly: "fins.writeOnly"
    } as Record<string, string>)[String(value)];
    return t(key || String(value ?? ""));
  }

  function formatAddress(record: FinsPointRecord): string {
    const bank: DynamicValue = Number(record.emBank) || 0;
    const prefix: DynamicValue = record.area === "EM" ? `E${bank.toString(16).toUpperCase()}` : String(record.area ?? "");
    const bitSuffix: DynamicValue = String(record.type) === "0" ? `.${record.bit || 0}` : "";
    return `${prefix}:${record.address ?? ""}${bitSuffix}`;
  }

  function pointWordCount(record: { type: string; wordCount: number; stringMaxLength: number }): number {
    const fixed: Record<string, number> = {
      "4": 2,
      "7": 2,
      "9": 2,
      "20": 2,
      "8": 4,
      "10": 4,
      "18": 4,
      "21": 4
    };
    if (fixed[record.type]) return fixed[record.type];
    if (record.type === "16") return Math.max(record.wordCount, record.stringMaxLength);
    if (record.type === "17") return Math.max(record.wordCount, Math.ceil(record.stringMaxLength / 2));
    return 1;
  }

  async function load() {
    loading.value = true;
    try {
      const response: DynamicValue = await finsApi.getFinsDataList({ muid: uid.value });
      const data: DynamicValue = responseData(response);
      if (isSuccessCode(data.code) && Array.isArray(data.list)) {
        tableRows.value = data.list as FinsPointRecord[];
      } else {
        tableRows.value = [];
        message.error(String(data.msg || t("fins.loadFailed")));
      }
    } catch {
      tableRows.value = [];
      message.error(t("fins.loadFailed"));
    } finally {
      loading.value = false;
    }
  }

  function exportPoints() {
    if (!tableRows.value.length) {
      message.warning(t("fins.exportEmpty"));
      return;
    }
    const mapped: DynamicValue = tableRows.value.map((row?: DynamicValue) => {
      const record: Record<string, unknown> = {};
      Object.keys(nameRecord).forEach((header?: DynamicValue) => {
        const field: DynamicValue = nameRecord[header];
        record[header] =
          field === "type"
            ? types[String(row.type)] || row.type
            : (row as unknown as Record<string, unknown>)[field];
      });
      record["Model Type (Do Not Modify)"] = 25;
      return record;
    });
    excelExportUtils.cloneExportDescriptor(mapped, nameRecord, "Omron-FINS-Points", "", false);
  }

  function importPoints(options: FinsUploadOptions) {
    const file: DynamicValue = options.file;
    if (!file || !/\.xlsx$/i.test(file.name || "") || !file.size || file.size > 10485760) {
      const error: DynamicValue = new Error(t("fins.invalidImportFile"));
      message.error(error.message);
      options.onError?.(error);
      return;
    }
    const formData: DynamicValue = new FormData();
    formData.append("file", file as unknown as Blob);
    importing.value = true;
    finsApi
      .importFinsData(uid.value, formData, {
        onUploadProgress: (progress: { loaded: number; total?: number }) => {
          if (options.onProgress && progress.total) {
            options.onProgress(
              { percent: Math.round((100 * progress.loaded) / progress.total) },
              file
            );
          }
        }
      })
      .then((response: { data?: Record<string, unknown> }) => {
        const data: DynamicValue = response?.data || {};
        if (isSuccessCode(data.code)) {
          options.onSuccess?.(data, file);
          message.success(t("fins.importSuccess", { count: data.count || 0 }));
          load();
        } else {
          const error: DynamicValue = new Error(String(data.msg || t("fins.importFailed")));
          message.error(error.message);
          options.onError?.(error);
        }
      })
      .catch((error: Error) => {
        message.error(error?.message || t("fins.importFailed"));
        options.onError?.(error);
      })
      .finally(() => {
        importing.value = false;
      });
  }

  function open(record?: FinsPointRecord | null) {
    editing.value = Boolean(record);
    errors.value = {};
    recordStatus.value = record && Number(record.record) === 1 ? 1 : 0;
    alarmStatus.value = record && Number(record.alarm) === 1 ? 1 : 0;
    const source: DynamicValue = record || {};
    Object.assign(form, {
      ...defaultForm,
      uuid: source.uuid,
      name: String(source.name || ""),
      area: String(source.area || defaultForm.area),
      emBank: integerOrDefault(source.emBank, defaultForm.emBank),
      address: integerOrDefault(source.address, defaultForm.address),
      bit: integerOrDefault(source.bit, defaultForm.bit),
      wordCount: integerOrDefault(source.wordCount, defaultForm.wordCount),
      wordOrder: String(source.wordOrder || defaultForm.wordOrder),
      bytePosition: String(source.bytePosition || defaultForm.bytePosition),
      type: String(source.type || defaultForm.type),
      auth: String(source.auth || defaultForm.auth),
      stringMaxLength: integerOrDefault(source.stringMaxLength, defaultForm.stringMaxLength),
      isHaveUnsigned: integerOrDefault(source.isHaveUnsigned, defaultForm.isHaveUnsigned),
      unit: String(source.unit || ""),
      conversionExpression: String(source.conversionExpression || ""),
      alarmLevel: integerOrDefault(source.alarmLevel, defaultForm.alarmLevel),
      AlarmMessage: String(source.AlarmMessage || ""),
      AlarmClearMessage: String(source.AlarmClearMessage || ""),
      RecordType: integerOrDefault(source.RecordType, defaultForm.RecordType),
      recordInterval: integerOrDefault(source.recordInterval, defaultForm.recordInterval),
      RecordDataCharge: String(source.RecordDataCharge || ""),
      Description: String(source.Description || "")
    });
    visible.value = true;
  }

  function openNew() {
    open();
  }

  function openEdit(record: FinsPointRecord) {
    open(record);
  }

  function changeDataType(type: unknown) {
    const typeKey: DynamicValue = String(type);
    if (numericTypes.includes(typeKey)) {
      form.conversionExpression = "";
      delete errors.value.conversionExpression;
    }
    if (stringTypes.includes(typeKey)) {
      let length: DynamicValue = Number(form.stringMaxLength);
      if (!Number.isInteger(length) || length < 1 || length > 250) length = 16;
      const minWords: DynamicValue = typeKey === "16" ? length : Math.ceil(length / 2);
      let words: DynamicValue = Number(form.wordCount);
      if (!Number.isInteger(words) || words < minWords || words > 65535) words = minWords;
      form.stringMaxLength = length;
      form.wordCount = words;
      delete errors.value.stringMaxLength;
      delete errors.value.wordCount;
    }
  }

  function close() {
    if (submitting.value) return;
    visible.value = false;
  }

  function validatePoint(payload: FinsPointPayload): boolean {
    const next: FinsFieldErrors = {};
    const invalid: DynamicValue = t("fins.invalidPoint");
    if (!payload.name) {
      next.name = t("fins.required");
    } else if (charLength(payload.name) > 250) {
      next.name = invalid;
    }
    if (charLength(payload.unit) > 250) next.unit = invalid;
    if (charLength(payload.conversionExpression) > 250) next.conversionExpression = invalid;
    if (charLength(payload.AlarmMessage) > 250) next.AlarmMessage = invalid;
    if (charLength(payload.AlarmClearMessage) > 250) next.AlarmClearMessage = invalid;
    if (charLength(payload.RecordDataCharge) > 250) next.RecordDataCharge = invalid;
    if (charLength(payload.Description) > 250) next.Description = invalid;
    if (!areas.includes(payload.area)) next.area = invalid;
    if (!Number.isInteger(payload.address) || payload.address < 0 || payload.address > 65535) {
      next.address = invalid;
    }
    if (
      payload.area === "EM" &&
      (!Number.isInteger(payload.emBank) || payload.emBank < 0 || payload.emBank > 24)
    ) {
      next.emBank = invalid;
    }
    if (
      payload.type === "0" &&
      (!Number.isInteger(payload.bit) || payload.bit < 0 || payload.bit > 15)
    ) {
      next.bit = invalid;
    }
    if (!Object.prototype.hasOwnProperty.call(types, payload.type)) next.type = invalid;
    if (!["ReadOnly", "ReadWrite", "WriteOnly"].includes(payload.auth)) next.auth = invalid;
    if (
      multiWordTypes.includes(payload.type) &&
      !["low", "high"].includes(payload.wordOrder)
    ) {
      next.wordOrder = invalid;
    }
    if (
      byteTypes.includes(payload.type) &&
      !["low", "high"].includes(payload.bytePosition)
    ) {
      next.bytePosition = invalid;
    }
    if (payload.type === "1" && ![0, 1].includes(payload.isHaveUnsigned)) {
      next.isHaveUnsigned = invalid;
    }
    if (stringTypes.includes(payload.type)) {
      if (!Number.isInteger(payload.wordCount) || payload.wordCount < 1 || payload.wordCount > 65535) {
        next.wordCount = invalid;
      }
      if (
        !Number.isInteger(payload.stringMaxLength) ||
        payload.stringMaxLength < 1 ||
        payload.stringMaxLength > 250
      ) {
        next.stringMaxLength = invalid;
      }
    }
    if (payload.conversionExpression) {
      const match: DynamicValue = payload.conversionExpression.match(
        /^([+*/-])\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?)$/i
      );
      const coefficient: DynamicValue = match ? Number(match[2]) : NaN;
      if (
        !numericTypes.includes(payload.type) ||
        !match ||
        !Number.isFinite(coefficient) ||
        (match[1] === "/" && coefficient === 0) ||
        (match[1] === "*" && coefficient === 0 && payload.auth !== "ReadOnly")
      ) {
        next.conversionExpression = t("fins.invalidConversion");
      }
    }
    if (alarmStatus.value) {
      if (!Number.isInteger(payload.alarmLevel) || payload.alarmLevel < 0 || payload.alarmLevel > 4) {
        next.alarmLevel = invalid;
      }
      if (!String(payload.AlarmMessage || "").trim()) next.AlarmMessage = t("fins.required");
    }
    if (recordStatus.value) {
      if (!Number.isInteger(payload.RecordType) || payload.RecordType < 0 || payload.RecordType > 3) {
        next.RecordType = invalid;
      }
      if (
        !Number.isInteger(payload.recordInterval) ||
        payload.recordInterval < 0 ||
        (payload.RecordType === 1 && payload.recordInterval < 1)
      ) {
        next.recordInterval = invalid;
      }
      if ([0, 3].includes(payload.RecordType)) {
        const trigger: DynamicValue = Number(payload.RecordDataCharge);
        if (
          String(payload.RecordDataCharge).trim() === "" ||
          !Number.isFinite(trigger) ||
          trigger < 0
        ) {
          next.RecordDataCharge = invalid;
        }
      }
    }
    const words: DynamicValue = pointWordCount(payload);
    if (
      Number.isInteger(payload.address) &&
      (words < 1 || words > 65535 || payload.address + words > 65536)
    ) {
      next.address = invalid;
    }
    errors.value = next;
    return Object.keys(next).length === 0;
  }

  function buildPayload(): FinsPointPayload {
    const recordType: DynamicValue = recordStatus.value ? requiredNumber(form.RecordType) : 0;
    return {
      name: String(form.name || "").trim(),
      muid: uid.value,
      area: form.area,
      emBank: form.area === "EM" ? requiredNumber(form.emBank) : 0,
      address: requiredNumber(form.address),
      bit: form.type === "0" ? requiredNumber(form.bit) : 0,
      wordCount: stringTypes.includes(form.type) ? requiredNumber(form.wordCount) : 1,
      wordOrder: multiWordTypes.includes(form.type) ? form.wordOrder : "low",
      bytePosition: byteTypes.includes(form.type) ? form.bytePosition : "low",
      type: form.type,
      auth: form.auth,
      stringMaxLength: stringTypes.includes(form.type) ? requiredNumber(form.stringMaxLength) : 0,
      isHaveUnsigned: form.type === "1" ? requiredNumber(form.isHaveUnsigned) : 0,
      unit: String(form.unit || "").trim(),
      conversionExpression: numericTypes.includes(form.type)
        ? String(form.conversionExpression || "").trim()
        : "",
      alarm: alarmStatus.value ? 1 : 0,
      alarmLevel: alarmStatus.value ? requiredNumber(form.alarmLevel) : 0,
      AlarmMessage: alarmStatus.value ? String(form.AlarmMessage || "") : "",
      AlarmClearMessage: alarmStatus.value ? String(form.AlarmClearMessage || "") : "",
      record: recordStatus.value ? 1 : 0,
      RecordType: recordType,
      recordInterval:
        recordStatus.value && recordType === 1 ? requiredNumber(form.recordInterval) : 0,
      RecordDataCharge:
        recordStatus.value && [0, 3].includes(recordType) ? String(form.RecordDataCharge || "") : "",
      Description: String(form.Description || "")
    };
  }

  async function save() {
    if (submitting.value) return;
    const payload: DynamicValue = buildPayload();
    if (!validatePoint(payload)) {
      message.error(t("fins.invalidPoint"));
      return;
    }
    submitting.value = true;
    try {
      const response: DynamicValue = editing.value
        ? await finsApi.editFinsData({
            muid: uid.value,
            uuid: form.uuid,
            data: payload
          })
        : await finsApi.addFinsData(payload);
      const data: DynamicValue = responseData(response);
      const expected: DynamicValue = editing.value ? 200 : 2002;
      if (data.code === expected) {
        visible.value = false;
        message.success(t("fins.saveSuccess"));
        await load();
      } else {
        message.error(String(data.msg || t("fins.saveFailed")));
      }
    } catch {
      message.error(t("fins.saveFailed"));
    } finally {
      submitting.value = false;
    }
  }

  async function remove(uuid: string | undefined) {
    try {
      const response: DynamicValue = await finsApi.delFinsData({ uuid });
      const data: DynamicValue = responseData(response);
      if (isSuccessCode(data.code)) {
        message.success(t("fins.deleteSuccess"));
        await load();
      } else {
        message.error(String(data.msg || t("fins.deleteFailed")));
      }
    } catch {
      message.error(t("fins.deleteFailed"));
    }
  }

  function back() {
    router.push("/DeviceModel/FinsModel");
  }

  function alarmCharge(value: unknown) {
    alarmStatus.value = Number(value) === 1 ? 1 : 0;
    if (alarmStatus.value) form.alarmLevel = 0;
    delete errors.value.alarmLevel;
    delete errors.value.AlarmMessage;
  }

  function recordCharge(value: unknown) {
    recordStatus.value = Number(value) === 1 ? 1 : 0;
    delete errors.value.RecordType;
    delete errors.value.recordInterval;
    delete errors.value.RecordDataCharge;
  }

  load();

  return {
    form,
    tableRows,
    loading,
    importing,
    submitting,
    visible,
    editing,
    recordStatus,
    alarmStatus,
    errors,
    pagination,
    columns,
    areas,
    emBanks,
    stringTypes,
    maxStoredStringLength,
    byteTypes,
    multiWordTypes,
    numericTypes,
    types,
    authName,
    formatAddress,
    pointWordCount,
    requiredNumber,
    validatePoint,
    buildPayload,
    load,
    exportPoints,
    importPoints,
    open,
    openNew,
    openEdit,
    changeDataType,
    close,
    save,
    remove,
    back,
    alarmCharge,
    recordCharge
  };
}

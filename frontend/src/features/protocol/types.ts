export type ProtocolFormValue = string | number | undefined;

export interface ProtocolFieldOption {
  value: string;
  labelKey?: string;
  label?: string;
}

export interface ProtocolFormField {
  labelKey: string;
  kind: "input" | "select" | "number" | "textarea" | "templateSelect";
  required?: boolean;
  whitespace?: boolean;
  messageKey?: string;
  noSpecialCharacters?: boolean;
  tooltipKey?: string;
  options?: ProtocolFieldOption[];
  onChange?: "alarm" | "record" | "recordType";
  chargeRateLabelKey?: string;
  fullWidth?: boolean;
  min?: number;
}

export interface ProtocolColumnConfig {
  key: string;
  titleKey: string;
  width: string;
  dataIndex?: string;
  align?: "left" | "center";
  render?: "name" | "type" | "auth" | "zone" | "action";
  filterable?: boolean;
}

export interface ProtocolZoneLabel {
  value: string;
  labelKey: string;
}

export interface ProtocolExportFieldMap {
  [header: string]: string | { field: string; callback?: (value: unknown) => string | undefined };
}

export interface ProtocolTemplateOption {
  name: string;
  code: string;
  type: string;
  unit: string;
}

export interface ProtocolResponseData {
  code?: number;
  list?: ProtocolRecord[];
  [key: string]: unknown;
}

export type ProtocolRecord = Record<string, unknown> & {
  uuid?: string;
  muid?: string;
  name?: string;
};

export interface ProtocolApiResponse {
  data?: unknown;
}

export interface ProtocolCrudApi {
  list(payload: Record<string, unknown>): Promise<ProtocolApiResponse>;
  add(payload: Record<string, unknown>): Promise<ProtocolApiResponse>;
  edit(payload: Record<string, unknown>): Promise<ProtocolApiResponse>;
  del(payload: Record<string, unknown>): Promise<ProtocolApiResponse>;
}

export interface LegacyProtocolConfig {
  kind: "legacy";
  key: string;
  api: ProtocolCrudApi;
  modelType: number;
  backRoute: string;
  backAtEnd: boolean;
  backButtonType: "default" | "link";
  toolbarAddKey: string;
  drawerAddTitleKey: string;
  drawerEditTitleKey: string;
  nodeImport?: {
    buttonKey: string;
    routePath: string;
  };
  importTool?: {
    href: string;
    labelKey: string;
  };
  exportName: string;
  exportMode: "clone" | "raw";
  exportFields: ProtocolExportFieldMap;
  typeDisplay: Record<string, string>;
  zoneLabels?: ProtocolZoneLabel[];
  columns: ProtocolColumnConfig[];
  layout: "split" | "inline";
  inlineRecordPosition?: "before-alarm" | "after-alarm";
  recordSelectInMainRow?: boolean;
  conditionalRecordInterval: boolean;
  recordTypeOptions: ProtocolFieldOption[];
  fields: Record<string, ProtocolFormField>;
  formRows: string[][];
  formInitialValues: Record<string, ProtocolFormValue>;
  payloadBeforeAuth: (form: Record<string, ProtocolFormValue>) => Record<string, unknown>;
  payloadAfterType?: (form: Record<string, ProtocolFormValue>) => Record<string, unknown>;
  payloadRecordExtra?: (form: Record<string, ProtocolFormValue>) => Record<string, unknown>;
  recordFormFields: (record: ProtocolRecord, form: Record<string, ProtocolFormValue>) => void;
  templateSelect?: {
    load: () => Promise<ProtocolApiResponse>;
  };
}

export interface FinsProtocolConfig {
  kind: "fins";
  key: string;
}

export type ProtocolPageConfig = LegacyProtocolConfig | FinsProtocolConfig;

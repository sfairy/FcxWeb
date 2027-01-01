import type {
  LegacyProtocolConfig,
  ProtocolColumnConfig,
  ProtocolExportFieldMap,
  ProtocolFieldOption,
  ProtocolFormField
} from "@/features/protocol/types";

export const fullTypeMap: Record<string, string> = {
  "1": "Boolean",
  "2": "SByte",
  "3": "Byte",
  "4": "Int16",
  "5": "UInt16",
  "6": "Int32",
  "7": "UInt32",
  "8": "Int64",
  "9": "UInt64",
  "10": "Float",
  "11": "Double",
  "12": "String"
};

export const accessLevelOptions: ProtocolFieldOption[] = [
  { value: "ReadOnly" },
  { value: "ReadWrite" },
  { value: "WriteOnly" }
];

export const alarmLevelOptions: ProtocolFieldOption[] = [
  { value: "0", labelKey: "dataModel.alarm.Tips" },
  { value: "1", labelKey: "dataModel.alarm.Minor" },
  { value: "2", labelKey: "dataModel.alarm.Importance" },
  { value: "3", labelKey: "dataModel.alarm.Urgency" },
  { value: "4", labelKey: "dataModel.alarm.Deadly" }
];

export const standardRecordTypeOptions: ProtocolFieldOption[] = [
  { value: "1", labelKey: "dataModel.dataRecordTimely" },
  { value: "0", labelKey: "dataModel.dataRecordCharge" },
  { value: "2", labelKey: "dataModel.dataRecordNow" },
  { value: "3", labelKey: "dataModel.dataRecordChangeRate" }
];

export const exactRecordTypeOptions: ProtocolFieldOption[] = [
  ...standardRecordTypeOptions,
  { value: "4", labelKey: "dataModel.dataRecordExactly" }
];

export const exactIntervalOptions: ProtocolFieldOption[] = [
  { value: "1", labelKey: "dataModel.dataRecordExactly5" },
  { value: "2", labelKey: "dataModel.dataRecordExactly10" },
  { value: "3", labelKey: "dataModel.dataRecordExactly15" },
  { value: "4", labelKey: "dataModel.dataRecordExactly30" },
  { value: "5", labelKey: "dataModel.dataRecordExactly60" }
];

export function createTypeOptions(map: Record<string, string>): ProtocolFieldOption[] {
  return Object.entries(map).map(([value, label]: DynamicValue) => ({ value, label }));
}

export function createNameField(kind: "input" | "templateSelect" = "input"): ProtocolFormField {
  return {
    labelKey: "dataModel.opcuaModel.NodeIDName",
    kind,
    required: true,
    whitespace: true,
    messageKey: "device.deviceNameVal",
    noSpecialCharacters: true
  };
}

export function createTypeField(options: ProtocolFieldOption[]): ProtocolFormField {
  return {
    labelKey: "dataModel.opcuaModel.NodeIDDataType",
    kind: "select",
    required: true,
    whitespace: true,
    messageKey: "dataModel.opcuaModel.NodeIDDataType",
    options
  };
}

export const accessLevelField: ProtocolFormField = {
  labelKey: "dataModel.opcuaModel.NodeIDAccessLevel",
  kind: "select",
  required: true,
  whitespace: true,
  messageKey: "dataModel.opcuaModel.NodeIDAccessLevel",
  options: accessLevelOptions
};

export const conversionField: ProtocolFormField = {
  labelKey: "dataModel.modbusModel.ConversionExpression",
  kind: "input",
  required: false,
  messageKey: "dataModel.modbusModel.ConversionExpression",
  tooltipKey: "dataModel.modbusModel.ConversionExpressionTips"
};

export const unitField: ProtocolFormField = {
  labelKey: "dataModel.editData.dataUnit",
  kind: "input",
  required: false,
  messageKey: "dataModel.editData.dataUnit"
};

export const alarmField: ProtocolFormField = {
  labelKey: "dataModel.editData.dataAlarm",
  kind: "select",
  required: true,
  messageKey: "dataModel.editData.dataAlarm",
  tooltipKey: "dataModel.editData.dataAlarmTips",
  onChange: "alarm",
  options: [
    { value: "1", labelKey: "dataModel.editData.dataAlarmYes" },
    { value: "0", labelKey: "dataModel.editData.dataAlarmNo" }
  ]
};

export const recordField: ProtocolFormField = {
  labelKey: "dataModel.editData.dataRecord",
  kind: "select",
  required: true,
  messageKey: "dataModel.editData.dataRecord",
  onChange: "record",
  options: [
    { value: "1", labelKey: "dataModel.editData.dataAlarmYes" },
    { value: "0", labelKey: "dataModel.editData.dataAlarmNo" }
  ]
};

export const alarmLevelField: ProtocolFormField = {
  labelKey: "dataModel.AlarmLevel",
  kind: "select",
  required: true,
  messageKey: "dataModel.AlarmLevel",
  options: alarmLevelOptions
};

export const alarmMessageField: ProtocolFormField = {
  labelKey: "dataModel.editData.AlarmMessage",
  kind: "input",
  required: true,
  messageKey: "dataModel.editData.AlarmMessage"
};

export const alarmClearMessageField: ProtocolFormField = {
  labelKey: "dataModel.editData.AlarmClearMessage",
  kind: "input",
  required: false,
  messageKey: "dataModel.editData.AlarmClearMessage"
};

export function createRecordTypeField(options: ProtocolFieldOption[]): ProtocolFormField {
  return {
    labelKey: "dataModel.dataRecordType",
    kind: "select",
    required: true,
    messageKey: "dataModel.dataRecordType",
    onChange: "recordType",
    options
  };
}

export const recordChargeField: ProtocolFormField = {
  labelKey: "dataModel.dataRecordChargeValue",
  chargeRateLabelKey: "dataModel.dataRecordChangeRateValue",
  kind: "input",
  required: true,
  messageKey: "dataModel.dataRecordChargeValue",
  fullWidth: true,
  min: 1
};

export const recordTimeField: ProtocolFormField = {
  labelKey: "dataModel.editData.dataRecordTime",
  kind: "number",
  required: true,
  messageKey: "dataModel.editData.dataRecordTime",
  fullWidth: true,
  min: 1
};

export const exactIntervalField: ProtocolFormField = {
  labelKey: "dataModel.dataRecordExactlyInterval",
  kind: "select",
  required: true,
  messageKey: "dataModel.dataRecordExactlyInterval",
  options: exactIntervalOptions
};

export const descriptionField: ProtocolFormField = {
  labelKey: "dataModel.opcuaModel.NodeIDDec",
  kind: "textarea",
  required: false,
  whitespace: true,
  messageKey: "dataModel.opcuaModel.NodeIDDec"
};

export function nameColumn(width: DynamicValue = "15%", filterable: DynamicValue = false): ProtocolColumnConfig {
  return {
    key: "name",
    dataIndex: "name",
    titleKey: "dataModel.opcuaModel.NodeIDName",
    width,
    render: "name",
    filterable
  };
}

export function typeColumn(width: DynamicValue = "15%"): ProtocolColumnConfig {
  return {
    key: "type",
    dataIndex: "type",
    titleKey: "dataModel.opcuaModel.NodeIDDataType",
    width,
    align: "center",
    render: "type"
  };
}

export function authColumn(width: DynamicValue = "15%"): ProtocolColumnConfig {
  return {
    key: "auth",
    dataIndex: "auth",
    titleKey: "dataModel.opcuaModel.NodeIDAccessLevel",
    width,
    align: "center",
    render: "auth"
  };
}

export function actionColumn(width: DynamicValue = "15%"): ProtocolColumnConfig {
  return {
    key: "action",
    titleKey: "dataModel.modelTableOpt",
    width,
    render: "action"
  };
}

function mapValue(map: Record<string, string>, value: unknown): string | undefined {
  return map[String(value)];
}

export function buildLegacyExportFields(options: {
  protocolFields: Array<[string, string | { field: string; callback?: (value: unknown) => string | undefined }]>;
  typeMap: Record<string, string>;
  includeFloatAccuracy: boolean;
}): ProtocolExportFieldMap {
  const fields: ProtocolExportFieldMap = {
    "数据名称": "name"
  };
  for (const [header, spec] of options.protocolFields) {
    fields[header] = spec;
  }
  fields["权限(ReadOnly,ReadWrite)"] = "auth";
  fields["类型"] = {
    field: "type",
    callback: (value?: DynamicValue) => mapValue(options.typeMap, value)
  };
  fields["单位"] = "unit";
  fields["转换关系"] = "conversionExpression";
  fields["是否告警(是,否)"] = {
    field: "alarm",
    callback: (value?: DynamicValue) => mapValue({ "0": "否", "1": "是" }, value)
  };
  fields["告警等级(提示、次要、重要、紧急、致命)"] = {
    field: "alarmLevel",
    callback: (value?: DynamicValue) =>
      mapValue(
        { "0": "提示", "1": "次要", "2": "重要", "3": "紧急", "4": "致命" },
        value
      )
  };
  fields["告警消息"] = "AlarmMessage";
  fields["告警消除消息"] = "AlarmClearMessage";
  fields["是否存储(是,否)"] = {
    field: "record",
    callback: (value?: DynamicValue) => mapValue({ "0": "否", "1": "是" }, value)
  };
  fields["存储类型(变化存储、定时存储、即时存储)"] = {
    field: "RecordType",
    callback: (value?: DynamicValue) =>
      mapValue({ "0": "变化存储", "1": "定时存储", "2": "即时存储" }, value)
  };
  fields["定时时间"] = "recordInterval";
  fields["变化值"] = "RecordDataCharge";
  if (options.includeFloatAccuracy) fields["保留小数"] = "FloatAccuracy";
  fields["模型类型(勿修改)"] = "modeltype";
  fields["数据ID(勿修改)"] = "uuid";
  return fields;
}

export function createBaseLegacyConfig(
  config: Omit<
    LegacyProtocolConfig,
    "kind" | "layout" | "conditionalRecordInterval" | "recordTypeOptions" | "recordSelectInMainRow"
  > &
    Partial<Pick<LegacyProtocolConfig, "layout" | "conditionalRecordInterval" | "recordTypeOptions" | "recordSelectInMainRow">>
): LegacyProtocolConfig {
  return {
    kind: "legacy",
    layout: "split",
    conditionalRecordInterval: false,
    recordTypeOptions: standardRecordTypeOptions,
    recordSelectInMainRow: false,
    ...config
  };
}

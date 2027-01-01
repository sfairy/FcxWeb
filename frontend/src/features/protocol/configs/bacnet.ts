import * as bacnetApi from "@/api/services/BacnetApi";
import {
  accessLevelField,
  actionColumn,
  alarmClearMessageField,
  alarmField,
  alarmLevelField,
  alarmMessageField,
  authColumn,
  buildLegacyExportFields,
  conversionField,
  createBaseLegacyConfig,
  createNameField,
  createRecordTypeField,
  createTypeField,
  createTypeOptions,
  descriptionField,
  nameColumn,
  recordChargeField,
  recordField,
  recordTimeField,
  standardRecordTypeOptions,
  typeColumn,
  unitField
} from "@/features/protocol/legacyPresets";
import type {
  LegacyProtocolConfig,
  ProtocolExportFieldMap,
  ProtocolZoneLabel
} from "@/features/protocol/types";

const zoneLabels: ProtocolZoneLabel[] = [
  { value: "0", labelKey: "dataModel.BACnet.BACnetZoneAI" },
  { value: "1", labelKey: "dataModel.BACnet.BACnetZoneAO" },
  { value: "2", labelKey: "dataModel.BACnet.BACnetZoneAV" },
  { value: "3", labelKey: "dataModel.BACnet.BACnetZoneBI" },
  { value: "4", labelKey: "dataModel.BACnet.BACnetZoneBO" },
  { value: "5", labelKey: "dataModel.BACnet.BACnetZoneBV" },
  { value: "6", labelKey: "dataModel.BACnet.BACnetZoneMSI" },
  { value: "7", labelKey: "dataModel.BACnet.BACnetZoneMSO" },
  { value: "8", labelKey: "dataModel.BACnet.BACnetZoneMSV" },
  { value: "9", labelKey: "dataModel.BACnet.BACnetZoneDEV" },
  { value: "10", labelKey: "dataModel.BACnet.BACnetZoneACC" }
];

const bacnetTypeDisplay: Record<string, string> = {
  "1": "Bit",
  "2": "Int",
  "3": "Float"
};

const bacnetZoneExportMap: Record<string, string> = {
  "0": "AI",
  "1": "AO",
  "2": "AV",
  "3": "BI",
  "4": "BO",
  "5": "BV",
  "6": "MSI",
  "7": "MSO",
  "8": "MSV",
  "9": "DEV",
  "10": "ACC"
};

const zoneExportField: { field: string; callback: (value: unknown) => string | undefined } = {
  field: "BacnetZone",
  callback: (value?: DynamicValue) => bacnetZoneExportMap[String(value)]
};

export const bacnetNodeIdConfig: LegacyProtocolConfig = createBaseLegacyConfig({
  key: "bacnet",
  api: {
    list: bacnetApi.bacnetModelNodeIDList,
    add: bacnetApi.bacnetModelNodeIDAdd,
    edit: bacnetApi.bacnetModelNodeIDEdit,
    del: bacnetApi.bacnetModelNodeIDDel
  },
  modelType: 500,
  backRoute: "/DeviceModel/BACnetModel",
  backAtEnd: false,
  backButtonType: "default",
  toolbarAddKey: "dataModel.opcuaModel.AddData",
  drawerAddTitleKey: "dataModel.opcuaModel.AddNodeID",
  drawerEditTitleKey: "dataModel.opcuaModel.EditNodeID",
  exportName: "BACnet数据模板",
  exportMode: "clone",
  exportFields: buildLegacyExportFields({
    protocolFields: [
      ["数据区域", zoneExportField],
      ["数据地址", "BacnetAddress"]
    ],
    typeMap: bacnetTypeDisplay,
    includeFloatAccuracy: false
  }) as ProtocolExportFieldMap,
  typeDisplay: bacnetTypeDisplay,
  zoneLabels,
  columns: [
    nameColumn("15%", true),
    {
      key: "zone",
      dataIndex: "BacnetZone",
      titleKey: "dataModel.BACnet.BACnetZone",
      width: "10%",
      align: "left",
      render: "zone"
    },
    {
      key: "address",
      dataIndex: "BacnetAddress",
      titleKey: "dataModel.BACnet.BACnetAddress",
      width: "8%",
      align: "left"
    },
    typeColumn("15%"),
    authColumn("15%"),
    actionColumn("15%")
  ],
  layout: "inline",
  inlineRecordPosition: "after-alarm",
  recordSelectInMainRow: false,
  recordTypeOptions: standardRecordTypeOptions,
  fields: {
    NodeIDName: createNameField(),
    BACnetZone: {
      labelKey: "dataModel.BACnet.BACnetZone",
      kind: "select",
      required: true,
      messageKey: "dataModel.editData.dataAlarm",
      options: zoneLabels.map((entry?: DynamicValue) => ({ value: entry.value, labelKey: entry.labelKey }))
    },
    BACnetAddress: {
      labelKey: "dataModel.BACnet.BACnetAddress",
      kind: "input",
      required: true,
      whitespace: true,
      messageKey: "dataModel.BACnet.BACnetAddress"
    },
    NodeIDDataType: createTypeField(createTypeOptions(bacnetTypeDisplay)),
    NodeIDAccessLevel: accessLevelField,
    ConversionExpression: conversionField,
    dataUnit: unitField,
    dataAlarm: alarmField,
    dataRecord: recordField,
    AlarmLevel: alarmLevelField,
    AlarmMessage: alarmMessageField,
    AlarmClearMessage: alarmClearMessageField,
    dataRecordType: createRecordTypeField(standardRecordTypeOptions),
    dataRecordChargeValue: recordChargeField,
    dataRecordTime: recordTimeField,
    NodeIDDec: descriptionField
  },
  formRows: [
    [
      "NodeIDName",
      "BACnetZone",
      "BACnetAddress",
      "NodeIDDataType",
      "NodeIDAccessLevel",
      "ConversionExpression",
      "dataUnit",
      "dataAlarm",
      "dataRecord"
    ]
  ],
  formInitialValues: { dataRecordType: "0" },
  payloadBeforeAuth: (form?: DynamicValue) => ({
    BacnetZone: Number(form.BACnetZone ?? 0),
    BacnetAddress: parseInt(String(form.BACnetAddress ?? ""))
  }),
  recordFormFields: (record?: DynamicValue, form?: DynamicValue) => {
    form.BACnetZone = String(record.BacnetZone ?? 0);
    form.BACnetAddress = record.BacnetAddress === undefined ? "" : String(record.BacnetAddress);
  }
});


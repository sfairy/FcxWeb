import * as hj212Api from "@/api/services/Hj212Api";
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
  descriptionField,
  nameColumn,
  recordChargeField,
  recordField,
  recordTimeField,
  standardRecordTypeOptions,
  typeColumn,
  unitField
} from "@/features/protocol/legacyPresets";
import type { LegacyProtocolConfig, ProtocolFieldOption } from "@/features/protocol/types";

const hj212TypeDisplay: Record<string, string> = {
  "1": "Boolean",
  "2": "Int",
  "3": "Float",
  "4": "Double",
  "5": "String"
};

const hj212TypeOptions: ProtocolFieldOption[] = Object.entries(hj212TypeDisplay).map(
  ([value, label]: DynamicValue) => ({ value, label })
);

export const hj212NodeIdConfig: LegacyProtocolConfig = createBaseLegacyConfig({
  key: "hj212",
  api: {
    list: hj212Api.hj212ModelNodeIDList,
    add: hj212Api.hj212ModelNodeIDAdd,
    edit: hj212Api.hj212ModelNodeIDEdit,
    del: hj212Api.hj212ModelNodeIDDel
  },
  modelType: 470,
  backRoute: "/DeviceModel/HJ212Model",
  backAtEnd: false,
  backButtonType: "default",
  toolbarAddKey: "dataModel.opcuaModel.AddData",
  drawerAddTitleKey: "dataModel.opcuaModel.AddNodeID",
  drawerEditTitleKey: "dataModel.opcuaModel.EditNodeID",
  exportName: "HJ212-2017数据模板",
  exportMode: "clone",
  exportFields: buildLegacyExportFields({
    protocolFields: [["数据标识", "EncodeID"]],
    typeMap: hj212TypeDisplay,
    includeFloatAccuracy: true
  }),
  typeDisplay: hj212TypeDisplay,
  columns: [
    nameColumn("15%", true),
    {
      key: "encodeId",
      dataIndex: "EncodeID",
      titleKey: "dataModel.HJ212Model.EncodeID",
      width: "15%",
      align: "left"
    },
    typeColumn("15%"),
    authColumn("15%"),
    actionColumn("15%")
  ],
  layout: "inline",
  recordSelectInMainRow: false,
  recordTypeOptions: standardRecordTypeOptions,
  fields: {
    NodeIDName: createNameField("templateSelect"),
    Identifier: {
      labelKey: "dataModel.opcuaModel.Identifier",
      kind: "input",
      required: true,
      whitespace: true,
      messageKey: "dataModel.opcuaModel.Identifier"
    },
    NodeIDDataType: createTypeField(hj212TypeOptions),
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
    ["NodeIDName", "Identifier"],
    [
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
    EncodeID: form.Identifier
  }),
  recordFormFields: (record?: DynamicValue, form?: DynamicValue) => {
    form.Identifier = record.EncodeID === undefined ? "" : String(record.EncodeID);
  },
  templateSelect: {
    load: () => hj212Api.hj212ModelDataTemplete()
  }
});


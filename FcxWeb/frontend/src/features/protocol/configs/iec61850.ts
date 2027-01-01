import * as iec61850Api from "@/api/services/Iec61850Api";
import * as routes from "@/constants/Routes";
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
  fullTypeMap,
  nameColumn,
  recordChargeField,
  recordField,
  recordTimeField,
  standardRecordTypeOptions,
  typeColumn,
  unitField
} from "@/features/protocol/legacyPresets";
import type { LegacyProtocolConfig, ProtocolFieldOption } from "@/features/protocol/types";

const iecTypeDisplay: Record<string, string> = {
  "1": "Boolean",
  "4": "VisibleString",
  "6": "Int32",
  "7": "UInt32",
  "8": "Int64",
  "10": "Float"
};

const funTypeOptions: ProtocolFieldOption[] = [
  ["1", "ST"],
  ["2", "MX"],
  ["3", "SP"],
  ["4", "SV"],
  ["5", "CF"],
  ["6", "DC"],
  ["7", "SG"],
  ["8", "SE"],
  ["9", "SR"],
  ["10", "OR"],
  ["11", "BL"],
  ["12", "EX"],
  ["13", "CO"],
  ["14", "US"],
  ["15", "MS"],
  ["16", "RP"],
  ["17", "BR"],
  ["18", "LG"],
  ["19", "GO"]
].map(([value, label]: DynamicValue) => ({ value, label }));

export const iec61850NodeIdConfig: LegacyProtocolConfig = createBaseLegacyConfig({
  key: "iec61850",
  api: {
    list: iec61850Api.iec61850ModelNodeIDList,
    add: iec61850Api.iec61850ModelNodeIDAdd,
    edit: iec61850Api.iec61850ModelNodeIDEdit,
    del: iec61850Api.iec61850ModelNodeIDDel
  },
  modelType: 350,
  backRoute: "/DeviceModel/IEC61850Model",
  backAtEnd: false,
  backButtonType: "default",
  toolbarAddKey: "dataModel.opcuaModel.AddNodeID",
  drawerAddTitleKey: "dataModel.opcuaModel.AddNodeID",
  drawerEditTitleKey: "dataModel.opcuaModel.EditNodeID",
  nodeImport: {
    buttonKey: "dataModel.opcuaModel.ImportNodeID",
    routePath: routes.IEC61850ImportNodeID
  },
  importTool: {
    href: "https://www.fcxweb.com/soft/IEDExplorer_0.80a.zip",
    labelKey: "dataModel.opcuaModel.ImportTool"
  },
  exportName: "IEC61850数据模板",
  exportMode: "clone",
  exportFields: buildLegacyExportFields({
    protocolFields: [["节点地址", "NodeIDPath"]],
    typeMap: fullTypeMap,
    includeFloatAccuracy: true
  }),
  typeDisplay: iecTypeDisplay,
  columns: [
    nameColumn("15%", true),
    {
      key: "path",
      dataIndex: "NodeIDPath",
      titleKey: "dataModel.opcuaModel.NodeIDPath",
      width: "25%",
      align: "left"
    },
    typeColumn("10%"),
    authColumn("10%"),
    actionColumn("10%")
  ],
  layout: "inline",
  recordSelectInMainRow: true,
  recordTypeOptions: standardRecordTypeOptions,
  fields: {
    NodeIDName: createNameField(),
    NodeIDPath: {
      labelKey: "dataModel.opcuaModel.NodeIDPath",
      kind: "input",
      required: true,
      whitespace: true,
      messageKey: "dataModel.opcuaModel.NodeIDPath"
    },
    NodeIDDataType: createTypeField(
      Object.entries(iecTypeDisplay).map(([value, label]: DynamicValue) => ({ value, label }))
    ),
    NodeIDDataFunType: {
      labelKey: "dataModel.opcuaModel.NodeIDDataFunType",
      kind: "select",
      required: true,
      whitespace: true,
      messageKey: "dataModel.opcuaModel.NodeIDDataFunType",
      options: funTypeOptions
    },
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
    ["NodeIDName", "NodeIDPath"],
    [
      "NodeIDDataType",
      "NodeIDDataFunType",
      "NodeIDAccessLevel",
      "ConversionExpression",
      "dataUnit",
      "dataAlarm",
      "dataRecord"
    ]
  ],
  formInitialValues: { dataRecordType: "0" },
  payloadBeforeAuth: (form?: DynamicValue) => ({
    NodeIDPath: form.NodeIDPath
  }),
  payloadAfterType: (form?: DynamicValue) => ({
    FunType: form.NodeIDDataFunType
  }),
  recordFormFields: (record?: DynamicValue, form?: DynamicValue) => {
    form.NodeIDPath = record.NodeIDPath === undefined ? "" : String(record.NodeIDPath);
    form.NodeIDDataFunType = record.FunType === undefined ? "" : String(record.FunType);
  }
});

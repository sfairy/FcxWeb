import * as opcuaApi from "@/api/services/OpcuaApi";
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
  createTypeOptions,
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
import type { LegacyProtocolConfig } from "@/features/protocol/types";

export const opcuaNodeIdConfig: LegacyProtocolConfig = createBaseLegacyConfig({
  key: "opcua",
  api: {
    list: opcuaApi.opcuaModelNodeIDList,
    add: opcuaApi.opcuaModelNodeIDAdd,
    edit: opcuaApi.opcuaModelNodeIDEdit,
    del: opcuaApi.opcuaModelNodeIDDel
  },
  modelType: 3,
  backRoute: "/DeviceModel/OPCUAModel",
  backAtEnd: false,
  backButtonType: "default",
  toolbarAddKey: "dataModel.opcuaModel.AddNodeID",
  drawerAddTitleKey: "dataModel.opcuaModel.AddNodeID",
  drawerEditTitleKey: "dataModel.opcuaModel.EditNodeID",
  nodeImport: {
    buttonKey: "dataModel.opcuaModel.ImportNodeID",
    routePath: routes.ImportNodeID
  },
  importTool: {
    href: "https://www.fcxweb.com/soft/OPCUAExplorer.zip",
    labelKey: "dataModel.opcuaModel.ImportTool"
  },
  exportName: "opcua数据模板",
  exportMode: "clone",
  exportFields: buildLegacyExportFields({
    protocolFields: [["节点地址", "NodeIDPath"]],
    typeMap: fullTypeMap,
    includeFloatAccuracy: true
  }),
  typeDisplay: fullTypeMap,
  columns: [
    nameColumn("15%", true),
    {
      key: "path",
      dataIndex: "NodeIDPath",
      titleKey: "dataModel.opcuaModel.NodeIDPath",
      width: "15%",
      align: "left"
    },
    typeColumn("15%"),
    authColumn("15%"),
    actionColumn("15%")
  ],
  layout: "split",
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
    NodeIDDataType: createTypeField(createTypeOptions(fullTypeMap)),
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
    ["NodeIDDataType", "NodeIDAccessLevel"],
    ["ConversionExpression", "dataUnit"],
    ["dataAlarm", "dataRecord"]
  ],
  formInitialValues: { dataRecordType: "0" },
  payloadBeforeAuth: (form?: DynamicValue) => ({
    NodeIDPath: form.NodeIDPath
  }),
  recordFormFields: (record?: DynamicValue, form?: DynamicValue) => {
    form.NodeIDPath = record.NodeIDPath === undefined ? "" : String(record.NodeIDPath);
  }
});

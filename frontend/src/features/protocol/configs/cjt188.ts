import * as request from "@/api/services/ViewApi";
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
  descriptionField,
  exactIntervalField,
  exactRecordTypeOptions,
  fullTypeMap,
  nameColumn,
  recordChargeField,
  recordField,
  recordTimeField,
  typeColumn,
  unitField
} from "@/features/protocol/legacyPresets";
import type { LegacyProtocolConfig, ProtocolFieldOption } from "@/features/protocol/types";

const cjtTypeOptions: ProtocolFieldOption[] = ["8", "9", "10", "11"].map((value?: DynamicValue) => ({
  value,
  label: fullTypeMap[value]
}));

const formatNumberString: DynamicValue = (value: unknown): string => (value ? String(value) : "");

export const cjt188ModelDataConfig: LegacyProtocolConfig = createBaseLegacyConfig({
  key: "cjt188",
  api: {
    list: (payload?: DynamicValue) => request.request(routes.DLT645MODELNODEIDLIST, request.httpMethods.POST, payload),
    add: (payload?: DynamicValue) => request.request(routes.DLT645MODELNODEIDADD, request.httpMethods.POST, payload),
    edit: (payload?: DynamicValue) => request.request(routes.DLT645MODELNODEIDEDIT, request.httpMethods.POST, payload),
    del: (payload?: DynamicValue) => request.request(routes.DLT645MODELNODEIDDEL, request.httpMethods.POST, payload)
  },
  modelType: 30,
  backRoute: "/DeviceModel/DLT645Model",
  backAtEnd: true,
  backButtonType: "link",
  toolbarAddKey: "dataModel.DLT645Model.AddData",
  drawerAddTitleKey: "dataModel.opcuaModel.AddNodeID",
  drawerEditTitleKey: "dataModel.opcuaModel.EditNodeID",
  exportName: "CJT188数据模板",
  exportMode: "clone",
  exportFields: buildLegacyExportFields({
    protocolFields: [["信息点地址", "DataIdentification"]],
    typeMap: fullTypeMap,
    includeFloatAccuracy: true
  }),
  typeDisplay: fullTypeMap,
  columns: [
    nameColumn("15%"),
    {
      key: "flag",
      dataIndex: "DataIdentification",
      titleKey: "dataModel.DLT645Model.DataFlag",
      width: "15%",
      align: "left"
    },
    typeColumn("15%"),
    authColumn("15%"),
    actionColumn("15%")
  ],
  layout: "split",
  recordSelectInMainRow: false,
  recordTypeOptions: exactRecordTypeOptions,
  fields: {
    NodeIDName: createNameField(),
    DataFlag: {
      labelKey: "dataModel.DLT645Model.DataFlag",
      kind: "input",
      required: true,
      whitespace: true,
      messageKey: "dataModel.DLT645Model.DataFlag"
    },
    NodeIDDataType: {
      labelKey: "dataModel.opcuaModel.NodeIDDataType",
      kind: "select",
      required: true,
      whitespace: true,
      messageKey: "dataModel.opcuaModel.NodeIDDataType",
      options: cjtTypeOptions
    },
    NodeIDAccessLevel: accessLevelField,
    ConversionExpression: conversionField,
    dataUnit: unitField,
    dataAlarm: alarmField,
    dataRecord: recordField,
    AlarmLevel: alarmLevelField,
    AlarmMessage: alarmMessageField,
    AlarmClearMessage: alarmClearMessageField,
    dataRecordType: createRecordTypeField(exactRecordTypeOptions),
    dataRecordChargeValue: recordChargeField,
    dataRecordTime: recordTimeField,
    dataRecordExactlyInterval: exactIntervalField,
    NodeIDDec: descriptionField
  },
  formRows: [
    ["NodeIDName", "DataFlag"],
    ["NodeIDDataType", "NodeIDAccessLevel"],
    ["ConversionExpression", "dataUnit"],
    ["dataAlarm", "dataRecord"]
  ],
  formInitialValues: {
    NodeIDDataType: "10",
    NodeIDAccessLevel: "ReadWrite",
    dataAlarm: "0",
    dataRecord: "0",
    dataRecordType: "0",
    dataRecordExactlyInterval: "5"
  },
  payloadBeforeAuth: (form?: DynamicValue) => ({
    DataIdentification: form.DataFlag
  }),
  payloadRecordExtra: (form?: DynamicValue) => ({
    RecordDataTimely: formatNumberString(form.dataRecordExactlyInterval)
  }),
  recordFormFields: (record?: DynamicValue, form?: DynamicValue) => {
    form.DataFlag = record.DataIdentification === undefined ? "" : String(record.DataIdentification);
    form.dataRecordExactlyInterval =
      record.RecordDataTimely === undefined ? "" : String(record.RecordDataTimely);
  }
});

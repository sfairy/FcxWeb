/* eslint-disable */
// Extracted setup logic for frontend/src/views/protocol/SnmpDetail.vue
import { ref as __ref, computed as __computed, watch as __watch, provide as __provide, onMounted as __onMounted, onActivated as __onActivated, onBeforeUnmount as __onBeforeUnmount, onUnmounted as __onUnmounted, onUpdated as __onUpdated, onDeactivated as __onDeactivated, nextTick as __nextTick } from "vue";
import { useRoute as __useRoute, useRouter as __useRouter, onBeforeRouteLeave as __onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat as __createPiniaCompat } from "@/composables/usePiniaCompat";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { eventBus as __eventBus } from "@/utils/event-bus";
import { createLegacyForm as __createLegacyForm } from "@/composables/useForm";
import { toArray } from "@/utils/common/collection";
import { mergeRecords } from "@/utils/common/collection";
import * as snmpApi from "@/api/services/SnmpApi";
import * as routes from "@/constants/Routes";
import * as uuidGenerator from "@/utils/modules/UuidGenerator";
import * as displayModelApi from "@/api/services/DisplayModelApi";
import type { DynamicValue } from "@/types/dynamic";
type Value = ReturnType<typeof JSON.parse>;

export function useProtocolSnmpDetailLogic(__emitDecl?: Value) {
  function __getPath(obj: Value, pathValue: string): Value {const parts: DynamicValue = pathValue.split(".");let cur: DynamicValue = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
  var itemList: Value[] = [];
  const __route: DynamicValue = __useRoute();
  const __router: DynamicValue = __useRouter();
  const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
  const __vuex: DynamicValue = __createPiniaCompat();
  const __form_ref_form: DynamicValue = __ref(null);
  const __form_ref_EditForm: DynamicValue = __ref(null);
  const form: DynamicValue = __createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, Value>;
  const EditForm: DynamicValue = __createLegacyForm({ formRef: __form_ref_EditForm }) as unknown as Record<string, Value>;
  const pagination: DynamicValue = __ref<Value>(undefined);
  const DataRecordType: DynamicValue = __ref<Value>(undefined);
  const configurationModel: DynamicValue = __ref<Value>(undefined);
  const displayPageList: DynamicValue = __ref<Value>(undefined);
  const searchText: DynamicValue = __ref<Value>(undefined);
  const searchInput: DynamicValue = __ref<Value>(undefined);
  const searchedColumn: DynamicValue = __ref<Value>(undefined);
  const alarmStatus: DynamicValue = __ref<Value>(undefined);
  const recordStatus: DynamicValue = __ref<Value>(undefined);
  const selectDataTableUuid: DynamicValue = __ref<Value>(undefined);
  const rowSelection: DynamicValue = __ref<Value>(undefined);
  const editVisible: DynamicValue = __ref<Value>(undefined);
  const error: DynamicValue = __ref<Value>(undefined);
  const editingKey: DynamicValue = __ref<Value>(undefined);
  const importUrl: DynamicValue = __ref<Value>(undefined);
  const importXML: DynamicValue = __ref<Value>(undefined);
  const defaultTabKey: DynamicValue = __ref<Value>(undefined);
  const messageShowLoad: DynamicValue = __ref<Value>(undefined);
  const version: DynamicValue = __ref<Value>(undefined);
  const columns: DynamicValue = __ref<Value>(undefined);
  const dataSource: DynamicValue = __ref<Value>(undefined);
  const selectedRows: DynamicValue = __ref<Value>(undefined);
  const value: DynamicValue = __ref<Value>(undefined);
  const desc: DynamicValue = __computed(function () {
    return __state.$t("pageDesc");
  });
  function refreshRouteData() {
    __state.defaultTabKey = __state.$route.params.tab;
    __state.defaultTabKey == 1 ? __state.getSingleModelDetail() : __state.getAllMibs();
  }
  function beforeUpload() {
    __message.loading({
      content: __state.$t("dataModel.opcuaModel.ImportNodeIDLoading"),
      duration: 0
    });
  }
  function getConfigurationModel() {
    __state.configurationModel = [];
    var componentInstance: DynamicValue = __state;
    displayModelApi.displayModelList({
      DisplayType: 1
    }).then(function (response?: Value) {
      var resultRecord: Value = {};
      var listValue: DynamicValue = response && response.data && Array.isArray(response.data.list) ? response.data.list : [];
      if (listValue.length) {
        for (var numericValue: DynamicValue = 0; numericValue < listValue.length; numericValue++) {
          resultRecord.name = listValue[numericValue].name;
          resultRecord.description = listValue[numericValue].description;
          resultRecord.uuid = listValue[numericValue].displayUid;
          componentInstance.configurationModel.push(resultRecord);
          resultRecord = {};
        }
      }
    });
  }
  function GetDisplayPage(fieldValue?: DynamicValue) {
    var muidRecord: Record<string, Value> = {
        muid: fieldValue
      },
      componentInstance: DynamicValue = __state;
    displayModelApi.getDisplayModelLayerData(muidRecord).then(function (response?: DynamicValue) {
      if (componentInstance.displayPageList = [], response.data.code == 0) {
        var layerValue: DynamicValue = response && response.data && Array.isArray(response.data.layer) ? response.data.layer : [];
        if (layerValue.length > 0) for (var numericValue: DynamicValue = 0; numericValue < layerValue.length; numericValue++) {
          var resultRecord: DynamicValue = {};
          resultRecord.label = layerValue[numericValue].PageName;
          resultRecord.value = layerValue[numericValue].PageId;
          resultRecord.pageType = layerValue[numericValue].PageType;
          resultRecord.pageModelUuid = layerValue[numericValue].modelId;
          componentInstance.displayPageList.push(resultRecord);
        }
      }
    });
  }
  function handleSearch(fieldValue: Value, entryValue: Value, dataValue: Value) {
    entryValue();
    __state.searchText = fieldValue[0];
    __state.searchedColumn = dataValue;
  }
  function handleReset(optionValue: Value) {
    optionValue();
    __state.searchText = "";
  }
  function findDataTableSelectIndex(inputValue: Value) {
    for (var numericValue: DynamicValue = 0; numericValue < __state.selectDataTableUuid.length; numericValue++) if (__state.selectDataTableUuid[numericValue] == inputValue) return numericValue;
    return -1;
  }
  function onDataTableSelect(recordData: Value, resultValue: Value, selectedValue: Value) {
    if (resultValue) __state.selectDataTableUuid.push(recordData.uuid);else {
      var findDataTableSelectIndexValue: DynamicValue = __state.findDataTableSelectIndex(recordData.uuid);
      -1 != findDataTableSelectIndexValue && __state.selectDataTableUuid.splice(findDataTableSelectIndexValue, 1);
    }
  }
  function onDataTableSelectAll(cellValue: Value, lengthValue: Value, lengthValue2?: DynamicValue) {
    if (cellValue) for (var numericValue: DynamicValue = 0; numericValue < lengthValue.length; numericValue++) {
      -1 == __state.findDataTableSelectIndex(lengthValue[numericValue].uuid) && __state.selectDataTableUuid.push(lengthValue[numericValue].uuid);
    } else for (var numericValue2: DynamicValue = 0; numericValue2 < lengthValue2.length; numericValue2++) {
      var findDataTableSelectIndexValue: DynamicValue = __state.findDataTableSelectIndex(lengthValue2[numericValue2].uuid);
      -1 != findDataTableSelectIndexValue && __state.selectDataTableUuid.splice(findDataTableSelectIndexValue, 1);
    }
  }
  function onClose() {
    __state.editVisible = false;
    __state.messageShowLoad = false;
  }
  function getAllMibs() {
    var muidRecord: DynamicValue = {
      muid: __state.$route.params.uid,
      type: 1
    };
    __state.dataSource = [];
    var componentInstance: DynamicValue = __state;
    __state.messageShowLoad = true;
    snmpApi.snmpmodelgetmibs(muidRecord).then(function (response?: DynamicValue) {
      if (componentInstance.messageShowLoad = false, response.data.mibs.length > 0) {
        for (var resultRecord: DynamicValue = {}, numericValue: DynamicValue = 0; numericValue < response.data.mibs.length; numericValue++) {
          resultRecord.key = numericValue.toString();
          resultRecord.oidName = response.data.mibs[numericValue].name;
          resultRecord.oidPath = response.data.mibs[numericValue].oid;
          resultRecord.oidType = response.data.mibs[numericValue].type;
          resultRecord.oidAuth = response.data.mibs[numericValue].auth;
          resultRecord.uuid = response.data.mibs[numericValue].uuid;
          resultRecord.dataUnit = response.data.mibs[numericValue].unit;
          resultRecord.alarm = parseInt(response.data.mibs[numericValue].alarm);
          resultRecord.alarmLevel = response.data.mibs[numericValue].alarmLevel;
          resultRecord.AlarmMessage = response.data.mibs[numericValue].AlarmMessage;
          resultRecord.AlarmClearMessage = response.data.mibs[numericValue].AlarmClearMessage;
          resultRecord.conversionExpression = response.data.mibs[numericValue].conversionExpression;
          resultRecord.record = parseInt(response.data.mibs[numericValue].record);
          resultRecord.RecordType = parseInt(response.data.mibs[numericValue].RecordType);
          resultRecord.RecordDataCharge = response.data.mibs[numericValue].RecordDataCharge.toString();
          resultRecord.recordInterval = parseInt(response.data.mibs[numericValue].recordInterval.toString());
          componentInstance.dataSource.push(resultRecord);
          resultRecord = {};
        }
        componentInstance.cacheData = componentInstance.dataSource.map(function (entryItem?: DynamicValue) {
          return mergeRecords({}, entryItem);
        });
      }
    });
  }
  function handleChange(rowValue: Value, payloadValue: Value, fieldValue?: DynamicValue) {
    var computedValue: Value[] = toArray<Value>(__state.dataSource),
      memberValue: DynamicValue = computedValue.filter(function (entryItem?: DynamicValue) {
        return payloadValue === entryItem.key;
      })[0];
    memberValue && (memberValue[fieldValue] = rowValue, __state.dataSource = computedValue);
  }
  function selectChange(fieldValue?: DynamicValue, fieldValue2?: DynamicValue, fieldValue3?: DynamicValue) {
    var computedValue: DynamicValue = toArray<Value>(__state.dataSource),
      memberValue: DynamicValue = computedValue.filter(function (entryItem?: DynamicValue) {
        return fieldValue2 === entryItem.key;
      })[0];
    memberValue && (memberValue[fieldValue3] = fieldValue, __state.dataSource = computedValue);
  }
  function edit(recordItem: Value) {
    var componentInstance: DynamicValue = __state;
    __state.messageShowLoad = true;
    __state.editingKey = recordItem.uuid;
    __state.alarmStatus = parseInt(recordItem.alarm);
    __state.recordStatus = parseInt(recordItem.record);
    __state.ShowRegisterLoading = true;
    __state.DataRecordType = recordItem.RecordType ? recordItem.RecordType : 0;
    recordItem.recordInterval == 0 && (recordItem.recordInterval = 1);
    setTimeout(function () {
      componentInstance.EditForm.setFieldsValue({
        name: recordItem.oidName,
        oid: recordItem.oidPath,
        dataType: recordItem.oidType,
        dataAuth: recordItem.oidAuth,
        dataUnit: recordItem.dataUnit,
        ConversionExpression: recordItem.conversionExpression
      });
      recordItem.alarm == 1 ? componentInstance.EditForm.setFieldsValue({
        dataAlarm: recordItem.alarm.toString(),
        AlarmLevel: void 0 !== recordItem.alarmLevel ? recordItem.alarmLevel.toString() : "",
        dataRecord: void 0 !== recordItem.record ? recordItem.record.toString() : "0",
        AlarmMessage: void 0 !== recordItem.AlarmMessage ? recordItem.AlarmMessage : "",
        AlarmClearMessage: void 0 !== recordItem.AlarmClearMessage ? recordItem.AlarmClearMessage : ""
      }) : recordItem.record == 1 ? componentInstance.EditForm.setFieldsValue({
        dataAlarm: void 0 !== recordItem.alarm ? recordItem.alarm.toString() : "0",
        dataRecord: recordItem.record.toString(),
        dataRecordType: void 0 !== recordItem.RecordType ? recordItem.RecordType.toString() : "",
        dataRecordChargeValue: void 0 !== recordItem.RecordDataCharge ? recordItem.RecordDataCharge.toString() : "",
        dataRecordTime: void 0 !== recordItem.recordInterval ? recordItem.recordInterval.toString() : ""
      }) : componentInstance.EditForm.setFieldsValue({
        dataRecord: recordItem.record ? recordItem.record.toString() : "0",
        dataAlarm: recordItem.alarm ? recordItem.alarm.toString() : "0"
      });
      componentInstance.messageShowLoad = false;
      componentInstance.ShowRegisterLoading = false;
    }, 500);
    __state.editVisible = true;
  }
  function save() {
    var componentInstance: DynamicValue = __state;
    __state.EditForm.validateFields(function (fieldValue?: DynamicValue) {
      if (!fieldValue) {
        componentInstance.messageShowLoad = true;
        var muidRecord: DynamicValue = {
            muid: componentInstance.$route.params.uid,
            uuid: componentInstance.editingKey,
            editData: {
              name: componentInstance.EditForm.getFieldValue("name"),
              oid: componentInstance.EditForm.getFieldValue("oid"),
              auth: componentInstance.EditForm.getFieldValue("dataAuth"),
              type: componentInstance.EditForm.getFieldValue("dataType"),
              unit: componentInstance.EditForm.getFieldValue("dataUnit"),
              alarm: parseInt(componentInstance.EditForm.getFieldValue("dataAlarm")),
              alarmLevel: parseInt(componentInstance.EditForm.getFieldValue("AlarmLevel")),
              AlarmMessage: componentInstance.EditForm.getFieldValue("AlarmMessage"),
              AlarmClearMessage: componentInstance.EditForm.getFieldValue("AlarmClearMessage"),
              conversionExpression: componentInstance.EditForm.getFieldValue("ConversionExpression"),
              record: componentInstance.EditForm.getFieldValue("dataRecord") ? parseInt(componentInstance.EditForm.getFieldValue("dataRecord")) : 0,
              RecordType: componentInstance.EditForm.getFieldValue("dataRecordType") ? parseInt(componentInstance.EditForm.getFieldValue("dataRecordType")) : 0,
              recordInterval: componentInstance.EditForm.getFieldValue("dataRecordTime") ? parseInt(componentInstance.EditForm.getFieldValue("dataRecordTime")) : 0,
              RecordDataCharge: componentInstance.EditForm.getFieldValue("dataRecordChargeValue") ? componentInstance.EditForm.getFieldValue("dataRecordChargeValue").toString() : ""
            }
          },
          localValue: DynamicValue = componentInstance;
        snmpApi.modelDataEdit(muidRecord).then(function (response?: DynamicValue) {
          if (response.data.code == 0) {
            var computedValue: DynamicValue = toArray<Value>(localValue.dataSource),
              memberValue: DynamicValue = computedValue.filter(function (entryItem?: DynamicValue) {
                return localValue.editingKey === entryItem.uuid;
              })[0];
            memberValue && (memberValue.oidName = localValue.EditForm.getFieldValue("name"), memberValue.oidPath = localValue.EditForm.getFieldValue("oid"), memberValue.oidAuth = localValue.EditForm.getFieldValue("dataAuth"), memberValue.oidType = localValue.EditForm.getFieldValue("dataType"), memberValue.dataUnit = localValue.EditForm.getFieldValue("dataUnit"), memberValue.alarm = parseInt(localValue.EditForm.getFieldValue("dataAlarm")), memberValue.conversionExpression = localValue.EditForm.getFieldValue("ConversionExpression"), memberValue.alarmLevel = parseInt(localValue.EditForm.getFieldValue("AlarmLevel")), memberValue.AlarmMessage = localValue.EditForm.getFieldValue("AlarmMessage"), memberValue.AlarmClearMessage = localValue.EditForm.getFieldValue("AlarmClearMessage"), memberValue.record = parseInt(localValue.EditForm.getFieldValue("dataRecord")), memberValue.recordInterval = parseInt(localValue.EditForm.getFieldValue("dataRecordTime")), memberValue.RecordType = parseInt(localValue.EditForm.getFieldValue("dataRecordType")), memberValue.RecordDataCharge = localValue.EditForm.getFieldValue("dataRecordChargeValue") ? localValue.EditForm.getFieldValue("dataRecordChargeValue").toString() : "", localValue.dataSource = computedValue);
            __message.success(localValue.$t("dataModel.saveSuccess"));
            localValue.editVisible = false;
          } else __message.error(localValue.$t("dataModel.saveFailed"));
          localValue.messageShowLoad = false;
        }).finally(function () {
          localValue.messageShowLoad = false;
        });
      }
    });
  }
  function saveMibData() {
    var secondaryUuidList: Value[] = [];
    __state.messageShowLoad = true;
    for (var numericValue: DynamicValue = 0; numericValue < __state.dataSource.length; numericValue++) {
      var resultRecord: DynamicValue = {};
      resultRecord.muid = __state.$route.params.uid;
      resultRecord.name = __state.dataSource[numericValue].oidName;
      resultRecord.oid = __state.dataSource[numericValue].oidPath;
      "" == __state.dataSource[numericValue].uuid || void 0 === __state.dataSource[numericValue].uuid ? resultRecord.uuid = (uuidGenerator.generateUuid as Value).v1() : resultRecord.uuid = __state.dataSource[numericValue].uuid;
      resultRecord.auth = __state.dataSource[numericValue].oidAuth;
      resultRecord.type = __state.dataSource[numericValue].oidType;
      resultRecord.conversionExpression = void 0 !== __state.dataSource[numericValue].conversionExpression ? __state.dataSource[numericValue].conversionExpression : "";
      resultRecord.alarmLevel = void 0 !== __state.dataSource[numericValue].alarmLevel ? __state.dataSource[numericValue].alarmLevel : 0;
      resultRecord.AlarmClearMessage = void 0 !== __state.dataSource[numericValue].AlarmClearMessage ? __state.dataSource[numericValue].AlarmClearMessage : "";
      resultRecord.AlarmMessage = void 0 !== __state.dataSource[numericValue].AlarmMessage ? __state.dataSource[numericValue].AlarmMessage : "";
      resultRecord.alarm = void 0 !== __state.dataSource[numericValue].alarm ? parseInt(__state.dataSource[numericValue].alarm) : 0;
      resultRecord.record = void 0 !== __state.dataSource[numericValue].record ? parseInt(__state.dataSource[numericValue].record) : 0;
      resultRecord.recordInterval = void 0 !== __state.dataSource[numericValue].recordInterval ? parseInt(__state.dataSource[numericValue].recordInterval) : 0;
      resultRecord.RecordType = void 0 !== __state.dataSource[numericValue].RecordType ? __state.dataSource[numericValue].RecordType : 0;
      resultRecord.RecordDataCharge = void 0 !== __state.dataSource[numericValue].RecordDataCharge ? __state.dataSource[numericValue].RecordDataCharge : "";
      secondaryUuidList.push(resultRecord);
      resultRecord = {};
    }
    var componentInstance: DynamicValue = __state;
    snmpApi.snmpmodelsavemib(secondaryUuidList).then(function (response?: DynamicValue) {
      response.data.code == 0 ? (__message.success(componentInstance.$t("dataModel.saveSuccess")), componentInstance.getAllMibs()) : __message.error(componentInstance.$t("dataModel.saveFailed"));
      componentInstance.messageShowLoad = false;
    }).catch(function () {
      componentInstance.messageShowLoad = false;
      __message.error(componentInstance.$t("loginPage.serverError"), 3);
    });
  }
  function mibImport(fileValue: Value) {
    if (__state.dataSource = [], __state.messageShowLoad = true, "done" === fileValue.file.status) {
      var responseValue: DynamicValue = fileValue.file.response;
      if (__message.destroy(), responseValue.Code == 0) {
        var resultRecord: DynamicValue = {};
        if (null != responseValue.Nodes) {
          __message.success("".concat(fileValue.file.name, " ") + __state.$t("dataModel.parseSuccess"));
          for (var numericValue: DynamicValue = 0; numericValue < responseValue.Nodes.length; numericValue++) "Unknown" != responseValue.Nodes[numericValue].Access && null != responseValue.Nodes[numericValue].Oid && (resultRecord.key = numericValue.toString(), resultRecord.oidName = responseValue.Nodes[numericValue].Name, resultRecord.oidPath = responseValue.Nodes[numericValue].Oid.join(".") + ".0", null == responseValue.Nodes[numericValue].Type ? resultRecord.oidType = responseValue.Nodes[numericValue].Decl : resultRecord.oidType = responseValue.Nodes[numericValue].Type.BaseType, resultRecord.oidAuth = responseValue.Nodes[numericValue].Access, resultRecord.uuid = "", resultRecord.dataAlarm = 0, resultRecord.dataRecord = 0, resultRecord.dataRecordTime = 0, __state.dataSource.push(resultRecord), resultRecord = {});
          __state.cacheData = __state.dataSource.map(function (entryItem?: DynamicValue) {
            return mergeRecords({}, entryItem);
          });
        } else __message.error("".concat(fileValue.file.name, " ") + __state.$t("dataModel.parseFailed"));
      } else __message.error("".concat(fileValue.file.name, " ") + __state.$t("dataModel.parseFailed"));
    }
    __state.messageShowLoad = false;
  }
  function mibImportxml(fileValue?: DynamicValue) {
    if (__state.dataSource = [], __state.messageShowLoad = true, "done" === fileValue.file.status) {
      var responseValue: DynamicValue = fileValue.file.response;
      if (__message.destroy(), responseValue.Code == 0) {
        var resultRecord: DynamicValue = {};
        try {
          if (null != responseValue.Nodes && null != responseValue.Nodes.Instances) {
            __message.success("".concat(fileValue.file.name, " ") + __state.$t("dataModel.parseSuccess"));
            for (var numericValue: DynamicValue = 0; numericValue < responseValue.Nodes.Instances.Instance.length; numericValue++) {
              resultRecord.key = numericValue.toString();
              resultRecord.oidName = responseValue.Nodes.Instances.Instance[numericValue].Name;
              resultRecord.oidPath = responseValue.Nodes.Instances.Instance[numericValue].Oid;
              "." == resultRecord.oidPath.substr(0, 1) && (resultRecord.oidPath = resultRecord.oidPath.slice(1));
              resultRecord.oidType = responseValue.Nodes.Instances.Instance[numericValue].ValueType;
              resultRecord.oidAuth = "ReadWrite";
              resultRecord.uuid = "";
              resultRecord.dataAlarm = 0;
              resultRecord.dataRecord = 0;
              resultRecord.dataRecordTime = 0;
              __state.dataSource.push(resultRecord);
              resultRecord = {};
            }
            __state.cacheData = __state.dataSource.map(function (entryItem?: DynamicValue) {
              return mergeRecords({}, entryItem);
            });
          } else __message.error("".concat(fileValue.file.name, " ") + __state.$t("dataModel.parseFailed"));
        } catch (fieldValue) {
          __message.error("".concat(fileValue.file.name, " ") + __state.$t("dataModel.parseFailed"));
        }
      } else __message.error("".concat(fileValue.file.name, " ") + __state.$t("dataModel.parseFailed"));
    }
    __state.messageShowLoad = false;
  }
  function getSingleModelDetail() {
    var componentInstance: DynamicValue = __state,
      uuidRecord: Record<string, Value> = {
        uuid: __state.$route.params.uid
      };
    __state.messageShowLoad = true;
    snmpApi.snmpmodelget(uuidRecord).then(function (response?: DynamicValue) {
      var detailValue: DynamicValue = response && response.data ? response.data.data : undefined;
      if (!detailValue) {
        __nextTick(function () {
          componentInstance.messageShowLoad = false;
        });
        return;
      }
      componentInstance.version = detailValue.version;
      componentInstance.GetDisplayPage(detailValue.configUid);
      __nextTick(function () {
        componentInstance.messageShowLoad = false;
        componentInstance.form.setFieldsValue({
          name: detailValue.name,
          dec: detailValue.dec,
          configurationModel: detailValue.configUid,
          configurationPageUUID: detailValue.PageUUID,
          port: String(detailValue.port ?? ""),
          version: String(detailValue.version ?? ""),
          gatherNumber: String(detailValue.gatherNumber ?? "")
        });
        componentInstance.version != 3 ? componentInstance.form.setFieldsValue({
          writecomm: detailValue.writecomm,
          readcomm: detailValue.readcomm
        }) : componentInstance.form.setFieldsValue({
          snmpUserName: detailValue.snmpUserName,
          snmpSecurityLevel: String(detailValue.snmpSecurityLevel ?? ""),
          snmpAuthAlgorithm: String(detailValue.snmpAuthAlgorithm ?? ""),
          snmpUserPassword: detailValue.snmpUserPassword,
          snmpPrivacyAlgorithm: String(detailValue.snmpPrivacyAlgorithm ?? ""),
          snmpPrivacyPassword: detailValue.snmpPrivacyPassword
        });
      });
    });
  }
  function onSubmit(event: Value) {
    var componentInstance: DynamicValue = __state;
    event.preventDefault();
    __state.form.validateFields(function (fieldValue?: DynamicValue) {
      if (!fieldValue) {
        componentInstance.logging = true;
        componentInstance.messageShowLoad = true;
        var uuidRecord: DynamicValue = {
          uuid: componentInstance.$route.params.uid,
          data: {
            name: componentInstance.form.getFieldValue("name"),
            dec: componentInstance.form.getFieldValue("dec"),
            configUid: componentInstance.form.getFieldValue("configurationModel"),
            PageUUID: componentInstance.form.getFieldValue("configurationPageUUID"),
            port: parseInt(componentInstance.form.getFieldValue("port")),
            version: parseInt(componentInstance.form.getFieldValue("version")),
            writecomm: componentInstance.form.getFieldValue("writecomm"),
            readcomm: componentInstance.form.getFieldValue("readcomm"),
            gatherNumber: parseInt(componentInstance.form.getFieldValue("gatherNumber")),
            snmpUserName: componentInstance.form.getFieldValue("snmpUserName"),
            snmpSecurityLevel: parseInt(componentInstance.form.getFieldValue("snmpSecurityLevel")),
            snmpAuthAlgorithm: parseInt(componentInstance.form.getFieldValue("snmpAuthAlgorithm")),
            snmpUserPassword: componentInstance.form.getFieldValue("snmpUserPassword"),
            snmpPrivacyAlgorithm: parseInt(componentInstance.form.getFieldValue("snmpPrivacyAlgorithm")),
            snmpPrivacyPassword: componentInstance.form.getFieldValue("snmpPrivacyPassword")
          }
        };
        snmpApi.snmpmodeledit(uuidRecord).then(componentInstance.afterLogin);
      }
    });
  }
  function afterLogin(response?: DynamicValue) {
    __state.logging = false;
    response.data.code == 200 ? __message.success(__state.$t("dataModel.editSuccess"), 3) : __message.error(__state.$t("dataModel.editFailed"), 3);
    __state.messageShowLoad = false;
  }
  function onBlackCLK() {
    __state.$router.push("/DeviceModel/SnmpModel");
  }
  function handleSelectChange(fieldValue?: DynamicValue) {
    __state.version = parseInt(fieldValue);
  }
  function deleteRecord() {
    var componentInstance: DynamicValue = __state;
    __confirm({
      content: componentInstance.$t("dataModel.deleteConfirm"),
      okText: componentInstance.$t("displayModel.ConfirmOk"),
      onOk: function () {
        if (componentInstance.selectDataTableUuid.length != 0) {
          componentInstance.messageShowLoad = true;
          var muidRecord: DynamicValue = {
            muid: componentInstance.$route.params.uid,
            uuid: componentInstance.selectDataTableUuid
          };
          snmpApi.snmpmodeldeletemibs(muidRecord).then(function (response?: DynamicValue) {
            if (response.data.code == 0) {
              __message.success(componentInstance.$t("dataModel.deleteSuccess"));
              for (var handleAction: DynamicValue = function (fieldValue?: DynamicValue) {
                  componentInstance.dataSource = componentInstance.dataSource.filter(function (entryItem?: DynamicValue) {
                    return entryItem.uuid !== componentInstance.selectDataTableUuid[fieldValue];
                  });
                  componentInstance.selectedRows = componentInstance.selectedRows.filter(function (entryItem?: DynamicValue) {
                    return entryItem.uuid !== componentInstance.selectDataTableUuid[fieldValue];
                  });
                }, numericValue: DynamicValue = 0; numericValue < componentInstance.selectDataTableUuid.length; numericValue++) handleAction(numericValue);
              componentInstance.selectDataTableUuid = [];
            } else __message.error(componentInstance.$t("dataModel.deleteFailed"));
            componentInstance.messageShowLoad = false;
          });
        }
      },
      cancelText: componentInstance.$t("displayModel.ConfirmCancel"),
      onCancel: function () {}
    });
  }
  function alarmCharge(fieldValue?: DynamicValue) {
    __state.alarmStatus = parseInt(fieldValue);
    var componentInstance: DynamicValue = __state;
    __nextTick(function () {
      componentInstance.EditForm.setFieldsValue({
        AlarmLevel: "0"
      });
    });
  }
  function recordCharge(fieldValue?: DynamicValue) {
    __state.recordStatus = parseInt(fieldValue);
  }
  function backToList() {
    __state.$router.push("/DeviceModel/SnmpModel");
  }
  function chargeDataRecordType(fieldValue?: DynamicValue) {
    __state.DataRecordType = parseInt(fieldValue);
  }
  const __state: Record<string, Value> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return __refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return __eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => __createLegacyForm() }; }, 
    get pagination() {return pagination.value;},
    set pagination(v: Value) {pagination.value = v;},
    get DataRecordType() {return DataRecordType.value;},
    set DataRecordType(v: Value) {DataRecordType.value = v;},
    get configurationModel() {return configurationModel.value;},
    set configurationModel(v: Value) {configurationModel.value = v;},
    get displayPageList() {return displayPageList.value;},
    set displayPageList(v: Value) {displayPageList.value = v;},
    get searchText() {return searchText.value;},
    set searchText(v: Value) {searchText.value = v;},
    get searchInput() {return searchInput.value;},
    set searchInput(v: Value) {searchInput.value = v;},
    get searchedColumn() {return searchedColumn.value;},
    set searchedColumn(v: Value) {searchedColumn.value = v;},
    get alarmStatus() {return alarmStatus.value;},
    set alarmStatus(v: Value) {alarmStatus.value = v;},
    get recordStatus() {return recordStatus.value;},
    set recordStatus(v: Value) {recordStatus.value = v;},
    get selectDataTableUuid() {return selectDataTableUuid.value;},
    set selectDataTableUuid(v: Value) {selectDataTableUuid.value = v;},
    get rowSelection() {return rowSelection.value;},
    set rowSelection(v: Value) {rowSelection.value = v;},
    get editVisible() {return editVisible.value;},
    set editVisible(v: Value) {editVisible.value = v;},
    get error() {return error.value;},
    set error(v: Value) {error.value = v;},
    get editingKey() {return editingKey.value;},
    set editingKey(v: Value) {editingKey.value = v;},
    get importUrl() {return importUrl.value;},
    set importUrl(v: Value) {importUrl.value = v;},
    get importXML() {return importXML.value;},
    set importXML(v: Value) {importXML.value = v;},
    get defaultTabKey() {return defaultTabKey.value;},
    set defaultTabKey(v: Value) {defaultTabKey.value = v;},
    get messageShowLoad() {return messageShowLoad.value;},
    set messageShowLoad(v: Value) {messageShowLoad.value = v;},
    get version() {return version.value;},
    set version(v: Value) {version.value = v;},
    get columns() {return columns.value;},
    set columns(v: Value) {columns.value = v;},
    get dataSource() {return dataSource.value;},
    set dataSource(v: Value) {dataSource.value = v;},
    get selectedRows() {return selectedRows.value;},
    set selectedRows(v: Value) {selectedRows.value = v;},
    get value() {return value.value;},
    set value(v: Value) {value.value = v;},
    get form() {return form;},
    get EditForm() {return EditForm;},
    get desc() {return desc.value;},
    refreshRouteData: refreshRouteData,
    beforeUpload: beforeUpload,
    getConfigurationModel: getConfigurationModel,
    GetDisplayPage: GetDisplayPage,
    handleSearch: handleSearch,
    handleReset: handleReset,
    findDataTableSelectIndex: findDataTableSelectIndex,
    onDataTableSelect: onDataTableSelect,
    onDataTableSelectAll: onDataTableSelectAll,
    onClose: onClose,
    getAllMibs: getAllMibs,
    handleChange: handleChange,
    selectChange: selectChange,
    edit: edit,
    save: save,
    saveMibData: saveMibData,
    mibImport: mibImport,
    mibImportxml: mibImportxml,
    getSingleModelDetail: getSingleModelDetail,
    onSubmit: onSubmit,
    afterLogin: afterLogin,
    onBlackCLK: onBlackCLK,
    handleSelectChange: handleSelectChange,
    deleteRecord: deleteRecord,
    alarmCharge: alarmCharge,
    recordCharge: recordCharge,
    backToList: backToList,
    chargeDataRecordType: chargeDataRecordType
  };
  const __refsList: Record<string, Value> = {};
  const __refs: DynamicValue = new Proxy({}, { get(_target?: DynamicValue, key?: DynamicValue) {if (typeof key !== "string") return undefined;const holder: DynamicValue = __refsList[key];return holder ? holder.value : undefined;}, set(_target?: DynamicValue, key?: DynamicValue, value?: DynamicValue) {if (typeof key === "string" && __refsList[key]) {__refsList[key].value = value;return true;}return false;} });
  const __i18nProxy: Value = { get locale() { return __locale.value; }, set locale(v: Value) { __locale.value = v; }, t: (...args: Value[]) => (__t as Value)(...args) };
  __state.cacheData = itemList.map(function (entryItem?: Value) {
    return mergeRecords({}, entryItem);
  });
  pagination.value = {
    pageSize: 15,
    showSizeChanger: true
  };
  DataRecordType.value = 0;
  configurationModel.value = [];
  displayPageList.value = [];
  searchText.value = "";
  searchInput.value = null;
  searchedColumn.value = "";
  alarmStatus.value = 0;
  recordStatus.value = 0;
  selectDataTableUuid.value = [];
  rowSelection.value = {
    onSelect: __state.onDataTableSelect,
    onSelectAll: __state.onDataTableSelectAll
  };
  editVisible.value = false;
  error.value = "";
  editingKey.value = "";
  importUrl.value = routes.IMPORTMIB;
  importXML.value = routes.IMPORTMIBXML;
  defaultTabKey.value = 1;
  messageShowLoad.value = false;
  version.value = 1;
  columns.value = [{
    slotName: __state.$t("dataModel.oidName"),
    scopedSlots: {
      filterDropdown: "filterDropdown",
      filterIcon: "filterIcon",
      customRender: "oidName",
      title: __state.$t("dataModel.oidName")
    },
    width: "20%",
    dataIndex: "oidName",
    onFilter: function (toLowerCaseValue?: Value, oidNameValue?: Value) {
      return oidNameValue.oidName.toString().toLowerCase().includes(toLowerCaseValue.toLowerCase());
    },
    onFilterDropdownVisibleChange: function (itemValue?: Value) {
      itemValue && setTimeout(function () {
        __state.searchInput.focus();
      }, 0);
    }
  }, {
    slotName: __state.$t("dataModel.oidPath"),
    scopedSlots: {
      customRender: "oidPath",
      title: __state.$t("dataModel.oidPath")
    },
    width: "25%",
    dataIndex: "oidPath"
  }, {
    slotName: __state.$t("dataModel.oidType"),
    scopedSlots: {
      customRender: "oidType",
      title: __state.$t("dataModel.oidType")
    },
    width: "10%",
    dataIndex: "oidType"
  }, {
    slotName: __state.$t("dataModel.oidAuth"),
    scopedSlots: {
      customRender: "oidAuth",
      title: __state.$t("dataModel.oidAuth")
    },
    width: "10%",
    dataIndex: "oidAuth"
  }, {
    slotName: __state.$t("dataModel.DataUnit"),
    scopedSlots: {
      customRender: "dataUnit",
      title: __state.$t("dataModel.DataUnit")
    },
    width: "10%",
    dataIndex: "dataUnit"
  }, {
    title: __state.$t("dataModel.modelTableOpt"),
    width: "15%",
    scopedSlots: {
      customRender: "action"
    }
  }];
  dataSource.value = itemList;
  selectedRows.value = [];
  value.value = 1;
  (EditForm as unknown as {setInitialValues(v: Record<string, unknown>): void;}).setInitialValues({ "dataRecordType": '0' });
  __onMounted(function () {
    __state.getConfigurationModel();
    __state.refreshRouteData();
  });
  __onActivated(function () {
    __state._hasBeenActivated && __state.refreshRouteData();
    __state._hasBeenActivated = true;
  });

  return {
    __getPath,
    itemList,
    __route,
    __router,
    __t,
    __te,
    __locale,
    __vuex,
    __form_ref_form,
    __form_ref_EditForm,
    form,
    EditForm,
    pagination,
    DataRecordType,
    configurationModel,
    displayPageList,
    searchText,
    searchInput,
    searchedColumn,
    alarmStatus,
    recordStatus,
    selectDataTableUuid,
    rowSelection,
    editVisible,
    error,
    editingKey,
    importUrl,
    importXML,
    defaultTabKey,
    messageShowLoad,
    version,
    columns,
    dataSource,
    selectedRows,
    value,
    desc,
    refreshRouteData,
    beforeUpload,
    getConfigurationModel,
    GetDisplayPage,
    handleSearch,
    handleReset,
    findDataTableSelectIndex,
    onDataTableSelect,
    onDataTableSelectAll,
    onClose,
    getAllMibs,
    handleChange,
    selectChange,
    edit,
    save,
    saveMibData,
    mibImport,
    mibImportxml,
    getSingleModelDetail,
    onSubmit,
    afterLogin,
    onBlackCLK,
    handleSelectChange,
    deleteRecord,
    alarmCharge,
    recordCharge,
    backToList,
    chargeDataRecordType,
    __refsList,
    __refs,
    __i18nProxy,
    __state,
  };
}

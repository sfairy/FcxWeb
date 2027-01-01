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
  function __getPath(obj: Value, pathValue: string): Value {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
  var itemList: Value[] = [];
  const __route = __useRoute();
  const __router = __useRouter();
  const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
  const __vuex = __createPiniaCompat();
  const __form_ref_form = __ref(null);
  const __form_ref_EditForm = __ref(null);
  const form = __createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, Value>;
  const EditForm = __createLegacyForm({ formRef: __form_ref_EditForm }) as unknown as Record<string, Value>;
  const pagination = __ref<Value>(undefined);
  const DataRecordType = __ref<Value>(undefined);
  const configurationModel = __ref<Value>(undefined);
  const displayPageList = __ref<Value>(undefined);
  const searchText = __ref<Value>(undefined);
  const searchInput = __ref<Value>(undefined);
  const searchedColumn = __ref<Value>(undefined);
  const alarmStatus = __ref<Value>(undefined);
  const recordStatus = __ref<Value>(undefined);
  const selectDataTableUuid = __ref<Value>(undefined);
  const rowSelection = __ref<Value>(undefined);
  const editVisible = __ref<Value>(undefined);
  const error = __ref<Value>(undefined);
  const editingKey = __ref<Value>(undefined);
  const importUrl = __ref<Value>(undefined);
  const importXML = __ref<Value>(undefined);
  const defaultTabKey = __ref<Value>(undefined);
  const messageShowLoad = __ref<Value>(undefined);
  const version = __ref<Value>(undefined);
  const columns = __ref<Value>(undefined);
  const dataSource = __ref<Value>(undefined);
  const selectedRows = __ref<Value>(undefined);
  const value = __ref<Value>(undefined);
  const desc = __computed(function () {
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
    var componentInstanceSecondary = __state;
    displayModelApi.displayModelList({
      DisplayType: 1
    }).then(function (response?: Value) {
      var resultRecord: Value = {};
      var listValue = response && response.data && Array.isArray(response.data.list) ? response.data.list : [];
      if (listValue.length) {
        for (var numericValue = 0; numericValue < listValue.length; numericValue++) {
          resultRecord.name = listValue[numericValue].name;
          resultRecord.description = listValue[numericValue].description;
          resultRecord.uuid = listValue[numericValue].displayUid;
          componentInstanceSecondary.configurationModel.push(resultRecord);
          resultRecord = {};
        }
      }
    });
  }
  function GetDisplayPage(currentFieldValue: Value) {
    var muidRecord: Record<string, Value> = {
        muid: currentFieldValue
      },
      componentInstanceTertiary = __state;
    displayModelApi.getDisplayModelLayerData(muidRecord).then(function (responseSecondary?: Value) {
      if (componentInstanceTertiary.displayPageList = [], responseSecondary.data.code == 0) {
        var layerValue = responseSecondary && responseSecondary.data && Array.isArray(responseSecondary.data.layer) ? responseSecondary.data.layer : [];
        if (layerValue.length > 0) for (var numericValueSecondary = 0; numericValueSecondary < layerValue.length; numericValueSecondary++) {
          var resultRecordSecondary: Value = {};
          resultRecordSecondary.label = layerValue[numericValueSecondary].PageName;
          resultRecordSecondary.value = layerValue[numericValueSecondary].PageId;
          resultRecordSecondary.pageType = layerValue[numericValueSecondary].PageType;
          resultRecordSecondary.pageModelUuid = layerValue[numericValueSecondary].modelId;
          componentInstanceTertiary.displayPageList.push(resultRecordSecondary);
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
    for (var numericValueTertiary = 0; numericValueTertiary < __state.selectDataTableUuid.length; numericValueTertiary++) if (__state.selectDataTableUuid[numericValueTertiary] == inputValue) return numericValueTertiary;
    return -1;
  }
  function onDataTableSelect(recordData: Value, resultValue: Value, selectedValue: Value) {
    if (resultValue) __state.selectDataTableUuid.push(recordData.uuid);else {
      var findDataTableSelectIndexValue = __state.findDataTableSelectIndex(recordData.uuid);
      -1 != findDataTableSelectIndexValue && __state.selectDataTableUuid.splice(findDataTableSelectIndexValue, 1);
    }
  }
  function onDataTableSelectAll(cellValue: Value, lengthValue: Value, lengthValueSecondary: Value) {
    if (cellValue) for (var numericValueQuaternary = 0; numericValueQuaternary < lengthValue.length; numericValueQuaternary++) {
      -1 == __state.findDataTableSelectIndex(lengthValue[numericValueQuaternary].uuid) && __state.selectDataTableUuid.push(lengthValue[numericValueQuaternary].uuid);
    } else for (var numericValueQuinary = 0; numericValueQuinary < lengthValueSecondary.length; numericValueQuinary++) {
      var findDataTableSelectIndexValueSecondary = __state.findDataTableSelectIndex(lengthValueSecondary[numericValueQuinary].uuid);
      -1 != findDataTableSelectIndexValueSecondary && __state.selectDataTableUuid.splice(findDataTableSelectIndexValueSecondary, 1);
    }
  }
  function onClose() {
    __state.editVisible = false;
    __state.messageShowLoad = false;
  }
  function getAllMibs() {
    var muidRecordSecondary: Record<string, Value> = {
      muid: __state.$route.params.uid,
      type: 1
    };
    __state.dataSource = [];
    var componentInstanceQuaternary = __state;
    __state.messageShowLoad = true;
    snmpApi.snmpmodelgetmibs(muidRecordSecondary).then(function (responseTertiary?: Value) {
      if (componentInstanceQuaternary.messageShowLoad = false, responseTertiary.data.mibs.length > 0) {
        for (var resultRecordTertiary: Value = {}, numericValueSenary = 0; numericValueSenary < responseTertiary.data.mibs.length; numericValueSenary++) {
          resultRecordTertiary.key = numericValueSenary.toString();
          resultRecordTertiary.oidName = responseTertiary.data.mibs[numericValueSenary].name;
          resultRecordTertiary.oidPath = responseTertiary.data.mibs[numericValueSenary].oid;
          resultRecordTertiary.oidType = responseTertiary.data.mibs[numericValueSenary].type;
          resultRecordTertiary.oidAuth = responseTertiary.data.mibs[numericValueSenary].auth;
          resultRecordTertiary.uuid = responseTertiary.data.mibs[numericValueSenary].uuid;
          resultRecordTertiary.dataUnit = responseTertiary.data.mibs[numericValueSenary].unit;
          resultRecordTertiary.alarm = parseInt(responseTertiary.data.mibs[numericValueSenary].alarm);
          resultRecordTertiary.alarmLevel = responseTertiary.data.mibs[numericValueSenary].alarmLevel;
          resultRecordTertiary.AlarmMessage = responseTertiary.data.mibs[numericValueSenary].AlarmMessage;
          resultRecordTertiary.AlarmClearMessage = responseTertiary.data.mibs[numericValueSenary].AlarmClearMessage;
          resultRecordTertiary.conversionExpression = responseTertiary.data.mibs[numericValueSenary].conversionExpression;
          resultRecordTertiary.record = parseInt(responseTertiary.data.mibs[numericValueSenary].record);
          resultRecordTertiary.RecordType = parseInt(responseTertiary.data.mibs[numericValueSenary].RecordType);
          resultRecordTertiary.RecordDataCharge = responseTertiary.data.mibs[numericValueSenary].RecordDataCharge.toString();
          resultRecordTertiary.recordInterval = parseInt(responseTertiary.data.mibs[numericValueSenary].recordInterval.toString());
          componentInstanceQuaternary.dataSource.push(resultRecordTertiary);
          resultRecordTertiary = {};
        }
        componentInstanceQuaternary.cacheData = componentInstanceQuaternary.dataSource.map(function (entryItemSecondary?: Value) {
          return mergeRecords({}, entryItemSecondary);
        });
      }
    });
  }
  function handleChange(rowValue: Value, payloadValue: Value, fieldValueSecondary: Value) {
    var computedValue: Value[] = toArray<Value>(__state.dataSource),
      memberValue = computedValue.filter(function (entryItemTertiary?: Value) {
        return payloadValue === entryItemTertiary.key;
      })[0];
    memberValue && (memberValue[fieldValueSecondary] = rowValue, __state.dataSource = computedValue);
  }
  function selectChange(fieldValueTertiary: Value, fieldValueQuaternary: Value, fieldValueQuinary: Value) {
    var computedValueSecondary: Value[] = toArray<Value>(__state.dataSource),
      memberValueSecondary = computedValueSecondary.filter(function (entryItemQuaternary?: Value) {
        return fieldValueQuaternary === entryItemQuaternary.key;
      })[0];
    memberValueSecondary && (memberValueSecondary[fieldValueQuinary] = fieldValueTertiary, __state.dataSource = computedValueSecondary);
  }
  function edit(recordItem: Value) {
    var componentInstanceQuinary = __state;
    __state.messageShowLoad = true;
    __state.editingKey = recordItem.uuid;
    __state.alarmStatus = parseInt(recordItem.alarm);
    __state.recordStatus = parseInt(recordItem.record);
    __state.ShowRegisterLoading = true;
    __state.DataRecordType = recordItem.RecordType ? recordItem.RecordType : 0;
    recordItem.recordInterval == 0 && (recordItem.recordInterval = 1);
    setTimeout(function () {
      componentInstanceQuinary.EditForm.setFieldsValue({
        name: recordItem.oidName,
        oid: recordItem.oidPath,
        dataType: recordItem.oidType,
        dataAuth: recordItem.oidAuth,
        dataUnit: recordItem.dataUnit,
        ConversionExpression: recordItem.conversionExpression
      });
      recordItem.alarm == 1 ? componentInstanceQuinary.EditForm.setFieldsValue({
        dataAlarm: recordItem.alarm.toString(),
        AlarmLevel: void 0 !== recordItem.alarmLevel ? recordItem.alarmLevel.toString() : "",
        dataRecord: void 0 !== recordItem.record ? recordItem.record.toString() : "0",
        AlarmMessage: void 0 !== recordItem.AlarmMessage ? recordItem.AlarmMessage : "",
        AlarmClearMessage: void 0 !== recordItem.AlarmClearMessage ? recordItem.AlarmClearMessage : ""
      }) : recordItem.record == 1 ? componentInstanceQuinary.EditForm.setFieldsValue({
        dataAlarm: void 0 !== recordItem.alarm ? recordItem.alarm.toString() : "0",
        dataRecord: recordItem.record.toString(),
        dataRecordType: void 0 !== recordItem.RecordType ? recordItem.RecordType.toString() : "",
        dataRecordChargeValue: void 0 !== recordItem.RecordDataCharge ? recordItem.RecordDataCharge.toString() : "",
        dataRecordTime: void 0 !== recordItem.recordInterval ? recordItem.recordInterval.toString() : ""
      }) : componentInstanceQuinary.EditForm.setFieldsValue({
        dataRecord: recordItem.record ? recordItem.record.toString() : "0",
        dataAlarm: recordItem.alarm ? recordItem.alarm.toString() : "0"
      });
      componentInstanceQuinary.messageShowLoad = false;
      componentInstanceQuinary.ShowRegisterLoading = false;
    }, 500);
    __state.editVisible = true;
  }
  function save() {
    var componentInstanceSenary = __state;
    __state.EditForm.validateFields(function (fieldValueSenary?: Value) {
      if (!fieldValueSenary) {
        componentInstanceSenary.messageShowLoad = true;
        var muidRecordTertiary: Record<string, Value> = {
            muid: componentInstanceSenary.$route.params.uid,
            uuid: componentInstanceSenary.editingKey,
            editData: {
              name: componentInstanceSenary.EditForm.getFieldValue("name"),
              oid: componentInstanceSenary.EditForm.getFieldValue("oid"),
              auth: componentInstanceSenary.EditForm.getFieldValue("dataAuth"),
              type: componentInstanceSenary.EditForm.getFieldValue("dataType"),
              unit: componentInstanceSenary.EditForm.getFieldValue("dataUnit"),
              alarm: parseInt(componentInstanceSenary.EditForm.getFieldValue("dataAlarm")),
              alarmLevel: parseInt(componentInstanceSenary.EditForm.getFieldValue("AlarmLevel")),
              AlarmMessage: componentInstanceSenary.EditForm.getFieldValue("AlarmMessage"),
              AlarmClearMessage: componentInstanceSenary.EditForm.getFieldValue("AlarmClearMessage"),
              conversionExpression: componentInstanceSenary.EditForm.getFieldValue("ConversionExpression"),
              record: componentInstanceSenary.EditForm.getFieldValue("dataRecord") ? parseInt(componentInstanceSenary.EditForm.getFieldValue("dataRecord")) : 0,
              RecordType: componentInstanceSenary.EditForm.getFieldValue("dataRecordType") ? parseInt(componentInstanceSenary.EditForm.getFieldValue("dataRecordType")) : 0,
              recordInterval: componentInstanceSenary.EditForm.getFieldValue("dataRecordTime") ? parseInt(componentInstanceSenary.EditForm.getFieldValue("dataRecordTime")) : 0,
              RecordDataCharge: componentInstanceSenary.EditForm.getFieldValue("dataRecordChargeValue") ? componentInstanceSenary.EditForm.getFieldValue("dataRecordChargeValue").toString() : ""
            }
          },
          localValue = componentInstanceSenary;
        snmpApi.modelDataEdit(muidRecordTertiary).then(function (responseQuaternary?: Value) {
          if (responseQuaternary.data.code == 0) {
            var computedValueTertiary: Value[] = toArray<Value>(localValue.dataSource),
              memberValueTertiary = computedValueTertiary.filter(function (entryItemQuinary?: Value) {
                return localValue.editingKey === entryItemQuinary.uuid;
              })[0];
            memberValueTertiary && (memberValueTertiary.oidName = localValue.EditForm.getFieldValue("name"), memberValueTertiary.oidPath = localValue.EditForm.getFieldValue("oid"), memberValueTertiary.oidAuth = localValue.EditForm.getFieldValue("dataAuth"), memberValueTertiary.oidType = localValue.EditForm.getFieldValue("dataType"), memberValueTertiary.dataUnit = localValue.EditForm.getFieldValue("dataUnit"), memberValueTertiary.alarm = parseInt(localValue.EditForm.getFieldValue("dataAlarm")), memberValueTertiary.conversionExpression = localValue.EditForm.getFieldValue("ConversionExpression"), memberValueTertiary.alarmLevel = parseInt(localValue.EditForm.getFieldValue("AlarmLevel")), memberValueTertiary.AlarmMessage = localValue.EditForm.getFieldValue("AlarmMessage"), memberValueTertiary.AlarmClearMessage = localValue.EditForm.getFieldValue("AlarmClearMessage"), memberValueTertiary.record = parseInt(localValue.EditForm.getFieldValue("dataRecord")), memberValueTertiary.recordInterval = parseInt(localValue.EditForm.getFieldValue("dataRecordTime")), memberValueTertiary.RecordType = parseInt(localValue.EditForm.getFieldValue("dataRecordType")), memberValueTertiary.RecordDataCharge = localValue.EditForm.getFieldValue("dataRecordChargeValue") ? localValue.EditForm.getFieldValue("dataRecordChargeValue").toString() : "", localValue.dataSource = computedValueTertiary);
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
    for (var numericValueSeptenary = 0; numericValueSeptenary < __state.dataSource.length; numericValueSeptenary++) {
      var resultRecordQuaternary: Value = {};
      resultRecordQuaternary.muid = __state.$route.params.uid;
      resultRecordQuaternary.name = __state.dataSource[numericValueSeptenary].oidName;
      resultRecordQuaternary.oid = __state.dataSource[numericValueSeptenary].oidPath;
      "" == __state.dataSource[numericValueSeptenary].uuid || void 0 === __state.dataSource[numericValueSeptenary].uuid ? resultRecordQuaternary.uuid = (uuidGenerator.generateUuid as Value).v1() : resultRecordQuaternary.uuid = __state.dataSource[numericValueSeptenary].uuid;
      resultRecordQuaternary.auth = __state.dataSource[numericValueSeptenary].oidAuth;
      resultRecordQuaternary.type = __state.dataSource[numericValueSeptenary].oidType;
      resultRecordQuaternary.conversionExpression = void 0 !== __state.dataSource[numericValueSeptenary].conversionExpression ? __state.dataSource[numericValueSeptenary].conversionExpression : "";
      resultRecordQuaternary.alarmLevel = void 0 !== __state.dataSource[numericValueSeptenary].alarmLevel ? __state.dataSource[numericValueSeptenary].alarmLevel : 0;
      resultRecordQuaternary.AlarmClearMessage = void 0 !== __state.dataSource[numericValueSeptenary].AlarmClearMessage ? __state.dataSource[numericValueSeptenary].AlarmClearMessage : "";
      resultRecordQuaternary.AlarmMessage = void 0 !== __state.dataSource[numericValueSeptenary].AlarmMessage ? __state.dataSource[numericValueSeptenary].AlarmMessage : "";
      resultRecordQuaternary.alarm = void 0 !== __state.dataSource[numericValueSeptenary].alarm ? parseInt(__state.dataSource[numericValueSeptenary].alarm) : 0;
      resultRecordQuaternary.record = void 0 !== __state.dataSource[numericValueSeptenary].record ? parseInt(__state.dataSource[numericValueSeptenary].record) : 0;
      resultRecordQuaternary.recordInterval = void 0 !== __state.dataSource[numericValueSeptenary].recordInterval ? parseInt(__state.dataSource[numericValueSeptenary].recordInterval) : 0;
      resultRecordQuaternary.RecordType = void 0 !== __state.dataSource[numericValueSeptenary].RecordType ? __state.dataSource[numericValueSeptenary].RecordType : 0;
      resultRecordQuaternary.RecordDataCharge = void 0 !== __state.dataSource[numericValueSeptenary].RecordDataCharge ? __state.dataSource[numericValueSeptenary].RecordDataCharge : "";
      secondaryUuidList.push(resultRecordQuaternary);
      resultRecordQuaternary = {};
    }
    var componentInstanceSeptenary = __state;
    snmpApi.snmpmodelsavemib(secondaryUuidList).then(function (responseQuinary?: Value) {
      responseQuinary.data.code == 0 ? (__message.success(componentInstanceSeptenary.$t("dataModel.saveSuccess")), componentInstanceSeptenary.getAllMibs()) : __message.error(componentInstanceSeptenary.$t("dataModel.saveFailed"));
      componentInstanceSeptenary.messageShowLoad = false;
    }).catch(function () {
      componentInstanceSeptenary.messageShowLoad = false;
      __message.error(componentInstanceSeptenary.$t("loginPage.serverError"), 3);
    });
  }
  function mibImport(fileValue: Value) {
    if (__state.dataSource = [], __state.messageShowLoad = true, "done" === fileValue.file.status) {
      var responseValue = fileValue.file.response;
      if (__message.destroy(), responseValue.Code == 0) {
        var resultRecordQuinary: Value = {};
        if (null != responseValue.Nodes) {
          __message.success("".concat(fileValue.file.name, " ") + __state.$t("dataModel.parseSuccess"));
          for (var numericValueOctonary = 0; numericValueOctonary < responseValue.Nodes.length; numericValueOctonary++) "Unknown" != responseValue.Nodes[numericValueOctonary].Access && null != responseValue.Nodes[numericValueOctonary].Oid && (resultRecordQuinary.key = numericValueOctonary.toString(), resultRecordQuinary.oidName = responseValue.Nodes[numericValueOctonary].Name, resultRecordQuinary.oidPath = responseValue.Nodes[numericValueOctonary].Oid.join(".") + ".0", null == responseValue.Nodes[numericValueOctonary].Type ? resultRecordQuinary.oidType = responseValue.Nodes[numericValueOctonary].Decl : resultRecordQuinary.oidType = responseValue.Nodes[numericValueOctonary].Type.BaseType, resultRecordQuinary.oidAuth = responseValue.Nodes[numericValueOctonary].Access, resultRecordQuinary.uuid = "", resultRecordQuinary.dataAlarm = 0, resultRecordQuinary.dataRecord = 0, resultRecordQuinary.dataRecordTime = 0, __state.dataSource.push(resultRecordQuinary), resultRecordQuinary = {});
          __state.cacheData = __state.dataSource.map(function (entryItemSenary?: Value) {
            return mergeRecords({}, entryItemSenary);
          });
        } else __message.error("".concat(fileValue.file.name, " ") + __state.$t("dataModel.parseFailed"));
      } else __message.error("".concat(fileValue.file.name, " ") + __state.$t("dataModel.parseFailed"));
    }
    __state.messageShowLoad = false;
  }
  function mibImportxml(fileValueSecondary: Value) {
    if (__state.dataSource = [], __state.messageShowLoad = true, "done" === fileValueSecondary.file.status) {
      var responseValueSecondary = fileValueSecondary.file.response;
      if (__message.destroy(), responseValueSecondary.Code == 0) {
        var resultRecordSenary: Value = {};
        try {
          if (null != responseValueSecondary.Nodes && null != responseValueSecondary.Nodes.Instances) {
            __message.success("".concat(fileValueSecondary.file.name, " ") + __state.$t("dataModel.parseSuccess"));
            for (var numericValueNonary = 0; numericValueNonary < responseValueSecondary.Nodes.Instances.Instance.length; numericValueNonary++) {
              resultRecordSenary.key = numericValueNonary.toString();
              resultRecordSenary.oidName = responseValueSecondary.Nodes.Instances.Instance[numericValueNonary].Name;
              resultRecordSenary.oidPath = responseValueSecondary.Nodes.Instances.Instance[numericValueNonary].Oid;
              "." == resultRecordSenary.oidPath.substr(0, 1) && (resultRecordSenary.oidPath = resultRecordSenary.oidPath.slice(1));
              resultRecordSenary.oidType = responseValueSecondary.Nodes.Instances.Instance[numericValueNonary].ValueType;
              resultRecordSenary.oidAuth = "ReadWrite";
              resultRecordSenary.uuid = "";
              resultRecordSenary.dataAlarm = 0;
              resultRecordSenary.dataRecord = 0;
              resultRecordSenary.dataRecordTime = 0;
              __state.dataSource.push(resultRecordSenary);
              resultRecordSenary = {};
            }
            __state.cacheData = __state.dataSource.map(function (entryItemSeptenary?: Value) {
              return mergeRecords({}, entryItemSeptenary);
            });
          } else __message.error("".concat(fileValueSecondary.file.name, " ") + __state.$t("dataModel.parseFailed"));
        } catch (currentFieldValueSecondary: Value) {
          __message.error("".concat(fileValueSecondary.file.name, " ") + __state.$t("dataModel.parseFailed"));
        }
      } else __message.error("".concat(fileValueSecondary.file.name, " ") + __state.$t("dataModel.parseFailed"));
    }
    __state.messageShowLoad = false;
  }
  function getSingleModelDetail() {
    var componentInstanceOctonary = __state,
      uuidRecord: Record<string, Value> = {
        uuid: __state.$route.params.uid
      };
    __state.messageShowLoad = true;
    snmpApi.snmpmodelget(uuidRecord).then(function (responseSenary?: Value) {
      var detailValue = responseSenary && responseSenary.data ? responseSenary.data.data : undefined;
      if (!detailValue) {
        __nextTick(function () {
          componentInstanceOctonary.messageShowLoad = false;
        });
        return;
      }
      componentInstanceOctonary.version = detailValue.version;
      componentInstanceOctonary.GetDisplayPage(detailValue.configUid);
      __nextTick(function () {
        componentInstanceOctonary.messageShowLoad = false;
        componentInstanceOctonary.form.setFieldsValue({
          name: detailValue.name,
          dec: detailValue.dec,
          configurationModel: detailValue.configUid,
          configurationPageUUID: detailValue.PageUUID,
          port: String(detailValue.port ?? ""),
          version: String(detailValue.version ?? ""),
          gatherNumber: String(detailValue.gatherNumber ?? "")
        });
        componentInstanceOctonary.version != 3 ? componentInstanceOctonary.form.setFieldsValue({
          writecomm: detailValue.writecomm,
          readcomm: detailValue.readcomm
        }) : componentInstanceOctonary.form.setFieldsValue({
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
    var componentInstanceNonary = __state;
    event.preventDefault();
    __state.form.validateFields(function (fieldValueSeptenary?: Value) {
      if (!fieldValueSeptenary) {
        componentInstanceNonary.logging = true;
        componentInstanceNonary.messageShowLoad = true;
        var uuidRecordSecondary: Record<string, Value> = {
          uuid: componentInstanceNonary.$route.params.uid,
          data: {
            name: componentInstanceNonary.form.getFieldValue("name"),
            dec: componentInstanceNonary.form.getFieldValue("dec"),
            configUid: componentInstanceNonary.form.getFieldValue("configurationModel"),
            PageUUID: componentInstanceNonary.form.getFieldValue("configurationPageUUID"),
            port: parseInt(componentInstanceNonary.form.getFieldValue("port")),
            version: parseInt(componentInstanceNonary.form.getFieldValue("version")),
            writecomm: componentInstanceNonary.form.getFieldValue("writecomm"),
            readcomm: componentInstanceNonary.form.getFieldValue("readcomm"),
            gatherNumber: parseInt(componentInstanceNonary.form.getFieldValue("gatherNumber")),
            snmpUserName: componentInstanceNonary.form.getFieldValue("snmpUserName"),
            snmpSecurityLevel: parseInt(componentInstanceNonary.form.getFieldValue("snmpSecurityLevel")),
            snmpAuthAlgorithm: parseInt(componentInstanceNonary.form.getFieldValue("snmpAuthAlgorithm")),
            snmpUserPassword: componentInstanceNonary.form.getFieldValue("snmpUserPassword"),
            snmpPrivacyAlgorithm: parseInt(componentInstanceNonary.form.getFieldValue("snmpPrivacyAlgorithm")),
            snmpPrivacyPassword: componentInstanceNonary.form.getFieldValue("snmpPrivacyPassword")
          }
        };
        snmpApi.snmpmodeledit(uuidRecordSecondary).then(componentInstanceNonary.afterLogin);
      }
    });
  }
  function afterLogin(responseSeptenary: Value) {
    __state.logging = false;
    responseSeptenary.data.code == 200 ? __message.success(__state.$t("dataModel.editSuccess"), 3) : __message.error(__state.$t("dataModel.editFailed"), 3);
    __state.messageShowLoad = false;
  }
  function onBlackCLK() {
    __state.$router.push("/DeviceModel/SnmpModel");
  }
  function handleSelectChange(fieldValueOctonary: Value) {
    __state.version = parseInt(fieldValueOctonary);
  }
  function deleteRecord() {
    var componentInstanceDenary = __state;
    __confirm({
      content: componentInstanceDenary.$t("dataModel.deleteConfirm"),
      okText: componentInstanceDenary.$t("displayModel.ConfirmOk"),
      onOk: function () {
        if (componentInstanceDenary.selectDataTableUuid.length != 0) {
          componentInstanceDenary.messageShowLoad = true;
          var muidRecordQuaternary: Record<string, Value> = {
            muid: componentInstanceDenary.$route.params.uid,
            uuid: componentInstanceDenary.selectDataTableUuid
          };
          snmpApi.snmpmodeldeletemibs(muidRecordQuaternary).then(function (responseOctonary?: Value) {
            if (responseOctonary.data.code == 0) {
              __message.success(componentInstanceDenary.$t("dataModel.deleteSuccess"));
              for (var handleAction = function (fieldValueNonary?: Value) {
                  componentInstanceDenary.dataSource = componentInstanceDenary.dataSource.filter(function (entryItemOctonary?: Value) {
                    return entryItemOctonary.uuid !== componentInstanceDenary.selectDataTableUuid[fieldValueNonary];
                  });
                  componentInstanceDenary.selectedRows = componentInstanceDenary.selectedRows.filter(function (entryItemNonary?: Value) {
                    return entryItemNonary.uuid !== componentInstanceDenary.selectDataTableUuid[fieldValueNonary];
                  });
                }, numericValueDenary = 0; numericValueDenary < componentInstanceDenary.selectDataTableUuid.length; numericValueDenary++) handleAction(numericValueDenary);
              componentInstanceDenary.selectDataTableUuid = [];
            } else __message.error(componentInstanceDenary.$t("dataModel.deleteFailed"));
            componentInstanceDenary.messageShowLoad = false;
          });
        }
      },
      cancelText: componentInstanceDenary.$t("displayModel.ConfirmCancel"),
      onCancel: function () {}
    });
  }
  function alarmCharge(fieldValueDenary: Value) {
    __state.alarmStatus = parseInt(fieldValueDenary);
    var componentInstanceAuxiliary = __state;
    __nextTick(function () {
      componentInstanceAuxiliary.EditForm.setFieldsValue({
        AlarmLevel: "0"
      });
    });
  }
  function recordCharge(fieldValueAuxiliary: Value) {
    __state.recordStatus = parseInt(fieldValueAuxiliary);
  }
  function backToList() {
    __state.$router.push("/DeviceModel/SnmpModel");
  }
  function chargeDataRecordType(fieldValueAlternate: Value) {
    __state.DataRecordType = parseInt(fieldValueAlternate);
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
  const __refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = __refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && __refsList[key]) {__refsList[key].value = value;return true;}return false;} });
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

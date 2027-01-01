// @ts-nocheck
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

export function useProtocolSnmpDetailLogic(__emitDecl?: DynamicValue) {
  function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
  var itemList: DynamicValue[] = [];
  const __route = __useRoute();
  const __router = __useRouter();
  const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
  const __vuex = __createPiniaCompat();
  const __form_ref_form = __ref(null);
  const __form_ref_EditForm = __ref(null);
  const form = __createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, DynamicValue>;
  const EditForm = __createLegacyForm({ formRef: __form_ref_EditForm }) as unknown as Record<string, DynamicValue>;
  const pagination = __ref(undefined);
  const DataRecordType = __ref(undefined);
  const configurationModel = __ref(undefined);
  const displayPageList = __ref(undefined);
  const searchText = __ref(undefined);
  const searchInput = __ref(undefined);
  const searchedColumn = __ref(undefined);
  const alarmStatus = __ref(undefined);
  const recordStatus = __ref(undefined);
  const selectDataTableUuid = __ref(undefined);
  const rowSelection = __ref(undefined);
  const editVisible = __ref(undefined);
  const error = __ref(undefined);
  const editingKey = __ref(undefined);
  const importUrl = __ref(undefined);
  const importXML = __ref(undefined);
  const defaultTabKey = __ref(undefined);
  const messageShowLoad = __ref(undefined);
  const version = __ref(undefined);
  const columns = __ref(undefined);
  const dataSource = __ref(undefined);
  const selectedRows = __ref(undefined);
  const value = __ref(undefined);
  const desc = __computed(function () {
    return sfcVm.$t("pageDesc");
  });
  function refreshRouteData() {
    sfcVm.defaultTabKey = sfcVm.$route.params.tab;
    sfcVm.defaultTabKey == 1 ? sfcVm.getSingleModelDetail() : sfcVm.getAllMibs();
  }
  function beforeUpload() {
    __message.loading({
      content: sfcVm.$t("dataModel.opcuaModel.ImportNodeIDLoading"),
      duration: 0
    });
  }
  function getConfigurationModel() {
    sfcVm.configurationModel = [];
    var componentInstanceSecondary = sfcVm;
    displayModelApi.displayModelList({
      DisplayType: 1
    }).then(function (response?: DynamicValue) {
      var resultRecord: DynamicValue = {};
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
  function GetDisplayPage(currentValue) {
    var muidRecord: Record<string, DynamicValue> = {
        muid: currentValue
      },
      componentInstanceTertiary = sfcVm;
    displayModelApi.getDisplayModelLayerData(muidRecord).then(function (responseSecondary?: DynamicValue) {
      if (componentInstanceTertiary.displayPageList = [], responseSecondary.data.code == 0) {
        var layerValue = responseSecondary && responseSecondary.data && Array.isArray(responseSecondary.data.layer) ? responseSecondary.data.layer : [];
        if (layerValue.length > 0) for (var numericValueSecondary = 0; numericValueSecondary < layerValue.length; numericValueSecondary++) {
          var resultRecordSecondary: DynamicValue = {};
          resultRecordSecondary.label = layerValue[numericValueSecondary].PageName;
          resultRecordSecondary.value = layerValue[numericValueSecondary].PageId;
          resultRecordSecondary.pageType = layerValue[numericValueSecondary].PageType;
          resultRecordSecondary.pageModelUuid = layerValue[numericValueSecondary].modelId;
          componentInstanceTertiary.displayPageList.push(resultRecordSecondary);
        }
      }
    });
  }
  function handleSearch(fieldValue, entryValue, dataValue) {
    entryValue();
    sfcVm.searchText = fieldValue[0];
    sfcVm.searchedColumn = dataValue;
  }
  function handleReset(optionValue) {
    optionValue();
    sfcVm.searchText = "";
  }
  function findDataTableSelectIndex(inputValue) {
    for (var numericValueTertiary = 0; numericValueTertiary < sfcVm.selectDataTableUuid.length; numericValueTertiary++) if (sfcVm.selectDataTableUuid[numericValueTertiary] == inputValue) return numericValueTertiary;
    return -1;
  }
  function onDataTableSelect(recordData, resultValue, selectedValue) {
    if (resultValue) sfcVm.selectDataTableUuid.push(recordData.uuid);else {
      var findDataTableSelectIndexValue = sfcVm.findDataTableSelectIndex(recordData.uuid);
      -1 != findDataTableSelectIndexValue && sfcVm.selectDataTableUuid.splice(findDataTableSelectIndexValue, 1);
    }
  }
  function onDataTableSelectAll(cellValue, lengthValue, lengthValueSecondary) {
    if (cellValue) for (var numericValueQuaternary = 0; numericValueQuaternary < lengthValue.length; numericValueQuaternary++) {
      -1 == sfcVm.findDataTableSelectIndex(lengthValue[numericValueQuaternary].uuid) && sfcVm.selectDataTableUuid.push(lengthValue[numericValueQuaternary].uuid);
    } else for (var numericValueQuinary = 0; numericValueQuinary < lengthValueSecondary.length; numericValueQuinary++) {
      var findDataTableSelectIndexValueSecondary = sfcVm.findDataTableSelectIndex(lengthValueSecondary[numericValueQuinary].uuid);
      -1 != findDataTableSelectIndexValueSecondary && sfcVm.selectDataTableUuid.splice(findDataTableSelectIndexValueSecondary, 1);
    }
  }
  function onClose() {
    sfcVm.editVisible = false;
    sfcVm.messageShowLoad = false;
  }
  function getAllMibs() {
    var muidRecordSecondary: Record<string, DynamicValue> = {
      muid: sfcVm.$route.params.uid,
      type: 1
    };
    sfcVm.dataSource = [];
    var componentInstanceQuaternary = sfcVm;
    sfcVm.messageShowLoad = true;
    snmpApi.snmpmodelgetmibs(muidRecordSecondary).then(function (responseTertiary?: DynamicValue) {
      if (componentInstanceQuaternary.messageShowLoad = false, responseTertiary.data.mibs.length > 0) {
        for (var resultRecordTertiary: DynamicValue = {}, numericValueSenary = 0; numericValueSenary < responseTertiary.data.mibs.length; numericValueSenary++) {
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
        componentInstanceQuaternary.cacheData = componentInstanceQuaternary.dataSource.map(function (entryItemSecondary?: DynamicValue) {
          return mergeRecords({}, entryItemSecondary);
        });
      }
    });
  }
  function handleChange(rowValue, payloadValue, fieldValueSecondary) {
    var computedValue = toArray(sfcVm.dataSource),
      memberValue = computedValue.filter(function (entryItemTertiary?: DynamicValue) {
        return payloadValue === entryItemTertiary.key;
      })[0];
    memberValue && (memberValue[fieldValueSecondary] = rowValue, sfcVm.dataSource = computedValue);
  }
  function selectChange(fieldValueTertiary, fieldValueQuaternary, fieldValueQuinary) {
    var computedValueSecondary = toArray(sfcVm.dataSource),
      memberValueSecondary = computedValueSecondary.filter(function (entryItemQuaternary?: DynamicValue) {
        return fieldValueQuaternary === entryItemQuaternary.key;
      })[0];
    memberValueSecondary && (memberValueSecondary[fieldValueQuinary] = fieldValueTertiary, sfcVm.dataSource = computedValueSecondary);
  }
  function edit(recordItem) {
    var componentInstanceQuinary = sfcVm;
    sfcVm.messageShowLoad = true;
    sfcVm.editingKey = recordItem.uuid;
    sfcVm.alarmStatus = parseInt(recordItem.alarm);
    sfcVm.recordStatus = parseInt(recordItem.record);
    sfcVm.ShowRegisterLoading = true;
    sfcVm.DataRecordType = recordItem.RecordType ? recordItem.RecordType : 0;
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
    sfcVm.editVisible = true;
  }
  function save() {
    var componentInstanceSenary = sfcVm;
    sfcVm.EditForm.validateFields(function (fieldValueSenary?: DynamicValue) {
      if (!fieldValueSenary) {
        componentInstanceSenary.messageShowLoad = true;
        var muidRecordTertiary: Record<string, DynamicValue> = {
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
        snmpApi.modelDataEdit(muidRecordTertiary).then(function (responseQuaternary?: DynamicValue) {
          if (responseQuaternary.data.code == 0) {
            var computedValueTertiary = toArray(localValue.dataSource),
              memberValueTertiary = computedValueTertiary.filter(function (entryItemQuinary?: DynamicValue) {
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
    var itemListSecondary: DynamicValue[] = [];
    sfcVm.messageShowLoad = true;
    for (var numericValueSeptenary = 0; numericValueSeptenary < sfcVm.dataSource.length; numericValueSeptenary++) {
      var resultRecordQuaternary: DynamicValue = {};
      resultRecordQuaternary.muid = sfcVm.$route.params.uid;
      resultRecordQuaternary.name = sfcVm.dataSource[numericValueSeptenary].oidName;
      resultRecordQuaternary.oid = sfcVm.dataSource[numericValueSeptenary].oidPath;
      "" == sfcVm.dataSource[numericValueSeptenary].uuid || void 0 === sfcVm.dataSource[numericValueSeptenary].uuid ? resultRecordQuaternary.uuid = (uuidGenerator.generateUuid as DynamicValue).v1() : resultRecordQuaternary.uuid = sfcVm.dataSource[numericValueSeptenary].uuid;
      resultRecordQuaternary.auth = sfcVm.dataSource[numericValueSeptenary].oidAuth;
      resultRecordQuaternary.type = sfcVm.dataSource[numericValueSeptenary].oidType;
      resultRecordQuaternary.conversionExpression = void 0 !== sfcVm.dataSource[numericValueSeptenary].conversionExpression ? sfcVm.dataSource[numericValueSeptenary].conversionExpression : "";
      resultRecordQuaternary.alarmLevel = void 0 !== sfcVm.dataSource[numericValueSeptenary].alarmLevel ? sfcVm.dataSource[numericValueSeptenary].alarmLevel : 0;
      resultRecordQuaternary.AlarmClearMessage = void 0 !== sfcVm.dataSource[numericValueSeptenary].AlarmClearMessage ? sfcVm.dataSource[numericValueSeptenary].AlarmClearMessage : "";
      resultRecordQuaternary.AlarmMessage = void 0 !== sfcVm.dataSource[numericValueSeptenary].AlarmMessage ? sfcVm.dataSource[numericValueSeptenary].AlarmMessage : "";
      resultRecordQuaternary.alarm = void 0 !== sfcVm.dataSource[numericValueSeptenary].alarm ? parseInt(sfcVm.dataSource[numericValueSeptenary].alarm) : 0;
      resultRecordQuaternary.record = void 0 !== sfcVm.dataSource[numericValueSeptenary].record ? parseInt(sfcVm.dataSource[numericValueSeptenary].record) : 0;
      resultRecordQuaternary.recordInterval = void 0 !== sfcVm.dataSource[numericValueSeptenary].recordInterval ? parseInt(sfcVm.dataSource[numericValueSeptenary].recordInterval) : 0;
      resultRecordQuaternary.RecordType = void 0 !== sfcVm.dataSource[numericValueSeptenary].RecordType ? sfcVm.dataSource[numericValueSeptenary].RecordType : 0;
      resultRecordQuaternary.RecordDataCharge = void 0 !== sfcVm.dataSource[numericValueSeptenary].RecordDataCharge ? sfcVm.dataSource[numericValueSeptenary].RecordDataCharge : "";
      itemListSecondary.push(resultRecordQuaternary);
      resultRecordQuaternary = {};
    }
    var componentInstanceSeptenary = sfcVm;
    snmpApi.snmpmodelsavemib(itemListSecondary).then(function (responseQuinary?: DynamicValue) {
      responseQuinary.data.code == 0 ? (__message.success(componentInstanceSeptenary.$t("dataModel.saveSuccess")), componentInstanceSeptenary.getAllMibs()) : __message.error(componentInstanceSeptenary.$t("dataModel.saveFailed"));
      componentInstanceSeptenary.messageShowLoad = false;
    }).catch(function () {
      componentInstanceSeptenary.messageShowLoad = false;
      __message.error(componentInstanceSeptenary.$t("loginPage.serverError"), 3);
    });
  }
  function mibImport(fileValue) {
    if (sfcVm.dataSource = [], sfcVm.messageShowLoad = true, "done" === fileValue.file.status) {
      var responseValue = fileValue.file.response;
      if (__message.destroy(), responseValue.Code == 0) {
        var resultRecordQuinary: DynamicValue = {};
        if (null != responseValue.Nodes) {
          __message.success("".concat(fileValue.file.name, " ") + sfcVm.$t("dataModel.parseSuccess"));
          for (var numericValueOctonary = 0; numericValueOctonary < responseValue.Nodes.length; numericValueOctonary++) "Unknown" != responseValue.Nodes[numericValueOctonary].Access && null != responseValue.Nodes[numericValueOctonary].Oid && (resultRecordQuinary.key = numericValueOctonary.toString(), resultRecordQuinary.oidName = responseValue.Nodes[numericValueOctonary].Name, resultRecordQuinary.oidPath = responseValue.Nodes[numericValueOctonary].Oid.join(".") + ".0", null == responseValue.Nodes[numericValueOctonary].Type ? resultRecordQuinary.oidType = responseValue.Nodes[numericValueOctonary].Decl : resultRecordQuinary.oidType = responseValue.Nodes[numericValueOctonary].Type.BaseType, resultRecordQuinary.oidAuth = responseValue.Nodes[numericValueOctonary].Access, resultRecordQuinary.uuid = "", resultRecordQuinary.dataAlarm = 0, resultRecordQuinary.dataRecord = 0, resultRecordQuinary.dataRecordTime = 0, sfcVm.dataSource.push(resultRecordQuinary), resultRecordQuinary = {});
          sfcVm.cacheData = sfcVm.dataSource.map(function (entryItemSenary?: DynamicValue) {
            return mergeRecords({}, entryItemSenary);
          });
        } else __message.error("".concat(fileValue.file.name, " ") + sfcVm.$t("dataModel.parseFailed"));
      } else __message.error("".concat(fileValue.file.name, " ") + sfcVm.$t("dataModel.parseFailed"));
    }
    sfcVm.messageShowLoad = false;
  }
  function mibImportxml(fileValueSecondary) {
    if (sfcVm.dataSource = [], sfcVm.messageShowLoad = true, "done" === fileValueSecondary.file.status) {
      var responseValueSecondary = fileValueSecondary.file.response;
      if (__message.destroy(), responseValueSecondary.Code == 0) {
        var resultRecordSenary: DynamicValue = {};
        try {
          if (null != responseValueSecondary.Nodes && null != responseValueSecondary.Nodes.Instances) {
            __message.success("".concat(fileValueSecondary.file.name, " ") + sfcVm.$t("dataModel.parseSuccess"));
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
              sfcVm.dataSource.push(resultRecordSenary);
              resultRecordSenary = {};
            }
            sfcVm.cacheData = sfcVm.dataSource.map(function (entryItemSeptenary?: DynamicValue) {
              return mergeRecords({}, entryItemSeptenary);
            });
          } else __message.error("".concat(fileValueSecondary.file.name, " ") + sfcVm.$t("dataModel.parseFailed"));
        } catch (currentValueSecondary: DynamicValue) {
          __message.error("".concat(fileValueSecondary.file.name, " ") + sfcVm.$t("dataModel.parseFailed"));
        }
      } else __message.error("".concat(fileValueSecondary.file.name, " ") + sfcVm.$t("dataModel.parseFailed"));
    }
    sfcVm.messageShowLoad = false;
  }
  function getSingleModelDetail() {
    var componentInstanceOctonary = sfcVm,
      uuidRecord: Record<string, DynamicValue> = {
        uuid: sfcVm.$route.params.uid
      };
    sfcVm.messageShowLoad = true;
    snmpApi.snmpmodelget(uuidRecord).then(function (responseSenary?: DynamicValue) {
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
      }, 500);
    });
  }
  function onSubmit(event) {
    var componentInstanceNonary = sfcVm;
    event.preventDefault();
    sfcVm.form.validateFields(function (fieldValueSeptenary?: DynamicValue) {
      if (!fieldValueSeptenary) {
        componentInstanceNonary.logging = true;
        componentInstanceNonary.messageShowLoad = true;
        var uuidRecordSecondary: Record<string, DynamicValue> = {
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
  function afterLogin(responseSeptenary) {
    sfcVm.logging = false;
    responseSeptenary.data.code == 200 ? __message.success(sfcVm.$t("dataModel.editSuccess"), 3) : __message.error(sfcVm.$t("dataModel.editFailed"), 3);
    sfcVm.messageShowLoad = false;
  }
  function onBlackCLK() {
    sfcVm.$router.push("/DeviceModel/SnmpModel");
  }
  function handleSelectChange(fieldValueOctonary) {
    sfcVm.version = parseInt(fieldValueOctonary);
  }
  function deleteRecord() {
    var componentInstanceDenary = sfcVm;
    __confirm({
      content: componentInstanceDenary.$t("dataModel.deleteConfirm"),
      okText: componentInstanceDenary.$t("displayModel.ConfirmOk"),
      onOk: function () {
        if (componentInstanceDenary.selectDataTableUuid.length != 0) {
          componentInstanceDenary.messageShowLoad = true;
          var muidRecordQuaternary: Record<string, DynamicValue> = {
            muid: componentInstanceDenary.$route.params.uid,
            uuid: componentInstanceDenary.selectDataTableUuid
          };
          snmpApi.snmpmodeldeletemibs(muidRecordQuaternary).then(function (responseOctonary?: DynamicValue) {
            if (responseOctonary.data.code == 0) {
              __message.success(componentInstanceDenary.$t("dataModel.deleteSuccess"));
              for (var handleAction = function (fieldValueNonary?: DynamicValue) {
                  componentInstanceDenary.dataSource = componentInstanceDenary.dataSource.filter(function (entryItemOctonary?: DynamicValue) {
                    return entryItemOctonary.uuid !== componentInstanceDenary.selectDataTableUuid[fieldValueNonary];
                  });
                  componentInstanceDenary.selectedRows = componentInstanceDenary.selectedRows.filter(function (entryItemNonary?: DynamicValue) {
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
  function alarmCharge(fieldValueDenary) {
    sfcVm.alarmStatus = parseInt(fieldValueDenary);
    var componentInstanceAuxiliary = sfcVm;
    __nextTick(function () {
      componentInstanceAuxiliary.EditForm.setFieldsValue({
        AlarmLevel: "0"
      });
    });
  }
  function recordCharge(fieldValueAuxiliary) {
    sfcVm.recordStatus = parseInt(fieldValueAuxiliary);
  }
  function backToList() {
    sfcVm.$router.push("/DeviceModel/SnmpModel");
  }
  function chargeDataRecordType(fieldValueAlternate) {
    sfcVm.DataRecordType = parseInt(fieldValueAlternate);
  }
  const __state: Record<string, DynamicValue> = {
    get pagination() {return pagination.value;},
    set pagination(v: DynamicValue) {pagination.value = v;},
    get DataRecordType() {return DataRecordType.value;},
    set DataRecordType(v: DynamicValue) {DataRecordType.value = v;},
    get configurationModel() {return configurationModel.value;},
    set configurationModel(v: DynamicValue) {configurationModel.value = v;},
    get displayPageList() {return displayPageList.value;},
    set displayPageList(v: DynamicValue) {displayPageList.value = v;},
    get searchText() {return searchText.value;},
    set searchText(v: DynamicValue) {searchText.value = v;},
    get searchInput() {return searchInput.value;},
    set searchInput(v: DynamicValue) {searchInput.value = v;},
    get searchedColumn() {return searchedColumn.value;},
    set searchedColumn(v: DynamicValue) {searchedColumn.value = v;},
    get alarmStatus() {return alarmStatus.value;},
    set alarmStatus(v: DynamicValue) {alarmStatus.value = v;},
    get recordStatus() {return recordStatus.value;},
    set recordStatus(v: DynamicValue) {recordStatus.value = v;},
    get selectDataTableUuid() {return selectDataTableUuid.value;},
    set selectDataTableUuid(v: DynamicValue) {selectDataTableUuid.value = v;},
    get rowSelection() {return rowSelection.value;},
    set rowSelection(v: DynamicValue) {rowSelection.value = v;},
    get editVisible() {return editVisible.value;},
    set editVisible(v: DynamicValue) {editVisible.value = v;},
    get error() {return error.value;},
    set error(v: DynamicValue) {error.value = v;},
    get editingKey() {return editingKey.value;},
    set editingKey(v: DynamicValue) {editingKey.value = v;},
    get importUrl() {return importUrl.value;},
    set importUrl(v: DynamicValue) {importUrl.value = v;},
    get importXML() {return importXML.value;},
    set importXML(v: DynamicValue) {importXML.value = v;},
    get defaultTabKey() {return defaultTabKey.value;},
    set defaultTabKey(v: DynamicValue) {defaultTabKey.value = v;},
    get messageShowLoad() {return messageShowLoad.value;},
    set messageShowLoad(v: DynamicValue) {messageShowLoad.value = v;},
    get version() {return version.value;},
    set version(v: DynamicValue) {version.value = v;},
    get columns() {return columns.value;},
    set columns(v: DynamicValue) {columns.value = v;},
    get dataSource() {return dataSource.value;},
    set dataSource(v: DynamicValue) {dataSource.value = v;},
    get selectedRows() {return selectedRows.value;},
    set selectedRows(v: DynamicValue) {selectedRows.value = v;},
    get value() {return value.value;},
    set value(v: DynamicValue) {value.value = v;},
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
  const __refsList: Record<string, DynamicValue> = {};
  const __refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = __refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && __refsList[key]) {__refsList[key].value = value;return true;}return false;} });
  const __i18nProxy: DynamicValue = { get locale() {return __locale.value;}, set locale(v: DynamicValue) {__locale.value = v;}, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
  const sfcVm: DynamicValue = new Proxy(__state, {
    get(target, key) {
      if (typeof key !== "string") return undefined;
      if (key in target) return target[key];
      if (key === "$route") return __route;
      if (key === "$router") return __router;
      if (key === "$store") return __vuex.store;
      if (key === "$refs") return __refs;
      if (key === "$t") return __t;
      if (key === "$te") return __te;
      if (key === "$tc") return __t;
      if (key === "$i18n") return __i18nProxy;
      if (key === "$EventBus") return __eventBus;
      if (key === "$emit") return __emitDecl;
      if (key === "$form") return { createForm: () => __createLegacyForm() };
      return undefined;
    },
    set(target, key, value) {
      if (typeof key === "string") {
        const desc = Object.getOwnPropertyDescriptor(target, key);
        if (desc && desc.set) {(target as DynamicValue)[key] = value;return true;}
        if (!(key in target)) {target[key] = value;return true;}
      }
      return true;
    }
  });
  sfcVm.cacheData = itemList.map(function (entryItem?: DynamicValue) {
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
    onSelect: sfcVm.onDataTableSelect,
    onSelectAll: sfcVm.onDataTableSelectAll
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
    slotName: sfcVm.$t("dataModel.oidName"),
    scopedSlots: {
      filterDropdown: "filterDropdown",
      filterIcon: "filterIcon",
      customRender: "oidName",
      title: sfcVm.$t("dataModel.oidName")
    },
    width: "20%",
    dataIndex: "oidName",
    onFilter: function (toLowerCaseValue?: DynamicValue, oidNameValue?: DynamicValue) {
      return oidNameValue.oidName.toString().toLowerCase().includes(toLowerCaseValue.toLowerCase());
    },
    onFilterDropdownVisibleChange: function (itemValue?: DynamicValue) {
      itemValue && setTimeout(function () {
        componentInstance.searchInput.focus();
      }, 0);
    }
  }, {
    slotName: sfcVm.$t("dataModel.oidPath"),
    scopedSlots: {
      customRender: "oidPath",
      title: sfcVm.$t("dataModel.oidPath")
    },
    width: "25%",
    dataIndex: "oidPath"
  }, {
    slotName: sfcVm.$t("dataModel.oidType"),
    scopedSlots: {
      customRender: "oidType",
      title: sfcVm.$t("dataModel.oidType")
    },
    width: "10%",
    dataIndex: "oidType"
  }, {
    slotName: sfcVm.$t("dataModel.oidAuth"),
    scopedSlots: {
      customRender: "oidAuth",
      title: sfcVm.$t("dataModel.oidAuth")
    },
    width: "10%",
    dataIndex: "oidAuth"
  }, {
    slotName: sfcVm.$t("dataModel.DataUnit"),
    scopedSlots: {
      customRender: "dataUnit",
      title: sfcVm.$t("dataModel.DataUnit")
    },
    width: "10%",
    dataIndex: "dataUnit"
  }, {
    title: sfcVm.$t("dataModel.modelTableOpt"),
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
    sfcVm.getConfigurationModel();
    sfcVm.refreshRouteData();
  });
  __onActivated(function () {
    sfcVm._hasBeenActivated && sfcVm.refreshRouteData();
    sfcVm._hasBeenActivated = true;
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
    __state,
    __refsList,
    __refs,
    __i18nProxy,
    sfcVm,
  };
}

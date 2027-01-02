/* eslint-disable */
// Extracted setup logic for frontend/src/views/protocol/SnmpDetail.vue
import { ref, computed, watch, provide, onMounted, onActivated, onBeforeUnmount, onUnmounted, onUpdated, onDeactivated, nextTick } from "vue";
import { useRoute, useRouter, onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat } from "@/composables/usePiniaCompat";
import { message, confirm, notification } from "@/utils/feedback";
import { eventBus } from "@/utils/event-bus";
import { createLegacyForm } from "@/composables/useForm";
import { toArray } from "@/utils/common/collection";
import { mergeRecords } from "@/utils/common/collection";
import * as snmpApi from "@/api/services/SnmpApi";
import * as routes from "@/constants/Routes";
import * as uuidGenerator from "@/utils/modules/UuidGenerator";
import * as displayModelApi from "@/api/services/DisplayModelApi";
import type { DynamicValue } from "@/types/dynamic";
import { isSuccessCode } from "@/utils/response";
type Value = ReturnType<typeof JSON.parse>;

export function useProtocolSnmpDetailLogic(__emitDecl?: Value) {
  function __getPath(obj: Value, pathValue: string): Value {const parts: DynamicValue = pathValue.split(".");let cur: DynamicValue = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
  var itemList: Value[] = [];
  const __route: DynamicValue = useRoute();
  const __router: DynamicValue = useRouter();
  const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
  const __vuex: DynamicValue = createPiniaCompat();
  const __form_ref_form: DynamicValue = ref(null);
  const __form_ref_EditForm: DynamicValue = ref(null);
  const form: DynamicValue = createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, Value>;
  const EditForm: DynamicValue = createLegacyForm({ formRef: __form_ref_EditForm }) as unknown as Record<string, Value>;
  const pagination: DynamicValue = ref<Value>(undefined);
  const DataRecordType: DynamicValue = ref<Value>(undefined);
  const configurationModel: DynamicValue = ref<Value>(undefined);
  const displayPageList: DynamicValue = ref<Value>(undefined);
  const searchText: DynamicValue = ref<Value>(undefined);
  const searchInput: DynamicValue = ref<Value>(undefined);
  const searchedColumn: DynamicValue = ref<Value>(undefined);
  const alarmStatus: DynamicValue = ref<Value>(undefined);
  const recordStatus: DynamicValue = ref<Value>(undefined);
  const selectDataTableUuid: DynamicValue = ref<Value>(undefined);
  const rowSelection: DynamicValue = ref<Value>(undefined);
  const editVisible: DynamicValue = ref<Value>(undefined);
  const error: DynamicValue = ref<Value>(undefined);
  const editingKey: DynamicValue = ref<Value>(undefined);
  const importUrl: DynamicValue = ref<Value>(undefined);
  const importXML: DynamicValue = ref<Value>(undefined);
  const defaultTabKey: DynamicValue = ref<Value>(undefined);
  const messageShowLoad: DynamicValue = ref<Value>(undefined);
  const version: DynamicValue = ref<Value>(undefined);
  const columns: DynamicValue = ref<Value>(undefined);
  const dataSource: DynamicValue = ref<Value>(undefined);
  const selectedRows: DynamicValue = ref<Value>(undefined);
  const value: DynamicValue = ref<Value>(undefined);
  const desc: DynamicValue = computed(function () {
    return state.$t("pageDesc");
  });
  function refreshRouteData() {
    state.defaultTabKey = state.$route.params.tab;
    state.defaultTabKey == 1 ? state.getSingleModelDetail() : state.getAllMibs();
  }
  function beforeUpload() {
    message.loading({
      content: state.$t("dataModel.opcuaModel.ImportNodeIDLoading"),
      duration: 0
    });
  }
  function getConfigurationModel() {
    state.configurationModel = [];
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
          state.configurationModel.push(resultRecord);
          resultRecord = {};
        }
      }
    });
  }
  function GetDisplayPage(fieldValue?: DynamicValue) {
    var muidRecord: Record<string, Value> = {
        muid: fieldValue
      };
    displayModelApi.getDisplayModelLayerData(muidRecord).then(function (response?: DynamicValue) {
      if (state.displayPageList = [], isSuccessCode(response.data.code)) {
        var layerValue: DynamicValue = response && response.data && Array.isArray(response.data.layer) ? response.data.layer : [];
        if (layerValue.length > 0) for (var numericValue: DynamicValue = 0; numericValue < layerValue.length; numericValue++) {
          var resultRecord: DynamicValue = {};
          resultRecord.label = layerValue[numericValue].PageName;
          resultRecord.value = layerValue[numericValue].PageId;
          resultRecord.pageType = layerValue[numericValue].PageType;
          resultRecord.pageModelUuid = layerValue[numericValue].modelId;
          state.displayPageList.push(resultRecord);
        }
      }
    });
  }
  function handleSearch(fieldValue: Value, entryValue: Value, dataValue: Value) {
    entryValue();
    state.searchText = fieldValue[0];
    state.searchedColumn = dataValue;
  }
  function handleReset(optionValue: Value) {
    optionValue();
    state.searchText = "";
  }
  function findDataTableSelectIndex(inputValue: Value) {
    for (var numericValue: DynamicValue = 0; numericValue < state.selectDataTableUuid.length; numericValue++) if (state.selectDataTableUuid[numericValue] == inputValue) return numericValue;
    return -1;
  }
  function onDataTableSelect(recordData: Value, resultValue: Value, selectedValue: Value) {
    if (resultValue) state.selectDataTableUuid.push(recordData.uuid);else {
      var findDataTableSelectIndexValue: DynamicValue = state.findDataTableSelectIndex(recordData.uuid);
      -1 != findDataTableSelectIndexValue && state.selectDataTableUuid.splice(findDataTableSelectIndexValue, 1);
    }
  }
  function onDataTableSelectAll(cellValue: Value, lengthValue: Value, lengthValue2?: DynamicValue) {
    if (cellValue) for (var numericValue: DynamicValue = 0; numericValue < lengthValue.length; numericValue++) {
      -1 == state.findDataTableSelectIndex(lengthValue[numericValue].uuid) && state.selectDataTableUuid.push(lengthValue[numericValue].uuid);
    } else for (var numericValue2: DynamicValue = 0; numericValue2 < lengthValue2.length; numericValue2++) {
      var findDataTableSelectIndexValue: DynamicValue = state.findDataTableSelectIndex(lengthValue2[numericValue2].uuid);
      -1 != findDataTableSelectIndexValue && state.selectDataTableUuid.splice(findDataTableSelectIndexValue, 1);
    }
  }
  function onClose() {
    state.editVisible = false;
    state.messageShowLoad = false;
  }
  function getAllMibs() {
    var muidRecord: DynamicValue = {
      muid: state.$route.params.uid,
      type: 1
    };
    state.dataSource = [];
    state.messageShowLoad = true;
    snmpApi.snmpmodelgetmibs(muidRecord).then(function (response?: DynamicValue) {
      state.messageShowLoad = false;
      var mibsList: DynamicValue = response && response.data && Array.isArray(response.data.mibs) ? response.data.mibs : [];
      if (mibsList.length > 0) {
        for (var resultRecord: DynamicValue = {}, numericValue: DynamicValue = 0; numericValue < mibsList.length; numericValue++) {
          var mibItem: DynamicValue = mibsList[numericValue] || {};
          resultRecord.key = numericValue.toString();
          resultRecord.oidName = mibItem.name;
          resultRecord.oidPath = mibItem.oid;
          resultRecord.oidType = mibItem.type;
          resultRecord.oidAuth = mibItem.auth;
          resultRecord.uuid = mibItem.uuid;
          resultRecord.dataUnit = mibItem.unit;
          resultRecord.alarm = parseInt(mibItem.alarm);
          resultRecord.alarmLevel = mibItem.alarmLevel;
          resultRecord.AlarmMessage = mibItem.AlarmMessage;
          resultRecord.AlarmClearMessage = mibItem.AlarmClearMessage;
          resultRecord.conversionExpression = mibItem.conversionExpression;
          resultRecord.record = parseInt(mibItem.record);
          resultRecord.RecordType = parseInt(mibItem.RecordType);
          resultRecord.RecordDataCharge = mibItem.RecordDataCharge != null ? mibItem.RecordDataCharge.toString() : "";
          resultRecord.recordInterval = parseInt(mibItem.recordInterval != null ? mibItem.recordInterval.toString() : "0");
          state.dataSource.push(resultRecord);
          resultRecord = {};
        }
        state.cacheData = state.dataSource.map(function (entryItem?: DynamicValue) {
          return mergeRecords({}, entryItem);
        });
      }
    }).catch(function () {
      state.messageShowLoad = false;
    });
  }
  function handleChange(rowValue: Value, payloadValue: Value, fieldValue?: DynamicValue) {
    var computedValue: Value[] = toArray<Value>(state.dataSource),
      memberValue: DynamicValue = computedValue.filter(function (entryItem?: DynamicValue) {
        return payloadValue === entryItem.key;
      })[0];
    memberValue && (memberValue[fieldValue] = rowValue, state.dataSource = computedValue);
  }
  function selectChange(fieldValue?: DynamicValue, fieldValue2?: DynamicValue, fieldValue3?: DynamicValue) {
    var computedValue: DynamicValue = toArray<Value>(state.dataSource),
      memberValue: DynamicValue = computedValue.filter(function (entryItem?: DynamicValue) {
        return fieldValue2 === entryItem.key;
      })[0];
    memberValue && (memberValue[fieldValue3] = fieldValue, state.dataSource = computedValue);
  }
  function edit(recordItem: Value) {
    state.messageShowLoad = true;
    state.editingKey = recordItem.uuid;
    state.alarmStatus = parseInt(recordItem.alarm);
    state.recordStatus = parseInt(recordItem.record);
    state.ShowRegisterLoading = true;
    state.DataRecordType = recordItem.RecordType ? recordItem.RecordType : 0;
    recordItem.recordInterval == 0 && (recordItem.recordInterval = 1);
    setTimeout(function () {
      state.EditForm.setFieldsValue({
        name: recordItem.oidName,
        oid: recordItem.oidPath,
        dataType: recordItem.oidType,
        dataAuth: recordItem.oidAuth,
        dataUnit: recordItem.dataUnit,
        ConversionExpression: recordItem.conversionExpression
      });
      recordItem.alarm == 1 ? state.EditForm.setFieldsValue({
        dataAlarm: recordItem.alarm.toString(),
        AlarmLevel: void 0 !== recordItem.alarmLevel ? recordItem.alarmLevel.toString() : "",
        dataRecord: void 0 !== recordItem.record ? recordItem.record.toString() : "0",
        AlarmMessage: void 0 !== recordItem.AlarmMessage ? recordItem.AlarmMessage : "",
        AlarmClearMessage: void 0 !== recordItem.AlarmClearMessage ? recordItem.AlarmClearMessage : ""
      }) : recordItem.record == 1 ? state.EditForm.setFieldsValue({
        dataAlarm: void 0 !== recordItem.alarm ? recordItem.alarm.toString() : "0",
        dataRecord: recordItem.record.toString(),
        dataRecordType: void 0 !== recordItem.RecordType ? recordItem.RecordType.toString() : "",
        dataRecordChargeValue: void 0 !== recordItem.RecordDataCharge ? recordItem.RecordDataCharge.toString() : "",
        dataRecordTime: void 0 !== recordItem.recordInterval ? recordItem.recordInterval.toString() : ""
      }) : state.EditForm.setFieldsValue({
        dataRecord: recordItem.record ? recordItem.record.toString() : "0",
        dataAlarm: recordItem.alarm ? recordItem.alarm.toString() : "0"
      });
      state.messageShowLoad = false;
      state.ShowRegisterLoading = false;
    }, 500);
    state.editVisible = true;
  }
  function save() {
    state.EditForm.validateFields(function (fieldValue?: DynamicValue) {
      if (!fieldValue) {
        state.messageShowLoad = true;
        var muidRecord: DynamicValue = {
            muid: state.$route.params.uid,
            uuid: state.editingKey,
            editData: {
              name: state.EditForm.getFieldValue("name"),
              oid: state.EditForm.getFieldValue("oid"),
              auth: state.EditForm.getFieldValue("dataAuth"),
              type: state.EditForm.getFieldValue("dataType"),
              unit: state.EditForm.getFieldValue("dataUnit"),
              alarm: parseInt(state.EditForm.getFieldValue("dataAlarm")),
              alarmLevel: parseInt(state.EditForm.getFieldValue("AlarmLevel")),
              AlarmMessage: state.EditForm.getFieldValue("AlarmMessage"),
              AlarmClearMessage: state.EditForm.getFieldValue("AlarmClearMessage"),
              conversionExpression: state.EditForm.getFieldValue("ConversionExpression"),
              record: state.EditForm.getFieldValue("dataRecord") ? parseInt(state.EditForm.getFieldValue("dataRecord")) : 0,
              RecordType: state.EditForm.getFieldValue("dataRecordType") ? parseInt(state.EditForm.getFieldValue("dataRecordType")) : 0,
              recordInterval: state.EditForm.getFieldValue("dataRecordTime") ? parseInt(state.EditForm.getFieldValue("dataRecordTime")) : 0,
              RecordDataCharge: state.EditForm.getFieldValue("dataRecordChargeValue") ? state.EditForm.getFieldValue("dataRecordChargeValue").toString() : ""
            }
          },
          localValue: DynamicValue = state;
        snmpApi.modelDataEdit(muidRecord).then(function (response?: DynamicValue) {
          if (isSuccessCode(response.data.code)) {
            var computedValue: DynamicValue = toArray<Value>(localValue.dataSource),
              memberValue: DynamicValue = computedValue.filter(function (entryItem?: DynamicValue) {
                return localValue.editingKey === entryItem.uuid;
              })[0];
            memberValue && (memberValue.oidName = localValue.EditForm.getFieldValue("name"), memberValue.oidPath = localValue.EditForm.getFieldValue("oid"), memberValue.oidAuth = localValue.EditForm.getFieldValue("dataAuth"), memberValue.oidType = localValue.EditForm.getFieldValue("dataType"), memberValue.dataUnit = localValue.EditForm.getFieldValue("dataUnit"), memberValue.alarm = parseInt(localValue.EditForm.getFieldValue("dataAlarm")), memberValue.conversionExpression = localValue.EditForm.getFieldValue("ConversionExpression"), memberValue.alarmLevel = parseInt(localValue.EditForm.getFieldValue("AlarmLevel")), memberValue.AlarmMessage = localValue.EditForm.getFieldValue("AlarmMessage"), memberValue.AlarmClearMessage = localValue.EditForm.getFieldValue("AlarmClearMessage"), memberValue.record = parseInt(localValue.EditForm.getFieldValue("dataRecord")), memberValue.recordInterval = parseInt(localValue.EditForm.getFieldValue("dataRecordTime")), memberValue.RecordType = parseInt(localValue.EditForm.getFieldValue("dataRecordType")), memberValue.RecordDataCharge = localValue.EditForm.getFieldValue("dataRecordChargeValue") ? localValue.EditForm.getFieldValue("dataRecordChargeValue").toString() : "", localValue.dataSource = computedValue);
            message.success(localValue.$t("dataModel.saveSuccess"));
            localValue.editVisible = false;
          } else message.error(localValue.$t("dataModel.saveFailed"));
          localValue.messageShowLoad = false;
        }).finally(function () {
          localValue.messageShowLoad = false;
        });
      }
    });
  }
  function saveMibData() {
    var secondaryUuidList: Value[] = [];
    state.messageShowLoad = true;
    for (var numericValue: DynamicValue = 0; numericValue < state.dataSource.length; numericValue++) {
      var resultRecord: DynamicValue = {};
      resultRecord.muid = state.$route.params.uid;
      resultRecord.name = state.dataSource[numericValue].oidName;
      resultRecord.oid = state.dataSource[numericValue].oidPath;
      "" == state.dataSource[numericValue].uuid || void 0 === state.dataSource[numericValue].uuid ? resultRecord.uuid = (uuidGenerator.generateUuid as Value).v1() : resultRecord.uuid = state.dataSource[numericValue].uuid;
      resultRecord.auth = state.dataSource[numericValue].oidAuth;
      resultRecord.type = state.dataSource[numericValue].oidType;
      resultRecord.conversionExpression = void 0 !== state.dataSource[numericValue].conversionExpression ? state.dataSource[numericValue].conversionExpression : "";
      resultRecord.alarmLevel = void 0 !== state.dataSource[numericValue].alarmLevel ? state.dataSource[numericValue].alarmLevel : 0;
      resultRecord.AlarmClearMessage = void 0 !== state.dataSource[numericValue].AlarmClearMessage ? state.dataSource[numericValue].AlarmClearMessage : "";
      resultRecord.AlarmMessage = void 0 !== state.dataSource[numericValue].AlarmMessage ? state.dataSource[numericValue].AlarmMessage : "";
      resultRecord.alarm = void 0 !== state.dataSource[numericValue].alarm ? parseInt(state.dataSource[numericValue].alarm) : 0;
      resultRecord.record = void 0 !== state.dataSource[numericValue].record ? parseInt(state.dataSource[numericValue].record) : 0;
      resultRecord.recordInterval = void 0 !== state.dataSource[numericValue].recordInterval ? parseInt(state.dataSource[numericValue].recordInterval) : 0;
      resultRecord.RecordType = void 0 !== state.dataSource[numericValue].RecordType ? state.dataSource[numericValue].RecordType : 0;
      resultRecord.RecordDataCharge = void 0 !== state.dataSource[numericValue].RecordDataCharge ? state.dataSource[numericValue].RecordDataCharge : "";
      secondaryUuidList.push(resultRecord);
      resultRecord = {};
    }
    snmpApi.snmpmodelsavemib(secondaryUuidList).then(function (response?: DynamicValue) {
      isSuccessCode(response.data.code) ? (message.success(state.$t("dataModel.saveSuccess")), state.getAllMibs()) : message.error(state.$t("dataModel.saveFailed"));
      state.messageShowLoad = false;
    }).catch(function () {
      state.messageShowLoad = false;
      message.error(state.$t("loginPage.serverError"), 3);
    });
  }
  function mibImport(fileValue: Value) {
    if (state.dataSource = [], state.messageShowLoad = true, "done" === fileValue.file.status) {
      var responseValue: DynamicValue = fileValue.file.response;
      if (message.destroy(), responseValue.Code == 0) {
        var resultRecord: DynamicValue = {};
        if (null != responseValue.Nodes) {
          message.success("".concat(fileValue.file.name, " ") + state.$t("dataModel.parseSuccess"));
          for (var numericValue: DynamicValue = 0; numericValue < responseValue.Nodes.length; numericValue++) "Unknown" != responseValue.Nodes[numericValue].Access && null != responseValue.Nodes[numericValue].Oid && (resultRecord.key = numericValue.toString(), resultRecord.oidName = responseValue.Nodes[numericValue].Name, resultRecord.oidPath = responseValue.Nodes[numericValue].Oid.join(".") + ".0", null == responseValue.Nodes[numericValue].Type ? resultRecord.oidType = responseValue.Nodes[numericValue].Decl : resultRecord.oidType = responseValue.Nodes[numericValue].Type.BaseType, resultRecord.oidAuth = responseValue.Nodes[numericValue].Access, resultRecord.uuid = "", resultRecord.dataAlarm = 0, resultRecord.dataRecord = 0, resultRecord.dataRecordTime = 0, state.dataSource.push(resultRecord), resultRecord = {});
          state.cacheData = state.dataSource.map(function (entryItem?: DynamicValue) {
            return mergeRecords({}, entryItem);
          });
        } else message.error("".concat(fileValue.file.name, " ") + state.$t("dataModel.parseFailed"));
      } else message.error("".concat(fileValue.file.name, " ") + state.$t("dataModel.parseFailed"));
    }
    state.messageShowLoad = false;
  }
  function mibImportxml(fileValue?: DynamicValue) {
    if (state.dataSource = [], state.messageShowLoad = true, "done" === fileValue.file.status) {
      var responseValue: DynamicValue = fileValue.file.response;
      if (message.destroy(), responseValue.Code == 0) {
        var resultRecord: DynamicValue = {};
        try {
          if (null != responseValue.Nodes && null != responseValue.Nodes.Instances) {
            message.success("".concat(fileValue.file.name, " ") + state.$t("dataModel.parseSuccess"));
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
              state.dataSource.push(resultRecord);
              resultRecord = {};
            }
            state.cacheData = state.dataSource.map(function (entryItem?: DynamicValue) {
              return mergeRecords({}, entryItem);
            });
          } else message.error("".concat(fileValue.file.name, " ") + state.$t("dataModel.parseFailed"));
        } catch (fieldValue) {
          message.error("".concat(fileValue.file.name, " ") + state.$t("dataModel.parseFailed"));
        }
      } else message.error("".concat(fileValue.file.name, " ") + state.$t("dataModel.parseFailed"));
    }
    state.messageShowLoad = false;
  }
  function getSingleModelDetail() {
      var uuidRecord: Record<string, Value> = {
        uuid: state.$route.params.uid
      };
    state.messageShowLoad = true;
    snmpApi.snmpmodelget(uuidRecord).then(function (response?: DynamicValue) {
      var detailValue: DynamicValue = response && response.data ? response.data.data : undefined;
      if (!detailValue) {
        nextTick(function () {
          state.messageShowLoad = false;
        });
        return;
      }
      state.version = detailValue.version;
      state.GetDisplayPage(detailValue.configUid);
      nextTick(function () {
        state.messageShowLoad = false;
        state.form.setFieldsValue({
          name: detailValue.name,
          dec: detailValue.dec,
          configurationModel: detailValue.configUid,
          configurationPageUUID: detailValue.PageUUID,
          port: String(detailValue.port ?? ""),
          version: String(detailValue.version ?? ""),
          gatherNumber: String(detailValue.gatherNumber ?? "")
        });
        state.version != 3 ? state.form.setFieldsValue({
          writecomm: detailValue.writecomm,
          readcomm: detailValue.readcomm
        }) : state.form.setFieldsValue({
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
    event.preventDefault();
    state.form.validateFields(function (fieldValue?: DynamicValue) {
      if (!fieldValue) {
        state.logging = true;
        state.messageShowLoad = true;
        var uuidRecord: DynamicValue = {
          uuid: state.$route.params.uid,
          data: {
            name: state.form.getFieldValue("name"),
            dec: state.form.getFieldValue("dec"),
            configUid: state.form.getFieldValue("configurationModel"),
            PageUUID: state.form.getFieldValue("configurationPageUUID"),
            port: parseInt(state.form.getFieldValue("port")),
            version: parseInt(state.form.getFieldValue("version")),
            writecomm: state.form.getFieldValue("writecomm"),
            readcomm: state.form.getFieldValue("readcomm"),
            gatherNumber: parseInt(state.form.getFieldValue("gatherNumber")),
            snmpUserName: state.form.getFieldValue("snmpUserName"),
            snmpSecurityLevel: parseInt(state.form.getFieldValue("snmpSecurityLevel")),
            snmpAuthAlgorithm: parseInt(state.form.getFieldValue("snmpAuthAlgorithm")),
            snmpUserPassword: state.form.getFieldValue("snmpUserPassword"),
            snmpPrivacyAlgorithm: parseInt(state.form.getFieldValue("snmpPrivacyAlgorithm")),
            snmpPrivacyPassword: state.form.getFieldValue("snmpPrivacyPassword")
          }
        };
        snmpApi.snmpmodeledit(uuidRecord).then(state.afterLogin);
      }
    });
  }
  function afterLogin(response?: DynamicValue) {
    state.logging = false;
    isSuccessCode(response.data.code) ? message.success(state.$t("dataModel.editSuccess"), 3) : message.error(state.$t("dataModel.editFailed"), 3);
    state.messageShowLoad = false;
  }
  function onBlackCLK() {
    state.$router.push("/DeviceModel/SnmpModel");
  }
  function handleSelectChange(fieldValue?: DynamicValue) {
    state.version = parseInt(fieldValue);
  }
  function deleteRecord() {
    confirm({
      content: state.$t("dataModel.deleteConfirm"),
      okText: state.$t("displayModel.ConfirmOk"),
      onOk: function () {
        if (state.selectDataTableUuid.length != 0) {
          state.messageShowLoad = true;
          var muidRecord: DynamicValue = {
            muid: state.$route.params.uid,
            uuid: state.selectDataTableUuid
          };
          snmpApi.snmpmodeldeletemibs(muidRecord).then(function (response?: DynamicValue) {
            if (isSuccessCode(response.data.code)) {
              message.success(state.$t("dataModel.deleteSuccess"));
              for (var handleAction: DynamicValue = function (fieldValue?: DynamicValue) {
                  state.dataSource = state.dataSource.filter(function (entryItem?: DynamicValue) {
                    return entryItem.uuid !== state.selectDataTableUuid[fieldValue];
                  });
                  state.selectedRows = state.selectedRows.filter(function (entryItem?: DynamicValue) {
                    return entryItem.uuid !== state.selectDataTableUuid[fieldValue];
                  });
                }, numericValue: DynamicValue = 0; numericValue < state.selectDataTableUuid.length; numericValue++) handleAction(numericValue);
              state.selectDataTableUuid = [];
            } else message.error(state.$t("dataModel.deleteFailed"));
            state.messageShowLoad = false;
          });
        }
      },
      cancelText: state.$t("displayModel.ConfirmCancel"),
      onCancel: function () {}
    });
  }
  function alarmCharge(fieldValue?: DynamicValue) {
    state.alarmStatus = parseInt(fieldValue);
    nextTick(function () {
      state.EditForm.setFieldsValue({
        AlarmLevel: "0"
      });
    });
  }
  function recordCharge(fieldValue?: DynamicValue) {
    state.recordStatus = parseInt(fieldValue);
  }
  function backToList() {
    state.$router.push("/DeviceModel/SnmpModel");
  }
  function chargeDataRecordType(fieldValue?: DynamicValue) {
    state.DataRecordType = parseInt(fieldValue);
  }
  const state: Record<string, Value> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => createLegacyForm() }; }, 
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
  const refsList: Record<string, Value> = {};
  const refs: DynamicValue = new Proxy({}, { get(_target?: DynamicValue, key?: DynamicValue) {if (typeof key !== "string") return undefined;const holder: DynamicValue = refsList[key];return holder ? holder.value : undefined;}, set(_target?: DynamicValue, key?: DynamicValue, value?: DynamicValue) {if (typeof key === "string" && refsList[key]) {refsList[key].value = value;return true;}return false;} });
  const __i18nProxy: Value = { get locale() { return __locale.value; }, set locale(v: Value) { __locale.value = v; }, t: (...args: Value[]) => (__t as Value)(...args) };
  state.cacheData = itemList.map(function (entryItem?: Value) {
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
    onSelect: state.onDataTableSelect,
    onSelectAll: state.onDataTableSelectAll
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
    slotName: state.$t("dataModel.oidName"),
    scopedSlots: {
      filterDropdown: "filterDropdown",
      filterIcon: "filterIcon",
      customRender: "oidName",
      title: state.$t("dataModel.oidName")
    },
    width: "20%",
    dataIndex: "oidName",
    onFilter: function (toLowerCaseValue?: Value, oidNameValue?: Value) {
      return oidNameValue.oidName.toString().toLowerCase().includes(toLowerCaseValue.toLowerCase());
    },
    onFilterDropdownVisibleChange: function (itemValue?: Value) {
      itemValue && setTimeout(function () {
        state.searchInput.focus();
      }, 0);
    }
  }, {
    slotName: state.$t("dataModel.oidPath"),
    scopedSlots: {
      customRender: "oidPath",
      title: state.$t("dataModel.oidPath")
    },
    width: "25%",
    dataIndex: "oidPath"
  }, {
    slotName: state.$t("dataModel.oidType"),
    scopedSlots: {
      customRender: "oidType",
      title: state.$t("dataModel.oidType")
    },
    width: "10%",
    dataIndex: "oidType"
  }, {
    slotName: state.$t("dataModel.oidAuth"),
    scopedSlots: {
      customRender: "oidAuth",
      title: state.$t("dataModel.oidAuth")
    },
    width: "10%",
    dataIndex: "oidAuth"
  }, {
    slotName: state.$t("dataModel.DataUnit"),
    scopedSlots: {
      customRender: "dataUnit",
      title: state.$t("dataModel.DataUnit")
    },
    width: "10%",
    dataIndex: "dataUnit"
  }, {
    title: state.$t("dataModel.modelTableOpt"),
    width: "15%",
    scopedSlots: {
      customRender: "action"
    }
  }];
  dataSource.value = itemList;
  selectedRows.value = [];
  value.value = 1;
  (EditForm as unknown as {setInitialValues(v: Record<string, unknown>): void;}).setInitialValues({ "dataRecordType": '0' });
  onMounted(function () {
    state.getConfigurationModel();
    state.refreshRouteData();
  });
  onActivated(function () {
    state._hasBeenActivated && state.refreshRouteData();
    state._hasBeenActivated = true;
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
    refsList,
    refs,
    __i18nProxy,
    state,
  };
}

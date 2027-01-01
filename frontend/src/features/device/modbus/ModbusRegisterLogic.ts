/* eslint-disable */
// Extracted setup logic for frontend/src/views/device/ModbusRegister.vue
import { ref as __ref, computed as __computed, watch as __watch, provide as __provide, onMounted as __onMounted, onActivated as __onActivated, onBeforeUnmount as __onBeforeUnmount, onUnmounted as __onUnmounted, onUpdated as __onUpdated, onDeactivated as __onDeactivated, nextTick as __nextTick } from "vue";
import { useRoute as __useRoute, useRouter as __useRouter, onBeforeRouteLeave as __onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat as __createPiniaCompat } from "@/composables/usePiniaCompat";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { eventBus as __eventBus } from "@/utils/event-bus";
import { createLegacyForm as __createLegacyForm } from "@/composables/useForm";
import { toArray } from "@/utils/common/collection";
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
import { typeOfValue } from "@/utils/common/collection";
import * as modbusApi from "@/api/services/ModbusApi";
import * as routes from "@/constants/Routes";
import * as excelExportUtils from "@/utils/modules/ExcelExportUtils";
import type { DynamicValue } from "@/types/dynamic";
type Value = ReturnType<typeof JSON.parse>;

export function useDeviceModbusRegisterLogic(__emitDecl?: Value) {
  function __getPath(obj: Value, pathValue: string): Value {const parts: DynamicValue = pathValue.split(".");let cur: DynamicValue = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
  var itemList: Value[] = [];
  const __route: DynamicValue = __useRoute();
  const __router: DynamicValue = __useRouter();
  const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
  const __vuex: DynamicValue = __createPiniaCompat();
  const __form_ref_EditForm: DynamicValue = __ref(null);
  const __form_ref_RegisterForm: DynamicValue = __ref(null);
  const EditForm: DynamicValue = __createLegacyForm({ formRef: __form_ref_EditForm }) as unknown as Record<string, Value>;
  const RegisterForm: DynamicValue = __createLegacyForm({ formRef: __form_ref_RegisterForm }) as unknown as Record<string, Value>;
  const isEditRegisterTrue: DynamicValue = __ref<Value>(undefined);
  const isEditTrue: DynamicValue = __ref<Value>(undefined);
  const pagination: DynamicValue = __ref<Value>(undefined);
  const localUpgradeUrl: DynamicValue = __ref<Value>(undefined);
  const DataRecordType: DynamicValue = __ref<Value>(undefined);
  const dataRecordExactlyInterval: DynamicValue = __ref<Value>(undefined);
  const registerGroupListTable: DynamicValue = __ref<Value>(undefined);
  const error: DynamicValue = __ref<Value>(undefined);
  const ShowRegisterLoading: DynamicValue = __ref<Value>(undefined);
  const alarmStatus: DynamicValue = __ref<Value>(undefined);
  const recordStatus: DynamicValue = __ref<Value>(undefined);
  const searchText: DynamicValue = __ref<Value>(undefined);
  const searchInput: DynamicValue = __ref<Value>(undefined);
  const searchedColumn: DynamicValue = __ref<Value>(undefined);
  const selectDataTableUuid: DynamicValue = __ref<Value>(undefined);
  const rowSelection: DynamicValue = __ref<Value>(undefined);
  const registerUUID: DynamicValue = __ref<Value>(undefined);
  const RegisterVisible: DynamicValue = __ref<Value>(undefined);
  const editVisible: DynamicValue = __ref<Value>(undefined);
  const messageShowLoad: DynamicValue = __ref<Value>(undefined);
  const RegisterMessageShowLoad: DynamicValue = __ref<Value>(undefined);
  const json_fields_cn: DynamicValue = __ref<Value>(undefined);
  const json_meta: DynamicValue = __ref<Value>(undefined);
  const exportName: DynamicValue = __ref<Value>(undefined);
  const columns: DynamicValue = __ref<Value>(undefined);
  const registerGroupColumns: DynamicValue = __ref<Value>(undefined);
  const dataSource: DynamicValue = __ref<Value>(undefined);
  const dataType: DynamicValue = __ref<Value>(undefined);
  const registerGroupDataSource: DynamicValue = __ref<Value>(undefined);
  const selectedRows: DynamicValue = __ref<Value>(undefined);
  function handleExport() {
    var componentInstance: DynamicValue = __state;
    return runTask(getTaskRuntime().mark(function resolveValue() {
      var localValue: Value;
      return getTaskRuntime().wrap(function (prevValue?: Value) {
        for (;;) switch (prevValue.prev = prevValue.next) {
          case 0:
            return localValue = componentInstance.dataSource.map(function (entryItem?: Value) {
              var resultRecord: Value = {};
              for (var fieldValue in componentInstance.json_fields_cn) {
                var localValue2Value: DynamicValue = componentInstance.json_fields_cn[fieldValue];
                if ("string" == typeof localValue2Value) resultRecord[fieldValue] = entryItem[localValue2Value];else {
                  if ("object" === typeOfValue(localValue2Value) && localValue2Value.field) {
                    var memberValue: DynamicValue = entryItem[localValue2Value.field];
                    localValue2Value.callback ? resultRecord[fieldValue] = localValue2Value.callback(memberValue) : resultRecord[fieldValue] = memberValue;
                  }
                }
              }
              return resultRecord;
            }), prevValue.next = 3, excelExportUtils.cloneExportDescriptor(localValue, componentInstance.json_fields_cn, componentInstance.exportName, "", false);
          case 3:
          case "end":
            return prevValue.stop();
        }
      }, resolveValue);
    }))();
  }
  function isSpec(optionValue: Value) {
    return /[~!@#$%^&*<>|'-]/gi.test(optionValue);
  }
  function isValidateTxtNonSpec(inputValue: Value, charAtValue: Value, resultValue: Value) {
    if (null != charAtValue && "" !== charAtValue) {
      var charAtValue2: DynamicValue = charAtValue.charAt(0);
      __state.isSpec(charAtValue) || -1 !== charAtValue.indexOf(" ") || !isNaN(parseFloat(charAtValue2)) && isFinite(charAtValue2) ? resultValue(new Error(__state.$t("status.noSpecialCharOrSpace"))) : resultValue();
    } else resultValue();
  }
  function handleSearch(selectedValue: Value, cellValue: Value, rowValue: Value) {
    cellValue();
    __state.searchText = selectedValue[0];
    __state.searchedColumn = rowValue;
  }
  function handleReset(payloadValue: Value) {
    payloadValue();
    __state.searchText = "";
  }
  function localUpgradeCharge(fileValue: Value) {
    if (__state.dataSource = [], __state.messageShowLoad = true, "done" === fileValue.file.status) {
      var responseValue: DynamicValue = fileValue.file.response;
      responseValue.Code == 0 ? (__message.success("".concat(fileValue.file.name, " ") + __state.$t("dataModel.importSuccess")), __state.registerAddressList(__state.registerUUID)) : -2 == responseValue.Code ? __message.error("".concat(fileValue.file.name, " ") + __state.$t("dataModel.FormatError")) : __message.error("".concat(fileValue.file.name, " ") + __state.$t("SystemUpgrade.UpgradeFileSaveError"));
    } else fileValue.file.status;
    __state.messageShowLoad = false;
  }
  function onCellChange(recordItem: Value, event: Value) {
    var entityRecord: Record<string, Value> = {
        uuid: recordItem.uuid,
        name: event.target.value,
        auth: recordItem.auth,
        type: recordItem.type,
        ByteOrder: recordItem.ByteOrder,
        unit: recordItem.unit,
        conversionExpression: recordItem.conversionExpression,
        alarm: recordItem.alarm,
        alarmLevel: recordItem.alarmLevel,
        AlarmMessage: recordItem.AlarmMessage,
        AlarmClearMessage: recordItem.AlarmClearMessage,
        record: recordItem.record,
        RecordType: recordItem.RecordType,
        recordInterval: recordItem.recordInterval,
        RecordDataCharge: recordItem.RecordDataCharge
      },
      componentInstance: DynamicValue = __state;
    modbusApi.modbusModelRegisterEdit(entityRecord).then(function (response?: Value) {
      if (response.data.code == 200) {
        var computedValue: Value[] = toArray<Value>(componentInstance.dataSource),
          memberValue: DynamicValue = computedValue.filter(function (entryItem?: DynamicValue) {
            return componentInstance.editingKey === entryItem.uuid;
          })[0];
        memberValue && (memberValue.name = event.target.value, memberValue.auth = recordItem.auth, memberValue.type = recordItem.type, memberValue.ByteOrder = recordItem.ByteOrder, memberValue.unit = recordItem.unit, memberValue.conversionExpression = recordItem.conversionExpression, memberValue.alarm = recordItem.alarm, memberValue.alarmLevel = recordItem.alarmLevel, memberValue.AlarmMessage = recordItem.AlarmMessage, memberValue.AlarmClearMessage = recordItem.AlarmClearMessage, memberValue.record = recordItem.record, memberValue.RecordType = recordItem.RecordType, memberValue.recordInterval = recordItem.recordInterval, memberValue.RecordDataCharge = recordItem.RecordDataCharge, componentInstance.dataSource = computedValue);
        componentInstance.editVisible = false;
      } else __message.error(componentInstance.$t("dataModel.saveFailed"));
    });
  }
  function changeDataType(fieldValue?: DynamicValue) {
    __state.dataType = fieldValue;
  }
  function onClose() {
    __state.editVisible = false;
  }
  function findDataTableSelectIndex(fieldValue?: DynamicValue) {
    for (var numericValue: DynamicValue = 0; numericValue < __state.selectDataTableUuid.length; numericValue++) if (__state.selectDataTableUuid[numericValue] == fieldValue) return numericValue;
    return -1;
  }
  function onDataTableSelect(recordInfo: Value, fieldValue?: DynamicValue, fieldValue2?: DynamicValue) {
    if (fieldValue) __state.selectDataTableUuid.push(recordInfo.uuid);else {
      var findDataTableSelectIndexValue: DynamicValue = __state.findDataTableSelectIndex(recordInfo.uuid);
      -1 != findDataTableSelectIndexValue && __state.selectDataTableUuid.splice(findDataTableSelectIndexValue, 1);
    }
  }
  function onDataTableSelectAll(fieldValue?: DynamicValue, lengthValue?: Value, lengthValue2?: DynamicValue) {
    if (fieldValue) for (var numericValue: DynamicValue = 0; numericValue < lengthValue.length; numericValue++) {
      -1 == __state.findDataTableSelectIndex(lengthValue[numericValue].uuid) && __state.selectDataTableUuid.push(lengthValue[numericValue].uuid);
    } else for (var numericValue2: DynamicValue = 0; numericValue2 < lengthValue2.length; numericValue2++) {
      var findDataTableSelectIndexValue: DynamicValue = __state.findDataTableSelectIndex(lengthValue2[numericValue2].uuid);
      -1 != findDataTableSelectIndexValue && __state.selectDataTableUuid.splice(findDataTableSelectIndexValue, 1);
    }
  }
  function addRegister() {
    __state.isEditRegisterTrue = false;
    __state.editVisible = true;
  }
  function edit(recordEntry: Value) {
    var componentInstance: DynamicValue = __state;
    __state.isEditRegisterTrue = true;
    __state.editingKey = recordEntry.uuid;
    __state.alarmStatus = recordEntry.alarm;
    __state.recordStatus = recordEntry.record;
    __state.ShowRegisterLoading = true;
    __state.DataRecordType = recordEntry.RecordType;
    recordEntry.recordInterval == 0 && (recordEntry.recordInterval = 1);
    __state.dataType = recordEntry.type;
    setTimeout(function () {
      componentInstance.EditForm.setFieldsValue({
        name: recordEntry.name,
        registerAddress: recordEntry.registerAddress.toString(),
        dataType: recordEntry.type,
        dataAuth: recordEntry.auth,
        dataUnit: recordEntry.unit,
        NodeIDDec: recordEntry.Description,
        FloatAccuracy: recordEntry.FloatAccuracy,
        ConversionExpression: recordEntry.conversionExpression
      });
      "Long" != recordEntry.type && "Float" != recordEntry.type && "Float64" != recordEntry.type && "Long64" != recordEntry.type || componentInstance.EditForm.setFieldsValue({
        ByteOrder: recordEntry.ByteOrder
      });
      recordEntry.alarm == 1 ? componentInstance.EditForm.setFieldsValue({
        dataAlarm: recordEntry.alarm.toString(),
        AlarmLevel: recordEntry.alarmLevel.toString(),
        dataRecord: recordEntry.record.toString(),
        AlarmMessage: recordEntry.AlarmMessage,
        AlarmClearMessage: recordEntry.AlarmClearMessage
      }) : recordEntry.record == 1 ? componentInstance.EditForm.setFieldsValue({
        dataAlarm: recordEntry.alarm.toString(),
        dataRecord: recordEntry.record.toString(),
        dataRecordType: recordEntry.RecordType.toString(),
        dataRecordChargeValue: recordEntry.RecordDataCharge.toString(),
        dataRecordExactlyInterval: void 0 !== recordEntry.RecordDataTimely ? recordEntry.RecordDataTimely.toString() : "",
        dataRecordTime: recordEntry.recordInterval.toString()
      }) : componentInstance.EditForm.setFieldsValue({
        dataRecord: recordEntry.record.toString(),
        dataAlarm: recordEntry.alarm.toString()
      });
      componentInstance.ShowRegisterLoading = false;
    }, 1000);
    __state.editVisible = true;
  }
  function save() {
    var componentInstance: DynamicValue = __state;
    if (__state.isEditRegisterTrue) __state.EditForm.validateFields(function (fieldValue?: DynamicValue) {
      if (!fieldValue) {
        var entityRecord: DynamicValue = {
            uuid: componentInstance.editingKey,
            name: componentInstance.EditForm.getFieldValue("name"),
            registerAddress: parseInt(componentInstance.EditForm.getFieldValue("registerAddress")),
            auth: componentInstance.EditForm.getFieldValue("dataAuth"),
            type: componentInstance.EditForm.getFieldValue("dataType"),
            ByteOrder: componentInstance.EditForm.getFieldValue("ByteOrder"),
            unit: componentInstance.EditForm.getFieldValue("dataUnit"),
            conversionExpression: componentInstance.EditForm.getFieldValue("ConversionExpression"),
            alarm: parseInt(componentInstance.EditForm.getFieldValue("dataAlarm")),
            alarmLevel: parseInt(componentInstance.EditForm.getFieldValue("AlarmLevel")),
            AlarmMessage: componentInstance.EditForm.getFieldValue("AlarmMessage"),
            AlarmClearMessage: componentInstance.EditForm.getFieldValue("AlarmClearMessage"),
            record: parseInt(componentInstance.EditForm.getFieldValue("dataRecord")),
            RecordType: parseInt(componentInstance.EditForm.getFieldValue("dataRecordType")),
            recordInterval: parseInt(componentInstance.EditForm.getFieldValue("dataRecordTime")),
            FloatAccuracy: componentInstance.EditForm.getFieldValue("FloatAccuracy"),
            RecordDataCharge: componentInstance.EditForm.getFieldValue("dataRecordChargeValue") ? componentInstance.EditForm.getFieldValue("dataRecordChargeValue").toString() : "",
            RecordDataTimely: componentInstance.EditForm.getFieldValue("dataRecordExactlyInterval") ? componentInstance.EditForm.getFieldValue("dataRecordExactlyInterval").toString() : ""
          },
          fieldValue2: DynamicValue = componentInstance;
        modbusApi.modbusModelRegisterEdit(entityRecord).then(function (response?: DynamicValue) {
          if (response.data.code == 200) {
            var computedValue: DynamicValue = toArray<Value>(fieldValue2.dataSource),
              memberValue: DynamicValue = computedValue.filter(function (entryItem?: DynamicValue) {
                return fieldValue2.editingKey === entryItem.uuid;
              })[0];
            memberValue && (memberValue.name = fieldValue2.EditForm.getFieldValue("name"), memberValue.registerAddress = fieldValue2.EditForm.getFieldValue("registerAddress"), memberValue.auth = fieldValue2.EditForm.getFieldValue("dataAuth"), memberValue.type = fieldValue2.EditForm.getFieldValue("dataType"), memberValue.ByteOrder = fieldValue2.EditForm.getFieldValue("ByteOrder"), memberValue.unit = fieldValue2.EditForm.getFieldValue("dataUnit"), memberValue.conversionExpression = fieldValue2.EditForm.getFieldValue("ConversionExpression"), memberValue.alarm = parseInt(fieldValue2.EditForm.getFieldValue("dataAlarm")), memberValue.alarmLevel = parseInt(fieldValue2.EditForm.getFieldValue("AlarmLevel")), memberValue.AlarmMessage = fieldValue2.EditForm.getFieldValue("AlarmMessage"), memberValue.AlarmClearMessage = fieldValue2.EditForm.getFieldValue("AlarmClearMessage"), memberValue.record = parseInt(fieldValue2.EditForm.getFieldValue("dataRecord")), memberValue.RecordType = parseInt(fieldValue2.EditForm.getFieldValue("dataRecordType")), memberValue.recordInterval = parseInt(fieldValue2.EditForm.getFieldValue("dataRecordTime")), memberValue.FloatAccuracy = fieldValue2.EditForm.getFieldValue("FloatAccuracy"), memberValue.RecordDataCharge = fieldValue2.EditForm.getFieldValue("dataRecordChargeValue") ? fieldValue2.EditForm.getFieldValue("dataRecordChargeValue").toString() : "", memberValue.RecordDataTimely = fieldValue2.EditForm.getFieldValue("dataRecordExactlyInterval") ? fieldValue2.EditForm.getFieldValue("dataRecordExactlyInterval").toString() : "", fieldValue2.dataSource = computedValue);
            __message.success(fieldValue2.$t("dataModel.saveSuccess"));
            fieldValue2.editVisible = false;
          } else __message.error(fieldValue2.$t("dataModel.saveFailed"));
        });
      }
    });else {
      var componentInstance2: DynamicValue = __state;
      __state.EditForm.validateFields(function (fieldValue?: DynamicValue) {
        if (!fieldValue) {
          var registerGroupUuidRecord: Record<string, Value> = {
            registerGroupUuid: componentInstance.registerUUID,
            muid: componentInstance.$route.params.uid,
            name: componentInstance.EditForm.getFieldValue("name"),
            registerAddress: parseInt(componentInstance.EditForm.getFieldValue("registerAddress")),
            auth: componentInstance.EditForm.getFieldValue("dataAuth"),
            type: componentInstance.EditForm.getFieldValue("dataType"),
            ByteOrder: componentInstance.EditForm.getFieldValue("ByteOrder"),
            unit: componentInstance.EditForm.getFieldValue("dataUnit"),
            conversionExpression: componentInstance.EditForm.getFieldValue("ConversionExpression"),
            alarm: parseInt(componentInstance.EditForm.getFieldValue("dataAlarm")),
            alarmLevel: parseInt(componentInstance.EditForm.getFieldValue("AlarmLevel")),
            AlarmMessage: componentInstance.EditForm.getFieldValue("AlarmMessage"),
            AlarmClearMessage: componentInstance.EditForm.getFieldValue("AlarmClearMessage"),
            record: parseInt(componentInstance.EditForm.getFieldValue("dataRecord")),
            RecordType: parseInt(componentInstance.EditForm.getFieldValue("dataRecordType")),
            recordInterval: parseInt(componentInstance.EditForm.getFieldValue("dataRecordTime")),
            FloatAccuracy: componentInstance.EditForm.getFieldValue("FloatAccuracy"),
            RecordDataCharge: componentInstance.EditForm.getFieldValue("dataRecordChargeValue") ? componentInstance.EditForm.getFieldValue("dataRecordChargeValue").toString() : "",
            RecordDataTimely: componentInstance.EditForm.getFieldValue("dataRecordExactlyInterval") ? componentInstance.EditForm.getFieldValue("dataRecordExactlyInterval").toString() : ""
          };
          modbusApi.modbusModelRegisterAdd(registerGroupUuidRecord).then(function (response?: DynamicValue) {
            response.data.code == 200 ? (componentInstance2.registerAddressList(componentInstance2.registerUUID), __message.success(componentInstance2.$t("dataModel.saveSuccess")), componentInstance2.editVisible = false) : __message.error(componentInstance2.$t("dataModel.saveFailed"));
          });
        }
      });
    }
  }
  function addRegisterGroup() {
    var componentInstance: DynamicValue = __state;
    __state.isEditTrue ? __state.RegisterForm.validateFields(function (fieldValue?: DynamicValue) {
      if (!fieldValue) {
        var entityRecord: DynamicValue = {
            uuid: componentInstance.registerUUID,
            name: componentInstance.RegisterForm.getFieldValue("RegisterGroupName"),
            function: parseInt(componentInstance.RegisterForm.getFieldValue("RegisterFunction")),
            registerStart: parseInt(componentInstance.RegisterForm.getFieldValue("RegisterStartAddress")),
            registerCount: parseInt(componentInstance.RegisterForm.getFieldValue("RegisterCount"))
          },
          patternValue: DynamicValue = new RegExp(/^[0-9]*$/);
        if (!patternValue.test(entityRecord.registerCount) || !patternValue.test(entityRecord.registerStart)) return void __message.error(componentInstance.$t("dataModel.modbusModel.MustBeNumber"));
        if (entityRecord.registerCount > 125 || entityRecord.registerCount <= 0 || !patternValue.test(entityRecord.registerCount) || !patternValue.test(entityRecord.registerStart)) return void __message.error(componentInstance.$t("dataModel.modbusModel.RegisterQuantityError"));
        componentInstance.RegisterVisible = false;
        var fieldValue2: DynamicValue = componentInstance;
        componentInstance.messageShowLoad = true;
        modbusApi.modbusModelRegisterGroupEdit(entityRecord).then(function (response?: DynamicValue) {
          fieldValue2.messageShowLoad = false;
          response.data.code == 2002 ? (fieldValue2.registerGroupList(), __message.success(fieldValue2.$t("dataModel.saveSuccess"))) : response.data.code == 2001 ? __message.error(fieldValue2.$t("dataModel.modbusModel.RegisterExist")) : __message.error(fieldValue2.$t("dataModel.saveFailed"));
        }).catch(function () {
          fieldValue2.messageShowLoad = false;
          __message.error(fieldValue2.$t("loginPage.serverError"), 3);
        });
      }
    }) : __state.RegisterForm.validateFields(function (fieldValue?: DynamicValue) {
      if (!fieldValue) {
        var muidRecord: Record<string, Value> = {
            muid: componentInstance.$route.params.uid,
            name: componentInstance.RegisterForm.getFieldValue("RegisterGroupName"),
            function: parseInt(componentInstance.RegisterForm.getFieldValue("RegisterFunction")),
            registerStart: parseInt(componentInstance.RegisterForm.getFieldValue("RegisterStartAddress")),
            registerCount: parseInt(componentInstance.RegisterForm.getFieldValue("RegisterCount"))
          },
          patternValue: DynamicValue = new RegExp(/^[0-9]*$/);
        if (!patternValue.test(muidRecord.registerCount) || !patternValue.test(muidRecord.registerStart)) return void __message.error(componentInstance.$t("dataModel.modbusModel.MustBeNumber"));
        if (muidRecord.registerCount > 125 || muidRecord.registerCount <= 0 || !patternValue.test(muidRecord.registerCount) || !patternValue.test(muidRecord.registerStart)) return void __message.error(componentInstance.$t("dataModel.modbusModel.RegisterQuantityError"));
        componentInstance.RegisterVisible = false;
        var fieldValue2: DynamicValue = componentInstance;
        componentInstance.messageShowLoad = true;
        modbusApi.modbusModelRegisterGroupAdd(muidRecord).then(function (response?: DynamicValue) {
          fieldValue2.messageShowLoad = false;
          response.data.code == 2002 ? (fieldValue2.registerGroupList(), __message.success(fieldValue2.$t("dataModel.saveSuccess"))) : response.data.code == 2001 ? __message.error(fieldValue2.$t("dataModel.modbusModel.RegisterExist")) : __message.error(fieldValue2.$t("dataModel.saveFailed"));
        }).catch(function () {
          fieldValue2.messageShowLoad = false;
          __message.error(fieldValue2.$t("loginPage.serverError"), 3);
        });
      }
    });
  }
  function registerGroupList() {
    var componentInstance: DynamicValue = __state;
    __state.messageShowLoad = true;
    componentInstance.registerGroupDataSource = [];
    var muidRecord: DynamicValue = {
      muid: __state.$route.params.uid
    };
    modbusApi.modbusModelRegisterGroupList(muidRecord).then(function (response?: DynamicValue) {
      componentInstance.messageShowLoad = false;
      componentInstance.registerGroupDataSource = null == response.data.list ? [] : response.data.list;
    });
  }
  function deleteRegisterGroupRecord(fieldValue?: DynamicValue) {
    var componentInstance: DynamicValue = __state,
      uuidRecord: Record<string, Value> = {
        uuid: fieldValue
      };
    __state.messageShowLoad = true;
    modbusApi.modbusModelRegisterGroupDel(uuidRecord).then(function (response?: DynamicValue) {
      response.data.code == 0 ? (componentInstance.registerGroupDataSource = componentInstance.registerGroupDataSource.filter(function (entryItem?: DynamicValue) {
        return entryItem.uuid !== fieldValue;
      }), componentInstance.selectedRows = componentInstance.selectedRows.filter(function (entryItem?: DynamicValue) {
        return entryItem.uuid !== fieldValue;
      }), __message.success(componentInstance.$t("dataModel.modbusModel.RegisterDeLSuccess"))) : response.data.code == 2002 && __message.success(componentInstance.$t("dataModel.modbusModel.RegisterDeLFailed"));
      componentInstance.messageShowLoad = false;
    });
  }
  function registerConfig(fieldValue?: DynamicValue) {
    __state.registerGroupListTable = false;
    __state.registerUUID = fieldValue;
    __state.registerAddressList(fieldValue);
  }
  function editRegisterConfig(optionRecord: Value) {
    __state.isEditTrue = true;
    __state.registerUUID = optionRecord.uuid;
    __state.RegisterVisible = true;
    var componentInstance: DynamicValue = __state;
    setTimeout(function () {
      componentInstance.RegisterForm.setFieldsValue({
        RegisterGroupName: optionRecord.name,
        RegisterFunction: optionRecord.function.toString(),
        RegisterStartAddress: optionRecord.registerStart.toString(),
        RegisterCount: optionRecord.registerCount.toString()
      });
    }, 100);
  }
  function registerAddressList(fieldValue?: DynamicValue) {
    __state.messageShowLoad = true;
    var componentInstance: DynamicValue = __state;
    componentInstance.dataSource = [];
    var uuidRecord: DynamicValue = {
      uuid: fieldValue
    };
    modbusApi.modbusModelRegisterList(uuidRecord).then(function (response?: DynamicValue) {
      componentInstance.dataSource = null == response.data.list ? [] : response.data.list;
      componentInstance.messageShowLoad = false;
    });
  }
  function deleteRecord() {
    var componentInstance: DynamicValue = __state;
    __confirm({
      content: componentInstance.$t("dataModel.deleteConfirm"),
      okText: componentInstance.$t("displayModel.ConfirmOk"),
      onOk: function () {
        if (componentInstance.selectDataTableUuid.length != 0) {
          var uuidRecord: DynamicValue = {
            uuid: componentInstance.selectDataTableUuid
          };
          modbusApi.modbusModelRegisterDel(uuidRecord).then(function (response?: DynamicValue) {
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
          });
        }
      },
      cancelText: componentInstance.$t("displayModel.ConfirmCancel"),
      onCancel: function () {}
    });
  }
  function onBlackCLK() {
    __state.$router.push("/DeviceModel/ModbusModel");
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
  function chargeDataRecordType(fieldValue?: DynamicValue) {
    __state.DataRecordType = parseInt(fieldValue);
  }
  const __state: Record<string, Value> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return __refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return __eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => __createLegacyForm() }; }, 
    get isEditRegisterTrue() {return isEditRegisterTrue.value;},
    set isEditRegisterTrue(v: Value) {isEditRegisterTrue.value = v;},
    get isEditTrue() {return isEditTrue.value;},
    set isEditTrue(v: Value) {isEditTrue.value = v;},
    get pagination() {return pagination.value;},
    set pagination(v: Value) {pagination.value = v;},
    get localUpgradeUrl() {return localUpgradeUrl.value;},
    set localUpgradeUrl(v: Value) {localUpgradeUrl.value = v;},
    get DataRecordType() {return DataRecordType.value;},
    set DataRecordType(v: Value) {DataRecordType.value = v;},
    get dataRecordExactlyInterval() {return dataRecordExactlyInterval.value;},
    set dataRecordExactlyInterval(v: Value) {dataRecordExactlyInterval.value = v;},
    get registerGroupListTable() {return registerGroupListTable.value;},
    set registerGroupListTable(v: Value) {registerGroupListTable.value = v;},
    get error() {return error.value;},
    set error(v: Value) {error.value = v;},
    get ShowRegisterLoading() {return ShowRegisterLoading.value;},
    set ShowRegisterLoading(v: Value) {ShowRegisterLoading.value = v;},
    get alarmStatus() {return alarmStatus.value;},
    set alarmStatus(v: Value) {alarmStatus.value = v;},
    get recordStatus() {return recordStatus.value;},
    set recordStatus(v: Value) {recordStatus.value = v;},
    get searchText() {return searchText.value;},
    set searchText(v: Value) {searchText.value = v;},
    get searchInput() {return searchInput.value;},
    set searchInput(v: Value) {searchInput.value = v;},
    get searchedColumn() {return searchedColumn.value;},
    set searchedColumn(v: Value) {searchedColumn.value = v;},
    get selectDataTableUuid() {return selectDataTableUuid.value;},
    set selectDataTableUuid(v: Value) {selectDataTableUuid.value = v;},
    get rowSelection() {return rowSelection.value;},
    set rowSelection(v: Value) {rowSelection.value = v;},
    get registerUUID() {return registerUUID.value;},
    set registerUUID(v: Value) {registerUUID.value = v;},
    get RegisterVisible() {return RegisterVisible.value;},
    set RegisterVisible(v: Value) {RegisterVisible.value = v;},
    get editVisible() {return editVisible.value;},
    set editVisible(v: Value) {editVisible.value = v;},
    get messageShowLoad() {return messageShowLoad.value;},
    set messageShowLoad(v: Value) {messageShowLoad.value = v;},
    get RegisterMessageShowLoad() {return RegisterMessageShowLoad.value;},
    set RegisterMessageShowLoad(v: Value) {RegisterMessageShowLoad.value = v;},
    get json_fields_cn() {return json_fields_cn.value;},
    set json_fields_cn(v: Value) {json_fields_cn.value = v;},
    get json_meta() {return json_meta.value;},
    set json_meta(v: Value) {json_meta.value = v;},
    get exportName() {return exportName.value;},
    set exportName(v: Value) {exportName.value = v;},
    get columns() {return columns.value;},
    set columns(v: Value) {columns.value = v;},
    get registerGroupColumns() {return registerGroupColumns.value;},
    set registerGroupColumns(v: Value) {registerGroupColumns.value = v;},
    get dataSource() {return dataSource.value;},
    set dataSource(v: Value) {dataSource.value = v;},
    get dataType() {return dataType.value;},
    set dataType(v: Value) {dataType.value = v;},
    get registerGroupDataSource() {return registerGroupDataSource.value;},
    set registerGroupDataSource(v: Value) {registerGroupDataSource.value = v;},
    get selectedRows() {return selectedRows.value;},
    set selectedRows(v: Value) {selectedRows.value = v;},
    get EditForm() {return EditForm;},
    get RegisterForm() {return RegisterForm;},
    handleExport: handleExport,
    isSpec: isSpec,
    isValidateTxtNonSpec: isValidateTxtNonSpec,
    handleSearch: handleSearch,
    handleReset: handleReset,
    localUpgradeCharge: localUpgradeCharge,
    onCellChange: onCellChange,
    changeDataType: changeDataType,
    onClose: onClose,
    findDataTableSelectIndex: findDataTableSelectIndex,
    onDataTableSelect: onDataTableSelect,
    onDataTableSelectAll: onDataTableSelectAll,
    addRegister: addRegister,
    edit: edit,
    save: save,
    addRegisterGroup: addRegisterGroup,
    registerGroupList: registerGroupList,
    deleteRegisterGroupRecord: deleteRegisterGroupRecord,
    registerConfig: registerConfig,
    editRegisterConfig: editRegisterConfig,
    registerAddressList: registerAddressList,
    deleteRecord: deleteRecord,
    onBlackCLK: onBlackCLK,
    alarmCharge: alarmCharge,
    recordCharge: recordCharge,
    chargeDataRecordType: chargeDataRecordType
  };
  const __refsList: Record<string, Value> = {};
  const __refs: DynamicValue = new Proxy({}, { get(_target?: DynamicValue, key?: DynamicValue) {if (typeof key !== "string") return undefined;const holder: DynamicValue = __refsList[key];return holder ? holder.value : undefined;}, set(_target?: DynamicValue, key?: DynamicValue, value?: DynamicValue) {if (typeof key === "string" && __refsList[key]) {__refsList[key].value = value;return true;}return false;} });
  const __i18nProxy: Value = { get locale() { return __locale.value; }, set locale(v: Value) { __locale.value = v; }, t: (...args: Value[]) => (__t as Value)(...args) };
  isEditRegisterTrue.value = true;
  isEditTrue.value = false;
  pagination.value = {
    pageSize: 15,
    showSizeChanger: true
  };
  localUpgradeUrl.value = routes.LOCALUPGATEDATAMODEL + "/" + __state.$route.params.uid;
  DataRecordType.value = 0;
  dataRecordExactlyInterval.value = 0;
  registerGroupListTable.value = true;
  error.value = "";
  ShowRegisterLoading.value = false;
  alarmStatus.value = 0;
  recordStatus.value = 0;
  searchText.value = "";
  searchInput.value = null;
  searchedColumn.value = "";
  selectDataTableUuid.value = [];
  rowSelection.value = {
    onSelect: __state.onDataTableSelect,
    onSelectAll: __state.onDataTableSelectAll
  };
  registerUUID.value = "";
  RegisterVisible.value = false;
  editVisible.value = false;
  messageShowLoad.value = false;
  RegisterMessageShowLoad.value = false;
  json_fields_cn.value = {
    "数据名称": "name",
    "寄存器地址": "registerAddress",
    "权限(ReadOnly,ReadWrite)": "auth",
    "类型": "type",
    "字节序": "ByteOrder",
    "单位": "unit",
    "转换关系": "conversionExpression",
    "是否告警(是,否)": {
      field: "alarm",
      callback: function (itemValue?: Value) {
        switch (itemValue) {
          case 0:
            return "否";
          case 1:
            return "是";
        }
      }
    },
    "告警等级(提示、次要、重要、紧急、致命)": {
      field: "alarmLevel",
      callback: function (fieldValue?: DynamicValue) {
        switch (fieldValue) {
          case 0:
            return "提示";
          case 1:
            return "次要";
          case 2:
            return "重要";
          case 3:
            return "紧急";
          case 4:
            return "致命";
        }
      }
    },
    "告警消息": "AlarmMessage",
    "告警消除消息": "AlarmClearMessage",
    "是否存储(是,否)": {
      field: "record",
      callback: function (fieldValue?: Value) {
        switch (fieldValue) {
          case 0:
            return "否";
          case 1:
            return "是";
        }
      }
    },
    "存储类型(变化存储、定时存储、即时存储)": {
      field: "RecordType",
      callback: function (entryValue?: Value) {
        switch (entryValue) {
          case 0:
            return "变化存储";
          case 1:
            return "定时存储";
          case 2:
            return "即时存储";
        }
      }
    },
    "定时时间": "recordInterval",
    "变化值": "RecordDataCharge",
    "保留小数": "FloatAccuracy",
    "模型类型(勿修改)": "modeltype",
    "数据ID(勿修改)": "uuid"
  };
  json_meta.value = [[{
    " key ": " charset ",
    " value ": " utf- 8 "
  }]];
  exportName.value = "modbus数据模板";
  columns.value = [{
    slotName: __state.$t("dataModel.oidName"),
    scopedSlots: {
      filterDropdown: "filterDropdown",
      filterIcon: "filterIcon",
      customRender: "oidName",
      title: __state.$t("dataModel.oidName")
    },
    width: "20%",
    dataIndex: "name",
    onFilter: function (toLowerCaseValue?: Value, recordData?: Value) {
      return recordData.name.toString().toLowerCase().includes(toLowerCaseValue.toLowerCase());
    },
    onFilterDropdownVisibleChange: function (dataValue?: Value) {
      dataValue && setTimeout(function () {
        __state.searchInput.focus();
      }, 0);
    }
  }, {
    slotName: __state.$t("dataModel.modbusModel.RegisterAddress"),
    scopedSlots: {
      customRender: "RegisterAddress",
      title: __state.$t("dataModel.modbusModel.RegisterAddress")
    },
    width: "20%",
    align: "center",
    dataIndex: "registerAddress"
  }, {
    slotName: __state.$t("dataModel.oidType"),
    scopedSlots: {
      customRender: "oidType",
      title: __state.$t("dataModel.oidType")
    },
    width: "15%",
    align: "center",
    dataIndex: "type"
  }, {
    slotName: __state.$t("dataModel.oidAuth"),
    scopedSlots: {
      customRender: "oidAuth",
      title: __state.$t("dataModel.oidAuth")
    },
    width: "15%",
    align: "center",
    dataIndex: "auth"
  }, {
    slotName: __state.$t("dataModel.DataUnit"),
    scopedSlots: {
      customRender: "dataUnit",
      title: __state.$t("dataModel.DataUnit")
    },
    width: "10%",
    align: "center",
    dataIndex: "unit"
  }, {
    title: __state.$t("dataModel.modelTableOpt"),
    width: "15%",
    scopedSlots: {
      customRender: "action"
    }
  }];
  registerGroupColumns.value = [{
    slotName: __state.$t("dataModel.modbusModel.RegisterGroupName"),
    scopedSlots: {
      customRender: "name",
      title: __state.$t("dataModel.modbusModel.RegisterGroupName")
    },
    width: "10%",
    dataIndex: "name"
  }, {
    slotName: __state.$t("dataModel.modbusModel.RegisterFunction"),
    scopedSlots: {
      customRender: "function",
      title: __state.$t("dataModel.modbusModel.RegisterFunction")
    },
    width: "10%",
    align: "left",
    dataIndex: "function"
  }, {
    slotName: __state.$t("dataModel.modbusModel.RegisterStartAddress"),
    scopedSlots: {
      customRender: "registerStart",
      title: __state.$t("dataModel.modbusModel.RegisterStartAddress")
    },
    width: "10%",
    align: "center",
    dataIndex: "registerStart"
  }, {
    slotName: __state.$t("dataModel.modbusModel.RegisterCount"),
    scopedSlots: {
      customRender: "registerCount",
      title: __state.$t("dataModel.modbusModel.RegisterCount")
    },
    width: "10%",
    align: "center",
    dataIndex: "registerCount"
  }, {
    title: __state.$t("dataModel.modelTableOpt"),
    width: "20%",
    scopedSlots: {
      customRender: "action"
    }
  }];
  dataSource.value = itemList;
  dataType.value = "Short";
  registerGroupDataSource.value = [];
  selectedRows.value = [];
  (EditForm as unknown as {setInitialValues(v: Record<string, unknown>): void;}).setInitialValues({ "FloatAccuracy": '2', "dataRecordType": '0', "dataRecordExactlyInterval": '5' });
  __onMounted(function () {

  });
  __onActivated(function () {

  });
  (() => {
    __state.registerGroupList();
    __state.registerGroupListTable = true;
  })();

  return {
    __getPath,
    itemList,
    __route,
    __router,
    __t,
    __te,
    __locale,
    __vuex,
    __form_ref_EditForm,
    __form_ref_RegisterForm,
    EditForm,
    RegisterForm,
    isEditRegisterTrue,
    isEditTrue,
    pagination,
    localUpgradeUrl,
    DataRecordType,
    dataRecordExactlyInterval,
    registerGroupListTable,
    error,
    ShowRegisterLoading,
    alarmStatus,
    recordStatus,
    searchText,
    searchInput,
    searchedColumn,
    selectDataTableUuid,
    rowSelection,
    registerUUID,
    RegisterVisible,
    editVisible,
    messageShowLoad,
    RegisterMessageShowLoad,
    json_fields_cn,
    json_meta,
    exportName,
    columns,
    registerGroupColumns,
    dataSource,
    dataType,
    registerGroupDataSource,
    selectedRows,
    handleExport,
    isSpec,
    isValidateTxtNonSpec,
    handleSearch,
    handleReset,
    localUpgradeCharge,
    onCellChange,
    changeDataType,
    onClose,
    findDataTableSelectIndex,
    onDataTableSelect,
    onDataTableSelectAll,
    addRegister,
    edit,
    save,
    addRegisterGroup,
    registerGroupList,
    deleteRegisterGroupRecord,
    registerConfig,
    editRegisterConfig,
    registerAddressList,
    deleteRecord,
    onBlackCLK,
    alarmCharge,
    recordCharge,
    chargeDataRecordType,
    __refsList,
    __refs,
    __i18nProxy,
    __state,
  };
}

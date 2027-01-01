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
  function __getPath(obj: Value, pathValue: string): Value {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
  var itemList: Value[] = [];
  const __route = __useRoute();
  const __router = __useRouter();
  const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
  const __vuex = __createPiniaCompat();
  const __form_ref_EditForm = __ref(null);
  const __form_ref_RegisterForm = __ref(null);
  const EditForm = __createLegacyForm({ formRef: __form_ref_EditForm }) as unknown as Record<string, Value>;
  const RegisterForm = __createLegacyForm({ formRef: __form_ref_RegisterForm }) as unknown as Record<string, Value>;
  const isEditRegisterTrue = __ref<Value>(undefined);
  const isEditTrue = __ref<Value>(undefined);
  const pagination = __ref<Value>(undefined);
  const localUpgradeUrl = __ref<Value>(undefined);
  const DataRecordType = __ref<Value>(undefined);
  const dataRecordExactlyInterval = __ref<Value>(undefined);
  const registerGroupListTable = __ref<Value>(undefined);
  const error = __ref<Value>(undefined);
  const ShowRegisterLoading = __ref<Value>(undefined);
  const alarmStatus = __ref<Value>(undefined);
  const recordStatus = __ref<Value>(undefined);
  const searchText = __ref<Value>(undefined);
  const searchInput = __ref<Value>(undefined);
  const searchedColumn = __ref<Value>(undefined);
  const selectDataTableUuid = __ref<Value>(undefined);
  const rowSelection = __ref<Value>(undefined);
  const registerUUID = __ref<Value>(undefined);
  const RegisterVisible = __ref<Value>(undefined);
  const editVisible = __ref<Value>(undefined);
  const messageShowLoad = __ref<Value>(undefined);
  const RegisterMessageShowLoad = __ref<Value>(undefined);
  const json_fields_cn = __ref<Value>(undefined);
  const json_meta = __ref<Value>(undefined);
  const exportName = __ref<Value>(undefined);
  const columns = __ref<Value>(undefined);
  const registerGroupColumns = __ref<Value>(undefined);
  const dataSource = __ref<Value>(undefined);
  const dataType = __ref<Value>(undefined);
  const registerGroupDataSource = __ref<Value>(undefined);
  const selectedRows = __ref<Value>(undefined);
  function handleExport() {
    var componentInstanceSecondary = __state;
    return runTask(getTaskRuntime().mark(function resolveValue() {
      var localValue: Value;
      return getTaskRuntime().wrap(function (prevValue?: Value) {
        for (;;) switch (prevValue.prev = prevValue.next) {
          case 0:
            return localValue = componentInstanceSecondary.dataSource.map(function (entryItem?: Value) {
              var resultRecord: Value = {};
              for (var currentFieldValueSecondary in componentInstanceSecondary.json_fields_cn) {
                var localValue2Value = componentInstanceSecondary.json_fields_cn[currentFieldValueSecondary];
                if ("string" == typeof localValue2Value) resultRecord[currentFieldValueSecondary] = entryItem[localValue2Value];else {
                  if ("object" === typeOfValue(localValue2Value) && localValue2Value.field) {
                    var memberValue = entryItem[localValue2Value.field];
                    localValue2Value.callback ? resultRecord[currentFieldValueSecondary] = localValue2Value.callback(memberValue) : resultRecord[currentFieldValueSecondary] = memberValue;
                  }
                }
              }
              return resultRecord;
            }), prevValue.next = 3, excelExportUtils.cloneExportDescriptor(localValue, componentInstanceSecondary.json_fields_cn, componentInstanceSecondary.exportName, "", false);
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
      var charAtValueSecondary = charAtValue.charAt(0);
      __state.isSpec(charAtValue) || -1 !== charAtValue.indexOf(" ") || !isNaN(parseFloat(charAtValueSecondary)) && isFinite(charAtValueSecondary) ? resultValue(new Error(__state.$t("status.noSpecialCharOrSpace"))) : resultValue();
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
      var responseValue = fileValue.file.response;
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
      componentInstanceTertiary = __state;
    modbusApi.modbusModelRegisterEdit(entityRecord).then(function (response?: Value) {
      if (response.data.code == 200) {
        var computedValue: Value[] = toArray<Value>(componentInstanceTertiary.dataSource),
          memberValueSecondary = computedValue.filter(function (entryItemSecondary?: Value) {
            return componentInstanceTertiary.editingKey === entryItemSecondary.uuid;
          })[0];
        memberValueSecondary && (memberValueSecondary.name = event.target.value, memberValueSecondary.auth = recordItem.auth, memberValueSecondary.type = recordItem.type, memberValueSecondary.ByteOrder = recordItem.ByteOrder, memberValueSecondary.unit = recordItem.unit, memberValueSecondary.conversionExpression = recordItem.conversionExpression, memberValueSecondary.alarm = recordItem.alarm, memberValueSecondary.alarmLevel = recordItem.alarmLevel, memberValueSecondary.AlarmMessage = recordItem.AlarmMessage, memberValueSecondary.AlarmClearMessage = recordItem.AlarmClearMessage, memberValueSecondary.record = recordItem.record, memberValueSecondary.RecordType = recordItem.RecordType, memberValueSecondary.recordInterval = recordItem.recordInterval, memberValueSecondary.RecordDataCharge = recordItem.RecordDataCharge, componentInstanceTertiary.dataSource = computedValue);
        componentInstanceTertiary.editVisible = false;
      } else __message.error(componentInstanceTertiary.$t("dataModel.saveFailed"));
    });
  }
  function changeDataType(fieldValueSecondary: Value) {
    __state.dataType = fieldValueSecondary;
  }
  function onClose() {
    __state.editVisible = false;
  }
  function findDataTableSelectIndex(fieldValueTertiary: Value) {
    for (var numericValue = 0; numericValue < __state.selectDataTableUuid.length; numericValue++) if (__state.selectDataTableUuid[numericValue] == fieldValueTertiary) return numericValue;
    return -1;
  }
  function onDataTableSelect(recordInfo: Value, fieldValueQuaternary: Value, fieldValueQuinary: Value) {
    if (fieldValueQuaternary) __state.selectDataTableUuid.push(recordInfo.uuid);else {
      var findDataTableSelectIndexValue = __state.findDataTableSelectIndex(recordInfo.uuid);
      -1 != findDataTableSelectIndexValue && __state.selectDataTableUuid.splice(findDataTableSelectIndexValue, 1);
    }
  }
  function onDataTableSelectAll(fieldValueSenary: Value, lengthValue: Value, lengthValueSecondary: Value) {
    if (fieldValueSenary) for (var numericValueSecondary = 0; numericValueSecondary < lengthValue.length; numericValueSecondary++) {
      -1 == __state.findDataTableSelectIndex(lengthValue[numericValueSecondary].uuid) && __state.selectDataTableUuid.push(lengthValue[numericValueSecondary].uuid);
    } else for (var numericValueTertiary = 0; numericValueTertiary < lengthValueSecondary.length; numericValueTertiary++) {
      var findDataTableSelectIndexValueSecondary = __state.findDataTableSelectIndex(lengthValueSecondary[numericValueTertiary].uuid);
      -1 != findDataTableSelectIndexValueSecondary && __state.selectDataTableUuid.splice(findDataTableSelectIndexValueSecondary, 1);
    }
  }
  function addRegister() {
    __state.isEditRegisterTrue = false;
    __state.editVisible = true;
  }
  function edit(recordEntry: Value) {
    var componentInstanceQuaternary = __state;
    __state.isEditRegisterTrue = true;
    __state.editingKey = recordEntry.uuid;
    __state.alarmStatus = recordEntry.alarm;
    __state.recordStatus = recordEntry.record;
    __state.ShowRegisterLoading = true;
    __state.DataRecordType = recordEntry.RecordType;
    recordEntry.recordInterval == 0 && (recordEntry.recordInterval = 1);
    __state.dataType = recordEntry.type;
    setTimeout(function () {
      componentInstanceQuaternary.EditForm.setFieldsValue({
        name: recordEntry.name,
        registerAddress: recordEntry.registerAddress.toString(),
        dataType: recordEntry.type,
        dataAuth: recordEntry.auth,
        dataUnit: recordEntry.unit,
        NodeIDDec: recordEntry.Description,
        FloatAccuracy: recordEntry.FloatAccuracy,
        ConversionExpression: recordEntry.conversionExpression
      });
      "Long" != recordEntry.type && "Float" != recordEntry.type && "Float64" != recordEntry.type && "Long64" != recordEntry.type || componentInstanceQuaternary.EditForm.setFieldsValue({
        ByteOrder: recordEntry.ByteOrder
      });
      recordEntry.alarm == 1 ? componentInstanceQuaternary.EditForm.setFieldsValue({
        dataAlarm: recordEntry.alarm.toString(),
        AlarmLevel: recordEntry.alarmLevel.toString(),
        dataRecord: recordEntry.record.toString(),
        AlarmMessage: recordEntry.AlarmMessage,
        AlarmClearMessage: recordEntry.AlarmClearMessage
      }) : recordEntry.record == 1 ? componentInstanceQuaternary.EditForm.setFieldsValue({
        dataAlarm: recordEntry.alarm.toString(),
        dataRecord: recordEntry.record.toString(),
        dataRecordType: recordEntry.RecordType.toString(),
        dataRecordChargeValue: recordEntry.RecordDataCharge.toString(),
        dataRecordExactlyInterval: void 0 !== recordEntry.RecordDataTimely ? recordEntry.RecordDataTimely.toString() : "",
        dataRecordTime: recordEntry.recordInterval.toString()
      }) : componentInstanceQuaternary.EditForm.setFieldsValue({
        dataRecord: recordEntry.record.toString(),
        dataAlarm: recordEntry.alarm.toString()
      });
      componentInstanceQuaternary.ShowRegisterLoading = false;
    }, 1000);
    __state.editVisible = true;
  }
  function save() {
    var componentInstanceQuinary = __state;
    if (__state.isEditRegisterTrue) __state.EditForm.validateFields(function (fieldValueSeptenary?: Value) {
      if (!fieldValueSeptenary) {
        var entityRecordSecondary: Record<string, Value> = {
            uuid: componentInstanceQuinary.editingKey,
            name: componentInstanceQuinary.EditForm.getFieldValue("name"),
            registerAddress: parseInt(componentInstanceQuinary.EditForm.getFieldValue("registerAddress")),
            auth: componentInstanceQuinary.EditForm.getFieldValue("dataAuth"),
            type: componentInstanceQuinary.EditForm.getFieldValue("dataType"),
            ByteOrder: componentInstanceQuinary.EditForm.getFieldValue("ByteOrder"),
            unit: componentInstanceQuinary.EditForm.getFieldValue("dataUnit"),
            conversionExpression: componentInstanceQuinary.EditForm.getFieldValue("ConversionExpression"),
            alarm: parseInt(componentInstanceQuinary.EditForm.getFieldValue("dataAlarm")),
            alarmLevel: parseInt(componentInstanceQuinary.EditForm.getFieldValue("AlarmLevel")),
            AlarmMessage: componentInstanceQuinary.EditForm.getFieldValue("AlarmMessage"),
            AlarmClearMessage: componentInstanceQuinary.EditForm.getFieldValue("AlarmClearMessage"),
            record: parseInt(componentInstanceQuinary.EditForm.getFieldValue("dataRecord")),
            RecordType: parseInt(componentInstanceQuinary.EditForm.getFieldValue("dataRecordType")),
            recordInterval: parseInt(componentInstanceQuinary.EditForm.getFieldValue("dataRecordTime")),
            FloatAccuracy: componentInstanceQuinary.EditForm.getFieldValue("FloatAccuracy"),
            RecordDataCharge: componentInstanceQuinary.EditForm.getFieldValue("dataRecordChargeValue") ? componentInstanceQuinary.EditForm.getFieldValue("dataRecordChargeValue").toString() : "",
            RecordDataTimely: componentInstanceQuinary.EditForm.getFieldValue("dataRecordExactlyInterval") ? componentInstanceQuinary.EditForm.getFieldValue("dataRecordExactlyInterval").toString() : ""
          },
          currentFieldValueTertiary = componentInstanceQuinary;
        modbusApi.modbusModelRegisterEdit(entityRecordSecondary).then(function (responseSecondary?: Value) {
          if (responseSecondary.data.code == 200) {
            var computedValueSecondary: Value[] = toArray<Value>(currentFieldValueTertiary.dataSource),
              memberValueTertiary = computedValueSecondary.filter(function (entryItemTertiary?: Value) {
                return currentFieldValueTertiary.editingKey === entryItemTertiary.uuid;
              })[0];
            memberValueTertiary && (memberValueTertiary.name = currentFieldValueTertiary.EditForm.getFieldValue("name"), memberValueTertiary.registerAddress = currentFieldValueTertiary.EditForm.getFieldValue("registerAddress"), memberValueTertiary.auth = currentFieldValueTertiary.EditForm.getFieldValue("dataAuth"), memberValueTertiary.type = currentFieldValueTertiary.EditForm.getFieldValue("dataType"), memberValueTertiary.ByteOrder = currentFieldValueTertiary.EditForm.getFieldValue("ByteOrder"), memberValueTertiary.unit = currentFieldValueTertiary.EditForm.getFieldValue("dataUnit"), memberValueTertiary.conversionExpression = currentFieldValueTertiary.EditForm.getFieldValue("ConversionExpression"), memberValueTertiary.alarm = parseInt(currentFieldValueTertiary.EditForm.getFieldValue("dataAlarm")), memberValueTertiary.alarmLevel = parseInt(currentFieldValueTertiary.EditForm.getFieldValue("AlarmLevel")), memberValueTertiary.AlarmMessage = currentFieldValueTertiary.EditForm.getFieldValue("AlarmMessage"), memberValueTertiary.AlarmClearMessage = currentFieldValueTertiary.EditForm.getFieldValue("AlarmClearMessage"), memberValueTertiary.record = parseInt(currentFieldValueTertiary.EditForm.getFieldValue("dataRecord")), memberValueTertiary.RecordType = parseInt(currentFieldValueTertiary.EditForm.getFieldValue("dataRecordType")), memberValueTertiary.recordInterval = parseInt(currentFieldValueTertiary.EditForm.getFieldValue("dataRecordTime")), memberValueTertiary.FloatAccuracy = currentFieldValueTertiary.EditForm.getFieldValue("FloatAccuracy"), memberValueTertiary.RecordDataCharge = currentFieldValueTertiary.EditForm.getFieldValue("dataRecordChargeValue") ? currentFieldValueTertiary.EditForm.getFieldValue("dataRecordChargeValue").toString() : "", memberValueTertiary.RecordDataTimely = currentFieldValueTertiary.EditForm.getFieldValue("dataRecordExactlyInterval") ? currentFieldValueTertiary.EditForm.getFieldValue("dataRecordExactlyInterval").toString() : "", currentFieldValueTertiary.dataSource = computedValueSecondary);
            __message.success(currentFieldValueTertiary.$t("dataModel.saveSuccess"));
            currentFieldValueTertiary.editVisible = false;
          } else __message.error(currentFieldValueTertiary.$t("dataModel.saveFailed"));
        });
      }
    });else {
      var componentInstanceSenary = __state;
      __state.EditForm.validateFields(function (fieldValueOctonary?: Value) {
        if (!fieldValueOctonary) {
          var registerGroupUuidRecord: Record<string, Value> = {
            registerGroupUuid: componentInstanceQuinary.registerUUID,
            muid: componentInstanceQuinary.$route.params.uid,
            name: componentInstanceQuinary.EditForm.getFieldValue("name"),
            registerAddress: parseInt(componentInstanceQuinary.EditForm.getFieldValue("registerAddress")),
            auth: componentInstanceQuinary.EditForm.getFieldValue("dataAuth"),
            type: componentInstanceQuinary.EditForm.getFieldValue("dataType"),
            ByteOrder: componentInstanceQuinary.EditForm.getFieldValue("ByteOrder"),
            unit: componentInstanceQuinary.EditForm.getFieldValue("dataUnit"),
            conversionExpression: componentInstanceQuinary.EditForm.getFieldValue("ConversionExpression"),
            alarm: parseInt(componentInstanceQuinary.EditForm.getFieldValue("dataAlarm")),
            alarmLevel: parseInt(componentInstanceQuinary.EditForm.getFieldValue("AlarmLevel")),
            AlarmMessage: componentInstanceQuinary.EditForm.getFieldValue("AlarmMessage"),
            AlarmClearMessage: componentInstanceQuinary.EditForm.getFieldValue("AlarmClearMessage"),
            record: parseInt(componentInstanceQuinary.EditForm.getFieldValue("dataRecord")),
            RecordType: parseInt(componentInstanceQuinary.EditForm.getFieldValue("dataRecordType")),
            recordInterval: parseInt(componentInstanceQuinary.EditForm.getFieldValue("dataRecordTime")),
            FloatAccuracy: componentInstanceQuinary.EditForm.getFieldValue("FloatAccuracy"),
            RecordDataCharge: componentInstanceQuinary.EditForm.getFieldValue("dataRecordChargeValue") ? componentInstanceQuinary.EditForm.getFieldValue("dataRecordChargeValue").toString() : "",
            RecordDataTimely: componentInstanceQuinary.EditForm.getFieldValue("dataRecordExactlyInterval") ? componentInstanceQuinary.EditForm.getFieldValue("dataRecordExactlyInterval").toString() : ""
          };
          modbusApi.modbusModelRegisterAdd(registerGroupUuidRecord).then(function (responseTertiary?: Value) {
            responseTertiary.data.code == 200 ? (componentInstanceSenary.registerAddressList(componentInstanceSenary.registerUUID), __message.success(componentInstanceSenary.$t("dataModel.saveSuccess")), componentInstanceSenary.editVisible = false) : __message.error(componentInstanceSenary.$t("dataModel.saveFailed"));
          });
        }
      });
    }
  }
  function addRegisterGroup() {
    var componentInstanceSeptenary = __state;
    __state.isEditTrue ? __state.RegisterForm.validateFields(function (fieldValueNonary?: Value) {
      if (!fieldValueNonary) {
        var entityRecordTertiary: Record<string, Value> = {
            uuid: componentInstanceSeptenary.registerUUID,
            name: componentInstanceSeptenary.RegisterForm.getFieldValue("RegisterGroupName"),
            function: parseInt(componentInstanceSeptenary.RegisterForm.getFieldValue("RegisterFunction")),
            registerStart: parseInt(componentInstanceSeptenary.RegisterForm.getFieldValue("RegisterStartAddress")),
            registerCount: parseInt(componentInstanceSeptenary.RegisterForm.getFieldValue("RegisterCount"))
          },
          patternValue = new RegExp(/^[0-9]*$/);
        if (!patternValue.test(entityRecordTertiary.registerCount) || !patternValue.test(entityRecordTertiary.registerStart)) return void __message.error(componentInstanceSeptenary.$t("dataModel.modbusModel.MustBeNumber"));
        if (entityRecordTertiary.registerCount > 125 || entityRecordTertiary.registerCount <= 0 || !patternValue.test(entityRecordTertiary.registerCount) || !patternValue.test(entityRecordTertiary.registerStart)) return void __message.error(componentInstanceSeptenary.$t("dataModel.modbusModel.RegisterQuantityError"));
        componentInstanceSeptenary.RegisterVisible = false;
        var currentFieldValueQuaternary = componentInstanceSeptenary;
        componentInstanceSeptenary.messageShowLoad = true;
        modbusApi.modbusModelRegisterGroupEdit(entityRecordTertiary).then(function (responseQuaternary?: Value) {
          currentFieldValueQuaternary.messageShowLoad = false;
          responseQuaternary.data.code == 2002 ? (currentFieldValueQuaternary.registerGroupList(), __message.success(currentFieldValueQuaternary.$t("dataModel.saveSuccess"))) : responseQuaternary.data.code == 2001 ? __message.error(currentFieldValueQuaternary.$t("dataModel.modbusModel.RegisterExist")) : __message.error(currentFieldValueQuaternary.$t("dataModel.saveFailed"));
        }).catch(function () {
          currentFieldValueQuaternary.messageShowLoad = false;
          __message.error(currentFieldValueQuaternary.$t("loginPage.serverError"), 3);
        });
      }
    }) : __state.RegisterForm.validateFields(function (fieldValueDenary?: Value) {
      if (!fieldValueDenary) {
        var muidRecord: Record<string, Value> = {
            muid: componentInstanceSeptenary.$route.params.uid,
            name: componentInstanceSeptenary.RegisterForm.getFieldValue("RegisterGroupName"),
            function: parseInt(componentInstanceSeptenary.RegisterForm.getFieldValue("RegisterFunction")),
            registerStart: parseInt(componentInstanceSeptenary.RegisterForm.getFieldValue("RegisterStartAddress")),
            registerCount: parseInt(componentInstanceSeptenary.RegisterForm.getFieldValue("RegisterCount"))
          },
          patternValueSecondary = new RegExp(/^[0-9]*$/);
        if (!patternValueSecondary.test(muidRecord.registerCount) || !patternValueSecondary.test(muidRecord.registerStart)) return void __message.error(componentInstanceSeptenary.$t("dataModel.modbusModel.MustBeNumber"));
        if (muidRecord.registerCount > 125 || muidRecord.registerCount <= 0 || !patternValueSecondary.test(muidRecord.registerCount) || !patternValueSecondary.test(muidRecord.registerStart)) return void __message.error(componentInstanceSeptenary.$t("dataModel.modbusModel.RegisterQuantityError"));
        componentInstanceSeptenary.RegisterVisible = false;
        var currentFieldValueQuinary = componentInstanceSeptenary;
        componentInstanceSeptenary.messageShowLoad = true;
        modbusApi.modbusModelRegisterGroupAdd(muidRecord).then(function (responseQuinary?: Value) {
          currentFieldValueQuinary.messageShowLoad = false;
          responseQuinary.data.code == 2002 ? (currentFieldValueQuinary.registerGroupList(), __message.success(currentFieldValueQuinary.$t("dataModel.saveSuccess"))) : responseQuinary.data.code == 2001 ? __message.error(currentFieldValueQuinary.$t("dataModel.modbusModel.RegisterExist")) : __message.error(currentFieldValueQuinary.$t("dataModel.saveFailed"));
        }).catch(function () {
          currentFieldValueQuinary.messageShowLoad = false;
          __message.error(currentFieldValueQuinary.$t("loginPage.serverError"), 3);
        });
      }
    });
  }
  function registerGroupList() {
    var componentInstanceOctonary = __state;
    __state.messageShowLoad = true;
    componentInstanceOctonary.registerGroupDataSource = [];
    var muidRecordSecondary: Record<string, Value> = {
      muid: __state.$route.params.uid
    };
    modbusApi.modbusModelRegisterGroupList(muidRecordSecondary).then(function (responseSenary?: Value) {
      componentInstanceOctonary.messageShowLoad = false;
      componentInstanceOctonary.registerGroupDataSource = null == responseSenary.data.list ? [] : responseSenary.data.list;
    });
  }
  function deleteRegisterGroupRecord(fieldValueAuxiliary: Value) {
    var componentInstanceNonary = __state,
      uuidRecord: Record<string, Value> = {
        uuid: fieldValueAuxiliary
      };
    __state.messageShowLoad = true;
    modbusApi.modbusModelRegisterGroupDel(uuidRecord).then(function (responseSeptenary?: Value) {
      responseSeptenary.data.code == 0 ? (componentInstanceNonary.registerGroupDataSource = componentInstanceNonary.registerGroupDataSource.filter(function (entryItemQuaternary?: Value) {
        return entryItemQuaternary.uuid !== fieldValueAuxiliary;
      }), componentInstanceNonary.selectedRows = componentInstanceNonary.selectedRows.filter(function (entryItemQuinary?: Value) {
        return entryItemQuinary.uuid !== fieldValueAuxiliary;
      }), __message.success(componentInstanceNonary.$t("dataModel.modbusModel.RegisterDeLSuccess"))) : responseSeptenary.data.code == 2002 && __message.success(componentInstanceNonary.$t("dataModel.modbusModel.RegisterDeLFailed"));
      componentInstanceNonary.messageShowLoad = false;
    });
  }
  function registerConfig(fieldValueAlternate: Value) {
    __state.registerGroupListTable = false;
    __state.registerUUID = fieldValueAlternate;
    __state.registerAddressList(fieldValueAlternate);
  }
  function editRegisterConfig(optionRecord: Value) {
    __state.isEditTrue = true;
    __state.registerUUID = optionRecord.uuid;
    __state.RegisterVisible = true;
    var componentInstanceDenary = __state;
    setTimeout(function () {
      componentInstanceDenary.RegisterForm.setFieldsValue({
        RegisterGroupName: optionRecord.name,
        RegisterFunction: optionRecord.function.toString(),
        RegisterStartAddress: optionRecord.registerStart.toString(),
        RegisterCount: optionRecord.registerCount.toString()
      });
    }, 100);
  }
  function registerAddressList(fieldValueBackup: Value) {
    __state.messageShowLoad = true;
    var componentInstanceAuxiliary = __state;
    componentInstanceAuxiliary.dataSource = [];
    var uuidRecordSecondary: Record<string, Value> = {
      uuid: fieldValueBackup
    };
    modbusApi.modbusModelRegisterList(uuidRecordSecondary).then(function (responseOctonary?: Value) {
      componentInstanceAuxiliary.dataSource = null == responseOctonary.data.list ? [] : responseOctonary.data.list;
      componentInstanceAuxiliary.messageShowLoad = false;
    });
  }
  function deleteRecord() {
    var componentInstanceAlternate = __state;
    __confirm({
      content: componentInstanceAlternate.$t("dataModel.deleteConfirm"),
      okText: componentInstanceAlternate.$t("displayModel.ConfirmOk"),
      onOk: function () {
        if (componentInstanceAlternate.selectDataTableUuid.length != 0) {
          var uuidRecordTertiary: Record<string, Value> = {
            uuid: componentInstanceAlternate.selectDataTableUuid
          };
          modbusApi.modbusModelRegisterDel(uuidRecordTertiary).then(function (responseNonary?: Value) {
            if (responseNonary.data.code == 0) {
              __message.success(componentInstanceAlternate.$t("dataModel.deleteSuccess"));
              for (var handleAction = function (fieldValueCached?: Value) {
                  componentInstanceAlternate.dataSource = componentInstanceAlternate.dataSource.filter(function (entryItemSenary?: Value) {
                    return entryItemSenary.uuid !== componentInstanceAlternate.selectDataTableUuid[fieldValueCached];
                  });
                  componentInstanceAlternate.selectedRows = componentInstanceAlternate.selectedRows.filter(function (entryItemSeptenary?: Value) {
                    return entryItemSeptenary.uuid !== componentInstanceAlternate.selectDataTableUuid[fieldValueCached];
                  });
                }, numericValueQuaternary = 0; numericValueQuaternary < componentInstanceAlternate.selectDataTableUuid.length; numericValueQuaternary++) handleAction(numericValueQuaternary);
              componentInstanceAlternate.selectDataTableUuid = [];
            } else __message.error(componentInstanceAlternate.$t("dataModel.deleteFailed"));
          });
        }
      },
      cancelText: componentInstanceAlternate.$t("displayModel.ConfirmCancel"),
      onCancel: function () {}
    });
  }
  function onBlackCLK() {
    __state.$router.push("/DeviceModel/ModbusModel");
  }
  function alarmCharge(fieldValueCandidate: Value) {
    __state.alarmStatus = parseInt(fieldValueCandidate);
    var componentInstanceBackup = __state;
    __nextTick(function () {
      componentInstanceBackup.EditForm.setFieldsValue({
        AlarmLevel: "0"
      });
    });
  }
  function recordCharge(fieldValueCaptured: Value) {
    __state.recordStatus = parseInt(fieldValueCaptured);
  }
  function chargeDataRecordType(fieldValueCombined: Value) {
    __state.DataRecordType = parseInt(fieldValueCombined);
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
  const __refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = __refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && __refsList[key]) {__refsList[key].value = value;return true;}return false;} });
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
      callback: function (currentFieldValue?: Value) {
        switch (currentFieldValue) {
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

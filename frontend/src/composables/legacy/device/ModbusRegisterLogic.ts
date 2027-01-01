// @ts-nocheck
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
import { getAsyncRuntime } from "@/utils/common/async-state";
import { runAsync } from "@/utils/common/async-runner";
import { typeOfValue } from "@/utils/common/collection";
import * as modbusApi from "@/api/services/ModbusApi";
import * as routes from "@/constants/Routes";
import * as excelExportUtils from "@/utils/modules/ExcelExportUtils";
import type { DynamicValue } from "@/types/dynamic";

export function useDeviceModbusRegisterLogic(__emitDecl?: DynamicValue) {
  function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
  var itemList: DynamicValue[] = [];
  const __route = __useRoute();
  const __router = __useRouter();
  const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
  const __vuex = __createPiniaCompat();
  const __form_ref_EditForm = __ref(null);
  const __form_ref_RegisterForm = __ref(null);
  const EditForm = __createLegacyForm({ formRef: __form_ref_EditForm }) as unknown as Record<string, DynamicValue>;
  const RegisterForm = __createLegacyForm({ formRef: __form_ref_RegisterForm }) as unknown as Record<string, DynamicValue>;
  const isEditRegisterTrue = __ref(undefined);
  const isEditTrue = __ref(undefined);
  const pagination = __ref(undefined);
  const localUpgradeUrl = __ref(undefined);
  const DataRecordType = __ref(undefined);
  const dataRecordExactlyInterval = __ref(undefined);
  const registerGroupListTable = __ref(undefined);
  const error = __ref(undefined);
  const ShowRegisterLoading = __ref(undefined);
  const alarmStatus = __ref(undefined);
  const recordStatus = __ref(undefined);
  const searchText = __ref(undefined);
  const searchInput = __ref(undefined);
  const searchedColumn = __ref(undefined);
  const selectDataTableUuid = __ref(undefined);
  const rowSelection = __ref(undefined);
  const registerUUID = __ref(undefined);
  const RegisterVisible = __ref(undefined);
  const editVisible = __ref(undefined);
  const messageShowLoad = __ref(undefined);
  const RegisterMessageShowLoad = __ref(undefined);
  const json_fields_cn = __ref(undefined);
  const json_meta = __ref(undefined);
  const exportName = __ref(undefined);
  const columns = __ref(undefined);
  const registerGroupColumns = __ref(undefined);
  const dataSource = __ref(undefined);
  const dataType = __ref(undefined);
  const registerGroupDataSource = __ref(undefined);
  const selectedRows = __ref(undefined);
  function handleExport() {
    var componentInstanceSecondary = sfcVm;
    return runAsync(getAsyncRuntime().mark(function resolveValue() {
      var localValue: DynamicValue;
      return getAsyncRuntime().wrap(function (prevValue?: DynamicValue) {
        for (;;) switch (prevValue.prev = prevValue.next) {
          case 0:
            return localValue = componentInstanceSecondary.dataSource.map(function (entryItem?: DynamicValue) {
              var resultRecord: DynamicValue = {};
              for (var currentValueSecondary in componentInstanceSecondary.json_fields_cn) {
                var localValue2Value = componentInstanceSecondary.json_fields_cn[currentValueSecondary];
                if ("string" == typeof localValue2Value) resultRecord[currentValueSecondary] = entryItem[localValue2Value];else {
                  if ("object" === typeOfValue(localValue2Value) && localValue2Value.field) {
                    var memberValue = entryItem[localValue2Value.field];
                    localValue2Value.callback ? resultRecord[currentValueSecondary] = localValue2Value.callback(memberValue) : resultRecord[currentValueSecondary] = memberValue;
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
  function isSpec(optionValue) {
    return /[~!@#$%^&*<>|'-]/gi.test(optionValue);
  }
  function isValidateTxtNonSpec(inputValue, charAtValue, resultValue) {
    if (null != charAtValue && "" !== charAtValue) {
      var charAtValueSecondary = charAtValue.charAt(0);
      sfcVm.isSpec(charAtValue) || -1 !== charAtValue.indexOf(" ") || !isNaN(parseFloat(charAtValueSecondary)) && isFinite(charAtValueSecondary) ? resultValue(new Error(sfcVm.$t("status.noSpecialCharOrSpace"))) : resultValue();
    } else resultValue();
  }
  function handleSearch(selectedValue, cellValue, rowValue) {
    cellValue();
    sfcVm.searchText = selectedValue[0];
    sfcVm.searchedColumn = rowValue;
  }
  function handleReset(payloadValue) {
    payloadValue();
    sfcVm.searchText = "";
  }
  function localUpgradeCharge(fileValue) {
    if (sfcVm.dataSource = [], sfcVm.messageShowLoad = true, "done" === fileValue.file.status) {
      var responseValue = fileValue.file.response;
      responseValue.Code == 0 ? (__message.success("".concat(fileValue.file.name, " ") + sfcVm.$t("dataModel.importSuccess")), sfcVm.registerAddressList(sfcVm.registerUUID)) : -2 == responseValue.Code ? __message.error("".concat(fileValue.file.name, " ") + sfcVm.$t("dataModel.FormatError")) : __message.error("".concat(fileValue.file.name, " ") + sfcVm.$t("SystemUpgrade.UpgradeFileSaveError"));
    } else fileValue.file.status;
    sfcVm.messageShowLoad = false;
  }
  function onCellChange(recordItem, event) {
    var entityRecord: Record<string, DynamicValue> = {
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
      componentInstanceTertiary = sfcVm;
    modbusApi.modbusModelRegisterEdit(entityRecord).then(function (response?: DynamicValue) {
      if (response.data.code == 200) {
        var computedValue = toArray(componentInstanceTertiary.dataSource),
          memberValueSecondary = computedValue.filter(function (entryItemSecondary?: DynamicValue) {
            return componentInstanceTertiary.editingKey === entryItemSecondary.uuid;
          })[0];
        memberValueSecondary && (memberValueSecondary.name = event.target.value, memberValueSecondary.auth = recordItem.auth, memberValueSecondary.type = recordItem.type, memberValueSecondary.ByteOrder = recordItem.ByteOrder, memberValueSecondary.unit = recordItem.unit, memberValueSecondary.conversionExpression = recordItem.conversionExpression, memberValueSecondary.alarm = recordItem.alarm, memberValueSecondary.alarmLevel = recordItem.alarmLevel, memberValueSecondary.AlarmMessage = recordItem.AlarmMessage, memberValueSecondary.AlarmClearMessage = recordItem.AlarmClearMessage, memberValueSecondary.record = recordItem.record, memberValueSecondary.RecordType = recordItem.RecordType, memberValueSecondary.recordInterval = recordItem.recordInterval, memberValueSecondary.RecordDataCharge = recordItem.RecordDataCharge, componentInstanceTertiary.dataSource = computedValue);
        componentInstanceTertiary.editVisible = false;
      } else __message.error(componentInstanceTertiary.$t("dataModel.saveFailed"));
    });
  }
  function changeDataType(fieldValueSecondary) {
    sfcVm.dataType = fieldValueSecondary;
  }
  function onClose() {
    sfcVm.editVisible = false;
  }
  function findDataTableSelectIndex(fieldValueTertiary) {
    for (var numericValue = 0; numericValue < sfcVm.selectDataTableUuid.length; numericValue++) if (sfcVm.selectDataTableUuid[numericValue] == fieldValueTertiary) return numericValue;
    return -1;
  }
  function onDataTableSelect(recordInfo, fieldValueQuaternary, fieldValueQuinary) {
    if (fieldValueQuaternary) sfcVm.selectDataTableUuid.push(recordInfo.uuid);else {
      var findDataTableSelectIndexValue = sfcVm.findDataTableSelectIndex(recordInfo.uuid);
      -1 != findDataTableSelectIndexValue && sfcVm.selectDataTableUuid.splice(findDataTableSelectIndexValue, 1);
    }
  }
  function onDataTableSelectAll(fieldValueSenary, lengthValue, lengthValueSecondary) {
    if (fieldValueSenary) for (var numericValueSecondary = 0; numericValueSecondary < lengthValue.length; numericValueSecondary++) {
      -1 == sfcVm.findDataTableSelectIndex(lengthValue[numericValueSecondary].uuid) && sfcVm.selectDataTableUuid.push(lengthValue[numericValueSecondary].uuid);
    } else for (var numericValueTertiary = 0; numericValueTertiary < lengthValueSecondary.length; numericValueTertiary++) {
      var findDataTableSelectIndexValueSecondary = sfcVm.findDataTableSelectIndex(lengthValueSecondary[numericValueTertiary].uuid);
      -1 != findDataTableSelectIndexValueSecondary && sfcVm.selectDataTableUuid.splice(findDataTableSelectIndexValueSecondary, 1);
    }
  }
  function addRegister() {
    sfcVm.isEditRegisterTrue = false;
    sfcVm.editVisible = true;
  }
  function edit(recordEntry) {
    var componentInstanceQuaternary = sfcVm;
    sfcVm.isEditRegisterTrue = true;
    sfcVm.editingKey = recordEntry.uuid;
    sfcVm.alarmStatus = recordEntry.alarm;
    sfcVm.recordStatus = recordEntry.record;
    sfcVm.ShowRegisterLoading = true;
    sfcVm.DataRecordType = recordEntry.RecordType;
    recordEntry.recordInterval == 0 && (recordEntry.recordInterval = 1);
    sfcVm.dataType = recordEntry.type;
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
    sfcVm.editVisible = true;
  }
  function save() {
    var componentInstanceQuinary = sfcVm;
    if (sfcVm.isEditRegisterTrue) sfcVm.EditForm.validateFields(function (fieldValueSeptenary?: DynamicValue) {
      if (!fieldValueSeptenary) {
        var entityRecordSecondary: Record<string, DynamicValue> = {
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
          currentValueTertiary = componentInstanceQuinary;
        modbusApi.modbusModelRegisterEdit(entityRecordSecondary).then(function (responseSecondary?: DynamicValue) {
          if (responseSecondary.data.code == 200) {
            var computedValueSecondary = toArray(currentValueTertiary.dataSource),
              memberValueTertiary = computedValueSecondary.filter(function (entryItemTertiary?: DynamicValue) {
                return currentValueTertiary.editingKey === entryItemTertiary.uuid;
              })[0];
            memberValueTertiary && (memberValueTertiary.name = currentValueTertiary.EditForm.getFieldValue("name"), memberValueTertiary.registerAddress = currentValueTertiary.EditForm.getFieldValue("registerAddress"), memberValueTertiary.auth = currentValueTertiary.EditForm.getFieldValue("dataAuth"), memberValueTertiary.type = currentValueTertiary.EditForm.getFieldValue("dataType"), memberValueTertiary.ByteOrder = currentValueTertiary.EditForm.getFieldValue("ByteOrder"), memberValueTertiary.unit = currentValueTertiary.EditForm.getFieldValue("dataUnit"), memberValueTertiary.conversionExpression = currentValueTertiary.EditForm.getFieldValue("ConversionExpression"), memberValueTertiary.alarm = parseInt(currentValueTertiary.EditForm.getFieldValue("dataAlarm")), memberValueTertiary.alarmLevel = parseInt(currentValueTertiary.EditForm.getFieldValue("AlarmLevel")), memberValueTertiary.AlarmMessage = currentValueTertiary.EditForm.getFieldValue("AlarmMessage"), memberValueTertiary.AlarmClearMessage = currentValueTertiary.EditForm.getFieldValue("AlarmClearMessage"), memberValueTertiary.record = parseInt(currentValueTertiary.EditForm.getFieldValue("dataRecord")), memberValueTertiary.RecordType = parseInt(currentValueTertiary.EditForm.getFieldValue("dataRecordType")), memberValueTertiary.recordInterval = parseInt(currentValueTertiary.EditForm.getFieldValue("dataRecordTime")), memberValueTertiary.FloatAccuracy = currentValueTertiary.EditForm.getFieldValue("FloatAccuracy"), memberValueTertiary.RecordDataCharge = currentValueTertiary.EditForm.getFieldValue("dataRecordChargeValue") ? currentValueTertiary.EditForm.getFieldValue("dataRecordChargeValue").toString() : "", memberValueTertiary.RecordDataTimely = currentValueTertiary.EditForm.getFieldValue("dataRecordExactlyInterval") ? currentValueTertiary.EditForm.getFieldValue("dataRecordExactlyInterval").toString() : "", currentValueTertiary.dataSource = computedValueSecondary);
            __message.success(currentValueTertiary.$t("dataModel.saveSuccess"));
            currentValueTertiary.editVisible = false;
          } else __message.error(currentValueTertiary.$t("dataModel.saveFailed"));
        });
      }
    });else {
      var componentInstanceSenary = sfcVm;
      sfcVm.EditForm.validateFields(function (fieldValueOctonary?: DynamicValue) {
        if (!fieldValueOctonary) {
          var registerGroupUuidRecord: Record<string, DynamicValue> = {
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
          modbusApi.modbusModelRegisterAdd(registerGroupUuidRecord).then(function (responseTertiary?: DynamicValue) {
            responseTertiary.data.code == 200 ? (componentInstanceSenary.registerAddressList(componentInstanceSenary.registerUUID), __message.success(componentInstanceSenary.$t("dataModel.saveSuccess")), componentInstanceSenary.editVisible = false) : __message.error(componentInstanceSenary.$t("dataModel.saveFailed"));
          });
        }
      });
    }
  }
  function addRegisterGroup() {
    var componentInstanceSeptenary = sfcVm;
    sfcVm.isEditTrue ? sfcVm.RegisterForm.validateFields(function (fieldValueNonary?: DynamicValue) {
      if (!fieldValueNonary) {
        var entityRecordTertiary: Record<string, DynamicValue> = {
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
        var currentValueQuaternary = componentInstanceSeptenary;
        componentInstanceSeptenary.messageShowLoad = true;
        modbusApi.modbusModelRegisterGroupEdit(entityRecordTertiary).then(function (responseQuaternary?: DynamicValue) {
          currentValueQuaternary.messageShowLoad = false;
          responseQuaternary.data.code == 2002 ? (currentValueQuaternary.registerGroupList(), __message.success(currentValueQuaternary.$t("dataModel.saveSuccess"))) : responseQuaternary.data.code == 2001 ? __message.error(currentValueQuaternary.$t("dataModel.modbusModel.RegisterExist")) : __message.error(currentValueQuaternary.$t("dataModel.saveFailed"));
        }).catch(function () {
          currentValueQuaternary.messageShowLoad = false;
          __message.error(currentValueQuaternary.$t("loginPage.serverError"), 3);
        });
      }
    }) : sfcVm.RegisterForm.validateFields(function (fieldValueDenary?: DynamicValue) {
      if (!fieldValueDenary) {
        var muidRecord: Record<string, DynamicValue> = {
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
        var currentValueQuinary = componentInstanceSeptenary;
        componentInstanceSeptenary.messageShowLoad = true;
        modbusApi.modbusModelRegisterGroupAdd(muidRecord).then(function (responseQuinary?: DynamicValue) {
          currentValueQuinary.messageShowLoad = false;
          responseQuinary.data.code == 2002 ? (currentValueQuinary.registerGroupList(), __message.success(currentValueQuinary.$t("dataModel.saveSuccess"))) : responseQuinary.data.code == 2001 ? __message.error(currentValueQuinary.$t("dataModel.modbusModel.RegisterExist")) : __message.error(currentValueQuinary.$t("dataModel.saveFailed"));
        }).catch(function () {
          currentValueQuinary.messageShowLoad = false;
          __message.error(currentValueQuinary.$t("loginPage.serverError"), 3);
        });
      }
    });
  }
  function registerGroupList() {
    var componentInstanceOctonary = sfcVm;
    sfcVm.messageShowLoad = true;
    componentInstanceOctonary.registerGroupDataSource = [];
    var muidRecordSecondary: Record<string, DynamicValue> = {
      muid: sfcVm.$route.params.uid
    };
    modbusApi.modbusModelRegisterGroupList(muidRecordSecondary).then(function (responseSenary?: DynamicValue) {
      componentInstanceOctonary.messageShowLoad = false;
      componentInstanceOctonary.registerGroupDataSource = null == responseSenary.data.list ? [] : responseSenary.data.list;
    });
  }
  function deleteRegisterGroupRecord(fieldValueAuxiliary) {
    var componentInstanceNonary = sfcVm,
      uuidRecord: Record<string, DynamicValue> = {
        uuid: fieldValueAuxiliary
      };
    sfcVm.messageShowLoad = true;
    modbusApi.modbusModelRegisterGroupDel(uuidRecord).then(function (responseSeptenary?: DynamicValue) {
      responseSeptenary.data.code == 0 ? (componentInstanceNonary.registerGroupDataSource = componentInstanceNonary.registerGroupDataSource.filter(function (entryItemQuaternary?: DynamicValue) {
        return entryItemQuaternary.uuid !== fieldValueAuxiliary;
      }), componentInstanceNonary.selectedRows = componentInstanceNonary.selectedRows.filter(function (entryItemQuinary?: DynamicValue) {
        return entryItemQuinary.uuid !== fieldValueAuxiliary;
      }), __message.success(componentInstanceNonary.$t("dataModel.modbusModel.RegisterDeLSuccess"))) : responseSeptenary.data.code == 2002 && __message.success(componentInstanceNonary.$t("dataModel.modbusModel.RegisterDeLFailed"));
      componentInstanceNonary.messageShowLoad = false;
    });
  }
  function registerConfig(fieldValueAlternate) {
    sfcVm.registerGroupListTable = false;
    sfcVm.registerUUID = fieldValueAlternate;
    sfcVm.registerAddressList(fieldValueAlternate);
  }
  function editRegisterConfig(optionRecord) {
    sfcVm.isEditTrue = true;
    sfcVm.registerUUID = optionRecord.uuid;
    sfcVm.RegisterVisible = true;
    var componentInstanceDenary = sfcVm;
    setTimeout(function () {
      componentInstanceDenary.RegisterForm.setFieldsValue({
        RegisterGroupName: optionRecord.name,
        RegisterFunction: optionRecord.function.toString(),
        RegisterStartAddress: optionRecord.registerStart.toString(),
        RegisterCount: optionRecord.registerCount.toString()
      });
    }, 100);
  }
  function registerAddressList(fieldValueBackup) {
    sfcVm.messageShowLoad = true;
    var componentInstanceAuxiliary = sfcVm;
    componentInstanceAuxiliary.dataSource = [];
    var uuidRecordSecondary: Record<string, DynamicValue> = {
      uuid: fieldValueBackup
    };
    modbusApi.modbusModelRegisterList(uuidRecordSecondary).then(function (responseOctonary?: DynamicValue) {
      componentInstanceAuxiliary.dataSource = null == responseOctonary.data.list ? [] : responseOctonary.data.list;
      componentInstanceAuxiliary.messageShowLoad = false;
    });
  }
  function deleteRecord() {
    var componentInstanceAlternate = sfcVm;
    __confirm({
      content: componentInstanceAlternate.$t("dataModel.deleteConfirm"),
      okText: componentInstanceAlternate.$t("displayModel.ConfirmOk"),
      onOk: function () {
        if (componentInstanceAlternate.selectDataTableUuid.length != 0) {
          var uuidRecordTertiary: Record<string, DynamicValue> = {
            uuid: componentInstanceAlternate.selectDataTableUuid
          };
          modbusApi.modbusModelRegisterDel(uuidRecordTertiary).then(function (responseNonary?: DynamicValue) {
            if (responseNonary.data.code == 0) {
              __message.success(componentInstanceAlternate.$t("dataModel.deleteSuccess"));
              for (var handleAction = function (fieldValueCached?: DynamicValue) {
                  componentInstanceAlternate.dataSource = componentInstanceAlternate.dataSource.filter(function (entryItemSenary?: DynamicValue) {
                    return entryItemSenary.uuid !== componentInstanceAlternate.selectDataTableUuid[fieldValueCached];
                  });
                  componentInstanceAlternate.selectedRows = componentInstanceAlternate.selectedRows.filter(function (entryItemSeptenary?: DynamicValue) {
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
    sfcVm.$router.push("/DeviceModel/ModbusModel");
  }
  function alarmCharge(fieldValueCandidate) {
    sfcVm.alarmStatus = parseInt(fieldValueCandidate);
    var componentInstanceBackup = sfcVm;
    __nextTick(function () {
      componentInstanceBackup.EditForm.setFieldsValue({
        AlarmLevel: "0"
      });
    });
  }
  function recordCharge(fieldValueCaptured) {
    sfcVm.recordStatus = parseInt(fieldValueCaptured);
  }
  function chargeDataRecordType(fieldValueCombined) {
    sfcVm.DataRecordType = parseInt(fieldValueCombined);
  }
  const __state: Record<string, DynamicValue> = {
    get isEditRegisterTrue() {return isEditRegisterTrue.value;},
    set isEditRegisterTrue(v: DynamicValue) {isEditRegisterTrue.value = v;},
    get isEditTrue() {return isEditTrue.value;},
    set isEditTrue(v: DynamicValue) {isEditTrue.value = v;},
    get pagination() {return pagination.value;},
    set pagination(v: DynamicValue) {pagination.value = v;},
    get localUpgradeUrl() {return localUpgradeUrl.value;},
    set localUpgradeUrl(v: DynamicValue) {localUpgradeUrl.value = v;},
    get DataRecordType() {return DataRecordType.value;},
    set DataRecordType(v: DynamicValue) {DataRecordType.value = v;},
    get dataRecordExactlyInterval() {return dataRecordExactlyInterval.value;},
    set dataRecordExactlyInterval(v: DynamicValue) {dataRecordExactlyInterval.value = v;},
    get registerGroupListTable() {return registerGroupListTable.value;},
    set registerGroupListTable(v: DynamicValue) {registerGroupListTable.value = v;},
    get error() {return error.value;},
    set error(v: DynamicValue) {error.value = v;},
    get ShowRegisterLoading() {return ShowRegisterLoading.value;},
    set ShowRegisterLoading(v: DynamicValue) {ShowRegisterLoading.value = v;},
    get alarmStatus() {return alarmStatus.value;},
    set alarmStatus(v: DynamicValue) {alarmStatus.value = v;},
    get recordStatus() {return recordStatus.value;},
    set recordStatus(v: DynamicValue) {recordStatus.value = v;},
    get searchText() {return searchText.value;},
    set searchText(v: DynamicValue) {searchText.value = v;},
    get searchInput() {return searchInput.value;},
    set searchInput(v: DynamicValue) {searchInput.value = v;},
    get searchedColumn() {return searchedColumn.value;},
    set searchedColumn(v: DynamicValue) {searchedColumn.value = v;},
    get selectDataTableUuid() {return selectDataTableUuid.value;},
    set selectDataTableUuid(v: DynamicValue) {selectDataTableUuid.value = v;},
    get rowSelection() {return rowSelection.value;},
    set rowSelection(v: DynamicValue) {rowSelection.value = v;},
    get registerUUID() {return registerUUID.value;},
    set registerUUID(v: DynamicValue) {registerUUID.value = v;},
    get RegisterVisible() {return RegisterVisible.value;},
    set RegisterVisible(v: DynamicValue) {RegisterVisible.value = v;},
    get editVisible() {return editVisible.value;},
    set editVisible(v: DynamicValue) {editVisible.value = v;},
    get messageShowLoad() {return messageShowLoad.value;},
    set messageShowLoad(v: DynamicValue) {messageShowLoad.value = v;},
    get RegisterMessageShowLoad() {return RegisterMessageShowLoad.value;},
    set RegisterMessageShowLoad(v: DynamicValue) {RegisterMessageShowLoad.value = v;},
    get json_fields_cn() {return json_fields_cn.value;},
    set json_fields_cn(v: DynamicValue) {json_fields_cn.value = v;},
    get json_meta() {return json_meta.value;},
    set json_meta(v: DynamicValue) {json_meta.value = v;},
    get exportName() {return exportName.value;},
    set exportName(v: DynamicValue) {exportName.value = v;},
    get columns() {return columns.value;},
    set columns(v: DynamicValue) {columns.value = v;},
    get registerGroupColumns() {return registerGroupColumns.value;},
    set registerGroupColumns(v: DynamicValue) {registerGroupColumns.value = v;},
    get dataSource() {return dataSource.value;},
    set dataSource(v: DynamicValue) {dataSource.value = v;},
    get dataType() {return dataType.value;},
    set dataType(v: DynamicValue) {dataType.value = v;},
    get registerGroupDataSource() {return registerGroupDataSource.value;},
    set registerGroupDataSource(v: DynamicValue) {registerGroupDataSource.value = v;},
    get selectedRows() {return selectedRows.value;},
    set selectedRows(v: DynamicValue) {selectedRows.value = v;},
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
  isEditRegisterTrue.value = true;
  isEditTrue.value = false;
  pagination.value = {
    pageSize: 15,
    showSizeChanger: true
  };
  localUpgradeUrl.value = routes.LOCALUPGATEDATAMODEL + "/" + sfcVm.$route.params.uid;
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
    onSelect: sfcVm.onDataTableSelect,
    onSelectAll: sfcVm.onDataTableSelectAll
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
      callback: function (itemValue?: DynamicValue) {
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
      callback: function (currentValue?: DynamicValue) {
        switch (currentValue) {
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
      callback: function (fieldValue?: DynamicValue) {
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
      callback: function (entryValue?: DynamicValue) {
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
    slotName: sfcVm.$t("dataModel.oidName"),
    scopedSlots: {
      filterDropdown: "filterDropdown",
      filterIcon: "filterIcon",
      customRender: "oidName",
      title: sfcVm.$t("dataModel.oidName")
    },
    width: "20%",
    dataIndex: "name",
    onFilter: function (toLowerCaseValue?: DynamicValue, recordData?: DynamicValue) {
      return recordData.name.toString().toLowerCase().includes(toLowerCaseValue.toLowerCase());
    },
    onFilterDropdownVisibleChange: function (dataValue?: DynamicValue) {
      dataValue && setTimeout(function () {
        componentInstance.searchInput.focus();
      }, 0);
    }
  }, {
    slotName: sfcVm.$t("dataModel.modbusModel.RegisterAddress"),
    scopedSlots: {
      customRender: "RegisterAddress",
      title: sfcVm.$t("dataModel.modbusModel.RegisterAddress")
    },
    width: "20%",
    align: "center",
    dataIndex: "registerAddress"
  }, {
    slotName: sfcVm.$t("dataModel.oidType"),
    scopedSlots: {
      customRender: "oidType",
      title: sfcVm.$t("dataModel.oidType")
    },
    width: "15%",
    align: "center",
    dataIndex: "type"
  }, {
    slotName: sfcVm.$t("dataModel.oidAuth"),
    scopedSlots: {
      customRender: "oidAuth",
      title: sfcVm.$t("dataModel.oidAuth")
    },
    width: "15%",
    align: "center",
    dataIndex: "auth"
  }, {
    slotName: sfcVm.$t("dataModel.DataUnit"),
    scopedSlots: {
      customRender: "dataUnit",
      title: sfcVm.$t("dataModel.DataUnit")
    },
    width: "10%",
    align: "center",
    dataIndex: "unit"
  }, {
    title: sfcVm.$t("dataModel.modelTableOpt"),
    width: "15%",
    scopedSlots: {
      customRender: "action"
    }
  }];
  registerGroupColumns.value = [{
    slotName: sfcVm.$t("dataModel.modbusModel.RegisterGroupName"),
    scopedSlots: {
      customRender: "name",
      title: sfcVm.$t("dataModel.modbusModel.RegisterGroupName")
    },
    width: "10%",
    dataIndex: "name"
  }, {
    slotName: sfcVm.$t("dataModel.modbusModel.RegisterFunction"),
    scopedSlots: {
      customRender: "function",
      title: sfcVm.$t("dataModel.modbusModel.RegisterFunction")
    },
    width: "10%",
    align: "left",
    dataIndex: "function"
  }, {
    slotName: sfcVm.$t("dataModel.modbusModel.RegisterStartAddress"),
    scopedSlots: {
      customRender: "registerStart",
      title: sfcVm.$t("dataModel.modbusModel.RegisterStartAddress")
    },
    width: "10%",
    align: "center",
    dataIndex: "registerStart"
  }, {
    slotName: sfcVm.$t("dataModel.modbusModel.RegisterCount"),
    scopedSlots: {
      customRender: "registerCount",
      title: sfcVm.$t("dataModel.modbusModel.RegisterCount")
    },
    width: "10%",
    align: "center",
    dataIndex: "registerCount"
  }, {
    title: sfcVm.$t("dataModel.modelTableOpt"),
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
    sfcVm.registerGroupList();
    sfcVm.registerGroupListTable = true;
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
    __state,
    __refsList,
    __refs,
    __i18nProxy,
    sfcVm,
  };
}

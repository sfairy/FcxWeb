/* eslint-disable */
// Extracted setup logic for frontend/src/views/device/ModbusRegister.vue
import { ref, computed, watch, provide, onMounted, onActivated, onBeforeUnmount, onUnmounted, onUpdated, onDeactivated, nextTick } from "vue";
import { useRoute, useRouter, onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat } from "@/composables/usePiniaCompat";
import { message, confirm, notification } from "@/utils/feedback";
import { eventBus } from "@/utils/event-bus";
import { createLegacyForm } from "@/composables/useForm";
import { toArray } from "@/utils/common/collection";
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
import { typeOfValue } from "@/utils/common/collection";
import * as modbusApi from "@/api/services/ModbusApi";
import * as routes from "@/constants/Routes";
import * as excelExportUtils from "@/utils/modules/ExcelExportUtils";
import type { DynamicValue } from "@/types/dynamic";
import { isSuccessCode } from "@/utils/response";
type Value = ReturnType<typeof JSON.parse>;

export function useDeviceModbusRegisterLogic(__emitDecl?: Value) {
  function __getPath(obj: Value, pathValue: string): Value {const parts: DynamicValue = pathValue.split(".");let cur: DynamicValue = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
  var itemList: Value[] = [];
  const __route: DynamicValue = useRoute();
  const __router: DynamicValue = useRouter();
  const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
  const __vuex: DynamicValue = createPiniaCompat();
  const __form_ref_EditForm: DynamicValue = ref(null);
  const __form_ref_RegisterForm: DynamicValue = ref(null);
  const EditForm: DynamicValue = createLegacyForm({ formRef: __form_ref_EditForm }) as unknown as Record<string, Value>;
  const RegisterForm: DynamicValue = createLegacyForm({ formRef: __form_ref_RegisterForm }) as unknown as Record<string, Value>;
  const isEditRegisterTrue: DynamicValue = ref<Value>(undefined);
  const isEditTrue: DynamicValue = ref<Value>(undefined);
  const pagination: DynamicValue = ref<Value>(undefined);
  const localUpgradeUrl: DynamicValue = ref<Value>(undefined);
  const DataRecordType: DynamicValue = ref<Value>(undefined);
  const dataRecordExactlyInterval: DynamicValue = ref<Value>(undefined);
  const registerGroupListTable: DynamicValue = ref<Value>(undefined);
  const error: DynamicValue = ref<Value>(undefined);
  const ShowRegisterLoading: DynamicValue = ref<Value>(undefined);
  const alarmStatus: DynamicValue = ref<Value>(undefined);
  const recordStatus: DynamicValue = ref<Value>(undefined);
  const searchText: DynamicValue = ref<Value>(undefined);
  const searchInput: DynamicValue = ref<Value>(undefined);
  const searchedColumn: DynamicValue = ref<Value>(undefined);
  const selectDataTableUuid: DynamicValue = ref<Value>(undefined);
  const rowSelection: DynamicValue = ref<Value>(undefined);
  const registerUUID: DynamicValue = ref<Value>(undefined);
  const RegisterVisible: DynamicValue = ref<Value>(undefined);
  const editVisible: DynamicValue = ref<Value>(undefined);
  const messageShowLoad: DynamicValue = ref<Value>(undefined);
  const RegisterMessageShowLoad: DynamicValue = ref<Value>(undefined);
  const json_fields_cn: DynamicValue = ref<Value>(undefined);
  const json_meta: DynamicValue = ref<Value>(undefined);
  const exportName: DynamicValue = ref<Value>(undefined);
  const columns: DynamicValue = ref<Value>(undefined);
  const registerGroupColumns: DynamicValue = ref<Value>(undefined);
  const dataSource: DynamicValue = ref<Value>(undefined);
  const dataType: DynamicValue = ref<Value>(undefined);
  const registerGroupDataSource: DynamicValue = ref<Value>(undefined);
  const selectedRows: DynamicValue = ref<Value>(undefined);
  function handleExport() {
    return runTask(getTaskRuntime().mark(function resolveValue() {
      var localValue: Value;
      return getTaskRuntime().wrap(function (prevValue?: Value) {
        for (;;) switch (prevValue.prev = prevValue.next) {
          case 0:
            return localValue = state.dataSource.map(function (entryItem?: Value) {
              var resultRecord: Value = {};
              for (var fieldValue in state.json_fields_cn) {
                var localValue2Value: DynamicValue = state.json_fields_cn[fieldValue];
                if ("string" == typeof localValue2Value) resultRecord[fieldValue] = entryItem[localValue2Value];else {
                  if ("object" === typeOfValue(localValue2Value) && localValue2Value.field) {
                    var memberValue: DynamicValue = entryItem[localValue2Value.field];
                    localValue2Value.callback ? resultRecord[fieldValue] = localValue2Value.callback(memberValue) : resultRecord[fieldValue] = memberValue;
                  }
                }
              }
              return resultRecord;
            }), prevValue.next = 3, excelExportUtils.cloneExportDescriptor(localValue, state.json_fields_cn, state.exportName, "", false);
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
      state.isSpec(charAtValue) || -1 !== charAtValue.indexOf(" ") || !isNaN(parseFloat(charAtValue2)) && isFinite(charAtValue2) ? resultValue(new Error(state.$t("status.noSpecialCharOrSpace"))) : resultValue();
    } else resultValue();
  }
  function handleSearch(selectedValue: Value, cellValue: Value, rowValue: Value) {
    cellValue();
    state.searchText = selectedValue[0];
    state.searchedColumn = rowValue;
  }
  function handleReset(payloadValue: Value) {
    payloadValue();
    state.searchText = "";
  }
  function localUpgradeCharge(fileValue: Value) {
    if (state.dataSource = [], state.messageShowLoad = true, "done" === fileValue.file.status) {
      var responseValue: DynamicValue = fileValue.file.response;
      responseValue.Code == 0 ? (message.success("".concat(fileValue.file.name, " ") + state.$t("dataModel.importSuccess")), state.registerAddressList(state.registerUUID)) : -2 == responseValue.Code ? message.error("".concat(fileValue.file.name, " ") + state.$t("dataModel.FormatError")) : message.error("".concat(fileValue.file.name, " ") + state.$t("SystemUpgrade.UpgradeFileSaveError"));
    } else fileValue.file.status;
    state.messageShowLoad = false;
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
      };
    modbusApi.modbusModelRegisterEdit(entityRecord).then(function (response?: Value) {
      if (isSuccessCode(response.data.code)) {
        var computedValue: Value[] = toArray<Value>(state.dataSource),
          memberValue: DynamicValue = computedValue.filter(function (entryItem?: DynamicValue) {
            return state.editingKey === entryItem.uuid;
          })[0];
        memberValue && (memberValue.name = event.target.value, memberValue.auth = recordItem.auth, memberValue.type = recordItem.type, memberValue.ByteOrder = recordItem.ByteOrder, memberValue.unit = recordItem.unit, memberValue.conversionExpression = recordItem.conversionExpression, memberValue.alarm = recordItem.alarm, memberValue.alarmLevel = recordItem.alarmLevel, memberValue.AlarmMessage = recordItem.AlarmMessage, memberValue.AlarmClearMessage = recordItem.AlarmClearMessage, memberValue.record = recordItem.record, memberValue.RecordType = recordItem.RecordType, memberValue.recordInterval = recordItem.recordInterval, memberValue.RecordDataCharge = recordItem.RecordDataCharge, state.dataSource = computedValue);
        state.editVisible = false;
      } else message.error(state.$t("dataModel.saveFailed"));
    });
  }
  function changeDataType(fieldValue?: DynamicValue) {
    state.dataType = fieldValue;
  }
  function onClose() {
    state.editVisible = false;
  }
  function findDataTableSelectIndex(fieldValue?: DynamicValue) {
    for (var numericValue: DynamicValue = 0; numericValue < state.selectDataTableUuid.length; numericValue++) if (state.selectDataTableUuid[numericValue] == fieldValue) return numericValue;
    return -1;
  }
  function onDataTableSelect(recordInfo: Value, fieldValue?: DynamicValue, fieldValue2?: DynamicValue) {
    if (fieldValue) state.selectDataTableUuid.push(recordInfo.uuid);else {
      var findDataTableSelectIndexValue: DynamicValue = state.findDataTableSelectIndex(recordInfo.uuid);
      -1 != findDataTableSelectIndexValue && state.selectDataTableUuid.splice(findDataTableSelectIndexValue, 1);
    }
  }
  function onDataTableSelectAll(fieldValue?: DynamicValue, lengthValue?: Value, lengthValue2?: DynamicValue) {
    if (fieldValue) for (var numericValue: DynamicValue = 0; numericValue < lengthValue.length; numericValue++) {
      -1 == state.findDataTableSelectIndex(lengthValue[numericValue].uuid) && state.selectDataTableUuid.push(lengthValue[numericValue].uuid);
    } else for (var numericValue2: DynamicValue = 0; numericValue2 < lengthValue2.length; numericValue2++) {
      var findDataTableSelectIndexValue: DynamicValue = state.findDataTableSelectIndex(lengthValue2[numericValue2].uuid);
      -1 != findDataTableSelectIndexValue && state.selectDataTableUuid.splice(findDataTableSelectIndexValue, 1);
    }
  }
  function addRegister() {
    state.isEditRegisterTrue = false;
    state.editVisible = true;
  }
  function edit(recordEntry: Value) {
    state.isEditRegisterTrue = true;
    state.editingKey = recordEntry.uuid;
    state.alarmStatus = recordEntry.alarm;
    state.recordStatus = recordEntry.record;
    state.ShowRegisterLoading = true;
    state.DataRecordType = recordEntry.RecordType;
    recordEntry.recordInterval == 0 && (recordEntry.recordInterval = 1);
    state.dataType = recordEntry.type;
    setTimeout(function () {
      state.EditForm.setFieldsValue({
        name: recordEntry.name,
        registerAddress: recordEntry.registerAddress.toString(),
        dataType: recordEntry.type,
        dataAuth: recordEntry.auth,
        dataUnit: recordEntry.unit,
        NodeIDDec: recordEntry.Description,
        FloatAccuracy: recordEntry.FloatAccuracy,
        ConversionExpression: recordEntry.conversionExpression
      });
      "Long" != recordEntry.type && "Float" != recordEntry.type && "Float64" != recordEntry.type && "Long64" != recordEntry.type || state.EditForm.setFieldsValue({
        ByteOrder: recordEntry.ByteOrder
      });
      recordEntry.alarm == 1 ? state.EditForm.setFieldsValue({
        dataAlarm: recordEntry.alarm.toString(),
        AlarmLevel: recordEntry.alarmLevel.toString(),
        dataRecord: recordEntry.record.toString(),
        AlarmMessage: recordEntry.AlarmMessage,
        AlarmClearMessage: recordEntry.AlarmClearMessage
      }) : recordEntry.record == 1 ? state.EditForm.setFieldsValue({
        dataAlarm: recordEntry.alarm.toString(),
        dataRecord: recordEntry.record.toString(),
        dataRecordType: recordEntry.RecordType.toString(),
        dataRecordChargeValue: recordEntry.RecordDataCharge.toString(),
        dataRecordExactlyInterval: void 0 !== recordEntry.RecordDataTimely ? recordEntry.RecordDataTimely.toString() : "",
        dataRecordTime: recordEntry.recordInterval.toString()
      }) : state.EditForm.setFieldsValue({
        dataRecord: recordEntry.record.toString(),
        dataAlarm: recordEntry.alarm.toString()
      });
      state.ShowRegisterLoading = false;
    }, 1000);
    state.editVisible = true;
  }
  function save() {
    if (state.isEditRegisterTrue) state.EditForm.validateFields(function (fieldValue?: DynamicValue) {
      if (!fieldValue) {
        var entityRecord: DynamicValue = {
            uuid: state.editingKey,
            name: state.EditForm.getFieldValue("name"),
            registerAddress: parseInt(state.EditForm.getFieldValue("registerAddress")),
            auth: state.EditForm.getFieldValue("dataAuth"),
            type: state.EditForm.getFieldValue("dataType"),
            ByteOrder: state.EditForm.getFieldValue("ByteOrder"),
            unit: state.EditForm.getFieldValue("dataUnit"),
            conversionExpression: state.EditForm.getFieldValue("ConversionExpression"),
            alarm: parseInt(state.EditForm.getFieldValue("dataAlarm")),
            alarmLevel: parseInt(state.EditForm.getFieldValue("AlarmLevel")),
            AlarmMessage: state.EditForm.getFieldValue("AlarmMessage"),
            AlarmClearMessage: state.EditForm.getFieldValue("AlarmClearMessage"),
            record: parseInt(state.EditForm.getFieldValue("dataRecord")),
            RecordType: parseInt(state.EditForm.getFieldValue("dataRecordType")),
            recordInterval: parseInt(state.EditForm.getFieldValue("dataRecordTime")),
            FloatAccuracy: state.EditForm.getFieldValue("FloatAccuracy"),
            RecordDataCharge: state.EditForm.getFieldValue("dataRecordChargeValue") ? state.EditForm.getFieldValue("dataRecordChargeValue").toString() : "",
            RecordDataTimely: state.EditForm.getFieldValue("dataRecordExactlyInterval") ? state.EditForm.getFieldValue("dataRecordExactlyInterval").toString() : ""
          },
          fieldValue2: DynamicValue = state;
        modbusApi.modbusModelRegisterEdit(entityRecord).then(function (response?: DynamicValue) {
          if (isSuccessCode(response.data.code)) {
            var computedValue: DynamicValue = toArray<Value>(fieldValue2.dataSource),
              memberValue: DynamicValue = computedValue.filter(function (entryItem?: DynamicValue) {
                return fieldValue2.editingKey === entryItem.uuid;
              })[0];
            memberValue && (memberValue.name = fieldValue2.EditForm.getFieldValue("name"), memberValue.registerAddress = fieldValue2.EditForm.getFieldValue("registerAddress"), memberValue.auth = fieldValue2.EditForm.getFieldValue("dataAuth"), memberValue.type = fieldValue2.EditForm.getFieldValue("dataType"), memberValue.ByteOrder = fieldValue2.EditForm.getFieldValue("ByteOrder"), memberValue.unit = fieldValue2.EditForm.getFieldValue("dataUnit"), memberValue.conversionExpression = fieldValue2.EditForm.getFieldValue("ConversionExpression"), memberValue.alarm = parseInt(fieldValue2.EditForm.getFieldValue("dataAlarm")), memberValue.alarmLevel = parseInt(fieldValue2.EditForm.getFieldValue("AlarmLevel")), memberValue.AlarmMessage = fieldValue2.EditForm.getFieldValue("AlarmMessage"), memberValue.AlarmClearMessage = fieldValue2.EditForm.getFieldValue("AlarmClearMessage"), memberValue.record = parseInt(fieldValue2.EditForm.getFieldValue("dataRecord")), memberValue.RecordType = parseInt(fieldValue2.EditForm.getFieldValue("dataRecordType")), memberValue.recordInterval = parseInt(fieldValue2.EditForm.getFieldValue("dataRecordTime")), memberValue.FloatAccuracy = fieldValue2.EditForm.getFieldValue("FloatAccuracy"), memberValue.RecordDataCharge = fieldValue2.EditForm.getFieldValue("dataRecordChargeValue") ? fieldValue2.EditForm.getFieldValue("dataRecordChargeValue").toString() : "", memberValue.RecordDataTimely = fieldValue2.EditForm.getFieldValue("dataRecordExactlyInterval") ? fieldValue2.EditForm.getFieldValue("dataRecordExactlyInterval").toString() : "", fieldValue2.dataSource = computedValue);
            message.success(fieldValue2.$t("dataModel.saveSuccess"));
            fieldValue2.editVisible = false;
          } else message.error(fieldValue2.$t("dataModel.saveFailed"));
        });
      }
    });else {
      state.EditForm.validateFields(function (fieldValue?: DynamicValue) {
        if (!fieldValue) {
          var registerGroupUuidRecord: Record<string, Value> = {
            registerGroupUuid: state.registerUUID,
            muid: state.$route.params.uid,
            name: state.EditForm.getFieldValue("name"),
            registerAddress: parseInt(state.EditForm.getFieldValue("registerAddress")),
            auth: state.EditForm.getFieldValue("dataAuth"),
            type: state.EditForm.getFieldValue("dataType"),
            ByteOrder: state.EditForm.getFieldValue("ByteOrder"),
            unit: state.EditForm.getFieldValue("dataUnit"),
            conversionExpression: state.EditForm.getFieldValue("ConversionExpression"),
            alarm: parseInt(state.EditForm.getFieldValue("dataAlarm")),
            alarmLevel: parseInt(state.EditForm.getFieldValue("AlarmLevel")),
            AlarmMessage: state.EditForm.getFieldValue("AlarmMessage"),
            AlarmClearMessage: state.EditForm.getFieldValue("AlarmClearMessage"),
            record: parseInt(state.EditForm.getFieldValue("dataRecord")),
            RecordType: parseInt(state.EditForm.getFieldValue("dataRecordType")),
            recordInterval: parseInt(state.EditForm.getFieldValue("dataRecordTime")),
            FloatAccuracy: state.EditForm.getFieldValue("FloatAccuracy"),
            RecordDataCharge: state.EditForm.getFieldValue("dataRecordChargeValue") ? state.EditForm.getFieldValue("dataRecordChargeValue").toString() : "",
            RecordDataTimely: state.EditForm.getFieldValue("dataRecordExactlyInterval") ? state.EditForm.getFieldValue("dataRecordExactlyInterval").toString() : ""
          };
          modbusApi.modbusModelRegisterAdd(registerGroupUuidRecord).then(function (response?: DynamicValue) {
            isSuccessCode(response.data.code) ? (state.registerAddressList(state.registerUUID), message.success(state.$t("dataModel.saveSuccess")), state.editVisible = false) : message.error(state.$t("dataModel.saveFailed"));
          });
        }
      });
    }
  }
  function addRegisterGroup() {
    state.isEditTrue ? state.RegisterForm.validateFields(function (fieldValue?: DynamicValue) {
      if (!fieldValue) {
        var entityRecord: DynamicValue = {
            uuid: state.registerUUID,
            name: state.RegisterForm.getFieldValue("RegisterGroupName"),
            function: parseInt(state.RegisterForm.getFieldValue("RegisterFunction")),
            registerStart: parseInt(state.RegisterForm.getFieldValue("RegisterStartAddress")),
            registerCount: parseInt(state.RegisterForm.getFieldValue("RegisterCount"))
          },
          patternValue: DynamicValue = new RegExp(/^[0-9]*$/);
        if (!patternValue.test(entityRecord.registerCount) || !patternValue.test(entityRecord.registerStart)) return void message.error(state.$t("dataModel.modbusModel.MustBeNumber"));
        if (entityRecord.registerCount > 125 || entityRecord.registerCount <= 0 || !patternValue.test(entityRecord.registerCount) || !patternValue.test(entityRecord.registerStart)) return void message.error(state.$t("dataModel.modbusModel.RegisterQuantityError"));
        state.RegisterVisible = false;
        var fieldValue2: DynamicValue = state;
        state.messageShowLoad = true;
        modbusApi.modbusModelRegisterGroupEdit(entityRecord).then(function (response?: DynamicValue) {
          fieldValue2.messageShowLoad = false;
          response.data.code == 2002 ? (fieldValue2.registerGroupList(), message.success(fieldValue2.$t("dataModel.saveSuccess"))) : response.data.code == 2001 ? message.error(fieldValue2.$t("dataModel.modbusModel.RegisterExist")) : message.error(fieldValue2.$t("dataModel.saveFailed"));
        }).catch(function () {
          fieldValue2.messageShowLoad = false;
          message.error(fieldValue2.$t("loginPage.serverError"), 3);
        });
      }
    }) : state.RegisterForm.validateFields(function (fieldValue?: DynamicValue) {
      if (!fieldValue) {
        var muidRecord: Record<string, Value> = {
            muid: state.$route.params.uid,
            name: state.RegisterForm.getFieldValue("RegisterGroupName"),
            function: parseInt(state.RegisterForm.getFieldValue("RegisterFunction")),
            registerStart: parseInt(state.RegisterForm.getFieldValue("RegisterStartAddress")),
            registerCount: parseInt(state.RegisterForm.getFieldValue("RegisterCount"))
          },
          patternValue: DynamicValue = new RegExp(/^[0-9]*$/);
        if (!patternValue.test(muidRecord.registerCount) || !patternValue.test(muidRecord.registerStart)) return void message.error(state.$t("dataModel.modbusModel.MustBeNumber"));
        if (muidRecord.registerCount > 125 || muidRecord.registerCount <= 0 || !patternValue.test(muidRecord.registerCount) || !patternValue.test(muidRecord.registerStart)) return void message.error(state.$t("dataModel.modbusModel.RegisterQuantityError"));
        state.RegisterVisible = false;
        var fieldValue2: DynamicValue = state;
        state.messageShowLoad = true;
        modbusApi.modbusModelRegisterGroupAdd(muidRecord).then(function (response?: DynamicValue) {
          fieldValue2.messageShowLoad = false;
          response.data.code == 2002 ? (fieldValue2.registerGroupList(), message.success(fieldValue2.$t("dataModel.saveSuccess"))) : response.data.code == 2001 ? message.error(fieldValue2.$t("dataModel.modbusModel.RegisterExist")) : message.error(fieldValue2.$t("dataModel.saveFailed"));
        }).catch(function () {
          fieldValue2.messageShowLoad = false;
          message.error(fieldValue2.$t("loginPage.serverError"), 3);
        });
      }
    });
  }
  function registerGroupList() {
    state.messageShowLoad = true;
    state.registerGroupDataSource = [];
    var muidRecord: DynamicValue = {
      muid: state.$route.params.uid
    };
    modbusApi.modbusModelRegisterGroupList(muidRecord).then(function (response?: DynamicValue) {
      state.messageShowLoad = false;
      state.registerGroupDataSource = null == response.data.list ? [] : response.data.list;
    });
  }
  function deleteRegisterGroupRecord(fieldValue?: DynamicValue) {
      var uuidRecord: Record<string, Value> = {
        uuid: fieldValue
      };
    state.messageShowLoad = true;
    modbusApi.modbusModelRegisterGroupDel(uuidRecord).then(function (response?: DynamicValue) {
      isSuccessCode(response.data.code) ? (state.registerGroupDataSource = state.registerGroupDataSource.filter(function (entryItem?: DynamicValue) {
        return entryItem.uuid !== fieldValue;
      }), state.selectedRows = state.selectedRows.filter(function (entryItem?: DynamicValue) {
        return entryItem.uuid !== fieldValue;
      }), message.success(state.$t("dataModel.modbusModel.RegisterDeLSuccess"))) : response.data.code == 2002 && message.success(state.$t("dataModel.modbusModel.RegisterDeLFailed"));
      state.messageShowLoad = false;
    });
  }
  function registerConfig(fieldValue?: DynamicValue) {
    state.registerGroupListTable = false;
    state.registerUUID = fieldValue;
    state.registerAddressList(fieldValue);
  }
  function editRegisterConfig(optionRecord: Value) {
    state.isEditTrue = true;
    state.registerUUID = optionRecord.uuid;
    state.RegisterVisible = true;
    setTimeout(function () {
      state.RegisterForm.setFieldsValue({
        RegisterGroupName: optionRecord.name,
        RegisterFunction: optionRecord.function.toString(),
        RegisterStartAddress: optionRecord.registerStart.toString(),
        RegisterCount: optionRecord.registerCount.toString()
      });
    }, 100);
  }
  function registerAddressList(fieldValue?: DynamicValue) {
    state.messageShowLoad = true;
    state.dataSource = [];
    var uuidRecord: DynamicValue = {
      uuid: fieldValue
    };
    modbusApi.modbusModelRegisterList(uuidRecord).then(function (response?: DynamicValue) {
      state.dataSource = null == response.data.list ? [] : response.data.list;
      state.messageShowLoad = false;
    });
  }
  function deleteRecord() {
    confirm({
      content: state.$t("dataModel.deleteConfirm"),
      okText: state.$t("displayModel.ConfirmOk"),
      onOk: function () {
        if (state.selectDataTableUuid.length != 0) {
          var uuidRecord: DynamicValue = {
            uuid: state.selectDataTableUuid
          };
          modbusApi.modbusModelRegisterDel(uuidRecord).then(function (response?: DynamicValue) {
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
          });
        }
      },
      cancelText: state.$t("displayModel.ConfirmCancel"),
      onCancel: function () {}
    });
  }
  function onBlackCLK() {
    state.$router.push("/DeviceModel/ModbusModel");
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
  function chargeDataRecordType(fieldValue?: DynamicValue) {
    state.DataRecordType = parseInt(fieldValue);
  }
  const state: Record<string, Value> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => createLegacyForm() }; }, 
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
  const refsList: Record<string, Value> = {};
  const refs: DynamicValue = new Proxy({}, { get(_target?: DynamicValue, key?: DynamicValue) {if (typeof key !== "string") return undefined;const holder: DynamicValue = refsList[key];return holder ? holder.value : undefined;}, set(_target?: DynamicValue, key?: DynamicValue, value?: DynamicValue) {if (typeof key === "string" && refsList[key]) {refsList[key].value = value;return true;}return false;} });
  const __i18nProxy: Value = { get locale() { return __locale.value; }, set locale(v: Value) { __locale.value = v; }, t: (...args: Value[]) => (__t as Value)(...args) };
  isEditRegisterTrue.value = true;
  isEditTrue.value = false;
  pagination.value = {
    pageSize: 15,
    showSizeChanger: true
  };
  localUpgradeUrl.value = routes.LOCALUPGATEDATAMODEL + "/" + state.$route.params.uid;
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
    onSelect: state.onDataTableSelect,
    onSelectAll: state.onDataTableSelectAll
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
    slotName: state.$t("dataModel.oidName"),
    scopedSlots: {
      filterDropdown: "filterDropdown",
      filterIcon: "filterIcon",
      customRender: "oidName",
      title: state.$t("dataModel.oidName")
    },
    width: "20%",
    dataIndex: "name",
    onFilter: function (toLowerCaseValue?: Value, recordData?: Value) {
      return recordData.name.toString().toLowerCase().includes(toLowerCaseValue.toLowerCase());
    },
    onFilterDropdownVisibleChange: function (dataValue?: Value) {
      dataValue && setTimeout(function () {
        state.searchInput.focus();
      }, 0);
    }
  }, {
    slotName: state.$t("dataModel.modbusModel.RegisterAddress"),
    scopedSlots: {
      customRender: "RegisterAddress",
      title: state.$t("dataModel.modbusModel.RegisterAddress")
    },
    width: "20%",
    align: "center",
    dataIndex: "registerAddress"
  }, {
    slotName: state.$t("dataModel.oidType"),
    scopedSlots: {
      customRender: "oidType",
      title: state.$t("dataModel.oidType")
    },
    width: "15%",
    align: "center",
    dataIndex: "type"
  }, {
    slotName: state.$t("dataModel.oidAuth"),
    scopedSlots: {
      customRender: "oidAuth",
      title: state.$t("dataModel.oidAuth")
    },
    width: "15%",
    align: "center",
    dataIndex: "auth"
  }, {
    slotName: state.$t("dataModel.DataUnit"),
    scopedSlots: {
      customRender: "dataUnit",
      title: state.$t("dataModel.DataUnit")
    },
    width: "10%",
    align: "center",
    dataIndex: "unit"
  }, {
    title: state.$t("dataModel.modelTableOpt"),
    width: "15%",
    scopedSlots: {
      customRender: "action"
    }
  }];
  registerGroupColumns.value = [{
    slotName: state.$t("dataModel.modbusModel.RegisterGroupName"),
    scopedSlots: {
      customRender: "name",
      title: state.$t("dataModel.modbusModel.RegisterGroupName")
    },
    width: "10%",
    dataIndex: "name"
  }, {
    slotName: state.$t("dataModel.modbusModel.RegisterFunction"),
    scopedSlots: {
      customRender: "function",
      title: state.$t("dataModel.modbusModel.RegisterFunction")
    },
    width: "10%",
    align: "left",
    dataIndex: "function"
  }, {
    slotName: state.$t("dataModel.modbusModel.RegisterStartAddress"),
    scopedSlots: {
      customRender: "registerStart",
      title: state.$t("dataModel.modbusModel.RegisterStartAddress")
    },
    width: "10%",
    align: "center",
    dataIndex: "registerStart"
  }, {
    slotName: state.$t("dataModel.modbusModel.RegisterCount"),
    scopedSlots: {
      customRender: "registerCount",
      title: state.$t("dataModel.modbusModel.RegisterCount")
    },
    width: "10%",
    align: "center",
    dataIndex: "registerCount"
  }, {
    title: state.$t("dataModel.modelTableOpt"),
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
  onMounted(function () {

  });
  onActivated(function () {

  });
  (() => {
    state.registerGroupList();
    state.registerGroupListTable = true;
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
    refsList,
    refs,
    __i18nProxy,
    state,
  };
}

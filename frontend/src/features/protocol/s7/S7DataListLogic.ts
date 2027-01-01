/* eslint-disable */
// Extracted setup logic for frontend/src/views/protocol/S7DataList.vue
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
import * as s7Api from "@/api/services/S7Api";
import * as routes from "@/constants/Routes";
import * as excelExportUtils from "@/utils/modules/ExcelExportUtils";
import type { DynamicValue } from "@/types/dynamic";
type Value = ReturnType<typeof JSON.parse>;

export function useProtocolS7DataListLogic(__emitDecl?: Value) {
  function __getPath(obj: Value, pathValue: string): Value {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
  var itemList: Value[] = [];
  const __route = __useRoute();
  const __router = __useRouter();
  const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
  const __vuex = __createPiniaCompat();
  const __form_ref_RegisterForm = __ref(null);
  const __form_ref_EditForm = __ref(null);
  const RegisterForm = __createLegacyForm({ formRef: __form_ref_RegisterForm }) as unknown as Record<string, Value>;
  const EditForm = __createLegacyForm({ formRef: __form_ref_EditForm }) as unknown as Record<string, Value>;
  const isEdit = __ref<Value>(undefined);
  const pagination = __ref<Value>(undefined);
  const localUpgradeUrl = __ref<Value>(undefined);
  const json_fields_cn = __ref<Value>(undefined);
  const json_meta = __ref<Value>(undefined);
  const exportName = __ref<Value>(undefined);
  const DataFrom = __ref<Value>(undefined);
  const DataRecordType = __ref<Value>(undefined);
  const registerGroupListTable = __ref<Value>(undefined);
  const error = __ref<Value>(undefined);
  const NodeIDAccessLevel = __ref<Value>(undefined);
  const ShowRegisterLoading = __ref<Value>(undefined);
  const alarmStatus = __ref<Value>(undefined);
  const recordStatus = __ref<Value>(undefined);
  const selectDataTableUuid = __ref<Value>(undefined);
  const rowSelection = __ref<Value>(undefined);
  const searchText = __ref<Value>(undefined);
  const searchInput = __ref<Value>(undefined);
  const searchedColumn = __ref<Value>(undefined);
  const S7DataType = __ref<Value>(undefined);
  const RegisterVisible = __ref<Value>(undefined);
  const editVisible = __ref<Value>(undefined);
  const messageShowLoad = __ref<Value>(undefined);
  const RegisterMessageShowLoad = __ref<Value>(undefined);
  const registerGroupColumns = __ref<Value>(undefined);
  const dataSource = __ref<Value>(undefined);
  const registerGroupDataSource = __ref<Value>(undefined);
  const selectedRows = __ref<Value>(undefined);
  function handleExport() {
    var componentInstanceSecondary = __state;
    return runTask(getTaskRuntime().mark(function resolveValue() {
      var localValue: Value;
      return getTaskRuntime().wrap(function (prevValue?: Value) {
        for (;;) switch (prevValue.prev = prevValue.next) {
          case 0:
            return localValue = componentInstanceSecondary.registerGroupDataSource.map(function (entryItem?: Value) {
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
  function beforeUpload() {
    __message.loading({
      content: __state.$t("dataModel.opcuaModel.ImportNodeIDLoading"),
      duration: 0
    } as Value);
  }
  function isSpec(resultValue: Value) {
    return /[~!@#$%^&*<>|'-]/gi.test(resultValue);
  }
  function isValidateTxtNonSpec(selectedValue: Value, charAtValue: Value, cellValue: Value) {
    if (null != charAtValue && "" !== charAtValue) {
      var charAtValueSecondary = charAtValue.charAt(0);
      __state.isSpec(charAtValue) || -1 !== charAtValue.indexOf(" ") || !isNaN(parseFloat(charAtValueSecondary)) && isFinite(charAtValueSecondary) ? cellValue(new Error(__state.$t("status.noSpecialCharOrSpace"))) : cellValue();
    } else cellValue();
  }
  function localUpgradeCharge(fileValue: Value) {
    if (__state.dataSource = [], __state.messageShowLoad = true, "done" === fileValue.file.status) {
      var responseValue = fileValue.file.response;
      __message.destroy();
      responseValue.Code == 0 ? (__message.success("".concat(fileValue.file.name, " ") + __state.$t("dataModel.importSuccess")), __state.NodeIdList(__state.registerUUID)) : -2 == responseValue.Code ? __message.error("".concat(fileValue.file.name, " ") + __state.$t("dataModel.FormatError")) : __message.error("".concat(fileValue.file.name, " ") + __state.$t("SystemUpgrade.UpgradeFileSaveError"));
    } else fileValue.file.status;
    __state.messageShowLoad = false;
  }
  function handleSearch(rowValue: Value, payloadValue: Value, fieldValueTertiary: Value) {
    payloadValue();
    __state.searchText = rowValue[0];
    __state.searchedColumn = fieldValueTertiary;
  }
  function handleReset(fieldValueQuaternary: Value) {
    fieldValueQuaternary();
    __state.searchText = "";
  }
  function DataFromCharge(fieldValueQuinary: Value) {
    __state.DataFrom = fieldValueQuinary;
  }
  function DataTypeCharge(fieldValueSenary: Value) {
    __state.S7DataType = fieldValueSenary;
  }
  function chargeDataRecordType(fieldValueSeptenary: Value) {
    __state.DataRecordType = parseInt(fieldValueSeptenary);
  }
  function onClose() {
    __state.RegisterVisible = false;
  }
  function edit(recordItem: Value) {
    var componentInstanceTertiary = __state;
    __state.isEdit = true;
    __state.RegisterVisible = true;
    __state.editingKey = recordItem.uuid;
    __state.alarmStatus = recordItem.alarm;
    __state.recordStatus = recordItem.record;
    __state.ShowRegisterLoading = true;
    __state.DataRecordType = recordItem.RecordType;
    __state.DataFrom = recordItem.DataFromType;
    recordItem.recordInterval == 0 && (recordItem.recordInterval = 1);
    __state.S7DataType = recordItem.type;
    setTimeout(function () {
      componentInstanceTertiary.RegisterForm.setFieldsValue({
        NodeIDName: recordItem.name,
        DataFromType: recordItem.DataFromType,
        NodeIDDataType: recordItem.type,
        NodeIDAccessLevel: recordItem.auth,
        dataUnit: recordItem.unit,
        DBOffset: recordItem.DBOffset,
        StringLength: recordItem.StringMaxLength,
        IsHaveUnsigned: recordItem.IsHaveUnsigned ? recordItem.IsHaveUnsigned.toString() : "0",
        ConversionExpression: recordItem.conversionExpression,
        NodeIDDec: recordItem.Description
      });
      recordItem.alarm == 1 ? componentInstanceTertiary.RegisterForm.setFieldsValue({
        dataAlarm: recordItem.alarm.toString(),
        AlarmLevel: recordItem.alarmLevel.toString(),
        dataRecord: recordItem.record.toString(),
        AlarmMessage: recordItem.AlarmMessage,
        AlarmClearMessage: recordItem.AlarmClearMessage
      }) : recordItem.record == 1 ? componentInstanceTertiary.RegisterForm.setFieldsValue({
        dataAlarm: recordItem.alarm.toString(),
        dataRecord: recordItem.record.toString(),
        dataRecordType: recordItem.RecordType.toString(),
        dataRecordChargeValue: recordItem.RecordDataCharge.toString(),
        dataRecordTime: recordItem.recordInterval.toString()
      }) : componentInstanceTertiary.RegisterForm.setFieldsValue({
        dataRecord: recordItem.record.toString(),
        dataAlarm: recordItem.alarm.toString()
      });
      componentInstanceTertiary.DataFrom == 0 && componentInstanceTertiary.RegisterForm.setFieldsValue({
        DBIndex: recordItem.DBIndex.toString()
      });
      componentInstanceTertiary.ShowRegisterLoading = false;
    }, 500);
    __state.editVisible = true;
  }
  function save() {
    var componentInstanceQuaternary = __state;
    __state.RegisterForm.validateFields(function (fieldValueOctonary?: Value) {
      if (!fieldValueOctonary) {
        var uuidRecord: Record<string, Value> = {
          uuid: componentInstanceQuaternary.editingKey,
          muid: componentInstanceQuaternary.$route.params.uid,
          data: {
            name: componentInstanceQuaternary.RegisterForm.getFieldValue("NodeIDName"),
            DataFromType: componentInstanceQuaternary.RegisterForm.getFieldValue("DataFromType"),
            auth: componentInstanceQuaternary.RegisterForm.getFieldValue("NodeIDAccessLevel"),
            type: componentInstanceQuaternary.RegisterForm.getFieldValue("NodeIDDataType"),
            unit: componentInstanceQuaternary.RegisterForm.getFieldValue("dataUnit"),
            DBOffset: componentInstanceQuaternary.RegisterForm.getFieldValue("DBOffset"),
            StringMaxLength: parseInt(componentInstanceQuaternary.RegisterForm.getFieldValue("StringLength")),
            IsHaveUnsigned: parseInt(componentInstanceQuaternary.RegisterForm.getFieldValue("IsHaveUnsigned")),
            conversionExpression: componentInstanceQuaternary.RegisterForm.getFieldValue("ConversionExpression"),
            alarm: parseInt(componentInstanceQuaternary.RegisterForm.getFieldValue("dataAlarm")),
            record: parseInt(componentInstanceQuaternary.RegisterForm.getFieldValue("dataRecord")),
            Description: componentInstanceQuaternary.RegisterForm.getFieldValue("NodeIDDec")
          }
        };
        uuidRecord.data.alarm == 1 && (uuidRecord.data.alarmLevel = parseInt(componentInstanceQuaternary.RegisterForm.getFieldValue("AlarmLevel")), uuidRecord.data.AlarmMessage = componentInstanceQuaternary.RegisterForm.getFieldValue("AlarmMessage"), uuidRecord.data.AlarmClearMessage = componentInstanceQuaternary.RegisterForm.getFieldValue("AlarmClearMessage"));
        uuidRecord.data.record == 1 && (uuidRecord.data.recordInterval = parseInt(componentInstanceQuaternary.RegisterForm.getFieldValue("dataRecordTime")), uuidRecord.data.RecordType = parseInt(componentInstanceQuaternary.RegisterForm.getFieldValue("dataRecordType")), uuidRecord.data.recordInterval = parseInt(componentInstanceQuaternary.RegisterForm.getFieldValue("dataRecordTime")), uuidRecord.data.RecordDataCharge = componentInstanceQuaternary.RegisterForm.getFieldValue("dataRecordChargeValue") ? componentInstanceQuaternary.RegisterForm.getFieldValue("dataRecordChargeValue").toString() : "");
        componentInstanceQuaternary.DataFrom == 0 && (uuidRecord.data.DBIndex = parseInt(componentInstanceQuaternary.RegisterForm.getFieldValue("DBIndex")));
        var currentFieldValueTertiary = componentInstanceQuaternary;
        s7Api.editS7Data(uuidRecord).then(function (response?: Value) {
          if (response.data.code == 2002) {
            var computedValue: Value[] = toArray<Value>(currentFieldValueTertiary.registerGroupDataSource),
              memberValueSecondary = computedValue.filter(function (entryItemSecondary?: Value) {
                return currentFieldValueTertiary.editingKey === entryItemSecondary.uuid;
              })[0];
            memberValueSecondary && (currentFieldValueTertiary.DataFrom = parseInt(currentFieldValueTertiary.RegisterForm.getFieldValue("DataFromType")), memberValueSecondary.name = currentFieldValueTertiary.RegisterForm.getFieldValue("NodeIDName"), memberValueSecondary.NodeIDPath = currentFieldValueTertiary.RegisterForm.getFieldValue("NodeIDPath"), memberValueSecondary.DataFromType = parseInt(currentFieldValueTertiary.RegisterForm.getFieldValue("DataFromType")), memberValueSecondary.DBIndex = parseInt(currentFieldValueTertiary.RegisterForm.getFieldValue("DBIndex")), memberValueSecondary.DBOffset = currentFieldValueTertiary.RegisterForm.getFieldValue("DBOffset"), memberValueSecondary.StringMaxLength = parseInt(currentFieldValueTertiary.RegisterForm.getFieldValue("StringLength")), memberValueSecondary.IsHaveUnsigned = parseInt(currentFieldValueTertiary.RegisterForm.getFieldValue("IsHaveUnsigned")), memberValueSecondary.auth = currentFieldValueTertiary.RegisterForm.getFieldValue("NodeIDAccessLevel"), memberValueSecondary.type = currentFieldValueTertiary.RegisterForm.getFieldValue("NodeIDDataType"), memberValueSecondary.unit = currentFieldValueTertiary.RegisterForm.getFieldValue("dataUnit"), memberValueSecondary.conversionExpression = currentFieldValueTertiary.RegisterForm.getFieldValue("ConversionExpression"), memberValueSecondary.alarm = parseInt(currentFieldValueTertiary.RegisterForm.getFieldValue("dataAlarm")), memberValueSecondary.alarmLevel = parseInt(currentFieldValueTertiary.RegisterForm.getFieldValue("AlarmLevel")), memberValueSecondary.AlarmMessage = currentFieldValueTertiary.RegisterForm.getFieldValue("AlarmMessage"), memberValueSecondary.AlarmClearMessage = currentFieldValueTertiary.RegisterForm.getFieldValue("AlarmClearMessage"), memberValueSecondary.record = parseInt(currentFieldValueTertiary.RegisterForm.getFieldValue("dataRecord")), memberValueSecondary.RecordType = parseInt(currentFieldValueTertiary.RegisterForm.getFieldValue("dataRecordType")), memberValueSecondary.recordInterval = parseInt(currentFieldValueTertiary.RegisterForm.getFieldValue("dataRecordTime")), memberValueSecondary.RecordDataCharge = currentFieldValueTertiary.RegisterForm.getFieldValue("dataRecordChargeValue") ? currentFieldValueTertiary.RegisterForm.getFieldValue("dataRecordChargeValue").toString() : "", currentFieldValueTertiary.registerGroupDataSource = computedValue);
            __message.success(currentFieldValueTertiary.$t("dataModel.saveSuccess"));
            currentFieldValueTertiary.RegisterVisible = false;
          } else __message.error(currentFieldValueTertiary.$t("dataModel.saveFailed"));
        });
      }
    });
  }
  function NodeIdList() {
    __state.messageShowLoad = true;
    var muidRecord: Record<string, Value> = {
      muid: __state.$route.params.uid
    };
    __state.RegisterVisible = false;
    var componentInstanceQuinary = __state;
    componentInstanceQuinary.registerGroupDataSource = [];
    s7Api.getS7DataList(muidRecord).then(function (responseSecondary?: Value) {
      componentInstanceQuinary.messageShowLoad = false;
      responseSecondary.data.code == 0 && (componentInstanceQuinary.registerGroupDataSource = responseSecondary.data.list);
    }).catch(function () {
      componentInstanceQuinary.messageShowLoad = false;
      __message.error(componentInstanceQuinary.$t("loginPage.serverError"), 3);
    });
  }
  function AddNodeId() {
    var componentInstanceSenary = __state;
    __state.RegisterForm.validateFields(function (fieldValueNonary?: Value) {
      if (!fieldValueNonary) {
        componentInstanceSenary.messageShowLoad = true;
        var muidRecordSecondary: Record<string, Value> = {
          muid: componentInstanceSenary.$route.params.uid,
          modeltype: 15,
          name: componentInstanceSenary.RegisterForm.getFieldValue("NodeIDName"),
          DataFromType: componentInstanceSenary.RegisterForm.getFieldValue("DataFromType"),
          DBIndex: parseInt(componentInstanceSenary.RegisterForm.getFieldValue("DBIndex")),
          DBOffset: componentInstanceSenary.RegisterForm.getFieldValue("DBOffset"),
          StringMaxLength: parseInt(componentInstanceSenary.RegisterForm.getFieldValue("StringLength")),
          IsHaveUnsigned: parseInt(componentInstanceSenary.RegisterForm.getFieldValue("IsHaveUnsigned")),
          auth: componentInstanceSenary.RegisterForm.getFieldValue("NodeIDAccessLevel"),
          type: componentInstanceSenary.RegisterForm.getFieldValue("NodeIDDataType"),
          unit: componentInstanceSenary.RegisterForm.getFieldValue("dataUnit"),
          conversionExpression: componentInstanceSenary.RegisterForm.getFieldValue("ConversionExpression"),
          alarm: parseInt(componentInstanceSenary.RegisterForm.getFieldValue("dataAlarm")),
          alarmLevel: parseInt(componentInstanceSenary.RegisterForm.getFieldValue("AlarmLevel")),
          AlarmMessage: componentInstanceSenary.RegisterForm.getFieldValue("AlarmMessage"),
          AlarmClearMessage: componentInstanceSenary.RegisterForm.getFieldValue("AlarmClearMessage"),
          record: parseInt(componentInstanceSenary.RegisterForm.getFieldValue("dataRecord")),
          RecordType: componentInstanceSenary.RegisterForm.getFieldValue("dataRecordType") ? parseInt(componentInstanceSenary.RegisterForm.getFieldValue("dataRecordType")) : 0,
          recordInterval: componentInstanceSenary.RegisterForm.getFieldValue("dataRecordTime") ? parseInt(componentInstanceSenary.RegisterForm.getFieldValue("dataRecordTime")) : 0,
          RecordDataCharge: componentInstanceSenary.RegisterForm.getFieldValue("dataRecordChargeValue") ? componentInstanceSenary.RegisterForm.getFieldValue("dataRecordChargeValue").toString() : "",
          Description: componentInstanceSenary.RegisterForm.getFieldValue("NodeIDDec")
        };
        componentInstanceSenary.RegisterVisible = false;
        var currentFieldValueQuaternary = componentInstanceSenary;
        s7Api.addS7Data(muidRecordSecondary).then(function (responseTertiary?: Value) {
          currentFieldValueQuaternary.messageShowLoad = false;
          responseTertiary.data.code == 2002 ? (currentFieldValueQuaternary.NodeIdList(), __message.success(currentFieldValueQuaternary.$t("dataModel.saveSuccess"))) : responseTertiary.data.code == 2001 ? __message.error(currentFieldValueQuaternary.$t("dataModel.modbusModel.RegisterExist")) : __message.error(currentFieldValueQuaternary.$t("dataModel.saveFailed"));
        }).catch(function () {
          currentFieldValueQuaternary.messageShowLoad = false;
          __message.error(currentFieldValueQuaternary.$t("loginPage.serverError"), 3);
        });
      }
    });
  }
  function deleteRecord(fieldValueDenary: Value, fieldValueAuxiliary: Value) {
    var componentInstanceSeptenary = __state,
      uuidRecordSecondary: Record<string, Value> = {
        uuid: fieldValueDenary,
        muid: fieldValueAuxiliary
      };
    s7Api.delS7Data(uuidRecordSecondary).then(function (responseQuaternary?: Value) {
      responseQuaternary.data.code == 200 ? (__message.success(componentInstanceSeptenary.$t("dataModel.deleteSuccess")), componentInstanceSeptenary.NodeIdList()) : __message.error(componentInstanceSeptenary.$t("dataModel.deleteFailed"));
    });
  }
  function onBlackCLK() {
    __state.$router.push("/DeviceModel/SiemensS7Model");
  }
  function alarmCharge(fieldValueAlternate: Value) {
    __state.alarmStatus = parseInt(fieldValueAlternate);
    var componentInstanceOctonary = __state;
    __nextTick(function () {
      componentInstanceOctonary.RegisterForm.setFieldsValue({
        AlarmLevel: "0"
      });
    });
  }
  function recordCharge(fieldValueBackup: Value) {
    __state.recordStatus = parseInt(fieldValueBackup);
  }
  const __state: Record<string, Value> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return __refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return __eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => __createLegacyForm() }; }, 
    get isEdit() {return isEdit.value;},
    set isEdit(v: Value) {isEdit.value = v;},
    get pagination() {return pagination.value;},
    set pagination(v: Value) {pagination.value = v;},
    get localUpgradeUrl() {return localUpgradeUrl.value;},
    set localUpgradeUrl(v: Value) {localUpgradeUrl.value = v;},
    get json_fields_cn() {return json_fields_cn.value;},
    set json_fields_cn(v: Value) {json_fields_cn.value = v;},
    get json_meta() {return json_meta.value;},
    set json_meta(v: Value) {json_meta.value = v;},
    get exportName() {return exportName.value;},
    set exportName(v: Value) {exportName.value = v;},
    get DataFrom() {return DataFrom.value;},
    set DataFrom(v: Value) {DataFrom.value = v;},
    get DataRecordType() {return DataRecordType.value;},
    set DataRecordType(v: Value) {DataRecordType.value = v;},
    get registerGroupListTable() {return registerGroupListTable.value;},
    set registerGroupListTable(v: Value) {registerGroupListTable.value = v;},
    get error() {return error.value;},
    set error(v: Value) {error.value = v;},
    get NodeIDAccessLevel() {return NodeIDAccessLevel.value;},
    set NodeIDAccessLevel(v: Value) {NodeIDAccessLevel.value = v;},
    get ShowRegisterLoading() {return ShowRegisterLoading.value;},
    set ShowRegisterLoading(v: Value) {ShowRegisterLoading.value = v;},
    get alarmStatus() {return alarmStatus.value;},
    set alarmStatus(v: Value) {alarmStatus.value = v;},
    get recordStatus() {return recordStatus.value;},
    set recordStatus(v: Value) {recordStatus.value = v;},
    get selectDataTableUuid() {return selectDataTableUuid.value;},
    set selectDataTableUuid(v: Value) {selectDataTableUuid.value = v;},
    get rowSelection() {return rowSelection.value;},
    set rowSelection(v: Value) {rowSelection.value = v;},
    get searchText() {return searchText.value;},
    set searchText(v: Value) {searchText.value = v;},
    get searchInput() {return searchInput.value;},
    set searchInput(v: Value) {searchInput.value = v;},
    get searchedColumn() {return searchedColumn.value;},
    set searchedColumn(v: Value) {searchedColumn.value = v;},
    get S7DataType() {return S7DataType.value;},
    set S7DataType(v: Value) {S7DataType.value = v;},
    get RegisterVisible() {return RegisterVisible.value;},
    set RegisterVisible(v: Value) {RegisterVisible.value = v;},
    get editVisible() {return editVisible.value;},
    set editVisible(v: Value) {editVisible.value = v;},
    get messageShowLoad() {return messageShowLoad.value;},
    set messageShowLoad(v: Value) {messageShowLoad.value = v;},
    get RegisterMessageShowLoad() {return RegisterMessageShowLoad.value;},
    set RegisterMessageShowLoad(v: Value) {RegisterMessageShowLoad.value = v;},
    get registerGroupColumns() {return registerGroupColumns.value;},
    set registerGroupColumns(v: Value) {registerGroupColumns.value = v;},
    get dataSource() {return dataSource.value;},
    set dataSource(v: Value) {dataSource.value = v;},
    get registerGroupDataSource() {return registerGroupDataSource.value;},
    set registerGroupDataSource(v: Value) {registerGroupDataSource.value = v;},
    get selectedRows() {return selectedRows.value;},
    set selectedRows(v: Value) {selectedRows.value = v;},
    get RegisterForm() {return RegisterForm;},
    get EditForm() {return EditForm;},
    handleExport: handleExport,
    beforeUpload: beforeUpload,
    isSpec: isSpec,
    isValidateTxtNonSpec: isValidateTxtNonSpec,
    localUpgradeCharge: localUpgradeCharge,
    handleSearch: handleSearch,
    handleReset: handleReset,
    DataFromCharge: DataFromCharge,
    DataTypeCharge: DataTypeCharge,
    chargeDataRecordType: chargeDataRecordType,
    onClose: onClose,
    edit: edit,
    save: save,
    NodeIdList: NodeIdList,
    AddNodeId: AddNodeId,
    deleteRecord: deleteRecord,
    onBlackCLK: onBlackCLK,
    alarmCharge: alarmCharge,
    recordCharge: recordCharge
  };
  const __refsList: Record<string, Value> = {};
  const __refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = __refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && __refsList[key]) {__refsList[key].value = value;return true;}return false;} });
  const __i18nProxy: Value = { get locale() { return __locale.value; }, set locale(v: Value) { __locale.value = v; }, t: (...args: Value[]) => (__t as Value)(...args) };
  isEdit.value = false;
  pagination.value = {
    pageSize: 15,
    showSizeChanger: true
  };
  localUpgradeUrl.value = routes.LOCALUPGATEDATAMODEL + "/" + __state.$route.params.uid;
  json_fields_cn.value = {
    "数据名称": "name",
    "数据来源": {
      field: "DataFromType",
      callback: function (fieldValueSecondary?: Value) {
        switch (fieldValueSecondary) {
          case 0:
            return "DB";
          case 1:
            return "I区";
          case 2:
            return "Q区";
          case 3:
            return "M区";
        }
      }
    },
    "数据块序号": "DBIndex",
    "数据偏移": "DBOffset",
    "字符串长度": "StringMaxLength",
    "是否有符号": {
      field: "IsHaveUnsigned",
      callback: function (itemValue?: Value) {
        switch (itemValue) {
          case 0:
            return "有符号";
          case 1:
            return "无符号";
        }
      }
    },
    "权限(ReadOnly,ReadWrite)": "auth",
    "类型": {
      field: "type",
      callback: function (currentFieldValue?: Value) {
        switch (currentFieldValue) {
          case "0":
            return "Bool";
          case "1":
            return "Byte";
          case "2":
            return "SINT";
          case "3":
            return "INT";
          case "4":
            return "DINT";
          case "5":
            return "USINT";
          case "6":
            return "UINT";
          case "7":
            return "UDINT";
          case "8":
            return "LINT";
          case "9":
            return "REAL";
          case "10":
            return "LREAL";
          case "11":
            return "TIME";
          case "12":
            return "LTIME";
          case "13":
            return "S5TIME";
          case "14":
            return "DATE";
          case "15":
            return "DATE_AND_TIME";
          case "16":
            return "WSTRING";
          case "17":
            return "String";
          case "18":
            return "ULINT";
          case "19":
            return "WORD";
          case "20":
            return "DWORD";
          case "21":
            return "LWORD";
          case "22":
            return "CHAR";
          case "23":
            return "WCHAR";
        }
      }
    },
    "单位": "unit",
    "转换关系": "conversionExpression",
    "是否告警(是,否)": {
      field: "alarm",
      callback: function (fieldValue?: Value) {
        switch (fieldValue) {
          case 0:
            return "否";
          case 1:
            return "是";
        }
      }
    },
    "告警等级(提示、次要、重要、紧急、致命)": {
      field: "alarmLevel",
      callback: function (entryValue?: Value) {
        switch (entryValue) {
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
      callback: function (dataValue?: Value) {
        switch (dataValue) {
          case 0:
            return "否";
          case 1:
            return "是";
        }
      }
    },
    "存储类型(变化存储、定时存储、即时存储)": {
      field: "RecordType",
      callback: function (optionValue?: Value) {
        switch (optionValue) {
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
    "数据ID(勿修改，留空即可新增)": "uuid"
  };
  json_meta.value = [[{
    " key ": " charset ",
    " value ": " utf- 8 "
  }]];
  exportName.value = "西门子S7数据模板";
  DataFrom.value = 0;
  DataRecordType.value = 0;
  registerGroupListTable.value = true;
  error.value = "";
  NodeIDAccessLevel.value = [];
  ShowRegisterLoading.value = false;
  alarmStatus.value = 0;
  recordStatus.value = 0;
  selectDataTableUuid.value = [];
  rowSelection.value = {
    onSelect: __state.onDataTableSelect,
    onSelectAll: __state.onDataTableSelectAll
  };
  searchText.value = "";
  searchInput.value = null;
  searchedColumn.value = "";
  S7DataType.value = 0;
  RegisterVisible.value = false;
  editVisible.value = false;
  messageShowLoad.value = false;
  RegisterMessageShowLoad.value = false;
  registerGroupColumns.value = [{
    slotName: __state.$t("dataModel.opcuaModel.NodeIDName"),
    scopedSlots: {
      filterDropdown: "filterDropdown",
      filterIcon: "filterIcon",
      customRender: "name",
      title: __state.$t("dataModel.opcuaModel.NodeIDName")
    },
    width: "15%",
    dataIndex: "name",
    onFilter: function (toLowerCaseValue?: Value, recordData?: Value) {
      return recordData.name.toString().toLowerCase().includes(toLowerCaseValue.toLowerCase());
    },
    onFilterDropdownVisibleChange: function (inputValue?: Value) {
      inputValue && setTimeout(function () {
        __state.searchInput.focus();
      }, 0);
    }
  }, {
    slotName: __state.$t("dataModel.SimS7Model.DataFrom"),
    scopedSlots: {
      customRender: "DataFrom",
      title: __state.$t("dataModel.SimS7Model.DataFrom")
    },
    width: "15%",
    align: "left",
    dataIndex: "DataFromType"
  }, {
    slotName: __state.$t("dataModel.opcuaModel.NodeIDDataType"),
    scopedSlots: {
      customRender: "NodeIDDataType",
      title: __state.$t("dataModel.opcuaModel.NodeIDDataType")
    },
    width: "15%",
    align: "center",
    dataIndex: "type"
  }, {
    slotName: __state.$t("dataModel.opcuaModel.NodeIDAccessLevel"),
    scopedSlots: {
      customRender: "NodeIDAccessLevel",
      title: __state.$t("dataModel.opcuaModel.NodeIDAccessLevel")
    },
    width: "15%",
    align: "center",
    dataIndex: "auth"
  }, {
    title: __state.$t("dataModel.modelTableOpt"),
    width: "15%",
    scopedSlots: {
      customRender: "action"
    }
  }];
  dataSource.value = itemList;
  registerGroupDataSource.value = [];
  selectedRows.value = [];
  (RegisterForm as unknown as {setInitialValues(v: Record<string, unknown>): void;}).setInitialValues({ "DataFromType": 0, "StringLength": '254', "IsHaveUnsigned": '0', "dataRecordType": '0' });
  __onMounted(function () {

  });
  __onActivated(function () {

  });
  (() => {
    __state.NodeIdList();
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
    __form_ref_RegisterForm,
    __form_ref_EditForm,
    RegisterForm,
    EditForm,
    isEdit,
    pagination,
    localUpgradeUrl,
    json_fields_cn,
    json_meta,
    exportName,
    DataFrom,
    DataRecordType,
    registerGroupListTable,
    error,
    NodeIDAccessLevel,
    ShowRegisterLoading,
    alarmStatus,
    recordStatus,
    selectDataTableUuid,
    rowSelection,
    searchText,
    searchInput,
    searchedColumn,
    S7DataType,
    RegisterVisible,
    editVisible,
    messageShowLoad,
    RegisterMessageShowLoad,
    registerGroupColumns,
    dataSource,
    registerGroupDataSource,
    selectedRows,
    handleExport,
    beforeUpload,
    isSpec,
    isValidateTxtNonSpec,
    localUpgradeCharge,
    handleSearch,
    handleReset,
    DataFromCharge,
    DataTypeCharge,
    chargeDataRecordType,
    onClose,
    edit,
    save,
    NodeIdList,
    AddNodeId,
    deleteRecord,
    onBlackCLK,
    alarmCharge,
    recordCharge,
    __refsList,
    __refs,
    __i18nProxy,
    __state,
  };
}

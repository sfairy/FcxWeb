/* eslint-disable */
// Extracted setup logic for frontend/src/views/protocol/S7DataList.vue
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
import * as s7Api from "@/api/services/S7Api";
import * as routes from "@/constants/Routes";
import * as excelExportUtils from "@/utils/modules/ExcelExportUtils";
import type { DynamicValue } from "@/types/dynamic";
import { isSuccessCode } from "@/utils/response";
type Value = ReturnType<typeof JSON.parse>;

export function useProtocolS7DataListLogic(__emitDecl?: Value) {
  function __getPath(obj: Value, pathValue: string): Value {const parts: DynamicValue = pathValue.split(".");let cur: DynamicValue = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
  var itemList: Value[] = [];
  const __route: DynamicValue = useRoute();
  const __router: DynamicValue = useRouter();
  const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
  const __vuex: DynamicValue = createPiniaCompat();
  const __form_ref_RegisterForm: DynamicValue = ref(null);
  const __form_ref_EditForm: DynamicValue = ref(null);
  const RegisterForm: DynamicValue = createLegacyForm({ formRef: __form_ref_RegisterForm }) as unknown as Record<string, Value>;
  const EditForm: DynamicValue = createLegacyForm({ formRef: __form_ref_EditForm }) as unknown as Record<string, Value>;
  const isEdit: DynamicValue = ref<Value>(undefined);
  const pagination: DynamicValue = ref<Value>(undefined);
  const localUpgradeUrl: DynamicValue = ref<Value>(undefined);
  const json_fields_cn: DynamicValue = ref<Value>(undefined);
  const json_meta: DynamicValue = ref<Value>(undefined);
  const exportName: DynamicValue = ref<Value>(undefined);
  const DataFrom: DynamicValue = ref<Value>(undefined);
  const DataRecordType: DynamicValue = ref<Value>(undefined);
  const registerGroupListTable: DynamicValue = ref<Value>(undefined);
  const error: DynamicValue = ref<Value>(undefined);
  const NodeIDAccessLevel: DynamicValue = ref<Value>(undefined);
  const ShowRegisterLoading: DynamicValue = ref<Value>(undefined);
  const alarmStatus: DynamicValue = ref<Value>(undefined);
  const recordStatus: DynamicValue = ref<Value>(undefined);
  const selectDataTableUuid: DynamicValue = ref<Value>(undefined);
  const rowSelection: DynamicValue = ref<Value>(undefined);
  const searchText: DynamicValue = ref<Value>(undefined);
  const searchInput: DynamicValue = ref<Value>(undefined);
  const searchedColumn: DynamicValue = ref<Value>(undefined);
  const S7DataType: DynamicValue = ref<Value>(undefined);
  const RegisterVisible: DynamicValue = ref<Value>(undefined);
  const editVisible: DynamicValue = ref<Value>(undefined);
  const messageShowLoad: DynamicValue = ref<Value>(undefined);
  const RegisterMessageShowLoad: DynamicValue = ref<Value>(undefined);
  const registerGroupColumns: DynamicValue = ref<Value>(undefined);
  const dataSource: DynamicValue = ref<Value>(undefined);
  const registerGroupDataSource: DynamicValue = ref<Value>(undefined);
  const selectedRows: DynamicValue = ref<Value>(undefined);
  function handleExport() {
    return runTask(getTaskRuntime().mark(function resolveValue() {
      var localValue: Value;
      return getTaskRuntime().wrap(function (prevValue?: Value) {
        for (;;) switch (prevValue.prev = prevValue.next) {
          case 0:
            return localValue = state.registerGroupDataSource.map(function (entryItem?: Value) {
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
  function beforeUpload() {
    message.loading({
      content: state.$t("dataModel.opcuaModel.ImportNodeIDLoading"),
      duration: 0
    } as Value);
  }
  function isSpec(resultValue: Value) {
    return /[~!@#$%^&*<>|'-]/gi.test(resultValue);
  }
  function isValidateTxtNonSpec(selectedValue: Value, charAtValue: Value, cellValue: Value) {
    if (null != charAtValue && "" !== charAtValue) {
      var charAtValue2: DynamicValue = charAtValue.charAt(0);
      state.isSpec(charAtValue) || -1 !== charAtValue.indexOf(" ") || !isNaN(parseFloat(charAtValue2)) && isFinite(charAtValue2) ? cellValue(new Error(state.$t("status.noSpecialCharOrSpace"))) : cellValue();
    } else cellValue();
  }
  function localUpgradeCharge(fileValue: Value) {
    if (state.dataSource = [], state.messageShowLoad = true, "done" === fileValue.file.status) {
      var responseValue: DynamicValue = fileValue.file.response;
      message.destroy();
      responseValue.Code == 0 ? (message.success("".concat(fileValue.file.name, " ") + state.$t("dataModel.importSuccess")), state.NodeIdList(state.registerUUID)) : -2 == responseValue.Code ? message.error("".concat(fileValue.file.name, " ") + state.$t("dataModel.FormatError")) : message.error("".concat(fileValue.file.name, " ") + state.$t("SystemUpgrade.UpgradeFileSaveError"));
    } else fileValue.file.status;
    state.messageShowLoad = false;
  }
  function handleSearch(rowValue: Value, payloadValue: Value, fieldValue?: DynamicValue) {
    payloadValue();
    state.searchText = rowValue[0];
    state.searchedColumn = fieldValue;
  }
  function handleReset(fieldValue?: DynamicValue) {
    fieldValue();
    state.searchText = "";
  }
  function DataFromCharge(fieldValue?: DynamicValue) {
    state.DataFrom = fieldValue;
  }
  function DataTypeCharge(fieldValue?: DynamicValue) {
    state.S7DataType = fieldValue;
  }
  function chargeDataRecordType(fieldValue?: DynamicValue) {
    state.DataRecordType = parseInt(fieldValue);
  }
  function onClose() {
    state.RegisterVisible = false;
  }
  function edit(recordItem: Value) {
    state.isEdit = true;
    state.RegisterVisible = true;
    state.editingKey = recordItem.uuid;
    state.alarmStatus = recordItem.alarm;
    state.recordStatus = recordItem.record;
    state.ShowRegisterLoading = true;
    state.DataRecordType = recordItem.RecordType;
    state.DataFrom = recordItem.DataFromType;
    recordItem.recordInterval == 0 && (recordItem.recordInterval = 1);
    state.S7DataType = recordItem.type;
    setTimeout(function () {
      state.RegisterForm.setFieldsValue({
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
      recordItem.alarm == 1 ? state.RegisterForm.setFieldsValue({
        dataAlarm: recordItem.alarm.toString(),
        AlarmLevel: recordItem.alarmLevel.toString(),
        dataRecord: recordItem.record.toString(),
        AlarmMessage: recordItem.AlarmMessage,
        AlarmClearMessage: recordItem.AlarmClearMessage
      }) : recordItem.record == 1 ? state.RegisterForm.setFieldsValue({
        dataAlarm: recordItem.alarm.toString(),
        dataRecord: recordItem.record.toString(),
        dataRecordType: recordItem.RecordType.toString(),
        dataRecordChargeValue: recordItem.RecordDataCharge.toString(),
        dataRecordTime: recordItem.recordInterval.toString()
      }) : state.RegisterForm.setFieldsValue({
        dataRecord: recordItem.record.toString(),
        dataAlarm: recordItem.alarm.toString()
      });
      state.DataFrom == 0 && state.RegisterForm.setFieldsValue({
        DBIndex: recordItem.DBIndex.toString()
      });
      state.ShowRegisterLoading = false;
    }, 500);
    state.editVisible = true;
  }
  function save() {
    state.RegisterForm.validateFields(function (fieldValue?: DynamicValue) {
      if (!fieldValue) {
        var uuidRecord: Record<string, Value> = {
          uuid: state.editingKey,
          muid: state.$route.params.uid,
          data: {
            name: state.RegisterForm.getFieldValue("NodeIDName"),
            DataFromType: state.RegisterForm.getFieldValue("DataFromType"),
            auth: state.RegisterForm.getFieldValue("NodeIDAccessLevel"),
            type: state.RegisterForm.getFieldValue("NodeIDDataType"),
            unit: state.RegisterForm.getFieldValue("dataUnit"),
            DBOffset: state.RegisterForm.getFieldValue("DBOffset"),
            StringMaxLength: parseInt(state.RegisterForm.getFieldValue("StringLength")),
            IsHaveUnsigned: parseInt(state.RegisterForm.getFieldValue("IsHaveUnsigned")),
            conversionExpression: state.RegisterForm.getFieldValue("ConversionExpression"),
            alarm: parseInt(state.RegisterForm.getFieldValue("dataAlarm")),
            record: parseInt(state.RegisterForm.getFieldValue("dataRecord")),
            Description: state.RegisterForm.getFieldValue("NodeIDDec")
          }
        };
        uuidRecord.data.alarm == 1 && (uuidRecord.data.alarmLevel = parseInt(state.RegisterForm.getFieldValue("AlarmLevel")), uuidRecord.data.AlarmMessage = state.RegisterForm.getFieldValue("AlarmMessage"), uuidRecord.data.AlarmClearMessage = state.RegisterForm.getFieldValue("AlarmClearMessage"));
        uuidRecord.data.record == 1 && (uuidRecord.data.recordInterval = parseInt(state.RegisterForm.getFieldValue("dataRecordTime")), uuidRecord.data.RecordType = parseInt(state.RegisterForm.getFieldValue("dataRecordType")), uuidRecord.data.recordInterval = parseInt(state.RegisterForm.getFieldValue("dataRecordTime")), uuidRecord.data.RecordDataCharge = state.RegisterForm.getFieldValue("dataRecordChargeValue") ? state.RegisterForm.getFieldValue("dataRecordChargeValue").toString() : "");
        state.DataFrom == 0 && (uuidRecord.data.DBIndex = parseInt(state.RegisterForm.getFieldValue("DBIndex")));
        var fieldValue2: DynamicValue = state;
        s7Api.editS7Data(uuidRecord).then(function (response?: Value) {
          if (response.data.code == 2002) {
            var computedValue: Value[] = toArray<Value>(fieldValue2.registerGroupDataSource),
              memberValue: DynamicValue = computedValue.filter(function (entryItem?: DynamicValue) {
                return fieldValue2.editingKey === entryItem.uuid;
              })[0];
            memberValue && (fieldValue2.DataFrom = parseInt(fieldValue2.RegisterForm.getFieldValue("DataFromType")), memberValue.name = fieldValue2.RegisterForm.getFieldValue("NodeIDName"), memberValue.NodeIDPath = fieldValue2.RegisterForm.getFieldValue("NodeIDPath"), memberValue.DataFromType = parseInt(fieldValue2.RegisterForm.getFieldValue("DataFromType")), memberValue.DBIndex = parseInt(fieldValue2.RegisterForm.getFieldValue("DBIndex")), memberValue.DBOffset = fieldValue2.RegisterForm.getFieldValue("DBOffset"), memberValue.StringMaxLength = parseInt(fieldValue2.RegisterForm.getFieldValue("StringLength")), memberValue.IsHaveUnsigned = parseInt(fieldValue2.RegisterForm.getFieldValue("IsHaveUnsigned")), memberValue.auth = fieldValue2.RegisterForm.getFieldValue("NodeIDAccessLevel"), memberValue.type = fieldValue2.RegisterForm.getFieldValue("NodeIDDataType"), memberValue.unit = fieldValue2.RegisterForm.getFieldValue("dataUnit"), memberValue.conversionExpression = fieldValue2.RegisterForm.getFieldValue("ConversionExpression"), memberValue.alarm = parseInt(fieldValue2.RegisterForm.getFieldValue("dataAlarm")), memberValue.alarmLevel = parseInt(fieldValue2.RegisterForm.getFieldValue("AlarmLevel")), memberValue.AlarmMessage = fieldValue2.RegisterForm.getFieldValue("AlarmMessage"), memberValue.AlarmClearMessage = fieldValue2.RegisterForm.getFieldValue("AlarmClearMessage"), memberValue.record = parseInt(fieldValue2.RegisterForm.getFieldValue("dataRecord")), memberValue.RecordType = parseInt(fieldValue2.RegisterForm.getFieldValue("dataRecordType")), memberValue.recordInterval = parseInt(fieldValue2.RegisterForm.getFieldValue("dataRecordTime")), memberValue.RecordDataCharge = fieldValue2.RegisterForm.getFieldValue("dataRecordChargeValue") ? fieldValue2.RegisterForm.getFieldValue("dataRecordChargeValue").toString() : "", fieldValue2.registerGroupDataSource = computedValue);
            message.success(fieldValue2.$t("dataModel.saveSuccess"));
            fieldValue2.RegisterVisible = false;
          } else message.error(fieldValue2.$t("dataModel.saveFailed"));
        });
      }
    });
  }
  function NodeIdList() {
    state.messageShowLoad = true;
    var muidRecord: Record<string, Value> = {
      muid: state.$route.params.uid
    };
    state.RegisterVisible = false;
    state.registerGroupDataSource = [];
    s7Api.getS7DataList(muidRecord).then(function (response?: DynamicValue) {
      state.messageShowLoad = false;
      isSuccessCode(response.data.code) && (state.registerGroupDataSource = response.data.list);
    }).catch(function () {
      state.messageShowLoad = false;
      message.error(state.$t("loginPage.serverError"), 3);
    });
  }
  function AddNodeId() {
    state.RegisterForm.validateFields(function (fieldValue?: DynamicValue) {
      if (!fieldValue) {
        state.messageShowLoad = true;
        var muidRecord: DynamicValue = {
          muid: state.$route.params.uid,
          modeltype: 15,
          name: state.RegisterForm.getFieldValue("NodeIDName"),
          DataFromType: state.RegisterForm.getFieldValue("DataFromType"),
          DBIndex: parseInt(state.RegisterForm.getFieldValue("DBIndex")),
          DBOffset: state.RegisterForm.getFieldValue("DBOffset"),
          StringMaxLength: parseInt(state.RegisterForm.getFieldValue("StringLength")),
          IsHaveUnsigned: parseInt(state.RegisterForm.getFieldValue("IsHaveUnsigned")),
          auth: state.RegisterForm.getFieldValue("NodeIDAccessLevel"),
          type: state.RegisterForm.getFieldValue("NodeIDDataType"),
          unit: state.RegisterForm.getFieldValue("dataUnit"),
          conversionExpression: state.RegisterForm.getFieldValue("ConversionExpression"),
          alarm: parseInt(state.RegisterForm.getFieldValue("dataAlarm")),
          alarmLevel: parseInt(state.RegisterForm.getFieldValue("AlarmLevel")),
          AlarmMessage: state.RegisterForm.getFieldValue("AlarmMessage"),
          AlarmClearMessage: state.RegisterForm.getFieldValue("AlarmClearMessage"),
          record: parseInt(state.RegisterForm.getFieldValue("dataRecord")),
          RecordType: state.RegisterForm.getFieldValue("dataRecordType") ? parseInt(state.RegisterForm.getFieldValue("dataRecordType")) : 0,
          recordInterval: state.RegisterForm.getFieldValue("dataRecordTime") ? parseInt(state.RegisterForm.getFieldValue("dataRecordTime")) : 0,
          RecordDataCharge: state.RegisterForm.getFieldValue("dataRecordChargeValue") ? state.RegisterForm.getFieldValue("dataRecordChargeValue").toString() : "",
          Description: state.RegisterForm.getFieldValue("NodeIDDec")
        };
        state.RegisterVisible = false;
        var fieldValue2: DynamicValue = state;
        s7Api.addS7Data(muidRecord).then(function (response?: DynamicValue) {
          fieldValue2.messageShowLoad = false;
          response.data.code == 2002 ? (fieldValue2.NodeIdList(), message.success(fieldValue2.$t("dataModel.saveSuccess"))) : response.data.code == 2001 ? message.error(fieldValue2.$t("dataModel.modbusModel.RegisterExist")) : message.error(fieldValue2.$t("dataModel.saveFailed"));
        }).catch(function () {
          fieldValue2.messageShowLoad = false;
          message.error(fieldValue2.$t("loginPage.serverError"), 3);
        });
      }
    });
  }
  function deleteRecord(fieldValue?: DynamicValue, fieldValue2?: DynamicValue) {
      var uuidRecord: DynamicValue = {
        uuid: fieldValue,
        muid: fieldValue2
      };
    s7Api.delS7Data(uuidRecord).then(function (response?: DynamicValue) {
      isSuccessCode(response.data.code) ? (message.success(state.$t("dataModel.deleteSuccess")), state.NodeIdList()) : message.error(state.$t("dataModel.deleteFailed"));
    });
  }
  function onBlackCLK() {
    state.$router.push("/DeviceModel/SiemensS7Model");
  }
  function alarmCharge(fieldValue?: DynamicValue) {
    state.alarmStatus = parseInt(fieldValue);
    nextTick(function () {
      state.RegisterForm.setFieldsValue({
        AlarmLevel: "0"
      });
    });
  }
  function recordCharge(fieldValue?: DynamicValue) {
    state.recordStatus = parseInt(fieldValue);
  }
  const state: Record<string, Value> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => createLegacyForm() }; }, 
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
  const refsList: Record<string, Value> = {};
  const refs: DynamicValue = new Proxy({}, { get(_target?: DynamicValue, key?: DynamicValue) {if (typeof key !== "string") return undefined;const holder: DynamicValue = refsList[key];return holder ? holder.value : undefined;}, set(_target?: DynamicValue, key?: DynamicValue, value?: DynamicValue) {if (typeof key === "string" && refsList[key]) {refsList[key].value = value;return true;}return false;} });
  const __i18nProxy: Value = { get locale() { return __locale.value; }, set locale(v: Value) { __locale.value = v; }, t: (...args: Value[]) => (__t as Value)(...args) };
  isEdit.value = false;
  pagination.value = {
    pageSize: 15,
    showSizeChanger: true
  };
  localUpgradeUrl.value = routes.LOCALUPGATEDATAMODEL + "/" + state.$route.params.uid;
  json_fields_cn.value = {
    "数据名称": "name",
    "数据来源": {
      field: "DataFromType",
      callback: function (fieldValue?: DynamicValue) {
        switch (fieldValue) {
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
      callback: function (fieldValue?: DynamicValue) {
        switch (fieldValue) {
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
    onSelect: state.onDataTableSelect,
    onSelectAll: state.onDataTableSelectAll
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
    slotName: state.$t("dataModel.opcuaModel.NodeIDName"),
    scopedSlots: {
      filterDropdown: "filterDropdown",
      filterIcon: "filterIcon",
      customRender: "name",
      title: state.$t("dataModel.opcuaModel.NodeIDName")
    },
    width: "15%",
    dataIndex: "name",
    onFilter: function (toLowerCaseValue?: Value, recordData?: Value) {
      return recordData.name.toString().toLowerCase().includes(toLowerCaseValue.toLowerCase());
    },
    onFilterDropdownVisibleChange: function (inputValue?: Value) {
      inputValue && setTimeout(function () {
        state.searchInput.focus();
      }, 0);
    }
  }, {
    slotName: state.$t("dataModel.SimS7Model.DataFrom"),
    scopedSlots: {
      customRender: "DataFrom",
      title: state.$t("dataModel.SimS7Model.DataFrom")
    },
    width: "15%",
    align: "left",
    dataIndex: "DataFromType"
  }, {
    slotName: state.$t("dataModel.opcuaModel.NodeIDDataType"),
    scopedSlots: {
      customRender: "NodeIDDataType",
      title: state.$t("dataModel.opcuaModel.NodeIDDataType")
    },
    width: "15%",
    align: "center",
    dataIndex: "type"
  }, {
    slotName: state.$t("dataModel.opcuaModel.NodeIDAccessLevel"),
    scopedSlots: {
      customRender: "NodeIDAccessLevel",
      title: state.$t("dataModel.opcuaModel.NodeIDAccessLevel")
    },
    width: "15%",
    align: "center",
    dataIndex: "auth"
  }, {
    title: state.$t("dataModel.modelTableOpt"),
    width: "15%",
    scopedSlots: {
      customRender: "action"
    }
  }];
  dataSource.value = itemList;
  registerGroupDataSource.value = [];
  selectedRows.value = [];
  (RegisterForm as unknown as {setInitialValues(v: Record<string, unknown>): void;}).setInitialValues({ "DataFromType": 0, "StringLength": '254', "IsHaveUnsigned": '0', "dataRecordType": '0' });
  onMounted(function () {

  });
  onActivated(function () {

  });
  (() => {
    state.NodeIdList();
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
    refsList,
    refs,
    __i18nProxy,
    state,
  };
}

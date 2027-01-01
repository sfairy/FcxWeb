// @ts-nocheck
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
import { getAsyncRuntime } from "@/utils/common/async-state";
import { runAsync } from "@/utils/common/async-runner";
import { typeOfValue } from "@/utils/common/collection";
import * as s7Api from "@/api/services/S7Api";
import * as routes from "@/constants/Routes";
import * as excelExportUtils from "@/utils/modules/ExcelExportUtils";
import type { DynamicValue } from "@/types/dynamic";

export function useProtocolS7DataListLogic(__emitDecl?: DynamicValue) {
  function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
  var itemList: DynamicValue[] = [];
  const __route = __useRoute();
  const __router = __useRouter();
  const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
  const __vuex = __createPiniaCompat();
  const __form_ref_RegisterForm = __ref(null);
  const __form_ref_EditForm = __ref(null);
  const RegisterForm = __createLegacyForm({ formRef: __form_ref_RegisterForm }) as unknown as Record<string, DynamicValue>;
  const EditForm = __createLegacyForm({ formRef: __form_ref_EditForm }) as unknown as Record<string, DynamicValue>;
  const isEdit = __ref(undefined);
  const pagination = __ref(undefined);
  const localUpgradeUrl = __ref(undefined);
  const json_fields_cn = __ref(undefined);
  const json_meta = __ref(undefined);
  const exportName = __ref(undefined);
  const DataFrom = __ref(undefined);
  const DataRecordType = __ref(undefined);
  const registerGroupListTable = __ref(undefined);
  const error = __ref(undefined);
  const NodeIDAccessLevel = __ref(undefined);
  const ShowRegisterLoading = __ref(undefined);
  const alarmStatus = __ref(undefined);
  const recordStatus = __ref(undefined);
  const selectDataTableUuid = __ref(undefined);
  const rowSelection = __ref(undefined);
  const searchText = __ref(undefined);
  const searchInput = __ref(undefined);
  const searchedColumn = __ref(undefined);
  const S7DataType = __ref(undefined);
  const RegisterVisible = __ref(undefined);
  const editVisible = __ref(undefined);
  const messageShowLoad = __ref(undefined);
  const RegisterMessageShowLoad = __ref(undefined);
  const registerGroupColumns = __ref(undefined);
  const dataSource = __ref(undefined);
  const registerGroupDataSource = __ref(undefined);
  const selectedRows = __ref(undefined);
  function handleExport() {
    var componentInstanceSecondary = sfcVm;
    return runAsync(getAsyncRuntime().mark(function resolveValue() {
      var localValue: DynamicValue;
      return getAsyncRuntime().wrap(function (prevValue?: DynamicValue) {
        for (;;) switch (prevValue.prev = prevValue.next) {
          case 0:
            return localValue = componentInstanceSecondary.registerGroupDataSource.map(function (entryItem?: DynamicValue) {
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
  function beforeUpload() {
    __message.loading({
      content: sfcVm.$t("dataModel.opcuaModel.ImportNodeIDLoading"),
      loadingKey: "updatable",
      duration: 0
    });
  }
  function isSpec(resultValue) {
    return /[~!@#$%^&*<>|'-]/gi.test(resultValue);
  }
  function isValidateTxtNonSpec(selectedValue, charAtValue, cellValue) {
    if (null != charAtValue && "" !== charAtValue) {
      var charAtValueSecondary = charAtValue.charAt(0);
      sfcVm.isSpec(charAtValue) || -1 !== charAtValue.indexOf(" ") || !isNaN(parseFloat(charAtValueSecondary)) && isFinite(charAtValueSecondary) ? cellValue(new Error(sfcVm.$t("status.noSpecialCharOrSpace"))) : cellValue();
    } else cellValue();
  }
  function localUpgradeCharge(fileValue) {
    if (sfcVm.dataSource = [], sfcVm.messageShowLoad = true, "done" === fileValue.file.status) {
      var responseValue = fileValue.file.response;
      __message.destroy();
      responseValue.Code == 0 ? (__message.success("".concat(fileValue.file.name, " ") + sfcVm.$t("dataModel.importSuccess")), sfcVm.NodeIdList(sfcVm.registerUUID)) : -2 == responseValue.Code ? __message.error("".concat(fileValue.file.name, " ") + sfcVm.$t("dataModel.FormatError")) : __message.error("".concat(fileValue.file.name, " ") + sfcVm.$t("SystemUpgrade.UpgradeFileSaveError"));
    } else fileValue.file.status;
    sfcVm.messageShowLoad = false;
  }
  function handleSearch(rowValue, payloadValue, fieldValueTertiary) {
    payloadValue();
    sfcVm.searchText = rowValue[0];
    sfcVm.searchedColumn = fieldValueTertiary;
  }
  function handleReset(fieldValueQuaternary) {
    fieldValueQuaternary();
    sfcVm.searchText = "";
  }
  function DataFromCharge(fieldValueQuinary) {
    sfcVm.DataFrom = fieldValueQuinary;
  }
  function DataTypeCharge(fieldValueSenary) {
    sfcVm.S7DataType = fieldValueSenary;
  }
  function chargeDataRecordType(fieldValueSeptenary) {
    sfcVm.DataRecordType = parseInt(fieldValueSeptenary);
  }
  function onClose() {
    sfcVm.RegisterVisible = false;
  }
  function edit(recordItem) {
    var componentInstanceTertiary = sfcVm;
    sfcVm.isEdit = true;
    sfcVm.RegisterVisible = true;
    sfcVm.editingKey = recordItem.uuid;
    sfcVm.alarmStatus = recordItem.alarm;
    sfcVm.recordStatus = recordItem.record;
    sfcVm.ShowRegisterLoading = true;
    sfcVm.DataRecordType = recordItem.RecordType;
    sfcVm.DataFrom = recordItem.DataFromType;
    recordItem.recordInterval == 0 && (recordItem.recordInterval = 1);
    sfcVm.S7DataType = recordItem.type;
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
    sfcVm.editVisible = true;
  }
  function save() {
    var componentInstanceQuaternary = sfcVm;
    sfcVm.RegisterForm.validateFields(function (fieldValueOctonary?: DynamicValue) {
      if (!fieldValueOctonary) {
        var uuidRecord: Record<string, DynamicValue> = {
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
        var currentValueTertiary = componentInstanceQuaternary;
        s7Api.editS7Data(uuidRecord).then(function (response?: DynamicValue) {
          if (response.data.code == 2002) {
            var computedValue = toArray(currentValueTertiary.registerGroupDataSource),
              memberValueSecondary = computedValue.filter(function (entryItemSecondary?: DynamicValue) {
                return currentValueTertiary.editingKey === entryItemSecondary.uuid;
              })[0];
            memberValueSecondary && (currentValueTertiary.DataFrom = parseInt(currentValueTertiary.RegisterForm.getFieldValue("DataFromType")), memberValueSecondary.name = currentValueTertiary.RegisterForm.getFieldValue("NodeIDName"), memberValueSecondary.NodeIDPath = currentValueTertiary.RegisterForm.getFieldValue("NodeIDPath"), memberValueSecondary.DataFromType = parseInt(currentValueTertiary.RegisterForm.getFieldValue("DataFromType")), memberValueSecondary.DBIndex = parseInt(currentValueTertiary.RegisterForm.getFieldValue("DBIndex")), memberValueSecondary.DBOffset = currentValueTertiary.RegisterForm.getFieldValue("DBOffset"), memberValueSecondary.StringMaxLength = parseInt(currentValueTertiary.RegisterForm.getFieldValue("StringLength")), memberValueSecondary.IsHaveUnsigned = parseInt(currentValueTertiary.RegisterForm.getFieldValue("IsHaveUnsigned")), memberValueSecondary.auth = currentValueTertiary.RegisterForm.getFieldValue("NodeIDAccessLevel"), memberValueSecondary.type = currentValueTertiary.RegisterForm.getFieldValue("NodeIDDataType"), memberValueSecondary.unit = currentValueTertiary.RegisterForm.getFieldValue("dataUnit"), memberValueSecondary.conversionExpression = currentValueTertiary.RegisterForm.getFieldValue("ConversionExpression"), memberValueSecondary.alarm = parseInt(currentValueTertiary.RegisterForm.getFieldValue("dataAlarm")), memberValueSecondary.alarmLevel = parseInt(currentValueTertiary.RegisterForm.getFieldValue("AlarmLevel")), memberValueSecondary.AlarmMessage = currentValueTertiary.RegisterForm.getFieldValue("AlarmMessage"), memberValueSecondary.AlarmClearMessage = currentValueTertiary.RegisterForm.getFieldValue("AlarmClearMessage"), memberValueSecondary.record = parseInt(currentValueTertiary.RegisterForm.getFieldValue("dataRecord")), memberValueSecondary.RecordType = parseInt(currentValueTertiary.RegisterForm.getFieldValue("dataRecordType")), memberValueSecondary.recordInterval = parseInt(currentValueTertiary.RegisterForm.getFieldValue("dataRecordTime")), memberValueSecondary.RecordDataCharge = currentValueTertiary.RegisterForm.getFieldValue("dataRecordChargeValue") ? currentValueTertiary.RegisterForm.getFieldValue("dataRecordChargeValue").toString() : "", currentValueTertiary.registerGroupDataSource = computedValue);
            __message.success(currentValueTertiary.$t("dataModel.saveSuccess"));
            currentValueTertiary.RegisterVisible = false;
          } else __message.error(currentValueTertiary.$t("dataModel.saveFailed"));
        });
      }
    });
  }
  function NodeIdList() {
    sfcVm.messageShowLoad = true;
    var muidRecord: Record<string, DynamicValue> = {
      muid: sfcVm.$route.params.uid
    };
    sfcVm.RegisterVisible = false;
    var componentInstanceQuinary = sfcVm;
    componentInstanceQuinary.registerGroupDataSource = [];
    s7Api.getS7DataList(muidRecord).then(function (responseSecondary?: DynamicValue) {
      componentInstanceQuinary.messageShowLoad = false;
      responseSecondary.data.code == 0 && (componentInstanceQuinary.registerGroupDataSource = responseSecondary.data.list);
    }).catch(function () {
      componentInstanceQuinary.messageShowLoad = false;
      __message.error(componentInstanceQuinary.$t("loginPage.serverError"), 3);
    });
  }
  function AddNodeId() {
    var componentInstanceSenary = sfcVm;
    sfcVm.RegisterForm.validateFields(function (fieldValueNonary?: DynamicValue) {
      if (!fieldValueNonary) {
        componentInstanceSenary.messageShowLoad = true;
        var muidRecordSecondary: Record<string, DynamicValue> = {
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
        var currentValueQuaternary = componentInstanceSenary;
        s7Api.addS7Data(muidRecordSecondary).then(function (responseTertiary?: DynamicValue) {
          currentValueQuaternary.messageShowLoad = false;
          responseTertiary.data.code == 2002 ? (currentValueQuaternary.NodeIdList(), __message.success(currentValueQuaternary.$t("dataModel.saveSuccess"))) : responseTertiary.data.code == 2001 ? __message.error(currentValueQuaternary.$t("dataModel.modbusModel.RegisterExist")) : __message.error(currentValueQuaternary.$t("dataModel.saveFailed"));
        }).catch(function () {
          currentValueQuaternary.messageShowLoad = false;
          __message.error(currentValueQuaternary.$t("loginPage.serverError"), 3);
        });
      }
    });
  }
  function deleteRecord(fieldValueDenary, fieldValueAuxiliary) {
    var componentInstanceSeptenary = sfcVm,
      uuidRecordSecondary: Record<string, DynamicValue> = {
        uuid: fieldValueDenary,
        muid: fieldValueAuxiliary
      };
    s7Api.delS7Data(uuidRecordSecondary).then(function (responseQuaternary?: DynamicValue) {
      responseQuaternary.data.code == 200 ? (__message.success(componentInstanceSeptenary.$t("dataModel.deleteSuccess")), componentInstanceSeptenary.NodeIdList()) : __message.error(componentInstanceSeptenary.$t("dataModel.deleteFailed"));
    });
  }
  function onBlackCLK() {
    sfcVm.$router.push("/DeviceModel/SiemensS7Model");
  }
  function alarmCharge(fieldValueAlternate) {
    sfcVm.alarmStatus = parseInt(fieldValueAlternate);
    var componentInstanceOctonary = sfcVm;
    __nextTick(function () {
      componentInstanceOctonary.RegisterForm.setFieldsValue({
        AlarmLevel: "0"
      });
    });
  }
  function recordCharge(fieldValueBackup) {
    sfcVm.recordStatus = parseInt(fieldValueBackup);
  }
  const __state: Record<string, DynamicValue> = {
    get isEdit() {return isEdit.value;},
    set isEdit(v: DynamicValue) {isEdit.value = v;},
    get pagination() {return pagination.value;},
    set pagination(v: DynamicValue) {pagination.value = v;},
    get localUpgradeUrl() {return localUpgradeUrl.value;},
    set localUpgradeUrl(v: DynamicValue) {localUpgradeUrl.value = v;},
    get json_fields_cn() {return json_fields_cn.value;},
    set json_fields_cn(v: DynamicValue) {json_fields_cn.value = v;},
    get json_meta() {return json_meta.value;},
    set json_meta(v: DynamicValue) {json_meta.value = v;},
    get exportName() {return exportName.value;},
    set exportName(v: DynamicValue) {exportName.value = v;},
    get DataFrom() {return DataFrom.value;},
    set DataFrom(v: DynamicValue) {DataFrom.value = v;},
    get DataRecordType() {return DataRecordType.value;},
    set DataRecordType(v: DynamicValue) {DataRecordType.value = v;},
    get registerGroupListTable() {return registerGroupListTable.value;},
    set registerGroupListTable(v: DynamicValue) {registerGroupListTable.value = v;},
    get error() {return error.value;},
    set error(v: DynamicValue) {error.value = v;},
    get NodeIDAccessLevel() {return NodeIDAccessLevel.value;},
    set NodeIDAccessLevel(v: DynamicValue) {NodeIDAccessLevel.value = v;},
    get ShowRegisterLoading() {return ShowRegisterLoading.value;},
    set ShowRegisterLoading(v: DynamicValue) {ShowRegisterLoading.value = v;},
    get alarmStatus() {return alarmStatus.value;},
    set alarmStatus(v: DynamicValue) {alarmStatus.value = v;},
    get recordStatus() {return recordStatus.value;},
    set recordStatus(v: DynamicValue) {recordStatus.value = v;},
    get selectDataTableUuid() {return selectDataTableUuid.value;},
    set selectDataTableUuid(v: DynamicValue) {selectDataTableUuid.value = v;},
    get rowSelection() {return rowSelection.value;},
    set rowSelection(v: DynamicValue) {rowSelection.value = v;},
    get searchText() {return searchText.value;},
    set searchText(v: DynamicValue) {searchText.value = v;},
    get searchInput() {return searchInput.value;},
    set searchInput(v: DynamicValue) {searchInput.value = v;},
    get searchedColumn() {return searchedColumn.value;},
    set searchedColumn(v: DynamicValue) {searchedColumn.value = v;},
    get S7DataType() {return S7DataType.value;},
    set S7DataType(v: DynamicValue) {S7DataType.value = v;},
    get RegisterVisible() {return RegisterVisible.value;},
    set RegisterVisible(v: DynamicValue) {RegisterVisible.value = v;},
    get editVisible() {return editVisible.value;},
    set editVisible(v: DynamicValue) {editVisible.value = v;},
    get messageShowLoad() {return messageShowLoad.value;},
    set messageShowLoad(v: DynamicValue) {messageShowLoad.value = v;},
    get RegisterMessageShowLoad() {return RegisterMessageShowLoad.value;},
    set RegisterMessageShowLoad(v: DynamicValue) {RegisterMessageShowLoad.value = v;},
    get registerGroupColumns() {return registerGroupColumns.value;},
    set registerGroupColumns(v: DynamicValue) {registerGroupColumns.value = v;},
    get dataSource() {return dataSource.value;},
    set dataSource(v: DynamicValue) {dataSource.value = v;},
    get registerGroupDataSource() {return registerGroupDataSource.value;},
    set registerGroupDataSource(v: DynamicValue) {registerGroupDataSource.value = v;},
    get selectedRows() {return selectedRows.value;},
    set selectedRows(v: DynamicValue) {selectedRows.value = v;},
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
  isEdit.value = false;
  pagination.value = {
    pageSize: 15,
    showSizeChanger: true
  };
  localUpgradeUrl.value = routes.LOCALUPGATEDATAMODEL + "/" + sfcVm.$route.params.uid;
  json_fields_cn.value = {
    "数据名称": "name",
    "数据来源": {
      field: "DataFromType",
      callback: function (fieldValueSecondary?: DynamicValue) {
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
      callback: function (itemValue?: DynamicValue) {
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
      callback: function (currentValue?: DynamicValue) {
        switch (currentValue) {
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
      callback: function (fieldValue?: DynamicValue) {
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
      callback: function (entryValue?: DynamicValue) {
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
      callback: function (dataValue?: DynamicValue) {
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
      callback: function (optionValue?: DynamicValue) {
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
    onSelect: sfcVm.onDataTableSelect,
    onSelectAll: sfcVm.onDataTableSelectAll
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
    slotName: sfcVm.$t("dataModel.opcuaModel.NodeIDName"),
    scopedSlots: {
      filterDropdown: "filterDropdown",
      filterIcon: "filterIcon",
      customRender: "name",
      title: sfcVm.$t("dataModel.opcuaModel.NodeIDName")
    },
    width: "15%",
    dataIndex: "name",
    onFilter: function (toLowerCaseValue?: DynamicValue, recordData?: DynamicValue) {
      return recordData.name.toString().toLowerCase().includes(toLowerCaseValue.toLowerCase());
    },
    onFilterDropdownVisibleChange: function (inputValue?: DynamicValue) {
      inputValue && setTimeout(function () {
        componentInstance.searchInput.focus();
      }, 0);
    }
  }, {
    slotName: sfcVm.$t("dataModel.SimS7Model.DataFrom"),
    scopedSlots: {
      customRender: "DataFrom",
      title: sfcVm.$t("dataModel.SimS7Model.DataFrom")
    },
    width: "15%",
    align: "left",
    dataIndex: "DataFromType"
  }, {
    slotName: sfcVm.$t("dataModel.opcuaModel.NodeIDDataType"),
    scopedSlots: {
      customRender: "NodeIDDataType",
      title: sfcVm.$t("dataModel.opcuaModel.NodeIDDataType")
    },
    width: "15%",
    align: "center",
    dataIndex: "type"
  }, {
    slotName: sfcVm.$t("dataModel.opcuaModel.NodeIDAccessLevel"),
    scopedSlots: {
      customRender: "NodeIDAccessLevel",
      title: sfcVm.$t("dataModel.opcuaModel.NodeIDAccessLevel")
    },
    width: "15%",
    align: "center",
    dataIndex: "auth"
  }, {
    title: sfcVm.$t("dataModel.modelTableOpt"),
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
    sfcVm.NodeIdList();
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
    __state,
    __refsList,
    __refs,
    __i18nProxy,
    sfcVm,
  };
}

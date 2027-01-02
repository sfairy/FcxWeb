/* eslint-disable */
// Extracted setup logic for frontend/src/views/protocol/DataInterface.vue
import { ref, computed, watch, provide, onMounted, onActivated, onBeforeUnmount, onUnmounted, onUpdated, onDeactivated, nextTick } from "vue";
import { useRoute, useRouter, onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat } from "@/composables/usePiniaCompat";
import { message, confirm, notification } from "@/utils/feedback";
import { eventBus } from "@/utils/event-bus";
import { createLegacyForm } from "@/composables/useForm";
import * as modbusApi from "@/api/services/ModbusApi";
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
import * as routes from "@/constants/Routes";
import * as request from "@/api/client";
import * as dataTemplateApi from "@/api/services/DataTemplateApi";
import type { DynamicValue } from "@/types/dynamic";
type Value = ReturnType<typeof JSON.parse>;
import * as dateUtils from "@/utils/date";
import { isSuccessCode } from "@/utils/response";

export function useProtocolDataInterfaceLogic(__emitDecl?: Value) {
  function __getPath(obj: Value, pathValue: string): Value {const parts: DynamicValue = pathValue.split(".");let cur: DynamicValue = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
  function resolveValue(itemValue?: Value) {
    return aResult.apply(state, arguments as Value);
  }
  var aResult: Value = runTask(getTaskRuntime().mark(function resolveValue(fieldValue?: DynamicValue) {
    return getTaskRuntime().wrap(function (prevValue?: Value) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return prevValue.abrupt("return", request.request(routes.ADDINTERFACEDATA, request.httpMethods.POST, fieldValue));
        case 1:
        case "end":
          return prevValue.stop();
      }
    }, resolveValue);
  }));
  function resolveValue2(fieldValue?: Value) {
    return aResult2.apply(state, arguments as Value);
  }
  var aResult2: DynamicValue = runTask(getTaskRuntime().mark(function resolveValue(entryValue?: Value) {
    return getTaskRuntime().wrap(function (loopCursor?: Value) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          return loopCursor.abrupt("return", request.request(routes.DELINTERFACEDATA, request.httpMethods.POST, entryValue));
        case 1:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue);
  }));
  function resolveValue3(dataValue?: Value) {
    return aResult3.apply(state, arguments as Value);
  }
  var aResult3: DynamicValue = runTask(getTaskRuntime().mark(function resolveValue(optionValue?: Value) {
    return getTaskRuntime().wrap(function (loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          return loopCursor.abrupt("return", request.request(routes.EDITINTERFACEDATA, request.httpMethods.POST, optionValue));
        case 1:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue);
  }));
  function resolveValue4() {
    return aResult4.apply(state, arguments as Value);
  }
  var aResult4: DynamicValue = runTask(getTaskRuntime().mark(function resolveValue() {
    return getTaskRuntime().wrap(function (loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          return loopCursor.abrupt("return", request.request(routes.INTERFACEDATALIST, request.httpMethods.POST));
        case 1:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue);
  }));
  const __route: DynamicValue = useRoute();
  const __router: DynamicValue = useRouter();
  const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
  const __vuex: DynamicValue = createPiniaCompat();
  const __form_ref_PlanForm: DynamicValue = ref(null);
  const __form_ref_editForm: DynamicValue = ref(null);
  const PlanForm: DynamicValue = createLegacyForm({ formRef: __form_ref_PlanForm }) as unknown as Record<string, Value>;
  const editForm: DynamicValue = createLegacyForm({ formRef: __form_ref_editForm }) as unknown as Record<string, Value>;
  const COMList: DynamicValue = ref<Value>(undefined);
  const InterfaceType: DynamicValue = ref<Value>(undefined);
  const InterfaceStatus: DynamicValue = ref<Value>(undefined);
  const DataTempleteList: DynamicValue = ref<Value>(undefined);
  const BaudList: DynamicValue = ref<Value>(undefined);
  const SerialDataBitList: DynamicValue = ref<Value>(undefined);
  const SerialStopBitList: DynamicValue = ref<Value>(undefined);
  const SerialFlowList: DynamicValue = ref<Value>(undefined);
  const SerialVerifyList: DynamicValue = ref<Value>(undefined);
  const InterfaceApiServer: DynamicValue = ref<Value>(undefined);
  const supportTypeList: DynamicValue = ref<Value>(undefined);
  const supportDataTypeList: DynamicValue = ref<Value>(undefined);
  const supportMethods: DynamicValue = ref<Value>(undefined);
  const pagination: DynamicValue = ref<Value>(undefined);
  const HeaderList: DynamicValue = ref<Value>(undefined);
  const CookieList: DynamicValue = ref<Value>(undefined);
  const ScriptType: DynamicValue = ref<Value>(undefined);
  const isCharge: DynamicValue = ref<Value>(undefined);
  const CodeContent: DynamicValue = ref<Value>(undefined);
  const isEdit: DynamicValue = ref<Value>(undefined);
  const messageShowLoad: DynamicValue = ref<Value>(undefined);
  const advanced: DynamicValue = ref<Value>(undefined);
  const refIconLoading: DynamicValue = ref<Value>(undefined);
  const columns: DynamicValue = ref<Value>(undefined);
  const dataSource: DynamicValue = ref<Value>(undefined);
  const addVisible: DynamicValue = ref<Value>(undefined);
  const error: DynamicValue = ref<Value>(undefined);
  const editUuid: DynamicValue = ref<Value>(undefined);
  const editVisible: DynamicValue = ref<Value>(undefined);
  const textAreValue: DynamicValue = ref<Value>(undefined);
  const componentContext: DynamicValue = ref<Value>(undefined);
  const fieldValue: DynamicValue = ref<Value>(undefined);
  function getCommList() {
    state.messageShowLoad = true;
    nextTick(function () {
      state.PlanForm.setFieldsValue({
        SerialPort: state.COMList[0],
        SerialPortBaud: "9600",
        SerialPortDataBit: "8",
        SerialPortVerifyBit: "None",
        SerialPortStopBit: "1",
        SerialPortFlow: "None"
      });
    });
    modbusApi.comlist().then(function (response?: Value) {
      state.COMList = response.data;
      state.PlanForm.setFieldsValue({
        SerialPort: state.COMList[0],
        SerialPortBaud: "9600",
        SerialPortDataBit: "8",
        SerialPortVerifyBit: "None",
        SerialPortStopBit: "1",
        SerialPortFlow: "None"
      });
      state.messageShowLoad = false;
    });
  }
  function onChangeStatus(resultValue: Value, interfaceStatusValue: Value) {
    interfaceStatusValue.InterfaceStatus = resultValue ? 1 : 0;
    resolveValue3({
      uuid: interfaceStatusValue.InterfaceUuid,
      data: interfaceStatusValue
    }).then(function (response?: DynamicValue) {
      isSuccessCode(response.data.code) ? (state.GetInterfaceList(), message.success(state.$t("dataModel.static.EditSuccess"), 3)) : message.error(state.$t("dataModel.static.EditFailed"), 3);
    });
  }
  function addHeader() {
    state.HeaderList.push({
      HeaderName: "",
      HeaderValue: "",
      HeaderDes: ""
    });
  }
  function DelHeader(selectedValue: Value) {
    state.HeaderList.splice(selectedValue, 1);
  }
  function addCookie() {
    state.CookieList.push({
      CookieName: "",
      CookieValue: "",
      CookieDes: ""
    });
  }
  function DelCookie(cellValue: Value) {
    state.CookieList.splice(cellValue, 1);
  }
  function GetTempleteList() {
    state.DataTempleteList = [];
    dataTemplateApi.getSystemDataTemplete().then(function (response?: DynamicValue) {
      isSuccessCode(response.data.code) ? state.DataTempleteList = response.data.list : response.data.code == 2001 ? message.error(state.$t("displayModel.ModelExist"), 3) : response.data.code == 2003 && message.error(state.$t("displayModel.AddModelFailed"), 3);
    });
  }
  function changeInterfaceType(rowValue: Value) {
    state.InterfaceType = rowValue;
    state.InterfaceType == 6 && state.getCommList();
  }
  function onClose() {
    state.addVisible = false;
  }
  function GetInterfaceList() {
    state.dataSource = [];
    resolveValue4().then(function (response?: DynamicValue) {
      state.refIconLoading = false;
      isSuccessCode(response.data.code) ? (state.dataSource = response.data.list, state.addVisible = false) : response.data.code == 2001 ? message.error(state.$t("displayModel.ModelExist"), 3) : response.data.code == 2003 && message.error(state.$t("displayModel.AddModelFailed"), 3);
    });
  }
  function AddScript() {
    state.PlanForm.validateFields(function (payloadValue?: Value) {
      if (!payloadValue) {
        var getFieldValueValue: DynamicValue = state.PlanForm.getFieldValue("InterfaceDataTemplete"),
          interfaceNameRecord: Record<string, Value> = {
            InterfaceName: state.PlanForm.getFieldValue("InterfaceName"),
            InterfaceType: state.InterfaceType,
            InterfaceStatus: 1,
            InterfaceDataUuid: getFieldValueValue.join(",")
          };
        if (state.InterfaceType == 1) interfaceNameRecord.InterfaceContent = JSON.stringify({
          url: state.PlanForm.getFieldValue("InterfaceAPIUrl"),
          type: state.PlanForm.getFieldValue("InterfaceDataType")
        });else {
          if (state.InterfaceType == 2) interfaceNameRecord.InterfaceContent = JSON.stringify({
            url: state.PlanForm.getFieldValue("InterfaceAPIPushUrl"),
            type: state.PlanForm.getFieldValue("InterfaceDataType"),
            method: parseInt(state.PlanForm.getFieldValue("InterfaceAPIPushMethod")),
            interval: parseInt(state.PlanForm.getFieldValue("InterfaceAPIPushInterval")),
            header: state.HeaderList,
            cookie: state.CookieList
          });else {
            if (state.InterfaceType == 3) interfaceNameRecord.InterfaceContent = JSON.stringify({
              host: state.PlanForm.getFieldValue("InterfaceMqttUrl"),
              port: state.PlanForm.getFieldValue("InterfaceMqttPort"),
              id: state.PlanForm.getFieldValue("InterfaceMqttID"),
              user: state.PlanForm.getFieldValue("InterfaceMqttUser"),
              password: state.PlanForm.getFieldValue("InterfaceMqttPw"),
              interval: parseInt(state.PlanForm.getFieldValue("InterfaceAPIPushInterval")),
              subject: state.PlanForm.getFieldValue("InterfaceMqttSub")
            });else {
              if (state.InterfaceType == 4) interfaceNameRecord.InterfaceContent = JSON.stringify({
                addr: parseInt(state.PlanForm.getFieldValue("InterfaceIEC104Addr")),
                port: parseInt(state.PlanForm.getFieldValue("InterfaceIEC104Port"))
              });else {
                if (state.InterfaceType == 5) interfaceNameRecord.InterfaceContent = JSON.stringify({
                  addr: parseInt(state.PlanForm.getFieldValue("InterfaceModbusTcpAddr")),
                  port: parseInt(state.PlanForm.getFieldValue("InterfaceModbusTcpPort"))
                });else {
                  if (state.InterfaceType != 6) return;
                  interfaceNameRecord.InterfaceContent = JSON.stringify({
                    addr: parseInt(state.PlanForm.getFieldValue("InterfaceModbusTcpAddr")),
                    SerialPort: state.PlanForm.getFieldValue("SerialPort"),
                    SerialPortBaud: parseInt(state.PlanForm.getFieldValue("SerialPortBaud")),
                    SerialPortDataBit: parseInt(state.PlanForm.getFieldValue("SerialPortDataBit")),
                    SerialPortVerifyBit: state.PlanForm.getFieldValue("SerialPortVerifyBit"),
                    SerialPortStopBit: state.PlanForm.getFieldValue("SerialPortStopBit"),
                    SerialPortFlow: state.PlanForm.getFieldValue("SerialPortFlow")
                  });
                }
              }
            }
          }
        }
        resolveValue(interfaceNameRecord).then(function (response?: DynamicValue) {
          response.data.code == 2002 ? (state.GetInterfaceList(), state.addVisible = false, message.success(state.$t("FcxWebDataTemplete.AddSuccess"), 3)) : message.error(state.$t("FcxWebDataTemplete.AddFailed"), 3);
        });
      }
    });
  }
  function EditScript() {
    state.PlanForm.validateFields(function (fieldValue?: DynamicValue) {
      if (!fieldValue) {
        var getFieldValueValue: DynamicValue = state.PlanForm.getFieldValue("InterfaceDataTemplete"),
          uuidRecord: Record<string, Value> = {
            uuid: state.EditUUid,
            data: {
              InterfaceName: state.PlanForm.getFieldValue("InterfaceName"),
              InterfaceType: state.InterfaceType,
              InterfaceStatus: state.InterfaceStatus,
              InterfaceDataUuid: getFieldValueValue.join(",")
            }
          };
        state.InterfaceType == 1 ? uuidRecord.data.InterfaceContent = JSON.stringify({
          url: state.PlanForm.getFieldValue("InterfaceAPIUrl"),
          type: state.PlanForm.getFieldValue("InterfaceDataType")
        }) : state.InterfaceType == 2 ? uuidRecord.data.InterfaceContent = JSON.stringify({
          url: state.PlanForm.getFieldValue("InterfaceAPIPushUrl"),
          type: state.PlanForm.getFieldValue("InterfaceDataType"),
          method: parseInt(state.PlanForm.getFieldValue("InterfaceAPIPushMethod")),
          interval: parseInt(state.PlanForm.getFieldValue("InterfaceAPIPushInterval")),
          header: state.HeaderList,
          cookie: state.CookieList
        }) : state.InterfaceType == 3 ? uuidRecord.data.InterfaceContent = JSON.stringify({
          host: state.PlanForm.getFieldValue("InterfaceMqttUrl"),
          port: state.PlanForm.getFieldValue("InterfaceMqttPort"),
          id: state.PlanForm.getFieldValue("InterfaceMqttID"),
          user: state.PlanForm.getFieldValue("InterfaceMqttUser"),
          password: state.PlanForm.getFieldValue("InterfaceMqttPw"),
          interval: parseInt(state.PlanForm.getFieldValue("InterfaceAPIPushInterval")),
          subject: state.PlanForm.getFieldValue("InterfaceMqttSub")
        }) : state.InterfaceType == 4 ? uuidRecord.data.InterfaceContent = JSON.stringify({
          addr: parseInt(state.PlanForm.getFieldValue("InterfaceIEC104Addr")),
          port: parseInt(state.PlanForm.getFieldValue("InterfaceIEC104Port"))
        }) : state.InterfaceType == 5 ? uuidRecord.data.InterfaceContent = JSON.stringify({
          addr: parseInt(state.PlanForm.getFieldValue("InterfaceModbusTcpAddr")),
          port: parseInt(state.PlanForm.getFieldValue("InterfaceModbusTcpPort"))
        }) : state.InterfaceType == 6 && (state.getCommList(), uuidRecord.data.InterfaceContent = JSON.stringify({
          addr: parseInt(state.PlanForm.getFieldValue("InterfaceModbusTcpAddr")),
          SerialPort: state.PlanForm.getFieldValue("SerialPort"),
          SerialPortBaud: parseInt(state.PlanForm.getFieldValue("SerialPortBaud")),
          SerialPortDataBit: parseInt(state.PlanForm.getFieldValue("SerialPortDataBit")),
          SerialPortVerifyBit: state.PlanForm.getFieldValue("SerialPortVerifyBit"),
          SerialPortStopBit: state.PlanForm.getFieldValue("SerialPortStopBit"),
          SerialPortFlow: state.PlanForm.getFieldValue("SerialPortFlow")
        }));
        resolveValue3(uuidRecord).then(function (response?: DynamicValue) {
          isSuccessCode(response.data.code) ? (state.GetInterfaceList(), state.addVisible = false, message.success(state.$t("FcxWebDataTemplete.EditSuccess"), 3)) : message.error(state.$t("FcxWebDataTemplete.EditFailed"), 3);
        });
      }
    });
  }
  function GoToEdit(interfaceTypeValue: Value) {
    state.isCharge = false;
    state.isEdit = true;
    state.addVisible = true;
    state.InterfaceType = interfaceTypeValue.InterfaceType;
    state.EditUUid = interfaceTypeValue.InterfaceUuid;
    state.InterfaceStatus = interfaceTypeValue.InterfaceStatus;
    setTimeout(function () {
      state.isCharge = true;
      var derivedList: DynamicValue = interfaceTypeValue.InterfaceDataUuid.split(",");
      if (state.PlanForm.setFieldsValue({
        InterfaceName: interfaceTypeValue.InterfaceName,
        InterfaceType: state.InterfaceType,
        InterfaceDataTemplete: derivedList
      }), state.InterfaceType == 1) try {
        var parsedData: DynamicValue = JSON.parse(interfaceTypeValue.InterfaceContent);
        state.PlanForm.setFieldsValue({
          InterfaceAPIUrl: parsedData.url,
          InterfaceDataType: parsedData.type
        });
      } catch (localValue: Value) {
        state.PlanForm.setFieldsValue({
          InterfaceAPIUrl: "",
          InterfaceDataType: ""
        });
      } else {
        if (state.InterfaceType == 2) try {
          var parsedData2: DynamicValue = JSON.parse(interfaceTypeValue.InterfaceContent);
          state.PlanForm.setFieldsValue({
            InterfaceAPIPushUrl: parsedData2.url,
            InterfaceDataType: parsedData2.type,
            InterfaceAPIPushMethod: parsedData2.method,
            InterfaceAPIPushInterval: parsedData2.interval
          });
          state.HeaderList = parsedData2.header;
          state.CookieList = parsedData2.cookie;
        } catch (fieldValue) {
          state.HeaderList = [];
          state.CookieList = [];
          state.PlanForm.setFieldsValue({
            InterfaceAPIUrl: "",
            InterfaceDataType: "",
            InterfaceAPIPushMethod: "",
            InterfaceAPIPushInterval: 0
          });
        } else {
          if (state.InterfaceType == 3) try {
            var parsedData3: DynamicValue = JSON.parse(interfaceTypeValue.InterfaceContent);
            state.PlanForm.setFieldsValue({
              InterfaceMqttUrl: parsedData3.host,
              InterfaceMqttPort: parsedData3.port,
              InterfaceMqttID: parsedData3.id,
              InterfaceMqttUser: parsedData3.user,
              InterfaceMqttPw: parsedData3.password,
              InterfaceAPIPushInterval: parsedData3.interval,
              InterfaceMqttSub: parsedData3.subject
            });
          } catch (fieldValue) {
            state.HeaderList = [];
            state.CookieList = [];
            state.PlanForm.setFieldsValue({
              InterfaceMqttUrl: "",
              InterfaceMqttPort: "",
              InterfaceMqttID: "",
              InterfaceMqttUser: "",
              InterfaceMqttPw: "",
              InterfaceAPIPushInterval: 1000,
              InterfaceMqttSub: ""
            });
          } else {
            if (state.InterfaceType == 4) try {
              var parsedData4: DynamicValue = JSON.parse(interfaceTypeValue.InterfaceContent);
              state.PlanForm.setFieldsValue({
                InterfaceIEC104Addr: parsedData4.addr.toString(),
                InterfaceIEC104Port: parsedData4.port.toString()
              });
            } catch (fieldValue) {} else {
              if (state.InterfaceType == 5) try {
                var parsedData5: DynamicValue = JSON.parse(interfaceTypeValue.InterfaceContent);
                state.PlanForm.setFieldsValue({
                  InterfaceModbusTcpAddr: parsedData5.addr.toString(),
                  InterfaceModbusTcpPort: parsedData5.port.toString()
                });
              } catch (fieldValue) {} else {
                if (state.InterfaceType == 6) try {
                  var parsedData6: DynamicValue = JSON.parse(interfaceTypeValue.InterfaceContent);
                  state.PlanForm.setFieldsValue({
                    InterfaceModbusTcpAddr: parsedData6.addr.toString(),
                    SerialPort: parsedData6.SerialPort,
                    SerialPortBaud: parsedData6.SerialPortBaud.toString(),
                    SerialPortDataBit: parsedData6.SerialPortDataBit.toString(),
                    SerialPortVerifyBit: parsedData6.SerialPortVerifyBit,
                    SerialPortStopBit: parsedData6.SerialPortStopBit,
                    SerialPortFlow: parsedData6.SerialPortFlow
                  });
                } catch (fieldValue) {}
              }
            }
          }
        }
      }
    }, 200);
  }
  function refresh() {
    state.refIconLoading = true;
    state.GetInterfaceList();
  }
  function deleteRecord(fieldValue?: DynamicValue, fieldValue2?: DynamicValue) {
    resolveValue2({
      InterfaceUuid: fieldValue,
      InterfaceType: fieldValue2
    }).then(function (response?: DynamicValue) {
      isSuccessCode(response.data.code) ? (state.GetInterfaceList(), state.addVisible = false, message.success(state.$t("FcxWebDataTemplete.DelSuccess"), 3)) : message.error(state.$t("FcxWebDataTemplete.DelFailed"), 3);
    });
  }
  function formatDate(inputValue: Value) {
    return dateUtils.formatDateTimeValue(inputValue, "yyyy-MM-dd hh:mm:ss");
  }
  const state: Record<string, Value> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => createLegacyForm() }; }, 
    get COMList() {return COMList.value;},
    set COMList(v: Value) {COMList.value = v;},
    get InterfaceType() {return InterfaceType.value;},
    set InterfaceType(v: Value) {InterfaceType.value = v;},
    get InterfaceStatus() {return InterfaceStatus.value;},
    set InterfaceStatus(v: Value) {InterfaceStatus.value = v;},
    get DataTempleteList() {return DataTempleteList.value;},
    set DataTempleteList(v: Value) {DataTempleteList.value = v;},
    get BaudList() {return BaudList.value;},
    set BaudList(v: Value) {BaudList.value = v;},
    get SerialDataBitList() {return SerialDataBitList.value;},
    set SerialDataBitList(v: Value) {SerialDataBitList.value = v;},
    get SerialStopBitList() {return SerialStopBitList.value;},
    set SerialStopBitList(v: Value) {SerialStopBitList.value = v;},
    get SerialFlowList() {return SerialFlowList.value;},
    set SerialFlowList(v: Value) {SerialFlowList.value = v;},
    get SerialVerifyList() {return SerialVerifyList.value;},
    set SerialVerifyList(v: Value) {SerialVerifyList.value = v;},
    get InterfaceApiServer() {return InterfaceApiServer.value;},
    set InterfaceApiServer(v: Value) {InterfaceApiServer.value = v;},
    get supportTypeList() {return supportTypeList.value;},
    set supportTypeList(v: Value) {supportTypeList.value = v;},
    get supportDataTypeList() {return supportDataTypeList.value;},
    set supportDataTypeList(v: Value) {supportDataTypeList.value = v;},
    get supportMethods() {return supportMethods.value;},
    set supportMethods(v: Value) {supportMethods.value = v;},
    get pagination() {return pagination.value;},
    set pagination(v: Value) {pagination.value = v;},
    get HeaderList() {return HeaderList.value;},
    set HeaderList(v: Value) {HeaderList.value = v;},
    get CookieList() {return CookieList.value;},
    set CookieList(v: Value) {CookieList.value = v;},
    get ScriptType() {return ScriptType.value;},
    set ScriptType(v: Value) {ScriptType.value = v;},
    get isCharge() {return isCharge.value;},
    set isCharge(v: Value) {isCharge.value = v;},
    get CodeContent() {return CodeContent.value;},
    set CodeContent(v: Value) {CodeContent.value = v;},
    get isEdit() {return isEdit.value;},
    set isEdit(v: Value) {isEdit.value = v;},
    get messageShowLoad() {return messageShowLoad.value;},
    set messageShowLoad(v: Value) {messageShowLoad.value = v;},
    get advanced() {return advanced.value;},
    set advanced(v: Value) {advanced.value = v;},
    get refIconLoading() {return refIconLoading.value;},
    set refIconLoading(v: Value) {refIconLoading.value = v;},
    get columns() {return columns.value;},
    set columns(v: Value) {columns.value = v;},
    get dataSource() {return dataSource.value;},
    set dataSource(v: Value) {dataSource.value = v;},
    get addVisible() {return addVisible.value;},
    set addVisible(v: Value) {addVisible.value = v;},
    get error() {return error.value;},
    set error(v: Value) {error.value = v;},
    get editUuid() {return editUuid.value;},
    set editUuid(v: Value) {editUuid.value = v;},
    get editVisible() {return editVisible.value;},
    set editVisible(v: Value) {editVisible.value = v;},
    get textAreValue() {return textAreValue.value;},
    set textAreValue(v: Value) {textAreValue.value = v;},
    get componentContext() {return componentContext.value;},
    set componentContext(v: Value) {componentContext.value = v;},
    get fieldValue() {return fieldValue.value;},
    set fieldValue(v: Value) {fieldValue.value = v;},
    get PlanForm() {return PlanForm;},
    get editForm() {return editForm;},
    getCommList: getCommList,
    onChangeStatus: onChangeStatus,
    addHeader: addHeader,
    DelHeader: DelHeader,
    addCookie: addCookie,
    DelCookie: DelCookie,
    GetTempleteList: GetTempleteList,
    changeInterfaceType: changeInterfaceType,
    onClose: onClose,
    GetInterfaceList: GetInterfaceList,
    AddScript: AddScript,
    EditScript: EditScript,
    GoToEdit: GoToEdit,
    refresh: refresh,
    deleteRecord: deleteRecord,
    formatDate: formatDate
  };
  const refsList: Record<string, Value> = {};
  const refs: DynamicValue = new Proxy({}, { get(_target?: DynamicValue, key?: DynamicValue) {if (typeof key !== "string") return undefined;const holder: DynamicValue = refsList[key];return holder ? holder.value : undefined;}, set(_target?: DynamicValue, key?: DynamicValue, value?: DynamicValue) {if (typeof key === "string" && refsList[key]) {refsList[key].value = value;return true;}return false;} });
  const __i18nProxy: Value = { get locale() { return __locale.value; }, set locale(v: Value) { __locale.value = v; }, t: (...args: Value[]) => (__t as Value)(...args) };
  COMList.value = [];
  InterfaceType.value = 1;
  InterfaceStatus.value = 1;
  DataTempleteList.value = [];
  BaudList.value = ["1200", "2400", "4800", "9600", "19200", "38400", "115200"];
  SerialDataBitList.value = ["5", "6", "7", "8"];
  SerialStopBitList.value = ["1", "2", "1.5"];
  SerialFlowList.value = ["None", "XOn/XOff", "RTS/CTS"];
  SerialVerifyList.value = ["None", "Even", "Odd"];
  InterfaceApiServer.value = {
    url: "",
    type: ""
  };
  supportTypeList.value = [{
    type: 1,
    name: "FcxWebDataInterface.InterfaceUrl"
  }, {
    type: 2,
    name: "FcxWebDataInterface.InterfaceUrlPush"
  }, {
    type: 3,
    name: "FcxWebDataInterface.InterfaceMqttPush"
  }, {
    type: 4,
    name: "FcxWebDataInterface.InterfaceIEC104"
  }, {
    type: 5,
    name: "FcxWebDataInterface.InterfaceModbusTcp"
  }, {
    type: 6,
    name: "FcxWebDataInterface.InterfaceModbusRTU"
  }];
  supportDataTypeList.value = [{
    type: "application/json",
    name: "FcxWebDataInterface.InterfaceDataTypeJSON"
  }, {
    type: "application/xml",
    name: "FcxWebDataInterface.InterfaceDataTypeXML"
  }, {
    type: "text/plain",
    name: "FcxWebDataInterface.InterfaceDataTypeText"
  }, {
    type: "text/html",
    name: "FcxWebDataInterface.InterfaceDataTypeHtml"
  }];
  supportMethods.value = [{
    type: 1,
    name: "GET"
  }, {
    type: 2,
    name: "POST"
  }];
  pagination.value = {
    pageSize: 15,
    showSizeChanger: true
  };
  HeaderList.value = [{
    HeaderName: "",
    HeaderValue: "",
    HeaderDes: ""
  }];
  CookieList.value = [{
    CookieName: "",
    CookieValue: "",
    CookieDes: ""
  }];
  ScriptType.value = 0;
  isCharge.value = true;
  CodeContent.value = "";
  isEdit.value = false;
  messageShowLoad.value = false;
  advanced.value = true;
  refIconLoading.value = false;
  columns.value = [{
    width: "20%",
    slotName: "FcxWebDataInterface.InterfaceName",
    scopedSlots: {
      customRender: "InterfaceName",
      title: "FcxWebDataInterface.InterfaceName"
    },
    dataIndex: "InterfaceName"
  }, {
    slotName: "FcxWebDataInterface.InterfaceType",
    width: "30%",
    scopedSlots: {
      customRender: "InterfaceType",
      title: "FcxWebDataInterface.InterfaceType"
    },
    dataIndex: "InterfaceType"
  }, {
    width: "10%",
    slotName: "FcxWebDataInterface.InterfaceStatus",
    scopedSlots: {
      customRender: "InterfaceStatus",
      title: "FcxWebDataInterface.InterfaceStatus"
    },
    dataIndex: "InterfaceStatus"
  }, {
    width: "10%",
    slotName: "dataModel.modelTableOpt",
    scopedSlots: {
      customRender: "action",
      title: "dataModel.modelTableOpt"
    }
  }];
  dataSource.value = [];
  addVisible.value = false;
  error.value = "";
  editUuid.value = "";
  editVisible.value = false;
  textAreValue.value = "";
  componentContext.value = state;
  fieldValue.value = 1;
  onMounted(function () {
    state.GetTempleteList();
    state.GetInterfaceList();
  });
  onActivated(function () {
    state._hasBeenActivated && (state.GetTempleteList(), state.GetInterfaceList());
    state._hasBeenActivated = true;
  });
  (() => {

  })();

  return {
    __getPath,
    resolveValue,
    aResult,
    resolveValue2: resolveValue2,
    aResult2: aResult2,
    resolveValue3: resolveValue3,
    aResult3: aResult3,
    resolveValue4: resolveValue4,
    aResult4: aResult4,
    __route,
    __router,
    __t,
    __te,
    __locale,
    __vuex,
    __form_ref_PlanForm,
    __form_ref_editForm,
    PlanForm,
    editForm,
    COMList,
    InterfaceType,
    InterfaceStatus,
    DataTempleteList,
    BaudList,
    SerialDataBitList,
    SerialStopBitList,
    SerialFlowList,
    SerialVerifyList,
    InterfaceApiServer,
    supportTypeList,
    supportDataTypeList,
    supportMethods,
    pagination,
    HeaderList,
    CookieList,
    ScriptType,
    isCharge,
    CodeContent,
    isEdit,
    messageShowLoad,
    advanced,
    refIconLoading,
    columns,
    dataSource,
    addVisible,
    error,
    editUuid,
    editVisible,
    textAreValue,
    componentContext,
    fieldValue,
    getCommList,
    onChangeStatus,
    addHeader,
    DelHeader,
    addCookie,
    DelCookie,
    GetTempleteList,
    changeInterfaceType,
    onClose,
    GetInterfaceList,
    AddScript,
    EditScript,
    GoToEdit,
    refresh,
    deleteRecord,
    formatDate,
    refsList,
    refs,
    __i18nProxy,
    state,
  };
}

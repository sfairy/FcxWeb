/* eslint-disable */
// Extracted setup logic for frontend/src/views/protocol/DataInterface.vue
import { ref as __ref, computed as __computed, watch as __watch, provide as __provide, onMounted as __onMounted, onActivated as __onActivated, onBeforeUnmount as __onBeforeUnmount, onUnmounted as __onUnmounted, onUpdated as __onUpdated, onDeactivated as __onDeactivated, nextTick as __nextTick } from "vue";
import { useRoute as __useRoute, useRouter as __useRouter, onBeforeRouteLeave as __onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat as __createPiniaCompat } from "@/composables/usePiniaCompat";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { eventBus as __eventBus } from "@/utils/event-bus";
import { createLegacyForm as __createLegacyForm } from "@/composables/useForm";
import * as modbusApi from "@/api/services/ModbusApi";
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
import * as routes from "@/constants/Routes";
import * as request from "@/api/client";
import * as dataTemplateApi from "@/api/services/DataTemplateApi";
import type { DynamicValue } from "@/types/dynamic";
type Value = ReturnType<typeof JSON.parse>;
import * as dateUtils from "@/utils/date";

export function useProtocolDataInterfaceLogic(__emitDecl?: Value) {
  function __getPath(obj: Value, pathValue: string): Value {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
  function resolveValue(itemValue?: Value, _extraArg2?: Value, _extraArg3?: Value, _extraArg4?: Value, _extraArg5?: Value, _extraArg6?: Value, _extraArg7?: Value, _extraArg8?: Value) {
    return aResult.apply(__state, arguments as Value);
  }
  var aResult: Value = runTask(getTaskRuntime().mark(function resolveValueQuinary(currentValue?: Value) {
    return getTaskRuntime().wrap(function (prevValue?: Value) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return prevValue.abrupt("return", request.request(routes.ADDINTERFACEDATA, request.httpMethods.POST, currentValue));
        case 1:
        case "end":
          return prevValue.stop();
      }
    }, resolveValueQuinary);
  }));
  function resolveValueSecondary(fieldValue?: Value, _extraArg2?: Value, _extraArg3?: Value, _extraArg4?: Value, _extraArg5?: Value, _extraArg6?: Value, _extraArg7?: Value, _extraArg8?: Value) {
    return aResultSecondary.apply(__state, arguments as Value);
  }
  var aResultSecondary: Value = runTask(getTaskRuntime().mark(function resolveValueSenary(entryValue?: Value) {
    return getTaskRuntime().wrap(function (iteratorState?: Value) {
      for (;;) switch (iteratorState.prev = iteratorState.next) {
        case 0:
          return iteratorState.abrupt("return", request.request(routes.DELINTERFACEDATA, request.httpMethods.POST, entryValue));
        case 1:
        case "end":
          return iteratorState.stop();
      }
    }, resolveValueSenary);
  }));
  function resolveValueTertiary(dataValue?: Value, _extraArg2?: Value, _extraArg3?: Value, _extraArg4?: Value, _extraArg5?: Value, _extraArg6?: Value, _extraArg7?: Value, _extraArg8?: Value) {
    return aResultTertiary.apply(__state, arguments as Value);
  }
  var aResultTertiary: Value = runTask(getTaskRuntime().mark(function resolveValueSeptenary(optionValue?: Value) {
    return getTaskRuntime().wrap(function (iteratorStateSecondary?: Value) {
      for (;;) switch (iteratorStateSecondary.prev = iteratorStateSecondary.next) {
        case 0:
          return iteratorStateSecondary.abrupt("return", request.request(routes.EDITINTERFACEDATA, request.httpMethods.POST, optionValue));
        case 1:
        case "end":
          return iteratorStateSecondary.stop();
      }
    }, resolveValueSeptenary);
  }));
  function resolveValueQuaternary(_extraArg1?: Value, _extraArg2?: Value, _extraArg3?: Value, _extraArg4?: Value, _extraArg5?: Value, _extraArg6?: Value, _extraArg7?: Value, _extraArg8?: Value) {
    return aResultQuaternary.apply(__state, arguments as Value);
  }
  var aResultQuaternary: Value = runTask(getTaskRuntime().mark(function resolveValueOctonary() {
    return getTaskRuntime().wrap(function (iteratorStateTertiary?: Value) {
      for (;;) switch (iteratorStateTertiary.prev = iteratorStateTertiary.next) {
        case 0:
          return iteratorStateTertiary.abrupt("return", request.request(routes.INTERFACEDATALIST, request.httpMethods.POST));
        case 1:
        case "end":
          return iteratorStateTertiary.stop();
      }
    }, resolveValueOctonary);
  }));
  const __route = __useRoute();
  const __router = __useRouter();
  const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
  const __vuex = __createPiniaCompat();
  const __form_ref_PlanForm = __ref(null);
  const __form_ref_editForm = __ref(null);
  const PlanForm = __createLegacyForm({ formRef: __form_ref_PlanForm }) as unknown as Record<string, Value>;
  const editForm = __createLegacyForm({ formRef: __form_ref_editForm }) as unknown as Record<string, Value>;
  const COMList = __ref<Value>(undefined);
  const InterfaceType = __ref<Value>(undefined);
  const InterfaceStatus = __ref<Value>(undefined);
  const DataTempleteList = __ref<Value>(undefined);
  const BaudList = __ref<Value>(undefined);
  const SerialDataBitList = __ref<Value>(undefined);
  const SerialStopBitList = __ref<Value>(undefined);
  const SerialFlowList = __ref<Value>(undefined);
  const SerialVerifyList = __ref<Value>(undefined);
  const InterfaceApiServer = __ref<Value>(undefined);
  const supportTypeList = __ref<Value>(undefined);
  const supportDataTypeList = __ref<Value>(undefined);
  const supportMethods = __ref<Value>(undefined);
  const pagination = __ref<Value>(undefined);
  const HeaderList = __ref<Value>(undefined);
  const CookieList = __ref<Value>(undefined);
  const ScriptType = __ref<Value>(undefined);
  const isCharge = __ref<Value>(undefined);
  const CodeContent = __ref<Value>(undefined);
  const isEdit = __ref<Value>(undefined);
  const messageShowLoad = __ref<Value>(undefined);
  const advanced = __ref<Value>(undefined);
  const refIconLoading = __ref<Value>(undefined);
  const columns = __ref<Value>(undefined);
  const dataSource = __ref<Value>(undefined);
  const addVisible = __ref<Value>(undefined);
  const error = __ref<Value>(undefined);
  const editUuid = __ref<Value>(undefined);
  const editVisible = __ref<Value>(undefined);
  const textAreValue = __ref<Value>(undefined);
  const componentContext = __ref<Value>(undefined);
  const fieldValue = __ref<Value>(undefined);
  function getCommList() {
    var componentInstance = __state;
    componentInstance.messageShowLoad = true;
    __nextTick(function () {
      componentInstance.PlanForm.setFieldsValue({
        SerialPort: componentInstance.COMList[0],
        SerialPortBaud: "9600",
        SerialPortDataBit: "8",
        SerialPortVerifyBit: "None",
        SerialPortStopBit: "1",
        SerialPortFlow: "None"
      });
    });
    modbusApi.comlist().then(function (response?: Value) {
      componentInstance.COMList = response.data;
      componentInstance.PlanForm.setFieldsValue({
        SerialPort: componentInstance.COMList[0],
        SerialPortBaud: "9600",
        SerialPortDataBit: "8",
        SerialPortVerifyBit: "None",
        SerialPortStopBit: "1",
        SerialPortFlow: "None"
      });
      componentInstance.messageShowLoad = false;
    });
  }
  function onChangeStatus(resultValue: Value, interfaceStatusValue: Value) {
    var componentInstanceSecondary = __state;
    interfaceStatusValue.InterfaceStatus = resultValue ? 1 : 0;
    resolveValueTertiary({
      uuid: interfaceStatusValue.InterfaceUuid,
      data: interfaceStatusValue
    }).then(function (responseSecondary?: Value) {
      responseSecondary.data.code == 200 ? (componentInstanceSecondary.GetInterfaceList(), __message.success(componentInstanceSecondary.$t("dataModel.static.EditSuccess"), 3)) : __message.error(componentInstanceSecondary.$t("dataModel.static.EditFailed"), 3);
    });
  }
  function addHeader() {
    __state.HeaderList.push({
      HeaderName: "",
      HeaderValue: "",
      HeaderDes: ""
    });
  }
  function DelHeader(selectedValue: Value) {
    __state.HeaderList.splice(selectedValue, 1);
  }
  function addCookie() {
    __state.CookieList.push({
      CookieName: "",
      CookieValue: "",
      CookieDes: ""
    });
  }
  function DelCookie(cellValue: Value) {
    __state.CookieList.splice(cellValue, 1);
  }
  function GetTempleteList() {
    var componentInstanceTertiary = __state;
    __state.DataTempleteList = [];
    dataTemplateApi.getSystemDataTemplete().then(function (responseTertiary?: Value) {
      responseTertiary.data.code == 200 ? componentInstanceTertiary.DataTempleteList = responseTertiary.data.list : responseTertiary.data.code == 2001 ? __message.error(componentInstanceTertiary.$t("displayModel.ModelExist"), 3) : responseTertiary.data.code == 2003 && __message.error(componentInstanceTertiary.$t("displayModel.AddModelFailed"), 3);
    });
  }
  function changeInterfaceType(rowValue: Value) {
    __state.InterfaceType = rowValue;
    __state.InterfaceType == 6 && __state.getCommList();
  }
  function onClose() {
    __state.addVisible = false;
  }
  function GetInterfaceList() {
    var componentInstanceQuaternary = __state;
    __state.dataSource = [];
    resolveValueQuaternary().then(function (responseQuaternary?: Value) {
      componentInstanceQuaternary.refIconLoading = false;
      responseQuaternary.data.code == 200 ? (componentInstanceQuaternary.dataSource = responseQuaternary.data.list, componentInstanceQuaternary.addVisible = false) : responseQuaternary.data.code == 2001 ? __message.error(componentInstanceQuaternary.$t("displayModel.ModelExist"), 3) : responseQuaternary.data.code == 2003 && __message.error(componentInstanceQuaternary.$t("displayModel.AddModelFailed"), 3);
    });
  }
  function AddScript() {
    var componentInstanceQuinary = __state;
    __state.PlanForm.validateFields(function (payloadValue?: Value) {
      if (!payloadValue) {
        var getFieldValueValue = componentInstanceQuinary.PlanForm.getFieldValue("InterfaceDataTemplete"),
          interfaceNameRecord: Record<string, Value> = {
            InterfaceName: componentInstanceQuinary.PlanForm.getFieldValue("InterfaceName"),
            InterfaceType: componentInstanceQuinary.InterfaceType,
            InterfaceStatus: 1,
            InterfaceDataUuid: getFieldValueValue.join(",")
          };
        if (componentInstanceQuinary.InterfaceType == 1) interfaceNameRecord.InterfaceContent = JSON.stringify({
          url: componentInstanceQuinary.PlanForm.getFieldValue("InterfaceAPIUrl"),
          type: componentInstanceQuinary.PlanForm.getFieldValue("InterfaceDataType")
        });else {
          if (componentInstanceQuinary.InterfaceType == 2) interfaceNameRecord.InterfaceContent = JSON.stringify({
            url: componentInstanceQuinary.PlanForm.getFieldValue("InterfaceAPIPushUrl"),
            type: componentInstanceQuinary.PlanForm.getFieldValue("InterfaceDataType"),
            method: parseInt(componentInstanceQuinary.PlanForm.getFieldValue("InterfaceAPIPushMethod")),
            interval: parseInt(componentInstanceQuinary.PlanForm.getFieldValue("InterfaceAPIPushInterval")),
            header: componentInstanceQuinary.HeaderList,
            cookie: componentInstanceQuinary.CookieList
          });else {
            if (componentInstanceQuinary.InterfaceType == 3) interfaceNameRecord.InterfaceContent = JSON.stringify({
              host: componentInstanceQuinary.PlanForm.getFieldValue("InterfaceMqttUrl"),
              port: componentInstanceQuinary.PlanForm.getFieldValue("InterfaceMqttPort"),
              id: componentInstanceQuinary.PlanForm.getFieldValue("InterfaceMqttID"),
              user: componentInstanceQuinary.PlanForm.getFieldValue("InterfaceMqttUser"),
              password: componentInstanceQuinary.PlanForm.getFieldValue("InterfaceMqttPw"),
              interval: parseInt(componentInstanceQuinary.PlanForm.getFieldValue("InterfaceAPIPushInterval")),
              subject: componentInstanceQuinary.PlanForm.getFieldValue("InterfaceMqttSub")
            });else {
              if (componentInstanceQuinary.InterfaceType == 4) interfaceNameRecord.InterfaceContent = JSON.stringify({
                addr: parseInt(componentInstanceQuinary.PlanForm.getFieldValue("InterfaceIEC104Addr")),
                port: parseInt(componentInstanceQuinary.PlanForm.getFieldValue("InterfaceIEC104Port"))
              });else {
                if (componentInstanceQuinary.InterfaceType == 5) interfaceNameRecord.InterfaceContent = JSON.stringify({
                  addr: parseInt(componentInstanceQuinary.PlanForm.getFieldValue("InterfaceModbusTcpAddr")),
                  port: parseInt(componentInstanceQuinary.PlanForm.getFieldValue("InterfaceModbusTcpPort"))
                });else {
                  if (componentInstanceQuinary.InterfaceType != 6) return;
                  interfaceNameRecord.InterfaceContent = JSON.stringify({
                    addr: parseInt(componentInstanceQuinary.PlanForm.getFieldValue("InterfaceModbusTcpAddr")),
                    SerialPort: componentInstanceQuinary.PlanForm.getFieldValue("SerialPort"),
                    SerialPortBaud: parseInt(componentInstanceQuinary.PlanForm.getFieldValue("SerialPortBaud")),
                    SerialPortDataBit: parseInt(componentInstanceQuinary.PlanForm.getFieldValue("SerialPortDataBit")),
                    SerialPortVerifyBit: componentInstanceQuinary.PlanForm.getFieldValue("SerialPortVerifyBit"),
                    SerialPortStopBit: componentInstanceQuinary.PlanForm.getFieldValue("SerialPortStopBit"),
                    SerialPortFlow: componentInstanceQuinary.PlanForm.getFieldValue("SerialPortFlow")
                  });
                }
              }
            }
          }
        }
        resolveValue(interfaceNameRecord).then(function (responseQuinary?: Value) {
          responseQuinary.data.code == 2002 ? (componentInstanceQuinary.GetInterfaceList(), componentInstanceQuinary.addVisible = false, __message.success(componentInstanceQuinary.$t("ISMDataTemplete.AddSuccess"), 3)) : __message.error(componentInstanceQuinary.$t("ISMDataTemplete.AddFailed"), 3);
        });
      }
    });
  }
  function EditScript() {
    var componentInstanceSenary = __state;
    __state.PlanForm.validateFields(function (fieldValueSecondary?: Value) {
      if (!fieldValueSecondary) {
        var getFieldValueValueSecondary = componentInstanceSenary.PlanForm.getFieldValue("InterfaceDataTemplete"),
          uuidRecord: Record<string, Value> = {
            uuid: componentInstanceSenary.EditUUid,
            data: {
              InterfaceName: componentInstanceSenary.PlanForm.getFieldValue("InterfaceName"),
              InterfaceType: componentInstanceSenary.InterfaceType,
              InterfaceStatus: componentInstanceSenary.InterfaceStatus,
              InterfaceDataUuid: getFieldValueValueSecondary.join(",")
            }
          };
        componentInstanceSenary.InterfaceType == 1 ? uuidRecord.data.InterfaceContent = JSON.stringify({
          url: componentInstanceSenary.PlanForm.getFieldValue("InterfaceAPIUrl"),
          type: componentInstanceSenary.PlanForm.getFieldValue("InterfaceDataType")
        }) : componentInstanceSenary.InterfaceType == 2 ? uuidRecord.data.InterfaceContent = JSON.stringify({
          url: componentInstanceSenary.PlanForm.getFieldValue("InterfaceAPIPushUrl"),
          type: componentInstanceSenary.PlanForm.getFieldValue("InterfaceDataType"),
          method: parseInt(componentInstanceSenary.PlanForm.getFieldValue("InterfaceAPIPushMethod")),
          interval: parseInt(componentInstanceSenary.PlanForm.getFieldValue("InterfaceAPIPushInterval")),
          header: componentInstanceSenary.HeaderList,
          cookie: componentInstanceSenary.CookieList
        }) : componentInstanceSenary.InterfaceType == 3 ? uuidRecord.data.InterfaceContent = JSON.stringify({
          host: componentInstanceSenary.PlanForm.getFieldValue("InterfaceMqttUrl"),
          port: componentInstanceSenary.PlanForm.getFieldValue("InterfaceMqttPort"),
          id: componentInstanceSenary.PlanForm.getFieldValue("InterfaceMqttID"),
          user: componentInstanceSenary.PlanForm.getFieldValue("InterfaceMqttUser"),
          password: componentInstanceSenary.PlanForm.getFieldValue("InterfaceMqttPw"),
          interval: parseInt(componentInstanceSenary.PlanForm.getFieldValue("InterfaceAPIPushInterval")),
          subject: componentInstanceSenary.PlanForm.getFieldValue("InterfaceMqttSub")
        }) : componentInstanceSenary.InterfaceType == 4 ? uuidRecord.data.InterfaceContent = JSON.stringify({
          addr: parseInt(componentInstanceSenary.PlanForm.getFieldValue("InterfaceIEC104Addr")),
          port: parseInt(componentInstanceSenary.PlanForm.getFieldValue("InterfaceIEC104Port"))
        }) : componentInstanceSenary.InterfaceType == 5 ? uuidRecord.data.InterfaceContent = JSON.stringify({
          addr: parseInt(componentInstanceSenary.PlanForm.getFieldValue("InterfaceModbusTcpAddr")),
          port: parseInt(componentInstanceSenary.PlanForm.getFieldValue("InterfaceModbusTcpPort"))
        }) : componentInstanceSenary.InterfaceType == 6 && (componentInstanceSenary.getCommList(), uuidRecord.data.InterfaceContent = JSON.stringify({
          addr: parseInt(componentInstanceSenary.PlanForm.getFieldValue("InterfaceModbusTcpAddr")),
          SerialPort: componentInstanceSenary.PlanForm.getFieldValue("SerialPort"),
          SerialPortBaud: parseInt(componentInstanceSenary.PlanForm.getFieldValue("SerialPortBaud")),
          SerialPortDataBit: parseInt(componentInstanceSenary.PlanForm.getFieldValue("SerialPortDataBit")),
          SerialPortVerifyBit: componentInstanceSenary.PlanForm.getFieldValue("SerialPortVerifyBit"),
          SerialPortStopBit: componentInstanceSenary.PlanForm.getFieldValue("SerialPortStopBit"),
          SerialPortFlow: componentInstanceSenary.PlanForm.getFieldValue("SerialPortFlow")
        }));
        resolveValueTertiary(uuidRecord).then(function (responseSenary?: Value) {
          responseSenary.data.code == 200 ? (componentInstanceSenary.GetInterfaceList(), componentInstanceSenary.addVisible = false, __message.success(componentInstanceSenary.$t("ISMDataTemplete.EditSuccess"), 3)) : __message.error(componentInstanceSenary.$t("ISMDataTemplete.EditFailed"), 3);
        });
      }
    });
  }
  function GoToEdit(interfaceTypeValue: Value) {
    var componentInstanceSeptenary = __state;
    componentInstanceSeptenary.isCharge = false;
    __state.isEdit = true;
    __state.addVisible = true;
    componentInstanceSeptenary.InterfaceType = interfaceTypeValue.InterfaceType;
    componentInstanceSeptenary.EditUUid = interfaceTypeValue.InterfaceUuid;
    componentInstanceSeptenary.InterfaceStatus = interfaceTypeValue.InterfaceStatus;
    setTimeout(function () {
      componentInstanceSeptenary.isCharge = true;
      var derivedList = interfaceTypeValue.InterfaceDataUuid.split(",");
      if (componentInstanceSeptenary.PlanForm.setFieldsValue({
        InterfaceName: interfaceTypeValue.InterfaceName,
        InterfaceType: componentInstanceSeptenary.InterfaceType,
        InterfaceDataTemplete: derivedList
      }), componentInstanceSeptenary.InterfaceType == 1) try {
        var parsedData = JSON.parse(interfaceTypeValue.InterfaceContent);
        componentInstanceSeptenary.PlanForm.setFieldsValue({
          InterfaceAPIUrl: parsedData.url,
          InterfaceDataType: parsedData.type
        });
      } catch (localValue: Value) {
        componentInstanceSeptenary.PlanForm.setFieldsValue({
          InterfaceAPIUrl: "",
          InterfaceDataType: ""
        });
      } else {
        if (componentInstanceSeptenary.InterfaceType == 2) try {
          var parsedDataSecondary = JSON.parse(interfaceTypeValue.InterfaceContent);
          componentInstanceSeptenary.PlanForm.setFieldsValue({
            InterfaceAPIPushUrl: parsedDataSecondary.url,
            InterfaceDataType: parsedDataSecondary.type,
            InterfaceAPIPushMethod: parsedDataSecondary.method,
            InterfaceAPIPushInterval: parsedDataSecondary.interval
          });
          componentInstanceSeptenary.HeaderList = parsedDataSecondary.header;
          componentInstanceSeptenary.CookieList = parsedDataSecondary.cookie;
        } catch (currentValueSecondary: Value) {
          componentInstanceSeptenary.HeaderList = [];
          componentInstanceSeptenary.CookieList = [];
          componentInstanceSeptenary.PlanForm.setFieldsValue({
            InterfaceAPIUrl: "",
            InterfaceDataType: "",
            InterfaceAPIPushMethod: "",
            InterfaceAPIPushInterval: 0
          });
        } else {
          if (componentInstanceSeptenary.InterfaceType == 3) try {
            var parsedDataTertiary = JSON.parse(interfaceTypeValue.InterfaceContent);
            componentInstanceSeptenary.PlanForm.setFieldsValue({
              InterfaceMqttUrl: parsedDataTertiary.host,
              InterfaceMqttPort: parsedDataTertiary.port,
              InterfaceMqttID: parsedDataTertiary.id,
              InterfaceMqttUser: parsedDataTertiary.user,
              InterfaceMqttPw: parsedDataTertiary.password,
              InterfaceAPIPushInterval: parsedDataTertiary.interval,
              InterfaceMqttSub: parsedDataTertiary.subject
            });
          } catch (currentValueTertiary: Value) {
            componentInstanceSeptenary.HeaderList = [];
            componentInstanceSeptenary.CookieList = [];
            componentInstanceSeptenary.PlanForm.setFieldsValue({
              InterfaceMqttUrl: "",
              InterfaceMqttPort: "",
              InterfaceMqttID: "",
              InterfaceMqttUser: "",
              InterfaceMqttPw: "",
              InterfaceAPIPushInterval: 1000,
              InterfaceMqttSub: ""
            });
          } else {
            if (componentInstanceSeptenary.InterfaceType == 4) try {
              var parsedDataQuaternary = JSON.parse(interfaceTypeValue.InterfaceContent);
              componentInstanceSeptenary.PlanForm.setFieldsValue({
                InterfaceIEC104Addr: parsedDataQuaternary.addr.toString(),
                InterfaceIEC104Port: parsedDataQuaternary.port.toString()
              });
            } catch (currentValueQuaternary: Value) {} else {
              if (componentInstanceSeptenary.InterfaceType == 5) try {
                var parsedDataQuinary = JSON.parse(interfaceTypeValue.InterfaceContent);
                componentInstanceSeptenary.PlanForm.setFieldsValue({
                  InterfaceModbusTcpAddr: parsedDataQuinary.addr.toString(),
                  InterfaceModbusTcpPort: parsedDataQuinary.port.toString()
                });
              } catch (currentValueQuinary: Value) {} else {
                if (componentInstanceSeptenary.InterfaceType == 6) try {
                  var parsedDataSenary = JSON.parse(interfaceTypeValue.InterfaceContent);
                  componentInstanceSeptenary.PlanForm.setFieldsValue({
                    InterfaceModbusTcpAddr: parsedDataSenary.addr.toString(),
                    SerialPort: parsedDataSenary.SerialPort,
                    SerialPortBaud: parsedDataSenary.SerialPortBaud.toString(),
                    SerialPortDataBit: parsedDataSenary.SerialPortDataBit.toString(),
                    SerialPortVerifyBit: parsedDataSenary.SerialPortVerifyBit,
                    SerialPortStopBit: parsedDataSenary.SerialPortStopBit,
                    SerialPortFlow: parsedDataSenary.SerialPortFlow
                  });
                } catch (currentValueSenary: Value) {}
              }
            }
          }
        }
      }
    }, 200);
  }
  function refresh() {
    __state.refIconLoading = true;
    __state.GetInterfaceList();
  }
  function deleteRecord(fieldValueTertiary: Value, fieldValueQuaternary: Value) {
    var componentInstanceOctonary = __state;
    resolveValueSecondary({
      InterfaceUuid: fieldValueTertiary,
      InterfaceType: fieldValueQuaternary
    }).then(function (responseSeptenary?: Value) {
      responseSeptenary.data.code == 200 ? (componentInstanceOctonary.GetInterfaceList(), componentInstanceOctonary.addVisible = false, __message.success(componentInstanceOctonary.$t("ISMDataTemplete.DelSuccess"), 3)) : __message.error(componentInstanceOctonary.$t("ISMDataTemplete.DelFailed"), 3);
    });
  }
  function formatDate(inputValue: Value) {
    return dateUtils.formatDateTimeValue(inputValue, "yyyy-MM-dd hh:mm:ss");
  }
  const __state: Record<string, Value> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return __refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return __eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => __createLegacyForm() }; }, 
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
  const __refsList: Record<string, Value> = {};
  const __refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = __refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && __refsList[key]) {__refsList[key].value = value;return true;}return false;} });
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
    name: "ISMDataInterface.InterfaceUrl"
  }, {
    type: 2,
    name: "ISMDataInterface.InterfaceUrlPush"
  }, {
    type: 3,
    name: "ISMDataInterface.InterfaceMqttPush"
  }, {
    type: 4,
    name: "ISMDataInterface.InterfaceIEC104"
  }, {
    type: 5,
    name: "ISMDataInterface.InterfaceModbusTcp"
  }, {
    type: 6,
    name: "ISMDataInterface.InterfaceModbusRTU"
  }];
  supportDataTypeList.value = [{
    type: "application/json",
    name: "ISMDataInterface.InterfaceDataTypeJSON"
  }, {
    type: "application/xml",
    name: "ISMDataInterface.InterfaceDataTypeXML"
  }, {
    type: "text/plain",
    name: "ISMDataInterface.InterfaceDataTypeText"
  }, {
    type: "text/html",
    name: "ISMDataInterface.InterfaceDataTypeHtml"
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
    slotName: "ISMDataInterface.InterfaceName",
    scopedSlots: {
      customRender: "InterfaceName",
      title: "ISMDataInterface.InterfaceName"
    },
    dataIndex: "InterfaceName"
  }, {
    slotName: "ISMDataInterface.InterfaceType",
    width: "30%",
    scopedSlots: {
      customRender: "InterfaceType",
      title: "ISMDataInterface.InterfaceType"
    },
    dataIndex: "InterfaceType"
  }, {
    width: "10%",
    slotName: "ISMDataInterface.InterfaceStatus",
    scopedSlots: {
      customRender: "InterfaceStatus",
      title: "ISMDataInterface.InterfaceStatus"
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
  componentContext.value = __state;
  fieldValue.value = 1;
  __onMounted(function () {
    __state.GetTempleteList();
    __state.GetInterfaceList();
  });
  __onActivated(function () {
    __state._hasBeenActivated && (__state.GetTempleteList(), __state.GetInterfaceList());
    __state._hasBeenActivated = true;
  });
  (() => {

  })();

  return {
    __getPath,
    resolveValue,
    aResult,
    resolveValueSecondary,
    aResultSecondary,
    resolveValueTertiary,
    aResultTertiary,
    resolveValueQuaternary,
    aResultQuaternary,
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
    __refsList,
    __refs,
    __i18nProxy,
    __state,
  };
}

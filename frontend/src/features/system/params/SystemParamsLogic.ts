/* eslint-disable */
// Extracted setup logic for frontend/src/views/system/SystemParams.vue
import { ref as __ref, computed as __computed, watch as __watch, provide as __provide, onMounted as __onMounted, onActivated as __onActivated, onBeforeUnmount as __onBeforeUnmount, onUnmounted as __onUnmounted, onUpdated as __onUpdated, onDeactivated as __onDeactivated, nextTick as __nextTick } from "vue";
import { useRoute as __useRoute, useRouter as __useRouter, onBeforeRouteLeave as __onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat as __createPiniaCompat } from "@/composables/usePiniaCompat";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { eventBus as __eventBus } from "@/utils/event-bus";
import { createLegacyForm as __createLegacyForm } from "@/composables/useForm";
import * as systemApi from "@/api/services/SystemApi";
import { dayjs } from "@/utils/date";
import type { DynamicValue } from "@/types/dynamic";
type Value = ReturnType<typeof JSON.parse>;
import * as dateUtils from "@/utils/date";

export function useSystemSystemParamsLogic(__emitDecl?: Value) {
  function __getPath(obj: Value, pathValue: string): Value {const parts: DynamicValue = pathValue.split(".");let cur: DynamicValue = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
  const computedValue: DynamicValue = dayjs;
  const __route: DynamicValue = __useRoute();
  const __router: DynamicValue = __useRouter();
  const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
  const __vuex: DynamicValue = __createPiniaCompat();
  const __form_ref_form: DynamicValue = __ref(null);
  const form: DynamicValue = __createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, Value>;
  const __data_moment: DynamicValue = __ref<Value>(undefined);
  const jump: DynamicValue = __ref<Value>(undefined);
  const time: DynamicValue = __ref<Value>(undefined);
  const labelCol: DynamicValue = __ref<Value>(undefined);
  const tabKey: DynamicValue = __ref<Value>(undefined);
  const HTTPPort: DynamicValue = __ref<Value>(undefined);
  const HTTPS_Port: DynamicValue = __ref<Value>(undefined);
  const HTTPSEnable: DynamicValue = __ref<Value>(undefined);
  const DebugEnable: DynamicValue = __ref<Value>(undefined);
  const HttpsKey: DynamicValue = __ref<Value>(undefined);
  const HttpsCert: DynamicValue = __ref<Value>(undefined);
  const WSPort: DynamicValue = __ref<Value>(undefined);
  const messageShowLoad: DynamicValue = __ref<Value>(undefined);
  const IECCallTime: DynamicValue = __ref<Value>(undefined);
  const mqtt: DynamicValue = __ref<Value>(undefined);
  const modbus: DynamicValue = __ref<Value>(undefined);
  const gb28181: DynamicValue = __ref<Value>(undefined);
  const gbStatusList: DynamicValue = __ref<Value>(undefined);
  const gbStatusColumns: DynamicValue = __ref<Value>(undefined);
  const gbStatusTimer: DynamicValue = __ref<Value>(undefined);
  const opcua: DynamicValue = __ref<Value>(undefined);
  const wrapperCol: DynamicValue = __ref<Value>(undefined);
  function loadGB28181Status() {
    var componentInstance: DynamicValue = __state;
    systemApi.getGb28181Status().then(function (codeValue?: Value) {
      codeValue && codeValue.code === 0 && Array.isArray(codeValue.result) && (componentInstance.gbStatusList = codeValue.result);
    }).catch(function () {});
  }
  function SyncLocal() {
    __state.time.setDeviceTime = dateUtils.formatDateTime(Date.now(), "YYYY-MM-DD HH:mm:ss");
  }
  function callback(fieldValue?: DynamicValue) {
    fieldValue == 1 || fieldValue == 0 ? __state.GetSystemWeb() : fieldValue == 2 ? __state.GetSystemMqtt() : fieldValue == 3 ? __state.GetSystemModbus() : fieldValue == 4 ? __state.GetSystemIec104() : fieldValue == 6 ? __state.GetSystemOpcua() : fieldValue == 7 && __state.GetSystemGB28181();
  }
  function GetSystemWeb() {
    var componentInstance: DynamicValue = __state,
      debugEnableRecord: Record<string, Value> = {
        DebugEnable: __state.DebugEnable
      };
    __state.messageShowLoad = true;
    systemApi.getSystemWebData(debugEnableRecord).then(function (response?: Value) {
      componentInstance.messageShowLoad = false;
      componentInstance.WSPort = response.data.result.wsport;
      componentInstance.HTTPPort = response.data.result.httpport;
      componentInstance.HTTPS_Port = response.data.result.httpsport;
      componentInstance.HTTPSEnable = response.data.result.enablehttps;
      componentInstance.HttpsKey = response.data.result.httpskeyfile;
      componentInstance.HttpsCert = response.data.result.httpscertfile;
      componentInstance.time.deviceTime = response.data.result.systemtime;
      componentInstance.time.setDeviceTime = response.data.result.systemtime;
      componentInstance.time.timeCheckType = response.data.result.CheckType == 1;
      componentInstance.time.timeNTPServer = response.data.result.NTPServer;
      componentInstance.time.timeNTPPort = response.data.result.NTPPort;
      componentInstance.time.timeZone = response.data.result.TimeZone;
    }).catch(function (itemValue?: Value) {
      componentInstance.messageShowLoad = false;
      __message.error(componentInstance.$t("loginPage.serverError"), 3);
    });
  }
  function GetSystemMqtt() {
    var componentInstance: DynamicValue = __state;
    __state.messageShowLoad = true;
    systemApi.getSystemMqttData().then(function (response?: DynamicValue) {
      componentInstance.messageShowLoad = false;
      componentInstance.mqtt.isEnable = response.data.result.isEnable;
      componentInstance.mqtt.BrokerHost = response.data.result.BrokerHost;
      componentInstance.mqtt.BrokerPort = response.data.result.BrokerPort;
      componentInstance.mqtt.UserName = response.data.result.UserName;
      componentInstance.mqtt.PassWord = response.data.result.PassWord;
      componentInstance.mqtt.ClientID = response.data.result.ClientID;
      componentInstance.mqtt.TLS = response.data.result.TLS;
      componentInstance.mqtt.certPath = response.data.result.certPath;
      componentInstance.mqtt.SubscribeTopic = response.data.result.SubscribeTopic;
      componentInstance.mqtt.PublishTopic = response.data.result.PublishTopic;
    }).catch(function (fieldValue?: DynamicValue) {
      componentInstance.messageShowLoad = false;
      __message.error(componentInstance.$t("loginPage.serverError"), 3);
    });
  }
  function SaveSystemWeb() {
    var componentInstance: DynamicValue = __state,
      hTTPPortRecord: Record<string, Value> = {
        HTTPPort: parseInt(componentInstance.HTTPPort),
        WSPort: parseInt(componentInstance.WSPort),
        HTTPsPort: parseInt(componentInstance.HTTPS_Port),
        HTTPSEnable: componentInstance.HTTPSEnable,
        HttpsKey: componentInstance.HttpsKey,
        HttpsCert: componentInstance.HttpsCert
      };
    __state.messageShowLoad = true;
    systemApi.saveSystemWebData(hTTPPortRecord).then(function (response?: DynamicValue) {
      componentInstance.messageShowLoad = false;
      response.data.code == 0 ? __message.success(componentInstance.$t("NetWork.SystemNetwork.SaveSuccess"), 3) : __message.error(componentInstance.$t("NetWork.SystemNetwork.SaveFailed"), 3);
    }).catch(function (fieldValue?: Value) {
      componentInstance.messageShowLoad = false;
      __message.error(componentInstance.$t("loginPage.serverError"), 3);
    });
  }
  function SaveSystemMqtt() {
    var componentInstance: DynamicValue = __state;
    if (-1 != componentInstance.mqtt.SubscribeTopic.indexOf("${ClientID}") && -1 != componentInstance.mqtt.PublishTopic.indexOf("${ClientID}")) {
      var isEnableRecord: Record<string, Value> = {
        isEnable: componentInstance.mqtt.isEnable,
        BrokerHost: componentInstance.mqtt.BrokerHost,
        BrokerPort: parseInt(componentInstance.mqtt.BrokerPort),
        UserName: componentInstance.mqtt.UserName,
        PassWord: componentInstance.mqtt.PassWord,
        ClientID: componentInstance.mqtt.ClientID,
        TLS: componentInstance.mqtt.TLS,
        certPath: componentInstance.mqtt.certPath,
        SubscribeTopic: componentInstance.mqtt.SubscribeTopic,
        PublishTopic: componentInstance.mqtt.PublishTopic
      };
      __state.messageShowLoad = true;
      systemApi.saveSystemMqttData(isEnableRecord).then(function (response?: DynamicValue) {
        componentInstance.messageShowLoad = false;
        response.data.code == 0 ? __message.success(componentInstance.$t("NetWork.SystemNetwork.SaveSuccess"), 3) : __message.error(componentInstance.$t("NetWork.SystemNetwork.SaveFailed"), 3);
      }).catch(function (entryValue?: Value) {
        componentInstance.messageShowLoad = false;
        __message.error(componentInstance.$t("loginPage.serverError"), 3);
      });
    } else __message.error(componentInstance.$t("SystemParams.Mqtt.TopicError"), 3);
  }
  function GetSystemModbus() {
    var componentInstance: DynamicValue = __state,
      debugEnableRecord: DynamicValue = {
        DebugEnable: __state.DebugEnable
      };
    __state.messageShowLoad = true;
    systemApi.getSystemModbusData(debugEnableRecord).then(function (response?: DynamicValue) {
      componentInstance.messageShowLoad = false;
      componentInstance.modbus.port = response.data.result.modbusServerPort;
    }).catch(function (dataValue?: Value) {
      componentInstance.messageShowLoad = false;
      __message.error(componentInstance.$t("loginPage.serverError"), 3);
    });
  }
  function SaveSystemModbus() {
    var componentInstance: DynamicValue = __state,
      modbusServerPortRecord: Record<string, Value> = {
        ModbusServerPort: parseInt(componentInstance.modbus.port)
      };
    __state.messageShowLoad = true;
    systemApi.saveSystemModbusData(modbusServerPortRecord).then(function (response?: DynamicValue) {
      componentInstance.messageShowLoad = false;
      response.data.code == 0 ? __message.success(componentInstance.$t("NetWork.SystemNetwork.SaveSuccess"), 3) : __message.error(componentInstance.$t("NetWork.SystemNetwork.SaveFailed"), 3);
    }).catch(function (optionValue?: Value) {
      componentInstance.messageShowLoad = false;
      __message.error(componentInstance.$t("loginPage.serverError"), 3);
    });
  }
  function GetSystemIec104() {
    var componentInstance: DynamicValue = __state,
      debugEnableRecord: DynamicValue = {
        DebugEnable: __state.DebugEnable
      };
    __state.messageShowLoad = true;
    systemApi.getSystemModbusData(debugEnableRecord).then(function (response?: DynamicValue) {
      componentInstance.messageShowLoad = false;
      componentInstance.IECCallTime = response.data.result.iec104calldelaytime;
    }).catch(function (inputValue?: Value) {
      componentInstance.messageShowLoad = false;
      __message.error(componentInstance.$t("loginPage.serverError"), 3);
    });
  }
  function saveJumpWindows() {
    var enableRecord: Record<string, Value> = {
      enable: __state.jump.enable
    };
    localStorage.setItem("JumpWindow", JSON.stringify(enableRecord));
    __message.success(__state.$t("AlarmTips.SaveSuccess"));
  }
  function SaveSystemIec104() {
    var componentInstance: DynamicValue = __state,
      modbusServerPortRecord: DynamicValue = {
        ModbusServerPort: parseInt(componentInstance.modbus.port),
        iec104calldelaytime: parseInt(componentInstance.IECCallTime)
      };
    __state.messageShowLoad = true;
    systemApi.saveSystemModbusData(modbusServerPortRecord).then(function (response?: DynamicValue) {
      componentInstance.messageShowLoad = false;
      response.data.code == 0 ? __message.success(componentInstance.$t("NetWork.SystemNetwork.SaveSuccess"), 3) : __message.error(componentInstance.$t("NetWork.SystemNetwork.SaveFailed"), 3);
    }).catch(function (cellValue?: Value) {
      componentInstance.messageShowLoad = false;
      __message.error(componentInstance.$t("loginPage.serverError"), 3);
    });
  }
  function GetSystemOpcua() {
    var componentInstance: DynamicValue = __state;
    __state.messageShowLoad = true;
    systemApi.opcuaServerConfig().then(function (response?: DynamicValue) {
      componentInstance.messageShowLoad = false;
      componentInstance.opcua.publish_enable = response.data.result.opcua_publish_enable;
      componentInstance.opcua.require_external_cert = response.data.result.opcua_publish_require_external_cert;
      componentInstance.opcua.allow_anonymous = response.data.result.opcua_publish_allow_anonymous;
      componentInstance.opcua.allow_username = response.data.result.opcua_publish_allow_username;
      componentInstance.opcua.security_policy_none = response.data.result.opcua_publish_security_policy_none;
      componentInstance.opcua.security_policies = response.data.result.opcua_publish_security_policies ? response.data.result.opcua_publish_security_policies.split(",") : [];
      componentInstance.opcua.message_security_modes = response.data.result.opcua_publish_message_security_modes ? response.data.result.opcua_publish_message_security_modes.split(",") : [];
      componentInstance.opcua.insecure_skip_verify = response.data.result.opcua_publish_insecure_skip_verify;
      componentInstance.opcua.server_diagnostics = response.data.result.opcua_publish_server_diagnostics;
      componentInstance.opcua.server_name = response.data.result.opcua_publish_server_name;
      componentInstance.opcua.product_URI = response.data.result.opcua_publish_product_URI;
      componentInstance.opcua.product_name = response.data.result.opcua_publish_product_name;
      componentInstance.opcua.manufacturer_name = response.data.result.opcua_publish_manufacturer_name;
      componentInstance.opcua.host = response.data.result.opcua_publish_host;
      componentInstance.opcua.port = response.data.result.opcua_publish_port;
      componentInstance.opcua.cert = response.data.result.opcua_publish_cert;
      componentInstance.opcua.key = response.data.result.opcua_publish_key;
      componentInstance.opcua.username = response.data.result.opcua_publish_username;
      componentInstance.opcua.password = response.data.result.opcua_publish_password;
    }).catch(function (rowValue?: Value) {
      componentInstance.messageShowLoad = false;
      __message.error(componentInstance.$t("loginPage.serverError"), 3);
    });
  }
  function SaveSystemOpcua() {
    var componentInstance: DynamicValue = __state,
      opcua_publish_enableRecord: Record<string, Value> = {
        opcua_publish_enable: componentInstance.opcua.publish_enable,
        opcua_publish_require_external_cert: componentInstance.opcua.require_external_cert,
        opcua_publish_allow_anonymous: componentInstance.opcua.allow_anonymous,
        opcua_publish_allow_username: componentInstance.opcua.allow_username,
        opcua_publish_security_policy_none: componentInstance.opcua.security_policy_none,
        opcua_publish_security_policies: Array.isArray(componentInstance.opcua.security_policies) ? componentInstance.opcua.security_policies.join(",") : componentInstance.opcua.security_policies,
        opcua_publish_message_security_modes: Array.isArray(componentInstance.opcua.message_security_modes) ? componentInstance.opcua.message_security_modes.join(",") : componentInstance.opcua.message_security_modes,
        opcua_publish_insecure_skip_verify: componentInstance.opcua.insecure_skip_verify,
        opcua_publish_server_diagnostics: componentInstance.opcua.server_diagnostics,
        opcua_publish_server_name: componentInstance.opcua.server_name,
        opcua_publish_product_URI: componentInstance.opcua.product_URI,
        opcua_publish_product_name: componentInstance.opcua.product_name,
        opcua_publish_manufacturer_name: componentInstance.opcua.manufacturer_name,
        opcua_publish_host: componentInstance.opcua.host,
        opcua_publish_port: componentInstance.opcua.port,
        opcua_publish_cert: componentInstance.opcua.cert,
        opcua_publish_key: componentInstance.opcua.key,
        opcua_publish_username: componentInstance.opcua.username,
        opcua_publish_password: componentInstance.opcua.password
      };
    __state.messageShowLoad = true;
    systemApi.opcuaServerConfigSet(opcua_publish_enableRecord).then(function (response?: DynamicValue) {
      componentInstance.messageShowLoad = false;
      response.data.code == 0 ? __message.success(componentInstance.$t("NetWork.SystemNetwork.SaveSuccess"), 3) : __message.error(componentInstance.$t("NetWork.SystemNetwork.SaveFailed"), 3);
    }).catch(function (payloadValue?: Value) {
      componentInstance.messageShowLoad = false;
      __message.error(componentInstance.$t("loginPage.serverError"), 3);
    });
  }
  function GetSystemGB28181() {
    var componentInstance: DynamicValue = __state;
    __state.messageShowLoad = true;
    systemApi.getGb28181Data().then(function (response?: DynamicValue) {
      if (componentInstance.messageShowLoad = false, response.data.code == 0 && response.data.result) {
        var resultValue: DynamicValue = response.data.result;
        componentInstance.gb28181.enable = true === resultValue.enable;
        componentInstance.gb28181.localSipPort = resultValue.localSipPort;
        componentInstance.gb28181.serverID = resultValue.serverID;
        componentInstance.gb28181.realm = resultValue.realm;
        componentInstance.gb28181.serverAddr = resultValue.serverAddr;
        componentInstance.gb28181.userName = resultValue.userName;
        componentInstance.gb28181.password = resultValue.password;
        componentInstance.gb28181.regExpire = resultValue.regExpire;
        componentInstance.gb28181.keepaliveInterval = resultValue.keepaliveInterval;
        componentInstance.gb28181.maxKeepaliveRetry = resultValue.maxKeepaliveRetry;
        componentInstance.gb28181.transport = resultValue.transport;
        componentInstance.gb28181.name = resultValue.name;
        componentInstance.gb28181.manufacturer = resultValue.manufacturer;
        componentInstance.gb28181.model = resultValue.model;
        componentInstance.gb28181.gbId = resultValue.gbId;
        componentInstance.gb28181.codePrefix = resultValue.codePrefix;
        componentInstance.gb28181.publicIp = resultValue.publicIp || "";
        componentInstance.gb28181.rtpPayloadType = resultValue.rtpPayloadType || 96;
        componentInstance.gb28181.owner = resultValue.owner || "";
        componentInstance.gb28181.civilCode = resultValue.civilCode || "";
        componentInstance.gb28181.address = resultValue.address || "";
      }
    }).catch(function (fieldValue?: DynamicValue) {
      componentInstance.messageShowLoad = false;
      __message.error(componentInstance.$t("loginPage.serverError"), 3);
    });
  }
  function SaveSystemGB28181() {
    var cachedComponentState: DynamicValue = __state,
      enableRecord: DynamicValue = {
        enable: cachedComponentState.gb28181.enable,
        localSipPort: parseInt(cachedComponentState.gb28181.localSipPort),
        serverID: cachedComponentState.gb28181.serverID,
        realm: cachedComponentState.gb28181.realm,
        serverAddr: cachedComponentState.gb28181.serverAddr,
        userName: cachedComponentState.gb28181.userName,
        password: cachedComponentState.gb28181.password,
        regExpire: parseInt(cachedComponentState.gb28181.regExpire),
        keepaliveInterval: parseInt(cachedComponentState.gb28181.keepaliveInterval),
        maxKeepaliveRetry: parseInt(cachedComponentState.gb28181.maxKeepaliveRetry),
        transport: cachedComponentState.gb28181.transport,
        name: cachedComponentState.gb28181.name,
        manufacturer: cachedComponentState.gb28181.manufacturer,
        model: cachedComponentState.gb28181.model,
        gbId: cachedComponentState.gb28181.gbId,
        codePrefix: cachedComponentState.gb28181.codePrefix,
        publicIp: cachedComponentState.gb28181.publicIp,
        rtpPayloadType: parseInt(cachedComponentState.gb28181.rtpPayloadType),
        owner: cachedComponentState.gb28181.owner,
        civilCode: cachedComponentState.gb28181.civilCode,
        address: cachedComponentState.gb28181.address
      };
    __state.messageShowLoad = true;
    systemApi.saveGb28181Data(enableRecord).then(function (response?: DynamicValue) {
      if (cachedComponentState.messageShowLoad = false, response.data.code == 0) __message.success(cachedComponentState.$t("NetWork.SystemNetwork.SaveSuccess"), 3);else {
        var selectedValue: DynamicValue = response.data && response.data.result ? response.data.result : "";
        __message.error(selectedValue || cachedComponentState.$t("NetWork.SystemNetwork.SaveFailed"), 5);
      }
    }).catch(function (fieldValue?: DynamicValue) {
      cachedComponentState.messageShowLoad = false;
      __message.error(cachedComponentState.$t("loginPage.serverError"), 3);
    });
  }
  function SaveSysTime() {
    var componentInstance: DynamicValue = __state,
      timeZoneRecord: Record<string, Value> = {
        TimeZone: componentInstance.time.timeZone,
        CheckType: componentInstance.time.timeCheckType ? 1 : 0,
        NTPServer: componentInstance.time.timeNTPServer,
        NTPPort: parseInt(componentInstance.time.timeNTPPort),
        NTPCheckTime: parseInt(componentInstance.time.timeNTPCheckTime),
        SetTime: componentInstance.time.setDeviceTime
      };
    __state.messageShowLoad = true;
    systemApi.saveSystemTimeConfig(timeZoneRecord).then(function (response?: DynamicValue) {
      componentInstance.messageShowLoad = false;
      response.data.code == 0 ? (componentInstance.$store.state.setting.siteTimeZone = componentInstance.time.timeZone, dateUtils.formatDateTimeLocalized(componentInstance.time.timeZone), __message.success(componentInstance.$t("NetWork.SystemNetwork.SaveSuccess"), 3)) : __message.error(componentInstance.$t("NetWork.SystemNetwork.SaveFailed"), 3);
    }).catch(function (fieldValue?: DynamicValue) {
      componentInstance.messageShowLoad = false;
      __message.error(componentInstance.$t("loginPage.serverError"), 3);
    });
  }
  function TestNtpServer() {
    var componentInstance: DynamicValue = __state,
      nTPServerRecord: Record<string, Value> = {
        NTPServer: componentInstance.time.timeNTPServer,
        NTPPort: parseInt(componentInstance.time.timeNTPPort)
      };
    __state.messageShowLoad = true;
    systemApi.testNtpServer(nTPServerRecord).then(function (response?: DynamicValue) {
      componentInstance.messageShowLoad = false;
      response.data.code == 0 ? __message.success(componentInstance.$t("SystemParams.SystemTime.TestNtpSuccess"), 3) : __message.error(componentInstance.$t("SystemParams.SystemTime.TestNtpError"), 3);
    }).catch(function (fieldValue?: DynamicValue) {
      componentInstance.messageShowLoad = false;
      __message.error(componentInstance.$t("SystemParams.SystemTime.TestNtpError"), 3);
    });
  }
  function RebootSystemFunc() {
    var componentInstance: DynamicValue = __state;
    componentInstance.messageShowLoad = true;
    systemApi.rebootFcxWebSystem().then(function (response?: DynamicValue) {
      response.data.code == 0 || -5 == response.data.code ? __message.success(componentInstance.$t("NetWork.SystemNetwork.RebootSuccess")) : __message.error(componentInstance.$t("NetWork.SystemNetwork.RebootFailed"));
    }).catch(function (fieldValue?: DynamicValue) {
      componentInstance.messageShowLoad = false;
      __message.success(componentInstance.$t("NetWork.SystemNetwork.RebootSuccess"));
    }).finally(function () {
      componentInstance.messageShowLoad = false;
    });
  }
  const __state: Record<string, Value> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return __refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return __eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => __createLegacyForm() }; }, 
    get dayjs() {return __data_moment.value;},
    set dayjs(v: Value) {__data_moment.value = v;},
    get jump() {return jump.value;},
    set jump(v: Value) {jump.value = v;},
    get time() {return time.value;},
    set time(v: Value) {time.value = v;},
    get labelCol() {return labelCol.value;},
    set labelCol(v: Value) {labelCol.value = v;},
    get tabKey() {return tabKey.value;},
    set tabKey(v: Value) {tabKey.value = v;},
    get HTTPPort() {return HTTPPort.value;},
    set HTTPPort(v: Value) {HTTPPort.value = v;},
    get HTTPS_Port() {return HTTPS_Port.value;},
    set HTTPS_Port(v: Value) {HTTPS_Port.value = v;},
    get HTTPSEnable() {return HTTPSEnable.value;},
    set HTTPSEnable(v: Value) {HTTPSEnable.value = v;},
    get DebugEnable() {return DebugEnable.value;},
    set DebugEnable(v: Value) {DebugEnable.value = v;},
    get HttpsKey() {return HttpsKey.value;},
    set HttpsKey(v: Value) {HttpsKey.value = v;},
    get HttpsCert() {return HttpsCert.value;},
    set HttpsCert(v: Value) {HttpsCert.value = v;},
    get WSPort() {return WSPort.value;},
    set WSPort(v: Value) {WSPort.value = v;},
    get messageShowLoad() {return messageShowLoad.value;},
    set messageShowLoad(v: Value) {messageShowLoad.value = v;},
    get IECCallTime() {return IECCallTime.value;},
    set IECCallTime(v: Value) {IECCallTime.value = v;},
    get mqtt() {return mqtt.value;},
    set mqtt(v: Value) {mqtt.value = v;},
    get modbus() {return modbus.value;},
    set modbus(v: Value) {modbus.value = v;},
    get gb28181() {return gb28181.value;},
    set gb28181(v: Value) {gb28181.value = v;},
    get gbStatusList() {return gbStatusList.value;},
    set gbStatusList(v: Value) {gbStatusList.value = v;},
    get gbStatusColumns() {return gbStatusColumns.value;},
    set gbStatusColumns(v: Value) {gbStatusColumns.value = v;},
    get gbStatusTimer() {return gbStatusTimer.value;},
    set gbStatusTimer(v: Value) {gbStatusTimer.value = v;},
    get opcua() {return opcua.value;},
    set opcua(v: Value) {opcua.value = v;},
    get wrapperCol() {return wrapperCol.value;},
    set wrapperCol(v: Value) {wrapperCol.value = v;},
    get form() {return form;},
    loadGB28181Status: loadGB28181Status,
    SyncLocal: SyncLocal,
    callback: callback,
    GetSystemWeb: GetSystemWeb,
    GetSystemMqtt: GetSystemMqtt,
    SaveSystemWeb: SaveSystemWeb,
    SaveSystemMqtt: SaveSystemMqtt,
    GetSystemModbus: GetSystemModbus,
    SaveSystemModbus: SaveSystemModbus,
    GetSystemIec104: GetSystemIec104,
    saveJumpWindows: saveJumpWindows,
    SaveSystemIec104: SaveSystemIec104,
    GetSystemOpcua: GetSystemOpcua,
    SaveSystemOpcua: SaveSystemOpcua,
    GetSystemGB28181: GetSystemGB28181,
    SaveSystemGB28181: SaveSystemGB28181,
    SaveSysTime: SaveSysTime,
    TestNtpServer: TestNtpServer,
    RebootSystemFunc: RebootSystemFunc
  };
  const __refsList: Record<string, Value> = {};
  const __refs: DynamicValue = new Proxy({}, { get(_target?: DynamicValue, key?: DynamicValue) {if (typeof key !== "string") return undefined;const holder: DynamicValue = __refsList[key];return holder ? holder.value : undefined;}, set(_target?: DynamicValue, key?: DynamicValue, value?: DynamicValue) {if (typeof key === "string" && __refsList[key]) {__refsList[key].value = value;return true;}return false;} });
  const __i18nProxy: Value = { get locale() { return __locale.value; }, set locale(v: Value) { __locale.value = v; }, t: (...args: Value[]) => (__t as Value)(...args) };
  __data_moment.value = computedValue;
  jump.value = {
    enable: true
  };
  time.value = {
    timeZone: "Asia/Shanghai",
    timeCheckType: false,
    timeNTPServer: "time.windows.com",
    timeNTPPort: 123,
    timeNTPCheckTime: 1440,
    deviceTime: "",
    setDeviceTime: ""
  };
  labelCol.value = {
    span: 2
  };
  tabKey.value = "1";
  HTTPPort.value = 8081;
  HTTPS_Port.value = 0;
  HTTPSEnable.value = false;
  DebugEnable.value = false;
  HttpsKey.value = "";
  HttpsCert.value = "";
  WSPort.value = 10215;
  messageShowLoad.value = false;
  IECCallTime.value = 0;
  mqtt.value = {
    isEnable: false,
    mqttCloudPlat: 1,
    BrokerHost: "",
    BrokerPort: 1883,
    UserName: "",
    PassWord: "",
    ClientID: "",
    TLS: false,
    certPath: "",
    SubscribeTopic: "",
    PublishTopic: ""
  };
  modbus.value = {
    port: 3000
  };
  gb28181.value = {
    enable: false,
    localSipPort: 5061,
    serverID: "",
    realm: "",
    serverAddr: "",
    userName: "",
    password: "",
    regExpire: 3600,
    keepaliveInterval: 60,
    maxKeepaliveRetry: 3,
    transport: "udp",
    name: "",
    manufacturer: "",
    model: "",
    gbId: "",
    codePrefix: "",
    publicIp: "",
    rtpPayloadType: 96,
    owner: "",
    civilCode: "",
    address: ""
  };
  gbStatusList.value = [];
  gbStatusColumns.value = [{
    title: __state.$t("SystemParams.GB28181.StatusProject"),
    dataIndex: "projectUuid"
  }, {
    title: __state.$t("SystemParams.GB28181.StatusGBID"),
    dataIndex: "gbId"
  }, {
    title: __state.$t("SystemParams.GB28181.StatusRegistered"),
    dataIndex: "registered",
    scopedSlots: {
      customRender: "registered"
    },
    width: 100
  }, {
    title: __state.$t("SystemParams.GB28181.StatusKeepalive"),
    dataIndex: "lastKeepalive"
  }, {
    title: __state.$t("SystemParams.GB28181.StatusSessions"),
    dataIndex: "sessions",
    width: 90
  }];
  gbStatusTimer.value = null;
  opcua.value = {
    publish_enable: true,
    require_external_cert: false,
    allow_anonymous: false,
    allow_username: true,
    security_policy_none: true,
    security_policies: ["None", "Basic128Rsa15", "Basic256", "Basic256Sha256", "Aes128Sha256RsaOaep", "Aes256Sha256RsaPss"],
    message_security_modes: ["None", "Sign", "SignAndEncrypt"],
    insecure_skip_verify: true,
    server_diagnostics: true,
    server_name: "fcxwebopcua",
    product_URI: "https://www.fcxweb.com",
    product_name: "FcxWeb OPC UA Publisher2034",
    manufacturer_name: "FcxWeb",
    host: "127.0.0.1",
    port: "4841",
    cert: "conf/192.168.199.120.crt",
    key: "conf/192.168.199.120.key",
    username: "fcxwebopcua",
    password: "fcxweb123456"
  };
  wrapperCol.value = {
    span: 10
  };
  __onBeforeUnmount(function () {
    __state.gbStatusTimer && (clearInterval(__state.gbStatusTimer), __state.gbStatusTimer = null);
  });
  (() => {
    var componentInstance: DynamicValue = __state;
    __state.GetSystemWeb();
    __state.loadGB28181Status();
    __state.gbStatusTimer = setInterval(function () {
      return componentInstance.loadGB28181Status();
    }, 5000);
  })();

  return {
    __getPath,
    computedValue,
    __route,
    __router,
    __t,
    __te,
    __locale,
    __vuex,
    __form_ref_form,
    form,
    __data_moment,
    jump,
    time,
    labelCol,
    tabKey,
    HTTPPort,
    HTTPS_Port,
    HTTPSEnable,
    DebugEnable,
    HttpsKey,
    HttpsCert,
    WSPort,
    messageShowLoad,
    IECCallTime,
    mqtt,
    modbus,
    gb28181,
    gbStatusList,
    gbStatusColumns,
    gbStatusTimer,
    opcua,
    wrapperCol,
    loadGB28181Status,
    SyncLocal,
    callback,
    GetSystemWeb,
    GetSystemMqtt,
    SaveSystemWeb,
    SaveSystemMqtt,
    GetSystemModbus,
    SaveSystemModbus,
    GetSystemIec104,
    saveJumpWindows,
    SaveSystemIec104,
    GetSystemOpcua,
    SaveSystemOpcua,
    GetSystemGB28181,
    SaveSystemGB28181,
    SaveSysTime,
    TestNtpServer,
    RebootSystemFunc,
    __refsList,
    __refs,
    __i18nProxy,
    __state,
  };
}

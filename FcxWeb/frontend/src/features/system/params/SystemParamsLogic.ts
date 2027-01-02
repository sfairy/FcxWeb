/* eslint-disable */
// Extracted setup logic for frontend/src/views/system/SystemParams.vue
import { ref, computed, watch, provide, onMounted, onActivated, onBeforeUnmount, onUnmounted, onUpdated, onDeactivated, nextTick } from "vue";
import { useRoute, useRouter, onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat } from "@/composables/usePiniaCompat";
import { message, confirm, notification } from "@/utils/feedback";
import { eventBus } from "@/utils/event-bus";
import { createLegacyForm } from "@/composables/useForm";
import * as systemApi from "@/api/services/SystemApi";
import { dayjs } from "@/utils/date";
import type { DynamicValue } from "@/types/dynamic";
type Value = ReturnType<typeof JSON.parse>;
import * as dateUtils from "@/utils/date";
import { isSuccessCode } from "@/utils/response";

export function useSystemSystemParamsLogic(__emitDecl?: Value) {
  function __getPath(obj: Value, pathValue: string): Value {const parts: DynamicValue = pathValue.split(".");let cur: DynamicValue = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
  const computedValue: DynamicValue = dayjs;
  const __route: DynamicValue = useRoute();
  const __router: DynamicValue = useRouter();
  const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
  const __vuex: DynamicValue = createPiniaCompat();
  const __form_ref_form: DynamicValue = ref(null);
  const form: DynamicValue = createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, Value>;
  const __data_moment: DynamicValue = ref<Value>(undefined);
  const jump: DynamicValue = ref<Value>(undefined);
  const time: DynamicValue = ref<Value>(undefined);
  const labelCol: DynamicValue = ref<Value>(undefined);
  const tabKey: DynamicValue = ref<Value>(undefined);
  const HTTPPort: DynamicValue = ref<Value>(undefined);
  const HTTPS_Port: DynamicValue = ref<Value>(undefined);
  const HTTPSEnable: DynamicValue = ref<Value>(undefined);
  const DebugEnable: DynamicValue = ref<Value>(undefined);
  const HttpsKey: DynamicValue = ref<Value>(undefined);
  const HttpsCert: DynamicValue = ref<Value>(undefined);
  const WSPort: DynamicValue = ref<Value>(undefined);
  const messageShowLoad: DynamicValue = ref<Value>(undefined);
  const IECCallTime: DynamicValue = ref<Value>(undefined);
  const mqtt: DynamicValue = ref<Value>(undefined);
  const modbus: DynamicValue = ref<Value>(undefined);
  const gb28181: DynamicValue = ref<Value>(undefined);
  const gbStatusList: DynamicValue = ref<Value>(undefined);
  const gbStatusColumns: DynamicValue = ref<Value>(undefined);
  const gbStatusTimer: DynamicValue = ref<Value>(undefined);
  const opcua: DynamicValue = ref<Value>(undefined);
  const wrapperCol: DynamicValue = ref<Value>(undefined);
  function loadGB28181Status() {
    systemApi.getGb28181Status().then(function (codeValue?: Value) {
      codeValue && isSuccessCode(codeValue.code) && Array.isArray(codeValue.result) && (state.gbStatusList = codeValue.result);
    }).catch(function () {});
  }
  function SyncLocal() {
    state.time.setDeviceTime = dateUtils.formatDateTime(Date.now(), "YYYY-MM-DD HH:mm:ss");
  }
  function callback(fieldValue?: DynamicValue) {
    fieldValue == 1 || fieldValue == 0 ? state.GetSystemWeb() : fieldValue == 2 ? state.GetSystemMqtt() : fieldValue == 3 ? state.GetSystemModbus() : fieldValue == 4 ? state.GetSystemIec104() : fieldValue == 6 ? state.GetSystemOpcua() : fieldValue == 7 && state.GetSystemGB28181();
  }
  function GetSystemWeb() {
      var debugEnableRecord: Record<string, Value> = {
        DebugEnable: state.DebugEnable
      };
    state.messageShowLoad = true;
    systemApi.getSystemWebData(debugEnableRecord).then(function (response?: Value) {
      state.messageShowLoad = false;
      state.WSPort = response.data.result.wsport;
      state.HTTPPort = response.data.result.httpport;
      state.HTTPS_Port = response.data.result.httpsport;
      state.HTTPSEnable = response.data.result.enablehttps;
      state.HttpsKey = response.data.result.httpskeyfile;
      state.HttpsCert = response.data.result.httpscertfile;
      state.time.deviceTime = response.data.result.systemtime;
      state.time.setDeviceTime = response.data.result.systemtime;
      state.time.timeCheckType = response.data.result.CheckType == 1;
      state.time.timeNTPServer = response.data.result.NTPServer;
      state.time.timeNTPPort = response.data.result.NTPPort;
      state.time.timeZone = response.data.result.TimeZone;
    }).catch(function (itemValue?: Value) {
      state.messageShowLoad = false;
      message.error(state.$t("loginPage.serverError"), 3);
    });
  }
  function GetSystemMqtt() {
    state.messageShowLoad = true;
    systemApi.getSystemMqttData().then(function (response?: DynamicValue) {
      state.messageShowLoad = false;
      state.mqtt.isEnable = response.data.result.isEnable;
      state.mqtt.BrokerHost = response.data.result.BrokerHost;
      state.mqtt.BrokerPort = response.data.result.BrokerPort;
      state.mqtt.UserName = response.data.result.UserName;
      state.mqtt.PassWord = response.data.result.PassWord;
      state.mqtt.ClientID = response.data.result.ClientID;
      state.mqtt.TLS = response.data.result.TLS;
      state.mqtt.certPath = response.data.result.certPath;
      state.mqtt.SubscribeTopic = response.data.result.SubscribeTopic;
      state.mqtt.PublishTopic = response.data.result.PublishTopic;
    }).catch(function (fieldValue?: DynamicValue) {
      state.messageShowLoad = false;
      message.error(state.$t("loginPage.serverError"), 3);
    });
  }
  function SaveSystemWeb() {
      var hTTPPortRecord: Record<string, Value> = {
        HTTPPort: parseInt(state.HTTPPort),
        WSPort: parseInt(state.WSPort),
        HTTPsPort: parseInt(state.HTTPS_Port),
        HTTPSEnable: state.HTTPSEnable,
        HttpsKey: state.HttpsKey,
        HttpsCert: state.HttpsCert
      };
    state.messageShowLoad = true;
    systemApi.saveSystemWebData(hTTPPortRecord).then(function (response?: DynamicValue) {
      state.messageShowLoad = false;
      isSuccessCode(response.data.code) ? message.success(state.$t("NetWork.SystemNetwork.SaveSuccess"), 3) : message.error(state.$t("NetWork.SystemNetwork.SaveFailed"), 3);
    }).catch(function (fieldValue?: Value) {
      state.messageShowLoad = false;
      message.error(state.$t("loginPage.serverError"), 3);
    });
  }
  function SaveSystemMqtt() {
    if (-1 != state.mqtt.SubscribeTopic.indexOf("${ClientID}") && -1 != state.mqtt.PublishTopic.indexOf("${ClientID}")) {
      var isEnableRecord: Record<string, Value> = {
        isEnable: state.mqtt.isEnable,
        BrokerHost: state.mqtt.BrokerHost,
        BrokerPort: parseInt(state.mqtt.BrokerPort),
        UserName: state.mqtt.UserName,
        PassWord: state.mqtt.PassWord,
        ClientID: state.mqtt.ClientID,
        TLS: state.mqtt.TLS,
        certPath: state.mqtt.certPath,
        SubscribeTopic: state.mqtt.SubscribeTopic,
        PublishTopic: state.mqtt.PublishTopic
      };
      state.messageShowLoad = true;
      systemApi.saveSystemMqttData(isEnableRecord).then(function (response?: DynamicValue) {
        state.messageShowLoad = false;
        isSuccessCode(response.data.code) ? message.success(state.$t("NetWork.SystemNetwork.SaveSuccess"), 3) : message.error(state.$t("NetWork.SystemNetwork.SaveFailed"), 3);
      }).catch(function (entryValue?: Value) {
        state.messageShowLoad = false;
        message.error(state.$t("loginPage.serverError"), 3);
      });
    } else message.error(state.$t("SystemParams.Mqtt.TopicError"), 3);
  }
  function GetSystemModbus() {
      var debugEnableRecord: DynamicValue = {
        DebugEnable: state.DebugEnable
      };
    state.messageShowLoad = true;
    systemApi.getSystemModbusData(debugEnableRecord).then(function (response?: DynamicValue) {
      state.messageShowLoad = false;
      state.modbus.port = response.data.result.modbusServerPort;
    }).catch(function (dataValue?: Value) {
      state.messageShowLoad = false;
      message.error(state.$t("loginPage.serverError"), 3);
    });
  }
  function SaveSystemModbus() {
      var modbusServerPortRecord: Record<string, Value> = {
        ModbusServerPort: parseInt(state.modbus.port)
      };
    state.messageShowLoad = true;
    systemApi.saveSystemModbusData(modbusServerPortRecord).then(function (response?: DynamicValue) {
      state.messageShowLoad = false;
      isSuccessCode(response.data.code) ? message.success(state.$t("NetWork.SystemNetwork.SaveSuccess"), 3) : message.error(state.$t("NetWork.SystemNetwork.SaveFailed"), 3);
    }).catch(function (optionValue?: Value) {
      state.messageShowLoad = false;
      message.error(state.$t("loginPage.serverError"), 3);
    });
  }
  function GetSystemIec104() {
      var debugEnableRecord: DynamicValue = {
        DebugEnable: state.DebugEnable
      };
    state.messageShowLoad = true;
    systemApi.getSystemModbusData(debugEnableRecord).then(function (response?: DynamicValue) {
      state.messageShowLoad = false;
      state.IECCallTime = response.data.result.iec104calldelaytime;
    }).catch(function (inputValue?: Value) {
      state.messageShowLoad = false;
      message.error(state.$t("loginPage.serverError"), 3);
    });
  }
  function saveJumpWindows() {
    var enableRecord: Record<string, Value> = {
      enable: state.jump.enable
    };
    localStorage.setItem("JumpWindow", JSON.stringify(enableRecord));
    message.success(state.$t("AlarmTips.SaveSuccess"));
  }
  function SaveSystemIec104() {
      var modbusServerPortRecord: DynamicValue = {
        ModbusServerPort: parseInt(state.modbus.port),
        iec104calldelaytime: parseInt(state.IECCallTime)
      };
    state.messageShowLoad = true;
    systemApi.saveSystemModbusData(modbusServerPortRecord).then(function (response?: DynamicValue) {
      state.messageShowLoad = false;
      isSuccessCode(response.data.code) ? message.success(state.$t("NetWork.SystemNetwork.SaveSuccess"), 3) : message.error(state.$t("NetWork.SystemNetwork.SaveFailed"), 3);
    }).catch(function (cellValue?: Value) {
      state.messageShowLoad = false;
      message.error(state.$t("loginPage.serverError"), 3);
    });
  }
  function GetSystemOpcua() {
    state.messageShowLoad = true;
    systemApi.opcuaServerConfig().then(function (response?: DynamicValue) {
      state.messageShowLoad = false;
      state.opcua.publish_enable = response.data.result.opcua_publish_enable;
      state.opcua.require_external_cert = response.data.result.opcua_publish_require_external_cert;
      state.opcua.allow_anonymous = response.data.result.opcua_publish_allow_anonymous;
      state.opcua.allow_username = response.data.result.opcua_publish_allow_username;
      state.opcua.security_policy_none = response.data.result.opcua_publish_security_policy_none;
      state.opcua.security_policies = response.data.result.opcua_publish_security_policies ? response.data.result.opcua_publish_security_policies.split(",") : [];
      state.opcua.message_security_modes = response.data.result.opcua_publish_message_security_modes ? response.data.result.opcua_publish_message_security_modes.split(",") : [];
      state.opcua.insecure_skip_verify = response.data.result.opcua_publish_insecure_skip_verify;
      state.opcua.server_diagnostics = response.data.result.opcua_publish_server_diagnostics;
      state.opcua.server_name = response.data.result.opcua_publish_server_name;
      state.opcua.product_URI = response.data.result.opcua_publish_product_URI;
      state.opcua.product_name = response.data.result.opcua_publish_product_name;
      state.opcua.manufacturer_name = response.data.result.opcua_publish_manufacturer_name;
      state.opcua.host = response.data.result.opcua_publish_host;
      state.opcua.port = response.data.result.opcua_publish_port;
      state.opcua.cert = response.data.result.opcua_publish_cert;
      state.opcua.key = response.data.result.opcua_publish_key;
      state.opcua.username = response.data.result.opcua_publish_username;
      state.opcua.password = response.data.result.opcua_publish_password;
    }).catch(function (rowValue?: Value) {
      state.messageShowLoad = false;
      message.error(state.$t("loginPage.serverError"), 3);
    });
  }
  function SaveSystemOpcua() {
      var opcua_publish_enableRecord: Record<string, Value> = {
        opcua_publish_enable: state.opcua.publish_enable,
        opcua_publish_require_external_cert: state.opcua.require_external_cert,
        opcua_publish_allow_anonymous: state.opcua.allow_anonymous,
        opcua_publish_allow_username: state.opcua.allow_username,
        opcua_publish_security_policy_none: state.opcua.security_policy_none,
        opcua_publish_security_policies: Array.isArray(state.opcua.security_policies) ? state.opcua.security_policies.join(",") : state.opcua.security_policies,
        opcua_publish_message_security_modes: Array.isArray(state.opcua.message_security_modes) ? state.opcua.message_security_modes.join(",") : state.opcua.message_security_modes,
        opcua_publish_insecure_skip_verify: state.opcua.insecure_skip_verify,
        opcua_publish_server_diagnostics: state.opcua.server_diagnostics,
        opcua_publish_server_name: state.opcua.server_name,
        opcua_publish_product_URI: state.opcua.product_URI,
        opcua_publish_product_name: state.opcua.product_name,
        opcua_publish_manufacturer_name: state.opcua.manufacturer_name,
        opcua_publish_host: state.opcua.host,
        opcua_publish_port: state.opcua.port,
        opcua_publish_cert: state.opcua.cert,
        opcua_publish_key: state.opcua.key,
        opcua_publish_username: state.opcua.username,
        opcua_publish_password: state.opcua.password
      };
    state.messageShowLoad = true;
    systemApi.opcuaServerConfigSet(opcua_publish_enableRecord).then(function (response?: DynamicValue) {
      state.messageShowLoad = false;
      isSuccessCode(response.data.code) ? message.success(state.$t("NetWork.SystemNetwork.SaveSuccess"), 3) : message.error(state.$t("NetWork.SystemNetwork.SaveFailed"), 3);
    }).catch(function (payloadValue?: Value) {
      state.messageShowLoad = false;
      message.error(state.$t("loginPage.serverError"), 3);
    });
  }
  function GetSystemGB28181() {
    state.messageShowLoad = true;
    systemApi.getGb28181Data().then(function (response?: DynamicValue) {
      if (state.messageShowLoad = false, isSuccessCode(response.data.code) && response.data.result) {
        var resultValue: DynamicValue = response.data.result;
        state.gb28181.enable = true === resultValue.enable;
        state.gb28181.localSipPort = resultValue.localSipPort;
        state.gb28181.serverID = resultValue.serverID;
        state.gb28181.realm = resultValue.realm;
        state.gb28181.serverAddr = resultValue.serverAddr;
        state.gb28181.userName = resultValue.userName;
        state.gb28181.password = resultValue.password;
        state.gb28181.regExpire = resultValue.regExpire;
        state.gb28181.keepaliveInterval = resultValue.keepaliveInterval;
        state.gb28181.maxKeepaliveRetry = resultValue.maxKeepaliveRetry;
        state.gb28181.transport = resultValue.transport;
        state.gb28181.name = resultValue.name;
        state.gb28181.manufacturer = resultValue.manufacturer;
        state.gb28181.model = resultValue.model;
        state.gb28181.gbId = resultValue.gbId;
        state.gb28181.codePrefix = resultValue.codePrefix;
        state.gb28181.publicIp = resultValue.publicIp || "";
        state.gb28181.rtpPayloadType = resultValue.rtpPayloadType || 96;
        state.gb28181.owner = resultValue.owner || "";
        state.gb28181.civilCode = resultValue.civilCode || "";
        state.gb28181.address = resultValue.address || "";
      }
    }).catch(function (fieldValue?: DynamicValue) {
      state.messageShowLoad = false;
      message.error(state.$t("loginPage.serverError"), 3);
    });
  }
  function SaveSystemGB28181() {
    var cachedComponentState: DynamicValue = state,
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
    state.messageShowLoad = true;
    systemApi.saveGb28181Data(enableRecord).then(function (response?: DynamicValue) {
      if (cachedComponentState.messageShowLoad = false, isSuccessCode(response.data.code)) message.success(cachedComponentState.$t("NetWork.SystemNetwork.SaveSuccess"), 3);else {
        var selectedValue: DynamicValue = response.data && response.data.result ? response.data.result : "";
        message.error(selectedValue || cachedComponentState.$t("NetWork.SystemNetwork.SaveFailed"), 5);
      }
    }).catch(function (fieldValue?: DynamicValue) {
      cachedComponentState.messageShowLoad = false;
      message.error(cachedComponentState.$t("loginPage.serverError"), 3);
    });
  }
  function SaveSysTime() {
      var timeZoneRecord: Record<string, Value> = {
        TimeZone: state.time.timeZone,
        CheckType: state.time.timeCheckType ? 1 : 0,
        NTPServer: state.time.timeNTPServer,
        NTPPort: parseInt(state.time.timeNTPPort),
        NTPCheckTime: parseInt(state.time.timeNTPCheckTime),
        SetTime: state.time.setDeviceTime
      };
    state.messageShowLoad = true;
    systemApi.saveSystemTimeConfig(timeZoneRecord).then(function (response?: DynamicValue) {
      state.messageShowLoad = false;
      isSuccessCode(response.data.code) ? (state.$store.state.setting.siteTimeZone = state.time.timeZone, dateUtils.formatDateTimeLocalized(state.time.timeZone), message.success(state.$t("NetWork.SystemNetwork.SaveSuccess"), 3)) : message.error(state.$t("NetWork.SystemNetwork.SaveFailed"), 3);
    }).catch(function (fieldValue?: DynamicValue) {
      state.messageShowLoad = false;
      message.error(state.$t("loginPage.serverError"), 3);
    });
  }
  function TestNtpServer() {
      var nTPServerRecord: Record<string, Value> = {
        NTPServer: state.time.timeNTPServer,
        NTPPort: parseInt(state.time.timeNTPPort)
      };
    state.messageShowLoad = true;
    systemApi.testNtpServer(nTPServerRecord).then(function (response?: DynamicValue) {
      state.messageShowLoad = false;
      isSuccessCode(response.data.code) ? message.success(state.$t("SystemParams.SystemTime.TestNtpSuccess"), 3) : message.error(state.$t("SystemParams.SystemTime.TestNtpError"), 3);
    }).catch(function (fieldValue?: DynamicValue) {
      state.messageShowLoad = false;
      message.error(state.$t("SystemParams.SystemTime.TestNtpError"), 3);
    });
  }
  function RebootSystemFunc() {
    state.messageShowLoad = true;
    systemApi.rebootFcxWebSystem().then(function (response?: DynamicValue) {
      isSuccessCode(response.data.code) || -5 == response.data.code ? message.success(state.$t("NetWork.SystemNetwork.RebootSuccess")) : message.error(state.$t("NetWork.SystemNetwork.RebootFailed"));
    }).catch(function (fieldValue?: DynamicValue) {
      state.messageShowLoad = false;
      message.success(state.$t("NetWork.SystemNetwork.RebootSuccess"));
    }).finally(function () {
      state.messageShowLoad = false;
    });
  }
  const state: Record<string, Value> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => createLegacyForm() }; }, 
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
  const refsList: Record<string, Value> = {};
  const refs: DynamicValue = new Proxy({}, { get(_target?: DynamicValue, key?: DynamicValue) {if (typeof key !== "string") return undefined;const holder: DynamicValue = refsList[key];return holder ? holder.value : undefined;}, set(_target?: DynamicValue, key?: DynamicValue, value?: DynamicValue) {if (typeof key === "string" && refsList[key]) {refsList[key].value = value;return true;}return false;} });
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
    title: state.$t("SystemParams.GB28181.StatusProject"),
    dataIndex: "projectUuid"
  }, {
    title: state.$t("SystemParams.GB28181.StatusGBID"),
    dataIndex: "gbId"
  }, {
    title: state.$t("SystemParams.GB28181.StatusRegistered"),
    dataIndex: "registered",
    scopedSlots: {
      customRender: "registered"
    },
    width: 100
  }, {
    title: state.$t("SystemParams.GB28181.StatusKeepalive"),
    dataIndex: "lastKeepalive"
  }, {
    title: state.$t("SystemParams.GB28181.StatusSessions"),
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
    password: ""
  };
  wrapperCol.value = {
    span: 10
  };
  onBeforeUnmount(function () {
    state.gbStatusTimer && (clearInterval(state.gbStatusTimer), state.gbStatusTimer = null);
  });
  (() => {
    state.GetSystemWeb();
    state.loadGB28181Status();
    state.gbStatusTimer = setInterval(function () {
      return state.loadGB28181Status();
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
    refsList,
    refs,
    __i18nProxy,
    state,
  };
}

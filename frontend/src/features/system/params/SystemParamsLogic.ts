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
  function __getPath(obj: Value, pathValue: string): Value {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
  const computedValue = dayjs;
  const __route = __useRoute();
  const __router = __useRouter();
  const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
  const __vuex = __createPiniaCompat();
  const __form_ref_form = __ref(null);
  const form = __createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, Value>;
  const __data_moment = __ref<Value>(undefined);
  const jump = __ref<Value>(undefined);
  const time = __ref<Value>(undefined);
  const labelCol = __ref<Value>(undefined);
  const tabKey = __ref<Value>(undefined);
  const HTTPPort = __ref<Value>(undefined);
  const HTTPS_Port = __ref<Value>(undefined);
  const HTTPSEnable = __ref<Value>(undefined);
  const DebugEnable = __ref<Value>(undefined);
  const HttpsKey = __ref<Value>(undefined);
  const HttpsCert = __ref<Value>(undefined);
  const WSPort = __ref<Value>(undefined);
  const messageShowLoad = __ref<Value>(undefined);
  const IECCallTime = __ref<Value>(undefined);
  const mqtt = __ref<Value>(undefined);
  const modbus = __ref<Value>(undefined);
  const gb28181 = __ref<Value>(undefined);
  const gbStatusList = __ref<Value>(undefined);
  const gbStatusColumns = __ref<Value>(undefined);
  const gbStatusTimer = __ref<Value>(undefined);
  const opcua = __ref<Value>(undefined);
  const wrapperCol = __ref<Value>(undefined);
  function loadGB28181Status() {
    var componentInstanceSecondary = __state;
    systemApi.getGb28181Status().then(function (codeValue?: Value) {
      codeValue && codeValue.code === 0 && Array.isArray(codeValue.result) && (componentInstanceSecondary.gbStatusList = codeValue.result);
    }).catch(function () {});
  }
  function SyncLocal() {
    __state.time.setDeviceTime = dateUtils.formatDateTime(Date.now(), "YYYY-MM-DD HH:mm:ss");
  }
  function callback(fieldValueSecondary: Value) {
    fieldValueSecondary == 1 || fieldValueSecondary == 0 ? __state.GetSystemWeb() : fieldValueSecondary == 2 ? __state.GetSystemMqtt() : fieldValueSecondary == 3 ? __state.GetSystemModbus() : fieldValueSecondary == 4 ? __state.GetSystemIec104() : fieldValueSecondary == 6 ? __state.GetSystemOpcua() : fieldValueSecondary == 7 && __state.GetSystemGB28181();
  }
  function GetSystemWeb() {
    var componentInstanceTertiary = __state,
      debugEnableRecord: Record<string, Value> = {
        DebugEnable: __state.DebugEnable
      };
    __state.messageShowLoad = true;
    systemApi.getSystemWebData(debugEnableRecord).then(function (response?: Value) {
      componentInstanceTertiary.messageShowLoad = false;
      componentInstanceTertiary.WSPort = response.data.result.wsport;
      componentInstanceTertiary.HTTPPort = response.data.result.httpport;
      componentInstanceTertiary.HTTPS_Port = response.data.result.httpsport;
      componentInstanceTertiary.HTTPSEnable = response.data.result.enablehttps;
      componentInstanceTertiary.HttpsKey = response.data.result.httpskeyfile;
      componentInstanceTertiary.HttpsCert = response.data.result.httpscertfile;
      componentInstanceTertiary.time.deviceTime = response.data.result.systemtime;
      componentInstanceTertiary.time.setDeviceTime = response.data.result.systemtime;
      componentInstanceTertiary.time.timeCheckType = response.data.result.CheckType == 1;
      componentInstanceTertiary.time.timeNTPServer = response.data.result.NTPServer;
      componentInstanceTertiary.time.timeNTPPort = response.data.result.NTPPort;
      componentInstanceTertiary.time.timeZone = response.data.result.TimeZone;
    }).catch(function (itemValue?: Value) {
      componentInstanceTertiary.messageShowLoad = false;
      __message.error(componentInstanceTertiary.$t("loginPage.serverError"), 3);
    });
  }
  function GetSystemMqtt() {
    var componentInstanceQuaternary = __state;
    __state.messageShowLoad = true;
    systemApi.getSystemMqttData().then(function (responseSecondary?: Value) {
      componentInstanceQuaternary.messageShowLoad = false;
      componentInstanceQuaternary.mqtt.isEnable = responseSecondary.data.result.isEnable;
      componentInstanceQuaternary.mqtt.BrokerHost = responseSecondary.data.result.BrokerHost;
      componentInstanceQuaternary.mqtt.BrokerPort = responseSecondary.data.result.BrokerPort;
      componentInstanceQuaternary.mqtt.UserName = responseSecondary.data.result.UserName;
      componentInstanceQuaternary.mqtt.PassWord = responseSecondary.data.result.PassWord;
      componentInstanceQuaternary.mqtt.ClientID = responseSecondary.data.result.ClientID;
      componentInstanceQuaternary.mqtt.TLS = responseSecondary.data.result.TLS;
      componentInstanceQuaternary.mqtt.certPath = responseSecondary.data.result.certPath;
      componentInstanceQuaternary.mqtt.SubscribeTopic = responseSecondary.data.result.SubscribeTopic;
      componentInstanceQuaternary.mqtt.PublishTopic = responseSecondary.data.result.PublishTopic;
    }).catch(function (currentValue?: Value) {
      componentInstanceQuaternary.messageShowLoad = false;
      __message.error(componentInstanceQuaternary.$t("loginPage.serverError"), 3);
    });
  }
  function SaveSystemWeb() {
    var componentInstanceQuinary = __state,
      hTTPPortRecord: Record<string, Value> = {
        HTTPPort: parseInt(componentInstanceQuinary.HTTPPort),
        WSPort: parseInt(componentInstanceQuinary.WSPort),
        HTTPsPort: parseInt(componentInstanceQuinary.HTTPS_Port),
        HTTPSEnable: componentInstanceQuinary.HTTPSEnable,
        HttpsKey: componentInstanceQuinary.HttpsKey,
        HttpsCert: componentInstanceQuinary.HttpsCert
      };
    __state.messageShowLoad = true;
    systemApi.saveSystemWebData(hTTPPortRecord).then(function (responseTertiary?: Value) {
      componentInstanceQuinary.messageShowLoad = false;
      responseTertiary.data.code == 0 ? __message.success(componentInstanceQuinary.$t("NetWork.SystemNetwork.SaveSuccess"), 3) : __message.error(componentInstanceQuinary.$t("NetWork.SystemNetwork.SaveFailed"), 3);
    }).catch(function (fieldValue?: Value) {
      componentInstanceQuinary.messageShowLoad = false;
      __message.error(componentInstanceQuinary.$t("loginPage.serverError"), 3);
    });
  }
  function SaveSystemMqtt() {
    var componentInstanceSenary = __state;
    if (-1 != componentInstanceSenary.mqtt.SubscribeTopic.indexOf("${ClientID}") && -1 != componentInstanceSenary.mqtt.PublishTopic.indexOf("${ClientID}")) {
      var isEnableRecord: Record<string, Value> = {
        isEnable: componentInstanceSenary.mqtt.isEnable,
        BrokerHost: componentInstanceSenary.mqtt.BrokerHost,
        BrokerPort: parseInt(componentInstanceSenary.mqtt.BrokerPort),
        UserName: componentInstanceSenary.mqtt.UserName,
        PassWord: componentInstanceSenary.mqtt.PassWord,
        ClientID: componentInstanceSenary.mqtt.ClientID,
        TLS: componentInstanceSenary.mqtt.TLS,
        certPath: componentInstanceSenary.mqtt.certPath,
        SubscribeTopic: componentInstanceSenary.mqtt.SubscribeTopic,
        PublishTopic: componentInstanceSenary.mqtt.PublishTopic
      };
      __state.messageShowLoad = true;
      systemApi.saveSystemMqttData(isEnableRecord).then(function (responseQuaternary?: Value) {
        componentInstanceSenary.messageShowLoad = false;
        responseQuaternary.data.code == 0 ? __message.success(componentInstanceSenary.$t("NetWork.SystemNetwork.SaveSuccess"), 3) : __message.error(componentInstanceSenary.$t("NetWork.SystemNetwork.SaveFailed"), 3);
      }).catch(function (entryValue?: Value) {
        componentInstanceSenary.messageShowLoad = false;
        __message.error(componentInstanceSenary.$t("loginPage.serverError"), 3);
      });
    } else __message.error(componentInstanceSenary.$t("SystemParams.Mqtt.TopicError"), 3);
  }
  function GetSystemModbus() {
    var componentInstanceSeptenary = __state,
      debugEnableRecordSecondary: Record<string, Value> = {
        DebugEnable: __state.DebugEnable
      };
    __state.messageShowLoad = true;
    systemApi.getSystemModbusData(debugEnableRecordSecondary).then(function (responseQuinary?: Value) {
      componentInstanceSeptenary.messageShowLoad = false;
      componentInstanceSeptenary.modbus.port = responseQuinary.data.result.modbusServerPort;
    }).catch(function (dataValue?: Value) {
      componentInstanceSeptenary.messageShowLoad = false;
      __message.error(componentInstanceSeptenary.$t("loginPage.serverError"), 3);
    });
  }
  function SaveSystemModbus() {
    var componentInstanceOctonary = __state,
      modbusServerPortRecord: Record<string, Value> = {
        ModbusServerPort: parseInt(componentInstanceOctonary.modbus.port)
      };
    __state.messageShowLoad = true;
    systemApi.saveSystemModbusData(modbusServerPortRecord).then(function (responseSenary?: Value) {
      componentInstanceOctonary.messageShowLoad = false;
      responseSenary.data.code == 0 ? __message.success(componentInstanceOctonary.$t("NetWork.SystemNetwork.SaveSuccess"), 3) : __message.error(componentInstanceOctonary.$t("NetWork.SystemNetwork.SaveFailed"), 3);
    }).catch(function (optionValue?: Value) {
      componentInstanceOctonary.messageShowLoad = false;
      __message.error(componentInstanceOctonary.$t("loginPage.serverError"), 3);
    });
  }
  function GetSystemIec104() {
    var componentInstanceNonary = __state,
      debugEnableRecordTertiary: Record<string, Value> = {
        DebugEnable: __state.DebugEnable
      };
    __state.messageShowLoad = true;
    systemApi.getSystemModbusData(debugEnableRecordTertiary).then(function (responseSeptenary?: Value) {
      componentInstanceNonary.messageShowLoad = false;
      componentInstanceNonary.IECCallTime = responseSeptenary.data.result.iec104calldelaytime;
    }).catch(function (inputValue?: Value) {
      componentInstanceNonary.messageShowLoad = false;
      __message.error(componentInstanceNonary.$t("loginPage.serverError"), 3);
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
    var componentInstanceDenary = __state,
      modbusServerPortRecordSecondary: Record<string, Value> = {
        ModbusServerPort: parseInt(componentInstanceDenary.modbus.port),
        iec104calldelaytime: parseInt(componentInstanceDenary.IECCallTime)
      };
    __state.messageShowLoad = true;
    systemApi.saveSystemModbusData(modbusServerPortRecordSecondary).then(function (responseOctonary?: Value) {
      componentInstanceDenary.messageShowLoad = false;
      responseOctonary.data.code == 0 ? __message.success(componentInstanceDenary.$t("NetWork.SystemNetwork.SaveSuccess"), 3) : __message.error(componentInstanceDenary.$t("NetWork.SystemNetwork.SaveFailed"), 3);
    }).catch(function (cellValue?: Value) {
      componentInstanceDenary.messageShowLoad = false;
      __message.error(componentInstanceDenary.$t("loginPage.serverError"), 3);
    });
  }
  function GetSystemOpcua() {
    var componentInstanceAuxiliary = __state;
    __state.messageShowLoad = true;
    systemApi.opcuaServerConfig().then(function (responseNonary?: Value) {
      componentInstanceAuxiliary.messageShowLoad = false;
      componentInstanceAuxiliary.opcua.publish_enable = responseNonary.data.result.opcua_publish_enable;
      componentInstanceAuxiliary.opcua.require_external_cert = responseNonary.data.result.opcua_publish_require_external_cert;
      componentInstanceAuxiliary.opcua.allow_anonymous = responseNonary.data.result.opcua_publish_allow_anonymous;
      componentInstanceAuxiliary.opcua.allow_username = responseNonary.data.result.opcua_publish_allow_username;
      componentInstanceAuxiliary.opcua.security_policy_none = responseNonary.data.result.opcua_publish_security_policy_none;
      componentInstanceAuxiliary.opcua.security_policies = responseNonary.data.result.opcua_publish_security_policies ? responseNonary.data.result.opcua_publish_security_policies.split(",") : [];
      componentInstanceAuxiliary.opcua.message_security_modes = responseNonary.data.result.opcua_publish_message_security_modes ? responseNonary.data.result.opcua_publish_message_security_modes.split(",") : [];
      componentInstanceAuxiliary.opcua.insecure_skip_verify = responseNonary.data.result.opcua_publish_insecure_skip_verify;
      componentInstanceAuxiliary.opcua.server_diagnostics = responseNonary.data.result.opcua_publish_server_diagnostics;
      componentInstanceAuxiliary.opcua.server_name = responseNonary.data.result.opcua_publish_server_name;
      componentInstanceAuxiliary.opcua.product_URI = responseNonary.data.result.opcua_publish_product_URI;
      componentInstanceAuxiliary.opcua.product_name = responseNonary.data.result.opcua_publish_product_name;
      componentInstanceAuxiliary.opcua.manufacturer_name = responseNonary.data.result.opcua_publish_manufacturer_name;
      componentInstanceAuxiliary.opcua.host = responseNonary.data.result.opcua_publish_host;
      componentInstanceAuxiliary.opcua.port = responseNonary.data.result.opcua_publish_port;
      componentInstanceAuxiliary.opcua.cert = responseNonary.data.result.opcua_publish_cert;
      componentInstanceAuxiliary.opcua.key = responseNonary.data.result.opcua_publish_key;
      componentInstanceAuxiliary.opcua.username = responseNonary.data.result.opcua_publish_username;
      componentInstanceAuxiliary.opcua.password = responseNonary.data.result.opcua_publish_password;
    }).catch(function (rowValue?: Value) {
      componentInstanceAuxiliary.messageShowLoad = false;
      __message.error(componentInstanceAuxiliary.$t("loginPage.serverError"), 3);
    });
  }
  function SaveSystemOpcua() {
    var componentInstanceAlternate = __state,
      opcua_publish_enableRecord: Record<string, Value> = {
        opcua_publish_enable: componentInstanceAlternate.opcua.publish_enable,
        opcua_publish_require_external_cert: componentInstanceAlternate.opcua.require_external_cert,
        opcua_publish_allow_anonymous: componentInstanceAlternate.opcua.allow_anonymous,
        opcua_publish_allow_username: componentInstanceAlternate.opcua.allow_username,
        opcua_publish_security_policy_none: componentInstanceAlternate.opcua.security_policy_none,
        opcua_publish_security_policies: Array.isArray(componentInstanceAlternate.opcua.security_policies) ? componentInstanceAlternate.opcua.security_policies.join(",") : componentInstanceAlternate.opcua.security_policies,
        opcua_publish_message_security_modes: Array.isArray(componentInstanceAlternate.opcua.message_security_modes) ? componentInstanceAlternate.opcua.message_security_modes.join(",") : componentInstanceAlternate.opcua.message_security_modes,
        opcua_publish_insecure_skip_verify: componentInstanceAlternate.opcua.insecure_skip_verify,
        opcua_publish_server_diagnostics: componentInstanceAlternate.opcua.server_diagnostics,
        opcua_publish_server_name: componentInstanceAlternate.opcua.server_name,
        opcua_publish_product_URI: componentInstanceAlternate.opcua.product_URI,
        opcua_publish_product_name: componentInstanceAlternate.opcua.product_name,
        opcua_publish_manufacturer_name: componentInstanceAlternate.opcua.manufacturer_name,
        opcua_publish_host: componentInstanceAlternate.opcua.host,
        opcua_publish_port: componentInstanceAlternate.opcua.port,
        opcua_publish_cert: componentInstanceAlternate.opcua.cert,
        opcua_publish_key: componentInstanceAlternate.opcua.key,
        opcua_publish_username: componentInstanceAlternate.opcua.username,
        opcua_publish_password: componentInstanceAlternate.opcua.password
      };
    __state.messageShowLoad = true;
    systemApi.opcuaServerConfigSet(opcua_publish_enableRecord).then(function (responseDenary?: Value) {
      componentInstanceAlternate.messageShowLoad = false;
      responseDenary.data.code == 0 ? __message.success(componentInstanceAlternate.$t("NetWork.SystemNetwork.SaveSuccess"), 3) : __message.error(componentInstanceAlternate.$t("NetWork.SystemNetwork.SaveFailed"), 3);
    }).catch(function (payloadValue?: Value) {
      componentInstanceAlternate.messageShowLoad = false;
      __message.error(componentInstanceAlternate.$t("loginPage.serverError"), 3);
    });
  }
  function GetSystemGB28181() {
    var componentInstanceBackup = __state;
    __state.messageShowLoad = true;
    systemApi.getGb28181Data().then(function (responseAuxiliary?: Value) {
      if (componentInstanceBackup.messageShowLoad = false, responseAuxiliary.data.code == 0 && responseAuxiliary.data.result) {
        var resultValue = responseAuxiliary.data.result;
        componentInstanceBackup.gb28181.enable = true === resultValue.enable;
        componentInstanceBackup.gb28181.localSipPort = resultValue.localSipPort;
        componentInstanceBackup.gb28181.serverID = resultValue.serverID;
        componentInstanceBackup.gb28181.realm = resultValue.realm;
        componentInstanceBackup.gb28181.serverAddr = resultValue.serverAddr;
        componentInstanceBackup.gb28181.userName = resultValue.userName;
        componentInstanceBackup.gb28181.password = resultValue.password;
        componentInstanceBackup.gb28181.regExpire = resultValue.regExpire;
        componentInstanceBackup.gb28181.keepaliveInterval = resultValue.keepaliveInterval;
        componentInstanceBackup.gb28181.maxKeepaliveRetry = resultValue.maxKeepaliveRetry;
        componentInstanceBackup.gb28181.transport = resultValue.transport;
        componentInstanceBackup.gb28181.name = resultValue.name;
        componentInstanceBackup.gb28181.manufacturer = resultValue.manufacturer;
        componentInstanceBackup.gb28181.model = resultValue.model;
        componentInstanceBackup.gb28181.gbId = resultValue.gbId;
        componentInstanceBackup.gb28181.codePrefix = resultValue.codePrefix;
        componentInstanceBackup.gb28181.publicIp = resultValue.publicIp || "";
        componentInstanceBackup.gb28181.rtpPayloadType = resultValue.rtpPayloadType || 96;
        componentInstanceBackup.gb28181.owner = resultValue.owner || "";
        componentInstanceBackup.gb28181.civilCode = resultValue.civilCode || "";
        componentInstanceBackup.gb28181.address = resultValue.address || "";
      }
    }).catch(function (fieldValueTertiary?: Value) {
      componentInstanceBackup.messageShowLoad = false;
      __message.error(componentInstanceBackup.$t("loginPage.serverError"), 3);
    });
  }
  function SaveSystemGB28181() {
    var componentInstanceCached = __state,
      enableRecordSecondary: Record<string, Value> = {
        enable: componentInstanceCached.gb28181.enable,
        localSipPort: parseInt(componentInstanceCached.gb28181.localSipPort),
        serverID: componentInstanceCached.gb28181.serverID,
        realm: componentInstanceCached.gb28181.realm,
        serverAddr: componentInstanceCached.gb28181.serverAddr,
        userName: componentInstanceCached.gb28181.userName,
        password: componentInstanceCached.gb28181.password,
        regExpire: parseInt(componentInstanceCached.gb28181.regExpire),
        keepaliveInterval: parseInt(componentInstanceCached.gb28181.keepaliveInterval),
        maxKeepaliveRetry: parseInt(componentInstanceCached.gb28181.maxKeepaliveRetry),
        transport: componentInstanceCached.gb28181.transport,
        name: componentInstanceCached.gb28181.name,
        manufacturer: componentInstanceCached.gb28181.manufacturer,
        model: componentInstanceCached.gb28181.model,
        gbId: componentInstanceCached.gb28181.gbId,
        codePrefix: componentInstanceCached.gb28181.codePrefix,
        publicIp: componentInstanceCached.gb28181.publicIp,
        rtpPayloadType: parseInt(componentInstanceCached.gb28181.rtpPayloadType),
        owner: componentInstanceCached.gb28181.owner,
        civilCode: componentInstanceCached.gb28181.civilCode,
        address: componentInstanceCached.gb28181.address
      };
    __state.messageShowLoad = true;
    systemApi.saveGb28181Data(enableRecordSecondary).then(function (responseAlternate?: Value) {
      if (componentInstanceCached.messageShowLoad = false, responseAlternate.data.code == 0) __message.success(componentInstanceCached.$t("NetWork.SystemNetwork.SaveSuccess"), 3);else {
        var selectedValue = responseAlternate.data && responseAlternate.data.result ? responseAlternate.data.result : "";
        __message.error(selectedValue || componentInstanceCached.$t("NetWork.SystemNetwork.SaveFailed"), 5);
      }
    }).catch(function (fieldValueQuaternary?: Value) {
      componentInstanceCached.messageShowLoad = false;
      __message.error(componentInstanceCached.$t("loginPage.serverError"), 3);
    });
  }
  function SaveSysTime() {
    var componentInstanceCandidate = __state,
      timeZoneRecord: Record<string, Value> = {
        TimeZone: componentInstanceCandidate.time.timeZone,
        CheckType: componentInstanceCandidate.time.timeCheckType ? 1 : 0,
        NTPServer: componentInstanceCandidate.time.timeNTPServer,
        NTPPort: parseInt(componentInstanceCandidate.time.timeNTPPort),
        NTPCheckTime: parseInt(componentInstanceCandidate.time.timeNTPCheckTime),
        SetTime: componentInstanceCandidate.time.setDeviceTime
      };
    __state.messageShowLoad = true;
    systemApi.saveSystemTimeConfig(timeZoneRecord).then(function (responseBackup?: Value) {
      componentInstanceCandidate.messageShowLoad = false;
      responseBackup.data.code == 0 ? (componentInstanceCandidate.$store.state.setting.siteTimeZone = componentInstanceCandidate.time.timeZone, dateUtils.formatDateTimeLocalized(componentInstanceCandidate.time.timeZone), __message.success(componentInstanceCandidate.$t("NetWork.SystemNetwork.SaveSuccess"), 3)) : __message.error(componentInstanceCandidate.$t("NetWork.SystemNetwork.SaveFailed"), 3);
    }).catch(function (fieldValueQuinary?: Value) {
      componentInstanceCandidate.messageShowLoad = false;
      __message.error(componentInstanceCandidate.$t("loginPage.serverError"), 3);
    });
  }
  function TestNtpServer() {
    var componentInstanceCaptured = __state,
      nTPServerRecord: Record<string, Value> = {
        NTPServer: componentInstanceCaptured.time.timeNTPServer,
        NTPPort: parseInt(componentInstanceCaptured.time.timeNTPPort)
      };
    __state.messageShowLoad = true;
    systemApi.testNtpServer(nTPServerRecord).then(function (responseCached?: Value) {
      componentInstanceCaptured.messageShowLoad = false;
      responseCached.data.code == 0 ? __message.success(componentInstanceCaptured.$t("SystemParams.SystemTime.TestNtpSuccess"), 3) : __message.error(componentInstanceCaptured.$t("SystemParams.SystemTime.TestNtpError"), 3);
    }).catch(function (fieldValueSenary?: Value) {
      componentInstanceCaptured.messageShowLoad = false;
      __message.error(componentInstanceCaptured.$t("SystemParams.SystemTime.TestNtpError"), 3);
    });
  }
  function RebootSystemFunc() {
    var componentInstanceCombined = __state;
    componentInstanceCombined.messageShowLoad = true;
    systemApi.rebootIsmSystem().then(function (responseCandidate?: Value) {
      responseCandidate.data.code == 0 || -5 == responseCandidate.data.code ? __message.success(componentInstanceCombined.$t("NetWork.SystemNetwork.RebootSuccess")) : __message.error(componentInstanceCombined.$t("NetWork.SystemNetwork.RebootFailed"));
    }).catch(function (fieldValueSeptenary?: Value) {
      componentInstanceCombined.messageShowLoad = false;
      __message.success(componentInstanceCombined.$t("NetWork.SystemNetwork.RebootSuccess"));
    }).finally(function () {
      componentInstanceCombined.messageShowLoad = false;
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
  const __refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = __refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && __refsList[key]) {__refsList[key].value = value;return true;}return false;} });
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
    server_name: "ismopcua",
    product_URI: "https://www.ismctl.com",
    product_name: "ISM OPC UA Publisher2034",
    manufacturer_name: "ISM",
    host: "127.0.0.1",
    port: "4841",
    cert: "conf/192.168.199.120.crt",
    key: "conf/192.168.199.120.key",
    username: "ismopcua",
    password: "ism123456"
  };
  wrapperCol.value = {
    span: 10
  };
  __onBeforeUnmount(function () {
    __state.gbStatusTimer && (clearInterval(__state.gbStatusTimer), __state.gbStatusTimer = null);
  });
  (() => {
    var componentInstance = __state;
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

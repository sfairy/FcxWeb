// @ts-nocheck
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
import * as dateTime from "@/utils/modules/DateTime";
import moment from "moment";
import type { DynamicValue } from "@/types/dynamic";

export function useSystemSystemParamsLogic(__emitDecl?: DynamicValue) {
  function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
  const computedValue: DynamicValue = moment;
  const __route = __useRoute();
  const __router = __useRouter();
  const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
  const __vuex = __createPiniaCompat();
  const __form_ref_form = __ref(null);
  const form = __createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, DynamicValue>;
  const __data_moment = __ref(undefined);
  const jump = __ref(undefined);
  const time = __ref(undefined);
  const labelCol = __ref(undefined);
  const tabKey = __ref(undefined);
  const HTTPPort = __ref(undefined);
  const HTTPS_Port = __ref(undefined);
  const HTTPSEnable = __ref(undefined);
  const DebugEnable = __ref(undefined);
  const HttpsKey = __ref(undefined);
  const HttpsCert = __ref(undefined);
  const WSPort = __ref(undefined);
  const messageShowLoad = __ref(undefined);
  const IECCallTime = __ref(undefined);
  const mqtt = __ref(undefined);
  const modbus = __ref(undefined);
  const gb28181 = __ref(undefined);
  const gbStatusList = __ref(undefined);
  const gbStatusColumns = __ref(undefined);
  const gbStatusTimer = __ref(undefined);
  const opcua = __ref(undefined);
  const wrapperCol = __ref(undefined);
  function loadGB28181Status() {
    var componentInstanceSecondary = sfcVm;
    systemApi.getGb28181Status().then(function (codeValue?: DynamicValue) {
      codeValue && codeValue.code === 0 && Array.isArray(codeValue.result) && (componentInstanceSecondary.gbStatusList = codeValue.result);
    }).catch(function () {});
  }
  function SyncLocal() {
    sfcVm.time.setDeviceTime = dateTime.formatDateTime(Date.now(), "YYYY-MM-DD HH:mm:ss");
  }
  function callback(fieldValueSecondary) {
    fieldValueSecondary == 1 || fieldValueSecondary == 0 ? sfcVm.GetSystemWeb() : fieldValueSecondary == 2 ? sfcVm.GetSystemMqtt() : fieldValueSecondary == 3 ? sfcVm.GetSystemModbus() : fieldValueSecondary == 4 ? sfcVm.GetSystemIec104() : fieldValueSecondary == 6 ? sfcVm.GetSystemOpcua() : fieldValueSecondary == 7 && sfcVm.GetSystemGB28181();
  }
  function GetSystemWeb() {
    var componentInstanceTertiary = sfcVm,
      debugEnableRecord: Record<string, DynamicValue> = {
        DebugEnable: sfcVm.DebugEnable
      };
    sfcVm.messageShowLoad = true;
    systemApi.getSystemWebData(debugEnableRecord).then(function (response?: DynamicValue) {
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
    }).catch(function (itemValue?: DynamicValue) {
      componentInstanceTertiary.messageShowLoad = false;
      __message.error(componentInstanceTertiary.$t("loginPage.serverError"), 3);
    });
  }
  function GetSystemMqtt() {
    var componentInstanceQuaternary = sfcVm;
    sfcVm.messageShowLoad = true;
    systemApi.getSystemMqttData().then(function (responseSecondary?: DynamicValue) {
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
    }).catch(function (currentValue?: DynamicValue) {
      componentInstanceQuaternary.messageShowLoad = false;
      __message.error(componentInstanceQuaternary.$t("loginPage.serverError"), 3);
    });
  }
  function SaveSystemWeb() {
    var componentInstanceQuinary = sfcVm,
      hTTPPortRecord: Record<string, DynamicValue> = {
        HTTPPort: parseInt(componentInstanceQuinary.HTTPPort),
        WSPort: parseInt(componentInstanceQuinary.WSPort),
        HTTPsPort: parseInt(componentInstanceQuinary.HTTPS_Port),
        HTTPSEnable: componentInstanceQuinary.HTTPSEnable,
        HttpsKey: componentInstanceQuinary.HttpsKey,
        HttpsCert: componentInstanceQuinary.HttpsCert
      };
    sfcVm.messageShowLoad = true;
    systemApi.saveSystemWebData(hTTPPortRecord).then(function (responseTertiary?: DynamicValue) {
      componentInstanceQuinary.messageShowLoad = false;
      responseTertiary.data.code == 0 ? __message.success(componentInstanceQuinary.$t("NetWork.SystemNetwork.SaveSuccess"), 3) : __message.error(componentInstanceQuinary.$t("NetWork.SystemNetwork.SaveFailed"), 3);
    }).catch(function (fieldValue?: DynamicValue) {
      componentInstanceQuinary.messageShowLoad = false;
      __message.error(componentInstanceQuinary.$t("loginPage.serverError"), 3);
    });
  }
  function SaveSystemMqtt() {
    var componentInstanceSenary = sfcVm;
    if (-1 != componentInstanceSenary.mqtt.SubscribeTopic.indexOf("${ClientID}") && -1 != componentInstanceSenary.mqtt.PublishTopic.indexOf("${ClientID}")) {
      var isEnableRecord: Record<string, DynamicValue> = {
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
      sfcVm.messageShowLoad = true;
      systemApi.saveSystemMqttData(isEnableRecord).then(function (responseQuaternary?: DynamicValue) {
        componentInstanceSenary.messageShowLoad = false;
        responseQuaternary.data.code == 0 ? __message.success(componentInstanceSenary.$t("NetWork.SystemNetwork.SaveSuccess"), 3) : __message.error(componentInstanceSenary.$t("NetWork.SystemNetwork.SaveFailed"), 3);
      }).catch(function (entryValue?: DynamicValue) {
        componentInstanceSenary.messageShowLoad = false;
        __message.error(componentInstanceSenary.$t("loginPage.serverError"), 3);
      });
    } else __message.error(componentInstanceSenary.$t("SystemParams.Mqtt.TopicError"), 3);
  }
  function GetSystemModbus() {
    var componentInstanceSeptenary = sfcVm,
      debugEnableRecordSecondary: Record<string, DynamicValue> = {
        DebugEnable: sfcVm.DebugEnable
      };
    sfcVm.messageShowLoad = true;
    systemApi.getSystemModbusData(debugEnableRecordSecondary).then(function (responseQuinary?: DynamicValue) {
      componentInstanceSeptenary.messageShowLoad = false;
      componentInstanceSeptenary.modbus.port = responseQuinary.data.result.modbusServerPort;
    }).catch(function (dataValue?: DynamicValue) {
      componentInstanceSeptenary.messageShowLoad = false;
      __message.error(componentInstanceSeptenary.$t("loginPage.serverError"), 3);
    });
  }
  function SaveSystemModbus() {
    var componentInstanceOctonary = sfcVm,
      modbusServerPortRecord: Record<string, DynamicValue> = {
        ModbusServerPort: parseInt(componentInstanceOctonary.modbus.port)
      };
    sfcVm.messageShowLoad = true;
    systemApi.saveSystemModbusData(modbusServerPortRecord).then(function (responseSenary?: DynamicValue) {
      componentInstanceOctonary.messageShowLoad = false;
      responseSenary.data.code == 0 ? __message.success(componentInstanceOctonary.$t("NetWork.SystemNetwork.SaveSuccess"), 3) : __message.error(componentInstanceOctonary.$t("NetWork.SystemNetwork.SaveFailed"), 3);
    }).catch(function (optionValue?: DynamicValue) {
      componentInstanceOctonary.messageShowLoad = false;
      __message.error(componentInstanceOctonary.$t("loginPage.serverError"), 3);
    });
  }
  function GetSystemIec104() {
    var componentInstanceNonary = sfcVm,
      debugEnableRecordTertiary: Record<string, DynamicValue> = {
        DebugEnable: sfcVm.DebugEnable
      };
    sfcVm.messageShowLoad = true;
    systemApi.getSystemModbusData(debugEnableRecordTertiary).then(function (responseSeptenary?: DynamicValue) {
      componentInstanceNonary.messageShowLoad = false;
      componentInstanceNonary.IECCallTime = responseSeptenary.data.result.iec104calldelaytime;
    }).catch(function (inputValue?: DynamicValue) {
      componentInstanceNonary.messageShowLoad = false;
      __message.error(componentInstanceNonary.$t("loginPage.serverError"), 3);
    });
  }
  function saveJumpWindows() {
    var enableRecord: Record<string, DynamicValue> = {
      enable: sfcVm.jump.enable
    };
    localStorage.setItem("JumpWindow", JSON.stringify(enableRecord));
    __message.success(sfcVm.$t("AlarmTips.SaveSuccess"));
  }
  function SaveSystemIec104() {
    var componentInstanceDenary = sfcVm,
      modbusServerPortRecordSecondary: Record<string, DynamicValue> = {
        ModbusServerPort: parseInt(componentInstanceDenary.modbus.port),
        iec104calldelaytime: parseInt(componentInstanceDenary.IECCallTime)
      };
    sfcVm.messageShowLoad = true;
    systemApi.saveSystemModbusData(modbusServerPortRecordSecondary).then(function (responseOctonary?: DynamicValue) {
      componentInstanceDenary.messageShowLoad = false;
      responseOctonary.data.code == 0 ? __message.success(componentInstanceDenary.$t("NetWork.SystemNetwork.SaveSuccess"), 3) : __message.error(componentInstanceDenary.$t("NetWork.SystemNetwork.SaveFailed"), 3);
    }).catch(function (cellValue?: DynamicValue) {
      componentInstanceDenary.messageShowLoad = false;
      __message.error(componentInstanceDenary.$t("loginPage.serverError"), 3);
    });
  }
  function GetSystemOpcua() {
    var componentInstanceAuxiliary = sfcVm;
    sfcVm.messageShowLoad = true;
    systemApi.opcuaServerConfig().then(function (responseNonary?: DynamicValue) {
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
    }).catch(function (rowValue?: DynamicValue) {
      componentInstanceAuxiliary.messageShowLoad = false;
      __message.error(componentInstanceAuxiliary.$t("loginPage.serverError"), 3);
    });
  }
  function SaveSystemOpcua() {
    var componentInstanceAlternate = sfcVm,
      opcua_publish_enableRecord: Record<string, DynamicValue> = {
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
    sfcVm.messageShowLoad = true;
    systemApi.opcuaServerConfigSet(opcua_publish_enableRecord).then(function (responseDenary?: DynamicValue) {
      componentInstanceAlternate.messageShowLoad = false;
      responseDenary.data.code == 0 ? __message.success(componentInstanceAlternate.$t("NetWork.SystemNetwork.SaveSuccess"), 3) : __message.error(componentInstanceAlternate.$t("NetWork.SystemNetwork.SaveFailed"), 3);
    }).catch(function (payloadValue?: DynamicValue) {
      componentInstanceAlternate.messageShowLoad = false;
      __message.error(componentInstanceAlternate.$t("loginPage.serverError"), 3);
    });
  }
  function GetSystemGB28181() {
    var componentInstanceBackup = sfcVm;
    sfcVm.messageShowLoad = true;
    systemApi.getGb28181Data().then(function (responseAuxiliary?: DynamicValue) {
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
    }).catch(function (fieldValueTertiary?: DynamicValue) {
      componentInstanceBackup.messageShowLoad = false;
      __message.error(componentInstanceBackup.$t("loginPage.serverError"), 3);
    });
  }
  function SaveSystemGB28181() {
    var componentInstanceCached = sfcVm,
      enableRecordSecondary: Record<string, DynamicValue> = {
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
    sfcVm.messageShowLoad = true;
    systemApi.saveGb28181Data(enableRecordSecondary).then(function (responseAlternate?: DynamicValue) {
      if (componentInstanceCached.messageShowLoad = false, responseAlternate.data.code == 0) __message.success(componentInstanceCached.$t("NetWork.SystemNetwork.SaveSuccess"), 3);else {
        var selectedValue = responseAlternate.data && responseAlternate.data.result ? responseAlternate.data.result : "";
        __message.error(selectedValue || componentInstanceCached.$t("NetWork.SystemNetwork.SaveFailed"), 5);
      }
    }).catch(function (fieldValueQuaternary?: DynamicValue) {
      componentInstanceCached.messageShowLoad = false;
      __message.error(componentInstanceCached.$t("loginPage.serverError"), 3);
    });
  }
  function SaveSysTime() {
    var componentInstanceCandidate = sfcVm,
      timeZoneRecord: Record<string, DynamicValue> = {
        TimeZone: componentInstanceCandidate.time.timeZone,
        CheckType: componentInstanceCandidate.time.timeCheckType ? 1 : 0,
        NTPServer: componentInstanceCandidate.time.timeNTPServer,
        NTPPort: parseInt(componentInstanceCandidate.time.timeNTPPort),
        NTPCheckTime: parseInt(componentInstanceCandidate.time.timeNTPCheckTime),
        SetTime: componentInstanceCandidate.time.setDeviceTime
      };
    sfcVm.messageShowLoad = true;
    systemApi.saveSystemTimeConfig(timeZoneRecord).then(function (responseBackup?: DynamicValue) {
      componentInstanceCandidate.messageShowLoad = false;
      responseBackup.data.code == 0 ? (componentInstanceCandidate.$store.state.setting.siteTimeZone = componentInstanceCandidate.time.timeZone, dateTime.formatDateTimeLocalized(componentInstanceCandidate.time.timeZone), __message.success(componentInstanceCandidate.$t("NetWork.SystemNetwork.SaveSuccess"), 3)) : __message.error(componentInstanceCandidate.$t("NetWork.SystemNetwork.SaveFailed"), 3);
    }).catch(function (fieldValueQuinary?: DynamicValue) {
      componentInstanceCandidate.messageShowLoad = false;
      __message.error(componentInstanceCandidate.$t("loginPage.serverError"), 3);
    });
  }
  function TestNtpServer() {
    var componentInstanceCaptured = sfcVm,
      nTPServerRecord: Record<string, DynamicValue> = {
        NTPServer: componentInstanceCaptured.time.timeNTPServer,
        NTPPort: parseInt(componentInstanceCaptured.time.timeNTPPort)
      };
    sfcVm.messageShowLoad = true;
    systemApi.testNtpServer(nTPServerRecord).then(function (responseCached?: DynamicValue) {
      componentInstanceCaptured.messageShowLoad = false;
      responseCached.data.code == 0 ? __message.success(componentInstanceCaptured.$t("SystemParams.SystemTime.TestNtpSuccess"), 3) : __message.error(componentInstanceCaptured.$t("SystemParams.SystemTime.TestNtpError"), 3);
    }).catch(function (fieldValueSenary?: DynamicValue) {
      componentInstanceCaptured.messageShowLoad = false;
      __message.error(componentInstanceCaptured.$t("SystemParams.SystemTime.TestNtpError"), 3);
    });
  }
  function RebootSystemFunc() {
    var componentInstanceCombined = sfcVm;
    componentInstanceCombined.messageShowLoad = true;
    systemApi.rebootIsmSystem().then(function (responseCandidate?: DynamicValue) {
      responseCandidate.data.code == 0 || -5 == responseCandidate.data.code ? __message.success(componentInstanceCombined.$t("NetWork.SystemNetwork.RebootSuccess")) : __message.error(componentInstanceCombined.$t("NetWork.SystemNetwork.RebootFailed"));
    }).catch(function (fieldValueSeptenary?: DynamicValue) {
      componentInstanceCombined.messageShowLoad = false;
      __message.success(componentInstanceCombined.$t("NetWork.SystemNetwork.RebootSuccess"));
    }).finally(function () {
      componentInstanceCombined.messageShowLoad = false;
    });
  }
  const __state: Record<string, DynamicValue> = {
    get moment() {return __data_moment.value;},
    set moment(v: DynamicValue) {__data_moment.value = v;},
    get jump() {return jump.value;},
    set jump(v: DynamicValue) {jump.value = v;},
    get time() {return time.value;},
    set time(v: DynamicValue) {time.value = v;},
    get labelCol() {return labelCol.value;},
    set labelCol(v: DynamicValue) {labelCol.value = v;},
    get tabKey() {return tabKey.value;},
    set tabKey(v: DynamicValue) {tabKey.value = v;},
    get HTTPPort() {return HTTPPort.value;},
    set HTTPPort(v: DynamicValue) {HTTPPort.value = v;},
    get HTTPS_Port() {return HTTPS_Port.value;},
    set HTTPS_Port(v: DynamicValue) {HTTPS_Port.value = v;},
    get HTTPSEnable() {return HTTPSEnable.value;},
    set HTTPSEnable(v: DynamicValue) {HTTPSEnable.value = v;},
    get DebugEnable() {return DebugEnable.value;},
    set DebugEnable(v: DynamicValue) {DebugEnable.value = v;},
    get HttpsKey() {return HttpsKey.value;},
    set HttpsKey(v: DynamicValue) {HttpsKey.value = v;},
    get HttpsCert() {return HttpsCert.value;},
    set HttpsCert(v: DynamicValue) {HttpsCert.value = v;},
    get WSPort() {return WSPort.value;},
    set WSPort(v: DynamicValue) {WSPort.value = v;},
    get messageShowLoad() {return messageShowLoad.value;},
    set messageShowLoad(v: DynamicValue) {messageShowLoad.value = v;},
    get IECCallTime() {return IECCallTime.value;},
    set IECCallTime(v: DynamicValue) {IECCallTime.value = v;},
    get mqtt() {return mqtt.value;},
    set mqtt(v: DynamicValue) {mqtt.value = v;},
    get modbus() {return modbus.value;},
    set modbus(v: DynamicValue) {modbus.value = v;},
    get gb28181() {return gb28181.value;},
    set gb28181(v: DynamicValue) {gb28181.value = v;},
    get gbStatusList() {return gbStatusList.value;},
    set gbStatusList(v: DynamicValue) {gbStatusList.value = v;},
    get gbStatusColumns() {return gbStatusColumns.value;},
    set gbStatusColumns(v: DynamicValue) {gbStatusColumns.value = v;},
    get gbStatusTimer() {return gbStatusTimer.value;},
    set gbStatusTimer(v: DynamicValue) {gbStatusTimer.value = v;},
    get opcua() {return opcua.value;},
    set opcua(v: DynamicValue) {opcua.value = v;},
    get wrapperCol() {return wrapperCol.value;},
    set wrapperCol(v: DynamicValue) {wrapperCol.value = v;},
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
    title: sfcVm.$t("SystemParams.GB28181.StatusProject"),
    dataIndex: "projectUuid"
  }, {
    title: sfcVm.$t("SystemParams.GB28181.StatusGBID"),
    dataIndex: "gbId"
  }, {
    title: sfcVm.$t("SystemParams.GB28181.StatusRegistered"),
    dataIndex: "registered",
    scopedSlots: {
      customRender: "registered"
    },
    width: 100
  }, {
    title: sfcVm.$t("SystemParams.GB28181.StatusKeepalive"),
    dataIndex: "lastKeepalive"
  }, {
    title: sfcVm.$t("SystemParams.GB28181.StatusSessions"),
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
    sfcVm.gbStatusTimer && (clearInterval(sfcVm.gbStatusTimer), sfcVm.gbStatusTimer = null);
  });
  (() => {
    var componentInstance = sfcVm;
    sfcVm.GetSystemWeb();
    sfcVm.loadGB28181Status();
    sfcVm.gbStatusTimer = setInterval(function () {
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
    __state,
    __refsList,
    __refs,
    __i18nProxy,
    sfcVm,
  };
}

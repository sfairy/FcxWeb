/* eslint-disable */
// Extracted setup logic for frontend/src/views/ops/AlarmTipsSetting.vue
import { ref as __ref, computed as __computed, watch as __watch, provide as __provide, onMounted as __onMounted, onActivated as __onActivated, onBeforeUnmount as __onBeforeUnmount, onUnmounted as __onUnmounted, onUpdated as __onUpdated, onDeactivated as __onDeactivated, nextTick as __nextTick } from "vue";
import { useRoute as __useRoute, useRouter as __useRouter, onBeforeRouteLeave as __onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat as __createPiniaCompat } from "@/composables/usePiniaCompat";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { eventBus as __eventBus } from "@/utils/event-bus";
import { createLegacyForm as __createLegacyForm } from "@/composables/useForm";
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
import * as routes from "@/constants/Routes";
import * as request from "@/api/client";
import * as scriptApi from "@/api/services/ScriptApi";
import type { DynamicValue } from "@/types/dynamic";
type Value = ReturnType<typeof JSON.parse>;

export function useOpsAlarmTipsSettingLogic(__emitDecl?: Value) {
  function __getPath(obj: Value, pathValue: string): Value {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
  function resolveValue(fieldValueSecondary?: Value, _extraArg2?: Value, _extraArg3?: Value, _extraArg4?: Value, _extraArg5?: Value, _extraArg6?: Value, _extraArg7?: Value, _extraArg8?: Value) {
    return aResult.apply(__state, arguments as Value);
  }
  var aResult: Value = runTask(getTaskRuntime().mark(function resolveValueQuaternary(itemValue?: Value) {
    return getTaskRuntime().wrap(function (prevValue?: Value) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return prevValue.abrupt("return", request.request(routes.GETALARMNOTICEPAMAMS, request.httpMethods.POST, itemValue));
        case 1:
        case "end":
          return prevValue.stop();
      }
    }, resolveValueQuaternary);
  }));
  function resolveValueSecondary(currentValue?: Value, _extraArg2?: Value, _extraArg3?: Value, _extraArg4?: Value, _extraArg5?: Value, _extraArg6?: Value, _extraArg7?: Value, _extraArg8?: Value) {
    return aResultSecondary.apply(__state, arguments as Value);
  }
  var aResultSecondary: Value = runTask(getTaskRuntime().mark(function resolveValueQuinary(fieldValue?: Value) {
    return getTaskRuntime().wrap(function (iteratorState?: Value) {
      for (;;) switch (iteratorState.prev = iteratorState.next) {
        case 0:
          return iteratorState.abrupt("return", request.request(routes.UPDATEALARMNOTICEPAMAMS, request.httpMethods.POST, fieldValue));
        case 1:
        case "end":
          return iteratorState.stop();
      }
    }, resolveValueQuinary);
  }));
  function resolveValueTertiary(entryValue?: Value, _extraArg2?: Value, _extraArg3?: Value, _extraArg4?: Value, _extraArg5?: Value, _extraArg6?: Value, _extraArg7?: Value, _extraArg8?: Value) {
    return aResultTertiary.apply(__state, arguments as Value);
  }
  var aResultTertiary: Value = runTask(getTaskRuntime().mark(function resolveValueSenary(dataValue?: Value) {
    return getTaskRuntime().wrap(function (iteratorStateSecondary?: Value) {
      for (;;) switch (iteratorStateSecondary.prev = iteratorStateSecondary.next) {
        case 0:
          return iteratorStateSecondary.abrupt("return", request.request(routes.TESTESEND, request.httpMethods.POST, dataValue));
        case 1:
        case "end":
          return iteratorStateSecondary.stop();
      }
    }, resolveValueSenary);
  }));
  const __route = __useRoute();
  const __router = __useRouter();
  const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
  const __vuex = __createPiniaCompat();
  const __form_ref_SpeechFrom = __ref(null);
  const __form_ref_EmailForm = __ref(null);
  const __form_ref_PhoneForm = __ref(null);
  const __form_ref_form = __ref(null);
  const __form_ref_weChatForm = __ref(null);
  const __form_ref_AlarmWindowsFrom = __ref(null);
  const __form_ref_VoiceForm = __ref(null);
  const __form_ref_ScriptForm = __ref(null);
  const SpeechFrom = __createLegacyForm({ formRef: __form_ref_SpeechFrom }) as unknown as Record<string, Value>;
  const EmailForm = __createLegacyForm({ formRef: __form_ref_EmailForm }) as unknown as Record<string, Value>;
  const PhoneForm = __createLegacyForm({ formRef: __form_ref_PhoneForm }) as unknown as Record<string, Value>;
  const form = __createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, Value>;
  const weChatForm = __createLegacyForm({ formRef: __form_ref_weChatForm }) as unknown as Record<string, Value>;
  const AlarmWindowsFrom = __createLegacyForm({ formRef: __form_ref_AlarmWindowsFrom }) as unknown as Record<string, Value>;
  const VoiceForm = __createLegacyForm({ formRef: __form_ref_VoiceForm }) as unknown as Record<string, Value>;
  const ScriptForm = __createLegacyForm({ formRef: __form_ref_ScriptForm }) as unknown as Record<string, Value>;
  const labelCol = __ref<Value>(undefined);
  const WEBSpeechEnable = __ref<Value>(undefined);
  const AlarmWindowsEnable = __ref<Value>(undefined);
  const AlarmWindowsAutoClose = __ref<Value>(undefined);
  const WEBSpeechSpeed = __ref<Value>(undefined);
  const tabKey = __ref<Value>(undefined);
  const messageShowLoad = __ref<Value>(undefined);
  const EmailParams = __ref<Value>(undefined);
  const DingTalkList = __ref<Value>(undefined);
  const ScriptNoticeList = __ref<Value>(undefined);
  const ScriptSendOnAlarm = __ref<Value>(undefined);
  const ScriptSendOnClear = __ref<Value>(undefined);
  const scriptList = __ref<Value>(undefined);
  const showWindowsAlarmItems = __ref<Value>(undefined);
  const showAlarmItems = __ref<Value>(undefined);
  const showAlarmVoiceItems = __ref<Value>(undefined);
  const showScriptAlarmItems = __ref<Value>(undefined);
  const marks = __ref<Value>(undefined);
  const wrapperCol = __ref<Value>(undefined);
  function DelDingTalk(optionValue: Value) {
    __state.DingTalkList.splice(optionValue, 1);
  }
  function AddDingTalk() {
    !(__state.DingTalkList instanceof Array) && (__state.DingTalkList = []);
    __state.DingTalkList.push({
      IsEnable: true,
      Webhook: "",
      Secret: ""
    });
  }
  function GetScriptList() {
    var componentInstance = __state;
    __state.scriptList = [];
    scriptApi.getScriptList().then(function (response?: Value) {
      response.data.code == 200 && (componentInstance.scriptList = response.data.list || []);
    });
  }
  function GetAlarmNotice(inputValue: Value) {
    var componentInstanceSecondary = __state;
    componentInstanceSecondary.dataSource = [];
    var entityRecord: Record<string, Value> = {
      type: inputValue
    };
    __state.messageShowLoad = true;
    resolveValue(entityRecord).then(function (responseSecondary?: Value) {
      if (responseSecondary.data.code == 0) {
        var resultRecord: Value = {};
        try {
          resultRecord = JSON.parse(responseSecondary.data.list.AlarmNoticeParams);
          "Mail" == inputValue ? componentInstanceSecondary.EmailForm.setFieldsValue({
            MailEnable: resultRecord.IsEnable,
            MailServerIP: resultRecord.MailServerIP,
            MailServerPort: resultRecord.MailServerPort.toString(),
            MailSendUser: resultRecord.MailSendUser,
            MailSendPassword: resultRecord.MailSendPassword,
            MailSendAddress: resultRecord.MailSendAddress,
            MailTo: resultRecord.MailTo,
            TLS: resultRecord.TLS,
            MailSendUserName: resultRecord.MailSendUserName,
            MailSendSubject: resultRecord.MailSendSubject
          }) : "weChat" == inputValue ? componentInstanceSecondary.weChatForm.setFieldsValue({
            WeChatEnable: resultRecord.IsEnable,
            EnterpriseID: resultRecord.EnterpriseID,
            AgentId: resultRecord.AgentId.toString(),
            Secret: resultRecord.Secret
          }) : "dingTalk" == inputValue ? componentInstanceSecondary.DingTalkList = resultRecord : "Phone" == inputValue ? (componentInstanceSecondary.PhoneForm.setFieldsValue({
            PhoneNoticeEnable: resultRecord.IsEnable,
            SendPhoneNumbers: resultRecord.PhoneNumbers,
            EveryDayCount: resultRecord.EveryDayCount.toString(),
            AccessKeyId: resultRecord.AliYunSms.AccessKeyId,
            AccessKeySecret: resultRecord.AliYunSms.AccessKeySecret,
            SignName: resultRecord.AliYunSms.SignName,
            TemplateCode: resultRecord.AliYunSms.TemplateCode
          }), componentInstanceSecondary.showAlarmItems = resultRecord.SendAlarmLevel) : "IhiyiVoice" == inputValue ? (componentInstanceSecondary.VoiceForm.setFieldsValue({
            PhoneNoticeEnable: resultRecord.IsEnable,
            SendPhoneNumbers: resultRecord.PhoneNumbers,
            EveryDayCount: resultRecord.EveryDayCount.toString(),
            AccessKeyId: resultRecord.IhuyiVoice.AccessKeyId,
            AccessKeySecret: resultRecord.IhuyiVoice.AccessKeySecret,
            TemplateCode: resultRecord.IhuyiVoice.TemplateCode
          }), componentInstanceSecondary.showAlarmVoiceItems = resultRecord.SendAlarmLevel) : "Script" == inputValue && (componentInstanceSecondary.ScriptForm.setFieldsValue({
            ScriptNoticeEnable: resultRecord.IsEnable
          }), componentInstanceSecondary.ScriptNoticeList = resultRecord.ScriptList || [], componentInstanceSecondary.showScriptAlarmItems = resultRecord.SendAlarmLevel || [], componentInstanceSecondary.ScriptSendOnAlarm = false !== resultRecord.SendOnAlarm, componentInstanceSecondary.ScriptSendOnClear = true === resultRecord.SendOnClear);
        } catch (localValue: Value) {}
      }
      componentInstanceSecondary.messageShowLoad = false;
    }).catch(function (resultValue?: Value) {
      componentInstanceSecondary.messageShowLoad = false;
      __message.error(componentInstanceSecondary.$t("loginPage.serverError"), 3);
    });
  }
  function UpdateAlarmNotice(selectedValue: Value) {
    var componentInstanceTertiary = __state,
      componentInstanceQuaternary = __state,
      handleAction = function (cellValue?: Value) {
        var requestRecord: Record<string, Value> = {
          type: selectedValue,
          params: JSON.stringify(cellValue)
        };
        componentInstanceQuaternary.messageShowLoad = true;
        resolveValueSecondary(requestRecord).then(function (responseTertiary?: Value) {
          responseTertiary.data.code == 0 ? __message.success(componentInstanceQuaternary.$t("AlarmTips.SaveSuccess")) : __message.error(componentInstanceQuaternary.$t("AlarmTips.SaveFailed"));
          componentInstanceQuaternary.messageShowLoad = false;
        }).catch(function (rowValue?: Value) {
          componentInstanceQuaternary.messageShowLoad = false;
          __message.error(componentInstanceQuaternary.$t("loginPage.serverError"), 3);
        });
      };
    if ("Mail" == selectedValue) {
      var handleActionSecondary = function () {
        return {
          IsEnable: componentInstanceTertiary.EmailForm.getFieldValue("MailEnable"),
          MailServerIP: componentInstanceTertiary.EmailForm.getFieldValue("MailServerIP") || "",
          MailServerPort: parseInt(componentInstanceTertiary.EmailForm.getFieldValue("MailServerPort")) ? parseInt(componentInstanceTertiary.EmailForm.getFieldValue("MailServerPort")) : 25,
          MailSendUser: componentInstanceTertiary.EmailForm.getFieldValue("MailSendUser") || "",
          MailSendPassword: componentInstanceTertiary.EmailForm.getFieldValue("MailSendPassword") || "",
          MailSendAddress: componentInstanceTertiary.EmailForm.getFieldValue("MailSendAddress") || "",
          MailTo: componentInstanceTertiary.EmailForm.getFieldValue("MailTo") || "",
          TLS: componentInstanceTertiary.EmailForm.getFieldValue("TLS"),
          MailSendUserName: componentInstanceTertiary.EmailForm.getFieldValue("MailSendUserName") || "",
          MailSendSubject: componentInstanceTertiary.EmailForm.getFieldValue("MailSendSubject") || ""
        };
      };
      return __state.EmailForm.getFieldValue("MailEnable") ? void __state.EmailForm.validateFields(function (payloadValue?: Value) {
        payloadValue || handleAction(handleActionSecondary());
      }) : void handleAction(handleActionSecondary());
    }
    if ("weChat" == selectedValue) {
      var handleActionTertiary = function () {
        return {
          IsEnable: componentInstanceTertiary.weChatForm.getFieldValue("WeChatEnable"),
          EnterpriseID: componentInstanceTertiary.weChatForm.getFieldValue("EnterpriseID") || "",
          AgentId: parseInt(componentInstanceTertiary.weChatForm.getFieldValue("AgentId")) ? parseInt(componentInstanceTertiary.weChatForm.getFieldValue("AgentId")) : 0,
          Secret: componentInstanceTertiary.weChatForm.getFieldValue("Secret") || ""
        };
      };
      return __state.weChatForm.getFieldValue("WeChatEnable") ? void __state.weChatForm.validateFields(function (fieldValueTertiary?: Value) {
        fieldValueTertiary || handleAction(handleActionTertiary());
      }) : void handleAction(handleActionTertiary());
    }
    if ("Phone" == selectedValue) {
      var handleActionQuaternary = function () {
        return {
          IsEnable: componentInstanceTertiary.PhoneForm.getFieldValue("PhoneNoticeEnable"),
          SmsType: parseInt(componentInstanceTertiary.PhoneForm.getFieldValue("SmsType")) ? parseInt(componentInstanceTertiary.PhoneForm.getFieldValue("SmsType")) : 1,
          AliYunSms: {
            AccessKeyId: componentInstanceTertiary.PhoneForm.getFieldValue("AccessKeyId") || "",
            AccessKeySecret: componentInstanceTertiary.PhoneForm.getFieldValue("AccessKeySecret") || "",
            SignName: componentInstanceTertiary.PhoneForm.getFieldValue("SignName") || "",
            TemplateCode: componentInstanceTertiary.PhoneForm.getFieldValue("TemplateCode") || ""
          },
          SendAlarmLevel: componentInstanceTertiary.showAlarmItems,
          PhoneNumbers: componentInstanceTertiary.PhoneForm.getFieldValue("SendPhoneNumbers") || "",
          EveryDayCount: parseInt(componentInstanceTertiary.PhoneForm.getFieldValue("EveryDayCount")) ? parseInt(componentInstanceTertiary.PhoneForm.getFieldValue("EveryDayCount")) : 10
        };
      };
      return __state.PhoneForm.getFieldValue("PhoneNoticeEnable") ? void __state.PhoneForm.validateFields(function (fieldValueQuaternary?: Value) {
        fieldValueQuaternary || handleAction(handleActionQuaternary());
      }) : void handleAction(handleActionQuaternary());
    }
    if ("dingTalk" != selectedValue) {
      if ("IhiyiVoice" == selectedValue) {
        var handleActionQuinary = function () {
          return {
            IsEnable: componentInstanceTertiary.VoiceForm.getFieldValue("PhoneNoticeEnable"),
            VoiceType: parseInt(componentInstanceTertiary.VoiceForm.getFieldValue("SmsType")) ? parseInt(componentInstanceTertiary.VoiceForm.getFieldValue("SmsType")) : 1,
            IhuyiVoice: {
              AccessKeyId: componentInstanceTertiary.VoiceForm.getFieldValue("AccessKeyId") || "",
              AccessKeySecret: componentInstanceTertiary.VoiceForm.getFieldValue("AccessKeySecret") || "",
              TemplateCode: componentInstanceTertiary.VoiceForm.getFieldValue("TemplateCode") || ""
            },
            SendAlarmLevel: componentInstanceTertiary.showAlarmVoiceItems,
            PhoneNumbers: componentInstanceTertiary.VoiceForm.getFieldValue("SendPhoneNumbers") || "",
            EveryDayCount: parseInt(componentInstanceTertiary.VoiceForm.getFieldValue("EveryDayCount")) ? parseInt(componentInstanceTertiary.VoiceForm.getFieldValue("EveryDayCount")) : 10
          };
        };
        return __state.VoiceForm.getFieldValue("PhoneNoticeEnable") ? void __state.VoiceForm.validateFields(function (fieldValueQuinary?: Value) {
          fieldValueQuinary || handleAction(handleActionQuinary());
        }) : void handleAction(handleActionQuinary());
      }
      "Script" != selectedValue || __state.ScriptForm.validateFields(function (fieldValueSenary?: Value) {
        fieldValueSenary || handleAction({
          IsEnable: componentInstanceTertiary.ScriptForm.getFieldValue("ScriptNoticeEnable"),
          ScriptList: componentInstanceTertiary.ScriptNoticeList,
          SendAlarmLevel: componentInstanceTertiary.showScriptAlarmItems,
          SendOnAlarm: componentInstanceTertiary.ScriptSendOnAlarm,
          SendOnClear: componentInstanceTertiary.ScriptSendOnClear
        });
      });
    } else handleAction(__state.DingTalkList);
  }
  function TestEmail() {
    var componentInstanceQuinary = __state,
      componentInstanceSenary = __state;
    __state.EmailForm.validateFields(function (fieldValueSeptenary?: Value) {
      if (!fieldValueSeptenary) {
        var resultRecordSecondary: Value = {};
        resultRecordSecondary.IsEnable = componentInstanceQuinary.EmailForm.getFieldValue("MailEnable");
        resultRecordSecondary.MailServerIP = componentInstanceQuinary.EmailForm.getFieldValue("MailServerIP");
        resultRecordSecondary.MailServerPort = parseInt(componentInstanceQuinary.EmailForm.getFieldValue("MailServerPort"));
        resultRecordSecondary.MailSendUser = componentInstanceQuinary.EmailForm.getFieldValue("MailSendUser");
        resultRecordSecondary.MailSendPassword = componentInstanceQuinary.EmailForm.getFieldValue("MailSendPassword");
        resultRecordSecondary.MailSendAddress = componentInstanceQuinary.EmailForm.getFieldValue("MailSendAddress");
        resultRecordSecondary.MailTo = componentInstanceQuinary.EmailForm.getFieldValue("MailTo");
        resultRecordSecondary.TLS = componentInstanceQuinary.EmailForm.getFieldValue("TLS");
        resultRecordSecondary.MailSendUserName = componentInstanceQuinary.EmailForm.getFieldValue("MailSendUserName");
        resultRecordSecondary.MailSendSubject = componentInstanceQuinary.EmailForm.getFieldValue("MailSendSubject");
        var requestRecordSecondary: Record<string, Value> = {
          type: "Mail",
          params: JSON.stringify(resultRecordSecondary)
        };
        componentInstanceQuinary.messageShowLoad = true;
        resolveValueTertiary(requestRecordSecondary).then(function (responseQuaternary?: Value) {
          responseQuaternary.data.code == 0 ? __message.success(componentInstanceSenary.$t("AlarmTips.Email.SendSuccess")) : __message.error(componentInstanceSenary.$t("AlarmTips.Email.SendFailed"));
          componentInstanceSenary.messageShowLoad = false;
        }).catch(function (fieldValueOctonary?: Value) {
          componentInstanceSenary.messageShowLoad = false;
          __message.error(componentInstanceSenary.$t("loginPage.serverError"), 3);
        });
      }
    });
  }
  function TestWeChat() {
    var componentInstanceSeptenary = __state,
      componentInstanceOctonary = __state;
    __state.weChatForm.validateFields(function (fieldValueNonary?: Value) {
      if (!fieldValueNonary) {
        var resultRecordTertiary: Value = {};
        resultRecordTertiary.IsEnable = componentInstanceSeptenary.weChatForm.getFieldValue("WeChatEnable");
        resultRecordTertiary.EnterpriseID = componentInstanceSeptenary.weChatForm.getFieldValue("EnterpriseID");
        resultRecordTertiary.AgentId = parseInt(componentInstanceSeptenary.weChatForm.getFieldValue("AgentId"));
        resultRecordTertiary.Secret = componentInstanceSeptenary.weChatForm.getFieldValue("Secret");
        var requestRecordTertiary: Record<string, Value> = {
          type: "weChat",
          params: JSON.stringify(resultRecordTertiary)
        };
        componentInstanceSeptenary.messageShowLoad = true;
        resolveValueTertiary(requestRecordTertiary).then(function (responseQuinary?: Value) {
          responseQuinary.data.code == 0 ? __message.success(componentInstanceOctonary.$t("AlarmTips.Email.SendSuccess")) : -6 == responseQuinary.data.code ? __message.error(responseQuinary.data.msg) : __message.error(componentInstanceOctonary.$t("AlarmTips.Email.SendFailed"));
          componentInstanceOctonary.messageShowLoad = false;
        }).catch(function (fieldValueDenary?: Value) {
          componentInstanceOctonary.messageShowLoad = false;
          __message.error(componentInstanceOctonary.$t("loginPage.serverError"), 3);
        });
      }
    });
  }
  function TestSms() {
    var componentInstanceNonary = __state,
      componentInstanceDenary = __state;
    __state.PhoneForm.validateFields(function (fieldValueAuxiliary?: Value) {
      if (!fieldValueAuxiliary) {
        var resultRecordQuaternary: Value = {};
        resultRecordQuaternary.IsEnable = componentInstanceNonary.PhoneForm.getFieldValue("PhoneNoticeEnable");
        resultRecordQuaternary.SmsType = parseInt(componentInstanceNonary.PhoneForm.getFieldValue("SmsType"));
        resultRecordQuaternary.AliYunSms = {
          AccessKeyId: componentInstanceNonary.PhoneForm.getFieldValue("AccessKeyId"),
          AccessKeySecret: componentInstanceNonary.PhoneForm.getFieldValue("AccessKeySecret"),
          SignName: componentInstanceNonary.PhoneForm.getFieldValue("SignName"),
          TemplateCode: componentInstanceNonary.PhoneForm.getFieldValue("TemplateCode")
        };
        resultRecordQuaternary.SendAlarmLevel = componentInstanceNonary.showAlarmItems;
        resultRecordQuaternary.PhoneNumbers = componentInstanceNonary.PhoneForm.getFieldValue("SendPhoneNumbers");
        resultRecordQuaternary.EveryDayCount = parseInt(componentInstanceNonary.PhoneForm.getFieldValue("EveryDayCount"));
        var requestRecordQuaternary: Record<string, Value> = {
          type: "Phone",
          params: JSON.stringify(resultRecordQuaternary)
        };
        componentInstanceNonary.messageShowLoad = true;
        resolveValueTertiary(requestRecordQuaternary).then(function (responseSenary?: Value) {
          responseSenary.data.code == 0 ? __message.success(componentInstanceDenary.$t("AlarmTips.Email.SendSuccess")) : -3 == responseSenary.data.code ? __message.error(responseSenary.data.msg) : __message.error(componentInstanceDenary.$t("AlarmTips.Email.SendFailed"));
          componentInstanceDenary.messageShowLoad = false;
        }).catch(function (fieldValueAlternate?: Value) {
          componentInstanceDenary.messageShowLoad = false;
          __message.error(componentInstanceDenary.$t("loginPage.serverError"), 3);
        });
      }
    });
  }
  function TestDingTalk(fieldValueBackup: Value) {
    var componentInstanceAuxiliary = __state,
      requestRecordQuinary: Record<string, Value> = {
        type: "dingTalk",
        index: fieldValueBackup,
        params: JSON.stringify(__state.DingTalkList)
      };
    __state.messageShowLoad = true;
    resolveValueTertiary(requestRecordQuinary).then(function (responseSeptenary?: Value) {
      responseSeptenary.data.code == 0 ? __message.success(componentInstanceAuxiliary.$t("AlarmTips.Email.SendSuccess")) : -2 == responseSeptenary.data.code ? __message.error(responseSeptenary.data.msg) : -3 == responseSeptenary.data.code ? __message.error(componentInstanceAuxiliary.$t("AlarmTips.dingTalk.ParamError")) : __message.error(componentInstanceAuxiliary.$t("AlarmTips.Email.SendFailed"));
      componentInstanceAuxiliary.messageShowLoad = false;
    }).catch(function (fieldValueCached?: Value) {
      componentInstanceAuxiliary.messageShowLoad = false;
      __message.error(componentInstanceAuxiliary.$t("loginPage.serverError"), 3);
    });
  }
  function saveSpeech() {
    var enableRecord: Record<string, Value> = {
      enable: __state.WEBSpeechEnable,
      speed: __state.WEBSpeechSpeed
    };
    localStorage.setItem("Speech", JSON.stringify(enableRecord));
    __message.success(__state.$t("AlarmTips.SaveSuccess"));
  }
  function saveAlarmWindows() {
    var enableRecordSecondary: Record<string, Value> = {
      enable: __state.AlarmWindowsEnable,
      Level: __state.showWindowsAlarmItems,
      isClose: __state.AlarmWindowsAutoClose
    };
    localStorage.setItem("AlarmWindow", JSON.stringify(enableRecordSecondary));
    __message.success(__state.$t("AlarmTips.SaveSuccess"));
  }
  function callback(fieldValueCandidate: Value) {
    if (__state.tabKey = fieldValueCandidate, fieldValueCandidate == 1) {
      var cachedValueTertiary = localStorage.getItem("Speech");
      if ("null" == cachedValueTertiary || null == cachedValueTertiary || "" == cachedValueTertiary) {
        __state.WEBSpeechEnable = true;
        __state.WEBSpeechSpeed = 1;
      } else {
        var parsedDataSecondary = JSON.parse(cachedValueTertiary);
        __state.WEBSpeechEnable = parsedDataSecondary.enable;
        __state.WEBSpeechSpeed = parsedDataSecondary.speed;
      }
    } else fieldValueCandidate == 2 ? __state.GetAlarmNotice("Mail") : fieldValueCandidate == 3 ? __state.GetAlarmNotice("Phone") : fieldValueCandidate == 4 ? __state.GetAlarmNotice("dingTalk") : fieldValueCandidate == 5 ? __state.GetAlarmNotice("weChat") : fieldValueCandidate == 7 ? __state.GetAlarmNotice("IhiyiVoice") : fieldValueCandidate == 8 && (__state.GetScriptList(), __state.GetAlarmNotice("Script"));
  }
  function TestVoice() {
    var componentInstanceAlternate = __state,
      componentInstanceBackup = __state;
    __state.VoiceForm.validateFields(function (fieldValueCaptured?: Value) {
      if (!fieldValueCaptured) {
        var resultRecordQuinary: Value = {};
        resultRecordQuinary.IsEnable = componentInstanceAlternate.VoiceForm.getFieldValue("PhoneNoticeEnable");
        resultRecordQuinary.VoiceType = parseInt(componentInstanceAlternate.VoiceForm.getFieldValue("SmsType")) ? parseInt(componentInstanceAlternate.VoiceForm.getFieldValue("SmsType")) : 1;
        resultRecordQuinary.IhuyiVoice = {
          AccessKeyId: componentInstanceAlternate.VoiceForm.getFieldValue("AccessKeyId"),
          AccessKeySecret: componentInstanceAlternate.VoiceForm.getFieldValue("AccessKeySecret"),
          TemplateCode: componentInstanceAlternate.VoiceForm.getFieldValue("TemplateCode")
        };
        resultRecordQuinary.SendAlarmLevel = componentInstanceAlternate.showAlarmVoiceItems;
        resultRecordQuinary.PhoneNumbers = componentInstanceAlternate.VoiceForm.getFieldValue("SendPhoneNumbers");
        resultRecordQuinary.EveryDayCount = parseInt(componentInstanceAlternate.VoiceForm.getFieldValue("EveryDayCount")) ? parseInt(componentInstanceAlternate.VoiceForm.getFieldValue("EveryDayCount")) : 10;
        var requestRecordSenary: Record<string, Value> = {
          type: "IhiyiVoice",
          params: JSON.stringify(resultRecordQuinary)
        };
        componentInstanceAlternate.messageShowLoad = true;
        resolveValueTertiary(requestRecordSenary).then(function (responseOctonary?: Value) {
          responseOctonary.data.code == 0 ? __message.success(componentInstanceBackup.$t("AlarmTips.Email.SendSuccess")) : -3 == responseOctonary.data.code ? __message.error(responseOctonary.data.msg) : __message.error(componentInstanceBackup.$t("AlarmTips.Email.SendFailed"));
          componentInstanceBackup.messageShowLoad = false;
        }).catch(function (fieldValueCombined?: Value) {
          componentInstanceBackup.messageShowLoad = false;
          __message.error(componentInstanceBackup.$t("loginPage.serverError"), 3);
        });
      }
    });
  }
  const __state: Record<string, Value> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return __refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return __eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => __createLegacyForm() }; }, 
    get labelCol() {return labelCol.value;},
    set labelCol(v: Value) {labelCol.value = v;},
    get WEBSpeechEnable() {return WEBSpeechEnable.value;},
    set WEBSpeechEnable(v: Value) {WEBSpeechEnable.value = v;},
    get AlarmWindowsEnable() {return AlarmWindowsEnable.value;},
    set AlarmWindowsEnable(v: Value) {AlarmWindowsEnable.value = v;},
    get AlarmWindowsAutoClose() {return AlarmWindowsAutoClose.value;},
    set AlarmWindowsAutoClose(v: Value) {AlarmWindowsAutoClose.value = v;},
    get WEBSpeechSpeed() {return WEBSpeechSpeed.value;},
    set WEBSpeechSpeed(v: Value) {WEBSpeechSpeed.value = v;},
    get tabKey() {return tabKey.value;},
    set tabKey(v: Value) {tabKey.value = v;},
    get messageShowLoad() {return messageShowLoad.value;},
    set messageShowLoad(v: Value) {messageShowLoad.value = v;},
    get EmailParams() {return EmailParams.value;},
    set EmailParams(v: Value) {EmailParams.value = v;},
    get DingTalkList() {return DingTalkList.value;},
    set DingTalkList(v: Value) {DingTalkList.value = v;},
    get ScriptNoticeList() {return ScriptNoticeList.value;},
    set ScriptNoticeList(v: Value) {ScriptNoticeList.value = v;},
    get ScriptSendOnAlarm() {return ScriptSendOnAlarm.value;},
    set ScriptSendOnAlarm(v: Value) {ScriptSendOnAlarm.value = v;},
    get ScriptSendOnClear() {return ScriptSendOnClear.value;},
    set ScriptSendOnClear(v: Value) {ScriptSendOnClear.value = v;},
    get scriptList() {return scriptList.value;},
    set scriptList(v: Value) {scriptList.value = v;},
    get showWindowsAlarmItems() {return showWindowsAlarmItems.value;},
    set showWindowsAlarmItems(v: Value) {showWindowsAlarmItems.value = v;},
    get showAlarmItems() {return showAlarmItems.value;},
    set showAlarmItems(v: Value) {showAlarmItems.value = v;},
    get showAlarmVoiceItems() {return showAlarmVoiceItems.value;},
    set showAlarmVoiceItems(v: Value) {showAlarmVoiceItems.value = v;},
    get showScriptAlarmItems() {return showScriptAlarmItems.value;},
    set showScriptAlarmItems(v: Value) {showScriptAlarmItems.value = v;},
    get marks() {return marks.value;},
    set marks(v: Value) {marks.value = v;},
    get wrapperCol() {return wrapperCol.value;},
    set wrapperCol(v: Value) {wrapperCol.value = v;},
    get SpeechFrom() {return SpeechFrom;},
    get EmailForm() {return EmailForm;},
    get PhoneForm() {return PhoneForm;},
    get form() {return form;},
    get weChatForm() {return weChatForm;},
    get AlarmWindowsFrom() {return AlarmWindowsFrom;},
    get VoiceForm() {return VoiceForm;},
    get ScriptForm() {return ScriptForm;},
    DelDingTalk: DelDingTalk,
    AddDingTalk: AddDingTalk,
    GetScriptList: GetScriptList,
    GetAlarmNotice: GetAlarmNotice,
    UpdateAlarmNotice: UpdateAlarmNotice,
    TestEmail: TestEmail,
    TestWeChat: TestWeChat,
    TestSms: TestSms,
    TestDingTalk: TestDingTalk,
    saveSpeech: saveSpeech,
    saveAlarmWindows: saveAlarmWindows,
    callback: callback,
    TestVoice: TestVoice
  };
  const __refsList: Record<string, Value> = {};
  const __refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = __refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && __refsList[key]) {__refsList[key].value = value;return true;}return false;} });
  const __i18nProxy: Value = { get locale() { return __locale.value; }, set locale(v: Value) { __locale.value = v; }, t: (...args: Value[]) => (__t as Value)(...args) };
  labelCol.value = {
    span: 2
  };
  WEBSpeechEnable.value = true;
  AlarmWindowsEnable.value = true;
  AlarmWindowsAutoClose.value = true;
  WEBSpeechSpeed.value = 1;
  tabKey.value = "1";
  messageShowLoad.value = false;
  EmailParams.value = null;
  DingTalkList.value = [];
  ScriptNoticeList.value = [];
  ScriptSendOnAlarm.value = true;
  ScriptSendOnClear.value = false;
  scriptList.value = [];
  showWindowsAlarmItems.value = [];
  showAlarmItems.value = [];
  showAlarmVoiceItems.value = [];
  showScriptAlarmItems.value = [];
  marks.value = {
    0: "0.1",
    26: "1",
    37: "2.01",
    100: {
      style: {
        color: "#f50"
      }
    }
  };
  wrapperCol.value = {
    span: 7
  };
  (EmailForm as unknown as {setInitialValues(v: Record<string, unknown>): void;}).setInitialValues({ "MailEnable": true, "TLS": true });
  (PhoneForm as unknown as {setInitialValues(v: Record<string, unknown>): void;}).setInitialValues({ "PhoneNoticeEnable": true, "SmsType": '1' });
  (weChatForm as unknown as {setInitialValues(v: Record<string, unknown>): void;}).setInitialValues({ "WeChatEnable": true });
  (VoiceForm as unknown as {setInitialValues(v: Record<string, unknown>): void;}).setInitialValues({ "PhoneNoticeEnable": true, "SmsType": '1' });
  (ScriptForm as unknown as {setInitialValues(v: Record<string, unknown>): void;}).setInitialValues({ "ScriptNoticeEnable": true });
  (() => {
    if (__state.tabKey == 1) {
      var cachedValue = localStorage.getItem("Speech");
      if ("null" == cachedValue || null == cachedValue || "" == cachedValue) {
        __state.WEBSpeechEnable = true;
        __state.WEBSpeechSpeed = 1;
      } else {
        var parsedData = JSON.parse(cachedValue);
        __state.WEBSpeechEnable = parsedData.enable;
        __state.WEBSpeechSpeed = parsedData.speed;
      }
    }
    var cachedValueSecondary: Value = localStorage.getItem("AlarmWindow");
    "null" == cachedValueSecondary || null == cachedValueSecondary || "" == cachedValueSecondary ? (__state.AlarmWindowsEnable = true, __state.AlarmWindowsAutoClose = true) : (cachedValueSecondary = JSON.parse(cachedValueSecondary), __state.AlarmWindowsEnable = cachedValueSecondary.enable, __state.showWindowsAlarmItems = cachedValueSecondary.Level, __state.AlarmWindowsAutoClose = cachedValueSecondary.isClose);
  })();

  return {
    __getPath,
    resolveValue,
    aResult,
    resolveValueSecondary,
    aResultSecondary,
    resolveValueTertiary,
    aResultTertiary,
    __route,
    __router,
    __t,
    __te,
    __locale,
    __vuex,
    __form_ref_SpeechFrom,
    __form_ref_EmailForm,
    __form_ref_PhoneForm,
    __form_ref_form,
    __form_ref_weChatForm,
    __form_ref_AlarmWindowsFrom,
    __form_ref_VoiceForm,
    __form_ref_ScriptForm,
    SpeechFrom,
    EmailForm,
    PhoneForm,
    form,
    weChatForm,
    AlarmWindowsFrom,
    VoiceForm,
    ScriptForm,
    labelCol,
    WEBSpeechEnable,
    AlarmWindowsEnable,
    AlarmWindowsAutoClose,
    WEBSpeechSpeed,
    tabKey,
    messageShowLoad,
    EmailParams,
    DingTalkList,
    ScriptNoticeList,
    ScriptSendOnAlarm,
    ScriptSendOnClear,
    scriptList,
    showWindowsAlarmItems,
    showAlarmItems,
    showAlarmVoiceItems,
    showScriptAlarmItems,
    marks,
    wrapperCol,
    DelDingTalk,
    AddDingTalk,
    GetScriptList,
    GetAlarmNotice,
    UpdateAlarmNotice,
    TestEmail,
    TestWeChat,
    TestSms,
    TestDingTalk,
    saveSpeech,
    saveAlarmWindows,
    callback,
    TestVoice,
    __refsList,
    __refs,
    __i18nProxy,
    __state,
  };
}

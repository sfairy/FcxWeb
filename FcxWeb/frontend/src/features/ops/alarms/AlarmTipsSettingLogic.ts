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
  function __getPath(obj: Value, pathValue: string): Value {const parts: DynamicValue = pathValue.split(".");let cur: DynamicValue = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
  function resolveValue(fieldValue?: DynamicValue) {
    return aResult.apply(__state, arguments as Value);
  }
  var aResult: Value = runTask(getTaskRuntime().mark(function resolveValue(itemValue?: Value) {
    return getTaskRuntime().wrap(function (prevValue?: Value) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return prevValue.abrupt("return", request.request(routes.GETALARMNOTICEPAMAMS, request.httpMethods.POST, itemValue));
        case 1:
        case "end":
          return prevValue.stop();
      }
    }, resolveValue);
  }));
  function resolveValue2(fieldValue?: DynamicValue) {
    return aResult2.apply(__state, arguments as Value);
  }
  var aResult2: DynamicValue = runTask(getTaskRuntime().mark(function resolveValue(fieldValue?: Value) {
    return getTaskRuntime().wrap(function (loopCursor?: Value) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          return loopCursor.abrupt("return", request.request(routes.UPDATEALARMNOTICEPAMAMS, request.httpMethods.POST, fieldValue));
        case 1:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue);
  }));
  function resolveValue3(entryValue?: Value) {
    return aResult3.apply(__state, arguments as Value);
  }
  var aResult3: DynamicValue = runTask(getTaskRuntime().mark(function resolveValue(dataValue?: Value) {
    return getTaskRuntime().wrap(function (loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          return loopCursor.abrupt("return", request.request(routes.TESTESEND, request.httpMethods.POST, dataValue));
        case 1:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue);
  }));
  const __route: DynamicValue = __useRoute();
  const __router: DynamicValue = __useRouter();
  const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
  const __vuex: DynamicValue = __createPiniaCompat();
  const __form_ref_SpeechFrom: DynamicValue = __ref(null);
  const __form_ref_EmailForm: DynamicValue = __ref(null);
  const __form_ref_PhoneForm: DynamicValue = __ref(null);
  const __form_ref_form: DynamicValue = __ref(null);
  const __form_ref_weChatForm: DynamicValue = __ref(null);
  const __form_ref_AlarmWindowsFrom: DynamicValue = __ref(null);
  const __form_ref_VoiceForm: DynamicValue = __ref(null);
  const __form_ref_ScriptForm: DynamicValue = __ref(null);
  const SpeechFrom: DynamicValue = __createLegacyForm({ formRef: __form_ref_SpeechFrom }) as unknown as Record<string, Value>;
  const EmailForm: DynamicValue = __createLegacyForm({ formRef: __form_ref_EmailForm }) as unknown as Record<string, Value>;
  const PhoneForm: DynamicValue = __createLegacyForm({ formRef: __form_ref_PhoneForm }) as unknown as Record<string, Value>;
  const form: DynamicValue = __createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, Value>;
  const weChatForm: DynamicValue = __createLegacyForm({ formRef: __form_ref_weChatForm }) as unknown as Record<string, Value>;
  const AlarmWindowsFrom: DynamicValue = __createLegacyForm({ formRef: __form_ref_AlarmWindowsFrom }) as unknown as Record<string, Value>;
  const VoiceForm: DynamicValue = __createLegacyForm({ formRef: __form_ref_VoiceForm }) as unknown as Record<string, Value>;
  const ScriptForm: DynamicValue = __createLegacyForm({ formRef: __form_ref_ScriptForm }) as unknown as Record<string, Value>;
  const labelCol: DynamicValue = __ref<Value>(undefined);
  const WEBSpeechEnable: DynamicValue = __ref<Value>(undefined);
  const AlarmWindowsEnable: DynamicValue = __ref<Value>(undefined);
  const AlarmWindowsAutoClose: DynamicValue = __ref<Value>(undefined);
  const WEBSpeechSpeed: DynamicValue = __ref<Value>(undefined);
  const tabKey: DynamicValue = __ref<Value>(undefined);
  const messageShowLoad: DynamicValue = __ref<Value>(undefined);
  const EmailParams: DynamicValue = __ref<Value>(undefined);
  const DingTalkList: DynamicValue = __ref<Value>(undefined);
  const ScriptNoticeList: DynamicValue = __ref<Value>(undefined);
  const ScriptSendOnAlarm: DynamicValue = __ref<Value>(undefined);
  const ScriptSendOnClear: DynamicValue = __ref<Value>(undefined);
  const scriptList: DynamicValue = __ref<Value>(undefined);
  const showWindowsAlarmItems: DynamicValue = __ref<Value>(undefined);
  const showAlarmItems: DynamicValue = __ref<Value>(undefined);
  const showAlarmVoiceItems: DynamicValue = __ref<Value>(undefined);
  const showScriptAlarmItems: DynamicValue = __ref<Value>(undefined);
  const marks: DynamicValue = __ref<Value>(undefined);
  const wrapperCol: DynamicValue = __ref<Value>(undefined);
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
    var componentInstance: DynamicValue = __state;
    __state.scriptList = [];
    scriptApi.getScriptList().then(function (response?: Value) {
      response.data.code == 200 && (componentInstance.scriptList = response.data.list || []);
    });
  }
  function GetAlarmNotice(inputValue: Value) {
    var componentInstance: DynamicValue = __state;
    componentInstance.dataSource = [];
    var entityRecord: Record<string, Value> = {
      type: inputValue
    };
    __state.messageShowLoad = true;
    resolveValue(entityRecord).then(function (response?: DynamicValue) {
      if (response.data.code == 0) {
        var resultRecord: Value = {};
        try {
          resultRecord = JSON.parse(response.data.list.AlarmNoticeParams);
          "Mail" == inputValue ? componentInstance.EmailForm.setFieldsValue({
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
          }) : "weChat" == inputValue ? componentInstance.weChatForm.setFieldsValue({
            WeChatEnable: resultRecord.IsEnable,
            EnterpriseID: resultRecord.EnterpriseID,
            AgentId: resultRecord.AgentId.toString(),
            Secret: resultRecord.Secret
          }) : "dingTalk" == inputValue ? componentInstance.DingTalkList = resultRecord : "Phone" == inputValue ? (componentInstance.PhoneForm.setFieldsValue({
            PhoneNoticeEnable: resultRecord.IsEnable,
            SendPhoneNumbers: resultRecord.PhoneNumbers,
            EveryDayCount: resultRecord.EveryDayCount.toString(),
            AccessKeyId: resultRecord.AliYunSms.AccessKeyId,
            AccessKeySecret: resultRecord.AliYunSms.AccessKeySecret,
            SignName: resultRecord.AliYunSms.SignName,
            TemplateCode: resultRecord.AliYunSms.TemplateCode
          }), componentInstance.showAlarmItems = resultRecord.SendAlarmLevel) : "IhiyiVoice" == inputValue ? (componentInstance.VoiceForm.setFieldsValue({
            PhoneNoticeEnable: resultRecord.IsEnable,
            SendPhoneNumbers: resultRecord.PhoneNumbers,
            EveryDayCount: resultRecord.EveryDayCount.toString(),
            AccessKeyId: resultRecord.IhuyiVoice.AccessKeyId,
            AccessKeySecret: resultRecord.IhuyiVoice.AccessKeySecret,
            TemplateCode: resultRecord.IhuyiVoice.TemplateCode
          }), componentInstance.showAlarmVoiceItems = resultRecord.SendAlarmLevel) : "Script" == inputValue && (componentInstance.ScriptForm.setFieldsValue({
            ScriptNoticeEnable: resultRecord.IsEnable
          }), componentInstance.ScriptNoticeList = resultRecord.ScriptList || [], componentInstance.showScriptAlarmItems = resultRecord.SendAlarmLevel || [], componentInstance.ScriptSendOnAlarm = false !== resultRecord.SendOnAlarm, componentInstance.ScriptSendOnClear = true === resultRecord.SendOnClear);
        } catch (localValue: Value) {}
      }
      componentInstance.messageShowLoad = false;
    }).catch(function (resultValue?: Value) {
      componentInstance.messageShowLoad = false;
      __message.error(componentInstance.$t("loginPage.serverError"), 3);
    });
  }
  function UpdateAlarmNotice(selectedValue: Value) {
    var componentInstance: DynamicValue = __state,
      componentInstance2: DynamicValue = __state,
      handleAction: DynamicValue = function (cellValue?: Value) {
        var requestRecord: Record<string, Value> = {
          type: selectedValue,
          params: JSON.stringify(cellValue)
        };
        componentInstance2.messageShowLoad = true;
        resolveValue2(requestRecord).then(function (response?: DynamicValue) {
          response.data.code == 0 ? __message.success(componentInstance2.$t("AlarmTips.SaveSuccess")) : __message.error(componentInstance2.$t("AlarmTips.SaveFailed"));
          componentInstance2.messageShowLoad = false;
        }).catch(function (rowValue?: Value) {
          componentInstance2.messageShowLoad = false;
          __message.error(componentInstance2.$t("loginPage.serverError"), 3);
        });
      };
    if ("Mail" == selectedValue) {
      var handleAction2: DynamicValue = function () {
        return {
          IsEnable: componentInstance.EmailForm.getFieldValue("MailEnable"),
          MailServerIP: componentInstance.EmailForm.getFieldValue("MailServerIP") || "",
          MailServerPort: parseInt(componentInstance.EmailForm.getFieldValue("MailServerPort")) ? parseInt(componentInstance.EmailForm.getFieldValue("MailServerPort")) : 25,
          MailSendUser: componentInstance.EmailForm.getFieldValue("MailSendUser") || "",
          MailSendPassword: componentInstance.EmailForm.getFieldValue("MailSendPassword") || "",
          MailSendAddress: componentInstance.EmailForm.getFieldValue("MailSendAddress") || "",
          MailTo: componentInstance.EmailForm.getFieldValue("MailTo") || "",
          TLS: componentInstance.EmailForm.getFieldValue("TLS"),
          MailSendUserName: componentInstance.EmailForm.getFieldValue("MailSendUserName") || "",
          MailSendSubject: componentInstance.EmailForm.getFieldValue("MailSendSubject") || ""
        };
      };
      return __state.EmailForm.getFieldValue("MailEnable") ? void __state.EmailForm.validateFields(function (payloadValue?: Value) {
        payloadValue || handleAction(handleAction2());
      }) : void handleAction(handleAction2());
    }
    if ("weChat" == selectedValue) {
      var handleAction3: DynamicValue = function () {
        return {
          IsEnable: componentInstance.weChatForm.getFieldValue("WeChatEnable"),
          EnterpriseID: componentInstance.weChatForm.getFieldValue("EnterpriseID") || "",
          AgentId: parseInt(componentInstance.weChatForm.getFieldValue("AgentId")) ? parseInt(componentInstance.weChatForm.getFieldValue("AgentId")) : 0,
          Secret: componentInstance.weChatForm.getFieldValue("Secret") || ""
        };
      };
      return __state.weChatForm.getFieldValue("WeChatEnable") ? void __state.weChatForm.validateFields(function (fieldValue?: DynamicValue) {
        fieldValue || handleAction(handleAction3());
      }) : void handleAction(handleAction3());
    }
    if ("Phone" == selectedValue) {
      var handleAction4: DynamicValue = function () {
        return {
          IsEnable: componentInstance.PhoneForm.getFieldValue("PhoneNoticeEnable"),
          SmsType: parseInt(componentInstance.PhoneForm.getFieldValue("SmsType")) ? parseInt(componentInstance.PhoneForm.getFieldValue("SmsType")) : 1,
          AliYunSms: {
            AccessKeyId: componentInstance.PhoneForm.getFieldValue("AccessKeyId") || "",
            AccessKeySecret: componentInstance.PhoneForm.getFieldValue("AccessKeySecret") || "",
            SignName: componentInstance.PhoneForm.getFieldValue("SignName") || "",
            TemplateCode: componentInstance.PhoneForm.getFieldValue("TemplateCode") || ""
          },
          SendAlarmLevel: componentInstance.showAlarmItems,
          PhoneNumbers: componentInstance.PhoneForm.getFieldValue("SendPhoneNumbers") || "",
          EveryDayCount: parseInt(componentInstance.PhoneForm.getFieldValue("EveryDayCount")) ? parseInt(componentInstance.PhoneForm.getFieldValue("EveryDayCount")) : 10
        };
      };
      return __state.PhoneForm.getFieldValue("PhoneNoticeEnable") ? void __state.PhoneForm.validateFields(function (fieldValue?: DynamicValue) {
        fieldValue || handleAction(handleAction4());
      }) : void handleAction(handleAction4());
    }
    if ("dingTalk" != selectedValue) {
      if ("IhiyiVoice" == selectedValue) {
        var handleAction5: DynamicValue = function () {
          return {
            IsEnable: componentInstance.VoiceForm.getFieldValue("PhoneNoticeEnable"),
            VoiceType: parseInt(componentInstance.VoiceForm.getFieldValue("SmsType")) ? parseInt(componentInstance.VoiceForm.getFieldValue("SmsType")) : 1,
            IhuyiVoice: {
              AccessKeyId: componentInstance.VoiceForm.getFieldValue("AccessKeyId") || "",
              AccessKeySecret: componentInstance.VoiceForm.getFieldValue("AccessKeySecret") || "",
              TemplateCode: componentInstance.VoiceForm.getFieldValue("TemplateCode") || ""
            },
            SendAlarmLevel: componentInstance.showAlarmVoiceItems,
            PhoneNumbers: componentInstance.VoiceForm.getFieldValue("SendPhoneNumbers") || "",
            EveryDayCount: parseInt(componentInstance.VoiceForm.getFieldValue("EveryDayCount")) ? parseInt(componentInstance.VoiceForm.getFieldValue("EveryDayCount")) : 10
          };
        };
        return __state.VoiceForm.getFieldValue("PhoneNoticeEnable") ? void __state.VoiceForm.validateFields(function (fieldValue?: DynamicValue) {
          fieldValue || handleAction(handleAction5());
        }) : void handleAction(handleAction5());
      }
      "Script" != selectedValue || __state.ScriptForm.validateFields(function (fieldValue?: DynamicValue) {
        fieldValue || handleAction({
          IsEnable: componentInstance.ScriptForm.getFieldValue("ScriptNoticeEnable"),
          ScriptList: componentInstance.ScriptNoticeList,
          SendAlarmLevel: componentInstance.showScriptAlarmItems,
          SendOnAlarm: componentInstance.ScriptSendOnAlarm,
          SendOnClear: componentInstance.ScriptSendOnClear
        });
      });
    } else handleAction(__state.DingTalkList);
  }
  function TestEmail() {
    var componentInstance: DynamicValue = __state,
      componentInstance2: DynamicValue = __state;
    __state.EmailForm.validateFields(function (fieldValue?: DynamicValue) {
      if (!fieldValue) {
        var resultRecord: DynamicValue = {};
        resultRecord.IsEnable = componentInstance.EmailForm.getFieldValue("MailEnable");
        resultRecord.MailServerIP = componentInstance.EmailForm.getFieldValue("MailServerIP");
        resultRecord.MailServerPort = parseInt(componentInstance.EmailForm.getFieldValue("MailServerPort"));
        resultRecord.MailSendUser = componentInstance.EmailForm.getFieldValue("MailSendUser");
        resultRecord.MailSendPassword = componentInstance.EmailForm.getFieldValue("MailSendPassword");
        resultRecord.MailSendAddress = componentInstance.EmailForm.getFieldValue("MailSendAddress");
        resultRecord.MailTo = componentInstance.EmailForm.getFieldValue("MailTo");
        resultRecord.TLS = componentInstance.EmailForm.getFieldValue("TLS");
        resultRecord.MailSendUserName = componentInstance.EmailForm.getFieldValue("MailSendUserName");
        resultRecord.MailSendSubject = componentInstance.EmailForm.getFieldValue("MailSendSubject");
        var requestRecord: DynamicValue = {
          type: "Mail",
          params: JSON.stringify(resultRecord)
        };
        componentInstance.messageShowLoad = true;
        resolveValue3(requestRecord).then(function (response?: DynamicValue) {
          response.data.code == 0 ? __message.success(componentInstance2.$t("AlarmTips.Email.SendSuccess")) : __message.error(componentInstance2.$t("AlarmTips.Email.SendFailed"));
          componentInstance2.messageShowLoad = false;
        }).catch(function (fieldValue?: DynamicValue) {
          componentInstance2.messageShowLoad = false;
          __message.error(componentInstance2.$t("loginPage.serverError"), 3);
        });
      }
    });
  }
  function TestWeChat() {
    var componentInstance: DynamicValue = __state,
      componentInstance2: DynamicValue = __state;
    __state.weChatForm.validateFields(function (fieldValue?: DynamicValue) {
      if (!fieldValue) {
        var resultRecord: DynamicValue = {};
        resultRecord.IsEnable = componentInstance.weChatForm.getFieldValue("WeChatEnable");
        resultRecord.EnterpriseID = componentInstance.weChatForm.getFieldValue("EnterpriseID");
        resultRecord.AgentId = parseInt(componentInstance.weChatForm.getFieldValue("AgentId"));
        resultRecord.Secret = componentInstance.weChatForm.getFieldValue("Secret");
        var requestRecord: DynamicValue = {
          type: "weChat",
          params: JSON.stringify(resultRecord)
        };
        componentInstance.messageShowLoad = true;
        resolveValue3(requestRecord).then(function (response?: DynamicValue) {
          response.data.code == 0 ? __message.success(componentInstance2.$t("AlarmTips.Email.SendSuccess")) : -6 == response.data.code ? __message.error(response.data.msg) : __message.error(componentInstance2.$t("AlarmTips.Email.SendFailed"));
          componentInstance2.messageShowLoad = false;
        }).catch(function (fieldValue?: DynamicValue) {
          componentInstance2.messageShowLoad = false;
          __message.error(componentInstance2.$t("loginPage.serverError"), 3);
        });
      }
    });
  }
  function TestSms() {
    var componentInstance: DynamicValue = __state,
      componentInstance2: DynamicValue = __state;
    __state.PhoneForm.validateFields(function (fieldValue?: DynamicValue) {
      if (!fieldValue) {
        var resultRecord: DynamicValue = {};
        resultRecord.IsEnable = componentInstance.PhoneForm.getFieldValue("PhoneNoticeEnable");
        resultRecord.SmsType = parseInt(componentInstance.PhoneForm.getFieldValue("SmsType"));
        resultRecord.AliYunSms = {
          AccessKeyId: componentInstance.PhoneForm.getFieldValue("AccessKeyId"),
          AccessKeySecret: componentInstance.PhoneForm.getFieldValue("AccessKeySecret"),
          SignName: componentInstance.PhoneForm.getFieldValue("SignName"),
          TemplateCode: componentInstance.PhoneForm.getFieldValue("TemplateCode")
        };
        resultRecord.SendAlarmLevel = componentInstance.showAlarmItems;
        resultRecord.PhoneNumbers = componentInstance.PhoneForm.getFieldValue("SendPhoneNumbers");
        resultRecord.EveryDayCount = parseInt(componentInstance.PhoneForm.getFieldValue("EveryDayCount"));
        var requestRecord: DynamicValue = {
          type: "Phone",
          params: JSON.stringify(resultRecord)
        };
        componentInstance.messageShowLoad = true;
        resolveValue3(requestRecord).then(function (response?: DynamicValue) {
          response.data.code == 0 ? __message.success(componentInstance2.$t("AlarmTips.Email.SendSuccess")) : -3 == response.data.code ? __message.error(response.data.msg) : __message.error(componentInstance2.$t("AlarmTips.Email.SendFailed"));
          componentInstance2.messageShowLoad = false;
        }).catch(function (fieldValue?: DynamicValue) {
          componentInstance2.messageShowLoad = false;
          __message.error(componentInstance2.$t("loginPage.serverError"), 3);
        });
      }
    });
  }
  function TestDingTalk(fieldValue?: DynamicValue) {
    var componentInstance: DynamicValue = __state,
      requestRecord: DynamicValue = {
        type: "dingTalk",
        index: fieldValue,
        params: JSON.stringify(__state.DingTalkList)
      };
    __state.messageShowLoad = true;
    resolveValue3(requestRecord).then(function (response?: DynamicValue) {
      response.data.code == 0 ? __message.success(componentInstance.$t("AlarmTips.Email.SendSuccess")) : -2 == response.data.code ? __message.error(response.data.msg) : -3 == response.data.code ? __message.error(componentInstance.$t("AlarmTips.dingTalk.ParamError")) : __message.error(componentInstance.$t("AlarmTips.Email.SendFailed"));
      componentInstance.messageShowLoad = false;
    }).catch(function (fieldValue?: DynamicValue) {
      componentInstance.messageShowLoad = false;
      __message.error(componentInstance.$t("loginPage.serverError"), 3);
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
    var enableRecord: DynamicValue = {
      enable: __state.AlarmWindowsEnable,
      Level: __state.showWindowsAlarmItems,
      isClose: __state.AlarmWindowsAutoClose
    };
    localStorage.setItem("AlarmWindow", JSON.stringify(enableRecord));
    __message.success(__state.$t("AlarmTips.SaveSuccess"));
  }
  function callback(fieldValue?: DynamicValue) {
    if (__state.tabKey = fieldValue, fieldValue == 1) {
      var cachedValue: DynamicValue = localStorage.getItem("Speech");
      if ("null" == cachedValue || null == cachedValue || "" == cachedValue) {
        __state.WEBSpeechEnable = true;
        __state.WEBSpeechSpeed = 1;
      } else {
        var parsedData: DynamicValue = JSON.parse(cachedValue);
        __state.WEBSpeechEnable = parsedData.enable;
        __state.WEBSpeechSpeed = parsedData.speed;
      }
    } else fieldValue == 2 ? __state.GetAlarmNotice("Mail") : fieldValue == 3 ? __state.GetAlarmNotice("Phone") : fieldValue == 4 ? __state.GetAlarmNotice("dingTalk") : fieldValue == 5 ? __state.GetAlarmNotice("weChat") : fieldValue == 7 ? __state.GetAlarmNotice("IhiyiVoice") : fieldValue == 8 && (__state.GetScriptList(), __state.GetAlarmNotice("Script"));
  }
  function TestVoice() {
    var componentInstance: DynamicValue = __state,
      componentInstance2: DynamicValue = __state;
    __state.VoiceForm.validateFields(function (fieldValue?: DynamicValue) {
      if (!fieldValue) {
        var resultRecord: DynamicValue = {};
        resultRecord.IsEnable = componentInstance.VoiceForm.getFieldValue("PhoneNoticeEnable");
        resultRecord.VoiceType = parseInt(componentInstance.VoiceForm.getFieldValue("SmsType")) ? parseInt(componentInstance.VoiceForm.getFieldValue("SmsType")) : 1;
        resultRecord.IhuyiVoice = {
          AccessKeyId: componentInstance.VoiceForm.getFieldValue("AccessKeyId"),
          AccessKeySecret: componentInstance.VoiceForm.getFieldValue("AccessKeySecret"),
          TemplateCode: componentInstance.VoiceForm.getFieldValue("TemplateCode")
        };
        resultRecord.SendAlarmLevel = componentInstance.showAlarmVoiceItems;
        resultRecord.PhoneNumbers = componentInstance.VoiceForm.getFieldValue("SendPhoneNumbers");
        resultRecord.EveryDayCount = parseInt(componentInstance.VoiceForm.getFieldValue("EveryDayCount")) ? parseInt(componentInstance.VoiceForm.getFieldValue("EveryDayCount")) : 10;
        var requestRecord: DynamicValue = {
          type: "IhiyiVoice",
          params: JSON.stringify(resultRecord)
        };
        componentInstance.messageShowLoad = true;
        resolveValue3(requestRecord).then(function (response?: DynamicValue) {
          response.data.code == 0 ? __message.success(componentInstance2.$t("AlarmTips.Email.SendSuccess")) : -3 == response.data.code ? __message.error(response.data.msg) : __message.error(componentInstance2.$t("AlarmTips.Email.SendFailed"));
          componentInstance2.messageShowLoad = false;
        }).catch(function (fieldValue?: DynamicValue) {
          componentInstance2.messageShowLoad = false;
          __message.error(componentInstance2.$t("loginPage.serverError"), 3);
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
  const __refs: DynamicValue = new Proxy({}, { get(_target?: DynamicValue, key?: DynamicValue) {if (typeof key !== "string") return undefined;const holder: DynamicValue = __refsList[key];return holder ? holder.value : undefined;}, set(_target?: DynamicValue, key?: DynamicValue, value?: DynamicValue) {if (typeof key === "string" && __refsList[key]) {__refsList[key].value = value;return true;}return false;} });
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
      var cachedValue: DynamicValue = localStorage.getItem("Speech");
      if ("null" == cachedValue || null == cachedValue || "" == cachedValue) {
        __state.WEBSpeechEnable = true;
        __state.WEBSpeechSpeed = 1;
      } else {
        var parsedData: DynamicValue = JSON.parse(cachedValue);
        __state.WEBSpeechEnable = parsedData.enable;
        __state.WEBSpeechSpeed = parsedData.speed;
      }
    }
    var cachedValue2: DynamicValue = localStorage.getItem("AlarmWindow");
    "null" == cachedValue2 || null == cachedValue2 || "" == cachedValue2 ? (__state.AlarmWindowsEnable = true, __state.AlarmWindowsAutoClose = true) : (cachedValue2 = JSON.parse(cachedValue2), __state.AlarmWindowsEnable = cachedValue2.enable, __state.showWindowsAlarmItems = cachedValue2.Level, __state.AlarmWindowsAutoClose = cachedValue2.isClose);
  })();

  return {
    __getPath,
    resolveValue,
    aResult,
    resolveValue2: resolveValue2,
    aResult2: aResult2,
    resolveValue3: resolveValue3,
    aResult3: aResult3,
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

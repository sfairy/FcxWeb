/* eslint-disable */
// Extracted setup logic for frontend/src/views/ops/AlarmTipsSetting.vue
import { ref, computed, watch, provide, onMounted, onActivated, onBeforeUnmount, onUnmounted, onUpdated, onDeactivated, nextTick } from "vue";
import { useRoute, useRouter, onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat } from "@/composables/usePiniaCompat";
import { message, confirm, notification } from "@/utils/feedback";
import { eventBus } from "@/utils/event-bus";
import { createLegacyForm } from "@/composables/useForm";
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
import * as routes from "@/constants/Routes";
import * as request from "@/api/client";
import * as scriptApi from "@/api/services/ScriptApi";
import type { DynamicValue } from "@/types/dynamic";
import { isSuccessCode } from "@/utils/response";
type Value = ReturnType<typeof JSON.parse>;

export function useOpsAlarmTipsSettingLogic(__emitDecl?: Value) {
  function __getPath(obj: Value, pathValue: string): Value {const parts: DynamicValue = pathValue.split(".");let cur: DynamicValue = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
  function resolveValue(fieldValue?: DynamicValue) {
    return aResult.apply(state, arguments as Value);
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
    return aResult2.apply(state, arguments as Value);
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
    return aResult3.apply(state, arguments as Value);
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
  const __route: DynamicValue = useRoute();
  const __router: DynamicValue = useRouter();
  const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
  const __vuex: DynamicValue = createPiniaCompat();
  const __form_ref_SpeechFrom: DynamicValue = ref(null);
  const __form_ref_EmailForm: DynamicValue = ref(null);
  const __form_ref_PhoneForm: DynamicValue = ref(null);
  const __form_ref_form: DynamicValue = ref(null);
  const __form_ref_weChatForm: DynamicValue = ref(null);
  const __form_ref_AlarmWindowsFrom: DynamicValue = ref(null);
  const __form_ref_VoiceForm: DynamicValue = ref(null);
  const __form_ref_ScriptForm: DynamicValue = ref(null);
  const SpeechFrom: DynamicValue = createLegacyForm({ formRef: __form_ref_SpeechFrom }) as unknown as Record<string, Value>;
  const EmailForm: DynamicValue = createLegacyForm({ formRef: __form_ref_EmailForm }) as unknown as Record<string, Value>;
  const PhoneForm: DynamicValue = createLegacyForm({ formRef: __form_ref_PhoneForm }) as unknown as Record<string, Value>;
  const form: DynamicValue = createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, Value>;
  const weChatForm: DynamicValue = createLegacyForm({ formRef: __form_ref_weChatForm }) as unknown as Record<string, Value>;
  const AlarmWindowsFrom: DynamicValue = createLegacyForm({ formRef: __form_ref_AlarmWindowsFrom }) as unknown as Record<string, Value>;
  const VoiceForm: DynamicValue = createLegacyForm({ formRef: __form_ref_VoiceForm }) as unknown as Record<string, Value>;
  const ScriptForm: DynamicValue = createLegacyForm({ formRef: __form_ref_ScriptForm }) as unknown as Record<string, Value>;
  const labelCol: DynamicValue = ref<Value>(undefined);
  const WEBSpeechEnable: DynamicValue = ref<Value>(undefined);
  const AlarmWindowsEnable: DynamicValue = ref<Value>(undefined);
  const AlarmWindowsAutoClose: DynamicValue = ref<Value>(undefined);
  const WEBSpeechSpeed: DynamicValue = ref<Value>(undefined);
  const tabKey: DynamicValue = ref<Value>(undefined);
  const messageShowLoad: DynamicValue = ref<Value>(undefined);
  const EmailParams: DynamicValue = ref<Value>(undefined);
  const DingTalkList: DynamicValue = ref<Value>(undefined);
  const ScriptNoticeList: DynamicValue = ref<Value>(undefined);
  const ScriptSendOnAlarm: DynamicValue = ref<Value>(undefined);
  const ScriptSendOnClear: DynamicValue = ref<Value>(undefined);
  const scriptList: DynamicValue = ref<Value>(undefined);
  const showWindowsAlarmItems: DynamicValue = ref<Value>(undefined);
  const showAlarmItems: DynamicValue = ref<Value>(undefined);
  const showAlarmVoiceItems: DynamicValue = ref<Value>(undefined);
  const showScriptAlarmItems: DynamicValue = ref<Value>(undefined);
  const marks: DynamicValue = ref<Value>(undefined);
  const wrapperCol: DynamicValue = ref<Value>(undefined);
  function DelDingTalk(optionValue: Value) {
    state.DingTalkList.splice(optionValue, 1);
  }
  function AddDingTalk() {
    !(state.DingTalkList instanceof Array) && (state.DingTalkList = []);
    state.DingTalkList.push({
      IsEnable: true,
      Webhook: "",
      Secret: ""
    });
  }
  function GetScriptList() {
    state.scriptList = [];
    scriptApi.getScriptList().then(function (response?: Value) {
      isSuccessCode(response.data.code) && (state.scriptList = response.data.list || []);
    });
  }
  function GetAlarmNotice(inputValue: Value) {
    state.dataSource = [];
    var entityRecord: Record<string, Value> = {
      type: inputValue
    };
    state.messageShowLoad = true;
    resolveValue(entityRecord).then(function (response?: DynamicValue) {
      if (isSuccessCode(response.data.code)) {
        var resultRecord: Value = {};
        try {
          resultRecord = JSON.parse(response.data.list.AlarmNoticeParams);
          "Mail" == inputValue ? state.EmailForm.setFieldsValue({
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
          }) : "weChat" == inputValue ? state.weChatForm.setFieldsValue({
            WeChatEnable: resultRecord.IsEnable,
            EnterpriseID: resultRecord.EnterpriseID,
            AgentId: resultRecord.AgentId.toString(),
            Secret: resultRecord.Secret
          }) : "dingTalk" == inputValue ? state.DingTalkList = resultRecord : "Phone" == inputValue ? (state.PhoneForm.setFieldsValue({
            PhoneNoticeEnable: resultRecord.IsEnable,
            SendPhoneNumbers: resultRecord.PhoneNumbers,
            EveryDayCount: resultRecord.EveryDayCount.toString(),
            AccessKeyId: resultRecord.AliYunSms.AccessKeyId,
            AccessKeySecret: resultRecord.AliYunSms.AccessKeySecret,
            SignName: resultRecord.AliYunSms.SignName,
            TemplateCode: resultRecord.AliYunSms.TemplateCode
          }), state.showAlarmItems = resultRecord.SendAlarmLevel) : "IhiyiVoice" == inputValue ? (state.VoiceForm.setFieldsValue({
            PhoneNoticeEnable: resultRecord.IsEnable,
            SendPhoneNumbers: resultRecord.PhoneNumbers,
            EveryDayCount: resultRecord.EveryDayCount.toString(),
            AccessKeyId: resultRecord.IhuyiVoice.AccessKeyId,
            AccessKeySecret: resultRecord.IhuyiVoice.AccessKeySecret,
            TemplateCode: resultRecord.IhuyiVoice.TemplateCode
          }), state.showAlarmVoiceItems = resultRecord.SendAlarmLevel) : "Script" == inputValue && (state.ScriptForm.setFieldsValue({
            ScriptNoticeEnable: resultRecord.IsEnable
          }), state.ScriptNoticeList = resultRecord.ScriptList || [], state.showScriptAlarmItems = resultRecord.SendAlarmLevel || [], state.ScriptSendOnAlarm = false !== resultRecord.SendOnAlarm, state.ScriptSendOnClear = true === resultRecord.SendOnClear);
        } catch (localValue: Value) {}
      }
      state.messageShowLoad = false;
    }).catch(function (resultValue?: Value) {
      state.messageShowLoad = false;
      message.error(state.$t("loginPage.serverError"), 3);
    });
  }
  function UpdateAlarmNotice(selectedValue: Value) {
      var handleAction: DynamicValue = function (cellValue?: Value) {
        var requestRecord: Record<string, Value> = {
          type: selectedValue,
          params: JSON.stringify(cellValue)
        };
        state.messageShowLoad = true;
        resolveValue2(requestRecord).then(function (response?: DynamicValue) {
          isSuccessCode(response.data.code) ? message.success(state.$t("AlarmTips.SaveSuccess")) : message.error(state.$t("AlarmTips.SaveFailed"));
          state.messageShowLoad = false;
        }).catch(function (rowValue?: Value) {
          state.messageShowLoad = false;
          message.error(state.$t("loginPage.serverError"), 3);
        });
      };
    if ("Mail" == selectedValue) {
      var handleAction2: DynamicValue = function () {
        return {
          IsEnable: state.EmailForm.getFieldValue("MailEnable"),
          MailServerIP: state.EmailForm.getFieldValue("MailServerIP") || "",
          MailServerPort: parseInt(state.EmailForm.getFieldValue("MailServerPort")) ? parseInt(state.EmailForm.getFieldValue("MailServerPort")) : 25,
          MailSendUser: state.EmailForm.getFieldValue("MailSendUser") || "",
          MailSendPassword: state.EmailForm.getFieldValue("MailSendPassword") || "",
          MailSendAddress: state.EmailForm.getFieldValue("MailSendAddress") || "",
          MailTo: state.EmailForm.getFieldValue("MailTo") || "",
          TLS: state.EmailForm.getFieldValue("TLS"),
          MailSendUserName: state.EmailForm.getFieldValue("MailSendUserName") || "",
          MailSendSubject: state.EmailForm.getFieldValue("MailSendSubject") || ""
        };
      };
      return state.EmailForm.getFieldValue("MailEnable") ? void state.EmailForm.validateFields(function (payloadValue?: Value) {
        payloadValue || handleAction(handleAction2());
      }) : void handleAction(handleAction2());
    }
    if ("weChat" == selectedValue) {
      var handleAction3: DynamicValue = function () {
        return {
          IsEnable: state.weChatForm.getFieldValue("WeChatEnable"),
          EnterpriseID: state.weChatForm.getFieldValue("EnterpriseID") || "",
          AgentId: parseInt(state.weChatForm.getFieldValue("AgentId")) ? parseInt(state.weChatForm.getFieldValue("AgentId")) : 0,
          Secret: state.weChatForm.getFieldValue("Secret") || ""
        };
      };
      return state.weChatForm.getFieldValue("WeChatEnable") ? void state.weChatForm.validateFields(function (fieldValue?: DynamicValue) {
        fieldValue || handleAction(handleAction3());
      }) : void handleAction(handleAction3());
    }
    if ("Phone" == selectedValue) {
      var handleAction4: DynamicValue = function () {
        return {
          IsEnable: state.PhoneForm.getFieldValue("PhoneNoticeEnable"),
          SmsType: parseInt(state.PhoneForm.getFieldValue("SmsType")) ? parseInt(state.PhoneForm.getFieldValue("SmsType")) : 1,
          AliYunSms: {
            AccessKeyId: state.PhoneForm.getFieldValue("AccessKeyId") || "",
            AccessKeySecret: state.PhoneForm.getFieldValue("AccessKeySecret") || "",
            SignName: state.PhoneForm.getFieldValue("SignName") || "",
            TemplateCode: state.PhoneForm.getFieldValue("TemplateCode") || ""
          },
          SendAlarmLevel: state.showAlarmItems,
          PhoneNumbers: state.PhoneForm.getFieldValue("SendPhoneNumbers") || "",
          EveryDayCount: parseInt(state.PhoneForm.getFieldValue("EveryDayCount")) ? parseInt(state.PhoneForm.getFieldValue("EveryDayCount")) : 10
        };
      };
      return state.PhoneForm.getFieldValue("PhoneNoticeEnable") ? void state.PhoneForm.validateFields(function (fieldValue?: DynamicValue) {
        fieldValue || handleAction(handleAction4());
      }) : void handleAction(handleAction4());
    }
    if ("dingTalk" != selectedValue) {
      if ("IhiyiVoice" == selectedValue) {
        var handleAction5: DynamicValue = function () {
          return {
            IsEnable: state.VoiceForm.getFieldValue("PhoneNoticeEnable"),
            VoiceType: parseInt(state.VoiceForm.getFieldValue("SmsType")) ? parseInt(state.VoiceForm.getFieldValue("SmsType")) : 1,
            IhuyiVoice: {
              AccessKeyId: state.VoiceForm.getFieldValue("AccessKeyId") || "",
              AccessKeySecret: state.VoiceForm.getFieldValue("AccessKeySecret") || "",
              TemplateCode: state.VoiceForm.getFieldValue("TemplateCode") || ""
            },
            SendAlarmLevel: state.showAlarmVoiceItems,
            PhoneNumbers: state.VoiceForm.getFieldValue("SendPhoneNumbers") || "",
            EveryDayCount: parseInt(state.VoiceForm.getFieldValue("EveryDayCount")) ? parseInt(state.VoiceForm.getFieldValue("EveryDayCount")) : 10
          };
        };
        return state.VoiceForm.getFieldValue("PhoneNoticeEnable") ? void state.VoiceForm.validateFields(function (fieldValue?: DynamicValue) {
          fieldValue || handleAction(handleAction5());
        }) : void handleAction(handleAction5());
      }
      "Script" != selectedValue || state.ScriptForm.validateFields(function (fieldValue?: DynamicValue) {
        fieldValue || handleAction({
          IsEnable: state.ScriptForm.getFieldValue("ScriptNoticeEnable"),
          ScriptList: state.ScriptNoticeList,
          SendAlarmLevel: state.showScriptAlarmItems,
          SendOnAlarm: state.ScriptSendOnAlarm,
          SendOnClear: state.ScriptSendOnClear
        });
      });
    } else handleAction(state.DingTalkList);
  }
  function TestEmail() {
    state.EmailForm.validateFields(function (fieldValue?: DynamicValue) {
      if (!fieldValue) {
        var resultRecord: DynamicValue = {};
        resultRecord.IsEnable = state.EmailForm.getFieldValue("MailEnable");
        resultRecord.MailServerIP = state.EmailForm.getFieldValue("MailServerIP");
        resultRecord.MailServerPort = parseInt(state.EmailForm.getFieldValue("MailServerPort"));
        resultRecord.MailSendUser = state.EmailForm.getFieldValue("MailSendUser");
        resultRecord.MailSendPassword = state.EmailForm.getFieldValue("MailSendPassword");
        resultRecord.MailSendAddress = state.EmailForm.getFieldValue("MailSendAddress");
        resultRecord.MailTo = state.EmailForm.getFieldValue("MailTo");
        resultRecord.TLS = state.EmailForm.getFieldValue("TLS");
        resultRecord.MailSendUserName = state.EmailForm.getFieldValue("MailSendUserName");
        resultRecord.MailSendSubject = state.EmailForm.getFieldValue("MailSendSubject");
        var requestRecord: DynamicValue = {
          type: "Mail",
          params: JSON.stringify(resultRecord)
        };
        state.messageShowLoad = true;
        resolveValue3(requestRecord).then(function (response?: DynamicValue) {
          isSuccessCode(response.data.code) ? message.success(state.$t("AlarmTips.Email.SendSuccess")) : message.error(state.$t("AlarmTips.Email.SendFailed"));
          state.messageShowLoad = false;
        }).catch(function (fieldValue?: DynamicValue) {
          state.messageShowLoad = false;
          message.error(state.$t("loginPage.serverError"), 3);
        });
      }
    });
  }
  function TestWeChat() {
    state.weChatForm.validateFields(function (fieldValue?: DynamicValue) {
      if (!fieldValue) {
        var resultRecord: DynamicValue = {};
        resultRecord.IsEnable = state.weChatForm.getFieldValue("WeChatEnable");
        resultRecord.EnterpriseID = state.weChatForm.getFieldValue("EnterpriseID");
        resultRecord.AgentId = parseInt(state.weChatForm.getFieldValue("AgentId"));
        resultRecord.Secret = state.weChatForm.getFieldValue("Secret");
        var requestRecord: DynamicValue = {
          type: "weChat",
          params: JSON.stringify(resultRecord)
        };
        state.messageShowLoad = true;
        resolveValue3(requestRecord).then(function (response?: DynamicValue) {
          isSuccessCode(response.data.code) ? message.success(state.$t("AlarmTips.Email.SendSuccess")) : -6 == response.data.code ? message.error(response.data.msg) : message.error(state.$t("AlarmTips.Email.SendFailed"));
          state.messageShowLoad = false;
        }).catch(function (fieldValue?: DynamicValue) {
          state.messageShowLoad = false;
          message.error(state.$t("loginPage.serverError"), 3);
        });
      }
    });
  }
  function TestSms() {
    state.PhoneForm.validateFields(function (fieldValue?: DynamicValue) {
      if (!fieldValue) {
        var resultRecord: DynamicValue = {};
        resultRecord.IsEnable = state.PhoneForm.getFieldValue("PhoneNoticeEnable");
        resultRecord.SmsType = parseInt(state.PhoneForm.getFieldValue("SmsType"));
        resultRecord.AliYunSms = {
          AccessKeyId: state.PhoneForm.getFieldValue("AccessKeyId"),
          AccessKeySecret: state.PhoneForm.getFieldValue("AccessKeySecret"),
          SignName: state.PhoneForm.getFieldValue("SignName"),
          TemplateCode: state.PhoneForm.getFieldValue("TemplateCode")
        };
        resultRecord.SendAlarmLevel = state.showAlarmItems;
        resultRecord.PhoneNumbers = state.PhoneForm.getFieldValue("SendPhoneNumbers");
        resultRecord.EveryDayCount = parseInt(state.PhoneForm.getFieldValue("EveryDayCount"));
        var requestRecord: DynamicValue = {
          type: "Phone",
          params: JSON.stringify(resultRecord)
        };
        state.messageShowLoad = true;
        resolveValue3(requestRecord).then(function (response?: DynamicValue) {
          isSuccessCode(response.data.code) ? message.success(state.$t("AlarmTips.Email.SendSuccess")) : -3 == response.data.code ? message.error(response.data.msg) : message.error(state.$t("AlarmTips.Email.SendFailed"));
          state.messageShowLoad = false;
        }).catch(function (fieldValue?: DynamicValue) {
          state.messageShowLoad = false;
          message.error(state.$t("loginPage.serverError"), 3);
        });
      }
    });
  }
  function TestDingTalk(fieldValue?: DynamicValue) {
      var requestRecord: DynamicValue = {
        type: "dingTalk",
        index: fieldValue,
        params: JSON.stringify(state.DingTalkList)
      };
    state.messageShowLoad = true;
    resolveValue3(requestRecord).then(function (response?: DynamicValue) {
      isSuccessCode(response.data.code) ? message.success(state.$t("AlarmTips.Email.SendSuccess")) : -2 == response.data.code ? message.error(response.data.msg) : -3 == response.data.code ? message.error(state.$t("AlarmTips.dingTalk.ParamError")) : message.error(state.$t("AlarmTips.Email.SendFailed"));
      state.messageShowLoad = false;
    }).catch(function (fieldValue?: DynamicValue) {
      state.messageShowLoad = false;
      message.error(state.$t("loginPage.serverError"), 3);
    });
  }
  function saveSpeech() {
    var enableRecord: Record<string, Value> = {
      enable: state.WEBSpeechEnable,
      speed: state.WEBSpeechSpeed
    };
    localStorage.setItem("Speech", JSON.stringify(enableRecord));
    message.success(state.$t("AlarmTips.SaveSuccess"));
  }
  function saveAlarmWindows() {
    var enableRecord: DynamicValue = {
      enable: state.AlarmWindowsEnable,
      Level: state.showWindowsAlarmItems,
      isClose: state.AlarmWindowsAutoClose
    };
    localStorage.setItem("AlarmWindow", JSON.stringify(enableRecord));
    message.success(state.$t("AlarmTips.SaveSuccess"));
  }
  function callback(fieldValue?: DynamicValue) {
    if (state.tabKey = fieldValue, fieldValue == 1) {
      var cachedValue: DynamicValue = localStorage.getItem("Speech");
      if ("null" == cachedValue || null == cachedValue || "" == cachedValue) {
        state.WEBSpeechEnable = true;
        state.WEBSpeechSpeed = 1;
      } else {
        var parsedData: DynamicValue = JSON.parse(cachedValue);
        state.WEBSpeechEnable = parsedData.enable;
        state.WEBSpeechSpeed = parsedData.speed;
      }
    } else fieldValue == 2 ? state.GetAlarmNotice("Mail") : fieldValue == 3 ? state.GetAlarmNotice("Phone") : fieldValue == 4 ? state.GetAlarmNotice("dingTalk") : fieldValue == 5 ? state.GetAlarmNotice("weChat") : fieldValue == 7 ? state.GetAlarmNotice("IhiyiVoice") : fieldValue == 8 && (state.GetScriptList(), state.GetAlarmNotice("Script"));
  }
  function TestVoice() {
    state.VoiceForm.validateFields(function (fieldValue?: DynamicValue) {
      if (!fieldValue) {
        var resultRecord: DynamicValue = {};
        resultRecord.IsEnable = state.VoiceForm.getFieldValue("PhoneNoticeEnable");
        resultRecord.VoiceType = parseInt(state.VoiceForm.getFieldValue("SmsType")) ? parseInt(state.VoiceForm.getFieldValue("SmsType")) : 1;
        resultRecord.IhuyiVoice = {
          AccessKeyId: state.VoiceForm.getFieldValue("AccessKeyId"),
          AccessKeySecret: state.VoiceForm.getFieldValue("AccessKeySecret"),
          TemplateCode: state.VoiceForm.getFieldValue("TemplateCode")
        };
        resultRecord.SendAlarmLevel = state.showAlarmVoiceItems;
        resultRecord.PhoneNumbers = state.VoiceForm.getFieldValue("SendPhoneNumbers");
        resultRecord.EveryDayCount = parseInt(state.VoiceForm.getFieldValue("EveryDayCount")) ? parseInt(state.VoiceForm.getFieldValue("EveryDayCount")) : 10;
        var requestRecord: DynamicValue = {
          type: "IhiyiVoice",
          params: JSON.stringify(resultRecord)
        };
        state.messageShowLoad = true;
        resolveValue3(requestRecord).then(function (response?: DynamicValue) {
          isSuccessCode(response.data.code) ? message.success(state.$t("AlarmTips.Email.SendSuccess")) : -3 == response.data.code ? message.error(response.data.msg) : message.error(state.$t("AlarmTips.Email.SendFailed"));
          state.messageShowLoad = false;
        }).catch(function (fieldValue?: DynamicValue) {
          state.messageShowLoad = false;
          message.error(state.$t("loginPage.serverError"), 3);
        });
      }
    });
  }
  const state: Record<string, Value> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => createLegacyForm() }; }, 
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
  const refsList: Record<string, Value> = {};
  const refs: DynamicValue = new Proxy({}, { get(_target?: DynamicValue, key?: DynamicValue) {if (typeof key !== "string") return undefined;const holder: DynamicValue = refsList[key];return holder ? holder.value : undefined;}, set(_target?: DynamicValue, key?: DynamicValue, value?: DynamicValue) {if (typeof key === "string" && refsList[key]) {refsList[key].value = value;return true;}return false;} });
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
    if (state.tabKey == 1) {
      var cachedValue: DynamicValue = localStorage.getItem("Speech");
      if ("null" == cachedValue || null == cachedValue || "" == cachedValue) {
        state.WEBSpeechEnable = true;
        state.WEBSpeechSpeed = 1;
      } else {
        var parsedData: DynamicValue = JSON.parse(cachedValue);
        state.WEBSpeechEnable = parsedData.enable;
        state.WEBSpeechSpeed = parsedData.speed;
      }
    }
    var cachedValue2: DynamicValue = localStorage.getItem("AlarmWindow");
    "null" == cachedValue2 || null == cachedValue2 || "" == cachedValue2 ? (state.AlarmWindowsEnable = true, state.AlarmWindowsAutoClose = true) : (cachedValue2 = JSON.parse(cachedValue2), state.AlarmWindowsEnable = cachedValue2.enable, state.showWindowsAlarmItems = cachedValue2.Level, state.AlarmWindowsAutoClose = cachedValue2.isClose);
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
    refsList,
    refs,
    __i18nProxy,
    state,
  };
}

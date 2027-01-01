/* eslint-disable */
// Extracted setup logic for frontend/src/views/video/VideoList.vue
import { ref as __ref, computed as __computed, watch as __watch, provide as __provide, onMounted as __onMounted, onActivated as __onActivated, onBeforeUnmount as __onBeforeUnmount, onUnmounted as __onUnmounted, onUpdated as __onUpdated, onDeactivated as __onDeactivated, nextTick as __nextTick } from "vue";
import { useRoute as __useRoute, useRouter as __useRouter, onBeforeRouteLeave as __onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat as __createPiniaCompat } from "@/composables/usePiniaCompat";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { eventBus as __eventBus } from "@/utils/event-bus";
import { createLegacyForm as __createLegacyForm } from "@/composables/useForm";
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
import { mergeRecords } from "@/utils/common/collection";
import * as videoApi from "@/api/services/VideoApi";
import * as webrtcStreamUtils from "@/utils/modules/WebrtcStreamUtils";
import * as systemApi from "@/api/services/SystemApi";
import type { DynamicValue } from "@/types/dynamic";
type Value = ReturnType<typeof JSON.parse>;
import { setProperty as __setProperty, deleteProperty as __deleteProperty } from "@/utils/common/collection";

export function useVideoVideoListLogic(__emitDecl?: Value) {
  function __getPath(obj: Value, pathValue: string): Value {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
  const __route = __useRoute();
  const __router = __useRouter();
  const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
  const __vuex = __createPiniaCompat();
  const __form_ref_AddForm = __ref(null);
  const __form_ref_EditForm = __ref(null);
  const __form_ref_localCameraForm = __ref(null);
  const AddForm = __createLegacyForm({ formRef: __form_ref_AddForm }) as unknown as Record<string, Value>;
  const EditForm = __createLegacyForm({ formRef: __form_ref_EditForm }) as unknown as Record<string, Value>;
  const localCameraForm = __createLegacyForm({ formRef: __form_ref_localCameraForm }) as unknown as Record<string, Value>;
  const editVisible = __ref<Value>(undefined);
  const radioValue = __ref<Value>(undefined);
  const visible = __ref<Value>(undefined);
  const addVisible = __ref<Value>(undefined);
  const messageShowLoad = __ref<Value>(undefined);
  const videoList = __ref<Value>(undefined);
  const analysisModelList = __ref<Value>(undefined);
  const loadingAnalysisModels = __ref<Value>(undefined);
  const savingEditVideo = __ref<Value>(undefined);
  const editAnalysisModels = __ref<Value>(undefined);
  const editUuid = __ref<Value>(undefined);
  const IsRecord = __ref<Value>(undefined);
  const localCameraVisible = __ref<Value>(undefined);
  const loadingLocalCameras = __ref<Value>(undefined);
  const addingLocalCamera = __ref<Value>(undefined);
  const localCameraList = __ref<Value>(undefined);
  const selectedLocalDevice = __ref<Value>(undefined);
  const localCameraNameEdited = __ref<Value>(undefined);
  const localRecordEnabled = __ref<Value>(undefined);
  const localResolutionOptions = __ref<Value>(undefined);
  const localCameraColumns = __ref<Value>(undefined);
  const columns = __ref<Value>(undefined);
  const pagination = __ref<Value>(undefined);
  const videoServer = __computed(() => __vuex.state["setting"]["videoServer"]);
  const enabledAnalysisModels = __computed(function () {
    return __state.analysisModelList.filter(function (entryItem?: Value) {
      return entryItem.enabled;
    });
  });
  function validateEditIp(fieldValueSecondary: Value, itemValue: Value, currentFieldValue: Value) {
    (__state.EditForm.getFieldValue("RtspUrl") || "").indexOf("localcam://") !== 0 ? null != itemValue && "" !== String(itemValue).trim() ? currentFieldValue() : currentFieldValue(new Error(__state.$t("configComponent.video.TableVideoIP") + " is required")) : currentFieldValue();
  }
  function validateEditPort(fieldValue: Value, entryValue: Value, dataValue: Value) {
    (__state.EditForm.getFieldValue("RtspUrl") || "").indexOf("localcam://") !== 0 ? null != entryValue && "" !== String(entryValue).trim() ? dataValue() : dataValue(new Error(__state.$t("configComponent.video.TableVideoPort") + " is required")) : dataValue();
  }
  function onGBEnableChange(optionValue: Value, inputValue: Value) {
    if (optionValue) {
      var selectedValue = "edit" === inputValue ? __state.EditForm : __state.AddForm;
      selectedValue && selectedValue.getFieldValue && selectedValue.getFieldValue("GBCode") || __state.genGBCode(inputValue);
    }
  }
  function genGBCode(resultValue: Value) {
    var componentInstanceSecondary = __state;
    systemApi.getGb28181Data().then(function (response?: Value) {
      if (response.data.code == 0 && response.data.result) {
        var selectedValueSecondary = response.data.result.codePrefix || "";
        if (selectedValueSecondary.length == 13) {
          var resultRecord: Value = {};
          componentInstanceSecondary.videoList.forEach(function (entryItemSecondary?: Value) {
            entryItemSecondary.GBCode && (resultRecord[entryItemSecondary.GBCode] = true);
          });
          for (var textPayload = "", numericValue = 0; numericValue < 50; numericValue++) {
            var padStartValue = String(Math.floor(10000000 * Math.random())).padStart(7, "0");
            if (!resultRecord[textPayload = selectedValueSecondary + padStartValue]) break;
          }
          ("edit" === resultValue ? componentInstanceSecondary.EditForm : componentInstanceSecondary.AddForm).setFieldsValue({
            GBCode: textPayload
          });
        } else __message.error(componentInstanceSecondary.$t("configComponent.video.GBPrefixInvalid"), 3);
      } else __message.error(componentInstanceSecondary.$t("configComponent.video.GBGenFail"), 3);
    }).catch(function (cellValue?: Value) {
      __message.error(componentInstanceSecondary.$t("loginPage.serverError"), 3);
    });
  }
  function loadAnalysisModels() {
    var componentInstanceTertiary = __state;
    return runTask(getTaskRuntime().mark(function resolveValue() {
      var localValue: Value;
      return getTaskRuntime().wrap(function (prevValue?: Value) {
        for (;;) switch (prevValue.prev = prevValue.next) {
          case 0:
            return componentInstanceTertiary.loadingAnalysisModels = true, prevValue.prev = 1, prevValue.next = 4, videoApi.videoAnalysisModelList();
          case 4:
            if ((localValue = prevValue.sent).data && localValue.data.code === 0) {
              prevValue.next = 8;
              break;
            }
            return __message.error(localValue.data && localValue.data.msg ? localValue.data.msg : componentInstanceTertiary.$t("VideoAI.operationFailed")), prevValue.abrupt("return");
          case 8:
            componentInstanceTertiary.analysisModelList = localValue.data.list || [];
            componentInstanceTertiary.applyDefaultChannelModels();
            prevValue.next = 15;
            break;
          case 12:
            prevValue.prev = 12;
            prevValue.t0 = prevValue.catch(1);
            __message.error(componentInstanceTertiary.$t("VideoAI.operationFailed"));
          case 15:
            return prevValue.prev = 15, componentInstanceTertiary.loadingAnalysisModels = false, prevValue.finish(15);
          case 18:
          case "end":
            return prevValue.stop();
        }
      }, resolveValue, null, [[1, 12, 15, 18]]);
    }))();
  }
  function applyDefaultChannelModels() {
    var componentInstanceQuaternary = __state,
      derivedList = __state.enabledAnalysisModels.map(function (entryItemTertiary?: Value) {
        return entryItemTertiary.name;
      });
    __state.videoList.forEach(function (entryItemQuaternary?: Value) {
      entryItemQuaternary.AnalysisModelsConfigured || __setProperty(entryItemQuaternary, "AnalysisModels", derivedList.slice());
    });
  }
  function updateChannelModelSelection(rowValue: Value, sliceValue: Value) {
    __setProperty(rowValue, "AnalysisModels", sliceValue.slice());
  }
  function saveChannelModels(payloadValue: Value, fieldValueTertiary: Value, _extraArg3: Value, _extraArg4: Value, _extraArg5: Value, _extraArg6: Value, _extraArg7: Value, _extraArg8: Value) {
    var currentFieldValueSecondary = arguments,
      componentInstanceQuinary = __state;
    return runTask(getTaskRuntime().mark(function resolveValueSecondary() {
      var currentFieldValueTertiary: Value, currentFieldValueQuaternary: Value, currentFieldValueQuinary: Value, currentFieldValueSenary: Value, currentFieldValueSeptenary: Value;
      return getTaskRuntime().wrap(function (loopCursor?: Value) {
        for (;;) switch (loopCursor.prev = loopCursor.next) {
          case 0:
            return currentFieldValueTertiary = !(currentFieldValueSecondary.length > 2 && void 0 !== currentFieldValueSecondary[2]) || currentFieldValueSecondary[2], currentFieldValueQuaternary = new Set(componentInstanceQuinary.enabledAnalysisModels.map(function (entryItemQuinary?: Value) {
              return entryItemQuinary.name;
            })), currentFieldValueQuinary = (fieldValueTertiary || []).filter(function (entryItemSenary?: Value) {
              return currentFieldValueQuaternary.has(entryItemSenary);
            }), loopCursor.prev = 3, loopCursor.next = 6, videoApi.videoAnalysisChannelModels({
              uuid: payloadValue,
              models: currentFieldValueQuinary
            });
          case 6:
            if (!(currentFieldValueSenary = loopCursor.sent).data || currentFieldValueSenary.data.code !== 0) {
              loopCursor.next = 14;
              break;
            }
            return (currentFieldValueSeptenary = componentInstanceQuinary.videoList.find(function (entryItemSeptenary?: Value) {
              return entryItemSeptenary.uuid === payloadValue;
            })) && (__setProperty(currentFieldValueSeptenary, "AnalysisModels", currentFieldValueQuinary.slice()), __setProperty(currentFieldValueSeptenary, "SavedAnalysisModels", currentFieldValueQuinary.slice()), __setProperty(currentFieldValueSeptenary, "AnalysisModelsConfigured", true)), currentFieldValueTertiary && __message.success(componentInstanceQuinary.$t("VideoAI.saveSuccess")), loopCursor.abrupt("return", true);
          case 14:
            __message.error(currentFieldValueSenary.data && currentFieldValueSenary.data.msg ? currentFieldValueSenary.data.msg : componentInstanceQuinary.$t("VideoAI.operationFailed"));
          case 15:
            loopCursor.next = 20;
            break;
          case 17:
            loopCursor.prev = 17;
            loopCursor.t0 = loopCursor.catch(3);
            __message.error(componentInstanceQuinary.$t("VideoAI.operationFailed"));
          case 20:
            return loopCursor.abrupt("return", false);
          case 21:
          case "end":
            return loopCursor.stop();
        }
      }, resolveValueSecondary, null, [[3, 17]]);
    }))();
  }
  function goToEdit(requestConfig: Value) {
    __state.editUuid = requestConfig.uuid;
    var componentInstanceSenary = __state;
    __state.editVisible = true;
    __state.loadAnalysisModels();
    __state.IsRecord = requestConfig.IsRecord;
    __state.editAnalysisModels = (requestConfig.AnalysisModels || []).slice();
    __message.loading(__state.$t("monitor.loading"), 0.5);
    setTimeout(function () {
      componentInstanceSenary.EditForm.setFieldsValue({
        name: requestConfig.Name,
        ip: requestConfig.ip,
        port: requestConfig.port.toString(),
        user: requestConfig.user,
        password: requestConfig.password,
        RtspUrl: requestConfig.url,
        RecordInter: requestConfig.RecordInter.toString(),
        GBCode: requestConfig.GBCode,
        GBEnable: requestConfig.GBEnable === 1,
        GBCodec: requestConfig.GBCodec || "h264"
      });
    }, 500);
  }
  function editVideoAction(_extraArg1: Value, _extraArg2: Value, _extraArg3: Value, _extraArg4: Value, _extraArg5: Value, _extraArg6: Value, _extraArg7: Value, _extraArg8: Value) {
    var componentInstanceSeptenary = __state,
      componentInstanceOctonary = __state;
    __state.EditForm.validateFields(function (fieldValueQuaternary?: Value, _extraArg2?: Value, _extraArg3?: Value, _extraArg4?: Value, _extraArg5?: Value, _extraArg6?: Value, _extraArg7?: Value, _extraArg8?: Value) {
      if (!fieldValueQuaternary) {
        if (componentInstanceSeptenary.EditForm.getFieldValue("GBEnable") && !componentInstanceSeptenary.EditForm.getFieldValue("GBCode")) return void __message.warning(componentInstanceOctonary.$t("configComponent.video.GBCodeRequired"), 3);
        componentInstanceOctonary.savingEditVideo = true;
        var uuidRecord: Record<string, Value> = {
          uuid: componentInstanceOctonary.editUuid,
          data: {
            name: componentInstanceSeptenary.EditForm.getFieldValue("name"),
            ip: componentInstanceSeptenary.EditForm.getFieldValue("ip") || "",
            port: parseInt(componentInstanceSeptenary.EditForm.getFieldValue("port")) || 0,
            user: componentInstanceSeptenary.EditForm.getFieldValue("user"),
            password: componentInstanceSeptenary.EditForm.getFieldValue("password"),
            StreamURL: componentInstanceSeptenary.EditForm.getFieldValue("RtspUrl"),
            IsRecord: componentInstanceSeptenary.EditForm.getFieldValue("IsRecord") ? 1 : 2,
            RecordInter: parseInt(componentInstanceSeptenary.EditForm.getFieldValue("RecordInter")),
            GBCode: componentInstanceSeptenary.EditForm.getFieldValue("GBCode") || "",
            GBEnable: componentInstanceSeptenary.EditForm.getFieldValue("GBEnable") ? 1 : 0,
            GBCodec: componentInstanceSeptenary.EditForm.getFieldValue("GBCodec") || "h264"
          }
        };
        videoApi.editVideo(uuidRecord).then(function (_extraArg1?: Value, _extraArg2?: Value, _extraArg3?: Value, _extraArg4?: Value, _extraArg5?: Value, _extraArg6?: Value, _extraArg7?: Value, _extraArg8?: Value) {
          var resolvedValue = runTask(getTaskRuntime().mark(function resolveValueTertiary(responseSecondary?: Value) {
            return getTaskRuntime().wrap(function (loopCursorSecondary?: Value) {
              for (;;) switch (loopCursorSecondary.prev = loopCursorSecondary.next) {
                case 0:
                  if (responseSecondary.data.code != 0) {
                    loopCursorSecondary.next = 12;
                    break;
                  }
                  return loopCursorSecondary.next = 3, componentInstanceOctonary.saveChannelModels(componentInstanceOctonary.editUuid, componentInstanceOctonary.editAnalysisModels, false);
                case 3:
                  if (loopCursorSecondary.sent) {
                    loopCursorSecondary.next = 7;
                    break;
                  }
                  return componentInstanceOctonary.getSystemVideoList(), loopCursorSecondary.abrupt("return");
                case 7:
                  componentInstanceOctonary.getSystemVideoList();
                  __message.success(componentInstanceOctonary.$t("alarm.trigger.EditSuccess"));
                  componentInstanceOctonary.editVisible = false;
                  loopCursorSecondary.next = 13;
                  break;
                case 12:
                  __message.error(componentInstanceOctonary.$t("VideoManager.EditFailed"));
                case 13:
                case "end":
                  return loopCursorSecondary.stop();
              }
            }, resolveValueTertiary);
          }));
          return function (fieldValueQuinary?: Value, _extraArg2?: Value, _extraArg3?: Value, _extraArg4?: Value, _extraArg5?: Value, _extraArg6?: Value, _extraArg7?: Value, _extraArg8?: Value) {
            return resolvedValue.apply(__state, arguments as Value);
          };
        }()).catch(function () {
          __message.error(componentInstanceOctonary.$t("VideoManager.EditFailed"));
        }).finally(function () {
          componentInstanceOctonary.savingEditVideo = false;
        });
      }
    });
  }
  function AddVideoAction() {
    var componentInstanceNonary = __state,
      componentInstanceDenary = __state;
    __state.AddForm.validateFields(function (fieldValueSenary?: Value) {
      if (!fieldValueSenary) {
        if (componentInstanceNonary.AddForm.getFieldValue("GBEnable") && !componentInstanceNonary.AddForm.getFieldValue("GBCode")) return void __message.warning(componentInstanceNonary.$t("configComponent.video.GBCodeRequired"), 3);
        var entityRecord: Record<string, Value> = {
          name: componentInstanceNonary.AddForm.getFieldValue("name"),
          ip: componentInstanceNonary.AddForm.getFieldValue("ip"),
          port: parseInt(componentInstanceNonary.AddForm.getFieldValue("port")),
          user: componentInstanceNonary.AddForm.getFieldValue("user"),
          password: componentInstanceNonary.AddForm.getFieldValue("password"),
          url: componentInstanceNonary.AddForm.getFieldValue("RtspUrl"),
          IsRecord: componentInstanceNonary.AddForm.getFieldValue("IsRecord") ? 1 : 2,
          RecordInter: parseInt(componentInstanceNonary.AddForm.getFieldValue("RecordInter")),
          GBCode: componentInstanceNonary.AddForm.getFieldValue("GBCode") || "",
          GBEnable: componentInstanceNonary.AddForm.getFieldValue("GBEnable") ? 1 : 0,
          GBCodec: componentInstanceNonary.AddForm.getFieldValue("GBCodec") || "h264"
        };
        videoApi.addVideo(entityRecord).then(function (responseTertiary?: Value) {
          responseTertiary.data.code == 0 ? (componentInstanceDenary.getSystemVideoList(), componentInstanceDenary.addVisible = false) : __message.success(componentInstanceDenary.$t("alarm.trigger.AddFailed"));
        });
      }
    });
  }
  function getSystemVideoList() {
    var componentInstanceAuxiliary = __state;
    componentInstanceAuxiliary.messageShowLoad = true;
    componentInstanceAuxiliary.videoList = [];
    videoApi.getVideoList().then(function (responseQuaternary?: Value) {
      if (null != responseQuaternary.data.list) {
        for (var resultRecordSecondary: Value = {}, numericValueSecondary = 0; numericValueSecondary < responseQuaternary.data.list.length; numericValueSecondary++) {
          resultRecordSecondary.key = responseQuaternary.data.list[numericValueSecondary].Uuid;
          resultRecordSecondary.ip = responseQuaternary.data.list[numericValueSecondary].Ip;
          resultRecordSecondary.Name = responseQuaternary.data.list[numericValueSecondary].Name;
          resultRecordSecondary.port = responseQuaternary.data.list[numericValueSecondary].Port;
          resultRecordSecondary.password = responseQuaternary.data.list[numericValueSecondary].Password;
          resultRecordSecondary.user = responseQuaternary.data.list[numericValueSecondary].User;
          resultRecordSecondary.status = responseQuaternary.data.list[numericValueSecondary].Status;
          resultRecordSecondary.uuid = responseQuaternary.data.list[numericValueSecondary].Uuid;
          resultRecordSecondary.url = responseQuaternary.data.list[numericValueSecondary].StreamURL;
          resultRecordSecondary.isUsed = responseQuaternary.data.list[numericValueSecondary].IsUsed;
          resultRecordSecondary.uuid = responseQuaternary.data.list[numericValueSecondary].Uuid;
          resultRecordSecondary.IsRecord = responseQuaternary.data.list[numericValueSecondary].IsRecord == 1;
          resultRecordSecondary.RecordInter = responseQuaternary.data.list[numericValueSecondary].RecordInter;
          resultRecordSecondary.GBCode = responseQuaternary.data.list[numericValueSecondary].GBCode || "";
          resultRecordSecondary.GBEnable = responseQuaternary.data.list[numericValueSecondary].GBEnable || 0;
          resultRecordSecondary.GBCodec = responseQuaternary.data.list[numericValueSecondary].GBCodec || "h264";
          resultRecordSecondary.isLocalCamera = (responseQuaternary.data.list[numericValueSecondary].StreamURL || "").indexOf("localcam://") === 0;
          resultRecordSecondary.AnalysisModelsConfigured = !!responseQuaternary.data.list[numericValueSecondary].AnalysisModelsConfigured;
          resultRecordSecondary.SavedAnalysisModels = (responseQuaternary.data.list[numericValueSecondary].AnalysisModels || []).slice();
          resultRecordSecondary.AnalysisModels = resultRecordSecondary.AnalysisModelsConfigured ? resultRecordSecondary.SavedAnalysisModels.slice() : componentInstanceAuxiliary.enabledAnalysisModels.map(function (entryItemOctonary?: Value) {
            return entryItemOctonary.name;
          });
          componentInstanceAuxiliary.videoList.push(resultRecordSecondary);
          resultRecordSecondary = {};
        }
        componentInstanceAuxiliary.applyDefaultChannelModels();
      }
      componentInstanceAuxiliary.messageShowLoad = false;
    }).catch(function (fieldValueSeptenary?: Value) {
      componentInstanceAuxiliary.messageShowLoad = false;
    });
  }
  function showModal() {
    __state.visible = true;
  }
  function selectVideo(fieldValueOctonary: Value, fieldValueNonary: Value, fieldValueDenary: Value) {
    var textPayloadSecondary = "";
    textPayloadSecondary = fieldValueOctonary == 1 ? webrtcStreamUtils.buildWebrtcStreamUrl(__state.videoServer, fieldValueNonary) : fieldValueNonary;
    __state.$emit("onSelectVideo", {
      type: fieldValueOctonary,
      key: fieldValueNonary,
      url: textPayloadSecondary,
      name: fieldValueDenary
    });
    __state.visible = false;
  }
  function delVideo(fieldValueAuxiliary: Value) {
    var componentInstanceAlternate = __state,
      uuidRecordSecondary: Record<string, Value> = {
        uuid: fieldValueAuxiliary
      };
    videoApi.delVideo(uuidRecordSecondary).then(function (responseQuinary?: Value) {
      responseQuinary.data.code == 0 ? (componentInstanceAlternate.getSystemVideoList(), __message.success(componentInstanceAlternate.$t("component.systemImageModel.delImageSuccess"))) : __message.error(componentInstanceAlternate.$t("component.systemImageModel.delImageFailed"));
    });
  }
  function StopOrStartVideo(fieldValueAlternate: Value, fieldValueBackup: Value) {
    var componentInstanceBackup = __state,
      uuidRecordTertiary: Record<string, Value> = {
        uuid: fieldValueBackup,
        data: {
          IsUsed: fieldValueAlternate
        }
      };
    videoApi.setVideoStopOrStart(uuidRecordTertiary).then(function (responseSenary?: Value) {
      responseSenary.data.code == 0 ? (componentInstanceBackup.getSystemVideoList(), __message.success(componentInstanceBackup.$t("monitor.OptResultSuccess"))) : __message.success(componentInstanceBackup.$t("monitor.OptResultFailed"));
    });
  }
  function handleCancel() {
    __state.visible = false;
  }
  function openLocalCameraModal() {
    __state.localCameraVisible = true;
    __state.localCameraForm.resetFields();
    __state.selectedLocalDevice = null;
    __state.localCameraNameEdited = false;
    __state.localRecordEnabled = false;
    __state.loadLocalCameras();
  }
  function loadLocalCameras() {
    var cachedComponentState = __state;
    return runTask(getTaskRuntime().mark(function resolveValueQuaternary() {
      var currentFieldValueOctonary: Value;
      return getTaskRuntime().wrap(function (loopCursorTertiary?: Value) {
        for (;;) switch (loopCursorTertiary.prev = loopCursorTertiary.next) {
          case 0:
            return cachedComponentState.loadingLocalCameras = true, loopCursorTertiary.prev = 1, loopCursorTertiary.next = 4, videoApi.getLocalCameras();
          case 4:
            (currentFieldValueOctonary = loopCursorTertiary.sent).data && currentFieldValueOctonary.data.code === 0 ? (cachedComponentState.localCameraList = currentFieldValueOctonary.data.list || [], !cachedComponentState.selectedLocalDevice && cachedComponentState.localCameraList.length && cachedComponentState.selectLocalDevice(cachedComponentState.localCameraList[0])) : __message.error(currentFieldValueOctonary.data && currentFieldValueOctonary.data.msg ? currentFieldValueOctonary.data.msg : cachedComponentState.$t("VideoAI.operationFailed"));
            loopCursorTertiary.next = 11;
            break;
          case 8:
            loopCursorTertiary.prev = 8;
            loopCursorTertiary.t0 = loopCursorTertiary.catch(1);
            __message.error(cachedComponentState.$t("VideoAI.operationFailed"));
          case 11:
            return loopCursorTertiary.prev = 11, cachedComponentState.loadingLocalCameras = false, loopCursorTertiary.finish(11);
          case 14:
          case "end":
            return loopCursorTertiary.stop();
        }
      }, resolveValueQuaternary, null, [[1, 8, 11, 14]]);
    }))();
  }
  function selectLocalDevice(recordItemSecondary: Value) {
    __state.selectedLocalDevice = recordItemSecondary;
    recordItemSecondary && !__state.localCameraNameEdited && __state.localCameraForm.setFieldsValue({
      name: recordItemSecondary.name || recordItemSecondary.id
    });
  }
  function onLocalCameraNameChange() {
    __state.localCameraNameEdited = true;
  }
  function selectLocalCameraRow(fieldValueCached: Value) {
    var componentInstanceCandidate = __state;
    return {
      on: {
        click: function () {
          return componentInstanceCandidate.selectLocalDevice(fieldValueCached);
        }
      }
    };
  }
  function localCameraRowClassName(recordData: Value) {
    return __state.selectedLocalDevice && __state.selectedLocalDevice.id === recordData.id ? "local-camera-row-selected" : "";
  }
  function addLocalCameraAction() {
    var componentInstanceCaptured = __state;
    __state.selectedLocalDevice ? __state.localCameraForm.validateFields(function (fieldValueCandidate?: Value, recordItem?: Value) {
      if (!fieldValueCandidate) {
        var derivedListSecondary = (recordItem.resolution || "640x480").split("x"),
          nameRecord: Record<string, Value> = {
            Name: recordItem.name,
            DeviceID: componentInstanceCaptured.selectedLocalDevice.id,
            Width: parseInt(derivedListSecondary[0], 10) || 640,
            Height: parseInt(derivedListSecondary[1], 10) || 480,
            FPS: Number(recordItem.fps) || 25,
            Kbps: Number(recordItem.kbps) || 0,
            IsRecord: recordItem.IsRecord ? 1 : 2,
            RecordInter: recordItem.IsRecord && Number(recordItem.RecordInter) || 60
          };
        componentInstanceCaptured.addingLocalCamera = true;
        videoApi.addLocalCamera(nameRecord).then(function (responseSeptenary?: Value) {
          responseSeptenary.data && responseSeptenary.data.code === 0 ? (componentInstanceCaptured.localCameraVisible = false, componentInstanceCaptured.getSystemVideoList(), __message.success(componentInstanceCaptured.$t("configComponent.video.LocalCameraAddSuccess"))) : __message.error(responseSeptenary.data && responseSeptenary.data.msg ? responseSeptenary.data.msg : componentInstanceCaptured.$t("alarm.trigger.AddFailed"));
        }).catch(function () {
          __message.error(componentInstanceCaptured.$t("alarm.trigger.AddFailed"));
        }).finally(function () {
          componentInstanceCaptured.addingLocalCamera = false;
        });
      }
    }) : __message.warning(__state.$t("configComponent.video.LocalCameraSelectDevice"));
  }
  function setVideoRecord(recordInfo: Value, fieldValueCaptured: Value) {
    var componentInstanceCombined = __state;
    videoApi.setVideoRecord({
      uuid: recordInfo.uuid,
      IsRecord: fieldValueCaptured,
      RecordInter: Number(recordInfo.RecordInter) || 60
    }).then(function (responseOctonary?: Value) {
      responseOctonary.data && responseOctonary.data.code === 0 ? (componentInstanceCombined.getSystemVideoList(), __message.success(componentInstanceCombined.$t("monitor.OptResultSuccess"))) : __message.error(componentInstanceCombined.$t("monitor.OptResultFailed"));
    }).catch(function () {
      __message.error(componentInstanceCombined.$t("monitor.OptResultFailed"));
    });
  }
  const __state: Record<string, Value> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return __refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return __eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => __createLegacyForm() }; }, 
    get editVisible() {return editVisible.value;},
    set editVisible(v: Value) {editVisible.value = v;},
    get radioValue() {return radioValue.value;},
    set radioValue(v: Value) {radioValue.value = v;},
    get visible() {return visible.value;},
    set visible(v: Value) {visible.value = v;},
    get addVisible() {return addVisible.value;},
    set addVisible(v: Value) {addVisible.value = v;},
    get messageShowLoad() {return messageShowLoad.value;},
    set messageShowLoad(v: Value) {messageShowLoad.value = v;},
    get videoList() {return videoList.value;},
    set videoList(v: Value) {videoList.value = v;},
    get analysisModelList() {return analysisModelList.value;},
    set analysisModelList(v: Value) {analysisModelList.value = v;},
    get loadingAnalysisModels() {return loadingAnalysisModels.value;},
    set loadingAnalysisModels(v: Value) {loadingAnalysisModels.value = v;},
    get savingEditVideo() {return savingEditVideo.value;},
    set savingEditVideo(v: Value) {savingEditVideo.value = v;},
    get editAnalysisModels() {return editAnalysisModels.value;},
    set editAnalysisModels(v: Value) {editAnalysisModels.value = v;},
    get editUuid() {return editUuid.value;},
    set editUuid(v: Value) {editUuid.value = v;},
    get IsRecord() {return IsRecord.value;},
    set IsRecord(v: Value) {IsRecord.value = v;},
    get localCameraVisible() {return localCameraVisible.value;},
    set localCameraVisible(v: Value) {localCameraVisible.value = v;},
    get loadingLocalCameras() {return loadingLocalCameras.value;},
    set loadingLocalCameras(v: Value) {loadingLocalCameras.value = v;},
    get addingLocalCamera() {return addingLocalCamera.value;},
    set addingLocalCamera(v: Value) {addingLocalCamera.value = v;},
    get localCameraList() {return localCameraList.value;},
    set localCameraList(v: Value) {localCameraList.value = v;},
    get selectedLocalDevice() {return selectedLocalDevice.value;},
    set selectedLocalDevice(v: Value) {selectedLocalDevice.value = v;},
    get localCameraNameEdited() {return localCameraNameEdited.value;},
    set localCameraNameEdited(v: Value) {localCameraNameEdited.value = v;},
    get localRecordEnabled() {return localRecordEnabled.value;},
    set localRecordEnabled(v: Value) {localRecordEnabled.value = v;},
    get localResolutionOptions() {return localResolutionOptions.value;},
    set localResolutionOptions(v: Value) {localResolutionOptions.value = v;},
    get localCameraColumns() {return localCameraColumns.value;},
    set localCameraColumns(v: Value) {localCameraColumns.value = v;},
    get columns() {return columns.value;},
    set columns(v: Value) {columns.value = v;},
    get pagination() {return pagination.value;},
    set pagination(v: Value) {pagination.value = v;},
    get AddForm() {return AddForm;},
    get EditForm() {return EditForm;},
    get localCameraForm() {return localCameraForm;},
    get videoServer() {return videoServer.value;},
    get enabledAnalysisModels() {return enabledAnalysisModels.value;},
    validateEditIp: validateEditIp,
    validateEditPort: validateEditPort,
    onGBEnableChange: onGBEnableChange,
    genGBCode: genGBCode,
    loadAnalysisModels: loadAnalysisModels,
    applyDefaultChannelModels: applyDefaultChannelModels,
    updateChannelModelSelection: updateChannelModelSelection,
    saveChannelModels: saveChannelModels,
    goToEdit: goToEdit,
    editVideoAction: editVideoAction,
    AddVideoAction: AddVideoAction,
    getSystemVideoList: getSystemVideoList,
    showModal: showModal,
    selectVideo: selectVideo,
    delVideo: delVideo,
    StopOrStartVideo: StopOrStartVideo,
    handleCancel: handleCancel,
    openLocalCameraModal: openLocalCameraModal,
    loadLocalCameras: loadLocalCameras,
    selectLocalDevice: selectLocalDevice,
    onLocalCameraNameChange: onLocalCameraNameChange,
    selectLocalCameraRow: selectLocalCameraRow,
    localCameraRowClassName: localCameraRowClassName,
    addLocalCameraAction: addLocalCameraAction,
    setVideoRecord: setVideoRecord
  };
  const __refsList: Record<string, Value> = {};
  const __refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = __refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && __refsList[key]) {__refsList[key].value = value;return true;}return false;} });
  const __i18nProxy: Value = { get locale() { return __locale.value; }, set locale(v: Value) { __locale.value = v; }, t: (...args: Value[]) => (__t as Value)(...args) };
  editVisible.value = false;
  radioValue.value = 1;
  visible.value = false;
  addVisible.value = false;
  messageShowLoad.value = false;
  videoList.value = [];
  analysisModelList.value = [];
  loadingAnalysisModels.value = false;
  savingEditVideo.value = false;
  editAnalysisModels.value = [];
  editUuid.value = "";
  IsRecord.value = false;
  localCameraVisible.value = false;
  loadingLocalCameras.value = false;
  addingLocalCamera.value = false;
  localCameraList.value = [];
  selectedLocalDevice.value = null;
  localCameraNameEdited.value = false;
  localRecordEnabled.value = false;
  localResolutionOptions.value = ["320x240", "640x480", "1280x720", "1920x1080"];
  localCameraColumns.value = [{
    width: "68%",
    dataIndex: "name",
    scopedSlots: {
      customRender: "deviceName",
      title: "configComponent.video.LocalCameraDeviceName"
    }
  }, {
    width: "32%",
    dataIndex: "path",
    scopedSlots: {
      customRender: "devicePath",
      title: "configComponent.video.LocalCameraDevicePath"
    }
  }];
  columns.value = [{
    width: "10%",
    slotName: "configComponent.video.TableVideoName",
    scopedSlots: {
      customRender: "Name",
      title: "configComponent.video.TableVideoName"
    },
    dataIndex: "Name"
  }, {
    slotName: "configComponent.video.TableVideoIP",
    width: "10%",
    scopedSlots: {
      customRender: "IP",
      title: "configComponent.video.TableVideoIP"
    },
    dataIndex: "ip"
  }, {
    slotName: "configComponent.video.TableVideoPort",
    width: "5%",
    scopedSlots: {
      customRender: "Port",
      title: "configComponent.video.TableVideoPort"
    },
    dataIndex: "port"
  }, {
    slotName: "configComponent.video.GBCode",
    width: "13%",
    scopedSlots: {
      customRender: "GBCode",
      title: "configComponent.video.GBCode"
    },
    dataIndex: "GBCode"
  }, {
    slotName: "configComponent.video.TableVideoUser",
    width: "10%",
    scopedSlots: {
      customRender: "User",
      title: "configComponent.video.TableVideoUser"
    },
    dataIndex: "user"
  }, {
    slotName: "configComponent.video.TableVideoPassword",
    width: "10%",
    scopedSlots: {
      customRender: "Password",
      title: "configComponent.video.TableVideoPassword"
    },
    dataIndex: "password"
  }, {
    slotName: "configComponent.video.TableVideoStatus",
    width: "5%",
    scopedSlots: {
      customRender: "Status",
      title: "configComponent.video.TableVideoStatus"
    },
    dataIndex: "status"
  }, {
    slotName: "VideoAI.channelModels",
    width: "22%",
    scopedSlots: {
      customRender: "Models",
      title: "VideoAI.channelModels"
    }
  }, {
    slotName: "configComponent.video.TableVideoOpt",
    width: "20%",
    scopedSlots: {
      customRender: "Opt",
      title: "configComponent.video.TableVideoOpt"
    }
  }];
  pagination.value = {
    pageSize: 15,
    showSizeChanger: true
  };
  (AddForm as unknown as {setInitialValues(v: Record<string, unknown>): void;}).setInitialValues({ "GBCodec": 'h264' });
  (EditForm as unknown as {setInitialValues(v: Record<string, unknown>): void;}).setInitialValues({ "GBCodec": 'h264' });
  (localCameraForm as unknown as {setInitialValues(v: Record<string, unknown>): void;}).setInitialValues({ "resolution": '640x480', "fps": 25, "kbps": 0, "IsRecord": false, "RecordInter": 60 });
  __onMounted(function () {
    __state.getSystemVideoList();
    __state.loadAnalysisModels();
    __state._justMounted = true;
  });
  __onActivated(function () {
    var componentInstance = __state;
    __state._justMounted ? __state._justMounted = false : __state.loadAnalysisModels().then(function () {
      return componentInstance.getSystemVideoList();
    });
  });
  (() => {

  })();

  return {
    __getPath,
    __route,
    __router,
    __t,
    __te,
    __locale,
    __vuex,
    __form_ref_AddForm,
    __form_ref_EditForm,
    __form_ref_localCameraForm,
    AddForm,
    EditForm,
    localCameraForm,
    editVisible,
    radioValue,
    visible,
    addVisible,
    messageShowLoad,
    videoList,
    analysisModelList,
    loadingAnalysisModels,
    savingEditVideo,
    editAnalysisModels,
    editUuid,
    IsRecord,
    localCameraVisible,
    loadingLocalCameras,
    addingLocalCamera,
    localCameraList,
    selectedLocalDevice,
    localCameraNameEdited,
    localRecordEnabled,
    localResolutionOptions,
    localCameraColumns,
    columns,
    pagination,
    videoServer,
    enabledAnalysisModels,
    validateEditIp,
    validateEditPort,
    onGBEnableChange,
    genGBCode,
    loadAnalysisModels,
    applyDefaultChannelModels,
    updateChannelModelSelection,
    saveChannelModels,
    goToEdit,
    editVideoAction,
    AddVideoAction,
    getSystemVideoList,
    showModal,
    selectVideo,
    delVideo,
    StopOrStartVideo,
    handleCancel,
    openLocalCameraModal,
    loadLocalCameras,
    selectLocalDevice,
    onLocalCameraNameChange,
    selectLocalCameraRow,
    localCameraRowClassName,
    addLocalCameraAction,
    setVideoRecord,
    __refsList,
    __refs,
    __i18nProxy,
    __state,
  };
}

/* eslint-disable */
// Extracted setup logic for frontend/src/views/video/VideoList.vue
import { ref, computed, watch, provide, onMounted, onActivated, onBeforeUnmount, onUnmounted, onUpdated, onDeactivated, nextTick } from "vue";
import { useRoute, useRouter, onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat } from "@/composables/usePiniaCompat";
import { message, confirm, notification } from "@/utils/feedback";
import { eventBus } from "@/utils/event-bus";
import { createLegacyForm } from "@/composables/useForm";
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
import { mergeRecords } from "@/utils/common/collection";
import * as videoApi from "@/api/services/VideoApi";
import * as webrtcStreamUtils from "@/utils/modules/WebrtcStreamUtils";
import * as systemApi from "@/api/services/SystemApi";
import type { DynamicValue } from "@/types/dynamic";
type Value = ReturnType<typeof JSON.parse>;
import { setProperty as __setProperty, deleteProperty as __deleteProperty } from "@/utils/common/collection";
import { isSuccessCode } from "@/utils/response";

export function useVideoVideoListLogic(__emitDecl?: Value) {
  function __getPath(obj: Value, pathValue: string): Value {const parts: DynamicValue = pathValue.split(".");let cur: DynamicValue = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
  const __route: DynamicValue = useRoute();
  const __router: DynamicValue = useRouter();
  const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
  const __vuex: DynamicValue = createPiniaCompat();
  const __form_ref_AddForm: DynamicValue = ref(null);
  const __form_ref_EditForm: DynamicValue = ref(null);
  const __form_ref_localCameraForm: DynamicValue = ref(null);
  const AddForm: DynamicValue = createLegacyForm({ formRef: __form_ref_AddForm }) as unknown as Record<string, Value>;
  const EditForm: DynamicValue = createLegacyForm({ formRef: __form_ref_EditForm }) as unknown as Record<string, Value>;
  const localCameraForm: DynamicValue = createLegacyForm({ formRef: __form_ref_localCameraForm }) as unknown as Record<string, Value>;
  const editVisible: DynamicValue = ref<Value>(undefined);
  const radioValue: DynamicValue = ref<Value>(undefined);
  const visible: DynamicValue = ref<Value>(undefined);
  const addVisible: DynamicValue = ref<Value>(undefined);
  const messageShowLoad: DynamicValue = ref<Value>(undefined);
  const videoList: DynamicValue = ref<Value>(undefined);
  const analysisModelList: DynamicValue = ref<Value>(undefined);
  const loadingAnalysisModels: DynamicValue = ref<Value>(undefined);
  const savingEditVideo: DynamicValue = ref<Value>(undefined);
  const editAnalysisModels: DynamicValue = ref<Value>(undefined);
  const editUuid: DynamicValue = ref<Value>(undefined);
  const IsRecord: DynamicValue = ref<Value>(undefined);
  const localCameraVisible: DynamicValue = ref<Value>(undefined);
  const loadingLocalCameras: DynamicValue = ref<Value>(undefined);
  const addingLocalCamera: DynamicValue = ref<Value>(undefined);
  const localCameraList: DynamicValue = ref<Value>(undefined);
  const selectedLocalDevice: DynamicValue = ref<Value>(undefined);
  const localCameraNameEdited: DynamicValue = ref<Value>(undefined);
  const localRecordEnabled: DynamicValue = ref<Value>(undefined);
  const localResolutionOptions: DynamicValue = ref<Value>(undefined);
  const localCameraColumns: DynamicValue = ref<Value>(undefined);
  const columns: DynamicValue = ref<Value>(undefined);
  const pagination: DynamicValue = ref<Value>(undefined);
  const videoServer: DynamicValue = computed(() => __vuex.state["setting"]["videoServer"]);
  const enabledAnalysisModels: DynamicValue = computed(function () {
    return state.analysisModelList.filter(function (entryItem?: Value) {
      return entryItem.enabled;
    });
  });
  function validateEditIp(fieldValue?: DynamicValue, itemValue?: Value, fieldValue2?: DynamicValue) {
    (state.EditForm.getFieldValue("RtspUrl") || "").indexOf("localcam://") !== 0 ? null != itemValue && "" !== String(itemValue).trim() ? fieldValue2() : fieldValue2(new Error(state.$t("configComponent.video.TableVideoIP") + " is required")) : fieldValue2();
  }
  function validateEditPort(fieldValue: Value, entryValue: Value, dataValue: Value) {
    (state.EditForm.getFieldValue("RtspUrl") || "").indexOf("localcam://") !== 0 ? null != entryValue && "" !== String(entryValue).trim() ? dataValue() : dataValue(new Error(state.$t("configComponent.video.TableVideoPort") + " is required")) : dataValue();
  }
  function onGBEnableChange(optionValue: Value, inputValue: Value) {
    if (optionValue) {
      var selectedValue: DynamicValue = "edit" === inputValue ? state.EditForm : state.AddForm;
      selectedValue && selectedValue.getFieldValue && selectedValue.getFieldValue("GBCode") || state.genGBCode(inputValue);
    }
  }
  function genGBCode(resultValue: Value) {
    systemApi.getGb28181Data().then(function (response?: Value) {
      if (isSuccessCode(response.data.code) && response.data.result) {
        var endpointMap: DynamicValue = response.data.result.codePrefix || "";
        if (endpointMap.length == 13) {
          var resultRecord: Value = {};
          state.videoList.forEach(function (entryItem?: DynamicValue) {
            entryItem.GBCode && (resultRecord[entryItem.GBCode] = true);
          });
          for (var textPayload: DynamicValue = "", numericValue: DynamicValue = 0; numericValue < 50; numericValue++) {
            var padStartValue: DynamicValue = String(Math.floor(10000000 * Math.random())).padStart(7, "0");
            if (!resultRecord[textPayload = endpointMap + padStartValue]) break;
          }
          ("edit" === resultValue ? state.EditForm : state.AddForm).setFieldsValue({
            GBCode: textPayload
          });
        } else message.error(state.$t("configComponent.video.GBPrefixInvalid"), 3);
      } else message.error(state.$t("configComponent.video.GBGenFail"), 3);
    }).catch(function (cellValue?: Value) {
      message.error(state.$t("loginPage.serverError"), 3);
    });
  }
  function loadAnalysisModels() {
    return runTask(getTaskRuntime().mark(function resolveValue() {
      var localValue: Value;
      return getTaskRuntime().wrap(function (prevValue?: Value) {
        for (;;) switch (prevValue.prev = prevValue.next) {
          case 0:
            return state.loadingAnalysisModels = true, prevValue.prev = 1, prevValue.next = 4, videoApi.videoAnalysisModelList();
          case 4:
            if ((localValue = prevValue.sent).data && isSuccessCode(localValue.data.code)) {
              prevValue.next = 8;
              break;
            }
            return message.error(localValue.data && localValue.data.msg ? localValue.data.msg : state.$t("VideoAI.operationFailed")), prevValue.abrupt("return");
          case 8:
            state.analysisModelList = localValue.data.list || [];
            state.applyDefaultChannelModels();
            prevValue.next = 15;
            break;
          case 12:
            prevValue.prev = 12;
            prevValue.t0 = prevValue.catch(1);
            message.error(state.$t("VideoAI.operationFailed"));
          case 15:
            return prevValue.prev = 15, state.loadingAnalysisModels = false, prevValue.finish(15);
          case 18:
          case "end":
            return prevValue.stop();
        }
      }, resolveValue, null, [[1, 12, 15, 18]]);
    }))();
  }
  function applyDefaultChannelModels() {
      var derivedList: DynamicValue = state.enabledAnalysisModels.map(function (entryItem?: DynamicValue) {
        return entryItem.name;
      });
    state.videoList.forEach(function (entryItem?: DynamicValue) {
      entryItem.AnalysisModelsConfigured || __setProperty(entryItem, "AnalysisModels", derivedList.slice());
    });
  }
  function updateChannelModelSelection(rowValue: Value, sliceValue: Value) {
    __setProperty(rowValue, "AnalysisModels", sliceValue.slice());
  }
  function saveChannelModels(payloadValue: Value, fieldValue?: DynamicValue) {
    var fieldValue2: DynamicValue = arguments;
    return runTask(getTaskRuntime().mark(function resolveValue() {
      var fieldValue: DynamicValue, fieldValue2: DynamicValue, fieldValue3: DynamicValue, fieldValue4: DynamicValue, fieldValue5: DynamicValue;
      return getTaskRuntime().wrap(function (loopCursor?: Value) {
        for (;;) switch (loopCursor.prev = loopCursor.next) {
          case 0:
            return fieldValue = !(fieldValue2.length > 2 && void 0 !== fieldValue2[2]) || fieldValue2[2], fieldValue2 = new Set(state.enabledAnalysisModels.map(function (entryItem?: DynamicValue) {
              return entryItem.name;
            })), fieldValue3 = (fieldValue || []).filter(function (entryItem?: DynamicValue) {
              return fieldValue2.has(entryItem);
            }), loopCursor.prev = 3, loopCursor.next = 6, videoApi.videoAnalysisChannelModels({
              uuid: payloadValue,
              models: fieldValue3
            });
          case 6:
            if (!(fieldValue4 = loopCursor.sent).data || !isSuccessCode(fieldValue4.data.code)) {
              loopCursor.next = 14;
              break;
            }
            return (fieldValue5 = state.videoList.find(function (entryItem?: DynamicValue) {
              return entryItem.uuid === payloadValue;
            })) && (__setProperty(fieldValue5, "AnalysisModels", fieldValue3.slice()), __setProperty(fieldValue5, "SavedAnalysisModels", fieldValue3.slice()), __setProperty(fieldValue5, "AnalysisModelsConfigured", true)), fieldValue && message.success(state.$t("VideoAI.saveSuccess")), loopCursor.abrupt("return", true);
          case 14:
            message.error(fieldValue4.data && fieldValue4.data.msg ? fieldValue4.data.msg : state.$t("VideoAI.operationFailed"));
          case 15:
            loopCursor.next = 20;
            break;
          case 17:
            loopCursor.prev = 17;
            loopCursor.t0 = loopCursor.catch(3);
            message.error(state.$t("VideoAI.operationFailed"));
          case 20:
            return loopCursor.abrupt("return", false);
          case 21:
          case "end":
            return loopCursor.stop();
        }
      }, resolveValue, null, [[3, 17]]);
    }))();
  }
  function goToEdit(requestConfig: Value) {
    state.editUuid = requestConfig.uuid;
    state.editVisible = true;
    state.loadAnalysisModels();
    state.IsRecord = requestConfig.IsRecord;
    state.editAnalysisModels = (requestConfig.AnalysisModels || []).slice();
    message.loading(state.$t("monitor.loading"), 0.5);
    setTimeout(function () {
      state.EditForm.setFieldsValue({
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
  function editVideoAction() {
    state.EditForm.validateFields(function (fieldValue?: DynamicValue) {
      if (!fieldValue) {
        if (state.EditForm.getFieldValue("GBEnable") && !state.EditForm.getFieldValue("GBCode")) return void message.warning(state.$t("configComponent.video.GBCodeRequired"), 3);
        state.savingEditVideo = true;
        var uuidRecord: Record<string, Value> = {
          uuid: state.editUuid,
          data: {
            name: state.EditForm.getFieldValue("name"),
            ip: state.EditForm.getFieldValue("ip") || "",
            port: parseInt(state.EditForm.getFieldValue("port")) || 0,
            user: state.EditForm.getFieldValue("user"),
            password: state.EditForm.getFieldValue("password"),
            StreamURL: state.EditForm.getFieldValue("RtspUrl"),
            IsRecord: state.EditForm.getFieldValue("IsRecord") ? 1 : 2,
            RecordInter: parseInt(state.EditForm.getFieldValue("RecordInter")),
            GBCode: state.EditForm.getFieldValue("GBCode") || "",
            GBEnable: state.EditForm.getFieldValue("GBEnable") ? 1 : 0,
            GBCodec: state.EditForm.getFieldValue("GBCodec") || "h264"
          }
        };
        videoApi.editVideo(uuidRecord).then(function () {
          var resolvedValue: DynamicValue = runTask(getTaskRuntime().mark(function resolveValue(response?: DynamicValue) {
            return getTaskRuntime().wrap(function (loopCursor?: DynamicValue) {
              for (;;) switch (loopCursor.prev = loopCursor.next) {
                case 0:
                  if (!isSuccessCode(response.data.code)) {
                    loopCursor.next = 12;
                    break;
                  }
                  return loopCursor.next = 3, state.saveChannelModels(state.editUuid, state.editAnalysisModels, false);
                case 3:
                  if (loopCursor.sent) {
                    loopCursor.next = 7;
                    break;
                  }
                  return state.getSystemVideoList(), loopCursor.abrupt("return");
                case 7:
                  state.getSystemVideoList();
                  message.success(state.$t("alarm.trigger.EditSuccess"));
                  state.editVisible = false;
                  loopCursor.next = 13;
                  break;
                case 12:
                  message.error(state.$t("VideoManager.EditFailed"));
                case 13:
                case "end":
                  return loopCursor.stop();
              }
            }, resolveValue);
          }));
          return function (fieldValue?: DynamicValue) {
            return resolvedValue.apply(state, arguments as Value);
          };
        }()).catch(function () {
          message.error(state.$t("VideoManager.EditFailed"));
        }).finally(function () {
          state.savingEditVideo = false;
        });
      }
    });
  }
  function AddVideoAction() {
    state.AddForm.validateFields(function (fieldValue?: DynamicValue) {
      if (!fieldValue) {
        if (state.AddForm.getFieldValue("GBEnable") && !state.AddForm.getFieldValue("GBCode")) return void message.warning(state.$t("configComponent.video.GBCodeRequired"), 3);
        var entityRecord: Record<string, Value> = {
          name: state.AddForm.getFieldValue("name"),
          ip: state.AddForm.getFieldValue("ip"),
          port: parseInt(state.AddForm.getFieldValue("port")),
          user: state.AddForm.getFieldValue("user"),
          password: state.AddForm.getFieldValue("password"),
          url: state.AddForm.getFieldValue("RtspUrl"),
          IsRecord: state.AddForm.getFieldValue("IsRecord") ? 1 : 2,
          RecordInter: parseInt(state.AddForm.getFieldValue("RecordInter")),
          GBCode: state.AddForm.getFieldValue("GBCode") || "",
          GBEnable: state.AddForm.getFieldValue("GBEnable") ? 1 : 0,
          GBCodec: state.AddForm.getFieldValue("GBCodec") || "h264"
        };
        videoApi.addVideo(entityRecord).then(function (response?: DynamicValue) {
          isSuccessCode(response.data.code) ? (state.getSystemVideoList(), state.addVisible = false) : message.success(state.$t("alarm.trigger.AddFailed"));
        });
      }
    });
  }
  function getSystemVideoList() {
    state.messageShowLoad = true;
    state.videoList = [];
    videoApi.getVideoList().then(function (response?: DynamicValue) {
      if (null != response.data.list) {
        for (var resultRecord: DynamicValue = {}, numericValue: DynamicValue = 0; numericValue < response.data.list.length; numericValue++) {
          resultRecord.key = response.data.list[numericValue].Uuid;
          resultRecord.ip = response.data.list[numericValue].Ip;
          resultRecord.Name = response.data.list[numericValue].Name;
          resultRecord.port = response.data.list[numericValue].Port;
          resultRecord.password = response.data.list[numericValue].Password;
          resultRecord.user = response.data.list[numericValue].User;
          resultRecord.status = response.data.list[numericValue].Status;
          resultRecord.uuid = response.data.list[numericValue].Uuid;
          resultRecord.url = response.data.list[numericValue].StreamURL;
          resultRecord.isUsed = response.data.list[numericValue].IsUsed;
          resultRecord.uuid = response.data.list[numericValue].Uuid;
          resultRecord.IsRecord = response.data.list[numericValue].IsRecord == 1;
          resultRecord.RecordInter = response.data.list[numericValue].RecordInter;
          resultRecord.GBCode = response.data.list[numericValue].GBCode || "";
          resultRecord.GBEnable = response.data.list[numericValue].GBEnable || 0;
          resultRecord.GBCodec = response.data.list[numericValue].GBCodec || "h264";
          resultRecord.isLocalCamera = (response.data.list[numericValue].StreamURL || "").indexOf("localcam://") === 0;
          resultRecord.AnalysisModelsConfigured = !!response.data.list[numericValue].AnalysisModelsConfigured;
          resultRecord.SavedAnalysisModels = (response.data.list[numericValue].AnalysisModels || []).slice();
          resultRecord.AnalysisModels = resultRecord.AnalysisModelsConfigured ? resultRecord.SavedAnalysisModels.slice() : state.enabledAnalysisModels.map(function (entryItem?: DynamicValue) {
            return entryItem.name;
          });
          state.videoList.push(resultRecord);
          resultRecord = {};
        }
        state.applyDefaultChannelModels();
      }
      state.messageShowLoad = false;
    }).catch(function (fieldValue?: DynamicValue) {
      state.messageShowLoad = false;
    });
  }
  function showModal() {
    state.visible = true;
  }
  function selectVideo(fieldValue?: DynamicValue, fieldValue2?: DynamicValue, fieldValue3?: DynamicValue) {
    var textPayload: DynamicValue = "";
    textPayload = fieldValue == 1 ? webrtcStreamUtils.buildWebrtcStreamUrl(state.videoServer, fieldValue2) : fieldValue2;
    state.$emit("onSelectVideo", {
      type: fieldValue,
      key: fieldValue2,
      url: textPayload,
      name: fieldValue3
    });
    state.visible = false;
  }
  function delVideo(fieldValue?: DynamicValue) {
      var uuidRecord: DynamicValue = {
        uuid: fieldValue
      };
    videoApi.delVideo(uuidRecord).then(function (response?: DynamicValue) {
      isSuccessCode(response.data.code) ? (state.getSystemVideoList(), message.success(state.$t("component.systemImageModel.delImageSuccess"))) : message.error(state.$t("component.systemImageModel.delImageFailed"));
    });
  }
  function StopOrStartVideo(fieldValue?: DynamicValue, fieldValue2?: DynamicValue) {
      var uuidRecord: DynamicValue = {
        uuid: fieldValue2,
        data: {
          IsUsed: fieldValue
        }
      };
    videoApi.setVideoStopOrStart(uuidRecord).then(function (response?: DynamicValue) {
      isSuccessCode(response.data.code) ? (state.getSystemVideoList(), message.success(state.$t("monitor.OptResultSuccess"))) : message.success(state.$t("monitor.OptResultFailed"));
    });
  }
  function handleCancel() {
    state.visible = false;
  }
  function openLocalCameraModal() {
    state.localCameraVisible = true;
    state.localCameraForm.resetFields();
    state.selectedLocalDevice = null;
    state.localCameraNameEdited = false;
    state.localRecordEnabled = false;
    state.loadLocalCameras();
  }
  function loadLocalCameras() {
    var cachedComponentState: DynamicValue = state;
    return runTask(getTaskRuntime().mark(function resolveValue() {
      var fieldValue: DynamicValue;
      return getTaskRuntime().wrap(function (loopCursor?: DynamicValue) {
        for (;;) switch (loopCursor.prev = loopCursor.next) {
          case 0:
            return cachedComponentState.loadingLocalCameras = true, loopCursor.prev = 1, loopCursor.next = 4, videoApi.getLocalCameras();
          case 4:
            (fieldValue = loopCursor.sent).data && isSuccessCode(fieldValue.data.code) ? (cachedComponentState.localCameraList = fieldValue.data.list || [], !cachedComponentState.selectedLocalDevice && cachedComponentState.localCameraList.length && cachedComponentState.selectLocalDevice(cachedComponentState.localCameraList[0])) : message.error(fieldValue.data && fieldValue.data.msg ? fieldValue.data.msg : cachedComponentState.$t("VideoAI.operationFailed"));
            loopCursor.next = 11;
            break;
          case 8:
            loopCursor.prev = 8;
            loopCursor.t0 = loopCursor.catch(1);
            message.error(cachedComponentState.$t("VideoAI.operationFailed"));
          case 11:
            return loopCursor.prev = 11, cachedComponentState.loadingLocalCameras = false, loopCursor.finish(11);
          case 14:
          case "end":
            return loopCursor.stop();
        }
      }, resolveValue, null, [[1, 8, 11, 14]]);
    }))();
  }
  function selectLocalDevice(recordItem?: DynamicValue) {
    state.selectedLocalDevice = recordItem;
    recordItem && !state.localCameraNameEdited && state.localCameraForm.setFieldsValue({
      name: recordItem.name || recordItem.id
    });
  }
  function onLocalCameraNameChange() {
    state.localCameraNameEdited = true;
  }
  function selectLocalCameraRow(fieldValue?: DynamicValue) {
    return {
      on: {
        click: function () {
          return state.selectLocalDevice(fieldValue);
        }
      }
    };
  }
  function localCameraRowClassName(recordData: Value) {
    return state.selectedLocalDevice && state.selectedLocalDevice.id === recordData.id ? "local-camera-row-selected" : "";
  }
  function addLocalCameraAction() {
    state.selectedLocalDevice ? state.localCameraForm.validateFields(function (fieldValue?: DynamicValue, recordItem?: Value) {
      if (!fieldValue) {
        var derivedList: DynamicValue = (recordItem.resolution || "640x480").split("x"),
          nameRecord: Record<string, Value> = {
            Name: recordItem.name,
            DeviceID: state.selectedLocalDevice.id,
            Width: parseInt(derivedList[0], 10) || 640,
            Height: parseInt(derivedList[1], 10) || 480,
            FPS: Number(recordItem.fps) || 25,
            Kbps: Number(recordItem.kbps) || 0,
            IsRecord: recordItem.IsRecord ? 1 : 2,
            RecordInter: recordItem.IsRecord && Number(recordItem.RecordInter) || 60
          };
        state.addingLocalCamera = true;
        videoApi.addLocalCamera(nameRecord).then(function (response?: DynamicValue) {
          response.data && isSuccessCode(response.data.code) ? (state.localCameraVisible = false, state.getSystemVideoList(), message.success(state.$t("configComponent.video.LocalCameraAddSuccess"))) : message.error(response.data && response.data.msg ? response.data.msg : state.$t("alarm.trigger.AddFailed"));
        }).catch(function () {
          message.error(state.$t("alarm.trigger.AddFailed"));
        }).finally(function () {
          state.addingLocalCamera = false;
        });
      }
    }) : message.warning(state.$t("configComponent.video.LocalCameraSelectDevice"));
  }
  function setVideoRecord(recordInfo: Value, fieldValue?: DynamicValue) {
    videoApi.setVideoRecord({
      uuid: recordInfo.uuid,
      IsRecord: fieldValue,
      RecordInter: Number(recordInfo.RecordInter) || 60
    }).then(function (response?: DynamicValue) {
      response.data && isSuccessCode(response.data.code) ? (state.getSystemVideoList(), message.success(state.$t("monitor.OptResultSuccess"))) : message.error(state.$t("monitor.OptResultFailed"));
    }).catch(function () {
      message.error(state.$t("monitor.OptResultFailed"));
    });
  }
  const state: Record<string, Value> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => createLegacyForm() }; }, 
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
  const refsList: Record<string, Value> = {};
  const refs: DynamicValue = new Proxy({}, { get(_target?: DynamicValue, key?: DynamicValue) {if (typeof key !== "string") return undefined;const holder: DynamicValue = refsList[key];return holder ? holder.value : undefined;}, set(_target?: DynamicValue, key?: DynamicValue, value?: DynamicValue) {if (typeof key === "string" && refsList[key]) {refsList[key].value = value;return true;}return false;} });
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
  onMounted(function () {
    state.getSystemVideoList();
    state.loadAnalysisModels();
    state._justMounted = true;
  });
  onActivated(function () {
    state._justMounted ? state._justMounted = false : state.loadAnalysisModels().then(function () {
      return state.getSystemVideoList();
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
    refsList,
    refs,
    __i18nProxy,
    state,
  };
}

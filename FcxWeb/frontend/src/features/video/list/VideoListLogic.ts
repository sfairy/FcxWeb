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
  function __getPath(obj: Value, pathValue: string): Value {const parts: DynamicValue = pathValue.split(".");let cur: DynamicValue = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
  const __route: DynamicValue = __useRoute();
  const __router: DynamicValue = __useRouter();
  const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
  const __vuex: DynamicValue = __createPiniaCompat();
  const __form_ref_AddForm: DynamicValue = __ref(null);
  const __form_ref_EditForm: DynamicValue = __ref(null);
  const __form_ref_localCameraForm: DynamicValue = __ref(null);
  const AddForm: DynamicValue = __createLegacyForm({ formRef: __form_ref_AddForm }) as unknown as Record<string, Value>;
  const EditForm: DynamicValue = __createLegacyForm({ formRef: __form_ref_EditForm }) as unknown as Record<string, Value>;
  const localCameraForm: DynamicValue = __createLegacyForm({ formRef: __form_ref_localCameraForm }) as unknown as Record<string, Value>;
  const editVisible: DynamicValue = __ref<Value>(undefined);
  const radioValue: DynamicValue = __ref<Value>(undefined);
  const visible: DynamicValue = __ref<Value>(undefined);
  const addVisible: DynamicValue = __ref<Value>(undefined);
  const messageShowLoad: DynamicValue = __ref<Value>(undefined);
  const videoList: DynamicValue = __ref<Value>(undefined);
  const analysisModelList: DynamicValue = __ref<Value>(undefined);
  const loadingAnalysisModels: DynamicValue = __ref<Value>(undefined);
  const savingEditVideo: DynamicValue = __ref<Value>(undefined);
  const editAnalysisModels: DynamicValue = __ref<Value>(undefined);
  const editUuid: DynamicValue = __ref<Value>(undefined);
  const IsRecord: DynamicValue = __ref<Value>(undefined);
  const localCameraVisible: DynamicValue = __ref<Value>(undefined);
  const loadingLocalCameras: DynamicValue = __ref<Value>(undefined);
  const addingLocalCamera: DynamicValue = __ref<Value>(undefined);
  const localCameraList: DynamicValue = __ref<Value>(undefined);
  const selectedLocalDevice: DynamicValue = __ref<Value>(undefined);
  const localCameraNameEdited: DynamicValue = __ref<Value>(undefined);
  const localRecordEnabled: DynamicValue = __ref<Value>(undefined);
  const localResolutionOptions: DynamicValue = __ref<Value>(undefined);
  const localCameraColumns: DynamicValue = __ref<Value>(undefined);
  const columns: DynamicValue = __ref<Value>(undefined);
  const pagination: DynamicValue = __ref<Value>(undefined);
  const videoServer: DynamicValue = __computed(() => __vuex.state["setting"]["videoServer"]);
  const enabledAnalysisModels: DynamicValue = __computed(function () {
    return __state.analysisModelList.filter(function (entryItem?: Value) {
      return entryItem.enabled;
    });
  });
  function validateEditIp(fieldValue?: DynamicValue, itemValue?: Value, fieldValue2?: DynamicValue) {
    (__state.EditForm.getFieldValue("RtspUrl") || "").indexOf("localcam://") !== 0 ? null != itemValue && "" !== String(itemValue).trim() ? fieldValue2() : fieldValue2(new Error(__state.$t("configComponent.video.TableVideoIP") + " is required")) : fieldValue2();
  }
  function validateEditPort(fieldValue: Value, entryValue: Value, dataValue: Value) {
    (__state.EditForm.getFieldValue("RtspUrl") || "").indexOf("localcam://") !== 0 ? null != entryValue && "" !== String(entryValue).trim() ? dataValue() : dataValue(new Error(__state.$t("configComponent.video.TableVideoPort") + " is required")) : dataValue();
  }
  function onGBEnableChange(optionValue: Value, inputValue: Value) {
    if (optionValue) {
      var selectedValue: DynamicValue = "edit" === inputValue ? __state.EditForm : __state.AddForm;
      selectedValue && selectedValue.getFieldValue && selectedValue.getFieldValue("GBCode") || __state.genGBCode(inputValue);
    }
  }
  function genGBCode(resultValue: Value) {
    var componentInstance: DynamicValue = __state;
    systemApi.getGb28181Data().then(function (response?: Value) {
      if (response.data.code == 0 && response.data.result) {
        var endpointMap: DynamicValue = response.data.result.codePrefix || "";
        if (endpointMap.length == 13) {
          var resultRecord: Value = {};
          componentInstance.videoList.forEach(function (entryItem?: DynamicValue) {
            entryItem.GBCode && (resultRecord[entryItem.GBCode] = true);
          });
          for (var textPayload: DynamicValue = "", numericValue: DynamicValue = 0; numericValue < 50; numericValue++) {
            var padStartValue: DynamicValue = String(Math.floor(10000000 * Math.random())).padStart(7, "0");
            if (!resultRecord[textPayload = endpointMap + padStartValue]) break;
          }
          ("edit" === resultValue ? componentInstance.EditForm : componentInstance.AddForm).setFieldsValue({
            GBCode: textPayload
          });
        } else __message.error(componentInstance.$t("configComponent.video.GBPrefixInvalid"), 3);
      } else __message.error(componentInstance.$t("configComponent.video.GBGenFail"), 3);
    }).catch(function (cellValue?: Value) {
      __message.error(componentInstance.$t("loginPage.serverError"), 3);
    });
  }
  function loadAnalysisModels() {
    var componentInstance: DynamicValue = __state;
    return runTask(getTaskRuntime().mark(function resolveValue() {
      var localValue: Value;
      return getTaskRuntime().wrap(function (prevValue?: Value) {
        for (;;) switch (prevValue.prev = prevValue.next) {
          case 0:
            return componentInstance.loadingAnalysisModels = true, prevValue.prev = 1, prevValue.next = 4, videoApi.videoAnalysisModelList();
          case 4:
            if ((localValue = prevValue.sent).data && localValue.data.code === 0) {
              prevValue.next = 8;
              break;
            }
            return __message.error(localValue.data && localValue.data.msg ? localValue.data.msg : componentInstance.$t("VideoAI.operationFailed")), prevValue.abrupt("return");
          case 8:
            componentInstance.analysisModelList = localValue.data.list || [];
            componentInstance.applyDefaultChannelModels();
            prevValue.next = 15;
            break;
          case 12:
            prevValue.prev = 12;
            prevValue.t0 = prevValue.catch(1);
            __message.error(componentInstance.$t("VideoAI.operationFailed"));
          case 15:
            return prevValue.prev = 15, componentInstance.loadingAnalysisModels = false, prevValue.finish(15);
          case 18:
          case "end":
            return prevValue.stop();
        }
      }, resolveValue, null, [[1, 12, 15, 18]]);
    }))();
  }
  function applyDefaultChannelModels() {
    var componentInstance: DynamicValue = __state,
      derivedList: DynamicValue = __state.enabledAnalysisModels.map(function (entryItem?: DynamicValue) {
        return entryItem.name;
      });
    __state.videoList.forEach(function (entryItem?: DynamicValue) {
      entryItem.AnalysisModelsConfigured || __setProperty(entryItem, "AnalysisModels", derivedList.slice());
    });
  }
  function updateChannelModelSelection(rowValue: Value, sliceValue: Value) {
    __setProperty(rowValue, "AnalysisModels", sliceValue.slice());
  }
  function saveChannelModels(payloadValue: Value, fieldValue?: DynamicValue) {
    var fieldValue2: DynamicValue = arguments,
      componentInstance: DynamicValue = __state;
    return runTask(getTaskRuntime().mark(function resolveValue() {
      var fieldValue: DynamicValue, fieldValue2: DynamicValue, fieldValue3: DynamicValue, fieldValue4: DynamicValue, fieldValue5: DynamicValue;
      return getTaskRuntime().wrap(function (loopCursor?: Value) {
        for (;;) switch (loopCursor.prev = loopCursor.next) {
          case 0:
            return fieldValue = !(fieldValue2.length > 2 && void 0 !== fieldValue2[2]) || fieldValue2[2], fieldValue2 = new Set(componentInstance.enabledAnalysisModels.map(function (entryItem?: DynamicValue) {
              return entryItem.name;
            })), fieldValue3 = (fieldValue || []).filter(function (entryItem?: DynamicValue) {
              return fieldValue2.has(entryItem);
            }), loopCursor.prev = 3, loopCursor.next = 6, videoApi.videoAnalysisChannelModels({
              uuid: payloadValue,
              models: fieldValue3
            });
          case 6:
            if (!(fieldValue4 = loopCursor.sent).data || fieldValue4.data.code !== 0) {
              loopCursor.next = 14;
              break;
            }
            return (fieldValue5 = componentInstance.videoList.find(function (entryItem?: DynamicValue) {
              return entryItem.uuid === payloadValue;
            })) && (__setProperty(fieldValue5, "AnalysisModels", fieldValue3.slice()), __setProperty(fieldValue5, "SavedAnalysisModels", fieldValue3.slice()), __setProperty(fieldValue5, "AnalysisModelsConfigured", true)), fieldValue && __message.success(componentInstance.$t("VideoAI.saveSuccess")), loopCursor.abrupt("return", true);
          case 14:
            __message.error(fieldValue4.data && fieldValue4.data.msg ? fieldValue4.data.msg : componentInstance.$t("VideoAI.operationFailed"));
          case 15:
            loopCursor.next = 20;
            break;
          case 17:
            loopCursor.prev = 17;
            loopCursor.t0 = loopCursor.catch(3);
            __message.error(componentInstance.$t("VideoAI.operationFailed"));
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
    __state.editUuid = requestConfig.uuid;
    var componentInstance: DynamicValue = __state;
    __state.editVisible = true;
    __state.loadAnalysisModels();
    __state.IsRecord = requestConfig.IsRecord;
    __state.editAnalysisModels = (requestConfig.AnalysisModels || []).slice();
    __message.loading(__state.$t("monitor.loading"), 0.5);
    setTimeout(function () {
      componentInstance.EditForm.setFieldsValue({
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
    var componentInstance: DynamicValue = __state,
      componentInstance2: DynamicValue = __state;
    __state.EditForm.validateFields(function (fieldValue?: DynamicValue) {
      if (!fieldValue) {
        if (componentInstance.EditForm.getFieldValue("GBEnable") && !componentInstance.EditForm.getFieldValue("GBCode")) return void __message.warning(componentInstance2.$t("configComponent.video.GBCodeRequired"), 3);
        componentInstance2.savingEditVideo = true;
        var uuidRecord: Record<string, Value> = {
          uuid: componentInstance2.editUuid,
          data: {
            name: componentInstance.EditForm.getFieldValue("name"),
            ip: componentInstance.EditForm.getFieldValue("ip") || "",
            port: parseInt(componentInstance.EditForm.getFieldValue("port")) || 0,
            user: componentInstance.EditForm.getFieldValue("user"),
            password: componentInstance.EditForm.getFieldValue("password"),
            StreamURL: componentInstance.EditForm.getFieldValue("RtspUrl"),
            IsRecord: componentInstance.EditForm.getFieldValue("IsRecord") ? 1 : 2,
            RecordInter: parseInt(componentInstance.EditForm.getFieldValue("RecordInter")),
            GBCode: componentInstance.EditForm.getFieldValue("GBCode") || "",
            GBEnable: componentInstance.EditForm.getFieldValue("GBEnable") ? 1 : 0,
            GBCodec: componentInstance.EditForm.getFieldValue("GBCodec") || "h264"
          }
        };
        videoApi.editVideo(uuidRecord).then(function () {
          var resolvedValue: DynamicValue = runTask(getTaskRuntime().mark(function resolveValue(response?: DynamicValue) {
            return getTaskRuntime().wrap(function (loopCursor?: DynamicValue) {
              for (;;) switch (loopCursor.prev = loopCursor.next) {
                case 0:
                  if (response.data.code != 0) {
                    loopCursor.next = 12;
                    break;
                  }
                  return loopCursor.next = 3, componentInstance2.saveChannelModels(componentInstance2.editUuid, componentInstance2.editAnalysisModels, false);
                case 3:
                  if (loopCursor.sent) {
                    loopCursor.next = 7;
                    break;
                  }
                  return componentInstance2.getSystemVideoList(), loopCursor.abrupt("return");
                case 7:
                  componentInstance2.getSystemVideoList();
                  __message.success(componentInstance2.$t("alarm.trigger.EditSuccess"));
                  componentInstance2.editVisible = false;
                  loopCursor.next = 13;
                  break;
                case 12:
                  __message.error(componentInstance2.$t("VideoManager.EditFailed"));
                case 13:
                case "end":
                  return loopCursor.stop();
              }
            }, resolveValue);
          }));
          return function (fieldValue?: DynamicValue) {
            return resolvedValue.apply(__state, arguments as Value);
          };
        }()).catch(function () {
          __message.error(componentInstance2.$t("VideoManager.EditFailed"));
        }).finally(function () {
          componentInstance2.savingEditVideo = false;
        });
      }
    });
  }
  function AddVideoAction() {
    var componentInstance: DynamicValue = __state,
      componentInstance2: DynamicValue = __state;
    __state.AddForm.validateFields(function (fieldValue?: DynamicValue) {
      if (!fieldValue) {
        if (componentInstance.AddForm.getFieldValue("GBEnable") && !componentInstance.AddForm.getFieldValue("GBCode")) return void __message.warning(componentInstance.$t("configComponent.video.GBCodeRequired"), 3);
        var entityRecord: Record<string, Value> = {
          name: componentInstance.AddForm.getFieldValue("name"),
          ip: componentInstance.AddForm.getFieldValue("ip"),
          port: parseInt(componentInstance.AddForm.getFieldValue("port")),
          user: componentInstance.AddForm.getFieldValue("user"),
          password: componentInstance.AddForm.getFieldValue("password"),
          url: componentInstance.AddForm.getFieldValue("RtspUrl"),
          IsRecord: componentInstance.AddForm.getFieldValue("IsRecord") ? 1 : 2,
          RecordInter: parseInt(componentInstance.AddForm.getFieldValue("RecordInter")),
          GBCode: componentInstance.AddForm.getFieldValue("GBCode") || "",
          GBEnable: componentInstance.AddForm.getFieldValue("GBEnable") ? 1 : 0,
          GBCodec: componentInstance.AddForm.getFieldValue("GBCodec") || "h264"
        };
        videoApi.addVideo(entityRecord).then(function (response?: DynamicValue) {
          response.data.code == 0 ? (componentInstance2.getSystemVideoList(), componentInstance2.addVisible = false) : __message.success(componentInstance2.$t("alarm.trigger.AddFailed"));
        });
      }
    });
  }
  function getSystemVideoList() {
    var componentInstance: DynamicValue = __state;
    componentInstance.messageShowLoad = true;
    componentInstance.videoList = [];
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
          resultRecord.AnalysisModels = resultRecord.AnalysisModelsConfigured ? resultRecord.SavedAnalysisModels.slice() : componentInstance.enabledAnalysisModels.map(function (entryItem?: DynamicValue) {
            return entryItem.name;
          });
          componentInstance.videoList.push(resultRecord);
          resultRecord = {};
        }
        componentInstance.applyDefaultChannelModels();
      }
      componentInstance.messageShowLoad = false;
    }).catch(function (fieldValue?: DynamicValue) {
      componentInstance.messageShowLoad = false;
    });
  }
  function showModal() {
    __state.visible = true;
  }
  function selectVideo(fieldValue?: DynamicValue, fieldValue2?: DynamicValue, fieldValue3?: DynamicValue) {
    var textPayload: DynamicValue = "";
    textPayload = fieldValue == 1 ? webrtcStreamUtils.buildWebrtcStreamUrl(__state.videoServer, fieldValue2) : fieldValue2;
    __state.$emit("onSelectVideo", {
      type: fieldValue,
      key: fieldValue2,
      url: textPayload,
      name: fieldValue3
    });
    __state.visible = false;
  }
  function delVideo(fieldValue?: DynamicValue) {
    var componentInstance: DynamicValue = __state,
      uuidRecord: DynamicValue = {
        uuid: fieldValue
      };
    videoApi.delVideo(uuidRecord).then(function (response?: DynamicValue) {
      response.data.code == 0 ? (componentInstance.getSystemVideoList(), __message.success(componentInstance.$t("component.systemImageModel.delImageSuccess"))) : __message.error(componentInstance.$t("component.systemImageModel.delImageFailed"));
    });
  }
  function StopOrStartVideo(fieldValue?: DynamicValue, fieldValue2?: DynamicValue) {
    var componentInstance: DynamicValue = __state,
      uuidRecord: DynamicValue = {
        uuid: fieldValue2,
        data: {
          IsUsed: fieldValue
        }
      };
    videoApi.setVideoStopOrStart(uuidRecord).then(function (response?: DynamicValue) {
      response.data.code == 0 ? (componentInstance.getSystemVideoList(), __message.success(componentInstance.$t("monitor.OptResultSuccess"))) : __message.success(componentInstance.$t("monitor.OptResultFailed"));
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
    var cachedComponentState: DynamicValue = __state;
    return runTask(getTaskRuntime().mark(function resolveValue() {
      var fieldValue: DynamicValue;
      return getTaskRuntime().wrap(function (loopCursor?: DynamicValue) {
        for (;;) switch (loopCursor.prev = loopCursor.next) {
          case 0:
            return cachedComponentState.loadingLocalCameras = true, loopCursor.prev = 1, loopCursor.next = 4, videoApi.getLocalCameras();
          case 4:
            (fieldValue = loopCursor.sent).data && fieldValue.data.code === 0 ? (cachedComponentState.localCameraList = fieldValue.data.list || [], !cachedComponentState.selectedLocalDevice && cachedComponentState.localCameraList.length && cachedComponentState.selectLocalDevice(cachedComponentState.localCameraList[0])) : __message.error(fieldValue.data && fieldValue.data.msg ? fieldValue.data.msg : cachedComponentState.$t("VideoAI.operationFailed"));
            loopCursor.next = 11;
            break;
          case 8:
            loopCursor.prev = 8;
            loopCursor.t0 = loopCursor.catch(1);
            __message.error(cachedComponentState.$t("VideoAI.operationFailed"));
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
    __state.selectedLocalDevice = recordItem;
    recordItem && !__state.localCameraNameEdited && __state.localCameraForm.setFieldsValue({
      name: recordItem.name || recordItem.id
    });
  }
  function onLocalCameraNameChange() {
    __state.localCameraNameEdited = true;
  }
  function selectLocalCameraRow(fieldValue?: DynamicValue) {
    var componentInstance: DynamicValue = __state;
    return {
      on: {
        click: function () {
          return componentInstance.selectLocalDevice(fieldValue);
        }
      }
    };
  }
  function localCameraRowClassName(recordData: Value) {
    return __state.selectedLocalDevice && __state.selectedLocalDevice.id === recordData.id ? "local-camera-row-selected" : "";
  }
  function addLocalCameraAction() {
    var componentInstance: DynamicValue = __state;
    __state.selectedLocalDevice ? __state.localCameraForm.validateFields(function (fieldValue?: DynamicValue, recordItem?: Value) {
      if (!fieldValue) {
        var derivedList: DynamicValue = (recordItem.resolution || "640x480").split("x"),
          nameRecord: Record<string, Value> = {
            Name: recordItem.name,
            DeviceID: componentInstance.selectedLocalDevice.id,
            Width: parseInt(derivedList[0], 10) || 640,
            Height: parseInt(derivedList[1], 10) || 480,
            FPS: Number(recordItem.fps) || 25,
            Kbps: Number(recordItem.kbps) || 0,
            IsRecord: recordItem.IsRecord ? 1 : 2,
            RecordInter: recordItem.IsRecord && Number(recordItem.RecordInter) || 60
          };
        componentInstance.addingLocalCamera = true;
        videoApi.addLocalCamera(nameRecord).then(function (response?: DynamicValue) {
          response.data && response.data.code === 0 ? (componentInstance.localCameraVisible = false, componentInstance.getSystemVideoList(), __message.success(componentInstance.$t("configComponent.video.LocalCameraAddSuccess"))) : __message.error(response.data && response.data.msg ? response.data.msg : componentInstance.$t("alarm.trigger.AddFailed"));
        }).catch(function () {
          __message.error(componentInstance.$t("alarm.trigger.AddFailed"));
        }).finally(function () {
          componentInstance.addingLocalCamera = false;
        });
      }
    }) : __message.warning(__state.$t("configComponent.video.LocalCameraSelectDevice"));
  }
  function setVideoRecord(recordInfo: Value, fieldValue?: DynamicValue) {
    var componentInstance: DynamicValue = __state;
    videoApi.setVideoRecord({
      uuid: recordInfo.uuid,
      IsRecord: fieldValue,
      RecordInter: Number(recordInfo.RecordInter) || 60
    }).then(function (response?: DynamicValue) {
      response.data && response.data.code === 0 ? (componentInstance.getSystemVideoList(), __message.success(componentInstance.$t("monitor.OptResultSuccess"))) : __message.error(componentInstance.$t("monitor.OptResultFailed"));
    }).catch(function () {
      __message.error(componentInstance.$t("monitor.OptResultFailed"));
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
  const __refs: DynamicValue = new Proxy({}, { get(_target?: DynamicValue, key?: DynamicValue) {if (typeof key !== "string") return undefined;const holder: DynamicValue = __refsList[key];return holder ? holder.value : undefined;}, set(_target?: DynamicValue, key?: DynamicValue, value?: DynamicValue) {if (typeof key === "string" && __refsList[key]) {__refsList[key].value = value;return true;}return false;} });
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
    var componentInstance: DynamicValue = __state;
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

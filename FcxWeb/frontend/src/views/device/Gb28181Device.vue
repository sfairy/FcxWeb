<template>

<div class="view-gb28181-device">
  <a-modal :footer="null" :width="isMobile?'300px':'1000px'" :title="$t('configComponent.video.ModelTitle')" v-drag-modal v-model:open="visible">
    <div class="u-padding-10px">
      <template v-if="!(isMobile)">
        <div>
          <a-radio-group v-model:value="radioValue" @change="onChangeGroup">
            <a-radio :value="1">
              {{ $t('configComponent.video.CamVideo') }}</a-radio>
              <a-radio :value="3">
                {{ $t('configComponent.video.NetworkGB28281Video') }}</a-radio>
                <a-radio :value="2">
                  {{ $t('configComponent.video.NetworkVideo') }}</a-radio>
                  <a-radio :value="4">
                    {{ $t('configComponent.video.LocalVideo') }}</a-radio>
                  </a-radio-group>
                  <a-divider dashed="">
                  </a-divider>
                </div>
              </template>
              <template v-if="1==radioValue">
                <div>
                  <template v-if="!(isMobile)">
                    <a-button :disabled="messageShowLoad" type="default" @click="getSystemVideoList()">
                      {{ $t('configComponent.video.VideoRefresh') }}</a-button>
                    </template>
                    <div>
                      <a-table rowKey="Name" :pagination="isMobile?paginationPhone:pagination" :columns="isMobile?columnsPhone:columns" :data-source="videoList">
                        <template #headerCell="{ column }"><span>{{ column.title || $t(column.slotName) }}</span></template>
                          <template #bodyCell="{ column, record, index, text }">
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;Status&quot;) || column.key === &quot;Status&quot; || column.dataIndex === &quot;Status&quot; || column.slotName === &quot;Status&quot;">
                            <span>
                              <template v-if="1==text">
                                <div class="u-color-74f808">
                                  {{ $t('configComponent.video.VideoOnline') }}</div>
                                </template>
                                <template v-else>
                                  <template v-if="0==text">
                                    <div class="u-color-ea1111">
                                      {{ $t('configComponent.video.VideoOffline') }}</div>
                                    </template>
                                  </template>
                                </span>
                                        </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;Opt&quot;) || column.key === &quot;Opt&quot; || column.dataIndex === &quot;Opt&quot; || column.slotName === &quot;Opt&quot;">
                                <div>
                                  <a class="u-cursor-pointer-color-13c2c2" type="link" @click="selectVideo(1,record.key,record.Name)">
                                    <AppIcon name="check">
                                    </AppIcon>
                                    <span class="u-margin-left-2px">
                                      {{ $t('configComponent.video.SelectVideo') }}</span>
                                    </a>
                                  </div>
                                          </template>
                          </template>
                              
                              </a-table>
                            </div>
                          </div>
                        </template>
                        <template v-if="3==radioValue">
                          <div>
                            <div class="gb-video-toolbar">
                              <template v-if="!(isMobile)">
                                <a-input-search class="u-width-240px-margin-right-8px" :placeholder="$t('SystemParams.GB28181Server.GBVideoSearch')" allow-clear="" v-model:value="gbKeyword" @search="onGBSearch">
                                </a-input-search>
                              </template>
                              <template v-if="!(isMobile)">
                                <a-button :disabled="messageShowLoad" type="default" @click="getGB28281VideoList()">
                                  {{ $t('configComponent.video.VideoRefresh') }}</a-button>
                                </template>
                              </div>
                              <div>
                                <a-table rowKey="TableVideoIndex" :pagination="gbPagination" :columns="isMobile?GBColumnsPhone:GBColumns" :data-source="GBVideoList" :loading="messageShowLoad" @change="onGBTableChange">
                                  <template #headerCell="{ column }"><span>{{ column.title || $t(column.slotName) }}</span></template>
                                      <template #bodyCell="{ column, record, index, text }">
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;gbIndex&quot;) || column.key === &quot;gbIndex&quot; || column.dataIndex === &quot;gbIndex&quot; || column.slotName === &quot;gbIndex&quot;">
                                        {{ text }}          </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;gbName&quot;) || column.key === &quot;gbName&quot; || column.dataIndex === &quot;gbName&quot; || column.slotName === &quot;gbName&quot;">
                                          {{ record.Name||record.DeviceID }}          </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;gbCode&quot;) || column.key === &quot;gbCode&quot; || column.dataIndex === &quot;gbCode&quot; || column.slotName === &quot;gbCode&quot;">
                                            {{ record.DeviceID }}          </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;gbDevice&quot;) || column.key === &quot;gbDevice&quot; || column.dataIndex === &quot;gbDevice&quot; || column.slotName === &quot;gbDevice&quot;">
                                              {{ record.DeviceName||record.ParentID }}          </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;gbStatus&quot;) || column.key === &quot;gbStatus&quot; || column.dataIndex === &quot;gbStatus&quot; || column.slotName === &quot;gbStatus&quot;">
                                                <span :class="record.Online ? 'status-online' : 'status-offline'">
                                                  {{ record.Online?$t('configComponent.video.VideoOnline'):$t('configComponent.video.VideoOffline') }}
                                                </span>
                                                        </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;Opt&quot;) || column.key === &quot;Opt&quot; || column.dataIndex === &quot;Opt&quot; || column.slotName === &quot;Opt&quot;">
                                                <div>
                                                  <a class="u-cursor-pointer-color-13c2c2" type="link" @click="selectVideo(3,record.LiveSubSP,record.Name)">
                                                    <AppIcon name="check">
                                                    </AppIcon>
                                                    <span class="u-margin-left-2px">
                                                      {{ $t('configComponent.video.SelectVideo') }}</span>
                                                    </a>
                                                  </div>
                                                          </template>
                                      </template>
                                        
                                          
                                            
                                              
                                              
                                              </a-table>
                                            </div>
                                          </div>
                                        </template>
                                        <template v-if="!(2!=radioValue||isMobile)">
                                          <div>
                                            <a-form :label-col="{span:3}" :wrapper-col="{span:20}">
                                              <a-form-item :label="$t('configComponent.video.TableVideoName')">
                                                <a-input :default-value="networkVideo.name" v-model:value="networkVideo.name">
                                                </a-input>
                                              </a-form-item>
                                              <a-form-item :label="$t('configComponent.video.NetworkVideoUrl')">
                                                <a-input :default-value="networkVideo.url" v-model:value="networkVideo.url">
                                                </a-input>
                                              </a-form-item>
                                              <a-form-item>
                                                <div class="u-margin-top-5px-margin-left-120px">
                                                  <a-button type="primary" key="submit" @click="selectVideo(0,networkVideo.url,networkVideo.name)">
                                                    {{ $t('component.systemImageModel.networkImageBtn') }}</a-button>
                                                  </div>
                                                </a-form-item>
                                              </a-form>
                                            </div>
                                          </template>
                                          <template v-if="4==radioValue">
                                            <div>
                                              <div class="u-padding-10px-height-auto">
                                                <div class="u-margin-bottom-5px">
                                                  <a-upload name="file" :multiple="true" :action="uploadUrl" :showUploadList="false" @change="afterUpload">
                                                    <a-button>
                                                      <AppIcon name="upload">
                                                      </AppIcon>
                                                      {{ $t('displayConfig.Properties.upload') }}</a-button>
                                                    </a-upload>
                                                    <template v-if="uploading||uploadPercent>0">
                                                      <div class="upload-progress">
                                                        <div class="upload-progress-name">
                                                          {{ uploadFileName }}</div>
                                                          <a-progress :percent="uploadPercent" :status="uploadStatus" size="small">
                                                          </a-progress>
                                                        </div>
                                                      </template>
                                                    </div>
                                                    <div>
                                                      <div>
                                                        <a-list size="small" :pagination="pagination" :data-source="LocalVideoList">
                                                          <template #renderItem="{ item, index }">
                                                            <a-list-item :key="index">
                                                              <template #actions><a  @click="selectVideo(4,item.imgurl,item.imgurl)">
                                                                {{ $t('component.systemImageModel.selectImage') }}</a></template>
                                                                <a-list-item-meta>
                                                                  <template #title><span >
                                                                    {{ item.name }}</span></template>
                                                                  </a-list-item-meta>
                                                                </a-list-item>
                                                              </template>
                                                            </a-list>
                                                          </div>
                                                        </div>
                                                      </div>
                                                    </div>
                                                  </template>
                                                </div>
                                              </a-modal>
                                            </div>

</template>

<script setup lang="ts">
import { ref, computed, watch, provide, onMounted, onActivated, onBeforeUnmount, onUnmounted, onUpdated, onDeactivated, nextTick } from "vue";
import { useRoute, useRouter, onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat } from "@/composables/usePiniaCompat";
import { message, confirm, notification } from "@/utils/feedback";
import { eventBus } from "@/utils/event-bus";
import { createLegacyForm } from "@/composables/useForm";
import * as videoApi from "@/api/services/VideoApi";
import * as systemApi from "@/api/services/SystemApi";
import { dayjs } from "@/utils/date";
import * as systemImageApi from "@/api/services/SystemImageApi";
import * as routes from "@/constants/Routes";
import * as webrtcStreamUtils from "@/utils/modules/WebrtcStreamUtils";
import type { DynamicValue } from "@/types/dynamic";
import { isSuccessCode } from "@/utils/response";
defineOptions({ name: "SystemVideoModel" });
const __propsDecl = defineProps({
  networkVideo: {
    type: Object,
    default: () => ({ name: "", url: "" })
  }
});
const __emitDecl = defineEmits(["onSelectVideo"]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const computedValue = dayjs;
const __route = useRoute();
const __router = useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = createPiniaCompat();
const __form_ref_form = ref(null);
const __form_ref_AddForm = ref(null);
const form = createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, DynamicValue>;
const AddForm = createLegacyForm({ formRef: __form_ref_AddForm }) as unknown as Record<string, DynamicValue>;
const networkVideo = computed(() => __propsDecl["networkVideo"]);
const videoServer = ref(undefined);
const isMobile = ref(undefined);
const radioValue = ref(undefined);
const GBVideoList = ref(undefined);
const GB28181Server = ref(undefined);
const gbKeyword = ref(undefined);
const gbPage = ref(undefined);
const gbPageSize = ref(undefined);
const gbTotal = ref(undefined);
const gbPaged = ref(undefined);
const visible = ref(undefined);
const addVisible = ref(undefined);
const messageShowLoad = ref(undefined);
const VideoServer = ref(undefined);
const uploadUrl = ref(undefined);
const uploading = ref(undefined);
const uploadPercent = ref(undefined);
const uploadStatus = ref(undefined);
const uploadFileName = ref(undefined);
const uploadProgressTimer = ref(undefined);
const videoList = ref(undefined);
const GBColumns = ref(undefined);
const columns = ref(undefined);
const columnsPhone = ref(undefined);
const GBColumnsPhone = ref(undefined);
const pagination = ref(undefined);
const LocalVideoList = ref(undefined);
const paginationPhone = ref(undefined);
const gbPagination = computed(function () {
  return state.isMobile ? state.paginationPhone : Object.assign({}, state.pagination, {
    current: state.gbPage,
    pageSize: state.gbPageSize,
    total: state.gbTotal,
    showTotal: function (itemValue?: DynamicValue) {
      return "".concat(state.$t("SystemParams.GB28181Server.TotalChannels"), ": ").concat(itemValue);
    }
  });
});
function formatDateTime(fieldValue) {
  var dateValue = new Date(fieldValue),
    getFullYearValue = dateValue.getFullYear(),
    combinedText: DynamicValue = dateValue.getMonth() + 1;
  combinedText = combinedText < 10 ? "0" + combinedText : combinedText;
  var getDateValue: DynamicValue = dateValue.getDate();
  getDateValue = getDateValue < 10 ? "0" + getDateValue : getDateValue;
  var getHoursValue: DynamicValue = dateValue.getHours();
  getHoursValue = getHoursValue < 10 ? "0" + getHoursValue : getHoursValue;
  var getMinutesValue: DynamicValue = dateValue.getMinutes();
  getMinutesValue = getMinutesValue < 10 ? "0" + getMinutesValue : getMinutesValue;
  var getSecondsValue: DynamicValue = dateValue.getSeconds();
  return getFullYearValue + "-" + combinedText + "-" + getDateValue + " " + getHoursValue + ":" + getMinutesValue + ":" + (getSecondsValue = getSecondsValue < 10 ? "0" + getSecondsValue : getSecondsValue);
}
function onChangeGroup(event) {
  event.target.value == 1 ? state.getSystemVideoList() : event.target.value == 3 ? (state.gbPage = 1, state.getGB28281VideoList()) : event.target.value == 4 && state.getSystemLocalVideoList();
}
function AddVideoAction() {
  state.AddForm.validateFields(function (fieldValue?: DynamicValue) {
    if (!fieldValue) {
      var entityRecord: Record<string, DynamicValue> = {
        name: state.AddForm.getFieldValue("name"),
        ip: state.AddForm.getFieldValue("ip"),
        port: parseInt(state.AddForm.getFieldValue("port")),
        user: state.AddForm.getFieldValue("user"),
        password: state.AddForm.getFieldValue("password"),
        url: state.AddForm.getFieldValue("RtspUrl")
      };
      videoApi.addVideo(entityRecord).then(function (response?: DynamicValue) {
        isSuccessCode(response.data.code) ? (state.getSystemVideoList(), state.addVisible = false) : message.success(state.$t("alarm.trigger.AddFailed"));
      });
    }
  });
}
function getSystemVideoList() {
  state.videoList = [];
  state.messageShowLoad = true;
  videoApi.getVideoList().then(function (response) {
    if (null != response.data.list) {
      for (var resultRecord: DynamicValue = {}, numericValue = 0; numericValue < response.data.list.length; numericValue++) {
        resultRecord.key = response.data.list[numericValue].Uuid;
        resultRecord.ip = response.data.list[numericValue].Ip;
        resultRecord.Name = response.data.list[numericValue].Name;
        resultRecord.port = response.data.list[numericValue].Port;
        resultRecord.password = response.data.list[numericValue].Password;
        resultRecord.user = response.data.list[numericValue].User;
        resultRecord.status = response.data.list[numericValue].Status;
        resultRecord.uuid = response.data.list[numericValue].Uuid;
        state.videoList.push(resultRecord);
        resultRecord = {};
      }
    }
    state.messageShowLoad = false;
  });
}
function onGBSearch() {
  state.gbPage = 1;
  state.getGB28281VideoList();
}
function onGBTableChange(pagination) {
  state.gbPage = pagination && pagination.current ? pagination.current : 1;
  state.gbPageSize = pagination && pagination.pageSize ? pagination.pageSize : state.gbPageSize;
  state.getGB28281VideoList();
}
function getGB28281VideoList() {
  state.messageShowLoad = true;
  state.GBVideoList = [];
  var normalizedText = String(state.gbKeyword || "").trim(),
    computedValue = (state.gbPage - 1) * state.gbPageSize;
  systemApi.getGb28181ServerStatus({
    channelKeyword: normalizedText,
    channelOffset: computedValue,
    channelLimit: state.gbPageSize
  }).then(function (response) {
    var selectedValue = response && void 0 !== response.data ? response.data : response,
      endpointMap = selectedValue && selectedValue.result;
    if (selectedValue && isSuccessCode(selectedValue.code) && endpointMap && Array.isArray(endpointMap.channels)) {
      state.GB28181Server = "/gb28181";
      var resultRecord = {},
        resultRecord2 = {};
      (endpointMap.devices || []).forEach(function (entryItem?: DynamicValue) {
        resultRecord[entryItem.deviceId] = !!entryItem.online;
        resultRecord2[entryItem.deviceId] = entryItem.name || entryItem.deviceId;
      });
      var channelsValue = endpointMap.channels;
      state.gbTotal = endpointMap.channelPaged ? endpointMap.totalChannels || 0 : channelsValue.length;
      state.gbPaged = !!endpointMap.channelPaged;
      var itemList: DynamicValue[] = [];
      return channelsValue.forEach(function (entryItem, itemIndex?: DynamicValue) {
        var selectedValue = entryItem.parentId || entryItem.deviceId;
        itemList.push({
          TableVideoIndex: computedValue + itemIndex + 1,
          Name: entryItem.name || entryItem.deviceId,
          DeviceID: entryItem.deviceId,
          ParentID: selectedValue,
          DeviceName: resultRecord2[selectedValue] || selectedValue,
          Model: entryItem.codec || "",
          Status: entryItem.status,
          Online: void 0 === resultRecord[selectedValue] || resultRecord[selectedValue],
          LiveSubSP: selectedValue + "/" + entryItem.deviceId
        });
      }), state.GBVideoList = itemList, void (state.messageShowLoad = false);
    }
    state.getGB28281LegacyVideoList();
  }).catch(function () {
    state.getGB28281LegacyVideoList();
  });
}
function getGB28281LegacyVideoList() {
  videoApi.getGB28181VideoList().then(function (response) {
    var selectedValue = response && void 0 !== response.data ? response.data : response;
    state.GB28181Server = selectedValue && selectedValue.GB28181Server || "/gb28181";
    var secondaryUuidList: DynamicValue[] = [];
    try {
      secondaryUuidList = "string" == typeof selectedValue.data ? JSON.parse(selectedValue.data) : selectedValue.data || [];
    } catch (localValue: DynamicValue) {
      secondaryUuidList = [];
    }
    for (var aiProviders = [], numericValue = 0, numericValue2 = 0; numericValue2 < secondaryUuidList.length; numericValue2++) for (var numericValue3Value = secondaryUuidList[numericValue2], selectedValue2 = numericValue3Value.Channels || [], numericValue3 = 0; numericValue3 < selectedValue2.length; numericValue3++) {
      numericValue++;
      var numericValue4Value = selectedValue2[numericValue3];
      aiProviders.push({
        TableVideoIndex: numericValue,
        Name: "" === numericValue4Value.Name || null == numericValue4Value.Name ? numericValue3Value.Name || numericValue3Value.ID : numericValue4Value.Name,
        Manufacturer: numericValue3Value.Manufacturer || "",
        Model: numericValue4Value.Model || "",
        RegisterTime: numericValue3Value.RegisterTime ? computedValue(numericValue3Value.RegisterTime).format("YYYY-MM-DD HH:mm:ss") : "",
        UpdateTime: numericValue3Value.UpdateTime ? computedValue(numericValue3Value.UpdateTime).format("YYYY-MM-DD HH:mm:ss") : "",
        Status: numericValue4Value.Status,
        Online: false !== numericValue3Value.Online && "OFF" !== String(numericValue4Value.Status).toUpperCase(),
        DeviceID: numericValue4Value.DeviceID,
        ParentID: numericValue3Value.ID,
        DeviceName: numericValue3Value.Name || numericValue3Value.ID,
        LiveSubSP: numericValue3Value.ID + "/" + numericValue4Value.DeviceID
      });
    }
    var normalizedText = String(state.gbKeyword || "").trim().toLowerCase(),
      selectedValue3 = normalizedText ? aiProviders.filter(function (entryItem) {
        return -1 !== String(entryItem.Name).toLowerCase().indexOf(normalizedText) || -1 !== String(entryItem.DeviceID).toLowerCase().indexOf(normalizedText) || -1 !== String(entryItem.ParentID).toLowerCase().indexOf(normalizedText);
      }) : aiProviders;
    state.gbTotal = selectedValue3.length;
    state.gbPaged = false;
    var computedValue = (state.gbPage - 1) * state.gbPageSize;
    state.GBVideoList = selectedValue3.slice(computedValue, computedValue + state.gbPageSize);
    state.messageShowLoad = false;
  }).catch(function () {
    state.GBVideoList = [];
    state.gbTotal = 0;
    state.messageShowLoad = false;
  });
}
function getSystemLocalVideoList() {
  state.LocalVideoList = [];
  systemImageApi.systemImageList().then(function (response) {
    if (null != response.data.list) {
      state.imageList = [];
      state.model3DList = [];
      for (var numericValue = 0; numericValue < response.data.list.length; numericValue++) {
        var resultRecord = {};
        resultRecord.imgurl = response.data.list[numericValue].path;
        resultRecord.name = response.data.list[numericValue].name;
        resultRecord.startAt = state.formatDateTime(response.data.list[numericValue].UpdatedAt);
        response.data.list[numericValue].type == 4 && state.LocalVideoList.push(resultRecord);
        resultRecord = {};
      }
    }
  });
}
function showModal() {
  state.visible = true;
  state.radioValue === 3 && state.getGB28281VideoList();
}
function selectVideo(entryValue, dataValue, optionValue) {
  var textPayload = "";
  textPayload = entryValue == 1 ? webrtcStreamUtils.buildWebrtcStreamUrl(state.videoServer || location.host, dataValue) : entryValue == 3 ? webrtcStreamUtils.buildGb28181HdlFlvUrl(state.GB28181Server, dataValue) : dataValue;
  state.$emit("onSelectVideo", {
    type: entryValue,
    key: dataValue,
    url: textPayload,
    name: optionValue,
    uuid: entryValue == 1 ? dataValue : ""
  });
  state.visible = false;
}
function delVideo(inputValue) {
    var uuidRecord: Record<string, DynamicValue> = {
      uuid: inputValue
    };
  videoApi.delVideo(uuidRecord).then(function (response) {
    isSuccessCode(response.data.code) ? (state.getSystemVideoList(), message.success(state.$t("component.systemImageModel.delImageSuccess"))) : message.error(state.$t("component.systemImageModel.delImageFailed"));
  });
}
function handleCancel() {
  state.visible = false;
}
function resetUploadProgress() {
  state.uploadProgressTimer && clearTimeout(state.uploadProgressTimer);
  state.uploadProgressTimer = setTimeout(function () {
    state.uploading = false;
    state.uploadPercent = 0;
    state.uploadStatus = "active";
    state.uploadFileName = "";
    state.uploadProgressTimer = null;
  }, 800);
}
function updateUploadProgress(recordItem) {
  state.uploadProgressTimer && (clearTimeout(state.uploadProgressTimer), state.uploadProgressTimer = null);
  state.uploadFileName = recordItem && recordItem.name ? recordItem.name : "";
  state.uploadPercent = Math.min(99, Math.floor(recordItem && recordItem.percent || 0));
  state.uploadStatus = "active";
}
function hasUploadingFile(fileListValue) {
  return !(!fileListValue.fileList || !fileListValue.fileList.some(function (entryItem) {
    return "uploading" === entryItem.status;
  }));
}
function afterUpload(fileValue) {
  if ("uploading" === fileValue.file.status) return state.uploading = true, void state.updateUploadProgress(fileValue.file);
  var hasUploadingFileValue = state.hasUploadingFile(fileValue);
  (state.uploading = hasUploadingFileValue, "done" === fileValue.file.status) ? (state.uploadPercent = 100, fileValue.file.response.Code == 2002 ? (state.uploadStatus = "success", state.getSystemLocalVideoList(), message.success(state.$t("component.systemImageModel.uploadSuccess"))) : (state.uploadStatus = "exception", message.error(state.$t("component.systemImageModel.uploadFailed"))), hasUploadingFileValue ? state.uploadStatus = "active" : state.resetUploadProgress()) : "error" === fileValue.file.status && (state.uploadStatus = "exception", message.error(state.$t("component.systemImageModel.uploadFailed")), hasUploadingFileValue ? state.uploadStatus = "active" : state.resetUploadProgress());
}
const state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => createLegacyForm() }; }, 
  get networkVideo() {return networkVideo.value;},
  get videoServer() {return videoServer.value;},
  set videoServer(v: DynamicValue) {videoServer.value = v;},
  get isMobile() {return isMobile.value;},
  set isMobile(v: DynamicValue) {isMobile.value = v;},
  get radioValue() {return radioValue.value;},
  set radioValue(v: DynamicValue) {radioValue.value = v;},
  get GBVideoList() {return GBVideoList.value;},
  set GBVideoList(v: DynamicValue) {GBVideoList.value = v;},
  get GB28181Server() {return GB28181Server.value;},
  set GB28181Server(v: DynamicValue) {GB28181Server.value = v;},
  get gbKeyword() {return gbKeyword.value;},
  set gbKeyword(v: DynamicValue) {gbKeyword.value = v;},
  get gbPage() {return gbPage.value;},
  set gbPage(v: DynamicValue) {gbPage.value = v;},
  get gbPageSize() {return gbPageSize.value;},
  set gbPageSize(v: DynamicValue) {gbPageSize.value = v;},
  get gbTotal() {return gbTotal.value;},
  set gbTotal(v: DynamicValue) {gbTotal.value = v;},
  get gbPaged() {return gbPaged.value;},
  set gbPaged(v: DynamicValue) {gbPaged.value = v;},
  get visible() {return visible.value;},
  set visible(v: DynamicValue) {visible.value = v;},
  get addVisible() {return addVisible.value;},
  set addVisible(v: DynamicValue) {addVisible.value = v;},
  get messageShowLoad() {return messageShowLoad.value;},
  set messageShowLoad(v: DynamicValue) {messageShowLoad.value = v;},
  get VideoServer() {return VideoServer.value;},
  set VideoServer(v: DynamicValue) {VideoServer.value = v;},
  get uploadUrl() {return uploadUrl.value;},
  set uploadUrl(v: DynamicValue) {uploadUrl.value = v;},
  get uploading() {return uploading.value;},
  set uploading(v: DynamicValue) {uploading.value = v;},
  get uploadPercent() {return uploadPercent.value;},
  set uploadPercent(v: DynamicValue) {uploadPercent.value = v;},
  get uploadStatus() {return uploadStatus.value;},
  set uploadStatus(v: DynamicValue) {uploadStatus.value = v;},
  get uploadFileName() {return uploadFileName.value;},
  set uploadFileName(v: DynamicValue) {uploadFileName.value = v;},
  get uploadProgressTimer() {return uploadProgressTimer.value;},
  set uploadProgressTimer(v: DynamicValue) {uploadProgressTimer.value = v;},
  get videoList() {return videoList.value;},
  set videoList(v: DynamicValue) {videoList.value = v;},
  get GBColumns() {return GBColumns.value;},
  set GBColumns(v: DynamicValue) {GBColumns.value = v;},
  get columns() {return columns.value;},
  set columns(v: DynamicValue) {columns.value = v;},
  get columnsPhone() {return columnsPhone.value;},
  set columnsPhone(v: DynamicValue) {columnsPhone.value = v;},
  get GBColumnsPhone() {return GBColumnsPhone.value;},
  set GBColumnsPhone(v: DynamicValue) {GBColumnsPhone.value = v;},
  get pagination() {return pagination.value;},
  set pagination(v: DynamicValue) {pagination.value = v;},
  get LocalVideoList() {return LocalVideoList.value;},
  set LocalVideoList(v: DynamicValue) {LocalVideoList.value = v;},
  get paginationPhone() {return paginationPhone.value;},
  set paginationPhone(v: DynamicValue) {paginationPhone.value = v;},
  get form() {return form;},
  get AddForm() {return AddForm;},
  get gbPagination() {return gbPagination.value;},
  formatDateTime: formatDateTime,
  onChangeGroup: onChangeGroup,
  AddVideoAction: AddVideoAction,
  getSystemVideoList: getSystemVideoList,
  onGBSearch: onGBSearch,
  onGBTableChange: onGBTableChange,
  getGB28281VideoList: getGB28281VideoList,
  getGB28281LegacyVideoList: getGB28281LegacyVideoList,
  getSystemLocalVideoList: getSystemLocalVideoList,
  showModal: showModal,
  selectVideo: selectVideo,
  delVideo: delVideo,
  handleCancel: handleCancel,
  resetUploadProgress: resetUploadProgress,
  updateUploadProgress: updateUploadProgress,
  hasUploadingFile: hasUploadingFile,
  afterUpload: afterUpload
};
const refsList: Record<string, DynamicValue> = {};
const refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && refsList[key]) {refsList[key].value = value;return true;}return false;} });
  const __i18nProxy: DynamicValue = { get locale() { return __locale.value; }, set locale(v: DynamicValue) { __locale.value = v; }, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
videoServer.value = location.host;
isMobile.value = false;
radioValue.value = 1;
GBVideoList.value = [];
GB28181Server.value = "/gb28181";
gbKeyword.value = "";
gbPage.value = 1;
gbPageSize.value = 15;
gbTotal.value = 0;
gbPaged.value = false;
visible.value = false;
addVisible.value = false;
messageShowLoad.value = false;
VideoServer.value = location.host;
uploadUrl.value = routes.SYSTEMIMAGEUPLOAD;
uploading.value = false;
uploadPercent.value = 0;
uploadStatus.value = "active";
uploadFileName.value = "";
uploadProgressTimer.value = null;
videoList.value = [];
GBColumns.value = [{
  width: "6%",
  slotName: "configComponent.video.TableVideoIndex",
  scopedSlots: {
    customRender: "gbIndex",
    title: "configComponent.video.TableVideoIndex"
  },
  dataIndex: "TableVideoIndex"
}, {
  width: "20%",
  slotName: "configComponent.video.TableVideoName",
  scopedSlots: {
    customRender: "gbName",
    title: "configComponent.video.TableVideoName"
  },
  dataIndex: "Name"
}, {
  width: "20%",
  slotName: "configComponent.video.GBCode",
  scopedSlots: {
    customRender: "gbCode",
    title: "configComponent.video.GBCode"
  },
  dataIndex: "DeviceID"
}, {
  width: "18%",
  slotName: "SystemParams.GB28181Server.GBVideoParentDevice",
  scopedSlots: {
    customRender: "gbDevice",
    title: "SystemParams.GB28181Server.GBVideoParentDevice"
  },
  dataIndex: "ParentID"
}, {
  width: "12%",
  slotName: "configComponent.video.TableVideoStatus",
  scopedSlots: {
    customRender: "gbStatus",
    title: "configComponent.video.TableVideoStatus"
  },
  dataIndex: "Online"
}, {
  slotName: "configComponent.video.TableVideoOpt",
  width: "10%",
  scopedSlots: {
    customRender: "Opt",
    title: "configComponent.video.TableVideoOpt"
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
  slotName: "configComponent.video.TableVideoStatus",
  width: "5%",
  scopedSlots: {
    customRender: "Status",
    title: "configComponent.video.TableVideoStatus"
  },
  dataIndex: "status"
}, {
  slotName: "configComponent.video.TableVideoOpt",
  width: "10%",
  scopedSlots: {
    customRender: "Opt",
    title: "configComponent.video.TableVideoOpt"
  }
}];
columnsPhone.value = [{
  width: "15%",
  slotName: "configComponent.video.TableVideoName",
  scopedSlots: {
    customRender: "Name",
    title: "configComponent.video.TableVideoName"
  },
  dataIndex: "Name"
}, {
  slotName: "configComponent.video.TableVideoOpt",
  width: "10%",
  scopedSlots: {
    customRender: "Opt",
    title: "configComponent.video.TableVideoOpt"
  }
}];
GBColumnsPhone.value = [{
  width: "10%",
  slotName: "configComponent.video.TableVideoName",
  scopedSlots: {
    customRender: "Name",
    title: "configComponent.video.TableVideoName"
  },
  dataIndex: "Name"
}, {
  slotName: "configComponent.video.TableVideoOpt",
  width: "5%",
  scopedSlots: {
    customRender: "Opt",
    title: "configComponent.video.TableVideoOpt"
  }
}];
pagination.value = {
  pageSize: 15,
  showSizeChanger: true
};
LocalVideoList.value = [];
paginationPhone.value = {
  pageSize: 5,
  showSizeChanger: true
};
onMounted(function () {
  state.getSystemVideoList();
});
(() => {
  state.$EventBus.$on("cell-vuex", function (pStoreValue?: DynamicValue) {
    state.videoServer = pStoreValue.PStore.state.setting.videoServer;
    state.isMobile = pStoreValue.PStore.state.setting.isMobile;
  });
})();
defineExpose(state);</script>
<style src="@/styles/views/device/Gb28181Device.css"></style>

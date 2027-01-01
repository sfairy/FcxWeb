<template>

<div class="view-gb28181-device">
  <a-modal :footer="null" :width="isMobile?'300px':'1000px'" :title="$t('configComponent.video.ModelTitle')" on-ok="handleOk" v-drag-modal v-model:open="visible">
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
                          <template #Status="slotScope">
                            <span>
                              <template v-if="1==slotScope">
                                <div class="u-color-74f808">
                                  {{ $t('configComponent.video.VideoOnline') }}</div>
                                </template>
                                <template v-else>
                                  <template v-if="0==slotScope">
                                    <div class="u-color-ea1111">
                                      {{ $t('configComponent.video.VideoOffline') }}</div>
                                    </template>
                                  </template>
                                </span>
                              </template>
                              <template #Opt="slotScope, slotData">
                                <div>
                                  <a class="u-cursor-pointer-color-13c2c2" type="link" @click="selectVideo(1,slotData.key,slotData.Name)">
                                    <AppIcon name="check">
                                    </AppIcon>
                                    <span class="u-margin-left-2px">
                                      {{ $t('configComponent.video.SelectVideo') }}</span>
                                    </a>
                                  </div>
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
                                      <template #gbIndex="slotScope">
                                        {{ slotScope }}</template>
                                        <template #gbName="slotScope, slotData">
                                          {{ slotData.Name||slotData.DeviceID }}</template>
                                          <template #gbCode="slotScope, slotData">
                                            {{ slotData.DeviceID }}</template>
                                            <template #gbDevice="slotScope, slotData">
                                              {{ slotData.DeviceName||slotData.ParentID }}</template>
                                              <template #gbStatus="slotScope, slotData">
                                                <span :class="slotData.Online ? 'status-online' : 'status-offline'">
                                                  {{ slotData.Online?$t('configComponent.video.VideoOnline'):$t('configComponent.video.VideoOffline') }}
                                                </span>
                                              </template>
                                              <template #Opt="slotScope, slotData">
                                                <div>
                                                  <a class="u-cursor-pointer-color-13c2c2" type="link" @click="selectVideo(3,slotData.LiveSubSP,slotData.Name)">
                                                    <AppIcon name="check">
                                                    </AppIcon>
                                                    <span class="u-margin-left-2px">
                                                      {{ $t('configComponent.video.SelectVideo') }}</span>
                                                    </a>
                                                  </div>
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
                                                          <template #renderItem="slotScope, slotData">
                                                            <a-list-item :key="slotData">
                                                              <template #actions><a  @click="selectVideo(4,slotScope.imgurl,slotScope.imgurl)">
                                                                {{ $t('component.systemImageModel.selectImage') }}</a></template>
                                                                <a-list-item-meta>
                                                                  <template #title><span >
                                                                    {{ slotScope.name }}</span></template>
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
import { ref as __ref, computed as __computed, watch as __watch, provide as __provide, onMounted as __onMounted, onActivated as __onActivated, onBeforeUnmount as __onBeforeUnmount, onUnmounted as __onUnmounted, onUpdated as __onUpdated, onDeactivated as __onDeactivated, nextTick as __nextTick } from "vue";
import { useRoute as __useRoute, useRouter as __useRouter, onBeforeRouteLeave as __onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat as __createPiniaCompat } from "@/composables/usePiniaCompat";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { eventBus as __eventBus } from "@/utils/event-bus";
import { createLegacyForm as __createLegacyForm } from "@/composables/useForm";
import * as videoApi from "@/api/services/VideoApi";
import * as systemApi from "@/api/services/SystemApi";
import { dayjs } from "@/utils/date";
import * as systemImageApi from "@/api/services/SystemImageApi";
import * as routes from "@/constants/Routes";
import * as webrtcStreamUtils from "@/utils/modules/WebrtcStreamUtils";
import type { DynamicValue } from "@/types/dynamic";
defineOptions({ name: "SystemVideoModel" });
const __propsDecl = defineProps({
  networkVideo: {
    type: Object,
    required: true
  }
});
const __emitDecl = defineEmits(["onSelectVideo"]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const computedValue = dayjs;
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createPiniaCompat();
const __form_ref_form = __ref(null);
const __form_ref_AddForm = __ref(null);
const form = __createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, DynamicValue>;
const AddForm = __createLegacyForm({ formRef: __form_ref_AddForm }) as unknown as Record<string, DynamicValue>;
const networkVideo = __computed(() => __propsDecl["networkVideo"]);
const videoServer = __ref(undefined);
const isMobile = __ref(undefined);
const radioValue = __ref(undefined);
const GBVideoList = __ref(undefined);
const GB28181Server = __ref(undefined);
const gbKeyword = __ref(undefined);
const gbPage = __ref(undefined);
const gbPageSize = __ref(undefined);
const gbTotal = __ref(undefined);
const gbPaged = __ref(undefined);
const visible = __ref(undefined);
const addVisible = __ref(undefined);
const messageShowLoad = __ref(undefined);
const VideoServer = __ref(undefined);
const uploadUrl = __ref(undefined);
const uploading = __ref(undefined);
const uploadPercent = __ref(undefined);
const uploadStatus = __ref(undefined);
const uploadFileName = __ref(undefined);
const uploadProgressTimer = __ref(undefined);
const videoList = __ref(undefined);
const GBColumns = __ref(undefined);
const columns = __ref(undefined);
const columnsPhone = __ref(undefined);
const GBColumnsPhone = __ref(undefined);
const pagination = __ref(undefined);
const LocalVideoList = __ref(undefined);
const paginationPhone = __ref(undefined);
const gbPagination = __computed(function () {
  var componentInstance = __state;
  return __state.isMobile ? __state.paginationPhone : Object.assign({}, __state.pagination, {
    current: __state.gbPage,
    pageSize: __state.gbPageSize,
    total: __state.gbTotal,
    showTotal: function (itemValue?: DynamicValue) {
      return "".concat(componentInstance.$t("SystemParams.GB28181Server.TotalChannels"), ": ").concat(itemValue);
    }
  });
});
function formatDateTime(currentFieldValue) {
  var dateValue = new Date(currentFieldValue),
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
  event.target.value == 1 ? __state.getSystemVideoList() : event.target.value == 3 ? (__state.gbPage = 1, __state.getGB28281VideoList()) : event.target.value == 4 && __state.getSystemLocalVideoList();
}
function AddVideoAction() {
  var componentInstanceSecondary = __state,
    componentInstanceTertiary = __state;
  __state.AddForm.validateFields(function (fieldValue?: DynamicValue) {
    if (!fieldValue) {
      var entityRecord: Record<string, DynamicValue> = {
        name: componentInstanceSecondary.AddForm.getFieldValue("name"),
        ip: componentInstanceSecondary.AddForm.getFieldValue("ip"),
        port: parseInt(componentInstanceSecondary.AddForm.getFieldValue("port")),
        user: componentInstanceSecondary.AddForm.getFieldValue("user"),
        password: componentInstanceSecondary.AddForm.getFieldValue("password"),
        url: componentInstanceSecondary.AddForm.getFieldValue("RtspUrl")
      };
      videoApi.addVideo(entityRecord).then(function (response?: DynamicValue) {
        response.data.code == 0 ? (componentInstanceTertiary.getSystemVideoList(), componentInstanceTertiary.addVisible = false) : __message.success(componentInstanceTertiary.$t("alarm.trigger.AddFailed"));
      });
    }
  });
}
function getSystemVideoList() {
  var componentInstanceQuaternary = __state;
  componentInstanceQuaternary.videoList = [];
  componentInstanceQuaternary.messageShowLoad = true;
  videoApi.getVideoList().then(function (responseSecondary?: DynamicValue) {
    if (null != responseSecondary.data.list) {
      for (var resultRecord: DynamicValue = {}, numericValue = 0; numericValue < responseSecondary.data.list.length; numericValue++) {
        resultRecord.key = responseSecondary.data.list[numericValue].Uuid;
        resultRecord.ip = responseSecondary.data.list[numericValue].Ip;
        resultRecord.Name = responseSecondary.data.list[numericValue].Name;
        resultRecord.port = responseSecondary.data.list[numericValue].Port;
        resultRecord.password = responseSecondary.data.list[numericValue].Password;
        resultRecord.user = responseSecondary.data.list[numericValue].User;
        resultRecord.status = responseSecondary.data.list[numericValue].Status;
        resultRecord.uuid = responseSecondary.data.list[numericValue].Uuid;
        componentInstanceQuaternary.videoList.push(resultRecord);
        resultRecord = {};
      }
    }
    componentInstanceQuaternary.messageShowLoad = false;
  });
}
function onGBSearch() {
  __state.gbPage = 1;
  __state.getGB28281VideoList();
}
function onGBTableChange(pagination) {
  __state.gbPage = pagination && pagination.current ? pagination.current : 1;
  __state.gbPageSize = pagination && pagination.pageSize ? pagination.pageSize : __state.gbPageSize;
  __state.getGB28281VideoList();
}
function getGB28281VideoList() {
  var componentInstanceQuinary = __state;
  componentInstanceQuinary.messageShowLoad = true;
  componentInstanceQuinary.GBVideoList = [];
  var normalizedText = String(componentInstanceQuinary.gbKeyword || "").trim(),
    computedValueSecondary = (componentInstanceQuinary.gbPage - 1) * componentInstanceQuinary.gbPageSize;
  systemApi.getGb28181ServerStatus({
    channelKeyword: normalizedText,
    channelOffset: computedValueSecondary,
    channelLimit: componentInstanceQuinary.gbPageSize
  }).then(function (responseTertiary?: DynamicValue) {
    var selectedValue = responseTertiary && void 0 !== responseTertiary.data ? responseTertiary.data : responseTertiary,
      selectedValueSecondary = selectedValue && selectedValue.result;
    if (selectedValue && selectedValue.code === 0 && selectedValueSecondary && Array.isArray(selectedValueSecondary.channels)) {
      componentInstanceQuinary.GB28181Server = "/gb28181";
      var resultRecordSecondary: DynamicValue = {},
        resultRecordTertiary: Record<string, DynamicValue> = {};
      (selectedValueSecondary.devices || []).forEach(function (entryItem?: DynamicValue) {
        resultRecordSecondary[entryItem.deviceId] = !!entryItem.online;
        resultRecordTertiary[entryItem.deviceId] = entryItem.name || entryItem.deviceId;
      });
      var channelsValue = selectedValueSecondary.channels;
      componentInstanceQuinary.gbTotal = selectedValueSecondary.channelPaged ? selectedValueSecondary.totalChannels || 0 : channelsValue.length;
      componentInstanceQuinary.gbPaged = !!selectedValueSecondary.channelPaged;
      var itemList: DynamicValue[] = [];
      return channelsValue.forEach(function (entryItemSecondary?: DynamicValue, itemIndex?: DynamicValue) {
        var selectedValueTertiary = entryItemSecondary.parentId || entryItemSecondary.deviceId;
        itemList.push({
          TableVideoIndex: computedValueSecondary + itemIndex + 1,
          Name: entryItemSecondary.name || entryItemSecondary.deviceId,
          DeviceID: entryItemSecondary.deviceId,
          ParentID: selectedValueTertiary,
          DeviceName: resultRecordTertiary[selectedValueTertiary] || selectedValueTertiary,
          Model: entryItemSecondary.codec || "",
          Status: entryItemSecondary.status,
          Online: void 0 === resultRecordSecondary[selectedValueTertiary] || resultRecordSecondary[selectedValueTertiary],
          LiveSubSP: selectedValueTertiary + "/" + entryItemSecondary.deviceId
        });
      }), componentInstanceQuinary.GBVideoList = itemList, void (componentInstanceQuinary.messageShowLoad = false);
    }
    componentInstanceQuinary.getGB28281LegacyVideoList();
  }).catch(function () {
    componentInstanceQuinary.getGB28281LegacyVideoList();
  });
}
function getGB28281LegacyVideoList() {
  var componentInstanceSenary = __state;
  videoApi.getGB28181VideoList().then(function (responseQuaternary?: DynamicValue) {
    var selectedValueQuaternary = responseQuaternary && void 0 !== responseQuaternary.data ? responseQuaternary.data : responseQuaternary;
    componentInstanceSenary.GB28181Server = selectedValueQuaternary && selectedValueQuaternary.GB28181Server || "/gb28181";
    var secondaryUuidList: DynamicValue[] = [];
    try {
      secondaryUuidList = "string" == typeof selectedValueQuaternary.data ? JSON.parse(selectedValueQuaternary.data) : selectedValueQuaternary.data || [];
    } catch (localValue: DynamicValue) {
      secondaryUuidList = [];
    }
    for (var itemListTertiary: DynamicValue[] = [], numericValueSecondary = 0, numericValueTertiary = 0; numericValueTertiary < secondaryUuidList.length; numericValueTertiary++) for (var numericValue3Value = secondaryUuidList[numericValueTertiary], selectedValueQuinary = numericValue3Value.Channels || [], numericValueQuaternary = 0; numericValueQuaternary < selectedValueQuinary.length; numericValueQuaternary++) {
      numericValueSecondary++;
      var numericValue4Value = selectedValueQuinary[numericValueQuaternary];
      itemListTertiary.push({
        TableVideoIndex: numericValueSecondary,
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
    var normalizedTextSecondary = String(componentInstanceSenary.gbKeyword || "").trim().toLowerCase(),
      selectedValueSenary = normalizedTextSecondary ? itemListTertiary.filter(function (entryItemTertiary?: DynamicValue) {
        return -1 !== String(entryItemTertiary.Name).toLowerCase().indexOf(normalizedTextSecondary) || -1 !== String(entryItemTertiary.DeviceID).toLowerCase().indexOf(normalizedTextSecondary) || -1 !== String(entryItemTertiary.ParentID).toLowerCase().indexOf(normalizedTextSecondary);
      }) : itemListTertiary;
    componentInstanceSenary.gbTotal = selectedValueSenary.length;
    componentInstanceSenary.gbPaged = false;
    var computedValueTertiary = (componentInstanceSenary.gbPage - 1) * componentInstanceSenary.gbPageSize;
    componentInstanceSenary.GBVideoList = selectedValueSenary.slice(computedValueTertiary, computedValueTertiary + componentInstanceSenary.gbPageSize);
    componentInstanceSenary.messageShowLoad = false;
  }).catch(function () {
    componentInstanceSenary.GBVideoList = [];
    componentInstanceSenary.gbTotal = 0;
    componentInstanceSenary.messageShowLoad = false;
  });
}
function getSystemLocalVideoList() {
  var componentInstanceSeptenary = __state;
  componentInstanceSeptenary.LocalVideoList = [];
  systemImageApi.systemImageList().then(function (responseQuinary?: DynamicValue) {
    if (null != responseQuinary.data.list) {
      componentInstanceSeptenary.imageList = [];
      componentInstanceSeptenary.model3DList = [];
      for (var numericValueQuinary = 0; numericValueQuinary < responseQuinary.data.list.length; numericValueQuinary++) {
        var resultRecordQuaternary: DynamicValue = {};
        resultRecordQuaternary.imgurl = responseQuinary.data.list[numericValueQuinary].path;
        resultRecordQuaternary.name = responseQuinary.data.list[numericValueQuinary].name;
        resultRecordQuaternary.startAt = componentInstanceSeptenary.formatDateTime(responseQuinary.data.list[numericValueQuinary].UpdatedAt);
        responseQuinary.data.list[numericValueQuinary].type == 4 && componentInstanceSeptenary.LocalVideoList.push(resultRecordQuaternary);
        resultRecordQuaternary = {};
      }
    }
  });
}
function showModal() {
  __state.visible = true;
  __state.radioValue === 3 && __state.getGB28281VideoList();
}
function selectVideo(entryValue, dataValue, optionValue) {
  var textPayload = "";
  textPayload = entryValue == 1 ? webrtcStreamUtils.buildWebrtcStreamUrl(__state.videoServer || location.host, dataValue) : entryValue == 3 ? webrtcStreamUtils.buildGb28181HdlFlvUrl(__state.GB28181Server, dataValue) : dataValue;
  __state.$emit("onSelectVideo", {
    type: entryValue,
    key: dataValue,
    url: textPayload,
    name: optionValue,
    uuid: entryValue == 1 ? dataValue : ""
  });
  __state.visible = false;
}
function delVideo(inputValue) {
  var componentInstanceOctonary = __state,
    uuidRecord: Record<string, DynamicValue> = {
      uuid: inputValue
    };
  videoApi.delVideo(uuidRecord).then(function (responseSenary?: DynamicValue) {
    responseSenary.data.code == 0 ? (componentInstanceOctonary.getSystemVideoList(), __message.success(componentInstanceOctonary.$t("component.systemImageModel.delImageSuccess"))) : __message.error(componentInstanceOctonary.$t("component.systemImageModel.delImageFailed"));
  });
}
function handleCancel() {
  __state.visible = false;
}
function resetUploadProgress() {
  var componentInstanceNonary = __state;
  __state.uploadProgressTimer && clearTimeout(__state.uploadProgressTimer);
  __state.uploadProgressTimer = setTimeout(function () {
    componentInstanceNonary.uploading = false;
    componentInstanceNonary.uploadPercent = 0;
    componentInstanceNonary.uploadStatus = "active";
    componentInstanceNonary.uploadFileName = "";
    componentInstanceNonary.uploadProgressTimer = null;
  }, 800);
}
function updateUploadProgress(recordItem) {
  __state.uploadProgressTimer && (clearTimeout(__state.uploadProgressTimer), __state.uploadProgressTimer = null);
  __state.uploadFileName = recordItem && recordItem.name ? recordItem.name : "";
  __state.uploadPercent = Math.min(99, Math.floor(recordItem && recordItem.percent || 0));
  __state.uploadStatus = "active";
}
function hasUploadingFile(fileListValue) {
  return !(!fileListValue.fileList || !fileListValue.fileList.some(function (entryItemQuaternary?: DynamicValue) {
    return "uploading" === entryItemQuaternary.status;
  }));
}
function afterUpload(fileValue) {
  if ("uploading" === fileValue.file.status) return __state.uploading = true, void __state.updateUploadProgress(fileValue.file);
  var hasUploadingFileValue = __state.hasUploadingFile(fileValue);
  (__state.uploading = hasUploadingFileValue, "done" === fileValue.file.status) ? (__state.uploadPercent = 100, fileValue.file.response.Code == 2002 ? (__state.uploadStatus = "success", __state.getSystemLocalVideoList(), __message.success(__state.$t("component.systemImageModel.uploadSuccess"))) : (__state.uploadStatus = "exception", __message.error(__state.$t("component.systemImageModel.uploadFailed"))), hasUploadingFileValue ? __state.uploadStatus = "active" : __state.resetUploadProgress()) : "error" === fileValue.file.status && (__state.uploadStatus = "exception", __message.error(__state.$t("component.systemImageModel.uploadFailed")), hasUploadingFileValue ? __state.uploadStatus = "active" : __state.resetUploadProgress());
}
const __state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return __refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return __eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => __createLegacyForm() }; }, 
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
const __refsList: Record<string, DynamicValue> = {};
const __refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = __refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && __refsList[key]) {__refsList[key].value = value;return true;}return false;} });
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
__onMounted(function () {
  __state.getSystemVideoList();
});
(() => {
  var componentInstanceDenary = __state;
  __state.$EventBus.$on("cell-vuex", function (pStoreValue?: DynamicValue) {
    componentInstanceDenary.videoServer = pStoreValue.PStore.state.setting.videoServer;
    componentInstanceDenary.isMobile = pStoreValue.PStore.state.setting.isMobile;
  });
})();
defineExpose(__state);</script>
<style src="@/styles/views/device/Gb28181Device.css"></style>

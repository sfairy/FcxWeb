<template>
<div>
  <a-modal footer="" :width="isMobile?'300px':'1000px'" :title="$t('configComponent.video.ModelTitle')" on-ok="handleOk" v-model="visible" v-drag-modal="">
    <div style="padding: 10px">
      <template v-if="isMobile">
      </template>
      <template v-else>
        <div>
          <a-radio-group v-model="radioValue" @change="onChangeGroup">
            <a-radio value="1">
              {{ " "+$t("configComponent.video.CamVideo")+" " }}</a-radio>
              <a-radio value="3">
                {{ " "+$t("configComponent.video.NetworkGB28281Video")+" " }}
              </a-radio>
              <a-radio value="2">
                {{ " "+$t("configComponent.video.NetworkVideo")+" " }}</a-radio>
                <a-radio value="4">
                  {{ " "+$t("configComponent.video.LocalVideo")+" " }}</a-radio>
                </a-radio-group>
                <a-divider dashed="">
                </a-divider>
              </div>
            </template>
            <template v-if="1==radioValue">
              <div>
                <template v-if="isMobile">
                </template>
                <template v-else>
                  <a-button :disabled="messageShowLoad" type="default" @click="(clickEvent) => (getSystemVideoList())">
                    {{ " "+$t("configComponent.video.VideoRefresh")+" " }}</a-button>
                  </template>
                  <div>
                    <a-table rowKey="Name" :pagination="isMobile?paginationPhone:pagination" :columns="isMobile?columnsPhone:columns" :data-source="videoList">
                      <template v-for="(vforEvent, vforEvent2) in columns">
                        <template>
                          <span :key="vforEvent2">
                            {{ $t(vforEvent.slotName) }}</span>
                          </template>
                        </template>
                        <template #Status="slotScope">
                          <span>
                            <template v-if="1==slotScope.text">
                              <div style="color: #74f808">
                                {{ " "+$t("configComponent.video.VideoOnline")+" " }}</div>
                              </template>
                              <template v-else>
                                <template v-if="0==slotScope.text">
                                  <div style="color: #ea1111">
                                    {{ " "+$t("configComponent.video.VideoOffline")+" " }}</div>
                                  </template>
                                  <template v-else>
                                  </template>
                                </template>
                              </span>
                            </template>
                            <template #Opt="slotScope">
                              <div>
                                <a type="link" style="cursor: pointer; color: #13C2C2" @click="(clickEvent2) => (selectVideo(1,slotData.key,slotData.Name))">
                                  <a-icon type="check">
                                  </a-icon>
                                  <span style="margin-left: 2px">
                                    {{ $t("configComponent.video.SelectVideo") }}</span>
                                  </a>
                                </div>
                              </template>
                            </a-table>
                          </div>
                        </div>
                      </template>
                      <template v-else>
                      </template>
                      <template v-if="3==radioValue">
                        <div>
                          <div class="gb-video-toolbar">
                            <template v-if="isMobile">
                            </template>
                            <template v-else>
                              <a-input-search :placeholder="$t('SystemParams.GB28181Server.GBVideoSearch')" allow-clear="" v-model="gbKeyword" style="width: 240px; margin-right: 8px" @search="onGBSearch">
                              </a-input-search>
                            </template>
                            <template v-if="isMobile">
                            </template>
                            <template v-else>
                              <a-button :disabled="messageShowLoad" type="default" @click="(clickEvent3) => (getGB28281VideoList())">
                                {{ $t("configComponent.video.VideoRefresh") }}</a-button>
                              </template>
                            </div>
                            <div>
                              <a-table rowKey="TableVideoIndex" :pagination="gbPagination" :columns="isMobile?GBColumnsPhone:GBColumns" :data-source="GBVideoList" :loading="messageShowLoad" @change="onGBTableChange">
                                <template v-if="isMobile">
                                  <template v-for="(vforEvent3, vforEvent4) in GBColumnsPhone">
                                    <template>
                                      <span :key="vforEvent4">
                                        {{ $t(vforEvent3.slotName) }}</span>
                                      </template>
                                    </template>
                                  </template>
                                  <template v-else>
                                    <template v-for="(vforEvent5, vforEvent6) in GBColumns">
                                      <template>
                                        <span :key="vforEvent6">
                                          {{ $t(vforEvent5.slotName) }}</span>
                                        </template>
                                      </template>
                                    </template>
                                    <template #gbIndex="slotScope">
                                      {{ slotScope }}</template>
                                      <template #gbName="slotScope">
                                        {{ slotData.Name||slotData.DeviceID }}</template>
                                        <template #gbCode="slotScope">
                                          {{ slotData.DeviceID }}</template>
                                          <template #gbDevice="slotScope">
                                            {{ slotData.DeviceName||slotData.ParentID }}</template>
                                            <template #gbStatus="slotScope">
                                              <span :style="{color:slotData.Online?'#74f808':'#ea1111'}">
                                                {{ " "+(slotData.Online?$t("configComponent.video.VideoOnline"):$t("configComponent.video.VideoOffline"))+" " }}
                                              </span>
                                            </template>
                                            <template #Opt="slotScope">
                                              <div>
                                                <a type="link" style="cursor: pointer; color: #13C2C2" @click="(clickEvent4) => (selectVideo(3,slotData.LiveSubSP,slotData.Name))">
                                                  <a-icon type="check">
                                                  </a-icon>
                                                  <span style="margin-left: 2px">
                                                    {{ $t("configComponent.video.SelectVideo") }}</span>
                                                  </a>
                                                </div>
                                              </template>
                                            </a-table>
                                          </div>
                                        </div>
                                      </template>
                                      <template v-else>
                                      </template>
                                      <template v-if="2!=radioValue||isMobile">
                                      </template>
                                      <template v-else>
                                        <div>
                                          <a-form :label-col="{span:3}" :wrapper-col="{span:20}">
                                            <a-form-item :label="$t('configComponent.video.TableVideoName')">
                                              <a-input :default-value="networkVideo.name" v-model="networkVideo.name">
                                              </a-input>
                                            </a-form-item>
                                            <a-form-item :label="$t('configComponent.video.NetworkVideoUrl')">
                                              <a-input :default-value="networkVideo.url" v-model="networkVideo.url">
                                              </a-input>
                                            </a-form-item>
                                            <a-form-item>
                                              <div style="margin-top: 5px; margin-left: 120px">
                                                <a-button key="submit" type="primary" @click="(clickEvent5) => (selectVideo(0,networkVideo.url,networkVideo.name))">
                                                  {{ $t("component.systemImageModel.networkImageBtn") }}</a-button>
                                                </div>
                                              </a-form-item>
                                            </a-form>
                                          </div>
                                        </template>
                                        <template v-if="4==radioValue">
                                          <div>
                                            <div style="padding: 10px; height: auto">
                                              <div style="margin-bottom: 5px">
                                                <a-upload name="file" :multiple="true" :action="uploadUrl" :showUploadList="false" @change="afterUpload">
                                                  <a-button>
                                                    <a-icon type="upload">
                                                    </a-icon>
                                                    {{ " "+$t("displayConfig.Properties.upload")+" " }}</a-button>
                                                  </a-upload>
                                                  <template v-if="uploading||uploadPercent>0">
                                                    <div class="upload-progress">
                                                      <div class="upload-progress-name">
                                                        {{ uploadFileName }}</div>
                                                        <a-progress :percent="uploadPercent" :status="uploadStatus" size="small">
                                                        </a-progress>
                                                      </div>
                                                    </template>
                                                    <template v-else>
                                                    </template>
                                                  </div>
                                                  <div>
                                                    <div>
                                                      <a-list size="small" :pagination="pagination" :data-source="LocalVideoList">
                                                        <template #renderItem="slotScope">
                                                          <a-list-item :key="slotData">
                                                            <a slot="actions" @click="(clickEvent6) => (selectVideo(4,slotScope.imgurl,slotScope.imgurl))">
                                                              {{ $t("component.systemImageModel.selectImage") }}</a>
                                                              <a-list-item-meta>
                                                                <span slot="title">
                                                                  {{ slotScope.name }}</span>
                                                                </a-list-item-meta>
                                                              </a-list-item>
                                                            </template>
                                                          </a-list>
                                                        </div>
                                                      </div>
                                                    </div>
                                                  </div>
                                                </template>
                                                <template v-else>
                                                </template>
                                              </div>
                                            </a-modal>
                                          </div>
</template>

<script>import * as videoApi from "@/api/services/videoApi.js";
import * as systemApi from "@/api/services/systemApi.js";
import moment from "moment";
import * as systemImageApi from "@/api/services/systemImageApi.js";
import * as routes from "@/constants/routes.js";
import * as webrtcStreamUtils from "@/utils/modules/webrtcStreamUtils.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
const computedValue = moment;
export default {
  name: "SystemVideoModel",
  data: function () {
    return {
      videoServer: location.host,
      isMobile: false,
      AddForm: this.$form.createForm(this),
      radioValue: 1,
      GBVideoList: [],
      GB28181Server: "/gb28181",
      gbKeyword: "",
      gbPage: 1,
      gbPageSize: 15,
      gbTotal: 0,
      gbPaged: false,
      visible: false,
      addVisible: false,
      messageShowLoad: false,
      VideoServer: location.host,
      uploadUrl: routes.SYSTEMIMAGEUPLOAD,
      uploading: false,
      uploadPercent: 0,
      uploadStatus: "active",
      uploadFileName: "",
      uploadProgressTimer: null,
      videoList: [],
      GBColumns: [{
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
      }],
      columns: [{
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
      }],
      columnsPhone: [{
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
      }],
      GBColumnsPhone: [{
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
      }],
      pagination: {
        pageSize: 15,
        showSizeChanger: true
      },
      LocalVideoList: [],
      paginationPhone: {
        pageSize: 5,
        showSizeChanger: true
      }
    };
  },
  props: {
    networkVideo: {
      type: Object,
      required: true
    }
  },
  mounted: function () {
    this.getSystemVideoList();
  },
  computed: {
    gbPagination: function () {
      var componentInstance = this;
      return this.isMobile ? this.paginationPhone : Object.assign({}, this.pagination, {
        current: this.gbPage,
        pageSize: this.gbPageSize,
        total: this.gbTotal,
        showTotal: function (itemValue) {
          return "".concat(componentInstance.$t("SystemParams.GB28181Server.TotalChannels"), ": ").concat(itemValue);
        }
      });
    }
  },
  methods: {
    formatDateTime: function (currentValue) {
      var dateValue = new Date(currentValue),
        getFullYearValue = dateValue.getFullYear(),
        combinedText = dateValue.getMonth() + 1;
      combinedText = combinedText < 10 ? "0" + combinedText : combinedText;
      var getDateValue = dateValue.getDate();
      getDateValue = getDateValue < 10 ? "0" + getDateValue : getDateValue;
      var getHoursValue = dateValue.getHours();
      getHoursValue = getHoursValue < 10 ? "0" + getHoursValue : getHoursValue;
      var getMinutesValue = dateValue.getMinutes();
      getMinutesValue = getMinutesValue < 10 ? "0" + getMinutesValue : getMinutesValue;
      var getSecondsValue = dateValue.getSeconds();
      return getFullYearValue + "-" + combinedText + "-" + getDateValue + " " + getHoursValue + ":" + getMinutesValue + ":" + (getSecondsValue = getSecondsValue < 10 ? "0" + getSecondsValue : getSecondsValue);
    },
    onChangeGroup: function (event) {
      event.target.value == 1 ? this.getSystemVideoList() : event.target.value == 3 ? (this.gbPage = 1, this.getGB28281VideoList()) : event.target.value == 4 && this.getSystemLocalVideoList();
    },
    AddVideoAction: function () {
      var componentInstance2 = this,
        componentInstance3 = this;
      this.AddForm.validateFields(function (fieldValue) {
        if (!fieldValue) {
          var entityRecord = {
            name: componentInstance2.AddForm.getFieldValue("name"),
            ip: componentInstance2.AddForm.getFieldValue("ip"),
            port: parseInt(componentInstance2.AddForm.getFieldValue("port")),
            user: componentInstance2.AddForm.getFieldValue("user"),
            password: componentInstance2.AddForm.getFieldValue("password"),
            url: componentInstance2.AddForm.getFieldValue("RtspUrl")
          };
          videoApi.addVideo(entityRecord).then(function (response2) {
            response2.data.code == 0 ? (componentInstance3.getSystemVideoList(), componentInstance3.addVisible = false) : componentInstance3.$message.success(componentInstance3.$t("alarm.trigger.AddFailed"));
          });
        }
      });
    },
    getSystemVideoList: function () {
      var componentInstance4 = this;
      componentInstance4.videoList = [];
      componentInstance4.messageShowLoad = true;
      videoApi.getVideoList().then(function (response3) {
        if (null != response3.data.list) {
          for (var resultRecord = {}, numericValue = 0; numericValue < response3.data.list.length; numericValue++) {
            resultRecord.key = response3.data.list[numericValue].Uuid;
            resultRecord.ip = response3.data.list[numericValue].Ip;
            resultRecord.Name = response3.data.list[numericValue].Name;
            resultRecord.port = response3.data.list[numericValue].Port;
            resultRecord.password = response3.data.list[numericValue].Password;
            resultRecord.user = response3.data.list[numericValue].User;
            resultRecord.status = response3.data.list[numericValue].Status;
            resultRecord.uuid = response3.data.list[numericValue].Uuid;
            componentInstance4.videoList.push(resultRecord);
            resultRecord = {};
          }
        }
        componentInstance4.messageShowLoad = false;
      });
    },
    onGBSearch: function () {
      this.gbPage = 1;
      this.getGB28281VideoList();
    },
    onGBTableChange: function (pagination2) {
      this.gbPage = pagination2 && pagination2.current ? pagination2.current : 1;
      this.gbPageSize = pagination2 && pagination2.pageSize ? pagination2.pageSize : this.gbPageSize;
      this.getGB28281VideoList();
    },
    getGB28281VideoList: function () {
      var componentInstance5 = this;
      componentInstance5.messageShowLoad = true;
      componentInstance5.GBVideoList = [];
      var normalizedText = String(componentInstance5.gbKeyword || "").trim(),
        computedValue2 = (componentInstance5.gbPage - 1) * componentInstance5.gbPageSize;
      systemApi.getGb28181ServerStatus({
        channelKeyword: normalizedText,
        channelOffset: computedValue2,
        channelLimit: componentInstance5.gbPageSize
      }).then(function (response4) {
        var selectedValue = response4 && void 0 !== response4.data ? response4.data : response4,
          selectedValue2 = selectedValue && selectedValue.result;
        if (selectedValue && selectedValue.code === 0 && selectedValue2 && Array.isArray(selectedValue2.channels)) {
          componentInstance5.GB28181Server = "/gb28181";
          var resultRecord2 = {},
            resultRecord3 = {};
          (selectedValue2.devices || []).forEach(function (item) {
            resultRecord2[item.deviceId] = !!item.online;
            resultRecord3[item.deviceId] = item.name || item.deviceId;
          });
          var channelsValue = selectedValue2.channels;
          componentInstance5.gbTotal = selectedValue2.channelPaged ? selectedValue2.totalChannels || 0 : channelsValue.length;
          componentInstance5.gbPaged = !!selectedValue2.channelPaged;
          var itemList = [];
          return channelsValue.forEach(function (item2, itemIndex) {
            var selectedValue3 = item2.parentId || item2.deviceId;
            itemList.push({
              TableVideoIndex: computedValue2 + itemIndex + 1,
              Name: item2.name || item2.deviceId,
              DeviceID: item2.deviceId,
              ParentID: selectedValue3,
              DeviceName: resultRecord3[selectedValue3] || selectedValue3,
              Model: item2.codec || "",
              Status: item2.status,
              Online: void 0 === resultRecord2[selectedValue3] || resultRecord2[selectedValue3],
              LiveSubSP: selectedValue3 + "/" + item2.deviceId
            });
          }), componentInstance5.GBVideoList = itemList, void (componentInstance5.messageShowLoad = false);
        }
        componentInstance5.getGB28281LegacyVideoList();
      }).catch(function () {
        componentInstance5.getGB28281LegacyVideoList();
      });
    },
    getGB28281LegacyVideoList: function () {
      var componentInstance6 = this;
      videoApi.getGB28181VideoList().then(function (response5) {
        var selectedValue4 = response5 && void 0 !== response5.data ? response5.data : response5;
        componentInstance6.GB28181Server = selectedValue4 && selectedValue4.GB28181Server || "/gb28181";
        var itemList2 = [];
        try {
          itemList2 = "string" == typeof selectedValue4.data ? JSON.parse(selectedValue4.data) : selectedValue4.data || [];
        } catch (localValue) {
          itemList2 = [];
        }
        for (var itemList3 = [], numericValue2 = 0, numericValue3 = 0; numericValue3 < itemList2.length; numericValue3++) for (var numericValue3Value = itemList2[numericValue3], selectedValue5 = numericValue3Value.Channels || [], numericValue4 = 0; numericValue4 < selectedValue5.length; numericValue4++) {
          numericValue2++;
          var numericValue4Value = selectedValue5[numericValue4];
          itemList3.push({
            TableVideoIndex: numericValue2,
            Name: "" === numericValue4Value.Name || null == numericValue4Value.Name ? numericValue3Value.Name || numericValue3Value.ID : numericValue4Value.Name,
            Manufacturer: numericValue3Value.Manufacturer || "",
            Model: numericValue4Value.Model || "",
            RegisterTime: numericValue3Value.RegisterTime ? computedValue.a(numericValue3Value.RegisterTime).format("YYYY-MM-DD HH:mm:ss") : "",
            UpdateTime: numericValue3Value.UpdateTime ? computedValue.a(numericValue3Value.UpdateTime).format("YYYY-MM-DD HH:mm:ss") : "",
            Status: numericValue4Value.Status,
            Online: false !== numericValue3Value.Online && "OFF" !== String(numericValue4Value.Status).toUpperCase(),
            DeviceID: numericValue4Value.DeviceID,
            ParentID: numericValue3Value.ID,
            DeviceName: numericValue3Value.Name || numericValue3Value.ID,
            LiveSubSP: numericValue3Value.ID + "/" + numericValue4Value.DeviceID
          });
        }
        var normalizedText2 = String(componentInstance6.gbKeyword || "").trim().toLowerCase(),
          selectedValue6 = normalizedText2 ? itemList3.filter(function (item3) {
            return -1 !== String(item3.Name).toLowerCase().indexOf(normalizedText2) || -1 !== String(item3.DeviceID).toLowerCase().indexOf(normalizedText2) || -1 !== String(item3.ParentID).toLowerCase().indexOf(normalizedText2);
          }) : itemList3;
        componentInstance6.gbTotal = selectedValue6.length;
        componentInstance6.gbPaged = false;
        var computedValue3 = (componentInstance6.gbPage - 1) * componentInstance6.gbPageSize;
        componentInstance6.GBVideoList = selectedValue6.slice(computedValue3, computedValue3 + componentInstance6.gbPageSize);
        componentInstance6.messageShowLoad = false;
      }).catch(function () {
        componentInstance6.GBVideoList = [];
        componentInstance6.gbTotal = 0;
        componentInstance6.messageShowLoad = false;
      });
    },
    getSystemLocalVideoList: function () {
      var componentInstance7 = this;
      componentInstance7.LocalVideoList = [];
      systemImageApi.systemImageList().then(function (response6) {
        if (null != response6.data.list) {
          componentInstance7.imageList = [];
          componentInstance7.model3DList = [];
          for (var numericValue5 = 0; numericValue5 < response6.data.list.length; numericValue5++) {
            var resultRecord4 = {};
            resultRecord4.imgurl = response6.data.list[numericValue5].path;
            resultRecord4.name = response6.data.list[numericValue5].name;
            resultRecord4.startAt = componentInstance7.formatDateTime(response6.data.list[numericValue5].UpdatedAt);
            response6.data.list[numericValue5].type == 4 && componentInstance7.LocalVideoList.push(resultRecord4);
            resultRecord4 = {};
          }
        }
      });
    },
    showModal: function () {
      this.visible = true;
      this.radioValue === 3 && this.getGB28281VideoList();
    },
    selectVideo: function (entryValue, dataValue, optionValue) {
      var textValue = "";
      textValue = entryValue == 1 ? webrtcStreamUtils.buildWebrtcStreamUrl(this.videoServer || location.host, dataValue) : entryValue == 3 ? webrtcStreamUtils.buildGb28181HdlFlvUrl(this.GB28181Server, dataValue) : dataValue;
      this.$emit("onSelectVideo", {
        type: entryValue,
        key: dataValue,
        url: textValue,
        name: optionValue,
        uuid: entryValue == 1 ? dataValue : ""
      });
      this.visible = false;
    },
    delVideo: function (inputValue) {
      var componentInstance8 = this,
        uuidRecord = {
          uuid: inputValue
        };
      videoApi.delVideo(uuidRecord).then(function (response7) {
        response7.data.code == 0 ? (componentInstance8.getSystemVideoList(), componentInstance8.$message.success(componentInstance8.$t("component.systemImageModel.delImageSuccess"))) : componentInstance8.$message.error(componentInstance8.$t("component.systemImageModel.delImageFailed"));
      });
    },
    handleCancel: function () {
      this.visible = false;
    },
    resetUploadProgress: function () {
      var componentInstance9 = this;
      this.uploadProgressTimer && clearTimeout(this.uploadProgressTimer);
      this.uploadProgressTimer = setTimeout(function () {
        componentInstance9.uploading = false;
        componentInstance9.uploadPercent = 0;
        componentInstance9.uploadStatus = "active";
        componentInstance9.uploadFileName = "";
        componentInstance9.uploadProgressTimer = null;
      }, 800);
    },
    updateUploadProgress: function (record) {
      this.uploadProgressTimer && (clearTimeout(this.uploadProgressTimer), this.uploadProgressTimer = null);
      this.uploadFileName = record && record.name ? record.name : "";
      this.uploadPercent = Math.min(99, Math.floor(record && record.percent || 0));
      this.uploadStatus = "active";
    },
    hasUploadingFile: function (fileListValue) {
      return !(!fileListValue.fileList || !fileListValue.fileList.some(function (item4) {
        return "uploading" === item4.status;
      }));
    },
    afterUpload: function (fileValue) {
      if ("uploading" === fileValue.file.status) return this.uploading = true, void this.updateUploadProgress(fileValue.file);
      var hasUploadingFileValue = this.hasUploadingFile(fileValue);
      (this.uploading = hasUploadingFileValue, "done" === fileValue.file.status) ? (this.uploadPercent = 100, fileValue.file.response.Code == 2002 ? (this.uploadStatus = "success", this.getSystemLocalVideoList(), this.$message.success(this.$t("component.systemImageModel.uploadSuccess"))) : (this.uploadStatus = "exception", this.$message.error(this.$t("component.systemImageModel.uploadFailed"))), hasUploadingFileValue ? this.uploadStatus = "active" : this.resetUploadProgress()) : "error" === fileValue.file.status && (this.uploadStatus = "exception", this.$message.error(this.$t("component.systemImageModel.uploadFailed")), hasUploadingFileValue ? this.uploadStatus = "active" : this.resetUploadProgress());
    }
  },
  created: function () {
    var componentInstance10 = this;
    this.$EventBus.$on("cell-vuex", function (pStoreValue) {
      componentInstance10.videoServer = pStoreValue.PStore.state.setting.videoServer;
      componentInstance10.isMobile = pStoreValue.PStore.state.setting.isMobile;
    });
  }
};</script>
<style>
/* 反编译自原项目编译样式 chunk-4647540c.css */
.week-mode {
  overflow: hidden;
  -webkit-filter: invert(80%);
  filter: invert(80%);
}
.beauty-scroll {
  -ms-overflow-style: none;
  position: relative;
}
.beauty-scroll::-webkit-scrollbar {
  width: 3px;
  height: 1px;
}
.beauty-scroll::-webkit-scrollbar-thumb {
  border-radius: 3px;
  background: #13c2c2;
}
.beauty-scroll::-webkit-scrollbar-track {
  -webkit-box-shadow: inset 0 0 1px rgba(0, 0, 0, 0);
  border-radius: 3px;
  background: #87e8de;
}
.ant-cascader-menu,
.ant-select-dropdown-menu,
.ant-select-tree {
  -ms-overflow-style: none;
}
.ant-cascader-menu::-webkit-scrollbar,
.ant-select-dropdown-menu::-webkit-scrollbar,
.ant-select-tree::-webkit-scrollbar {
  width: 3px;
  height: 1px;
}
.ant-cascader-menu::-webkit-scrollbar-thumb,
.ant-select-dropdown-menu::-webkit-scrollbar-thumb,
.ant-select-tree::-webkit-scrollbar-thumb {
  border-radius: 3px;
  background: #13c2c2;
}
.ant-cascader-menu::-webkit-scrollbar-track,
.ant-select-dropdown-menu::-webkit-scrollbar-track,
.ant-select-tree::-webkit-scrollbar-track {
  border-radius: 3px;
  background: #87e8de;
}
.ant-cascader-menu::-webkit-scrollbar-button,
.ant-select-dropdown-menu::-webkit-scrollbar-button,
.ant-select-tree::-webkit-scrollbar-button {
  display: none;
  width: 0;
  height: 0;
}
.split-right:not(:last-child) {
  border-right: 1px solid rgba(98, 98, 98, 0.2);
}
.disabled {
  cursor: not-allowed;
  color: rgba(0, 0, 0, 0.25);
  pointer-events: none;
}
#nprogress {
  pointer-events: none;
}
#nprogress .bar {
  background: #13c2c2;
  position: fixed;
  z-index: 1031;
  top: 0;
  left: 0;
  width: 100%;
  height: 2px;
}
#nprogress .peg {
  display: block;
  position: absolute;
  right: 0;
  width: 100px;
  height: 100%;
  -webkit-box-shadow: 0 0 10px #13c2c2, 0 0 5px #13c2c2;
  box-shadow: 0 0 10px #13c2c2, 0 0 5px #13c2c2;
  opacity: 1;
  -webkit-transform: rotate(3deg) translateY(-4px);
  transform: rotate(3deg) translateY(-4px);
}
#nprogress .spinner {
  display: block;
  position: fixed;
  z-index: 1031;
  top: 15px;
  right: 15px;
}
#nprogress .spinner-icon {
  width: 18px;
  height: 18px;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  border: 2px solid transparent;
  border-top-color: #13c2c2;
  border-left-color: #13c2c2;
  border-radius: 50%;
  -webkit-animation: nprogress-spinner-5fe1246f 0.4s linear infinite;
  animation: nprogress-spinner-5fe1246f 0.4s linear infinite;
}
.nprogress-custom-parent {
  overflow: hidden;
  position: relative;
}
.nprogress-custom-parent #nprogress .bar,
.nprogress-custom-parent #nprogress .spinner {
  position: absolute;
}
@-webkit-keyframes nprogress-spinner-5fe1246f {
  0% {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
  }
}
@keyframes nprogress-spinner-5fe1246f {
  0% {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
    transform: rotate(1turn);
  }
}
.operator {
  margin-bottom: 18px;
}
.ant-table-thead > tr > th {
  padding: 10px 10px;
  overflow-wrap: break-word;
}
.ant-table-tbody > tr > td {
  padding: 7px 5px;
  overflow-wrap: break-word;
}
.ant-table-thead > tr > th {
  color: #909399;
  font-weight: 500;
  text-align: left;
  -webkit-transition: background 0.3s ease;
  transition: background 0.3s ease;
}
.permission-block {
  margin-bottom: 8px;
}
.permission-title {
  margin-bottom: 10px;
  color: #606266;
  font-weight: 500;
}
.menu-permission-panel {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  gap: 12px;
  min-height: 320px;
}
.menu-operation-pane,
.menu-tree-pane {
  max-height: 470px;
  overflow-y: auto;
  overflow-x: hidden;
  border: 1px solid #ebeef5;
  border-radius: 4px;
  background: #fff;
}
.menu-tree-pane {
  padding: 8px 8px 8px 4px;
  min-height: 310px;
}
.menu-operation-pane {
  padding: 10px 12px;
  max-height: none;
}
.menu-operation-title {
  margin-bottom: 10px;
  color: #606266;
  font-size: 13px;
  font-weight: 500;
}
.menu-operation-list {
  display: block;
}
.menu-operation-row {
  display: grid;
  grid-template-columns: minmax(120px, 160px) 1fr;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 16px;
  min-height: 38px;
  padding: 4px 0;
}
.menu-operation-name {
  min-width: 0;
  overflow: hidden;
  color: #303133;
  font-size: 13px;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.menu-operation-group {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  min-width: 0;
  -webkit-column-gap: 22px;
  -moz-column-gap: 22px;
  column-gap: 22px;
  -ms-flex-wrap: nowrap;
  flex-wrap: nowrap;
  white-space: nowrap;
}
.menu-operation-group .ant-checkbox-wrapper {
  margin-left: 0;
  line-height: 24px;
  white-space: nowrap;
}
.device-permission-block {
  height: 100%;
  margin-bottom: 0;
}
.device-permission-tip {
  margin-bottom: 8px;
  color: #909399;
  font-size: 12px;
}
.device-tree-pane {
  height: 430px;
  overflow-y: auto;
  overflow-x: hidden;
  border: 1px solid #ebeef5;
  border-radius: 4px;
  padding: 8px 8px 8px 4px;
  background: #fff;
}
</style>
<style>
/* 反编译自原项目编译样式 chunk-399678a0.css */
.week-mode {
  overflow: hidden;
  -webkit-filter: invert(80%);
  filter: invert(80%);
}
.beauty-scroll {
  -ms-overflow-style: none;
  position: relative;
}
.beauty-scroll::-webkit-scrollbar {
  width: 3px;
  height: 1px;
}
.beauty-scroll::-webkit-scrollbar-thumb {
  border-radius: 3px;
  background: #13c2c2;
}
.beauty-scroll::-webkit-scrollbar-track {
  -webkit-box-shadow: inset 0 0 1px rgba(0, 0, 0, 0);
  border-radius: 3px;
  background: #87e8de;
}
.ant-cascader-menu,
.ant-select-dropdown-menu,
.ant-select-tree {
  -ms-overflow-style: none;
}
.ant-cascader-menu::-webkit-scrollbar,
.ant-select-dropdown-menu::-webkit-scrollbar,
.ant-select-tree::-webkit-scrollbar {
  width: 3px;
  height: 1px;
}
.ant-cascader-menu::-webkit-scrollbar-thumb,
.ant-select-dropdown-menu::-webkit-scrollbar-thumb,
.ant-select-tree::-webkit-scrollbar-thumb {
  border-radius: 3px;
  background: #13c2c2;
}
.ant-cascader-menu::-webkit-scrollbar-track,
.ant-select-dropdown-menu::-webkit-scrollbar-track,
.ant-select-tree::-webkit-scrollbar-track {
  border-radius: 3px;
  background: #87e8de;
}
.ant-cascader-menu::-webkit-scrollbar-button,
.ant-select-dropdown-menu::-webkit-scrollbar-button,
.ant-select-tree::-webkit-scrollbar-button {
  display: none;
  width: 0;
  height: 0;
}
.split-right:not(:last-child) {
  border-right: 1px solid rgba(98, 98, 98, 0.2);
}
.disabled {
  cursor: not-allowed;
  color: rgba(0, 0, 0, 0.25);
  pointer-events: none;
}
#nprogress {
  pointer-events: none;
}
#nprogress .bar {
  background: #13c2c2;
  position: fixed;
  z-index: 1031;
  top: 0;
  left: 0;
  width: 100%;
  height: 2px;
}
#nprogress .peg {
  display: block;
  position: absolute;
  right: 0;
  width: 100px;
  height: 100%;
  -webkit-box-shadow: 0 0 10px #13c2c2, 0 0 5px #13c2c2;
  box-shadow: 0 0 10px #13c2c2, 0 0 5px #13c2c2;
  opacity: 1;
  -webkit-transform: rotate(3deg) translateY(-4px);
  transform: rotate(3deg) translateY(-4px);
}
#nprogress .spinner {
  display: block;
  position: fixed;
  z-index: 1031;
  top: 15px;
  right: 15px;
}
#nprogress .spinner-icon {
  width: 18px;
  height: 18px;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  border: 2px solid transparent;
  border-top-color: #13c2c2;
  border-left-color: #13c2c2;
  border-radius: 50%;
  -webkit-animation: nprogress-spinner-3e1ae642 0.4s linear infinite;
  animation: nprogress-spinner-3e1ae642 0.4s linear infinite;
}
.nprogress-custom-parent {
  overflow: hidden;
  position: relative;
}
.nprogress-custom-parent #nprogress .bar,
.nprogress-custom-parent #nprogress .spinner {
  position: absolute;
}
@-webkit-keyframes nprogress-spinner-3e1ae642 {
  0% {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
  }
}
@keyframes nprogress-spinner-3e1ae642 {
  0% {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
    transform: rotate(1turn);
  }
}
.ant-table-thead > tr > th {
  padding: 10px 10px;
  overflow-wrap: break-word;
}
.ant-table-tbody > tr > td {
  padding: 7px 5px;
  overflow-wrap: break-word;
}
.ant-table-thead > tr > th {
  color: #909399;
  font-weight: 500;
  text-align: left;
  -webkit-transition: background 0.3s ease;
  transition: background 0.3s ease;
}
.gb-video-toolbar {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -ms-flex-wrap: wrap;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 10px;
}
.upload-progress {
  margin-top: 8px;
  max-width: 360px;
}
.upload-progress-name {
  margin-bottom: 2px;
  color: #606266;
  font-size: 12px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>

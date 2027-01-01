<template>
<div>
  <a-modal :footer="null" :width="isMobile?'300px':'1000px'" :title="$t('configComponent.video.ModelTitle')" on-ok="handleOk" v-drag-modal v-model="visible">
    <div style="padding: 10px">
      <template v-if="!(isMobile)">
        <div>
          <a-radio-group v-model="radioValue" @change="onChangeGroup">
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
                        <template v-for="(item, index) in columns">
                          <template :slot="item.slotName">
                            <span :key="index">
                              {{ $t(item.slotName) }}</span>
                            </template>
                          </template>
                          <template #Status="slotScope">
                            <span>
                              <template v-if="1==slotScope">
                                <div style="color: #74f808">
                                  {{ $t('configComponent.video.VideoOnline') }}</div>
                                </template>
                                <template v-else>
                                  <template v-if="0==slotScope">
                                    <div style="color: #ea1111">
                                      {{ $t('configComponent.video.VideoOffline') }}</div>
                                    </template>
                                  </template>
                                </span>
                              </template>
                              <template #Opt="slotScope, slotData">
                                <div>
                                  <a style="cursor: pointer; color: #13C2C2" type="link" @click="selectVideo(1,slotData.key,slotData.Name)">
                                    <a-icon type="check">
                                    </a-icon>
                                    <span style="margin-left: 2px">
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
                                <a-input-search style="width: 240px; margin-right: 8px" :placeholder="$t('SystemParams.GB28181Server.GBVideoSearch')" allow-clear="" v-model="gbKeyword" @search="onGBSearch">
                                </a-input-search>
                              </template>
                              <template v-if="!(isMobile)">
                                <a-button :disabled="messageShowLoad" type="default" @click="getGB28281VideoList()">
                                  {{ $t('configComponent.video.VideoRefresh') }}</a-button>
                                </template>
                              </div>
                              <div>
                                <a-table rowKey="TableVideoIndex" :pagination="gbPagination" :columns="isMobile?GBColumnsPhone:GBColumns" :data-source="GBVideoList" :loading="messageShowLoad" @change="onGBTableChange">
                                  <template v-if="isMobile">
                                    <template v-for="(item, index) in GBColumnsPhone">
                                      <template :slot="item.slotName">
                                        <span :key="index">
                                          {{ $t(item.slotName) }}</span>
                                        </template>
                                      </template>
                                    </template>
                                    <template v-else>
                                      <template v-for="(item, index) in GBColumns">
                                        <template :slot="item.slotName">
                                          <span :key="index">
                                            {{ $t(item.slotName) }}</span>
                                          </template>
                                        </template>
                                      </template>
                                      <template #gbIndex="slotScope">
                                        {{ slotScope }}</template>
                                        <template #gbName="slotScope, slotData">
                                          {{ slotData.Name||slotData.DeviceID }}</template>
                                          <template #gbCode="slotScope, slotData">
                                            {{ slotData.DeviceID }}</template>
                                            <template #gbDevice="slotScope, slotData">
                                              {{ slotData.DeviceName||slotData.ParentID }}</template>
                                              <template #gbStatus="slotScope, slotData">
                                                <span :style="{color:slotData.Online?'#74f808':'#ea1111'}">
                                                  {{ slotData.Online?$t('configComponent.video.VideoOnline'):$t('configComponent.video.VideoOffline') }}
                                                </span>
                                              </template>
                                              <template #Opt="slotScope, slotData">
                                                <div>
                                                  <a style="cursor: pointer; color: #13C2C2" type="link" @click="selectVideo(3,slotData.LiveSubSP,slotData.Name)">
                                                    <a-icon type="check">
                                                    </a-icon>
                                                    <span style="margin-left: 2px">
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
                                                <a-input :default-value="networkVideo.name" v-model="networkVideo.name">
                                                </a-input>
                                              </a-form-item>
                                              <a-form-item :label="$t('configComponent.video.NetworkVideoUrl')">
                                                <a-input :default-value="networkVideo.url" v-model="networkVideo.url">
                                                </a-input>
                                              </a-form-item>
                                              <a-form-item>
                                                <div style="margin-top: 5px; margin-left: 120px">
                                                  <a-button type="primary" key="submit" @click="selectVideo(0,networkVideo.url,networkVideo.name)">
                                                    {{ $t('component.systemImageModel.networkImageBtn') }}</a-button>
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
                                                              <a slot="actions" @click="selectVideo(4,slotScope.imgurl,slotScope.imgurl)">
                                                                {{ $t('component.systemImageModel.selectImage') }}</a>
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
                                                </div>
                                              </a-modal>
                                            </div>
</template>

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import * as videoApi from "@/api/services/VideoApi";
import * as systemApi from "@/api/services/SystemApi";
import moment from "moment";
import * as systemImageApi from "@/api/services/SystemImageApi";
import * as routes from "@/constants/Routes";
import * as webrtcStreamUtils from "@/utils/modules/WebrtcStreamUtils";
const computedValue: any = moment;
export default defineLooseComponent({
  name: "SystemVideoModel",
  data: function(this: any) {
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
  mounted: function(this: any) {
    this.getSystemVideoList();
  },
  computed: {
    gbPagination: function(this: any) {
      var componentInstance = this;
      return this.isMobile ? this.paginationPhone : Object.assign({}, this.pagination, {
        current: this.gbPage,
        pageSize: this.gbPageSize,
        total: this.gbTotal,
        showTotal: function(this: any, itemValue?: any) {
          return "".concat(componentInstance.$t("SystemParams.GB28181Server.TotalChannels"), ": ").concat(itemValue);
        }
      });
    }
  },
  methods: {
    formatDateTime: function(this: any, currentValue?: any) {
      var dateValue = new Date(currentValue),
        getFullYearValue = dateValue.getFullYear(),
        combinedText: any = dateValue.getMonth() + 1;
      combinedText = combinedText < 10 ? "0" + combinedText : combinedText;
      var getDateValue: any = dateValue.getDate();
      getDateValue = getDateValue < 10 ? "0" + getDateValue : getDateValue;
      var getHoursValue: any = dateValue.getHours();
      getHoursValue = getHoursValue < 10 ? "0" + getHoursValue : getHoursValue;
      var getMinutesValue: any = dateValue.getMinutes();
      getMinutesValue = getMinutesValue < 10 ? "0" + getMinutesValue : getMinutesValue;
      var getSecondsValue: any = dateValue.getSeconds();
      return getFullYearValue + "-" + combinedText + "-" + getDateValue + " " + getHoursValue + ":" + getMinutesValue + ":" + (getSecondsValue = getSecondsValue < 10 ? "0" + getSecondsValue : getSecondsValue);
    },
    onChangeGroup: function(this: any, event?: any) {
      event.target.value == 1 ? this.getSystemVideoList() : event.target.value == 3 ? (this.gbPage = 1, this.getGB28281VideoList()) : event.target.value == 4 && this.getSystemLocalVideoList();
    },
    AddVideoAction: function(this: any) {
      var componentInstanceSecondary = this,
        componentInstanceTertiary = this;
      this.AddForm.validateFields(function(this: any, fieldValue?: any) {
        if (!fieldValue) {
          var entityRecord: Record<string, any> = {
            name: componentInstanceSecondary.AddForm.getFieldValue("name"),
            ip: componentInstanceSecondary.AddForm.getFieldValue("ip"),
            port: parseInt(componentInstanceSecondary.AddForm.getFieldValue("port")),
            user: componentInstanceSecondary.AddForm.getFieldValue("user"),
            password: componentInstanceSecondary.AddForm.getFieldValue("password"),
            url: componentInstanceSecondary.AddForm.getFieldValue("RtspUrl")
          };
          videoApi.addVideo(entityRecord).then(function(this: any, response?: any) {
            response.data.code == 0 ? (componentInstanceTertiary.getSystemVideoList(), componentInstanceTertiary.addVisible = false) : componentInstanceTertiary.$message.success(componentInstanceTertiary.$t("alarm.trigger.AddFailed"));
          });
        }
      });
    },
    getSystemVideoList: function(this: any) {
      var componentInstanceQuaternary = this;
      componentInstanceQuaternary.videoList = [];
      componentInstanceQuaternary.messageShowLoad = true;
      videoApi.getVideoList().then(function(this: any, responseSecondary?: any) {
        if (null != responseSecondary.data.list) {
          for (var resultRecord: any = {}, numericValue = 0; numericValue < responseSecondary.data.list.length; numericValue++) {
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
    },
    onGBSearch: function(this: any) {
      this.gbPage = 1;
      this.getGB28281VideoList();
    },
    onGBTableChange: function(this: any, pagination?: any) {
      this.gbPage = pagination && pagination.current ? pagination.current : 1;
      this.gbPageSize = pagination && pagination.pageSize ? pagination.pageSize : this.gbPageSize;
      this.getGB28281VideoList();
    },
    getGB28281VideoList: function(this: any) {
      var componentInstanceQuinary = this;
      componentInstanceQuinary.messageShowLoad = true;
      componentInstanceQuinary.GBVideoList = [];
      var normalizedText = String(componentInstanceQuinary.gbKeyword || "").trim(),
        computedValueSecondary = (componentInstanceQuinary.gbPage - 1) * componentInstanceQuinary.gbPageSize;
      systemApi.getGb28181ServerStatus({
        channelKeyword: normalizedText,
        channelOffset: computedValueSecondary,
        channelLimit: componentInstanceQuinary.gbPageSize
      }).then(function(this: any, responseTertiary?: any) {
        var selectedValue = responseTertiary && void 0 !== responseTertiary.data ? responseTertiary.data : responseTertiary,
          selectedValueSecondary = selectedValue && selectedValue.result;
        if (selectedValue && selectedValue.code === 0 && selectedValueSecondary && Array.isArray(selectedValueSecondary.channels)) {
          componentInstanceQuinary.GB28181Server = "/gb28181";
          var resultRecordSecondary: any = {},
            resultRecordTertiary: Record<string, any> = {};
          (selectedValueSecondary.devices || []).forEach(function(this: any, entryItem?: any) {
            resultRecordSecondary[entryItem.deviceId] = !!entryItem.online;
            resultRecordTertiary[entryItem.deviceId] = entryItem.name || entryItem.deviceId;
          });
          var channelsValue = selectedValueSecondary.channels;
          componentInstanceQuinary.gbTotal = selectedValueSecondary.channelPaged ? selectedValueSecondary.totalChannels || 0 : channelsValue.length;
          componentInstanceQuinary.gbPaged = !!selectedValueSecondary.channelPaged;
          var itemList: any[] = [];
          return channelsValue.forEach(function(this: any, entryItemSecondary?: any, itemIndex?: any) {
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
      }).catch(function(this: any) {
        componentInstanceQuinary.getGB28281LegacyVideoList();
      });
    },
    getGB28281LegacyVideoList: function(this: any) {
      var componentInstanceSenary = this;
      videoApi.getGB28181VideoList().then(function(this: any, responseQuaternary?: any) {
        var selectedValueQuaternary = responseQuaternary && void 0 !== responseQuaternary.data ? responseQuaternary.data : responseQuaternary;
        componentInstanceSenary.GB28181Server = selectedValueQuaternary && selectedValueQuaternary.GB28181Server || "/gb28181";
        var itemListSecondary: any[] = [];
        try {
          itemListSecondary = "string" == typeof selectedValueQuaternary.data ? JSON.parse(selectedValueQuaternary.data) : selectedValueQuaternary.data || [];
        } catch (localValue: any) {
          itemListSecondary = [];
        }
        for (var itemListTertiary: any[] = [], numericValueSecondary = 0, numericValueTertiary = 0; numericValueTertiary < itemListSecondary.length; numericValueTertiary++) for (var numericValue3Value = itemListSecondary[numericValueTertiary], selectedValueQuinary = numericValue3Value.Channels || [], numericValueQuaternary = 0; numericValueQuaternary < selectedValueQuinary.length; numericValueQuaternary++) {
          numericValueSecondary++;
          var numericValue4Value = selectedValueQuinary[numericValueQuaternary];
          itemListTertiary.push({
            TableVideoIndex: numericValueSecondary,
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
        var normalizedTextSecondary = String(componentInstanceSenary.gbKeyword || "").trim().toLowerCase(),
          selectedValueSenary = normalizedTextSecondary ? itemListTertiary.filter(function(this: any, entryItemTertiary?: any) {
            return -1 !== String(entryItemTertiary.Name).toLowerCase().indexOf(normalizedTextSecondary) || -1 !== String(entryItemTertiary.DeviceID).toLowerCase().indexOf(normalizedTextSecondary) || -1 !== String(entryItemTertiary.ParentID).toLowerCase().indexOf(normalizedTextSecondary);
          }) : itemListTertiary;
        componentInstanceSenary.gbTotal = selectedValueSenary.length;
        componentInstanceSenary.gbPaged = false;
        var computedValueTertiary = (componentInstanceSenary.gbPage - 1) * componentInstanceSenary.gbPageSize;
        componentInstanceSenary.GBVideoList = selectedValueSenary.slice(computedValueTertiary, computedValueTertiary + componentInstanceSenary.gbPageSize);
        componentInstanceSenary.messageShowLoad = false;
      }).catch(function(this: any) {
        componentInstanceSenary.GBVideoList = [];
        componentInstanceSenary.gbTotal = 0;
        componentInstanceSenary.messageShowLoad = false;
      });
    },
    getSystemLocalVideoList: function(this: any) {
      var componentInstanceSeptenary = this;
      componentInstanceSeptenary.LocalVideoList = [];
      systemImageApi.systemImageList().then(function(this: any, responseQuinary?: any) {
        if (null != responseQuinary.data.list) {
          componentInstanceSeptenary.imageList = [];
          componentInstanceSeptenary.model3DList = [];
          for (var numericValueQuinary = 0; numericValueQuinary < responseQuinary.data.list.length; numericValueQuinary++) {
            var resultRecordQuaternary: any = {};
            resultRecordQuaternary.imgurl = responseQuinary.data.list[numericValueQuinary].path;
            resultRecordQuaternary.name = responseQuinary.data.list[numericValueQuinary].name;
            resultRecordQuaternary.startAt = componentInstanceSeptenary.formatDateTime(responseQuinary.data.list[numericValueQuinary].UpdatedAt);
            responseQuinary.data.list[numericValueQuinary].type == 4 && componentInstanceSeptenary.LocalVideoList.push(resultRecordQuaternary);
            resultRecordQuaternary = {};
          }
        }
      });
    },
    showModal: function(this: any) {
      this.visible = true;
      this.radioValue === 3 && this.getGB28281VideoList();
    },
    selectVideo: function(this: any, entryValue?: any, dataValue?: any, optionValue?: any) {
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
    delVideo: function(this: any, inputValue?: any) {
      var componentInstanceOctonary = this,
        uuidRecord: Record<string, any> = {
          uuid: inputValue
        };
      videoApi.delVideo(uuidRecord).then(function(this: any, responseSenary?: any) {
        responseSenary.data.code == 0 ? (componentInstanceOctonary.getSystemVideoList(), componentInstanceOctonary.$message.success(componentInstanceOctonary.$t("component.systemImageModel.delImageSuccess"))) : componentInstanceOctonary.$message.error(componentInstanceOctonary.$t("component.systemImageModel.delImageFailed"));
      });
    },
    handleCancel: function(this: any) {
      this.visible = false;
    },
    resetUploadProgress: function(this: any) {
      var componentInstanceNonary = this;
      this.uploadProgressTimer && clearTimeout(this.uploadProgressTimer);
      this.uploadProgressTimer = setTimeout(function(this: any) {
        componentInstanceNonary.uploading = false;
        componentInstanceNonary.uploadPercent = 0;
        componentInstanceNonary.uploadStatus = "active";
        componentInstanceNonary.uploadFileName = "";
        componentInstanceNonary.uploadProgressTimer = null;
      }, 800);
    },
    updateUploadProgress: function(this: any, recordItem?: any) {
      this.uploadProgressTimer && (clearTimeout(this.uploadProgressTimer), this.uploadProgressTimer = null);
      this.uploadFileName = recordItem && recordItem.name ? recordItem.name : "";
      this.uploadPercent = Math.min(99, Math.floor(recordItem && recordItem.percent || 0));
      this.uploadStatus = "active";
    },
    hasUploadingFile: function(this: any, fileListValue?: any) {
      return !(!fileListValue.fileList || !fileListValue.fileList.some(function(this: any, entryItemQuaternary?: any) {
        return "uploading" === entryItemQuaternary.status;
      }));
    },
    afterUpload: function(this: any, fileValue?: any) {
      if ("uploading" === fileValue.file.status) return this.uploading = true, void this.updateUploadProgress(fileValue.file);
      var hasUploadingFileValue = this.hasUploadingFile(fileValue);
      (this.uploading = hasUploadingFileValue, "done" === fileValue.file.status) ? (this.uploadPercent = 100, fileValue.file.response.Code == 2002 ? (this.uploadStatus = "success", this.getSystemLocalVideoList(), this.$message.success(this.$t("component.systemImageModel.uploadSuccess"))) : (this.uploadStatus = "exception", this.$message.error(this.$t("component.systemImageModel.uploadFailed"))), hasUploadingFileValue ? this.uploadStatus = "active" : this.resetUploadProgress()) : "error" === fileValue.file.status && (this.uploadStatus = "exception", this.$message.error(this.$t("component.systemImageModel.uploadFailed")), hasUploadingFileValue ? this.uploadStatus = "active" : this.resetUploadProgress());
    }
  },
  created: function(this: any) {
    var componentInstanceDenary = this;
    this.$EventBus.$on("cell-vuex", function(this: any, pStoreValue?: any) {
      componentInstanceDenary.videoServer = pStoreValue.PStore.state.setting.videoServer;
      componentInstanceDenary.isMobile = pStoreValue.PStore.state.setting.isMobile;
    });
  }
});
</script>
<style src="@/styles/views/device/Gb28181Device.css"></style>


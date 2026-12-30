<template>
<div>
  <a-modal footer="" :width="isMobile?&quot;300px&quot;:&quot;1000px&quot;" :title="$t(&quot;configComponent.video.ModelTitle&quot;)" on-ok="handleOk" v-model="visible" v-drag-modal="">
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
                  <a-button :disabled="messageShowLoad" type="default" @click="(event519) => (getSystemVideoList())">
                    {{ " "+$t("configComponent.video.VideoRefresh")+" " }}</a-button>
                  </template>
                  <div>
                    <a-table rowKey="Name" :pagination="isMobile?paginationPhone:pagination" :columns="isMobile?columnsPhone:columns" :data-source="videoList">
                      <template v-for="(event529, event530) in columns">
                        <template>
                          <span :key="event530">
                            {{ $t(event529.slotName) }}</span>
                          </template>
                        </template>
                        <template #Status="slotProps">
                          <span>
                            <template v-if="1==slotProps">
                              <div style="color: #74f808">
                                {{ " "+$t("configComponent.video.VideoOnline")+" " }}</div>
                              </template>
                              <template v-else>
                                <template v-if="0==slotProps">
                                  <div style="color: #ea1111">
                                    {{ " "+$t("configComponent.video.VideoOffline")+" " }}</div>
                                  </template>
                                  <template v-else>
                                  </template>
                                </template>
                              </span>
                            </template>
                            <template #Opt="slotProps">
                              <div>
                                <a type="link" style="cursor: pointer; color: #13C2C2" @click="(event527) => (selectVideo(1,slotIndex.key,slotIndex.Name))">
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
                              <a-input-search :placeholder="$t(&quot;SystemParams.GB28181Server.GBVideoSearch&quot;)" allow-clear="" v-model="gbKeyword" style="width: 240px; margin-right: 8px" @search="onGBSearch">
                              </a-input-search>
                            </template>
                            <template v-if="isMobile">
                            </template>
                            <template v-else>
                              <a-button :disabled="messageShowLoad" type="default" @click="(event535) => (getGB28281VideoList())">
                                {{ $t("configComponent.video.VideoRefresh") }}</a-button>
                              </template>
                            </div>
                            <div>
                              <a-table rowKey="TableVideoIndex" :pagination="gbPagination" :columns="isMobile?GBColumnsPhone:GBColumns" :data-source="GBVideoList" :loading="messageShowLoad" @change="onGBTableChange">
                                <template v-if="isMobile">
                                  <template v-for="(event561, event562) in GBColumnsPhone">
                                    <template>
                                      <span :key="event562">
                                        {{ $t(event561.slotName) }}</span>
                                      </template>
                                    </template>
                                  </template>
                                  <template v-else>
                                    <template v-for="(event565, event566) in GBColumns">
                                      <template>
                                        <span :key="event566">
                                          {{ $t(event565.slotName) }}</span>
                                        </template>
                                      </template>
                                    </template>
                                    <template #gbIndex="slotProps">
                                      {{ slotProps }}</template>
                                      <template #gbName="slotProps">
                                        {{ slotIndex.Name||slotIndex.DeviceID }}</template>
                                        <template #gbCode="slotProps">
                                          {{ slotIndex.DeviceID }}</template>
                                          <template #gbDevice="slotProps">
                                            {{ slotIndex.DeviceName||slotIndex.ParentID }}</template>
                                            <template #gbStatus="slotProps">
                                              <span :style="{color:slotIndex.Online?&quot;#74f808&quot;:&quot;#ea1111&quot;}">
                                                {{ " "+(slotIndex.Online?$t("configComponent.video.VideoOnline"):$t("configComponent.video.VideoOffline"))+" " }}
                                              </span>
                                            </template>
                                            <template #Opt="slotProps">
                                              <div>
                                                <a type="link" style="cursor: pointer; color: #13C2C2" @click="(event559) => (selectVideo(3,slotIndex.LiveSubSP,slotIndex.Name))">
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
                                            <a-form-item :label="$t(&quot;configComponent.video.TableVideoName&quot;)">
                                              <a-input :default-value="networkVideo.name" v-model="networkVideo.name">
                                              </a-input>
                                            </a-form-item>
                                            <a-form-item :label="$t(&quot;configComponent.video.NetworkVideoUrl&quot;)">
                                              <a-input :default-value="networkVideo.url" v-model="networkVideo.url">
                                              </a-input>
                                            </a-form-item>
                                            <a-form-item>
                                              <div style="margin-top: 5px; margin-left: 120px">
                                                <a-button key="submit" type="primary" @click="(event573) => (selectVideo(0,networkVideo.url,networkVideo.name))">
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
                                                        <template #renderItem="slotProps">
                                                          <a-list-item :key="slotIndex">
                                                            <a slot="actions" @click="(event579) => (selectVideo(4,slotProps.imgurl,slotProps.imgurl))">
                                                              {{ $t("component.systemImageModel.selectImage") }}</a>
                                                              <a-list-item-meta>
                                                                <span slot="title">
                                                                  {{ slotProps.name }}</span>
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

<script>import { interopDefault as __interopDefault } from "@/utils/runtime.js";
import * as module_346 from "@/api/services/2a48.js";
import * as module_347 from "@/constants/modules/1d40.js";
import * as module_348 from "@/constants/modules/c1df.js";
import * as module_350 from "@/api/services/a8d0.js";
import * as module_351 from "@/constants/routes.js";
import * as module_352 from "@/utils/modules/3354.js";
import * as module_354 from "@/utils/modules/2877.js";
import * as __inline_2a48 from "@/api/services/2a48.js";
import * as __inline_a8d0 from "@/api/services/a8d0.js";
import * as __inline_3354 from "@/utils/modules/3354.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_524b from "@/constants/modules/524b.js";
const local349 = __interopDefault(module_348);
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
      uploadUrl: module_351.SYSTEMIMAGEUPLOAD,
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
      var vm369 = this;
      return this.isMobile ? this.paginationPhone : Object.assign({}, this.pagination, {
        current: this.gbPage,
        pageSize: this.gbPageSize,
        total: this.gbTotal,
        showTotal: function (param371) {
          return "".concat(vm369.$t("SystemParams.GB28181Server.TotalChannels"), ": ").concat(param371);
        }
      });
    }
  },
  methods: {
    formatDateTime: function (param373) {
      var instance374 = new Date(param373),
        local375 = instance374.getFullYear(),
        local376 = instance374.getMonth() + 1;
      local376 = local376 < 10 ? "0" + local376 : local376;
      var local377 = instance374.getDate();
      local377 = local377 < 10 ? "0" + local377 : local377;
      var local378 = instance374.getHours();
      local378 = local378 < 10 ? "0" + local378 : local378;
      var local379 = instance374.getMinutes();
      local379 = local379 < 10 ? "0" + local379 : local379;
      var local380 = instance374.getSeconds();
      return local375 + "-" + local376 + "-" + local377 + " " + local378 + ":" + local379 + ":" + (local380 = local380 < 10 ? "0" + local380 : local380);
    },
    onChangeGroup: function (param389) {
      param389.target.value == 1 ? this.getSystemVideoList() : param389.target.value == 3 ? (this.gbPage = 1, this.getGB28281VideoList()) : param389.target.value == 4 && this.getSystemLocalVideoList();
    },
    AddVideoAction: function () {
      var vm391 = this,
        vm392 = this;
      this.AddForm.validateFields(function (param395) {
        if (!param395) {
          var record396 = {
            name: vm391.AddForm.getFieldValue("name"),
            ip: vm391.AddForm.getFieldValue("ip"),
            port: parseInt(vm391.AddForm.getFieldValue("port")),
            user: vm391.AddForm.getFieldValue("user"),
            password: vm391.AddForm.getFieldValue("password"),
            url: vm391.AddForm.getFieldValue("RtspUrl")
          };
          module_346.o(record396).then(function (param399) {
            param399.data.code == 0 ? (vm392.getSystemVideoList(), vm392.addVisible = false) : vm392.$message.success(vm392.$t("alarm.trigger.AddFailed"));
          });
        }
      });
    },
    getSystemVideoList: function () {
      var vm401 = this;
      vm401.videoList = [];
      vm401.messageShowLoad = true;
      module_346.s().then(function (param403) {
        if (null != param403.data.list) {
          for (var record404 = {}, local405 = 0; local405 < param403.data.list.length; local405++) {
            record404.key = param403.data.list[local405].Uuid;
            record404.ip = param403.data.list[local405].Ip;
            record404.Name = param403.data.list[local405].Name;
            record404.port = param403.data.list[local405].Port;
            record404.password = param403.data.list[local405].Password;
            record404.user = param403.data.list[local405].User;
            record404.status = param403.data.list[local405].Status;
            record404.uuid = param403.data.list[local405].Uuid;
            vm401.videoList.push(record404);
            record404 = {};
          }
        }
        vm401.messageShowLoad = false;
      });
    },
    onGBSearch: function () {
      this.gbPage = 1;
      this.getGB28281VideoList();
    },
    onGBTableChange: function (param409) {
      this.gbPage = param409 && param409.current ? param409.current : 1;
      this.gbPageSize = param409 && param409.pageSize ? param409.pageSize : this.gbPageSize;
      this.getGB28281VideoList();
    },
    getGB28281VideoList: function () {
      var vm411 = this;
      vm411.messageShowLoad = true;
      vm411.GBVideoList = [];
      var local412 = String(vm411.gbKeyword || "").trim(),
        local413 = (vm411.gbPage - 1) * vm411.gbPageSize;
      module_347.s({
        channelKeyword: local412,
        channelOffset: local413,
        channelLimit: vm411.gbPageSize
      }).then(function (param417) {
        var local418 = param417 && void 0 !== param417.data ? param417.data : param417,
          local419 = local418 && local418.result;
        if (local418 && local418.code === 0 && local419 && Array.isArray(local419.channels)) {
          vm411.GB28181Server = "/gb28181";
          var record420 = {},
            record421 = {};
          (local419.devices || []).forEach(function (param431) {
            record420[param431.deviceId] = !!param431.online;
            record421[param431.deviceId] = param431.name || param431.deviceId;
          });
          var local422 = local419.channels;
          vm411.gbTotal = local419.channelPaged ? local419.totalChannels || 0 : local422.length;
          vm411.gbPaged = !!local419.channelPaged;
          var list423 = [];
          return local422.forEach(function (param433, param434) {
            var local435 = param433.parentId || param433.deviceId;
            list423.push({
              TableVideoIndex: local413 + param434 + 1,
              Name: param433.name || param433.deviceId,
              DeviceID: param433.deviceId,
              ParentID: local435,
              DeviceName: record421[local435] || local435,
              Model: param433.codec || "",
              Status: param433.status,
              Online: void 0 === record420[local435] || record420[local435],
              LiveSubSP: local435 + "/" + param433.deviceId
            });
          }), vm411.GBVideoList = list423, void (vm411.messageShowLoad = false);
        }
        vm411.getGB28281LegacyVideoList();
      }).catch(function () {
        vm411.getGB28281LegacyVideoList();
      });
    },
    getGB28281LegacyVideoList: function () {
      var vm439 = this;
      module_346.a().then(function (param441) {
        var local442 = param441 && void 0 !== param441.data ? param441.data : param441;
        vm439.GB28181Server = local442 && local442.GB28181Server || "/gb28181";
        var list443 = [];
        try {
          list443 = "string" == typeof local442.data ? JSON.parse(local442.data) : local442.data || [];
        } catch (local467) {
          list443 = [];
        }
        for (var list444 = [], local445 = 0, local446 = 0; local446 < list443.length; local446++) for (var local447 = list443[local446], local448 = local447.Channels || [], local449 = 0; local449 < local448.length; local449++) {
          local445++;
          var local450 = local448[local449];
          list444.push({
            TableVideoIndex: local445,
            Name: "" === local450.Name || null == local450.Name ? local447.Name || local447.ID : local450.Name,
            Manufacturer: local447.Manufacturer || "",
            Model: local450.Model || "",
            RegisterTime: local447.RegisterTime ? local349()(local447.RegisterTime).format("YYYY-MM-DD HH:mm:ss") : "",
            UpdateTime: local447.UpdateTime ? local349()(local447.UpdateTime).format("YYYY-MM-DD HH:mm:ss") : "",
            Status: local450.Status,
            Online: false !== local447.Online && "OFF" !== String(local450.Status).toUpperCase(),
            DeviceID: local450.DeviceID,
            ParentID: local447.ID,
            DeviceName: local447.Name || local447.ID,
            LiveSubSP: local447.ID + "/" + local450.DeviceID
          });
        }
        var local451 = String(vm439.gbKeyword || "").trim().toLowerCase(),
          local452 = local451 ? list444.filter(function (param469) {
            return -1 !== String(param469.Name).toLowerCase().indexOf(local451) || -1 !== String(param469.DeviceID).toLowerCase().indexOf(local451) || -1 !== String(param469.ParentID).toLowerCase().indexOf(local451);
          }) : list444;
        vm439.gbTotal = local452.length;
        vm439.gbPaged = false;
        var local453 = (vm439.gbPage - 1) * vm439.gbPageSize;
        vm439.GBVideoList = local452.slice(local453, local453 + vm439.gbPageSize);
        vm439.messageShowLoad = false;
      }).catch(function () {
        vm439.GBVideoList = [];
        vm439.gbTotal = 0;
        vm439.messageShowLoad = false;
      });
    },
    getSystemLocalVideoList: function () {
      var vm471 = this;
      vm471.LocalVideoList = [];
      module_350.b().then(function (param473) {
        if (null != param473.data.list) {
          vm471.imageList = [];
          vm471.model3DList = [];
          for (var local474 = 0; local474 < param473.data.list.length; local474++) {
            var record475 = {};
            record475.imgurl = param473.data.list[local474].path;
            record475.name = param473.data.list[local474].name;
            record475.startAt = vm471.formatDateTime(param473.data.list[local474].UpdatedAt);
            param473.data.list[local474].type == 4 && vm471.LocalVideoList.push(record475);
            record475 = {};
          }
        }
      });
    },
    showModal: function () {
      this.visible = true;
      this.radioValue === 3 && this.getGB28281VideoList();
    },
    selectVideo: function (param479, param480, param481) {
      var local482 = "";
      local482 = param479 == 1 ? module_352.c(this.videoServer || location.host, param480) : param479 == 3 ? module_352.a(this.GB28181Server, param480) : param480;
      this.$emit("onSelectVideo", {
        type: param479,
        key: param480,
        url: local482,
        name: param481,
        uuid: param479 == 1 ? param480 : ""
      });
      this.visible = false;
    },
    delVideo: function (param487) {
      var vm488 = this,
        record489 = {
          uuid: param487
        };
      module_346.q(record489).then(function (param493) {
        param493.data.code == 0 ? (vm488.getSystemVideoList(), vm488.$message.success(vm488.$t("component.systemImageModel.delImageSuccess"))) : vm488.$message.error(vm488.$t("component.systemImageModel.delImageFailed"));
      });
    },
    handleCancel: function () {
      this.visible = false;
    },
    resetUploadProgress: function () {
      var vm495 = this;
      this.uploadProgressTimer && clearTimeout(this.uploadProgressTimer);
      this.uploadProgressTimer = setTimeout(function () {
        vm495.uploading = false;
        vm495.uploadPercent = 0;
        vm495.uploadStatus = "active";
        vm495.uploadFileName = "";
        vm495.uploadProgressTimer = null;
      }, 800);
    },
    updateUploadProgress: function (param497) {
      this.uploadProgressTimer && (clearTimeout(this.uploadProgressTimer), this.uploadProgressTimer = null);
      this.uploadFileName = param497 && param497.name ? param497.name : "";
      this.uploadPercent = Math.min(99, Math.floor(param497 && param497.percent || 0));
      this.uploadStatus = "active";
    },
    hasUploadingFile: function (param499) {
      return !(!param499.fileList || !param499.fileList.some(function (param501) {
        return "uploading" === param501.status;
      }));
    },
    afterUpload: function (param503) {
      if ("uploading" === param503.file.status) return this.uploading = true, void this.updateUploadProgress(param503.file);
      var local504 = this.hasUploadingFile(param503);
      (this.uploading = local504, "done" === param503.file.status) ? (this.uploadPercent = 100, param503.file.response.Code == 2002 ? (this.uploadStatus = "success", this.getSystemLocalVideoList(), this.$message.success(this.$t("component.systemImageModel.uploadSuccess"))) : (this.uploadStatus = "exception", this.$message.error(this.$t("component.systemImageModel.uploadFailed"))), local504 ? this.uploadStatus = "active" : this.resetUploadProgress()) : "error" === param503.file.status && (this.uploadStatus = "exception", this.$message.error(this.$t("component.systemImageModel.uploadFailed")), local504 ? this.uploadStatus = "active" : this.resetUploadProgress());
    }
  },
  created: function () {
    var vm507 = this;
    this.$EventBus.$on("cell-vuex", function (param509) {
      vm507.videoServer = param509.PStore.state.setting.videoServer;
      vm507.isMobile = param509.PStore.state.setting.isMobile;
    });
  }
};</script>
<style src="@/styles/chunks/chunk-4647540c.css"></style>
<style src="@/styles/chunks/chunk-399678a0.css"></style>

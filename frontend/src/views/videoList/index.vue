<template>
<a-card class="video-manager-card">
  <div class="video-toolbar">
    <a-button type="primary" icon="plus" @click="(event537) => { addVisible=true; }">
      {{ " "+$t("configComponent.video.AddVideo")+" " }}</a-button>
      <a-button type="default" icon="video-camera" @click="(event539) => (openLocalCameraModal())">
        {{ " "+$t("configComponent.video.AddLocalCamera")+" " }}</a-button>
        <a-button :disabled="messageShowLoad" type="default" icon="reload" @click="(event541) => (getSystemVideoList())">
          {{ " "+$t("configComponent.video.VideoRefresh")+" " }}</a-button>
        </div>
        <div class="video-table-wrap">
          <a-table rowKey="Name" :pagination="pagination" :columns="columns" :data-source="videoList" class="video-table">
            <template v-for="(event575, event576) in columns">
              <template>
                <span :key="event576">
                  {{ $t(event575.slotName) }}</span>
                </template>
              </template>
              <template #Name="slotProps">
                <span>
                  <span>
                    {{ slotIndex.Name }}</span>
                    <template v-if="slotIndex.isLocalCamera">
                      <a-tag color="blue" style="margin-left: 4px">
                        {{ " "+$t("configComponent.video.LocalCameraTag")+" " }}</a-tag>
                      </template>
                      <template v-else>
                      </template>
                    </span>
                  </template>
                  <template #Status="slotProps">
                    <span>
                      <template v-if="1==slotProps">
                        <a-tag color="green">
                          {{ $t("configComponent.video.VideoOnline") }}</a-tag>
                        </template>
                        <template v-else>
                          <a-tag color="red">
                            {{ $t("configComponent.video.VideoOffline") }}</a-tag>
                          </template>
                        </span>
                      </template>
                      <template #GBCode="slotProps">
                        <span>
                          <template v-if="slotIndex.GBCode">
                            <span>
                              {{ slotIndex.GBCode }}</span>
                              <template v-if="1===slotIndex.GBEnable">
                                <a-tag color="blue" style="margin-left: 4px">
                                  {{ slotIndex.GBCodec||"h264" }}</a-tag>
                                </template>
                                <template v-else>
                                </template>
                              </template>
                              <template v-else>
                                <span style="color: #999">
                                  -</span>
                                </template>
                              </span>
                            </template>
                            <template #Models="slotProps">
                              <div class="channel-model-cell">
                                <template v-if="slotIndex.AnalysisModels&&slotIndex.AnalysisModels.length">
                                  <div class="model-display">
                                    <div class="model-display-list">
                                    </div>
                                  </div>
                                </template>
                                <template v-else>
                                  <span class="model-display-empty">
                                    {{ $t("VideoAI.emptySelection") }}</span>
                                  </template>
                                </div>
                              </template>
                              <template #Opt="slotProps">
                                <div class="video-actions">
                                  <a-button type="link" size="small" icon="edit" @click="(event563) => (goToEdit(slotIndex))">
                                    {{ " "+$t("monitor.nodeEdit")+" " }}</a-button>
                                    <template v-if="slotIndex.IsRecord">
                                      <a-popconfirm :title="$t(&quot;configComponent.video.StopRecordConfirm&quot;)" :ok-text="$t(&quot;component.systemImageModel.delImageYes&quot;)" :cancel-text="$t(&quot;component.systemImageModel.delImageNo&quot;)" @confirm="(event565) => (setVideoRecord(slotIndex,2))">
                                        <a-icon slot="icon" type="question-circle-o" style="color: red">
                                        </a-icon>
                                        <a-button type="link" size="small" icon="pause" class="warning-action">
                                          {{ " "+$t("configComponent.video.StopRecord")+" " }}</a-button>
                                        </a-popconfirm>
                                      </template>
                                      <template v-else>
                                        <a-button type="link" size="small" icon="video-camera" class="success-action" @click="(event567) => (setVideoRecord(slotIndex,1))">
                                          {{ " "+$t("configComponent.video.StartRecord")+" " }}</a-button>
                                        </template>
                                        <a-popconfirm :title="$t(&quot;configComponent.video.DelVideoConfirm&quot;)" :ok-text="$t(&quot;component.systemImageModel.delImageYes&quot;)" :cancel-text="$t(&quot;component.systemImageModel.delImageNo&quot;)" @confirm="(event569) => (delVideo(slotIndex.uuid))">
                                          <a-icon slot="icon" type="question-circle-o" style="color: red">
                                          </a-icon>
                                          <a-button type="link" size="small" icon="delete" class="danger-action">
                                            {{ " "+$t("configComponent.video.DelVideo")+" " }}</a-button>
                                          </a-popconfirm>
                                          <template v-if="slotIndex.isUsed">
                                          </template>
                                          <template v-else>
                                            <a-popconfirm :title="$t(&quot;monitor.NotUseTips&quot;)" :ok-text="$t(&quot;component.systemImageModel.delImageYes&quot;)" :cancel-text="$t(&quot;component.systemImageModel.delImageNo&quot;)" @confirm="(event571) => (StopOrStartVideo(1,slotIndex.uuid))">
                                              <a-button type="link" size="small" icon="stop" class="warning-action">
                                                {{ " "+$t("monitor.NotUse")+" " }}</a-button>
                                              </a-popconfirm>
                                            </template>
                                            <template v-if="slotIndex.isUsed">
                                              <a-button type="link" size="small" icon="play-circle" class="success-action" @click="(event573) => (StopOrStartVideo(0,slotIndex.uuid))">
                                                {{ " "+$t("monitor.HadUse")+" " }}</a-button>
                                              </template>
                                              <template v-else>
                                              </template>
                                            </div>
                                          </template>
                                        </a-table>
                                      </div>
                                      <a-modal :title="$t(&quot;configComponent.video.AddVideo&quot;)" v-model="addVisible" @ok="AddVideoAction">
                                        <a-form :form="AddForm" :label-col="{span:7}" :wrapper-col="{span:12}">
                                          <a-form-item :label="$t(&quot;configComponent.video.TableVideoName&quot;)">
                                            <a-input v-decorator="[&quot;name&quot;,{rules:[{required:true}]}]">
                                            </a-input>
                                          </a-form-item>
                                          <a-form-item :label="$t(&quot;configComponent.video.TableVideoIP&quot;)">
                                            <a-input v-decorator="[&quot;ip&quot;,{rules:[{required:true}]}]">
                                            </a-input>
                                          </a-form-item>
                                          <a-form-item :label="$t(&quot;configComponent.video.TableVideoPort&quot;)">
                                            <a-input v-decorator="[&quot;port&quot;,{rules:[{required:true}]}]">
                                            </a-input>
                                          </a-form-item>
                                          <a-form-item :label="$t(&quot;configComponent.video.RtspUrl&quot;)">
                                            <a-input v-decorator="[&quot;RtspUrl&quot;,{rules:[{required:true}]}]">
                                            </a-input>
                                          </a-form-item>
                                          <a-form-item :label="$t(&quot;configComponent.video.TableVideoUser&quot;)">
                                            <a-input v-decorator="[&quot;user&quot;,{rules:[{required:false}]}]">
                                            </a-input>
                                          </a-form-item>
                                          <a-form-item :label="$t(&quot;configComponent.video.TableVideoPassword&quot;)">
                                            <a-input type="password" v-decorator="[&quot;password&quot;,{rules:[{required:false}]}]">
                                            </a-input>
                                          </a-form-item>
                                          <a-form-item :label="$t(&quot;configComponent.video.IsRecord&quot;)">
                                            <a-checkbox v-decorator="[&quot;IsRecord&quot;,{rules:[{required:false}]}]">
                                            </a-checkbox>
                                          </a-form-item>
                                          <a-form-item :label="$t(&quot;configComponent.video.RecordInter&quot;)">
                                            <a-input v-decorator="[&quot;RecordInter&quot;,{rules:[{required:false}]}]">
                                            </a-input>
                                          </a-form-item>
                                          <a-form-item :label="$t(&quot;configComponent.video.GBEnable&quot;)">
                                            <a-checkbox v-decorator="[&quot;GBEnable&quot;,{valuePropName:&quot;checked&quot;,rules:[{required:false}]}]" @change="(event581) => (onGBEnableChange(event581,&quot;add&quot;))">
                                            </a-checkbox>
                                          </a-form-item>
                                          <a-form-item :label="$t(&quot;configComponent.video.GBCode&quot;)">
                                            <a-input placeholder="20位国标通道编码" v-decorator="[&quot;GBCode&quot;,{rules:[{required:false,max:20,message:&quot;国标编码最多20位&quot;}]}]">
                                              <a-button slot="addonAfter" type="link" icon="reload" @click="(event583) => (genGBCode(&quot;add&quot;))">
                                                {{ $t("configComponent.video.GBGen") }}</a-button>
                                              </a-input>
                                            </a-form-item>
                                            <a-form-item :label="$t(&quot;configComponent.video.GBCodec&quot;)">
                                              <a-select v-decorator="[&quot;GBCodec&quot;,{initialValue:&quot;h264&quot;,rules:[{required:false}]}]" style="width: 100%">
                                                <a-select-option value="h264">
                                                  H264</a-select-option>
                                                  <a-select-option value="h265">
                                                    H265</a-select-option>
                                                  </a-select>
                                                </a-form-item>
                                              </a-form>
                                            </a-modal>
                                            <a-modal :title="$t(&quot;configComponent.video.AddVideo&quot;)" width="680" :confirm-loading="savingEditVideo" v-model="editVisible" @ok="editVideoAction">
                                              <a-form :form="EditForm" :label-col="{span:7}" :wrapper-col="{span:12}">
                                                <a-form-item :label="$t(&quot;configComponent.video.TableVideoName&quot;)">
                                                  <a-input v-decorator="[&quot;name&quot;,{rules:[{required:true}]}]">
                                                  </a-input>
                                                </a-form-item>
                                                <a-form-item :label="$t(&quot;configComponent.video.TableVideoIP&quot;)">
                                                  <a-input v-decorator="[&quot;ip&quot;,{rules:[{validator:validateEditIp}]}]">
                                                  </a-input>
                                                </a-form-item>
                                                <a-form-item :label="$t(&quot;configComponent.video.TableVideoPort&quot;)">
                                                  <a-input v-decorator="[&quot;port&quot;,{rules:[{validator:validateEditPort}]}]">
                                                  </a-input>
                                                </a-form-item>
                                                <a-form-item :label="$t(&quot;configComponent.video.RtspUrl&quot;)">
                                                  <a-input v-decorator="[&quot;RtspUrl&quot;,{rules:[{required:true}]}]">
                                                  </a-input>
                                                </a-form-item>
                                                <a-form-item :label="$t(&quot;configComponent.video.TableVideoUser&quot;)">
                                                  <a-input v-decorator="[&quot;user&quot;,{rules:[{required:false}]}]">
                                                  </a-input>
                                                </a-form-item>
                                                <a-form-item :label="$t(&quot;configComponent.video.TableVideoPassword&quot;)">
                                                  <a-input type="password" v-decorator="[&quot;password&quot;,{rules:[{required:false}]}]">
                                                  </a-input>
                                                </a-form-item>
                                                <a-form-item :label="$t(&quot;configComponent.video.IsRecord&quot;)">
                                                  <a-checkbox v-model="IsRecord" v-decorator="[&quot;IsRecord&quot;,{rules:[{required:false}]}]">
                                                  </a-checkbox>
                                                </a-form-item>
                                                <a-form-item :label="$t(&quot;configComponent.video.RecordInter&quot;)">
                                                  <a-input v-decorator="[&quot;RecordInter&quot;,{rules:[{required:false}]}]">
                                                  </a-input>
                                                </a-form-item>
                                                <a-form-item :label="$t(&quot;configComponent.video.GBEnable&quot;)">
                                                  <a-checkbox v-decorator="[&quot;GBEnable&quot;,{valuePropName:&quot;checked&quot;,rules:[{required:false}]}]" @change="(event589) => (onGBEnableChange(event589,&quot;edit&quot;))">
                                                  </a-checkbox>
                                                </a-form-item>
                                                <a-form-item :label="$t(&quot;configComponent.video.GBCode&quot;)">
                                                  <a-input placeholder="20位国标通道编码" v-decorator="[&quot;GBCode&quot;,{rules:[{required:false,max:20,message:&quot;国标编码最多20位&quot;}]}]">
                                                    <a-button slot="addonAfter" type="link" icon="reload" @click="(event591) => (genGBCode(&quot;edit&quot;))">
                                                      {{ $t("configComponent.video.GBGen") }}</a-button>
                                                    </a-input>
                                                  </a-form-item>
                                                  <a-form-item :label="$t(&quot;configComponent.video.GBCodec&quot;)">
                                                    <a-select v-decorator="[&quot;GBCodec&quot;,{initialValue:&quot;h264&quot;,rules:[{required:false}]}]" style="width: 100%">
                                                      <a-select-option value="h264">
                                                        H264</a-select-option>
                                                        <a-select-option value="h265">
                                                          H265</a-select-option>
                                                        </a-select>
                                                      </a-form-item>
                                                      <a-form-item :label="$t(&quot;VideoAI.channelModels&quot;)">
                                                        <template v-if="analysisModelList.length">
                                                          <div class="edit-model-selection">
                                                            <a-checkbox-group :disabled="loadingAnalysisModels" v-model="editAnalysisModels">
                                                            </a-checkbox-group>
                                                            <div class="edit-model-hint">
                                                              {{ $t("VideoAI.emptySelection") }}</div>
                                                            </div>
                                                          </template>
                                                          <template v-else>
                                                            <a-empty :description="$t(&quot;VideoAI.noModels&quot;)">
                                                            </a-empty>
                                                          </template>
                                                        </a-form-item>
                                                      </a-form>
                                                    </a-modal>
                                                    <a-modal :title="$t(&quot;configComponent.video.AddLocalCamera&quot;)" width="640" :confirm-loading="addingLocalCamera" v-model="localCameraVisible" @ok="addLocalCameraAction">
                                                      <div class="local-camera-body">
                                                        <div class="local-camera-toolbar">
                                                          <span class="local-camera-title">
                                                            {{ $t("configComponent.video.LocalCameraDevices") }}</span>
                                                            <a-button size="small" icon="reload" :loading="loadingLocalCameras" @click="loadLocalCameras">
                                                              {{ " "+$t("configComponent.video.LocalCameraRefresh")+" " }}</a-button>
                                                            </div>
                                                            <a-table rowKey="id" size="small" :pagination="false" :columns="localCameraColumns" :data-source="localCameraList" :loading="loadingLocalCameras" :customRow="selectLocalCameraRow" :rowClassName="localCameraRowClassName" class="local-camera-table">
                                                              <template v-for="(event607, event608) in localCameraColumns">
                                                                <template>
                                                                  <span :key="event608">
                                                                    {{ $t(event607.scopedSlots.title) }}</span>
                                                                  </template>
                                                                </template>
                                                                <template #deviceName="slotProps">
                                                                  <span :title="slotIndex.name||slotIndex.id" class="local-camera-path">
                                                                    <template v-if="selectedLocalDevice&&selectedLocalDevice.id===slotIndex.id">
                                                                      <a-icon type="check-circle" theme="filled" class="local-camera-check">
                                                                      </a-icon>
                                                                    </template>
                                                                    <template v-else>
                                                                    </template>
                                                                    {{ (slotIndex.name||slotIndex.id)+" " }}</span>
                                                                  </template>
                                                                  <template #devicePath="slotProps">
                                                                    <span :title="slotIndex.path||slotIndex.id" class="local-camera-path">
                                                                      {{ slotIndex.label||slotIndex.path||slotIndex.id }}</span>
                                                                    </template>
                                                                  </a-table>
                                                                  <template v-if="loadingLocalCameras||0!==localCameraList.length">
                                                                  </template>
                                                                  <template v-else>
                                                                    <a-empty :description="$t(&quot;configComponent.video.LocalCameraNoDevices&quot;)">
                                                                    </a-empty>
                                                                  </template>
                                                                  <a-form :form="localCameraForm" :label-col="{span:7}" :wrapper-col="{span:14}" class="local-camera-form">
                                                                    <a-form-item :label="$t(&quot;configComponent.video.TableVideoName&quot;)">
                                                                      <a-input v-decorator="[&quot;name&quot;,{rules:[{required:true,message:$t(&quot;configComponent.video.LocalCameraNameRequired&quot;)}]}]" @change="onLocalCameraNameChange">
                                                                      </a-input>
                                                                    </a-form-item>
                                                                    <a-form-item :label="$t(&quot;configComponent.video.LocalCameraResolution&quot;)">
                                                                      <a-select v-decorator="[&quot;resolution&quot;,{initialValue:&quot;640x480&quot;}]">
                                                                      </a-select>
                                                                    </a-form-item>
                                                                    <a-form-item :label="$t(&quot;configComponent.video.LocalCameraFPS&quot;)">
                                                                      <a-select v-decorator="[&quot;fps&quot;,{initialValue:25}]">
                                                                        <a-select-option value="10">
                                                                          10</a-select-option>
                                                                          <a-select-option value="15">
                                                                            15</a-select-option>
                                                                            <a-select-option value="20">
                                                                              20</a-select-option>
                                                                              <a-select-option value="25">
                                                                                25</a-select-option>
                                                                                <a-select-option value="30">
                                                                                  30</a-select-option>
                                                                                </a-select>
                                                                              </a-form-item>
                                                                              <a-form-item :label="$t(&quot;configComponent.video.LocalCameraKbps&quot;)">
                                                                                <a-input-number min="0" max="10000" step="100" v-decorator="[&quot;kbps&quot;,{initialValue:0}]">
                                                                                </a-input-number>
                                                                              </a-form-item>
                                                                              <a-form-item :label="$t(&quot;configComponent.video.IsRecord&quot;)">
                                                                                <a-checkbox v-decorator="[&quot;IsRecord&quot;,{valuePropName:&quot;checked&quot;,initialValue:false}]" @change="(event613) => (localRecordEnabled=event613.target.checked)">
                                                                                </a-checkbox>
                                                                              </a-form-item>
                                                                              <template v-if="localRecordEnabled">
                                                                                <a-form-item :label="$t(&quot;configComponent.video.RecordInter&quot;)">
                                                                                  <a-input-number min="10" max="3600" v-decorator="[&quot;RecordInter&quot;,{initialValue:60}]">
                                                                                  </a-input-number>
                                                                                  <span class="local-camera-unit">
                                                                                    {{ $t("configComponent.video.LocalCameraUnitSeconds") }}</span>
                                                                                  </a-form-item>
                                                                                </template>
                                                                                <template v-else>
                                                                                </template>
                                                                              </a-form>
                                                                            </div>
                                                                          </a-modal>
                                                                        </a-card>
</template>

<script>import * as module_312 from "@/utils/runtime/c7eb.js";
import * as module_313 from "@/utils/runtime/1da1.js";
import * as module_314 from "@/constants/modules/5530.js";
import * as module_315 from "@/api/services/2a48.js";
import * as module_316 from "@/constants/modules/2f62.js";
import * as module_317 from "@/utils/modules/3354.js";
import * as module_318 from "@/constants/modules/1d40.js";
import * as module_321 from "@/utils/modules/2877.js";
import * as __inline_2a48 from "@/api/services/2a48.js";
import * as __inline_3354 from "@/utils/modules/3354.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_9085 from "@/constants/modules/9085.js";
export default {
  name: "VideoManager",
  components: {},
  data: function () {
    return {
      editVisible: false,
      AddForm: this.$form.createForm(this),
      EditForm: this.$form.createForm(this),
      radioValue: 1,
      visible: false,
      addVisible: false,
      messageShowLoad: false,
      videoList: [],
      analysisModelList: [],
      loadingAnalysisModels: false,
      savingEditVideo: false,
      editAnalysisModels: [],
      editUuid: "",
      IsRecord: false,
      localCameraVisible: false,
      loadingLocalCameras: false,
      addingLocalCamera: false,
      localCameraList: [],
      localCameraForm: this.$form.createForm(this),
      selectedLocalDevice: null,
      localCameraNameEdited: false,
      localRecordEnabled: false,
      localResolutionOptions: ["320x240", "640x480", "1280x720", "1920x1080"],
      localCameraColumns: [{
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
      }],
      pagination: {
        pageSize: 15,
        showSizeChanger: true
      }
    };
  },
  computed: module_314.a(module_314.a({}, module_316.e("setting", ["videoServer"])), {}, {
    enabledAnalysisModels: function () {
      return this.analysisModelList.filter(function (param337) {
        return param337.enabled;
      });
    }
  }),
  authorize: {
    delVideo: "delete"
  },
  mounted: function () {
    this.getSystemVideoList();
    this.loadAnalysisModels();
    this._justMounted = true;
  },
  activated: function () {
    var vm339 = this;
    this._justMounted ? this._justMounted = false : this.loadAnalysisModels().then(function () {
      return vm339.getSystemVideoList();
    });
  },
  created: function () {},
  watch: {},
  methods: {
    validateEditIp: function (param341, param342, param343) {
      (this.EditForm.getFieldValue("RtspUrl") || "").indexOf("localcam://") !== 0 ? null != param342 && "" !== String(param342).trim() ? param343() : param343(new Error(this.$t("configComponent.video.TableVideoIP") + " is required")) : param343();
    },
    validateEditPort: function (param347, param348, param349) {
      (this.EditForm.getFieldValue("RtspUrl") || "").indexOf("localcam://") !== 0 ? null != param348 && "" !== String(param348).trim() ? param349() : param349(new Error(this.$t("configComponent.video.TableVideoPort") + " is required")) : param349();
    },
    onGBEnableChange: function (param353, param354) {
      if (param353) {
        var local355 = "edit" === param354 ? this.EditForm : this.AddForm;
        local355 && local355.getFieldValue && local355.getFieldValue("GBCode") || this.genGBCode(param354);
      }
    },
    genGBCode: function (param359) {
      var vm360 = this;
      module_318.o().then(function (param363) {
        if (param363.data.code == 0 && param363.data.result) {
          var local364 = param363.data.result.codePrefix || "";
          if (local364.length == 13) {
            var record365 = {};
            vm360.videoList.forEach(function (param375) {
              param375.GBCode && (record365[param375.GBCode] = true);
            });
            for (var local366 = "", local367 = 0; local367 < 50; local367++) {
              var local368 = String(Math.floor(10000000 * Math.random())).padStart(7, "0");
              if (!record365[local366 = local364 + local368]) break;
            }
            ("edit" === param359 ? vm360.EditForm : vm360.AddForm).setFieldsValue({
              GBCode: local366
            });
          } else vm360.$message.error(vm360.$t("configComponent.video.GBPrefixInvalid"), 3);
        } else vm360.$message.error(vm360.$t("configComponent.video.GBGenFail"), 3);
      }).catch(function (param377) {
        vm360.$message.error(vm360.$t("loginPage.serverError"), 3);
      });
    },
    loadAnalysisModels: function () {
      var vm379 = this;
      return module_313.a(module_312.a().mark(function fn381() {
        var local382;
        return module_312.a().wrap(function (param385) {
          for (;;) switch (param385.prev = param385.next) {
            case 0:
              return vm379.loadingAnalysisModels = true, param385.prev = 1, param385.next = 4, module_315.p();
            case 4:
              if ((local382 = param385.sent).data && local382.data.code === 0) {
                param385.next = 8;
                break;
              }
              return vm379.$message.error(local382.data && local382.data.msg ? local382.data.msg : vm379.$t("VideoAI.operationFailed")), param385.abrupt("return");
            case 8:
              vm379.analysisModelList = local382.data.list || [];
              vm379.applyDefaultChannelModels();
              param385.next = 15;
              break;
            case 12:
              param385.prev = 12;
              param385.t0 = param385.catch(1);
              vm379.$message.error(vm379.$t("VideoAI.operationFailed"));
            case 15:
              return param385.prev = 15, vm379.loadingAnalysisModels = false, param385.finish(15);
            case 18:
            case "end":
              return param385.stop();
          }
        }, fn381, null, [[1, 12, 15, 18]]);
      }))();
    },
    applyDefaultChannelModels: function () {
      var vm387 = this,
        local388 = this.enabledAnalysisModels.map(function (param391) {
          return param391.name;
        });
      this.videoList.forEach(function (param393) {
        param393.AnalysisModelsConfigured || vm387.$set(param393, "AnalysisModels", local388.slice());
      });
    },
    updateChannelModelSelection: function (param395, param396) {
      this.$set(param395, "AnalysisModels", param396.slice());
    },
    saveChannelModels: function (param399, param400) {
      var local401 = arguments,
        vm402 = this;
      return module_313.a(module_312.a().mark(function fn407() {
        var local408, local409, local410, local411, local412;
        return module_312.a().wrap(function (param419) {
          for (;;) switch (param419.prev = param419.next) {
            case 0:
              return local408 = !(local401.length > 2 && void 0 !== local401[2]) || local401[2], local409 = new Set(vm402.enabledAnalysisModels.map(function (param421) {
                return param421.name;
              })), local410 = (param400 || []).filter(function (param423) {
                return local409.has(param423);
              }), param419.prev = 3, param419.next = 6, module_315.l({
                uuid: param399,
                models: local410
              });
            case 6:
              if (!(local411 = param419.sent).data || local411.data.code !== 0) {
                param419.next = 14;
                break;
              }
              return (local412 = vm402.videoList.find(function (param425) {
                return param425.uuid === param399;
              })) && (vm402.$set(local412, "AnalysisModels", local410.slice()), vm402.$set(local412, "SavedAnalysisModels", local410.slice()), vm402.$set(local412, "AnalysisModelsConfigured", true)), local408 && vm402.$message.success(vm402.$t("VideoAI.saveSuccess")), param419.abrupt("return", true);
            case 14:
              vm402.$message.error(local411.data && local411.data.msg ? local411.data.msg : vm402.$t("VideoAI.operationFailed"));
            case 15:
              param419.next = 20;
              break;
            case 17:
              param419.prev = 17;
              param419.t0 = param419.catch(3);
              vm402.$message.error(vm402.$t("VideoAI.operationFailed"));
            case 20:
              return param419.abrupt("return", false);
            case 21:
            case "end":
              return param419.stop();
          }
        }, fn407, null, [[3, 17]]);
      }))();
    },
    goToEdit: function (param427) {
      this.editUuid = param427.uuid;
      var vm428 = this;
      this.editVisible = true;
      this.loadAnalysisModels();
      this.IsRecord = param427.IsRecord;
      this.editAnalysisModels = (param427.AnalysisModels || []).slice();
      this.$message.loading(this.$t("monitor.loading"), 0.5);
      setTimeout(function () {
        vm428.EditForm.setFieldsValue({
          name: param427.Name,
          ip: param427.ip,
          port: param427.port.toString(),
          user: param427.user,
          password: param427.password,
          RtspUrl: param427.url,
          RecordInter: param427.RecordInter.toString(),
          GBCode: param427.GBCode,
          GBEnable: param427.GBEnable === 1,
          GBCodec: param427.GBCodec || "h264"
        });
      }, 500);
    },
    editVideoAction: function () {
      var vm431 = this,
        vm432 = this;
      this.EditForm.validateFields(function (param435) {
        if (!param435) {
          if (vm431.EditForm.getFieldValue("GBEnable") && !vm431.EditForm.getFieldValue("GBCode")) return void vm432.$message.warning(vm432.$t("configComponent.video.GBCodeRequired"), 3);
          vm432.savingEditVideo = true;
          var record436 = {
            uuid: vm432.editUuid,
            data: {
              name: vm431.EditForm.getFieldValue("name"),
              ip: vm431.EditForm.getFieldValue("ip") || "",
              port: parseInt(vm431.EditForm.getFieldValue("port")) || 0,
              user: vm431.EditForm.getFieldValue("user"),
              password: vm431.EditForm.getFieldValue("password"),
              StreamURL: vm431.EditForm.getFieldValue("RtspUrl"),
              IsRecord: vm431.EditForm.getFieldValue("IsRecord") ? 1 : 2,
              RecordInter: parseInt(vm431.EditForm.getFieldValue("RecordInter")),
              GBCode: vm431.EditForm.getFieldValue("GBCode") || "",
              GBEnable: vm431.EditForm.getFieldValue("GBEnable") ? 1 : 0,
              GBCodec: vm431.EditForm.getFieldValue("GBCodec") || "h264"
            }
          };
          module_315.r(record436).then(function () {
            var local439 = module_313.a(module_312.a().mark(function fn442(param441) {
              return module_312.a().wrap(function (param445) {
                for (;;) switch (param445.prev = param445.next) {
                  case 0:
                    if (param441.data.code != 0) {
                      param445.next = 12;
                      break;
                    }
                    return param445.next = 3, vm432.saveChannelModels(vm432.editUuid, vm432.editAnalysisModels, false);
                  case 3:
                    if (param445.sent) {
                      param445.next = 7;
                      break;
                    }
                    return vm432.getSystemVideoList(), param445.abrupt("return");
                  case 7:
                    vm432.getSystemVideoList();
                    vm432.$message.success(vm432.$t("alarm.trigger.EditSuccess"));
                    vm432.editVisible = false;
                    param445.next = 13;
                    break;
                  case 12:
                    vm432.$message.error(vm432.$t("VideoManager.EditFailed"));
                  case 13:
                  case "end":
                    return param445.stop();
                }
              }, fn442);
            }));
            return function (param447) {
              return local439.apply(this, arguments);
            };
          }()).catch(function () {
            vm432.$message.error(vm432.$t("VideoManager.EditFailed"));
          }).finally(function () {
            vm432.savingEditVideo = false;
          });
        }
      });
    },
    AddVideoAction: function () {
      var vm449 = this,
        vm450 = this;
      this.AddForm.validateFields(function (param453) {
        if (!param453) {
          if (vm449.AddForm.getFieldValue("GBEnable") && !vm449.AddForm.getFieldValue("GBCode")) return void vm449.$message.warning(vm449.$t("configComponent.video.GBCodeRequired"), 3);
          var record454 = {
            name: vm449.AddForm.getFieldValue("name"),
            ip: vm449.AddForm.getFieldValue("ip"),
            port: parseInt(vm449.AddForm.getFieldValue("port")),
            user: vm449.AddForm.getFieldValue("user"),
            password: vm449.AddForm.getFieldValue("password"),
            url: vm449.AddForm.getFieldValue("RtspUrl"),
            IsRecord: vm449.AddForm.getFieldValue("IsRecord") ? 1 : 2,
            RecordInter: parseInt(vm449.AddForm.getFieldValue("RecordInter")),
            GBCode: vm449.AddForm.getFieldValue("GBCode") || "",
            GBEnable: vm449.AddForm.getFieldValue("GBEnable") ? 1 : 0,
            GBCodec: vm449.AddForm.getFieldValue("GBCodec") || "h264"
          };
          module_315.o(record454).then(function (param457) {
            param457.data.code == 0 ? (vm450.getSystemVideoList(), vm450.addVisible = false) : vm450.$message.success(vm450.$t("alarm.trigger.AddFailed"));
          });
        }
      });
    },
    getSystemVideoList: function () {
      var vm459 = this;
      vm459.messageShowLoad = true;
      vm459.videoList = [];
      module_315.s().then(function (param461) {
        if (null != param461.data.list) {
          for (var record462 = {}, local463 = 0; local463 < param461.data.list.length; local463++) {
            record462.key = param461.data.list[local463].Uuid;
            record462.ip = param461.data.list[local463].Ip;
            record462.Name = param461.data.list[local463].Name;
            record462.port = param461.data.list[local463].Port;
            record462.password = param461.data.list[local463].Password;
            record462.user = param461.data.list[local463].User;
            record462.status = param461.data.list[local463].Status;
            record462.uuid = param461.data.list[local463].Uuid;
            record462.url = param461.data.list[local463].StreamURL;
            record462.isUsed = param461.data.list[local463].IsUsed;
            record462.uuid = param461.data.list[local463].Uuid;
            record462.IsRecord = param461.data.list[local463].IsRecord == 1;
            record462.RecordInter = param461.data.list[local463].RecordInter;
            record462.GBCode = param461.data.list[local463].GBCode || "";
            record462.GBEnable = param461.data.list[local463].GBEnable || 0;
            record462.GBCodec = param461.data.list[local463].GBCodec || "h264";
            record462.isLocalCamera = (param461.data.list[local463].StreamURL || "").indexOf("localcam://") === 0;
            record462.AnalysisModelsConfigured = !!param461.data.list[local463].AnalysisModelsConfigured;
            record462.SavedAnalysisModels = (param461.data.list[local463].AnalysisModels || []).slice();
            record462.AnalysisModels = record462.AnalysisModelsConfigured ? record462.SavedAnalysisModels.slice() : vm459.enabledAnalysisModels.map(function (param467) {
              return param467.name;
            });
            vm459.videoList.push(record462);
            record462 = {};
          }
          vm459.applyDefaultChannelModels();
        }
        vm459.messageShowLoad = false;
      }).catch(function (param469) {
        vm459.messageShowLoad = false;
      });
    },
    showModal: function () {
      this.visible = true;
    },
    selectVideo: function (param471, param472, param473) {
      var local474 = "";
      local474 = param471 == 1 ? module_317.c(this.videoServer, param472) : param472;
      this.$emit("onSelectVideo", {
        type: param471,
        key: param472,
        url: local474,
        name: param473
      });
      this.visible = false;
    },
    delVideo: function (param479) {
      var vm480 = this,
        record481 = {
          uuid: param479
        };
      module_315.q(record481).then(function (param485) {
        param485.data.code == 0 ? (vm480.getSystemVideoList(), vm480.$message.success(vm480.$t("component.systemImageModel.delImageSuccess"))) : vm480.$message.error(vm480.$t("component.systemImageModel.delImageFailed"));
      });
    },
    StopOrStartVideo: function (param487, param488) {
      var vm489 = this,
        record490 = {
          uuid: param488,
          data: {
            IsUsed: param487
          }
        };
      module_315.c(record490).then(function (param495) {
        param495.data.code == 0 ? (vm489.getSystemVideoList(), vm489.$message.success(vm489.$t("monitor.OptResultSuccess"))) : vm489.$message.success(vm489.$t("monitor.OptResultFailed"));
      });
    },
    handleCancel: function () {
      this.visible = false;
    },
    openLocalCameraModal: function () {
      this.localCameraVisible = true;
      this.localCameraForm.resetFields();
      this.selectedLocalDevice = null;
      this.localCameraNameEdited = false;
      this.localRecordEnabled = false;
      this.loadLocalCameras();
    },
    loadLocalCameras: function () {
      var vm497 = this;
      return module_313.a(module_312.a().mark(function fn499() {
        var local500;
        return module_312.a().wrap(function (param503) {
          for (;;) switch (param503.prev = param503.next) {
            case 0:
              return vm497.loadingLocalCameras = true, param503.prev = 1, param503.next = 4, module_315.i();
            case 4:
              (local500 = param503.sent).data && local500.data.code === 0 ? (vm497.localCameraList = local500.data.list || [], !vm497.selectedLocalDevice && vm497.localCameraList.length && vm497.selectLocalDevice(vm497.localCameraList[0])) : vm497.$message.error(local500.data && local500.data.msg ? local500.data.msg : vm497.$t("VideoAI.operationFailed"));
              param503.next = 11;
              break;
            case 8:
              param503.prev = 8;
              param503.t0 = param503.catch(1);
              vm497.$message.error(vm497.$t("VideoAI.operationFailed"));
            case 11:
              return param503.prev = 11, vm497.loadingLocalCameras = false, param503.finish(11);
            case 14:
            case "end":
              return param503.stop();
          }
        }, fn499, null, [[1, 8, 11, 14]]);
      }))();
    },
    selectLocalDevice: function (param505) {
      this.selectedLocalDevice = param505;
      param505 && !this.localCameraNameEdited && this.localCameraForm.setFieldsValue({
        name: param505.name || param505.id
      });
    },
    onLocalCameraNameChange: function () {
      this.localCameraNameEdited = true;
    },
    selectLocalCameraRow: function (param507) {
      var vm508 = this;
      return {
        on: {
          click: function () {
            return vm508.selectLocalDevice(param507);
          }
        }
      };
    },
    localCameraRowClassName: function (param511) {
      return this.selectedLocalDevice && this.selectedLocalDevice.id === param511.id ? "local-camera-row-selected" : "";
    },
    addLocalCameraAction: function () {
      var vm513 = this;
      this.selectedLocalDevice ? this.localCameraForm.validateFields(function (param515, param516) {
        if (!param515) {
          var local517 = (param516.resolution || "640x480").split("x"),
            record518 = {
              Name: param516.name,
              DeviceID: vm513.selectedLocalDevice.id,
              Width: parseInt(local517[0], 10) || 640,
              Height: parseInt(local517[1], 10) || 480,
              FPS: Number(param516.fps) || 25,
              Kbps: Number(param516.kbps) || 0,
              IsRecord: param516.IsRecord ? 1 : 2,
              RecordInter: param516.IsRecord && Number(param516.RecordInter) || 60
            };
          vm513.addingLocalCamera = true;
          module_315.h(record518).then(function (param523) {
            param523.data && param523.data.code === 0 ? (vm513.localCameraVisible = false, vm513.getSystemVideoList(), vm513.$message.success(vm513.$t("configComponent.video.LocalCameraAddSuccess"))) : vm513.$message.error(param523.data && param523.data.msg ? param523.data.msg : vm513.$t("alarm.trigger.AddFailed"));
          }).catch(function () {
            vm513.$message.error(vm513.$t("alarm.trigger.AddFailed"));
          }).finally(function () {
            vm513.addingLocalCamera = false;
          });
        }
      }) : this.$message.warning(this.$t("configComponent.video.LocalCameraSelectDevice"));
    },
    setVideoRecord: function (param525, param526) {
      var vm527 = this;
      module_315.t({
        uuid: param525.uuid,
        IsRecord: param526,
        RecordInter: Number(param525.RecordInter) || 60
      }).then(function (param531) {
        param531.data && param531.data.code === 0 ? (vm527.getSystemVideoList(), vm527.$message.success(vm527.$t("monitor.OptResultSuccess"))) : vm527.$message.error(vm527.$t("monitor.OptResultFailed"));
      }).catch(function () {
        vm527.$message.error(vm527.$t("monitor.OptResultFailed"));
      });
    }
  }
};</script>
<style src="@/styles/chunks/chunk-4647540c.css"></style>
<style src="@/styles/chunks/chunk-4b676efd.css"></style>

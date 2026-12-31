<template>
<a-card class="video-manager-card">
  <div class="video-toolbar">
    <a-button type="primary" icon="plus" @click="(event) => { addVisible=true; }">
      {{ $t('configComponent.video.AddVideo') }}</a-button>
      <a-button type="default" icon="video-camera" @click="openLocalCameraModal()">
        {{ $t('configComponent.video.AddLocalCamera') }}</a-button>
        <a-button :disabled="messageShowLoad" type="default" icon="reload" @click="getSystemVideoList()">
          {{ $t('configComponent.video.VideoRefresh') }}</a-button>
        </div>
        <div class="video-table-wrap">
          <a-table class="video-table" rowKey="Name" :pagination="pagination" :columns="columns" :data-source="videoList">
            <template v-for="(item, index) in columns">
              <template :slot="item.slotName">
                <span :key="index">
                  {{ $t(item.slotName) }}</span>
                </template>
              </template>
              <template #Name="slotScope, slotData">
                <span>
                  <span>
                    {{ slotData.Name }}</span>
                    <template v-if="slotData.isLocalCamera">
                      <a-tag style="margin-left: 4px" color="blue">
                        {{ $t('configComponent.video.LocalCameraTag') }}</a-tag>
                      </template>
                    </span>
                  </template>
                  <template #Status="slotScope">
                    <span>
                      <template v-if="1==slotScope">
                        <a-tag color="green">
                          {{ $t('configComponent.video.VideoOnline') }}</a-tag>
                        </template>
                        <template v-else>
                          <a-tag color="red">
                            {{ $t('configComponent.video.VideoOffline') }}</a-tag>
                          </template>
                        </span>
                      </template>
                      <template #GBCode="slotScope, slotData">
                        <span>
                          <template v-if="slotData.GBCode">
                            <span>
                              {{ slotData.GBCode }}</span>
                              <template v-if="1===slotData.GBEnable">
                                <a-tag style="margin-left: 4px" color="blue">
                                  {{ slotData.GBCodec||'h264' }}</a-tag>
                                </template>
                              </template>
                              <template v-else>
                                <span style="color: #999">
                                  -</span>
                                </template>
                              </span>
                            </template>
                            <template #Models="slotScope, slotData">
                              <div class="channel-model-cell">
                                <template v-if="slotData.AnalysisModels&amp;&amp;slotData.AnalysisModels.length">
                                  <div class="model-display">
                                    <div class="model-display-list">
                                      <template v-for="item in slotData.AnalysisModels">
                                        <a-tag color="cyan" :key="item">
                                          {{ item }}</a-tag>
                                        </template>
                                      </div>
                                    </div>
                                  </template>
                                  <template v-else>
                                    <span class="model-display-empty">
                                      {{ $t('VideoAI.emptySelection') }}</span>
                                    </template>
                                  </div>
                                </template>
                                <template #Opt="slotScope, slotData">
                                  <div class="video-actions">
                                    <a-button type="link" size="small" icon="edit" @click="goToEdit(slotData)">
                                      {{ $t('monitor.nodeEdit') }}</a-button>
                                      <template v-if="slotData.IsRecord">
                                        <a-popconfirm :title="$t('configComponent.video.StopRecordConfirm')" :ok-text="$t('component.systemImageModel.delImageYes')" :cancel-text="$t('component.systemImageModel.delImageNo')" @confirm="setVideoRecord(slotData,2)">
                                          <a-icon style="color: red" type="question-circle-o" slot="icon">
                                          </a-icon>
                                          <a-button class="warning-action" type="link" size="small" icon="pause">
                                            {{ $t('configComponent.video.StopRecord') }}</a-button>
                                          </a-popconfirm>
                                        </template>
                                        <template v-else>
                                          <a-button class="success-action" type="link" size="small" icon="video-camera" @click="setVideoRecord(slotData,1)">
                                            {{ $t('configComponent.video.StartRecord') }}</a-button>
                                          </template>
                                          <a-popconfirm :title="$t('configComponent.video.DelVideoConfirm')" :ok-text="$t('component.systemImageModel.delImageYes')" :cancel-text="$t('component.systemImageModel.delImageNo')" @confirm="delVideo(slotData.uuid)">
                                            <a-icon style="color: red" type="question-circle-o" slot="icon">
                                            </a-icon>
                                            <a-button class="danger-action" type="link" size="small" icon="delete">
                                              {{ $t('configComponent.video.DelVideo') }}</a-button>
                                            </a-popconfirm>
                                            <template v-if="!(slotData.isUsed)">
                                              <a-popconfirm :title="$t('monitor.NotUseTips')" :ok-text="$t('component.systemImageModel.delImageYes')" :cancel-text="$t('component.systemImageModel.delImageNo')" @confirm="StopOrStartVideo(1,slotData.uuid)">
                                                <a-button class="warning-action" type="link" size="small" icon="stop">
                                                  {{ $t('monitor.NotUse') }}</a-button>
                                                </a-popconfirm>
                                              </template>
                                              <template v-if="slotData.isUsed">
                                                <a-button class="success-action" type="link" size="small" icon="play-circle" @click="StopOrStartVideo(0,slotData.uuid)">
                                                  {{ $t('monitor.HadUse') }}</a-button>
                                                </template>
                                              </div>
                                            </template>
                                          </a-table>
                                        </div>
                                        <a-modal :title="$t('configComponent.video.AddVideo')" v-model="addVisible" @ok="AddVideoAction">
                                          <a-form :form="AddForm" :label-col="{span:7}" :wrapper-col="{span:12}">
                                            <a-form-item :label="$t('configComponent.video.TableVideoName')">
                                              <a-input v-decorator="['name',{rules:[{required:true}]}]">
                                              </a-input>
                                            </a-form-item>
                                            <a-form-item :label="$t('configComponent.video.TableVideoIP')">
                                              <a-input v-decorator="['ip',{rules:[{required:true}]}]">
                                              </a-input>
                                            </a-form-item>
                                            <a-form-item :label="$t('configComponent.video.TableVideoPort')">
                                              <a-input v-decorator="['port',{rules:[{required:true}]}]">
                                              </a-input>
                                            </a-form-item>
                                            <a-form-item :label="$t('configComponent.video.RtspUrl')">
                                              <a-input v-decorator="['RtspUrl',{rules:[{required:true}]}]">
                                              </a-input>
                                            </a-form-item>
                                            <a-form-item :label="$t('configComponent.video.TableVideoUser')">
                                              <a-input v-decorator="['user',{rules:[{required:false}]}]">
                                              </a-input>
                                            </a-form-item>
                                            <a-form-item :label="$t('configComponent.video.TableVideoPassword')">
                                              <a-input type="password" v-decorator="['password',{rules:[{required:false}]}]">
                                              </a-input>
                                            </a-form-item>
                                            <a-form-item :label="$t('configComponent.video.IsRecord')">
                                              <a-checkbox v-decorator="['IsRecord',{rules:[{required:false}]}]">
                                              </a-checkbox>
                                            </a-form-item>
                                            <a-form-item :label="$t('configComponent.video.RecordInter')">
                                              <a-input v-decorator="['RecordInter',{rules:[{required:false}]}]">
                                              </a-input>
                                            </a-form-item>
                                            <a-form-item :label="$t('configComponent.video.GBEnable')">
                                              <a-checkbox v-decorator="['GBEnable',{valuePropName:'checked',rules:[{required:false}]}]" @change="(event) => { return onGBEnableChange(event,'add'); }">
                                              </a-checkbox>
                                            </a-form-item>
                                            <a-form-item :label="$t('configComponent.video.GBCode')">
                                              <a-input placeholder="20位国标通道编码" v-decorator="['GBCode',{rules:[{required:false,max:20,message:'国标编码最多20位'}]}]">
                                                <a-button type="link" icon="reload" slot="addonAfter" @click="genGBCode('add')">
                                                  {{ $t('configComponent.video.GBGen') }}</a-button>
                                                </a-input>
                                              </a-form-item>
                                              <a-form-item :label="$t('configComponent.video.GBCodec')">
                                                <a-select style="width: 100%" v-decorator="['GBCodec',{initialValue:'h264',rules:[{required:false}]}]">
                                                  <a-select-option value="h264">
                                                    H264</a-select-option>
                                                    <a-select-option value="h265">
                                                      H265</a-select-option>
                                                    </a-select>
                                                  </a-form-item>
                                                </a-form>
                                              </a-modal>
                                              <a-modal :title="$t('configComponent.video.AddVideo')" :width="680" :confirm-loading="savingEditVideo" v-model="editVisible" @ok="editVideoAction">
                                                <a-form :form="EditForm" :label-col="{span:7}" :wrapper-col="{span:12}">
                                                  <a-form-item :label="$t('configComponent.video.TableVideoName')">
                                                    <a-input v-decorator="['name',{rules:[{required:true}]}]">
                                                    </a-input>
                                                  </a-form-item>
                                                  <a-form-item :label="$t('configComponent.video.TableVideoIP')">
                                                    <a-input v-decorator="['ip',{rules:[{validator:validateEditIp}]}]">
                                                    </a-input>
                                                  </a-form-item>
                                                  <a-form-item :label="$t('configComponent.video.TableVideoPort')">
                                                    <a-input v-decorator="['port',{rules:[{validator:validateEditPort}]}]">
                                                    </a-input>
                                                  </a-form-item>
                                                  <a-form-item :label="$t('configComponent.video.RtspUrl')">
                                                    <a-input v-decorator="['RtspUrl',{rules:[{required:true}]}]">
                                                    </a-input>
                                                  </a-form-item>
                                                  <a-form-item :label="$t('configComponent.video.TableVideoUser')">
                                                    <a-input v-decorator="['user',{rules:[{required:false}]}]">
                                                    </a-input>
                                                  </a-form-item>
                                                  <a-form-item :label="$t('configComponent.video.TableVideoPassword')">
                                                    <a-input type="password" v-decorator="['password',{rules:[{required:false}]}]">
                                                    </a-input>
                                                  </a-form-item>
                                                  <a-form-item :label="$t('configComponent.video.IsRecord')">
                                                    <a-checkbox v-decorator="['IsRecord',{rules:[{required:false}]}]" v-model="IsRecord">
                                                    </a-checkbox>
                                                  </a-form-item>
                                                  <a-form-item :label="$t('configComponent.video.RecordInter')">
                                                    <a-input v-decorator="['RecordInter',{rules:[{required:false}]}]">
                                                    </a-input>
                                                  </a-form-item>
                                                  <a-form-item :label="$t('configComponent.video.GBEnable')">
                                                    <a-checkbox v-decorator="['GBEnable',{valuePropName:'checked',rules:[{required:false}]}]" @change="(event) => { return onGBEnableChange(event,'edit'); }">
                                                    </a-checkbox>
                                                  </a-form-item>
                                                  <a-form-item :label="$t('configComponent.video.GBCode')">
                                                    <a-input placeholder="20位国标通道编码" v-decorator="['GBCode',{rules:[{required:false,max:20,message:'国标编码最多20位'}]}]">
                                                      <a-button type="link" icon="reload" slot="addonAfter" @click="genGBCode('edit')">
                                                        {{ $t('configComponent.video.GBGen') }}</a-button>
                                                      </a-input>
                                                    </a-form-item>
                                                    <a-form-item :label="$t('configComponent.video.GBCodec')">
                                                      <a-select style="width: 100%" v-decorator="['GBCodec',{initialValue:'h264',rules:[{required:false}]}]">
                                                        <a-select-option value="h264">
                                                          H264</a-select-option>
                                                          <a-select-option value="h265">
                                                            H265</a-select-option>
                                                          </a-select>
                                                        </a-form-item>
                                                        <a-form-item :label="$t('VideoAI.channelModels')">
                                                          <template v-if="analysisModelList.length">
                                                            <div class="edit-model-selection">
                                                              <a-checkbox-group :disabled="loadingAnalysisModels" v-model="editAnalysisModels">
                                                                <template v-for="item in analysisModelList">
                                                                  <a-checkbox :value="item.name" :disabled="!item.enabled&amp;&amp;!editAnalysisModels.includes(item.name)" :key="item.name">
                                                                    <span>
                                                                      {{ item.name }}</span>
                                                                      <template v-if="!(item.enabled)">
                                                                        <span class="edit-model-disabled">
                                                                          {{ $t('VideoAI.disabled') }}</span>
                                                                        </template>
                                                                      </a-checkbox>
                                                                    </template>
                                                                  </a-checkbox-group>
                                                                  <div class="edit-model-hint">
                                                                    {{ $t('VideoAI.emptySelection') }}</div>
                                                                  </div>
                                                                </template>
                                                                <template v-else>
                                                                  <a-empty :description="$t('VideoAI.noModels')">
                                                                  </a-empty>
                                                                </template>
                                                              </a-form-item>
                                                            </a-form>
                                                          </a-modal>
                                                          <a-modal :title="$t('configComponent.video.AddLocalCamera')" :width="640" :confirm-loading="addingLocalCamera" v-model="localCameraVisible" @ok="addLocalCameraAction">
                                                            <div class="local-camera-body">
                                                              <div class="local-camera-toolbar">
                                                                <span class="local-camera-title">
                                                                  {{ $t('configComponent.video.LocalCameraDevices') }}</span>
                                                                  <a-button size="small" icon="reload" :loading="loadingLocalCameras" @click="loadLocalCameras">
                                                                    {{ $t('configComponent.video.LocalCameraRefresh') }}</a-button>
                                                                  </div>
                                                                  <a-table class="local-camera-table" rowKey="id" size="small" :pagination="false" :columns="localCameraColumns" :data-source="localCameraList" :loading="loadingLocalCameras" :customRow="selectLocalCameraRow" :rowClassName="localCameraRowClassName">
                                                                    <template v-for="(item, index) in localCameraColumns">
                                                                      <template :slot="item.scopedSlots.title">
                                                                        <span :key="index">
                                                                          {{ $t(item.scopedSlots.title) }}</span>
                                                                        </template>
                                                                      </template>
                                                                      <template #deviceName="slotScope, slotData">
                                                                        <span class="local-camera-path" :title="slotData.name||slotData.id">
                                                                          <template v-if="selectedLocalDevice&amp;&amp;selectedLocalDevice.id===slotData.id">
                                                                            <a-icon class="local-camera-check" type="check-circle" theme="filled">
                                                                            </a-icon>
                                                                          </template>
                                                                          {{ slotData.name||slotData.id }}</span>
                                                                        </template>
                                                                        <template #devicePath="slotScope, slotData">
                                                                          <span class="local-camera-path" :title="slotData.path||slotData.id">
                                                                            {{ slotData.label||slotData.path||slotData.id }}</span>
                                                                          </template>
                                                                        </a-table>
                                                                        <template v-if="!(loadingLocalCameras||0!==localCameraList.length)">
                                                                          <a-empty :description="$t('configComponent.video.LocalCameraNoDevices')">
                                                                          </a-empty>
                                                                        </template>
                                                                        <a-form class="local-camera-form" :form="localCameraForm" :label-col="{span:7}" :wrapper-col="{span:14}">
                                                                          <a-form-item :label="$t('configComponent.video.TableVideoName')">
                                                                            <a-input v-decorator="['name',{rules:[{required:true,message:$t('configComponent.video.LocalCameraNameRequired')}]}]" @change="onLocalCameraNameChange">
                                                                            </a-input>
                                                                          </a-form-item>
                                                                          <a-form-item :label="$t('configComponent.video.LocalCameraResolution')">
                                                                            <a-select v-decorator="['resolution',{initialValue:'640x480'}]">
                                                                              <template v-for="item in localResolutionOptions">
                                                                                <a-select-option :value="item" :key="item">
                                                                                  {{ item }}</a-select-option>
                                                                                </template>
                                                                              </a-select>
                                                                            </a-form-item>
                                                                            <a-form-item :label="$t('configComponent.video.LocalCameraFPS')">
                                                                              <a-select v-decorator="['fps',{initialValue:25}]">
                                                                                <a-select-option :value="10">
                                                                                  10</a-select-option>
                                                                                  <a-select-option :value="15">
                                                                                    15</a-select-option>
                                                                                    <a-select-option :value="20">
                                                                                      20</a-select-option>
                                                                                      <a-select-option :value="25">
                                                                                        25</a-select-option>
                                                                                        <a-select-option :value="30">
                                                                                          30</a-select-option>
                                                                                        </a-select>
                                                                                      </a-form-item>
                                                                                      <a-form-item :label="$t('configComponent.video.LocalCameraKbps')">
                                                                                        <a-input-number :min="0" :max="10000" :step="100" v-decorator="['kbps',{initialValue:0}]">
                                                                                        </a-input-number>
                                                                                      </a-form-item>
                                                                                      <a-form-item :label="$t('configComponent.video.IsRecord')">
                                                                                        <a-checkbox v-decorator="['IsRecord',{valuePropName:'checked',initialValue:false}]" @change="(event) => { return localRecordEnabled=event.target.checked; }">
                                                                                        </a-checkbox>
                                                                                      </a-form-item>
                                                                                      <template v-if="localRecordEnabled">
                                                                                        <a-form-item :label="$t('configComponent.video.RecordInter')">
                                                                                          <a-input-number :min="10" :max="3600" v-decorator="['RecordInter',{initialValue:60}]">
                                                                                          </a-input-number>
                                                                                          <span class="local-camera-unit">
                                                                                            {{ $t('configComponent.video.LocalCameraUnitSeconds') }}</span>
                                                                                          </a-form-item>
                                                                                        </template>
                                                                                      </a-form>
                                                                                    </div>
                                                                                  </a-modal>
                                                                                </a-card>
</template>

<script>import * as regeneratorRuntime from "@/utils/runtime/regeneratorRuntime.js";
import * as asyncToGenerator from "@/utils/runtime/asyncToGenerator.js";
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import * as videoApi from "@/api/services/videoApi.js";
import * as vuexHelpers from "vuex";
import * as webrtcStreamUtils from "@/utils/modules/webrtcStreamUtils.js";
import * as systemApi from "@/api/services/systemApi.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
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
  computed: extendsHelper(extendsHelper({}, vuexHelpers.mapState("setting", ["videoServer"])), {}, {
    enabledAnalysisModels: function () {
      return this.analysisModelList.filter(function (item) {
        return item.enabled;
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
    var componentInstance = this;
    this._justMounted ? this._justMounted = false : this.loadAnalysisModels().then(function () {
      return componentInstance.getSystemVideoList();
    });
  },
  created: function () {},
  watch: {},
  methods: {
    validateEditIp: function (value, itemValue, currentValue) {
      (this.EditForm.getFieldValue("RtspUrl") || "").indexOf("localcam://") !== 0 ? null != itemValue && "" !== String(itemValue).trim() ? currentValue() : currentValue(new Error(this.$t("configComponent.video.TableVideoIP") + " is required")) : currentValue();
    },
    validateEditPort: function (fieldValue, entryValue, dataValue) {
      (this.EditForm.getFieldValue("RtspUrl") || "").indexOf("localcam://") !== 0 ? null != entryValue && "" !== String(entryValue).trim() ? dataValue() : dataValue(new Error(this.$t("configComponent.video.TableVideoPort") + " is required")) : dataValue();
    },
    onGBEnableChange: function (optionValue, inputValue) {
      if (optionValue) {
        var selectedValue = "edit" === inputValue ? this.EditForm : this.AddForm;
        selectedValue && selectedValue.getFieldValue && selectedValue.getFieldValue("GBCode") || this.genGBCode(inputValue);
      }
    },
    genGBCode: function (resultValue) {
      var componentInstance2 = this;
      systemApi.getGb28181Data().then(function (response) {
        if (response.data.code == 0 && response.data.result) {
          var selectedValue2 = response.data.result.codePrefix || "";
          if (selectedValue2.length == 13) {
            var resultRecord = {};
            componentInstance2.videoList.forEach(function (item2) {
              item2.GBCode && (resultRecord[item2.GBCode] = true);
            });
            for (var textValue = "", numericValue = 0; numericValue < 50; numericValue++) {
              var padStartValue = String(Math.floor(10000000 * Math.random())).padStart(7, "0");
              if (!resultRecord[textValue = selectedValue2 + padStartValue]) break;
            }
            ("edit" === resultValue ? componentInstance2.EditForm : componentInstance2.AddForm).setFieldsValue({
              GBCode: textValue
            });
          } else componentInstance2.$message.error(componentInstance2.$t("configComponent.video.GBPrefixInvalid"), 3);
        } else componentInstance2.$message.error(componentInstance2.$t("configComponent.video.GBGenFail"), 3);
      }).catch(function (cellValue) {
        componentInstance2.$message.error(componentInstance2.$t("loginPage.serverError"), 3);
      });
    },
    loadAnalysisModels: function () {
      var componentInstance3 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue() {
        var localValue;
        return regeneratorRuntime.a().wrap(function (prevValue) {
          for (;;) switch (prevValue.prev = prevValue.next) {
            case 0:
              return componentInstance3.loadingAnalysisModels = true, prevValue.prev = 1, prevValue.next = 4, videoApi.videoAnalysisModelList();
            case 4:
              if ((localValue = prevValue.sent).data && localValue.data.code === 0) {
                prevValue.next = 8;
                break;
              }
              return componentInstance3.$message.error(localValue.data && localValue.data.msg ? localValue.data.msg : componentInstance3.$t("VideoAI.operationFailed")), prevValue.abrupt("return");
            case 8:
              componentInstance3.analysisModelList = localValue.data.list || [];
              componentInstance3.applyDefaultChannelModels();
              prevValue.next = 15;
              break;
            case 12:
              prevValue.prev = 12;
              prevValue.t0 = prevValue.catch(1);
              componentInstance3.$message.error(componentInstance3.$t("VideoAI.operationFailed"));
            case 15:
              return prevValue.prev = 15, componentInstance3.loadingAnalysisModels = false, prevValue.finish(15);
            case 18:
            case "end":
              return prevValue.stop();
          }
        }, resolveValue, null, [[1, 12, 15, 18]]);
      }))();
    },
    applyDefaultChannelModels: function () {
      var componentInstance4 = this,
        derivedList = this.enabledAnalysisModels.map(function (item3) {
          return item3.name;
        });
      this.videoList.forEach(function (item4) {
        item4.AnalysisModelsConfigured || componentInstance4.$set(item4, "AnalysisModels", derivedList.slice());
      });
    },
    updateChannelModelSelection: function (rowValue, sliceValue) {
      this.$set(rowValue, "AnalysisModels", sliceValue.slice());
    },
    saveChannelModels: function (payloadValue, valueA) {
      var localValue2 = arguments,
        componentInstance5 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue2() {
        var localValue3, localValue4, localValue5, localValue6, localValue7;
        return regeneratorRuntime.a().wrap(function (prevValue2) {
          for (;;) switch (prevValue2.prev = prevValue2.next) {
            case 0:
              return localValue3 = !(localValue2.length > 2 && void 0 !== localValue2[2]) || localValue2[2], localValue4 = new Set(componentInstance5.enabledAnalysisModels.map(function (item5) {
                return item5.name;
              })), localValue5 = (valueA || []).filter(function (item6) {
                return localValue4.has(item6);
              }), prevValue2.prev = 3, prevValue2.next = 6, videoApi.videoAnalysisChannelModels({
                uuid: payloadValue,
                models: localValue5
              });
            case 6:
              if (!(localValue6 = prevValue2.sent).data || localValue6.data.code !== 0) {
                prevValue2.next = 14;
                break;
              }
              return (localValue7 = componentInstance5.videoList.find(function (item7) {
                return item7.uuid === payloadValue;
              })) && (componentInstance5.$set(localValue7, "AnalysisModels", localValue5.slice()), componentInstance5.$set(localValue7, "SavedAnalysisModels", localValue5.slice()), componentInstance5.$set(localValue7, "AnalysisModelsConfigured", true)), localValue3 && componentInstance5.$message.success(componentInstance5.$t("VideoAI.saveSuccess")), prevValue2.abrupt("return", true);
            case 14:
              componentInstance5.$message.error(localValue6.data && localValue6.data.msg ? localValue6.data.msg : componentInstance5.$t("VideoAI.operationFailed"));
            case 15:
              prevValue2.next = 20;
              break;
            case 17:
              prevValue2.prev = 17;
              prevValue2.t0 = prevValue2.catch(3);
              componentInstance5.$message.error(componentInstance5.$t("VideoAI.operationFailed"));
            case 20:
              return prevValue2.abrupt("return", false);
            case 21:
            case "end":
              return prevValue2.stop();
          }
        }, resolveValue2, null, [[3, 17]]);
      }))();
    },
    goToEdit: function (requestConfig) {
      this.editUuid = requestConfig.uuid;
      var componentInstance6 = this;
      this.editVisible = true;
      this.loadAnalysisModels();
      this.IsRecord = requestConfig.IsRecord;
      this.editAnalysisModels = (requestConfig.AnalysisModels || []).slice();
      this.$message.loading(this.$t("monitor.loading"), 0.5);
      setTimeout(function () {
        componentInstance6.EditForm.setFieldsValue({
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
    },
    editVideoAction: function () {
      var componentInstance7 = this,
        componentInstance8 = this;
      this.EditForm.validateFields(function (valueB) {
        if (!valueB) {
          if (componentInstance7.EditForm.getFieldValue("GBEnable") && !componentInstance7.EditForm.getFieldValue("GBCode")) return void componentInstance8.$message.warning(componentInstance8.$t("configComponent.video.GBCodeRequired"), 3);
          componentInstance8.savingEditVideo = true;
          var uuidRecord = {
            uuid: componentInstance8.editUuid,
            data: {
              name: componentInstance7.EditForm.getFieldValue("name"),
              ip: componentInstance7.EditForm.getFieldValue("ip") || "",
              port: parseInt(componentInstance7.EditForm.getFieldValue("port")) || 0,
              user: componentInstance7.EditForm.getFieldValue("user"),
              password: componentInstance7.EditForm.getFieldValue("password"),
              StreamURL: componentInstance7.EditForm.getFieldValue("RtspUrl"),
              IsRecord: componentInstance7.EditForm.getFieldValue("IsRecord") ? 1 : 2,
              RecordInter: parseInt(componentInstance7.EditForm.getFieldValue("RecordInter")),
              GBCode: componentInstance7.EditForm.getFieldValue("GBCode") || "",
              GBEnable: componentInstance7.EditForm.getFieldValue("GBEnable") ? 1 : 0,
              GBCodec: componentInstance7.EditForm.getFieldValue("GBCodec") || "h264"
            }
          };
          videoApi.editVideo(uuidRecord).then(function () {
            var resolvedValue = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue3(response2) {
              return regeneratorRuntime.a().wrap(function (prevValue3) {
                for (;;) switch (prevValue3.prev = prevValue3.next) {
                  case 0:
                    if (response2.data.code != 0) {
                      prevValue3.next = 12;
                      break;
                    }
                    return prevValue3.next = 3, componentInstance8.saveChannelModels(componentInstance8.editUuid, componentInstance8.editAnalysisModels, false);
                  case 3:
                    if (prevValue3.sent) {
                      prevValue3.next = 7;
                      break;
                    }
                    return componentInstance8.getSystemVideoList(), prevValue3.abrupt("return");
                  case 7:
                    componentInstance8.getSystemVideoList();
                    componentInstance8.$message.success(componentInstance8.$t("alarm.trigger.EditSuccess"));
                    componentInstance8.editVisible = false;
                    prevValue3.next = 13;
                    break;
                  case 12:
                    componentInstance8.$message.error(componentInstance8.$t("VideoManager.EditFailed"));
                  case 13:
                  case "end":
                    return prevValue3.stop();
                }
              }, resolveValue3);
            }));
            return function (valueC) {
              return resolvedValue.apply(this, arguments);
            };
          }()).catch(function () {
            componentInstance8.$message.error(componentInstance8.$t("VideoManager.EditFailed"));
          }).finally(function () {
            componentInstance8.savingEditVideo = false;
          });
        }
      });
    },
    AddVideoAction: function () {
      var componentInstance9 = this,
        componentInstance10 = this;
      this.AddForm.validateFields(function (valueD) {
        if (!valueD) {
          if (componentInstance9.AddForm.getFieldValue("GBEnable") && !componentInstance9.AddForm.getFieldValue("GBCode")) return void componentInstance9.$message.warning(componentInstance9.$t("configComponent.video.GBCodeRequired"), 3);
          var entityRecord = {
            name: componentInstance9.AddForm.getFieldValue("name"),
            ip: componentInstance9.AddForm.getFieldValue("ip"),
            port: parseInt(componentInstance9.AddForm.getFieldValue("port")),
            user: componentInstance9.AddForm.getFieldValue("user"),
            password: componentInstance9.AddForm.getFieldValue("password"),
            url: componentInstance9.AddForm.getFieldValue("RtspUrl"),
            IsRecord: componentInstance9.AddForm.getFieldValue("IsRecord") ? 1 : 2,
            RecordInter: parseInt(componentInstance9.AddForm.getFieldValue("RecordInter")),
            GBCode: componentInstance9.AddForm.getFieldValue("GBCode") || "",
            GBEnable: componentInstance9.AddForm.getFieldValue("GBEnable") ? 1 : 0,
            GBCodec: componentInstance9.AddForm.getFieldValue("GBCodec") || "h264"
          };
          videoApi.addVideo(entityRecord).then(function (response3) {
            response3.data.code == 0 ? (componentInstance10.getSystemVideoList(), componentInstance10.addVisible = false) : componentInstance10.$message.success(componentInstance10.$t("alarm.trigger.AddFailed"));
          });
        }
      });
    },
    getSystemVideoList: function () {
      var componentInstance11 = this;
      componentInstance11.messageShowLoad = true;
      componentInstance11.videoList = [];
      videoApi.getVideoList().then(function (response4) {
        if (null != response4.data.list) {
          for (var resultRecord2 = {}, numericValue2 = 0; numericValue2 < response4.data.list.length; numericValue2++) {
            resultRecord2.key = response4.data.list[numericValue2].Uuid;
            resultRecord2.ip = response4.data.list[numericValue2].Ip;
            resultRecord2.Name = response4.data.list[numericValue2].Name;
            resultRecord2.port = response4.data.list[numericValue2].Port;
            resultRecord2.password = response4.data.list[numericValue2].Password;
            resultRecord2.user = response4.data.list[numericValue2].User;
            resultRecord2.status = response4.data.list[numericValue2].Status;
            resultRecord2.uuid = response4.data.list[numericValue2].Uuid;
            resultRecord2.url = response4.data.list[numericValue2].StreamURL;
            resultRecord2.isUsed = response4.data.list[numericValue2].IsUsed;
            resultRecord2.uuid = response4.data.list[numericValue2].Uuid;
            resultRecord2.IsRecord = response4.data.list[numericValue2].IsRecord == 1;
            resultRecord2.RecordInter = response4.data.list[numericValue2].RecordInter;
            resultRecord2.GBCode = response4.data.list[numericValue2].GBCode || "";
            resultRecord2.GBEnable = response4.data.list[numericValue2].GBEnable || 0;
            resultRecord2.GBCodec = response4.data.list[numericValue2].GBCodec || "h264";
            resultRecord2.isLocalCamera = (response4.data.list[numericValue2].StreamURL || "").indexOf("localcam://") === 0;
            resultRecord2.AnalysisModelsConfigured = !!response4.data.list[numericValue2].AnalysisModelsConfigured;
            resultRecord2.SavedAnalysisModels = (response4.data.list[numericValue2].AnalysisModels || []).slice();
            resultRecord2.AnalysisModels = resultRecord2.AnalysisModelsConfigured ? resultRecord2.SavedAnalysisModels.slice() : componentInstance11.enabledAnalysisModels.map(function (item8) {
              return item8.name;
            });
            componentInstance11.videoList.push(resultRecord2);
            resultRecord2 = {};
          }
          componentInstance11.applyDefaultChannelModels();
        }
        componentInstance11.messageShowLoad = false;
      }).catch(function (valueE) {
        componentInstance11.messageShowLoad = false;
      });
    },
    showModal: function () {
      this.visible = true;
    },
    selectVideo: function (valueF, valueG, valueH) {
      var textValue2 = "";
      textValue2 = valueF == 1 ? webrtcStreamUtils.buildWebrtcStreamUrl(this.videoServer, valueG) : valueG;
      this.$emit("onSelectVideo", {
        type: valueF,
        key: valueG,
        url: textValue2,
        name: valueH
      });
      this.visible = false;
    },
    delVideo: function (valueJ) {
      var componentInstance12 = this,
        uuidRecord2 = {
          uuid: valueJ
        };
      videoApi.delVideo(uuidRecord2).then(function (response5) {
        response5.data.code == 0 ? (componentInstance12.getSystemVideoList(), componentInstance12.$message.success(componentInstance12.$t("component.systemImageModel.delImageSuccess"))) : componentInstance12.$message.error(componentInstance12.$t("component.systemImageModel.delImageFailed"));
      });
    },
    StopOrStartVideo: function (valueK, valueL) {
      var componentInstance13 = this,
        uuidRecord3 = {
          uuid: valueL,
          data: {
            IsUsed: valueK
          }
        };
      videoApi.setVideoStopOrStart(uuidRecord3).then(function (response6) {
        response6.data.code == 0 ? (componentInstance13.getSystemVideoList(), componentInstance13.$message.success(componentInstance13.$t("monitor.OptResultSuccess"))) : componentInstance13.$message.success(componentInstance13.$t("monitor.OptResultFailed"));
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
      var componentInstance14 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue4() {
        var localValue8;
        return regeneratorRuntime.a().wrap(function (prevValue4) {
          for (;;) switch (prevValue4.prev = prevValue4.next) {
            case 0:
              return componentInstance14.loadingLocalCameras = true, prevValue4.prev = 1, prevValue4.next = 4, videoApi.getLocalCameras();
            case 4:
              (localValue8 = prevValue4.sent).data && localValue8.data.code === 0 ? (componentInstance14.localCameraList = localValue8.data.list || [], !componentInstance14.selectedLocalDevice && componentInstance14.localCameraList.length && componentInstance14.selectLocalDevice(componentInstance14.localCameraList[0])) : componentInstance14.$message.error(localValue8.data && localValue8.data.msg ? localValue8.data.msg : componentInstance14.$t("VideoAI.operationFailed"));
              prevValue4.next = 11;
              break;
            case 8:
              prevValue4.prev = 8;
              prevValue4.t0 = prevValue4.catch(1);
              componentInstance14.$message.error(componentInstance14.$t("VideoAI.operationFailed"));
            case 11:
              return prevValue4.prev = 11, componentInstance14.loadingLocalCameras = false, prevValue4.finish(11);
            case 14:
            case "end":
              return prevValue4.stop();
          }
        }, resolveValue4, null, [[1, 8, 11, 14]]);
      }))();
    },
    selectLocalDevice: function (record) {
      this.selectedLocalDevice = record;
      record && !this.localCameraNameEdited && this.localCameraForm.setFieldsValue({
        name: record.name || record.id
      });
    },
    onLocalCameraNameChange: function () {
      this.localCameraNameEdited = true;
    },
    selectLocalCameraRow: function (valueM) {
      var componentInstance15 = this;
      return {
        on: {
          click: function () {
            return componentInstance15.selectLocalDevice(valueM);
          }
        }
      };
    },
    localCameraRowClassName: function (recordData) {
      return this.selectedLocalDevice && this.selectedLocalDevice.id === recordData.id ? "local-camera-row-selected" : "";
    },
    addLocalCameraAction: function () {
      var componentInstance16 = this;
      this.selectedLocalDevice ? this.localCameraForm.validateFields(function (valueN, recordItem) {
        if (!valueN) {
          var derivedList2 = (recordItem.resolution || "640x480").split("x"),
            nameRecord = {
              Name: recordItem.name,
              DeviceID: componentInstance16.selectedLocalDevice.id,
              Width: parseInt(derivedList2[0], 10) || 640,
              Height: parseInt(derivedList2[1], 10) || 480,
              FPS: Number(recordItem.fps) || 25,
              Kbps: Number(recordItem.kbps) || 0,
              IsRecord: recordItem.IsRecord ? 1 : 2,
              RecordInter: recordItem.IsRecord && Number(recordItem.RecordInter) || 60
            };
          componentInstance16.addingLocalCamera = true;
          videoApi.addLocalCamera(nameRecord).then(function (response7) {
            response7.data && response7.data.code === 0 ? (componentInstance16.localCameraVisible = false, componentInstance16.getSystemVideoList(), componentInstance16.$message.success(componentInstance16.$t("configComponent.video.LocalCameraAddSuccess"))) : componentInstance16.$message.error(response7.data && response7.data.msg ? response7.data.msg : componentInstance16.$t("alarm.trigger.AddFailed"));
          }).catch(function () {
            componentInstance16.$message.error(componentInstance16.$t("alarm.trigger.AddFailed"));
          }).finally(function () {
            componentInstance16.addingLocalCamera = false;
          });
        }
      }) : this.$message.warning(this.$t("configComponent.video.LocalCameraSelectDevice"));
    },
    setVideoRecord: function (recordInfo, valueP) {
      var componentInstance17 = this;
      videoApi.setVideoRecord({
        uuid: recordInfo.uuid,
        IsRecord: valueP,
        RecordInter: Number(recordInfo.RecordInter) || 60
      }).then(function (response8) {
        response8.data && response8.data.code === 0 ? (componentInstance17.getSystemVideoList(), componentInstance17.$message.success(componentInstance17.$t("monitor.OptResultSuccess"))) : componentInstance17.$message.error(componentInstance17.$t("monitor.OptResultFailed"));
      }).catch(function () {
        componentInstance17.$message.error(componentInstance17.$t("monitor.OptResultFailed"));
      });
    }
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
/* 反编译自原项目编译样式 chunk-4b676efd.css */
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
  -webkit-animation: nprogress-spinner-f9a13b60 0.4s linear infinite;
  animation: nprogress-spinner-f9a13b60 0.4s linear infinite;
}
.nprogress-custom-parent {
  overflow: hidden;
  position: relative;
}
.nprogress-custom-parent #nprogress .bar,
.nprogress-custom-parent #nprogress .spinner {
  position: absolute;
}
@-webkit-keyframes nprogress-spinner-f9a13b60 {
  0% {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
  }
}
@keyframes nprogress-spinner-f9a13b60 {
  0% {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
    transform: rotate(1turn);
  }
}
.video-manager-card {
  min-height: 100%;
}
.video-toolbar {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 10px;
  margin-bottom: 14px;
}
.video-table-wrap {
  overflow-x: auto;
}
.ant-table-thead > tr > th {
  padding: 11px 12px;
  overflow-wrap: break-word;
}
.ant-table-tbody > tr > td {
  padding: 10px 12px;
  overflow-wrap: break-word;
  vertical-align: top;
}
.ant-table-thead > tr > th {
  color: #526170;
  font-weight: 600;
  text-align: left;
  -webkit-transition: background 0.3s ease;
  transition: background 0.3s ease;
}
.ant-form-item {
  margin-bottom: 5px;
}
.video-actions {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -ms-flex-wrap: wrap;
  flex-wrap: wrap;
  gap: 2px 4px;
  min-width: 220px;
  white-space: nowrap;
}
.local-camera-body {
  padding-top: 4px;
}
.local-camera-table table {
  table-layout: fixed;
  width: 100%;
}
.local-camera-table .ant-table-tbody > tr > td,
.local-camera-table .ant-table-thead > tr > th {
  overflow: hidden;
  overflow-wrap: normal;
  word-break: keep-all;
  white-space: nowrap;
}
.local-camera-toolbar {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: justify;
  -ms-flex-pack: justify;
  justify-content: space-between;
  margin-bottom: 10px;
}
.local-camera-title {
  color: #526170;
  font-weight: 600;
}
.local-camera-path {
  display: inline-block;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  vertical-align: bottom;
  color: #71808f;
  font-size: 12px;
}
.local-camera-form {
  margin-top: 16px;
}
.local-camera-unit {
  margin-left: 8px;
  color: #8b98a5;
}
.local-camera-table .ant-table-tbody > tr > td {
  cursor: pointer;
}
.local-camera-table tr.local-camera-row-selected > td {
  background: #e6f7ff;
}
.local-camera-check {
  color: #1890ff;
  margin-right: 6px;
}
.local-camera-body .ant-table-tbody > tr > td {
  padding: 6px 10px;
  cursor: pointer;
}
.video-actions .ant-btn {
  height: 28px;
  padding: 0 3px;
}
.video-actions .danger-action {
  color: #eb2f96;
}
.video-actions .warning-action {
  color: #d48806;
}
.video-actions .success-action {
  color: #389e0d;
}
.channel-model-cell {
  min-width: 230px;
}
.model-display {
  gap: 8px;
  min-width: 220px;
  overflow: hidden;
  white-space: nowrap;
}
.model-display,
.model-display-head {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
}
.model-display-head {
  gap: 7px;
  -webkit-box-flex: 0;
  -ms-flex: 0 0 auto;
  flex: 0 0 auto;
}
.model-display-label {
  color: #71808f;
  font-size: 12px;
}
.model-display-count {
  display: -webkit-inline-box;
  display: -ms-inline-flexbox;
  display: inline-flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: center;
  -ms-flex-pack: center;
  justify-content: center;
  min-width: 20px;
  height: 20px;
  padding: 0 6px;
  border-radius: 10px;
  background: #e6fffb;
  color: #08979c;
  font-size: 12px;
  line-height: 20px;
}
.model-display-list {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-flex: 1;
  -ms-flex: 1 1 auto;
  flex: 1 1 auto;
  min-width: 0;
  -ms-flex-wrap: nowrap;
  flex-wrap: nowrap;
  gap: 4px;
  overflow: hidden;
}
.model-display-list .ant-tag {
  margin: 0;
  -webkit-box-flex: 0;
  -ms-flex: 0 0 auto;
  flex: 0 0 auto;
  line-height: 22px;
}
.model-display-empty {
  display: inline-block;
  padding: 5px 0;
  color: #9aa7b2;
  font-size: 12px;
}
.edit-model-selection {
  padding: 9px 11px;
  border: 1px solid #e3ebf1;
  border-radius: 4px;
  background: #f8fafc;
}
.edit-model-selection .ant-checkbox-group {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px 12px;
  width: 100%;
}
.edit-model-selection .ant-checkbox-wrapper {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  min-width: 0;
  margin-left: 0;
  color: #354656;
  line-height: 22px;
}
.edit-model-selection .ant-checkbox + span {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.edit-model-disabled {
  margin-left: 5px;
  color: #a3adb6;
  font-size: 12px;
}
.edit-model-hint {
  margin-top: 8px;
  padding-top: 8px;
  border-top: 1px solid #e8eef3;
  color: #8b98a5;
  font-size: 12px;
}
@media (max-width: 640px) {
  .edit-model-selection .ant-checkbox-group {
    grid-template-columns: 1fr;
  }
}
</style>

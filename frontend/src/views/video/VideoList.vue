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

<script>import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import * as videoApi from "@/api/services/VideoApi";
import * as vuexHelpers from "vuex";
import * as webrtcStreamUtils from "@/utils/modules/WebrtcStreamUtils";
import * as systemApi from "@/api/services/SystemApi";
import * as componentNormalizer from "@/utils/modules/ComponentNormalizer";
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
      return this.analysisModelList.filter(function (entryItem) {
        return entryItem.enabled;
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
    validateEditIp: function (fieldValueSecondary, itemValue, currentValue) {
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
      var componentInstanceSecondary = this;
      systemApi.getGb28181Data().then(function (response) {
        if (response.data.code == 0 && response.data.result) {
          var selectedValueSecondary = response.data.result.codePrefix || "";
          if (selectedValueSecondary.length == 13) {
            var resultRecord = {};
            componentInstanceSecondary.videoList.forEach(function (entryItemSecondary) {
              entryItemSecondary.GBCode && (resultRecord[entryItemSecondary.GBCode] = true);
            });
            for (var textValue = "", numericValue = 0; numericValue < 50; numericValue++) {
              var padStartValue = String(Math.floor(10000000 * Math.random())).padStart(7, "0");
              if (!resultRecord[textValue = selectedValueSecondary + padStartValue]) break;
            }
            ("edit" === resultValue ? componentInstanceSecondary.EditForm : componentInstanceSecondary.AddForm).setFieldsValue({
              GBCode: textValue
            });
          } else componentInstanceSecondary.$message.error(componentInstanceSecondary.$t("configComponent.video.GBPrefixInvalid"), 3);
        } else componentInstanceSecondary.$message.error(componentInstanceSecondary.$t("configComponent.video.GBGenFail"), 3);
      }).catch(function (cellValue) {
        componentInstanceSecondary.$message.error(componentInstanceSecondary.$t("loginPage.serverError"), 3);
      });
    },
    loadAnalysisModels: function () {
      var componentInstanceTertiary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue() {
        var localValue;
        return regeneratorRuntime.a().wrap(function (prevValue) {
          for (;;) switch (prevValue.prev = prevValue.next) {
            case 0:
              return componentInstanceTertiary.loadingAnalysisModels = true, prevValue.prev = 1, prevValue.next = 4, videoApi.videoAnalysisModelList();
            case 4:
              if ((localValue = prevValue.sent).data && localValue.data.code === 0) {
                prevValue.next = 8;
                break;
              }
              return componentInstanceTertiary.$message.error(localValue.data && localValue.data.msg ? localValue.data.msg : componentInstanceTertiary.$t("VideoAI.operationFailed")), prevValue.abrupt("return");
            case 8:
              componentInstanceTertiary.analysisModelList = localValue.data.list || [];
              componentInstanceTertiary.applyDefaultChannelModels();
              prevValue.next = 15;
              break;
            case 12:
              prevValue.prev = 12;
              prevValue.t0 = prevValue.catch(1);
              componentInstanceTertiary.$message.error(componentInstanceTertiary.$t("VideoAI.operationFailed"));
            case 15:
              return prevValue.prev = 15, componentInstanceTertiary.loadingAnalysisModels = false, prevValue.finish(15);
            case 18:
            case "end":
              return prevValue.stop();
          }
        }, resolveValue, null, [[1, 12, 15, 18]]);
      }))();
    },
    applyDefaultChannelModels: function () {
      var componentInstanceQuaternary = this,
        derivedList = this.enabledAnalysisModels.map(function (entryItemTertiary) {
          return entryItemTertiary.name;
        });
      this.videoList.forEach(function (entryItemQuaternary) {
        entryItemQuaternary.AnalysisModelsConfigured || componentInstanceQuaternary.$set(entryItemQuaternary, "AnalysisModels", derivedList.slice());
      });
    },
    updateChannelModelSelection: function (rowValue, sliceValue) {
      this.$set(rowValue, "AnalysisModels", sliceValue.slice());
    },
    saveChannelModels: function (payloadValue, fieldValueTertiary) {
      var currentValueSecondary = arguments,
        componentInstanceQuinary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSecondary() {
        var currentValueTertiary, currentValueQuaternary, currentValueQuinary, currentValueSenary, currentValueSeptenary;
        return regeneratorRuntime.a().wrap(function (iteratorState) {
          for (;;) switch (iteratorState.prev = iteratorState.next) {
            case 0:
              return currentValueTertiary = !(currentValueSecondary.length > 2 && void 0 !== currentValueSecondary[2]) || currentValueSecondary[2], currentValueQuaternary = new Set(componentInstanceQuinary.enabledAnalysisModels.map(function (entryItemQuinary) {
                return entryItemQuinary.name;
              })), currentValueQuinary = (fieldValueTertiary || []).filter(function (entryItemSenary) {
                return currentValueQuaternary.has(entryItemSenary);
              }), iteratorState.prev = 3, iteratorState.next = 6, videoApi.videoAnalysisChannelModels({
                uuid: payloadValue,
                models: currentValueQuinary
              });
            case 6:
              if (!(currentValueSenary = iteratorState.sent).data || currentValueSenary.data.code !== 0) {
                iteratorState.next = 14;
                break;
              }
              return (currentValueSeptenary = componentInstanceQuinary.videoList.find(function (entryItemSeptenary) {
                return entryItemSeptenary.uuid === payloadValue;
              })) && (componentInstanceQuinary.$set(currentValueSeptenary, "AnalysisModels", currentValueQuinary.slice()), componentInstanceQuinary.$set(currentValueSeptenary, "SavedAnalysisModels", currentValueQuinary.slice()), componentInstanceQuinary.$set(currentValueSeptenary, "AnalysisModelsConfigured", true)), currentValueTertiary && componentInstanceQuinary.$message.success(componentInstanceQuinary.$t("VideoAI.saveSuccess")), iteratorState.abrupt("return", true);
            case 14:
              componentInstanceQuinary.$message.error(currentValueSenary.data && currentValueSenary.data.msg ? currentValueSenary.data.msg : componentInstanceQuinary.$t("VideoAI.operationFailed"));
            case 15:
              iteratorState.next = 20;
              break;
            case 17:
              iteratorState.prev = 17;
              iteratorState.t0 = iteratorState.catch(3);
              componentInstanceQuinary.$message.error(componentInstanceQuinary.$t("VideoAI.operationFailed"));
            case 20:
              return iteratorState.abrupt("return", false);
            case 21:
            case "end":
              return iteratorState.stop();
          }
        }, resolveValueSecondary, null, [[3, 17]]);
      }))();
    },
    goToEdit: function (requestConfig) {
      this.editUuid = requestConfig.uuid;
      var componentInstanceSenary = this;
      this.editVisible = true;
      this.loadAnalysisModels();
      this.IsRecord = requestConfig.IsRecord;
      this.editAnalysisModels = (requestConfig.AnalysisModels || []).slice();
      this.$message.loading(this.$t("monitor.loading"), 0.5);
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
    },
    editVideoAction: function () {
      var componentInstanceSeptenary = this,
        componentInstanceOctonary = this;
      this.EditForm.validateFields(function (fieldValueQuaternary) {
        if (!fieldValueQuaternary) {
          if (componentInstanceSeptenary.EditForm.getFieldValue("GBEnable") && !componentInstanceSeptenary.EditForm.getFieldValue("GBCode")) return void componentInstanceOctonary.$message.warning(componentInstanceOctonary.$t("configComponent.video.GBCodeRequired"), 3);
          componentInstanceOctonary.savingEditVideo = true;
          var uuidRecord = {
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
          videoApi.editVideo(uuidRecord).then(function () {
            var resolvedValue = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueTertiary(responseSecondary) {
              return regeneratorRuntime.a().wrap(function (iteratorStateSecondary) {
                for (;;) switch (iteratorStateSecondary.prev = iteratorStateSecondary.next) {
                  case 0:
                    if (responseSecondary.data.code != 0) {
                      iteratorStateSecondary.next = 12;
                      break;
                    }
                    return iteratorStateSecondary.next = 3, componentInstanceOctonary.saveChannelModels(componentInstanceOctonary.editUuid, componentInstanceOctonary.editAnalysisModels, false);
                  case 3:
                    if (iteratorStateSecondary.sent) {
                      iteratorStateSecondary.next = 7;
                      break;
                    }
                    return componentInstanceOctonary.getSystemVideoList(), iteratorStateSecondary.abrupt("return");
                  case 7:
                    componentInstanceOctonary.getSystemVideoList();
                    componentInstanceOctonary.$message.success(componentInstanceOctonary.$t("alarm.trigger.EditSuccess"));
                    componentInstanceOctonary.editVisible = false;
                    iteratorStateSecondary.next = 13;
                    break;
                  case 12:
                    componentInstanceOctonary.$message.error(componentInstanceOctonary.$t("VideoManager.EditFailed"));
                  case 13:
                  case "end":
                    return iteratorStateSecondary.stop();
                }
              }, resolveValueTertiary);
            }));
            return function (fieldValueQuinary) {
              return resolvedValue.apply(this, arguments);
            };
          }()).catch(function () {
            componentInstanceOctonary.$message.error(componentInstanceOctonary.$t("VideoManager.EditFailed"));
          }).finally(function () {
            componentInstanceOctonary.savingEditVideo = false;
          });
        }
      });
    },
    AddVideoAction: function () {
      var componentInstanceNonary = this,
        componentInstanceDenary = this;
      this.AddForm.validateFields(function (fieldValueSenary) {
        if (!fieldValueSenary) {
          if (componentInstanceNonary.AddForm.getFieldValue("GBEnable") && !componentInstanceNonary.AddForm.getFieldValue("GBCode")) return void componentInstanceNonary.$message.warning(componentInstanceNonary.$t("configComponent.video.GBCodeRequired"), 3);
          var entityRecord = {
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
          videoApi.addVideo(entityRecord).then(function (responseTertiary) {
            responseTertiary.data.code == 0 ? (componentInstanceDenary.getSystemVideoList(), componentInstanceDenary.addVisible = false) : componentInstanceDenary.$message.success(componentInstanceDenary.$t("alarm.trigger.AddFailed"));
          });
        }
      });
    },
    getSystemVideoList: function () {
      var componentInstanceAuxiliary = this;
      componentInstanceAuxiliary.messageShowLoad = true;
      componentInstanceAuxiliary.videoList = [];
      videoApi.getVideoList().then(function (responseQuaternary) {
        if (null != responseQuaternary.data.list) {
          for (var resultRecordSecondary = {}, numericValueSecondary = 0; numericValueSecondary < responseQuaternary.data.list.length; numericValueSecondary++) {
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
            resultRecordSecondary.AnalysisModels = resultRecordSecondary.AnalysisModelsConfigured ? resultRecordSecondary.SavedAnalysisModels.slice() : componentInstanceAuxiliary.enabledAnalysisModels.map(function (entryItemOctonary) {
              return entryItemOctonary.name;
            });
            componentInstanceAuxiliary.videoList.push(resultRecordSecondary);
            resultRecordSecondary = {};
          }
          componentInstanceAuxiliary.applyDefaultChannelModels();
        }
        componentInstanceAuxiliary.messageShowLoad = false;
      }).catch(function (fieldValueSeptenary) {
        componentInstanceAuxiliary.messageShowLoad = false;
      });
    },
    showModal: function () {
      this.visible = true;
    },
    selectVideo: function (fieldValueOctonary, fieldValueNonary, fieldValueDenary) {
      var textValueSecondary = "";
      textValueSecondary = fieldValueOctonary == 1 ? webrtcStreamUtils.buildWebrtcStreamUrl(this.videoServer, fieldValueNonary) : fieldValueNonary;
      this.$emit("onSelectVideo", {
        type: fieldValueOctonary,
        key: fieldValueNonary,
        url: textValueSecondary,
        name: fieldValueDenary
      });
      this.visible = false;
    },
    delVideo: function (fieldValueAuxiliary) {
      var componentInstanceAlternate = this,
        uuidRecordSecondary = {
          uuid: fieldValueAuxiliary
        };
      videoApi.delVideo(uuidRecordSecondary).then(function (responseQuinary) {
        responseQuinary.data.code == 0 ? (componentInstanceAlternate.getSystemVideoList(), componentInstanceAlternate.$message.success(componentInstanceAlternate.$t("component.systemImageModel.delImageSuccess"))) : componentInstanceAlternate.$message.error(componentInstanceAlternate.$t("component.systemImageModel.delImageFailed"));
      });
    },
    StopOrStartVideo: function (fieldValueAlternate, fieldValueBackup) {
      var componentInstanceBackup = this,
        uuidRecordTertiary = {
          uuid: fieldValueBackup,
          data: {
            IsUsed: fieldValueAlternate
          }
        };
      videoApi.setVideoStopOrStart(uuidRecordTertiary).then(function (responseSenary) {
        responseSenary.data.code == 0 ? (componentInstanceBackup.getSystemVideoList(), componentInstanceBackup.$message.success(componentInstanceBackup.$t("monitor.OptResultSuccess"))) : componentInstanceBackup.$message.success(componentInstanceBackup.$t("monitor.OptResultFailed"));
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
      var componentInstanceCached = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueQuaternary() {
        var currentValueOctonary;
        return regeneratorRuntime.a().wrap(function (iteratorStateTertiary) {
          for (;;) switch (iteratorStateTertiary.prev = iteratorStateTertiary.next) {
            case 0:
              return componentInstanceCached.loadingLocalCameras = true, iteratorStateTertiary.prev = 1, iteratorStateTertiary.next = 4, videoApi.getLocalCameras();
            case 4:
              (currentValueOctonary = iteratorStateTertiary.sent).data && currentValueOctonary.data.code === 0 ? (componentInstanceCached.localCameraList = currentValueOctonary.data.list || [], !componentInstanceCached.selectedLocalDevice && componentInstanceCached.localCameraList.length && componentInstanceCached.selectLocalDevice(componentInstanceCached.localCameraList[0])) : componentInstanceCached.$message.error(currentValueOctonary.data && currentValueOctonary.data.msg ? currentValueOctonary.data.msg : componentInstanceCached.$t("VideoAI.operationFailed"));
              iteratorStateTertiary.next = 11;
              break;
            case 8:
              iteratorStateTertiary.prev = 8;
              iteratorStateTertiary.t0 = iteratorStateTertiary.catch(1);
              componentInstanceCached.$message.error(componentInstanceCached.$t("VideoAI.operationFailed"));
            case 11:
              return iteratorStateTertiary.prev = 11, componentInstanceCached.loadingLocalCameras = false, iteratorStateTertiary.finish(11);
            case 14:
            case "end":
              return iteratorStateTertiary.stop();
          }
        }, resolveValueQuaternary, null, [[1, 8, 11, 14]]);
      }))();
    },
    selectLocalDevice: function (recordItemSecondary) {
      this.selectedLocalDevice = recordItemSecondary;
      recordItemSecondary && !this.localCameraNameEdited && this.localCameraForm.setFieldsValue({
        name: recordItemSecondary.name || recordItemSecondary.id
      });
    },
    onLocalCameraNameChange: function () {
      this.localCameraNameEdited = true;
    },
    selectLocalCameraRow: function (fieldValueCached) {
      var componentInstanceCandidate = this;
      return {
        on: {
          click: function () {
            return componentInstanceCandidate.selectLocalDevice(fieldValueCached);
          }
        }
      };
    },
    localCameraRowClassName: function (recordData) {
      return this.selectedLocalDevice && this.selectedLocalDevice.id === recordData.id ? "local-camera-row-selected" : "";
    },
    addLocalCameraAction: function () {
      var componentInstanceCaptured = this;
      this.selectedLocalDevice ? this.localCameraForm.validateFields(function (fieldValueCandidate, recordItem) {
        if (!fieldValueCandidate) {
          var derivedListSecondary = (recordItem.resolution || "640x480").split("x"),
            nameRecord = {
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
          videoApi.addLocalCamera(nameRecord).then(function (responseSeptenary) {
            responseSeptenary.data && responseSeptenary.data.code === 0 ? (componentInstanceCaptured.localCameraVisible = false, componentInstanceCaptured.getSystemVideoList(), componentInstanceCaptured.$message.success(componentInstanceCaptured.$t("configComponent.video.LocalCameraAddSuccess"))) : componentInstanceCaptured.$message.error(responseSeptenary.data && responseSeptenary.data.msg ? responseSeptenary.data.msg : componentInstanceCaptured.$t("alarm.trigger.AddFailed"));
          }).catch(function () {
            componentInstanceCaptured.$message.error(componentInstanceCaptured.$t("alarm.trigger.AddFailed"));
          }).finally(function () {
            componentInstanceCaptured.addingLocalCamera = false;
          });
        }
      }) : this.$message.warning(this.$t("configComponent.video.LocalCameraSelectDevice"));
    },
    setVideoRecord: function (recordInfo, fieldValueCaptured) {
      var componentInstanceCombined = this;
      videoApi.setVideoRecord({
        uuid: recordInfo.uuid,
        IsRecord: fieldValueCaptured,
        RecordInter: Number(recordInfo.RecordInter) || 60
      }).then(function (responseOctonary) {
        responseOctonary.data && responseOctonary.data.code === 0 ? (componentInstanceCombined.getSystemVideoList(), componentInstanceCombined.$message.success(componentInstanceCombined.$t("monitor.OptResultSuccess"))) : componentInstanceCombined.$message.error(componentInstanceCombined.$t("monitor.OptResultFailed"));
      }).catch(function () {
        componentInstanceCombined.$message.error(componentInstanceCombined.$t("monitor.OptResultFailed"));
      });
    }
  }
};</script>
<style>
.week-mode[data-v-f9a13b60]{overflow:hidden;-webkit-filter:invert(80%);filter:invert(80%)}.beauty-scroll[data-v-f9a13b60]{-ms-overflow-style:none;position:relative}.beauty-scroll[data-v-f9a13b60]::-webkit-scrollbar{width:3px;height:1px}.beauty-scroll[data-v-f9a13b60]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.beauty-scroll[data-v-f9a13b60]::-webkit-scrollbar-track{-webkit-box-shadow:inset 0 0 1px rgba(0,0,0,0);border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-f9a13b60],.ant-select-dropdown-menu[data-v-f9a13b60],.ant-select-tree[data-v-f9a13b60]{-ms-overflow-style:none}.ant-cascader-menu[data-v-f9a13b60]::-webkit-scrollbar,.ant-select-dropdown-menu[data-v-f9a13b60]::-webkit-scrollbar,.ant-select-tree[data-v-f9a13b60]::-webkit-scrollbar{width:3px;height:1px}.ant-cascader-menu[data-v-f9a13b60]::-webkit-scrollbar-thumb,.ant-select-dropdown-menu[data-v-f9a13b60]::-webkit-scrollbar-thumb,.ant-select-tree[data-v-f9a13b60]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.ant-cascader-menu[data-v-f9a13b60]::-webkit-scrollbar-track,.ant-select-dropdown-menu[data-v-f9a13b60]::-webkit-scrollbar-track,.ant-select-tree[data-v-f9a13b60]::-webkit-scrollbar-track{border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-f9a13b60]::-webkit-scrollbar-button,.ant-select-dropdown-menu[data-v-f9a13b60]::-webkit-scrollbar-button,.ant-select-tree[data-v-f9a13b60]::-webkit-scrollbar-button{display:none;width:0;height:0}.split-right[data-v-f9a13b60]:not(:last-child){border-right:1px solid rgba(98,98,98,.2)}.disabled[data-v-f9a13b60]{cursor:not-allowed;color:rgba(0,0,0,.25);pointer-events:none}#nprogress[data-v-f9a13b60]{pointer-events:none}#nprogress .bar[data-v-f9a13b60]{background:#13c2c2;position:fixed;z-index:1031;top:0;left:0;width:100%;height:2px}#nprogress .peg[data-v-f9a13b60]{display:block;position:absolute;right:0;width:100px;height:100%;-webkit-box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;opacity:1;-webkit-transform:rotate(3deg) translateY(-4px);transform:rotate(3deg) translateY(-4px)}#nprogress .spinner[data-v-f9a13b60]{display:block;position:fixed;z-index:1031;top:15px;right:15px}#nprogress .spinner-icon[data-v-f9a13b60]{width:18px;height:18px;-webkit-box-sizing:border-box;box-sizing:border-box;border:2px solid transparent;border-top-color:#13c2c2;border-left-color:#13c2c2;border-radius:50%;-webkit-animation:nprogress-spinner-f9a13b60 .4s linear infinite;animation:nprogress-spinner-f9a13b60 .4s linear infinite}.nprogress-custom-parent[data-v-f9a13b60]{overflow:hidden;position:relative}.nprogress-custom-parent #nprogress .bar[data-v-f9a13b60],.nprogress-custom-parent #nprogress .spinner[data-v-f9a13b60]{position:absolute}@-webkit-keyframes nprogress-spinner-f9a13b60{0%{-webkit-transform:rotate(0deg)}to{-webkit-transform:rotate(1turn)}}@keyframes nprogress-spinner-f9a13b60{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}}.video-manager-card[data-v-f9a13b60]{min-height:100%}.video-toolbar[data-v-f9a13b60]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;gap:10px;margin-bottom:14px}.video-table-wrap[data-v-f9a13b60]{overflow-x:auto}[data-v-f9a13b60] .ant-table-thead>tr>th{padding:11px 12px;overflow-wrap:break-word}[data-v-f9a13b60] .ant-table-tbody>tr>td{padding:10px 12px;overflow-wrap:break-word;vertical-align:top}[data-v-f9a13b60] .ant-table-thead>tr>th{color:#526170;font-weight:600;text-align:left;-webkit-transition:background .3s ease;transition:background .3s ease}[data-v-f9a13b60] .ant-form-item{margin-bottom:5px}.video-actions[data-v-f9a13b60]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;-ms-flex-wrap:wrap;flex-wrap:wrap;gap:2px 4px;min-width:220px;white-space:nowrap}.local-camera-body[data-v-f9a13b60]{padding-top:4px}[data-v-f9a13b60] .local-camera-table table{table-layout:fixed;width:100%}[data-v-f9a13b60] .local-camera-table .ant-table-tbody>tr>td,[data-v-f9a13b60] .local-camera-table .ant-table-thead>tr>th{overflow:hidden;overflow-wrap:normal;word-break:keep-all;white-space:nowrap}.local-camera-toolbar[data-v-f9a13b60]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;-webkit-box-pack:justify;-ms-flex-pack:justify;justify-content:space-between;margin-bottom:10px}.local-camera-title[data-v-f9a13b60]{color:#526170;font-weight:600}.local-camera-path[data-v-f9a13b60]{display:inline-block;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;vertical-align:bottom;color:#71808f;font-size:12px}.local-camera-form[data-v-f9a13b60]{margin-top:16px}.local-camera-unit[data-v-f9a13b60]{margin-left:8px;color:#8b98a5}[data-v-f9a13b60] .local-camera-table .ant-table-tbody>tr>td{cursor:pointer}[data-v-f9a13b60] .local-camera-table tr.local-camera-row-selected>td{background:#e6f7ff}.local-camera-check[data-v-f9a13b60]{color:#1890ff;margin-right:6px}.local-camera-body[data-v-f9a13b60] .ant-table-tbody>tr>td{padding:6px 10px;cursor:pointer}.video-actions[data-v-f9a13b60] .ant-btn{height:28px;padding:0 3px}.video-actions .danger-action[data-v-f9a13b60]{color:#eb2f96}.video-actions .warning-action[data-v-f9a13b60]{color:#d48806}.video-actions .success-action[data-v-f9a13b60]{color:#389e0d}.channel-model-cell[data-v-f9a13b60]{min-width:230px}.model-display[data-v-f9a13b60]{gap:8px;min-width:220px;overflow:hidden;white-space:nowrap}.model-display[data-v-f9a13b60],.model-display-head[data-v-f9a13b60]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center}.model-display-head[data-v-f9a13b60]{gap:7px;-webkit-box-flex:0;-ms-flex:0 0 auto;flex:0 0 auto}.model-display-label[data-v-f9a13b60]{color:#71808f;font-size:12px}.model-display-count[data-v-f9a13b60]{display:-webkit-inline-box;display:-ms-inline-flexbox;display:inline-flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;-webkit-box-pack:center;-ms-flex-pack:center;justify-content:center;min-width:20px;height:20px;padding:0 6px;border-radius:10px;background:#e6fffb;color:#08979c;font-size:12px;line-height:20px}.model-display-list[data-v-f9a13b60]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-flex:1;-ms-flex:1 1 auto;flex:1 1 auto;min-width:0;-ms-flex-wrap:nowrap;flex-wrap:nowrap;gap:4px;overflow:hidden}.model-display-list[data-v-f9a13b60] .ant-tag{margin:0;-webkit-box-flex:0;-ms-flex:0 0 auto;flex:0 0 auto;line-height:22px}.model-display-empty[data-v-f9a13b60]{display:inline-block;padding:5px 0;color:#9aa7b2;font-size:12px}.edit-model-selection[data-v-f9a13b60]{padding:9px 11px;border:1px solid #e3ebf1;border-radius:4px;background:#f8fafc}.edit-model-selection[data-v-f9a13b60] .ant-checkbox-group{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px 12px;width:100%}.edit-model-selection[data-v-f9a13b60] .ant-checkbox-wrapper{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;min-width:0;margin-left:0;color:#354656;line-height:22px}.edit-model-selection[data-v-f9a13b60] .ant-checkbox+span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.edit-model-disabled[data-v-f9a13b60]{margin-left:5px;color:#a3adb6;font-size:12px}.edit-model-hint[data-v-f9a13b60]{margin-top:8px;padding-top:8px;border-top:1px solid #e8eef3;color:#8b98a5;font-size:12px}@media (max-width:640px){.edit-model-selection[data-v-f9a13b60] .ant-checkbox-group{grid-template-columns:1fr}}
</style>


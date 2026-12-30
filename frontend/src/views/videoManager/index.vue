<template>
<a-card class="video-manager-card">
  <div class="video-toolbar">
    <a-button type="primary" icon="plus" @click="(clickEvent) => { addVisible=true; }">
      {{ " "+$t("configComponent.video.AddVideo")+" " }}</a-button>
      <a-button type="default" icon="video-camera" @click="(clickEvent2) => (openLocalCameraModal())">
        {{ " "+$t("configComponent.video.AddLocalCamera")+" " }}</a-button>
        <a-button :disabled="messageShowLoad" type="default" icon="reload" @click="(clickEvent3) => (getSystemVideoList())">
          {{ " "+$t("configComponent.video.VideoRefresh")+" " }}</a-button>
        </div>
        <div class="video-table-wrap">
          <a-table rowKey="Name" :pagination="pagination" :columns="columns" :data-source="videoList" class="video-table">
            <template v-for="(vforEvent, vforEvent2) in columns">
              <template>
                <span :key="vforEvent2">
                  {{ $t(vforEvent.slotName) }}</span>
                </template>
              </template>
              <template #Name="slotScope">
                <span>
                  <span>
                    {{ slotData.Name }}</span>
                    <template v-if="slotData.isLocalCamera">
                      <a-tag color="blue" style="margin-left: 4px">
                        {{ " "+$t("configComponent.video.LocalCameraTag")+" " }}</a-tag>
                      </template>
                      <template v-else>
                      </template>
                    </span>
                  </template>
                  <template #Status="slotScope">
                    <span>
                      <template v-if="1==slotScope.text">
                        <a-tag color="green">
                          {{ $t("configComponent.video.VideoOnline") }}</a-tag>
                        </template>
                        <template v-else>
                          <a-tag color="red">
                            {{ $t("configComponent.video.VideoOffline") }}</a-tag>
                          </template>
                        </span>
                      </template>
                      <template #GBCode="slotScope">
                        <span>
                          <template v-if="slotData.GBCode">
                            <span>
                              {{ slotData.GBCode }}</span>
                              <template v-if="1===slotData.GBEnable">
                                <a-tag color="blue" style="margin-left: 4px">
                                  {{ slotData.GBCodec||"h264" }}</a-tag>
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
                            <template #Models="slotScope">
                              <div class="channel-model-cell">
                                <template v-if="slotData.AnalysisModels&&slotData.AnalysisModels.length">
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
                              <template #Opt="slotScope">
                                <div class="video-actions">
                                  <a-button type="link" size="small" icon="edit" @click="(clickEvent4) => (goToEdit(slotData))">
                                    {{ " "+$t("monitor.nodeEdit")+" " }}</a-button>
                                    <template v-if="slotData.IsRecord">
                                      <a-popconfirm :title="$t('configComponent.video.StopRecordConfirm')" :ok-text="$t('component.systemImageModel.delImageYes')" :cancel-text="$t('component.systemImageModel.delImageNo')" @confirm="(confirmEvent) => (setVideoRecord(slotData,2))">
                                        <a-icon slot="icon" type="question-circle-o" style="color: red">
                                        </a-icon>
                                        <a-button type="link" size="small" icon="pause" class="warning-action">
                                          {{ " "+$t("configComponent.video.StopRecord")+" " }}</a-button>
                                        </a-popconfirm>
                                      </template>
                                      <template v-else>
                                        <a-button type="link" size="small" icon="video-camera" class="success-action" @click="(clickEvent5) => (setVideoRecord(slotData,1))">
                                          {{ " "+$t("configComponent.video.StartRecord")+" " }}</a-button>
                                        </template>
                                        <a-popconfirm :title="$t('configComponent.video.DelVideoConfirm')" :ok-text="$t('component.systemImageModel.delImageYes')" :cancel-text="$t('component.systemImageModel.delImageNo')" @confirm="(confirmEvent2) => (delVideo(slotData.uuid))">
                                          <a-icon slot="icon" type="question-circle-o" style="color: red">
                                          </a-icon>
                                          <a-button type="link" size="small" icon="delete" class="danger-action">
                                            {{ " "+$t("configComponent.video.DelVideo")+" " }}</a-button>
                                          </a-popconfirm>
                                          <template v-if="slotData.isUsed">
                                          </template>
                                          <template v-else>
                                            <a-popconfirm :title="$t('monitor.NotUseTips')" :ok-text="$t('component.systemImageModel.delImageYes')" :cancel-text="$t('component.systemImageModel.delImageNo')" @confirm="(confirmEvent3) => (StopOrStartVideo(1,slotData.uuid))">
                                              <a-button type="link" size="small" icon="stop" class="warning-action">
                                                {{ " "+$t("monitor.NotUse")+" " }}</a-button>
                                              </a-popconfirm>
                                            </template>
                                            <template v-if="slotData.isUsed">
                                              <a-button type="link" size="small" icon="play-circle" class="success-action" @click="(clickEvent6) => (StopOrStartVideo(0,slotData.uuid))">
                                                {{ " "+$t("monitor.HadUse")+" " }}</a-button>
                                              </template>
                                              <template v-else>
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
                                            <a-checkbox v-decorator="['GBEnable',{valuePropName:'checked',rules:[{required:false}]}]" @change="(changeEvent) => (onGBEnableChange(changeEvent,'add'))">
                                            </a-checkbox>
                                          </a-form-item>
                                          <a-form-item :label="$t('configComponent.video.GBCode')">
                                            <a-input placeholder="20位国标通道编码" v-decorator="['GBCode',{rules:[{required:false,max:20,message:'国标编码最多20位'}]}]">
                                              <a-button slot="addonAfter" type="link" icon="reload" @click="(clickEvent7) => (genGBCode('add'))">
                                                {{ $t("configComponent.video.GBGen") }}</a-button>
                                              </a-input>
                                            </a-form-item>
                                            <a-form-item :label="$t('configComponent.video.GBCodec')">
                                              <a-select v-decorator="['GBCodec',{initialValue:'h264',rules:[{required:false}]}]" style="width: 100%">
                                                <a-select-option value="h264">
                                                  H264</a-select-option>
                                                  <a-select-option value="h265">
                                                    H265</a-select-option>
                                                  </a-select>
                                                </a-form-item>
                                              </a-form>
                                            </a-modal>
                                            <a-modal :title="$t('configComponent.video.AddVideo')" width="680" :confirm-loading="savingEditVideo" v-model="editVisible" @ok="editVideoAction">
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
                                                  <a-checkbox v-model="IsRecord" v-decorator="['IsRecord',{rules:[{required:false}]}]">
                                                  </a-checkbox>
                                                </a-form-item>
                                                <a-form-item :label="$t('configComponent.video.RecordInter')">
                                                  <a-input v-decorator="['RecordInter',{rules:[{required:false}]}]">
                                                  </a-input>
                                                </a-form-item>
                                                <a-form-item :label="$t('configComponent.video.GBEnable')">
                                                  <a-checkbox v-decorator="['GBEnable',{valuePropName:'checked',rules:[{required:false}]}]" @change="(changeEvent2) => (onGBEnableChange(changeEvent2,'edit'))">
                                                  </a-checkbox>
                                                </a-form-item>
                                                <a-form-item :label="$t('configComponent.video.GBCode')">
                                                  <a-input placeholder="20位国标通道编码" v-decorator="['GBCode',{rules:[{required:false,max:20,message:'国标编码最多20位'}]}]">
                                                    <a-button slot="addonAfter" type="link" icon="reload" @click="(clickEvent8) => (genGBCode('edit'))">
                                                      {{ $t("configComponent.video.GBGen") }}</a-button>
                                                    </a-input>
                                                  </a-form-item>
                                                  <a-form-item :label="$t('configComponent.video.GBCodec')">
                                                    <a-select v-decorator="['GBCodec',{initialValue:'h264',rules:[{required:false}]}]" style="width: 100%">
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
                                                            </a-checkbox-group>
                                                            <div class="edit-model-hint">
                                                              {{ $t("VideoAI.emptySelection") }}</div>
                                                            </div>
                                                          </template>
                                                          <template v-else>
                                                            <a-empty :description="$t('VideoAI.noModels')">
                                                            </a-empty>
                                                          </template>
                                                        </a-form-item>
                                                      </a-form>
                                                    </a-modal>
                                                    <a-modal :title="$t('configComponent.video.AddLocalCamera')" width="640" :confirm-loading="addingLocalCamera" v-model="localCameraVisible" @ok="addLocalCameraAction">
                                                      <div class="local-camera-body">
                                                        <div class="local-camera-toolbar">
                                                          <span class="local-camera-title">
                                                            {{ $t("configComponent.video.LocalCameraDevices") }}</span>
                                                            <a-button size="small" icon="reload" :loading="loadingLocalCameras" @click="loadLocalCameras">
                                                              {{ " "+$t("configComponent.video.LocalCameraRefresh")+" " }}</a-button>
                                                            </div>
                                                            <a-table rowKey="id" size="small" :pagination="false" :columns="localCameraColumns" :data-source="localCameraList" :loading="loadingLocalCameras" :customRow="selectLocalCameraRow" :rowClassName="localCameraRowClassName" class="local-camera-table">
                                                              <template v-for="(vforEvent3, vforEvent4) in localCameraColumns">
                                                                <template>
                                                                  <span :key="vforEvent4">
                                                                    {{ $t(vforEvent3.scopedSlots.title) }}</span>
                                                                  </template>
                                                                </template>
                                                                <template #deviceName="slotScope">
                                                                  <span :title="slotData.name||slotData.id" class="local-camera-path">
                                                                    <template v-if="selectedLocalDevice&&selectedLocalDevice.id===slotData.id">
                                                                      <a-icon type="check-circle" theme="filled" class="local-camera-check">
                                                                      </a-icon>
                                                                    </template>
                                                                    <template v-else>
                                                                    </template>
                                                                    {{ (slotData.name||slotData.id)+" " }}</span>
                                                                  </template>
                                                                  <template #devicePath="slotScope">
                                                                    <span :title="slotData.path||slotData.id" class="local-camera-path">
                                                                      {{ slotData.label||slotData.path||slotData.id }}</span>
                                                                    </template>
                                                                  </a-table>
                                                                  <template v-if="loadingLocalCameras||0!==localCameraList.length">
                                                                  </template>
                                                                  <template v-else>
                                                                    <a-empty :description="$t('configComponent.video.LocalCameraNoDevices')">
                                                                    </a-empty>
                                                                  </template>
                                                                  <a-form :form="localCameraForm" :label-col="{span:7}" :wrapper-col="{span:14}" class="local-camera-form">
                                                                    <a-form-item :label="$t('configComponent.video.TableVideoName')">
                                                                      <a-input v-decorator="['name',{rules:[{required:true,message:$t('configComponent.video.LocalCameraNameRequired')}]}]" @change="onLocalCameraNameChange">
                                                                      </a-input>
                                                                    </a-form-item>
                                                                    <a-form-item :label="$t('configComponent.video.LocalCameraResolution')">
                                                                      <a-select v-decorator="['resolution',{initialValue:'640x480'}]">
                                                                      </a-select>
                                                                    </a-form-item>
                                                                    <a-form-item :label="$t('configComponent.video.LocalCameraFPS')">
                                                                      <a-select v-decorator="['fps',{initialValue:25}]">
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
                                                                              <a-form-item :label="$t('configComponent.video.LocalCameraKbps')">
                                                                                <a-input-number min="0" max="10000" step="100" v-decorator="['kbps',{initialValue:0}]">
                                                                                </a-input-number>
                                                                              </a-form-item>
                                                                              <a-form-item :label="$t('configComponent.video.IsRecord')">
                                                                                <a-checkbox v-decorator="['IsRecord',{valuePropName:'checked',initialValue:false}]" @change="(changeEvent3) => (localRecordEnabled=changeEvent3.target.checked)">
                                                                                </a-checkbox>
                                                                              </a-form-item>
                                                                              <template v-if="localRecordEnabled">
                                                                                <a-form-item :label="$t('configComponent.video.RecordInter')">
                                                                                  <a-input-number min="10" max="3600" v-decorator="['RecordInter',{initialValue:60}]">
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

<script>import * as regeneratorRuntime from "@/utils/runtime/regeneratorRuntime.js";
import * as asyncToGenerator from "@/utils/runtime/asyncToGenerator.js";
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import * as videoApi from "@/api/services/videoApi.js";
import * as vuexHelpers from "@/constants/modules/vuexHelpers.js";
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
<style src="@/styles/chunks/chunk-4647540c.css"></style>
<style src="@/styles/chunks/chunk-4b676efd.css"></style>

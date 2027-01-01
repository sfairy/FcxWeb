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
            <template #headerCell="{ column }"><span>{{ column.title || $t(column.slotName) }}</span></template>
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
                                      <template :key="item" v-for="item in slotData.AnalysisModels">
                                        <a-tag color="cyan" >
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
                                          <template #icon><AppIcon style="color: red" name="question-circle-o" >
                                          </AppIcon></template>
                                          <a-button class="warning-action" type="link" size="small" icon="pause">
                                            {{ $t('configComponent.video.StopRecord') }}</a-button>
                                          </a-popconfirm>
                                        </template>
                                        <template v-else>
                                          <a-button class="success-action" type="link" size="small" icon="video-camera" @click="setVideoRecord(slotData,1)">
                                            {{ $t('configComponent.video.StartRecord') }}</a-button>
                                          </template>
                                          <a-popconfirm :title="$t('configComponent.video.DelVideoConfirm')" :ok-text="$t('component.systemImageModel.delImageYes')" :cancel-text="$t('component.systemImageModel.delImageNo')" @confirm="delVideo(slotData.uuid)">
                                            <template #icon><AppIcon style="color: red" name="question-circle-o" >
                                            </AppIcon></template>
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
                                        <a-modal :title="$t('configComponent.video.AddVideo')" v-model:open="addVisible" @ok="AddVideoAction">
                                          <a-form ref="__form_ref_AddForm" :model="AddForm.model"  :label-col="{span:7}" :wrapper-col="{span:12}">
                                            <a-form-item :name="'name'" :rules="[{required:true}]" :label="$t('configComponent.video.TableVideoName')">
                                              <a-input v-model:value="AddForm.model['name']" >
                                              </a-input>
                                            </a-form-item>
                                            <a-form-item :name="'ip'" :rules="[{required:true}]" :label="$t('configComponent.video.TableVideoIP')">
                                              <a-input v-model:value="AddForm.model['ip']" >
                                              </a-input>
                                            </a-form-item>
                                            <a-form-item :name="'port'" :rules="[{required:true}]" :label="$t('configComponent.video.TableVideoPort')">
                                              <a-input v-model:value="AddForm.model['port']" >
                                              </a-input>
                                            </a-form-item>
                                            <a-form-item :name="'RtspUrl'" :rules="[{required:true}]" :label="$t('configComponent.video.RtspUrl')">
                                              <a-input v-model:value="AddForm.model['RtspUrl']" >
                                              </a-input>
                                            </a-form-item>
                                            <a-form-item :name="'user'" :rules="[{required:false}]" :label="$t('configComponent.video.TableVideoUser')">
                                              <a-input v-model:value="AddForm.model['user']" >
                                              </a-input>
                                            </a-form-item>
                                            <a-form-item :name="'password'" :rules="[{required:false}]" :label="$t('configComponent.video.TableVideoPassword')">
                                              <a-input v-model:value="AddForm.model['password']" type="password" >
                                              </a-input>
                                            </a-form-item>
                                            <a-form-item :name="'IsRecord'" :rules="[{required:false}]" :label="$t('configComponent.video.IsRecord')">
                                              <a-checkbox v-model:checked="AddForm.model['IsRecord']" >
                                              </a-checkbox>
                                            </a-form-item>
                                            <a-form-item :name="'RecordInter'" :rules="[{required:false}]" :label="$t('configComponent.video.RecordInter')">
                                              <a-input v-model:value="AddForm.model['RecordInter']" >
                                              </a-input>
                                            </a-form-item>
                                            <a-form-item :name="'GBEnable'" :rules="[{required:false}]" :label="$t('configComponent.video.GBEnable')">
                                              <a-checkbox v-model:checked="AddForm.model['GBEnable']"  @change="(event) => { return onGBEnableChange(event,'add'); }">
                                              </a-checkbox>
                                            </a-form-item>
                                            <a-form-item :name="'GBCode'" :rules="[{required:false,max:20,message:'国标编码最多20位'}]" :label="$t('configComponent.video.GBCode')">
                                              <a-input v-model:value="AddForm.model['GBCode']" placeholder="20位国标通道编码" >
                                                <template #addonAfter><a-button type="link" icon="reload"  @click="genGBCode('add')">
                                                  {{ $t('configComponent.video.GBGen') }}</a-button></template>
                                                </a-input>
                                              </a-form-item>
                                              <a-form-item :name="'GBCodec'" :rules="[{required:false}]" :label="$t('configComponent.video.GBCodec')">
                                                <a-select v-model:value="AddForm.model['GBCodec']" style="width: 100%" >
                                                  <a-select-option value="h264">
                                                    H264</a-select-option>
                                                    <a-select-option value="h265">
                                                      H265</a-select-option>
                                                    </a-select>
                                                  </a-form-item>
                                                </a-form>
                                              </a-modal>
                                              <a-modal :title="$t('configComponent.video.AddVideo')" :width="680" :confirm-loading="savingEditVideo" v-model:open="editVisible" @ok="editVideoAction">
                                                <a-form ref="__form_ref_EditForm" :model="EditForm.model"  :label-col="{span:7}" :wrapper-col="{span:12}">
                                                  <a-form-item :name="'name'" :rules="[{required:true}]" :label="$t('configComponent.video.TableVideoName')">
                                                    <a-input v-model:value="EditForm.model['name']" >
                                                    </a-input>
                                                  </a-form-item>
                                                  <a-form-item :name="'ip'" :rules="[{validator:validateEditIp}]" :label="$t('configComponent.video.TableVideoIP')">
                                                    <a-input v-model:value="EditForm.model['ip']" >
                                                    </a-input>
                                                  </a-form-item>
                                                  <a-form-item :name="'port'" :rules="[{validator:validateEditPort}]" :label="$t('configComponent.video.TableVideoPort')">
                                                    <a-input v-model:value="EditForm.model['port']" >
                                                    </a-input>
                                                  </a-form-item>
                                                  <a-form-item :name="'RtspUrl'" :rules="[{required:true}]" :label="$t('configComponent.video.RtspUrl')">
                                                    <a-input v-model:value="EditForm.model['RtspUrl']" >
                                                    </a-input>
                                                  </a-form-item>
                                                  <a-form-item :name="'user'" :rules="[{required:false}]" :label="$t('configComponent.video.TableVideoUser')">
                                                    <a-input v-model:value="EditForm.model['user']" >
                                                    </a-input>
                                                  </a-form-item>
                                                  <a-form-item :name="'password'" :rules="[{required:false}]" :label="$t('configComponent.video.TableVideoPassword')">
                                                    <a-input v-model:value="EditForm.model['password']" type="password" >
                                                    </a-input>
                                                  </a-form-item>
                                                  <a-form-item :name="'IsRecord'" :rules="[{required:false}]" :label="$t('configComponent.video.IsRecord')">
                                                    <a-checkbox v-model:checked="EditForm.model['IsRecord']"  >
                                                    </a-checkbox>
                                                  </a-form-item>
                                                  <a-form-item :name="'RecordInter'" :rules="[{required:false}]" :label="$t('configComponent.video.RecordInter')">
                                                    <a-input v-model:value="EditForm.model['RecordInter']" >
                                                    </a-input>
                                                  </a-form-item>
                                                  <a-form-item :name="'GBEnable'" :rules="[{required:false}]" :label="$t('configComponent.video.GBEnable')">
                                                    <a-checkbox v-model:checked="EditForm.model['GBEnable']"  @change="(event) => { return onGBEnableChange(event,'edit'); }">
                                                    </a-checkbox>
                                                  </a-form-item>
                                                  <a-form-item :name="'GBCode'" :rules="[{required:false,max:20,message:'国标编码最多20位'}]" :label="$t('configComponent.video.GBCode')">
                                                    <a-input v-model:value="EditForm.model['GBCode']" placeholder="20位国标通道编码" >
                                                      <template #addonAfter><a-button type="link" icon="reload"  @click="genGBCode('edit')">
                                                        {{ $t('configComponent.video.GBGen') }}</a-button></template>
                                                      </a-input>
                                                    </a-form-item>
                                                    <a-form-item :name="'GBCodec'" :rules="[{required:false}]" :label="$t('configComponent.video.GBCodec')">
                                                      <a-select v-model:value="EditForm.model['GBCodec']" style="width: 100%" >
                                                        <a-select-option value="h264">
                                                          H264</a-select-option>
                                                          <a-select-option value="h265">
                                                            H265</a-select-option>
                                                          </a-select>
                                                        </a-form-item>
                                                        <a-form-item :label="$t('VideoAI.channelModels')">
                                                          <template v-if="analysisModelList.length">
                                                            <div class="edit-model-selection">
                                                              <a-checkbox-group :disabled="loadingAnalysisModels" v-model:value="editAnalysisModels">
                                                                <template :key="item.name" v-for="item in analysisModelList">
                                                                  <a-checkbox :value="item.name" :disabled="!item.enabled&amp;&amp;!editAnalysisModels.includes(item.name)" >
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
                                                          <a-modal :title="$t('configComponent.video.AddLocalCamera')" :width="640" :confirm-loading="addingLocalCamera" v-model:open="localCameraVisible" @ok="addLocalCameraAction">
                                                            <div class="local-camera-body">
                                                              <div class="local-camera-toolbar">
                                                                <span class="local-camera-title">
                                                                  {{ $t('configComponent.video.LocalCameraDevices') }}</span>
                                                                  <a-button size="small" icon="reload" :loading="loadingLocalCameras" @click="loadLocalCameras">
                                                                    {{ $t('configComponent.video.LocalCameraRefresh') }}</a-button>
                                                                  </div>
                                                                  <a-table class="local-camera-table" rowKey="id" size="small" :pagination="false" :columns="localCameraColumns" :data-source="localCameraList" :loading="loadingLocalCameras" :customRow="selectLocalCameraRow" :rowClassName="localCameraRowClassName">
                                                                    <template #headerCell="{ column }"><span>{{ column.title || $t(column.scopedSlots?.title || column.slotName) }}</span></template>
                                                                      <template #deviceName="slotScope, slotData">
                                                                        <span class="local-camera-path" :title="slotData.name||slotData.id">
                                                                          <template v-if="selectedLocalDevice&amp;&amp;selectedLocalDevice.id===slotData.id">
                                                                            <AppIcon class="local-camera-check" name="check-circle" theme="filled">
                                                                            </AppIcon>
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
                                                                        <a-form ref="__form_ref_localCameraForm" :model="localCameraForm.model" class="local-camera-form"  :label-col="{span:7}" :wrapper-col="{span:14}">
                                                                          <a-form-item :name="'name'" :rules="[{required:true,message:$t('configComponent.video.LocalCameraNameRequired')}]" :label="$t('configComponent.video.TableVideoName')">
                                                                            <a-input v-model:value="localCameraForm.model['name']"  @change="onLocalCameraNameChange">
                                                                            </a-input>
                                                                          </a-form-item>
                                                                          <a-form-item :name="'resolution'" :label="$t('configComponent.video.LocalCameraResolution')">
                                                                            <a-select v-model:value="localCameraForm.model['resolution']" >
                                                                              <template :key="item" v-for="item in localResolutionOptions">
                                                                                <a-select-option :value="item" >
                                                                                  {{ item }}</a-select-option>
                                                                                </template>
                                                                              </a-select>
                                                                            </a-form-item>
                                                                            <a-form-item :name="'fps'" :label="$t('configComponent.video.LocalCameraFPS')">
                                                                              <a-select v-model:value="localCameraForm.model['fps']" >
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
                                                                                      <a-form-item :name="'kbps'" :label="$t('configComponent.video.LocalCameraKbps')">
                                                                                        <a-input-number v-model:value="localCameraForm.model['kbps']" :min="0" :max="10000" :step="100" >
                                                                                        </a-input-number>
                                                                                      </a-form-item>
                                                                                      <a-form-item :name="'IsRecord'" :label="$t('configComponent.video.IsRecord')">
                                                                                        <a-checkbox v-model:checked="localCameraForm.model['IsRecord']"  @change="(event) => { return localRecordEnabled=event.target.checked; }">
                                                                                        </a-checkbox>
                                                                                      </a-form-item>
                                                                                      <template v-if="localRecordEnabled">
                                                                                        <a-form-item :name="'RecordInter'" :label="$t('configComponent.video.RecordInter')">
                                                                                          <a-input-number v-model:value="localCameraForm.model['RecordInter']" :min="10" :max="3600" >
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

<script setup lang="ts">
import { ref as __ref, computed as __computed, watch as __watch, provide as __provide, onMounted as __onMounted, onActivated as __onActivated, onBeforeUnmount as __onBeforeUnmount, onUnmounted as __onUnmounted, onUpdated as __onUpdated, onDeactivated as __onDeactivated, nextTick as __nextTick } from "vue";
import { useRoute as __useRoute, useRouter as __useRouter, onBeforeRouteLeave as __onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createVuexCompatible as __createVuexCompatible } from "@/stores/vuex-compat";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { eventBus as __eventBus } from "@/utils/event-bus";
import { createLegacyForm as __createLegacyForm } from "@/composables/useForm";
import { getAsyncRuntime } from "@/utils/common/async-state";
import { runAsync } from "@/utils/common/async-runner";
import { mergeRecords } from "@/utils/common/collection";
import * as videoApi from "@/api/services/VideoApi";
import * as webrtcStreamUtils from "@/utils/modules/WebrtcStreamUtils";
import * as systemApi from "@/api/services/SystemApi";
import type { DynamicValue } from "@/types/dynamic";
import { setProperty as __setProperty, deleteProperty as __deleteProperty } from "@/utils/common/collection";
defineOptions({ name: "VideoManager" });
const __emitDecl = defineEmits(["onSelectVideo"]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createVuexCompatible();
const __form_ref_AddForm = __ref(null);
const __form_ref_EditForm = __ref(null);
const __form_ref_localCameraForm = __ref(null);
const AddForm = __createLegacyForm({ formRef: __form_ref_AddForm }) as unknown as Record<string, DynamicValue>;
const EditForm = __createLegacyForm({ formRef: __form_ref_EditForm }) as unknown as Record<string, DynamicValue>;
const localCameraForm = __createLegacyForm({ formRef: __form_ref_localCameraForm }) as unknown as Record<string, DynamicValue>;
const editVisible = __ref(undefined);
const radioValue = __ref(undefined);
const visible = __ref(undefined);
const addVisible = __ref(undefined);
const messageShowLoad = __ref(undefined);
const videoList = __ref(undefined);
const analysisModelList = __ref(undefined);
const loadingAnalysisModels = __ref(undefined);
const savingEditVideo = __ref(undefined);
const editAnalysisModels = __ref(undefined);
const editUuid = __ref(undefined);
const IsRecord = __ref(undefined);
const localCameraVisible = __ref(undefined);
const loadingLocalCameras = __ref(undefined);
const addingLocalCamera = __ref(undefined);
const localCameraList = __ref(undefined);
const selectedLocalDevice = __ref(undefined);
const localCameraNameEdited = __ref(undefined);
const localRecordEnabled = __ref(undefined);
const localResolutionOptions = __ref(undefined);
const localCameraColumns = __ref(undefined);
const columns = __ref(undefined);
const pagination = __ref(undefined);
const videoServer = __computed(() => __vuex.state["setting"]["videoServer"]);
const enabledAnalysisModels = __computed(function () {
  return __vm.analysisModelList.filter(function (entryItem?: DynamicValue) {
    return entryItem.enabled;
  });
});
function validateEditIp(fieldValueSecondary, itemValue, currentValue) {
  (__vm.EditForm.getFieldValue("RtspUrl") || "").indexOf("localcam://") !== 0 ? null != itemValue && "" !== String(itemValue).trim() ? currentValue() : currentValue(new Error(__vm.$t("configComponent.video.TableVideoIP") + " is required")) : currentValue();
}
function validateEditPort(fieldValue, entryValue, dataValue) {
  (__vm.EditForm.getFieldValue("RtspUrl") || "").indexOf("localcam://") !== 0 ? null != entryValue && "" !== String(entryValue).trim() ? dataValue() : dataValue(new Error(__vm.$t("configComponent.video.TableVideoPort") + " is required")) : dataValue();
}
function onGBEnableChange(optionValue, inputValue) {
  if (optionValue) {
    var selectedValue = "edit" === inputValue ? __vm.EditForm : __vm.AddForm;
    selectedValue && selectedValue.getFieldValue && selectedValue.getFieldValue("GBCode") || __vm.genGBCode(inputValue);
  }
}
function genGBCode(resultValue) {
  var componentInstanceSecondary = __vm;
  systemApi.getGb28181Data().then(function (response?: DynamicValue) {
    if (response.data.code == 0 && response.data.result) {
      var selectedValueSecondary = response.data.result.codePrefix || "";
      if (selectedValueSecondary.length == 13) {
        var resultRecord: DynamicValue = {};
        componentInstanceSecondary.videoList.forEach(function (entryItemSecondary?: DynamicValue) {
          entryItemSecondary.GBCode && (resultRecord[entryItemSecondary.GBCode] = true);
        });
        for (var textValue = "", numericValue = 0; numericValue < 50; numericValue++) {
          var padStartValue = String(Math.floor(10000000 * Math.random())).padStart(7, "0");
          if (!resultRecord[textValue = selectedValueSecondary + padStartValue]) break;
        }
        ("edit" === resultValue ? componentInstanceSecondary.EditForm : componentInstanceSecondary.AddForm).setFieldsValue({
          GBCode: textValue
        });
      } else __message.error(componentInstanceSecondary.$t("configComponent.video.GBPrefixInvalid"), 3);
    } else __message.error(componentInstanceSecondary.$t("configComponent.video.GBGenFail"), 3);
  }).catch(function (cellValue?: DynamicValue) {
    __message.error(componentInstanceSecondary.$t("loginPage.serverError"), 3);
  });
}
function loadAnalysisModels() {
  var componentInstanceTertiary = __vm;
  return runAsync(getAsyncRuntime().mark(function resolveValue() {
    var localValue: DynamicValue;
    return getAsyncRuntime().wrap(function (prevValue?: DynamicValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return componentInstanceTertiary.loadingAnalysisModels = true, prevValue.prev = 1, prevValue.next = 4, videoApi.videoAnalysisModelList();
        case 4:
          if ((localValue = prevValue.sent).data && localValue.data.code === 0) {
            prevValue.next = 8;
            break;
          }
          return __message.error(localValue.data && localValue.data.msg ? localValue.data.msg : componentInstanceTertiary.$t("VideoAI.operationFailed")), prevValue.abrupt("return");
        case 8:
          componentInstanceTertiary.analysisModelList = localValue.data.list || [];
          componentInstanceTertiary.applyDefaultChannelModels();
          prevValue.next = 15;
          break;
        case 12:
          prevValue.prev = 12;
          prevValue.t0 = prevValue.catch(1);
          __message.error(componentInstanceTertiary.$t("VideoAI.operationFailed"));
        case 15:
          return prevValue.prev = 15, componentInstanceTertiary.loadingAnalysisModels = false, prevValue.finish(15);
        case 18:
        case "end":
          return prevValue.stop();
      }
    }, resolveValue, null, [[1, 12, 15, 18]]);
  }))();
}
function applyDefaultChannelModels() {
  var componentInstanceQuaternary = __vm,
    derivedList = __vm.enabledAnalysisModels.map(function (entryItemTertiary?: DynamicValue) {
      return entryItemTertiary.name;
    });
  __vm.videoList.forEach(function (entryItemQuaternary?: DynamicValue) {
    entryItemQuaternary.AnalysisModelsConfigured || __setProperty(entryItemQuaternary, "AnalysisModels", derivedList.slice());
  });
}
function updateChannelModelSelection(rowValue, sliceValue) {
  __setProperty(rowValue, "AnalysisModels", sliceValue.slice());
}
function saveChannelModels(payloadValue, fieldValueTertiary, _extraArg3, _extraArg4, _extraArg5, _extraArg6, _extraArg7, _extraArg8) {
  var currentValueSecondary = arguments,
    componentInstanceQuinary = __vm;
  return runAsync(getAsyncRuntime().mark(function resolveValueSecondary() {
    var currentValueTertiary: DynamicValue, currentValueQuaternary: DynamicValue, currentValueQuinary: DynamicValue, currentValueSenary: DynamicValue, currentValueSeptenary: DynamicValue;
    return getAsyncRuntime().wrap(function (iteratorState?: DynamicValue) {
      for (;;) switch (iteratorState.prev = iteratorState.next) {
        case 0:
          return currentValueTertiary = !(currentValueSecondary.length > 2 && void 0 !== currentValueSecondary[2]) || currentValueSecondary[2], currentValueQuaternary = new Set(componentInstanceQuinary.enabledAnalysisModels.map(function (entryItemQuinary?: DynamicValue) {
            return entryItemQuinary.name;
          })), currentValueQuinary = (fieldValueTertiary || []).filter(function (entryItemSenary?: DynamicValue) {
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
          return (currentValueSeptenary = componentInstanceQuinary.videoList.find(function (entryItemSeptenary?: DynamicValue) {
            return entryItemSeptenary.uuid === payloadValue;
          })) && (__setProperty(currentValueSeptenary, "AnalysisModels", currentValueQuinary.slice()), __setProperty(currentValueSeptenary, "SavedAnalysisModels", currentValueQuinary.slice()), __setProperty(currentValueSeptenary, "AnalysisModelsConfigured", true)), currentValueTertiary && __message.success(componentInstanceQuinary.$t("VideoAI.saveSuccess")), iteratorState.abrupt("return", true);
        case 14:
          __message.error(currentValueSenary.data && currentValueSenary.data.msg ? currentValueSenary.data.msg : componentInstanceQuinary.$t("VideoAI.operationFailed"));
        case 15:
          iteratorState.next = 20;
          break;
        case 17:
          iteratorState.prev = 17;
          iteratorState.t0 = iteratorState.catch(3);
          __message.error(componentInstanceQuinary.$t("VideoAI.operationFailed"));
        case 20:
          return iteratorState.abrupt("return", false);
        case 21:
        case "end":
          return iteratorState.stop();
      }
    }, resolveValueSecondary, null, [[3, 17]]);
  }))();
}
function goToEdit(requestConfig) {
  __vm.editUuid = requestConfig.uuid;
  var componentInstanceSenary = __vm;
  __vm.editVisible = true;
  __vm.loadAnalysisModels();
  __vm.IsRecord = requestConfig.IsRecord;
  __vm.editAnalysisModels = (requestConfig.AnalysisModels || []).slice();
  __message.loading(__vm.$t("monitor.loading"), 0.5);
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
}
function editVideoAction(_extraArg1, _extraArg2, _extraArg3, _extraArg4, _extraArg5, _extraArg6, _extraArg7, _extraArg8) {
  var componentInstanceSeptenary = __vm,
    componentInstanceOctonary = __vm;
  __vm.EditForm.validateFields(function (fieldValueQuaternary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    if (!fieldValueQuaternary) {
      if (componentInstanceSeptenary.EditForm.getFieldValue("GBEnable") && !componentInstanceSeptenary.EditForm.getFieldValue("GBCode")) return void __message.warning(componentInstanceOctonary.$t("configComponent.video.GBCodeRequired"), 3);
      componentInstanceOctonary.savingEditVideo = true;
      var uuidRecord: Record<string, DynamicValue> = {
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
      videoApi.editVideo(uuidRecord).then(function (_extraArg1?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
        var resolvedValue = runAsync(getAsyncRuntime().mark(function resolveValueTertiary(responseSecondary?: DynamicValue) {
          return getAsyncRuntime().wrap(function (iteratorStateSecondary?: DynamicValue) {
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
                __message.success(componentInstanceOctonary.$t("alarm.trigger.EditSuccess"));
                componentInstanceOctonary.editVisible = false;
                iteratorStateSecondary.next = 13;
                break;
              case 12:
                __message.error(componentInstanceOctonary.$t("VideoManager.EditFailed"));
              case 13:
              case "end":
                return iteratorStateSecondary.stop();
            }
          }, resolveValueTertiary);
        }));
        return function (fieldValueQuinary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
          return resolvedValue.apply(__vm, arguments as DynamicValue);
        };
      }()).catch(function () {
        __message.error(componentInstanceOctonary.$t("VideoManager.EditFailed"));
      }).finally(function () {
        componentInstanceOctonary.savingEditVideo = false;
      });
    }
  });
}
function AddVideoAction() {
  var componentInstanceNonary = __vm,
    componentInstanceDenary = __vm;
  __vm.AddForm.validateFields(function (fieldValueSenary?: DynamicValue) {
    if (!fieldValueSenary) {
      if (componentInstanceNonary.AddForm.getFieldValue("GBEnable") && !componentInstanceNonary.AddForm.getFieldValue("GBCode")) return void __message.warning(componentInstanceNonary.$t("configComponent.video.GBCodeRequired"), 3);
      var entityRecord: Record<string, DynamicValue> = {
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
      videoApi.addVideo(entityRecord).then(function (responseTertiary?: DynamicValue) {
        responseTertiary.data.code == 0 ? (componentInstanceDenary.getSystemVideoList(), componentInstanceDenary.addVisible = false) : __message.success(componentInstanceDenary.$t("alarm.trigger.AddFailed"));
      });
    }
  });
}
function getSystemVideoList() {
  var componentInstanceAuxiliary = __vm;
  componentInstanceAuxiliary.messageShowLoad = true;
  componentInstanceAuxiliary.videoList = [];
  videoApi.getVideoList().then(function (responseQuaternary?: DynamicValue) {
    if (null != responseQuaternary.data.list) {
      for (var resultRecordSecondary: DynamicValue = {}, numericValueSecondary = 0; numericValueSecondary < responseQuaternary.data.list.length; numericValueSecondary++) {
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
        resultRecordSecondary.AnalysisModels = resultRecordSecondary.AnalysisModelsConfigured ? resultRecordSecondary.SavedAnalysisModels.slice() : componentInstanceAuxiliary.enabledAnalysisModels.map(function (entryItemOctonary?: DynamicValue) {
          return entryItemOctonary.name;
        });
        componentInstanceAuxiliary.videoList.push(resultRecordSecondary);
        resultRecordSecondary = {};
      }
      componentInstanceAuxiliary.applyDefaultChannelModels();
    }
    componentInstanceAuxiliary.messageShowLoad = false;
  }).catch(function (fieldValueSeptenary?: DynamicValue) {
    componentInstanceAuxiliary.messageShowLoad = false;
  });
}
function showModal() {
  __vm.visible = true;
}
function selectVideo(fieldValueOctonary, fieldValueNonary, fieldValueDenary) {
  var textValueSecondary = "";
  textValueSecondary = fieldValueOctonary == 1 ? webrtcStreamUtils.buildWebrtcStreamUrl(__vm.videoServer, fieldValueNonary) : fieldValueNonary;
  __vm.$emit("onSelectVideo", {
    type: fieldValueOctonary,
    key: fieldValueNonary,
    url: textValueSecondary,
    name: fieldValueDenary
  });
  __vm.visible = false;
}
function delVideo(fieldValueAuxiliary) {
  var componentInstanceAlternate = __vm,
    uuidRecordSecondary: Record<string, DynamicValue> = {
      uuid: fieldValueAuxiliary
    };
  videoApi.delVideo(uuidRecordSecondary).then(function (responseQuinary?: DynamicValue) {
    responseQuinary.data.code == 0 ? (componentInstanceAlternate.getSystemVideoList(), __message.success(componentInstanceAlternate.$t("component.systemImageModel.delImageSuccess"))) : __message.error(componentInstanceAlternate.$t("component.systemImageModel.delImageFailed"));
  });
}
function StopOrStartVideo(fieldValueAlternate, fieldValueBackup) {
  var componentInstanceBackup = __vm,
    uuidRecordTertiary: Record<string, DynamicValue> = {
      uuid: fieldValueBackup,
      data: {
        IsUsed: fieldValueAlternate
      }
    };
  videoApi.setVideoStopOrStart(uuidRecordTertiary).then(function (responseSenary?: DynamicValue) {
    responseSenary.data.code == 0 ? (componentInstanceBackup.getSystemVideoList(), __message.success(componentInstanceBackup.$t("monitor.OptResultSuccess"))) : __message.success(componentInstanceBackup.$t("monitor.OptResultFailed"));
  });
}
function handleCancel() {
  __vm.visible = false;
}
function openLocalCameraModal() {
  __vm.localCameraVisible = true;
  __vm.localCameraForm.resetFields();
  __vm.selectedLocalDevice = null;
  __vm.localCameraNameEdited = false;
  __vm.localRecordEnabled = false;
  __vm.loadLocalCameras();
}
function loadLocalCameras() {
  var componentInstanceCached = __vm;
  return runAsync(getAsyncRuntime().mark(function resolveValueQuaternary() {
    var currentValueOctonary: DynamicValue;
    return getAsyncRuntime().wrap(function (iteratorStateTertiary?: DynamicValue) {
      for (;;) switch (iteratorStateTertiary.prev = iteratorStateTertiary.next) {
        case 0:
          return componentInstanceCached.loadingLocalCameras = true, iteratorStateTertiary.prev = 1, iteratorStateTertiary.next = 4, videoApi.getLocalCameras();
        case 4:
          (currentValueOctonary = iteratorStateTertiary.sent).data && currentValueOctonary.data.code === 0 ? (componentInstanceCached.localCameraList = currentValueOctonary.data.list || [], !componentInstanceCached.selectedLocalDevice && componentInstanceCached.localCameraList.length && componentInstanceCached.selectLocalDevice(componentInstanceCached.localCameraList[0])) : __message.error(currentValueOctonary.data && currentValueOctonary.data.msg ? currentValueOctonary.data.msg : componentInstanceCached.$t("VideoAI.operationFailed"));
          iteratorStateTertiary.next = 11;
          break;
        case 8:
          iteratorStateTertiary.prev = 8;
          iteratorStateTertiary.t0 = iteratorStateTertiary.catch(1);
          __message.error(componentInstanceCached.$t("VideoAI.operationFailed"));
        case 11:
          return iteratorStateTertiary.prev = 11, componentInstanceCached.loadingLocalCameras = false, iteratorStateTertiary.finish(11);
        case 14:
        case "end":
          return iteratorStateTertiary.stop();
      }
    }, resolveValueQuaternary, null, [[1, 8, 11, 14]]);
  }))();
}
function selectLocalDevice(recordItemSecondary) {
  __vm.selectedLocalDevice = recordItemSecondary;
  recordItemSecondary && !__vm.localCameraNameEdited && __vm.localCameraForm.setFieldsValue({
    name: recordItemSecondary.name || recordItemSecondary.id
  });
}
function onLocalCameraNameChange() {
  __vm.localCameraNameEdited = true;
}
function selectLocalCameraRow(fieldValueCached) {
  var componentInstanceCandidate = __vm;
  return {
    on: {
      click: function () {
        return componentInstanceCandidate.selectLocalDevice(fieldValueCached);
      }
    }
  };
}
function localCameraRowClassName(recordData) {
  return __vm.selectedLocalDevice && __vm.selectedLocalDevice.id === recordData.id ? "local-camera-row-selected" : "";
}
function addLocalCameraAction() {
  var componentInstanceCaptured = __vm;
  __vm.selectedLocalDevice ? __vm.localCameraForm.validateFields(function (fieldValueCandidate?: DynamicValue, recordItem?: DynamicValue) {
    if (!fieldValueCandidate) {
      var derivedListSecondary = (recordItem.resolution || "640x480").split("x"),
        nameRecord: Record<string, DynamicValue> = {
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
      videoApi.addLocalCamera(nameRecord).then(function (responseSeptenary?: DynamicValue) {
        responseSeptenary.data && responseSeptenary.data.code === 0 ? (componentInstanceCaptured.localCameraVisible = false, componentInstanceCaptured.getSystemVideoList(), __message.success(componentInstanceCaptured.$t("configComponent.video.LocalCameraAddSuccess"))) : __message.error(responseSeptenary.data && responseSeptenary.data.msg ? responseSeptenary.data.msg : componentInstanceCaptured.$t("alarm.trigger.AddFailed"));
      }).catch(function () {
        __message.error(componentInstanceCaptured.$t("alarm.trigger.AddFailed"));
      }).finally(function () {
        componentInstanceCaptured.addingLocalCamera = false;
      });
    }
  }) : __message.warning(__vm.$t("configComponent.video.LocalCameraSelectDevice"));
}
function setVideoRecord(recordInfo, fieldValueCaptured) {
  var componentInstanceCombined = __vm;
  videoApi.setVideoRecord({
    uuid: recordInfo.uuid,
    IsRecord: fieldValueCaptured,
    RecordInter: Number(recordInfo.RecordInter) || 60
  }).then(function (responseOctonary?: DynamicValue) {
    responseOctonary.data && responseOctonary.data.code === 0 ? (componentInstanceCombined.getSystemVideoList(), __message.success(componentInstanceCombined.$t("monitor.OptResultSuccess"))) : __message.error(componentInstanceCombined.$t("monitor.OptResultFailed"));
  }).catch(function () {
    __message.error(componentInstanceCombined.$t("monitor.OptResultFailed"));
  });
}
const __state: Record<string, DynamicValue> = {
  get editVisible() {return editVisible.value;},
  set editVisible(v: DynamicValue) {editVisible.value = v;},
  get radioValue() {return radioValue.value;},
  set radioValue(v: DynamicValue) {radioValue.value = v;},
  get visible() {return visible.value;},
  set visible(v: DynamicValue) {visible.value = v;},
  get addVisible() {return addVisible.value;},
  set addVisible(v: DynamicValue) {addVisible.value = v;},
  get messageShowLoad() {return messageShowLoad.value;},
  set messageShowLoad(v: DynamicValue) {messageShowLoad.value = v;},
  get videoList() {return videoList.value;},
  set videoList(v: DynamicValue) {videoList.value = v;},
  get analysisModelList() {return analysisModelList.value;},
  set analysisModelList(v: DynamicValue) {analysisModelList.value = v;},
  get loadingAnalysisModels() {return loadingAnalysisModels.value;},
  set loadingAnalysisModels(v: DynamicValue) {loadingAnalysisModels.value = v;},
  get savingEditVideo() {return savingEditVideo.value;},
  set savingEditVideo(v: DynamicValue) {savingEditVideo.value = v;},
  get editAnalysisModels() {return editAnalysisModels.value;},
  set editAnalysisModels(v: DynamicValue) {editAnalysisModels.value = v;},
  get editUuid() {return editUuid.value;},
  set editUuid(v: DynamicValue) {editUuid.value = v;},
  get IsRecord() {return IsRecord.value;},
  set IsRecord(v: DynamicValue) {IsRecord.value = v;},
  get localCameraVisible() {return localCameraVisible.value;},
  set localCameraVisible(v: DynamicValue) {localCameraVisible.value = v;},
  get loadingLocalCameras() {return loadingLocalCameras.value;},
  set loadingLocalCameras(v: DynamicValue) {loadingLocalCameras.value = v;},
  get addingLocalCamera() {return addingLocalCamera.value;},
  set addingLocalCamera(v: DynamicValue) {addingLocalCamera.value = v;},
  get localCameraList() {return localCameraList.value;},
  set localCameraList(v: DynamicValue) {localCameraList.value = v;},
  get selectedLocalDevice() {return selectedLocalDevice.value;},
  set selectedLocalDevice(v: DynamicValue) {selectedLocalDevice.value = v;},
  get localCameraNameEdited() {return localCameraNameEdited.value;},
  set localCameraNameEdited(v: DynamicValue) {localCameraNameEdited.value = v;},
  get localRecordEnabled() {return localRecordEnabled.value;},
  set localRecordEnabled(v: DynamicValue) {localRecordEnabled.value = v;},
  get localResolutionOptions() {return localResolutionOptions.value;},
  set localResolutionOptions(v: DynamicValue) {localResolutionOptions.value = v;},
  get localCameraColumns() {return localCameraColumns.value;},
  set localCameraColumns(v: DynamicValue) {localCameraColumns.value = v;},
  get columns() {return columns.value;},
  set columns(v: DynamicValue) {columns.value = v;},
  get pagination() {return pagination.value;},
  set pagination(v: DynamicValue) {pagination.value = v;},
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
const __refsList: Record<string, DynamicValue> = {};
const __refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = __refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && __refsList[key]) {__refsList[key].value = value;return true;}return false;} });
const __i18nProxy: DynamicValue = { get locale() {return __locale.value;}, set locale(v: DynamicValue) {__locale.value = v;}, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
const __vm: DynamicValue = new Proxy(__state, {
  get(target, key) {
    if (typeof key !== "string") return undefined;
    if (key in target) return target[key];
    if (key === "$route") return __route;
    if (key === "$router") return __router;
    if (key === "$store") return __vuex.store;
    if (key === "$refs") return __refs;
    if (key === "$t") return __t;
    if (key === "$te") return __te;
    if (key === "$tc") return __t;
    if (key === "$i18n") return __i18nProxy;
    if (key === "$EventBus") return __eventBus;
    if (key === "$emit") return __emitDecl;
    if (key === "$form") return { createForm: () => __createLegacyForm() };
    return undefined;
  },
  set(target, key, value) {
    if (typeof key === "string") {
      const desc = Object.getOwnPropertyDescriptor(target, key);
      if (desc && desc.set) {(target as DynamicValue)[key] = value;return true;}
      if (!(key in target)) {target[key] = value;return true;}
    }
    return true;
  }
});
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
  __vm.getSystemVideoList();
  __vm.loadAnalysisModels();
  __vm._justMounted = true;
});
__onActivated(function () {
  var componentInstance = __vm;
  __vm._justMounted ? __vm._justMounted = false : __vm.loadAnalysisModels().then(function () {
    return componentInstance.getSystemVideoList();
  });
});
(() => {

})();
defineExpose(__vm);</script>
<style src="@/styles/views/video/VideoList.css"></style>

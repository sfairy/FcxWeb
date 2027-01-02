<template>

<a-card class="video-manager-card view-video-list">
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
              <template #bodyCell="{ column, record, index, text }">
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;Name&quot;) || column.key === &quot;Name&quot; || column.dataIndex === &quot;Name&quot; || column.slotName === &quot;Name&quot;">
                <span>
                  <span>
                    {{ record.Name }}</span>
                    <template v-if="record.isLocalCamera">
                      <a-tag class="u-margin-left-4px" color="blue">
                        {{ $t('configComponent.video.LocalCameraTag') }}</a-tag>
                      </template>
                    </span>
                            </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;Status&quot;) || column.key === &quot;Status&quot; || column.dataIndex === &quot;Status&quot; || column.slotName === &quot;Status&quot;">
                    <span>
                      <template v-if="1==text">
                        <a-tag color="green">
                          {{ $t('configComponent.video.VideoOnline') }}</a-tag>
                        </template>
                        <template v-else>
                          <a-tag color="red">
                            {{ $t('configComponent.video.VideoOffline') }}</a-tag>
                          </template>
                        </span>
                                </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;GBCode&quot;) || column.key === &quot;GBCode&quot; || column.dataIndex === &quot;GBCode&quot; || column.slotName === &quot;GBCode&quot;">
                        <span>
                          <template v-if="record.GBCode">
                            <span>
                              {{ record.GBCode }}</span>
                              <template v-if="1===record.GBEnable">
                                <a-tag class="u-margin-left-4px" color="blue">
                                  {{ record.GBCodec||'h264' }}</a-tag>
                                </template>
                              </template>
                              <template v-else>
                                <span class="u-color-999">
                                  -</span>
                                </template>
                              </span>
                                      </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;Models&quot;) || column.key === &quot;Models&quot; || column.dataIndex === &quot;Models&quot; || column.slotName === &quot;Models&quot;">
                              <div class="channel-model-cell">
                                <template v-if="record.AnalysisModels&amp;&amp;record.AnalysisModels.length">
                                  <div class="model-display">
                                    <div class="model-display-list">
                                      <template :key="item" v-for="item in record.AnalysisModels">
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
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;Opt&quot;) || column.key === &quot;Opt&quot; || column.dataIndex === &quot;Opt&quot; || column.slotName === &quot;Opt&quot;">
                                  <div class="video-actions">
                                    <a-button type="link" size="small" icon="edit" @click="goToEdit(record)">
                                      {{ $t('monitor.nodeEdit') }}</a-button>
                                      <template v-if="record.IsRecord">
                                        <a-popconfirm :title="$t('configComponent.video.StopRecordConfirm')" :ok-text="$t('component.systemImageModel.delImageYes')" :cancel-text="$t('component.systemImageModel.delImageNo')" @confirm="setVideoRecord(record,2)">
                                          <template #icon><AppIcon class="u-color-red" name="question-circle-o" >
                                          </AppIcon></template>
                                          <a-button class="warning-action" type="link" size="small" icon="pause">
                                            {{ $t('configComponent.video.StopRecord') }}</a-button>
                                          </a-popconfirm>
                                        </template>
                                        <template v-else>
                                          <a-button class="success-action" type="link" size="small" icon="video-camera" @click="setVideoRecord(record,1)">
                                            {{ $t('configComponent.video.StartRecord') }}</a-button>
                                          </template>
                                          <a-popconfirm :title="$t('configComponent.video.DelVideoConfirm')" :ok-text="$t('component.systemImageModel.delImageYes')" :cancel-text="$t('component.systemImageModel.delImageNo')" @confirm="delVideo(record.uuid)">
                                            <template #icon><AppIcon class="u-color-red" name="question-circle-o" >
                                            </AppIcon></template>
                                            <a-button class="danger-action" type="link" size="small" icon="delete">
                                              {{ $t('configComponent.video.DelVideo') }}</a-button>
                                            </a-popconfirm>
                                            <template v-if="!(record.isUsed)">
                                              <a-popconfirm :title="$t('monitor.NotUseTips')" :ok-text="$t('component.systemImageModel.delImageYes')" :cancel-text="$t('component.systemImageModel.delImageNo')" @confirm="StopOrStartVideo(1,record.uuid)">
                                                <a-button class="warning-action" type="link" size="small" icon="stop">
                                                  {{ $t('monitor.NotUse') }}</a-button>
                                                </a-popconfirm>
                                              </template>
                                              <template v-if="record.isUsed">
                                                <a-button class="success-action" type="link" size="small" icon="play-circle" @click="StopOrStartVideo(0,record.uuid)">
                                                  {{ $t('monitor.HadUse') }}</a-button>
                                                </template>
                                              </div>
                                                      </template>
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
                                                <a-select class="u-width-100pct" v-model:value="AddForm.model['GBCodec']" >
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
                                                      <a-select class="u-width-100pct" v-model:value="EditForm.model['GBCodec']" >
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
                                                                      <template #bodyCell="{ column, record, index, text }">
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;deviceName&quot;) || column.key === &quot;deviceName&quot; || column.dataIndex === &quot;deviceName&quot; || column.slotName === &quot;deviceName&quot;">
                                                                        <span class="local-camera-path" :title="record.name||record.id">
                                                                          <template v-if="selectedLocalDevice&amp;&amp;selectedLocalDevice.id===record.id">
                                                                            <AppIcon class="local-camera-check" name="check-circle" theme="filled">
                                                                            </AppIcon>
                                                                          </template>
                                                                          {{ record.name||record.id }}</span>
                                                                                  </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;devicePath&quot;) || column.key === &quot;devicePath&quot; || column.dataIndex === &quot;devicePath&quot; || column.slotName === &quot;devicePath&quot;">
                                                                          <span class="local-camera-path" :title="record.path||record.id">
                                                                            {{ record.label||record.path||record.id }}</span>
                                                                                    </template>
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
import { useVideoVideoListLogic } from "@/features/video/list/VideoListLogic";
import { ref, computed, watch, provide, onMounted, onActivated, onBeforeUnmount, onUnmounted, onUpdated, onDeactivated, nextTick } from "vue";
import { useRoute, useRouter, onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat } from "@/composables/usePiniaCompat";
import { message, confirm, notification } from "@/utils/feedback";
import { eventBus } from "@/utils/event-bus";
import { createLegacyForm } from "@/composables/useForm";
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
import { mergeRecords } from "@/utils/common/collection";
import * as videoApi from "@/api/services/VideoApi";
import * as webrtcStreamUtils from "@/utils/modules/WebrtcStreamUtils";
import * as systemApi from "@/api/services/SystemApi";
import type { DynamicValue } from "@/types/dynamic";
import { setProperty as __setProperty, deleteProperty as __deleteProperty } from "@/utils/common/collection";
defineOptions({ name: "VideoManager" });
const __emitDecl = defineEmits(["onSelectVideo"]);
const {__getPath, __route, __router, __t, __te, __locale, __vuex, __form_ref_AddForm, __form_ref_EditForm, __form_ref_localCameraForm, AddForm, EditForm, localCameraForm, editVisible, radioValue, visible, addVisible, messageShowLoad, videoList, analysisModelList, loadingAnalysisModels, savingEditVideo, editAnalysisModels, editUuid, IsRecord, localCameraVisible, loadingLocalCameras, addingLocalCamera, localCameraList, selectedLocalDevice, localCameraNameEdited, localRecordEnabled, localResolutionOptions, localCameraColumns, columns, pagination, videoServer, enabledAnalysisModels, validateEditIp, validateEditPort, onGBEnableChange, genGBCode, loadAnalysisModels, applyDefaultChannelModels, updateChannelModelSelection, saveChannelModels, goToEdit, editVideoAction, AddVideoAction, getSystemVideoList, showModal, selectVideo, delVideo, StopOrStartVideo, handleCancel, openLocalCameraModal, loadLocalCameras, selectLocalDevice, onLocalCameraNameChange, selectLocalCameraRow, localCameraRowClassName, addLocalCameraAction, setVideoRecord, refsList, refs, __i18nProxy, state} = useVideoVideoListLogic(__emitDecl);
defineExpose(state);
</script>
<style src="@/styles/views/video/VideoList.css"></style>

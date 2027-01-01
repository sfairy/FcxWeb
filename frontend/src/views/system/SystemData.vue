<template>

<a-card>
  <a-space class="operator">
    <a-button type="primary" icon="plus" @click="(event) => { addVisible=true; }">
      {{ $t('dataModel.newModel') }}</a-button>
      <a-button type="default" icon="sync" :loading="refIconLoading" @click="refresh()">
        {{ $t('dataModel.refModel') }}</a-button>
      </a-space>
      <a-spin style="padding: 1px" :spinning="messageShowLoad" tip="Loading...">
        <a-table rowKey="Name" :pagination="pagination" :columns="columns" :data-source="dataSource">
          <template #headerCell="{ column }"><span>{{ column.title || $t(column.slotName) }}</span></template>
            <template #serial="slotScope, slotData, slotPosition">
              {{ slotPosition+1 }}</template>
              <template #filterDropdown="{ setSelectedKeys, selectedKeys, confirm, clearFilters, column }">
                <div style="padding: 8px">
                  <a-input style="width: 188px; margin-bottom: 8px; display: block" :placeholder="'Search '.concat(column.dataIndex)" :value="selectedKeys[0]" v-ant-ref="function(value){return searchInput=value;}" @change="(event) => { return setSelectedKeys(event.target.value?[event.target.value]:[]); }" @pressEnter="handleSearch(selectedKeys,confirm,column.dataIndex)">
                  </a-input>
                  <a-button style="width: 90px; margin-right: 8px" type="primary" icon="search" size="small" @click="handleSearch(selectedKeys,confirm,column.dataIndex)">
                    {{ $t('readData.Search') }}</a-button>
                    <a-button style="width: 90px" size="small" @click="handleReset(clearFilters)">
                      {{ $t('readData.Reset') }}</a-button>
                    </div>
                  </template>
                  <template #filterIcon="slotScope">
                    <AppIcon :style="{color:slotScope?'#108ee9':void 0}" name="search">
                    </AppIcon>
                  </template>
                  <template #Name="slotScope, slotData, slotPosition, slotMeta">
                    <template v-if="searchText&amp;&amp;searchedColumn===slotMeta.dataIndex">
                      <span>
                        <template v-for="(item, index) in slotScope.toString().split(new RegExp('(?<='.concat(searchText,')|(?=').concat(searchText,')'),'i'))">
                          <template v-if="item.toLowerCase()===searchText.toLowerCase()">
                            <mark class="highlight" :key="index">
                              {{ $t(item) }}</mark>
                            </template>
                            <template v-else>
                              {{ $t(item) }}</template>
                            </template>
                          </span>
                        </template>
                        <template v-else>
                          {{ $t(slotScope) }}</template>
                        </template>
                        <template #DataType="slotScope">
                          <div>
                            <template v-for="(item, index) in DataTypeList">
                              <template v-if="item.value===slotScope">
                                <span class="highlight" :key="index">
                                  {{ item.name }}</span>
                                </template>
                              </template>
                            </div>
                          </template>
                          <template #DataDeviceType="slotScope">
                            <div>
                              <template v-for="(item, index) in supportDeviceList">
                                <template v-if="item.type==slotScope">
                                  <span class="highlight" :key="index">
                                    {{ $t(item.name) }}</span>
                                  </template>
                                </template>
                              </div>
                            </template>
                            <template #action="slotScope, slotData">
                              <div>
                                <a style="color: #13C2C2" @click="GoToEdit(slotData)">
                                  <AppIcon name="edit">
                                  </AppIcon>
                                  {{ $t('dataModel.modelDetail') }}</a>
                                  |
                                  <a-popconfirm :title="$t('dataModel.deleteConfirm')" @confirm="deleteRecord(slotData.key)">
                                    <template #icon><AppIcon style="color: red" name="question-circle-o" >
                                    </AppIcon></template>
                                    <AppIcon name="delete" theme="twoTone" two-tone-color="#eb2f96">
                                    </AppIcon>
                                    <a style="color: #eb2f96">
                                      {{ $t('dataModel.delete') }}</a>
                                    </a-popconfirm>
                                  </div>
                                </template>
                              </a-table>
                            </a-spin>
                            <a-modal :title="$t('configComponent.video.AddVideo')" v-model:open="addVisible" @ok="onSubmit">
                              <a-form ref="__form_ref_form" :model="form.model"  :label-col="{span:7}" :wrapper-col="{span:15}">
                                <a-alert style="margin-bottom: 24px" type="error" :closable="true" :message="error" showIcon="" v-show="error">
                                </a-alert>
                                <a-form-item :name="'name'" :rules="[{required:true,message:$t('dataModel.static.DataName'),whitespace:true}]" :label="$t('dataModel.static.DataName')">
                                  <a-input v-model:value="form.model['name']" autocomplete="autocomplete" >
                                  </a-input>
                                </a-form-item>
                                <a-form-item :name="'DataType'" :rules="[{required:true,message:$t('dataModel.static.DataType'),whitespace:true}]" :label="$t('dataModel.static.DataType')">
                                  <a-select v-model:value="form.model['DataType']" autocomplete="autocomplete" >
                                    <template :key="item.value" v-for="item in DataTypeList">
                                      <a-select-option :value="item.value.toString()" >
                                        {{ $t(item.name) }}</a-select-option>
                                      </template>
                                    </a-select>
                                  </a-form-item>
                                  <a-form-item :name="'DataDeviceType'" :rules="[{required:true,message:$t('dataModel.static.DataDeviceType'),whitespace:true}]">
                                    <template #label><span >
                                      {{ $t('dataModel.static.DataDeviceType') }}
                                      <a-tooltip :title="$t('dataModel.static.DataDevicePublicTips')">
                                        <AppIcon name="question-circle-o">
                                        </AppIcon>
                                      </a-tooltip>
                                    </span></template>
                                    <a-select v-model:value="form.model['DataDeviceType']" autocomplete="autocomplete" >
                                      <template :key="index" v-for="(item, index) in supportDeviceList">
                                        <a-select-option :value="item.type.toString()" >
                                          {{ $t(item.name) }}</a-select-option>
                                        </template>
                                      </a-select>
                                    </a-form-item>
                                    <a-form-item :name="'DataDefaultValue'" :rules="[{required:true,message:$t('dataModel.static.DataDefaultValue'),whitespace:true,initialValue:162}]" :label="$t('dataModel.static.DataDefaultValue')">
                                      <a-input v-model:value="form.model['DataDefaultValue']" autocomplete="autocomplete" >
                                      </a-input>
                                    </a-form-item>
                                    <a-form-item :name="'dataAlarm'" :rules="[{required:true,message:$t('dataModel.editData.dataAlarm')}]" :label="$t('dataModel.editData.dataAlarm')">
                                      <a-tooltip placement="top">
                                        <template #title>
                                          <span>
                                            {{ $t('dataModel.editData.dataAlarmTips') }}</span>
                                          </template>
                                          <a-select v-model:value="form.model['dataAlarm']" autocomplete="autocomplete"  @change="alarmCharge">
                                            <a-select-option value="1">
                                              {{ $t('dataModel.editData.dataAlarmYes') }}</a-select-option>
                                              <a-select-option value="0">
                                                {{ $t('dataModel.editData.dataAlarmNo') }}</a-select-option>
                                              </a-select>
                                            </a-tooltip>
                                          </a-form-item>
                                          <template v-if="1==alarmStatus">
                                            <div>
                                              <a-form-item :name="'AlarmLevel'" :rules="[{required:true,message:$t('dataModel.AlarmLevel')}]" :label="$t('dataModel.AlarmLevel')">
                                                <a-select v-model:value="form.model['AlarmLevel']" autocomplete="autocomplete" >
                                                  <a-select-option value="0">
                                                    {{ $t('dataModel.alarm.Tips') }}</a-select-option>
                                                    <a-select-option value="1">
                                                      {{ $t('dataModel.alarm.Minor') }}</a-select-option>
                                                      <a-select-option value="2">
                                                        {{ $t('dataModel.alarm.Importance') }}</a-select-option>
                                                        <a-select-option value="3">
                                                          {{ $t('dataModel.alarm.Urgency') }}</a-select-option>
                                                          <a-select-option value="4">
                                                            {{ $t('dataModel.alarm.Deadly') }}</a-select-option>
                                                          </a-select>
                                                        </a-form-item>
                                                        <a-form-item :name="'AlarmMessage'" :rules="[{required:true,message:$t('dataModel.editData.AlarmMessage')}]" :label="$t('dataModel.editData.AlarmMessage')">
                                                          <a-input v-model:value="form.model['AlarmMessage']" autocomplete="autocomplete" >
                                                          </a-input>
                                                        </a-form-item>
                                                        <a-form-item :name="'AlarmClearMessage'" :rules="[{required:false,message:$t('dataModel.editData.AlarmClearMessage')}]" :label="$t('dataModel.editData.AlarmClearMessage')">
                                                          <a-input v-model:value="form.model['AlarmClearMessage']" autocomplete="autocomplete" >
                                                          </a-input>
                                                        </a-form-item>
                                                      </div>
                                                    </template>
                                                    <template v-if="0==alarmStatus">
                                                      <div>
                                                        <a-form-item :name="'dataRecord'" :rules="[{required:true,message:$t('dataModel.editData.dataRecord')}]" :label="$t('dataModel.editData.dataRecord')">
                                                          <a-select v-model:value="form.model['dataRecord']" autocomplete="autocomplete"  @change="recordCharge">
                                                            <a-select-option value="1" selectd="">
                                                              {{ $t('dataModel.editData.dataAlarmYes') }}</a-select-option>
                                                              <a-select-option value="0">
                                                                {{ $t('dataModel.editData.dataAlarmNo') }}</a-select-option>
                                                              </a-select>
                                                            </a-form-item>
                                                            <template v-if="recordStatus">
                                                              <div>
                                                                <a-form-item :name="'dataRecordType'" :rules="[{required:true,message:$t('dataModel.dataRecordType')}]" :label="$t('dataModel.dataRecordType')">
                                                                  <a-select v-model:value="form.model['dataRecordType']" autocomplete="autocomplete"  @change="chargeDataRecordType">
                                                                    <a-select-option value="1">
                                                                      {{ $t('dataModel.dataRecordTimely') }}</a-select-option>
                                                                      <a-select-option value="0">
                                                                        {{ $t('dataModel.dataRecordCharge') }}</a-select-option>
                                                                        <a-select-option value="2">
                                                                          {{ $t('dataModel.dataRecordNow') }}</a-select-option>
                                                                          <a-select-option value="3">
                                                                            {{ $t('dataModel.dataRecordChangeRate') }}</a-select-option>
                                                                          </a-select>
                                                                        </a-form-item>
                                                                      </div>
                                                                    </template>
                                                                    <template v-if="!(!recordStatus||0!=DataRecordType&amp;&amp;3!=DataRecordType)">
                                                                      <div>
                                                                        <a-form-item :name="'dataRecordChargeValue'" :rules="[{required:true,message:$t('dataModel.dataRecordChargeValue')}]" :label="0==DataRecordType?$t('dataModel.dataRecordChargeValue'):$t('dataModel.dataRecordChangeRateValue')">
                                                                          <a-input v-model:value="form.model['dataRecordChargeValue']" style="width: 100%" :min="1" autocomplete="autocomplete" >
                                                                          </a-input>
                                                                        </a-form-item>
                                                                      </div>
                                                                    </template>
                                                                    <template v-if="recordStatus&amp;&amp;1==DataRecordType">
                                                                      <div>
                                                                        <a-form-item :name="'dataRecordTime'" :rules="[{required:true,message:$t('dataModel.editData.dataRecordTime')}]" :label="$t('dataModel.editData.dataRecordTime')">
                                                                          <a-input-number v-model:value="form.model['dataRecordTime']" style="width: 100%" :min="1" autocomplete="autocomplete" >
                                                                          </a-input-number>
                                                                        </a-form-item>
                                                                      </div>
                                                                    </template>
                                                                  </div>
                                                                </template>
                                                                <a-form-item :name="'DataUnit'" :rules="[{required:false,message:$t('dataModel.static.DataUnit'),whitespace:true}]" :label="$t('dataModel.static.DataUnit')">
                                                                  <a-input v-model:value="form.model['DataUnit']" autocomplete="autocomplete" >
                                                                  </a-input>
                                                                </a-form-item>
                                                                <a-form-item :name="'DataAddCount'" :rules="[{required:true,message:$t('dataModel.DataAddCount'),whitespace:true}]" :label="$t('dataModel.DataAddCount')">
                                                                  <a-input v-model:value="form.model['DataAddCount']" autocomplete="autocomplete" >
                                                                  </a-input>
                                                                </a-form-item>
                                                                <a-form-item :name="'description'" :rules="[{required:true,message:$t('dataModel.static.DataDec')}]" :label="$t('dataModel.static.DataDec')">
                                                                  <Mtextarea v-model="form.model['description']" rows="2" :showWordLimit="true" :maxLength="100" :autoSize="false"  >
                                                                  </Mtextarea>
                                                                </a-form-item>
                                                              </a-form>
                                                            </a-modal>
                                                            <a-modal :title="$t('dataModel.static.EditTitle')" v-model:open="editVisible" @ok="onEditSubmit">
                                                              <a-form ref="__form_ref_editForm" :model="editForm.model"  :label-col="{span:7}" :wrapper-col="{span:15}">
                                                                <a-alert style="margin-bottom: 24px" type="error" :closable="true" :message="error" showIcon="" v-show="error">
                                                                </a-alert>
                                                                <a-form-item :name="'name'" :rules="[{required:true,message:$t('dataModel.static.DataName'),whitespace:true}]" :label="$t('dataModel.static.DataName')">
                                                                  <a-input v-model:value="editForm.model['name']" autocomplete="autocomplete" >
                                                                  </a-input>
                                                                </a-form-item>
                                                                <a-form-item :name="'DataType'" :rules="[{required:true,message:$t('dataModel.static.DataType'),whitespace:true}]" :label="$t('dataModel.static.DataType')">
                                                                  <a-select v-model:value="editForm.model['DataType']" autocomplete="autocomplete" >
                                                                    <template :key="item.value" v-for="item in DataTypeList">
                                                                      <a-select-option :value="item.value.toString()" >
                                                                        {{ $t(item.name) }}</a-select-option>
                                                                      </template>
                                                                    </a-select>
                                                                  </a-form-item>
                                                                  <a-form-item :name="'DataDeviceType'" :rules="[{required:true,message:$t('dataModel.static.DataDeviceType'),whitespace:true}]">
                                                                    <template #label><span >
                                                                      {{ $t('dataModel.static.DataDeviceType') }}
                                                                      <a-tooltip :title="$t('dataModel.static.DataDevicePublicTips')">
                                                                        <AppIcon name="question-circle-o">
                                                                        </AppIcon>
                                                                      </a-tooltip>
                                                                    </span></template>
                                                                    <a-select v-model:value="editForm.model['DataDeviceType']" autocomplete="autocomplete" disabled="" >
                                                                      <template :key="index" v-for="(item, index) in supportDeviceList">
                                                                        <a-select-option :value="item.type.toString()" >
                                                                          {{ $t(item.name) }}</a-select-option>
                                                                        </template>
                                                                      </a-select>
                                                                    </a-form-item>
                                                                    <a-form-item :name="'DataDefaultValue'" :rules="[{required:true,message:$t('dataModel.static.DataDefaultValue'),whitespace:true,initialValue:162}]" :label="$t('dataModel.static.DataDefaultValue')">
                                                                      <a-input v-model:value="editForm.model['DataDefaultValue']" autocomplete="autocomplete" >
                                                                      </a-input>
                                                                    </a-form-item>
                                                                    <a-form-item :name="'dataAlarm'" :rules="[{required:true,message:$t('dataModel.editData.dataAlarm')}]" :label="$t('dataModel.editData.dataAlarm')">
                                                                      <a-tooltip placement="top">
                                                                        <template #title>
                                                                          <span>
                                                                            {{ $t('dataModel.editData.dataAlarmTips') }}</span>
                                                                          </template>
                                                                          <a-select v-model:value="editForm.model['dataAlarm']" autocomplete="autocomplete"  @change="alarmCharge">
                                                                            <a-select-option value="1">
                                                                              {{ $t('dataModel.editData.dataAlarmYes') }}</a-select-option>
                                                                              <a-select-option value="0">
                                                                                {{ $t('dataModel.editData.dataAlarmNo') }}</a-select-option>
                                                                              </a-select>
                                                                            </a-tooltip>
                                                                          </a-form-item>
                                                                          <template v-if="1==alarmStatus">
                                                                            <div>
                                                                              <a-form-item :name="'AlarmLevel'" :rules="[{required:true,message:$t('dataModel.AlarmLevel')}]" :label="$t('dataModel.AlarmLevel')">
                                                                                <a-select v-model:value="editForm.model['AlarmLevel']" autocomplete="autocomplete" >
                                                                                  <a-select-option value="0">
                                                                                    {{ $t('dataModel.alarm.Tips') }}</a-select-option>
                                                                                    <a-select-option value="1">
                                                                                      {{ $t('dataModel.alarm.Minor') }}</a-select-option>
                                                                                      <a-select-option value="2">
                                                                                        {{ $t('dataModel.alarm.Importance') }}</a-select-option>
                                                                                        <a-select-option value="3">
                                                                                          {{ $t('dataModel.alarm.Urgency') }}</a-select-option>
                                                                                          <a-select-option value="4">
                                                                                            {{ $t('dataModel.alarm.Deadly') }}</a-select-option>
                                                                                          </a-select>
                                                                                        </a-form-item>
                                                                                        <a-form-item :name="'AlarmMessage'" :rules="[{required:true,message:$t('dataModel.editData.AlarmMessage')}]" :label="$t('dataModel.editData.AlarmMessage')">
                                                                                          <a-input v-model:value="editForm.model['AlarmMessage']" autocomplete="autocomplete" >
                                                                                          </a-input>
                                                                                        </a-form-item>
                                                                                        <a-form-item :name="'AlarmClearMessage'" :rules="[{required:false,message:$t('dataModel.editData.AlarmClearMessage')}]" :label="$t('dataModel.editData.AlarmClearMessage')">
                                                                                          <a-input v-model:value="editForm.model['AlarmClearMessage']" autocomplete="autocomplete" >
                                                                                          </a-input>
                                                                                        </a-form-item>
                                                                                      </div>
                                                                                    </template>
                                                                                    <template v-if="0==alarmStatus">
                                                                                      <div>
                                                                                        <a-form-item :name="'dataRecord'" :rules="[{required:true,message:$t('dataModel.editData.dataRecord')}]" :label="$t('dataModel.editData.dataRecord')">
                                                                                          <a-select v-model:value="editForm.model['dataRecord']" autocomplete="autocomplete"  @change="recordCharge">
                                                                                            <a-select-option value="1" selectd="">
                                                                                              {{ $t('dataModel.editData.dataAlarmYes') }}</a-select-option>
                                                                                              <a-select-option value="0">
                                                                                                {{ $t('dataModel.editData.dataAlarmNo') }}</a-select-option>
                                                                                              </a-select>
                                                                                            </a-form-item>
                                                                                            <template v-if="recordStatus">
                                                                                              <div>
                                                                                                <a-form-item :name="'dataRecordType'" :rules="[{required:true,message:$t('dataModel.dataRecordType')}]" :label="$t('dataModel.dataRecordType')">
                                                                                                  <a-select v-model:value="editForm.model['dataRecordType']" autocomplete="autocomplete"  @change="chargeDataRecordType">
                                                                                                    <a-select-option value="1">
                                                                                                      {{ $t('dataModel.dataRecordTimely') }}</a-select-option>
                                                                                                      <a-select-option value="0">
                                                                                                        {{ $t('dataModel.dataRecordCharge') }}</a-select-option>
                                                                                                        <a-select-option value="2">
                                                                                                          {{ $t('dataModel.dataRecordNow') }}</a-select-option>
                                                                                                          <a-select-option value="3">
                                                                                                            {{ $t('dataModel.dataRecordChangeRate') }}</a-select-option>
                                                                                                          </a-select>
                                                                                                        </a-form-item>
                                                                                                      </div>
                                                                                                    </template>
                                                                                                    <template v-if="!(!recordStatus||0!=DataRecordType&amp;&amp;3!=DataRecordType)">
                                                                                                      <div>
                                                                                                        <a-form-item :name="'dataRecordChargeValue'" :rules="[{required:true,message:$t('dataModel.dataRecordChargeValue')}]" :label="0==DataRecordType?$t('dataModel.dataRecordChargeValue'):$t('dataModel.dataRecordChangeRateValue')">
                                                                                                          <a-input v-model:value="editForm.model['dataRecordChargeValue']" style="width: 100%" :min="1" autocomplete="autocomplete" >
                                                                                                          </a-input>
                                                                                                        </a-form-item>
                                                                                                      </div>
                                                                                                    </template>
                                                                                                    <template v-if="recordStatus&amp;&amp;1==DataRecordType">
                                                                                                      <div>
                                                                                                        <a-form-item :name="'dataRecordTime'" :rules="[{required:true,message:$t('dataModel.editData.dataRecordTime')}]" :label="$t('dataModel.editData.dataRecordTime')">
                                                                                                          <a-input-number v-model:value="editForm.model['dataRecordTime']" style="width: 100%" :min="1" autocomplete="autocomplete" >
                                                                                                          </a-input-number>
                                                                                                        </a-form-item>
                                                                                                      </div>
                                                                                                    </template>
                                                                                                  </div>
                                                                                                </template>
                                                                                                <a-form-item :name="'DataUnit'" :rules="[{required:false,message:$t('dataModel.static.DataUnit'),whitespace:true}]" :label="$t('dataModel.static.DataUnit')">
                                                                                                  <a-input v-model:value="editForm.model['DataUnit']" autocomplete="autocomplete" >
                                                                                                  </a-input>
                                                                                                </a-form-item>
                                                                                                <a-form-item :name="'description'" :rules="[{required:true,message:$t('dataModel.static.DataDec')}]" :label="$t('dataModel.static.DataDec')">
                                                                                                  <Mtextarea v-model="editForm.model['description']" rows="4" :showWordLimit="true" :maxLength="100" :autoSize="false"  >
                                                                                                  </Mtextarea>
                                                                                                </a-form-item>
                                                                                              </a-form>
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
import * as staticDataApi from "@/api/services/StaticDataApi";
import * as monitorApi from "@/api/services/MonitorApi";
import TextareaWithCountComponent from "@/components/common/TextareaWithCount.vue";
import type { DynamicValue } from "@/types/dynamic";
defineOptions({ name: "StaticModel" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const Mtextarea = TextareaWithCountComponent;
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createVuexCompatible();
const __form_ref_form = __ref(null);
const __form_ref_editForm = __ref(null);
const form = __createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, DynamicValue>;
const editForm = __createLegacyForm({ formRef: __form_ref_editForm }) as unknown as Record<string, DynamicValue>;
const pagination = __ref(undefined);
const searchText = __ref(undefined);
const searchInput = __ref(undefined);
const searchedColumn = __ref(undefined);
const DataRecordType = __ref(undefined);
const alarmStatus = __ref(undefined);
const recordStatus = __ref(undefined);
const messageShowLoad = __ref(undefined);
const advanced = __ref(undefined);
const refIconLoading = __ref(undefined);
const columns = __ref(undefined);
const DataTypeList = __ref(undefined);
const supportDeviceList = __ref(undefined);
const dataSource = __ref(undefined);
const selectedRows = __ref(undefined);
const addVisible = __ref(undefined);
const error = __ref(undefined);
const editUuid = __ref(undefined);
const editVisible = __ref(undefined);
const textAreValue = __ref(undefined);
const fieldValue = __ref(undefined);
function handleSearch(currentValue, fieldValue, entryValue) {
  fieldValue();
  __vm.searchText = currentValue[0];
  __vm.searchedColumn = entryValue;
}
function handleReset(dataValue) {
  dataValue();
  __vm.searchText = "";
}
function recordCharge(optionValue) {
  __vm.recordStatus = parseInt(optionValue);
}
function chargeDataRecordType(inputValue) {
  __vm.DataRecordType = parseInt(inputValue);
}
function alarmCharge(resultValue) {
  __vm.alarmStatus = parseInt(resultValue);
}
function getSupportDevice() {
  var componentInstanceSecondary = __vm;
  monitorApi.supportDevice().then(function (response?: DynamicValue) {
    for (var numericValue = 0; numericValue < response.data.list.length; numericValue++) response.data.list[numericValue].type != 7 && response.data.list[numericValue].type != 6 && componentInstanceSecondary.supportDeviceList.push(response.data.list[numericValue]);
    componentInstanceSecondary.supportDeviceList.push({
      name: "dataModel.static.DataDevicePublic",
      type: "158"
    });
  });
}
function refresh() {
  __vm.refIconLoading = true;
  __vm.getModelList();
}
function getModelList() {
  __vm.dataSource = [];
  var componentInstanceTertiary = __vm;
  __vm.messageShowLoad = true;
  staticDataApi.getStaticDataList({
    DisplayType: 1
  }).then(function (responseSecondary?: DynamicValue) {
    var resultRecord: DynamicValue = {};
    if (componentInstanceTertiary.refIconLoading = false, componentInstanceTertiary.messageShowLoad = false, null != responseSecondary.data.list) {
      for (var numericValueSecondary = 0; numericValueSecondary < responseSecondary.data.list.length; numericValueSecondary++) {
        resultRecord.key = responseSecondary.data.list[numericValueSecondary].uuid;
        resultRecord.no = responseSecondary.data.list[numericValueSecondary].ID;
        resultRecord.Name = responseSecondary.data.list[numericValueSecondary].name;
        resultRecord.DataType = responseSecondary.data.list[numericValueSecondary].DataType;
        resultRecord.DataDeviceType = responseSecondary.data.list[numericValueSecondary].DataDeviceType.toString();
        resultRecord.DataUnit = responseSecondary.data.list[numericValueSecondary].DataUnit;
        resultRecord.DataDefaultValue = responseSecondary.data.list[numericValueSecondary].DataDefaultValue;
        resultRecord.DataDescription = responseSecondary.data.list[numericValueSecondary].DataDescription;
        resultRecord.dataAlarm = responseSecondary.data.list[numericValueSecondary].dataAlarm;
        resultRecord.dataRecord = responseSecondary.data.list[numericValueSecondary].dataRecord;
        resultRecord.RecordType = responseSecondary.data.list[numericValueSecondary].RecordType;
        resultRecord.AlarmLevel = responseSecondary.data.list[numericValueSecondary].AlarmLevel;
        resultRecord.AlarmMessage = responseSecondary.data.list[numericValueSecondary].AlarmMessage;
        resultRecord.AlarmClearMessage = responseSecondary.data.list[numericValueSecondary].AlarmClearMessage;
        resultRecord.recordInterval = responseSecondary.data.list[numericValueSecondary].recordInterval;
        resultRecord.RecordDataCharge = responseSecondary.data.list[numericValueSecondary].RecordDataCharge;
        componentInstanceTertiary.dataSource.push(resultRecord);
        resultRecord = {};
      }
    }
  });
}
function deleteRecord(selectedValue) {
  var uuidRecord: Record<string, DynamicValue> = {
      uuid: selectedValue
    },
    componentInstanceQuaternary = __vm;
  staticDataApi.delStaticData(uuidRecord).then(function (responseTertiary?: DynamicValue) {
    responseTertiary.data.code == 0 ? (componentInstanceQuaternary.dataSource = componentInstanceQuaternary.dataSource.filter(function (entryItem?: DynamicValue) {
      return entryItem.key !== selectedValue;
    }), componentInstanceQuaternary.selectedRows = componentInstanceQuaternary.selectedRows.filter(function (entryItemSecondary?: DynamicValue) {
      return entryItemSecondary.key !== selectedValue;
    })) : __message.error(componentInstanceQuaternary.$t("dataModel.modelBand"));
  });
}
function onSubmit(event) {
  var componentInstanceQuinary = __vm;
  event.preventDefault();
  __vm.form.validateFields(function (cellValue?: DynamicValue) {
    if (!cellValue) {
      componentInstanceQuinary.logging = true;
      var entityRecord: Record<string, DynamicValue> = {
        name: componentInstanceQuinary.form.getFieldValue("name"),
        DataDeviceType: parseInt(componentInstanceQuinary.form.getFieldValue("DataDeviceType")),
        DataType: parseInt(componentInstanceQuinary.form.getFieldValue("DataType")),
        DataDefaultValue: componentInstanceQuinary.form.getFieldValue("DataDefaultValue"),
        DataUnit: componentInstanceQuinary.form.getFieldValue("DataUnit"),
        Count: parseInt(componentInstanceQuinary.form.getFieldValue("DataAddCount")),
        DataDescription: componentInstanceQuinary.form.getFieldValue("description")
      };
      componentInstanceQuinary.alarmStatus == 1 ? (entityRecord.dataAlarm = parseInt(componentInstanceQuinary.form.getFieldValue("dataAlarm")), entityRecord.AlarmLevel = parseInt(componentInstanceQuinary.form.getFieldValue("AlarmLevel")), entityRecord.dataRecord = 0, entityRecord.AlarmMessage = componentInstanceQuinary.form.getFieldValue("AlarmMessage"), entityRecord.AlarmClearMessage = componentInstanceQuinary.form.getFieldValue("AlarmClearMessage")) : componentInstanceQuinary.recordStatus == 1 ? (entityRecord.dataAlarm = 0, entityRecord.DataRecord = parseInt(componentInstanceQuinary.form.getFieldValue("dataRecord")), entityRecord.RecordInterval = componentInstanceQuinary.form.getFieldValue("dataRecordTime") ? parseInt(componentInstanceQuinary.form.getFieldValue("dataRecordTime")) : 0, entityRecord.RecordType = componentInstanceQuinary.form.getFieldValue("dataRecordType") ? parseInt(componentInstanceQuinary.form.getFieldValue("dataRecordType")) : 0, entityRecord.RecordDataCharge = componentInstanceQuinary.form.getFieldValue("dataRecordChargeValue") ? componentInstanceQuinary.form.getFieldValue("dataRecordChargeValue").toString() : "0") : (entityRecord.dataRecord = 0, entityRecord.dataAlarm = 0);
      staticDataApi.addStaticData(entityRecord).then(componentInstanceQuinary.addResponse);
    }
  });
}
function onEditSubmit(eventInfo) {
  var componentInstanceSenary = __vm;
  eventInfo.preventDefault();
  var componentInstanceSeptenary = __vm;
  __vm.editForm.validateFields(function (rowValue?: DynamicValue) {
    if (!rowValue) {
      componentInstanceSenary.logging = true;
      var entityRecordSecondary: Record<string, DynamicValue> = {
        name: componentInstanceSenary.editForm.getFieldValue("name"),
        DataDeviceType: parseInt(componentInstanceSenary.editForm.getFieldValue("DataDeviceType")),
        DataType: parseInt(componentInstanceSenary.editForm.getFieldValue("DataType")),
        DataDefaultValue: componentInstanceSenary.editForm.getFieldValue("DataDefaultValue"),
        DataUnit: componentInstanceSenary.editForm.getFieldValue("DataUnit"),
        DataDescription: componentInstanceSenary.editForm.getFieldValue("description")
      };
      componentInstanceSenary.alarmStatus == 1 ? (entityRecordSecondary.dataAlarm = parseInt(componentInstanceSenary.editForm.getFieldValue("dataAlarm")), entityRecordSecondary.AlarmLevel = parseInt(componentInstanceSenary.editForm.getFieldValue("AlarmLevel")), entityRecordSecondary.dataRecord = 0, entityRecordSecondary.AlarmMessage = componentInstanceSenary.editForm.getFieldValue("AlarmMessage"), entityRecordSecondary.AlarmClearMessage = componentInstanceSenary.editForm.getFieldValue("AlarmClearMessage")) : componentInstanceSenary.recordStatus == 1 ? (entityRecordSecondary.dataAlarm = 0, entityRecordSecondary.dataRecord = parseInt(componentInstanceSenary.editForm.getFieldValue("dataRecord")), entityRecordSecondary.RecordInterval = componentInstanceSenary.editForm.getFieldValue("dataRecordTime") ? parseInt(componentInstanceSenary.editForm.getFieldValue("dataRecordTime")) : 0, entityRecordSecondary.RecordType = componentInstanceSenary.editForm.getFieldValue("dataRecordType") ? parseInt(componentInstanceSenary.editForm.getFieldValue("dataRecordType")) : 0, entityRecordSecondary.RecordDataCharge = componentInstanceSenary.editForm.getFieldValue("dataRecordChargeValue") ? componentInstanceSenary.editForm.getFieldValue("dataRecordChargeValue").toString() : "") : (entityRecordSecondary.dataRecord = 0, entityRecordSecondary.dataAlarm = 0);
      var uuidRecordSecondary: Record<string, DynamicValue> = {
        uuid: componentInstanceSeptenary.editUuid,
        Data: entityRecordSecondary
      };
      staticDataApi.editStaticData(uuidRecordSecondary).then(function (responseQuaternary?: DynamicValue) {
        componentInstanceSeptenary.logging = false;
        responseQuaternary.data.code == 0 ? (__message.success(componentInstanceSeptenary.$t("dataModel.static.EditSuccess"), 2), componentInstanceSeptenary.getModelList(), componentInstanceSeptenary.editVisible = false) : responseQuaternary.data.code == 3001 ? __message.error(componentInstanceSeptenary.$t("dataModel.modelNameRepeat"), 2) : __message.error(componentInstanceSeptenary.$t("dataModel.static.EditFailed"), 2);
      });
    }
  });
}
function addResponse(responseQuinary) {
  __vm.logging = false;
  responseQuinary.data.code == 0 ? (__message.success(__vm.$t("dataModel.modelAddSuccess"), 3), __vm.getModelList(), __vm.addVisible = false) : responseQuinary.data.code == 3001 ? __message.error(__vm.$t("dataModel.modelNameRepeat"), 3) : __message.error(__vm.$t("dataModel.modelAddFailed"), 3);
}
function handleMenuClick(recordItem) {
  "delete" === recordItem.key && __vm.remove();
}
function GoToEdit(recordData) {
  __vm.editVisible = true;
  __vm.editUuid = recordData.key;
  var componentInstanceOctonary = __vm;
  __vm.alarmStatus = recordData.dataAlarm;
  __vm.recordStatus = recordData.dataRecord;
  __vm.DataRecordType = recordData.RecordType ? recordData.RecordType : 0;
  __message.loading(__vm.$t("monitor.loading"), 0.2);
  setTimeout(function () {
    componentInstanceOctonary.textAreValue = recordData.DataDescription;
    componentInstanceOctonary.editForm.setFieldsValue({
      name: recordData.Name,
      DataDeviceType: recordData.DataDeviceType.toString(),
      DataType: recordData.DataType.toString(),
      DataDefaultValue: recordData.DataDefaultValue,
      DataUnit: recordData.DataUnit,
      description: recordData.DataDescription,
      dataAlarm: recordData.dataAlarm.toString(),
      AlarmLevel: recordData.AlarmLevel.toString(),
      AlarmMessage: recordData.AlarmMessage,
      AlarmClearMessage: recordData.AlarmClearMessage,
      dataRecord: recordData.dataRecord.toString(),
      dataRecordTime: recordData.recordInterval
    });
    recordData.dataAlarm == 1 ? componentInstanceOctonary.editForm.setFieldsValue({
      dataAlarm: recordData.dataAlarm.toString(),
      AlarmLevel: recordData.AlarmLevel.toString(),
      dataRecord: recordData.dataRecord.toString(),
      AlarmMessage: recordData.AlarmMessage,
      AlarmClearMessage: recordData.AlarmClearMessage
    }) : recordData.dataRecord == 1 ? componentInstanceOctonary.editForm.setFieldsValue({
      dataAlarm: recordData.dataAlarm.toString(),
      dataRecord: recordData.dataRecord.toString(),
      dataRecordType: recordData.RecordType.toString(),
      dataRecordChargeValue: recordData.RecordDataCharge.toString(),
      dataRecordTime: recordData.recordInterval.toString()
    }) : componentInstanceOctonary.editForm.setFieldsValue({
      dataRecord: recordData.dataRecord.toString(),
      dataAlarm: recordData.dataAlarm.toString()
    });
  }, 500);
}
const __state: Record<string, DynamicValue> = {
  get pagination() {return pagination.value;},
  set pagination(v: DynamicValue) {pagination.value = v;},
  get searchText() {return searchText.value;},
  set searchText(v: DynamicValue) {searchText.value = v;},
  get searchInput() {return searchInput.value;},
  set searchInput(v: DynamicValue) {searchInput.value = v;},
  get searchedColumn() {return searchedColumn.value;},
  set searchedColumn(v: DynamicValue) {searchedColumn.value = v;},
  get DataRecordType() {return DataRecordType.value;},
  set DataRecordType(v: DynamicValue) {DataRecordType.value = v;},
  get alarmStatus() {return alarmStatus.value;},
  set alarmStatus(v: DynamicValue) {alarmStatus.value = v;},
  get recordStatus() {return recordStatus.value;},
  set recordStatus(v: DynamicValue) {recordStatus.value = v;},
  get messageShowLoad() {return messageShowLoad.value;},
  set messageShowLoad(v: DynamicValue) {messageShowLoad.value = v;},
  get advanced() {return advanced.value;},
  set advanced(v: DynamicValue) {advanced.value = v;},
  get refIconLoading() {return refIconLoading.value;},
  set refIconLoading(v: DynamicValue) {refIconLoading.value = v;},
  get columns() {return columns.value;},
  set columns(v: DynamicValue) {columns.value = v;},
  get DataTypeList() {return DataTypeList.value;},
  set DataTypeList(v: DynamicValue) {DataTypeList.value = v;},
  get supportDeviceList() {return supportDeviceList.value;},
  set supportDeviceList(v: DynamicValue) {supportDeviceList.value = v;},
  get dataSource() {return dataSource.value;},
  set dataSource(v: DynamicValue) {dataSource.value = v;},
  get selectedRows() {return selectedRows.value;},
  set selectedRows(v: DynamicValue) {selectedRows.value = v;},
  get addVisible() {return addVisible.value;},
  set addVisible(v: DynamicValue) {addVisible.value = v;},
  get error() {return error.value;},
  set error(v: DynamicValue) {error.value = v;},
  get editUuid() {return editUuid.value;},
  set editUuid(v: DynamicValue) {editUuid.value = v;},
  get editVisible() {return editVisible.value;},
  set editVisible(v: DynamicValue) {editVisible.value = v;},
  get textAreValue() {return textAreValue.value;},
  set textAreValue(v: DynamicValue) {textAreValue.value = v;},
  get fieldValue() {return fieldValue.value;},
  set fieldValue(v: DynamicValue) {fieldValue.value = v;},
  get form() {return form;},
  get editForm() {return editForm;},
  handleSearch: handleSearch,
  handleReset: handleReset,
  recordCharge: recordCharge,
  chargeDataRecordType: chargeDataRecordType,
  alarmCharge: alarmCharge,
  getSupportDevice: getSupportDevice,
  refresh: refresh,
  getModelList: getModelList,
  deleteRecord: deleteRecord,
  onSubmit: onSubmit,
  onEditSubmit: onEditSubmit,
  addResponse: addResponse,
  handleMenuClick: handleMenuClick,
  GoToEdit: GoToEdit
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
pagination.value = {
  pageSize: 15,
  showSizeChanger: true
};
searchText.value = "";
searchInput.value = null;
searchedColumn.value = "";
DataRecordType.value = 0;
alarmStatus.value = 2;
recordStatus.value = 0;
messageShowLoad.value = false;
advanced.value = true;
refIconLoading.value = false;
columns.value = [{
  width: "10%",
  slotName: "dataModel.modelTableIndex",
  scopedSlots: {
    customRender: "serial",
    title: "dataModel.modelTableIndex"
  },
  dataIndex: "no"
}, {
  width: "20%",
  slotName: "dataModel.static.DataName",
  scopedSlots: {
    filterDropdown: "filterDropdown",
    filterIcon: "filterIcon",
    customRender: "Name",
    title: "dataModel.static.DataName"
  },
  dataIndex: "Name",
  onFilter: function (toLowerCaseValue?: DynamicValue, nameValue?: DynamicValue) {
    return nameValue.Name.toString().toLowerCase().includes(toLowerCaseValue.toLowerCase());
  },
  onFilterDropdownVisibleChange: function (itemValue?: DynamicValue) {
    itemValue && setTimeout(function () {
      componentInstance.searchInput.focus();
    }, 0);
  }
}, {
  slotName: "dataModel.static.DataDeviceType",
  width: "10%",
  scopedSlots: {
    customRender: "DataDeviceType",
    title: "dataModel.static.DataDeviceType"
  },
  dataIndex: "DataDeviceType"
}, {
  width: "10%",
  slotName: "dataModel.static.DataType",
  scopedSlots: {
    customRender: "DataType",
    title: "dataModel.static.DataType"
  },
  dataIndex: "DataType"
}, {
  width: "8%",
  slotName: "dataModel.static.DataUnit",
  scopedSlots: {
    customRender: "DataUnit",
    title: "dataModel.static.DataUnit"
  },
  dataIndex: "DataUnit"
}, {
  width: "15%",
  slotName: "dataModel.static.DataDefaultValue",
  scopedSlots: {
    customRender: "DataDefaultValue",
    title: "dataModel.static.DataDefaultValue"
  },
  dataIndex: "DataDefaultValue"
}, {
  width: "15%",
  slotName: "dataModel.modelTableOpt",
  scopedSlots: {
    customRender: "action",
    title: "dataModel.modelTableOpt"
  }
}];
DataTypeList.value = [{
  name: __vm.$t("dataModel.static.DataTypeInt"),
  value: 1
}, {
  name: __vm.$t("dataModel.static.DataTypeString"),
  value: 2
}, {
  name: __vm.$t("dataModel.static.DataTypeDouble"),
  value: 3
}, {
  name: __vm.$t("dataModel.static.DataTypeJson"),
  value: 4
}];
supportDeviceList.value = [];
dataSource.value = [];
selectedRows.value = [];
addVisible.value = false;
error.value = "";
editUuid.value = "";
editVisible.value = false;
textAreValue.value = "";
fieldValue.value = 1;
(form as unknown as {setInitialValues(v: Record<string, unknown>): void;}).setInitialValues({ "DataType": '1', "DataDeviceType": '158', "dataRecordType": '0', "DataAddCount": '1' });
(editForm as unknown as {setInitialValues(v: Record<string, unknown>): void;}).setInitialValues({ "DataType": '1', "DataDeviceType": '158', "dataRecordType": '0' });
__onMounted(function () {
  __vm.getSupportDevice();
  __vm.dataSource = [];
  __vm.getModelList();
});
__onActivated(function () {
  __vm._hasBeenActivated && (__vm.dataSource = [], __vm.getModelList());
  __vm._hasBeenActivated = true;
});
(() => {

})();
defineExpose(__vm);</script>
<style src="@/styles/views/system/SystemData.css"></style>

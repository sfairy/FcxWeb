<template>

<a-card class="view-system-data">
  <a-space class="operator">
    <a-button type="primary" icon="plus" @click="(event) => { addVisible=true; }">
      {{ $t('dataModel.newModel') }}</a-button>
      <a-button type="default" icon="sync" :loading="refIconLoading" @click="refresh()">
        {{ $t('dataModel.refModel') }}</a-button>
      </a-space>
      <a-spin wrapper-class-name="u-padding-1px" :spinning="messageShowLoad" tip="Loading...">
        <a-table rowKey="Name" :pagination="pagination" :columns="columns" :data-source="dataSource">
          <template #headerCell="{ column }"><span>{{ column.title || $t(column.slotName) }}</span></template>
            <template #bodyCell="{ column, record, index, text }">
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;serial&quot;) || column.key === &quot;serial&quot; || column.dataIndex === &quot;serial&quot; || column.slotName === &quot;serial&quot;">
              {{ index+1 }}          </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;Name&quot;) || column.key === &quot;Name&quot; || column.dataIndex === &quot;Name&quot; || column.slotName === &quot;Name&quot;">
                    <template v-if="searchText&amp;&amp;searchedColumn===column.dataIndex">
                      <span>
                        <template v-for="(item, index) in text.toString().split(new RegExp('(?<='.concat(searchText,')|(?=').concat(searchText,')'),'i'))">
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
                          {{ $t(text) }}</template>
                                  </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;DataType&quot;) || column.key === &quot;DataType&quot; || column.dataIndex === &quot;DataType&quot; || column.slotName === &quot;DataType&quot;">
                          <div>
                            <template v-for="(item, index) in DataTypeList">
                              <template v-if="item.value===text">
                                <span class="highlight" :key="index">
                                  {{ item.name }}</span>
                                </template>
                              </template>
                            </div>
                                    </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;DataDeviceType&quot;) || column.key === &quot;DataDeviceType&quot; || column.dataIndex === &quot;DataDeviceType&quot; || column.slotName === &quot;DataDeviceType&quot;">
                            <div>
                              <template v-for="(item, index) in supportDeviceList">
                                <template v-if="item.type==text">
                                  <span class="highlight" :key="index">
                                    {{ $t(item.name) }}</span>
                                  </template>
                                </template>
                              </div>
                                      </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;action&quot;) || column.key === &quot;action&quot; || column.dataIndex === &quot;action&quot; || column.slotName === &quot;action&quot;">
                              <div>
                                <a class="u-color-13c2c2" @click="GoToEdit(record)">
                                  <AppIcon name="edit">
                                  </AppIcon>
                                  {{ $t('dataModel.modelDetail') }}</a>
                                  |
                                  <a-popconfirm :title="$t('dataModel.deleteConfirm')" @confirm="deleteRecord(record.key)">
                                    <template #icon><AppIcon class="u-color-red" name="question-circle-o" >
                                    </AppIcon></template>
                                    <AppIcon name="delete" theme="twoTone" two-tone-color="#eb2f96">
                                    </AppIcon>
                                    <a class="u-color-eb2f96">
                                      {{ $t('dataModel.delete') }}</a>
                                    </a-popconfirm>
                                  </div>
                                          </template>
            </template>
              <template #filterDropdown="{ setSelectedKeys, selectedKeys, confirm, clearFilters, column }">
                <div class="u-padding-8px">
                  <a-input class="u-width-188px-margin-bottom-8px-display-block" :placeholder="'Search '.concat(column.dataIndex)" :value="selectedKeys[0]" v-ant-ref="function(value){return searchInput=value;}" @change="(event) => { return setSelectedKeys(event.target.value?[event.target.value]:[]); }" @pressEnter="handleSearch(selectedKeys,confirm,column.dataIndex)">
                  </a-input>
                  <a-button class="u-width-90px-margin-right-8px" type="primary" icon="search" size="small" @click="handleSearch(selectedKeys,confirm,column.dataIndex)">
                    {{ $t('readData.Search') }}</a-button>
                    <a-button class="u-width-90px" size="small" @click="handleReset(clearFilters)">
                      {{ $t('readData.Reset') }}</a-button>
                    </div>
                  </template>
                  <template #filterIcon="filtered">
                    <AppIcon :class="{'is-active-color':filtered}" name="search">
                    </AppIcon>
                  </template>
                  
                        
                          
                            
                              </a-table>
                            </a-spin>
                            <a-modal :title="$t('configComponent.video.AddVideo')" v-model:open="addVisible" @ok="onSubmit">
                              <a-form ref="__form_ref_form" :model="form.model"  :label-col="{span:7}" :wrapper-col="{span:15}">
                                <a-alert class="u-margin-bottom-24px" type="error" :closable="true" :message="error" showIcon="" v-show="error">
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
                                  <a-form-item :name="'DataDeviceType'" :rules="[{required:true,message:$t('dataModel.static.DataDeviceType'),whitespace:true}]" :label="$t('dataModel.static.DataDeviceType')" :tooltip="$t('dataModel.static.DataDevicePublicTips')">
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
                                                                          <a-input class="u-width-100pct" v-model:value="form.model['dataRecordChargeValue']" :min="1" autocomplete="autocomplete" >
                                                                          </a-input>
                                                                        </a-form-item>
                                                                      </div>
                                                                    </template>
                                                                    <template v-if="recordStatus&amp;&amp;1==DataRecordType">
                                                                      <div>
                                                                        <a-form-item :name="'dataRecordTime'" :rules="[{required:true,message:$t('dataModel.editData.dataRecordTime')}]" :label="$t('dataModel.editData.dataRecordTime')">
                                                                          <a-input-number class="u-width-100pct" v-model:value="form.model['dataRecordTime']" :min="1" autocomplete="autocomplete" >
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
                                                                <a-alert class="u-margin-bottom-24px" type="error" :closable="true" :message="error" showIcon="" v-show="error">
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
                                                                                                          <a-input class="u-width-100pct" v-model:value="editForm.model['dataRecordChargeValue']" :min="1" autocomplete="autocomplete" >
                                                                                                          </a-input>
                                                                                                        </a-form-item>
                                                                                                      </div>
                                                                                                    </template>
                                                                                                    <template v-if="recordStatus&amp;&amp;1==DataRecordType">
                                                                                                      <div>
                                                                                                        <a-form-item :name="'dataRecordTime'" :rules="[{required:true,message:$t('dataModel.editData.dataRecordTime')}]" :label="$t('dataModel.editData.dataRecordTime')">
                                                                                                          <a-input-number class="u-width-100pct" v-model:value="editForm.model['dataRecordTime']" :min="1" autocomplete="autocomplete" >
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
import { ref, computed, watch, provide, onMounted, onActivated, onBeforeUnmount, onUnmounted, onUpdated, onDeactivated, nextTick } from "vue";
import { useRoute, useRouter, onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat } from "@/composables/usePiniaCompat";
import { message, confirm, notification } from "@/utils/feedback";
import { eventBus } from "@/utils/event-bus";
import { createLegacyForm } from "@/composables/useForm";
import * as staticDataApi from "@/api/services/StaticDataApi";
import * as monitorApi from "@/api/services/MonitorApi";
import TextareaWithCountComponent from "@/components/common/TextareaWithCount.vue";
import type { DynamicValue } from "@/types/dynamic";
import { isSuccessCode } from "@/utils/response";
defineOptions({ name: "StaticModel" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const Mtextarea = TextareaWithCountComponent;
const __route = useRoute();
const __router = useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = createPiniaCompat();
const __form_ref_form = ref(null);
const __form_ref_editForm = ref(null);
const form = createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, DynamicValue>;
const editForm = createLegacyForm({ formRef: __form_ref_editForm }) as unknown as Record<string, DynamicValue>;
const pagination = ref(undefined);
const searchText = ref(undefined);
const searchInput = ref(undefined);
const searchedColumn = ref(undefined);
const DataRecordType = ref(undefined);
const alarmStatus = ref(undefined);
const recordStatus = ref(undefined);
const messageShowLoad = ref(undefined);
const advanced = ref(undefined);
const refIconLoading = ref(undefined);
const columns = ref(undefined);
const DataTypeList = ref(undefined);
const supportDeviceList = ref(undefined);
const dataSource = ref(undefined);
const selectedRows = ref(undefined);
const addVisible = ref(undefined);
const error = ref(undefined);
const editUuid = ref(undefined);
const editVisible = ref(undefined);
const textAreValue = ref(undefined);
const fieldValue = ref(undefined);
function handleSearch(fieldValue2, fieldValue, entryValue) {
  fieldValue();
  state.searchText = fieldValue2[0];
  state.searchedColumn = entryValue;
}
function handleReset(dataValue) {
  dataValue();
  state.searchText = "";
}
function recordCharge(optionValue) {
  state.recordStatus = parseInt(optionValue);
}
function chargeDataRecordType(inputValue) {
  state.DataRecordType = parseInt(inputValue);
}
function alarmCharge(resultValue) {
  state.alarmStatus = parseInt(resultValue);
}
function getSupportDevice() {
  monitorApi.supportDevice().then(function (response?: DynamicValue) {
    for (var numericValue = 0; numericValue < response.data.list.length; numericValue++) response.data.list[numericValue].type != 7 && response.data.list[numericValue].type != 6 && state.supportDeviceList.push(response.data.list[numericValue]);
    state.supportDeviceList.push({
      name: "dataModel.static.DataDevicePublic",
      type: "158"
    });
  });
}
function refresh() {
  state.refIconLoading = true;
  state.getModelList();
}
function getModelList() {
  state.dataSource = [];
  state.messageShowLoad = true;
  staticDataApi.getStaticDataList({
    DisplayType: 1
  }).then(function (response) {
    var resultRecord: DynamicValue = {};
    if (state.refIconLoading = false, state.messageShowLoad = false, null != response.data.list) {
      for (var numericValue = 0; numericValue < response.data.list.length; numericValue++) {
        resultRecord.key = response.data.list[numericValue].uuid;
        resultRecord.no = response.data.list[numericValue].ID;
        resultRecord.Name = response.data.list[numericValue].name;
        resultRecord.DataType = response.data.list[numericValue].DataType;
        resultRecord.DataDeviceType = response.data.list[numericValue].DataDeviceType.toString();
        resultRecord.DataUnit = response.data.list[numericValue].DataUnit;
        resultRecord.DataDefaultValue = response.data.list[numericValue].DataDefaultValue;
        resultRecord.DataDescription = response.data.list[numericValue].DataDescription;
        resultRecord.dataAlarm = response.data.list[numericValue].dataAlarm;
        resultRecord.dataRecord = response.data.list[numericValue].dataRecord;
        resultRecord.RecordType = response.data.list[numericValue].RecordType;
        resultRecord.AlarmLevel = response.data.list[numericValue].AlarmLevel;
        resultRecord.AlarmMessage = response.data.list[numericValue].AlarmMessage;
        resultRecord.AlarmClearMessage = response.data.list[numericValue].AlarmClearMessage;
        resultRecord.recordInterval = response.data.list[numericValue].recordInterval;
        resultRecord.RecordDataCharge = response.data.list[numericValue].RecordDataCharge;
        state.dataSource.push(resultRecord);
        resultRecord = {};
      }
    }
  });
}
function deleteRecord(selectedValue) {
  var uuidRecord: Record<string, DynamicValue> = {
      uuid: selectedValue
    };
  staticDataApi.delStaticData(uuidRecord).then(function (response) {
    isSuccessCode(response.data.code) ? (state.dataSource = state.dataSource.filter(function (entryItem?: DynamicValue) {
      return entryItem.key !== selectedValue;
    }), state.selectedRows = state.selectedRows.filter(function (entryItem) {
      return entryItem.key !== selectedValue;
    })) : message.error(state.$t("dataModel.modelBand"));
  });
}
function onSubmit(event) {
  event.preventDefault();
  state.form.validateFields(function (cellValue?: DynamicValue) {
    if (!cellValue) {
      state.logging = true;
      var entityRecord: Record<string, DynamicValue> = {
        name: state.form.getFieldValue("name"),
        DataDeviceType: parseInt(state.form.getFieldValue("DataDeviceType")),
        DataType: parseInt(state.form.getFieldValue("DataType")),
        DataDefaultValue: state.form.getFieldValue("DataDefaultValue"),
        DataUnit: state.form.getFieldValue("DataUnit"),
        Count: parseInt(state.form.getFieldValue("DataAddCount")),
        DataDescription: state.form.getFieldValue("description")
      };
      state.alarmStatus == 1 ? (entityRecord.dataAlarm = parseInt(state.form.getFieldValue("dataAlarm")), entityRecord.AlarmLevel = parseInt(state.form.getFieldValue("AlarmLevel")), entityRecord.dataRecord = 0, entityRecord.AlarmMessage = state.form.getFieldValue("AlarmMessage"), entityRecord.AlarmClearMessage = state.form.getFieldValue("AlarmClearMessage")) : state.recordStatus == 1 ? (entityRecord.dataAlarm = 0, entityRecord.DataRecord = parseInt(state.form.getFieldValue("dataRecord")), entityRecord.RecordInterval = state.form.getFieldValue("dataRecordTime") ? parseInt(state.form.getFieldValue("dataRecordTime")) : 0, entityRecord.RecordType = state.form.getFieldValue("dataRecordType") ? parseInt(state.form.getFieldValue("dataRecordType")) : 0, entityRecord.RecordDataCharge = state.form.getFieldValue("dataRecordChargeValue") ? state.form.getFieldValue("dataRecordChargeValue").toString() : "0") : (entityRecord.dataRecord = 0, entityRecord.dataAlarm = 0);
      staticDataApi.addStaticData(entityRecord).then(state.addResponse);
    }
  });
}
function onEditSubmit(eventInfo) {
  eventInfo.preventDefault();
  state.editForm.validateFields(function (rowValue?: DynamicValue) {
    if (!rowValue) {
      state.logging = true;
      var entityRecord = {
        name: state.editForm.getFieldValue("name"),
        DataDeviceType: parseInt(state.editForm.getFieldValue("DataDeviceType")),
        DataType: parseInt(state.editForm.getFieldValue("DataType")),
        DataDefaultValue: state.editForm.getFieldValue("DataDefaultValue"),
        DataUnit: state.editForm.getFieldValue("DataUnit"),
        DataDescription: state.editForm.getFieldValue("description")
      };
      state.alarmStatus == 1 ? (entityRecord.dataAlarm = parseInt(state.editForm.getFieldValue("dataAlarm")), entityRecord.AlarmLevel = parseInt(state.editForm.getFieldValue("AlarmLevel")), entityRecord.dataRecord = 0, entityRecord.AlarmMessage = state.editForm.getFieldValue("AlarmMessage"), entityRecord.AlarmClearMessage = state.editForm.getFieldValue("AlarmClearMessage")) : state.recordStatus == 1 ? (entityRecord.dataAlarm = 0, entityRecord.dataRecord = parseInt(state.editForm.getFieldValue("dataRecord")), entityRecord.RecordInterval = state.editForm.getFieldValue("dataRecordTime") ? parseInt(state.editForm.getFieldValue("dataRecordTime")) : 0, entityRecord.RecordType = state.editForm.getFieldValue("dataRecordType") ? parseInt(state.editForm.getFieldValue("dataRecordType")) : 0, entityRecord.RecordDataCharge = state.editForm.getFieldValue("dataRecordChargeValue") ? state.editForm.getFieldValue("dataRecordChargeValue").toString() : "") : (entityRecord.dataRecord = 0, entityRecord.dataAlarm = 0);
      var uuidRecord = {
        uuid: state.editUuid,
        Data: entityRecord
      };
      staticDataApi.editStaticData(uuidRecord).then(function (response) {
        state.logging = false;
        isSuccessCode(response.data.code) ? (message.success(state.$t("dataModel.static.EditSuccess"), 2), state.getModelList(), state.editVisible = false) : response.data.code == 3001 ? message.error(state.$t("dataModel.modelNameRepeat"), 2) : message.error(state.$t("dataModel.static.EditFailed"), 2);
      });
    }
  });
}
function addResponse(response) {
  state.logging = false;
  isSuccessCode(response.data.code) ? (message.success(state.$t("dataModel.modelAddSuccess"), 3), state.getModelList(), state.addVisible = false) : response.data.code == 3001 ? message.error(state.$t("dataModel.modelNameRepeat"), 3) : message.error(state.$t("dataModel.modelAddFailed"), 3);
}
function handleMenuClick(recordItem) {
  "delete" === recordItem.key && state.remove();
}
function GoToEdit(recordData) {
  state.editVisible = true;
  state.editUuid = recordData.key;
  state.alarmStatus = recordData.dataAlarm;
  state.recordStatus = recordData.dataRecord;
  state.DataRecordType = recordData.RecordType ? recordData.RecordType : 0;
  message.loading(state.$t("monitor.loading"), 0.2);
  setTimeout(function () {
    state.textAreValue = recordData.DataDescription;
    state.editForm.setFieldsValue({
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
    recordData.dataAlarm == 1 ? state.editForm.setFieldsValue({
      dataAlarm: recordData.dataAlarm.toString(),
      AlarmLevel: recordData.AlarmLevel.toString(),
      dataRecord: recordData.dataRecord.toString(),
      AlarmMessage: recordData.AlarmMessage,
      AlarmClearMessage: recordData.AlarmClearMessage
    }) : recordData.dataRecord == 1 ? state.editForm.setFieldsValue({
      dataAlarm: recordData.dataAlarm.toString(),
      dataRecord: recordData.dataRecord.toString(),
      dataRecordType: recordData.RecordType.toString(),
      dataRecordChargeValue: recordData.RecordDataCharge.toString(),
      dataRecordTime: recordData.recordInterval.toString()
    }) : state.editForm.setFieldsValue({
      dataRecord: recordData.dataRecord.toString(),
      dataAlarm: recordData.dataAlarm.toString()
    });
  }, 500);
}
const state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => createLegacyForm() }; }, 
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
const refsList: Record<string, DynamicValue> = {};
const refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && refsList[key]) {refsList[key].value = value;return true;}return false;} });
  const __i18nProxy: DynamicValue = { get locale() { return __locale.value; }, set locale(v: DynamicValue) { __locale.value = v; }, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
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
      state.searchInput.focus();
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
  name: state.$t("dataModel.static.DataTypeInt"),
  value: 1
}, {
  name: state.$t("dataModel.static.DataTypeString"),
  value: 2
}, {
  name: state.$t("dataModel.static.DataTypeDouble"),
  value: 3
}, {
  name: state.$t("dataModel.static.DataTypeJson"),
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
onMounted(function () {
  state.getSupportDevice();
  state.dataSource = [];
  state.getModelList();
});
onActivated(function () {
  state._hasBeenActivated && (state.dataSource = [], state.getModelList());
  state._hasBeenActivated = true;
});
(() => {

})();
defineExpose(state);</script>
<style src="@/styles/views/system/SystemData.css"></style>

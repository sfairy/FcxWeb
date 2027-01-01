<template>

<a-card>
  <a-space class="operator">
    <a-button type="primary" icon="plus" @click="(event) => { addVisible=true; }">
      {{ $t('dataModel.newModel') }}</a-button>
      <a-button type="default" icon="sync" :loading="refIconLoading" @click="refresh()">
        {{ $t('dataModel.refModel') }}</a-button>
      </a-space>
      <a-spin style="padding: 1px" :spinning="messageShowLoad" tip="Loading...">
        <a-table rowKey="no" :pagination="pagination" :columns="columns" :data-source="dataSource">
          <template #headerCell="{ column }"><span>{{ column.title || $t(column.slotName) }}</span></template>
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
                          <a-modal :title="$t('configComponent.video.AddVideo')" v-drag-modal v-model:open="addVisible" @ok="addCustomData">
                            <a-form ref="__form_ref_form" :model="form.model"  :label-col="{span:7}" :wrapper-col="{span:15}">
                              <a-alert style="margin-bottom: 24px" type="error" :closable="true" :message="error" showIcon="" v-show="error">
                              </a-alert>
                              <a-form-item :name="'name'" :rules="[{required:true,validator:isValidateTxtNonSpec,message:$t('device.deviceNameVal'),whitespace:true}]" :label="$t('dataModel.static.DataName')">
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
                                <a-form-item :name="'DataFrom'" :rules="[{required:true,message:$t('dataModel.static.DataType'),whitespace:true}]" :label="$t('dataModel.CustomData.DataFrom')">
                                  <a-input v-model:value="form.model['DataFrom']" >
                                    <template #addonAfter><a-tooltip placement="top" >
                                      <template #title>
                                        <span>
                                          {{ $t('displayConfig.Properties.SelectValue') }}</span>
                                        </template>
                                        <icon-font type="icon-xuanzeshuju" @click="ShowDeviceDataModel()">
                                        </icon-font>
                                      </a-tooltip></template>
                                    </a-input>
                                  </a-form-item>
                                  <a-form-item :name="'ConversionExpression'" :rules="[{required:true,message:$t('dataModel.modbusModel.ConversionExpression')}]" :label="$t('dataModel.modbusModel.ConversionExpression')">
                                    <a-tooltip placement="top">
                                      <template #title>
                                        <span>
                                          {{ $t('dataModel.CustomData.ExpressTips') }}</span>
                                        </template>
                                        <a-input v-model:value="form.model['ConversionExpression']" autocomplete="autocomplete" >
                                        </a-input>
                                      </a-tooltip>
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
                                                                      <div :span="12">
                                                                        <a-form-item :name="'dataRecordChargeValue'" :rules="[{required:true,message:$t('dataModel.dataRecordChargeValue')}]" :label="$t('dataModel.dataRecordChargeValue')">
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
                                                                <a-form-item :name="'name'" :rules="[{required:true,validator:isValidateTxtNonSpec,message:$t('device.deviceNameVal'),whitespace:true}]" :label="$t('dataModel.static.DataName')">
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
                                                                  <a-form-item :name="'DataFrom'" :rules="[{required:true,message:$t('dataModel.static.DataType'),whitespace:true}]" :label="$t('dataModel.CustomData.DataFrom')">
                                                                    <a-input v-model:value="editForm.model['DataFrom']" disabled="" >
                                                                      <template #addonAfter><a-tooltip placement="top" >
                                                                        <template #title>
                                                                          <span>
                                                                            {{ $t('displayConfig.Properties.SelectValue') }}</span>
                                                                          </template>
                                                                          <icon-font type="icon-xuanzeshuju" @click="ShowDeviceDataModel()">
                                                                          </icon-font>
                                                                        </a-tooltip></template>
                                                                      </a-input>
                                                                    </a-form-item>
                                                                    <a-form-item :name="'ConversionExpression'" :rules="[{required:true,message:$t('dataModel.modbusModel.ConversionExpression')}]" :label="$t('dataModel.modbusModel.ConversionExpression')">
                                                                      <a-tooltip placement="top">
                                                                        <template #title>
                                                                          <span>
                                                                            {{ $t('dataModel.CustomData.ExpressTips') }}</span>
                                                                          </template>
                                                                          <a-input v-model:value="editForm.model['ConversionExpression']" autocomplete="autocomplete" >
                                                                          </a-input>
                                                                        </a-tooltip>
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
                                                                                              <device-data-model ref="__ref_deviceDataModel" @onSelectDataModel="onSelectData">
                                                                                              </device-data-model>
                                                                                            </a-card>

</template>

<script setup lang="ts">
import { ref as __ref, computed as __computed, watch as __watch, provide as __provide, onMounted as __onMounted, onActivated as __onActivated, onBeforeUnmount as __onBeforeUnmount, onUnmounted as __onUnmounted, onUpdated as __onUpdated, onDeactivated as __onDeactivated, nextTick as __nextTick } from "vue";
import { useRoute as __useRoute, useRouter as __useRouter, onBeforeRouteLeave as __onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat as __createPiniaCompat } from "@/composables/usePiniaCompat";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { eventBus as __eventBus } from "@/utils/event-bus";
import { createLegacyForm as __createLegacyForm } from "@/composables/useForm";
import * as customDataApi from "@/api/services/CustomDataApi";
import * as monitorApi from "@/api/services/MonitorApi";
import TextareaWithCountComponent from "@/components/common/TextareaWithCount.vue";
import DeviceDataModelComponent from "@/components/device/DeviceDataModel.vue";
import type { DynamicValue } from "@/types/dynamic";
defineOptions({ name: "CustomDataModel" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const Mtextarea = TextareaWithCountComponent;
const deviceDataModel = DeviceDataModelComponent;
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createPiniaCompat();
const __form_ref_form = __ref(null);
const __form_ref_editForm = __ref(null);
const form = __createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, DynamicValue>;
const editForm = __createLegacyForm({ formRef: __form_ref_editForm }) as unknown as Record<string, DynamicValue>;
const __ref_deviceDataModel = __ref(null);
const pagination = __ref(undefined);
const DataRecordType = __ref(undefined);
const DataFromInfo = __ref(undefined);
const searchText = __ref(undefined);
const searchInput = __ref(undefined);
const searchedColumn = __ref(undefined);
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
function isSpec(currentValue) {
  return /[~!@#$%^&*<>|'-]/gi.test(currentValue);
}
function isValidateTxtNonSpec(fieldValue, charAtValue, entryValue) {
  if (null != charAtValue && "" !== charAtValue) {
    var charAtValueSecondary = charAtValue.charAt(0);
    sfcVm.isSpec(charAtValue) || -1 !== charAtValue.indexOf(" ") || !isNaN(parseFloat(charAtValueSecondary)) && isFinite(charAtValueSecondary) ? entryValue(new Error(sfcVm.$t("status.noSpecialCharOrSpace"))) : entryValue();
  } else entryValue();
}
function handleSearch(dataValue, optionValue, inputValue) {
  optionValue();
  sfcVm.searchText = dataValue[0];
  sfcVm.searchedColumn = inputValue;
}
function handleReset(resultValue) {
  resultValue();
  sfcVm.searchText = "";
}
function chargeDataRecordType(selectedValue) {
  sfcVm.DataRecordType = parseInt(selectedValue);
}
function alarmCharge(cellValue) {
  sfcVm.alarmStatus = parseInt(cellValue);
}
function recordCharge(rowValue) {
  sfcVm.recordStatus = parseInt(rowValue);
}
function getSupportDevice() {
  var componentInstanceSecondary = sfcVm;
  monitorApi.supportDevice().then(function (response?: DynamicValue) {
    componentInstanceSecondary.supportDeviceList = response.data.list;
    componentInstanceSecondary.supportDeviceList.push({
      name: "dataModel.static.DataDevicePublic",
      type: "158"
    });
  });
}
function refresh() {
  sfcVm.refIconLoading = true;
  sfcVm.getModelList();
}
function getModelList() {
  sfcVm.dataSource = [];
  var componentInstanceTertiary = sfcVm;
  sfcVm.messageShowLoad = true;
  customDataApi.getCustomDataList({
    DisplayType: 1
  }).then(function (responseSecondary?: DynamicValue) {
    var resultRecord: DynamicValue = {};
    if (componentInstanceTertiary.refIconLoading = false, componentInstanceTertiary.messageShowLoad = false, null != responseSecondary.data.list) {
      for (var numericValue = 0; numericValue < responseSecondary.data.list.length; numericValue++) {
        resultRecord.key = responseSecondary.data.list[numericValue].uuid;
        resultRecord.no = responseSecondary.data.list[numericValue].ID;
        resultRecord.Name = responseSecondary.data.list[numericValue].name;
        resultRecord.DataType = responseSecondary.data.list[numericValue].DataType;
        resultRecord.DataDeviceType = responseSecondary.data.list[numericValue].DeviceType.toString();
        resultRecord.DataUnit = responseSecondary.data.list[numericValue].unit;
        resultRecord.DataDefaultValue = responseSecondary.data.list[numericValue].DataDefaultValue;
        resultRecord.DataDescription = responseSecondary.data.list[numericValue].DataDescription;
        resultRecord.tag = responseSecondary.data.list[numericValue];
        componentInstanceTertiary.dataSource.push(resultRecord);
        resultRecord = {};
      }
    }
  });
}
function deleteRecord(payloadValue) {
  var uuidRecord: Record<string, DynamicValue> = {
      uuid: payloadValue
    },
    componentInstanceQuaternary = sfcVm;
  customDataApi.delCustomData(uuidRecord).then(function (responseTertiary?: DynamicValue) {
    responseTertiary.data.code == 0 ? (componentInstanceQuaternary.dataSource = componentInstanceQuaternary.dataSource.filter(function (entryItem?: DynamicValue) {
      return entryItem.key !== payloadValue;
    }), componentInstanceQuaternary.selectedRows = componentInstanceQuaternary.selectedRows.filter(function (entryItemSecondary?: DynamicValue) {
      return entryItemSecondary.key !== payloadValue;
    })) : __message.error(componentInstanceQuaternary.$t("dataModel.modelBand"));
  });
}
function addCustomData(event) {
  var componentInstanceQuinary = sfcVm;
  event.preventDefault();
  sfcVm.form.validateFields(function (fieldValueSecondary?: DynamicValue) {
    if (!fieldValueSecondary) {
      componentInstanceQuinary.logging = true;
      var nameRecord: Record<string, DynamicValue> = {
        Name: componentInstanceQuinary.form.getFieldValue("name"),
        DataType: parseInt(componentInstanceQuinary.form.getFieldValue("DataType")),
        DataDefaultValue: componentInstanceQuinary.form.getFieldValue("DataDefaultValue"),
        unit: componentInstanceQuinary.form.getFieldValue("DataUnit"),
        DataFromName: componentInstanceQuinary.form.getFieldValue("DataFrom"),
        conversionExpression: componentInstanceQuinary.form.getFieldValue("ConversionExpression"),
        DataDescription: componentInstanceQuinary.form.getFieldValue("description"),
        DeviceSN: componentInstanceQuinary.DataFromInfo.DeviceSN,
        IsDevice: componentInstanceQuinary.DataFromInfo.IsDevice ? 1 : 0,
        DataUuid: componentInstanceQuinary.DataFromInfo.DataUuid,
        DeviceType: componentInstanceQuinary.DataFromInfo.DeviceType,
        SelectDataModelUUid: componentInstanceQuinary.DataFromInfo.selectDataModelUUid
      };
      componentInstanceQuinary.alarmStatus == 1 ? (nameRecord.dataAlarm = parseInt(componentInstanceQuinary.form.getFieldValue("dataAlarm")), nameRecord.AlarmLevel = parseInt(componentInstanceQuinary.form.getFieldValue("AlarmLevel")), nameRecord.dataRecord = 0, nameRecord.AlarmMessage = componentInstanceQuinary.form.getFieldValue("AlarmMessage"), nameRecord.AlarmClearMessage = componentInstanceQuinary.form.getFieldValue("AlarmClearMessage")) : componentInstanceQuinary.recordStatus == 1 ? (nameRecord.dataAlarm = 0, nameRecord.DataRecord = parseInt(componentInstanceQuinary.form.getFieldValue("dataRecord")), nameRecord.recordInterval = componentInstanceQuinary.form.getFieldValue("dataRecordTime") ? parseInt(componentInstanceQuinary.form.getFieldValue("dataRecordTime")) : 0, nameRecord.RecordType = componentInstanceQuinary.form.getFieldValue("dataRecordType") ? parseInt(componentInstanceQuinary.form.getFieldValue("dataRecordType")) : 0, nameRecord.RecordDataCharge = componentInstanceQuinary.form.getFieldValue("dataRecordChargeValue") ? componentInstanceQuinary.form.getFieldValue("dataRecordChargeValue") : "0") : (nameRecord.dataRecord = 0, nameRecord.dataAlarm = 0);
      customDataApi.addCustomData(nameRecord).then(componentInstanceQuinary.addResponse);
    }
  });
}
function onEditSubmit(eventInfo) {
  var componentInstanceSenary = sfcVm;
  eventInfo.preventDefault();
  var componentInstanceSeptenary = sfcVm;
  sfcVm.editForm.validateFields(function (fieldValueTertiary?: DynamicValue) {
    if (!fieldValueTertiary) {
      componentInstanceSenary.logging = true;
      var nameRecordSecondary: Record<string, DynamicValue> = {
        Name: componentInstanceSenary.editForm.getFieldValue("name"),
        DataType: parseInt(componentInstanceSenary.editForm.getFieldValue("DataType")),
        DataDefaultValue: componentInstanceSenary.editForm.getFieldValue("DataDefaultValue"),
        unit: componentInstanceSenary.editForm.getFieldValue("DataUnit"),
        DataFromName: componentInstanceSenary.editForm.getFieldValue("DataFrom"),
        conversionExpression: componentInstanceSenary.editForm.getFieldValue("ConversionExpression"),
        DataDescription: componentInstanceSenary.editForm.getFieldValue("description")
      };
      componentInstanceSenary.alarmStatus == 1 ? (nameRecordSecondary.dataAlarm = parseInt(componentInstanceSenary.editForm.getFieldValue("dataAlarm")), nameRecordSecondary.AlarmLevel = parseInt(componentInstanceSenary.editForm.getFieldValue("AlarmLevel")), nameRecordSecondary.dataRecord = 0, nameRecordSecondary.AlarmMessage = componentInstanceSenary.editForm.getFieldValue("AlarmMessage"), nameRecordSecondary.AlarmClearMessage = componentInstanceSenary.editForm.getFieldValue("AlarmClearMessage")) : componentInstanceSenary.recordStatus == 1 ? (nameRecordSecondary.dataAlarm = 0, nameRecordSecondary.dataRecord = parseInt(componentInstanceSenary.editForm.getFieldValue("dataRecord")), nameRecordSecondary.recordInterval = componentInstanceSenary.editForm.getFieldValue("dataRecordTime") ? parseInt(componentInstanceSenary.editForm.getFieldValue("dataRecordTime")) : 0, nameRecordSecondary.RecordType = componentInstanceSenary.editForm.getFieldValue("dataRecordType") ? parseInt(componentInstanceSenary.editForm.getFieldValue("dataRecordType")) : 0, nameRecordSecondary.RecordDataCharge = componentInstanceSenary.editForm.getFieldValue("dataRecordChargeValue") ? componentInstanceSenary.editForm.getFieldValue("dataRecordChargeValue").toString() : "") : (nameRecordSecondary.dataRecord = 0, nameRecordSecondary.dataAlarm = 0);
      var uuidRecordSecondary: Record<string, DynamicValue> = {
        uuid: componentInstanceSeptenary.editUuid,
        Data: nameRecordSecondary
      };
      customDataApi.editCustomData(uuidRecordSecondary).then(function (responseQuaternary?: DynamicValue) {
        componentInstanceSeptenary.logging = false;
        responseQuaternary.data.code == 0 ? (__message.success(componentInstanceSeptenary.$t("dataModel.static.EditSuccess"), 2), componentInstanceSeptenary.getModelList(), componentInstanceSeptenary.editVisible = false) : responseQuaternary.data.code == 3001 ? __message.error(componentInstanceSeptenary.$t("dataModel.modelNameRepeat"), 2) : __message.error(componentInstanceSeptenary.$t("dataModel.static.EditFailed"), 2);
      });
    }
  });
}
function addResponse(responseQuinary) {
  sfcVm.logging = false;
  responseQuinary.data.code == 0 ? (__message.success(sfcVm.$t("dataModel.modelAddSuccess"), 3), sfcVm.getModelList(), sfcVm.addVisible = false) : responseQuinary.data.code == 3001 ? __message.error(sfcVm.$t("dataModel.modelNameRepeat"), 3) : __message.error(sfcVm.$t("dataModel.modelAddFailed"), 3);
}
function handleMenuClick(recordData) {
  "delete" === recordData.key && sfcVm.remove();
}
function GoToEdit(recordItem) {
  sfcVm.editVisible = true;
  sfcVm.editUuid = recordItem.key;
  var componentInstanceOctonary = sfcVm;
  __message.loading(sfcVm.$t("monitor.loading"), 0.2);
  sfcVm.alarmStatus = recordItem.tag.dataAlarm;
  sfcVm.recordStatus = recordItem.tag.dataRecord;
  sfcVm.DataRecordType = recordItem.tag.RecordType ? recordItem.tag.RecordType : 0;
  setTimeout(function () {
    componentInstanceOctonary.textAreValue = recordItem.DataDescription;
    componentInstanceOctonary.editForm.setFieldsValue({
      name: recordItem.Name,
      DataFrom: recordItem.tag.DataFromName,
      DataType: recordItem.DataType.toString(),
      DataDefaultValue: recordItem.DataDefaultValue,
      DataUnit: recordItem.DataUnit,
      ConversionExpression: recordItem.tag.conversionExpression,
      dataAlarm: recordItem.tag.dataAlarm.toString(),
      AlarmLevel: recordItem.tag.AlarmLevel.toString(),
      AlarmMessage: recordItem.tag.AlarmMessage,
      AlarmClearMessage: recordItem.tag.AlarmClearMessage,
      dataRecord: recordItem.tag.dataRecord.toString(),
      dataRecordTime: recordItem.tag.recordInterval,
      description: recordItem.tag.DataDescription
    });
    recordItem.tag.dataAlarm == 1 ? componentInstanceOctonary.editForm.setFieldsValue({
      dataAlarm: recordItem.tag.dataAlarm.toString(),
      AlarmLevel: recordItem.tag.AlarmLevel.toString(),
      dataRecord: recordItem.tag.dataRecord.toString(),
      AlarmMessage: recordItem.tag.AlarmMessage,
      AlarmClearMessage: recordItem.tag.AlarmClearMessage
    }) : recordItem.tag.dataRecord == 1 ? componentInstanceOctonary.editForm.setFieldsValue({
      dataAlarm: recordItem.tag.dataAlarm.toString(),
      dataRecord: recordItem.tag.dataRecord.toString(),
      dataRecordType: recordItem.tag.RecordType.toString(),
      dataRecordChargeValue: recordItem.tag.RecordDataCharge.toString(),
      dataRecordTime: recordItem.tag.recordInterval.toString()
    }) : componentInstanceOctonary.editForm.setFieldsValue({
      dataRecord: recordItem.tag.dataRecord.toString(),
      dataAlarm: recordItem.tag.dataAlarm.toString()
    });
  }, 500);
}
function onSelectData(recordInfo) {
  sfcVm.DataFromInfo.DeviceSN = recordInfo.DeviceSN;
  sfcVm.DataFromInfo.IsDevice = recordInfo.IsDevice;
  sfcVm.DataFromInfo.DataUuid = recordInfo.uuid;
  sfcVm.DataFromInfo.DeviceType = recordInfo.DeviceType;
  sfcVm.DataFromInfo.selectDataModelUUid = recordInfo.selectDataModelUUid;
  -1 != recordInfo.DeviceType ? sfcVm.form.setFieldsValue({
    DataFrom: recordInfo.name
  }) : __message.error(sfcVm.$t("dataModel.CustomData.DataErrorTips"), 3);
}
function ShowDeviceDataModel(fieldValueQuaternary, fieldValueQuinary) {
  sfcVm.$refs.deviceDataModel.showDataModal();
}
const __state: Record<string, DynamicValue> = {
  get pagination() {return pagination.value;},
  set pagination(v: DynamicValue) {pagination.value = v;},
  get DataRecordType() {return DataRecordType.value;},
  set DataRecordType(v: DynamicValue) {DataRecordType.value = v;},
  get DataFromInfo() {return DataFromInfo.value;},
  set DataFromInfo(v: DynamicValue) {DataFromInfo.value = v;},
  get searchText() {return searchText.value;},
  set searchText(v: DynamicValue) {searchText.value = v;},
  get searchInput() {return searchInput.value;},
  set searchInput(v: DynamicValue) {searchInput.value = v;},
  get searchedColumn() {return searchedColumn.value;},
  set searchedColumn(v: DynamicValue) {searchedColumn.value = v;},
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
  isSpec: isSpec,
  isValidateTxtNonSpec: isValidateTxtNonSpec,
  handleSearch: handleSearch,
  handleReset: handleReset,
  chargeDataRecordType: chargeDataRecordType,
  alarmCharge: alarmCharge,
  recordCharge: recordCharge,
  getSupportDevice: getSupportDevice,
  refresh: refresh,
  getModelList: getModelList,
  deleteRecord: deleteRecord,
  addCustomData: addCustomData,
  onEditSubmit: onEditSubmit,
  addResponse: addResponse,
  handleMenuClick: handleMenuClick,
  GoToEdit: GoToEdit,
  onSelectData: onSelectData,
  ShowDeviceDataModel: ShowDeviceDataModel
};
const __refsList: Record<string, DynamicValue> = { "deviceDataModel": __ref_deviceDataModel };
const __refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = __refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && __refsList[key]) {__refsList[key].value = value;return true;}return false;} });
const __i18nProxy: DynamicValue = { get locale() {return __locale.value;}, set locale(v: DynamicValue) {__locale.value = v;}, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
const sfcVm: DynamicValue = new Proxy(__state, {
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
DataRecordType.value = 0;
DataFromInfo.value = {
  DeviceSN: "",
  IsDevice: false,
  name: sfcVm.$t("dataModel.custom.powerOnOff"),
  uuid: ""
};
searchText.value = "";
searchInput.value = null;
searchedColumn.value = "";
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
  onFilter: function (toLowerCaseValue?: DynamicValue, recordItemSecondary?: DynamicValue) {
    return recordItemSecondary.name.toString().toLowerCase().includes(toLowerCaseValue.toLowerCase());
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
  name: sfcVm.$t("dataModel.static.DataTypeBool"),
  value: 2
}, {
  name: sfcVm.$t("dataModel.static.DataTypeBit"),
  value: 3
}, {
  name: sfcVm.$t("dataModel.static.DataTypeInt"),
  value: 1
}, {
  name: sfcVm.$t("dataModel.static.DataTypeDouble"),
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
(form as unknown as {setInitialValues(v: Record<string, unknown>): void;}).setInitialValues({ "DataType": '1', "dataRecordType": '0' });
(editForm as unknown as {setInitialValues(v: Record<string, unknown>): void;}).setInitialValues({ "DataType": '1', "dataRecordType": '0' });
__onMounted(function () {

});
__onActivated(function () {
  sfcVm._hasBeenActivated && (sfcVm.dataSource = [], sfcVm.getModelList());
  sfcVm._hasBeenActivated = true;
});
(() => {
  sfcVm.getSupportDevice();
  sfcVm.dataSource = [];
  sfcVm.getModelList();
})();
defineExpose(sfcVm);</script>
<style src="@/styles/views/device/DeviceCustomData.css"></style>

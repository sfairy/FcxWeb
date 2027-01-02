<template>

<a-card class="view-device-custom-data">
  <a-space class="operator">
    <a-button type="primary" icon="plus" @click="(event) => { addVisible=true; }">
      {{ $t('dataModel.newModel') }}</a-button>
      <a-button type="default" icon="sync" :loading="refIconLoading" @click="refresh()">
        {{ $t('dataModel.refModel') }}</a-button>
      </a-space>
      <a-spin wrapper-class-name="u-padding-1px" :spinning="messageShowLoad" tip="Loading...">
        <a-table rowKey="no" :pagination="pagination" :columns="columns" :data-source="dataSource">
          <template #headerCell="{ column }"><span>{{ column.title || $t(column.slotName) }}</span></template>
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
                <template #bodyCell="{ column, record, index, text }">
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
                      
                        
                          
                            </a-table>
                          </a-spin>
                          <a-modal :title="$t('configComponent.video.AddVideo')" v-drag-modal v-model:open="addVisible" @ok="addCustomData">
                            <a-form ref="__form_ref_form" :model="form.model"  :label-col="{span:7}" :wrapper-col="{span:15}">
                              <a-alert class="u-margin-bottom-24px" type="error" :closable="true" :message="error" showIcon="" v-show="error">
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
                                                                                              <device-data-model ref="__ref_deviceDataModel" @onSelectDataModel="onSelectData">
                                                                                              </device-data-model>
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
import * as customDataApi from "@/api/services/CustomDataApi";
import * as monitorApi from "@/api/services/MonitorApi";
import TextareaWithCountComponent from "@/components/common/TextareaWithCount.vue";
import DeviceDataModelComponent from "@/components/device/DeviceDataModel.vue";
import type { DynamicValue } from "@/types/dynamic";
import { isSuccessCode } from "@/utils/response";
defineOptions({ name: "CustomDataModel" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const Mtextarea = TextareaWithCountComponent;
const deviceDataModel = DeviceDataModelComponent;
const __route = useRoute();
const __router = useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = createPiniaCompat();
const __form_ref_form = ref(null);
const __form_ref_editForm = ref(null);
const form = createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, DynamicValue>;
const editForm = createLegacyForm({ formRef: __form_ref_editForm }) as unknown as Record<string, DynamicValue>;
const __ref_deviceDataModel = ref(null);
const pagination = ref(undefined);
const DataRecordType = ref(undefined);
const DataFromInfo = ref(undefined);
const searchText = ref(undefined);
const searchInput = ref(undefined);
const searchedColumn = ref(undefined);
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
function isSpec(fieldValue) {
  return /[~!@#$%^&*<>|'-]/gi.test(fieldValue);
}
function isValidateTxtNonSpec(fieldValue, charAtValue, entryValue) {
  if (null != charAtValue && "" !== charAtValue) {
    var charAtValue2 = charAtValue.charAt(0);
    state.isSpec(charAtValue) || -1 !== charAtValue.indexOf(" ") || !isNaN(parseFloat(charAtValue2)) && isFinite(charAtValue2) ? entryValue(new Error(state.$t("status.noSpecialCharOrSpace"))) : entryValue();
  } else entryValue();
}
function handleSearch(dataValue, optionValue, inputValue) {
  optionValue();
  state.searchText = dataValue[0];
  state.searchedColumn = inputValue;
}
function handleReset(resultValue) {
  resultValue();
  state.searchText = "";
}
function chargeDataRecordType(selectedValue) {
  state.DataRecordType = parseInt(selectedValue);
}
function alarmCharge(cellValue) {
  state.alarmStatus = parseInt(cellValue);
}
function recordCharge(rowValue) {
  state.recordStatus = parseInt(rowValue);
}
function getSupportDevice() {
  monitorApi.supportDevice().then(function (response?: DynamicValue) {
    state.supportDeviceList = response.data.list;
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
  customDataApi.getCustomDataList({
    DisplayType: 1
  }).then(function (response) {
    var resultRecord: DynamicValue = {};
    if (state.refIconLoading = false, state.messageShowLoad = false, null != response.data.list) {
      for (var numericValue = 0; numericValue < response.data.list.length; numericValue++) {
        resultRecord.key = response.data.list[numericValue].uuid;
        resultRecord.no = response.data.list[numericValue].ID;
        resultRecord.Name = response.data.list[numericValue].name;
        resultRecord.DataType = response.data.list[numericValue].DataType;
        resultRecord.DataDeviceType = response.data.list[numericValue].DeviceType.toString();
        resultRecord.DataUnit = response.data.list[numericValue].unit;
        resultRecord.DataDefaultValue = response.data.list[numericValue].DataDefaultValue;
        resultRecord.DataDescription = response.data.list[numericValue].DataDescription;
        resultRecord.tag = response.data.list[numericValue];
        state.dataSource.push(resultRecord);
        resultRecord = {};
      }
    }
  });
}
function deleteRecord(payloadValue) {
  var uuidRecord: Record<string, DynamicValue> = {
      uuid: payloadValue
    };
  customDataApi.delCustomData(uuidRecord).then(function (response) {
    isSuccessCode(response.data.code) ? (state.dataSource = state.dataSource.filter(function (entryItem?: DynamicValue) {
      return entryItem.key !== payloadValue;
    }), state.selectedRows = state.selectedRows.filter(function (entryItem) {
      return entryItem.key !== payloadValue;
    })) : message.error(state.$t("dataModel.modelBand"));
  });
}
function addCustomData(event) {
  event.preventDefault();
  state.form.validateFields(function (fieldValue) {
    if (!fieldValue) {
      state.logging = true;
      var nameRecord: Record<string, DynamicValue> = {
        Name: state.form.getFieldValue("name"),
        DataType: parseInt(state.form.getFieldValue("DataType")),
        DataDefaultValue: state.form.getFieldValue("DataDefaultValue"),
        unit: state.form.getFieldValue("DataUnit"),
        DataFromName: state.form.getFieldValue("DataFrom"),
        conversionExpression: state.form.getFieldValue("ConversionExpression"),
        DataDescription: state.form.getFieldValue("description"),
        DeviceSN: state.DataFromInfo.DeviceSN,
        IsDevice: state.DataFromInfo.IsDevice ? 1 : 0,
        DataUuid: state.DataFromInfo.DataUuid,
        DeviceType: state.DataFromInfo.DeviceType,
        SelectDataModelUUid: state.DataFromInfo.selectDataModelUUid
      };
      state.alarmStatus == 1 ? (nameRecord.dataAlarm = parseInt(state.form.getFieldValue("dataAlarm")), nameRecord.AlarmLevel = parseInt(state.form.getFieldValue("AlarmLevel")), nameRecord.dataRecord = 0, nameRecord.AlarmMessage = state.form.getFieldValue("AlarmMessage"), nameRecord.AlarmClearMessage = state.form.getFieldValue("AlarmClearMessage")) : state.recordStatus == 1 ? (nameRecord.dataAlarm = 0, nameRecord.DataRecord = parseInt(state.form.getFieldValue("dataRecord")), nameRecord.recordInterval = state.form.getFieldValue("dataRecordTime") ? parseInt(state.form.getFieldValue("dataRecordTime")) : 0, nameRecord.RecordType = state.form.getFieldValue("dataRecordType") ? parseInt(state.form.getFieldValue("dataRecordType")) : 0, nameRecord.RecordDataCharge = state.form.getFieldValue("dataRecordChargeValue") ? state.form.getFieldValue("dataRecordChargeValue") : "0") : (nameRecord.dataRecord = 0, nameRecord.dataAlarm = 0);
      customDataApi.addCustomData(nameRecord).then(state.addResponse);
    }
  });
}
function onEditSubmit(eventInfo) {
  eventInfo.preventDefault();
  state.editForm.validateFields(function (fieldValue) {
    if (!fieldValue) {
      state.logging = true;
      var nameRecord = {
        Name: state.editForm.getFieldValue("name"),
        DataType: parseInt(state.editForm.getFieldValue("DataType")),
        DataDefaultValue: state.editForm.getFieldValue("DataDefaultValue"),
        unit: state.editForm.getFieldValue("DataUnit"),
        DataFromName: state.editForm.getFieldValue("DataFrom"),
        conversionExpression: state.editForm.getFieldValue("ConversionExpression"),
        DataDescription: state.editForm.getFieldValue("description")
      };
      state.alarmStatus == 1 ? (nameRecord.dataAlarm = parseInt(state.editForm.getFieldValue("dataAlarm")), nameRecord.AlarmLevel = parseInt(state.editForm.getFieldValue("AlarmLevel")), nameRecord.dataRecord = 0, nameRecord.AlarmMessage = state.editForm.getFieldValue("AlarmMessage"), nameRecord.AlarmClearMessage = state.editForm.getFieldValue("AlarmClearMessage")) : state.recordStatus == 1 ? (nameRecord.dataAlarm = 0, nameRecord.dataRecord = parseInt(state.editForm.getFieldValue("dataRecord")), nameRecord.recordInterval = state.editForm.getFieldValue("dataRecordTime") ? parseInt(state.editForm.getFieldValue("dataRecordTime")) : 0, nameRecord.RecordType = state.editForm.getFieldValue("dataRecordType") ? parseInt(state.editForm.getFieldValue("dataRecordType")) : 0, nameRecord.RecordDataCharge = state.editForm.getFieldValue("dataRecordChargeValue") ? state.editForm.getFieldValue("dataRecordChargeValue").toString() : "") : (nameRecord.dataRecord = 0, nameRecord.dataAlarm = 0);
      var uuidRecord = {
        uuid: state.editUuid,
        Data: nameRecord
      };
      customDataApi.editCustomData(uuidRecord).then(function (response) {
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
function handleMenuClick(recordData) {
  "delete" === recordData.key && state.remove();
}
function GoToEdit(recordItem) {
  state.editVisible = true;
  state.editUuid = recordItem.key;
  message.loading(state.$t("monitor.loading"), 0.2);
  state.alarmStatus = recordItem.tag.dataAlarm;
  state.recordStatus = recordItem.tag.dataRecord;
  state.DataRecordType = recordItem.tag.RecordType ? recordItem.tag.RecordType : 0;
  setTimeout(function () {
    state.textAreValue = recordItem.DataDescription;
    state.editForm.setFieldsValue({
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
    recordItem.tag.dataAlarm == 1 ? state.editForm.setFieldsValue({
      dataAlarm: recordItem.tag.dataAlarm.toString(),
      AlarmLevel: recordItem.tag.AlarmLevel.toString(),
      dataRecord: recordItem.tag.dataRecord.toString(),
      AlarmMessage: recordItem.tag.AlarmMessage,
      AlarmClearMessage: recordItem.tag.AlarmClearMessage
    }) : recordItem.tag.dataRecord == 1 ? state.editForm.setFieldsValue({
      dataAlarm: recordItem.tag.dataAlarm.toString(),
      dataRecord: recordItem.tag.dataRecord.toString(),
      dataRecordType: recordItem.tag.RecordType.toString(),
      dataRecordChargeValue: recordItem.tag.RecordDataCharge.toString(),
      dataRecordTime: recordItem.tag.recordInterval.toString()
    }) : state.editForm.setFieldsValue({
      dataRecord: recordItem.tag.dataRecord.toString(),
      dataAlarm: recordItem.tag.dataAlarm.toString()
    });
  }, 500);
}
function onSelectData(recordInfo) {
  state.DataFromInfo.DeviceSN = recordInfo.DeviceSN;
  state.DataFromInfo.IsDevice = recordInfo.IsDevice;
  state.DataFromInfo.DataUuid = recordInfo.uuid;
  state.DataFromInfo.DeviceType = recordInfo.DeviceType;
  state.DataFromInfo.selectDataModelUUid = recordInfo.selectDataModelUUid;
  -1 != recordInfo.DeviceType ? state.form.setFieldsValue({
    DataFrom: recordInfo.name
  }) : message.error(state.$t("dataModel.CustomData.DataErrorTips"), 3);
}
function ShowDeviceDataModel(fieldValue, fieldValue2) {
  state.$refs.deviceDataModel.showDataModal();
}
const state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => createLegacyForm() }; }, 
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
const refsList: Record<string, DynamicValue> = { "deviceDataModel": __ref_deviceDataModel };
const refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && refsList[key]) {refsList[key].value = value;return true;}return false;} });
  const __i18nProxy: DynamicValue = { get locale() { return __locale.value; }, set locale(v: DynamicValue) { __locale.value = v; }, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
pagination.value = {
  pageSize: 15,
  showSizeChanger: true
};
DataRecordType.value = 0;
DataFromInfo.value = {
  DeviceSN: "",
  IsDevice: false,
  name: state.$t("dataModel.custom.powerOnOff"),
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
  onFilter: function (toLowerCaseValue?: DynamicValue, recordItem?) {
    return recordItem.name.toString().toLowerCase().includes(toLowerCaseValue.toLowerCase());
  },
  onFilterDropdownOpenChange: function (itemValue?: DynamicValue) {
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
  name: state.$t("dataModel.static.DataTypeBool"),
  value: 2
}, {
  name: state.$t("dataModel.static.DataTypeBit"),
  value: 3
}, {
  name: state.$t("dataModel.static.DataTypeInt"),
  value: 1
}, {
  name: state.$t("dataModel.static.DataTypeDouble"),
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
onMounted(function () {

});
onActivated(function () {
  state._hasBeenActivated && (state.dataSource = [], state.getModelList());
  state._hasBeenActivated = true;
});
(() => {
  state.getSupportDevice();
  state.dataSource = [];
  state.getModelList();
})();
defineExpose(state);</script>
<style src="@/styles/views/device/DeviceCustomData.css"></style>

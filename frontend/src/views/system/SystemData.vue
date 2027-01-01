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
          <template v-for="(item, index) in columns">
            <template :slot="item.slotName">
              <span :key="index">
                {{ $t(item.slotName) }}</span>
              </template>
            </template>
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
                    <a-icon :style="{color:slotScope?'#108ee9':void 0}" type="search">
                    </a-icon>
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
                                  <a-icon type="edit">
                                  </a-icon>
                                  {{ $t('dataModel.modelDetail') }}</a>
                                  |
                                  <a-popconfirm :title="$t('dataModel.deleteConfirm')" @confirm="deleteRecord(slotData.key)">
                                    <a-icon style="color: red" type="question-circle-o" slot="icon">
                                    </a-icon>
                                    <a-icon type="delete" theme="twoTone" two-tone-color="#eb2f96">
                                    </a-icon>
                                    <a style="color: #eb2f96">
                                      {{ $t('dataModel.delete') }}</a>
                                    </a-popconfirm>
                                  </div>
                                </template>
                              </a-table>
                            </a-spin>
                            <a-modal :title="$t('configComponent.video.AddVideo')" v-model="addVisible" @ok="onSubmit">
                              <a-form :form="form" :label-col="{span:7}" :wrapper-col="{span:15}">
                                <a-alert style="margin-bottom: 24px" type="error" :closable="true" :message="error" showIcon="" v-show="error">
                                </a-alert>
                                <a-form-item :label="$t('dataModel.static.DataName')">
                                  <a-input autocomplete="autocomplete" v-decorator="['name',{rules:[{required:true,message:$t('dataModel.static.DataName'),whitespace:true}]}]">
                                  </a-input>
                                </a-form-item>
                                <a-form-item :label="$t('dataModel.static.DataType')">
                                  <a-select autocomplete="autocomplete" v-decorator="['DataType',{initialValue:'1',rules:[{required:true,message:$t('dataModel.static.DataType'),whitespace:true}]}]">
                                    <template v-for="item in DataTypeList">
                                      <a-select-option :value="item.value.toString()" :key="item.value">
                                        {{ $t(item.name) }}</a-select-option>
                                      </template>
                                    </a-select>
                                  </a-form-item>
                                  <a-form-item>
                                    <span slot="label">
                                      {{ $t('dataModel.static.DataDeviceType') }}
                                      <a-tooltip :title="$t('dataModel.static.DataDevicePublicTips')">
                                        <a-icon type="question-circle-o">
                                        </a-icon>
                                      </a-tooltip>
                                    </span>
                                    <a-select autocomplete="autocomplete" v-decorator="['DataDeviceType',{initialValue:'158',rules:[{required:true,message:$t('dataModel.static.DataDeviceType'),whitespace:true}]}]">
                                      <template v-for="(item, index) in supportDeviceList">
                                        <a-select-option :value="item.type.toString()" :key="index">
                                          {{ $t(item.name) }}</a-select-option>
                                        </template>
                                      </a-select>
                                    </a-form-item>
                                    <a-form-item :label="$t('dataModel.static.DataDefaultValue')">
                                      <a-input autocomplete="autocomplete" v-decorator="['DataDefaultValue',{rules:[{required:true,message:$t('dataModel.static.DataDefaultValue'),whitespace:true,initialValue:162}]}]">
                                      </a-input>
                                    </a-form-item>
                                    <a-form-item :label="$t('dataModel.editData.dataAlarm')">
                                      <a-tooltip placement="top">
                                        <template slot="title">
                                          <span>
                                            {{ $t('dataModel.editData.dataAlarmTips') }}</span>
                                          </template>
                                          <a-select autocomplete="autocomplete" v-decorator="['dataAlarm',{rules:[{required:true,message:$t('dataModel.editData.dataAlarm')}]}]" @change="alarmCharge">
                                            <a-select-option value="1">
                                              {{ $t('dataModel.editData.dataAlarmYes') }}</a-select-option>
                                              <a-select-option value="0">
                                                {{ $t('dataModel.editData.dataAlarmNo') }}</a-select-option>
                                              </a-select>
                                            </a-tooltip>
                                          </a-form-item>
                                          <template v-if="1==alarmStatus">
                                            <div>
                                              <a-form-item :label="$t('dataModel.AlarmLevel')">
                                                <a-select autocomplete="autocomplete" v-decorator="['AlarmLevel',{rules:[{required:true,message:$t('dataModel.AlarmLevel')}]}]">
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
                                                        <a-form-item :label="$t('dataModel.editData.AlarmMessage')">
                                                          <a-input autocomplete="autocomplete" v-decorator="['AlarmMessage',{rules:[{required:true,message:$t('dataModel.editData.AlarmMessage')}]}]">
                                                          </a-input>
                                                        </a-form-item>
                                                        <a-form-item :label="$t('dataModel.editData.AlarmClearMessage')">
                                                          <a-input autocomplete="autocomplete" v-decorator="['AlarmClearMessage',{rules:[{required:false,message:$t('dataModel.editData.AlarmClearMessage')}]}]">
                                                          </a-input>
                                                        </a-form-item>
                                                      </div>
                                                    </template>
                                                    <template v-if="0==alarmStatus">
                                                      <div>
                                                        <a-form-item :label="$t('dataModel.editData.dataRecord')">
                                                          <a-select autocomplete="autocomplete" v-decorator="['dataRecord',{rules:[{required:true,message:$t('dataModel.editData.dataRecord')}]}]" @change="recordCharge">
                                                            <a-select-option value="1" selectd="">
                                                              {{ $t('dataModel.editData.dataAlarmYes') }}</a-select-option>
                                                              <a-select-option value="0">
                                                                {{ $t('dataModel.editData.dataAlarmNo') }}</a-select-option>
                                                              </a-select>
                                                            </a-form-item>
                                                            <template v-if="recordStatus">
                                                              <div>
                                                                <a-form-item :label="$t('dataModel.dataRecordType')">
                                                                  <a-select autocomplete="autocomplete" v-decorator="['dataRecordType',{rules:[{required:true,message:$t('dataModel.dataRecordType')}],initialValue:'0'}]" @change="chargeDataRecordType">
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
                                                                        <a-form-item :label="0==DataRecordType?$t('dataModel.dataRecordChargeValue'):$t('dataModel.dataRecordChangeRateValue')">
                                                                          <a-input style="width: 100%" :min="1" autocomplete="autocomplete" v-decorator="['dataRecordChargeValue',{rules:[{required:true,message:$t('dataModel.dataRecordChargeValue')}]}]">
                                                                          </a-input>
                                                                        </a-form-item>
                                                                      </div>
                                                                    </template>
                                                                    <template v-if="recordStatus&amp;&amp;1==DataRecordType">
                                                                      <div>
                                                                        <a-form-item :label="$t('dataModel.editData.dataRecordTime')">
                                                                          <a-input-number style="width: 100%" :min="1" autocomplete="autocomplete" v-decorator="['dataRecordTime',{rules:[{required:true,message:$t('dataModel.editData.dataRecordTime')}]}]">
                                                                          </a-input-number>
                                                                        </a-form-item>
                                                                      </div>
                                                                    </template>
                                                                  </div>
                                                                </template>
                                                                <a-form-item :label="$t('dataModel.static.DataUnit')">
                                                                  <a-input autocomplete="autocomplete" v-decorator="['DataUnit',{rules:[{required:false,message:$t('dataModel.static.DataUnit'),whitespace:true}]}]">
                                                                  </a-input>
                                                                </a-form-item>
                                                                <a-form-item :label="$t('dataModel.DataAddCount')">
                                                                  <a-input autocomplete="autocomplete" v-decorator="['DataAddCount',{initialValue:'1',rules:[{required:true,message:$t('dataModel.DataAddCount'),whitespace:true}]}]">
                                                                  </a-input>
                                                                </a-form-item>
                                                                <a-form-item :label="$t('dataModel.static.DataDec')">
                                                                  <Mtextarea rows="2" :showWordLimit="true" :maxLength="100" :autoSize="false" v-decorator="['description',{rules:[{required:true,message:$t('dataModel.static.DataDec')}]}]" v-model="textAreValue">
                                                                  </Mtextarea>
                                                                </a-form-item>
                                                              </a-form>
                                                            </a-modal>
                                                            <a-modal :title="$t('dataModel.static.EditTitle')" v-model="editVisible" @ok="onEditSubmit">
                                                              <a-form :form="editForm" :label-col="{span:7}" :wrapper-col="{span:15}">
                                                                <a-alert style="margin-bottom: 24px" type="error" :closable="true" :message="error" showIcon="" v-show="error">
                                                                </a-alert>
                                                                <a-form-item :label="$t('dataModel.static.DataName')">
                                                                  <a-input autocomplete="autocomplete" v-decorator="['name',{rules:[{required:true,message:$t('dataModel.static.DataName'),whitespace:true}]}]">
                                                                  </a-input>
                                                                </a-form-item>
                                                                <a-form-item :label="$t('dataModel.static.DataType')">
                                                                  <a-select autocomplete="autocomplete" v-decorator="['DataType',{initialValue:'1',rules:[{required:true,message:$t('dataModel.static.DataType'),whitespace:true}]}]">
                                                                    <template v-for="item in DataTypeList">
                                                                      <a-select-option :value="item.value.toString()" :key="item.value">
                                                                        {{ $t(item.name) }}</a-select-option>
                                                                      </template>
                                                                    </a-select>
                                                                  </a-form-item>
                                                                  <a-form-item>
                                                                    <span slot="label">
                                                                      {{ $t('dataModel.static.DataDeviceType') }}
                                                                      <a-tooltip :title="$t('dataModel.static.DataDevicePublicTips')">
                                                                        <a-icon type="question-circle-o">
                                                                        </a-icon>
                                                                      </a-tooltip>
                                                                    </span>
                                                                    <a-select autocomplete="autocomplete" disabled="" v-decorator="['DataDeviceType',{initialValue:'158',rules:[{required:true,message:$t('dataModel.static.DataDeviceType'),whitespace:true}]}]">
                                                                      <template v-for="(item, index) in supportDeviceList">
                                                                        <a-select-option :value="item.type.toString()" :key="index">
                                                                          {{ $t(item.name) }}</a-select-option>
                                                                        </template>
                                                                      </a-select>
                                                                    </a-form-item>
                                                                    <a-form-item :label="$t('dataModel.static.DataDefaultValue')">
                                                                      <a-input autocomplete="autocomplete" v-decorator="['DataDefaultValue',{rules:[{required:true,message:$t('dataModel.static.DataDefaultValue'),whitespace:true,initialValue:162}]}]">
                                                                      </a-input>
                                                                    </a-form-item>
                                                                    <a-form-item :label="$t('dataModel.editData.dataAlarm')">
                                                                      <a-tooltip placement="top">
                                                                        <template slot="title">
                                                                          <span>
                                                                            {{ $t('dataModel.editData.dataAlarmTips') }}</span>
                                                                          </template>
                                                                          <a-select autocomplete="autocomplete" v-decorator="['dataAlarm',{rules:[{required:true,message:$t('dataModel.editData.dataAlarm')}]}]" @change="alarmCharge">
                                                                            <a-select-option value="1">
                                                                              {{ $t('dataModel.editData.dataAlarmYes') }}</a-select-option>
                                                                              <a-select-option value="0">
                                                                                {{ $t('dataModel.editData.dataAlarmNo') }}</a-select-option>
                                                                              </a-select>
                                                                            </a-tooltip>
                                                                          </a-form-item>
                                                                          <template v-if="1==alarmStatus">
                                                                            <div>
                                                                              <a-form-item :label="$t('dataModel.AlarmLevel')">
                                                                                <a-select autocomplete="autocomplete" v-decorator="['AlarmLevel',{rules:[{required:true,message:$t('dataModel.AlarmLevel')}]}]">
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
                                                                                        <a-form-item :label="$t('dataModel.editData.AlarmMessage')">
                                                                                          <a-input autocomplete="autocomplete" v-decorator="['AlarmMessage',{rules:[{required:true,message:$t('dataModel.editData.AlarmMessage')}]}]">
                                                                                          </a-input>
                                                                                        </a-form-item>
                                                                                        <a-form-item :label="$t('dataModel.editData.AlarmClearMessage')">
                                                                                          <a-input autocomplete="autocomplete" v-decorator="['AlarmClearMessage',{rules:[{required:false,message:$t('dataModel.editData.AlarmClearMessage')}]}]">
                                                                                          </a-input>
                                                                                        </a-form-item>
                                                                                      </div>
                                                                                    </template>
                                                                                    <template v-if="0==alarmStatus">
                                                                                      <div>
                                                                                        <a-form-item :label="$t('dataModel.editData.dataRecord')">
                                                                                          <a-select autocomplete="autocomplete" v-decorator="['dataRecord',{rules:[{required:true,message:$t('dataModel.editData.dataRecord')}]}]" @change="recordCharge">
                                                                                            <a-select-option value="1" selectd="">
                                                                                              {{ $t('dataModel.editData.dataAlarmYes') }}</a-select-option>
                                                                                              <a-select-option value="0">
                                                                                                {{ $t('dataModel.editData.dataAlarmNo') }}</a-select-option>
                                                                                              </a-select>
                                                                                            </a-form-item>
                                                                                            <template v-if="recordStatus">
                                                                                              <div>
                                                                                                <a-form-item :label="$t('dataModel.dataRecordType')">
                                                                                                  <a-select autocomplete="autocomplete" v-decorator="['dataRecordType',{rules:[{required:true,message:$t('dataModel.dataRecordType')}],initialValue:'0'}]" @change="chargeDataRecordType">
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
                                                                                                        <a-form-item :label="0==DataRecordType?$t('dataModel.dataRecordChargeValue'):$t('dataModel.dataRecordChangeRateValue')">
                                                                                                          <a-input style="width: 100%" :min="1" autocomplete="autocomplete" v-decorator="['dataRecordChargeValue',{rules:[{required:true,message:$t('dataModel.dataRecordChargeValue')}]}]">
                                                                                                          </a-input>
                                                                                                        </a-form-item>
                                                                                                      </div>
                                                                                                    </template>
                                                                                                    <template v-if="recordStatus&amp;&amp;1==DataRecordType">
                                                                                                      <div>
                                                                                                        <a-form-item :label="$t('dataModel.editData.dataRecordTime')">
                                                                                                          <a-input-number style="width: 100%" :min="1" autocomplete="autocomplete" v-decorator="['dataRecordTime',{rules:[{required:true,message:$t('dataModel.editData.dataRecordTime')}]}]">
                                                                                                          </a-input-number>
                                                                                                        </a-form-item>
                                                                                                      </div>
                                                                                                    </template>
                                                                                                  </div>
                                                                                                </template>
                                                                                                <a-form-item :label="$t('dataModel.static.DataUnit')">
                                                                                                  <a-input autocomplete="autocomplete" v-decorator="['DataUnit',{rules:[{required:false,message:$t('dataModel.static.DataUnit'),whitespace:true}]}]">
                                                                                                  </a-input>
                                                                                                </a-form-item>
                                                                                                <a-form-item :label="$t('dataModel.static.DataDec')">
                                                                                                  <Mtextarea rows="4" :showWordLimit="true" :maxLength="100" :autoSize="false" v-decorator="['description',{rules:[{required:true,message:$t('dataModel.static.DataDec')}]}]" v-model="textAreValue">
                                                                                                  </Mtextarea>
                                                                                                </a-form-item>
                                                                                              </a-form>
                                                                                            </a-modal>
                                                                                          </a-card>
</template>

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import * as staticDataApi from "@/api/services/StaticDataApi";
import * as monitorApi from "@/api/services/MonitorApi";
import TextareaWithCountComponent from "@/components/common/TextareaWithCount.vue";
export default defineLooseComponent({
  name: "StaticModel",
  data: function(this: any) {
    var componentInstance = this;
    return {
      pagination: {
        pageSize: 15,
        showSizeChanger: true
      },
      searchText: "",
      searchInput: null,
      searchedColumn: "",
      DataRecordType: 0,
      alarmStatus: 2,
      recordStatus: 0,
      messageShowLoad: false,
      advanced: true,
      refIconLoading: false,
      columns: [{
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
        onFilter: function(this: any, toLowerCaseValue?: any, nameValue?: any) {
          return nameValue.Name.toString().toLowerCase().includes(toLowerCaseValue.toLowerCase());
        },
        onFilterDropdownVisibleChange: function(this: any, itemValue?: any) {
          itemValue && setTimeout(function(this: any) {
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
      }],
      DataTypeList: [{
        name: this.$t("dataModel.static.DataTypeInt"),
        value: 1
      }, {
        name: this.$t("dataModel.static.DataTypeString"),
        value: 2
      }, {
        name: this.$t("dataModel.static.DataTypeDouble"),
        value: 3
      }, {
        name: this.$t("dataModel.static.DataTypeJson"),
        value: 4
      }],
      supportDeviceList: [],
      dataSource: [],
      selectedRows: [],
      addVisible: false,
      error: "",
      editUuid: "",
      editVisible: false,
      form: this.$form.createForm(this),
      editForm: this.$form.createForm(this),
      textAreValue: "",
      fieldValue: 1
    };
  },
  components: {
    Mtextarea: TextareaWithCountComponent
  },
  authorize: {
    deleteRecord: "delete"
  },
  mounted: function(this: any) {
    this.getSupportDevice();
    this.dataSource = [];
    this.getModelList();
  },
  activated: function(this: any) {
    this._hasBeenActivated && (this.dataSource = [], this.getModelList());
    this._hasBeenActivated = true;
  },
  created: function(this: any) {},
  methods: {
    handleSearch: function(this: any, currentValue?: any, fieldValue?: any, entryValue?: any) {
      fieldValue();
      this.searchText = currentValue[0];
      this.searchedColumn = entryValue;
    },
    handleReset: function(this: any, dataValue?: any) {
      dataValue();
      this.searchText = "";
    },
    recordCharge: function(this: any, optionValue?: any) {
      this.recordStatus = parseInt(optionValue);
    },
    chargeDataRecordType: function(this: any, inputValue?: any) {
      this.DataRecordType = parseInt(inputValue);
    },
    alarmCharge: function(this: any, resultValue?: any) {
      this.alarmStatus = parseInt(resultValue);
    },
    getSupportDevice: function(this: any) {
      var componentInstanceSecondary = this;
      monitorApi.supportDevice().then(function(this: any, response?: any) {
        for (var numericValue = 0; numericValue < response.data.list.length; numericValue++) response.data.list[numericValue].type != 7 && response.data.list[numericValue].type != 6 && componentInstanceSecondary.supportDeviceList.push(response.data.list[numericValue]);
        componentInstanceSecondary.supportDeviceList.push({
          name: "dataModel.static.DataDevicePublic",
          type: "158"
        });
      });
    },
    refresh: function(this: any) {
      this.refIconLoading = true;
      this.getModelList();
    },
    getModelList: function(this: any) {
      this.dataSource = [];
      var componentInstanceTertiary = this;
      this.messageShowLoad = true;
      staticDataApi.getStaticDataList({
        DisplayType: 1
      }).then(function(this: any, responseSecondary?: any) {
        var resultRecord: any = {};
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
    },
    deleteRecord: function(this: any, selectedValue?: any) {
      var uuidRecord: Record<string, any> = {
          uuid: selectedValue
        },
        componentInstanceQuaternary = this;
      staticDataApi.delStaticData(uuidRecord).then(function(this: any, responseTertiary?: any) {
        responseTertiary.data.code == 0 ? (componentInstanceQuaternary.dataSource = componentInstanceQuaternary.dataSource.filter(function(this: any, entryItem?: any) {
          return entryItem.key !== selectedValue;
        }), componentInstanceQuaternary.selectedRows = componentInstanceQuaternary.selectedRows.filter(function(this: any, entryItemSecondary?: any) {
          return entryItemSecondary.key !== selectedValue;
        })) : componentInstanceQuaternary.$message.error(componentInstanceQuaternary.$t("dataModel.modelBand"));
      });
    },
    onSubmit: function(this: any, event?: any) {
      var componentInstanceQuinary = this;
      event.preventDefault();
      this.form.validateFields(function(this: any, cellValue?: any) {
        if (!cellValue) {
          componentInstanceQuinary.logging = true;
          var entityRecord: Record<string, any> = {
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
    },
    onEditSubmit: function(this: any, eventInfo?: any) {
      var componentInstanceSenary = this;
      eventInfo.preventDefault();
      var componentInstanceSeptenary = this;
      this.editForm.validateFields(function(this: any, rowValue?: any) {
        if (!rowValue) {
          componentInstanceSenary.logging = true;
          var entityRecordSecondary: Record<string, any> = {
            name: componentInstanceSenary.editForm.getFieldValue("name"),
            DataDeviceType: parseInt(componentInstanceSenary.editForm.getFieldValue("DataDeviceType")),
            DataType: parseInt(componentInstanceSenary.editForm.getFieldValue("DataType")),
            DataDefaultValue: componentInstanceSenary.editForm.getFieldValue("DataDefaultValue"),
            DataUnit: componentInstanceSenary.editForm.getFieldValue("DataUnit"),
            DataDescription: componentInstanceSenary.editForm.getFieldValue("description")
          };
          componentInstanceSenary.alarmStatus == 1 ? (entityRecordSecondary.dataAlarm = parseInt(componentInstanceSenary.editForm.getFieldValue("dataAlarm")), entityRecordSecondary.AlarmLevel = parseInt(componentInstanceSenary.editForm.getFieldValue("AlarmLevel")), entityRecordSecondary.dataRecord = 0, entityRecordSecondary.AlarmMessage = componentInstanceSenary.editForm.getFieldValue("AlarmMessage"), entityRecordSecondary.AlarmClearMessage = componentInstanceSenary.editForm.getFieldValue("AlarmClearMessage")) : componentInstanceSenary.recordStatus == 1 ? (entityRecordSecondary.dataAlarm = 0, entityRecordSecondary.dataRecord = parseInt(componentInstanceSenary.editForm.getFieldValue("dataRecord")), entityRecordSecondary.RecordInterval = componentInstanceSenary.editForm.getFieldValue("dataRecordTime") ? parseInt(componentInstanceSenary.editForm.getFieldValue("dataRecordTime")) : 0, entityRecordSecondary.RecordType = componentInstanceSenary.editForm.getFieldValue("dataRecordType") ? parseInt(componentInstanceSenary.editForm.getFieldValue("dataRecordType")) : 0, entityRecordSecondary.RecordDataCharge = componentInstanceSenary.editForm.getFieldValue("dataRecordChargeValue") ? componentInstanceSenary.editForm.getFieldValue("dataRecordChargeValue").toString() : "") : (entityRecordSecondary.dataRecord = 0, entityRecordSecondary.dataAlarm = 0);
          var uuidRecordSecondary: Record<string, any> = {
            uuid: componentInstanceSeptenary.editUuid,
            Data: entityRecordSecondary
          };
          staticDataApi.editStaticData(uuidRecordSecondary).then(function(this: any, responseQuaternary?: any) {
            componentInstanceSeptenary.logging = false;
            responseQuaternary.data.code == 0 ? (componentInstanceSeptenary.$message.success(componentInstanceSeptenary.$t("dataModel.static.EditSuccess"), 2), componentInstanceSeptenary.getModelList(), componentInstanceSeptenary.editVisible = false) : responseQuaternary.data.code == 3001 ? componentInstanceSeptenary.$message.error(componentInstanceSeptenary.$t("dataModel.modelNameRepeat"), 2) : componentInstanceSeptenary.$message.error(componentInstanceSeptenary.$t("dataModel.static.EditFailed"), 2);
          });
        }
      });
    },
    addResponse: function(this: any, responseQuinary?: any) {
      this.logging = false;
      responseQuinary.data.code == 0 ? (this.$message.success(this.$t("dataModel.modelAddSuccess"), 3), this.getModelList(), this.addVisible = false) : responseQuinary.data.code == 3001 ? this.$message.error(this.$t("dataModel.modelNameRepeat"), 3) : this.$message.error(this.$t("dataModel.modelAddFailed"), 3);
    },
    handleMenuClick: function(this: any, recordItem?: any) {
      "delete" === recordItem.key && this.remove();
    },
    GoToEdit: function(this: any, recordData?: any) {
      this.editVisible = true;
      this.editUuid = recordData.key;
      var componentInstanceOctonary = this;
      this.alarmStatus = recordData.dataAlarm;
      this.recordStatus = recordData.dataRecord;
      this.DataRecordType = recordData.RecordType ? recordData.RecordType : 0;
      this.$message.loading(this.$t("monitor.loading"), 0.2);
      setTimeout(function(this: any) {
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
  }
});
</script>
<style src="@/styles/views/system/SystemData.css"></style>


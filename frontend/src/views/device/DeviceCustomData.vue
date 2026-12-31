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
          <template v-for="(item, index) in columns">
            <template :slot="item.slotName">
              <span :key="index">
                {{ $t(item.slotName) }}</span>
              </template>
            </template>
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
                          <a-modal :title="$t('configComponent.video.AddVideo')" v-drag-modal v-model="addVisible" @ok="addCustomData">
                            <a-form :form="form" :label-col="{span:7}" :wrapper-col="{span:15}">
                              <a-alert style="margin-bottom: 24px" type="error" :closable="true" :message="error" showIcon="" v-show="error">
                              </a-alert>
                              <a-form-item :label="$t('dataModel.static.DataName')">
                                <a-input autocomplete="autocomplete" v-decorator="['name',{rules:[{required:true,validator:isValidateTxtNonSpec,message:$t('device.deviceNameVal'),whitespace:true}]}]">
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
                                <a-form-item :label="$t('dataModel.CustomData.DataFrom')">
                                  <a-input v-decorator="['DataFrom',{rules:[{required:true,message:$t('dataModel.static.DataType'),whitespace:true}]}]">
                                    <a-tooltip placement="top" slot="addonAfter">
                                      <template slot="title">
                                        <span>
                                          {{ $t('displayConfig.Properties.SelectValue') }}</span>
                                        </template>
                                        <icon-font type="icon-xuanzeshuju" @click="ShowDeviceDataModel()">
                                        </icon-font>
                                      </a-tooltip>
                                    </a-input>
                                  </a-form-item>
                                  <a-form-item :label="$t('dataModel.modbusModel.ConversionExpression')">
                                    <a-tooltip placement="top">
                                      <template slot="title">
                                        <span>
                                          {{ $t('dataModel.CustomData.ExpressTips') }}</span>
                                        </template>
                                        <a-input autocomplete="autocomplete" v-decorator="['ConversionExpression',{rules:[{required:true,message:$t('dataModel.modbusModel.ConversionExpression')}]}]">
                                        </a-input>
                                      </a-tooltip>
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
                                                                      <div :span="12">
                                                                        <a-form-item :label="$t('dataModel.dataRecordChargeValue')">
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
                                                                  <a-input autocomplete="autocomplete" v-decorator="['name',{rules:[{required:true,validator:isValidateTxtNonSpec,message:$t('device.deviceNameVal'),whitespace:true}]}]">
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
                                                                  <a-form-item :label="$t('dataModel.CustomData.DataFrom')">
                                                                    <a-input disabled="" v-decorator="['DataFrom',{rules:[{required:true,message:$t('dataModel.static.DataType'),whitespace:true}]}]">
                                                                      <a-tooltip placement="top" slot="addonAfter">
                                                                        <template slot="title">
                                                                          <span>
                                                                            {{ $t('displayConfig.Properties.SelectValue') }}</span>
                                                                          </template>
                                                                          <icon-font type="icon-xuanzeshuju" @click="ShowDeviceDataModel()">
                                                                          </icon-font>
                                                                        </a-tooltip>
                                                                      </a-input>
                                                                    </a-form-item>
                                                                    <a-form-item :label="$t('dataModel.modbusModel.ConversionExpression')">
                                                                      <a-tooltip placement="top">
                                                                        <template slot="title">
                                                                          <span>
                                                                            {{ $t('dataModel.CustomData.ExpressTips') }}</span>
                                                                          </template>
                                                                          <a-input autocomplete="autocomplete" v-decorator="['ConversionExpression',{rules:[{required:true,message:$t('dataModel.modbusModel.ConversionExpression')}]}]">
                                                                          </a-input>
                                                                        </a-tooltip>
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
                                                                                              <device-data-model ref="deviceDataModel" @onSelectDataModel="onSelectData">
                                                                                              </device-data-model>
                                                                                            </a-card>
</template>

<script>import * as customDataApi from "@/api/services/CustomDataApi";
import * as monitorApi from "@/api/services/MonitorApi";
import TextareaWithCountComponent from "@/components/common/TextareaWithCount.vue";
import DeviceDataModelComponent from "@/components/device/DeviceDataModel.vue";
import * as componentNormalizer from "@/utils/modules/ComponentNormalizer";
export default {
  name: "CustomDataModel",
  data: function () {
    var componentInstance = this;
    return {
      pagination: {
        pageSize: 15,
        showSizeChanger: true
      },
      DataRecordType: 0,
      DataFromInfo: {
        DeviceSN: "",
        IsDevice: false,
        name: this.$t("dataModel.custom.powerOnOff"),
        uuid: ""
      },
      searchText: "",
      searchInput: null,
      searchedColumn: "",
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
        onFilter: function (toLowerCaseValue, recordItemSecondary) {
          return recordItemSecondary.name.toString().toLowerCase().includes(toLowerCaseValue.toLowerCase());
        },
        onFilterDropdownVisibleChange: function (itemValue) {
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
      }],
      DataTypeList: [{
        name: this.$t("dataModel.static.DataTypeBool"),
        value: 2
      }, {
        name: this.$t("dataModel.static.DataTypeBit"),
        value: 3
      }, {
        name: this.$t("dataModel.static.DataTypeInt"),
        value: 1
      }, {
        name: this.$t("dataModel.static.DataTypeDouble"),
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
    Mtextarea: TextareaWithCountComponent,
    deviceDataModel: DeviceDataModelComponent
  },
  authorize: {
    deleteRecord: "delete"
  },
  mounted: function () {},
  activated: function () {
    this._hasBeenActivated && (this.dataSource = [], this.getModelList());
    this._hasBeenActivated = true;
  },
  created: function () {
    this.getSupportDevice();
    this.dataSource = [];
    this.getModelList();
  },
  methods: {
    isSpec: function (currentValue) {
      return /[~!@#$%^&*<>|'-]/gi.test(currentValue);
    },
    isValidateTxtNonSpec: function (fieldValue, charAtValue, entryValue) {
      if (null != charAtValue && "" !== charAtValue) {
        var charAtValueSecondary = charAtValue.charAt(0);
        this.isSpec(charAtValue) || -1 !== charAtValue.indexOf(" ") || !isNaN(parseFloat(charAtValueSecondary)) && isFinite(charAtValueSecondary) ? entryValue(new Error(this.$t("status.noSpecialCharOrSpace"))) : entryValue();
      } else entryValue();
    },
    handleSearch: function (dataValue, optionValue, inputValue) {
      optionValue();
      this.searchText = dataValue[0];
      this.searchedColumn = inputValue;
    },
    handleReset: function (resultValue) {
      resultValue();
      this.searchText = "";
    },
    chargeDataRecordType: function (selectedValue) {
      this.DataRecordType = parseInt(selectedValue);
    },
    alarmCharge: function (cellValue) {
      this.alarmStatus = parseInt(cellValue);
    },
    recordCharge: function (rowValue) {
      this.recordStatus = parseInt(rowValue);
    },
    getSupportDevice: function () {
      var componentInstanceSecondary = this;
      monitorApi.supportDevice().then(function (response) {
        componentInstanceSecondary.supportDeviceList = response.data.list;
        componentInstanceSecondary.supportDeviceList.push({
          name: "dataModel.static.DataDevicePublic",
          type: "158"
        });
      });
    },
    refresh: function () {
      this.refIconLoading = true;
      this.getModelList();
    },
    getModelList: function () {
      this.dataSource = [];
      var componentInstanceTertiary = this;
      this.messageShowLoad = true;
      customDataApi.getCustomDataList({
        DisplayType: 1
      }).then(function (responseSecondary) {
        var resultRecord = {};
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
    },
    deleteRecord: function (payloadValue) {
      var uuidRecord = {
          uuid: payloadValue
        },
        componentInstanceQuaternary = this;
      customDataApi.delCustomData(uuidRecord).then(function (responseTertiary) {
        responseTertiary.data.code == 0 ? (componentInstanceQuaternary.dataSource = componentInstanceQuaternary.dataSource.filter(function (entryItem) {
          return entryItem.key !== payloadValue;
        }), componentInstanceQuaternary.selectedRows = componentInstanceQuaternary.selectedRows.filter(function (entryItemSecondary) {
          return entryItemSecondary.key !== payloadValue;
        })) : componentInstanceQuaternary.$message.error(componentInstanceQuaternary.$t("dataModel.modelBand"));
      });
    },
    addCustomData: function (event) {
      var componentInstanceQuinary = this;
      event.preventDefault();
      this.form.validateFields(function (fieldValueSecondary) {
        if (!fieldValueSecondary) {
          componentInstanceQuinary.logging = true;
          var nameRecord = {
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
    },
    onEditSubmit: function (eventInfo) {
      var componentInstanceSenary = this;
      eventInfo.preventDefault();
      var componentInstanceSeptenary = this;
      this.editForm.validateFields(function (fieldValueTertiary) {
        if (!fieldValueTertiary) {
          componentInstanceSenary.logging = true;
          var nameRecordSecondary = {
            Name: componentInstanceSenary.editForm.getFieldValue("name"),
            DataType: parseInt(componentInstanceSenary.editForm.getFieldValue("DataType")),
            DataDefaultValue: componentInstanceSenary.editForm.getFieldValue("DataDefaultValue"),
            unit: componentInstanceSenary.editForm.getFieldValue("DataUnit"),
            DataFromName: componentInstanceSenary.editForm.getFieldValue("DataFrom"),
            conversionExpression: componentInstanceSenary.editForm.getFieldValue("ConversionExpression"),
            DataDescription: componentInstanceSenary.editForm.getFieldValue("description")
          };
          componentInstanceSenary.alarmStatus == 1 ? (nameRecordSecondary.dataAlarm = parseInt(componentInstanceSenary.editForm.getFieldValue("dataAlarm")), nameRecordSecondary.AlarmLevel = parseInt(componentInstanceSenary.editForm.getFieldValue("AlarmLevel")), nameRecordSecondary.dataRecord = 0, nameRecordSecondary.AlarmMessage = componentInstanceSenary.editForm.getFieldValue("AlarmMessage"), nameRecordSecondary.AlarmClearMessage = componentInstanceSenary.editForm.getFieldValue("AlarmClearMessage")) : componentInstanceSenary.recordStatus == 1 ? (nameRecordSecondary.dataAlarm = 0, nameRecordSecondary.dataRecord = parseInt(componentInstanceSenary.editForm.getFieldValue("dataRecord")), nameRecordSecondary.recordInterval = componentInstanceSenary.editForm.getFieldValue("dataRecordTime") ? parseInt(componentInstanceSenary.editForm.getFieldValue("dataRecordTime")) : 0, nameRecordSecondary.RecordType = componentInstanceSenary.editForm.getFieldValue("dataRecordType") ? parseInt(componentInstanceSenary.editForm.getFieldValue("dataRecordType")) : 0, nameRecordSecondary.RecordDataCharge = componentInstanceSenary.editForm.getFieldValue("dataRecordChargeValue") ? componentInstanceSenary.editForm.getFieldValue("dataRecordChargeValue").toString() : "") : (nameRecordSecondary.dataRecord = 0, nameRecordSecondary.dataAlarm = 0);
          var uuidRecordSecondary = {
            uuid: componentInstanceSeptenary.editUuid,
            Data: nameRecordSecondary
          };
          customDataApi.editCustomData(uuidRecordSecondary).then(function (responseQuaternary) {
            componentInstanceSeptenary.logging = false;
            responseQuaternary.data.code == 0 ? (componentInstanceSeptenary.$message.success(componentInstanceSeptenary.$t("dataModel.static.EditSuccess"), 2), componentInstanceSeptenary.getModelList(), componentInstanceSeptenary.editVisible = false) : responseQuaternary.data.code == 3001 ? componentInstanceSeptenary.$message.error(componentInstanceSeptenary.$t("dataModel.modelNameRepeat"), 2) : componentInstanceSeptenary.$message.error(componentInstanceSeptenary.$t("dataModel.static.EditFailed"), 2);
          });
        }
      });
    },
    addResponse: function (responseQuinary) {
      this.logging = false;
      responseQuinary.data.code == 0 ? (this.$message.success(this.$t("dataModel.modelAddSuccess"), 3), this.getModelList(), this.addVisible = false) : responseQuinary.data.code == 3001 ? this.$message.error(this.$t("dataModel.modelNameRepeat"), 3) : this.$message.error(this.$t("dataModel.modelAddFailed"), 3);
    },
    handleMenuClick: function (recordData) {
      "delete" === recordData.key && this.remove();
    },
    GoToEdit: function (recordItem) {
      this.editVisible = true;
      this.editUuid = recordItem.key;
      var componentInstanceOctonary = this;
      this.$message.loading(this.$t("monitor.loading"), 0.2);
      this.alarmStatus = recordItem.tag.dataAlarm;
      this.recordStatus = recordItem.tag.dataRecord;
      this.DataRecordType = recordItem.tag.RecordType ? recordItem.tag.RecordType : 0;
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
    },
    onSelectData: function (recordInfo) {
      this.DataFromInfo.DeviceSN = recordInfo.DeviceSN;
      this.DataFromInfo.IsDevice = recordInfo.IsDevice;
      this.DataFromInfo.DataUuid = recordInfo.uuid;
      this.DataFromInfo.DeviceType = recordInfo.DeviceType;
      this.DataFromInfo.selectDataModelUUid = recordInfo.selectDataModelUUid;
      -1 != recordInfo.DeviceType ? this.form.setFieldsValue({
        DataFrom: recordInfo.name
      }) : this.$message.error(this.$t("dataModel.CustomData.DataErrorTips"), 3);
    },
    ShowDeviceDataModel: function (fieldValueQuaternary, fieldValueQuinary) {
      this.$refs.deviceDataModel.showDataModal();
    }
  }
};</script>
<style>
.week-mode[data-v-b9c09c60]{overflow:hidden;-webkit-filter:invert(80%);filter:invert(80%)}.beauty-scroll[data-v-b9c09c60]{-ms-overflow-style:none;position:relative}.beauty-scroll[data-v-b9c09c60]::-webkit-scrollbar{width:3px;height:1px}.beauty-scroll[data-v-b9c09c60]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.beauty-scroll[data-v-b9c09c60]::-webkit-scrollbar-track{-webkit-box-shadow:inset 0 0 1px rgba(0,0,0,0);border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-b9c09c60],.ant-select-dropdown-menu[data-v-b9c09c60],.ant-select-tree[data-v-b9c09c60]{-ms-overflow-style:none}.ant-cascader-menu[data-v-b9c09c60]::-webkit-scrollbar,.ant-select-dropdown-menu[data-v-b9c09c60]::-webkit-scrollbar,.ant-select-tree[data-v-b9c09c60]::-webkit-scrollbar{width:3px;height:1px}.ant-cascader-menu[data-v-b9c09c60]::-webkit-scrollbar-thumb,.ant-select-dropdown-menu[data-v-b9c09c60]::-webkit-scrollbar-thumb,.ant-select-tree[data-v-b9c09c60]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.ant-cascader-menu[data-v-b9c09c60]::-webkit-scrollbar-track,.ant-select-dropdown-menu[data-v-b9c09c60]::-webkit-scrollbar-track,.ant-select-tree[data-v-b9c09c60]::-webkit-scrollbar-track{border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-b9c09c60]::-webkit-scrollbar-button,.ant-select-dropdown-menu[data-v-b9c09c60]::-webkit-scrollbar-button,.ant-select-tree[data-v-b9c09c60]::-webkit-scrollbar-button{display:none;width:0;height:0}.split-right[data-v-b9c09c60]:not(:last-child){border-right:1px solid rgba(98,98,98,.2)}.disabled[data-v-b9c09c60]{cursor:not-allowed;color:rgba(0,0,0,.25);pointer-events:none}#nprogress[data-v-b9c09c60]{pointer-events:none}#nprogress .bar[data-v-b9c09c60]{background:#13c2c2;position:fixed;z-index:1031;top:0;left:0;width:100%;height:2px}#nprogress .peg[data-v-b9c09c60]{display:block;position:absolute;right:0;width:100px;height:100%;-webkit-box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;opacity:1;-webkit-transform:rotate(3deg) translateY(-4px);transform:rotate(3deg) translateY(-4px)}#nprogress .spinner[data-v-b9c09c60]{display:block;position:fixed;z-index:1031;top:15px;right:15px}#nprogress .spinner-icon[data-v-b9c09c60]{width:18px;height:18px;-webkit-box-sizing:border-box;box-sizing:border-box;border:2px solid transparent;border-top-color:#13c2c2;border-left-color:#13c2c2;border-radius:50%;-webkit-animation:nprogress-spinner-b9c09c60 .4s linear infinite;animation:nprogress-spinner-b9c09c60 .4s linear infinite}.nprogress-custom-parent[data-v-b9c09c60]{overflow:hidden;position:relative}.nprogress-custom-parent #nprogress .bar[data-v-b9c09c60],.nprogress-custom-parent #nprogress .spinner[data-v-b9c09c60]{position:absolute}@-webkit-keyframes nprogress-spinner-b9c09c60{0%{-webkit-transform:rotate(0deg)}to{-webkit-transform:rotate(1turn)}}@keyframes nprogress-spinner-b9c09c60{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}}.textarea-wrapper[data-v-b9c09c60]{position:relative;display:block}.textarea-wrapper .m-textarea[data-v-b9c09c60]{padding:8px 12px;height:100%}.textarea-wrapper .m-count[data-v-b9c09c60]{color:#808080;background:#fff;position:absolute;font-size:12px;bottom:8px;right:12px}.week-mode[data-v-2d9aeda2]{overflow:hidden;-webkit-filter:invert(80%);filter:invert(80%)}.beauty-scroll[data-v-2d9aeda2]{-ms-overflow-style:none;position:relative}.beauty-scroll[data-v-2d9aeda2]::-webkit-scrollbar{width:3px;height:1px}.beauty-scroll[data-v-2d9aeda2]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.beauty-scroll[data-v-2d9aeda2]::-webkit-scrollbar-track{-webkit-box-shadow:inset 0 0 1px rgba(0,0,0,0);border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-2d9aeda2],.ant-select-dropdown-menu[data-v-2d9aeda2],.ant-select-tree[data-v-2d9aeda2]{-ms-overflow-style:none}.ant-cascader-menu[data-v-2d9aeda2]::-webkit-scrollbar,.ant-select-dropdown-menu[data-v-2d9aeda2]::-webkit-scrollbar,.ant-select-tree[data-v-2d9aeda2]::-webkit-scrollbar{width:3px;height:1px}.ant-cascader-menu[data-v-2d9aeda2]::-webkit-scrollbar-thumb,.ant-select-dropdown-menu[data-v-2d9aeda2]::-webkit-scrollbar-thumb,.ant-select-tree[data-v-2d9aeda2]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.ant-cascader-menu[data-v-2d9aeda2]::-webkit-scrollbar-track,.ant-select-dropdown-menu[data-v-2d9aeda2]::-webkit-scrollbar-track,.ant-select-tree[data-v-2d9aeda2]::-webkit-scrollbar-track{border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-2d9aeda2]::-webkit-scrollbar-button,.ant-select-dropdown-menu[data-v-2d9aeda2]::-webkit-scrollbar-button,.ant-select-tree[data-v-2d9aeda2]::-webkit-scrollbar-button{display:none;width:0;height:0}.split-right[data-v-2d9aeda2]:not(:last-child){border-right:1px solid rgba(98,98,98,.2)}.disabled[data-v-2d9aeda2]{cursor:not-allowed;color:rgba(0,0,0,.25);pointer-events:none}#nprogress[data-v-2d9aeda2]{pointer-events:none}#nprogress .bar[data-v-2d9aeda2]{background:#13c2c2;position:fixed;z-index:1031;top:0;left:0;width:100%;height:2px}#nprogress .peg[data-v-2d9aeda2]{display:block;position:absolute;right:0;width:100px;height:100%;-webkit-box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;opacity:1;-webkit-transform:rotate(3deg) translateY(-4px);transform:rotate(3deg) translateY(-4px)}#nprogress .spinner[data-v-2d9aeda2]{display:block;position:fixed;z-index:1031;top:15px;right:15px}#nprogress .spinner-icon[data-v-2d9aeda2]{width:18px;height:18px;-webkit-box-sizing:border-box;box-sizing:border-box;border:2px solid transparent;border-top-color:#13c2c2;border-left-color:#13c2c2;border-radius:50%;-webkit-animation:nprogress-spinner-2d9aeda2 .4s linear infinite;animation:nprogress-spinner-2d9aeda2 .4s linear infinite}.nprogress-custom-parent[data-v-2d9aeda2]{overflow:hidden;position:relative}.nprogress-custom-parent #nprogress .bar[data-v-2d9aeda2],.nprogress-custom-parent #nprogress .spinner[data-v-2d9aeda2]{position:absolute}@-webkit-keyframes nprogress-spinner-2d9aeda2{0%{-webkit-transform:rotate(0deg)}to{-webkit-transform:rotate(1turn)}}@keyframes nprogress-spinner-2d9aeda2{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}}[data-v-2d9aeda2] .search{margin-bottom:54px}[data-v-2d9aeda2] .fold{width:calc(100% - 216px);display:inline-block}[data-v-2d9aeda2] .operator{margin-bottom:18px}@media screen and (max-width:900px){.fold[data-v-2d9aeda2]{width:100%}}[data-v-2d9aeda2] .ant-form-item{margin-bottom:10px}[data-v-2d9aeda2] .ant-table-thead>tr>th{padding:10px 10px;overflow-wrap:break-word}[data-v-2d9aeda2] .ant-table-tbody>tr>td{padding:7px 5px;overflow-wrap:break-word}[data-v-2d9aeda2] .ant-table-thead>tr>th{color:#909399;font-weight:500;text-align:left;-webkit-transition:background .3s ease;transition:background .3s ease}
</style>

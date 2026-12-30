<template>
<a-card>
  <a-space class="operator">
    <a-button type="primary" icon="plus" @click="(clickEvent) => { addVisible=true; }">
      {{ $t("dataModel.newModel") }}</a-button>
      <a-button type="default" icon="sync" :loading="refIconLoading" @click="(clickEvent2) => (refresh())">
        {{ $t("dataModel.refModel") }}</a-button>
      </a-space>
      <a-spin :spinning="messageShowLoad" tip="Loading..." style="padding: 1px">
        <a-table rowKey="no" :pagination="pagination" :columns="columns" :data-source="dataSource">
          <template v-for="(vforEvent, vforEvent2) in columns">
            <template>
              <span :key="vforEvent2">
                {{ $t(vforEvent.slotName) }}</span>
              </template>
            </template>
            <template #filterDropdown="slotScope">
              <div style="padding: 8px">
                <a-input :placeholder="'Search '.concat(slotScope.column.dataIndex)" :value="(slotScope.selectedKeys || [])[0]" v-ant-ref="function(vantrefEvent){return searchInput=vantrefEvent;}" style="width: 188px; margin-bottom: 8px; display: block" @change="(changeEvent) => (slotScope.setSelectedKeys([changeEvent.target.value]))" @pressEnter="() => (handleSearch(slotScope.selectedKeys, slotScope.confirm, slotScope.column.dataIndex))">
                </a-input>
                <a-button type="primary" icon="search" size="small" style="width: 90px; margin-right: 8px" @click="() => (handleSearch(slotScope.selectedKeys, slotScope.confirm, slotScope.column.dataIndex))">
                  {{ " "+$t("readData.Search")+" " }}</a-button>
                  <a-button size="small" style="width: 90px" @click="() => (handleReset(slotScope.clearFilters))">
                    {{ " "+$t("readData.Reset")+" " }}</a-button>
                  </div>
                </template>
                <template #filterIcon="slotScope">
                  <a-icon :style="{color:slotScope?'#108ee9':void 0}" type="search">
                  </a-icon>
                </template>
                <template #Name="slotScope">
                  <template v-if="searchText&&searchedColumn==='Name'">
                    <span>
                      <template v-for="(vforEvent3, vforEvent4) in slotScope.toString().split(new RegExp('(?<='.concat(searchText,')|(?=').concat(searchText,')'),'i'))">
                        <template v-if="vforEvent3.toLowerCase()===searchText.toLowerCase()">
                          <mark :key="vforEvent4" class="highlight">
                            {{ $t(vforEvent3) }}</mark>
                          </template>
                          <template v-else>
                            {{ $t(vforEvent3) }}</template>
                          </template>
                        </span>
                      </template>
                      <template v-else>
                        {{ " "+$t(slotScope)+" " }}</template>
                      </template>
                      <template #DataType="slotScope">
                        <div>
                          <template v-for="(vforEvent5, vforEvent6) in DataTypeList">
                            <template v-if="vforEvent5.value===slotScope">
                              <span :key="vforEvent6" class="highlight">
                                {{ " "+vforEvent5.name+" " }}</span>
                              </template>
                              <template v-else>
                              </template>
                            </template>
                          </div>
                        </template>
                        <template #DataDeviceType="slotScope">
                          <div>
                            <template v-for="(vforEvent7, vforEvent8) in supportDeviceList">
                              <template v-if="vforEvent7.type==slotScope">
                                <span :key="vforEvent8" class="highlight">
                                  {{ " "+$t(vforEvent7.name)+" " }}</span>
                                </template>
                                <template v-else>
                                </template>
                              </template>
                            </div>
                          </template>
                          <template #action="slotScope">
                            <div>
                              <a style="color: #13C2C2" @click="(clickEvent3) => (GoToEdit(slotData))">
                                <a-icon type="edit">
                                </a-icon>
                                {{ $t("dataModel.modelDetail") }}</a>
                                |
                                <a-popconfirm :title="$t('dataModel.deleteConfirm')" @confirm="(confirmEvent) => (deleteRecord(slotData.key))">
                                  <a-icon slot="icon" type="question-circle-o" style="color: red">
                                  </a-icon>
                                  <a-icon type="delete" theme="twoTone" two-tone-color="#eb2f96">
                                  </a-icon>
                                  <a style="color: #eb2f96">
                                    {{ $t("dataModel.delete") }}</a>
                                  </a-popconfirm>
                                </div>
                              </template>
                            </a-table>
                          </a-spin>
                          <a-modal :title="$t('configComponent.video.AddVideo')" v-model="addVisible" v-drag-modal="" @ok="addCustomData">
                            <a-form :form="form" :label-col="{span:7}" :wrapper-col="{span:15}">
                              <a-alert type="error" :closable="true" :message="error" showIcon="" v-show="error" style="margin-bottom: 24px">
                              </a-alert>
                              <a-form-item :label="$t('dataModel.static.DataName')">
                                <a-input autocomplete="autocomplete" v-decorator="['name',{rules:[{required:true,validator:isValidateTxtNonSpec,message:$t('device.deviceNameVal'),whitespace:true}]}]">
                                </a-input>
                              </a-form-item>
                              <a-form-item :label="$t('dataModel.static.DataType')">
                                <a-select autocomplete="autocomplete" v-decorator="['DataType',{initialValue:'1',rules:[{required:true,message:$t('dataModel.static.DataType'),whitespace:true}]}]">
                                </a-select>
                              </a-form-item>
                              <a-form-item :label="$t('dataModel.CustomData.DataFrom')">
                                <a-input v-decorator="['DataFrom',{rules:[{required:true,message:$t('dataModel.static.DataType'),whitespace:true}]}]">
                                  <a-tooltip slot="addonAfter" placement="top">
                                    <template>
                                      <span>
                                        {{ $t("displayConfig.Properties.SelectValue") }}</span>
                                      </template>
                                      <icon-font type="icon-xuanzeshuju" @click="(clickEvent4) => (ShowDeviceDataModel())">
                                      </icon-font>
                                    </a-tooltip>
                                  </a-input>
                                </a-form-item>
                                <a-form-item :label="$t('dataModel.modbusModel.ConversionExpression')">
                                  <a-tooltip placement="top">
                                    <template>
                                      <span>
                                        {{ $t("dataModel.CustomData.ExpressTips") }}</span>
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
                                      <template>
                                        <span>
                                          {{ $t("dataModel.editData.dataAlarmTips") }}</span>
                                        </template>
                                        <a-select autocomplete="autocomplete" v-decorator="['dataAlarm',{rules:[{required:true,message:$t('dataModel.editData.dataAlarm')}]}]" @change="alarmCharge">
                                          <a-select-option value="1">
                                            {{ $t("dataModel.editData.dataAlarmYes") }}</a-select-option>
                                            <a-select-option value="0">
                                              {{ $t("dataModel.editData.dataAlarmNo") }}</a-select-option>
                                            </a-select>
                                          </a-tooltip>
                                        </a-form-item>
                                        <template v-if="1==alarmStatus">
                                          <div>
                                            <a-form-item :label="$t('dataModel.AlarmLevel')">
                                              <a-select autocomplete="autocomplete" v-decorator="['AlarmLevel',{rules:[{required:true,message:$t('dataModel.AlarmLevel')}]}]">
                                                <a-select-option value="0">
                                                  {{ $t("dataModel.alarm.Tips") }}</a-select-option>
                                                  <a-select-option value="1">
                                                    {{ $t("dataModel.alarm.Minor") }}</a-select-option>
                                                    <a-select-option value="2">
                                                      {{ $t("dataModel.alarm.Importance") }}</a-select-option>
                                                      <a-select-option value="3">
                                                        {{ $t("dataModel.alarm.Urgency") }}</a-select-option>
                                                        <a-select-option value="4">
                                                          {{ $t("dataModel.alarm.Deadly") }}</a-select-option>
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
                                                  <template v-else>
                                                  </template>
                                                  <template v-if="0==alarmStatus">
                                                    <div>
                                                      <a-form-item :label="$t('dataModel.editData.dataRecord')">
                                                        <a-select autocomplete="autocomplete" v-decorator="['dataRecord',{rules:[{required:true,message:$t('dataModel.editData.dataRecord')}]}]" @change="recordCharge">
                                                          <a-select-option value="1" selectd="">
                                                            {{ $t("dataModel.editData.dataAlarmYes") }}</a-select-option>
                                                            <a-select-option value="0">
                                                              {{ $t("dataModel.editData.dataAlarmNo") }}</a-select-option>
                                                            </a-select>
                                                          </a-form-item>
                                                          <template v-if="recordStatus">
                                                            <div>
                                                              <a-form-item :label="$t('dataModel.dataRecordType')">
                                                                <a-select autocomplete="autocomplete" v-decorator="['dataRecordType',{rules:[{required:true,message:$t('dataModel.dataRecordType')}],initialValue:'0'}]" @change="chargeDataRecordType">
                                                                  <a-select-option value="1">
                                                                    {{ $t("dataModel.dataRecordTimely") }}</a-select-option>
                                                                    <a-select-option value="0">
                                                                      {{ $t("dataModel.dataRecordCharge") }}</a-select-option>
                                                                      <a-select-option value="2">
                                                                        {{ $t("dataModel.dataRecordNow") }}</a-select-option>
                                                                        <a-select-option value="3">
                                                                          {{ $t("dataModel.dataRecordChangeRate") }}</a-select-option>
                                                                        </a-select>
                                                                      </a-form-item>
                                                                    </div>
                                                                  </template>
                                                                  <template v-else>
                                                                  </template>
                                                                  <template v-if="!recordStatus||0!=DataRecordType&&3!=DataRecordType">
                                                                  </template>
                                                                  <template v-else>
                                                                    <div span="12">
                                                                      <a-form-item :label="$t('dataModel.dataRecordChargeValue')">
                                                                        <a-input min="1" autocomplete="autocomplete" v-decorator="['dataRecordChargeValue',{rules:[{required:true,message:$t('dataModel.dataRecordChargeValue')}]}]" style="width: 100%">
                                                                        </a-input>
                                                                      </a-form-item>
                                                                    </div>
                                                                  </template>
                                                                  <template v-if="recordStatus&&1==DataRecordType">
                                                                    <div>
                                                                      <a-form-item :label="$t('dataModel.editData.dataRecordTime')">
                                                                        <a-input-number min="1" autocomplete="autocomplete" v-decorator="['dataRecordTime',{rules:[{required:true,message:$t('dataModel.editData.dataRecordTime')}]}]" style="width: 100%">
                                                                        </a-input-number>
                                                                      </a-form-item>
                                                                    </div>
                                                                  </template>
                                                                  <template v-else>
                                                                  </template>
                                                                </div>
                                                              </template>
                                                              <template v-else>
                                                              </template>
                                                              <a-form-item :label="$t('dataModel.static.DataUnit')">
                                                                <a-input autocomplete="autocomplete" v-decorator="['DataUnit',{rules:[{required:false,message:$t('dataModel.static.DataUnit'),whitespace:true}]}]">
                                                                </a-input>
                                                              </a-form-item>
                                                              <a-form-item :label="$t('dataModel.static.DataDec')">
                                                                <Mtextarea rows="2" :showWordLimit="true" maxLength="100" :autoSize="false" v-model="textAreValue" v-decorator="['description',{rules:[{required:true,message:$t('dataModel.static.DataDec')}]}]">
                                                                </Mtextarea>
                                                              </a-form-item>
                                                            </a-form>
                                                          </a-modal>
                                                          <a-modal :title="$t('dataModel.static.EditTitle')" v-model="editVisible" @ok="onEditSubmit">
                                                            <a-form :form="editForm" :label-col="{span:7}" :wrapper-col="{span:15}">
                                                              <a-alert type="error" :closable="true" :message="error" showIcon="" v-show="error" style="margin-bottom: 24px">
                                                              </a-alert>
                                                              <a-form-item :label="$t('dataModel.static.DataName')">
                                                                <a-input autocomplete="autocomplete" v-decorator="['name',{rules:[{required:true,validator:isValidateTxtNonSpec,message:$t('device.deviceNameVal'),whitespace:true}]}]">
                                                                </a-input>
                                                              </a-form-item>
                                                              <a-form-item :label="$t('dataModel.static.DataType')">
                                                                <a-select autocomplete="autocomplete" v-decorator="['DataType',{initialValue:'1',rules:[{required:true,message:$t('dataModel.static.DataType'),whitespace:true}]}]">
                                                                </a-select>
                                                              </a-form-item>
                                                              <a-form-item :label="$t('dataModel.CustomData.DataFrom')">
                                                                <a-input disabled="" v-decorator="['DataFrom',{rules:[{required:true,message:$t('dataModel.static.DataType'),whitespace:true}]}]">
                                                                  <a-tooltip slot="addonAfter" placement="top">
                                                                    <template>
                                                                      <span>
                                                                        {{ $t("displayConfig.Properties.SelectValue") }}</span>
                                                                      </template>
                                                                      <icon-font type="icon-xuanzeshuju" @click="(clickEvent5) => (ShowDeviceDataModel())">
                                                                      </icon-font>
                                                                    </a-tooltip>
                                                                  </a-input>
                                                                </a-form-item>
                                                                <a-form-item :label="$t('dataModel.modbusModel.ConversionExpression')">
                                                                  <a-tooltip placement="top">
                                                                    <template>
                                                                      <span>
                                                                        {{ $t("dataModel.CustomData.ExpressTips") }}</span>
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
                                                                      <template>
                                                                        <span>
                                                                          {{ $t("dataModel.editData.dataAlarmTips") }}</span>
                                                                        </template>
                                                                        <a-select autocomplete="autocomplete" v-decorator="['dataAlarm',{rules:[{required:true,message:$t('dataModel.editData.dataAlarm')}]}]" @change="alarmCharge">
                                                                          <a-select-option value="1">
                                                                            {{ $t("dataModel.editData.dataAlarmYes") }}</a-select-option>
                                                                            <a-select-option value="0">
                                                                              {{ $t("dataModel.editData.dataAlarmNo") }}</a-select-option>
                                                                            </a-select>
                                                                          </a-tooltip>
                                                                        </a-form-item>
                                                                        <template v-if="1==alarmStatus">
                                                                          <div>
                                                                            <a-form-item :label="$t('dataModel.AlarmLevel')">
                                                                              <a-select autocomplete="autocomplete" v-decorator="['AlarmLevel',{rules:[{required:true,message:$t('dataModel.AlarmLevel')}]}]">
                                                                                <a-select-option value="0">
                                                                                  {{ $t("dataModel.alarm.Tips") }}</a-select-option>
                                                                                  <a-select-option value="1">
                                                                                    {{ $t("dataModel.alarm.Minor") }}</a-select-option>
                                                                                    <a-select-option value="2">
                                                                                      {{ $t("dataModel.alarm.Importance") }}</a-select-option>
                                                                                      <a-select-option value="3">
                                                                                        {{ $t("dataModel.alarm.Urgency") }}</a-select-option>
                                                                                        <a-select-option value="4">
                                                                                          {{ $t("dataModel.alarm.Deadly") }}</a-select-option>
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
                                                                                  <template v-else>
                                                                                  </template>
                                                                                  <template v-if="0==alarmStatus">
                                                                                    <div>
                                                                                      <a-form-item :label="$t('dataModel.editData.dataRecord')">
                                                                                        <a-select autocomplete="autocomplete" v-decorator="['dataRecord',{rules:[{required:true,message:$t('dataModel.editData.dataRecord')}]}]" @change="recordCharge">
                                                                                          <a-select-option value="1" selectd="">
                                                                                            {{ $t("dataModel.editData.dataAlarmYes") }}</a-select-option>
                                                                                            <a-select-option value="0">
                                                                                              {{ $t("dataModel.editData.dataAlarmNo") }}</a-select-option>
                                                                                            </a-select>
                                                                                          </a-form-item>
                                                                                          <template v-if="recordStatus">
                                                                                            <div>
                                                                                              <a-form-item :label="$t('dataModel.dataRecordType')">
                                                                                                <a-select autocomplete="autocomplete" v-decorator="['dataRecordType',{rules:[{required:true,message:$t('dataModel.dataRecordType')}],initialValue:'0'}]" @change="chargeDataRecordType">
                                                                                                  <a-select-option value="1">
                                                                                                    {{ $t("dataModel.dataRecordTimely") }}</a-select-option>
                                                                                                    <a-select-option value="0">
                                                                                                      {{ $t("dataModel.dataRecordCharge") }}</a-select-option>
                                                                                                      <a-select-option value="2">
                                                                                                        {{ $t("dataModel.dataRecordNow") }}</a-select-option>
                                                                                                        <a-select-option value="3">
                                                                                                          {{ $t("dataModel.dataRecordChangeRate") }}</a-select-option>
                                                                                                        </a-select>
                                                                                                      </a-form-item>
                                                                                                    </div>
                                                                                                  </template>
                                                                                                  <template v-else>
                                                                                                  </template>
                                                                                                  <template v-if="!recordStatus||0!=DataRecordType&&3!=DataRecordType">
                                                                                                  </template>
                                                                                                  <template v-else>
                                                                                                    <div>
                                                                                                      <a-form-item :label="0==DataRecordType?$t('dataModel.dataRecordChargeValue'):$t('dataModel.dataRecordChangeRateValue')">
                                                                                                        <a-input min="1" autocomplete="autocomplete" v-decorator="['dataRecordChargeValue',{rules:[{required:true,message:$t('dataModel.dataRecordChargeValue')}]}]" style="width: 100%">
                                                                                                        </a-input>
                                                                                                      </a-form-item>
                                                                                                    </div>
                                                                                                  </template>
                                                                                                  <template v-if="recordStatus&&1==DataRecordType">
                                                                                                    <div>
                                                                                                      <a-form-item :label="$t('dataModel.editData.dataRecordTime')">
                                                                                                        <a-input-number min="1" autocomplete="autocomplete" v-decorator="['dataRecordTime',{rules:[{required:true,message:$t('dataModel.editData.dataRecordTime')}]}]" style="width: 100%">
                                                                                                        </a-input-number>
                                                                                                      </a-form-item>
                                                                                                    </div>
                                                                                                  </template>
                                                                                                  <template v-else>
                                                                                                  </template>
                                                                                                </div>
                                                                                              </template>
                                                                                              <template v-else>
                                                                                              </template>
                                                                                              <a-form-item :label="$t('dataModel.static.DataUnit')">
                                                                                                <a-input autocomplete="autocomplete" v-decorator="['DataUnit',{rules:[{required:false,message:$t('dataModel.static.DataUnit'),whitespace:true}]}]">
                                                                                                </a-input>
                                                                                              </a-form-item>
                                                                                              <a-form-item :label="$t('dataModel.static.DataDec')">
                                                                                                <Mtextarea rows="4" :showWordLimit="true" maxLength="100" :autoSize="false" v-model="textAreValue" v-decorator="['description',{rules:[{required:true,message:$t('dataModel.static.DataDec')}]}]">
                                                                                                </Mtextarea>
                                                                                              </a-form-item>
                                                                                            </a-form>
                                                                                          </a-modal>
                                                                                          <device-data-model ref="deviceDataModel" @onSelectDataModel="onSelectData">
                                                                                          </device-data-model>
                                                                                        </a-card>
</template>

<script>import * as customDataApi from "@/api/services/customDataApi.js";
import * as monitorApi from "@/api/services/monitorApi.js";
import TextareaWithCountComponent from "@/components/common/TextareaWithCount.vue";
import DeviceDataModelComponent from "@/components/device/deviceDataModel.vue";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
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
        onFilter: function (toLowerCaseValue, record) {
          return record.name.toString().toLowerCase().includes(toLowerCaseValue.toLowerCase());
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
      value: 1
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
        var charAtValue2 = charAtValue.charAt(0);
        this.isSpec(charAtValue) || -1 !== charAtValue.indexOf(" ") || !isNaN(parseFloat(charAtValue2)) && isFinite(charAtValue2) ? entryValue(new Error(this.$t("status.noSpecialCharOrSpace"))) : entryValue();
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
      var componentInstance2 = this;
      monitorApi.supportDevice().then(function (response) {
        componentInstance2.supportDeviceList = response.data.list;
        componentInstance2.supportDeviceList.push({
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
      var componentInstance3 = this;
      this.messageShowLoad = true;
      customDataApi.getCustomDataList({
        DisplayType: 1
      }).then(function (response2) {
        var resultRecord = {};
        if (componentInstance3.refIconLoading = false, componentInstance3.messageShowLoad = false, null != response2.data.list) {
          for (var numericValue = 0; numericValue < response2.data.list.length; numericValue++) {
            resultRecord.key = response2.data.list[numericValue].uuid;
            resultRecord.no = response2.data.list[numericValue].ID;
            resultRecord.Name = response2.data.list[numericValue].name;
            resultRecord.DataType = response2.data.list[numericValue].DataType;
            resultRecord.DataDeviceType = response2.data.list[numericValue].DeviceType.toString();
            resultRecord.DataUnit = response2.data.list[numericValue].unit;
            resultRecord.DataDefaultValue = response2.data.list[numericValue].DataDefaultValue;
            resultRecord.DataDescription = response2.data.list[numericValue].DataDescription;
            resultRecord.tag = response2.data.list[numericValue];
            componentInstance3.dataSource.push(resultRecord);
            resultRecord = {};
          }
        }
      });
    },
    deleteRecord: function (payloadValue) {
      var uuidRecord = {
          uuid: payloadValue
        },
        componentInstance4 = this;
      customDataApi.delCustomData(uuidRecord).then(function (response3) {
        response3.data.code == 0 ? (componentInstance4.dataSource = componentInstance4.dataSource.filter(function (item) {
          return item.key !== payloadValue;
        }), componentInstance4.selectedRows = componentInstance4.selectedRows.filter(function (item2) {
          return item2.key !== payloadValue;
        })) : componentInstance4.$message.error(componentInstance4.$t("dataModel.modelBand"));
      });
    },
    addCustomData: function (event) {
      var componentInstance5 = this;
      event.preventDefault();
      this.form.validateFields(function (valueA) {
        if (!valueA) {
          componentInstance5.logging = true;
          var nameRecord = {
            Name: componentInstance5.form.getFieldValue("name"),
            DataType: parseInt(componentInstance5.form.getFieldValue("DataType")),
            DataDefaultValue: componentInstance5.form.getFieldValue("DataDefaultValue"),
            unit: componentInstance5.form.getFieldValue("DataUnit"),
            DataFromName: componentInstance5.form.getFieldValue("DataFrom"),
            conversionExpression: componentInstance5.form.getFieldValue("ConversionExpression"),
            DataDescription: componentInstance5.form.getFieldValue("description"),
            DeviceSN: componentInstance5.DataFromInfo.DeviceSN,
            IsDevice: componentInstance5.DataFromInfo.IsDevice ? 1 : 0,
            DataUuid: componentInstance5.DataFromInfo.DataUuid,
            DeviceType: componentInstance5.DataFromInfo.DeviceType,
            SelectDataModelUUid: componentInstance5.DataFromInfo.selectDataModelUUid
          };
          componentInstance5.alarmStatus == 1 ? (nameRecord.dataAlarm = parseInt(componentInstance5.form.getFieldValue("dataAlarm")), nameRecord.AlarmLevel = parseInt(componentInstance5.form.getFieldValue("AlarmLevel")), nameRecord.dataRecord = 0, nameRecord.AlarmMessage = componentInstance5.form.getFieldValue("AlarmMessage"), nameRecord.AlarmClearMessage = componentInstance5.form.getFieldValue("AlarmClearMessage")) : componentInstance5.recordStatus == 1 ? (nameRecord.dataAlarm = 0, nameRecord.DataRecord = parseInt(componentInstance5.form.getFieldValue("dataRecord")), nameRecord.recordInterval = componentInstance5.form.getFieldValue("dataRecordTime") ? parseInt(componentInstance5.form.getFieldValue("dataRecordTime")) : 0, nameRecord.RecordType = componentInstance5.form.getFieldValue("dataRecordType") ? parseInt(componentInstance5.form.getFieldValue("dataRecordType")) : 0, nameRecord.RecordDataCharge = componentInstance5.form.getFieldValue("dataRecordChargeValue") ? componentInstance5.form.getFieldValue("dataRecordChargeValue") : "0") : (nameRecord.dataRecord = 0, nameRecord.dataAlarm = 0);
          customDataApi.addCustomData(nameRecord).then(componentInstance5.addResponse);
        }
      });
    },
    onEditSubmit: function (eventInfo) {
      var componentInstance6 = this;
      eventInfo.preventDefault();
      var componentInstance7 = this;
      this.editForm.validateFields(function (valueB) {
        if (!valueB) {
          componentInstance6.logging = true;
          var nameRecord2 = {
            Name: componentInstance6.editForm.getFieldValue("name"),
            DataType: parseInt(componentInstance6.editForm.getFieldValue("DataType")),
            DataDefaultValue: componentInstance6.editForm.getFieldValue("DataDefaultValue"),
            unit: componentInstance6.editForm.getFieldValue("DataUnit"),
            DataFromName: componentInstance6.editForm.getFieldValue("DataFrom"),
            conversionExpression: componentInstance6.editForm.getFieldValue("ConversionExpression"),
            DataDescription: componentInstance6.editForm.getFieldValue("description")
          };
          componentInstance6.alarmStatus == 1 ? (nameRecord2.dataAlarm = parseInt(componentInstance6.editForm.getFieldValue("dataAlarm")), nameRecord2.AlarmLevel = parseInt(componentInstance6.editForm.getFieldValue("AlarmLevel")), nameRecord2.dataRecord = 0, nameRecord2.AlarmMessage = componentInstance6.editForm.getFieldValue("AlarmMessage"), nameRecord2.AlarmClearMessage = componentInstance6.editForm.getFieldValue("AlarmClearMessage")) : componentInstance6.recordStatus == 1 ? (nameRecord2.dataAlarm = 0, nameRecord2.dataRecord = parseInt(componentInstance6.editForm.getFieldValue("dataRecord")), nameRecord2.recordInterval = componentInstance6.editForm.getFieldValue("dataRecordTime") ? parseInt(componentInstance6.editForm.getFieldValue("dataRecordTime")) : 0, nameRecord2.RecordType = componentInstance6.editForm.getFieldValue("dataRecordType") ? parseInt(componentInstance6.editForm.getFieldValue("dataRecordType")) : 0, nameRecord2.RecordDataCharge = componentInstance6.editForm.getFieldValue("dataRecordChargeValue") ? componentInstance6.editForm.getFieldValue("dataRecordChargeValue").toString() : "") : (nameRecord2.dataRecord = 0, nameRecord2.dataAlarm = 0);
          var uuidRecord2 = {
            uuid: componentInstance7.editUuid,
            Data: nameRecord2
          };
          customDataApi.editCustomData(uuidRecord2).then(function (response4) {
            componentInstance7.logging = false;
            response4.data.code == 0 ? (componentInstance7.$message.success(componentInstance7.$t("dataModel.static.EditSuccess"), 2), componentInstance7.getModelList(), componentInstance7.editVisible = false) : response4.data.code == 3001 ? componentInstance7.$message.error(componentInstance7.$t("dataModel.modelNameRepeat"), 2) : componentInstance7.$message.error(componentInstance7.$t("dataModel.static.EditFailed"), 2);
          });
        }
      });
    },
    addResponse: function (response5) {
      this.logging = false;
      response5.data.code == 0 ? (this.$message.success(this.$t("dataModel.modelAddSuccess"), 3), this.getModelList(), this.addVisible = false) : response5.data.code == 3001 ? this.$message.error(this.$t("dataModel.modelNameRepeat"), 3) : this.$message.error(this.$t("dataModel.modelAddFailed"), 3);
    },
    handleMenuClick: function (recordData) {
      "delete" === recordData.key && this.remove();
    },
    GoToEdit: function (recordItem) {
      this.editVisible = true;
      this.editUuid = recordItem.key;
      var componentInstance8 = this;
      this.$message.loading(this.$t("monitor.loading"), 0.2);
      this.alarmStatus = recordItem.tag.dataAlarm;
      this.recordStatus = recordItem.tag.dataRecord;
      this.DataRecordType = recordItem.tag.RecordType ? recordItem.tag.RecordType : 0;
      setTimeout(function () {
        componentInstance8.textAreValue = recordItem.DataDescription;
        componentInstance8.editForm.setFieldsValue({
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
        recordItem.tag.dataAlarm == 1 ? componentInstance8.editForm.setFieldsValue({
          dataAlarm: recordItem.tag.dataAlarm.toString(),
          AlarmLevel: recordItem.tag.AlarmLevel.toString(),
          dataRecord: recordItem.tag.dataRecord.toString(),
          AlarmMessage: recordItem.tag.AlarmMessage,
          AlarmClearMessage: recordItem.tag.AlarmClearMessage
        }) : recordItem.tag.dataRecord == 1 ? componentInstance8.editForm.setFieldsValue({
          dataAlarm: recordItem.tag.dataAlarm.toString(),
          dataRecord: recordItem.tag.dataRecord.toString(),
          dataRecordType: recordItem.tag.RecordType.toString(),
          dataRecordChargeValue: recordItem.tag.RecordDataCharge.toString(),
          dataRecordTime: recordItem.tag.recordInterval.toString()
        }) : componentInstance8.editForm.setFieldsValue({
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
    ShowDeviceDataModel: function (valueC, valueD) {
      this.$refs.deviceDataModel.showDataModal();
    }
  }
};</script>
<style>
/* 反编译自原项目编译样式 chunk-268c84ec.css */
.week-mode {
  overflow: hidden;
  -webkit-filter: invert(80%);
  filter: invert(80%);
}
.beauty-scroll {
  -ms-overflow-style: none;
  position: relative;
}
.beauty-scroll::-webkit-scrollbar {
  width: 3px;
  height: 1px;
}
.beauty-scroll::-webkit-scrollbar-thumb {
  border-radius: 3px;
  background: #13c2c2;
}
.beauty-scroll::-webkit-scrollbar-track {
  -webkit-box-shadow: inset 0 0 1px rgba(0, 0, 0, 0);
  border-radius: 3px;
  background: #87e8de;
}
.ant-cascader-menu,
.ant-select-dropdown-menu,
.ant-select-tree {
  -ms-overflow-style: none;
}
.ant-cascader-menu::-webkit-scrollbar,
.ant-select-dropdown-menu::-webkit-scrollbar,
.ant-select-tree::-webkit-scrollbar {
  width: 3px;
  height: 1px;
}
.ant-cascader-menu::-webkit-scrollbar-thumb,
.ant-select-dropdown-menu::-webkit-scrollbar-thumb,
.ant-select-tree::-webkit-scrollbar-thumb {
  border-radius: 3px;
  background: #13c2c2;
}
.ant-cascader-menu::-webkit-scrollbar-track,
.ant-select-dropdown-menu::-webkit-scrollbar-track,
.ant-select-tree::-webkit-scrollbar-track {
  border-radius: 3px;
  background: #87e8de;
}
.ant-cascader-menu::-webkit-scrollbar-button,
.ant-select-dropdown-menu::-webkit-scrollbar-button,
.ant-select-tree::-webkit-scrollbar-button {
  display: none;
  width: 0;
  height: 0;
}
.split-right:not(:last-child) {
  border-right: 1px solid rgba(98, 98, 98, 0.2);
}
.disabled {
  cursor: not-allowed;
  color: rgba(0, 0, 0, 0.25);
  pointer-events: none;
}
#nprogress {
  pointer-events: none;
}
#nprogress .bar {
  background: #13c2c2;
  position: fixed;
  z-index: 1031;
  top: 0;
  left: 0;
  width: 100%;
  height: 2px;
}
#nprogress .peg {
  display: block;
  position: absolute;
  right: 0;
  width: 100px;
  height: 100%;
  -webkit-box-shadow: 0 0 10px #13c2c2, 0 0 5px #13c2c2;
  box-shadow: 0 0 10px #13c2c2, 0 0 5px #13c2c2;
  opacity: 1;
  -webkit-transform: rotate(3deg) translateY(-4px);
  transform: rotate(3deg) translateY(-4px);
}
#nprogress .spinner {
  display: block;
  position: fixed;
  z-index: 1031;
  top: 15px;
  right: 15px;
}
#nprogress .spinner-icon {
  width: 18px;
  height: 18px;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  border: 2px solid transparent;
  border-top-color: #13c2c2;
  border-left-color: #13c2c2;
  border-radius: 50%;
  -webkit-animation: nprogress-spinner-b9c09c60 0.4s linear infinite;
  animation: nprogress-spinner-b9c09c60 0.4s linear infinite;
}
.nprogress-custom-parent {
  overflow: hidden;
  position: relative;
}
.nprogress-custom-parent #nprogress .bar,
.nprogress-custom-parent #nprogress .spinner {
  position: absolute;
}
@-webkit-keyframes nprogress-spinner-b9c09c60 {
  0% {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
  }
}
@keyframes nprogress-spinner-b9c09c60 {
  0% {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
    transform: rotate(1turn);
  }
}
.textarea-wrapper {
  position: relative;
  display: block;
}
.textarea-wrapper .m-textarea {
  padding: 8px 12px;
  height: 100%;
}
.textarea-wrapper .m-count {
  color: #808080;
  background: #fff;
  position: absolute;
  font-size: 12px;
  bottom: 8px;
  right: 12px;
}
.week-mode {
  overflow: hidden;
  -webkit-filter: invert(80%);
  filter: invert(80%);
}
.beauty-scroll {
  -ms-overflow-style: none;
  position: relative;
}
.beauty-scroll::-webkit-scrollbar {
  width: 3px;
  height: 1px;
}
.beauty-scroll::-webkit-scrollbar-thumb {
  border-radius: 3px;
  background: #13c2c2;
}
.beauty-scroll::-webkit-scrollbar-track {
  -webkit-box-shadow: inset 0 0 1px rgba(0, 0, 0, 0);
  border-radius: 3px;
  background: #87e8de;
}
.ant-cascader-menu,
.ant-select-dropdown-menu,
.ant-select-tree {
  -ms-overflow-style: none;
}
.ant-cascader-menu::-webkit-scrollbar,
.ant-select-dropdown-menu::-webkit-scrollbar,
.ant-select-tree::-webkit-scrollbar {
  width: 3px;
  height: 1px;
}
.ant-cascader-menu::-webkit-scrollbar-thumb,
.ant-select-dropdown-menu::-webkit-scrollbar-thumb,
.ant-select-tree::-webkit-scrollbar-thumb {
  border-radius: 3px;
  background: #13c2c2;
}
.ant-cascader-menu::-webkit-scrollbar-track,
.ant-select-dropdown-menu::-webkit-scrollbar-track,
.ant-select-tree::-webkit-scrollbar-track {
  border-radius: 3px;
  background: #87e8de;
}
.ant-cascader-menu::-webkit-scrollbar-button,
.ant-select-dropdown-menu::-webkit-scrollbar-button,
.ant-select-tree::-webkit-scrollbar-button {
  display: none;
  width: 0;
  height: 0;
}
.split-right:not(:last-child) {
  border-right: 1px solid rgba(98, 98, 98, 0.2);
}
.disabled {
  cursor: not-allowed;
  color: rgba(0, 0, 0, 0.25);
  pointer-events: none;
}
#nprogress {
  pointer-events: none;
}
#nprogress .bar {
  background: #13c2c2;
  position: fixed;
  z-index: 1031;
  top: 0;
  left: 0;
  width: 100%;
  height: 2px;
}
#nprogress .peg {
  display: block;
  position: absolute;
  right: 0;
  width: 100px;
  height: 100%;
  -webkit-box-shadow: 0 0 10px #13c2c2, 0 0 5px #13c2c2;
  box-shadow: 0 0 10px #13c2c2, 0 0 5px #13c2c2;
  opacity: 1;
  -webkit-transform: rotate(3deg) translateY(-4px);
  transform: rotate(3deg) translateY(-4px);
}
#nprogress .spinner {
  display: block;
  position: fixed;
  z-index: 1031;
  top: 15px;
  right: 15px;
}
#nprogress .spinner-icon {
  width: 18px;
  height: 18px;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  border: 2px solid transparent;
  border-top-color: #13c2c2;
  border-left-color: #13c2c2;
  border-radius: 50%;
  -webkit-animation: nprogress-spinner-2d9aeda2 0.4s linear infinite;
  animation: nprogress-spinner-2d9aeda2 0.4s linear infinite;
}
.nprogress-custom-parent {
  overflow: hidden;
  position: relative;
}
.nprogress-custom-parent #nprogress .bar,
.nprogress-custom-parent #nprogress .spinner {
  position: absolute;
}
@-webkit-keyframes nprogress-spinner-2d9aeda2 {
  0% {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
  }
}
@keyframes nprogress-spinner-2d9aeda2 {
  0% {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
    transform: rotate(1turn);
  }
}
.search {
  margin-bottom: 54px;
}
.fold {
  width: calc(100% - 216px);
  display: inline-block;
}
.operator {
  margin-bottom: 18px;
}
@media screen and (max-width: 900px) {
  .fold {
    width: 100%;
  }
}
.ant-form-item {
  margin-bottom: 10px;
}
.ant-table-thead > tr > th {
  padding: 10px 10px;
  overflow-wrap: break-word;
}
.ant-table-tbody > tr > td {
  padding: 7px 5px;
  overflow-wrap: break-word;
}
.ant-table-thead > tr > th {
  color: #909399;
  font-weight: 500;
  text-align: left;
  -webkit-transition: background 0.3s ease;
  transition: background 0.3s ease;
}
</style>

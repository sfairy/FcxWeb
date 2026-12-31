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

<script>import * as staticDataApi from "@/api/services/StaticDataApi";
import * as monitorApi from "@/api/services/MonitorApi";
import TextareaWithCountComponent from "@/components/common/TextareaWithCount.vue";
import * as componentNormalizer from "@/utils/modules/ComponentNormalizer";
export default {
  name: "StaticModel",
  data: function () {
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
        onFilter: function (toLowerCaseValue, nameValue) {
          return nameValue.Name.toString().toLowerCase().includes(toLowerCaseValue.toLowerCase());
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
  mounted: function () {
    this.getSupportDevice();
    this.dataSource = [];
    this.getModelList();
  },
  activated: function () {
    this._hasBeenActivated && (this.dataSource = [], this.getModelList());
    this._hasBeenActivated = true;
  },
  created: function () {},
  methods: {
    handleSearch: function (currentValue, fieldValue, entryValue) {
      fieldValue();
      this.searchText = currentValue[0];
      this.searchedColumn = entryValue;
    },
    handleReset: function (dataValue) {
      dataValue();
      this.searchText = "";
    },
    recordCharge: function (optionValue) {
      this.recordStatus = parseInt(optionValue);
    },
    chargeDataRecordType: function (inputValue) {
      this.DataRecordType = parseInt(inputValue);
    },
    alarmCharge: function (resultValue) {
      this.alarmStatus = parseInt(resultValue);
    },
    getSupportDevice: function () {
      var componentInstanceSecondary = this;
      monitorApi.supportDevice().then(function (response) {
        for (var numericValue = 0; numericValue < response.data.list.length; numericValue++) response.data.list[numericValue].type != 7 && response.data.list[numericValue].type != 6 && componentInstanceSecondary.supportDeviceList.push(response.data.list[numericValue]);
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
      staticDataApi.getStaticDataList({
        DisplayType: 1
      }).then(function (responseSecondary) {
        var resultRecord = {};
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
    deleteRecord: function (selectedValue) {
      var uuidRecord = {
          uuid: selectedValue
        },
        componentInstanceQuaternary = this;
      staticDataApi.delStaticData(uuidRecord).then(function (responseTertiary) {
        responseTertiary.data.code == 0 ? (componentInstanceQuaternary.dataSource = componentInstanceQuaternary.dataSource.filter(function (entryItem) {
          return entryItem.key !== selectedValue;
        }), componentInstanceQuaternary.selectedRows = componentInstanceQuaternary.selectedRows.filter(function (entryItemSecondary) {
          return entryItemSecondary.key !== selectedValue;
        })) : componentInstanceQuaternary.$message.error(componentInstanceQuaternary.$t("dataModel.modelBand"));
      });
    },
    onSubmit: function (event) {
      var componentInstanceQuinary = this;
      event.preventDefault();
      this.form.validateFields(function (cellValue) {
        if (!cellValue) {
          componentInstanceQuinary.logging = true;
          var entityRecord = {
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
    onEditSubmit: function (eventInfo) {
      var componentInstanceSenary = this;
      eventInfo.preventDefault();
      var componentInstanceSeptenary = this;
      this.editForm.validateFields(function (rowValue) {
        if (!rowValue) {
          componentInstanceSenary.logging = true;
          var entityRecordSecondary = {
            name: componentInstanceSenary.editForm.getFieldValue("name"),
            DataDeviceType: parseInt(componentInstanceSenary.editForm.getFieldValue("DataDeviceType")),
            DataType: parseInt(componentInstanceSenary.editForm.getFieldValue("DataType")),
            DataDefaultValue: componentInstanceSenary.editForm.getFieldValue("DataDefaultValue"),
            DataUnit: componentInstanceSenary.editForm.getFieldValue("DataUnit"),
            DataDescription: componentInstanceSenary.editForm.getFieldValue("description")
          };
          componentInstanceSenary.alarmStatus == 1 ? (entityRecordSecondary.dataAlarm = parseInt(componentInstanceSenary.editForm.getFieldValue("dataAlarm")), entityRecordSecondary.AlarmLevel = parseInt(componentInstanceSenary.editForm.getFieldValue("AlarmLevel")), entityRecordSecondary.dataRecord = 0, entityRecordSecondary.AlarmMessage = componentInstanceSenary.editForm.getFieldValue("AlarmMessage"), entityRecordSecondary.AlarmClearMessage = componentInstanceSenary.editForm.getFieldValue("AlarmClearMessage")) : componentInstanceSenary.recordStatus == 1 ? (entityRecordSecondary.dataAlarm = 0, entityRecordSecondary.dataRecord = parseInt(componentInstanceSenary.editForm.getFieldValue("dataRecord")), entityRecordSecondary.RecordInterval = componentInstanceSenary.editForm.getFieldValue("dataRecordTime") ? parseInt(componentInstanceSenary.editForm.getFieldValue("dataRecordTime")) : 0, entityRecordSecondary.RecordType = componentInstanceSenary.editForm.getFieldValue("dataRecordType") ? parseInt(componentInstanceSenary.editForm.getFieldValue("dataRecordType")) : 0, entityRecordSecondary.RecordDataCharge = componentInstanceSenary.editForm.getFieldValue("dataRecordChargeValue") ? componentInstanceSenary.editForm.getFieldValue("dataRecordChargeValue").toString() : "") : (entityRecordSecondary.dataRecord = 0, entityRecordSecondary.dataAlarm = 0);
          var uuidRecordSecondary = {
            uuid: componentInstanceSeptenary.editUuid,
            Data: entityRecordSecondary
          };
          staticDataApi.editStaticData(uuidRecordSecondary).then(function (responseQuaternary) {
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
    handleMenuClick: function (recordItem) {
      "delete" === recordItem.key && this.remove();
    },
    GoToEdit: function (recordData) {
      this.editVisible = true;
      this.editUuid = recordData.key;
      var componentInstanceOctonary = this;
      this.alarmStatus = recordData.dataAlarm;
      this.recordStatus = recordData.dataRecord;
      this.DataRecordType = recordData.RecordType ? recordData.RecordType : 0;
      this.$message.loading(this.$t("monitor.loading"), 0.2);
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
  }
};</script>
<style>
.week-mode[data-v-b9c09c60]{overflow:hidden;-webkit-filter:invert(80%);filter:invert(80%)}.beauty-scroll[data-v-b9c09c60]{-ms-overflow-style:none;position:relative}.beauty-scroll[data-v-b9c09c60]::-webkit-scrollbar{width:3px;height:1px}.beauty-scroll[data-v-b9c09c60]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.beauty-scroll[data-v-b9c09c60]::-webkit-scrollbar-track{-webkit-box-shadow:inset 0 0 1px rgba(0,0,0,0);border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-b9c09c60],.ant-select-dropdown-menu[data-v-b9c09c60],.ant-select-tree[data-v-b9c09c60]{-ms-overflow-style:none}.ant-cascader-menu[data-v-b9c09c60]::-webkit-scrollbar,.ant-select-dropdown-menu[data-v-b9c09c60]::-webkit-scrollbar,.ant-select-tree[data-v-b9c09c60]::-webkit-scrollbar{width:3px;height:1px}.ant-cascader-menu[data-v-b9c09c60]::-webkit-scrollbar-thumb,.ant-select-dropdown-menu[data-v-b9c09c60]::-webkit-scrollbar-thumb,.ant-select-tree[data-v-b9c09c60]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.ant-cascader-menu[data-v-b9c09c60]::-webkit-scrollbar-track,.ant-select-dropdown-menu[data-v-b9c09c60]::-webkit-scrollbar-track,.ant-select-tree[data-v-b9c09c60]::-webkit-scrollbar-track{border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-b9c09c60]::-webkit-scrollbar-button,.ant-select-dropdown-menu[data-v-b9c09c60]::-webkit-scrollbar-button,.ant-select-tree[data-v-b9c09c60]::-webkit-scrollbar-button{display:none;width:0;height:0}.split-right[data-v-b9c09c60]:not(:last-child){border-right:1px solid rgba(98,98,98,.2)}.disabled[data-v-b9c09c60]{cursor:not-allowed;color:rgba(0,0,0,.25);pointer-events:none}#nprogress[data-v-b9c09c60]{pointer-events:none}#nprogress .bar[data-v-b9c09c60]{background:#13c2c2;position:fixed;z-index:1031;top:0;left:0;width:100%;height:2px}#nprogress .peg[data-v-b9c09c60]{display:block;position:absolute;right:0;width:100px;height:100%;-webkit-box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;opacity:1;-webkit-transform:rotate(3deg) translateY(-4px);transform:rotate(3deg) translateY(-4px)}#nprogress .spinner[data-v-b9c09c60]{display:block;position:fixed;z-index:1031;top:15px;right:15px}#nprogress .spinner-icon[data-v-b9c09c60]{width:18px;height:18px;-webkit-box-sizing:border-box;box-sizing:border-box;border:2px solid transparent;border-top-color:#13c2c2;border-left-color:#13c2c2;border-radius:50%;-webkit-animation:nprogress-spinner-b9c09c60 .4s linear infinite;animation:nprogress-spinner-b9c09c60 .4s linear infinite}.nprogress-custom-parent[data-v-b9c09c60]{overflow:hidden;position:relative}.nprogress-custom-parent #nprogress .bar[data-v-b9c09c60],.nprogress-custom-parent #nprogress .spinner[data-v-b9c09c60]{position:absolute}@-webkit-keyframes nprogress-spinner-b9c09c60{0%{-webkit-transform:rotate(0deg)}to{-webkit-transform:rotate(1turn)}}@keyframes nprogress-spinner-b9c09c60{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}}.textarea-wrapper[data-v-b9c09c60]{position:relative;display:block}.textarea-wrapper .m-textarea[data-v-b9c09c60]{padding:8px 12px;height:100%}.textarea-wrapper .m-count[data-v-b9c09c60]{color:#808080;background:#fff;position:absolute;font-size:12px;bottom:8px;right:12px}.week-mode[data-v-b75bc788]{overflow:hidden;-webkit-filter:invert(80%);filter:invert(80%)}.beauty-scroll[data-v-b75bc788]{-ms-overflow-style:none;position:relative}.beauty-scroll[data-v-b75bc788]::-webkit-scrollbar{width:3px;height:1px}.beauty-scroll[data-v-b75bc788]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.beauty-scroll[data-v-b75bc788]::-webkit-scrollbar-track{-webkit-box-shadow:inset 0 0 1px rgba(0,0,0,0);border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-b75bc788],.ant-select-dropdown-menu[data-v-b75bc788],.ant-select-tree[data-v-b75bc788]{-ms-overflow-style:none}.ant-cascader-menu[data-v-b75bc788]::-webkit-scrollbar,.ant-select-dropdown-menu[data-v-b75bc788]::-webkit-scrollbar,.ant-select-tree[data-v-b75bc788]::-webkit-scrollbar{width:3px;height:1px}.ant-cascader-menu[data-v-b75bc788]::-webkit-scrollbar-thumb,.ant-select-dropdown-menu[data-v-b75bc788]::-webkit-scrollbar-thumb,.ant-select-tree[data-v-b75bc788]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.ant-cascader-menu[data-v-b75bc788]::-webkit-scrollbar-track,.ant-select-dropdown-menu[data-v-b75bc788]::-webkit-scrollbar-track,.ant-select-tree[data-v-b75bc788]::-webkit-scrollbar-track{border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-b75bc788]::-webkit-scrollbar-button,.ant-select-dropdown-menu[data-v-b75bc788]::-webkit-scrollbar-button,.ant-select-tree[data-v-b75bc788]::-webkit-scrollbar-button{display:none;width:0;height:0}.split-right[data-v-b75bc788]:not(:last-child){border-right:1px solid rgba(98,98,98,.2)}.disabled[data-v-b75bc788]{cursor:not-allowed;color:rgba(0,0,0,.25);pointer-events:none}#nprogress[data-v-b75bc788]{pointer-events:none}#nprogress .bar[data-v-b75bc788]{background:#13c2c2;position:fixed;z-index:1031;top:0;left:0;width:100%;height:2px}#nprogress .peg[data-v-b75bc788]{display:block;position:absolute;right:0;width:100px;height:100%;-webkit-box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;opacity:1;-webkit-transform:rotate(3deg) translateY(-4px);transform:rotate(3deg) translateY(-4px)}#nprogress .spinner[data-v-b75bc788]{display:block;position:fixed;z-index:1031;top:15px;right:15px}#nprogress .spinner-icon[data-v-b75bc788]{width:18px;height:18px;-webkit-box-sizing:border-box;box-sizing:border-box;border:2px solid transparent;border-top-color:#13c2c2;border-left-color:#13c2c2;border-radius:50%;-webkit-animation:nprogress-spinner-b75bc788 .4s linear infinite;animation:nprogress-spinner-b75bc788 .4s linear infinite}.nprogress-custom-parent[data-v-b75bc788]{overflow:hidden;position:relative}.nprogress-custom-parent #nprogress .bar[data-v-b75bc788],.nprogress-custom-parent #nprogress .spinner[data-v-b75bc788]{position:absolute}@-webkit-keyframes nprogress-spinner-b75bc788{0%{-webkit-transform:rotate(0deg)}to{-webkit-transform:rotate(1turn)}}@keyframes nprogress-spinner-b75bc788{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}}[data-v-b75bc788] .search{margin-bottom:54px}[data-v-b75bc788] .fold{width:calc(100% - 216px);display:inline-block}[data-v-b75bc788] .operator{margin-bottom:18px}@media screen and (max-width:900px){.fold[data-v-b75bc788]{width:100%}}[data-v-b75bc788] .ant-form-item{margin-bottom:10px}[data-v-b75bc788] .ant-table-thead>tr>th{padding:10px 10px;overflow-wrap:break-word}[data-v-b75bc788] .ant-table-tbody>tr>td{padding:7px 5px;overflow-wrap:break-word}[data-v-b75bc788] .ant-table-thead>tr>th{color:#909399;font-weight:500;text-align:left;-webkit-transition:background .3s ease;transition:background .3s ease}
</style>


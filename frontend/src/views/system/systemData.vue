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

<script>import * as staticDataApi from "@/api/services/staticDataApi.js";
import * as monitorApi from "@/api/services/monitorApi.js";
import TextareaWithCountComponent from "@/components/common/TextareaWithCount.vue";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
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
      value: 1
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
      var componentInstance2 = this;
      monitorApi.supportDevice().then(function (response) {
        for (var numericValue = 0; numericValue < response.data.list.length; numericValue++) response.data.list[numericValue].type != 7 && response.data.list[numericValue].type != 6 && componentInstance2.supportDeviceList.push(response.data.list[numericValue]);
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
      staticDataApi.getStaticDataList({
        DisplayType: 1
      }).then(function (response2) {
        var resultRecord = {};
        if (componentInstance3.refIconLoading = false, componentInstance3.messageShowLoad = false, null != response2.data.list) {
          for (var numericValue2 = 0; numericValue2 < response2.data.list.length; numericValue2++) {
            resultRecord.key = response2.data.list[numericValue2].uuid;
            resultRecord.no = response2.data.list[numericValue2].ID;
            resultRecord.Name = response2.data.list[numericValue2].name;
            resultRecord.DataType = response2.data.list[numericValue2].DataType;
            resultRecord.DataDeviceType = response2.data.list[numericValue2].DataDeviceType.toString();
            resultRecord.DataUnit = response2.data.list[numericValue2].DataUnit;
            resultRecord.DataDefaultValue = response2.data.list[numericValue2].DataDefaultValue;
            resultRecord.DataDescription = response2.data.list[numericValue2].DataDescription;
            resultRecord.dataAlarm = response2.data.list[numericValue2].dataAlarm;
            resultRecord.dataRecord = response2.data.list[numericValue2].dataRecord;
            resultRecord.RecordType = response2.data.list[numericValue2].RecordType;
            resultRecord.AlarmLevel = response2.data.list[numericValue2].AlarmLevel;
            resultRecord.AlarmMessage = response2.data.list[numericValue2].AlarmMessage;
            resultRecord.AlarmClearMessage = response2.data.list[numericValue2].AlarmClearMessage;
            resultRecord.recordInterval = response2.data.list[numericValue2].recordInterval;
            resultRecord.RecordDataCharge = response2.data.list[numericValue2].RecordDataCharge;
            componentInstance3.dataSource.push(resultRecord);
            resultRecord = {};
          }
        }
      });
    },
    deleteRecord: function (selectedValue) {
      var uuidRecord = {
          uuid: selectedValue
        },
        componentInstance4 = this;
      staticDataApi.delStaticData(uuidRecord).then(function (response3) {
        response3.data.code == 0 ? (componentInstance4.dataSource = componentInstance4.dataSource.filter(function (item) {
          return item.key !== selectedValue;
        }), componentInstance4.selectedRows = componentInstance4.selectedRows.filter(function (item2) {
          return item2.key !== selectedValue;
        })) : componentInstance4.$message.error(componentInstance4.$t("dataModel.modelBand"));
      });
    },
    onSubmit: function (event) {
      var componentInstance5 = this;
      event.preventDefault();
      this.form.validateFields(function (cellValue) {
        if (!cellValue) {
          componentInstance5.logging = true;
          var entityRecord = {
            name: componentInstance5.form.getFieldValue("name"),
            DataDeviceType: parseInt(componentInstance5.form.getFieldValue("DataDeviceType")),
            DataType: parseInt(componentInstance5.form.getFieldValue("DataType")),
            DataDefaultValue: componentInstance5.form.getFieldValue("DataDefaultValue"),
            DataUnit: componentInstance5.form.getFieldValue("DataUnit"),
            Count: parseInt(componentInstance5.form.getFieldValue("DataAddCount")),
            DataDescription: componentInstance5.form.getFieldValue("description")
          };
          componentInstance5.alarmStatus == 1 ? (entityRecord.dataAlarm = parseInt(componentInstance5.form.getFieldValue("dataAlarm")), entityRecord.AlarmLevel = parseInt(componentInstance5.form.getFieldValue("AlarmLevel")), entityRecord.dataRecord = 0, entityRecord.AlarmMessage = componentInstance5.form.getFieldValue("AlarmMessage"), entityRecord.AlarmClearMessage = componentInstance5.form.getFieldValue("AlarmClearMessage")) : componentInstance5.recordStatus == 1 ? (entityRecord.dataAlarm = 0, entityRecord.DataRecord = parseInt(componentInstance5.form.getFieldValue("dataRecord")), entityRecord.RecordInterval = componentInstance5.form.getFieldValue("dataRecordTime") ? parseInt(componentInstance5.form.getFieldValue("dataRecordTime")) : 0, entityRecord.RecordType = componentInstance5.form.getFieldValue("dataRecordType") ? parseInt(componentInstance5.form.getFieldValue("dataRecordType")) : 0, entityRecord.RecordDataCharge = componentInstance5.form.getFieldValue("dataRecordChargeValue") ? componentInstance5.form.getFieldValue("dataRecordChargeValue").toString() : "0") : (entityRecord.dataRecord = 0, entityRecord.dataAlarm = 0);
          staticDataApi.addStaticData(entityRecord).then(componentInstance5.addResponse);
        }
      });
    },
    onEditSubmit: function (eventInfo) {
      var componentInstance6 = this;
      eventInfo.preventDefault();
      var componentInstance7 = this;
      this.editForm.validateFields(function (rowValue) {
        if (!rowValue) {
          componentInstance6.logging = true;
          var entityRecord2 = {
            name: componentInstance6.editForm.getFieldValue("name"),
            DataDeviceType: parseInt(componentInstance6.editForm.getFieldValue("DataDeviceType")),
            DataType: parseInt(componentInstance6.editForm.getFieldValue("DataType")),
            DataDefaultValue: componentInstance6.editForm.getFieldValue("DataDefaultValue"),
            DataUnit: componentInstance6.editForm.getFieldValue("DataUnit"),
            DataDescription: componentInstance6.editForm.getFieldValue("description")
          };
          componentInstance6.alarmStatus == 1 ? (entityRecord2.dataAlarm = parseInt(componentInstance6.editForm.getFieldValue("dataAlarm")), entityRecord2.AlarmLevel = parseInt(componentInstance6.editForm.getFieldValue("AlarmLevel")), entityRecord2.dataRecord = 0, entityRecord2.AlarmMessage = componentInstance6.editForm.getFieldValue("AlarmMessage"), entityRecord2.AlarmClearMessage = componentInstance6.editForm.getFieldValue("AlarmClearMessage")) : componentInstance6.recordStatus == 1 ? (entityRecord2.dataAlarm = 0, entityRecord2.dataRecord = parseInt(componentInstance6.editForm.getFieldValue("dataRecord")), entityRecord2.RecordInterval = componentInstance6.editForm.getFieldValue("dataRecordTime") ? parseInt(componentInstance6.editForm.getFieldValue("dataRecordTime")) : 0, entityRecord2.RecordType = componentInstance6.editForm.getFieldValue("dataRecordType") ? parseInt(componentInstance6.editForm.getFieldValue("dataRecordType")) : 0, entityRecord2.RecordDataCharge = componentInstance6.editForm.getFieldValue("dataRecordChargeValue") ? componentInstance6.editForm.getFieldValue("dataRecordChargeValue").toString() : "") : (entityRecord2.dataRecord = 0, entityRecord2.dataAlarm = 0);
          var uuidRecord2 = {
            uuid: componentInstance7.editUuid,
            Data: entityRecord2
          };
          staticDataApi.editStaticData(uuidRecord2).then(function (response4) {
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
    handleMenuClick: function (record) {
      "delete" === record.key && this.remove();
    },
    GoToEdit: function (recordData) {
      this.editVisible = true;
      this.editUuid = recordData.key;
      var componentInstance8 = this;
      this.alarmStatus = recordData.dataAlarm;
      this.recordStatus = recordData.dataRecord;
      this.DataRecordType = recordData.RecordType ? recordData.RecordType : 0;
      this.$message.loading(this.$t("monitor.loading"), 0.2);
      setTimeout(function () {
        componentInstance8.textAreValue = recordData.DataDescription;
        componentInstance8.editForm.setFieldsValue({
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
        recordData.dataAlarm == 1 ? componentInstance8.editForm.setFieldsValue({
          dataAlarm: recordData.dataAlarm.toString(),
          AlarmLevel: recordData.AlarmLevel.toString(),
          dataRecord: recordData.dataRecord.toString(),
          AlarmMessage: recordData.AlarmMessage,
          AlarmClearMessage: recordData.AlarmClearMessage
        }) : recordData.dataRecord == 1 ? componentInstance8.editForm.setFieldsValue({
          dataAlarm: recordData.dataAlarm.toString(),
          dataRecord: recordData.dataRecord.toString(),
          dataRecordType: recordData.RecordType.toString(),
          dataRecordChargeValue: recordData.RecordDataCharge.toString(),
          dataRecordTime: recordData.recordInterval.toString()
        }) : componentInstance8.editForm.setFieldsValue({
          dataRecord: recordData.dataRecord.toString(),
          dataAlarm: recordData.dataAlarm.toString()
        });
      }, 500);
    }
  }
};</script>
<style>
/* 反编译自原项目编译样式 chunk-08638ec8.css */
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
.ant-form-item {
  margin-bottom: 5px;
}
</style>
<style>
/* 反编译自原项目编译样式 chunk-0f1374f1.css */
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
  -webkit-animation: nprogress-spinner-b75bc788 0.4s linear infinite;
  animation: nprogress-spinner-b75bc788 0.4s linear infinite;
}
.nprogress-custom-parent {
  overflow: hidden;
  position: relative;
}
.nprogress-custom-parent #nprogress .bar,
.nprogress-custom-parent #nprogress .spinner {
  position: absolute;
}
@-webkit-keyframes nprogress-spinner-b75bc788 {
  0% {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
  }
}
@keyframes nprogress-spinner-b75bc788 {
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

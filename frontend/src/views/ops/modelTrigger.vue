<template>
<a-card>
  <a-spin style="z-index: 9999; margin-right: -300px" size="large" :spinning="ShowRegisterLoading" tip="Loading...">
    <a-drawer :title="$t('alarm.trigger.addTriggerTitle')" :width="720" :visible="visible" :body-style="{paddingBottom:'80px'}" :after-visible-change="afterVisibleChange" @close="onClose">
      <a-form :form="form" layout="vertical">
        <a-row :gutter="16">
          <a-col :span="24">
            <a-form-item style="margin-bottom: 5px" :label="$t('alarm.trigger.TriggerAddName')">
              <a-input autocomplete="autocomplete" v-decorator="['TriggerAddName',{rules:[{required:true,message:$t('alarm.trigger.TriggerAddName'),whitespace:true}]}]">
              </a-input>
            </a-form-item>
          </a-col>
        </a-row>
        <a-row :gutter="16">
          <a-col :span="8">
            <a-form-item style="margin-bottom: 5px" :label="$t('alarm.trigger.DeviceType')">
              <a-select :disabled="isEdit" v-decorator="['DeviceType',{rules:[{required:true,message:$t('alarm.trigger.DeviceType')}]}]" @change="changeDeviceType">
                <template v-for="(item, index) in supportDeviceList">
                  <a-select-option :value="item.type" :key="index">
                    {{ $t(item.name) }}</a-select-option>
                  </template>
                </a-select>
              </a-form-item>
            </a-col>
            <a-col :span="8">
              <a-form-item style="margin-bottom: 5px" :label="$t('alarm.trigger.DeviceModel')">
                <a-select allowClear="" :disabled="isEdit" v-decorator="['DeviceModel',{rules:[{required:true,message:$t('alarm.trigger.DeviceModel')}]}]" @change="changeDeviceModel">
                  <template v-for="(item, index) in supportDeviceModelList">
                    <a-select-option :value="item.uuid" :key="index">
                      {{ item.modelName }}</a-select-option>
                    </template>
                  </a-select>
                </a-form-item>
              </a-col>
              <a-col :span="8">
                <a-form-item style="margin-bottom: 5px" :label="$t('alarm.trigger.DeviceModelData')">
                  <a-select show-search="" option-filter-prop="children" :filter-option="filterOption" v-decorator="['DeviceModelData',{rules:[{required:true,message:$t('alarm.trigger.DeviceModel')}]}]">
                    <template v-for="(item, index) in dataModelList">
                      <a-select-option :value="item.uuid" :key="index">
                        {{ item.name }}</a-select-option>
                      </template>
                    </a-select>
                  </a-form-item>
                </a-col>
              </a-row>
              <a-row :gutter="16">
                <a-col :span="8">
                  <a-form-item style="margin-bottom: 5px" :label="$t('alarm.trigger.TriggerCondition')">
                    <a-select show-search="" option-filter-prop="children" v-decorator="['TriggerCondition',{rules:[{required:true,message:$t('alarm.trigger.TriggerCondition')}]}]" @change="changeCondition">
                      <a-select-option value=">">
                        {{ $t('alarm.trigger.TriggerConditionGreater') }}</a-select-option>
                        <a-select-option value=">=">
                          {{ $t('alarm.trigger.TriggerConditionGreaterEq') }}</a-select-option>
                          <a-select-option value="<">
                            {{ $t('alarm.trigger.TriggerConditionLess') }}</a-select-option>
                            <a-select-option value="<=">
                              {{ $t('alarm.trigger.TriggerConditionLessEq') }}</a-select-option>
                              <a-select-option value="=">
                                {{ $t('alarm.trigger.TriggerConditionEqual') }}</a-select-option>
                                <a-select-option value="!=">
                                  {{ $t('alarm.trigger.TriggerConditionNot') }}</a-select-option>
                                  <a-select-option value="&amp;&amp;">
                                    {{ $t('alarm.trigger.TriggerConditionRange') }}</a-select-option>
                                    <a-select-option value="||">
                                      {{ $t('alarm.trigger.TriggerConditionOutRange') }}</a-select-option>
                                    </a-select>
                                  </a-form-item>
                                </a-col>
                                <a-col :span="8">
                                  <a-form-item style="margin-bottom: 5px" :label="$t('alarm.trigger.TriggerConditionXValue')">
                                    <a-input autocomplete="autocomplete" v-decorator="['XValue',{rules:[{required:true,message:$t('alarm.trigger.TriggerConditionXValue'),whitespace:true}]}]">
                                    </a-input>
                                  </a-form-item>
                                </a-col>
                                <template v-if="'&amp;&amp;'==conditionExpress||'||'==conditionExpress">
                                  <a-col :span="8">
                                    <a-form-item style="margin-bottom: 5px" :label="$t('alarm.trigger.TriggerConditionYValue')">
                                      <a-input autocomplete="autocomplete" v-decorator="['YValue',{rules:[{required:true,message:$t('alarm.trigger.TriggerConditionYValue'),whitespace:true}]}]">
                                      </a-input>
                                    </a-form-item>
                                  </a-col>
                                </template>
                              </a-row>
                              <a-row :gutter="16">
                                <a-col :span="24">
                                  <a-form-item style="margin-bottom: 5px">
                                    <span slot="label">
                                      {{ $t('alarm.trigger.TriggerKeepTime') }}
                                      <a-tooltip :title="$t('alarm.trigger.TriggerKeepTimeTips')">
                                        <a-icon type="question-circle-o">
                                        </a-icon>
                                      </a-tooltip>
                                    </span>
                                    <a-input-number style="width: 100%" :min="500" v-decorator="['TriggerKeepTime',{rules:[{required:true,message:$t('alarm.trigger.TriggerKeepTime')}]}]">
                                    </a-input-number>
                                  </a-form-item>
                                </a-col>
                              </a-row>
                              <a-row :gutter="16">
                                <a-col :span="12">
                                  <a-form-item style="margin-bottom: 20px" :label="$t('alarm.trigger.TriggerAlarmSwitch')">
                                    <a-switch v-decorator="['TriggerAlarmSwitch',{rules:[{required:true,message:$t('alarm.trigger.TriggerAlarmSwitch')}],initialValue:false,valuePropName:'checked'}]" @change="onTriggerAlarmSwitchChange">
                                      <a-icon type="check" slot="checkedChildren">
                                      </a-icon>
                                      <a-icon type="close" slot="unCheckedChildren">
                                      </a-icon>
                                    </a-switch>
                                  </a-form-item>
                                </a-col>
                              </a-row>
                              <transition name="plus-icon">
                                <template v-if="TriggerAlarmSwitchStatus">
                                  <a-row :gutter="16">
                                    <section class="code-box">
                                      <section class="code-box-meta markdown">
                                        <h4>
                                          {{ $t('alarm.trigger.TriggerAlarmSwitch') }}</h4>
                                          <div class="code-box-actions">
                                            <a-col :span="24">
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
                                                      </a-col>
                                                      <a-col :span="12">
                                                        <a-form-item style="margin-bottom: 0px" :label="$t('alarm.trigger.TriggerAlarmShowText')">
                                                          <a-textarea :rows="4" v-decorator="['TriggerAlarmShowText',{rules:[{required:true,message:$t('alarm.trigger.TriggerAlarmShowText')}]}]">
                                                          </a-textarea>
                                                        </a-form-item>
                                                      </a-col>
                                                      <a-col :span="12">
                                                        <a-form-item style="margin-bottom: 0px" :label="$t('alarm.trigger.TriggerAlarmHideText')">
                                                          <a-textarea :rows="4" v-decorator="['TriggerAlarmHideText',{rules:[{required:false,message:$t('alarm.trigger.TriggerAlarmHideText')}]}]">
                                                          </a-textarea>
                                                        </a-form-item>
                                                      </a-col>
                                                    </div>
                                                  </section>
                                                </section>
                                              </a-row>
                                            </template>
                                          </transition>
                                          <a-row :gutter="16">
                                            <a-col :span="12">
                                              <a-form-item style="margin-bottom: 20px" :label="$t('alarm.trigger.TriggerLinkageSwitch')">
                                                <a-switch v-decorator="['TriggerLinkageSwitch',{rules:[{required:true,message:$t('alarm.trigger.TriggerLinkageSwitch')}],initialValue:false,valuePropName:'checked'}]" @change="onTriggerLinkageSwitch">
                                                  <a-icon type="check" slot="checkedChildren">
                                                  </a-icon>
                                                  <a-icon type="close" slot="unCheckedChildren">
                                                  </a-icon>
                                                </a-switch>
                                              </a-form-item>
                                            </a-col>
                                          </a-row>
                                          <transition name="plus-icon">
                                            <template v-if="TriggerLinkageSwitchStatus">
                                              <a-row :gutter="16">
                                                <section class="code-box">
                                                  <section class="code-box-meta markdown">
                                                    <h4>
                                                      {{ $t('alarm.trigger.TriggerLinkageSwitch') }}</h4>
                                                      <div class="code-box-actions">
                                                        <a-col :span="24">
                                                          <a-form-item style="margin-bottom: 0px" :label="$t('alarm.trigger.DeviceLinkModelData')">
                                                            <a-select show-search="" option-filter-prop="children" :filter-option="filterOption" v-decorator="['DeviceLinkModelData',{rules:[{required:true,message:$t('alarm.trigger.DeviceLinkModelData')}]}]">
                                                              <template v-for="(item, index) in dataModelList">
                                                                <a-select-option :value="item.uuid" :key="index">
                                                                  {{ item.name }}</a-select-option>
                                                                </template>
                                                              </a-select>
                                                            </a-form-item>
                                                          </a-col>
                                                          <a-col :span="24">
                                                            <a-form-item style="margin-bottom: 0px" :label="$t('alarm.trigger.TriggerLinkageAlarmValue')">
                                                              <a-input v-decorator="['TriggerLinkageAlarmValue',{rules:[{required:true,message:$t('alarm.trigger.TriggerLinkageAlarmValue')}]}]">
                                                              </a-input>
                                                            </a-form-item>
                                                          </a-col>
                                                          <a-col :span="24">
                                                            <a-form-item style="margin-bottom: 0px" :label="$t('alarm.trigger.TriggerLinkageAlarmClearValue')">
                                                              <a-input v-decorator="['TriggerLinkageAlarmClearValue',{rules:[{required:false,message:$t('alarm.trigger.TriggerLinkageAlarmClearValue')}]}]">
                                                              </a-input>
                                                            </a-form-item>
                                                          </a-col>
                                                        </div>
                                                      </section>
                                                    </section>
                                                  </a-row>
                                                </template>
                                              </transition>
                                            </a-form>
                                            <div :style="{position:'absolute',right:0,bottom:0,width:'100%',borderTop:'1px solid #e9e9e9',padding:'10px 16px',background:'#fff',textAlign:'right',zIndex:1}">
                                              <template v-if="isEdit">
                                                <a-button :style="{marginRight:'8px'}" type="primary" @click="EditTriggerBtn">
                                                  {{ $t('alarm.trigger.EditTriggerBtn') }}</a-button>
                                                </template>
                                                <template v-else>
                                                  <a-button :style="{marginRight:'8px'}" type="primary" @click="AddTriggerBtn">
                                                    {{ $t('alarm.trigger.AddTriggerBtn') }}</a-button>
                                                  </template>
                                                  <a-button @click="onClose">
                                                    {{ $t('device.CancelButton') }}</a-button>
                                                  </div>
                                                </a-drawer>
                                              </a-spin>
                                              <a-space class="operator">
                                                <a-button type="primary" icon="plus" @click="ShowAddTrigger('add')">
                                                  {{ $t('dataModel.newModel') }}</a-button>
                                                  <a-button type="default" icon="sync" :loading="messageShowLoad" @click="GetTriggerList">
                                                    {{ $t('dataModel.refModel') }}</a-button>
                                                  </a-space>
                                                  <div>
                                                    <a-spin style="padding: 1px" :spinning="messageShowLoad" tip="Loading...">
                                                      <a-table :pagination="pagination" :columns="columns" :data-source="dataSource" rowKey="TriggerName">
                                                        <template v-for="(item, index) in columns">
                                                          <template :slot="item.slotName">
                                                            <span :key="index">
                                                              {{ $t(item.slotName) }}</span>
                                                            </template>
                                                          </template>
                                                          <template #TriggerType="slotScope">
                                                            <div>
                                                              <template v-if="1==slotScope">
                                                                <span>
                                                                  {{ $t('alarm.trigger.TriggerLinkType') }}</span>
                                                                </template>
                                                                <template v-else>
                                                                  <template v-if="2==slotScope">
                                                                    <span>
                                                                      {{ $t('alarm.trigger.TriggerAlarmType') }}</span>
                                                                    </template>
                                                                    <template v-else>
                                                                      <template v-if="3==slotScope">
                                                                        <span>
                                                                          {{ $t('alarm.trigger.TriggerLinkAndAlarmType') }}</span>
                                                                        </template>
                                                                      </template>
                                                                    </template>
                                                                  </div>
                                                                </template>
                                                                <template #UpdatedAt="slotScope">
                                                                  <div>
                                                                    <span>
                                                                      {{ slotScope | formatDate }}</span>
                                                                    </div>
                                                                  </template>
                                                                  <template #action="slotScope, slotData">
                                                                    <div>
                                                                      <a style="cursor: pointer; color: #13C2C2" type="link" @click="gotoEditTrigger(slotData)">
                                                                        <a-icon type="edit">
                                                                        </a-icon>
                                                                        <span style="margin-left: 2px">
                                                                          {{ $t('alarm.trigger.Detail') }}</span>
                                                                        </a>
                                                                        |
                                                                        <a-popconfirm :title="$t('dataModel.deleteConfirm')" @confirm="deleteRecord(slotData)">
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
                                                                </div>
                                                              </a-card>
</template>

<script>import * as monitorApi from "@/api/services/monitorApi.js";
import * as snmpApi from "@/api/services/snmpApi.js";
import * as alarmApi from "@/api/services/alarmApi.js";
import * as dateFormat from "@/utils/modules/dateFormat.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
export default {
  name: "trigger",
  data: function () {
    return {
      pagination: {
        pageSize: 15,
        showSizeChanger: true
      },
      editTriggerID: 0,
      dataModelList: [],
      dataLinkModelList: [],
      ShowRegisterLoading: false,
      supportDeviceList: [],
      supportLinkDeviceList: [],
      supportDeviceModelList: [],
      supportLinkDeviceModelList: [],
      visible: false,
      isEdit: false,
      DeviceType: 0,
      form: this.$form.createForm(this),
      messageShowLoad: false,
      advanced: true,
      TriggerAlarmSwitchStatus: false,
      TriggerLinkageSwitchStatus: false,
      refIconLoading: false,
      columns: [{
        width: "20%",
        slotName: "alarm.trigger.TriggerAddName",
        scopedSlots: {
          customRender: "TriggerName",
          title: "alarm.trigger.TriggerAddName"
        },
        dataIndex: "TriggerName"
      }, {
        slotName: "alarm.trigger.TriggerType",
        width: "10%",
        scopedSlots: {
          customRender: "TriggerType",
          title: "alarm.trigger.TriggerType"
        },
        dataIndex: "TriggerType"
      }, {
        slotName: "alarm.trigger.TriggerCondition",
        width: "10%",
        scopedSlots: {
          customRender: "TriggerCondition",
          title: "alarm.trigger.TriggerCondition"
        },
        dataIndex: "TriggerCondition"
      }, {
        slotName: "alarm.trigger.TriggerUpdatedAt",
        width: "10%",
        scopedSlots: {
          customRender: "UpdatedAt",
          title: "alarm.trigger.TriggerUpdatedAt"
        },
        dataIndex: "UpdatedAt"
      }, {
        slotName: "dataModel.modelTableOpt",
        width: "10%",
        scopedSlots: {
          customRender: "action",
          title: "dataModel.modelTableOpt"
        }
      }],
      dataSource: [],
      conditionExpress: "",
      selectedRows: []
    };
  },
  authorize: {
    deleteRecord: "delete"
  },
  mounted: function () {
    this.getSupportDevice();
  },
  activated: function () {
    this._hasBeenActivated && this.getSupportDevice();
    this._hasBeenActivated = true;
  },
  filters: {
    formatDate: function (value) {
      return dateFormat.formatDateTimeValue(value, "yyyy-MM-dd hh:mm:ss");
    }
  },
  created: function () {
    this.dataSource = [];
    this.getModelList(0);
    this.GetTriggerList();
  },
  methods: {
    onTriggerAlarmSwitchChange: function (itemValue) {
      this.TriggerAlarmSwitchStatus = itemValue;
    },
    onTriggerLinkageSwitch: function (currentValue) {
      this.TriggerLinkageSwitchStatus = currentValue;
    },
    getDeviceDataModel: function (fieldValue, entryValue) {
      var muidRecord = {
        muid: entryValue,
        type: this.DeviceType
      };
      fieldValue == 1 ? this.dataModelList = [] : this.dataLinkModelList = [];
      var componentInstance = this;
      return this.messageShowLoad = true, snmpApi.snmpmodelgetmibs2(muidRecord).then(function (response) {
        if (componentInstance.messageShowLoad = false, response.data.mibs.length > 0) {
          for (var resultRecord = {}, numericValue = 0; numericValue < response.data.mibs.length; numericValue++) {
            resultRecord.id = numericValue.toString();
            resultRecord.name = response.data.mibs[numericValue].name;
            resultRecord.uuid = response.data.mibs[numericValue].uuid;
            fieldValue == 1 ? componentInstance.dataModelList.push(resultRecord) : componentInstance.dataLinkModelList.push(resultRecord);
            resultRecord = {};
          }
        }
      });
    },
    changeDeviceType: function (dataValue) {
      return this.DeviceType = dataValue, this.dataModelList = [], this.supportDeviceModelList = [], this.isEdit != 1 && this.form.setFieldsValue({
        DeviceModel: "",
        DeviceModelData: ""
      }), this.getModelList(1);
    },
    changeDeviceModel: function (optionValue) {
      return this.dataModelList = [], this.isEdit != 1 && this.form.setFieldsValue({
        DeviceModelData: ""
      }), this.getDeviceDataModel(1, optionValue);
    },
    changeCondition: function (inputValue) {
      this.conditionExpress = inputValue;
    },
    getSupportDevice: function () {
      var componentInstance2 = this;
      monitorApi.supportDevice().then(function (response2) {
        componentInstance2.supportDeviceList = response2.data.list;
        componentInstance2.supportLinkDeviceList = response2.data.list;
      });
    },
    getModelList: function (resultValue) {
      var componentInstance3 = this;
      resultValue == 1 ? this.supportDeviceModelList = [] : (resultValue == 2 || (this.supportDeviceModelList = []), this.supportLinkDeviceModelList = []);
      var entityRecord = {
        type: this.DeviceType
      };
      return snmpApi.snmpmodellist(entityRecord).then(function (response3) {
        var resultRecord2 = {};
        if (null != response3.data.list) {
          for (var numericValue2 = 0; numericValue2 < response3.data.list.length; numericValue2++) {
            resultRecord2.uuid = response3.data.list[numericValue2].uuid;
            resultRecord2.modelName = response3.data.list[numericValue2].name;
            resultValue == 1 ? componentInstance3.supportDeviceModelList.push(resultRecord2) : (resultValue == 2 || componentInstance3.supportDeviceModelList.push(resultRecord2), componentInstance3.supportLinkDeviceModelList.push(resultRecord2));
            resultRecord2 = {};
          }
        }
      });
    },
    filterOption: function (toLowerCaseValue, componentOptionsValue) {
      return componentOptionsValue.componentOptions.children[0].text.toLowerCase().indexOf(toLowerCaseValue.toLowerCase()) >= 0;
    },
    deleteRecord: function (iDValue) {
      var iDRecord = {
          ID: parseInt(iDValue.ID),
          name: iDValue.TriggerName
        },
        componentInstance4 = this;
      alarmApi.alarmTriggerDel(iDRecord).then(function (response4) {
        response4.data.code == 0 ? (componentInstance4.dataSource = componentInstance4.dataSource.filter(function (item) {
          return item.ID !== iDValue.ID;
        }), componentInstance4.selectedRows = componentInstance4.selectedRows.filter(function (item2) {
          return item2.ID !== iDValue.ID;
        })) : response4.data.code == 2004 && componentInstance4.$message.error(componentInstance4.$t("dataModel.modelBand"));
      }).catch(function () {
        componentInstance4.$message.error(componentInstance4.$t("loginPage.serverError"), 3);
      });
    },
    ShowAddTrigger: function () {
      this.form.setFieldsValue({
        TriggerAddName: "",
        DeviceType: "",
        DeviceModel: "",
        DeviceModelData: "",
        TriggerCondition: "",
        XValue: "",
        TriggerAlarmShowText: "",
        TriggerAlarmHideText: "",
        TriggerAlarmSwitch: false,
        TriggerLinkageSwitch: false
      });
      this.TriggerAlarmSwitchStatus = false;
      this.TriggerLinkageSwitchStatus = false;
      this.visible = true;
      this.isEdit = false;
    },
    AddTriggerBtn: function () {
      var componentInstance5 = this;
      this.TriggerAlarmSwitchStatus != 0 || this.TriggerLinkageSwitchStatus != 0 ? this.form.validateFields(function (selectedValue) {
        if (!selectedValue) {
          var triggerNameRecord = {
            TriggerName: componentInstance5.form.getFieldValue("TriggerAddName"),
            TriggerDeviceModelUuid: componentInstance5.form.getFieldValue("DeviceModel"),
            TriggerModelDataUuid: componentInstance5.form.getFieldValue("DeviceModelData"),
            TriggerCondition: componentInstance5.form.getFieldValue("TriggerCondition"),
            TriggerDeviceType: parseInt(componentInstance5.form.getFieldValue("DeviceType")),
            TriggerXValue: componentInstance5.form.getFieldValue("XValue"),
            TriggerKeepTime: parseInt(componentInstance5.form.getFieldValue("TriggerKeepTime"))
          };
          if ("&&" != triggerNameRecord.TriggerCondition && "||" != triggerNameRecord.TriggerCondition || (triggerNameRecord.TriggerYValue = componentInstance5.form.getFieldValue("YValue")), componentInstance5.TriggerAlarmSwitchStatus && (triggerNameRecord.TriggerAlarmShowText = componentInstance5.form.getFieldValue("TriggerAlarmShowText"), triggerNameRecord.TriggerAlarmHideText = componentInstance5.form.getFieldValue("TriggerAlarmHideText"), triggerNameRecord.TriggerAlarmLevel = parseInt(componentInstance5.form.getFieldValue("AlarmLevel"))), componentInstance5.TriggerLinkageSwitchStatus && (triggerNameRecord.TriggerLinkDeviceType = parseInt(componentInstance5.form.getFieldValue("DeviceType")), triggerNameRecord.TriggerLinkdeviceModelUuid = componentInstance5.form.getFieldValue("DeviceModel"), triggerNameRecord.TriggerLinkModelDataUuid = componentInstance5.form.getFieldValue("DeviceLinkModelData"), triggerNameRecord.TriggerLinkageAlarmValue = componentInstance5.form.getFieldValue("TriggerLinkageAlarmValue"), triggerNameRecord.TriggerLinkageAlarmClearValue = componentInstance5.form.getFieldValue("TriggerLinkageAlarmClearValue")), componentInstance5.TriggerAlarmSwitchStatus == 1 && componentInstance5.TriggerLinkageSwitchStatus == 1) triggerNameRecord.TriggerType = 3;else {
            if (componentInstance5.TriggerLinkageSwitchStatus) triggerNameRecord.TriggerType = 1;else {
              if (!componentInstance5.TriggerAlarmSwitchStatus) return void componentInstance5.$message.error(componentInstance5.$t("alarm.trigger.TriggerParamsError"), 3);
              triggerNameRecord.TriggerType = 2;
            }
          }
          var localValue = componentInstance5;
          alarmApi.alarmTriggerAdd(triggerNameRecord).then(function (response5) {
            response5.data.code == 0 ? (localValue.GetTriggerList(), localValue.visible = false, localValue.$message.success(localValue.$t("alarm.trigger.AddSuccess"), 3)) : response5.data.code == 3001 ? localValue.$message.error(localValue.$t("alarm.trigger.NameExist"), 3) : response5.data.code == 3004 ? localValue.$message.error(localValue.$t("alarm.trigger.BangDing"), 3) : localValue.$message.error(localValue.$t("alarm.trigger.AddFailed"), 3);
          }).catch(function () {
            localValue.$message.error(localValue.$t("loginPage.serverError"), 3);
          });
        }
      }) : this.$message.error(this.$t("alarm.trigger.TriggerParamsError"), 3);
    },
    EditTriggerBtn: function () {
      var componentInstance6 = this;
      this.TriggerAlarmSwitchStatus != 0 || this.TriggerLinkageSwitchStatus != 0 ? this.form.validateFields(function (cellValue) {
        if (!cellValue) {
          var iDRecord2 = {
            ID: parseInt(componentInstance6.editTriggerID),
            TriggerName: componentInstance6.form.getFieldValue("TriggerAddName"),
            TriggerDeviceModelUuid: componentInstance6.form.getFieldValue("DeviceModel"),
            TriggerModelDataUuid: componentInstance6.form.getFieldValue("DeviceModelData"),
            TriggerCondition: componentInstance6.form.getFieldValue("TriggerCondition"),
            TriggerDeviceType: parseInt(componentInstance6.form.getFieldValue("DeviceType")),
            TriggerXValue: componentInstance6.form.getFieldValue("XValue"),
            TriggerKeepTime: parseInt(componentInstance6.form.getFieldValue("TriggerKeepTime"))
          };
          "&&" != iDRecord2.TriggerCondition && "||" != iDRecord2.TriggerCondition || (iDRecord2.TriggerYValue = componentInstance6.form.getFieldValue("YValue"));
          componentInstance6.TriggerAlarmSwitchStatus && (iDRecord2.TriggerAlarmShowText = componentInstance6.form.getFieldValue("TriggerAlarmShowText"), iDRecord2.TriggerAlarmHideText = componentInstance6.form.getFieldValue("TriggerAlarmHideText"), iDRecord2.TriggerAlarmLevel = parseInt(componentInstance6.form.getFieldValue("AlarmLevel")));
          componentInstance6.TriggerLinkageSwitchStatus && (iDRecord2.TriggerLinkDeviceType = parseInt(componentInstance6.form.getFieldValue("DeviceType")), iDRecord2.TriggerLinkdeviceModelUuid = componentInstance6.form.getFieldValue("DeviceModel"), iDRecord2.TriggerLinkModelDataUuid = componentInstance6.form.getFieldValue("DeviceLinkModelData"), iDRecord2.TriggerLinkageAlarmValue = componentInstance6.form.getFieldValue("TriggerLinkageAlarmValue"), iDRecord2.TriggerLinkageAlarmClearValue = componentInstance6.form.getFieldValue("TriggerLinkageAlarmClearValue"));
          componentInstance6.TriggerAlarmSwitchStatus == 1 && componentInstance6.TriggerLinkageSwitchStatus == 1 ? iDRecord2.TriggerType = 3 : componentInstance6.TriggerLinkageSwitchStatus ? iDRecord2.TriggerType = 1 : componentInstance6.TriggerAlarmSwitchStatus && (iDRecord2.TriggerType = 2);
          var localValue2 = componentInstance6;
          alarmApi.alarmTriggerEdit(iDRecord2).then(function (response6) {
            response6.data.code == 0 ? (localValue2.GetTriggerList(), localValue2.visible = false, localValue2.$message.success(localValue2.$t("alarm.trigger.EditSuccess"), 3)) : response6.data.code == 3001 ? localValue2.$message.error(localValue2.$t("alarm.trigger.NameExist"), 3) : response6.data.code == 3002 ? localValue2.$message.error(localValue2.$t("alarm.trigger.AddFailed"), 3) : response6.data.code == 3004 ? localValue2.$message.error(localValue2.$t("alarm.trigger.BangDing"), 3) : localValue2.$message.error(localValue2.$t("alarm.trigger.AddFailed"), 3);
          }).catch(function () {
            localValue2.$message.error(localValue2.$t("loginPage.serverError"), 3);
          });
        }
      }) : this.$message.error(this.$t("alarm.trigger.TriggerParamsError"), 3);
    },
    GetTriggerList: function () {
      var componentInstance7 = this;
      this.dataSource = [];
      this.messageShowLoad = true;
      alarmApi.getAlarmTriggerList().then(function (response7) {
        componentInstance7.messageShowLoad = false;
        response7.data.code == 0 && (componentInstance7.dataSource = response7.data.list);
      }).catch(function () {
        componentInstance7.messageShowLoad = false;
        componentInstance7.$message.error(componentInstance7.$t("loginPage.serverError"), 3);
      });
    },
    gotoEditTrigger: function (iDValue2) {
      var componentInstance8 = this;
      this.isEdit = true;
      this.editTriggerID = iDValue2.ID;
      this.ShowRegisterLoading = true;
      iDValue2.TriggerType == 3 ? (this.TriggerAlarmSwitchStatus = true, this.TriggerLinkageSwitchStatus = true) : iDValue2.TriggerType == 1 ? (this.TriggerAlarmSwitchStatus = false, this.TriggerLinkageSwitchStatus = true) : iDValue2.TriggerType == 2 && (this.TriggerLinkageSwitchStatus = false, this.TriggerAlarmSwitchStatus = true);
      this.conditionExpress = iDValue2.TriggerCondition;
      this.visible = true;
      this.changeDeviceType(iDValue2.TriggerDeviceType).then(function () {
        return componentInstance8.changeDeviceModel(iDValue2.TriggerDeviceModelUuid);
      }).then(function () {
        componentInstance8.applyEditFormValues(iDValue2);
      }).catch(function () {
        componentInstance8.applyEditFormValues(iDValue2);
      });
    },
    applyEditFormValues: function (triggerNameValue) {
      this.form.setFieldsValue({
        TriggerAddName: triggerNameValue.TriggerName,
        DeviceType: triggerNameValue.TriggerDeviceType,
        DeviceModel: triggerNameValue.TriggerDeviceModelUuid,
        DeviceModelData: triggerNameValue.TriggerModelDataUuid,
        TriggerCondition: triggerNameValue.TriggerCondition,
        XValue: triggerNameValue.TriggerXValue,
        TriggerKeepTime: triggerNameValue.TriggerKeepTime.toString()
      });
      "&&" != triggerNameValue.TriggerCondition && "||" != triggerNameValue.TriggerCondition || this.form.setFieldsValue({
        YValue: triggerNameValue.TriggerYValue
      });
      triggerNameValue.TriggerType == 3 ? this.form.setFieldsValue({
        TriggerAlarmSwitch: true,
        TriggerLinkageSwitch: true,
        TriggerAlarmShowText: triggerNameValue.TriggerAlarmShowText,
        TriggerAlarmHideText: triggerNameValue.TriggerAlarmHideText,
        AlarmLevel: triggerNameValue.TriggerAlarmLevel.toString(),
        DeviceLinkModelData: triggerNameValue.TriggerLinkModelDataUuid,
        TriggerLinkageAlarmValue: triggerNameValue.TriggerLinkageAlarmValue,
        TriggerLinkageAlarmClearValue: triggerNameValue.TriggerLinkageAlarmClearValue
      }) : triggerNameValue.TriggerType == 1 ? this.form.setFieldsValue({
        TriggerAlarmSwitch: false,
        TriggerLinkageSwitch: true,
        DeviceLinkModelData: triggerNameValue.TriggerLinkModelDataUuid,
        TriggerLinkageAlarmValue: triggerNameValue.TriggerLinkageAlarmValue,
        TriggerLinkageAlarmClearValue: triggerNameValue.TriggerLinkageAlarmClearValue
      }) : triggerNameValue.TriggerType == 2 && this.form.setFieldsValue({
        TriggerAlarmSwitch: true,
        TriggerLinkageSwitch: false,
        TriggerAlarmShowText: triggerNameValue.TriggerAlarmShowText,
        TriggerAlarmHideText: triggerNameValue.TriggerAlarmHideText,
        AlarmLevel: triggerNameValue.TriggerAlarmLevel.toString()
      });
      this.ShowRegisterLoading = false;
    },
    afterVisibleChange: function (rowValue) {
      rowValue || (this.edit = false);
    },
    onClose: function () {
      this.visible = false;
    }
  }
};</script>
<style>
/* 反编译自原项目编译样式 chunk-4647540c.css */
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
  -webkit-animation: nprogress-spinner-5fe1246f 0.4s linear infinite;
  animation: nprogress-spinner-5fe1246f 0.4s linear infinite;
}
.nprogress-custom-parent {
  overflow: hidden;
  position: relative;
}
.nprogress-custom-parent #nprogress .bar,
.nprogress-custom-parent #nprogress .spinner {
  position: absolute;
}
@-webkit-keyframes nprogress-spinner-5fe1246f {
  0% {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
  }
}
@keyframes nprogress-spinner-5fe1246f {
  0% {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
    transform: rotate(1turn);
  }
}
.operator {
  margin-bottom: 18px;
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
.permission-block {
  margin-bottom: 8px;
}
.permission-title {
  margin-bottom: 10px;
  color: #606266;
  font-weight: 500;
}
.menu-permission-panel {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  gap: 12px;
  min-height: 320px;
}
.menu-operation-pane,
.menu-tree-pane {
  max-height: 470px;
  overflow-y: auto;
  overflow-x: hidden;
  border: 1px solid #ebeef5;
  border-radius: 4px;
  background: #fff;
}
.menu-tree-pane {
  padding: 8px 8px 8px 4px;
  min-height: 310px;
}
.menu-operation-pane {
  padding: 10px 12px;
  max-height: none;
}
.menu-operation-title {
  margin-bottom: 10px;
  color: #606266;
  font-size: 13px;
  font-weight: 500;
}
.menu-operation-list {
  display: block;
}
.menu-operation-row {
  display: grid;
  grid-template-columns: minmax(120px, 160px) 1fr;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 16px;
  min-height: 38px;
  padding: 4px 0;
}
.menu-operation-name {
  min-width: 0;
  overflow: hidden;
  color: #303133;
  font-size: 13px;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.menu-operation-group {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  min-width: 0;
  -webkit-column-gap: 22px;
  -moz-column-gap: 22px;
  column-gap: 22px;
  -ms-flex-wrap: nowrap;
  flex-wrap: nowrap;
  white-space: nowrap;
}
.menu-operation-group .ant-checkbox-wrapper {
  margin-left: 0;
  line-height: 24px;
  white-space: nowrap;
}
.device-permission-block {
  height: 100%;
  margin-bottom: 0;
}
.device-permission-tip {
  margin-bottom: 8px;
  color: #909399;
  font-size: 12px;
}
.device-tree-pane {
  height: 430px;
  overflow-y: auto;
  overflow-x: hidden;
  border: 1px solid #ebeef5;
  border-radius: 4px;
  padding: 8px 8px 8px 4px;
  background: #fff;
}
</style>
<style>
/* 反编译自原项目编译样式 chunk-e95054a0.css */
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
}
.disabled,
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
  -webkit-animation: nprogress-spinner 0.4s linear infinite;
  animation: nprogress-spinner 0.4s linear infinite;
}
.nprogress-custom-parent {
  overflow: hidden;
  position: relative;
}
.nprogress-custom-parent #nprogress .bar,
.nprogress-custom-parent #nprogress .spinner {
  position: absolute;
}
@-webkit-keyframes nprogress-spinner {
  0% {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
  }
}
@keyframes nprogress-spinner {
  0% {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
    transform: rotate(1turn);
  }
}
.plus-icon-enter-active {
  -webkit-transition: opacity 0.5s;
  transition: opacity 0.5s;
}
.plus-icon-enter {
  opacity: 0;
}
.plus-icon-leave-active {
  -webkit-transition: opacity 0.5s;
  transition: opacity 0.5s;
}
.plus-icon-leave-to {
  opacity: 0;
}
.plus-icon-enter-to {
  opacity: 1;
}
.code-box-actions {
  padding-top: 12px;
  text-align: center;
  opacity: 0.7;
  -webkit-transition: opacity 0.3s;
  transition: opacity 0.3s;
}
.code-box-meta .demo-description > h4,
.code-box-meta > h4 {
  position: absolute;
  top: -14px;
  padding: 1px 8px;
  margin-left: 16px;
  color: #777;
  border-radius: 2px 2px 0 0;
  background: #fff;
  font-size: 14px;
  width: auto;
}
.code-box {
  border: 1px solid #ebedf0;
  border-radius: 2px;
  display: inline-block;
  width: 100%;
  position: relative;
  padding: 20px;
  -webkit-transition: all 0.2s;
  transition: all 0.2s;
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

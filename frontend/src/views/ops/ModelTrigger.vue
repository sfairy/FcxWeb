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

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import * as monitorApi from "@/api/services/MonitorApi";
import * as snmpApi from "@/api/services/SnmpApi";
import * as alarmApi from "@/api/services/AlarmApi";
import * as dateFormat from "@/utils/modules/DateFormat";
export default defineLooseComponent({
  name: "trigger",
  data: function(this: any) {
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
  mounted: function(this: any) {
    this.getSupportDevice();
  },
  activated: function(this: any) {
    this._hasBeenActivated && this.getSupportDevice();
    this._hasBeenActivated = true;
  },
  filters: {
    formatDate: function(this: any, fieldValueSecondary?: any) {
      return dateFormat.formatDateTimeValue(fieldValueSecondary, "yyyy-MM-dd hh:mm:ss");
    }
  },
  created: function(this: any) {
    this.dataSource = [];
    this.getModelList(0);
    this.GetTriggerList();
  },
  methods: {
    onTriggerAlarmSwitchChange: function(this: any, itemValue?: any) {
      this.TriggerAlarmSwitchStatus = itemValue;
    },
    onTriggerLinkageSwitch: function(this: any, currentValue?: any) {
      this.TriggerLinkageSwitchStatus = currentValue;
    },
    getDeviceDataModel: function(this: any, fieldValue?: any, entryValue?: any) {
      var muidRecord: Record<string, any> = {
        muid: entryValue,
        type: this.DeviceType
      };
      fieldValue == 1 ? this.dataModelList = [] : this.dataLinkModelList = [];
      var componentInstance = this;
      return this.messageShowLoad = true, snmpApi.snmpmodelgetmibsSecondary(muidRecord).then(function(this: any, response?: any) {
        if (componentInstance.messageShowLoad = false, response.data.mibs.length > 0) {
          for (var resultRecord: any = {}, numericValue = 0; numericValue < response.data.mibs.length; numericValue++) {
            resultRecord.id = numericValue.toString();
            resultRecord.name = response.data.mibs[numericValue].name;
            resultRecord.uuid = response.data.mibs[numericValue].uuid;
            fieldValue == 1 ? componentInstance.dataModelList.push(resultRecord) : componentInstance.dataLinkModelList.push(resultRecord);
            resultRecord = {};
          }
        }
      });
    },
    changeDeviceType: function(this: any, dataValue?: any) {
      return this.DeviceType = dataValue, this.dataModelList = [], this.supportDeviceModelList = [], this.isEdit != 1 && this.form.setFieldsValue({
        DeviceModel: "",
        DeviceModelData: ""
      }), this.getModelList(1);
    },
    changeDeviceModel: function(this: any, optionValue?: any) {
      return this.dataModelList = [], this.isEdit != 1 && this.form.setFieldsValue({
        DeviceModelData: ""
      }), this.getDeviceDataModel(1, optionValue);
    },
    changeCondition: function(this: any, inputValue?: any) {
      this.conditionExpress = inputValue;
    },
    getSupportDevice: function(this: any) {
      var componentInstanceSecondary = this;
      monitorApi.supportDevice().then(function(this: any, responseSecondary?: any) {
        componentInstanceSecondary.supportDeviceList = responseSecondary.data.list;
        componentInstanceSecondary.supportLinkDeviceList = responseSecondary.data.list;
      });
    },
    getModelList: function(this: any, resultValue?: any) {
      var componentInstanceTertiary = this;
      resultValue == 1 ? this.supportDeviceModelList = [] : (resultValue == 2 || (this.supportDeviceModelList = []), this.supportLinkDeviceModelList = []);
      var entityRecord: Record<string, any> = {
        type: this.DeviceType
      };
      return snmpApi.snmpmodellist(entityRecord).then(function(this: any, responseTertiary?: any) {
        var resultRecordSecondary: any = {};
        if (null != responseTertiary.data.list) {
          for (var numericValueSecondary = 0; numericValueSecondary < responseTertiary.data.list.length; numericValueSecondary++) {
            resultRecordSecondary.uuid = responseTertiary.data.list[numericValueSecondary].uuid;
            resultRecordSecondary.modelName = responseTertiary.data.list[numericValueSecondary].name;
            resultValue == 1 ? componentInstanceTertiary.supportDeviceModelList.push(resultRecordSecondary) : (resultValue == 2 || componentInstanceTertiary.supportDeviceModelList.push(resultRecordSecondary), componentInstanceTertiary.supportLinkDeviceModelList.push(resultRecordSecondary));
            resultRecordSecondary = {};
          }
        }
      });
    },
    filterOption: function(this: any, toLowerCaseValue?: any, componentOptionsValue?: any) {
      return componentOptionsValue.componentOptions.children[0].text.toLowerCase().indexOf(toLowerCaseValue.toLowerCase()) >= 0;
    },
    deleteRecord: function(this: any, iDValue?: any) {
      var iDRecord: Record<string, any> = {
          ID: parseInt(iDValue.ID),
          name: iDValue.TriggerName
        },
        componentInstanceQuaternary = this;
      alarmApi.alarmTriggerDel(iDRecord).then(function(this: any, responseQuaternary?: any) {
        responseQuaternary.data.code == 0 ? (componentInstanceQuaternary.dataSource = componentInstanceQuaternary.dataSource.filter(function(this: any, entryItem?: any) {
          return entryItem.ID !== iDValue.ID;
        }), componentInstanceQuaternary.selectedRows = componentInstanceQuaternary.selectedRows.filter(function(this: any, entryItemSecondary?: any) {
          return entryItemSecondary.ID !== iDValue.ID;
        })) : responseQuaternary.data.code == 2004 && componentInstanceQuaternary.$message.error(componentInstanceQuaternary.$t("dataModel.modelBand"));
      }).catch(function(this: any) {
        componentInstanceQuaternary.$message.error(componentInstanceQuaternary.$t("loginPage.serverError"), 3);
      });
    },
    ShowAddTrigger: function(this: any) {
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
    AddTriggerBtn: function(this: any) {
      var componentInstanceQuinary = this;
      this.TriggerAlarmSwitchStatus != 0 || this.TriggerLinkageSwitchStatus != 0 ? this.form.validateFields(function(this: any, selectedValue?: any) {
        if (!selectedValue) {
          var triggerNameRecord: Record<string, any> = {
            TriggerName: componentInstanceQuinary.form.getFieldValue("TriggerAddName"),
            TriggerDeviceModelUuid: componentInstanceQuinary.form.getFieldValue("DeviceModel"),
            TriggerModelDataUuid: componentInstanceQuinary.form.getFieldValue("DeviceModelData"),
            TriggerCondition: componentInstanceQuinary.form.getFieldValue("TriggerCondition"),
            TriggerDeviceType: parseInt(componentInstanceQuinary.form.getFieldValue("DeviceType")),
            TriggerXValue: componentInstanceQuinary.form.getFieldValue("XValue"),
            TriggerKeepTime: parseInt(componentInstanceQuinary.form.getFieldValue("TriggerKeepTime"))
          };
          if ("&&" != triggerNameRecord.TriggerCondition && "||" != triggerNameRecord.TriggerCondition || (triggerNameRecord.TriggerYValue = componentInstanceQuinary.form.getFieldValue("YValue")), componentInstanceQuinary.TriggerAlarmSwitchStatus && (triggerNameRecord.TriggerAlarmShowText = componentInstanceQuinary.form.getFieldValue("TriggerAlarmShowText"), triggerNameRecord.TriggerAlarmHideText = componentInstanceQuinary.form.getFieldValue("TriggerAlarmHideText"), triggerNameRecord.TriggerAlarmLevel = parseInt(componentInstanceQuinary.form.getFieldValue("AlarmLevel"))), componentInstanceQuinary.TriggerLinkageSwitchStatus && (triggerNameRecord.TriggerLinkDeviceType = parseInt(componentInstanceQuinary.form.getFieldValue("DeviceType")), triggerNameRecord.TriggerLinkdeviceModelUuid = componentInstanceQuinary.form.getFieldValue("DeviceModel"), triggerNameRecord.TriggerLinkModelDataUuid = componentInstanceQuinary.form.getFieldValue("DeviceLinkModelData"), triggerNameRecord.TriggerLinkageAlarmValue = componentInstanceQuinary.form.getFieldValue("TriggerLinkageAlarmValue"), triggerNameRecord.TriggerLinkageAlarmClearValue = componentInstanceQuinary.form.getFieldValue("TriggerLinkageAlarmClearValue")), componentInstanceQuinary.TriggerAlarmSwitchStatus == 1 && componentInstanceQuinary.TriggerLinkageSwitchStatus == 1) triggerNameRecord.TriggerType = 3;else {
            if (componentInstanceQuinary.TriggerLinkageSwitchStatus) triggerNameRecord.TriggerType = 1;else {
              if (!componentInstanceQuinary.TriggerAlarmSwitchStatus) return void componentInstanceQuinary.$message.error(componentInstanceQuinary.$t("alarm.trigger.TriggerParamsError"), 3);
              triggerNameRecord.TriggerType = 2;
            }
          }
          var localValue = componentInstanceQuinary;
          alarmApi.alarmTriggerAdd(triggerNameRecord).then(function(this: any, responseQuinary?: any) {
            responseQuinary.data.code == 0 ? (localValue.GetTriggerList(), localValue.visible = false, localValue.$message.success(localValue.$t("alarm.trigger.AddSuccess"), 3)) : responseQuinary.data.code == 3001 ? localValue.$message.error(localValue.$t("alarm.trigger.NameExist"), 3) : responseQuinary.data.code == 3004 ? localValue.$message.error(localValue.$t("alarm.trigger.BangDing"), 3) : localValue.$message.error(localValue.$t("alarm.trigger.AddFailed"), 3);
          }).catch(function(this: any) {
            localValue.$message.error(localValue.$t("loginPage.serverError"), 3);
          });
        }
      }) : this.$message.error(this.$t("alarm.trigger.TriggerParamsError"), 3);
    },
    EditTriggerBtn: function(this: any) {
      var componentInstanceSenary = this;
      this.TriggerAlarmSwitchStatus != 0 || this.TriggerLinkageSwitchStatus != 0 ? this.form.validateFields(function(this: any, cellValue?: any) {
        if (!cellValue) {
          var iDRecordSecondary: Record<string, any> = {
            ID: parseInt(componentInstanceSenary.editTriggerID),
            TriggerName: componentInstanceSenary.form.getFieldValue("TriggerAddName"),
            TriggerDeviceModelUuid: componentInstanceSenary.form.getFieldValue("DeviceModel"),
            TriggerModelDataUuid: componentInstanceSenary.form.getFieldValue("DeviceModelData"),
            TriggerCondition: componentInstanceSenary.form.getFieldValue("TriggerCondition"),
            TriggerDeviceType: parseInt(componentInstanceSenary.form.getFieldValue("DeviceType")),
            TriggerXValue: componentInstanceSenary.form.getFieldValue("XValue"),
            TriggerKeepTime: parseInt(componentInstanceSenary.form.getFieldValue("TriggerKeepTime"))
          };
          "&&" != iDRecordSecondary.TriggerCondition && "||" != iDRecordSecondary.TriggerCondition || (iDRecordSecondary.TriggerYValue = componentInstanceSenary.form.getFieldValue("YValue"));
          componentInstanceSenary.TriggerAlarmSwitchStatus && (iDRecordSecondary.TriggerAlarmShowText = componentInstanceSenary.form.getFieldValue("TriggerAlarmShowText"), iDRecordSecondary.TriggerAlarmHideText = componentInstanceSenary.form.getFieldValue("TriggerAlarmHideText"), iDRecordSecondary.TriggerAlarmLevel = parseInt(componentInstanceSenary.form.getFieldValue("AlarmLevel")));
          componentInstanceSenary.TriggerLinkageSwitchStatus && (iDRecordSecondary.TriggerLinkDeviceType = parseInt(componentInstanceSenary.form.getFieldValue("DeviceType")), iDRecordSecondary.TriggerLinkdeviceModelUuid = componentInstanceSenary.form.getFieldValue("DeviceModel"), iDRecordSecondary.TriggerLinkModelDataUuid = componentInstanceSenary.form.getFieldValue("DeviceLinkModelData"), iDRecordSecondary.TriggerLinkageAlarmValue = componentInstanceSenary.form.getFieldValue("TriggerLinkageAlarmValue"), iDRecordSecondary.TriggerLinkageAlarmClearValue = componentInstanceSenary.form.getFieldValue("TriggerLinkageAlarmClearValue"));
          componentInstanceSenary.TriggerAlarmSwitchStatus == 1 && componentInstanceSenary.TriggerLinkageSwitchStatus == 1 ? iDRecordSecondary.TriggerType = 3 : componentInstanceSenary.TriggerLinkageSwitchStatus ? iDRecordSecondary.TriggerType = 1 : componentInstanceSenary.TriggerAlarmSwitchStatus && (iDRecordSecondary.TriggerType = 2);
          var currentValueSecondary = componentInstanceSenary;
          alarmApi.alarmTriggerEdit(iDRecordSecondary).then(function(this: any, responseSenary?: any) {
            responseSenary.data.code == 0 ? (currentValueSecondary.GetTriggerList(), currentValueSecondary.visible = false, currentValueSecondary.$message.success(currentValueSecondary.$t("alarm.trigger.EditSuccess"), 3)) : responseSenary.data.code == 3001 ? currentValueSecondary.$message.error(currentValueSecondary.$t("alarm.trigger.NameExist"), 3) : responseSenary.data.code == 3002 ? currentValueSecondary.$message.error(currentValueSecondary.$t("alarm.trigger.AddFailed"), 3) : responseSenary.data.code == 3004 ? currentValueSecondary.$message.error(currentValueSecondary.$t("alarm.trigger.BangDing"), 3) : currentValueSecondary.$message.error(currentValueSecondary.$t("alarm.trigger.AddFailed"), 3);
          }).catch(function(this: any) {
            currentValueSecondary.$message.error(currentValueSecondary.$t("loginPage.serverError"), 3);
          });
        }
      }) : this.$message.error(this.$t("alarm.trigger.TriggerParamsError"), 3);
    },
    GetTriggerList: function(this: any) {
      var componentInstanceSeptenary = this;
      this.dataSource = [];
      this.messageShowLoad = true;
      alarmApi.getAlarmTriggerList().then(function(this: any, responseSeptenary?: any) {
        componentInstanceSeptenary.messageShowLoad = false;
        responseSeptenary.data.code == 0 && (componentInstanceSeptenary.dataSource = responseSeptenary.data.list);
      }).catch(function(this: any) {
        componentInstanceSeptenary.messageShowLoad = false;
        componentInstanceSeptenary.$message.error(componentInstanceSeptenary.$t("loginPage.serverError"), 3);
      });
    },
    gotoEditTrigger: function(this: any, iDValueSecondary?: any) {
      var componentInstanceOctonary = this;
      this.isEdit = true;
      this.editTriggerID = iDValueSecondary.ID;
      this.ShowRegisterLoading = true;
      iDValueSecondary.TriggerType == 3 ? (this.TriggerAlarmSwitchStatus = true, this.TriggerLinkageSwitchStatus = true) : iDValueSecondary.TriggerType == 1 ? (this.TriggerAlarmSwitchStatus = false, this.TriggerLinkageSwitchStatus = true) : iDValueSecondary.TriggerType == 2 && (this.TriggerLinkageSwitchStatus = false, this.TriggerAlarmSwitchStatus = true);
      this.conditionExpress = iDValueSecondary.TriggerCondition;
      this.visible = true;
      this.changeDeviceType(iDValueSecondary.TriggerDeviceType).then(function(this: any) {
        return componentInstanceOctonary.changeDeviceModel(iDValueSecondary.TriggerDeviceModelUuid);
      }).then(function(this: any) {
        componentInstanceOctonary.applyEditFormValues(iDValueSecondary);
      }).catch(function(this: any) {
        componentInstanceOctonary.applyEditFormValues(iDValueSecondary);
      });
    },
    applyEditFormValues: function(this: any, triggerNameValue?: any) {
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
    afterVisibleChange: function(this: any, rowValue?: any) {
      rowValue || (this.edit = false);
    },
    onClose: function(this: any) {
      this.visible = false;
    }
  }
});
</script>
<style src="@/styles/views/ops/ModelTrigger.css"></style>


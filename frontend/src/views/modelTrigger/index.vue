<template>
<a-card>
  <a-spin size="large" :spinning="ShowRegisterLoading" tip="Loading..." style="z-index: 9999; margin-right: -300px">
    <a-drawer :title="$t(&quot;alarm.trigger.addTriggerTitle&quot;)" width="720" :visible="visible" :body-style="{paddingBottom:&quot;80px&quot;}" :after-visible-change="afterVisibleChange" @close="onClose">
      <a-form :form="form" layout="vertical">
        <a-row gutter="16">
          <a-col span="24">
            <a-form-item :label="$t(&quot;alarm.trigger.TriggerAddName&quot;)" style="margin-bottom: 5px">
              <a-input autocomplete="autocomplete" v-decorator="[&quot;TriggerAddName&quot;,{rules:[{required:true,message:$t(&quot;alarm.trigger.TriggerAddName&quot;),whitespace:true}]}]">
              </a-input>
            </a-form-item>
          </a-col>
        </a-row>
        <a-row gutter="16">
          <a-col span="8">
            <a-form-item :label="$t(&quot;alarm.trigger.DeviceType&quot;)" style="margin-bottom: 5px">
              <a-select :disabled="isEdit" v-decorator="[&quot;DeviceType&quot;,{rules:[{required:true,message:$t(&quot;alarm.trigger.DeviceType&quot;)}]}]" @change="changeDeviceType">
              </a-select>
            </a-form-item>
          </a-col>
          <a-col span="8">
            <a-form-item :label="$t(&quot;alarm.trigger.DeviceModel&quot;)" style="margin-bottom: 5px">
              <a-select allowClear="" :disabled="isEdit" v-decorator="[&quot;DeviceModel&quot;,{rules:[{required:true,message:$t(&quot;alarm.trigger.DeviceModel&quot;)}]}]" @change="changeDeviceModel">
              </a-select>
            </a-form-item>
          </a-col>
          <a-col span="8">
            <a-form-item :label="$t(&quot;alarm.trigger.DeviceModelData&quot;)" style="margin-bottom: 5px">
              <a-select show-search="" option-filter-prop="children" :filter-option="filterOption" v-decorator="[&quot;DeviceModelData&quot;,{rules:[{required:true,message:$t(&quot;alarm.trigger.DeviceModel&quot;)}]}]">
              </a-select>
            </a-form-item>
          </a-col>
        </a-row>
        <a-row gutter="16">
          <a-col span="8">
            <a-form-item :label="$t(&quot;alarm.trigger.TriggerCondition&quot;)" style="margin-bottom: 5px">
              <a-select show-search="" option-filter-prop="children" v-decorator="[&quot;TriggerCondition&quot;,{rules:[{required:true,message:$t(&quot;alarm.trigger.TriggerCondition&quot;)}]}]" @change="changeCondition">
                <a-select-option value=">">
                  {{ " "+$t("alarm.trigger.TriggerConditionGreater")+" " }}</a-select-option>
                  <a-select-option value=">=">
                    {{ " "+$t("alarm.trigger.TriggerConditionGreaterEq")+" " }}</a-select-option>
                    <a-select-option value="<">
                      {{ " "+$t("alarm.trigger.TriggerConditionLess")+" " }}</a-select-option>
                      <a-select-option value="<=">
                        {{ " "+$t("alarm.trigger.TriggerConditionLessEq")+" " }}</a-select-option>
                        <a-select-option value="=">
                          {{ " "+$t("alarm.trigger.TriggerConditionEqual")+" " }}</a-select-option>
                          <a-select-option value="!=">
                            {{ " "+$t("alarm.trigger.TriggerConditionNot")+" " }}</a-select-option>
                            <a-select-option value="&&">
                              {{ " "+$t("alarm.trigger.TriggerConditionRange")+" " }}</a-select-option>
                              <a-select-option value="||">
                                {{ " "+$t("alarm.trigger.TriggerConditionOutRange")+" " }}</a-select-option>
                              </a-select>
                            </a-form-item>
                          </a-col>
                          <a-col span="8">
                            <a-form-item :label="$t(&quot;alarm.trigger.TriggerConditionXValue&quot;)" style="margin-bottom: 5px">
                              <a-input autocomplete="autocomplete" v-decorator="[&quot;XValue&quot;,{rules:[{required:true,message:$t(&quot;alarm.trigger.TriggerConditionXValue&quot;),whitespace:true}]}]">
                              </a-input>
                            </a-form-item>
                          </a-col>
                          <template v-if="&quot;&&&quot;==conditionExpress||&quot;||&quot;==conditionExpress">
                            <a-col span="8">
                              <a-form-item :label="$t(&quot;alarm.trigger.TriggerConditionYValue&quot;)" style="margin-bottom: 5px">
                                <a-input autocomplete="autocomplete" v-decorator="[&quot;YValue&quot;,{rules:[{required:true,message:$t(&quot;alarm.trigger.TriggerConditionYValue&quot;),whitespace:true}]}]">
                                </a-input>
                              </a-form-item>
                            </a-col>
                          </template>
                          <template v-else>
                          </template>
                        </a-row>
                        <a-row gutter="16">
                          <a-col span="24">
                            <a-form-item style="margin-bottom: 5px">
                              <span slot="label">
                                {{ " "+$t("alarm.trigger.TriggerKeepTime")+" " }}
                                <a-tooltip :title="$t(&quot;alarm.trigger.TriggerKeepTimeTips&quot;)">
                                  <a-icon type="question-circle-o">
                                  </a-icon>
                                </a-tooltip>
                              </span>
                              <a-input-number min="500" v-decorator="[&quot;TriggerKeepTime&quot;,{rules:[{required:true,message:$t(&quot;alarm.trigger.TriggerKeepTime&quot;)}]}]" style="width: 100%">
                              </a-input-number>
                            </a-form-item>
                          </a-col>
                        </a-row>
                        <a-row gutter="16">
                          <a-col span="12">
                            <a-form-item :label="$t(&quot;alarm.trigger.TriggerAlarmSwitch&quot;)" style="margin-bottom: 20px">
                              <a-switch v-decorator="[&quot;TriggerAlarmSwitch&quot;,{rules:[{required:true,message:$t(&quot;alarm.trigger.TriggerAlarmSwitch&quot;)}],initialValue:false,valuePropName:&quot;checked&quot;}]" @change="onTriggerAlarmSwitchChange">
                                <a-icon slot="checkedChildren" type="check">
                                </a-icon>
                                <a-icon slot="unCheckedChildren" type="close">
                                </a-icon>
                              </a-switch>
                            </a-form-item>
                          </a-col>
                        </a-row>
                        <transition name="plus-icon">
                          <template v-if="TriggerAlarmSwitchStatus">
                            <a-row gutter="16">
                              <section class="code-box">
                                <section class="code-box-meta markdown">
                                  <h4>
                                    {{ $t("alarm.trigger.TriggerAlarmSwitch") }}</h4>
                                    <div class="code-box-actions">
                                      <a-col span="24">
                                        <a-form-item :label="$t(&quot;dataModel.AlarmLevel&quot;)">
                                          <a-select autocomplete="autocomplete" v-decorator="[&quot;AlarmLevel&quot;,{rules:[{required:true,message:$t(&quot;dataModel.AlarmLevel&quot;)}]}]">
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
                                                </a-col>
                                                <a-col span="12">
                                                  <a-form-item :label="$t(&quot;alarm.trigger.TriggerAlarmShowText&quot;)" style="margin-bottom: 0px">
                                                    <a-textarea rows="4" v-decorator="[&quot;TriggerAlarmShowText&quot;,{rules:[{required:true,message:$t(&quot;alarm.trigger.TriggerAlarmShowText&quot;)}]}]">
                                                    </a-textarea>
                                                  </a-form-item>
                                                </a-col>
                                                <a-col span="12">
                                                  <a-form-item :label="$t(&quot;alarm.trigger.TriggerAlarmHideText&quot;)" style="margin-bottom: 0px">
                                                    <a-textarea rows="4" v-decorator="[&quot;TriggerAlarmHideText&quot;,{rules:[{required:false,message:$t(&quot;alarm.trigger.TriggerAlarmHideText&quot;)}]}]">
                                                    </a-textarea>
                                                  </a-form-item>
                                                </a-col>
                                              </div>
                                            </section>
                                          </section>
                                        </a-row>
                                      </template>
                                      <template v-else>
                                      </template>
                                    </transition>
                                    <a-row gutter="16">
                                      <a-col span="12">
                                        <a-form-item :label="$t(&quot;alarm.trigger.TriggerLinkageSwitch&quot;)" style="margin-bottom: 20px">
                                          <a-switch v-decorator="[&quot;TriggerLinkageSwitch&quot;,{rules:[{required:true,message:$t(&quot;alarm.trigger.TriggerLinkageSwitch&quot;)}],initialValue:false,valuePropName:&quot;checked&quot;}]" @change="onTriggerLinkageSwitch">
                                            <a-icon slot="checkedChildren" type="check">
                                            </a-icon>
                                            <a-icon slot="unCheckedChildren" type="close">
                                            </a-icon>
                                          </a-switch>
                                        </a-form-item>
                                      </a-col>
                                    </a-row>
                                    <transition name="plus-icon">
                                      <template v-if="TriggerLinkageSwitchStatus">
                                        <a-row gutter="16">
                                          <section class="code-box">
                                            <section class="code-box-meta markdown">
                                              <h4>
                                                {{ $t("alarm.trigger.TriggerLinkageSwitch") }}</h4>
                                                <div class="code-box-actions">
                                                  <a-col span="24">
                                                    <a-form-item :label="$t(&quot;alarm.trigger.DeviceLinkModelData&quot;)" style="margin-bottom: 0px">
                                                      <a-select show-search="" option-filter-prop="children" :filter-option="filterOption" v-decorator="[&quot;DeviceLinkModelData&quot;,{rules:[{required:true,message:$t(&quot;alarm.trigger.DeviceLinkModelData&quot;)}]}]">
                                                      </a-select>
                                                    </a-form-item>
                                                  </a-col>
                                                  <a-col span="24">
                                                    <a-form-item :label="$t(&quot;alarm.trigger.TriggerLinkageAlarmValue&quot;)" style="margin-bottom: 0px">
                                                      <a-input v-decorator="[&quot;TriggerLinkageAlarmValue&quot;,{rules:[{required:true,message:$t(&quot;alarm.trigger.TriggerLinkageAlarmValue&quot;)}]}]">
                                                      </a-input>
                                                    </a-form-item>
                                                  </a-col>
                                                  <a-col span="24">
                                                    <a-form-item :label="$t(&quot;alarm.trigger.TriggerLinkageAlarmClearValue&quot;)" style="margin-bottom: 0px">
                                                      <a-input v-decorator="[&quot;TriggerLinkageAlarmClearValue&quot;,{rules:[{required:false,message:$t(&quot;alarm.trigger.TriggerLinkageAlarmClearValue&quot;)}]}]">
                                                      </a-input>
                                                    </a-form-item>
                                                  </a-col>
                                                </div>
                                              </section>
                                            </section>
                                          </a-row>
                                        </template>
                                        <template v-else>
                                        </template>
                                      </transition>
                                    </a-form>
                                    <div :style="{position:&quot;absolute&quot;,right:0,bottom:0,width:&quot;100%&quot;,borderTop:&quot;1px solid #e9e9e9&quot;,padding:&quot;10px 16px&quot;,background:&quot;#fff&quot;,textAlign:&quot;right&quot;,zIndex:1}">
                                      <template v-if="isEdit">
                                        <a-button :style="{marginRight:&quot;8px&quot;}" type="primary" @click="EditTriggerBtn">
                                          {{ " "+$t("alarm.trigger.EditTriggerBtn")+" " }}</a-button>
                                        </template>
                                        <template v-else>
                                          <a-button :style="{marginRight:&quot;8px&quot;}" type="primary" @click="AddTriggerBtn">
                                            {{ " "+$t("alarm.trigger.AddTriggerBtn")+" " }}</a-button>
                                          </template>
                                          <a-button @click="onClose">
                                            {{ " "+$t("device.CancelButton")+" " }}</a-button>
                                          </div>
                                        </a-drawer>
                                      </a-spin>
                                      <a-space class="operator">
                                        <a-button type="primary" icon="plus" @click="(event137) => (ShowAddTrigger(&quot;add&quot;))">
                                          {{ $t("dataModel.newModel") }}</a-button>
                                          <a-button type="default" icon="sync" :loading="messageShowLoad" @click="GetTriggerList">
                                            {{ $t("dataModel.refModel") }}</a-button>
                                          </a-space>
                                          <div>
                                            <a-spin :spinning="messageShowLoad" tip="Loading..." style="padding: 1px">
                                              <a-table :pagination="pagination" :columns="columns" :data-source="dataSource" rowKey="TriggerName">
                                                <template v-for="(event151, event152) in columns">
                                                  <template>
                                                    <span :key="event152">
                                                      {{ $t(event151.slotName) }}</span>
                                                    </template>
                                                  </template>
                                                  <template #TriggerType="slotProps">
                                                    <div>
                                                      <template v-if="1==slotProps">
                                                        <span>
                                                          {{ " "+$t("alarm.trigger.TriggerLinkType")+" " }}</span>
                                                        </template>
                                                        <template v-else>
                                                          <template v-if="2==slotProps">
                                                            <span>
                                                              {{ " "+$t("alarm.trigger.TriggerAlarmType")+" " }}</span>
                                                            </template>
                                                            <template v-else>
                                                              <template v-if="3==slotProps">
                                                                <span>
                                                                  {{ " "+$t("alarm.trigger.TriggerLinkAndAlarmType")+" " }}</span>
                                                                </template>
                                                                <template v-else>
                                                                </template>
                                                              </template>
                                                            </template>
                                                          </div>
                                                        </template>
                                                        <template #UpdatedAt="slotProps">
                                                          <div>
                                                            <span>
                                                              {{ " "+formatDate(slotProps)+" " }}</span>
                                                            </div>
                                                          </template>
                                                          <template #action="slotProps">
                                                            <div>
                                                              <a type="link" style="cursor: pointer; color: #13C2C2" @click="(event147) => (gotoEditTrigger(slotIndex))">
                                                                <a-icon type="edit">
                                                                </a-icon>
                                                                <span style="margin-left: 2px">
                                                                  {{ $t("alarm.trigger.Detail") }}</span>
                                                                </a>
                                                                |
                                                                <a-popconfirm :title="$t(&quot;dataModel.deleteConfirm&quot;)" @confirm="(event149) => (deleteRecord(slotIndex))">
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
                                                        </div>
                                                      </a-card>
</template>

<script>import * as module_10 from "@/constants/modules/600d.js";
import * as module_11 from "@/api/services/52ae.js";
import * as module_12 from "@/constants/modules/3d15.js";
import * as module_13 from "@/utils/modules/cf45.js";
import * as module_15 from "@/utils/modules/2877.js";
import * as __inline_52ae from "@/api/services/52ae.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_d76d from "@/constants/modules/d76d.js";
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
    formatDate: function (param27) {
      return module_13.a(param27, "yyyy-MM-dd hh:mm:ss");
    }
  },
  created: function () {
    this.dataSource = [];
    this.getModelList(0);
    this.GetTriggerList();
  },
  methods: {
    onTriggerAlarmSwitchChange: function (param29) {
      this.TriggerAlarmSwitchStatus = param29;
    },
    onTriggerLinkageSwitch: function (param31) {
      this.TriggerLinkageSwitchStatus = param31;
    },
    getDeviceDataModel: function (param33, param34) {
      var record35 = {
        muid: param34,
        type: this.DeviceType
      };
      param33 == 1 ? this.dataModelList = [] : this.dataLinkModelList = [];
      var vm36 = this;
      return this.messageShowLoad = true, module_11.a(record35).then(function (param41) {
        if (vm36.messageShowLoad = false, param41.data.mibs.length > 0) {
          for (var record42 = {}, local43 = 0; local43 < param41.data.mibs.length; local43++) {
            record42.id = local43.toString();
            record42.name = param41.data.mibs[local43].name;
            record42.uuid = param41.data.mibs[local43].uuid;
            param33 == 1 ? vm36.dataModelList.push(record42) : vm36.dataLinkModelList.push(record42);
            record42 = {};
          }
        }
      });
    },
    changeDeviceType: function (param47) {
      return this.DeviceType = param47, this.dataModelList = [], this.supportDeviceModelList = [], this.isEdit != 1 && this.form.setFieldsValue({
        DeviceModel: "",
        DeviceModelData: ""
      }), this.getModelList(1);
    },
    changeDeviceModel: function (param49) {
      return this.dataModelList = [], this.isEdit != 1 && this.form.setFieldsValue({
        DeviceModelData: ""
      }), this.getDeviceDataModel(1, param49);
    },
    changeCondition: function (param51) {
      this.conditionExpress = param51;
    },
    getSupportDevice: function () {
      var vm53 = this;
      module_10.m().then(function (param55) {
        vm53.supportDeviceList = param55.data.list;
        vm53.supportLinkDeviceList = param55.data.list;
      });
    },
    getModelList: function (param57) {
      var vm58 = this;
      param57 == 1 ? this.supportDeviceModelList = [] : (param57 == 2 || (this.supportDeviceModelList = []), this.supportLinkDeviceModelList = []);
      var record59 = {
        type: this.DeviceType
      };
      return module_11.j(record59).then(function (param63) {
        var record64 = {};
        if (null != param63.data.list) {
          for (var local65 = 0; local65 < param63.data.list.length; local65++) {
            record64.uuid = param63.data.list[local65].uuid;
            record64.modelName = param63.data.list[local65].name;
            param57 == 1 ? vm58.supportDeviceModelList.push(record64) : (param57 == 2 || vm58.supportDeviceModelList.push(record64), vm58.supportLinkDeviceModelList.push(record64));
            record64 = {};
          }
        }
      });
    },
    filterOption: function (param69, param70) {
      return param70.componentOptions.children[0].text.toLowerCase().indexOf(param69.toLowerCase()) >= 0;
    },
    deleteRecord: function (param73) {
      var record74 = {
          ID: parseInt(param73.ID),
          name: param73.TriggerName
        },
        vm75 = this;
      module_12.b(record74).then(function (param79) {
        param79.data.code == 0 ? (vm75.dataSource = vm75.dataSource.filter(function (param81) {
          return param81.ID !== param73.ID;
        }), vm75.selectedRows = vm75.selectedRows.filter(function (param83) {
          return param83.ID !== param73.ID;
        })) : param79.data.code == 2004 && vm75.$message.error(vm75.$t("dataModel.modelBand"));
      }).catch(function () {
        vm75.$message.error(vm75.$t("loginPage.serverError"), 3);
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
      var vm85 = this;
      this.TriggerAlarmSwitchStatus != 0 || this.TriggerLinkageSwitchStatus != 0 ? this.form.validateFields(function (param87) {
        if (!param87) {
          var record88 = {
            TriggerName: vm85.form.getFieldValue("TriggerAddName"),
            TriggerDeviceModelUuid: vm85.form.getFieldValue("DeviceModel"),
            TriggerModelDataUuid: vm85.form.getFieldValue("DeviceModelData"),
            TriggerCondition: vm85.form.getFieldValue("TriggerCondition"),
            TriggerDeviceType: parseInt(vm85.form.getFieldValue("DeviceType")),
            TriggerXValue: vm85.form.getFieldValue("XValue"),
            TriggerKeepTime: parseInt(vm85.form.getFieldValue("TriggerKeepTime"))
          };
          if ("&&" != record88.TriggerCondition && "||" != record88.TriggerCondition || (record88.TriggerYValue = vm85.form.getFieldValue("YValue")), vm85.TriggerAlarmSwitchStatus && (record88.TriggerAlarmShowText = vm85.form.getFieldValue("TriggerAlarmShowText"), record88.TriggerAlarmHideText = vm85.form.getFieldValue("TriggerAlarmHideText"), record88.TriggerAlarmLevel = parseInt(vm85.form.getFieldValue("AlarmLevel"))), vm85.TriggerLinkageSwitchStatus && (record88.TriggerLinkDeviceType = parseInt(vm85.form.getFieldValue("DeviceType")), record88.TriggerLinkdeviceModelUuid = vm85.form.getFieldValue("DeviceModel"), record88.TriggerLinkModelDataUuid = vm85.form.getFieldValue("DeviceLinkModelData"), record88.TriggerLinkageAlarmValue = vm85.form.getFieldValue("TriggerLinkageAlarmValue"), record88.TriggerLinkageAlarmClearValue = vm85.form.getFieldValue("TriggerLinkageAlarmClearValue")), vm85.TriggerAlarmSwitchStatus == 1 && vm85.TriggerLinkageSwitchStatus == 1) record88.TriggerType = 3;else {
            if (vm85.TriggerLinkageSwitchStatus) record88.TriggerType = 1;else {
              if (!vm85.TriggerAlarmSwitchStatus) return void vm85.$message.error(vm85.$t("alarm.trigger.TriggerParamsError"), 3);
              record88.TriggerType = 2;
            }
          }
          var local89 = vm85;
          module_12.a(record88).then(function (param93) {
            param93.data.code == 0 ? (local89.GetTriggerList(), local89.visible = false, local89.$message.success(local89.$t("alarm.trigger.AddSuccess"), 3)) : param93.data.code == 3001 ? local89.$message.error(local89.$t("alarm.trigger.NameExist"), 3) : param93.data.code == 3004 ? local89.$message.error(local89.$t("alarm.trigger.BangDing"), 3) : local89.$message.error(local89.$t("alarm.trigger.AddFailed"), 3);
          }).catch(function () {
            local89.$message.error(local89.$t("loginPage.serverError"), 3);
          });
        }
      }) : this.$message.error(this.$t("alarm.trigger.TriggerParamsError"), 3);
    },
    EditTriggerBtn: function () {
      var vm95 = this;
      this.TriggerAlarmSwitchStatus != 0 || this.TriggerLinkageSwitchStatus != 0 ? this.form.validateFields(function (param97) {
        if (!param97) {
          var record98 = {
            ID: parseInt(vm95.editTriggerID),
            TriggerName: vm95.form.getFieldValue("TriggerAddName"),
            TriggerDeviceModelUuid: vm95.form.getFieldValue("DeviceModel"),
            TriggerModelDataUuid: vm95.form.getFieldValue("DeviceModelData"),
            TriggerCondition: vm95.form.getFieldValue("TriggerCondition"),
            TriggerDeviceType: parseInt(vm95.form.getFieldValue("DeviceType")),
            TriggerXValue: vm95.form.getFieldValue("XValue"),
            TriggerKeepTime: parseInt(vm95.form.getFieldValue("TriggerKeepTime"))
          };
          "&&" != record98.TriggerCondition && "||" != record98.TriggerCondition || (record98.TriggerYValue = vm95.form.getFieldValue("YValue"));
          vm95.TriggerAlarmSwitchStatus && (record98.TriggerAlarmShowText = vm95.form.getFieldValue("TriggerAlarmShowText"), record98.TriggerAlarmHideText = vm95.form.getFieldValue("TriggerAlarmHideText"), record98.TriggerAlarmLevel = parseInt(vm95.form.getFieldValue("AlarmLevel")));
          vm95.TriggerLinkageSwitchStatus && (record98.TriggerLinkDeviceType = parseInt(vm95.form.getFieldValue("DeviceType")), record98.TriggerLinkdeviceModelUuid = vm95.form.getFieldValue("DeviceModel"), record98.TriggerLinkModelDataUuid = vm95.form.getFieldValue("DeviceLinkModelData"), record98.TriggerLinkageAlarmValue = vm95.form.getFieldValue("TriggerLinkageAlarmValue"), record98.TriggerLinkageAlarmClearValue = vm95.form.getFieldValue("TriggerLinkageAlarmClearValue"));
          vm95.TriggerAlarmSwitchStatus == 1 && vm95.TriggerLinkageSwitchStatus == 1 ? record98.TriggerType = 3 : vm95.TriggerLinkageSwitchStatus ? record98.TriggerType = 1 : vm95.TriggerAlarmSwitchStatus && (record98.TriggerType = 2);
          var local99 = vm95;
          module_12.c(record98).then(function (param103) {
            param103.data.code == 0 ? (local99.GetTriggerList(), local99.visible = false, local99.$message.success(local99.$t("alarm.trigger.EditSuccess"), 3)) : param103.data.code == 3001 ? local99.$message.error(local99.$t("alarm.trigger.NameExist"), 3) : param103.data.code == 3002 ? local99.$message.error(local99.$t("alarm.trigger.AddFailed"), 3) : param103.data.code == 3004 ? local99.$message.error(local99.$t("alarm.trigger.BangDing"), 3) : local99.$message.error(local99.$t("alarm.trigger.AddFailed"), 3);
          }).catch(function () {
            local99.$message.error(local99.$t("loginPage.serverError"), 3);
          });
        }
      }) : this.$message.error(this.$t("alarm.trigger.TriggerParamsError"), 3);
    },
    GetTriggerList: function () {
      var vm105 = this;
      this.dataSource = [];
      this.messageShowLoad = true;
      module_12.d().then(function (param107) {
        vm105.messageShowLoad = false;
        param107.data.code == 0 && (vm105.dataSource = param107.data.list);
      }).catch(function () {
        vm105.messageShowLoad = false;
        vm105.$message.error(vm105.$t("loginPage.serverError"), 3);
      });
    },
    gotoEditTrigger: function (param109) {
      var vm110 = this;
      this.isEdit = true;
      this.editTriggerID = param109.ID;
      this.ShowRegisterLoading = true;
      param109.TriggerType == 3 ? (this.TriggerAlarmSwitchStatus = true, this.TriggerLinkageSwitchStatus = true) : param109.TriggerType == 1 ? (this.TriggerAlarmSwitchStatus = false, this.TriggerLinkageSwitchStatus = true) : param109.TriggerType == 2 && (this.TriggerLinkageSwitchStatus = false, this.TriggerAlarmSwitchStatus = true);
      this.conditionExpress = param109.TriggerCondition;
      this.visible = true;
      this.changeDeviceType(param109.TriggerDeviceType).then(function () {
        return vm110.changeDeviceModel(param109.TriggerDeviceModelUuid);
      }).then(function () {
        vm110.applyEditFormValues(param109);
      }).catch(function () {
        vm110.applyEditFormValues(param109);
      });
    },
    applyEditFormValues: function (param113) {
      this.form.setFieldsValue({
        TriggerAddName: param113.TriggerName,
        DeviceType: param113.TriggerDeviceType,
        DeviceModel: param113.TriggerDeviceModelUuid,
        DeviceModelData: param113.TriggerModelDataUuid,
        TriggerCondition: param113.TriggerCondition,
        XValue: param113.TriggerXValue,
        TriggerKeepTime: param113.TriggerKeepTime.toString()
      });
      "&&" != param113.TriggerCondition && "||" != param113.TriggerCondition || this.form.setFieldsValue({
        YValue: param113.TriggerYValue
      });
      param113.TriggerType == 3 ? this.form.setFieldsValue({
        TriggerAlarmSwitch: true,
        TriggerLinkageSwitch: true,
        TriggerAlarmShowText: param113.TriggerAlarmShowText,
        TriggerAlarmHideText: param113.TriggerAlarmHideText,
        AlarmLevel: param113.TriggerAlarmLevel.toString(),
        DeviceLinkModelData: param113.TriggerLinkModelDataUuid,
        TriggerLinkageAlarmValue: param113.TriggerLinkageAlarmValue,
        TriggerLinkageAlarmClearValue: param113.TriggerLinkageAlarmClearValue
      }) : param113.TriggerType == 1 ? this.form.setFieldsValue({
        TriggerAlarmSwitch: false,
        TriggerLinkageSwitch: true,
        DeviceLinkModelData: param113.TriggerLinkModelDataUuid,
        TriggerLinkageAlarmValue: param113.TriggerLinkageAlarmValue,
        TriggerLinkageAlarmClearValue: param113.TriggerLinkageAlarmClearValue
      }) : param113.TriggerType == 2 && this.form.setFieldsValue({
        TriggerAlarmSwitch: true,
        TriggerLinkageSwitch: false,
        TriggerAlarmShowText: param113.TriggerAlarmShowText,
        TriggerAlarmHideText: param113.TriggerAlarmHideText,
        AlarmLevel: param113.TriggerAlarmLevel.toString()
      });
      this.ShowRegisterLoading = false;
    },
    afterVisibleChange: function (param115) {
      param115 || (this.edit = false);
    },
    onClose: function () {
      this.visible = false;
    }
  }
};</script>
<style src="@/styles/chunks/chunk-4647540c.css"></style>
<style src="@/styles/chunks/chunk-e95054a0.css"></style>

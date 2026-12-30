<template>
<div>
  <a-card style="min-height: 400px">
    <a-space class="operator">
      <a-button type="primary" @click="(event309) => { RegisterVisible=true,isEdit=false; }">
        <a-icon type="plus">
        </a-icon>
        {{ " "+$t("dataModel.opcuaModel.AddData") }}</a-button>
        <a-button type="default" @click="(event311) => (onBlackCLK())">
          <a-icon type="backward">
          </a-icon>
          {{ " "+$t("dataModel.opcuaModel.Back") }}</a-button>
          <a-button type="link" @click="handleExport">
            <a-icon type="export">
            </a-icon>
            {{ $t("dataModel.export") }}</a-button>
            <a-upload name="file" :multiple="false" :action="localUpgradeUrl" :showUploadList="false" :beforeUpload="beforeUpload" @change="localUpgradeCharge">
              <a-button type="link">
                <a-icon type="import">
                </a-icon>
                {{ " "+$t("dataModel.import")+" " }}</a-button>
              </a-upload>
            </a-space>
            <a-spin :spinning="messageShowLoad" tip="Loading..." style="padding: 1px">
              <a-table :pagination="pagination" rowKey="name" :columns="registerGroupColumns" :data-source="registerGroupDataSource" class="ant-table-tbody">
                <template v-for="(event353, event354) in registerGroupColumns">
                  <template>
                    <span :key="event354">
                      {{ $t(event353.slotName) }}</span>
                    </template>
                  </template>
                  <template #filterDropdown="slotProps">
                    <div style="padding: 8px">
                      <a-input :placeholder="&quot;Search &quot;.concat(value318.dataIndex)" :value="value315[0]" v-ant-ref="function(event325){return searchInput=event325;}" style="width: 188px; margin-bottom: 8px; display: block" @change="(event327) => (value314(event327.target.value?[event327.target.value]:[]))" @pressEnter="() => (handleSearch(value315,value316,dataIndex))">
                      </a-input>
                      <a-button type="primary" icon="search" size="small" style="width: 90px; margin-right: 8px" @click="() => (handleSearch(value315,value316,dataIndex))">
                        {{ " "+$t("readData.Search")+" " }}</a-button>
                        <a-button size="small" style="width: 90px" @click="() => (handleReset(value317))">
                          {{ " "+$t("readData.Reset")+" " }}</a-button>
                        </div>
                      </template>
                      <template #filterIcon="slotProps">
                        <a-icon :style="{color:slotProps?&quot;#108ee9&quot;:void 0}" type="search">
                        </a-icon>
                      </template>
                      <template #name="slotProps">
                        <template v-if="searchText&&searchedColumn===slotMeta.dataIndex">
                          <span>
                            <template v-for="(event339, event340) in slotProps.toString().split(new RegExp(&quot;(?<=&quot;.concat(searchText,&quot;)|(?=&quot;).concat(searchText,&quot;)&quot;),&quot;i&quot;))">
                              <template v-if="event339.toLowerCase()===searchText.toLowerCase()">
                                <mark :key="event340" class="highlight">
                                  {{ $t(event339) }}</mark>
                                </template>
                                <template v-else>
                                  {{ $t(event339) }}</template>
                                </template>
                              </span>
                            </template>
                            <template v-else>
                              {{ " "+$t(slotProps)+" " }}</template>
                            </template>
                            <template #NodeIDDataType="slotProps">
                              <template v-if="1==slotProps">
                                <span>
                                  Boolean</span>
                                </template>
                                <template v-else>
                                  <template v-if="2==slotProps">
                                    <span>
                                      Int</span>
                                    </template>
                                    <template v-else>
                                      <template v-if="3==slotProps">
                                        <span>
                                          Float</span>
                                        </template>
                                        <template v-else>
                                          <template v-if="4==slotProps">
                                            <span>
                                              Double</span>
                                            </template>
                                            <template v-else>
                                              <template v-if="5==slotProps">
                                                <span>
                                                  String</span>
                                                </template>
                                                <template v-else>
                                                </template>
                                              </template>
                                            </template>
                                          </template>
                                        </template>
                                      </template>
                                      <template #auth="slotProps">
                                        <template v-if="&quot;ReadOnly&quot;==slotProps">
                                          <span>
                                            ReadOnly</span>
                                          </template>
                                          <template v-else>
                                            <template v-if="&quot;ReadWrite&quot;==slotProps">
                                              <span>
                                                ReadWrite</span>
                                              </template>
                                              <template v-else>
                                                <template v-if="&quot;WriteOnly&quot;==slotProps">
                                                  <span>
                                                    WriteOnly</span>
                                                  </template>
                                                  <template v-else>
                                                  </template>
                                                </template>
                                              </template>
                                            </template>
                                            <template #action="slotProps">
                                              <div class="editable-row-operations">
                                                <span>
                                                  <a @click="() => (edit(slotIndex))">
                                                    <a-icon type="edit">
                                                    </a-icon>
                                                    {{ " "+$t("dataModel.opcuaModel.NodeIDEdit") }}</a>
                                                  </span>
                                                  <a-popconfirm :title="$t(&quot;dataModel.deleteConfirm&quot;)" @confirm="(event351) => (deleteRecord(slotIndex.uuid,slotIndex.muid))">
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
                                          </a-card>
                                          <a-drawer :title="isEdit?$t(&quot;dataModel.HJ212Model.EditNodeID&quot;):$t(&quot;dataModel.HJ212Model.AddNodeID&quot;)" width="720" :visible="RegisterVisible" :body-style="{paddingBottom:&quot;80px&quot;}" @close="onClose">
                                            <a-spin :spinning="ShowRegisterLoading" tip="Loading..." style="padding: 1px">
                                              <a-form :form="RegisterForm" layout="vertical" @submit="AddNodeId">
                                                <a-alert type="error" :closable="true" :message="error" showIcon="" v-show="error" style="margin-bottom: 24px">
                                                </a-alert>
                                                <a-row gutter="16">
                                                  <a-col span="12">
                                                    <a-form-item :label="$t(&quot;dataModel.opcuaModel.NodeIDName&quot;)">
                                                      <a-select allowClear="" show-search="" optionFilterProp="children" :token-separators="[&quot;,&quot;]" v-decorator="[&quot;NodeIDName&quot;,{rules:[{required:true,validator:isValidateTxtNonSpec,message:$t(&quot;device.deviceNameVal&quot;),whitespace:true}]}]" style="width: 100%" @change="SelectTempleteData" @popupScroll="handlePopupScroll" @search="handleSelectSearch">
                                                      </a-select>
                                                    </a-form-item>
                                                  </a-col>
                                                  <a-col span="12">
                                                    <a-form-item :label="$t(&quot;dataModel.opcuaModel.Identifier&quot;)">
                                                      <a-input autocomplete="autocomplete" v-decorator="[&quot;Identifier&quot;,{rules:[{required:true,message:$t(&quot;dataModel.opcuaModel.Identifier&quot;),whitespace:true}]}]">
                                                      </a-input>
                                                    </a-form-item>
                                                  </a-col>
                                                  <a-col span="12">
                                                    <a-form-item :label="$t(&quot;dataModel.opcuaModel.NodeIDDataType&quot;)">
                                                      <a-select autocomplete="autocomplete" v-decorator="[&quot;NodeIDDataType&quot;,{rules:[{required:true,message:$t(&quot;dataModel.opcuaModel.NodeIDDataType&quot;),whitespace:true}]}]" class="DataType">
                                                        <a-select-option value="1">
                                                          Boolean</a-select-option>
                                                          <a-select-option value="2">
                                                            Int</a-select-option>
                                                            <a-select-option value="3">
                                                              Float</a-select-option>
                                                              <a-select-option value="4">
                                                                Double</a-select-option>
                                                                <a-select-option value="5">
                                                                  String</a-select-option>
                                                                </a-select>
                                                              </a-form-item>
                                                            </a-col>
                                                            <a-col span="12">
                                                              <a-form-item :label="$t(&quot;dataModel.opcuaModel.NodeIDAccessLevel&quot;)">
                                                                <a-select autocomplete="autocomplete" v-decorator="[&quot;NodeIDAccessLevel&quot;,{rules:[{required:true,message:$t(&quot;dataModel.opcuaModel.NodeIDAccessLevel&quot;),whitespace:true}]}]" class="DataType">
                                                                  <a-select-option value="ReadOnly">
                                                                    ReadOnly</a-select-option>
                                                                    <a-select-option value="ReadWrite">
                                                                      ReadWrite</a-select-option>
                                                                      <a-select-option value="WriteOnly">
                                                                        WriteOnly</a-select-option>
                                                                      </a-select>
                                                                    </a-form-item>
                                                                  </a-col>
                                                                  <a-col span="12">
                                                                    <a-form-item :label="$t(&quot;dataModel.modbusModel.ConversionExpression&quot;)">
                                                                      <a-tooltip placement="top">
                                                                        <template>
                                                                          <span>
                                                                            {{ $t("dataModel.modbusModel.ConversionExpressionTips") }}</span>
                                                                          </template>
                                                                          <a-input autocomplete="autocomplete" v-decorator="[&quot;ConversionExpression&quot;,{rules:[{required:false,message:$t(&quot;dataModel.modbusModel.ConversionExpression&quot;)}]}]">
                                                                          </a-input>
                                                                        </a-tooltip>
                                                                      </a-form-item>
                                                                    </a-col>
                                                                    <a-col span="12">
                                                                      <a-form-item :label="$t(&quot;dataModel.editData.dataUnit&quot;)">
                                                                        <a-input autocomplete="autocomplete" v-decorator="[&quot;dataUnit&quot;,{rules:[{required:false,message:$t(&quot;dataModel.editData.dataUnit&quot;)}]}]">
                                                                        </a-input>
                                                                      </a-form-item>
                                                                    </a-col>
                                                                    <a-col span="12">
                                                                      <a-form-item :label="$t(&quot;dataModel.editData.dataAlarm&quot;)">
                                                                        <a-tooltip placement="top">
                                                                          <template>
                                                                            <span>
                                                                              {{ $t("dataModel.editData.dataAlarmTips") }}</span>
                                                                            </template>
                                                                            <a-select autocomplete="autocomplete" v-decorator="[&quot;dataAlarm&quot;,{rules:[{required:true,message:$t(&quot;dataModel.editData.dataAlarm&quot;)}]}]" @change="alarmCharge">
                                                                              <a-select-option value="1">
                                                                                {{ $t("dataModel.editData.dataAlarmYes") }}</a-select-option>
                                                                                <a-select-option value="0">
                                                                                  {{ $t("dataModel.editData.dataAlarmNo") }}</a-select-option>
                                                                                </a-select>
                                                                              </a-tooltip>
                                                                            </a-form-item>
                                                                          </a-col>
                                                                          <template v-if="alarmStatus">
                                                                            <div>
                                                                              <a-col span="12">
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
                                                                                          <a-form-item :label="$t(&quot;dataModel.editData.AlarmMessage&quot;)">
                                                                                            <a-input autocomplete="autocomplete" v-decorator="[&quot;AlarmMessage&quot;,{rules:[{required:true,message:$t(&quot;dataModel.editData.AlarmMessage&quot;)}]}]">
                                                                                            </a-input>
                                                                                          </a-form-item>
                                                                                        </a-col>
                                                                                        <a-col span="12">
                                                                                          <a-form-item :label="$t(&quot;dataModel.editData.AlarmClearMessage&quot;)">
                                                                                            <a-input autocomplete="autocomplete" v-decorator="[&quot;AlarmClearMessage&quot;,{rules:[{required:false,message:$t(&quot;dataModel.editData.AlarmClearMessage&quot;)}]}]">
                                                                                            </a-input>
                                                                                          </a-form-item>
                                                                                        </a-col>
                                                                                      </div>
                                                                                    </template>
                                                                                    <template v-else>
                                                                                      <div>
                                                                                        <a-col span="12">
                                                                                          <a-form-item :label="$t(&quot;dataModel.editData.dataRecord&quot;)">
                                                                                            <a-select autocomplete="autocomplete" v-decorator="[&quot;dataRecord&quot;,{rules:[{required:true,message:$t(&quot;dataModel.editData.dataRecord&quot;)}]}]" @change="recordCharge">
                                                                                              <a-select-option value="1" selectd="">
                                                                                                {{ $t("dataModel.editData.dataAlarmYes") }}</a-select-option>
                                                                                                <a-select-option value="0">
                                                                                                  {{ $t("dataModel.editData.dataAlarmNo") }}</a-select-option>
                                                                                                </a-select>
                                                                                              </a-form-item>
                                                                                            </a-col>
                                                                                            <template v-if="recordStatus">
                                                                                              <a-col span="12">
                                                                                                <a-form-item :label="$t(&quot;dataModel.dataRecordType&quot;)">
                                                                                                  <a-select autocomplete="autocomplete" v-decorator="[&quot;dataRecordType&quot;,{rules:[{required:true,message:$t(&quot;dataModel.dataRecordType&quot;)}],initialValue:&quot;0&quot;}]" @change="chargeDataRecordType">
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
                                                                                                      </a-col>
                                                                                                    </template>
                                                                                                    <template v-else>
                                                                                                    </template>
                                                                                                    <template v-if="!recordStatus||0!=DataRecordType&&3!=DataRecordType">
                                                                                                    </template>
                                                                                                    <template v-else>
                                                                                                      <a-col span="12">
                                                                                                        <a-form-item :label="0==DataRecordType?$t(&quot;dataModel.dataRecordChargeValue&quot;):$t(&quot;dataModel.dataRecordChangeRateValue&quot;)">
                                                                                                          <a-input min="1" autocomplete="autocomplete" v-decorator="[&quot;dataRecordChargeValue&quot;,{rules:[{required:true,message:$t(&quot;dataModel.dataRecordChargeValue&quot;)}]}]" style="width: 100%">
                                                                                                          </a-input>
                                                                                                        </a-form-item>
                                                                                                      </a-col>
                                                                                                    </template>
                                                                                                    <template v-if="recordStatus&&1==DataRecordType">
                                                                                                      <a-col span="12">
                                                                                                        <a-form-item :label="$t(&quot;dataModel.editData.dataRecordTime&quot;)">
                                                                                                          <a-input-number min="1" autocomplete="autocomplete" v-decorator="[&quot;dataRecordTime&quot;,{rules:[{required:true,message:$t(&quot;dataModel.editData.dataRecordTime&quot;)}]}]" style="width: 100%">
                                                                                                          </a-input-number>
                                                                                                        </a-form-item>
                                                                                                      </a-col>
                                                                                                    </template>
                                                                                                    <template v-else>
                                                                                                    </template>
                                                                                                  </div>
                                                                                                </template>
                                                                                              </a-row>
                                                                                              <a-row gutter="16">
                                                                                                <a-col span="24">
                                                                                                  <a-form-item :label="$t(&quot;dataModel.opcuaModel.NodeIDDec&quot;)">
                                                                                                    <a-textarea autocomplete="autocomplete" v-decorator="[&quot;NodeIDDec&quot;,{rules:[{required:false,message:$t(&quot;dataModel.opcuaModel.NodeIDDec&quot;),whitespace:true}]}]">
                                                                                                    </a-textarea>
                                                                                                  </a-form-item>
                                                                                                </a-col>
                                                                                              </a-row>
                                                                                            </a-form>
                                                                                          </a-spin>
                                                                                          <div :style="{position:&quot;absolute&quot;,right:0,bottom:0,width:&quot;100%&quot;,borderTop:&quot;1px solid #e9e9e9&quot;,padding:&quot;10px 16px&quot;,background:&quot;#fff&quot;,textAlign:&quot;right&quot;,zIndex:1}">
                                                                                            <template v-if="isEdit">
                                                                                              <a-button key="submit" :style="{marginRight:&quot;8px&quot;}" type="primary" @click="save">
                                                                                                {{ " "+$t("component.deviceDataModel.Edit")+" " }}</a-button>
                                                                                              </template>
                                                                                              <template v-else>
                                                                                                <a-button key="submit" :style="{marginRight:&quot;8px&quot;}" type="primary" @click="AddNodeId">
                                                                                                  {{ " "+$t("component.deviceDataModel.submit")+" " }}</a-button>
                                                                                                </template>
                                                                                                <a-button key="back" @click="(event361) => { RegisterVisible=false; }">
                                                                                                  {{ " "+$t("component.deviceDataModel.cancel")+" " }}</a-button>
                                                                                                </div>
                                                                                              </a-drawer>
                                                                                            </div>
</template>

<script>import * as module_128 from "@/utils/modules/2909.js";
import * as module_129 from "@/utils/runtime/c7eb.js";
import * as module_130 from "@/utils/modules/53ca.js";
import * as module_131 from "@/utils/runtime/1da1.js";
import * as module_132 from "@/api/services/0e1f.js";
import * as module_133 from "@/constants/routes.js";
import * as module_134 from "@/utils/modules/e39e.js";
import * as module_137 from "@/utils/modules/2877.js";
import * as __inline_0e1f from "@/api/services/0e1f.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_7638 from "@/constants/modules/7638.js";
var list135 = [];
export default {
  name: "HJ212ModelNodeID",
  data: function () {
    var vm153 = this;
    return {
      isEdit: false,
      TempleteDataList: [],
      valueData: "",
      treePageSize: 100,
      scrollPage: 1,
      frontDataZ: [],
      pagination: {
        pageSize: 15,
        showSizeChanger: true
      },
      json_fields_cn: {
        "数据名称": "name",
        "数据标识": "EncodeID",
        "权限(ReadOnly,ReadWrite)": "auth",
        "类型": {
          field: "type",
          callback: function (param155) {
            switch (param155) {
              case "1":
                return "Boolean";
              case "2":
                return "Int";
              case "3":
                return "Float";
              case "4":
                return "Double";
              case "5":
                return "String";
            }
          }
        },
        "单位": "unit",
        "转换关系": "conversionExpression",
        "是否告警(是,否)": {
          field: "alarm",
          callback: function (param157) {
            switch (param157) {
              case 0:
                return "否";
              case 1:
                return "是";
            }
          }
        },
        "告警等级(提示、次要、重要、紧急、致命)": {
          field: "alarmLevel",
          callback: function (param159) {
            switch (param159) {
              case 0:
                return "提示";
              case 1:
                return "次要";
              case 2:
                return "重要";
              case 3:
                return "紧急";
              case 4:
                return "致命";
            }
          }
        },
        "告警消息": "AlarmMessage",
        "告警消除消息": "AlarmClearMessage",
        "是否存储(是,否)": {
          field: "record",
          callback: function (param161) {
            switch (param161) {
              case 0:
                return "否";
              case 1:
                return "是";
            }
          }
        },
        "存储类型(变化存储、定时存储、即时存储)": {
          field: "RecordType",
          callback: function (param163) {
            switch (param163) {
              case 0:
                return "变化存储";
              case 1:
                return "定时存储";
              case 2:
                return "即时存储";
            }
          }
        },
        "定时时间": "recordInterval",
        "变化值": "RecordDataCharge",
        "保留小数": "FloatAccuracy",
        "模型类型(勿修改)": "modeltype",
        "数据ID(勿修改)": "uuid"
      },
      json_meta: [[{
        " key ": " charset ",
        " value ": " utf- 8 "
      }]],
      exportName: "HJ212-2017数据模板",
      localUpgradeUrl: module_133.LOCALUPGATEDATAMODEL + "/" + this.$route.params.uid,
      DataRecordType: 0,
      importUrl: module_133.ImportNodeID + "/" + this.$route.params.uid,
      registerGroupListTable: true,
      error: "",
      NodeIDAccessLevel: [],
      ShowRegisterLoading: false,
      alarmStatus: 0,
      recordStatus: 0,
      EditForm: this.$form.createForm(this),
      RegisterForm: this.$form.createForm(this),
      selectDataTableUuid: [],
      searchText: "",
      searchInput: null,
      searchedColumn: "",
      rowSelection: {
        onSelect: this.onDataTableSelect,
        onSelectAll: this.onDataTableSelectAll
      },
      RegisterVisible: false,
      editVisible: false,
      messageShowLoad: false,
      RegisterMessageShowLoad: false,
      registerGroupColumns: [{
        slotName: this.$t("dataModel.opcuaModel.NodeIDName"),
        scopedSlots: {
          filterDropdown: "filterDropdown",
          filterIcon: "filterIcon",
          customRender: "name",
          title: this.$t("dataModel.opcuaModel.NodeIDName")
        },
        width: "15%",
        dataIndex: "name",
        onFilter: function (param165, param166) {
          return param166.name.toString().toLowerCase().includes(param165.toLowerCase());
        },
        onFilterDropdownVisibleChange: function (param169) {
          param169 && setTimeout(function () {
            vm153.searchInput.focus();
          }, 0);
        }
      }, {
        slotName: this.$t("dataModel.HJ212Model.EncodeID"),
        scopedSlots: {
          customRender: "EncodeID",
          title: this.$t("dataModel.HJ212Model.EncodeID")
        },
        width: "15%",
        align: "left",
        dataIndex: "EncodeID"
      }, {
        slotName: this.$t("dataModel.opcuaModel.NodeIDDataType"),
        scopedSlots: {
          customRender: "NodeIDDataType",
          title: this.$t("dataModel.opcuaModel.NodeIDDataType")
        },
        width: "15%",
        align: "center",
        dataIndex: "type"
      }, {
        slotName: this.$t("dataModel.opcuaModel.NodeIDAccessLevel"),
        scopedSlots: {
          customRender: "NodeIDAccessLevel",
          title: this.$t("dataModel.opcuaModel.NodeIDAccessLevel")
        },
        width: "15%",
        align: "center",
        dataIndex: "auth"
      }, {
        title: this.$t("dataModel.modelTableOpt"),
        width: "15%",
        scopedSlots: {
          customRender: "action"
        }
      }],
      dataSource: list135,
      registerGroupDataSource: [],
      selectedRows: []
    };
  },
  created: function () {
    this.TempleteIdList();
    this.NodeIdList();
    this.registerGroupListTable = true;
  },
  activated: function () {},
  mounted: function () {},
  computed: {},
  authorize: {
    deleteRecord: "delete"
  },
  methods: {
    handleExport: function () {
      var vm171 = this;
      return module_131.a(module_129.a().mark(function fn173() {
        var local174;
        return module_129.a().wrap(function (param177) {
          for (;;) switch (param177.prev = param177.next) {
            case 0:
              return local174 = vm171.registerGroupDataSource.map(function (param179) {
                var record180 = {};
                for (var local181 in vm171.json_fields_cn) {
                  var local182 = vm171.json_fields_cn[local181];
                  if ("string" == typeof local182) record180[local181] = param179[local182];else {
                    if ("object" === module_130.a(local182) && local182.field) {
                      var local183 = param179[local182.field];
                      local182.callback ? record180[local181] = local182.callback(local183) : record180[local181] = local183;
                    }
                  }
                }
                return record180;
              }), param177.next = 3, module_134.b(local174, vm171.json_fields_cn, vm171.exportName, "", false);
            case 3:
            case "end":
              return param177.stop();
          }
        }, fn173);
      }))();
    },
    beforeUpload: function () {
      this.$message.loading({
        content: this.$t("dataModel.opcuaModel.ImportNodeIDLoading"),
        loadingKey: "updatable",
        duration: 0
      });
    },
    isSpec: function (param189) {
      return /[~!@#$%^&*<>|'-]/gi.test(param189);
    },
    isValidateTxtNonSpec: function (param191, param192, param193) {
      if (null != param192 && "" !== param192) {
        var local194 = param192.charAt(0);
        this.isSpec(param192) || -1 !== param192.indexOf(" ") || !isNaN(parseFloat(local194)) && isFinite(local194) ? param193(new Error(this.$t("status.noSpecialCharOrSpace"))) : param193();
      } else param193();
    },
    localUpgradeCharge: function (param199) {
      if (this.dataSource = [], this.messageShowLoad = true, "done" === param199.file.status) {
        var local200 = param199.file.response;
        this.$message.destroy();
        local200.Code == 0 ? (this.$message.success("".concat(param199.file.name, " ") + this.$t("dataModel.importSuccess")), this.NodeIdList()) : -2 == local200.Code ? this.$message.error("".concat(param199.file.name, " ") + this.$t("dataModel.FormatError")) : this.$message.error("".concat(param199.file.name, " ") + this.$t("SystemUpgrade.UpgradeFileSaveError"));
      } else param199.file.status;
      this.messageShowLoad = false;
    },
    handleSearch: function (param203, param204, param205) {
      param204();
      this.searchText = param203[0];
      this.searchedColumn = param205;
    },
    handleReset: function (param209) {
      param209();
      this.searchText = "";
    },
    chargeDataRecordType: function (param211) {
      this.DataRecordType = parseInt(param211);
    },
    onClose: function () {
      this.RegisterVisible = false;
    },
    edit: function (param213) {
      var vm214 = this;
      this.isEdit = true;
      this.RegisterVisible = true;
      this.editingKey = param213.uuid;
      this.alarmStatus = param213.alarm;
      this.recordStatus = param213.record;
      this.ShowRegisterLoading = true;
      this.DataRecordType = param213.RecordType;
      param213.recordInterval == 0 && (param213.recordInterval = 1);
      setTimeout(function () {
        vm214.RegisterForm.setFieldsValue({
          NodeIDName: param213.name,
          Identifier: param213.EncodeID,
          NodeIDDataType: param213.type,
          NodeIDAccessLevel: param213.auth,
          dataUnit: param213.unit,
          NodeIDDec: param213.Description,
          ConversionExpression: param213.conversionExpression
        });
        param213.alarm == 1 ? vm214.RegisterForm.setFieldsValue({
          dataAlarm: param213.alarm.toString(),
          AlarmLevel: param213.alarmLevel.toString(),
          dataRecord: param213.record.toString(),
          AlarmMessage: param213.AlarmMessage,
          AlarmClearMessage: param213.AlarmClearMessage
        }) : param213.record == 1 ? vm214.RegisterForm.setFieldsValue({
          dataAlarm: param213.alarm.toString(),
          dataRecord: param213.record.toString(),
          dataRecordType: param213.RecordType.toString(),
          dataRecordChargeValue: param213.RecordDataCharge.toString(),
          dataRecordTime: param213.recordInterval.toString()
        }) : vm214.RegisterForm.setFieldsValue({
          dataRecord: param213.record.toString(),
          dataAlarm: param213.alarm.toString()
        });
        vm214.ShowRegisterLoading = false;
      }, 500);
      this.editVisible = true;
    },
    save: function () {
      var vm217 = this;
      this.RegisterForm.validateFields(function (param219) {
        if (!param219) {
          var record220 = {
            uuid: vm217.editingKey,
            muid: vm217.$route.params.uid,
            data: {
              name: vm217.RegisterForm.getFieldValue("NodeIDName"),
              EncodeID: vm217.RegisterForm.getFieldValue("Identifier"),
              auth: vm217.RegisterForm.getFieldValue("NodeIDAccessLevel"),
              type: vm217.RegisterForm.getFieldValue("NodeIDDataType"),
              unit: vm217.RegisterForm.getFieldValue("dataUnit"),
              conversionExpression: vm217.RegisterForm.getFieldValue("ConversionExpression"),
              alarm: parseInt(vm217.RegisterForm.getFieldValue("dataAlarm")),
              record: parseInt(vm217.RegisterForm.getFieldValue("dataRecord")),
              Description: vm217.RegisterForm.getFieldValue("NodeIDDec")
            }
          };
          record220.data.alarm == 1 && (record220.data.alarmLevel = parseInt(vm217.RegisterForm.getFieldValue("AlarmLevel")), record220.data.AlarmMessage = vm217.RegisterForm.getFieldValue("AlarmMessage"), record220.data.AlarmClearMessage = vm217.RegisterForm.getFieldValue("AlarmClearMessage"));
          record220.data.record == 1 && (record220.data.recordInterval = parseInt(vm217.RegisterForm.getFieldValue("dataRecordTime")), record220.data.RecordType = parseInt(vm217.RegisterForm.getFieldValue("dataRecordType")), record220.data.recordInterval = parseInt(vm217.RegisterForm.getFieldValue("dataRecordTime")), record220.data.RecordDataCharge = vm217.RegisterForm.getFieldValue("dataRecordChargeValue") ? vm217.RegisterForm.getFieldValue("dataRecordChargeValue").toString() : "");
          var local221 = vm217;
          module_132.g(record220).then(function (param225) {
            if (param225.data.code == 2002) {
              var local226 = module_128.a(local221.registerGroupDataSource),
                local227 = local226.filter(function (param231) {
                  return local221.editingKey === param231.uuid;
                })[0];
              local227 && (local227.name = local221.RegisterForm.getFieldValue("NodeIDName"), local227.Identifier = local221.RegisterForm.getFieldValue("Identifier"), local227.auth = local221.RegisterForm.getFieldValue("NodeIDAccessLevel"), local227.type = local221.RegisterForm.getFieldValue("NodeIDDataType"), local227.unit = local221.RegisterForm.getFieldValue("dataUnit"), local227.conversionExpression = local221.RegisterForm.getFieldValue("ConversionExpression"), local227.alarm = parseInt(local221.RegisterForm.getFieldValue("dataAlarm")), local227.alarmLevel = parseInt(local221.RegisterForm.getFieldValue("AlarmLevel")), local227.AlarmMessage = local221.RegisterForm.getFieldValue("AlarmMessage"), local227.AlarmClearMessage = local221.RegisterForm.getFieldValue("AlarmClearMessage"), local227.record = parseInt(local221.RegisterForm.getFieldValue("dataRecord")), local227.RecordType = parseInt(local221.RegisterForm.getFieldValue("dataRecordType")), local227.recordInterval = parseInt(local221.RegisterForm.getFieldValue("dataRecordTime")), local227.RecordDataCharge = local221.RegisterForm.getFieldValue("dataRecordChargeValue") ? local221.RegisterForm.getFieldValue("dataRecordChargeValue").toString() : "", local221.registerGroupDataSource = local226);
              local221.$message.success(local221.$t("dataModel.saveSuccess"));
              local221.RegisterVisible = false;
            } else local221.$message.error(local221.$t("dataModel.saveFailed"));
          });
        }
      });
    },
    NodeIdList: function () {
      this.messageShowLoad = true;
      var record233 = {
        muid: this.$route.params.uid
      };
      this.RegisterVisible = false;
      var vm234 = this;
      vm234.registerGroupDataSource = [];
      module_132.h(record233).then(function (param237) {
        vm234.messageShowLoad = false;
        param237.data.code == 0 && (vm234.registerGroupDataSource = param237.data.list);
      }).catch(function () {
        vm234.messageShowLoad = false;
        vm234.$message.error(vm234.$t("loginPage.serverError"), 3);
      });
    },
    SelectTempleteData: function (param239) {
      var vm240 = this;
      this.TempleteDataList.forEach(function (param243) {
        param243.name.indexOf(param239) >= 0 && vm240.RegisterForm.setFieldsValue({
          Identifier: param243.code,
          NodeIDDataType: "float" == param243.type ? "3" : "1",
          dataUnit: param243.unit
        });
      });
    },
    handleSelectSearch: function (param245) {
      var vm246 = this;
      this.valueData = param245;
      param245 ? (this.frontDataZ = [], this.scrollPage = 1, this.TempleteDataList.forEach(function (param249) {
        param249.name.indexOf(param245) >= 0 && vm246.frontDataZ.push(param249);
      }), this.allDataZ = this.frontDataZ, this.frontDataZ = this.frontDataZ.slice(0, 100)) : this.TempleteIdList();
    },
    handlePopupScroll: function (param251) {
      var local252 = param251.target,
        local253 = local252.scrollHeight - local252.scrollTop,
        local254 = local252.clientHeight;
      if (local253 === 0 && local254 === 0) this.scrollPage = 1;else {
        if (local253 < local254 + 5) {
          this.scrollPage = this.scrollPage + 1;
          var local255 = this.scrollPage,
            local256 = this.treePageSize * (local255 || 1),
            list257 = [],
            local258 = "";
          local258 = this.TempleteDataList.length > local256 ? local256 : this.TempleteDataList.length;
          this.valueData ? this.allDataZ.forEach(function (param267, param268) {
            param268 < local258 && list257.push(param267);
          }) : this.TempleteDataList.forEach(function (param271, param272) {
            param272 < local258 && list257.push(param271);
          });
          this.frontDataZ = list257;
        }
      }
    },
    TempleteIdList: function () {
      this.messageShowLoad = true;
      var vm275 = this;
      vm275.TempleteDataList = [];
      module_132.i().then(function (param277) {
        vm275.messageShowLoad = false;
        param277.data.code == 0 && (vm275.TempleteDataList = param277.data.list, vm275.frontDataZ = vm275.TempleteDataList.slice(0, 100));
      }).catch(function () {
        vm275.messageShowLoad = false;
        vm275.$message.error(vm275.$t("loginPage.serverError"), 3);
      });
    },
    AddNodeId: function () {
      var vm279 = this;
      this.RegisterForm.validateFields(function (param281) {
        if (!param281) {
          vm279.messageShowLoad = true;
          var record282 = {
            muid: vm279.$route.params.uid,
            modeltype: 470,
            name: vm279.RegisterForm.getFieldValue("NodeIDName"),
            EncodeID: vm279.RegisterForm.getFieldValue("Identifier"),
            auth: vm279.RegisterForm.getFieldValue("NodeIDAccessLevel"),
            type: vm279.RegisterForm.getFieldValue("NodeIDDataType"),
            unit: vm279.RegisterForm.getFieldValue("dataUnit"),
            conversionExpression: vm279.RegisterForm.getFieldValue("ConversionExpression"),
            alarm: parseInt(vm279.RegisterForm.getFieldValue("dataAlarm")),
            alarmLevel: parseInt(vm279.RegisterForm.getFieldValue("AlarmLevel")),
            AlarmMessage: vm279.RegisterForm.getFieldValue("AlarmMessage"),
            AlarmClearMessage: vm279.RegisterForm.getFieldValue("AlarmClearMessage"),
            record: parseInt(vm279.RegisterForm.getFieldValue("dataRecord")),
            RecordType: vm279.RegisterForm.getFieldValue("dataRecordType") ? parseInt(vm279.RegisterForm.getFieldValue("dataRecordType")) : 0,
            recordInterval: vm279.RegisterForm.getFieldValue("dataRecordTime") ? parseInt(vm279.RegisterForm.getFieldValue("dataRecordTime")) : 0,
            RecordDataCharge: vm279.RegisterForm.getFieldValue("dataRecordChargeValue") ? vm279.RegisterForm.getFieldValue("dataRecordChargeValue").toString() : "",
            Description: vm279.RegisterForm.getFieldValue("NodeIDDec")
          };
          vm279.RegisterVisible = false;
          var local283 = vm279;
          module_132.e(record282).then(function (param287) {
            local283.messageShowLoad = false;
            param287.data.code == 2002 ? (local283.NodeIdList(), local283.$message.success(local283.$t("dataModel.saveSuccess"))) : param287.data.code == 2001 ? local283.$message.error(local283.$t("dataModel.modbusModel.RegisterExist")) : local283.$message.error(local283.$t("dataModel.saveFailed"));
          }).catch(function () {
            local283.messageShowLoad = false;
            local283.$message.error(local283.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    deleteRecord: function (param289, param290) {
      var vm291 = this,
        record292 = {
          uuid: param289,
          muid: param290
        };
      module_132.f(record292).then(function (param297) {
        param297.data.code == 200 ? (vm291.$message.success(vm291.$t("dataModel.deleteSuccess")), vm291.NodeIdList()) : vm291.$message.error(vm291.$t("dataModel.deleteFailed"));
      });
    },
    onBlackCLK: function () {
      this.$router.push("/DeviceModel/HJ212Model");
    },
    alarmCharge: function (param299) {
      this.alarmStatus = parseInt(param299);
      var vm300 = this;
      this.$nextTick(function () {
        vm300.RegisterForm.setFieldsValue({
          AlarmLevel: "0"
        });
      });
    },
    recordCharge: function (param303) {
      this.recordStatus = parseInt(param303);
    }
  }
};</script>
<style src="@/styles/chunks/chunk-247518ea.css"></style>

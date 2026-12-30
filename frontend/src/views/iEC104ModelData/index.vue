<template>
<div>
  <a-card style="min-height: 400px">
    <a-space class="operator">
      <a-button type="primary" @click="(event181) => { RegisterVisible=true,isEdit=false; }">
        <a-icon type="plus">
        </a-icon>
        {{ " "+$t("dataModel.DLT645Model.AddData") }}</a-button>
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
            <a-button type="link" @click="(event183) => (onBlackCLK())">
              <a-icon type="backward">
              </a-icon>
              {{ " "+$t("dataModel.opcuaModel.Back") }}</a-button>
            </a-space>
            <a-spin :spinning="messageShowLoad" tip="Loading..." style="padding: 1px">
              <a-table :pagination="pagination" rowKey="name" :columns="registerGroupColumns" :data-source="registerGroupDataSource" class="ant-table-tbody">
                <template v-for="(event197, event198) in registerGroupColumns">
                  <template>
                    <span :key="event198">
                      {{ $t(event197.slotName) }}</span>
                    </template>
                  </template>
                  <template #DataCategory="slotProps">
                    <template v-if="1==slotProps">
                      <span>
                        {{ " "+$t("dataModel.IEC104Model.DataCategoryYaoXin") }}</span>
                      </template>
                      <template v-else>
                        <template v-if="2==slotProps">
                          <span>
                            {{ " "+$t("dataModel.IEC104Model.DataCategoryYaoCe") }}</span>
                          </template>
                          <template v-else>
                            <template v-if="3==slotProps">
                              <span>
                                {{ " "+$t("dataModel.IEC104Model.DataCategoryMaiChong") }}</span>
                              </template>
                              <template v-else>
                                <template v-if="4==slotProps">
                                  <span>
                                    {{ " "+$t("dataModel.IEC104Model.DataCategoryYaoKong") }}</span>
                                  </template>
                                  <template v-else>
                                    <template v-if="5==slotProps">
                                      <span>
                                        {{ " "+$t("dataModel.IEC104Model.DataCategoryYaoTiao") }}</span>
                                      </template>
                                      <template v-else>
                                      </template>
                                    </template>
                                  </template>
                                </template>
                              </template>
                            </template>
                            <template #NodeIDDataType="slotProps">
                              <template v-if="8==slotProps">
                                <span>
                                  Int</span>
                                </template>
                                <template v-else>
                                  <template v-if="10==slotProps">
                                    <span>
                                      Float</span>
                                    </template>
                                    <template v-else>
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
                                            <a-popconfirm :title="$t(&quot;dataModel.deleteConfirm&quot;)" @confirm="(event195) => (deleteRecord(slotIndex.uuid,slotIndex.muid))">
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
                                    <a-drawer :title="isEdit?$t(&quot;dataModel.opcuaModel.EditNodeID&quot;):$t(&quot;dataModel.opcuaModel.AddNodeID&quot;)" width="720" zIndex="100" :visible="RegisterVisible" :body-style="{paddingBottom:&quot;80px&quot;}" @close="onClose">
                                      <a-spin :spinning="ShowRegisterLoading" tip="Loading..." style="padding: 1px">
                                        <a-form :form="RegisterForm" layout="vertical" @submit="AddNodeId">
                                          <a-alert type="error" :closable="true" :message="error" showIcon="" v-show="error" style="margin-bottom: 24px">
                                          </a-alert>
                                          <a-row gutter="16">
                                            <a-col span="12">
                                              <a-form-item :label="$t(&quot;dataModel.opcuaModel.NodeIDName&quot;)">
                                                <a-input autocomplete="autocomplete" v-decorator="[&quot;NodeIDName&quot;,{rules:[{required:true,validator:isValidateTxtNonSpec,message:$t(&quot;device.deviceNameVal&quot;),whitespace:true}]}]">
                                                </a-input>
                                              </a-form-item>
                                            </a-col>
                                            <a-col span="12">
                                              <a-form-item :label="$t(&quot;dataModel.IEC104Model.DataFlag&quot;)">
                                                <a-input autocomplete="autocomplete" v-decorator="[&quot;DataFlag&quot;,{rules:[{required:true,message:$t(&quot;dataModel.IEC104Model.DataFlag&quot;),whitespace:true}]}]">
                                                </a-input>
                                              </a-form-item>
                                            </a-col>
                                            <a-col span="12">
                                              <a-form-item :label="$t(&quot;dataModel.IEC104Model.DataCategory&quot;)">
                                                <a-select autocomplete="autocomplete" v-decorator="[&quot;DataCategory&quot;,{initialValue:&quot;1&quot;,rules:[{required:true,message:$t(&quot;dataModel.IEC104Model.DataCategory&quot;),whitespace:true}]}]" class="DataType" @change="DataCategoryAlarmCharge">
                                                  <a-select-option value="1">
                                                    {{ $t("dataModel.IEC104Model.DataCategoryYaoXin") }}</a-select-option>
                                                    <a-select-option value="2">
                                                      {{ $t("dataModel.IEC104Model.DataCategoryYaoCe") }}</a-select-option>
                                                      <a-select-option value="3">
                                                        {{ $t("dataModel.IEC104Model.DataCategoryMaiChong") }}</a-select-option>
                                                        <a-select-option value="4">
                                                          {{ $t("dataModel.IEC104Model.DataCategoryYaoKong") }}</a-select-option>
                                                          <a-select-option value="5">
                                                            {{ $t("dataModel.IEC104Model.DataCategoryYaoTiao") }}</a-select-option>
                                                          </a-select>
                                                        </a-form-item>
                                                      </a-col>
                                                      <template v-if="4==SelectDataCategory||1==SelectDataCategory">
                                                        <a-col span="12">
                                                          <a-form-item :label="$t(&quot;dataModel.IEC104Model.DataCategoryYaoKongType&quot;)">
                                                            <a-select autocomplete="autocomplete" v-decorator="[&quot;DataCategoryYaoKongType&quot;,{initialValue:&quot;1&quot;,rules:[{required:true,message:$t(&quot;dataModel.IEC104Model.DataCategoryYaoKongType&quot;),whitespace:true}]}]" class="DataType">
                                                              <a-select-option value="1">
                                                                {{ $t("dataModel.IEC104Model.DataCategoryYaoKongSingle") }}</a-select-option>
                                                                <a-select-option value="2">
                                                                  {{ $t("dataModel.IEC104Model.DataCategoryYaoKongDouble") }}</a-select-option>
                                                                </a-select>
                                                              </a-form-item>
                                                            </a-col>
                                                          </template>
                                                          <template v-else>
                                                          </template>
                                                          <template v-if="5==SelectDataCategory||2==SelectDataCategory">
                                                            <a-col span="12">
                                                              <a-form-item :label="$t(&quot;dataModel.IEC104Model.DataCategoryYaoTiaoType&quot;)">
                                                                <a-select autocomplete="autocomplete" v-decorator="[&quot;DataCategoryYaoTiaoType&quot;,{initialValue:&quot;3&quot;,rules:[{required:true,message:$t(&quot;dataModel.IEC104Model.DataCategoryYaoTiaoType&quot;),whitespace:true}]}]" class="DataType" @change="DataCategoryYaoTiaoGuiYiCharge">
                                                                  <a-select-option value="1">
                                                                    {{ $t("dataModel.IEC104Model.DataCategoryYaoTiaoGuiYi") }}</a-select-option>
                                                                    <a-select-option value="2">
                                                                      {{ $t("dataModel.IEC104Model.DataCategoryYaoTiaoBZ") }}</a-select-option>
                                                                      <a-select-option value="3">
                                                                        {{ $t("dataModel.IEC104Model.DataCategoryYaoTiaoFloat") }}</a-select-option>
                                                                      </a-select>
                                                                    </a-form-item>
                                                                  </a-col>
                                                                </template>
                                                                <template v-else>
                                                                </template>
                                                                <template v-if="2==SelectDataCategory&&1==DataCategoryYaoTiaoType">
                                                                  <a-col span="12">
                                                                    <a-form-item :label="$t(&quot;dataModel.IEC104Model.DataCategoryYaoTiaoGuiYiED&quot;)">
                                                                      <a-tooltip placement="top">
                                                                        <template>
                                                                          <span>
                                                                            {{ $t("dataModel.IEC104Model.DataCategoryYaoTiaoGuiYiED") }}</span>
                                                                          </template>
                                                                          <a-input autocomplete="autocomplete" v-decorator="[&quot;DataCategoryYaoTiaoGuiYiED&quot;,{initialValue:&quot;32768&quot;,rules:[{required:true,message:$t(&quot;dataModel.IEC104Model.DataCategoryYaoTiaoGuiYiED&quot;)}]}]">
                                                                          </a-input>
                                                                        </a-tooltip>
                                                                      </a-form-item>
                                                                    </a-col>
                                                                  </template>
                                                                  <template v-else>
                                                                  </template>
                                                                  <a-col span="12">
                                                                    <a-form-item :label="$t(&quot;dataModel.opcuaModel.NodeIDDataType&quot;)">
                                                                      <a-select autocomplete="autocomplete" v-decorator="[&quot;NodeIDDataType&quot;,{initialValue:&quot;10&quot;,rules:[{required:true,message:$t(&quot;dataModel.opcuaModel.NodeIDDataType&quot;),whitespace:true}]}]" class="DataType">
                                                                        <a-select-option value="8">
                                                                          Int</a-select-option>
                                                                          <a-select-option value="10">
                                                                            Float</a-select-option>
                                                                          </a-select>
                                                                        </a-form-item>
                                                                      </a-col>
                                                                      <a-col span="12">
                                                                        <a-form-item :label="$t(&quot;ISMDataTemplete.TempleteBandData&quot;)">
                                                                          <a-input v-decorator="[&quot;TempleteBandData&quot;,{rules:[{required:true,message:$t(&quot;ISMDataTemplete.TempleteBandData&quot;),whitespace:true}]}]">
                                                                            <a-tooltip slot="addonAfter" placement="top">
                                                                              <template>
                                                                                <span>
                                                                                  {{ $t("displayConfig.Properties.SelectValue") }}</span>
                                                                                </template>
                                                                                <icon-font type="icon-xuanzeshuju" @click="(event201) => (ShowDeviceDataModel())">
                                                                                </icon-font>
                                                                              </a-tooltip>
                                                                            </a-input>
                                                                          </a-form-item>
                                                                        </a-col>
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
                                                                        <a-button key="back" @click="(event203) => { RegisterVisible=false; }">
                                                                          {{ " "+$t("component.deviceDataModel.cancel")+" " }}</a-button>
                                                                        </div>
                                                                      </a-drawer>
                                                                      <device-data-model ref="&quot;deviceDataModel&quot;" style="z-index: 999999999" @onSelectDataModel="onSelectData">
                                                                      </device-data-model>
                                                                    </div>
</template>

<script>import * as module_16 from "@/utils/modules/2909.js";
import * as module_17 from "@/utils/runtime/c7eb.js";
import * as module_18 from "@/utils/runtime/1da1.js";
import * as module_19 from "@/constants/routes.js";
import * as module_20 from "@/api/services/b775.js";
import * as module_29 from "@/utils/modules/e39e.js";
import * as module_30 from "@/constants/modules/comp_a2db0.js";
import * as module_33 from "@/utils/modules/2877.js";
import * as __inline_a2db0 from "@/utils/modules/a2db0.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_653b from "@/constants/modules/653b.js";
function fn21(param57) {
  return fn22.apply(this, arguments);
}
function fn22() {
  return (fn22 = module_18.a(module_17.a().mark(function fn60(param59) {
    return module_17.a().wrap(function (param63) {
      for (;;) switch (param63.prev = param63.next) {
        case 0:
          return param63.abrupt("return", module_20.g(module_19.IEC104DATAPUSHADD, module_20.b.POST, param59));
        case 1:
        case "end":
          return param63.stop();
      }
    }, fn60);
  }))).apply(this, arguments);
}
function fn23(param65) {
  return fn24.apply(this, arguments);
}
function fn24() {
  return (fn24 = module_18.a(module_17.a().mark(function fn68(param67) {
    return module_17.a().wrap(function (param71) {
      for (;;) switch (param71.prev = param71.next) {
        case 0:
          return param71.abrupt("return", module_20.g(module_19.IEC104DATAPUSHDEL, module_20.b.POST, param67));
        case 1:
        case "end":
          return param71.stop();
      }
    }, fn68);
  }))).apply(this, arguments);
}
function fn25(param73) {
  return fn26.apply(this, arguments);
}
function fn26() {
  return (fn26 = module_18.a(module_17.a().mark(function fn76(param75) {
    return module_17.a().wrap(function (param79) {
      for (;;) switch (param79.prev = param79.next) {
        case 0:
          return param79.abrupt("return", module_20.g(module_19.IEC104DATAPUSHEDIT, module_20.b.POST, param75));
        case 1:
        case "end":
          return param79.stop();
      }
    }, fn76);
  }))).apply(this, arguments);
}
function fn27(param81) {
  return fn28.apply(this, arguments);
}
function fn28() {
  return (fn28 = module_18.a(module_17.a().mark(function fn84(param83) {
    return module_17.a().wrap(function (param87) {
      for (;;) switch (param87.prev = param87.next) {
        case 0:
          return param87.abrupt("return", module_20.g(module_19.IEC104DATAPUSHLIST, module_20.b.POST, param83));
        case 1:
        case "end":
          return param87.stop();
      }
    }, fn84);
  }))).apply(this, arguments);
}
var list31 = [];
export default {
  name: "IEC104PushData",
  data: function () {
    return {
      isEdit: false,
      pagination: {
        pageSize: 15,
        showSizeChanger: true
      },
      DataRecordType: 0,
      importUrl: module_19.ImportNodeID + "/" + this.$route.params.uid,
      registerGroupListTable: true,
      error: "",
      NodeIDAccessLevel: [],
      ShowRegisterLoading: false,
      alarmStatus: 0,
      recordStatus: 0,
      EditForm: this.$form.createForm(this),
      RegisterForm: this.$form.createForm(this),
      selectDataTableUuid: [],
      rowSelection: {
        onSelect: this.onDataTableSelect,
        onSelectAll: this.onDataTableSelectAll
      },
      RegisterVisible: false,
      editVisible: false,
      messageShowLoad: false,
      SelectDataCategory: 1,
      DataCategoryYaoTiaoType: 3,
      RegisterMessageShowLoad: false,
      json_fields_cn: {
        "数据名称": "name",
        "数据类别": {
          field: "DataCategory",
          callback: function (param89) {
            switch (param89) {
              case 1:
                return "遥信";
              case 2:
                return "遥测";
              case 3:
                return "脉冲(电量)";
              case 4:
                return "遥控";
              case 5:
                return "遥调(设点)";
            }
          }
        },
        "信息点地址": "DataPoint",
        "绑定数据": "BandData",
        "类型": {
          field: "type",
          callback: function (param91) {
            switch (param91) {
              case "8":
                return "Int";
              case "10":
                return "Float";
            }
          }
        },
        "模版数据ID(勿修改)": "uuid"
      },
      json_meta: [[{
        " key ": " charset ",
        " value ": " utf- 8 "
      }]],
      exportName: "IEC104数据点表模板",
      localUpgradeUrl: module_19.LOCALUPGATEDATAIEC104DATA + "/" + this.$route.params.uid,
      registerGroupColumns: [{
        slotName: this.$t("dataModel.opcuaModel.NodeIDName"),
        scopedSlots: {
          customRender: "name",
          title: this.$t("dataModel.opcuaModel.NodeIDName")
        },
        width: "15%",
        dataIndex: "name"
      }, {
        slotName: this.$t("dataModel.IEC104Model.DataCategory"),
        scopedSlots: {
          customRender: "DataCategory",
          title: this.$t("dataModel.IEC104Model.DataCategory")
        },
        width: "15%",
        align: "left",
        dataIndex: "DataCategory"
      }, {
        slotName: this.$t("dataModel.IEC104Model.DataFlag"),
        scopedSlots: {
          customRender: "DataPoint",
          title: this.$t("dataModel.IEC104Model.DataFlag")
        },
        width: "15%",
        align: "left",
        dataIndex: "DataPoint"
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
        title: this.$t("dataModel.modelTableOpt"),
        width: "15%",
        scopedSlots: {
          customRender: "action"
        }
      }],
      dataSource: list31,
      registerGroupDataSource: [],
      selectedRows: []
    };
  },
  components: {
    deviceDataModel: module_30.a
  },
  created: function () {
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
      var vm93 = this;
      return module_18.a(module_17.a().mark(function fn95() {
        return module_17.a().wrap(function (param97) {
          for (;;) switch (param97.prev = param97.next) {
            case 0:
              return param97.next = 2, module_29.a(vm93.registerGroupDataSource, vm93.json_fields_cn, vm93.exportName);
            case 2:
            case "end":
              return param97.stop();
          }
        }, fn95);
      }))();
    },
    ShowDeviceDataModel: function () {
      this.$refs.deviceDataModel.showDataModal();
    },
    onSelectData: function (param99) {
      var local100 = param99.DeviceName + "->" + param99.name;
      this.RegisterForm.setFieldsValue({
        TempleteBandData: local100
      });
    },
    isSpec: function (param103) {
      return /[~!@#$%^&*<>|'-]/gi.test(param103);
    },
    isValidateTxtNonSpec: function (param105, param106, param107) {
      if (null != param106 && "" !== param106) {
        var local108 = param106.charAt(0);
        this.isSpec(param106) || -1 !== param106.indexOf(" ") || !isNaN(parseFloat(local108)) && isFinite(local108) ? param107(new Error(this.$t("status.noSpecialCharOrSpace"))) : param107();
      } else param107();
    },
    chargeDataRecordType: function (param113) {
      this.DataRecordType = parseInt(param113);
    },
    beforeUpload: function () {
      this.$message.loading({
        content: this.$t("dataModel.opcuaModel.ImportNodeIDLoading"),
        loadingKey: "updatable",
        duration: 0
      });
    },
    localUpgradeCharge: function (param115) {
      if (this.dataSource = [], this.messageShowLoad = true, "done" === param115.file.status) {
        var local116 = param115.file.response;
        this.$message.destroy();
        local116.Code == 0 ? (this.$message.success("".concat(param115.file.name, " ") + this.$t("dataModel.importSuccess")), this.NodeIdList()) : -2 == local116.Code ? this.$message.error("".concat(param115.file.name, " ") + this.$t("dataModel.FormatError")) : this.$message.error("".concat(param115.file.name, " ") + this.$t("SystemUpgrade.UpgradeFileSaveError"));
      } else param115.file.status;
      this.messageShowLoad = false;
    },
    nodeidImport: function (param119) {
      this.dataSource = [];
      var vm120 = this;
      (this.messageShowLoad = true, "done" === param119.file.status) && (param119.file.response.Code == 0 ? (this.NodeIdList(), this.$message.success(this.$t("dataModel.opcuaModel.ImportNodeIDSuccess")), setTimeout(function () {
        vm120.$message.destroy();
      }, 1000)) : (this.$message.error(this.$t("dataModel.opcuaModel.ImportNodeIDFailed")), setTimeout(function () {
        vm120.$message.destroy();
      }, 1000)));
      this.messageShowLoad = false;
    },
    onClose: function () {
      this.RegisterVisible = false;
    },
    edit: function (param123) {
      var vm124 = this;
      this.isEdit = true;
      this.RegisterVisible = true;
      this.editingKey = param123.uuid;
      this.alarmStatus = param123.alarm;
      this.recordStatus = param123.record;
      this.ShowRegisterLoading = true;
      this.DataRecordType = param123.RecordType;
      this.SelectDataCategory = param123.DataCategory;
      this.DataCategoryYaoTiaoType = param123.DataCategoryYaoTiaoType;
      param123.recordInterval == 0 && (param123.recordInterval = 1);
      setTimeout(function () {
        vm124.RegisterForm.setFieldsValue({
          NodeIDName: param123.name,
          DataFlag: param123.DataPoint.toString(),
          DataCategory: param123.DataCategory.toString(),
          NodeIDDataType: param123.type,
          TempleteBandData: param123.BandData,
          NodeIDDec: param123.Description,
          DataCategoryYaoKongType: param123.DataCategoryYaoKongType ? param123.DataCategoryYaoKongType.toString() : "1",
          DataCategoryYaoTiaoType: param123.DataCategoryYaoTiaoType ? param123.DataCategoryYaoTiaoType.toString() : "2",
          DataCategoryYaoTiaoGuiYiED: param123.DataCategoryYaoTiaoGuiYiED ? param123.DataCategoryYaoTiaoGuiYiED.toString() : "32768"
        });
        vm124.ShowRegisterLoading = false;
      }, 500);
      this.editVisible = true;
    },
    save: function () {
      var vm127 = this;
      this.RegisterForm.validateFields(function (param129) {
        if (!param129) {
          var record130 = {
              uuid: vm127.editingKey,
              muid: vm127.$route.params.uid,
              data: {
                name: vm127.RegisterForm.getFieldValue("NodeIDName"),
                DataPoint: parseInt(vm127.RegisterForm.getFieldValue("DataFlag")),
                DataCategory: parseInt(vm127.RegisterForm.getFieldValue("DataCategory")),
                DataCategoryYaoKongType: parseInt(vm127.RegisterForm.getFieldValue("DataCategoryYaoKongType")) ? parseInt(vm127.RegisterForm.getFieldValue("DataCategoryYaoKongType")) : 0,
                DataCategoryYaoTiaoType: parseInt(vm127.RegisterForm.getFieldValue("DataCategoryYaoTiaoType")) ? parseInt(vm127.RegisterForm.getFieldValue("DataCategoryYaoTiaoType")) : 0,
                DataCategoryYaoTiaoGuiYiED: parseInt(vm127.RegisterForm.getFieldValue("DataCategoryYaoTiaoGuiYiED")) ? parseInt(vm127.RegisterForm.getFieldValue("DataCategoryYaoTiaoGuiYiED")) : 0,
                type: vm127.RegisterForm.getFieldValue("NodeIDDataType"),
                Description: vm127.RegisterForm.getFieldValue("NodeIDDec"),
                BandData: vm127.RegisterForm.getFieldValue("TempleteBandData")
              }
            },
            local131 = vm127;
          fn25(record130).then(function (param135) {
            if (param135.data.code == 2002) {
              var local136 = module_16.a(local131.registerGroupDataSource),
                local137 = local136.filter(function (param141) {
                  return local131.editingKey === param141.uuid;
                })[0];
              local137 && (local137.name = local131.RegisterForm.getFieldValue("NodeIDName"), local137.DataPoint = local131.RegisterForm.getFieldValue("DataFlag"), local137.DataCategory = local131.RegisterForm.getFieldValue("DataCategory"), local137.DataCategoryYaoKongType = local131.RegisterForm.getFieldValue("DataCategoryYaoKongType"), local137.DataCategoryYaoTiaoType = local131.RegisterForm.getFieldValue("DataCategoryYaoTiaoType"), local137.DataCategoryYaoTiaoGuiYiED = local131.RegisterForm.getFieldValue("DataCategoryYaoTiaoGuiYiED"), local137.type = local131.RegisterForm.getFieldValue("NodeIDDataType"), local137.BandData = local131.RegisterForm.getFieldValue("TempleteBandData"), local137.Description = local131.RegisterForm.getFieldValue("NodeIDDec"), local131.registerGroupDataSource = local136);
              local131.$message.success(local131.$t("dataModel.saveSuccess"));
              local131.RegisterVisible = false;
            } else local131.$message.error(local131.$t("dataModel.saveFailed"));
          });
        }
      });
    },
    NodeIdList: function () {
      this.messageShowLoad = true;
      var record143 = {
        muid: this.$route.params.uid
      };
      this.RegisterVisible = false;
      var vm144 = this;
      vm144.registerGroupDataSource = [];
      fn27(record143).then(function (param147) {
        vm144.messageShowLoad = false;
        param147.data.code == 0 && (vm144.registerGroupDataSource = param147.data.list);
      }).catch(function () {
        vm144.messageShowLoad = false;
        vm144.$message.error(vm144.$t("loginPage.serverError"), 3);
      });
    },
    AddNodeId: function () {
      var vm149 = this;
      this.RegisterForm.validateFields(function (param151) {
        if (!param151) {
          vm149.messageShowLoad = true;
          var record152 = {
            muid: vm149.$route.params.uid,
            name: vm149.RegisterForm.getFieldValue("NodeIDName"),
            DataPoint: parseInt(vm149.RegisterForm.getFieldValue("DataFlag")),
            DataCategory: parseInt(vm149.RegisterForm.getFieldValue("DataCategory")),
            DataCategoryYaoKongType: parseInt(vm149.RegisterForm.getFieldValue("DataCategoryYaoKongType")) ? parseInt(vm149.RegisterForm.getFieldValue("DataCategoryYaoKongType")) : 0,
            DataCategoryYaoTiaoType: parseInt(vm149.RegisterForm.getFieldValue("DataCategoryYaoTiaoType")) ? parseInt(vm149.RegisterForm.getFieldValue("DataCategoryYaoTiaoType")) : 0,
            DataCategoryYaoTiaoGuiYiED: parseInt(vm149.RegisterForm.getFieldValue("DataCategoryYaoTiaoGuiYiED")) ? parseInt(vm149.RegisterForm.getFieldValue("DataCategoryYaoTiaoGuiYiED")) : 0,
            type: vm149.RegisterForm.getFieldValue("NodeIDDataType"),
            BandData: vm149.RegisterForm.getFieldValue("TempleteBandData"),
            Description: vm149.RegisterForm.getFieldValue("NodeIDDec")
          };
          vm149.RegisterVisible = false;
          var local153 = vm149;
          fn21(record152).then(function (param157) {
            local153.messageShowLoad = false;
            param157.data.code == 2002 ? (local153.NodeIdList(), local153.$message.success(local153.$t("dataModel.saveSuccess"))) : param157.data.code == 2001 ? local153.$message.error(local153.$t("dataModel.IEC104Model.IsErrorExist")) : local153.$message.error(local153.$t("dataModel.saveFailed"));
          }).catch(function () {
            local153.messageShowLoad = false;
            local153.$message.error(local153.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    deleteRecord: function (param159, param160) {
      var vm161 = this;
      fn23({
        uuid: param159,
        muid: param160
      }).then(function (param165) {
        param165.data.code == 200 ? (vm161.$message.success(vm161.$t("dataModel.deleteSuccess")), vm161.NodeIdList()) : vm161.$message.error(vm161.$t("dataModel.deleteFailed"));
      });
    },
    onBlackCLK: function () {
      this.$router.push("/DataPush/IEC104DataTemplete");
    },
    alarmCharge: function (param167) {
      this.alarmStatus = parseInt(param167);
      var vm168 = this;
      this.$nextTick(function () {
        vm168.RegisterForm.setFieldsValue({
          AlarmLevel: "0"
        });
      });
    },
    DataCategoryAlarmCharge: function (param171) {
      this.SelectDataCategory = parseInt(param171);
    },
    DataCategoryYaoTiaoGuiYiCharge: function (param173) {
      this.DataCategoryYaoTiaoType = parseInt(param173);
    },
    recordCharge: function (param175) {
      this.recordStatus = parseInt(param175);
    }
  }
};</script>
<style src="@/styles/chunks/chunk-10f08b93.css"></style>

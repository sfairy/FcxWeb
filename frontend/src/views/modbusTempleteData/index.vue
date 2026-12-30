<template>
<div>
  <a-card style="min-height: 400px">
    <a-space class="operator">
      <a-button type="primary" @click="(event163) => { RegisterVisible=true,isEdit=false; }">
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
            <a-button type="link" @click="(event165) => (onBlackCLK())">
              <a-icon type="backward">
              </a-icon>
              {{ " "+$t("dataModel.opcuaModel.Back") }}</a-button>
            </a-space>
            <a-spin :spinning="messageShowLoad" tip="Loading..." style="padding: 1px">
              <a-table :pagination="pagination" rowKey="name" :columns="registerGroupColumns" :data-source="registerGroupDataSource" class="ant-table-tbody">
                <template v-for="(event177, event178) in registerGroupColumns">
                  <template>
                    <span :key="event178">
                      {{ $t(event177.slotName) }}</span>
                    </template>
                  </template>
                  <template #FunctionCode="slotProps">
                    <template v-if="1==slotProps">
                      <span>
                        {{ " 01 "+$t("dataModel.modbusModel.FunctionReadCoils") }}</span>
                      </template>
                      <template v-else>
                        <template v-if="2==slotProps">
                          <span>
                            {{ " 02 "+$t("dataModel.modbusModel.FunctionReadDisCrete") }}
                          </span>
                        </template>
                        <template v-else>
                          <template v-if="3==slotProps">
                            <span>
                              {{ " 03 "+$t("dataModel.modbusModel.FunctionReadHoldingRegisters") }}
                            </span>
                          </template>
                          <template v-else>
                            <template v-if="4==slotProps">
                              <span>
                                {{ " 04 "+$t("dataModel.modbusModel.FunctionReadInputRegisters") }}
                              </span>
                            </template>
                            <template v-else>
                            </template>
                          </template>
                        </template>
                      </template>
                    </template>
                    <template #NodeIDDataType="slotProps">
                      <template v-if="&quot;Short&quot;==slotProps">
                        <span>
                          Signed</span>
                        </template>
                        <template v-else>
                          <template v-if="&quot;Unsigned short&quot;==slotProps">
                            <span>
                              Unsigned</span>
                            </template>
                            <template v-else>
                              <template v-if="&quot;Long&quot;==slotProps">
                                <span>
                                  Long</span>
                                </template>
                                <template v-else>
                                  <template v-if="&quot;Float&quot;==slotProps">
                                    <span>
                                      Float</span>
                                    </template>
                                    <template v-else>
                                    </template>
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
                                  <a-popconfirm :title="$t(&quot;dataModel.deleteConfirm&quot;)" @confirm="(event175) => (deleteRecord(slotIndex.uuid,slotIndex.muid))">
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
                                    <a-form-item :label="$t(&quot;dataModel.modbusModel.RegisterAddr&quot;)">
                                      <a-input autocomplete="autocomplete" v-decorator="[&quot;RegisterAddr&quot;,{rules:[{required:true,message:$t(&quot;dataModel.modbusModel.RegisterAddr&quot;),whitespace:true}]}]">
                                      </a-input>
                                    </a-form-item>
                                  </a-col>
                                  <a-col span="12">
                                    <a-form-item :label="$t(&quot;dataModel.modbusModel.RegisterFunction&quot;)">
                                      <a-select autocomplete="autocomplete" v-decorator="[&quot;RegisterFunction&quot;,{initialValue:&quot;1&quot;,rules:[{required:true,message:$t(&quot;dataModel.modbusModel.RegisterFunction&quot;),whitespace:true}]}]" class="DataType">
                                        <a-select-option value="1">
                                          {{ " 01 "+$t("dataModel.modbusModel.FunctionReadCoils")+" " }}
                                        </a-select-option>
                                        <a-select-option value="2">
                                          {{ " 02 "+$t("dataModel.modbusModel.FunctionReadDisCrete")+" " }}
                                        </a-select-option>
                                        <a-select-option value="3">
                                          {{ " 03 "+$t("dataModel.modbusModel.FunctionReadHoldingRegisters")+" " }}
                                        </a-select-option>
                                        <a-select-option value="4">
                                          {{ " 04 "+$t("dataModel.modbusModel.FunctionReadInputRegisters")+" " }}
                                        </a-select-option>
                                      </a-select>
                                    </a-form-item>
                                  </a-col>
                                  <a-col span="12">
                                    <a-form-item :label="$t(&quot;dataModel.editData.dataType&quot;)">
                                      <a-select autocomplete="autocomplete" v-decorator="[&quot;dataType&quot;,{rules:[{required:true,message:$t(&quot;dataModel.editData.dataType&quot;)}]}]" @change="changeDataType">
                                        <a-select-option value="Short">
                                          Signed</a-select-option>
                                          <a-select-option value="Unsigned short">
                                            Unsigned</a-select-option>
                                            <a-select-option value="Long">
                                              Long</a-select-option>
                                              <a-select-option value="Float">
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
                                                    <icon-font type="icon-xuanzeshuju" @click="(event181) => (ShowDeviceDataModel())">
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
                                            <a-button key="back" @click="(event183) => { RegisterVisible=false; }">
                                              {{ " "+$t("component.deviceDataModel.cancel")+" " }}</a-button>
                                            </div>
                                          </a-drawer>
                                          <device-data-model ref="&quot;deviceDataModel&quot;" style="z-index: 999999999" @onSelectDataModel="onSelectData">
                                          </device-data-model>
                                        </div>
</template>

<script>import * as module_10 from "@/utils/modules/2909.js";
import * as module_11 from "@/utils/runtime/c7eb.js";
import * as module_12 from "@/utils/runtime/1da1.js";
import * as module_13 from "@/constants/routes.js";
import * as module_14 from "@/api/services/b775.js";
import * as module_23 from "@/utils/modules/e39e.js";
import * as module_24 from "@/constants/modules/comp_a2db0.js";
import * as module_27 from "@/utils/modules/2877.js";
import * as __inline_a2db0 from "@/utils/modules/a2db0.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_3fa9 from "@/constants/modules/3fa9.js";
function fn15(param51) {
  return fn16.apply(this, arguments);
}
function fn16() {
  return (fn16 = module_12.a(module_11.a().mark(function fn54(param53) {
    return module_11.a().wrap(function (param57) {
      for (;;) switch (param57.prev = param57.next) {
        case 0:
          return param57.abrupt("return", module_14.g(module_13.MODBUSTCPDATAPUSHADD, module_14.b.POST, param53));
        case 1:
        case "end":
          return param57.stop();
      }
    }, fn54);
  }))).apply(this, arguments);
}
function fn17(param59) {
  return fn18.apply(this, arguments);
}
function fn18() {
  return (fn18 = module_12.a(module_11.a().mark(function fn62(param61) {
    return module_11.a().wrap(function (param65) {
      for (;;) switch (param65.prev = param65.next) {
        case 0:
          return param65.abrupt("return", module_14.g(module_13.MODBUSTCPDATAPUSHDEL, module_14.b.POST, param61));
        case 1:
        case "end":
          return param65.stop();
      }
    }, fn62);
  }))).apply(this, arguments);
}
function fn19(param67) {
  return fn20.apply(this, arguments);
}
function fn20() {
  return (fn20 = module_12.a(module_11.a().mark(function fn70(param69) {
    return module_11.a().wrap(function (param73) {
      for (;;) switch (param73.prev = param73.next) {
        case 0:
          return param73.abrupt("return", module_14.g(module_13.MODBUSTCPDATAPUSHEDIT, module_14.b.POST, param69));
        case 1:
        case "end":
          return param73.stop();
      }
    }, fn70);
  }))).apply(this, arguments);
}
function fn21(param75) {
  return fn22.apply(this, arguments);
}
function fn22() {
  return (fn22 = module_12.a(module_11.a().mark(function fn78(param77) {
    return module_11.a().wrap(function (param81) {
      for (;;) switch (param81.prev = param81.next) {
        case 0:
          return param81.abrupt("return", module_14.g(module_13.MODBUSTCPDATAPUSHLIST, module_14.b.POST, param77));
        case 1:
        case "end":
          return param81.stop();
      }
    }, fn78);
  }))).apply(this, arguments);
}
var list25 = [];
export default {
  name: "ModbusTcpPushData",
  data: function () {
    return {
      dataType: "Short",
      isEdit: false,
      pagination: {
        pageSize: 15,
        showSizeChanger: true
      },
      DataRecordType: 0,
      importUrl: module_13.ImportNodeID + "/" + this.$route.params.uid,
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
        "功能码": {
          field: "FunctionCode",
          callback: function (param83) {
            switch (param83) {
              case 1:
                return "01";
              case 2:
                return "02";
              case 3:
                return "03";
              case 4:
                return "04";
            }
          }
        },
        "寄存器地址": "registerAddress",
        "绑定数据": "BandData",
        "类型": {
          field: "type",
          callback: function (param85) {
            switch (param85) {
              case "Short":
                return "Signed";
              case "Unsigned short":
                return "Unsigned";
              case "Long":
                return "Long";
              case "Float":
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
      exportName: "ModbusTCP数据点表模板",
      localUpgradeUrl: module_13.LOCALUPGATEDATAMODBUSTCPDATA + "/" + this.$route.params.uid,
      registerGroupColumns: [{
        slotName: this.$t("dataModel.opcuaModel.NodeIDName"),
        scopedSlots: {
          customRender: "name",
          title: this.$t("dataModel.opcuaModel.NodeIDName")
        },
        width: "15%",
        dataIndex: "name"
      }, {
        slotName: this.$t("dataModel.modbusModel.RegisterFunction"),
        scopedSlots: {
          customRender: "FunctionCode",
          title: this.$t("dataModel.modbusModel.RegisterFunction")
        },
        width: "15%",
        align: "left",
        dataIndex: "FunctionCode"
      }, {
        slotName: this.$t("dataModel.modbusModel.RegisterAddr"),
        scopedSlots: {
          customRender: "registerAddress",
          title: this.$t("dataModel.modbusModel.RegisterAddr")
        },
        width: "10%",
        align: "left",
        dataIndex: "registerAddress"
      }, {
        slotName: this.$t("ISMDataTemplete.TempleteBandData"),
        scopedSlots: {
          customRender: "BandData",
          title: this.$t("ISMDataTemplete.TempleteBandData")
        },
        width: "15%",
        align: "left",
        dataIndex: "BandData"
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
      dataSource: list25,
      registerGroupDataSource: [],
      selectedRows: []
    };
  },
  components: {
    deviceDataModel: module_24.a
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
      var vm87 = this;
      return module_12.a(module_11.a().mark(function fn89() {
        return module_11.a().wrap(function (param91) {
          for (;;) switch (param91.prev = param91.next) {
            case 0:
              return param91.next = 2, module_23.a(vm87.registerGroupDataSource, vm87.json_fields_cn, vm87.exportName);
            case 2:
            case "end":
              return param91.stop();
          }
        }, fn89);
      }))();
    },
    changeDataType: function (param93) {
      this.dataType = param93;
    },
    ShowDeviceDataModel: function () {
      this.$refs.deviceDataModel.showDataModal();
    },
    onSelectData: function (param95) {
      var local96 = param95.DeviceName + "->" + param95.name;
      this.RegisterForm.setFieldsValue({
        TempleteBandData: local96
      });
    },
    isSpec: function (param99) {
      return /[~!@#$%^&*<>|'-]/gi.test(param99);
    },
    isValidateTxtNonSpec: function (param101, param102, param103) {
      if (null != param102 && "" !== param102) {
        var local104 = param102.charAt(0);
        this.isSpec(param102) || -1 !== param102.indexOf(" ") || !isNaN(parseFloat(local104)) && isFinite(local104) ? param103(new Error(this.$t("status.noSpecialCharOrSpace"))) : param103();
      } else param103();
    },
    chargeDataRecordType: function (param109) {
      this.DataRecordType = parseInt(param109);
    },
    beforeUpload: function () {
      this.$message.loading({
        content: this.$t("dataModel.opcuaModel.ImportNodeIDLoading"),
        loadingKey: "updatable",
        duration: 0
      });
    },
    localUpgradeCharge: function (param111) {
      if (this.dataSource = [], this.messageShowLoad = true, "done" === param111.file.status) {
        var local112 = param111.file.response;
        this.$message.destroy();
        local112.Code == 0 ? (this.$message.success("".concat(param111.file.name, " ") + this.$t("dataModel.importSuccess")), this.NodeIdList()) : -2 == local112.Code ? this.$message.error("".concat(param111.file.name, " ") + this.$t("dataModel.FormatError")) : this.$message.error("".concat(param111.file.name, " ") + this.$t("SystemUpgrade.UpgradeFileSaveError"));
      } else param111.file.status;
      this.messageShowLoad = false;
    },
    onClose: function () {
      this.RegisterVisible = false;
    },
    edit: function (param115) {
      var vm116 = this;
      this.isEdit = true;
      this.RegisterVisible = true;
      this.editingKey = param115.uuid;
      this.ShowRegisterLoading = true;
      setTimeout(function () {
        vm116.RegisterForm.setFieldsValue({
          NodeIDName: param115.name,
          RegisterAddr: param115.registerAddress.toString(),
          RegisterFunction: param115.FunctionCode.toString(),
          ByteOrder: param115.ByteOrder,
          dataType: param115.type,
          TempleteBandData: param115.BandData,
          NodeIDDec: param115.Description
        });
        vm116.ShowRegisterLoading = false;
      }, 500);
      this.editVisible = true;
    },
    save: function () {
      var vm119 = this;
      this.RegisterForm.validateFields(function (param121) {
        if (!param121) {
          var record122 = {
              uuid: vm119.editingKey,
              muid: vm119.$route.params.uid,
              data: {
                name: vm119.RegisterForm.getFieldValue("NodeIDName"),
                registerAddress: parseInt(vm119.RegisterForm.getFieldValue("RegisterAddr")),
                FunctionCode: parseInt(vm119.RegisterForm.getFieldValue("RegisterFunction")),
                ByteOrder: vm119.RegisterForm.getFieldValue("ByteOrder"),
                type: vm119.RegisterForm.getFieldValue("dataType"),
                BandData: vm119.RegisterForm.getFieldValue("TempleteBandData"),
                Description: vm119.RegisterForm.getFieldValue("NodeIDDec")
              }
            },
            local123 = vm119;
          fn19(record122).then(function (param127) {
            if (param127.data.code == 2002) {
              var local128 = module_10.a(local123.registerGroupDataSource),
                local129 = local128.filter(function (param133) {
                  return local123.editingKey === param133.uuid;
                })[0];
              local129 && (local129.name = local123.RegisterForm.getFieldValue("NodeIDName"), local129.registerAddress = local123.RegisterForm.getFieldValue("RegisterAddr"), local129.FunctionCode = local123.RegisterForm.getFieldValue("RegisterFunction"), local129.ByteOrder = local123.RegisterForm.getFieldValue("ByteOrder"), local129.type = local123.RegisterForm.getFieldValue("dataType"), local129.BandData = local123.RegisterForm.getFieldValue("TempleteBandData"), local129.Description = local123.RegisterForm.getFieldValue("NodeIDDec"), local123.registerGroupDataSource = local128);
              local123.$message.success(local123.$t("dataModel.saveSuccess"));
              local123.RegisterVisible = false;
            } else local123.$message.error(local123.$t("dataModel.saveFailed"));
          });
        }
      });
    },
    NodeIdList: function () {
      this.messageShowLoad = true;
      var record135 = {
        muid: this.$route.params.uid
      };
      this.RegisterVisible = false;
      var vm136 = this;
      vm136.registerGroupDataSource = [];
      fn21(record135).then(function (param139) {
        vm136.messageShowLoad = false;
        param139.data.code == 0 && (vm136.registerGroupDataSource = param139.data.list);
      }).catch(function () {
        vm136.messageShowLoad = false;
        vm136.$message.error(vm136.$t("loginPage.serverError"), 3);
      });
    },
    AddNodeId: function () {
      var vm141 = this;
      this.RegisterForm.validateFields(function (param143) {
        if (!param143) {
          vm141.messageShowLoad = true;
          var record144 = {
            muid: vm141.$route.params.uid,
            name: vm141.RegisterForm.getFieldValue("NodeIDName"),
            registerAddress: parseInt(vm141.RegisterForm.getFieldValue("RegisterAddr")),
            FunctionCode: parseInt(vm141.RegisterForm.getFieldValue("RegisterFunction")),
            ByteOrder: vm141.RegisterForm.getFieldValue("ByteOrder"),
            type: vm141.RegisterForm.getFieldValue("dataType"),
            BandData: vm141.RegisterForm.getFieldValue("TempleteBandData"),
            Description: vm141.RegisterForm.getFieldValue("NodeIDDec")
          };
          vm141.RegisterVisible = false;
          var local145 = vm141;
          fn15(record144).then(function (param149) {
            local145.messageShowLoad = false;
            param149.data.code == 2002 ? (local145.NodeIdList(), local145.$message.success(local145.$t("dataModel.saveSuccess"))) : param149.data.code == 2001 ? local145.$message.error(local145.$t("dataModel.IEC104Model.IsErrorExist")) : local145.$message.error(local145.$t("dataModel.saveFailed"));
          }).catch(function () {
            local145.messageShowLoad = false;
            local145.$message.error(local145.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    deleteRecord: function (param151, param152) {
      var vm153 = this;
      fn17({
        uuid: param151,
        muid: param152
      }).then(function (param157) {
        param157.data.code == 200 ? (vm153.$message.success(vm153.$t("dataModel.deleteSuccess")), vm153.NodeIdList()) : vm153.$message.error(vm153.$t("dataModel.deleteFailed"));
      });
    },
    onBlackCLK: function () {
      this.$router.push("/DataPush/ModbusDataTemplete");
    }
  }
};</script>
<style src="@/styles/chunks/chunk-4b4cd997.css"></style>

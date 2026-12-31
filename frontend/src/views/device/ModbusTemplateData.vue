<template>
<div>
  <a-card style="min-height: 400px">
    <a-space class="operator">
      <a-button type="primary" @click="(event) => { RegisterVisible=true,isEdit=false; }">
        <a-icon type="plus">
        </a-icon>
        {{ $t('dataModel.DLT645Model.AddData') }}</a-button>
        <a-button type="link" @click="handleExport">
          <a-icon type="export">
          </a-icon>
          {{ $t('dataModel.export') }}</a-button>
          <a-upload name="file" :multiple="false" :action="localUpgradeUrl" :showUploadList="false" :beforeUpload="beforeUpload" @change="localUpgradeCharge">
            <a-button type="link">
              <a-icon type="import">
              </a-icon>
              {{ $t('dataModel.import') }}</a-button>
            </a-upload>
            <a-button type="link" @click="onBlackCLK()">
              <a-icon type="backward">
              </a-icon>
              {{ $t('dataModel.opcuaModel.Back') }}</a-button>
            </a-space>
            <a-spin style="padding: 1px" :spinning="messageShowLoad" tip="Loading...">
              <a-table class="ant-table-tbody" :pagination="pagination" rowKey="name" :columns="registerGroupColumns" :data-source="registerGroupDataSource">
                <template v-for="(item, index) in registerGroupColumns">
                  <template :slot="item.slotName">
                    <span :key="index">
                      {{ $t(item.slotName) }}</span>
                    </template>
                  </template>
                  <template #FunctionCode="slotScope">
                    <template v-if="1==slotScope">
                      <span>
                        01 {{ $t('dataModel.modbusModel.FunctionReadCoils') }}</span>
                      </template>
                      <template v-else>
                        <template v-if="2==slotScope">
                          <span>
                            02 {{ $t('dataModel.modbusModel.FunctionReadDisCrete') }}</span>
                          </template>
                          <template v-else>
                            <template v-if="3==slotScope">
                              <span>
                                03 {{ $t('dataModel.modbusModel.FunctionReadHoldingRegisters') }}
                              </span>
                            </template>
                            <template v-else>
                              <template v-if="4==slotScope">
                                <span>
                                  04 {{ $t('dataModel.modbusModel.FunctionReadInputRegisters') }}
                                </span>
                              </template>
                            </template>
                          </template>
                        </template>
                      </template>
                      <template #NodeIDDataType="slotScope">
                        <template v-if="'Short'==slotScope">
                          <span>
                            Signed</span>
                          </template>
                          <template v-else>
                            <template v-if="'Unsigned short'==slotScope">
                              <span>
                                Unsigned</span>
                              </template>
                              <template v-else>
                                <template v-if="'Long'==slotScope">
                                  <span>
                                    Long</span>
                                  </template>
                                  <template v-else>
                                    <template v-if="'Float'==slotScope">
                                      <span>
                                        Float</span>
                                      </template>
                                    </template>
                                  </template>
                                </template>
                              </template>
                              <template #action="slotScope, slotData">
                                <div class="editable-row-operations">
                                  <span>
                                    <a @click="edit(slotData)">
                                      <a-icon type="edit">
                                      </a-icon>
                                      {{ $t('dataModel.opcuaModel.NodeIDEdit') }}</a>
                                    </span>
                                    <a-popconfirm :title="$t('dataModel.deleteConfirm')" @confirm="deleteRecord(slotData.uuid,slotData.muid)">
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
                            </a-card>
                            <a-drawer :title="isEdit?$t('dataModel.opcuaModel.EditNodeID'):$t('dataModel.opcuaModel.AddNodeID')" :width="720" :zIndex="100" :visible="RegisterVisible" :body-style="{paddingBottom:'80px'}" @close="onClose">
                              <a-spin style="padding: 1px" :spinning="ShowRegisterLoading" tip="Loading...">
                                <a-form :form="RegisterForm" layout="vertical" @submit="AddNodeId">
                                  <a-alert style="margin-bottom: 24px" type="error" :closable="true" :message="error" showIcon="" v-show="error">
                                  </a-alert>
                                  <a-row :gutter="16">
                                    <a-col :span="12">
                                      <a-form-item :label="$t('dataModel.opcuaModel.NodeIDName')">
                                        <a-input autocomplete="autocomplete" v-decorator="['NodeIDName',{rules:[{required:true,validator:isValidateTxtNonSpec,message:$t('device.deviceNameVal'),whitespace:true}]}]">
                                        </a-input>
                                      </a-form-item>
                                    </a-col>
                                    <a-col :span="12">
                                      <a-form-item :label="$t('dataModel.modbusModel.RegisterAddr')">
                                        <a-input autocomplete="autocomplete" v-decorator="['RegisterAddr',{rules:[{required:true,message:$t('dataModel.modbusModel.RegisterAddr'),whitespace:true}]}]">
                                        </a-input>
                                      </a-form-item>
                                    </a-col>
                                    <a-col :span="12">
                                      <a-form-item :label="$t('dataModel.modbusModel.RegisterFunction')">
                                        <a-select class="DataType" autocomplete="autocomplete" v-decorator="['RegisterFunction',{initialValue:'1',rules:[{required:true,message:$t('dataModel.modbusModel.RegisterFunction'),whitespace:true}]}]">
                                          <a-select-option value="1">
                                            01 {{ $t('dataModel.modbusModel.FunctionReadCoils') }}</a-select-option>
                                            <a-select-option value="2">
                                              02 {{ $t('dataModel.modbusModel.FunctionReadDisCrete') }}</a-select-option>
                                              <a-select-option value="3">
                                                03 {{ $t('dataModel.modbusModel.FunctionReadHoldingRegisters') }}
                                              </a-select-option>
                                              <a-select-option value="4">
                                                04 {{ $t('dataModel.modbusModel.FunctionReadInputRegisters') }}
                                              </a-select-option>
                                            </a-select>
                                          </a-form-item>
                                        </a-col>
                                        <a-col :span="12">
                                          <a-form-item :label="$t('dataModel.editData.dataType')">
                                            <a-select autocomplete="autocomplete" v-decorator="['dataType',{rules:[{required:true,message:$t('dataModel.editData.dataType')}]}]" @change="changeDataType">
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
                                                <a-col :span="12">
                                                  <a-form-item :label="$t('ISMDataTemplete.TempleteBandData')">
                                                    <a-input v-decorator="['TempleteBandData',{rules:[{required:true,message:$t('ISMDataTemplete.TempleteBandData'),whitespace:true}]}]">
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
                                                  </a-col>
                                                </a-row>
                                                <a-row :gutter="16">
                                                  <a-col :span="24">
                                                    <a-form-item :label="$t('dataModel.opcuaModel.NodeIDDec')">
                                                      <a-textarea autocomplete="autocomplete" v-decorator="['NodeIDDec',{rules:[{required:false,message:$t('dataModel.opcuaModel.NodeIDDec'),whitespace:true}]}]">
                                                      </a-textarea>
                                                    </a-form-item>
                                                  </a-col>
                                                </a-row>
                                              </a-form>
                                            </a-spin>
                                            <div :style="{position:'absolute',right:0,bottom:0,width:'100%',borderTop:'1px solid #e9e9e9',padding:'10px 16px',background:'#fff',textAlign:'right',zIndex:1}">
                                              <template v-if="isEdit">
                                                <a-button :style="{marginRight:'8px'}" type="primary" key="submit" @click="save">
                                                  {{ $t('component.deviceDataModel.Edit') }}</a-button>
                                                </template>
                                                <template v-else>
                                                  <a-button :style="{marginRight:'8px'}" type="primary" key="submit" @click="AddNodeId">
                                                    {{ $t('component.deviceDataModel.submit') }}</a-button>
                                                  </template>
                                                  <a-button key="back" @click="(event) => { RegisterVisible=false; }">
                                                    {{ $t('component.deviceDataModel.cancel') }}</a-button>
                                                  </div>
                                                </a-drawer>
                                                <device-data-model style="z-index: 999999999" ref="deviceDataModel" @onSelectDataModel="onSelectData">
                                                </device-data-model>
                                              </div>
</template>

<script>import toConsumableArray from "@babel/runtime/helpers/esm/toConsumableArray";
import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/Request";
import * as excelExportUtils from "@/utils/modules/ExcelExportUtils";
import DeviceDataModelComponent from "@/components/device/DeviceDataModel.vue";
import * as componentNormalizer from "@/utils/modules/ComponentNormalizer";
function resolveValue(fieldValueSecondary) {
  return aResult.apply(this, arguments);
}
function aResult() {
  return (aResult = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueQuinary(itemValue) {
    return regeneratorRuntime.a().wrap(function (prevValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return prevValue.abrupt("return", request.request(routes.MODBUSTCPDATAPUSHADD, request.httpMethods.POST, itemValue));
        case 1:
        case "end":
          return prevValue.stop();
      }
    }, resolveValueQuinary);
  }))).apply(this, arguments);
}
function resolveValueSecondary(currentValue) {
  return aResultSecondary.apply(this, arguments);
}
function aResultSecondary() {
  return (aResultSecondary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSenary(fieldValue) {
    return regeneratorRuntime.a().wrap(function (iteratorState) {
      for (;;) switch (iteratorState.prev = iteratorState.next) {
        case 0:
          return iteratorState.abrupt("return", request.request(routes.MODBUSTCPDATAPUSHDEL, request.httpMethods.POST, fieldValue));
        case 1:
        case "end":
          return iteratorState.stop();
      }
    }, resolveValueSenary);
  }))).apply(this, arguments);
}
function resolveValueTertiary(entryValue) {
  return aResultTertiary.apply(this, arguments);
}
function aResultTertiary() {
  return (aResultTertiary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSeptenary(dataValue) {
    return regeneratorRuntime.a().wrap(function (iteratorStateSecondary) {
      for (;;) switch (iteratorStateSecondary.prev = iteratorStateSecondary.next) {
        case 0:
          return iteratorStateSecondary.abrupt("return", request.request(routes.MODBUSTCPDATAPUSHEDIT, request.httpMethods.POST, dataValue));
        case 1:
        case "end":
          return iteratorStateSecondary.stop();
      }
    }, resolveValueSeptenary);
  }))).apply(this, arguments);
}
function resolveValueQuaternary(optionValue) {
  return aResultQuaternary.apply(this, arguments);
}
function aResultQuaternary() {
  return (aResultQuaternary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueOctonary(inputValue) {
    return regeneratorRuntime.a().wrap(function (iteratorStateTertiary) {
      for (;;) switch (iteratorStateTertiary.prev = iteratorStateTertiary.next) {
        case 0:
          return iteratorStateTertiary.abrupt("return", request.request(routes.MODBUSTCPDATAPUSHLIST, request.httpMethods.POST, inputValue));
        case 1:
        case "end":
          return iteratorStateTertiary.stop();
      }
    }, resolveValueOctonary);
  }))).apply(this, arguments);
}
var itemList = [];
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
      importUrl: routes.ImportNodeID + "/" + this.$route.params.uid,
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
          callback: function (resultValue) {
            switch (resultValue) {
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
          callback: function (selectedValue) {
            switch (selectedValue) {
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
      localUpgradeUrl: routes.LOCALUPGATEDATAMODBUSTCPDATA + "/" + this.$route.params.uid,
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
      dataSource: itemList,
      registerGroupDataSource: [],
      selectedRows: []
    };
  },
  components: {
    deviceDataModel: DeviceDataModelComponent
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
      var componentInstance = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueNonary() {
        return regeneratorRuntime.a().wrap(function (iteratorStateQuaternary) {
          for (;;) switch (iteratorStateQuaternary.prev = iteratorStateQuaternary.next) {
            case 0:
              return iteratorStateQuaternary.next = 2, excelExportUtils.createExportDescriptor(componentInstance.registerGroupDataSource, componentInstance.json_fields_cn, componentInstance.exportName);
            case 2:
            case "end":
              return iteratorStateQuaternary.stop();
          }
        }, resolveValueNonary);
      }))();
    },
    changeDataType: function (cellValue) {
      this.dataType = cellValue;
    },
    ShowDeviceDataModel: function () {
      this.$refs.deviceDataModel.showDataModal();
    },
    onSelectData: function (recordItem) {
      var combinedText = recordItem.DeviceName + "->" + recordItem.name;
      this.RegisterForm.setFieldsValue({
        TempleteBandData: combinedText
      });
    },
    isSpec: function (rowValue) {
      return /[~!@#$%^&*<>|'-]/gi.test(rowValue);
    },
    isValidateTxtNonSpec: function (payloadValue, charAtValue, fieldValueTertiary) {
      if (null != charAtValue && "" !== charAtValue) {
        var charAtValueSecondary = charAtValue.charAt(0);
        this.isSpec(charAtValue) || -1 !== charAtValue.indexOf(" ") || !isNaN(parseFloat(charAtValueSecondary)) && isFinite(charAtValueSecondary) ? fieldValueTertiary(new Error(this.$t("status.noSpecialCharOrSpace"))) : fieldValueTertiary();
      } else fieldValueTertiary();
    },
    chargeDataRecordType: function (fieldValueQuaternary) {
      this.DataRecordType = parseInt(fieldValueQuaternary);
    },
    beforeUpload: function () {
      this.$message.loading({
        content: this.$t("dataModel.opcuaModel.ImportNodeIDLoading"),
        loadingKey: "updatable",
        duration: 0
      });
    },
    localUpgradeCharge: function (fileValue) {
      if (this.dataSource = [], this.messageShowLoad = true, "done" === fileValue.file.status) {
        var responseValue = fileValue.file.response;
        this.$message.destroy();
        responseValue.Code == 0 ? (this.$message.success("".concat(fileValue.file.name, " ") + this.$t("dataModel.importSuccess")), this.NodeIdList()) : -2 == responseValue.Code ? this.$message.error("".concat(fileValue.file.name, " ") + this.$t("dataModel.FormatError")) : this.$message.error("".concat(fileValue.file.name, " ") + this.$t("SystemUpgrade.UpgradeFileSaveError"));
      } else fileValue.file.status;
      this.messageShowLoad = false;
    },
    onClose: function () {
      this.RegisterVisible = false;
    },
    edit: function (recordData) {
      var componentInstanceSecondary = this;
      this.isEdit = true;
      this.RegisterVisible = true;
      this.editingKey = recordData.uuid;
      this.ShowRegisterLoading = true;
      setTimeout(function () {
        componentInstanceSecondary.RegisterForm.setFieldsValue({
          NodeIDName: recordData.name,
          RegisterAddr: recordData.registerAddress.toString(),
          RegisterFunction: recordData.FunctionCode.toString(),
          ByteOrder: recordData.ByteOrder,
          dataType: recordData.type,
          TempleteBandData: recordData.BandData,
          NodeIDDec: recordData.Description
        });
        componentInstanceSecondary.ShowRegisterLoading = false;
      }, 500);
      this.editVisible = true;
    },
    save: function () {
      var componentInstanceTertiary = this;
      this.RegisterForm.validateFields(function (fieldValueQuinary) {
        if (!fieldValueQuinary) {
          var uuidRecord = {
              uuid: componentInstanceTertiary.editingKey,
              muid: componentInstanceTertiary.$route.params.uid,
              data: {
                name: componentInstanceTertiary.RegisterForm.getFieldValue("NodeIDName"),
                registerAddress: parseInt(componentInstanceTertiary.RegisterForm.getFieldValue("RegisterAddr")),
                FunctionCode: parseInt(componentInstanceTertiary.RegisterForm.getFieldValue("RegisterFunction")),
                ByteOrder: componentInstanceTertiary.RegisterForm.getFieldValue("ByteOrder"),
                type: componentInstanceTertiary.RegisterForm.getFieldValue("dataType"),
                BandData: componentInstanceTertiary.RegisterForm.getFieldValue("TempleteBandData"),
                Description: componentInstanceTertiary.RegisterForm.getFieldValue("NodeIDDec")
              }
            },
            localValue = componentInstanceTertiary;
          resolveValueTertiary(uuidRecord).then(function (response) {
            if (response.data.code == 2002) {
              var computedValue = toConsumableArray(localValue.registerGroupDataSource),
                memberValue = computedValue.filter(function (entryItem) {
                  return localValue.editingKey === entryItem.uuid;
                })[0];
              memberValue && (memberValue.name = localValue.RegisterForm.getFieldValue("NodeIDName"), memberValue.registerAddress = localValue.RegisterForm.getFieldValue("RegisterAddr"), memberValue.FunctionCode = localValue.RegisterForm.getFieldValue("RegisterFunction"), memberValue.ByteOrder = localValue.RegisterForm.getFieldValue("ByteOrder"), memberValue.type = localValue.RegisterForm.getFieldValue("dataType"), memberValue.BandData = localValue.RegisterForm.getFieldValue("TempleteBandData"), memberValue.Description = localValue.RegisterForm.getFieldValue("NodeIDDec"), localValue.registerGroupDataSource = computedValue);
              localValue.$message.success(localValue.$t("dataModel.saveSuccess"));
              localValue.RegisterVisible = false;
            } else localValue.$message.error(localValue.$t("dataModel.saveFailed"));
          });
        }
      });
    },
    NodeIdList: function () {
      this.messageShowLoad = true;
      var muidRecord = {
        muid: this.$route.params.uid
      };
      this.RegisterVisible = false;
      var componentInstanceQuaternary = this;
      componentInstanceQuaternary.registerGroupDataSource = [];
      resolveValueQuaternary(muidRecord).then(function (responseSecondary) {
        componentInstanceQuaternary.messageShowLoad = false;
        responseSecondary.data.code == 0 && (componentInstanceQuaternary.registerGroupDataSource = responseSecondary.data.list);
      }).catch(function () {
        componentInstanceQuaternary.messageShowLoad = false;
        componentInstanceQuaternary.$message.error(componentInstanceQuaternary.$t("loginPage.serverError"), 3);
      });
    },
    AddNodeId: function () {
      var componentInstanceQuinary = this;
      this.RegisterForm.validateFields(function (fieldValueSenary) {
        if (!fieldValueSenary) {
          componentInstanceQuinary.messageShowLoad = true;
          var muidRecordSecondary = {
            muid: componentInstanceQuinary.$route.params.uid,
            name: componentInstanceQuinary.RegisterForm.getFieldValue("NodeIDName"),
            registerAddress: parseInt(componentInstanceQuinary.RegisterForm.getFieldValue("RegisterAddr")),
            FunctionCode: parseInt(componentInstanceQuinary.RegisterForm.getFieldValue("RegisterFunction")),
            ByteOrder: componentInstanceQuinary.RegisterForm.getFieldValue("ByteOrder"),
            type: componentInstanceQuinary.RegisterForm.getFieldValue("dataType"),
            BandData: componentInstanceQuinary.RegisterForm.getFieldValue("TempleteBandData"),
            Description: componentInstanceQuinary.RegisterForm.getFieldValue("NodeIDDec")
          };
          componentInstanceQuinary.RegisterVisible = false;
          var currentValueSecondary = componentInstanceQuinary;
          resolveValue(muidRecordSecondary).then(function (responseTertiary) {
            currentValueSecondary.messageShowLoad = false;
            responseTertiary.data.code == 2002 ? (currentValueSecondary.NodeIdList(), currentValueSecondary.$message.success(currentValueSecondary.$t("dataModel.saveSuccess"))) : responseTertiary.data.code == 2001 ? currentValueSecondary.$message.error(currentValueSecondary.$t("dataModel.IEC104Model.IsErrorExist")) : currentValueSecondary.$message.error(currentValueSecondary.$t("dataModel.saveFailed"));
          }).catch(function () {
            currentValueSecondary.messageShowLoad = false;
            currentValueSecondary.$message.error(currentValueSecondary.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    deleteRecord: function (fieldValueSeptenary, fieldValueOctonary) {
      var componentInstanceSenary = this;
      resolveValueSecondary({
        uuid: fieldValueSeptenary,
        muid: fieldValueOctonary
      }).then(function (responseQuaternary) {
        responseQuaternary.data.code == 200 ? (componentInstanceSenary.$message.success(componentInstanceSenary.$t("dataModel.deleteSuccess")), componentInstanceSenary.NodeIdList()) : componentInstanceSenary.$message.error(componentInstanceSenary.$t("dataModel.deleteFailed"));
      });
    },
    onBlackCLK: function () {
      this.$router.push("/DataPush/ModbusDataTemplete");
    }
  }
};</script>
<style>
/* 反编译自原项目编译样式 chunk-4b4cd997.css */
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
.editable-row-operations a {
  margin-right: 8px;
}
.ant-table-tbody > tr > td {
  padding: 1px 1px;
}
.ant-form-item {
  margin-bottom: 5px;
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
.DataType::-webkit-scrollbar {
  width: 4px;
  height: 4px;
}
.DataType::-webkit-scrollbar-thumb {
  border-radius: 10px;
  background-color: skyblue;
  background-image: -webkit-linear-gradient(
    45deg,
    rgba(255, 255, 255, 0.2) 25%,
    transparent 0,
    transparent 50%,
    rgba(255, 255, 255, 0.2) 0,
    rgba(255, 255, 255, 0.2) 75%,
    transparent 0,
    transparent
  );
}
.DataType::-webkit-scrollbar-track {
  -webkit-box-shadow: inset 0 0 5px rgba(0, 0, 0, 0.2);
  box-shadow: inset 0 0 5px rgba(0, 0, 0, 0.2);
  background: #ededed;
  border-radius: 10px;
}
</style>

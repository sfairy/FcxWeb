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

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import toConsumableArray from "@babel/runtime/helpers/esm/toConsumableArray";
import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/Request";
import * as excelExportUtils from "@/utils/modules/ExcelExportUtils";
import DeviceDataModelComponent from "@/components/device/DeviceDataModel.vue";
function resolveValue(this: any, fieldValueSecondary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return aResult.apply(this, arguments as any);
}
var aResult: any = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueQuinary(this: any, itemValue?: any) {
    return regeneratorRuntime.a().wrap(function(this: any, prevValue?: any) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return prevValue.abrupt("return", request.request(routes.MODBUSTCPDATAPUSHADD, request.httpMethods.POST, itemValue));
        case 1:
        case "end":
          return prevValue.stop();
      }
    }, resolveValueQuinary);
  }));
function resolveValueSecondary(this: any, currentValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return aResultSecondary.apply(this, arguments as any);
}
var aResultSecondary: any = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSenary(this: any, fieldValue?: any) {
    return regeneratorRuntime.a().wrap(function(this: any, iteratorState?: any) {
      for (;;) switch (iteratorState.prev = iteratorState.next) {
        case 0:
          return iteratorState.abrupt("return", request.request(routes.MODBUSTCPDATAPUSHDEL, request.httpMethods.POST, fieldValue));
        case 1:
        case "end":
          return iteratorState.stop();
      }
    }, resolveValueSenary);
  }));
function resolveValueTertiary(this: any, entryValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return aResultTertiary.apply(this, arguments as any);
}
var aResultTertiary: any = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSeptenary(this: any, dataValue?: any) {
    return regeneratorRuntime.a().wrap(function(this: any, iteratorStateSecondary?: any) {
      for (;;) switch (iteratorStateSecondary.prev = iteratorStateSecondary.next) {
        case 0:
          return iteratorStateSecondary.abrupt("return", request.request(routes.MODBUSTCPDATAPUSHEDIT, request.httpMethods.POST, dataValue));
        case 1:
        case "end":
          return iteratorStateSecondary.stop();
      }
    }, resolveValueSeptenary);
  }));
function resolveValueQuaternary(this: any, optionValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return aResultQuaternary.apply(this, arguments as any);
}
var aResultQuaternary: any = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueOctonary(this: any, inputValue?: any) {
    return regeneratorRuntime.a().wrap(function(this: any, iteratorStateTertiary?: any) {
      for (;;) switch (iteratorStateTertiary.prev = iteratorStateTertiary.next) {
        case 0:
          return iteratorStateTertiary.abrupt("return", request.request(routes.MODBUSTCPDATAPUSHLIST, request.httpMethods.POST, inputValue));
        case 1:
        case "end":
          return iteratorStateTertiary.stop();
      }
    }, resolveValueOctonary);
  }));
var itemList: any[] = [];
export default defineLooseComponent({
  name: "ModbusTcpPushData",
  data: function(this: any) {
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
          callback: function(this: any, resultValue?: any) {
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
          callback: function(this: any, selectedValue?: any) {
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
  created: function(this: any) {
    this.NodeIdList();
    this.registerGroupListTable = true;
  },
  activated: function(this: any) {},
  mounted: function(this: any) {},
  computed: {},
  authorize: {
    deleteRecord: "delete"
  },
  methods: {
    handleExport: function(this: any) {
      var componentInstance = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueNonary(this: any) {
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateQuaternary?: any) {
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
    changeDataType: function(this: any, cellValue?: any) {
      this.dataType = cellValue;
    },
    ShowDeviceDataModel: function(this: any) {
      this.$refs.deviceDataModel.showDataModal();
    },
    onSelectData: function(this: any, recordItem?: any) {
      var combinedText = recordItem.DeviceName + "->" + recordItem.name;
      this.RegisterForm.setFieldsValue({
        TempleteBandData: combinedText
      });
    },
    isSpec: function(this: any, rowValue?: any) {
      return /[~!@#$%^&*<>|'-]/gi.test(rowValue);
    },
    isValidateTxtNonSpec: function(this: any, payloadValue?: any, charAtValue?: any, fieldValueTertiary?: any) {
      if (null != charAtValue && "" !== charAtValue) {
        var charAtValueSecondary = charAtValue.charAt(0);
        this.isSpec(charAtValue) || -1 !== charAtValue.indexOf(" ") || !isNaN(parseFloat(charAtValueSecondary)) && isFinite(charAtValueSecondary) ? fieldValueTertiary(new Error(this.$t("status.noSpecialCharOrSpace"))) : fieldValueTertiary();
      } else fieldValueTertiary();
    },
    chargeDataRecordType: function(this: any, fieldValueQuaternary?: any) {
      this.DataRecordType = parseInt(fieldValueQuaternary);
    },
    beforeUpload: function(this: any) {
      this.$message.loading({
        content: this.$t("dataModel.opcuaModel.ImportNodeIDLoading"),
        loadingKey: "updatable",
        duration: 0
      });
    },
    localUpgradeCharge: function(this: any, fileValue?: any) {
      if (this.dataSource = [], this.messageShowLoad = true, "done" === fileValue.file.status) {
        var responseValue = fileValue.file.response;
        this.$message.destroy();
        responseValue.Code == 0 ? (this.$message.success("".concat(fileValue.file.name, " ") + this.$t("dataModel.importSuccess")), this.NodeIdList()) : -2 == responseValue.Code ? this.$message.error("".concat(fileValue.file.name, " ") + this.$t("dataModel.FormatError")) : this.$message.error("".concat(fileValue.file.name, " ") + this.$t("SystemUpgrade.UpgradeFileSaveError"));
      } else fileValue.file.status;
      this.messageShowLoad = false;
    },
    onClose: function(this: any) {
      this.RegisterVisible = false;
    },
    edit: function(this: any, recordData?: any) {
      var componentInstanceSecondary = this;
      this.isEdit = true;
      this.RegisterVisible = true;
      this.editingKey = recordData.uuid;
      this.ShowRegisterLoading = true;
      setTimeout(function(this: any) {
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
    save: function(this: any) {
      var componentInstanceTertiary = this;
      this.RegisterForm.validateFields(function(this: any, fieldValueQuinary?: any) {
        if (!fieldValueQuinary) {
          var uuidRecord: Record<string, any> = {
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
          resolveValueTertiary(uuidRecord).then(function(this: any, response?: any) {
            if (response.data.code == 2002) {
              var computedValue = toConsumableArray(localValue.registerGroupDataSource),
                memberValue = computedValue.filter(function(this: any, entryItem?: any) {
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
    NodeIdList: function(this: any) {
      this.messageShowLoad = true;
      var muidRecord: Record<string, any> = {
        muid: this.$route.params.uid
      };
      this.RegisterVisible = false;
      var componentInstanceQuaternary = this;
      componentInstanceQuaternary.registerGroupDataSource = [];
      resolveValueQuaternary(muidRecord).then(function(this: any, responseSecondary?: any) {
        componentInstanceQuaternary.messageShowLoad = false;
        responseSecondary.data.code == 0 && (componentInstanceQuaternary.registerGroupDataSource = responseSecondary.data.list);
      }).catch(function(this: any) {
        componentInstanceQuaternary.messageShowLoad = false;
        componentInstanceQuaternary.$message.error(componentInstanceQuaternary.$t("loginPage.serverError"), 3);
      });
    },
    AddNodeId: function(this: any) {
      var componentInstanceQuinary = this;
      this.RegisterForm.validateFields(function(this: any, fieldValueSenary?: any) {
        if (!fieldValueSenary) {
          componentInstanceQuinary.messageShowLoad = true;
          var muidRecordSecondary: Record<string, any> = {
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
          resolveValue(muidRecordSecondary).then(function(this: any, responseTertiary?: any) {
            currentValueSecondary.messageShowLoad = false;
            responseTertiary.data.code == 2002 ? (currentValueSecondary.NodeIdList(), currentValueSecondary.$message.success(currentValueSecondary.$t("dataModel.saveSuccess"))) : responseTertiary.data.code == 2001 ? currentValueSecondary.$message.error(currentValueSecondary.$t("dataModel.IEC104Model.IsErrorExist")) : currentValueSecondary.$message.error(currentValueSecondary.$t("dataModel.saveFailed"));
          }).catch(function(this: any) {
            currentValueSecondary.messageShowLoad = false;
            currentValueSecondary.$message.error(currentValueSecondary.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    deleteRecord: function(this: any, fieldValueSeptenary?: any, fieldValueOctonary?: any) {
      var componentInstanceSenary = this;
      resolveValueSecondary({
        uuid: fieldValueSeptenary,
        muid: fieldValueOctonary
      }).then(function(this: any, responseQuaternary?: any) {
        responseQuaternary.data.code == 200 ? (componentInstanceSenary.$message.success(componentInstanceSenary.$t("dataModel.deleteSuccess")), componentInstanceSenary.NodeIdList()) : componentInstanceSenary.$message.error(componentInstanceSenary.$t("dataModel.deleteFailed"));
      });
    },
    onBlackCLK: function(this: any) {
      this.$router.push("/DataPush/ModbusDataTemplete");
    }
  }
});
</script>
<style src="@/styles/views/device/ModbusTemplateData.css"></style>

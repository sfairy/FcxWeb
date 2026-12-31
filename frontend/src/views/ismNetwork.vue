<template>
<div>
  <a-card>
    <a-spin :spinning="messageShowLoad">
      <a-tabs default-active-key="1" @change="callback">
        <a-tab-pane key="1">
          <span style="font-size: 20px" slot="tab">
            {{ $t('ISMNode.General') }}</span>
            <template v-if="1==tabKey">
              <a-form style="margin: 0" :form="GeneralFrom" layout="vertical">
                <a-form-item :label-col="{span:4}" :wrapper-col="wrapperCol" :label="$t('ISMNode.NodeName')">
                  <a-input autocomplete="autocomplete" v-decorator="['ISMNodeName',{rules:[{required:true,message:$t('ISMNode.NodeName'),whitespace:true}]}]">
                  </a-input>
                </a-form-item>
                <a-form-item :label-col="{span:4}" :wrapper-col="wrapperCol" :label="$t('ISMNode.NodePort')">
                  <a-input autocomplete="autocomplete" v-decorator="['ISMNodePort',{rules:[{required:true,message:$t('ISMNode.NodePort'),whitespace:true}]}]">
                  </a-input>
                </a-form-item>
                <a-divider orientation="left">
                  {{ $t('ISMNode.NodeInConfig') }}</a-divider>
                  <a-form-item :label-col="{span:4}" :wrapper-col="wrapperCol" :label="$t('ISMNode.pingHeart')">
                    <a-input autocomplete="autocomplete" v-decorator="['pingHeart',{rules:[{required:true,message:$t('ISMNode.pingHeart'),whitespace:true}]}]">
                    </a-input>
                  </a-form-item>
                  <a-form-item :label-col="{span:4}" :wrapper-col="wrapperCol" :label="$t('ISMNode.pingOutTime')">
                    <a-input autocomplete="autocomplete" v-decorator="['pingOutTime',{rules:[{required:true,message:$t('ISMNode.pingOutTime'),whitespace:true}]}]">
                    </a-input>
                  </a-form-item>
                  <a-form-item :label-col="{span:4}" :wrapper-col="wrapperCol" :label="$t('ISMNode.pingOutTimeCount')">
                    <a-input autocomplete="autocomplete" v-decorator="['pingOutTimeCount',{rules:[{required:true,message:$t('ISMNode.pingOutTimeCount'),whitespace:true}]}]">
                    </a-input>
                  </a-form-item>
                  <a-form-item style="margin-left: 100px" :label-col="{span:3}" :wrapper-col="{span:7}">
                    <a-button type="primary" v-auth:role="'edit'" @click="SetNodeConfig">
                      {{ $t('AlarmTips.Save') }}</a-button>
                    </a-form-item>
                  </a-form>
                </template>
              </a-tab-pane>
              <a-tab-pane force-render="" key="2">
                <span style="font-size: 20px" slot="tab">
                  {{ $t('ISMNode.OutConnect') }}</span>
                  <template v-if="2==tabKey">
                    <div style="padding: 5px">
                      <a-space class="operator">
                        <a-button type="primary" icon="plus" v-auth:role="'add'" @click="(event) => { ModelVisible=true; }">
                          {{ $t('dataModel.newModel') }}</a-button>
                          <a-button type="default" icon="sync" :loading="messageShowLoad" @click="GetConnectOut">
                            {{ $t('dataModel.refModel') }}</a-button>
                          </a-space>
                          <a-spin style="padding: 1px" :spinning="messageShowLoad" tip="Loading...">
                            <a-table :pagination="pagination" :columns="columns" :data-source="dataSource" rowKey="OutConnectName">
                              <template v-for="(item, index) in columns">
                                <template :slot="item.slotName">
                                  <span :key="index">
                                    {{ $t(item.slotName) }}</span>
                                  </template>
                                </template>
                                <template #ConnectStatus="slotScope, slotData">
                                  <div>
                                    <template v-if="2==slotData.IsEnable">
                                      <span style="margin-left: 2px">
                                        {{ $t('NetWork.NodeWork.Disable') }}</span>
                                      </template>
                                      <template v-else>
                                        <span style="margin-left: 2px">
                                          <template v-if="2==slotScope">
                                            {{ $t('NetWork.NodeWork.ConnFailed') }}</template>
                                            <template v-else>
                                              <template v-if="3==slotScope">
                                                {{ $t('NetWork.NodeWork.ConnSuccess') }}</template>
                                                <template v-else>
                                                  {{ $t('NetWork.NodeWork.ConnIng') }}</template>
                                                </template>
                                              </span>
                                            </template>
                                          </div>
                                        </template>
                                        <template #action="slotScope, slotData">
                                          <div>
                                            <a style="cursor: pointer; color: #13C2C2" type="link" v-auth:role="'edit'" @click="gotoEditConnect(slotData)">
                                              <a-icon type="edit">
                                              </a-icon>
                                              <span style="margin-left: 2px">
                                                {{ $t('dataModel.modelDetail') }}</span>
                                              </a>
                                              |
                                              <template v-if="1==slotData.IsEnable">
                                                <a style="cursor: pointer; color: #0af4d1" type="link" v-auth:role="'edit'" @click="OptConnectOut(2,slotData)">
                                                  <a-icon type="stop">
                                                  </a-icon>
                                                  <span style="margin-left: 2px">
                                                    {{ $t('monitor.NotUse') }}</span>
                                                  </a>
                                                </template>
                                                <template v-else>
                                                  <a style="cursor: pointer; color: #f10742" type="link" v-auth:role="'edit'" @click="OptConnectOut(1,slotData)">
                                                    <a-icon type="play-circle">
                                                    </a-icon>
                                                    <span style="margin-left: 2px">
                                                      {{ $t('monitor.HadUse') }}</span>
                                                    </a>
                                                  </template>
                                                  |
                                                  <a-popconfirm :title="$t('dataModel.deleteConfirm')" v-auth:role="'delete'" @confirm="DelConnectOut(slotData)">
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
                                        </template>
                                      </a-tab-pane>
                                      <a-tab-pane key="3">
                                        <span style="font-size: 20px" slot="tab">
                                          {{ $t('ISMNode.inConnect') }}</span>
                                          <template v-if="3==tabKey">
                                            <div style="padding: 5px">
                                              <a-space class="operator">
                                                <a-button type="default" icon="sync" :loading="messageShowLoad" @click="GetConnectIn">
                                                  {{ $t('dataModel.refModel') }}</a-button>
                                                </a-space>
                                                <a-spin style="padding: 1px" :spinning="messageShowLoad" tip="Loading...">
                                                  <a-table :pagination="pagination" :columns="Incolumns" :data-source="ConnectIn" rowKey="OutConnectName">
                                                    <template v-for="(item, index) in Incolumns">
                                                      <template :slot="item.slotName">
                                                        <span :key="index">
                                                          {{ $t(item.slotName) }}</span>
                                                        </template>
                                                      </template>
                                                      <template #ConnectStatus="slotScope, slotData">
                                                        <div>
                                                          <template v-if="2==slotData.IsEnable">
                                                            <span style="margin-left: 2px">
                                                              {{ $t('NetWork.NodeWork.Disable') }}</span>
                                                            </template>
                                                            <template v-else>
                                                              <span style="margin-left: 2px">
                                                                <template v-if="2==slotScope">
                                                                  {{ $t('NetWork.NodeWork.ConnFailed') }}</template>
                                                                  <template v-else>
                                                                    <template v-if="3==slotScope">
                                                                      {{ $t('NetWork.NodeWork.ConnSuccess') }}</template>
                                                                      <template v-else>
                                                                        {{ $t('NetWork.NodeWork.ConnIng') }}</template>
                                                                      </template>
                                                                    </span>
                                                                  </template>
                                                                </div>
                                                              </template>
                                                              <template #action="slotScope, slotData">
                                                                <div>
                                                                  <a style="cursor: pointer; color: #13C2C2" type="link" v-auth:role="'edit'" @click="gotoEditConnect(slotData)">
                                                                    <a-icon type="edit">
                                                                    </a-icon>
                                                                    <span style="margin-left: 2px">
                                                                      {{ $t('dataModel.modelDetail') }}</span>
                                                                    </a>
                                                                    |
                                                                    <template v-if="1==slotData.IsEnable">
                                                                      <a style="cursor: pointer; color: #0af4d1" type="link" v-auth:role="'edit'" @click="OptConnectOut(2,slotData)">
                                                                        <a-icon type="stop">
                                                                        </a-icon>
                                                                        <span style="margin-left: 2px">
                                                                          {{ $t('monitor.NotUse') }}</span>
                                                                        </a>
                                                                      </template>
                                                                      <template v-else>
                                                                        <a style="cursor: pointer; color: #f10742" type="link" v-auth:role="'edit'" @click="OptConnectOut(1,slotData)">
                                                                          <a-icon type="play-circle">
                                                                          </a-icon>
                                                                          <span style="margin-left: 2px">
                                                                            {{ $t('monitor.HadUse') }}</span>
                                                                          </a>
                                                                        </template>
                                                                        |
                                                                        <a-popconfirm :title="$t('dataModel.deleteConfirm')" v-auth:role="'delete'" @confirm="DelConnectOut(slotData)">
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
                                                              </template>
                                                            </a-tab-pane>
                                                          </a-tabs>
                                                        </a-spin>
                                                      </a-card>
                                                      <a-modal :title="$t('ISMNode.OutConnect')" v-model="ModelVisible" @ok="AddConnectOut">
                                                        <a-form :form="form" :label-col="{span:7}" :wrapper-col="{span:15}">
                                                          <a-form-item :label="$t('ISMNode.OutConnectName')">
                                                            <a-input autocomplete="autocomplete" v-decorator="['OutConnectName',{rules:[{required:true,message:$t('ISMNode.OutConnectName'),whitespace:true}]}]">
                                                            </a-input>
                                                          </a-form-item>
                                                          <a-form-item :label="$t('ISMNode.IpAddress')">
                                                            <a-input autocomplete="autocomplete" v-decorator="['IpAddress',{rules:[{required:true,message:$t('ISMNode.IpAddress'),whitespace:true}]}]">
                                                            </a-input>
                                                          </a-form-item>
                                                          <a-form-item :label="$t('ISMNode.ConnectPort')">
                                                            <a-input autocomplete="autocomplete" v-decorator="['ConnectPort',{initialValue:'8066',rules:[{required:true,message:$t('ISMNode.ConnectPort'),whitespace:true}]}]">
                                                            </a-input>
                                                          </a-form-item>
                                                          <a-form-item :label="$t('ISMNode.pingHeart')">
                                                            <a-input autocomplete="autocomplete" v-decorator="['pingHeart',{initialValue:'1000',rules:[{required:true,message:$t('ISMNode.pingHeart'),whitespace:true}]}]">
                                                            </a-input>
                                                          </a-form-item>
                                                          <a-form-item :label="$t('ISMNode.pingOutTime')">
                                                            <a-input autocomplete="autocomplete" v-decorator="['pingOutTime',{initialValue:'3000',rules:[{required:true,message:$t('ISMNode.pingOutTime'),whitespace:true}]}]">
                                                            </a-input>
                                                          </a-form-item>
                                                          <a-form-item :label="$t('ISMNode.pingOutTimeCount')">
                                                            <a-input autocomplete="autocomplete" v-decorator="['pingOutTimeCount',{initialValue:'3',rules:[{required:true,message:$t('ISMNode.pingOutTimeCount'),whitespace:true}]}]">
                                                            </a-input>
                                                          </a-form-item>
                                                        </a-form>
                                                      </a-modal>
                                                      <a-modal :title="$t('ISMNode.OutConnect')" v-model="ModelEditVisible" @ok="EditConnectOut">
                                                        <a-form :form="editform" :label-col="{span:7}" :wrapper-col="{span:15}">
                                                          <a-form-item :label="$t('ISMNode.OutConnectName')">
                                                            <a-input autocomplete="autocomplete" v-decorator="['OutConnectName',{rules:[{required:true,message:$t('ISMNode.OutConnectName'),whitespace:true}]}]">
                                                            </a-input>
                                                          </a-form-item>
                                                          <a-form-item :label="$t('ISMNode.IpAddress')">
                                                            <a-input autocomplete="autocomplete" v-decorator="['IpAddress',{rules:[{required:true,message:$t('ISMNode.IpAddress'),whitespace:true}]}]">
                                                            </a-input>
                                                          </a-form-item>
                                                          <a-form-item :label="$t('ISMNode.ConnectPort')">
                                                            <a-input autocomplete="autocomplete" v-decorator="['ConnectPort',{initialValue:'8066',rules:[{required:true,message:$t('ISMNode.ConnectPort'),whitespace:true}]}]">
                                                            </a-input>
                                                          </a-form-item>
                                                          <a-form-item :label="$t('ISMNode.pingHeart')">
                                                            <a-input autocomplete="autocomplete" v-decorator="['pingHeart',{initialValue:'1000',rules:[{required:true,message:$t('ISMNode.pingHeart'),whitespace:true}]}]">
                                                            </a-input>
                                                          </a-form-item>
                                                          <a-form-item :label="$t('ISMNode.pingOutTime')">
                                                            <a-input autocomplete="autocomplete" v-decorator="['pingOutTime',{initialValue:'3000',rules:[{required:true,message:$t('ISMNode.pingOutTime'),whitespace:true}]}]">
                                                            </a-input>
                                                          </a-form-item>
                                                          <a-form-item :label="$t('ISMNode.pingOutTimeCount')">
                                                            <a-input autocomplete="autocomplete" v-decorator="['pingOutTimeCount',{initialValue:'3',rules:[{required:true,message:$t('ISMNode.pingOutTimeCount'),whitespace:true}]}]">
                                                            </a-input>
                                                          </a-form-item>
                                                        </a-form>
                                                      </a-modal>
                                                    </div>
</template>

<script>import * as regeneratorRuntime from "@/utils/runtime/regeneratorRuntime.js";
import * as asyncToGenerator from "@/utils/runtime/asyncToGenerator.js";
import * as routes from "@/constants/routes.js";
import * as request2 from "@/api/services/request.js";
import moment from "moment";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
const computedValue = moment;
function resolveValue(value) {
  return aResult.apply(this, arguments);
}
function aResult() {
  return (aResult = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue9(itemValue) {
    return regeneratorRuntime.a().wrap(function (prevValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return prevValue.abrupt("return", request2.request(routes.GETNODECONFIG, request2.httpMethods.POST, itemValue));
        case 1:
        case "end":
          return prevValue.stop();
      }
    }, resolveValue9);
  }))).apply(this, arguments);
}
function resolveValue2(currentValue) {
  return aResult2.apply(this, arguments);
}
function aResult2() {
  return (aResult2 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue10(fieldValue) {
    return regeneratorRuntime.a().wrap(function (prevValue2) {
      for (;;) switch (prevValue2.prev = prevValue2.next) {
        case 0:
          return prevValue2.abrupt("return", request2.request(routes.SETNODECONFIG, request2.httpMethods.POST, fieldValue));
        case 1:
        case "end":
          return prevValue2.stop();
      }
    }, resolveValue10);
  }))).apply(this, arguments);
}
function resolveValue3(entryValue) {
  return aResult3.apply(this, arguments);
}
function aResult3() {
  return (aResult3 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue11(optionValue) {
    return regeneratorRuntime.a().wrap(function (prevValue3) {
      for (;;) switch (prevValue3.prev = prevValue3.next) {
        case 0:
          return prevValue3.abrupt("return", request2.request(routes.ADDOUTCONNECT, request2.httpMethods.POST, optionValue));
        case 1:
        case "end":
          return prevValue3.stop();
      }
    }, resolveValue11);
  }))).apply(this, arguments);
}
function resolveValue4(inputValue) {
  return aResult4.apply(this, arguments);
}
function aResult4() {
  return (aResult4 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue12(resultValue) {
    return regeneratorRuntime.a().wrap(function (prevValue4) {
      for (;;) switch (prevValue4.prev = prevValue4.next) {
        case 0:
          return prevValue4.abrupt("return", request2.request(routes.EDITOUTCONNECT, request2.httpMethods.POST, resultValue));
        case 1:
        case "end":
          return prevValue4.stop();
      }
    }, resolveValue12);
  }))).apply(this, arguments);
}
function resolveValue5(selectedValue) {
  return aResult5.apply(this, arguments);
}
function aResult5() {
  return (aResult5 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue13(cellValue) {
    return regeneratorRuntime.a().wrap(function (prevValue5) {
      for (;;) switch (prevValue5.prev = prevValue5.next) {
        case 0:
          return prevValue5.abrupt("return", request2.request(routes.DELOUTCONNECT, request2.httpMethods.POST, cellValue));
        case 1:
        case "end":
          return prevValue5.stop();
      }
    }, resolveValue13);
  }))).apply(this, arguments);
}
function resolveValue6(rowValue) {
  return aResult6.apply(this, arguments);
}
function aResult6() {
  return (aResult6 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue14(payloadValue) {
    return regeneratorRuntime.a().wrap(function (prevValue6) {
      for (;;) switch (prevValue6.prev = prevValue6.next) {
        case 0:
          return prevValue6.abrupt("return", request2.request(routes.OPTOUTCONNECT, request2.httpMethods.POST, payloadValue));
        case 1:
        case "end":
          return prevValue6.stop();
      }
    }, resolveValue14);
  }))).apply(this, arguments);
}
function resolveValue7(valueA) {
  return aResult7.apply(this, arguments);
}
function aResult7() {
  return (aResult7 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue15(valueB) {
    return regeneratorRuntime.a().wrap(function (prevValue7) {
      for (;;) switch (prevValue7.prev = prevValue7.next) {
        case 0:
          return prevValue7.abrupt("return", request2.request(routes.GETOUTCONNECT, request2.httpMethods.POST, valueB));
        case 1:
        case "end":
          return prevValue7.stop();
      }
    }, resolveValue15);
  }))).apply(this, arguments);
}
function resolveValue8(valueC) {
  return aResult8.apply(this, arguments);
}
function aResult8() {
  return (aResult8 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue16(valueD) {
    return regeneratorRuntime.a().wrap(function (prevValue8) {
      for (;;) switch (prevValue8.prev = prevValue8.next) {
        case 0:
          return prevValue8.abrupt("return", request2.request(routes.GETINCONNECT, request2.httpMethods.POST, valueD));
        case 1:
        case "end":
          return prevValue8.stop();
      }
    }, resolveValue16);
  }))).apply(this, arguments);
}
export default {
  name: "ISMNode",
  data: function () {
    return {
      labelCol: {
        span: 2
      },
      tabKey: "1",
      ModelVisible: false,
      pagination: {
        pageSize: 15,
        showSizeChanger: true
      },
      ConnectIn: [],
      dataSource: [],
      EditUUid: "",
      ModelEditVisible: false,
      columns: [{
        width: "15%",
        slotName: "ISMNode.OutConnectName",
        scopedSlots: {
          customRender: "OutConnectName",
          title: "ISMNode.OutConnectName"
        },
        dataIndex: "OutConnectName"
      }, {
        width: "10%",
        slotName: "ISMNode.IpAddress",
        scopedSlots: {
          customRender: "IpAddress",
          title: "ISMNode.IpAddress"
        },
        dataIndex: "IpAddress"
      }, {
        slotName: "ISMNode.ConnectPort",
        width: "10%",
        scopedSlots: {
          customRender: "ConnectPort",
          title: "ISMNode.ConnectPort"
        },
        dataIndex: "ConnectPort"
      }, {
        slotName: "ISMNode.ConnectStatus",
        width: "10%",
        scopedSlots: {
          customRender: "ConnectStatus",
          title: "ISMNode.ConnectStatus"
        },
        dataIndex: "ConnectStatus"
      }, {
        slotName: "ISMNode.CreateTime",
        width: "15%",
        scopedSlots: {
          customRender: "UpdatedAt",
          title: "ISMNode.CreateTime"
        },
        dataIndex: "UpdatedAt"
      }, {
        slotName: "dataModel.modelTableOpt",
        width: "15%",
        scopedSlots: {
          customRender: "action",
          title: "dataModel.modelTableOpt"
        }
      }],
      Incolumns: [{
        width: "15%",
        slotName: "ISMNode.OutConnectName",
        scopedSlots: {
          customRender: "OutConnectName",
          title: "ISMNode.OutConnectName"
        },
        dataIndex: "NodeName"
      }, {
        width: "10%",
        slotName: "ISMNode.IpAddress",
        scopedSlots: {
          customRender: "IpAddress",
          title: "ISMNode.IpAddress"
        },
        dataIndex: "NodeIpAddress"
      }],
      messageShowLoad: false,
      wrapperCol: {
        span: 7
      },
      editform: this.$form.createForm(this),
      GeneralFrom: this.$form.createForm(this),
      form: this.$form.createForm(this)
    };
  },
  components: {},
  authorize: {
    SetNodeConfig: "edit",
    AddConnectOut: "add",
    EditConnectOut: "edit",
    gotoEditConnect: "edit",
    OptConnectOut: "edit",
    DelConnectOut: "delete"
  },
  created: function () {
    this.tabKey == 1 ? this.GetNodeConfig() : this.tabKey == 2 && this.GetConnectOut();
  },
  methods: {
    GetNodeConfig: function () {
      var componentInstance = this;
      this.messageShowLoad = true;
      componentInstance.$message.destroy();
      resolveValue().then(function (response) {
        if (response.data.code == 0) {
          var dataValue = response.data.data;
          componentInstance.GeneralFrom.setFieldsValue({
            ISMNodeName: dataValue.NodeName,
            ISMNodePort: dataValue.NodePort.toString(),
            pingHeart: dataValue.NodePing.toString(),
            pingOutTime: dataValue.PingOutTime.toString(),
            pingOutTimeCount: dataValue.PingOutTimeCount.toString()
          });
        } else componentInstance.$message.success(componentInstance.$t("ISMNode.Success"), 3);
        componentInstance.messageShowLoad = false;
      }).catch(function (valueE) {
        componentInstance.messageShowLoad = false;
        componentInstance.$message.error(componentInstance.$t("ISMNode.Failed"), 3);
      });
    },
    SetNodeConfig: function () {
      var componentInstance2 = this,
        componentInstance3 = this;
      this.GeneralFrom.validateFields(function (valueF) {
        if (!valueF) {
          var nodeNameRecord = {
            NodeName: componentInstance2.GeneralFrom.getFieldValue("ISMNodeName"),
            NodePort: parseInt(componentInstance2.GeneralFrom.getFieldValue("ISMNodePort")),
            NodePing: parseInt(componentInstance2.GeneralFrom.getFieldValue("pingHeart")),
            PingOutTime: parseInt(componentInstance2.GeneralFrom.getFieldValue("pingOutTime")),
            PingOutTimeCount: parseInt(componentInstance2.GeneralFrom.getFieldValue("pingOutTimeCount"))
          };
          componentInstance2.messageShowLoad = true;
          componentInstance3.$message.destroy();
          resolveValue2(nodeNameRecord).then(function (response2) {
            response2.data.code == 0 ? componentInstance3.$message.success(componentInstance3.$t("ISMNode.Success"), 3) : componentInstance3.$message.error(componentInstance3.$t("ISMNode.Failed"), 3);
            componentInstance3.messageShowLoad = false;
          }).catch(function (valueG) {
            componentInstance3.messageShowLoad = false;
            componentInstance3.$message.error(componentInstance3.$t("ISMNode.Failed"), 3);
          });
        }
      });
    },
    GetConnectOut: function () {
      var componentInstance4 = this;
      componentInstance4.dataSource = [];
      resolveValue7().then(function (response3) {
        if (response3.data.code == 0) {
          for (var numericValue = 0; numericValue < response3.data.list.length; numericValue++) {
            response3.data.list[numericValue].CreatedAt = computedValue.a(response3.data.list[numericValue].CreatedAt).format("YYYY-MM-DD HH:mm:ss");
            response3.data.list[numericValue].UpdatedAt = computedValue.a(response3.data.list[numericValue].UpdatedAt).format("YYYY-MM-DD HH:mm:ss");
          }
          componentInstance4.dataSource = response3.data.list;
        }
        componentInstance4.messageShowLoad = false;
      }).catch(function (valueH) {
        componentInstance4.messageShowLoad = false;
        componentInstance4.$message.error(componentInstance4.$t("loginPage.serverError"), 3);
      });
    },
    gotoEditConnect: function (record) {
      this.ModelEditVisible = true;
      var componentInstance5 = this;
      this.EditUUid = record.uuid;
      setTimeout(function () {
        componentInstance5.editform.setFieldsValue({
          OutConnectName: record.OutConnectName,
          IpAddress: record.IpAddress,
          ConnectPort: record.ConnectPort.toString(),
          pingOutTime: record.PingOutTime.toString(),
          pingHeart: record.pingHeart.toString(),
          pingOutTimeCount: record.PingOutTimeCount.toString()
        });
      }, 500);
    },
    DelConnectOut: function (recordData) {
      var componentInstance6 = this;
      resolveValue5({
        Uuid: recordData.uuid
      }).then(function (response4) {
        response4.data.code == 0 && componentInstance6.GetConnectOut();
        componentInstance6.messageShowLoad = false;
      }).catch(function (valueJ) {
        componentInstance6.messageShowLoad = false;
        componentInstance6.$message.error(componentInstance6.$t("loginPage.serverError"), 3);
      });
    },
    EditConnectOut: function () {
      var componentInstance7 = this,
        componentInstance8 = this;
      this.editform.validateFields(function (valueK) {
        if (!valueK) {
          var outConnectNameRecord = {
              OutConnectName: componentInstance7.editform.getFieldValue("OutConnectName").toString(),
              IpAddress: componentInstance7.editform.getFieldValue("IpAddress").toString(),
              ConnectPort: parseInt(componentInstance7.editform.getFieldValue("ConnectPort")),
              PingOutTime: parseInt(componentInstance7.editform.getFieldValue("pingOutTime")),
              pingHeart: parseInt(componentInstance7.editform.getFieldValue("pingHeart")),
              PingOutTimeCount: parseInt(componentInstance7.editform.getFieldValue("pingOutTimeCount"))
            },
            uuidRecord = {
              Uuid: componentInstance7.EditUUid,
              editData: outConnectNameRecord
            };
          componentInstance7.messageShowLoad = true;
          resolveValue4(uuidRecord).then(function (response5) {
            response5.data.code == 2002 ? (componentInstance8.ModelVisible = false, componentInstance8.GetConnectOut(), componentInstance8.ModelEditVisible = false) : componentInstance8.$message.error(componentInstance8.$t("ISMNode.Failed"), 3);
            componentInstance8.messageShowLoad = false;
          }).catch(function (valueL) {
            componentInstance8.messageShowLoad = false;
            componentInstance8.$message.error(componentInstance8.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    AddConnectOut: function () {
      var componentInstance9 = this,
        componentInstance10 = this;
      this.form.validateFields(function (valueM) {
        if (!valueM) {
          var outConnectNameRecord2 = {
            OutConnectName: componentInstance9.form.getFieldValue("OutConnectName").toString(),
            IpAddress: componentInstance9.form.getFieldValue("IpAddress").toString(),
            ConnectPort: parseInt(componentInstance9.form.getFieldValue("ConnectPort")),
            PingOutTime: parseInt(componentInstance9.form.getFieldValue("pingOutTime")),
            pingHeart: parseInt(componentInstance9.form.getFieldValue("pingHeart")),
            PingOutTimeCount: parseInt(componentInstance9.form.getFieldValue("pingOutTimeCount"))
          };
          componentInstance9.messageShowLoad = true;
          resolveValue3(outConnectNameRecord2).then(function (response6) {
            response6.data.code == 2002 ? (componentInstance10.ModelVisible = false, componentInstance10.GetConnectOut()) : componentInstance10.$message.error(componentInstance10.$t("ISMNode.Failed"), 3);
            componentInstance10.messageShowLoad = false;
          }).catch(function (valueN) {
            componentInstance10.messageShowLoad = false;
            componentInstance10.$message.error(componentInstance10.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    OptConnectOut: function (valueP, recordItem) {
      var componentInstance11 = this,
        uuidRecord2 = {
          Uuid: recordItem.uuid,
          Status: valueP,
          Name: recordItem.OutConnectName
        };
      this.messageShowLoad = true;
      resolveValue6(uuidRecord2).then(function (response7) {
        response7.data.code == 2002 ? (componentInstance11.ModelVisible = false, componentInstance11.GetConnectOut(), componentInstance11.ModelEditVisible = false) : componentInstance11.$message.error(componentInstance11.$t("ISMNode.Failed"), 3);
        componentInstance11.messageShowLoad = false;
      }).catch(function (valueQ) {
        componentInstance11.messageShowLoad = false;
        componentInstance11.$message.error(componentInstance11.$t("loginPage.serverError"), 3);
      });
    },
    callback: function (valueR) {
      this.tabKey = valueR;
      valueR == 1 ? this.GetNodeConfig() : valueR == 2 ? this.GetConnectOut() : valueR == 3 && this.GetConnectIn();
    },
    GetConnectIn: function () {
      var componentInstance12 = this;
      this.messageShowLoad = true;
      componentInstance12.$message.destroy();
      this.ConnectIn = [];
      resolveValue8().then(function (response8) {
        response8.data.code == 0 ? componentInstance12.ConnectIn = response8.data.list : componentInstance12.$message.success(componentInstance12.$t("ISMNode.Success"), 3);
        componentInstance12.messageShowLoad = false;
      }).catch(function (valueS) {
        componentInstance12.messageShowLoad = false;
        componentInstance12.$message.error(componentInstance12.$t("ISMNode.Failed"), 3);
      });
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
/* 反编译自原项目编译样式 chunk-20d25c45.css */
.ant-form-item {
  margin-bottom: 2px;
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
.ant-form-item {
  margin-bottom: 5px;
}
</style>

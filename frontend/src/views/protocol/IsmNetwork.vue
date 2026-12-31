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

<script>import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/Request";
import moment from "moment";
import * as componentNormalizer from "@/utils/modules/ComponentNormalizer";
const computedValue = moment;
function resolveValue(fieldValueSecondary) {
  return aResult.apply(this, arguments);
}
function aResult() {
  return (aResult = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueNonary(itemValue) {
    return regeneratorRuntime.a().wrap(function (prevValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return prevValue.abrupt("return", request.request(routes.GETNODECONFIG, request.httpMethods.POST, itemValue));
        case 1:
        case "end":
          return prevValue.stop();
      }
    }, resolveValueNonary);
  }))).apply(this, arguments);
}
function resolveValueSecondary(currentValue) {
  return aResultSecondary.apply(this, arguments);
}
function aResultSecondary() {
  return (aResultSecondary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueDenary(fieldValue) {
    return regeneratorRuntime.a().wrap(function (iteratorState) {
      for (;;) switch (iteratorState.prev = iteratorState.next) {
        case 0:
          return iteratorState.abrupt("return", request.request(routes.SETNODECONFIG, request.httpMethods.POST, fieldValue));
        case 1:
        case "end":
          return iteratorState.stop();
      }
    }, resolveValueDenary);
  }))).apply(this, arguments);
}
function resolveValueTertiary(entryValue) {
  return aResultTertiary.apply(this, arguments);
}
function aResultTertiary() {
  return (aResultTertiary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueAuxiliary(optionValue) {
    return regeneratorRuntime.a().wrap(function (iteratorStateSecondary) {
      for (;;) switch (iteratorStateSecondary.prev = iteratorStateSecondary.next) {
        case 0:
          return iteratorStateSecondary.abrupt("return", request.request(routes.ADDOUTCONNECT, request.httpMethods.POST, optionValue));
        case 1:
        case "end":
          return iteratorStateSecondary.stop();
      }
    }, resolveValueAuxiliary);
  }))).apply(this, arguments);
}
function resolveValueQuaternary(inputValue) {
  return aResultQuaternary.apply(this, arguments);
}
function aResultQuaternary() {
  return (aResultQuaternary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueAlternate(resultValue) {
    return regeneratorRuntime.a().wrap(function (iteratorStateTertiary) {
      for (;;) switch (iteratorStateTertiary.prev = iteratorStateTertiary.next) {
        case 0:
          return iteratorStateTertiary.abrupt("return", request.request(routes.EDITOUTCONNECT, request.httpMethods.POST, resultValue));
        case 1:
        case "end":
          return iteratorStateTertiary.stop();
      }
    }, resolveValueAlternate);
  }))).apply(this, arguments);
}
function resolveValueQuinary(selectedValue) {
  return aResultQuinary.apply(this, arguments);
}
function aResultQuinary() {
  return (aResultQuinary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueBackup(cellValue) {
    return regeneratorRuntime.a().wrap(function (iteratorStateQuaternary) {
      for (;;) switch (iteratorStateQuaternary.prev = iteratorStateQuaternary.next) {
        case 0:
          return iteratorStateQuaternary.abrupt("return", request.request(routes.DELOUTCONNECT, request.httpMethods.POST, cellValue));
        case 1:
        case "end":
          return iteratorStateQuaternary.stop();
      }
    }, resolveValueBackup);
  }))).apply(this, arguments);
}
function resolveValueSenary(rowValue) {
  return aResultSenary.apply(this, arguments);
}
function aResultSenary() {
  return (aResultSenary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueCached(payloadValue) {
    return regeneratorRuntime.a().wrap(function (iteratorStateQuinary) {
      for (;;) switch (iteratorStateQuinary.prev = iteratorStateQuinary.next) {
        case 0:
          return iteratorStateQuinary.abrupt("return", request.request(routes.OPTOUTCONNECT, request.httpMethods.POST, payloadValue));
        case 1:
        case "end":
          return iteratorStateQuinary.stop();
      }
    }, resolveValueCached);
  }))).apply(this, arguments);
}
function resolveValueSeptenary(fieldValueTertiary) {
  return aResultSeptenary.apply(this, arguments);
}
function aResultSeptenary() {
  return (aResultSeptenary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueCandidate(fieldValueQuaternary) {
    return regeneratorRuntime.a().wrap(function (iteratorStateSenary) {
      for (;;) switch (iteratorStateSenary.prev = iteratorStateSenary.next) {
        case 0:
          return iteratorStateSenary.abrupt("return", request.request(routes.GETOUTCONNECT, request.httpMethods.POST, fieldValueQuaternary));
        case 1:
        case "end":
          return iteratorStateSenary.stop();
      }
    }, resolveValueCandidate);
  }))).apply(this, arguments);
}
function resolveValueOctonary(fieldValueQuinary) {
  return aResultOctonary.apply(this, arguments);
}
function aResultOctonary() {
  return (aResultOctonary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueCaptured(fieldValueSenary) {
    return regeneratorRuntime.a().wrap(function (iteratorStateSeptenary) {
      for (;;) switch (iteratorStateSeptenary.prev = iteratorStateSeptenary.next) {
        case 0:
          return iteratorStateSeptenary.abrupt("return", request.request(routes.GETINCONNECT, request.httpMethods.POST, fieldValueSenary));
        case 1:
        case "end":
          return iteratorStateSeptenary.stop();
      }
    }, resolveValueCaptured);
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
      }).catch(function (fieldValueSeptenary) {
        componentInstance.messageShowLoad = false;
        componentInstance.$message.error(componentInstance.$t("ISMNode.Failed"), 3);
      });
    },
    SetNodeConfig: function () {
      var componentInstanceSecondary = this,
        componentInstanceTertiary = this;
      this.GeneralFrom.validateFields(function (fieldValueOctonary) {
        if (!fieldValueOctonary) {
          var nodeNameRecord = {
            NodeName: componentInstanceSecondary.GeneralFrom.getFieldValue("ISMNodeName"),
            NodePort: parseInt(componentInstanceSecondary.GeneralFrom.getFieldValue("ISMNodePort")),
            NodePing: parseInt(componentInstanceSecondary.GeneralFrom.getFieldValue("pingHeart")),
            PingOutTime: parseInt(componentInstanceSecondary.GeneralFrom.getFieldValue("pingOutTime")),
            PingOutTimeCount: parseInt(componentInstanceSecondary.GeneralFrom.getFieldValue("pingOutTimeCount"))
          };
          componentInstanceSecondary.messageShowLoad = true;
          componentInstanceTertiary.$message.destroy();
          resolveValueSecondary(nodeNameRecord).then(function (responseSecondary) {
            responseSecondary.data.code == 0 ? componentInstanceTertiary.$message.success(componentInstanceTertiary.$t("ISMNode.Success"), 3) : componentInstanceTertiary.$message.error(componentInstanceTertiary.$t("ISMNode.Failed"), 3);
            componentInstanceTertiary.messageShowLoad = false;
          }).catch(function (fieldValueNonary) {
            componentInstanceTertiary.messageShowLoad = false;
            componentInstanceTertiary.$message.error(componentInstanceTertiary.$t("ISMNode.Failed"), 3);
          });
        }
      });
    },
    GetConnectOut: function () {
      var componentInstanceQuaternary = this;
      componentInstanceQuaternary.dataSource = [];
      resolveValueSeptenary().then(function (responseTertiary) {
        if (responseTertiary.data.code == 0) {
          for (var numericValue = 0; numericValue < responseTertiary.data.list.length; numericValue++) {
            responseTertiary.data.list[numericValue].CreatedAt = computedValue.a(responseTertiary.data.list[numericValue].CreatedAt).format("YYYY-MM-DD HH:mm:ss");
            responseTertiary.data.list[numericValue].UpdatedAt = computedValue.a(responseTertiary.data.list[numericValue].UpdatedAt).format("YYYY-MM-DD HH:mm:ss");
          }
          componentInstanceQuaternary.dataSource = responseTertiary.data.list;
        }
        componentInstanceQuaternary.messageShowLoad = false;
      }).catch(function (fieldValueDenary) {
        componentInstanceQuaternary.messageShowLoad = false;
        componentInstanceQuaternary.$message.error(componentInstanceQuaternary.$t("loginPage.serverError"), 3);
      });
    },
    gotoEditConnect: function (recordItemSecondary) {
      this.ModelEditVisible = true;
      var componentInstanceQuinary = this;
      this.EditUUid = recordItemSecondary.uuid;
      setTimeout(function () {
        componentInstanceQuinary.editform.setFieldsValue({
          OutConnectName: recordItemSecondary.OutConnectName,
          IpAddress: recordItemSecondary.IpAddress,
          ConnectPort: recordItemSecondary.ConnectPort.toString(),
          pingOutTime: recordItemSecondary.PingOutTime.toString(),
          pingHeart: recordItemSecondary.pingHeart.toString(),
          pingOutTimeCount: recordItemSecondary.PingOutTimeCount.toString()
        });
      }, 500);
    },
    DelConnectOut: function (recordData) {
      var componentInstanceSenary = this;
      resolveValueQuinary({
        Uuid: recordData.uuid
      }).then(function (responseQuaternary) {
        responseQuaternary.data.code == 0 && componentInstanceSenary.GetConnectOut();
        componentInstanceSenary.messageShowLoad = false;
      }).catch(function (fieldValueAuxiliary) {
        componentInstanceSenary.messageShowLoad = false;
        componentInstanceSenary.$message.error(componentInstanceSenary.$t("loginPage.serverError"), 3);
      });
    },
    EditConnectOut: function () {
      var componentInstanceSeptenary = this,
        componentInstanceOctonary = this;
      this.editform.validateFields(function (fieldValueAlternate) {
        if (!fieldValueAlternate) {
          var outConnectNameRecord = {
              OutConnectName: componentInstanceSeptenary.editform.getFieldValue("OutConnectName").toString(),
              IpAddress: componentInstanceSeptenary.editform.getFieldValue("IpAddress").toString(),
              ConnectPort: parseInt(componentInstanceSeptenary.editform.getFieldValue("ConnectPort")),
              PingOutTime: parseInt(componentInstanceSeptenary.editform.getFieldValue("pingOutTime")),
              pingHeart: parseInt(componentInstanceSeptenary.editform.getFieldValue("pingHeart")),
              PingOutTimeCount: parseInt(componentInstanceSeptenary.editform.getFieldValue("pingOutTimeCount"))
            },
            uuidRecord = {
              Uuid: componentInstanceSeptenary.EditUUid,
              editData: outConnectNameRecord
            };
          componentInstanceSeptenary.messageShowLoad = true;
          resolveValueQuaternary(uuidRecord).then(function (responseQuinary) {
            responseQuinary.data.code == 2002 ? (componentInstanceOctonary.ModelVisible = false, componentInstanceOctonary.GetConnectOut(), componentInstanceOctonary.ModelEditVisible = false) : componentInstanceOctonary.$message.error(componentInstanceOctonary.$t("ISMNode.Failed"), 3);
            componentInstanceOctonary.messageShowLoad = false;
          }).catch(function (fieldValueBackup) {
            componentInstanceOctonary.messageShowLoad = false;
            componentInstanceOctonary.$message.error(componentInstanceOctonary.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    AddConnectOut: function () {
      var componentInstanceNonary = this,
        componentInstanceDenary = this;
      this.form.validateFields(function (fieldValueCached) {
        if (!fieldValueCached) {
          var outConnectNameRecordSecondary = {
            OutConnectName: componentInstanceNonary.form.getFieldValue("OutConnectName").toString(),
            IpAddress: componentInstanceNonary.form.getFieldValue("IpAddress").toString(),
            ConnectPort: parseInt(componentInstanceNonary.form.getFieldValue("ConnectPort")),
            PingOutTime: parseInt(componentInstanceNonary.form.getFieldValue("pingOutTime")),
            pingHeart: parseInt(componentInstanceNonary.form.getFieldValue("pingHeart")),
            PingOutTimeCount: parseInt(componentInstanceNonary.form.getFieldValue("pingOutTimeCount"))
          };
          componentInstanceNonary.messageShowLoad = true;
          resolveValueTertiary(outConnectNameRecordSecondary).then(function (responseSenary) {
            responseSenary.data.code == 2002 ? (componentInstanceDenary.ModelVisible = false, componentInstanceDenary.GetConnectOut()) : componentInstanceDenary.$message.error(componentInstanceDenary.$t("ISMNode.Failed"), 3);
            componentInstanceDenary.messageShowLoad = false;
          }).catch(function (fieldValueCandidate) {
            componentInstanceDenary.messageShowLoad = false;
            componentInstanceDenary.$message.error(componentInstanceDenary.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    OptConnectOut: function (fieldValueCaptured, recordItem) {
      var componentInstanceAuxiliary = this,
        uuidRecordSecondary = {
          Uuid: recordItem.uuid,
          Status: fieldValueCaptured,
          Name: recordItem.OutConnectName
        };
      this.messageShowLoad = true;
      resolveValueSenary(uuidRecordSecondary).then(function (responseSeptenary) {
        responseSeptenary.data.code == 2002 ? (componentInstanceAuxiliary.ModelVisible = false, componentInstanceAuxiliary.GetConnectOut(), componentInstanceAuxiliary.ModelEditVisible = false) : componentInstanceAuxiliary.$message.error(componentInstanceAuxiliary.$t("ISMNode.Failed"), 3);
        componentInstanceAuxiliary.messageShowLoad = false;
      }).catch(function (fieldValueCombined) {
        componentInstanceAuxiliary.messageShowLoad = false;
        componentInstanceAuxiliary.$message.error(componentInstanceAuxiliary.$t("loginPage.serverError"), 3);
      });
    },
    callback: function (fieldValueCompact) {
      this.tabKey = fieldValueCompact;
      fieldValueCompact == 1 ? this.GetNodeConfig() : fieldValueCompact == 2 ? this.GetConnectOut() : fieldValueCompact == 3 && this.GetConnectIn();
    },
    GetConnectIn: function () {
      var componentInstanceAlternate = this;
      this.messageShowLoad = true;
      componentInstanceAlternate.$message.destroy();
      this.ConnectIn = [];
      resolveValueOctonary().then(function (responseOctonary) {
        responseOctonary.data.code == 0 ? componentInstanceAlternate.ConnectIn = responseOctonary.data.list : componentInstanceAlternate.$message.success(componentInstanceAlternate.$t("ISMNode.Success"), 3);
        componentInstanceAlternate.messageShowLoad = false;
      }).catch(function (fieldValueComputed) {
        componentInstanceAlternate.messageShowLoad = false;
        componentInstanceAlternate.$message.error(componentInstanceAlternate.$t("ISMNode.Failed"), 3);
      });
    }
  }
};</script>
<style>
.ant-form-item[data-v-7c49f944]{margin-bottom:2px}.operator[data-v-7c49f944]{margin-bottom:18px}[data-v-7c49f944] .ant-table-thead>tr>th{padding:10px 10px;overflow-wrap:break-word}[data-v-7c49f944] .ant-table-tbody>tr>td{padding:7px 5px;overflow-wrap:break-word}[data-v-7c49f944] .ant-table-thead>tr>th{color:#909399;font-weight:500;text-align:left;-webkit-transition:background .3s ease;transition:background .3s ease}[data-v-7c49f944] .ant-form-item{margin-bottom:5px}
</style>


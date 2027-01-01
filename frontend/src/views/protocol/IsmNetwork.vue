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

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/Request";
import moment from "moment";
const computedValue: any = moment;
function resolveValue(this: any, fieldValueSecondary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return aResult.apply(this, arguments as any);
}
var aResult: any = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueNonary(this: any, itemValue?: any) {
    return regeneratorRuntime.a().wrap(function(this: any, prevValue?: any) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return prevValue.abrupt("return", request.request(routes.GETNODECONFIG, request.httpMethods.POST, itemValue));
        case 1:
        case "end":
          return prevValue.stop();
      }
    }, resolveValueNonary);
  }));
function resolveValueSecondary(this: any, currentValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return aResultSecondary.apply(this, arguments as any);
}
var aResultSecondary: any = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueDenary(this: any, fieldValue?: any) {
    return regeneratorRuntime.a().wrap(function(this: any, iteratorState?: any) {
      for (;;) switch (iteratorState.prev = iteratorState.next) {
        case 0:
          return iteratorState.abrupt("return", request.request(routes.SETNODECONFIG, request.httpMethods.POST, fieldValue));
        case 1:
        case "end":
          return iteratorState.stop();
      }
    }, resolveValueDenary);
  }));
function resolveValueTertiary(this: any, entryValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return aResultTertiary.apply(this, arguments as any);
}
var aResultTertiary: any = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueAuxiliary(this: any, optionValue?: any) {
    return regeneratorRuntime.a().wrap(function(this: any, iteratorStateSecondary?: any) {
      for (;;) switch (iteratorStateSecondary.prev = iteratorStateSecondary.next) {
        case 0:
          return iteratorStateSecondary.abrupt("return", request.request(routes.ADDOUTCONNECT, request.httpMethods.POST, optionValue));
        case 1:
        case "end":
          return iteratorStateSecondary.stop();
      }
    }, resolveValueAuxiliary);
  }));
function resolveValueQuaternary(this: any, inputValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return aResultQuaternary.apply(this, arguments as any);
}
var aResultQuaternary: any = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueAlternate(this: any, resultValue?: any) {
    return regeneratorRuntime.a().wrap(function(this: any, iteratorStateTertiary?: any) {
      for (;;) switch (iteratorStateTertiary.prev = iteratorStateTertiary.next) {
        case 0:
          return iteratorStateTertiary.abrupt("return", request.request(routes.EDITOUTCONNECT, request.httpMethods.POST, resultValue));
        case 1:
        case "end":
          return iteratorStateTertiary.stop();
      }
    }, resolveValueAlternate);
  }));
function resolveValueQuinary(this: any, selectedValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return aResultQuinary.apply(this, arguments as any);
}
var aResultQuinary: any = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueBackup(this: any, cellValue?: any) {
    return regeneratorRuntime.a().wrap(function(this: any, iteratorStateQuaternary?: any) {
      for (;;) switch (iteratorStateQuaternary.prev = iteratorStateQuaternary.next) {
        case 0:
          return iteratorStateQuaternary.abrupt("return", request.request(routes.DELOUTCONNECT, request.httpMethods.POST, cellValue));
        case 1:
        case "end":
          return iteratorStateQuaternary.stop();
      }
    }, resolveValueBackup);
  }));
function resolveValueSenary(this: any, rowValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return aResultSenary.apply(this, arguments as any);
}
var aResultSenary: any = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueCached(this: any, payloadValue?: any) {
    return regeneratorRuntime.a().wrap(function(this: any, iteratorStateQuinary?: any) {
      for (;;) switch (iteratorStateQuinary.prev = iteratorStateQuinary.next) {
        case 0:
          return iteratorStateQuinary.abrupt("return", request.request(routes.OPTOUTCONNECT, request.httpMethods.POST, payloadValue));
        case 1:
        case "end":
          return iteratorStateQuinary.stop();
      }
    }, resolveValueCached);
  }));
function resolveValueSeptenary(this: any, fieldValueTertiary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return aResultSeptenary.apply(this, arguments as any);
}
var aResultSeptenary: any = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueCandidate(this: any, fieldValueQuaternary?: any) {
    return regeneratorRuntime.a().wrap(function(this: any, iteratorStateSenary?: any) {
      for (;;) switch (iteratorStateSenary.prev = iteratorStateSenary.next) {
        case 0:
          return iteratorStateSenary.abrupt("return", request.request(routes.GETOUTCONNECT, request.httpMethods.POST, fieldValueQuaternary));
        case 1:
        case "end":
          return iteratorStateSenary.stop();
      }
    }, resolveValueCandidate);
  }));
function resolveValueOctonary(this: any, fieldValueQuinary?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return aResultOctonary.apply(this, arguments as any);
}
var aResultOctonary: any = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueCaptured(this: any, fieldValueSenary?: any) {
    return regeneratorRuntime.a().wrap(function(this: any, iteratorStateSeptenary?: any) {
      for (;;) switch (iteratorStateSeptenary.prev = iteratorStateSeptenary.next) {
        case 0:
          return iteratorStateSeptenary.abrupt("return", request.request(routes.GETINCONNECT, request.httpMethods.POST, fieldValueSenary));
        case 1:
        case "end":
          return iteratorStateSeptenary.stop();
      }
    }, resolveValueCaptured);
  }));
export default defineLooseComponent({
  name: "ISMNode",
  data: function(this: any) {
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
  created: function(this: any) {
    this.tabKey == 1 ? this.GetNodeConfig() : this.tabKey == 2 && this.GetConnectOut();
  },
  methods: {
    GetNodeConfig: function(this: any) {
      var componentInstance = this;
      this.messageShowLoad = true;
      componentInstance.$message.destroy();
      resolveValue().then(function(this: any, response?: any) {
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
      }).catch(function(this: any, fieldValueSeptenary?: any) {
        componentInstance.messageShowLoad = false;
        componentInstance.$message.error(componentInstance.$t("ISMNode.Failed"), 3);
      });
    },
    SetNodeConfig: function(this: any) {
      var componentInstanceSecondary = this,
        componentInstanceTertiary = this;
      this.GeneralFrom.validateFields(function(this: any, fieldValueOctonary?: any) {
        if (!fieldValueOctonary) {
          var nodeNameRecord: Record<string, any> = {
            NodeName: componentInstanceSecondary.GeneralFrom.getFieldValue("ISMNodeName"),
            NodePort: parseInt(componentInstanceSecondary.GeneralFrom.getFieldValue("ISMNodePort")),
            NodePing: parseInt(componentInstanceSecondary.GeneralFrom.getFieldValue("pingHeart")),
            PingOutTime: parseInt(componentInstanceSecondary.GeneralFrom.getFieldValue("pingOutTime")),
            PingOutTimeCount: parseInt(componentInstanceSecondary.GeneralFrom.getFieldValue("pingOutTimeCount"))
          };
          componentInstanceSecondary.messageShowLoad = true;
          componentInstanceTertiary.$message.destroy();
          resolveValueSecondary(nodeNameRecord).then(function(this: any, responseSecondary?: any) {
            responseSecondary.data.code == 0 ? componentInstanceTertiary.$message.success(componentInstanceTertiary.$t("ISMNode.Success"), 3) : componentInstanceTertiary.$message.error(componentInstanceTertiary.$t("ISMNode.Failed"), 3);
            componentInstanceTertiary.messageShowLoad = false;
          }).catch(function(this: any, fieldValueNonary?: any) {
            componentInstanceTertiary.messageShowLoad = false;
            componentInstanceTertiary.$message.error(componentInstanceTertiary.$t("ISMNode.Failed"), 3);
          });
        }
      });
    },
    GetConnectOut: function(this: any) {
      var componentInstanceQuaternary = this;
      componentInstanceQuaternary.dataSource = [];
      resolveValueSeptenary().then(function(this: any, responseTertiary?: any) {
        if (responseTertiary.data.code == 0) {
          for (var numericValue = 0; numericValue < responseTertiary.data.list.length; numericValue++) {
            responseTertiary.data.list[numericValue].CreatedAt = computedValue.a(responseTertiary.data.list[numericValue].CreatedAt).format("YYYY-MM-DD HH:mm:ss");
            responseTertiary.data.list[numericValue].UpdatedAt = computedValue.a(responseTertiary.data.list[numericValue].UpdatedAt).format("YYYY-MM-DD HH:mm:ss");
          }
          componentInstanceQuaternary.dataSource = responseTertiary.data.list;
        }
        componentInstanceQuaternary.messageShowLoad = false;
      }).catch(function(this: any, fieldValueDenary?: any) {
        componentInstanceQuaternary.messageShowLoad = false;
        componentInstanceQuaternary.$message.error(componentInstanceQuaternary.$t("loginPage.serverError"), 3);
      });
    },
    gotoEditConnect: function(this: any, recordItemSecondary?: any) {
      this.ModelEditVisible = true;
      var componentInstanceQuinary = this;
      this.EditUUid = recordItemSecondary.uuid;
      setTimeout(function(this: any) {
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
    DelConnectOut: function(this: any, recordData?: any) {
      var componentInstanceSenary = this;
      resolveValueQuinary({
        Uuid: recordData.uuid
      }).then(function(this: any, responseQuaternary?: any) {
        responseQuaternary.data.code == 0 && componentInstanceSenary.GetConnectOut();
        componentInstanceSenary.messageShowLoad = false;
      }).catch(function(this: any, fieldValueAuxiliary?: any) {
        componentInstanceSenary.messageShowLoad = false;
        componentInstanceSenary.$message.error(componentInstanceSenary.$t("loginPage.serverError"), 3);
      });
    },
    EditConnectOut: function(this: any) {
      var componentInstanceSeptenary = this,
        componentInstanceOctonary = this;
      this.editform.validateFields(function(this: any, fieldValueAlternate?: any) {
        if (!fieldValueAlternate) {
          var outConnectNameRecord: Record<string, any> = {
              OutConnectName: componentInstanceSeptenary.editform.getFieldValue("OutConnectName").toString(),
              IpAddress: componentInstanceSeptenary.editform.getFieldValue("IpAddress").toString(),
              ConnectPort: parseInt(componentInstanceSeptenary.editform.getFieldValue("ConnectPort")),
              PingOutTime: parseInt(componentInstanceSeptenary.editform.getFieldValue("pingOutTime")),
              pingHeart: parseInt(componentInstanceSeptenary.editform.getFieldValue("pingHeart")),
              PingOutTimeCount: parseInt(componentInstanceSeptenary.editform.getFieldValue("pingOutTimeCount"))
            },
            uuidRecord: Record<string, any> = {
              Uuid: componentInstanceSeptenary.EditUUid,
              editData: outConnectNameRecord
            };
          componentInstanceSeptenary.messageShowLoad = true;
          resolveValueQuaternary(uuidRecord).then(function(this: any, responseQuinary?: any) {
            responseQuinary.data.code == 2002 ? (componentInstanceOctonary.ModelVisible = false, componentInstanceOctonary.GetConnectOut(), componentInstanceOctonary.ModelEditVisible = false) : componentInstanceOctonary.$message.error(componentInstanceOctonary.$t("ISMNode.Failed"), 3);
            componentInstanceOctonary.messageShowLoad = false;
          }).catch(function(this: any, fieldValueBackup?: any) {
            componentInstanceOctonary.messageShowLoad = false;
            componentInstanceOctonary.$message.error(componentInstanceOctonary.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    AddConnectOut: function(this: any) {
      var componentInstanceNonary = this,
        componentInstanceDenary = this;
      this.form.validateFields(function(this: any, fieldValueCached?: any) {
        if (!fieldValueCached) {
          var outConnectNameRecordSecondary: Record<string, any> = {
            OutConnectName: componentInstanceNonary.form.getFieldValue("OutConnectName").toString(),
            IpAddress: componentInstanceNonary.form.getFieldValue("IpAddress").toString(),
            ConnectPort: parseInt(componentInstanceNonary.form.getFieldValue("ConnectPort")),
            PingOutTime: parseInt(componentInstanceNonary.form.getFieldValue("pingOutTime")),
            pingHeart: parseInt(componentInstanceNonary.form.getFieldValue("pingHeart")),
            PingOutTimeCount: parseInt(componentInstanceNonary.form.getFieldValue("pingOutTimeCount"))
          };
          componentInstanceNonary.messageShowLoad = true;
          resolveValueTertiary(outConnectNameRecordSecondary).then(function(this: any, responseSenary?: any) {
            responseSenary.data.code == 2002 ? (componentInstanceDenary.ModelVisible = false, componentInstanceDenary.GetConnectOut()) : componentInstanceDenary.$message.error(componentInstanceDenary.$t("ISMNode.Failed"), 3);
            componentInstanceDenary.messageShowLoad = false;
          }).catch(function(this: any, fieldValueCandidate?: any) {
            componentInstanceDenary.messageShowLoad = false;
            componentInstanceDenary.$message.error(componentInstanceDenary.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    OptConnectOut: function(this: any, fieldValueCaptured?: any, recordItem?: any) {
      var componentInstanceAuxiliary = this,
        uuidRecordSecondary: Record<string, any> = {
          Uuid: recordItem.uuid,
          Status: fieldValueCaptured,
          Name: recordItem.OutConnectName
        };
      this.messageShowLoad = true;
      resolveValueSenary(uuidRecordSecondary).then(function(this: any, responseSeptenary?: any) {
        responseSeptenary.data.code == 2002 ? (componentInstanceAuxiliary.ModelVisible = false, componentInstanceAuxiliary.GetConnectOut(), componentInstanceAuxiliary.ModelEditVisible = false) : componentInstanceAuxiliary.$message.error(componentInstanceAuxiliary.$t("ISMNode.Failed"), 3);
        componentInstanceAuxiliary.messageShowLoad = false;
      }).catch(function(this: any, fieldValueCombined?: any) {
        componentInstanceAuxiliary.messageShowLoad = false;
        componentInstanceAuxiliary.$message.error(componentInstanceAuxiliary.$t("loginPage.serverError"), 3);
      });
    },
    callback: function(this: any, fieldValueCompact?: any) {
      this.tabKey = fieldValueCompact;
      fieldValueCompact == 1 ? this.GetNodeConfig() : fieldValueCompact == 2 ? this.GetConnectOut() : fieldValueCompact == 3 && this.GetConnectIn();
    },
    GetConnectIn: function(this: any) {
      var componentInstanceAlternate = this;
      this.messageShowLoad = true;
      componentInstanceAlternate.$message.destroy();
      this.ConnectIn = [];
      resolveValueOctonary().then(function(this: any, responseOctonary?: any) {
        responseOctonary.data.code == 0 ? componentInstanceAlternate.ConnectIn = responseOctonary.data.list : componentInstanceAlternate.$message.success(componentInstanceAlternate.$t("ISMNode.Success"), 3);
        componentInstanceAlternate.messageShowLoad = false;
      }).catch(function(this: any, fieldValueComputed?: any) {
        componentInstanceAlternate.messageShowLoad = false;
        componentInstanceAlternate.$message.error(componentInstanceAlternate.$t("ISMNode.Failed"), 3);
      });
    }
  }
});
</script>
<style src="@/styles/views/protocol/IsmNetwork.css"></style>


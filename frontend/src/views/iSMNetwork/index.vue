<template>
<div>
  <a-card>
    <a-spin :spinning="messageShowLoad">
      <a-tabs default-active-key="1" @change="callback">
        <a-tab-pane key="1">
          <span slot="tab" style="font-size: 20px">
            {{ " "+$t("ISMNode.General")+" " }}</span>
            <template v-if="1==tabKey">
              <a-form :form="GeneralFrom" layout="vertical" style="margin: 0">
                <a-form-item :label-col="{span:4}" :wrapper-col="wrapperCol" :label="$t(&quot;ISMNode.NodeName&quot;)">
                  <a-input autocomplete="autocomplete" v-decorator="[&quot;ISMNodeName&quot;,{rules:[{required:true,message:$t(&quot;ISMNode.NodeName&quot;),whitespace:true}]}]">
                  </a-input>
                </a-form-item>
                <a-form-item :label-col="{span:4}" :wrapper-col="wrapperCol" :label="$t(&quot;ISMNode.NodePort&quot;)">
                  <a-input autocomplete="autocomplete" v-decorator="[&quot;ISMNodePort&quot;,{rules:[{required:true,message:$t(&quot;ISMNode.NodePort&quot;),whitespace:true}]}]">
                  </a-input>
                </a-form-item>
                <a-divider orientation="left">
                  {{ $t("ISMNode.NodeInConfig") }}</a-divider>
                  <a-form-item :label-col="{span:4}" :wrapper-col="wrapperCol" :label="$t(&quot;ISMNode.pingHeart&quot;)">
                    <a-input autocomplete="autocomplete" v-decorator="[&quot;pingHeart&quot;,{rules:[{required:true,message:$t(&quot;ISMNode.pingHeart&quot;),whitespace:true}]}]">
                    </a-input>
                  </a-form-item>
                  <a-form-item :label-col="{span:4}" :wrapper-col="wrapperCol" :label="$t(&quot;ISMNode.pingOutTime&quot;)">
                    <a-input autocomplete="autocomplete" v-decorator="[&quot;pingOutTime&quot;,{rules:[{required:true,message:$t(&quot;ISMNode.pingOutTime&quot;),whitespace:true}]}]">
                    </a-input>
                  </a-form-item>
                  <a-form-item :label-col="{span:4}" :wrapper-col="wrapperCol" :label="$t(&quot;ISMNode.pingOutTimeCount&quot;)">
                    <a-input autocomplete="autocomplete" v-decorator="[&quot;pingOutTimeCount&quot;,{rules:[{required:true,message:$t(&quot;ISMNode.pingOutTimeCount&quot;),whitespace:true}]}]">
                    </a-input>
                  </a-form-item>
                  <a-form-item :label-col="{span:3}" :wrapper-col="{span:7}" style="margin-left: 100px">
                    <a-button type="primary" v-auth="`edit`" @click="SetNodeConfig">
                      {{ " "+$t("AlarmTips.Save")+" " }}</a-button>
                    </a-form-item>
                  </a-form>
                </template>
                <template v-else>
                </template>
              </a-tab-pane>
              <a-tab-pane key="2" force-render="">
                <span slot="tab" style="font-size: 20px">
                  {{ " "+$t("ISMNode.OutConnect")+" " }}</span>
                  <template v-if="2==tabKey">
                    <div style="padding: 5px">
                      <a-space class="operator">
                        <a-button type="primary" icon="plus" v-auth="`add`" @click="(event223) => { ModelVisible=true; }">
                          {{ $t("dataModel.newModel") }}</a-button>
                          <a-button type="default" icon="sync" :loading="messageShowLoad" @click="GetConnectOut">
                            {{ $t("dataModel.refModel") }}</a-button>
                          </a-space>
                          <a-spin :spinning="messageShowLoad" tip="Loading..." style="padding: 1px">
                            <a-table :pagination="pagination" :columns="columns" :data-source="dataSource" rowKey="OutConnectName">
                              <template v-for="(event241, event242) in columns">
                                <template>
                                  <span :key="event242">
                                    {{ $t(event241.slotName) }}</span>
                                  </template>
                                </template>
                                <template #ConnectStatus="slotProps">
                                  <div>
                                    <template v-if="2==slotIndex.IsEnable">
                                      <span style="margin-left: 2px">
                                        {{ $t("NetWork.NodeWork.Disable") }}</span>
                                      </template>
                                      <template v-else>
                                        <span style="margin-left: 2px">
                                        </span>
                                      </template>
                                    </div>
                                  </template>
                                  <template #action="slotProps">
                                    <div>
                                      <a type="link" v-auth="`edit`" style="cursor: pointer; color: #13C2C2" @click="(event233) => (gotoEditConnect(slotIndex))">
                                        <a-icon type="edit">
                                        </a-icon>
                                        <span style="margin-left: 2px">
                                          {{ $t("dataModel.modelDetail") }}</span>
                                        </a>
                                        |
                                        <template v-if="1==slotIndex.IsEnable">
                                          <a type="link" v-auth="`edit`" style="cursor: pointer; color: #0af4d1" @click="(event235) => (OptConnectOut(2,slotIndex))">
                                            <a-icon type="stop">
                                            </a-icon>
                                            <span style="margin-left: 2px">
                                              {{ $t("monitor.NotUse") }}</span>
                                            </a>
                                          </template>
                                          <template v-else>
                                            <a type="link" v-auth="`edit`" style="cursor: pointer; color: #f10742" @click="(event237) => (OptConnectOut(1,slotIndex))">
                                              <a-icon type="play-circle">
                                              </a-icon>
                                              <span style="margin-left: 2px">
                                                {{ $t("monitor.HadUse") }}</span>
                                              </a>
                                            </template>
                                            |
                                            <a-popconfirm :title="$t(&quot;dataModel.deleteConfirm&quot;)" v-auth="`delete`" @confirm="(event239) => (DelConnectOut(slotIndex))">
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
                                  </template>
                                  <template v-else>
                                  </template>
                                </a-tab-pane>
                                <a-tab-pane key="3">
                                  <span slot="tab" style="font-size: 20px">
                                    {{ " "+$t("ISMNode.inConnect")+" " }}</span>
                                    <template v-if="3==tabKey">
                                      <div style="padding: 5px">
                                        <a-space class="operator">
                                          <a-button type="default" icon="sync" :loading="messageShowLoad" @click="GetConnectIn">
                                            {{ $t("dataModel.refModel") }}</a-button>
                                          </a-space>
                                          <a-spin :spinning="messageShowLoad" tip="Loading..." style="padding: 1px">
                                            <a-table :pagination="pagination" :columns="Incolumns" :data-source="ConnectIn" rowKey="OutConnectName">
                                              <template v-for="(event261, event262) in Incolumns">
                                                <template>
                                                  <span :key="event262">
                                                    {{ $t(event261.slotName) }}</span>
                                                  </template>
                                                </template>
                                                <template #ConnectStatus="slotProps">
                                                  <div>
                                                    <template v-if="2==slotIndex.IsEnable">
                                                      <span style="margin-left: 2px">
                                                        {{ $t("NetWork.NodeWork.Disable") }}</span>
                                                      </template>
                                                      <template v-else>
                                                        <span style="margin-left: 2px">
                                                        </span>
                                                      </template>
                                                    </div>
                                                  </template>
                                                  <template #action="slotProps">
                                                    <div>
                                                      <a type="link" v-auth="`edit`" style="cursor: pointer; color: #13C2C2" @click="(event253) => (gotoEditConnect(slotIndex))">
                                                        <a-icon type="edit">
                                                        </a-icon>
                                                        <span style="margin-left: 2px">
                                                          {{ $t("dataModel.modelDetail") }}</span>
                                                        </a>
                                                        |
                                                        <template v-if="1==slotIndex.IsEnable">
                                                          <a type="link" v-auth="`edit`" style="cursor: pointer; color: #0af4d1" @click="(event255) => (OptConnectOut(2,slotIndex))">
                                                            <a-icon type="stop">
                                                            </a-icon>
                                                            <span style="margin-left: 2px">
                                                              {{ $t("monitor.NotUse") }}</span>
                                                            </a>
                                                          </template>
                                                          <template v-else>
                                                            <a type="link" v-auth="`edit`" style="cursor: pointer; color: #f10742" @click="(event257) => (OptConnectOut(1,slotIndex))">
                                                              <a-icon type="play-circle">
                                                              </a-icon>
                                                              <span style="margin-left: 2px">
                                                                {{ $t("monitor.HadUse") }}</span>
                                                              </a>
                                                            </template>
                                                            |
                                                            <a-popconfirm :title="$t(&quot;dataModel.deleteConfirm&quot;)" v-auth="`delete`" @confirm="(event259) => (DelConnectOut(slotIndex))">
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
                                                  </template>
                                                  <template v-else>
                                                  </template>
                                                </a-tab-pane>
                                              </a-tabs>
                                            </a-spin>
                                          </a-card>
                                          <a-modal :title="$t(&quot;ISMNode.OutConnect&quot;)" v-model="ModelVisible" @ok="AddConnectOut">
                                            <a-form :form="form" :label-col="{span:7}" :wrapper-col="{span:15}">
                                              <a-form-item :label="$t(&quot;ISMNode.OutConnectName&quot;)">
                                                <a-input autocomplete="autocomplete" v-decorator="[&quot;OutConnectName&quot;,{rules:[{required:true,message:$t(&quot;ISMNode.OutConnectName&quot;),whitespace:true}]}]">
                                                </a-input>
                                              </a-form-item>
                                              <a-form-item :label="$t(&quot;ISMNode.IpAddress&quot;)">
                                                <a-input autocomplete="autocomplete" v-decorator="[&quot;IpAddress&quot;,{rules:[{required:true,message:$t(&quot;ISMNode.IpAddress&quot;),whitespace:true}]}]">
                                                </a-input>
                                              </a-form-item>
                                              <a-form-item :label="$t(&quot;ISMNode.ConnectPort&quot;)">
                                                <a-input autocomplete="autocomplete" v-decorator="[&quot;ConnectPort&quot;,{initialValue:&quot;8066&quot;,rules:[{required:true,message:$t(&quot;ISMNode.ConnectPort&quot;),whitespace:true}]}]">
                                                </a-input>
                                              </a-form-item>
                                              <a-form-item :label="$t(&quot;ISMNode.pingHeart&quot;)">
                                                <a-input autocomplete="autocomplete" v-decorator="[&quot;pingHeart&quot;,{initialValue:&quot;1000&quot;,rules:[{required:true,message:$t(&quot;ISMNode.pingHeart&quot;),whitespace:true}]}]">
                                                </a-input>
                                              </a-form-item>
                                              <a-form-item :label="$t(&quot;ISMNode.pingOutTime&quot;)">
                                                <a-input autocomplete="autocomplete" v-decorator="[&quot;pingOutTime&quot;,{initialValue:&quot;3000&quot;,rules:[{required:true,message:$t(&quot;ISMNode.pingOutTime&quot;),whitespace:true}]}]">
                                                </a-input>
                                              </a-form-item>
                                              <a-form-item :label="$t(&quot;ISMNode.pingOutTimeCount&quot;)">
                                                <a-input autocomplete="autocomplete" v-decorator="[&quot;pingOutTimeCount&quot;,{initialValue:&quot;3&quot;,rules:[{required:true,message:$t(&quot;ISMNode.pingOutTimeCount&quot;),whitespace:true}]}]">
                                                </a-input>
                                              </a-form-item>
                                            </a-form>
                                          </a-modal>
                                          <a-modal :title="$t(&quot;ISMNode.OutConnect&quot;)" v-model="ModelEditVisible" @ok="EditConnectOut">
                                            <a-form :form="editform" :label-col="{span:7}" :wrapper-col="{span:15}">
                                              <a-form-item :label="$t(&quot;ISMNode.OutConnectName&quot;)">
                                                <a-input autocomplete="autocomplete" v-decorator="[&quot;OutConnectName&quot;,{rules:[{required:true,message:$t(&quot;ISMNode.OutConnectName&quot;),whitespace:true}]}]">
                                                </a-input>
                                              </a-form-item>
                                              <a-form-item :label="$t(&quot;ISMNode.IpAddress&quot;)">
                                                <a-input autocomplete="autocomplete" v-decorator="[&quot;IpAddress&quot;,{rules:[{required:true,message:$t(&quot;ISMNode.IpAddress&quot;),whitespace:true}]}]">
                                                </a-input>
                                              </a-form-item>
                                              <a-form-item :label="$t(&quot;ISMNode.ConnectPort&quot;)">
                                                <a-input autocomplete="autocomplete" v-decorator="[&quot;ConnectPort&quot;,{initialValue:&quot;8066&quot;,rules:[{required:true,message:$t(&quot;ISMNode.ConnectPort&quot;),whitespace:true}]}]">
                                                </a-input>
                                              </a-form-item>
                                              <a-form-item :label="$t(&quot;ISMNode.pingHeart&quot;)">
                                                <a-input autocomplete="autocomplete" v-decorator="[&quot;pingHeart&quot;,{initialValue:&quot;1000&quot;,rules:[{required:true,message:$t(&quot;ISMNode.pingHeart&quot;),whitespace:true}]}]">
                                                </a-input>
                                              </a-form-item>
                                              <a-form-item :label="$t(&quot;ISMNode.pingOutTime&quot;)">
                                                <a-input autocomplete="autocomplete" v-decorator="[&quot;pingOutTime&quot;,{initialValue:&quot;3000&quot;,rules:[{required:true,message:$t(&quot;ISMNode.pingOutTime&quot;),whitespace:true}]}]">
                                                </a-input>
                                              </a-form-item>
                                              <a-form-item :label="$t(&quot;ISMNode.pingOutTimeCount&quot;)">
                                                <a-input autocomplete="autocomplete" v-decorator="[&quot;pingOutTimeCount&quot;,{initialValue:&quot;3&quot;,rules:[{required:true,message:$t(&quot;ISMNode.pingOutTimeCount&quot;),whitespace:true}]}]">
                                                </a-input>
                                              </a-form-item>
                                            </a-form>
                                          </a-modal>
                                        </div>
</template>

<script>import { interopDefault as __interopDefault } from "@/utils/runtime.js";
import * as module_16 from "@/utils/runtime/c7eb.js";
import * as module_17 from "@/utils/runtime/1da1.js";
import * as module_18 from "@/constants/routes.js";
import * as module_19 from "@/api/services/b775.js";
import * as module_36 from "@/constants/modules/c1df.js";
import * as module_39 from "@/utils/modules/2877.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_b419 from "@/constants/modules/b419.js";
const local37 = __interopDefault(module_36);
function fn20(param69) {
  return fn21.apply(this, arguments);
}
function fn21() {
  return (fn21 = module_17.a(module_16.a().mark(function fn72(param71) {
    return module_16.a().wrap(function (param75) {
      for (;;) switch (param75.prev = param75.next) {
        case 0:
          return param75.abrupt("return", module_19.g(module_18.GETNODECONFIG, module_19.b.POST, param71));
        case 1:
        case "end":
          return param75.stop();
      }
    }, fn72);
  }))).apply(this, arguments);
}
function fn22(param77) {
  return fn23.apply(this, arguments);
}
function fn23() {
  return (fn23 = module_17.a(module_16.a().mark(function fn80(param79) {
    return module_16.a().wrap(function (param83) {
      for (;;) switch (param83.prev = param83.next) {
        case 0:
          return param83.abrupt("return", module_19.g(module_18.SETNODECONFIG, module_19.b.POST, param79));
        case 1:
        case "end":
          return param83.stop();
      }
    }, fn80);
  }))).apply(this, arguments);
}
function fn24(param85) {
  return fn25.apply(this, arguments);
}
function fn25() {
  return (fn25 = module_17.a(module_16.a().mark(function fn88(param87) {
    return module_16.a().wrap(function (param91) {
      for (;;) switch (param91.prev = param91.next) {
        case 0:
          return param91.abrupt("return", module_19.g(module_18.ADDOUTCONNECT, module_19.b.POST, param87));
        case 1:
        case "end":
          return param91.stop();
      }
    }, fn88);
  }))).apply(this, arguments);
}
function fn26(param93) {
  return fn27.apply(this, arguments);
}
function fn27() {
  return (fn27 = module_17.a(module_16.a().mark(function fn96(param95) {
    return module_16.a().wrap(function (param99) {
      for (;;) switch (param99.prev = param99.next) {
        case 0:
          return param99.abrupt("return", module_19.g(module_18.EDITOUTCONNECT, module_19.b.POST, param95));
        case 1:
        case "end":
          return param99.stop();
      }
    }, fn96);
  }))).apply(this, arguments);
}
function fn28(param101) {
  return fn29.apply(this, arguments);
}
function fn29() {
  return (fn29 = module_17.a(module_16.a().mark(function fn104(param103) {
    return module_16.a().wrap(function (param107) {
      for (;;) switch (param107.prev = param107.next) {
        case 0:
          return param107.abrupt("return", module_19.g(module_18.DELOUTCONNECT, module_19.b.POST, param103));
        case 1:
        case "end":
          return param107.stop();
      }
    }, fn104);
  }))).apply(this, arguments);
}
function fn30(param109) {
  return fn31.apply(this, arguments);
}
function fn31() {
  return (fn31 = module_17.a(module_16.a().mark(function fn112(param111) {
    return module_16.a().wrap(function (param115) {
      for (;;) switch (param115.prev = param115.next) {
        case 0:
          return param115.abrupt("return", module_19.g(module_18.OPTOUTCONNECT, module_19.b.POST, param111));
        case 1:
        case "end":
          return param115.stop();
      }
    }, fn112);
  }))).apply(this, arguments);
}
function fn32(param117) {
  return fn33.apply(this, arguments);
}
function fn33() {
  return (fn33 = module_17.a(module_16.a().mark(function fn120(param119) {
    return module_16.a().wrap(function (param123) {
      for (;;) switch (param123.prev = param123.next) {
        case 0:
          return param123.abrupt("return", module_19.g(module_18.GETOUTCONNECT, module_19.b.POST, param119));
        case 1:
        case "end":
          return param123.stop();
      }
    }, fn120);
  }))).apply(this, arguments);
}
function fn34(param125) {
  return fn35.apply(this, arguments);
}
function fn35() {
  return (fn35 = module_17.a(module_16.a().mark(function fn128(param127) {
    return module_16.a().wrap(function (param131) {
      for (;;) switch (param131.prev = param131.next) {
        case 0:
          return param131.abrupt("return", module_19.g(module_18.GETINCONNECT, module_19.b.POST, param127));
        case 1:
        case "end":
          return param131.stop();
      }
    }, fn128);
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
      var vm133 = this;
      this.messageShowLoad = true;
      vm133.$message.destroy();
      fn20().then(function (param135) {
        if (param135.data.code == 0) {
          var local136 = param135.data.data;
          vm133.GeneralFrom.setFieldsValue({
            ISMNodeName: local136.NodeName,
            ISMNodePort: local136.NodePort.toString(),
            pingHeart: local136.NodePing.toString(),
            pingOutTime: local136.PingOutTime.toString(),
            pingOutTimeCount: local136.PingOutTimeCount.toString()
          });
        } else vm133.$message.success(vm133.$t("ISMNode.Success"), 3);
        vm133.messageShowLoad = false;
      }).catch(function (param139) {
        vm133.messageShowLoad = false;
        vm133.$message.error(vm133.$t("ISMNode.Failed"), 3);
      });
    },
    SetNodeConfig: function () {
      var vm141 = this,
        vm142 = this;
      this.GeneralFrom.validateFields(function (param145) {
        if (!param145) {
          var record146 = {
            NodeName: vm141.GeneralFrom.getFieldValue("ISMNodeName"),
            NodePort: parseInt(vm141.GeneralFrom.getFieldValue("ISMNodePort")),
            NodePing: parseInt(vm141.GeneralFrom.getFieldValue("pingHeart")),
            PingOutTime: parseInt(vm141.GeneralFrom.getFieldValue("pingOutTime")),
            PingOutTimeCount: parseInt(vm141.GeneralFrom.getFieldValue("pingOutTimeCount"))
          };
          vm141.messageShowLoad = true;
          vm142.$message.destroy();
          fn22(record146).then(function (param149) {
            param149.data.code == 0 ? vm142.$message.success(vm142.$t("ISMNode.Success"), 3) : vm142.$message.error(vm142.$t("ISMNode.Failed"), 3);
            vm142.messageShowLoad = false;
          }).catch(function (param151) {
            vm142.messageShowLoad = false;
            vm142.$message.error(vm142.$t("ISMNode.Failed"), 3);
          });
        }
      });
    },
    GetConnectOut: function () {
      var vm153 = this;
      vm153.dataSource = [];
      fn32().then(function (param155) {
        if (param155.data.code == 0) {
          for (var local156 = 0; local156 < param155.data.list.length; local156++) {
            param155.data.list[local156].CreatedAt = local37()(param155.data.list[local156].CreatedAt).format("YYYY-MM-DD HH:mm:ss");
            param155.data.list[local156].UpdatedAt = local37()(param155.data.list[local156].UpdatedAt).format("YYYY-MM-DD HH:mm:ss");
          }
          vm153.dataSource = param155.data.list;
        }
        vm153.messageShowLoad = false;
      }).catch(function (param159) {
        vm153.messageShowLoad = false;
        vm153.$message.error(vm153.$t("loginPage.serverError"), 3);
      });
    },
    gotoEditConnect: function (param161) {
      this.ModelEditVisible = true;
      var vm162 = this;
      this.EditUUid = param161.uuid;
      setTimeout(function () {
        vm162.editform.setFieldsValue({
          OutConnectName: param161.OutConnectName,
          IpAddress: param161.IpAddress,
          ConnectPort: param161.ConnectPort.toString(),
          pingOutTime: param161.PingOutTime.toString(),
          pingHeart: param161.pingHeart.toString(),
          pingOutTimeCount: param161.PingOutTimeCount.toString()
        });
      }, 500);
    },
    DelConnectOut: function (param165) {
      var vm166 = this;
      fn28({
        Uuid: param165.uuid
      }).then(function (param169) {
        param169.data.code == 0 && vm166.GetConnectOut();
        vm166.messageShowLoad = false;
      }).catch(function (param171) {
        vm166.messageShowLoad = false;
        vm166.$message.error(vm166.$t("loginPage.serverError"), 3);
      });
    },
    EditConnectOut: function () {
      var vm173 = this,
        vm174 = this;
      this.editform.validateFields(function (param177) {
        if (!param177) {
          var record178 = {
              OutConnectName: vm173.editform.getFieldValue("OutConnectName").toString(),
              IpAddress: vm173.editform.getFieldValue("IpAddress").toString(),
              ConnectPort: parseInt(vm173.editform.getFieldValue("ConnectPort")),
              PingOutTime: parseInt(vm173.editform.getFieldValue("pingOutTime")),
              pingHeart: parseInt(vm173.editform.getFieldValue("pingHeart")),
              PingOutTimeCount: parseInt(vm173.editform.getFieldValue("pingOutTimeCount"))
            },
            record179 = {
              Uuid: vm173.EditUUid,
              editData: record178
            };
          vm173.messageShowLoad = true;
          fn26(record179).then(function (param183) {
            param183.data.code == 2002 ? (vm174.ModelVisible = false, vm174.GetConnectOut(), vm174.ModelEditVisible = false) : vm174.$message.error(vm174.$t("ISMNode.Failed"), 3);
            vm174.messageShowLoad = false;
          }).catch(function (param185) {
            vm174.messageShowLoad = false;
            vm174.$message.error(vm174.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    AddConnectOut: function () {
      var vm187 = this,
        vm188 = this;
      this.form.validateFields(function (param191) {
        if (!param191) {
          var record192 = {
            OutConnectName: vm187.form.getFieldValue("OutConnectName").toString(),
            IpAddress: vm187.form.getFieldValue("IpAddress").toString(),
            ConnectPort: parseInt(vm187.form.getFieldValue("ConnectPort")),
            PingOutTime: parseInt(vm187.form.getFieldValue("pingOutTime")),
            pingHeart: parseInt(vm187.form.getFieldValue("pingHeart")),
            PingOutTimeCount: parseInt(vm187.form.getFieldValue("pingOutTimeCount"))
          };
          vm187.messageShowLoad = true;
          fn24(record192).then(function (param195) {
            param195.data.code == 2002 ? (vm188.ModelVisible = false, vm188.GetConnectOut()) : vm188.$message.error(vm188.$t("ISMNode.Failed"), 3);
            vm188.messageShowLoad = false;
          }).catch(function (param197) {
            vm188.messageShowLoad = false;
            vm188.$message.error(vm188.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    OptConnectOut: function (param199, param200) {
      var vm201 = this,
        record202 = {
          Uuid: param200.uuid,
          Status: param199,
          Name: param200.OutConnectName
        };
      this.messageShowLoad = true;
      fn30(record202).then(function (param207) {
        param207.data.code == 2002 ? (vm201.ModelVisible = false, vm201.GetConnectOut(), vm201.ModelEditVisible = false) : vm201.$message.error(vm201.$t("ISMNode.Failed"), 3);
        vm201.messageShowLoad = false;
      }).catch(function (param209) {
        vm201.messageShowLoad = false;
        vm201.$message.error(vm201.$t("loginPage.serverError"), 3);
      });
    },
    callback: function (param211) {
      this.tabKey = param211;
      param211 == 1 ? this.GetNodeConfig() : param211 == 2 ? this.GetConnectOut() : param211 == 3 && this.GetConnectIn();
    },
    GetConnectIn: function () {
      var vm213 = this;
      this.messageShowLoad = true;
      vm213.$message.destroy();
      this.ConnectIn = [];
      fn34().then(function (param215) {
        param215.data.code == 0 ? vm213.ConnectIn = param215.data.list : vm213.$message.success(vm213.$t("ISMNode.Success"), 3);
        vm213.messageShowLoad = false;
      }).catch(function (param217) {
        vm213.messageShowLoad = false;
        vm213.$message.error(vm213.$t("ISMNode.Failed"), 3);
      });
    }
  }
};</script>
<style src="@/styles/chunks/chunk-4647540c.css"></style>
<style src="@/styles/chunks/chunk-20d25c45.css"></style>

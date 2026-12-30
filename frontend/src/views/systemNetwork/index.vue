<template>
<a-spin :spinning="messageShowLoad" tip="Loading..." style="padding: 1px">
  <div class="page-header-index-wide">
    <a-card :style="{height:&quot;100%&quot;}" :bordered="false" :bodyStyle="{padding:&quot;16px 0&quot;,height:&quot;100%&quot;}">
      <div :class="{mobile:isMobile}" class="account-settings-info-main">
        <div class="account-settings-info-left">
          <a-menu :class="[&quot;avatar-menu&quot;]" :style="{border:&quot;0&quot;,width:isMobile?&quot;560px&quot;:&quot;auto&quot;}" :mode="isMobile?&quot;horizontal&quot;:&quot;inline&quot;" type="inner">
          </a-menu>
        </div>
        <div class="account-settings-info-right">
          <div class="account-settings-info-view">
            <a-row gutter="16" type="flex" justify="center">
              <a-col :order="isMobile?2:1" md="24" lg="16">
                <a-form :form="NetForm" layout="vertical">
                  <a-form-item :label="$t(&quot;NetWork.SystemNetwork.NetName&quot;)">
                    <a-input disabled="" v-decorator="[&quot;NetName&quot;,{rules:[{required:true}]}]">
                    </a-input>
                  </a-form-item>
                  <a-form-item :label="$t(&quot;NetWork.SystemNetwork.NetMAC&quot;)">
                    <a-input :placeholder="$t(&quot;NetWork.SystemNetwork.NetMAC&quot;)" v-decorator="[&quot;NetMAC&quot;,{rules:[{required:true,message:$t(&quot;NetWork.SystemNetwork.NetMAC&quot;)}]}]">
                    </a-input>
                  </a-form-item>
                  <a-form-item :label="$t(&quot;NetWork.SystemNetwork.GateWay&quot;)">
                    <a-input :placeholder="$t(&quot;NetWork.SystemNetwork.GateWay&quot;)" v-decorator="[&quot;GateWay&quot;,{rules:[{required:true,message:$t(&quot;NetWork.SystemNetwork.GateWay&quot;)}]}]">
                    </a-input>
                  </a-form-item>
                  <a-form-item :label="$t(&quot;NetWork.SystemNetwork.IP&quot;)">
                    <a-button v-auth="`add`" class="editable-add-btn" @click="handleAdd">
                      {{ " "+$t("NetWork.SystemNetwork.Add")+" " }}</a-button>
                      <a-table :columns="columns" :data-source="IPList" :pagination="false" :rowKey="function(event75,event76){return event76;}" bordered="">
                        <template v-for="(event97, event98) in columns">
                          <template>
                            <span :key="event98">
                              {{ $t(event97.slotName) }}</span>
                            </template>
                          </template>
                          <template #IP="slotProps">
                            <a-input v-model="record.IP" style="margin: -5px 0">
                            </a-input>
                          </template>
                          <template #Mask="slotProps">
                            <div>
                              <a-input v-model="record.Mask" style="margin: -5px 0">
                              </a-input>
                            </div>
                          </template>
                          <template #operation="slotProps">
                            <div class="editable-row-operations">
                              <span>
                                <a-popconfirm :title="$t(&quot;NetWork.SystemNetwork.SureDel&quot;)" v-auth="`delete`" @confirm="() => (DelList(slotItem))">
                                  <a>
                                    {{ $t("NetWork.SystemNetwork.Del") }}</a>
                                  </a-popconfirm>
                                </span>
                              </div>
                            </template>
                          </a-table>
                        </a-form-item>
                        <a-form-item>
                          <a-button type="primary" v-auth="`edit`" @click="SaveNetwork">
                            {{ $t("NetWork.SystemNetwork.Save") }}</a-button>
                          </a-form-item>
                        </a-form>
                      </a-col>
                    </a-row>
                  </div>
                </div>
              </div>
            </a-card>
          </div>
        </a-spin>
</template>

<script>import * as module_10 from "@/constants/modules/1d40.js";
import * as module_12 from "@/utils/modules/2877.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_a91b from "@/constants/modules/a91b.js";
export default {
  data: function () {
    return {
      mode: "inline",
      columns: [{
        title: "IP",
        dataIndex: "IP",
        width: "25%",
        slotName: "NetWork.SystemNetwork.SureDel",
        scopedSlots: {
          customRender: "IP",
          title: "dataModel.modelTableIndex"
        }
      }, {
        title: "Mask",
        dataIndex: "Mask",
        width: "25%",
        slotName: "NetWork.SystemNetwork.SureDel",
        scopedSlots: {
          customRender: "Mask",
          title: "dataModel.modelTableIndex"
        }
      }, {
        title: "operation",
        dataIndex: "operation",
        slotName: "NetWork.SystemNetwork.SureDel",
        width: "25%",
        scopedSlots: {
          customRender: "operation",
          title: "dataModel.modelTableIndex"
        }
      }],
      messageShowLoad: false,
      page: {},
      NetForm: this.$form.createForm(this),
      NetList: [],
      openKeys: "basic",
      isMobile: false,
      selectIndex: 0,
      IPList: []
    };
  },
  components: {},
  authorize: {
    SaveNetwork: "edit",
    handleAdd: "add",
    DelList: "delete"
  },
  mounted: function () {
    this.GetSystemNetwork();
  },
  methods: {
    validateIP: function (param21) {
      return /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/.test(param21);
    },
    SaveNetwork: function () {
      var vm23 = this;
      vm23.messageShowLoad = true;
      var local24 = true;
      this.NetList[this.selectIndex].MacAddress = this.NetForm.getFieldValue("NetMAC");
      this.NetList[this.selectIndex].GateWay = this.NetForm.getFieldValue("GateWay");
      for (var local25 = 0; local25 < vm23.NetList.length; local25++) for (var local26 = 0; local26 < vm23.NetList[local25].IPv4.length; local26++) vm23.validateIP(vm23.NetList[local25].IPv4[local26].IP) && vm23.validateIP(vm23.NetList[local25].IPv4[local26].Mask) || (local24 = false);
      if (!local24) return this.$error({
        title: vm23.$t("NetWork.SystemNetwork.IPError"),
        content: vm23.$t("NetWork.SystemNetwork.IPErrorContent")
      }), void (vm23.messageShowLoad = false);
      module_10.R(vm23.NetList).then(function (param31) {
        param31.data.code == 0 ? (vm23.$message.success(vm23.$t("NetWork.SystemNetwork.SaveSuccess")), vm23.$confirm({
          title: vm23.$t("NetWork.SystemNetwork.RebootTips"),
          content: vm23.$t("NetWork.SystemNetwork.RebootContent"),
          okText: vm23.$t("NetWork.SystemNetwork.Reboot"),
          cancelText: vm23.$t("NetWork.SystemNetwork.RebootCancel"),
          onOk: function () {
            vm23.RebootSystemFunc();
          },
          onCancel: function () {},
          class: "test"
        })) : -4 == param31.data.code ? vm23.$message.error(vm23.$t("NetWork.SystemNetwork.SaveARMFailed")) : vm23.$message.error(vm23.$t("NetWork.SystemNetwork.SaveFailed"));
      }).catch(function (param33) {
        vm23.messageShowLoad = false;
        vm23.$message.error(vm23.$t("NetWork.SystemNetwork.SaveFailed"));
      }).finally(function (param35) {
        vm23.messageShowLoad = false;
      });
    },
    DelList: function (param37) {
      this.IPList.splice(param37, 1);
    },
    handleAdd: function () {
      this.IPList.push({
        IP: "192.168.1.2",
        Mask: "255.255.255.0"
      });
    },
    onOpenChange: function (param39, param40) {
      this.openKeys = param39;
      var local41 = this.NetList[param40];
      this.selectIndex != param40 && (this.NetList[this.selectIndex].MacAddress = this.NetForm.getFieldValue("NetMAC"), this.NetList[this.selectIndex].GateWay = this.NetForm.getFieldValue("GateWay"), this.NetList[this.selectIndex].IPv4 = this.IPList);
      this.IPList = this.NetList[param40].IPv4;
      this.NetForm.setFieldsValue({
        NetName: local41.Name,
        NetMAC: local41.MacAddress,
        GateWay: local41.GateWay
      });
      this.selectIndex = param40;
    },
    GetSystemNetwork: function () {
      var vm45 = this;
      vm45.messageShowLoad = true;
      vm45.NetList = [];
      module_10.B().then(function (param47) {
        if (param47.data.code == 0) {
          for (var local48 = 0; local48 < param47.data.list.length; local48++) {
            var local49 = param47.data.list[local48];
            null == local49.IPv4 && (local49.IPv4 = []);
            null == local49.IPv6 && (local49.IPv6 = []);
            vm45.NetList.push(local49);
          }
          vm45.onOpenChange(vm45.NetList[0].Name, 0);
          vm45.$message.success(vm45.$t("NetWork.SystemNetwork.GetSuccess"));
        } else vm45.$message.error(vm45.$t("NetWork.SystemNetwork.GetFailed"));
      }).catch(function (param53) {
        vm45.messageShowLoad = false;
        vm45.$message.error(vm45.$t("NetWork.SystemNetwork.GetFailed"));
      }).finally(function (param55) {
        vm45.messageShowLoad = false;
      });
    },
    RebootSystemFunc: function () {
      var vm57 = this;
      vm57.messageShowLoad = true;
      module_10.L().then(function (param59) {
        param59.data.code == 0 || -5 == param59.data.code ? vm57.$message.success(vm57.$t("NetWork.SystemNetwork.RebootSuccess")) : vm57.$message.error(vm57.$t("NetWork.SystemNetwork.RebootFailed"));
      }).catch(function (param61) {
        vm57.messageShowLoad = false;
        vm57.$message.error(vm57.$t("NetWork.SystemNetwork.GetFailed"));
      }).finally(function (param63) {
        vm57.messageShowLoad = false;
      });
    }
  },
  watch: {}
};</script>
<style src="@/styles/chunks/chunk-29cd85f2.css"></style>

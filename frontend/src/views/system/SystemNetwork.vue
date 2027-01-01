<template>
<a-spin style="padding: 1px" :spinning="messageShowLoad" tip="Loading...">
  <div class="page-header-index-wide">
    <a-card :style="{height:'100%'}" :bordered="false" :bodyStyle="{padding:'16px 0',height:'100%'}">
      <div class="account-settings-info-main" :class="{mobile:isMobile}">
        <div class="account-settings-info-left">
          <a-menu :class="['avatar-menu']" :style="{border:'0',width:isMobile?'560px':'auto'}" :mode="isMobile?'horizontal':'inline'" type="inner">
            <template v-for="(item, index) in NetList">
              <a-menu-item :class="openKeys==item.Name?'ant-menu-item ant-menu-item-selected':''" :key="index" @click="onOpenChange(item.Name,index)">
                {{ item.Name }}</a-menu-item>
              </template>
            </a-menu>
          </div>
          <div class="account-settings-info-right">
            <div class="account-settings-info-view">
              <a-row :gutter="16" type="flex" justify="center">
                <a-col :order="isMobile?2:1" :md="24" :lg="16">
                  <a-form :form="NetForm" layout="vertical">
                    <a-form-item :label="$t('NetWork.SystemNetwork.NetName')">
                      <a-input disabled="" v-decorator="['NetName',{rules:[{required:true}]}]">
                      </a-input>
                    </a-form-item>
                    <a-form-item :label="$t('NetWork.SystemNetwork.NetMAC')">
                      <a-input :placeholder="$t('NetWork.SystemNetwork.NetMAC')" v-decorator="['NetMAC',{rules:[{required:true,message:$t('NetWork.SystemNetwork.NetMAC')}]}]">
                      </a-input>
                    </a-form-item>
                    <a-form-item :label="$t('NetWork.SystemNetwork.GateWay')">
                      <a-input :placeholder="$t('NetWork.SystemNetwork.GateWay')" v-decorator="['GateWay',{rules:[{required:true,message:$t('NetWork.SystemNetwork.GateWay')}]}]">
                      </a-input>
                    </a-form-item>
                    <a-form-item :label="$t('NetWork.SystemNetwork.IP')">
                      <a-button class="editable-add-btn" v-auth:role="'add'" @click="handleAdd">
                        {{ $t('NetWork.SystemNetwork.Add') }}</a-button>
                        <a-table :columns="columns" :data-source="IPList" :pagination="false" :rowKey="function(value,index){return index;}" bordered="">
                          <template v-for="(item, index) in columns">
                            <template :slot="item.slotName">
                              <span :key="index">
                                {{ $t(item.slotName) }}</span>
                              </template>
                            </template>
                            <template #IP="slotScope, slotData">
                              <a-input style="margin: -5px 0" v-model="slotData.IP">
                              </a-input>
                            </template>
                            <template #Mask="slotScope, slotData">
                              <div>
                                <a-input style="margin: -5px 0" v-model="slotData.Mask">
                                </a-input>
                              </div>
                            </template>
                            <template #operation="slotScope, slotData, slotPosition">
                              <div class="editable-row-operations">
                                <span>
                                  <a-popconfirm :title="$t('NetWork.SystemNetwork.SureDel')" v-auth:role="'delete'" @confirm="DelList(slotPosition)">
                                    <a>
                                      {{ $t('NetWork.SystemNetwork.Del') }}</a>
                                    </a-popconfirm>
                                  </span>
                                </div>
                              </template>
                            </a-table>
                          </a-form-item>
                          <a-form-item>
                            <a-button type="primary" v-auth:role="'edit'" @click="SaveNetwork">
                              {{ $t('NetWork.SystemNetwork.Save') }}</a-button>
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

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import * as systemApi from "@/api/services/SystemApi";
export default defineLooseComponent({
  data: function(this: any) {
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
  mounted: function(this: any) {
    this.GetSystemNetwork();
  },
  methods: {
    validateIP: function(this: any, fieldValueSecondary?: any) {
      return /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/.test(fieldValueSecondary);
    },
    SaveNetwork: function(this: any) {
      var componentInstance = this;
      componentInstance.messageShowLoad = true;
      var flagValue = true;
      this.NetList[this.selectIndex].MacAddress = this.NetForm.getFieldValue("NetMAC");
      this.NetList[this.selectIndex].GateWay = this.NetForm.getFieldValue("GateWay");
      for (var numericValue = 0; numericValue < componentInstance.NetList.length; numericValue++) for (var numericValueSecondary = 0; numericValueSecondary < componentInstance.NetList[numericValue].IPv4.length; numericValueSecondary++) componentInstance.validateIP(componentInstance.NetList[numericValue].IPv4[numericValueSecondary].IP) && componentInstance.validateIP(componentInstance.NetList[numericValue].IPv4[numericValueSecondary].Mask) || (flagValue = false);
      if (!flagValue) return this.$error({
        title: componentInstance.$t("NetWork.SystemNetwork.IPError"),
        content: componentInstance.$t("NetWork.SystemNetwork.IPErrorContent")
      }), void (componentInstance.messageShowLoad = false);
      systemApi.saveSystemNetworkInfo(componentInstance.NetList).then(function(this: any, response?: any) {
        response.data.code == 0 ? (componentInstance.$message.success(componentInstance.$t("NetWork.SystemNetwork.SaveSuccess")), componentInstance.$confirm({
          title: componentInstance.$t("NetWork.SystemNetwork.RebootTips"),
          content: componentInstance.$t("NetWork.SystemNetwork.RebootContent"),
          okText: componentInstance.$t("NetWork.SystemNetwork.Reboot"),
          cancelText: componentInstance.$t("NetWork.SystemNetwork.RebootCancel"),
          onOk: function(this: any) {
            componentInstance.RebootSystemFunc();
          },
          onCancel: function(this: any) {},
          class: "test"
        })) : -4 == response.data.code ? componentInstance.$message.error(componentInstance.$t("NetWork.SystemNetwork.SaveARMFailed")) : componentInstance.$message.error(componentInstance.$t("NetWork.SystemNetwork.SaveFailed"));
      }).catch(function(this: any, itemValue?: any) {
        componentInstance.messageShowLoad = false;
        componentInstance.$message.error(componentInstance.$t("NetWork.SystemNetwork.SaveFailed"));
      }).finally(function(this: any) {
        componentInstance.messageShowLoad = false;
      });
    },
    DelList: function(this: any, fieldValue?: any) {
      this.IPList.splice(fieldValue, 1);
    },
    handleAdd: function(this: any) {
      this.IPList.push({
        IP: "192.168.1.2",
        Mask: "255.255.255.0"
      });
    },
    onOpenChange: function(this: any, entryValue?: any, dataValue?: any) {
      this.openKeys = entryValue;
      var value22Value = this.NetList[dataValue];
      this.selectIndex != dataValue && (this.NetList[this.selectIndex].MacAddress = this.NetForm.getFieldValue("NetMAC"), this.NetList[this.selectIndex].GateWay = this.NetForm.getFieldValue("GateWay"), this.NetList[this.selectIndex].IPv4 = this.IPList);
      this.IPList = this.NetList[dataValue].IPv4;
      this.NetForm.setFieldsValue({
        NetName: value22Value.Name,
        NetMAC: value22Value.MacAddress,
        GateWay: value22Value.GateWay
      });
      this.selectIndex = dataValue;
    },
    GetSystemNetwork: function(this: any) {
      var componentInstanceSecondary = this;
      componentInstanceSecondary.messageShowLoad = true;
      componentInstanceSecondary.NetList = [];
      systemApi.getSystemNetworkInfo().then(function(this: any, responseSecondary?: any) {
        if (responseSecondary.data.code == 0) {
          for (var numericValueTertiary = 0; numericValueTertiary < responseSecondary.data.list.length; numericValueTertiary++) {
            var numericValue3Value = responseSecondary.data.list[numericValueTertiary];
            null == numericValue3Value.IPv4 && (numericValue3Value.IPv4 = []);
            null == numericValue3Value.IPv6 && (numericValue3Value.IPv6 = []);
            componentInstanceSecondary.NetList.push(numericValue3Value);
          }
          componentInstanceSecondary.onOpenChange(componentInstanceSecondary.NetList[0].Name, 0);
          componentInstanceSecondary.$message.success(componentInstanceSecondary.$t("NetWork.SystemNetwork.GetSuccess"));
        } else componentInstanceSecondary.$message.error(componentInstanceSecondary.$t("NetWork.SystemNetwork.GetFailed"));
      }).catch(function(this: any, optionValue?: any) {
        componentInstanceSecondary.messageShowLoad = false;
        componentInstanceSecondary.$message.error(componentInstanceSecondary.$t("NetWork.SystemNetwork.GetFailed"));
      }).finally(function(this: any) {
        componentInstanceSecondary.messageShowLoad = false;
      });
    },
    RebootSystemFunc: function(this: any) {
      var componentInstanceTertiary = this;
      componentInstanceTertiary.messageShowLoad = true;
      systemApi.rebootSystem().then(function(this: any, responseTertiary?: any) {
        responseTertiary.data.code == 0 || -5 == responseTertiary.data.code ? componentInstanceTertiary.$message.success(componentInstanceTertiary.$t("NetWork.SystemNetwork.RebootSuccess")) : componentInstanceTertiary.$message.error(componentInstanceTertiary.$t("NetWork.SystemNetwork.RebootFailed"));
      }).catch(function(this: any, resultValue?: any) {
        componentInstanceTertiary.messageShowLoad = false;
        componentInstanceTertiary.$message.error(componentInstanceTertiary.$t("NetWork.SystemNetwork.GetFailed"));
      }).finally(function(this: any) {
        componentInstanceTertiary.messageShowLoad = false;
      });
    }
  },
  watch: {}
});
</script>
<style src="@/styles/views/system/SystemNetwork.css"></style>

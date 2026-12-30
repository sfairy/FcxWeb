<template>
<a-spin :spinning="messageShowLoad" tip="Loading..." style="padding: 1px">
  <div class="page-header-index-wide">
    <a-card :style="{height:'100%'}" :bordered="false" :bodyStyle="{padding:'16px 0',height:'100%'}">
      <div :class="{mobile:isMobile}" class="account-settings-info-main">
        <div class="account-settings-info-left">
          <a-menu :class="['avatar-menu']" :style="{border:'0',width:isMobile?'560px':'auto'}" :mode="isMobile?'horizontal':'inline'" type="inner">
          </a-menu>
        </div>
        <div class="account-settings-info-right">
          <div class="account-settings-info-view">
            <a-row gutter="16" type="flex" justify="center">
              <a-col :order="isMobile?2:1" md="24" lg="16">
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
                    <a-button v-auth="`add`" class="editable-add-btn" @click="handleAdd">
                      {{ " "+$t("NetWork.SystemNetwork.Add")+" " }}</a-button>
                      <a-table :columns="columns" :data-source="IPList" :pagination="false" :rowKey="function(rowKeyEvent,rowKeyEvent2){return rowKeyEvent2;}" bordered="">
                        <template v-for="(vforEvent, vforEvent2) in columns">
                          <template>
                            <span :key="vforEvent2">
                              {{ $t(vforEvent.slotName) }}</span>
                            </template>
                          </template>
                          <template #IP="slotScope">
                            <a-input v-model="record.IP" style="margin: -5px 0">
                            </a-input>
                          </template>
                          <template #Mask="slotScope">
                            <div>
                              <a-input v-model="record.Mask" style="margin: -5px 0">
                              </a-input>
                            </div>
                          </template>
                          <template #operation="slotScope">
                            <div class="editable-row-operations">
                              <span>
                                <a-popconfirm :title="$t('NetWork.SystemNetwork.SureDel')" v-auth="`delete`" @confirm="() => (DelList(slotScope.index))">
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

<script>import * as systemApi from "@/api/services/systemApi.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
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
    validateIP: function (value) {
      return /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/.test(value);
    },
    SaveNetwork: function () {
      var componentInstance = this;
      componentInstance.messageShowLoad = true;
      var flagValue = true;
      this.NetList[this.selectIndex].MacAddress = this.NetForm.getFieldValue("NetMAC");
      this.NetList[this.selectIndex].GateWay = this.NetForm.getFieldValue("GateWay");
      for (var numericValue = 0; numericValue < componentInstance.NetList.length; numericValue++) for (var numericValue2 = 0; numericValue2 < componentInstance.NetList[numericValue].IPv4.length; numericValue2++) componentInstance.validateIP(componentInstance.NetList[numericValue].IPv4[numericValue2].IP) && componentInstance.validateIP(componentInstance.NetList[numericValue].IPv4[numericValue2].Mask) || (flagValue = false);
      if (!flagValue) return this.$error({
        title: componentInstance.$t("NetWork.SystemNetwork.IPError"),
        content: componentInstance.$t("NetWork.SystemNetwork.IPErrorContent")
      }), void (componentInstance.messageShowLoad = false);
      systemApi.saveSystemNetworkInfo(componentInstance.NetList).then(function (response) {
        response.data.code == 0 ? (componentInstance.$message.success(componentInstance.$t("NetWork.SystemNetwork.SaveSuccess")), componentInstance.$confirm({
          title: componentInstance.$t("NetWork.SystemNetwork.RebootTips"),
          content: componentInstance.$t("NetWork.SystemNetwork.RebootContent"),
          okText: componentInstance.$t("NetWork.SystemNetwork.Reboot"),
          cancelText: componentInstance.$t("NetWork.SystemNetwork.RebootCancel"),
          onOk: function () {
            componentInstance.RebootSystemFunc();
          },
          onCancel: function () {},
          class: "test"
        })) : -4 == response.data.code ? componentInstance.$message.error(componentInstance.$t("NetWork.SystemNetwork.SaveARMFailed")) : componentInstance.$message.error(componentInstance.$t("NetWork.SystemNetwork.SaveFailed"));
      }).catch(function (itemValue) {
        componentInstance.messageShowLoad = false;
        componentInstance.$message.error(componentInstance.$t("NetWork.SystemNetwork.SaveFailed"));
      }).finally(function (currentValue) {
        componentInstance.messageShowLoad = false;
      });
    },
    DelList: function (fieldValue) {
      this.IPList.splice(fieldValue, 1);
    },
    handleAdd: function () {
      this.IPList.push({
        IP: "192.168.1.2",
        Mask: "255.255.255.0"
      });
    },
    onOpenChange: function (entryValue, dataValue) {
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
    GetSystemNetwork: function () {
      var componentInstance2 = this;
      componentInstance2.messageShowLoad = true;
      componentInstance2.NetList = [];
      systemApi.getSystemNetworkInfo().then(function (response2) {
        if (response2.data.code == 0) {
          for (var numericValue3 = 0; numericValue3 < response2.data.list.length; numericValue3++) {
            var numericValue3Value = response2.data.list[numericValue3];
            null == numericValue3Value.IPv4 && (numericValue3Value.IPv4 = []);
            null == numericValue3Value.IPv6 && (numericValue3Value.IPv6 = []);
            componentInstance2.NetList.push(numericValue3Value);
          }
          componentInstance2.onOpenChange(componentInstance2.NetList[0].Name, 0);
          componentInstance2.$message.success(componentInstance2.$t("NetWork.SystemNetwork.GetSuccess"));
        } else componentInstance2.$message.error(componentInstance2.$t("NetWork.SystemNetwork.GetFailed"));
      }).catch(function (optionValue) {
        componentInstance2.messageShowLoad = false;
        componentInstance2.$message.error(componentInstance2.$t("NetWork.SystemNetwork.GetFailed"));
      }).finally(function (inputValue) {
        componentInstance2.messageShowLoad = false;
      });
    },
    RebootSystemFunc: function () {
      var componentInstance3 = this;
      componentInstance3.messageShowLoad = true;
      systemApi.rebootSystem().then(function (response3) {
        response3.data.code == 0 || -5 == response3.data.code ? componentInstance3.$message.success(componentInstance3.$t("NetWork.SystemNetwork.RebootSuccess")) : componentInstance3.$message.error(componentInstance3.$t("NetWork.SystemNetwork.RebootFailed"));
      }).catch(function (resultValue) {
        componentInstance3.messageShowLoad = false;
        componentInstance3.$message.error(componentInstance3.$t("NetWork.SystemNetwork.GetFailed"));
      }).finally(function (selectedValue) {
        componentInstance3.messageShowLoad = false;
      });
    }
  },
  watch: {}
};</script>
<style src="@legacy-styles/chunks/chunk-29cd85f2.css"></style>

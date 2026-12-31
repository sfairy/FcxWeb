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

<script>import * as systemApi from "@/api/services/SystemApi";
import * as componentNormalizer from "@/utils/modules/ComponentNormalizer";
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
    validateIP: function (fieldValueSecondary) {
      return /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/.test(fieldValueSecondary);
    },
    SaveNetwork: function () {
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
      var componentInstanceSecondary = this;
      componentInstanceSecondary.messageShowLoad = true;
      componentInstanceSecondary.NetList = [];
      systemApi.getSystemNetworkInfo().then(function (responseSecondary) {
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
      }).catch(function (optionValue) {
        componentInstanceSecondary.messageShowLoad = false;
        componentInstanceSecondary.$message.error(componentInstanceSecondary.$t("NetWork.SystemNetwork.GetFailed"));
      }).finally(function (inputValue) {
        componentInstanceSecondary.messageShowLoad = false;
      });
    },
    RebootSystemFunc: function () {
      var componentInstanceTertiary = this;
      componentInstanceTertiary.messageShowLoad = true;
      systemApi.rebootSystem().then(function (responseTertiary) {
        responseTertiary.data.code == 0 || -5 == responseTertiary.data.code ? componentInstanceTertiary.$message.success(componentInstanceTertiary.$t("NetWork.SystemNetwork.RebootSuccess")) : componentInstanceTertiary.$message.error(componentInstanceTertiary.$t("NetWork.SystemNetwork.RebootFailed"));
      }).catch(function (resultValue) {
        componentInstanceTertiary.messageShowLoad = false;
        componentInstanceTertiary.$message.error(componentInstanceTertiary.$t("NetWork.SystemNetwork.GetFailed"));
      }).finally(function (selectedValue) {
        componentInstanceTertiary.messageShowLoad = false;
      });
    }
  },
  watch: {}
};</script>
<style>
.week-mode[data-v-0d9bfbe6]{overflow:hidden;-webkit-filter:invert(80%);filter:invert(80%)}.beauty-scroll[data-v-0d9bfbe6]{-ms-overflow-style:none;position:relative}.beauty-scroll[data-v-0d9bfbe6]::-webkit-scrollbar{width:3px;height:1px}.beauty-scroll[data-v-0d9bfbe6]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.beauty-scroll[data-v-0d9bfbe6]::-webkit-scrollbar-track{-webkit-box-shadow:inset 0 0 1px rgba(0,0,0,0);border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-0d9bfbe6],.ant-select-dropdown-menu[data-v-0d9bfbe6],.ant-select-tree[data-v-0d9bfbe6]{-ms-overflow-style:none}.ant-cascader-menu[data-v-0d9bfbe6]::-webkit-scrollbar,.ant-select-dropdown-menu[data-v-0d9bfbe6]::-webkit-scrollbar,.ant-select-tree[data-v-0d9bfbe6]::-webkit-scrollbar{width:3px;height:1px}.ant-cascader-menu[data-v-0d9bfbe6]::-webkit-scrollbar-thumb,.ant-select-dropdown-menu[data-v-0d9bfbe6]::-webkit-scrollbar-thumb,.ant-select-tree[data-v-0d9bfbe6]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.ant-cascader-menu[data-v-0d9bfbe6]::-webkit-scrollbar-track,.ant-select-dropdown-menu[data-v-0d9bfbe6]::-webkit-scrollbar-track,.ant-select-tree[data-v-0d9bfbe6]::-webkit-scrollbar-track{border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-0d9bfbe6]::-webkit-scrollbar-button,.ant-select-dropdown-menu[data-v-0d9bfbe6]::-webkit-scrollbar-button,.ant-select-tree[data-v-0d9bfbe6]::-webkit-scrollbar-button{display:none;width:0;height:0}.split-right[data-v-0d9bfbe6]:not(:last-child){border-right:1px solid rgba(98,98,98,.2)}.disabled[data-v-0d9bfbe6]{cursor:not-allowed;color:rgba(0,0,0,.25);pointer-events:none}#nprogress[data-v-0d9bfbe6]{pointer-events:none}#nprogress .bar[data-v-0d9bfbe6]{background:#13c2c2;position:fixed;z-index:1031;top:0;left:0;width:100%;height:2px}#nprogress .peg[data-v-0d9bfbe6]{display:block;position:absolute;right:0;width:100px;height:100%;-webkit-box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;opacity:1;-webkit-transform:rotate(3deg) translateY(-4px);transform:rotate(3deg) translateY(-4px)}#nprogress .spinner[data-v-0d9bfbe6]{display:block;position:fixed;z-index:1031;top:15px;right:15px}#nprogress .spinner-icon[data-v-0d9bfbe6]{width:18px;height:18px;-webkit-box-sizing:border-box;box-sizing:border-box;border:2px solid transparent;border-top-color:#13c2c2;border-left-color:#13c2c2;border-radius:50%;-webkit-animation:nprogress-spinner-0d9bfbe6 .4s linear infinite;animation:nprogress-spinner-0d9bfbe6 .4s linear infinite}.nprogress-custom-parent[data-v-0d9bfbe6]{overflow:hidden;position:relative}.nprogress-custom-parent #nprogress .bar[data-v-0d9bfbe6],.nprogress-custom-parent #nprogress .spinner[data-v-0d9bfbe6]{position:absolute}@-webkit-keyframes nprogress-spinner-0d9bfbe6{0%{-webkit-transform:rotate(0deg)}to{-webkit-transform:rotate(1turn)}}@keyframes nprogress-spinner-0d9bfbe6{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}}.editable-add-btn[data-v-0d9bfbe6]{margin-bottom:5px}.page-header-index-wide[data-v-0d9bfbe6]{padding:20px}.account-settings-info-main[data-v-0d9bfbe6]{width:100%;display:-webkit-box;display:-ms-flexbox;display:flex;height:100%;overflow:auto}.account-settings-info-main.mobile[data-v-0d9bfbe6]{display:block}.account-settings-info-main.mobile .account-settings-info-left[data-v-0d9bfbe6]{border-right:unset;border-bottom:1px solid #e8e8e8;width:100%;height:50px;overflow-x:auto;overflow-y:scroll}.account-settings-info-main.mobile .account-settings-info-right[data-v-0d9bfbe6]{padding:20px 40px}.account-settings-info-main .account-settings-info-left[data-v-0d9bfbe6]{border-right:1px solid #e8e8e8;width:224px}.account-settings-info-main .account-settings-info-right[data-v-0d9bfbe6]{-webkit-box-flex:1;-ms-flex:1 1;flex:1 1;padding:8px 40px}.account-settings-info-main .account-settings-info-right .account-settings-info-title[data-v-0d9bfbe6]{color:rgba(0,0,0,.85);font-size:20px;font-weight:500;line-height:28px;margin-bottom:12px}.account-settings-info-main .account-settings-info-right .account-settings-info-view[data-v-0d9bfbe6]{padding-top:12px}
</style>

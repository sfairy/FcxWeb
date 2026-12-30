<template>
<a-card>
  <a-space class="operator">
    <a-button type="primary" icon="plus" @click="addModel">
      {{ $t("dataModel.RESTFulData.AddModel") }}</a-button>
      <a-button type="default" icon="sync" :loading="refIconLoading" @click="(event215) => (refresh())">
        {{ $t("dataModel.refModel") }}</a-button>
      </a-space>
      <a-spin :spinning="messageShowLoad" tip="Loading..." style="padding: 1px">
        <a-table rowKey="key" :pagination="pagination" :columns="columns" :data-source="dataSource">
          <template v-for="(event235, event236) in columns">
            <template>
              <span :key="event236">
                {{ $t(event235.slotName) }}</span>
              </template>
            </template>
            <template #no="slotProps">
              {{ " "+(slotItem+1)+" " }}</template>
              <template #OPCUAConnectType="slotProps">
                <div>
                  <template v-if="1==slotProps">
                    <span>
                      {{ " "+$t("dataModel.opcuaModel.connectionTcp") }}</span>
                    </template>
                    <template v-else>
                      <template v-if="2==slotProps">
                        <span>
                          {{ " "+$t("dataModel.opcuaModel.connectionHttps") }}</span>
                        </template>
                        <template v-else>
                        </template>
                      </template>
                    </div>
                  </template>
                  <template #OPCUAAuthModes="slotProps">
                    <div>
                      <template v-if="1==slotProps">
                        <span>
                          {{ " "+$t("dataModel.opcuaModel.AuthenticationAnonymous") }}</span>
                        </template>
                        <template v-else>
                          <template v-if="2==slotProps">
                            <span>
                              {{ " "+$t("dataModel.opcuaModel.AuthenticationUserPassword") }}
                            </span>
                          </template>
                          <template v-else>
                            <template v-if="3==slotProps">
                              <span>
                                {{ " "+$t("dataModel.opcuaModel.AuthenticationCertificate") }}
                              </span>
                            </template>
                            <template v-else>
                            </template>
                          </template>
                        </template>
                      </div>
                    </template>
                    <template #action="slotProps">
                      <div>
                        <router-link to="" style="color: #13C2C2" @click.native="(event231) => (GoToEdit(slotIndex))">
                          <a-icon type="edit">
                          </a-icon>
                          {{ $t("dataModel.modelDetail") }}</router-link>
                          |
                          <router-link :to="&quot;/DeviceModel/VirtualDeviceData/&quot;.concat(slotIndex.key)" style="color: darkorange">
                            <a-icon type="unordered-list">
                            </a-icon>
                            {{ $t("dataModel.opcuaModel.NodeIDConfig") }}</router-link>
                            |
                            <a-popconfirm :title="$t(&quot;dataModel.deleteConfirm&quot;)" @confirm="(event233) => (deleteRecord(slotIndex.key))">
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
                      <a-modal :title="IsEdit?$t(&quot;dataModel.RESTFulData.EditModel&quot;):$t(&quot;dataModel.RESTFulData.AddModel&quot;)" v-model="AddVisible" @ok="onAddSubmit">
                        <a-form :form="RESTFulForm" :label-col="{span:6}" :wrapper-col="{span:15}">
                          <a-alert type="error" :closable="true" :message="error" showIcon="" v-show="error" style="margin-bottom: 24px">
                          </a-alert>
                          <a-form-item :label="$t(&quot;dataModel.RESTFulData.ModelName&quot;)">
                            <a-input autocomplete="autocomplete" v-decorator="[&quot;name&quot;,{rules:[{required:true,message:$t(&quot;dataModel.static.DataName&quot;),whitespace:true}]}]">
                            </a-input>
                          </a-form-item>
                          <a-form-item :label="$t(&quot;device.deviceConfigurationModelName&quot;)">
                            <a-select v-decorator="[&quot;configurationModel&quot;,{rules:[{required:false,message:$t(&quot;device.deviceConfigurationModelName&quot;)}]}]" @select="GetDisplayPage">
                            </a-select>
                          </a-form-item>
                          <a-form-item :label="$t(&quot;device.deviceConfigurationPageName&quot;)">
                            <a-select v-decorator="[&quot;configurationPageUUID&quot;,{rules:[{required:false,message:$t(&quot;device.deviceConfigurationPageName&quot;)}]}]">
                            </a-select>
                          </a-form-item>
                          <a-form-item :label="$t(&quot;dataModel.static.DataDec&quot;)">
                            <Mtextarea rows="4" :showWordLimit="true" maxLength="100" :autoSize="false" v-model="textAreValue" v-decorator="[&quot;description&quot;,{rules:[{required:true,message:$t(&quot;dataModel.static.DataDec&quot;)}]}]">
                            </Mtextarea>
                          </a-form-item>
                        </a-form>
                      </a-modal>
                    </a-card>
</template>

<script>import * as module_132 from "@/constants/modules/comp_daf8.js";
import * as module_133 from "@/constants/modules/456a.js";
import * as module_134 from "@/api/services/684f.js";
import * as module_136 from "@/utils/modules/2877.js";
import * as __inline_daf8 from "@/constants/modules/daf8.js";
import * as __inline_684f from "@/api/services/684f.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_07c9 from "@/constants/modules/07c9.js";
export default {
  name: "VirtualDeviceModel",
  data: function () {
    return {
      pagination: {
        pageSize: 15,
        showSizeChanger: true
      },
      RESTFulForm: this.$form.createForm(this),
      AddVisible: false,
      messageShowLoad: false,
      advanced: true,
      refIconLoading: false,
      columns: [{
        width: "10%",
        slotName: "dataModel.modelTableIndex",
        scopedSlots: {
          customRender: "no",
          title: "dataModel.modelTableIndex"
        },
        dataIndex: "no"
      }, {
        width: "20%",
        slotName: "dataModel.modelName",
        scopedSlots: {
          customRender: "modelName",
          title: "dataModel.modelName"
        },
        dataIndex: "modelName"
      }, {
        slotName: "dataModel.modelDec",
        width: "40%",
        scopedSlots: {
          customRender: "modelDec",
          title: "dataModel.modelDec"
        },
        dataIndex: "modelDec"
      }, {
        slotName: "dataModel.modelTableOpt",
        scopedSlots: {
          customRender: "action",
          title: "dataModel.modelTableOpt"
        }
      }],
      dataSource: [],
      configurationModel: [],
      displayPageList: [],
      IsEdit: false,
      EditUuid: "",
      selectedRows: [],
      textAreValue: "",
      error: ""
    };
  },
  authorize: {
    deleteRecord: "delete"
  },
  components: {
    Mtextarea: module_132.a
  },
  mounted: function () {},
  activated: function () {
    this._hasBeenActivated && (this.dataSource = [], this.getModelList());
    this._hasBeenActivated = true;
  },
  created: function () {
    this.getConfigurationModel();
    this.dataSource = [];
    this.getModelList();
  },
  methods: {
    addModel: function () {
      this.AddVisible = true;
      this.IsEdit = false;
      this.EditUuid = "";
      this.textAreValue = "";
      this.RESTFulForm.setFieldsValue({
        name: "",
        description: "",
        configurationModel: "",
        configurationPageUUID: ""
      });
    },
    GoToEdit: function (param147) {
      var vm148 = this;
      vm148.AddVisible = true;
      "" != param147.configUid && this.GetDisplayPage(param147.configUid);
      setTimeout(function () {
        vm148.IsEdit = true;
        vm148.EditUuid = param147.key;
        vm148.textAreValue = param147.modelDec;
        vm148.RESTFulForm.setFieldsValue({
          name: param147.modelName,
          description: param147.modelDec,
          configurationModel: param147.configUid,
          configurationPageUUID: param147.PageUUID
        });
      }, 500);
    },
    GetDisplayPage: function (param151) {
      var record152 = {
          muid: param151
        },
        vm153 = this;
      module_133.q(record152).then(function (param157) {
        if (vm153.displayPageList = [], param157.data.code == 0) {
          var local158 = param157.data.layer;
          if (local158.length > 0) for (var local159 = 0; local159 < local158.length; local159++) {
            var record160 = {};
            record160.label = local158[local159].PageName;
            record160.value = local158[local159].PageId;
            record160.pageType = local158[local159].PageType;
            record160.pageModelUuid = local158[local159].modelId;
            vm153.displayPageList.push(record160);
          }
        }
      });
    },
    getConfigurationModel: function () {
      this.configurationModel = [];
      var vm165 = this;
      module_133.p({
        DisplayType: 1
      }).then(function (param167) {
        var record168 = {};
        if (null != param167.data.list) {
          for (var local169 = 0; local169 < param167.data.list.length; local169++) {
            record168.name = param167.data.list[local169].name;
            record168.description = param167.data.list[local169].description;
            record168.uuid = param167.data.list[local169].displayUid;
            vm165.configurationModel.push(record168);
            record168 = {};
          }
        }
      });
    },
    onAddSubmit: function (param173) {
      var vm174 = this;
      param173.preventDefault();
      var vm175 = this;
      this.IsEdit ? this.RESTFulForm.validateFields(function (param179) {
        if (!param179) {
          vm174.messageShowLoad = true;
          var record180 = {
            uuid: vm175.EditUuid,
            data: {
              name: vm174.RESTFulForm.getFieldValue("name"),
              dec: vm174.RESTFulForm.getFieldValue("description"),
              configUid: vm174.RESTFulForm.getFieldValue("configurationModel"),
              PageUUID: vm174.RESTFulForm.getFieldValue("configurationPageUUID"),
              type: 480
            }
          };
          module_134.g(record180).then(function (param183) {
            vm175.messageShowLoad = false;
            param183.data.code == 200 ? vm175.$message.success(vm175.$t("dataModel.editSuccess"), 3) : vm175.$message.error(vm175.$t("dataModel.editFailed"), 3);
            vm175.getModelList();
            vm175.AddVisible = false;
          }).catch(function () {
            vm175.messageShowLoad = false;
            vm175.$message.error(vm175.$t("loginPage.serverError"), 3);
          });
        }
      }) : this.RESTFulForm.validateFields(function (param185) {
        if (!param185) {
          vm174.logging = true;
          var record186 = {
            name: vm174.RESTFulForm.getFieldValue("name"),
            dec: vm174.RESTFulForm.getFieldValue("description"),
            configUid: vm174.RESTFulForm.getFieldValue("configurationModel"),
            PageUUID: vm174.RESTFulForm.getFieldValue("configurationPageUUID"),
            type: 480
          };
          module_134.a(record186).then(function (param189) {
            vm175.messageShowLoad = false;
            param189.data.code == 2002 && vm175.$message.success(vm175.$t("dataModel.modelAddSuccess"), 3);
            vm175.AddVisible = false;
            vm175.getModelList();
          }).catch(function () {
            vm175.messageShowLoad = false;
            vm175.$message.error(vm175.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    refresh: function () {
      this.refIconLoading = true;
      this.getModelList();
    },
    getModelList: function () {
      this.dataSource = [];
      var vm191 = this;
      this.messageShowLoad = true;
      module_134.h({
        type: 480
      }).then(function (param193) {
        var record194 = {};
        if (vm191.refIconLoading = false, vm191.messageShowLoad = false, null != param193.data.list) {
          for (var local195 = 0; local195 < param193.data.list.length; local195++) {
            record194.key = param193.data.list[local195].uuid;
            record194.no = local195 + 1;
            record194.modelName = param193.data.list[local195].name;
            record194.modelDec = param193.data.list[local195].dec;
            record194.configUid = param193.data.list[local195].configUid;
            record194.PageUUID = param193.data.list[local195].PageUUID;
            vm191.dataSource.push(record194);
            record194 = {};
          }
        }
      }).catch(function () {
        vm191.messageShowLoad = false;
        vm191.$message.error(vm191.$t("loginPage.serverError"), 3);
      });
    },
    deleteRecord: function (param199) {
      var record200 = {
          uuid: param199
        },
        vm201 = this;
      module_134.f(record200).then(function (param205) {
        param205.data.code == 200 ? (vm201.dataSource = vm201.dataSource.filter(function (param207) {
          return param207.key !== param199;
        }), vm201.selectedRows = vm201.selectedRows.filter(function (param209) {
          return param209.key !== param199;
        })) : param205.data.code == 2004 && vm201.$message.error(vm201.$t("dataModel.modelBand"));
      });
    }
  }
};</script>
<style src="@/styles/chunks/chunk-5b3be599.css"></style>
<style src="@/styles/chunks/chunk-363712c6.css"></style>

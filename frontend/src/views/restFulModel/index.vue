<template>
<a-card>
  <a-space class="operator">
    <a-button type="primary" icon="plus" @click="addModel">
      {{ $t("dataModel.RESTFulData.AddModel") }}</a-button>
      <a-button type="default" icon="sync" :loading="refIconLoading" @click="(event87) => (refresh())">
        {{ $t("dataModel.refModel") }}</a-button>
      </a-space>
      <a-spin :spinning="messageShowLoad" tip="Loading..." style="padding: 1px">
        <a-table rowKey="key" :pagination="pagination" :columns="columns" :data-source="dataSource">
          <template v-for="(event107, event108) in columns">
            <template>
              <span :key="event108">
                {{ $t(event107.slotName) }}</span>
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
                        <router-link to="" style="color: #13C2C2" @click.native="(event103) => (GoToEdit(slotIndex))">
                          <a-icon type="edit">
                          </a-icon>
                          {{ $t("dataModel.modelDetail") }}</router-link>
                          |
                          <router-link :to="&quot;/DeviceModel/RestFulData/&quot;.concat(slotIndex.key)" style="color: darkorange">
                            <a-icon type="unordered-list">
                            </a-icon>
                            {{ $t("dataModel.opcuaModel.NodeIDConfig") }}</router-link>
                            |
                            <a-popconfirm :title="$t(&quot;dataModel.deleteConfirm&quot;)" @confirm="(event105) => (deleteRecord(slotIndex.key))">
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

<script>import * as module_4 from "@/constants/modules/comp_daf8.js";
import * as module_5 from "@/constants/modules/456a.js";
import * as module_6 from "@/api/services/1b23.js";
import * as module_8 from "@/utils/modules/2877.js";
import * as __inline_8448 from "@/api/services/8448.js";
import * as __inline_daf8 from "@/constants/modules/daf8.js";
import * as __inline_bb23 from "@/api/services/bb23.js";
import * as __inline_1b23 from "@/api/services/1b23.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_c679 from "@/constants/modules/c679.js";
export default {
  name: "RESTFulModel",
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
    Mtextarea: module_4.a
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
    GoToEdit: function (param19) {
      var vm20 = this;
      vm20.AddVisible = true;
      "" != param19.configUid && this.GetDisplayPage(param19.configUid);
      setTimeout(function () {
        vm20.IsEdit = true;
        vm20.EditUuid = param19.key;
        vm20.textAreValue = param19.modelDec;
        vm20.RESTFulForm.setFieldsValue({
          name: param19.modelName,
          description: param19.modelDec,
          configurationModel: param19.configUid,
          configurationPageUUID: param19.PageUUID
        });
      }, 500);
    },
    GetDisplayPage: function (param23) {
      var record24 = {
          muid: param23
        },
        vm25 = this;
      module_5.q(record24).then(function (param29) {
        if (vm25.displayPageList = [], param29.data.code == 0) {
          var local30 = param29.data.layer;
          if (local30.length > 0) for (var local31 = 0; local31 < local30.length; local31++) {
            var record32 = {};
            record32.label = local30[local31].PageName;
            record32.value = local30[local31].PageId;
            record32.pageType = local30[local31].PageType;
            record32.pageModelUuid = local30[local31].modelId;
            vm25.displayPageList.push(record32);
          }
        }
      });
    },
    getConfigurationModel: function () {
      this.configurationModel = [];
      var vm37 = this;
      module_5.p({
        DisplayType: 1
      }).then(function (param39) {
        var record40 = {};
        if (null != param39.data.list) {
          for (var local41 = 0; local41 < param39.data.list.length; local41++) {
            record40.name = param39.data.list[local41].name;
            record40.description = param39.data.list[local41].description;
            record40.uuid = param39.data.list[local41].displayUid;
            vm37.configurationModel.push(record40);
            record40 = {};
          }
        }
      });
    },
    onAddSubmit: function (param45) {
      var vm46 = this;
      param45.preventDefault();
      var vm47 = this;
      this.IsEdit ? this.RESTFulForm.validateFields(function (param51) {
        if (!param51) {
          vm46.messageShowLoad = true;
          var record52 = {
            uuid: vm47.EditUuid,
            data: {
              name: vm46.RESTFulForm.getFieldValue("name"),
              dec: vm46.RESTFulForm.getFieldValue("description"),
              configUid: vm46.RESTFulForm.getFieldValue("configurationModel"),
              PageUUID: vm46.RESTFulForm.getFieldValue("configurationPageUUID"),
              type: 5
            }
          };
          module_6.g(record52).then(function (param55) {
            vm47.messageShowLoad = false;
            param55.data.code == 200 ? vm47.$message.success(vm47.$t("dataModel.editSuccess"), 3) : vm47.$message.error(vm47.$t("dataModel.editFailed"), 3);
            vm47.getModelList();
            vm47.AddVisible = false;
          }).catch(function () {
            vm47.messageShowLoad = false;
            vm47.$message.error(vm47.$t("loginPage.serverError"), 3);
          });
        }
      }) : this.RESTFulForm.validateFields(function (param57) {
        if (!param57) {
          vm46.logging = true;
          var record58 = {
            name: vm46.RESTFulForm.getFieldValue("name"),
            dec: vm46.RESTFulForm.getFieldValue("description"),
            configUid: vm46.RESTFulForm.getFieldValue("configurationModel"),
            PageUUID: vm46.RESTFulForm.getFieldValue("configurationPageUUID"),
            type: 5
          };
          module_6.a(record58).then(function (param61) {
            vm47.messageShowLoad = false;
            param61.data.code == 2002 && vm47.$message.success(vm47.$t("dataModel.modelAddSuccess"), 3);
            vm47.AddVisible = false;
            vm47.getModelList();
          }).catch(function () {
            vm47.messageShowLoad = false;
            vm47.$message.error(vm47.$t("loginPage.serverError"), 3);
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
      var vm63 = this;
      this.messageShowLoad = true;
      module_6.h({
        type: 5
      }).then(function (param65) {
        var record66 = {};
        if (vm63.refIconLoading = false, vm63.messageShowLoad = false, null != param65.data.list) {
          for (var local67 = 0; local67 < param65.data.list.length; local67++) {
            record66.key = param65.data.list[local67].uuid;
            record66.no = local67 + 1;
            record66.modelName = param65.data.list[local67].name;
            record66.modelDec = param65.data.list[local67].dec;
            record66.configUid = param65.data.list[local67].configUid;
            record66.PageUUID = param65.data.list[local67].PageUUID;
            vm63.dataSource.push(record66);
            record66 = {};
          }
        }
      }).catch(function () {
        vm63.messageShowLoad = false;
        vm63.$message.error(vm63.$t("loginPage.serverError"), 3);
      });
    },
    deleteRecord: function (param71) {
      var record72 = {
          uuid: param71
        },
        vm73 = this;
      module_6.f(record72).then(function (param77) {
        param77.data.code == 200 ? (vm73.dataSource = vm73.dataSource.filter(function (param79) {
          return param79.key !== param71;
        }), vm73.selectedRows = vm73.selectedRows.filter(function (param81) {
          return param81.key !== param71;
        })) : param77.data.code == 2004 && vm73.$message.error(vm73.$t("dataModel.modelBand"));
      });
    }
  }
};</script>
<style src="@/styles/chunks/chunk-5ec96e96.css"></style>
<style src="@/styles/chunks/chunk-5df0c647.css"></style>

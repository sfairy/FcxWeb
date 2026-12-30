<template>
<div class="digital-twin-page">
  <a-card :loading="loading" :bordered="false" :title="$t(&quot;displayModel3D.DisplayList&quot;)" class="project-list digital-twin-list-card">
    <a slot="extra">
      <a-button type="primary" icon="plus" v-auth="`add`" @click="(event143) => { visible=true,isEditStatus=0; }">
        {{ " "+$t("displayModel3D.AddModel")+" " }}</a-button>
      </a>
      <a-list :grid="{gutter:16,column:3}" :dataSource="modelList" :pagination="pagination">
        <template #renderItem="slotProps">
          <a-list-item>
            <a-card id="display3dCard" hoverable="" class="digital-twin-card">
              <a-card-meta :title="slotProps.name" :description="slotProps.description">
              </a-card-meta>
              <template #cover>
                <vue-hover-mask>
                  <img :src="&quot;&quot;==slotProps.DisplayImage?&quot;/static/images/appDefaultCover.svg&quot;:slotProps.DisplayImage" class="digital-twin-cover"/>
                  <template #action>
                    <div class="digital-twin-upload-mask" @click="(event149) => (updateImageIndex(slotIndex))">
                      <a-upload progress="line" name="file" :multiple="true" :action="uploadDisPlayUrl+&quot;/&quot;+slotProps.uuid" :showUploadList="false" :beforeUpload="beforeUpload" @change="afterUpload">
                        <a-row>
                          <span class="digital-twin-upload-icon">
                            <a-icon type="upload">
                            </a-icon>
                          </span>
                        </a-row>
                        <a-row>
                          <span class="digital-twin-upload-text">
                            {{ $t("displayModel3D.UploadImage") }}</span>
                          </a-row>
                        </a-upload>
                      </div>
                    </template>
                  </vue-hover-mask>
                </template>
                <template #actions>
                  <router-link :to="&quot;/DisPlay3DEditor/&quot;.concat(slotProps.uuid)" target="_blank" v-auth="`edit`" class="digital-twin-action">
                    <a-icon type="form">
                    </a-icon>
                    {{ " "+$t("displayModel3D.ModelDesign") }}</router-link>
                    <router-link :to="&quot;/DisPlay3DRunApp/&quot;.concat(slotProps.uuid)" target="_blank" class="digital-twin-action">
                      <a-icon type="play-circle">
                      </a-icon>
                      {{ " "+$t("displayModel3D.modelRun") }}</router-link>
                      <a-dropdown>
                        <a class="ant-dropdown-link digital-twin-action digital-twin-action-muted" @click="(event159) => { event159.preventDefault(); }">
                          {{ " "+$t("displayModel3D.More")+" " }}
                          <a-icon type="down">
                          </a-icon>
                        </a>
                        <template #overlay>
                          <a-menu>
                            <a-menu-item>
                              <a v-auth="`edit`" style="color: #565c64; font-size: 13px" @click="(event151) => (ShowModelUser(slotProps.uuid))">
                                <icon-font type="icon-authority" style="color: #565c64; font-size: 15px">
                                </icon-font>
                                {{ " "+$t("displayModel3D.Auth") }}</a>
                              </a-menu-item>
                              <a-menu-item>
                                <a v-auth="`edit`" style="color: #565c64; font-size: 13px" @click="(event153) => (copyFn(&quot;/#/DisPlay3DRunApp/&quot;.concat(slotProps.uuid)))">
                                  <a-icon type="share-alt">
                                  </a-icon>
                                  {{ " "+$t("displayModel3D.ModelShare") }}</a>
                                </a-menu-item>
                                <a-menu-item>
                                  <a v-auth="`edit`" style="color: #565c64; font-size: 13px" @click="(event155) => (showEditModel(slotProps,slotIndex))">
                                    <a-icon type="edit">
                                    </a-icon>
                                    {{ " "+$t("displayModel3D.ModelEdit") }}</a>
                                  </a-menu-item>
                                  <a-menu-item>
                                    <a v-auth="`delete`" style="color: #565c64; font-size: 13px" @click="(event157) => (delModel(slotProps.uuid,slotIndex))">
                                      <a-icon type="delete">
                                      </a-icon>
                                      {{ " "+$t("displayModel3D.ModelDelete") }}</a>
                                    </a-menu-item>
                                  </a-menu>
                                </template>
                              </a-dropdown>
                            </template>
                          </a-card>
                        </a-list-item>
                      </template>
                    </a-list>
                  </a-card>
                  <a-modal :title="0===isEditStatus?$t(&quot;displayModel3D.AddModel&quot;):$t(&quot;displayModel3D.EditModelTitle&quot;)" v-model="visible">
                    <template>
                      <a-button type="primary" v-auth="0===isEditStatus?&quot;add&quot;:&quot;edit&quot;" @click="doWhat">
                        {{ " "+$t("displayModel3D.ModelSure")+" " }}</a-button>
                        <a-button @click="handleCancel">
                          {{ " "+$t("displayModel3D.ModelCancel")+" " }}</a-button>
                        </template>
                        <a-form :form="AddModelForm" :label-col="{span:3}" :wrapper-col="{span:18}">
                          <a-form-item :label="$t(&quot;displayModel3D.ModelName&quot;)">
                            <a-input v-decorator="[&quot;name&quot;,{rules:[{required:true,message:$t(&quot;displayModel3D.ModelName&quot;)}]}]">
                            </a-input>
                          </a-form-item>
                          <a-form-item :label="$t(&quot;displayModel3D.ModelDescription&quot;)">
                            <a-textarea v-decorator="[&quot;description&quot;,{rules:[{required:true,message:$t(&quot;displayModel3D.ModelDescription&quot;)}]}]">
                            </a-textarea>
                          </a-form-item>
                          <a-form-item :label="$t(&quot;displayModel3D.ModelDescription&quot;)" style="display: none">
                            <a-input v-decorator="[&quot;uuid&quot;,{rules:[{required:false}]}]">
                            </a-input>
                          </a-form-item>
                        </a-form>
                      </a-modal>
                      <a-modal footer="" width="620" wrapClassName="display-auth-transfer-modal" :title="$t(&quot;displayModel3D.AuthManage&quot;)" :bodyStyle="{height:&quot;450px&quot;}" v-model="addAuthVisible">
                        <a-transfer :listStyle="{height:&quot;400px&quot;,width:&quot;220px&quot;}" :titles="[$t(&quot;displayModel3D.UserList&quot;),$t(&quot;displayModel3D.AuthUserList&quot;)]" :data-source="UserList" show-search="" :filter-option="filterOption" :target-keys="targetKeys" :render="function(event165){return event165.title;}" @change="handleChange" @search="handleSearch">
                        </a-transfer>
                      </a-modal>
                    </div>
</template>

<script>import * as module_4 from "@/constants/modules/456a.js";
import * as module_5 from "@/constants/modules/comp_c2f7.js";
import * as module_6 from "@/constants/routes.js";
import * as module_7 from "@/constants/modules/93d6.js";
import * as module_9 from "@/utils/modules/2877.js";
import * as __inline_c2f7 from "@/constants/modules/c2f7.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_e3249 from "@/constants/modules/e3249.js";
export default {
  name: "ISM3DAppList",
  data: function () {
    return {
      editIndex: 0,
      isEditStatus: 0,
      UserList: [],
      mockData: [],
      targetKeys: [],
      selectDisplayUuid: "",
      showSearch: true,
      addAuthVisible: false,
      AddModelForm: this.$form.createForm(this),
      loading: false,
      uploadDisPlayUrl: module_6.DISPLAYIMAGEUPLOAD,
      visible: false,
      listIndex: -1,
      pagination: {
        hideOnSinglePage: true,
        showQuickJumper: true,
        pageSize: 3
      },
      modelList: []
    };
  },
  components: {
    VueHoverMask: module_5.a
  },
  authorize: {
    addModel: "add",
    editModel: "edit",
    showEditModel: "edit",
    ShowModelUser: "edit",
    AddModelUser: "edit",
    DelModelUser: "edit",
    delModel: "delete"
  },
  created: function () {
    this.modelList = [];
    this.SystemUserList();
    this.getModelList();
  },
  activated: function () {
    this._hasBeenActivated && (this.modelList = [], this.SystemUserList(), this.getModelList());
    this._hasBeenActivated = true;
  },
  methods: {
    filterOption: function (param21, param22) {
      return param22.description.indexOf(param21) > -1;
    },
    handleChange: function (param25, param26, param27) {
      this.targetKeys = [];
      for (var list28 = [], local29 = 0; local29 < param27.length; local29++) for (var local30 = 0; local30 < this.UserList.length; local30++) param27[local29] == this.UserList[local30].key && list28.push(this.UserList[local30]);
      "right" == param26 ? this.AddModelUser(list28) : "left" == param26 && this.DelModelUser(list28);
      this.targetKeys = param25;
    },
    ShowModelUser: function (param37) {
      this.targetKeys = [];
      this.selectDisplayUuid = param37;
      this.addAuthVisible = true;
      this.GetDisplayModelUser();
    },
    handleSearch: function (param39, param40) {},
    updateImageIndex: function (param43) {
      this.listIndex = param43;
    },
    beforeUpload: function () {
      this.$message.loading({
        content: this.$t("configComponent.uploading"),
        duration: 0
      });
    },
    SystemUserList: function () {
      var vm45 = this;
      vm45.UserList = [];
      module_7.h().then(function (param47) {
        if (param47.data.code == 0) { var localUserList = param47.data.List || param47.data.list || []; for (var local48 = 0; local48 < localUserList.length; local48++) {
          var record49 = {
            key: local48.toString(),
            title: localUserList[local48].name,
            uuid: localUserList[local48].uuid,
            Username: localUserList[local48].Username,
            chosen: 2 * Math.random() > 1
          };
          vm45.UserList.push(record49);
        } }
      }).finally(function () {
        vm45.messageShowLoad = false;
        vm45.refIconLoading = false;
      });
    },
    copyFn: function (param53) {
      param53 = location.protocol + "//" + location.hostname + ":" + location.port + param53;
      var local54 = document.createElement("input");
      local54.setAttribute("value", param53);
      document.body.appendChild(local54);
      local54.select();
      try {
        document.execCommand("copy") && (document.body.removeChild(local54), this.$message.success(this.$t("device.CopySuccess")));
      } catch (local57) {
        this.$message.error(this.$t("device.CopyFailed"));
      }
    },
    afterUpload: function (param59) {
      if ("done" === param59.file.status) {
        var local60 = param59.file.response;
        this.$message.destroy();
        local60.Code == 200 ? (this.modelList[this.listIndex].DisplayImage = local60.Path, this.$message.success(this.$t("component.systemImageModel.uploadSuccess"))) : this.$message.error(this.$t("component.systemImageModel.uploadFailed"));
      }
    },
    doWhat: function (param63) {
      this.isEditStatus == 0 ? this.addModel(param63) : this.editModel();
    },
    addModel: function (param65) {
      var vm66 = this;
      param65.preventDefault();
      this.AddModelForm.validateFields(function (param69) {
        if (!param69) {
          var record70 = {
              name: vm66.AddModelForm.getFieldValue("name"),
              description: vm66.AddModelForm.getFieldValue("description"),
              DisplayType: 2
            },
            local71 = vm66;
          module_4.m(record70).then(function (param75) {
            param75.data.code == 4002 ? (local71.getModelList(), local71.visible = false, local71.$message.success(local71.$t("displayModel3D.AddModelSuccess"), 3)) : param75.data.code == 4001 ? local71.$message.error(local71.$t("displayModel3D.ModelExist"), 3) : param75.data.code == 4003 ? local71.$message.error(local71.$t("displayModel3D.AddModelFailed"), 3) : param75.data.code == 4005 && local71.$message.error(local71.$t("displayModel3D.AppOutCount"), 3);
          });
        }
      });
    },
    showEditModel: function (param77, param78) {
      this.visible = true;
      this.isEditStatus = 1;
      this.editIndex = param78;
      var vm79 = this;
      setTimeout(function () {
        vm79.AddModelForm.setFieldsValue({
          name: param77.name,
          uuid: param77.uuid,
          description: param77.description
        });
      }, 300);
    },
    editModel: function () {
      var vm83 = this;
      this.AddModelForm.validateFields(function (param85) {
        if (!param85) {
          var record86 = {
              uuid: vm83.AddModelForm.getFieldValue("uuid"),
              updateData: {
                name: vm83.AddModelForm.getFieldValue("name"),
                description: vm83.AddModelForm.getFieldValue("description")
              }
            },
            local87 = vm83;
          module_4.o(record86).then(function (param91) {
            if (param91.data.code == 200) {
              local87.visible = false;
              for (var local92 = 0; local92 < local87.modelList.length; local92++) if (local87.modelList[local92].uuid == record86.uuid) {
                local87.modelList[local92].name = record86.updateData.name;
                local87.modelList[local92].description = record86.updateData.description;
                break;
              }
              local87.$message.success(local87.$t("displayModel3D.EditModelSuccess"), 3);
            } else param91.data.code == 4001 ? local87.$message.error(local87.$t("displayModel3D.ModelExist"), 3) : param91.data.code == 500 && local87.$message.error(local87.$t("displayModel3D.EditModelFailed"), 3);
          });
        }
      });
    },
    DelModelUser: function (param95) {
      for (var vm96 = this, list97 = [], local98 = 0; local98 < param95.length; local98++) list97.push(param95[local98].uuid);
      var record99 = {
        displayuuid: this.selectDisplayUuid,
        users: list97
      };
      module_4.c(record99).finally(function () {
        vm96.messageShowLoad = false;
        vm96.refIconLoading = false;
      });
    },
    AddModelUser: function (param105) {
      var vm106 = this,
        record107 = {
          displayuuid: this.selectDisplayUuid,
          users: param105
        };
      module_4.b(record107).finally(function () {
        vm106.messageShowLoad = false;
        vm106.refIconLoading = false;
      });
    },
    GetDisplayModelUser: function () {
      var vm111 = this,
        record112 = {
          displayuuid: this.selectDisplayUuid
        };
      module_4.k(record112).then(function (param115) {
        if (param115.data.code == 200) {
          for (var local116 = 0; local116 < (param115.data.List || []).length; local116++) for (var local117 = 0; local117 < vm111.UserList.length; local117++) (param115.data.List || [])[local116].suuid == vm111.UserList[local117].uuid && vm111.targetKeys.push(vm111.UserList[local117].key);
        }
      }).finally(function () {
        vm111.messageShowLoad = false;
        vm111.refIconLoading = false;
      });
    },
    delModel: function (param121, param122) {
      var vm123 = this;
      this.$confirm({
        title: vm123.$t("displayModel3D.DelModelConfirm"),
        okText: vm123.$t("displayModel3D.ConfirmOk"),
        onOk: function () {
          var record127 = {
            displayUid: param121
          };
          module_4.n(record127).then(function (param129) {
            param129.data.code == 200 ? (vm123.getModelList(), vm123.$message.success(vm123.$t("displayModel3D.DelModelSuccess"), 3)) : param129.data.code == 2004 ? vm123.$message.error(vm123.$t("displayModel3D.modelHavedBind"), 3) : vm123.$message.error(vm123.$t("displayModel3D.DelModelFailed"), 3);
          });
        },
        cancelText: vm123.$t("displayModel3D.ConfirmCancel"),
        onCancel: function () {}
      });
    },
    handleCancel: function () {
      this.visible = false;
    },
    getModelList: function () {
      this.modelList = [];
      var vm131 = this;
      this.loading = true;
      module_4.p({
        DisplayType: 2
      }).then(function (param133) {
        if (null != param133.data.list) for (var local134 = 0; local134 < param133.data.list.length; local134++) {
          var record135 = {};
          record135.name = param133.data.list[local134].name;
          record135.description = param133.data.list[local134].description;
          record135.uuid = param133.data.list[local134].displayUid;
          "" == param133.data.list[local134].DisplayImage ? record135.DisplayImage = "" : record135.DisplayImage = param133.data.list[local134].DisplayImage;
          vm131.modelList.push(record135);
          record135 = {};
        }
        vm131.loading = false;
      });
    }
  }
};</script>
<style src="@/styles/chunks/chunk-4647540c.css"></style>
<style src="@/styles/chunks/chunk-529d74c6.css"></style>

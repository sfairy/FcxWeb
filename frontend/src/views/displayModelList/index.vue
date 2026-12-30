<template>
<div class="display-model-page">
  <a-card :loading="loading" :bordered="false" :title="$t(&quot;displayModel.DisplayList&quot;)" class="project-list display-model-list-card">
    <a slot="extra">
      <a-button type="primary" icon="plus" v-auth="`add`" @click="(event205) => { visible=true,isEditStatus=0; }">
        {{ " "+$t("displayModel.AddModel")+" " }}</a-button>
      </a>
      <a-list :grid="{gutter:16,column:3}" :dataSource="modelList" :pagination="pagination">
        <template #renderItem="slotProps">
          <a-list-item>
            <a-card id="displayCard" hoverable="" class="display-model-card">
              <a-card-meta :title="slotProps.name" :description="slotProps.description">
              </a-card-meta>
              <template #cover>
                <vue-hover-mask>
                  <img :src="&quot;&quot;==slotProps.DisplayImage?&quot;/static/images/appDefaultCover.svg&quot;:slotProps.DisplayImage" class="display-model-cover"/>
                  <template #action>
                    <div class="display-model-upload-mask" @click="(event211) => (updateImageIndex(slotIndex))">
                      <a-upload progress="line" name="file" :multiple="true" :action="uploadDisPlayUrl+&quot;/&quot;+slotProps.uuid" :showUploadList="false" :beforeUpload="beforeUpload" @change="afterUpload">
                        <a-row>
                          <span class="display-model-upload-icon">
                            <a-icon type="upload">
                            </a-icon>
                          </span>
                        </a-row>
                        <a-row>
                          <span class="display-model-upload-text">
                            {{ $t("displayModel.UploadImage") }}</span>
                          </a-row>
                        </a-upload>
                      </div>
                    </template>
                  </vue-hover-mask>
                </template>
                <template #actions>
                  <router-link :to="&quot;/DisPlayEditor/&quot;.concat(slotProps.uuid)" target="_blank" v-auth="`edit`" class="display-model-action">
                    <a-icon type="form">
                    </a-icon>
                    {{ " "+$t("displayModel.ModelDesign") }}</router-link>
                    <router-link :to="&quot;/AppRun/&quot;.concat(slotProps.uuid)" target="_blank" class="display-model-action">
                      <a-icon type="play-circle">
                      </a-icon>
                      {{ " "+$t("displayModel.modelRun") }}</router-link>
                      <a-dropdown>
                        <a class="ant-dropdown-link display-model-action display-model-action-muted" @click="(event223) => { event223.preventDefault(); }">
                          {{ " "+$t("displayModel.More")+" " }}
                          <a-icon type="down">
                          </a-icon>
                        </a>
                        <template #overlay>
                          <a-menu>
                            <a-menu-item>
                              <a v-auth="`edit`" style="color: #565c64; font-size: 13px" @click="(event213) => (ShowModelUser(slotProps.uuid))">
                                <icon-font type="icon-authority" style="color: #565c64; font-size: 15px">
                                </icon-font>
                                {{ " "+$t("displayModel.Auth") }}</a>
                              </a-menu-item>
                              <a-menu-item>
                                <a v-auth="`edit`" style="color: #565c64; font-size: 13px" @click="(event215) => (copyFn(&quot;/#/AppRun/&quot;.concat(slotProps.uuid)))">
                                  <a-icon type="share-alt">
                                  </a-icon>
                                  {{ " "+$t("displayModel.ModelShare") }}</a>
                                </a-menu-item>
                                <a-menu-item>
                                  <a v-auth="`edit`" style="color: #565c64; font-size: 13px" @click="(event217) => (openRuntimeDownloadModal(slotProps))">
                                    <a-icon type="download">
                                    </a-icon>
                                    下载</a>
                                  </a-menu-item>
                                  <a-menu-item>
                                    <a v-auth="`edit`" style="color: #565c64; font-size: 13px" @click="(event219) => (showEditModel(slotProps,slotIndex))">
                                      <a-icon type="edit">
                                      </a-icon>
                                      {{ " "+$t("displayModel.ModelEdit") }}</a>
                                    </a-menu-item>
                                    <a-menu-item>
                                      <a v-auth="`delete`" style="color: #565c64; font-size: 13px" @click="(event221) => (delModel(slotProps.uuid,slotIndex))">
                                        <a-icon type="delete">
                                        </a-icon>
                                        {{ " "+$t("displayModel.ModelDelete") }}</a>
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
                    <a-modal :title="$t(&quot;displayModel.AddModel&quot;)" v-model="visible">
                      <template>
                        <a-button type="primary" v-auth="0===isEditStatus?&quot;add&quot;:&quot;edit&quot;" @click="doWhat">
                          {{ " "+$t("displayModel.ModelSure")+" " }}</a-button>
                          <a-button @click="handleCancel">
                            {{ " "+$t("displayModel.ModelCancel")+" " }}</a-button>
                          </template>
                          <a-form :form="AddModelForm" :label-col="{span:3}" :wrapper-col="{span:18}">
                            <a-form-item :label="$t(&quot;displayModel.ModelName&quot;)">
                              <a-input v-decorator="[&quot;name&quot;,{rules:[{required:true,message:$t(&quot;displayModel.ModelName&quot;)}]}]">
                              </a-input>
                            </a-form-item>
                            <a-form-item :label="$t(&quot;displayModel.ModelDescription&quot;)">
                              <a-textarea v-decorator="[&quot;description&quot;,{rules:[{required:true,message:$t(&quot;displayModel.ModelDescription&quot;)}]}]">
                              </a-textarea>
                            </a-form-item>
                            <a-form-item :label="$t(&quot;displayModel.ModelDescription&quot;)" style="display: none">
                              <a-input v-decorator="[&quot;uuid&quot;,{rules:[{required:false}]}]">
                              </a-input>
                            </a-form-item>
                          </a-form>
                        </a-modal>
                        <a-modal footer="" width="620" wrapClassName="display-auth-transfer-modal" :title="$t(&quot;displayModel.AuthManage&quot;)" :bodyStyle="{height:&quot;450px&quot;}" v-model="addAuthVisible">
                          <a-transfer :listStyle="{height:&quot;400px&quot;,width:&quot;220px&quot;}" :titles="[$t(&quot;displayModel.UserList&quot;),$t(&quot;displayModel.AuthUserList&quot;)]" :data-source="UserList" show-search="" :filter-option="filterOption" :target-keys="targetKeys" :render="function(event229){return event229.title;}" @change="handleChange" @search="handleSearch">
                          </a-transfer>
                        </a-modal>
                        <a-modal title="下载到LVGL运行时" :confirm-loading="runtimeDownloading" ok-text="下载/升级" cancel-text="取消" width="720px" v-model="runtimeDownloadVisible" @ok="downloadRuntimeApp">
                          <a-form :label-col="{span:4}" :wrapper-col="{span:18}">
                            <a-form-item label="运行账号">
                              <a-input placeholder="请输入已授权当前应用的用户名" v-model="runtimeCredential.username">
                              </a-input>
                            </a-form-item>
                            <a-form-item label="运行密码">
                              <a-input-password placeholder="请输入运行账号密码" v-model="runtimeCredential.password">
                              </a-input-password>
                            </a-form-item>
                            <a-form-item label="目标板子">
                              <a-button size="small" icon="reload" :loading="runtimeSearching" @click="discoverRuntimeDevices">
                                重新搜索</a-button>
                                <span class="runtime-download-hint">
                                  可选择一块或多块在线板子</span>
                                </a-form-item>
                              </a-form>
                              <a-table size="small" rowKey="ip" :pagination="false" :loading="runtimeSearching" :columns="runtimeDeviceColumns" :dataSource="runtimeDevices" :row-selection="{selectedRowKeys:runtimeSelectedKeys,onChange:onRuntimeDeviceSelect}">
                              </a-table>
                            </a-modal>
                          </div>
</template>

<script>import * as module_22 from "@/constants/modules/456a.js";
import * as module_23 from "@/constants/modules/comp_c2f7.js";
import * as module_24 from "@/constants/routes.js";
import * as module_25 from "@/constants/modules/93d6.js";
import * as module_27 from "@/utils/modules/2877.js";
import * as __inline_c2f7 from "@/constants/modules/c2f7.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_2961 from "@/constants/modules/2961.js";
export default {
  name: "DisplayModelList",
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
      runtimeDownloadVisible: false,
      runtimeSearching: false,
      runtimeDownloading: false,
      runtimeDownloadApp: null,
      runtimeDevices: [],
      runtimeSelectedKeys: [],
      runtimeCredential: {
        username: "",
        password: ""
      },
      runtimeDeviceColumns: [{
        title: "名称",
        dataIndex: "name"
      }, {
        title: "IP",
        dataIndex: "ip"
      }, {
        title: "版本",
        dataIndex: "version"
      }, {
        title: "类型",
        dataIndex: "device"
      }],
      AddModelForm: this.$form.createForm(this),
      loading: false,
      uploadDisPlayUrl: module_24.DISPLAYIMAGEUPLOAD,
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
    VueHoverMask: module_23.a
  },
  authorize: {
    addModel: "add",
    editModel: "edit",
    showEditModel: "edit",
    ShowModelUser: "edit",
    AddModelUser: "edit",
    DelModelUser: "edit",
    openRuntimeDownloadModal: "edit",
    downloadRuntimeApp: "edit",
    delModel: "delete"
  },
  mounted: function () {},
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
    filterOption: function (param39, param40) {
      return param40.description.indexOf(param39) > -1;
    },
    handleChange: function (param43, param44, param45) {
      this.targetKeys = [];
      for (var list46 = [], local47 = 0; local47 < param45.length; local47++) for (var local48 = 0; local48 < this.UserList.length; local48++) param45[local47] == this.UserList[local48].key && list46.push(this.UserList[local48]);
      "right" == param44 ? this.AddModelUser(list46) : "left" == param44 && this.DelModelUser(list46);
      this.targetKeys = param43;
    },
    ShowModelUser: function (param55) {
      this.targetKeys = [];
      this.selectDisplayUuid = param55;
      this.addAuthVisible = true;
      this.GetDisplayModelUser();
    },
    handleSearch: function (param57, param58) {},
    updateImageIndex: function (param61) {
      this.listIndex = param61;
    },
    beforeUpload: function () {
      this.$message.loading({
        content: this.$t("dataModel.opcuaModel.ImportNodeIDLoading"),
        duration: 0
      });
    },
    SystemUserList: function () {
      var vm63 = this;
      vm63.UserList = [];
      this.messageShowLoad = true;
      module_25.h().then(function (param65) {
        if (param65.data.code == 0) for (var local66 = 0; local66 < param65.data.List.length; local66++) {
          var record67 = {
            key: local66.toString(),
            title: param65.data.List[local66].name,
            uuid: param65.data.List[local66].uuid,
            Username: param65.data.List[local66].Username,
            chosen: 2 * Math.random() > 1
          };
          vm63.UserList.push(record67);
        }
      }).finally(function (param71) {
        vm63.messageShowLoad = false;
        vm63.refIconLoading = false;
      });
    },
    copyFn: function (param73) {
      param73 = location.protocol + "//" + location.hostname + ":" + location.port + param73;
      var local74 = document.createElement("input");
      local74.setAttribute("value", param73);
      document.body.appendChild(local74);
      local74.select();
      try {
        document.execCommand("copy") && (document.body.removeChild(local74), this.$message.success(this.$t("device.CopySuccess")));
      } catch (local77) {
        this.$message.error(this.$t("device.CopyFailed"));
      }
    },
    openRuntimeDownloadModal: function (param79) {
      this.runtimeDownloadApp = param79;
      this.runtimeDownloadVisible = true;
      this.discoverRuntimeDevices();
    },
    discoverRuntimeDevices: function () {
      var vm81 = this;
      this.runtimeSearching = true;
      module_22.a({}).then(function (param83) {
        var local84 = param83.data.devices || param83.data.Devices || [];
        vm81.runtimeDevices = local84;
        var local85 = local84.map(function (param89) {
          return param89.ip;
        });
        vm81.runtimeSelectedKeys = vm81.runtimeSelectedKeys.filter(function (param91) {
          return -1 !== local85.indexOf(param91);
        });
        local84.length === 1 && vm81.runtimeSelectedKeys.length === 0 && (vm81.runtimeSelectedKeys = [local84[0].ip]);
        local84.length === 0 && vm81.$message.warning("未搜索到在线的LVGL运行时板子", 3);
      }).catch(function () {
        vm81.$message.error("搜索LVGL运行时板子失败", 3);
      }).finally(function () {
        vm81.runtimeSearching = false;
      });
    },
    onRuntimeDeviceSelect: function (param93) {
      this.runtimeSelectedKeys = param93;
    },
    downloadRuntimeApp: function () {
      if (this.runtimeDownloadApp && this.runtimeDownloadApp.uuid) {
        var local95 = this.runtimeSelectedKeys.slice();
        if (local95.length !== 0) {
          if (this.runtimeCredential.username && this.runtimeCredential.password) {
            var vm96 = this,
              local97 = this.$store && this.$store.state && this.$store.state.setting && this.$store.state.setting.lang || "CN",
              local98 = local95.map(function (param103) {
                return module_22.j({
                  displayUid: vm96.runtimeDownloadApp.uuid,
                  targetIp: param103,
                  username: vm96.runtimeCredential.username,
                  password: vm96.runtimeCredential.password,
                  language: local97
                });
              });
            this.runtimeDownloading = true;
            this.$message.loading({
              content: "正在下载/升级LVGL运行时...",
              duration: 0
            });
            Promise.all(local98).then(function (param105) {
              vm96.$message.destroy();
              var local106 = param105.find(function (param109) {
                return param109.data.code != 200;
              });
              local106 ? vm96.$message.error(local106.data.msg || "下载/升级LVGL运行时失败", 3) : (vm96.runtimeDownloadVisible = false, vm96.$message.success("已下载/升级LVGL运行时", 3));
            }).catch(function () {
              vm96.$message.destroy();
              vm96.$message.error("下载/升级LVGL运行时失败", 3);
            }).finally(function () {
              vm96.runtimeDownloading = false;
            });
          } else this.$message.error("请输入运行账号和密码", 3);
        } else this.$message.error("请选择要下载的LVGL运行时板子", 3);
      } else this.$message.error("请选择要下载的应用", 3);
    },
    afterUpload: function (param111) {
      if ("done" === param111.file.status) {
        var local112 = param111.file.response;
        this.$message.destroy();
        local112.Code == 200 ? (this.modelList[this.listIndex].DisplayImage = local112.Path, this.$message.success(this.$t("component.systemImageModel.uploadSuccess"))) : this.$message.error(this.$t("component.systemImageModel.uploadFailed"));
      }
    },
    doWhat: function (param115) {
      this.isEditStatus == 0 ? this.addModel(param115) : this.editModel();
    },
    addModel: function (param117) {
      var vm118 = this;
      param117.preventDefault();
      this.AddModelForm.validateFields(function (param121) {
        if (!param121) {
          var record122 = {
              name: vm118.AddModelForm.getFieldValue("name"),
              description: vm118.AddModelForm.getFieldValue("description"),
              DisplayType: 1
            },
            local123 = vm118;
          module_22.m(record122).then(function (param127) {
            param127.data.code == 4002 ? (local123.getModelList(), local123.visible = false, local123.$message.success(local123.$t("displayModel.AddModelSuccess"), 3)) : param127.data.code == 4001 ? local123.$message.error(local123.$t("displayModel.ModelExist"), 3) : param127.data.code == 4003 ? local123.$message.error(local123.$t("displayModel.AddModelFailed"), 3) : param127.data.code == 4005 && local123.$message.error(local123.$t("displayModel.AppOutCount"), 3);
          });
        }
      });
    },
    showEditModel: function (param129, param130) {
      this.visible = true;
      this.isEditStatus = 1;
      this.editIndex = param130;
      var vm131 = this;
      setTimeout(function () {
        vm131.AddModelForm.setFieldsValue({
          name: param129.name,
          uuid: param129.uuid,
          description: param129.description
        });
      }, 300);
    },
    editModel: function () {
      var vm135 = this;
      this.AddModelForm.validateFields(function (param137) {
        if (!param137) {
          var record138 = {
              uuid: vm135.AddModelForm.getFieldValue("uuid"),
              updateData: {
                name: vm135.AddModelForm.getFieldValue("name"),
                description: vm135.AddModelForm.getFieldValue("description")
              }
            },
            local139 = vm135;
          module_22.o(record138).then(function (param143) {
            if (param143.data.code == 200) {
              local139.visible = false;
              for (var local144 = 0; local144 < local139.modelList.length; local144++) if (local139.modelList[local144].uuid == record138.uuid) {
                local139.modelList[local144].name = record138.updateData.name;
                local139.modelList[local144].description = record138.updateData.description;
                break;
              }
              local139.$message.success(local139.$t("displayModel.EditModelSuccess"), 3);
            } else param143.data.code == 4001 ? local139.$message.error(local139.$t("displayModel.ModelExist"), 3) : param143.data.code == 500 && local139.$message.error(local139.$t("displayModel.EditModelFailed"), 3);
          });
        }
      });
    },
    DelModelUser: function (param147) {
      var vm148 = this,
        list149 = [];
      this.messageShowLoad = true;
      for (var local150 = 0; local150 < param147.length; local150++) list149.push(param147[local150].uuid);
      var record151 = {
        displayuuid: this.selectDisplayUuid,
        users: list149
      };
      module_22.c(record151).finally(function (param157) {
        vm148.messageShowLoad = false;
        vm148.refIconLoading = false;
      });
    },
    AddModelUser: function (param159) {
      var vm160 = this,
        record161 = {
          displayuuid: this.selectDisplayUuid,
          users: param159
        };
      this.messageShowLoad = true;
      module_22.b(record161).finally(function (param165) {
        vm160.messageShowLoad = false;
        vm160.refIconLoading = false;
      });
    },
    GetDisplayModelUser: function (param167) {
      var vm168 = this,
        record169 = {
          displayuuid: this.selectDisplayUuid
        };
      this.messageShowLoad = true;
      module_22.k(record169).then(function (param173) {
        if (param173.data.code == 200) {
          for (var local174 = 0; local174 < param173.data.List.length; local174++) for (var local175 = 0; local175 < vm168.UserList.length; local175++) param173.data.List[local174].suuid == vm168.UserList[local175].uuid && vm168.targetKeys.push(vm168.UserList[local175].key);
        }
      }).finally(function (param179) {
        vm168.messageShowLoad = false;
        vm168.refIconLoading = false;
      });
    },
    delModel: function (param181, param182) {
      var vm183 = this;
      this.$confirm({
        title: vm183.$t("displayModel.DelModelConfirm"),
        okText: vm183.$t("displayModel.ConfirmOk"),
        onOk: function () {
          var record187 = {
            displayUid: param181
          };
          module_22.n(record187).then(function (param189) {
            param189.data.code == 200 ? (vm183.getModelList(), vm183.$message.success(vm183.$t("displayModel.DelModelSuccess"), 3)) : param189.data.code == 2004 ? vm183.$message.error(vm183.$t("displayModel.modelHavedBind"), 3) : vm183.$message.error(vm183.$t("displayModel.DelModelFailed"), 3);
          });
        },
        cancelText: vm183.$t("displayModel.ConfirmCancel"),
        onCancel: function () {}
      });
    },
    handleCancel: function (param191) {
      this.visible = false;
    },
    getModelList: function () {
      this.modelList = [];
      var vm193 = this;
      this.loading = true;
      module_22.p({
        DisplayType: 1
      }).then(function (param195) {
        if (null != param195.data.list) for (var local196 = 0; local196 < param195.data.list.length; local196++) {
          var record197 = {};
          record197.name = param195.data.list[local196].name;
          record197.description = param195.data.list[local196].description;
          record197.uuid = param195.data.list[local196].displayUid;
          "" == param195.data.list[local196].DisplayImage ? record197.DisplayImage = "" : record197.DisplayImage = param195.data.list[local196].DisplayImage;
          vm193.modelList.push(record197);
          record197 = {};
        }
        vm193.loading = false;
      });
    }
  }
};</script>
<style src="@/styles/chunks/chunk-6d812022.css"></style>

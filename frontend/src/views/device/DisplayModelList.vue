<template>
<div class="display-model-page">
  <a-card class="project-list display-model-list-card" :loading="loading" :bordered="false" :title="$t('displayModel.DisplayList')">
    <a slot="extra">
      <a-button type="primary" icon="plus" v-auth:role="'add'" @click="(event) => { visible=true,isEditStatus=0; }">
        {{ $t('displayModel.AddModel') }}</a-button>
      </a>
      <a-list :grid="{gutter:16,column:3}" :dataSource="modelList" :pagination="pagination">
        <template #renderItem="slotScope, slotData">
          <a-list-item>
            <a-card class="display-model-card" id="displayCard" hoverable="">
              <a-card-meta :title="slotScope.name" :description="slotScope.description">
              </a-card-meta>
              <template #cover>
                <vue-hover-mask>
                  <img class="display-model-cover" :src="''==slotScope.DisplayImage?'/static/images/appDefaultCover.svg':slotScope.DisplayImage"/>
                  <template #action>
                    <div class="display-model-upload-mask" @click="updateImageIndex(slotData)">
                      <a-upload progress="line" name="file" :multiple="true" :action="uploadDisPlayUrl+'/'+slotScope.uuid" :showUploadList="false" :beforeUpload="beforeUpload" @change="afterUpload">
                        <a-row>
                          <span class="display-model-upload-icon">
                            <a-icon type="upload">
                            </a-icon>
                          </span>
                        </a-row>
                        <a-row>
                          <span class="display-model-upload-text">
                            {{ $t('displayModel.UploadImage') }}</span>
                          </a-row>
                        </a-upload>
                      </div>
                    </template>
                  </vue-hover-mask>
                </template>
                <template #actions>
                  <router-link class="display-model-action" :to="'/DisPlayEditor/'.concat(slotScope.uuid)" target="_blank" v-auth:role="'edit'">
                    <a-icon type="form">
                    </a-icon>
                    {{ $t('displayModel.ModelDesign') }}</router-link>
                    <router-link class="display-model-action" :to="'/AppRun/'.concat(slotScope.uuid)" target="_blank">
                      <a-icon type="play-circle">
                      </a-icon>
                      {{ $t('displayModel.modelRun') }}</router-link>
                      <a-dropdown>
                        <a class="ant-dropdown-link display-model-action display-model-action-muted" @click="(event) => { event.preventDefault(); }">
                          {{ $t('displayModel.More') }}
                          <a-icon type="down">
                          </a-icon>
                        </a>
                        <template #overlay>
                          <a-menu>
                            <a-menu-item>
                              <a style="color: #565c64; font-size: 13px" v-auth:role="'edit'" @click="ShowModelUser(slotScope.uuid)">
                                <icon-font style="color: #565c64; font-size: 15px" type="icon-authority">
                                </icon-font>
                                {{ $t('displayModel.Auth') }}</a>
                              </a-menu-item>
                              <a-menu-item>
                                <a style="color: #565c64; font-size: 13px" v-auth:role="'edit'" @click="copyFn('/#/AppRun/'.concat(slotScope.uuid))">
                                  <a-icon type="share-alt">
                                  </a-icon>
                                  {{ $t('displayModel.ModelShare') }}</a>
                                </a-menu-item>
                                <a-menu-item>
                                  <a style="color: #565c64; font-size: 13px" v-auth:role="'edit'" @click="openRuntimeDownloadModal(slotScope)">
                                    <a-icon type="download">
                                    </a-icon>
                                    下载</a>
                                  </a-menu-item>
                                  <a-menu-item>
                                    <a style="color: #565c64; font-size: 13px" v-auth:role="'edit'" @click="showEditModel(slotScope,slotData)">
                                      <a-icon type="edit">
                                      </a-icon>
                                      {{ $t('displayModel.ModelEdit') }}</a>
                                    </a-menu-item>
                                    <a-menu-item>
                                      <a style="color: #565c64; font-size: 13px" v-auth:role="'delete'" @click="delModel(slotScope.uuid,slotData)">
                                        <a-icon type="delete">
                                        </a-icon>
                                        {{ $t('displayModel.ModelDelete') }}</a>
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
                    <a-modal :title="$t('displayModel.AddModel')" v-model="visible">
                      <template slot="footer">
                        <a-button type="primary" v-auth:role="0===isEditStatus?'add':'edit'" @click="doWhat">
                          {{ $t('displayModel.ModelSure') }}</a-button>
                          <a-button @click="handleCancel">
                            {{ $t('displayModel.ModelCancel') }}</a-button>
                          </template>
                          <a-form :form="AddModelForm" :label-col="{span:3}" :wrapper-col="{span:18}">
                            <a-form-item :label="$t('displayModel.ModelName')">
                              <a-input v-decorator="['name',{rules:[{required:true,message:$t('displayModel.ModelName')}]}]">
                              </a-input>
                            </a-form-item>
                            <a-form-item :label="$t('displayModel.ModelDescription')">
                              <a-textarea v-decorator="['description',{rules:[{required:true,message:$t('displayModel.ModelDescription')}]}]">
                              </a-textarea>
                            </a-form-item>
                            <a-form-item style="display: none" :label="$t('displayModel.ModelDescription')">
                              <a-input v-decorator="['uuid',{rules:[{required:false}]}]">
                              </a-input>
                            </a-form-item>
                          </a-form>
                        </a-modal>
                        <a-modal :footer="null" :width="620" wrapClassName="display-auth-transfer-modal" :title="$t('displayModel.AuthManage')" :bodyStyle="{height:'450px'}" v-model="addAuthVisible">
                          <a-transfer :listStyle="{height:'400px',width:'220px'}" :titles="[$t('displayModel.UserList'),$t('displayModel.AuthUserList')]" :data-source="UserList" show-search="" :filter-option="filterOption" :target-keys="targetKeys" :render="function(value){return value.title;}" @change="handleChange" @search="handleSearch">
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

<script>import * as displayModelApi from "@/api/services/DisplayModelApi";
import VueHoverMaskComponent from "@/components/common/VueHoverMask.vue";
import * as routes from "@/constants/Routes";
import * as userAuthApi from "@/api/services/UserAuthApi";
import * as componentNormalizer from "@/utils/modules/ComponentNormalizer";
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
      uploadDisPlayUrl: routes.DISPLAYIMAGEUPLOAD,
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
    VueHoverMask: VueHoverMaskComponent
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
    filterOption: function (fieldValueSecondary, descriptionValue) {
      return descriptionValue.description.indexOf(fieldValueSecondary) > -1;
    },
    handleChange: function (itemValue, currentValue, lengthValue) {
      this.targetKeys = [];
      for (var itemList = [], numericValue = 0; numericValue < lengthValue.length; numericValue++) for (var numericValueSecondary = 0; numericValueSecondary < this.UserList.length; numericValueSecondary++) lengthValue[numericValue] == this.UserList[numericValueSecondary].key && itemList.push(this.UserList[numericValueSecondary]);
      "right" == currentValue ? this.AddModelUser(itemList) : "left" == currentValue && this.DelModelUser(itemList);
      this.targetKeys = itemValue;
    },
    ShowModelUser: function (fieldValue) {
      this.targetKeys = [];
      this.selectDisplayUuid = fieldValue;
      this.addAuthVisible = true;
      this.GetDisplayModelUser();
    },
    handleSearch: function (entryValue, dataValue) {},
    updateImageIndex: function (optionValue) {
      this.listIndex = optionValue;
    },
    beforeUpload: function () {
      this.$message.loading({
        content: this.$t("dataModel.opcuaModel.ImportNodeIDLoading"),
        duration: 0
      });
    },
    SystemUserList: function () {
      var componentInstance = this;
      componentInstance.UserList = [];
      this.messageShowLoad = true;
      userAuthApi.systemDisplayUserList().then(function (response) {
        if (response.data.code == 0) for (var numericValueTertiary = 0; numericValueTertiary < response.data.List.length; numericValueTertiary++) {
          var entityRecord = {
            key: numericValueTertiary.toString(),
            title: response.data.List[numericValueTertiary].name,
            uuid: response.data.List[numericValueTertiary].uuid,
            Username: response.data.List[numericValueTertiary].Username,
            chosen: 2 * Math.random() > 1
          };
          componentInstance.UserList.push(entityRecord);
        }
      }).finally(function (inputValue) {
        componentInstance.messageShowLoad = false;
        componentInstance.refIconLoading = false;
      });
    },
    copyFn: function (resultValue) {
      resultValue = location.protocol + "//" + location.hostname + ":" + location.port + resultValue;
      var createElementValue = document.createElement("input");
      createElementValue.setAttribute("value", resultValue);
      document.body.appendChild(createElementValue);
      createElementValue.select();
      try {
        document.execCommand("copy") && (document.body.removeChild(createElementValue), this.$message.success(this.$t("device.CopySuccess")));
      } catch (localValue) {
        this.$message.error(this.$t("device.CopyFailed"));
      }
    },
    openRuntimeDownloadModal: function (cellValue) {
      this.runtimeDownloadApp = cellValue;
      this.runtimeDownloadVisible = true;
      this.discoverRuntimeDevices();
    },
    discoverRuntimeDevices: function () {
      var componentInstanceSecondary = this;
      this.runtimeSearching = true;
      displayModelApi.discoverLvglRuntimeDevices({}).then(function (responseSecondary) {
        var selectedValue = responseSecondary.data.devices || responseSecondary.data.Devices || [];
        componentInstanceSecondary.runtimeDevices = selectedValue;
        var derivedList = selectedValue.map(function (entryItem) {
          return entryItem.ip;
        });
        componentInstanceSecondary.runtimeSelectedKeys = componentInstanceSecondary.runtimeSelectedKeys.filter(function (entryItemSecondary) {
          return -1 !== derivedList.indexOf(entryItemSecondary);
        });
        selectedValue.length === 1 && componentInstanceSecondary.runtimeSelectedKeys.length === 0 && (componentInstanceSecondary.runtimeSelectedKeys = [selectedValue[0].ip]);
        selectedValue.length === 0 && componentInstanceSecondary.$message.warning("未搜索到在线的LVGL运行时板子", 3);
      }).catch(function () {
        componentInstanceSecondary.$message.error("搜索LVGL运行时板子失败", 3);
      }).finally(function () {
        componentInstanceSecondary.runtimeSearching = false;
      });
    },
    onRuntimeDeviceSelect: function (rowValue) {
      this.runtimeSelectedKeys = rowValue;
    },
    downloadRuntimeApp: function () {
      if (this.runtimeDownloadApp && this.runtimeDownloadApp.uuid) {
        var derivedListSecondary = this.runtimeSelectedKeys.slice();
        if (derivedListSecondary.length !== 0) {
          if (this.runtimeCredential.username && this.runtimeCredential.password) {
            var componentInstanceTertiary = this,
              selectedValueSecondary = this.$store && this.$store.state && this.$store.state.setting && this.$store.state.setting.lang || "CN",
              derivedListTertiary = derivedListSecondary.map(function (entryItemTertiary) {
                return displayModelApi.downloadDisplayModelToRuntime({
                  displayUid: componentInstanceTertiary.runtimeDownloadApp.uuid,
                  targetIp: entryItemTertiary,
                  username: componentInstanceTertiary.runtimeCredential.username,
                  password: componentInstanceTertiary.runtimeCredential.password,
                  language: selectedValueSecondary
                });
              });
            this.runtimeDownloading = true;
            this.$message.loading({
              content: "正在下载/升级LVGL运行时...",
              duration: 0
            });
            Promise.all(derivedListTertiary).then(function (findValue) {
              componentInstanceTertiary.$message.destroy();
              var findValueSecondary = findValue.find(function (entryItemQuaternary) {
                return entryItemQuaternary.data.code != 200;
              });
              findValueSecondary ? componentInstanceTertiary.$message.error(findValueSecondary.data.msg || "下载/升级LVGL运行时失败", 3) : (componentInstanceTertiary.runtimeDownloadVisible = false, componentInstanceTertiary.$message.success("已下载/升级LVGL运行时", 3));
            }).catch(function () {
              componentInstanceTertiary.$message.destroy();
              componentInstanceTertiary.$message.error("下载/升级LVGL运行时失败", 3);
            }).finally(function () {
              componentInstanceTertiary.runtimeDownloading = false;
            });
          } else this.$message.error("请输入运行账号和密码", 3);
        } else this.$message.error("请选择要下载的LVGL运行时板子", 3);
      } else this.$message.error("请选择要下载的应用", 3);
    },
    afterUpload: function (fileValue) {
      if ("done" === fileValue.file.status) {
        var responseValue = fileValue.file.response;
        this.$message.destroy();
        responseValue.Code == 200 ? (this.modelList[this.listIndex].DisplayImage = responseValue.Path, this.$message.success(this.$t("component.systemImageModel.uploadSuccess"))) : this.$message.error(this.$t("component.systemImageModel.uploadFailed"));
      }
    },
    doWhat: function (payloadValue) {
      this.isEditStatus == 0 ? this.addModel(payloadValue) : this.editModel();
    },
    addModel: function (event) {
      var componentInstanceQuaternary = this;
      event.preventDefault();
      this.AddModelForm.validateFields(function (fieldValueTertiary) {
        if (!fieldValueTertiary) {
          var entityRecordSecondary = {
              name: componentInstanceQuaternary.AddModelForm.getFieldValue("name"),
              description: componentInstanceQuaternary.AddModelForm.getFieldValue("description"),
              DisplayType: 1
            },
            currentValueSecondary = componentInstanceQuaternary;
          displayModelApi.displayModelAdd(entityRecordSecondary).then(function (responseTertiary) {
            responseTertiary.data.code == 4002 ? (currentValueSecondary.getModelList(), currentValueSecondary.visible = false, currentValueSecondary.$message.success(currentValueSecondary.$t("displayModel.AddModelSuccess"), 3)) : responseTertiary.data.code == 4001 ? currentValueSecondary.$message.error(currentValueSecondary.$t("displayModel.ModelExist"), 3) : responseTertiary.data.code == 4003 ? currentValueSecondary.$message.error(currentValueSecondary.$t("displayModel.AddModelFailed"), 3) : responseTertiary.data.code == 4005 && currentValueSecondary.$message.error(currentValueSecondary.$t("displayModel.AppOutCount"), 3);
          });
        }
      });
    },
    showEditModel: function (recordItem, fieldValueQuaternary) {
      this.visible = true;
      this.isEditStatus = 1;
      this.editIndex = fieldValueQuaternary;
      var componentInstanceQuinary = this;
      setTimeout(function () {
        componentInstanceQuinary.AddModelForm.setFieldsValue({
          name: recordItem.name,
          uuid: recordItem.uuid,
          description: recordItem.description
        });
      }, 300);
    },
    editModel: function () {
      var componentInstanceSenary = this;
      this.AddModelForm.validateFields(function (fieldValueQuinary) {
        if (!fieldValueQuinary) {
          var uuidRecord = {
              uuid: componentInstanceSenary.AddModelForm.getFieldValue("uuid"),
              updateData: {
                name: componentInstanceSenary.AddModelForm.getFieldValue("name"),
                description: componentInstanceSenary.AddModelForm.getFieldValue("description")
              }
            },
            currentValueTertiary = componentInstanceSenary;
          displayModelApi.displayModelEdit(uuidRecord).then(function (responseQuaternary) {
            if (responseQuaternary.data.code == 200) {
              currentValueTertiary.visible = false;
              for (var numericValueQuaternary = 0; numericValueQuaternary < currentValueTertiary.modelList.length; numericValueQuaternary++) if (currentValueTertiary.modelList[numericValueQuaternary].uuid == uuidRecord.uuid) {
                currentValueTertiary.modelList[numericValueQuaternary].name = uuidRecord.updateData.name;
                currentValueTertiary.modelList[numericValueQuaternary].description = uuidRecord.updateData.description;
                break;
              }
              currentValueTertiary.$message.success(currentValueTertiary.$t("displayModel.EditModelSuccess"), 3);
            } else responseQuaternary.data.code == 4001 ? currentValueTertiary.$message.error(currentValueTertiary.$t("displayModel.ModelExist"), 3) : responseQuaternary.data.code == 500 && currentValueTertiary.$message.error(currentValueTertiary.$t("displayModel.EditModelFailed"), 3);
          });
        }
      });
    },
    DelModelUser: function (lengthValueSecondary) {
      var componentInstanceSeptenary = this,
        itemListSecondary = [];
      this.messageShowLoad = true;
      for (var numericValueQuinary = 0; numericValueQuinary < lengthValueSecondary.length; numericValueQuinary++) itemListSecondary.push(lengthValueSecondary[numericValueQuinary].uuid);
      var displayuuidRecord = {
        displayuuid: this.selectDisplayUuid,
        users: itemListSecondary
      };
      displayModelApi.modelDelUser(displayuuidRecord).finally(function (fieldValueSenary) {
        componentInstanceSeptenary.messageShowLoad = false;
        componentInstanceSeptenary.refIconLoading = false;
      });
    },
    AddModelUser: function (fieldValueSeptenary) {
      var componentInstanceOctonary = this,
        displayuuidRecordSecondary = {
          displayuuid: this.selectDisplayUuid,
          users: fieldValueSeptenary
        };
      this.messageShowLoad = true;
      displayModelApi.modelAddUser(displayuuidRecordSecondary).finally(function (fieldValueOctonary) {
        componentInstanceOctonary.messageShowLoad = false;
        componentInstanceOctonary.refIconLoading = false;
      });
    },
    GetDisplayModelUser: function (fieldValueNonary) {
      var componentInstanceNonary = this,
        displayuuidRecordTertiary = {
          displayuuid: this.selectDisplayUuid
        };
      this.messageShowLoad = true;
      displayModelApi.getModelUsers(displayuuidRecordTertiary).then(function (responseQuinary) {
        if (responseQuinary.data.code == 200) {
          for (var numericValueSenary = 0; numericValueSenary < responseQuinary.data.List.length; numericValueSenary++) for (var numericValueSeptenary = 0; numericValueSeptenary < componentInstanceNonary.UserList.length; numericValueSeptenary++) responseQuinary.data.List[numericValueSenary].suuid == componentInstanceNonary.UserList[numericValueSeptenary].uuid && componentInstanceNonary.targetKeys.push(componentInstanceNonary.UserList[numericValueSeptenary].key);
        }
      }).finally(function (fieldValueDenary) {
        componentInstanceNonary.messageShowLoad = false;
        componentInstanceNonary.refIconLoading = false;
      });
    },
    delModel: function (fieldValueAuxiliary, fieldValueAlternate) {
      var componentInstanceDenary = this;
      this.$confirm({
        title: componentInstanceDenary.$t("displayModel.DelModelConfirm"),
        okText: componentInstanceDenary.$t("displayModel.ConfirmOk"),
        onOk: function () {
          var displayUidRecord = {
            displayUid: fieldValueAuxiliary
          };
          displayModelApi.displayModelDel(displayUidRecord).then(function (responseSenary) {
            responseSenary.data.code == 200 ? (componentInstanceDenary.getModelList(), componentInstanceDenary.$message.success(componentInstanceDenary.$t("displayModel.DelModelSuccess"), 3)) : responseSenary.data.code == 2004 ? componentInstanceDenary.$message.error(componentInstanceDenary.$t("displayModel.modelHavedBind"), 3) : componentInstanceDenary.$message.error(componentInstanceDenary.$t("displayModel.DelModelFailed"), 3);
          });
        },
        cancelText: componentInstanceDenary.$t("displayModel.ConfirmCancel"),
        onCancel: function () {}
      });
    },
    handleCancel: function (fieldValueBackup) {
      this.visible = false;
    },
    getModelList: function () {
      this.modelList = [];
      var componentInstanceAuxiliary = this;
      this.loading = true;
      displayModelApi.displayModelList({
        DisplayType: 1
      }).then(function (responseSeptenary) {
        if (null != responseSeptenary.data.list) for (var numericValueOctonary = 0; numericValueOctonary < responseSeptenary.data.list.length; numericValueOctonary++) {
          var resultRecord = {};
          resultRecord.name = responseSeptenary.data.list[numericValueOctonary].name;
          resultRecord.description = responseSeptenary.data.list[numericValueOctonary].description;
          resultRecord.uuid = responseSeptenary.data.list[numericValueOctonary].displayUid;
          "" == responseSeptenary.data.list[numericValueOctonary].DisplayImage ? resultRecord.DisplayImage = "" : resultRecord.DisplayImage = responseSeptenary.data.list[numericValueOctonary].DisplayImage;
          componentInstanceAuxiliary.modelList.push(resultRecord);
          resultRecord = {};
        }
        componentInstanceAuxiliary.loading = false;
      });
    }
  }
};</script>
<style>
/* 反编译自原项目编译样式 chunk-6d812022.css */
.vue-hover-mask {
  overflow: hidden;
  position: relative;
  line-height: 1;
  background-color: #fff;
  border-radius: 6px;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  display: inline-block;
  font-size: 0;
  vertical-align: middle;
}
.vue-hover-mask_action {
  position: absolute;
  width: 100%;
  height: 100%;
  left: 0;
  top: 0;
  cursor: pointer;
  text-align: center;
  color: #fff;
  opacity: 0;
  font-size: 20px;
  z-index: 1;
  background-color: rgba(0, 0, 0, 0.4);
  -webkit-transition: opacity 0.3s;
  transition: opacity 0.3s;
}
.vue-hover-mask_action:after {
  display: inline-block;
  content: "";
  height: 100%;
  vertical-align: middle;
}
.vue-hover-mask_action:hover {
  opacity: 1;
}
.week-mode {
  overflow: hidden;
  -webkit-filter: invert(80%);
  filter: invert(80%);
}
.beauty-scroll {
  -ms-overflow-style: none;
  position: relative;
}
.beauty-scroll::-webkit-scrollbar {
  width: 3px;
  height: 1px;
}
.beauty-scroll::-webkit-scrollbar-thumb {
  border-radius: 3px;
  background: #13c2c2;
}
.beauty-scroll::-webkit-scrollbar-track {
  -webkit-box-shadow: inset 0 0 1px rgba(0, 0, 0, 0);
  border-radius: 3px;
  background: #87e8de;
}
.ant-cascader-menu,
.ant-select-dropdown-menu,
.ant-select-tree {
  -ms-overflow-style: none;
}
.ant-cascader-menu::-webkit-scrollbar,
.ant-select-dropdown-menu::-webkit-scrollbar,
.ant-select-tree::-webkit-scrollbar {
  width: 3px;
  height: 1px;
}
.ant-cascader-menu::-webkit-scrollbar-thumb,
.ant-select-dropdown-menu::-webkit-scrollbar-thumb,
.ant-select-tree::-webkit-scrollbar-thumb {
  border-radius: 3px;
  background: #13c2c2;
}
.ant-cascader-menu::-webkit-scrollbar-track,
.ant-select-dropdown-menu::-webkit-scrollbar-track,
.ant-select-tree::-webkit-scrollbar-track {
  border-radius: 3px;
  background: #87e8de;
}
.ant-cascader-menu::-webkit-scrollbar-button,
.ant-select-dropdown-menu::-webkit-scrollbar-button,
.ant-select-tree::-webkit-scrollbar-button {
  display: none;
  width: 0;
  height: 0;
}
.split-right:not(:last-child) {
  border-right: 1px solid rgba(98, 98, 98, 0.2);
}
.disabled {
  cursor: not-allowed;
  color: rgba(0, 0, 0, 0.25);
  pointer-events: none;
}
#nprogress {
  pointer-events: none;
}
#nprogress .bar {
  background: #13c2c2;
  position: fixed;
  z-index: 1031;
  top: 0;
  left: 0;
  width: 100%;
  height: 2px;
}
#nprogress .peg {
  display: block;
  position: absolute;
  right: 0;
  width: 100px;
  height: 100%;
  -webkit-box-shadow: 0 0 10px #13c2c2, 0 0 5px #13c2c2;
  box-shadow: 0 0 10px #13c2c2, 0 0 5px #13c2c2;
  opacity: 1;
  -webkit-transform: rotate(3deg) translateY(-4px);
  transform: rotate(3deg) translateY(-4px);
}
#nprogress .spinner {
  display: block;
  position: fixed;
  z-index: 1031;
  top: 15px;
  right: 15px;
}
#nprogress .spinner-icon {
  width: 18px;
  height: 18px;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  border: 2px solid transparent;
  border-top-color: #13c2c2;
  border-left-color: #13c2c2;
  border-radius: 50%;
  -webkit-animation: nprogress-spinner-679534e3 0.4s linear infinite;
  animation: nprogress-spinner-679534e3 0.4s linear infinite;
}
.nprogress-custom-parent {
  overflow: hidden;
  position: relative;
}
.nprogress-custom-parent #nprogress .bar,
.nprogress-custom-parent #nprogress .spinner {
  position: absolute;
}
@-webkit-keyframes nprogress-spinner-679534e3 {
  0% {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
  }
}
@keyframes nprogress-spinner-679534e3 {
  0% {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
    transform: rotate(1turn);
  }
}
.display-model-page {
  min-height: calc(100vh - 156px);
  padding: 8px 10px 12px;
  background: #f5f7fa;
}
.display-model-list-card {
  min-height: 464px;
  overflow: hidden;
  border: 1px solid #e4eaf1 !important;
  border-radius: 8px !important;
  background: #fff;
  -webkit-box-shadow: 0 3px 14px rgba(23, 35, 44, 0.04) !important;
  box-shadow: 0 3px 14px rgba(23, 35, 44, 0.04) !important;
}
.display-model-list-card > .ant-card-head {
  min-height: 52px;
  padding: 0 20px;
  background: #fff !important;
  border-bottom: 1px solid #e4eaf1 !important;
}
.display-model-list-card > .ant-card-head .ant-card-head-title {
  position: relative;
  padding: 15px 0 15px 12px;
  color: #1f2933;
  font-size: 16px;
  font-weight: 700;
}
.display-model-list-card > .ant-card-head .ant-card-head-title:before {
  content: "";
  position: absolute;
  left: 0;
  top: 50%;
  width: 3px;
  height: 16px;
  border-radius: 2px;
  background: #13c2c2;
  -webkit-transform: translateY(-50%);
  transform: translateY(-50%);
}
.display-model-list-card > .ant-card-head .ant-card-extra {
  padding: 10px 0;
}
.display-model-list-card > .ant-card-body {
  min-height: 398px;
  padding: 16px 20px 24px;
}
.display-model-list-card .ant-list-item {
  padding: 0 0 18px;
}
.display-model-card {
  width: 300px;
  overflow: hidden;
  border: 1px solid #e4eaf1 !important;
  border-radius: 8px !important;
  background: #fff;
  -webkit-box-shadow: 0 2px 10px rgba(23, 35, 44, 0.04) !important;
  box-shadow: 0 2px 10px rgba(23, 35, 44, 0.04) !important;
  -webkit-transition: border-color 0.18s ease, -webkit-transform 0.18s ease, -webkit-box-shadow 0.18s ease;
  transition: border-color 0.18s ease, -webkit-transform 0.18s ease, -webkit-box-shadow 0.18s ease;
  transition: transform 0.18s ease, box-shadow 0.18s ease, border-color 0.18s ease;
  transition: transform 0.18s ease, box-shadow 0.18s ease, border-color 0.18s ease, -webkit-transform 0.18s ease,
    -webkit-box-shadow 0.18s ease;
}
.display-model-card:hover {
  border-color: #8bdede !important;
  -webkit-box-shadow: 0 6px 18px rgba(23, 35, 44, 0.08) !important;
  box-shadow: 0 6px 18px rgba(23, 35, 44, 0.08) !important;
  -webkit-transform: translateY(-1px);
  transform: translateY(-1px);
}
.display-model-cover {
  display: block;
  width: 100%;
  height: 184px;
  -o-object-fit: cover;
  object-fit: cover;
  cursor: pointer;
  background: #f1f4f7;
}
.display-model-upload-mask {
  margin-top: 20%;
}
.display-model-upload-icon {
  display: -webkit-inline-box;
  display: -ms-inline-flexbox;
  display: inline-flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: center;
  -ms-flex-pack: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.92);
  color: #526170;
  font-size: 21px;
}
.display-model-upload-text {
  display: inline-block;
  margin-top: 8px;
  color: #fff;
  font-size: 14px;
}
#displayCard .ant-card-body {
  padding: 0;
  margin-top: 0;
  margin-bottom: 0;
  border-top: 1px solid #edf1f5;
}
.vue-hover-mask {
  border-radius: 8px 8px 0 0;
}
#displayCard .ant-card-meta-detail {
  min-height: 58px;
  margin: 0;
  padding: 11px 14px 10px;
}
#displayCard .ant-card-meta-detail > div:not(:last-child) {
  margin-bottom: 3px;
}
#displayCard .ant-card-meta-title {
  color: #17232c;
  font-size: 14px;
  font-weight: 700;
  line-height: 20px;
}
#displayCard .ant-card-meta-description {
  color: #6b7785;
  font-size: 13px;
  line-height: 18px;
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}
#displayCard .ant-card-head {
  min-height: 28px;
  margin-bottom: -1px;
  padding: 0 8px;
  color: #000;
  font-weight: 500;
  font-size: 13px;
  background-color: #fff;
  border-bottom: 1px solid #f0f0f0;
  border-radius: 2px 2px 0 0;
  zoom: 1;
}
.ant-card-actions {
  background: #fbfcfd;
  border-top: 1px solid #edf1f5;
}
#displayCard .ant-card-actions > li {
  margin: 8px 0;
}
#displayCard .display-model-action {
  display: -webkit-inline-box;
  display: -ms-inline-flexbox;
  display: inline-flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: center;
  -ms-flex-pack: center;
  justify-content: center;
  gap: 4px;
  color: #526170;
  font-size: 13px !important;
  line-height: 20px;
  -webkit-transition: color 0.16s ease;
  transition: color 0.16s ease;
}
#displayCard .display-model-action:hover {
  color: #13c2c2;
}
#displayCard .display-model-action-muted {
  color: #6b7785;
}
</style>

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

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import * as displayModelApi from "@/api/services/DisplayModelApi";
import VueHoverMaskComponent from "@/components/common/VueHoverMask.vue";
import * as routes from "@/constants/Routes";
import * as userAuthApi from "@/api/services/UserAuthApi";
export default defineLooseComponent({
  name: "DisplayModelList",
  data: function(this: any) {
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
  mounted: function(this: any) {},
  created: function(this: any) {
    this.modelList = [];
    this.SystemUserList();
    this.getModelList();
  },
  activated: function(this: any) {
    this._hasBeenActivated && (this.modelList = [], this.SystemUserList(), this.getModelList());
    this._hasBeenActivated = true;
  },
  methods: {
    filterOption: function(this: any, fieldValueSecondary?: any, descriptionValue?: any) {
      return descriptionValue.description.indexOf(fieldValueSecondary) > -1;
    },
    handleChange: function(this: any, itemValue?: any, currentValue?: any, lengthValue?: any) {
      this.targetKeys = [];
      for (var itemList: any[] = [], numericValue = 0; numericValue < lengthValue.length; numericValue++) for (var numericValueSecondary = 0; numericValueSecondary < this.UserList.length; numericValueSecondary++) lengthValue[numericValue] == this.UserList[numericValueSecondary].key && itemList.push(this.UserList[numericValueSecondary]);
      "right" == currentValue ? this.AddModelUser(itemList) : "left" == currentValue && this.DelModelUser(itemList);
      this.targetKeys = itemValue;
    },
    ShowModelUser: function(this: any, fieldValue?: any) {
      this.targetKeys = [];
      this.selectDisplayUuid = fieldValue;
      this.addAuthVisible = true;
      this.GetDisplayModelUser();
    },
    handleSearch: function(this: any, entryValue?: any, dataValue?: any) {},
    updateImageIndex: function(this: any, optionValue?: any) {
      this.listIndex = optionValue;
    },
    beforeUpload: function(this: any) {
      this.$message.loading({
        content: this.$t("dataModel.opcuaModel.ImportNodeIDLoading"),
        duration: 0
      });
    },
    SystemUserList: function(this: any) {
      var componentInstance = this;
      componentInstance.UserList = [];
      this.messageShowLoad = true;
      userAuthApi.systemDisplayUserList().then(function(this: any, response?: any) {
        if (response.data.code == 0) for (var numericValueTertiary = 0; numericValueTertiary < response.data.List.length; numericValueTertiary++) {
          var entityRecord: Record<string, any> = {
            key: numericValueTertiary.toString(),
            title: response.data.List[numericValueTertiary].name,
            uuid: response.data.List[numericValueTertiary].uuid,
            Username: response.data.List[numericValueTertiary].Username,
            chosen: 2 * Math.random() > 1
          };
          componentInstance.UserList.push(entityRecord);
        }
      }).finally(function(this: any) {
        componentInstance.messageShowLoad = false;
        componentInstance.refIconLoading = false;
      });
    },
    copyFn: function(this: any, resultValue?: any) {
      resultValue = location.protocol + "//" + location.hostname + ":" + location.port + resultValue;
      var createElementValue = document.createElement("input");
      createElementValue.setAttribute("value", resultValue);
      document.body.appendChild(createElementValue);
      createElementValue.select();
      try {
        document.execCommand("copy") && (document.body.removeChild(createElementValue), this.$message.success(this.$t("device.CopySuccess")));
      } catch (localValue: any) {
        this.$message.error(this.$t("device.CopyFailed"));
      }
    },
    openRuntimeDownloadModal: function(this: any, cellValue?: any) {
      this.runtimeDownloadApp = cellValue;
      this.runtimeDownloadVisible = true;
      this.discoverRuntimeDevices();
    },
    discoverRuntimeDevices: function(this: any) {
      var componentInstanceSecondary = this;
      this.runtimeSearching = true;
      displayModelApi.discoverLvglRuntimeDevices({}).then(function(this: any, responseSecondary?: any) {
        var selectedValue = responseSecondary.data.devices || responseSecondary.data.Devices || [];
        componentInstanceSecondary.runtimeDevices = selectedValue;
        var derivedList = selectedValue.map(function(this: any, entryItem?: any) {
          return entryItem.ip;
        });
        componentInstanceSecondary.runtimeSelectedKeys = componentInstanceSecondary.runtimeSelectedKeys.filter(function(this: any, entryItemSecondary?: any) {
          return -1 !== derivedList.indexOf(entryItemSecondary);
        });
        selectedValue.length === 1 && componentInstanceSecondary.runtimeSelectedKeys.length === 0 && (componentInstanceSecondary.runtimeSelectedKeys = [selectedValue[0].ip]);
        selectedValue.length === 0 && componentInstanceSecondary.$message.warning("未搜索到在线的LVGL运行时板子", 3);
      }).catch(function(this: any) {
        componentInstanceSecondary.$message.error("搜索LVGL运行时板子失败", 3);
      }).finally(function(this: any) {
        componentInstanceSecondary.runtimeSearching = false;
      });
    },
    onRuntimeDeviceSelect: function(this: any, rowValue?: any) {
      this.runtimeSelectedKeys = rowValue;
    },
    downloadRuntimeApp: function(this: any) {
      if (this.runtimeDownloadApp && this.runtimeDownloadApp.uuid) {
        var derivedListSecondary = this.runtimeSelectedKeys.slice();
        if (derivedListSecondary.length !== 0) {
          if (this.runtimeCredential.username && this.runtimeCredential.password) {
            var componentInstanceTertiary = this,
              selectedValueSecondary = this.$store && this.$store.state && this.$store.state.setting && this.$store.state.setting.lang || "CN",
              derivedListTertiary = derivedListSecondary.map(function(this: any, entryItemTertiary?: any) {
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
            Promise.all(derivedListTertiary).then(function(this: any, findValue?: any) {
              componentInstanceTertiary.$message.destroy();
              var findValueSecondary = findValue.find(function(this: any, entryItemQuaternary?: any) {
                return entryItemQuaternary.data.code != 200;
              });
              findValueSecondary ? componentInstanceTertiary.$message.error(findValueSecondary.data.msg || "下载/升级LVGL运行时失败", 3) : (componentInstanceTertiary.runtimeDownloadVisible = false, componentInstanceTertiary.$message.success("已下载/升级LVGL运行时", 3));
            }).catch(function(this: any) {
              componentInstanceTertiary.$message.destroy();
              componentInstanceTertiary.$message.error("下载/升级LVGL运行时失败", 3);
            }).finally(function(this: any) {
              componentInstanceTertiary.runtimeDownloading = false;
            });
          } else this.$message.error("请输入运行账号和密码", 3);
        } else this.$message.error("请选择要下载的LVGL运行时板子", 3);
      } else this.$message.error("请选择要下载的应用", 3);
    },
    afterUpload: function(this: any, fileValue?: any) {
      if ("done" === fileValue.file.status) {
        var responseValue = fileValue.file.response;
        this.$message.destroy();
        responseValue.Code == 200 ? (this.modelList[this.listIndex].DisplayImage = responseValue.Path, this.$message.success(this.$t("component.systemImageModel.uploadSuccess"))) : this.$message.error(this.$t("component.systemImageModel.uploadFailed"));
      }
    },
    doWhat: function(this: any, payloadValue?: any) {
      this.isEditStatus == 0 ? this.addModel(payloadValue) : this.editModel();
    },
    addModel: function(this: any, event?: any) {
      var componentInstanceQuaternary = this;
      event.preventDefault();
      this.AddModelForm.validateFields(function(this: any, fieldValueTertiary?: any) {
        if (!fieldValueTertiary) {
          var entityRecordSecondary: Record<string, any> = {
              name: componentInstanceQuaternary.AddModelForm.getFieldValue("name"),
              description: componentInstanceQuaternary.AddModelForm.getFieldValue("description"),
              DisplayType: 1
            },
            currentValueSecondary = componentInstanceQuaternary;
          displayModelApi.displayModelAdd(entityRecordSecondary).then(function(this: any, responseTertiary?: any) {
            responseTertiary.data.code == 4002 ? (currentValueSecondary.getModelList(), currentValueSecondary.visible = false, currentValueSecondary.$message.success(currentValueSecondary.$t("displayModel.AddModelSuccess"), 3)) : responseTertiary.data.code == 4001 ? currentValueSecondary.$message.error(currentValueSecondary.$t("displayModel.ModelExist"), 3) : responseTertiary.data.code == 4003 ? currentValueSecondary.$message.error(currentValueSecondary.$t("displayModel.AddModelFailed"), 3) : responseTertiary.data.code == 4005 && currentValueSecondary.$message.error(currentValueSecondary.$t("displayModel.AppOutCount"), 3);
          });
        }
      });
    },
    showEditModel: function(this: any, recordItem?: any, fieldValueQuaternary?: any) {
      this.visible = true;
      this.isEditStatus = 1;
      this.editIndex = fieldValueQuaternary;
      var componentInstanceQuinary = this;
      setTimeout(function(this: any) {
        componentInstanceQuinary.AddModelForm.setFieldsValue({
          name: recordItem.name,
          uuid: recordItem.uuid,
          description: recordItem.description
        });
      }, 300);
    },
    editModel: function(this: any) {
      var componentInstanceSenary = this;
      this.AddModelForm.validateFields(function(this: any, fieldValueQuinary?: any) {
        if (!fieldValueQuinary) {
          var uuidRecord: Record<string, any> = {
              uuid: componentInstanceSenary.AddModelForm.getFieldValue("uuid"),
              updateData: {
                name: componentInstanceSenary.AddModelForm.getFieldValue("name"),
                description: componentInstanceSenary.AddModelForm.getFieldValue("description")
              }
            },
            currentValueTertiary = componentInstanceSenary;
          displayModelApi.displayModelEdit(uuidRecord).then(function(this: any, responseQuaternary?: any) {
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
    DelModelUser: function(this: any, lengthValueSecondary?: any) {
      var componentInstanceSeptenary = this,
        itemListSecondary: any[] = [];
      this.messageShowLoad = true;
      for (var numericValueQuinary = 0; numericValueQuinary < lengthValueSecondary.length; numericValueQuinary++) itemListSecondary.push(lengthValueSecondary[numericValueQuinary].uuid);
      var displayuuidRecord: Record<string, any> = {
        displayuuid: this.selectDisplayUuid,
        users: itemListSecondary
      };
      displayModelApi.modelDelUser(displayuuidRecord).finally(function(this: any) {
        componentInstanceSeptenary.messageShowLoad = false;
        componentInstanceSeptenary.refIconLoading = false;
      });
    },
    AddModelUser: function(this: any, fieldValueSeptenary?: any) {
      var componentInstanceOctonary = this,
        displayuuidRecordSecondary: Record<string, any> = {
          displayuuid: this.selectDisplayUuid,
          users: fieldValueSeptenary
        };
      this.messageShowLoad = true;
      displayModelApi.modelAddUser(displayuuidRecordSecondary).finally(function(this: any) {
        componentInstanceOctonary.messageShowLoad = false;
        componentInstanceOctonary.refIconLoading = false;
      });
    },
    GetDisplayModelUser: function(this: any, fieldValueNonary?: any) {
      var componentInstanceNonary = this,
        displayuuidRecordTertiary: Record<string, any> = {
          displayuuid: this.selectDisplayUuid
        };
      this.messageShowLoad = true;
      displayModelApi.getModelUsers(displayuuidRecordTertiary).then(function(this: any, responseQuinary?: any) {
        if (responseQuinary.data.code == 200) {
          for (var numericValueSenary = 0; numericValueSenary < responseQuinary.data.List.length; numericValueSenary++) for (var numericValueSeptenary = 0; numericValueSeptenary < componentInstanceNonary.UserList.length; numericValueSeptenary++) responseQuinary.data.List[numericValueSenary].suuid == componentInstanceNonary.UserList[numericValueSeptenary].uuid && componentInstanceNonary.targetKeys.push(componentInstanceNonary.UserList[numericValueSeptenary].key);
        }
      }).finally(function(this: any) {
        componentInstanceNonary.messageShowLoad = false;
        componentInstanceNonary.refIconLoading = false;
      });
    },
    delModel: function(this: any, fieldValueAuxiliary?: any, fieldValueAlternate?: any) {
      var componentInstanceDenary = this;
      this.$confirm({
        title: componentInstanceDenary.$t("displayModel.DelModelConfirm"),
        okText: componentInstanceDenary.$t("displayModel.ConfirmOk"),
        onOk: function(this: any) {
          var displayUidRecord: Record<string, any> = {
            displayUid: fieldValueAuxiliary
          };
          displayModelApi.displayModelDel(displayUidRecord).then(function(this: any, responseSenary?: any) {
            responseSenary.data.code == 200 ? (componentInstanceDenary.getModelList(), componentInstanceDenary.$message.success(componentInstanceDenary.$t("displayModel.DelModelSuccess"), 3)) : responseSenary.data.code == 2004 ? componentInstanceDenary.$message.error(componentInstanceDenary.$t("displayModel.modelHavedBind"), 3) : componentInstanceDenary.$message.error(componentInstanceDenary.$t("displayModel.DelModelFailed"), 3);
          });
        },
        cancelText: componentInstanceDenary.$t("displayModel.ConfirmCancel"),
        onCancel: function(this: any) {}
      });
    },
    handleCancel: function(this: any, fieldValueBackup?: any) {
      this.visible = false;
    },
    getModelList: function(this: any) {
      this.modelList = [];
      var componentInstanceAuxiliary = this;
      this.loading = true;
      displayModelApi.displayModelList({
        DisplayType: 1
      }).then(function(this: any, responseSeptenary?: any) {
        if (null != responseSeptenary.data.list) for (var numericValueOctonary = 0; numericValueOctonary < responseSeptenary.data.list.length; numericValueOctonary++) {
          var resultRecord: any = {};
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
});
</script>
<style src="@/styles/views/device/DisplayModelList.css"></style>

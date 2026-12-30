<template>
<div class="display-model-page">
  <a-card :loading="loading" :bordered="false" :title="$t('displayModel.DisplayList')" class="project-list display-model-list-card">
    <a slot="extra">
      <a-button type="primary" icon="plus" v-auth="`add`" @click="(clickEvent) => { visible=true,isEditStatus=0; }">
        {{ " "+$t("displayModel.AddModel")+" " }}</a-button>
      </a>
      <a-list :grid="{gutter:16,column:3}" :dataSource="modelList" :pagination="pagination">
        <template #renderItem="slotScope">
          <a-list-item>
            <a-card id="displayCard" hoverable="" class="display-model-card">
              <a-card-meta :title="slotScope.name" :description="slotScope.description">
              </a-card-meta>
              <template #cover>
                <vue-hover-mask>
                  <img :src="''==slotScope.DisplayImage?'/static/images/appDefaultCover.svg':slotScope.DisplayImage" class="display-model-cover"/>
                  <template #action>
                    <div class="display-model-upload-mask" @click="(clickEvent2) => (updateImageIndex(slotData))">
                      <a-upload progress="line" name="file" :multiple="true" :action="uploadDisPlayUrl+'/'+slotScope.uuid" :showUploadList="false" :beforeUpload="beforeUpload" @change="afterUpload">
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
                  <router-link :to="'/DisPlayEditor/'.concat(slotScope.uuid)" target="_blank" v-auth="`edit`" class="display-model-action">
                    <a-icon type="form">
                    </a-icon>
                    {{ " "+$t("displayModel.ModelDesign") }}</router-link>
                    <router-link :to="'/AppRun/'.concat(slotScope.uuid)" target="_blank" class="display-model-action">
                      <a-icon type="play-circle">
                      </a-icon>
                      {{ " "+$t("displayModel.modelRun") }}</router-link>
                      <a-dropdown>
                        <a class="ant-dropdown-link display-model-action display-model-action-muted" @click="(clickEvent3) => { clickEvent3.preventDefault(); }">
                          {{ " "+$t("displayModel.More")+" " }}
                          <a-icon type="down">
                          </a-icon>
                        </a>
                        <template #overlay>
                          <a-menu>
                            <a-menu-item>
                              <a v-auth="`edit`" style="color: #565c64; font-size: 13px" @click="(clickEvent4) => (ShowModelUser(slotScope.uuid))">
                                <icon-font type="icon-authority" style="color: #565c64; font-size: 15px">
                                </icon-font>
                                {{ " "+$t("displayModel.Auth") }}</a>
                              </a-menu-item>
                              <a-menu-item>
                                <a v-auth="`edit`" style="color: #565c64; font-size: 13px" @click="(clickEvent5) => (copyFn('/#/AppRun/'.concat(slotScope.uuid)))">
                                  <a-icon type="share-alt">
                                  </a-icon>
                                  {{ " "+$t("displayModel.ModelShare") }}</a>
                                </a-menu-item>
                                <a-menu-item>
                                  <a v-auth="`edit`" style="color: #565c64; font-size: 13px" @click="(clickEvent6) => (openRuntimeDownloadModal(slotScope))">
                                    <a-icon type="download">
                                    </a-icon>
                                    下载</a>
                                  </a-menu-item>
                                  <a-menu-item>
                                    <a v-auth="`edit`" style="color: #565c64; font-size: 13px" @click="(clickEvent7) => (showEditModel(slotScope,slotData))">
                                      <a-icon type="edit">
                                      </a-icon>
                                      {{ " "+$t("displayModel.ModelEdit") }}</a>
                                    </a-menu-item>
                                    <a-menu-item>
                                      <a v-auth="`delete`" style="color: #565c64; font-size: 13px" @click="(clickEvent8) => (delModel(slotScope.uuid,slotData))">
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
                    <a-modal :title="$t('displayModel.AddModel')" v-model="visible">
                      <template>
                        <a-button type="primary" v-auth="0===isEditStatus?'add':'edit'" @click="doWhat">
                          {{ " "+$t("displayModel.ModelSure")+" " }}</a-button>
                          <a-button @click="handleCancel">
                            {{ " "+$t("displayModel.ModelCancel")+" " }}</a-button>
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
                            <a-form-item :label="$t('displayModel.ModelDescription')" style="display: none">
                              <a-input v-decorator="['uuid',{rules:[{required:false}]}]">
                              </a-input>
                            </a-form-item>
                          </a-form>
                        </a-modal>
                        <a-modal footer="" width="620" wrapClassName="display-auth-transfer-modal" :title="$t('displayModel.AuthManage')" :bodyStyle="{height:'450px'}" v-model="addAuthVisible">
                          <a-transfer :listStyle="{height:'400px',width:'220px'}" :titles="[$t('displayModel.UserList'),$t('displayModel.AuthUserList')]" :data-source="UserList" show-search="" :filter-option="filterOption" :target-keys="targetKeys" :render="function(renderEvent){return renderEvent.title;}" @change="handleChange" @search="handleSearch">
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

<script>import * as displayModelApi from "@/api/services/displayModelApi.js";
import VueHoverMaskComponent from "@/components/common/VueHoverMask.vue";
import * as routes from "@/constants/routes.js";
import * as userAuthApi from "@/api/services/userAuthApi.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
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
    filterOption: function (value, descriptionValue) {
      return descriptionValue.description.indexOf(value) > -1;
    },
    handleChange: function (itemValue, currentValue, lengthValue) {
      this.targetKeys = [];
      for (var itemList = [], numericValue = 0; numericValue < lengthValue.length; numericValue++) for (var numericValue2 = 0; numericValue2 < this.UserList.length; numericValue2++) lengthValue[numericValue] == this.UserList[numericValue2].key && itemList.push(this.UserList[numericValue2]);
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
      userAuthApi.systemDisplayUserList().then(function (response2) {
        if (response2.data.code == 0) for (var numericValue3 = 0; numericValue3 < response2.data.List.length; numericValue3++) {
          var entityRecord = {
            key: numericValue3.toString(),
            title: response2.data.List[numericValue3].name,
            uuid: response2.data.List[numericValue3].uuid,
            Username: response2.data.List[numericValue3].Username,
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
      var componentInstance2 = this;
      this.runtimeSearching = true;
      displayModelApi.discoverLvglRuntimeDevices({}).then(function (response3) {
        var selectedValue = response3.data.devices || response3.data.Devices || [];
        componentInstance2.runtimeDevices = selectedValue;
        var derivedList = selectedValue.map(function (item) {
          return item.ip;
        });
        componentInstance2.runtimeSelectedKeys = componentInstance2.runtimeSelectedKeys.filter(function (item2) {
          return -1 !== derivedList.indexOf(item2);
        });
        selectedValue.length === 1 && componentInstance2.runtimeSelectedKeys.length === 0 && (componentInstance2.runtimeSelectedKeys = [selectedValue[0].ip]);
        selectedValue.length === 0 && componentInstance2.$message.warning("未搜索到在线的LVGL运行时板子", 3);
      }).catch(function () {
        componentInstance2.$message.error("搜索LVGL运行时板子失败", 3);
      }).finally(function () {
        componentInstance2.runtimeSearching = false;
      });
    },
    onRuntimeDeviceSelect: function (rowValue) {
      this.runtimeSelectedKeys = rowValue;
    },
    downloadRuntimeApp: function () {
      if (this.runtimeDownloadApp && this.runtimeDownloadApp.uuid) {
        var derivedList2 = this.runtimeSelectedKeys.slice();
        if (derivedList2.length !== 0) {
          if (this.runtimeCredential.username && this.runtimeCredential.password) {
            var componentInstance3 = this,
              selectedValue2 = this.$store && this.$store.state && this.$store.state.setting && this.$store.state.setting.lang || "CN",
              derivedList3 = derivedList2.map(function (item3) {
                return displayModelApi.downloadDisplayModelToRuntime({
                  displayUid: componentInstance3.runtimeDownloadApp.uuid,
                  targetIp: item3,
                  username: componentInstance3.runtimeCredential.username,
                  password: componentInstance3.runtimeCredential.password,
                  language: selectedValue2
                });
              });
            this.runtimeDownloading = true;
            this.$message.loading({
              content: "正在下载/升级LVGL运行时...",
              duration: 0
            });
            Promise.all(derivedList3).then(function (findValue) {
              componentInstance3.$message.destroy();
              var findValue2 = findValue.find(function (item4) {
                return item4.data.code != 200;
              });
              findValue2 ? componentInstance3.$message.error(findValue2.data.msg || "下载/升级LVGL运行时失败", 3) : (componentInstance3.runtimeDownloadVisible = false, componentInstance3.$message.success("已下载/升级LVGL运行时", 3));
            }).catch(function () {
              componentInstance3.$message.destroy();
              componentInstance3.$message.error("下载/升级LVGL运行时失败", 3);
            }).finally(function () {
              componentInstance3.runtimeDownloading = false;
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
      var componentInstance4 = this;
      event.preventDefault();
      this.AddModelForm.validateFields(function (valueA) {
        if (!valueA) {
          var entityRecord2 = {
              name: componentInstance4.AddModelForm.getFieldValue("name"),
              description: componentInstance4.AddModelForm.getFieldValue("description"),
              DisplayType: 1
            },
            localValue2 = componentInstance4;
          displayModelApi.displayModelAdd(entityRecord2).then(function (response4) {
            response4.data.code == 4002 ? (localValue2.getModelList(), localValue2.visible = false, localValue2.$message.success(localValue2.$t("displayModel.AddModelSuccess"), 3)) : response4.data.code == 4001 ? localValue2.$message.error(localValue2.$t("displayModel.ModelExist"), 3) : response4.data.code == 4003 ? localValue2.$message.error(localValue2.$t("displayModel.AddModelFailed"), 3) : response4.data.code == 4005 && localValue2.$message.error(localValue2.$t("displayModel.AppOutCount"), 3);
          });
        }
      });
    },
    showEditModel: function (record, valueB) {
      this.visible = true;
      this.isEditStatus = 1;
      this.editIndex = valueB;
      var componentInstance5 = this;
      setTimeout(function () {
        componentInstance5.AddModelForm.setFieldsValue({
          name: record.name,
          uuid: record.uuid,
          description: record.description
        });
      }, 300);
    },
    editModel: function () {
      var componentInstance6 = this;
      this.AddModelForm.validateFields(function (valueC) {
        if (!valueC) {
          var uuidRecord = {
              uuid: componentInstance6.AddModelForm.getFieldValue("uuid"),
              updateData: {
                name: componentInstance6.AddModelForm.getFieldValue("name"),
                description: componentInstance6.AddModelForm.getFieldValue("description")
              }
            },
            localValue3 = componentInstance6;
          displayModelApi.displayModelEdit(uuidRecord).then(function (response5) {
            if (response5.data.code == 200) {
              localValue3.visible = false;
              for (var numericValue4 = 0; numericValue4 < localValue3.modelList.length; numericValue4++) if (localValue3.modelList[numericValue4].uuid == uuidRecord.uuid) {
                localValue3.modelList[numericValue4].name = uuidRecord.updateData.name;
                localValue3.modelList[numericValue4].description = uuidRecord.updateData.description;
                break;
              }
              localValue3.$message.success(localValue3.$t("displayModel.EditModelSuccess"), 3);
            } else response5.data.code == 4001 ? localValue3.$message.error(localValue3.$t("displayModel.ModelExist"), 3) : response5.data.code == 500 && localValue3.$message.error(localValue3.$t("displayModel.EditModelFailed"), 3);
          });
        }
      });
    },
    DelModelUser: function (lengthValue2) {
      var componentInstance7 = this,
        itemList2 = [];
      this.messageShowLoad = true;
      for (var numericValue5 = 0; numericValue5 < lengthValue2.length; numericValue5++) itemList2.push(lengthValue2[numericValue5].uuid);
      var displayuuidRecord = {
        displayuuid: this.selectDisplayUuid,
        users: itemList2
      };
      displayModelApi.modelDelUser(displayuuidRecord).finally(function (valueD) {
        componentInstance7.messageShowLoad = false;
        componentInstance7.refIconLoading = false;
      });
    },
    AddModelUser: function (valueE) {
      var componentInstance8 = this,
        displayuuidRecord2 = {
          displayuuid: this.selectDisplayUuid,
          users: valueE
        };
      this.messageShowLoad = true;
      displayModelApi.modelAddUser(displayuuidRecord2).finally(function (valueF) {
        componentInstance8.messageShowLoad = false;
        componentInstance8.refIconLoading = false;
      });
    },
    GetDisplayModelUser: function (valueG) {
      var componentInstance9 = this,
        displayuuidRecord3 = {
          displayuuid: this.selectDisplayUuid
        };
      this.messageShowLoad = true;
      displayModelApi.getModelUsers(displayuuidRecord3).then(function (response6) {
        if (response6.data.code == 200) {
          for (var numericValue6 = 0; numericValue6 < response6.data.List.length; numericValue6++) for (var numericValue7 = 0; numericValue7 < componentInstance9.UserList.length; numericValue7++) response6.data.List[numericValue6].suuid == componentInstance9.UserList[numericValue7].uuid && componentInstance9.targetKeys.push(componentInstance9.UserList[numericValue7].key);
        }
      }).finally(function (valueH) {
        componentInstance9.messageShowLoad = false;
        componentInstance9.refIconLoading = false;
      });
    },
    delModel: function (valueJ, valueK) {
      var componentInstance10 = this;
      this.$confirm({
        title: componentInstance10.$t("displayModel.DelModelConfirm"),
        okText: componentInstance10.$t("displayModel.ConfirmOk"),
        onOk: function () {
          var displayUidRecord = {
            displayUid: valueJ
          };
          displayModelApi.displayModelDel(displayUidRecord).then(function (response7) {
            response7.data.code == 200 ? (componentInstance10.getModelList(), componentInstance10.$message.success(componentInstance10.$t("displayModel.DelModelSuccess"), 3)) : response7.data.code == 2004 ? componentInstance10.$message.error(componentInstance10.$t("displayModel.modelHavedBind"), 3) : componentInstance10.$message.error(componentInstance10.$t("displayModel.DelModelFailed"), 3);
          });
        },
        cancelText: componentInstance10.$t("displayModel.ConfirmCancel"),
        onCancel: function () {}
      });
    },
    handleCancel: function (valueL) {
      this.visible = false;
    },
    getModelList: function () {
      this.modelList = [];
      var componentInstance11 = this;
      this.loading = true;
      displayModelApi.displayModelList({
        DisplayType: 1
      }).then(function (response8) {
        if (null != response8.data.list) for (var numericValue8 = 0; numericValue8 < response8.data.list.length; numericValue8++) {
          var resultRecord = {};
          resultRecord.name = response8.data.list[numericValue8].name;
          resultRecord.description = response8.data.list[numericValue8].description;
          resultRecord.uuid = response8.data.list[numericValue8].displayUid;
          "" == response8.data.list[numericValue8].DisplayImage ? resultRecord.DisplayImage = "" : resultRecord.DisplayImage = response8.data.list[numericValue8].DisplayImage;
          componentInstance11.modelList.push(resultRecord);
          resultRecord = {};
        }
        componentInstance11.loading = false;
      });
    }
  }
};</script>
<style src="@legacy-styles/chunks/chunk-6d812022.css"></style>

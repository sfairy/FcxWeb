<template>
<div class="digital-twin-page">
  <a-card :loading="loading" :bordered="false" :title="$t('displayModel3D.DisplayList')" class="project-list digital-twin-list-card">
    <a slot="extra">
      <a-button type="primary" icon="plus" v-auth="`add`" @click="(clickEvent) => { visible=true,isEditStatus=0; }">
        {{ " "+$t("displayModel3D.AddModel")+" " }}</a-button>
      </a>
      <a-list :grid="{gutter:16,column:3}" :dataSource="modelList" :pagination="pagination">
        <template #renderItem="slotScope">
          <a-list-item>
            <a-card id="display3dCard" hoverable="" class="digital-twin-card">
              <a-card-meta :title="slotScope.name" :description="slotScope.description">
              </a-card-meta>
              <template #cover>
                <vue-hover-mask>
                  <img :src="''==slotScope.DisplayImage?'/static/images/appDefaultCover.svg':slotScope.DisplayImage" class="digital-twin-cover"/>
                  <template #action>
                    <div class="digital-twin-upload-mask" @click="(clickEvent2) => (updateImageIndex(slotData))">
                      <a-upload progress="line" name="file" :multiple="true" :action="uploadDisPlayUrl+'/'+slotScope.uuid" :showUploadList="false" :beforeUpload="beforeUpload" @change="afterUpload">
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
                  <router-link :to="'/DisPlay3DEditor/'.concat(slotScope.uuid)" target="_blank" v-auth="`edit`" class="digital-twin-action">
                    <a-icon type="form">
                    </a-icon>
                    {{ " "+$t("displayModel3D.ModelDesign") }}</router-link>
                    <router-link :to="'/DisPlay3DRunApp/'.concat(slotScope.uuid)" target="_blank" class="digital-twin-action">
                      <a-icon type="play-circle">
                      </a-icon>
                      {{ " "+$t("displayModel3D.modelRun") }}</router-link>
                      <a-dropdown>
                        <a class="ant-dropdown-link digital-twin-action digital-twin-action-muted" @click="(clickEvent3) => { clickEvent3.preventDefault(); }">
                          {{ " "+$t("displayModel3D.More")+" " }}
                          <a-icon type="down">
                          </a-icon>
                        </a>
                        <template #overlay>
                          <a-menu>
                            <a-menu-item>
                              <a v-auth="`edit`" style="color: #565c64; font-size: 13px" @click="(clickEvent4) => (ShowModelUser(slotScope.uuid))">
                                <icon-font type="icon-authority" style="color: #565c64; font-size: 15px">
                                </icon-font>
                                {{ " "+$t("displayModel3D.Auth") }}</a>
                              </a-menu-item>
                              <a-menu-item>
                                <a v-auth="`edit`" style="color: #565c64; font-size: 13px" @click="(clickEvent5) => (copyFn('/#/DisPlay3DRunApp/'.concat(slotScope.uuid)))">
                                  <a-icon type="share-alt">
                                  </a-icon>
                                  {{ " "+$t("displayModel3D.ModelShare") }}</a>
                                </a-menu-item>
                                <a-menu-item>
                                  <a v-auth="`edit`" style="color: #565c64; font-size: 13px" @click="(clickEvent6) => (showEditModel(slotScope,slotData))">
                                    <a-icon type="edit">
                                    </a-icon>
                                    {{ " "+$t("displayModel3D.ModelEdit") }}</a>
                                  </a-menu-item>
                                  <a-menu-item>
                                    <a v-auth="`delete`" style="color: #565c64; font-size: 13px" @click="(clickEvent7) => (delModel(slotScope.uuid,slotData))">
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
                  <a-modal :title="0===isEditStatus?$t('displayModel3D.AddModel'):$t('displayModel3D.EditModelTitle')" v-model="visible">
                    <template>
                      <a-button type="primary" v-auth="0===isEditStatus?'add':'edit'" @click="doWhat">
                        {{ " "+$t("displayModel3D.ModelSure")+" " }}</a-button>
                        <a-button @click="handleCancel">
                          {{ " "+$t("displayModel3D.ModelCancel")+" " }}</a-button>
                        </template>
                        <a-form :form="AddModelForm" :label-col="{span:3}" :wrapper-col="{span:18}">
                          <a-form-item :label="$t('displayModel3D.ModelName')">
                            <a-input v-decorator="['name',{rules:[{required:true,message:$t('displayModel3D.ModelName')}]}]">
                            </a-input>
                          </a-form-item>
                          <a-form-item :label="$t('displayModel3D.ModelDescription')">
                            <a-textarea v-decorator="['description',{rules:[{required:true,message:$t('displayModel3D.ModelDescription')}]}]">
                            </a-textarea>
                          </a-form-item>
                          <a-form-item :label="$t('displayModel3D.ModelDescription')" style="display: none">
                            <a-input v-decorator="['uuid',{rules:[{required:false}]}]">
                            </a-input>
                          </a-form-item>
                        </a-form>
                      </a-modal>
                      <a-modal footer="" width="620" wrapClassName="display-auth-transfer-modal" :title="$t('displayModel3D.AuthManage')" :bodyStyle="{height:'450px'}" v-model="addAuthVisible">
                        <a-transfer :listStyle="{height:'400px',width:'220px'}" :titles="[$t('displayModel3D.UserList'),$t('displayModel3D.AuthUserList')]" :data-source="UserList" show-search="" :filter-option="filterOption" :target-keys="targetKeys" :render="function(renderEvent){return renderEvent.title;}" @change="handleChange" @search="handleSearch">
                        </a-transfer>
                      </a-modal>
                    </div>
</template>

<script>import * as displayModelApi from "@/api/services/displayModelApi.js";
import VueHoverMaskComponent from "@/components/common/VueHoverMask.vue";
import * as routes from "@/constants/routes.js";
import * as userAuthApi from "@/api/services/userAuthApi.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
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
        content: this.$t("configComponent.uploading"),
        duration: 0
      });
    },
    SystemUserList: function () {
      var componentInstance = this;
      componentInstance.UserList = [];
      userAuthApi.systemDisplayUserList().then(function (response2) {
        if (response2.data.code == 0) {
          var localUserList = response2.data.List || response2.data.list || [];
          for (var numericValue3 = 0; numericValue3 < localUserList.length; numericValue3++) {
            var entityRecord = {
              key: numericValue3.toString(),
              title: localUserList[numericValue3].name,
              uuid: localUserList[numericValue3].uuid,
              Username: localUserList[numericValue3].Username,
              chosen: 2 * Math.random() > 1
            };
            componentInstance.UserList.push(entityRecord);
          }
        }
      }).finally(function () {
        componentInstance.messageShowLoad = false;
        componentInstance.refIconLoading = false;
      });
    },
    copyFn: function (inputValue) {
      inputValue = location.protocol + "//" + location.hostname + ":" + location.port + inputValue;
      var createElementValue = document.createElement("input");
      createElementValue.setAttribute("value", inputValue);
      document.body.appendChild(createElementValue);
      createElementValue.select();
      try {
        document.execCommand("copy") && (document.body.removeChild(createElementValue), this.$message.success(this.$t("device.CopySuccess")));
      } catch (localValue) {
        this.$message.error(this.$t("device.CopyFailed"));
      }
    },
    afterUpload: function (fileValue) {
      if ("done" === fileValue.file.status) {
        var responseValue = fileValue.file.response;
        this.$message.destroy();
        responseValue.Code == 200 ? (this.modelList[this.listIndex].DisplayImage = responseValue.Path, this.$message.success(this.$t("component.systemImageModel.uploadSuccess"))) : this.$message.error(this.$t("component.systemImageModel.uploadFailed"));
      }
    },
    doWhat: function (resultValue) {
      this.isEditStatus == 0 ? this.addModel(resultValue) : this.editModel();
    },
    addModel: function (event) {
      var componentInstance2 = this;
      event.preventDefault();
      this.AddModelForm.validateFields(function (selectedValue) {
        if (!selectedValue) {
          var entityRecord2 = {
              name: componentInstance2.AddModelForm.getFieldValue("name"),
              description: componentInstance2.AddModelForm.getFieldValue("description"),
              DisplayType: 2
            },
            localValue2 = componentInstance2;
          displayModelApi.displayModelAdd(entityRecord2).then(function (response3) {
            response3.data.code == 4002 ? (localValue2.getModelList(), localValue2.visible = false, localValue2.$message.success(localValue2.$t("displayModel3D.AddModelSuccess"), 3)) : response3.data.code == 4001 ? localValue2.$message.error(localValue2.$t("displayModel3D.ModelExist"), 3) : response3.data.code == 4003 ? localValue2.$message.error(localValue2.$t("displayModel3D.AddModelFailed"), 3) : response3.data.code == 4005 && localValue2.$message.error(localValue2.$t("displayModel3D.AppOutCount"), 3);
          });
        }
      });
    },
    showEditModel: function (record, cellValue) {
      this.visible = true;
      this.isEditStatus = 1;
      this.editIndex = cellValue;
      var componentInstance3 = this;
      setTimeout(function () {
        componentInstance3.AddModelForm.setFieldsValue({
          name: record.name,
          uuid: record.uuid,
          description: record.description
        });
      }, 300);
    },
    editModel: function () {
      var componentInstance4 = this;
      this.AddModelForm.validateFields(function (rowValue) {
        if (!rowValue) {
          var uuidRecord = {
              uuid: componentInstance4.AddModelForm.getFieldValue("uuid"),
              updateData: {
                name: componentInstance4.AddModelForm.getFieldValue("name"),
                description: componentInstance4.AddModelForm.getFieldValue("description")
              }
            },
            localValue3 = componentInstance4;
          displayModelApi.displayModelEdit(uuidRecord).then(function (response4) {
            if (response4.data.code == 200) {
              localValue3.visible = false;
              for (var numericValue4 = 0; numericValue4 < localValue3.modelList.length; numericValue4++) if (localValue3.modelList[numericValue4].uuid == uuidRecord.uuid) {
                localValue3.modelList[numericValue4].name = uuidRecord.updateData.name;
                localValue3.modelList[numericValue4].description = uuidRecord.updateData.description;
                break;
              }
              localValue3.$message.success(localValue3.$t("displayModel3D.EditModelSuccess"), 3);
            } else response4.data.code == 4001 ? localValue3.$message.error(localValue3.$t("displayModel3D.ModelExist"), 3) : response4.data.code == 500 && localValue3.$message.error(localValue3.$t("displayModel3D.EditModelFailed"), 3);
          });
        }
      });
    },
    DelModelUser: function (lengthValue2) {
      for (var componentInstance5 = this, itemList2 = [], numericValue5 = 0; numericValue5 < lengthValue2.length; numericValue5++) itemList2.push(lengthValue2[numericValue5].uuid);
      var displayuuidRecord = {
        displayuuid: this.selectDisplayUuid,
        users: itemList2
      };
      displayModelApi.modelDelUser(displayuuidRecord).finally(function () {
        componentInstance5.messageShowLoad = false;
        componentInstance5.refIconLoading = false;
      });
    },
    AddModelUser: function (payloadValue) {
      var componentInstance6 = this,
        displayuuidRecord2 = {
          displayuuid: this.selectDisplayUuid,
          users: payloadValue
        };
      displayModelApi.modelAddUser(displayuuidRecord2).finally(function () {
        componentInstance6.messageShowLoad = false;
        componentInstance6.refIconLoading = false;
      });
    },
    GetDisplayModelUser: function () {
      var componentInstance7 = this,
        displayuuidRecord3 = {
          displayuuid: this.selectDisplayUuid
        };
      displayModelApi.getModelUsers(displayuuidRecord3).then(function (response5) {
        if (response5.data.code == 200) {
          for (var numericValue6 = 0; numericValue6 < (response5.data.List || []).length; numericValue6++) for (var numericValue7 = 0; numericValue7 < componentInstance7.UserList.length; numericValue7++) (response5.data.List || [])[numericValue6].suuid == componentInstance7.UserList[numericValue7].uuid && componentInstance7.targetKeys.push(componentInstance7.UserList[numericValue7].key);
        }
      }).finally(function () {
        componentInstance7.messageShowLoad = false;
        componentInstance7.refIconLoading = false;
      });
    },
    delModel: function (valueA, valueB) {
      var componentInstance8 = this;
      this.$confirm({
        title: componentInstance8.$t("displayModel3D.DelModelConfirm"),
        okText: componentInstance8.$t("displayModel3D.ConfirmOk"),
        onOk: function () {
          var displayUidRecord = {
            displayUid: valueA
          };
          displayModelApi.displayModelDel(displayUidRecord).then(function (response6) {
            response6.data.code == 200 ? (componentInstance8.getModelList(), componentInstance8.$message.success(componentInstance8.$t("displayModel3D.DelModelSuccess"), 3)) : response6.data.code == 2004 ? componentInstance8.$message.error(componentInstance8.$t("displayModel3D.modelHavedBind"), 3) : componentInstance8.$message.error(componentInstance8.$t("displayModel3D.DelModelFailed"), 3);
          });
        },
        cancelText: componentInstance8.$t("displayModel3D.ConfirmCancel"),
        onCancel: function () {}
      });
    },
    handleCancel: function () {
      this.visible = false;
    },
    getModelList: function () {
      this.modelList = [];
      var componentInstance9 = this;
      this.loading = true;
      displayModelApi.displayModelList({
        DisplayType: 2
      }).then(function (response7) {
        if (null != response7.data.list) for (var numericValue8 = 0; numericValue8 < response7.data.list.length; numericValue8++) {
          var resultRecord = {};
          resultRecord.name = response7.data.list[numericValue8].name;
          resultRecord.description = response7.data.list[numericValue8].description;
          resultRecord.uuid = response7.data.list[numericValue8].displayUid;
          "" == response7.data.list[numericValue8].DisplayImage ? resultRecord.DisplayImage = "" : resultRecord.DisplayImage = response7.data.list[numericValue8].DisplayImage;
          componentInstance9.modelList.push(resultRecord);
          resultRecord = {};
        }
        componentInstance9.loading = false;
      });
    }
  }
};</script>
<style>
/* 反编译自原项目编译样式 chunk-4647540c.css */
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
  -webkit-animation: nprogress-spinner-5fe1246f 0.4s linear infinite;
  animation: nprogress-spinner-5fe1246f 0.4s linear infinite;
}
.nprogress-custom-parent {
  overflow: hidden;
  position: relative;
}
.nprogress-custom-parent #nprogress .bar,
.nprogress-custom-parent #nprogress .spinner {
  position: absolute;
}
@-webkit-keyframes nprogress-spinner-5fe1246f {
  0% {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
  }
}
@keyframes nprogress-spinner-5fe1246f {
  0% {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
    transform: rotate(1turn);
  }
}
.operator {
  margin-bottom: 18px;
}
.ant-table-thead > tr > th {
  padding: 10px 10px;
  overflow-wrap: break-word;
}
.ant-table-tbody > tr > td {
  padding: 7px 5px;
  overflow-wrap: break-word;
}
.ant-table-thead > tr > th {
  color: #909399;
  font-weight: 500;
  text-align: left;
  -webkit-transition: background 0.3s ease;
  transition: background 0.3s ease;
}
.permission-block {
  margin-bottom: 8px;
}
.permission-title {
  margin-bottom: 10px;
  color: #606266;
  font-weight: 500;
}
.menu-permission-panel {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  gap: 12px;
  min-height: 320px;
}
.menu-operation-pane,
.menu-tree-pane {
  max-height: 470px;
  overflow-y: auto;
  overflow-x: hidden;
  border: 1px solid #ebeef5;
  border-radius: 4px;
  background: #fff;
}
.menu-tree-pane {
  padding: 8px 8px 8px 4px;
  min-height: 310px;
}
.menu-operation-pane {
  padding: 10px 12px;
  max-height: none;
}
.menu-operation-title {
  margin-bottom: 10px;
  color: #606266;
  font-size: 13px;
  font-weight: 500;
}
.menu-operation-list {
  display: block;
}
.menu-operation-row {
  display: grid;
  grid-template-columns: minmax(120px, 160px) 1fr;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 16px;
  min-height: 38px;
  padding: 4px 0;
}
.menu-operation-name {
  min-width: 0;
  overflow: hidden;
  color: #303133;
  font-size: 13px;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.menu-operation-group {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  min-width: 0;
  -webkit-column-gap: 22px;
  -moz-column-gap: 22px;
  column-gap: 22px;
  -ms-flex-wrap: nowrap;
  flex-wrap: nowrap;
  white-space: nowrap;
}
.menu-operation-group .ant-checkbox-wrapper {
  margin-left: 0;
  line-height: 24px;
  white-space: nowrap;
}
.device-permission-block {
  height: 100%;
  margin-bottom: 0;
}
.device-permission-tip {
  margin-bottom: 8px;
  color: #909399;
  font-size: 12px;
}
.device-tree-pane {
  height: 430px;
  overflow-y: auto;
  overflow-x: hidden;
  border: 1px solid #ebeef5;
  border-radius: 4px;
  padding: 8px 8px 8px 4px;
  background: #fff;
}
</style>
<style>
/* 反编译自原项目编译样式 chunk-529d74c6.css */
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
  -webkit-animation: nprogress-spinner-d814995c 0.4s linear infinite;
  animation: nprogress-spinner-d814995c 0.4s linear infinite;
}
.nprogress-custom-parent {
  overflow: hidden;
  position: relative;
}
.nprogress-custom-parent #nprogress .bar,
.nprogress-custom-parent #nprogress .spinner {
  position: absolute;
}
@-webkit-keyframes nprogress-spinner-d814995c {
  0% {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
  }
}
@keyframes nprogress-spinner-d814995c {
  0% {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
    transform: rotate(1turn);
  }
}
.digital-twin-page {
  min-height: calc(100vh - 156px);
  padding: 8px 10px 12px;
  background: #f5f7fa;
}
.digital-twin-list-card {
  min-height: 464px;
  overflow: hidden;
  border: 1px solid #e4eaf1 !important;
  border-radius: 8px !important;
  background: #fff;
  -webkit-box-shadow: 0 3px 14px rgba(23, 35, 44, 0.04) !important;
  box-shadow: 0 3px 14px rgba(23, 35, 44, 0.04) !important;
}
.digital-twin-list-card > .ant-card-head {
  min-height: 52px;
  padding: 0 20px;
  background: #fff !important;
  border-bottom: 1px solid #e4eaf1 !important;
}
.digital-twin-list-card > .ant-card-head .ant-card-head-title {
  position: relative;
  padding: 15px 0 15px 12px;
  color: #1f2933;
  font-size: 16px;
  font-weight: 700;
}
.digital-twin-list-card > .ant-card-head .ant-card-head-title:before {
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
.digital-twin-list-card > .ant-card-head .ant-card-extra {
  padding: 10px 0;
}
.digital-twin-list-card > .ant-card-body {
  min-height: 398px;
  padding: 16px 20px 24px;
}
.digital-twin-list-card .ant-list-item {
  padding: 0 0 18px;
}
.digital-twin-card {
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
.digital-twin-card:hover {
  border-color: #8bdede !important;
  -webkit-box-shadow: 0 6px 18px rgba(23, 35, 44, 0.08) !important;
  box-shadow: 0 6px 18px rgba(23, 35, 44, 0.08) !important;
  -webkit-transform: translateY(-1px);
  transform: translateY(-1px);
}
.digital-twin-cover {
  display: block;
  width: 100%;
  height: 184px;
  -o-object-fit: cover;
  object-fit: cover;
  cursor: pointer;
  background: #f1f4f7;
}
.digital-twin-upload-mask {
  margin-top: 20%;
}
.digital-twin-upload-icon {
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
.digital-twin-upload-text {
  display: inline-block;
  margin-top: 8px;
  color: #fff;
  font-size: 14px;
}
#display3dCard .ant-card-body {
  padding: 0;
  margin-top: 0;
  margin-bottom: 0;
  border-top: 1px solid #edf1f5;
}
.vue-hover-mask {
  border-radius: 8px 8px 0 0;
}
#display3dCard .ant-card-meta-detail {
  min-height: 58px;
  margin: 0;
  padding: 11px 14px 10px;
}
#display3dCard .ant-card-meta-detail > div:not(:last-child) {
  margin-bottom: 3px;
}
#display3dCard .ant-card-meta-title {
  color: #17232c;
  font-size: 14px;
  font-weight: 700;
  line-height: 20px;
}
#display3dCard .ant-card-meta-description {
  color: #6b7785;
  font-size: 13px;
  line-height: 18px;
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}
#display3dCard .ant-card-head {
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
#display3dCard .ant-card-actions > li {
  margin: 8px 0;
}
#display3dCard .digital-twin-action {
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
#display3dCard .digital-twin-action:hover {
  color: #13c2c2;
}
#display3dCard .digital-twin-action-muted {
  color: #6b7785;
}
</style>

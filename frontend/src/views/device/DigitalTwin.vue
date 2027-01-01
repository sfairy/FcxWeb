<template>
<div class="digital-twin-page">
  <a-card class="project-list digital-twin-list-card" :loading="loading" :bordered="false" :title="$t('displayModel3D.DisplayList')">
    <a slot="extra">
      <a-button type="primary" icon="plus" v-auth:role="'add'" @click="(event) => { visible=true,isEditStatus=0; }">
        {{ $t('displayModel3D.AddModel') }}</a-button>
      </a>
      <a-list :grid="{gutter:16,column:3}" :dataSource="modelList" :pagination="pagination">
        <template #renderItem="slotScope, slotData">
          <a-list-item>
            <a-card class="digital-twin-card" id="display3dCard" hoverable="">
              <a-card-meta :title="slotScope.name" :description="slotScope.description">
              </a-card-meta>
              <template #cover>
                <vue-hover-mask>
                  <img class="digital-twin-cover" :src="''==slotScope.DisplayImage?'/static/images/appDefaultCover.svg':slotScope.DisplayImage"/>
                  <template #action>
                    <div class="digital-twin-upload-mask" @click="updateImageIndex(slotData)">
                      <a-upload progress="line" name="file" :multiple="true" :action="uploadDisPlayUrl+'/'+slotScope.uuid" :showUploadList="false" :beforeUpload="beforeUpload" @change="afterUpload">
                        <a-row>
                          <span class="digital-twin-upload-icon">
                            <a-icon type="upload">
                            </a-icon>
                          </span>
                        </a-row>
                        <a-row>
                          <span class="digital-twin-upload-text">
                            {{ $t('displayModel3D.UploadImage') }}</span>
                          </a-row>
                        </a-upload>
                      </div>
                    </template>
                  </vue-hover-mask>
                </template>
                <template #actions>
                  <router-link class="digital-twin-action" :to="'/DisPlay3DEditor/'.concat(slotScope.uuid)" target="_blank" v-auth:role="'edit'">
                    <a-icon type="form">
                    </a-icon>
                    {{ $t('displayModel3D.ModelDesign') }}</router-link>
                    <router-link class="digital-twin-action" :to="'/DisPlay3DRunApp/'.concat(slotScope.uuid)" target="_blank">
                      <a-icon type="play-circle">
                      </a-icon>
                      {{ $t('displayModel3D.modelRun') }}</router-link>
                      <a-dropdown>
                        <a class="ant-dropdown-link digital-twin-action digital-twin-action-muted" @click="(event) => { event.preventDefault(); }">
                          {{ $t('displayModel3D.More') }}
                          <a-icon type="down">
                          </a-icon>
                        </a>
                        <template #overlay>
                          <a-menu>
                            <a-menu-item>
                              <a style="color: #565c64; font-size: 13px" v-auth:role="'edit'" @click="ShowModelUser(slotScope.uuid)">
                                <icon-font style="color: #565c64; font-size: 15px" type="icon-authority">
                                </icon-font>
                                {{ $t('displayModel3D.Auth') }}</a>
                              </a-menu-item>
                              <a-menu-item>
                                <a style="color: #565c64; font-size: 13px" v-auth:role="'edit'" @click="copyFn('/#/DisPlay3DRunApp/'.concat(slotScope.uuid))">
                                  <a-icon type="share-alt">
                                  </a-icon>
                                  {{ $t('displayModel3D.ModelShare') }}</a>
                                </a-menu-item>
                                <a-menu-item>
                                  <a style="color: #565c64; font-size: 13px" v-auth:role="'edit'" @click="showEditModel(slotScope,slotData)">
                                    <a-icon type="edit">
                                    </a-icon>
                                    {{ $t('displayModel3D.ModelEdit') }}</a>
                                  </a-menu-item>
                                  <a-menu-item>
                                    <a style="color: #565c64; font-size: 13px" v-auth:role="'delete'" @click="delModel(slotScope.uuid,slotData)">
                                      <a-icon type="delete">
                                      </a-icon>
                                      {{ $t('displayModel3D.ModelDelete') }}</a>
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
                    <template slot="footer">
                      <a-button type="primary" v-auth:role="0===isEditStatus?'add':'edit'" @click="doWhat">
                        {{ $t('displayModel3D.ModelSure') }}</a-button>
                        <a-button @click="handleCancel">
                          {{ $t('displayModel3D.ModelCancel') }}</a-button>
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
                          <a-form-item style="display: none" :label="$t('displayModel3D.ModelDescription')">
                            <a-input v-decorator="['uuid',{rules:[{required:false}]}]">
                            </a-input>
                          </a-form-item>
                        </a-form>
                      </a-modal>
                      <a-modal :footer="null" :width="620" wrapClassName="display-auth-transfer-modal" :title="$t('displayModel3D.AuthManage')" :bodyStyle="{height:'450px'}" v-model="addAuthVisible">
                        <a-transfer :listStyle="{height:'400px',width:'220px'}" :titles="[$t('displayModel3D.UserList'),$t('displayModel3D.AuthUserList')]" :data-source="UserList" show-search="" :filter-option="filterOption" :target-keys="targetKeys" :render="function(value){return value.title;}" @change="handleChange" @search="handleSearch">
                        </a-transfer>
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
  name: "ISM3DAppList",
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
        content: this.$t("configComponent.uploading"),
        duration: 0
      });
    },
    SystemUserList: function(this: any) {
      var componentInstance = this;
      componentInstance.UserList = [];
      userAuthApi.systemDisplayUserList().then(function(this: any, response?: any) {
        if (response.data.code == 0) {
          var localUserList = response.data.List || response.data.list || [];
          for (var numericValueTertiary = 0; numericValueTertiary < localUserList.length; numericValueTertiary++) {
            var entityRecord: Record<string, any> = {
              key: numericValueTertiary.toString(),
              title: localUserList[numericValueTertiary].name,
              uuid: localUserList[numericValueTertiary].uuid,
              Username: localUserList[numericValueTertiary].Username,
              chosen: 2 * Math.random() > 1
            };
            componentInstance.UserList.push(entityRecord);
          }
        }
      }).finally(function(this: any) {
        componentInstance.messageShowLoad = false;
        componentInstance.refIconLoading = false;
      });
    },
    copyFn: function(this: any, inputValue?: any) {
      inputValue = location.protocol + "//" + location.hostname + ":" + location.port + inputValue;
      var createElementValue = document.createElement("input");
      createElementValue.setAttribute("value", inputValue);
      document.body.appendChild(createElementValue);
      createElementValue.select();
      try {
        document.execCommand("copy") && (document.body.removeChild(createElementValue), this.$message.success(this.$t("device.CopySuccess")));
      } catch (localValue: any) {
        this.$message.error(this.$t("device.CopyFailed"));
      }
    },
    afterUpload: function(this: any, fileValue?: any) {
      if ("done" === fileValue.file.status) {
        var responseValue = fileValue.file.response;
        this.$message.destroy();
        responseValue.Code == 200 ? (this.modelList[this.listIndex].DisplayImage = responseValue.Path, this.$message.success(this.$t("component.systemImageModel.uploadSuccess"))) : this.$message.error(this.$t("component.systemImageModel.uploadFailed"));
      }
    },
    doWhat: function(this: any, resultValue?: any) {
      this.isEditStatus == 0 ? this.addModel(resultValue) : this.editModel();
    },
    addModel: function(this: any, event?: any) {
      var componentInstanceSecondary = this;
      event.preventDefault();
      this.AddModelForm.validateFields(function(this: any, selectedValue?: any) {
        if (!selectedValue) {
          var entityRecordSecondary: Record<string, any> = {
              name: componentInstanceSecondary.AddModelForm.getFieldValue("name"),
              description: componentInstanceSecondary.AddModelForm.getFieldValue("description"),
              DisplayType: 2
            },
            currentValueSecondary = componentInstanceSecondary;
          displayModelApi.displayModelAdd(entityRecordSecondary).then(function(this: any, responseSecondary?: any) {
            responseSecondary.data.code == 4002 ? (currentValueSecondary.getModelList(), currentValueSecondary.visible = false, currentValueSecondary.$message.success(currentValueSecondary.$t("displayModel3D.AddModelSuccess"), 3)) : responseSecondary.data.code == 4001 ? currentValueSecondary.$message.error(currentValueSecondary.$t("displayModel3D.ModelExist"), 3) : responseSecondary.data.code == 4003 ? currentValueSecondary.$message.error(currentValueSecondary.$t("displayModel3D.AddModelFailed"), 3) : responseSecondary.data.code == 4005 && currentValueSecondary.$message.error(currentValueSecondary.$t("displayModel3D.AppOutCount"), 3);
          });
        }
      });
    },
    showEditModel: function(this: any, recordItem?: any, cellValue?: any) {
      this.visible = true;
      this.isEditStatus = 1;
      this.editIndex = cellValue;
      var componentInstanceTertiary = this;
      setTimeout(function(this: any) {
        componentInstanceTertiary.AddModelForm.setFieldsValue({
          name: recordItem.name,
          uuid: recordItem.uuid,
          description: recordItem.description
        });
      }, 300);
    },
    editModel: function(this: any) {
      var componentInstanceQuaternary = this;
      this.AddModelForm.validateFields(function(this: any, rowValue?: any) {
        if (!rowValue) {
          var uuidRecord: Record<string, any> = {
              uuid: componentInstanceQuaternary.AddModelForm.getFieldValue("uuid"),
              updateData: {
                name: componentInstanceQuaternary.AddModelForm.getFieldValue("name"),
                description: componentInstanceQuaternary.AddModelForm.getFieldValue("description")
              }
            },
            currentValueTertiary = componentInstanceQuaternary;
          displayModelApi.displayModelEdit(uuidRecord).then(function(this: any, responseTertiary?: any) {
            if (responseTertiary.data.code == 200) {
              currentValueTertiary.visible = false;
              for (var numericValueQuaternary = 0; numericValueQuaternary < currentValueTertiary.modelList.length; numericValueQuaternary++) if (currentValueTertiary.modelList[numericValueQuaternary].uuid == uuidRecord.uuid) {
                currentValueTertiary.modelList[numericValueQuaternary].name = uuidRecord.updateData.name;
                currentValueTertiary.modelList[numericValueQuaternary].description = uuidRecord.updateData.description;
                break;
              }
              currentValueTertiary.$message.success(currentValueTertiary.$t("displayModel3D.EditModelSuccess"), 3);
            } else responseTertiary.data.code == 4001 ? currentValueTertiary.$message.error(currentValueTertiary.$t("displayModel3D.ModelExist"), 3) : responseTertiary.data.code == 500 && currentValueTertiary.$message.error(currentValueTertiary.$t("displayModel3D.EditModelFailed"), 3);
          });
        }
      });
    },
    DelModelUser: function(this: any, lengthValueSecondary?: any) {
      for (var componentInstanceQuinary = this, itemListSecondary: any[] = [], numericValueQuinary = 0; numericValueQuinary < lengthValueSecondary.length; numericValueQuinary++) itemListSecondary.push(lengthValueSecondary[numericValueQuinary].uuid);
      var displayuuidRecord: Record<string, any> = {
        displayuuid: this.selectDisplayUuid,
        users: itemListSecondary
      };
      displayModelApi.modelDelUser(displayuuidRecord).finally(function(this: any) {
        componentInstanceQuinary.messageShowLoad = false;
        componentInstanceQuinary.refIconLoading = false;
      });
    },
    AddModelUser: function(this: any, payloadValue?: any) {
      var componentInstanceSenary = this,
        displayuuidRecordSecondary: Record<string, any> = {
          displayuuid: this.selectDisplayUuid,
          users: payloadValue
        };
      displayModelApi.modelAddUser(displayuuidRecordSecondary).finally(function(this: any) {
        componentInstanceSenary.messageShowLoad = false;
        componentInstanceSenary.refIconLoading = false;
      });
    },
    GetDisplayModelUser: function(this: any) {
      var componentInstanceSeptenary = this,
        displayuuidRecordTertiary: Record<string, any> = {
          displayuuid: this.selectDisplayUuid
        };
      displayModelApi.getModelUsers(displayuuidRecordTertiary).then(function(this: any, responseQuaternary?: any) {
        if (responseQuaternary.data.code == 200) {
          for (var numericValueSenary = 0; numericValueSenary < (responseQuaternary.data.List || []).length; numericValueSenary++) for (var numericValueSeptenary = 0; numericValueSeptenary < componentInstanceSeptenary.UserList.length; numericValueSeptenary++) (responseQuaternary.data.List || [])[numericValueSenary].suuid == componentInstanceSeptenary.UserList[numericValueSeptenary].uuid && componentInstanceSeptenary.targetKeys.push(componentInstanceSeptenary.UserList[numericValueSeptenary].key);
        }
      }).finally(function(this: any) {
        componentInstanceSeptenary.messageShowLoad = false;
        componentInstanceSeptenary.refIconLoading = false;
      });
    },
    delModel: function(this: any, fieldValueTertiary?: any, fieldValueQuaternary?: any) {
      var componentInstanceOctonary = this;
      this.$confirm({
        title: componentInstanceOctonary.$t("displayModel3D.DelModelConfirm"),
        okText: componentInstanceOctonary.$t("displayModel3D.ConfirmOk"),
        onOk: function(this: any) {
          var displayUidRecord: Record<string, any> = {
            displayUid: fieldValueTertiary
          };
          displayModelApi.displayModelDel(displayUidRecord).then(function(this: any, responseQuinary?: any) {
            responseQuinary.data.code == 200 ? (componentInstanceOctonary.getModelList(), componentInstanceOctonary.$message.success(componentInstanceOctonary.$t("displayModel3D.DelModelSuccess"), 3)) : responseQuinary.data.code == 2004 ? componentInstanceOctonary.$message.error(componentInstanceOctonary.$t("displayModel3D.modelHavedBind"), 3) : componentInstanceOctonary.$message.error(componentInstanceOctonary.$t("displayModel3D.DelModelFailed"), 3);
          });
        },
        cancelText: componentInstanceOctonary.$t("displayModel3D.ConfirmCancel"),
        onCancel: function(this: any) {}
      });
    },
    handleCancel: function(this: any) {
      this.visible = false;
    },
    getModelList: function(this: any) {
      this.modelList = [];
      var componentInstanceNonary = this;
      this.loading = true;
      displayModelApi.displayModelList({
        DisplayType: 2
      }).then(function(this: any, responseSenary?: any) {
        if (null != responseSenary.data.list) for (var numericValueOctonary = 0; numericValueOctonary < responseSenary.data.list.length; numericValueOctonary++) {
          var resultRecord: any = {};
          resultRecord.name = responseSenary.data.list[numericValueOctonary].name;
          resultRecord.description = responseSenary.data.list[numericValueOctonary].description;
          resultRecord.uuid = responseSenary.data.list[numericValueOctonary].displayUid;
          "" == responseSenary.data.list[numericValueOctonary].DisplayImage ? resultRecord.DisplayImage = "" : resultRecord.DisplayImage = responseSenary.data.list[numericValueOctonary].DisplayImage;
          componentInstanceNonary.modelList.push(resultRecord);
          resultRecord = {};
        }
        componentInstanceNonary.loading = false;
      });
    }
  }
});
</script>
<style src="@/styles/views/device/DigitalTwin.css"></style>


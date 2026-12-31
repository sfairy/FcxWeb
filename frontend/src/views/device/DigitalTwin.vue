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

<script>import * as displayModelApi from "@/api/services/DisplayModelApi";
import VueHoverMaskComponent from "@/components/common/VueHoverMask.vue";
import * as routes from "@/constants/Routes";
import * as userAuthApi from "@/api/services/UserAuthApi";
import * as componentNormalizer from "@/utils/modules/ComponentNormalizer";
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
        content: this.$t("configComponent.uploading"),
        duration: 0
      });
    },
    SystemUserList: function () {
      var componentInstance = this;
      componentInstance.UserList = [];
      userAuthApi.systemDisplayUserList().then(function (response) {
        if (response.data.code == 0) {
          var localUserList = response.data.List || response.data.list || [];
          for (var numericValueTertiary = 0; numericValueTertiary < localUserList.length; numericValueTertiary++) {
            var entityRecord = {
              key: numericValueTertiary.toString(),
              title: localUserList[numericValueTertiary].name,
              uuid: localUserList[numericValueTertiary].uuid,
              Username: localUserList[numericValueTertiary].Username,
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
      var componentInstanceSecondary = this;
      event.preventDefault();
      this.AddModelForm.validateFields(function (selectedValue) {
        if (!selectedValue) {
          var entityRecordSecondary = {
              name: componentInstanceSecondary.AddModelForm.getFieldValue("name"),
              description: componentInstanceSecondary.AddModelForm.getFieldValue("description"),
              DisplayType: 2
            },
            currentValueSecondary = componentInstanceSecondary;
          displayModelApi.displayModelAdd(entityRecordSecondary).then(function (responseSecondary) {
            responseSecondary.data.code == 4002 ? (currentValueSecondary.getModelList(), currentValueSecondary.visible = false, currentValueSecondary.$message.success(currentValueSecondary.$t("displayModel3D.AddModelSuccess"), 3)) : responseSecondary.data.code == 4001 ? currentValueSecondary.$message.error(currentValueSecondary.$t("displayModel3D.ModelExist"), 3) : responseSecondary.data.code == 4003 ? currentValueSecondary.$message.error(currentValueSecondary.$t("displayModel3D.AddModelFailed"), 3) : responseSecondary.data.code == 4005 && currentValueSecondary.$message.error(currentValueSecondary.$t("displayModel3D.AppOutCount"), 3);
          });
        }
      });
    },
    showEditModel: function (recordItem, cellValue) {
      this.visible = true;
      this.isEditStatus = 1;
      this.editIndex = cellValue;
      var componentInstanceTertiary = this;
      setTimeout(function () {
        componentInstanceTertiary.AddModelForm.setFieldsValue({
          name: recordItem.name,
          uuid: recordItem.uuid,
          description: recordItem.description
        });
      }, 300);
    },
    editModel: function () {
      var componentInstanceQuaternary = this;
      this.AddModelForm.validateFields(function (rowValue) {
        if (!rowValue) {
          var uuidRecord = {
              uuid: componentInstanceQuaternary.AddModelForm.getFieldValue("uuid"),
              updateData: {
                name: componentInstanceQuaternary.AddModelForm.getFieldValue("name"),
                description: componentInstanceQuaternary.AddModelForm.getFieldValue("description")
              }
            },
            currentValueTertiary = componentInstanceQuaternary;
          displayModelApi.displayModelEdit(uuidRecord).then(function (responseTertiary) {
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
    DelModelUser: function (lengthValueSecondary) {
      for (var componentInstanceQuinary = this, itemListSecondary = [], numericValueQuinary = 0; numericValueQuinary < lengthValueSecondary.length; numericValueQuinary++) itemListSecondary.push(lengthValueSecondary[numericValueQuinary].uuid);
      var displayuuidRecord = {
        displayuuid: this.selectDisplayUuid,
        users: itemListSecondary
      };
      displayModelApi.modelDelUser(displayuuidRecord).finally(function () {
        componentInstanceQuinary.messageShowLoad = false;
        componentInstanceQuinary.refIconLoading = false;
      });
    },
    AddModelUser: function (payloadValue) {
      var componentInstanceSenary = this,
        displayuuidRecordSecondary = {
          displayuuid: this.selectDisplayUuid,
          users: payloadValue
        };
      displayModelApi.modelAddUser(displayuuidRecordSecondary).finally(function () {
        componentInstanceSenary.messageShowLoad = false;
        componentInstanceSenary.refIconLoading = false;
      });
    },
    GetDisplayModelUser: function () {
      var componentInstanceSeptenary = this,
        displayuuidRecordTertiary = {
          displayuuid: this.selectDisplayUuid
        };
      displayModelApi.getModelUsers(displayuuidRecordTertiary).then(function (responseQuaternary) {
        if (responseQuaternary.data.code == 200) {
          for (var numericValueSenary = 0; numericValueSenary < (responseQuaternary.data.List || []).length; numericValueSenary++) for (var numericValueSeptenary = 0; numericValueSeptenary < componentInstanceSeptenary.UserList.length; numericValueSeptenary++) (responseQuaternary.data.List || [])[numericValueSenary].suuid == componentInstanceSeptenary.UserList[numericValueSeptenary].uuid && componentInstanceSeptenary.targetKeys.push(componentInstanceSeptenary.UserList[numericValueSeptenary].key);
        }
      }).finally(function () {
        componentInstanceSeptenary.messageShowLoad = false;
        componentInstanceSeptenary.refIconLoading = false;
      });
    },
    delModel: function (fieldValueTertiary, fieldValueQuaternary) {
      var componentInstanceOctonary = this;
      this.$confirm({
        title: componentInstanceOctonary.$t("displayModel3D.DelModelConfirm"),
        okText: componentInstanceOctonary.$t("displayModel3D.ConfirmOk"),
        onOk: function () {
          var displayUidRecord = {
            displayUid: fieldValueTertiary
          };
          displayModelApi.displayModelDel(displayUidRecord).then(function (responseQuinary) {
            responseQuinary.data.code == 200 ? (componentInstanceOctonary.getModelList(), componentInstanceOctonary.$message.success(componentInstanceOctonary.$t("displayModel3D.DelModelSuccess"), 3)) : responseQuinary.data.code == 2004 ? componentInstanceOctonary.$message.error(componentInstanceOctonary.$t("displayModel3D.modelHavedBind"), 3) : componentInstanceOctonary.$message.error(componentInstanceOctonary.$t("displayModel3D.DelModelFailed"), 3);
          });
        },
        cancelText: componentInstanceOctonary.$t("displayModel3D.ConfirmCancel"),
        onCancel: function () {}
      });
    },
    handleCancel: function () {
      this.visible = false;
    },
    getModelList: function () {
      this.modelList = [];
      var componentInstanceNonary = this;
      this.loading = true;
      displayModelApi.displayModelList({
        DisplayType: 2
      }).then(function (responseSenary) {
        if (null != responseSenary.data.list) for (var numericValueOctonary = 0; numericValueOctonary < responseSenary.data.list.length; numericValueOctonary++) {
          var resultRecord = {};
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
};</script>
<style>
.vue-hover-mask{overflow:hidden;position:relative;line-height:1;background-color:#fff;border-radius:6px;-webkit-box-sizing:border-box;box-sizing:border-box;display:inline-block;font-size:0;vertical-align:middle}.vue-hover-mask_action{position:absolute;width:100%;height:100%;left:0;top:0;cursor:pointer;text-align:center;color:#fff;opacity:0;font-size:20px;z-index:1;background-color:rgba(0,0,0,.4);-webkit-transition:opacity .3s;transition:opacity .3s}.vue-hover-mask_action:after{display:inline-block;content:"";height:100%;vertical-align:middle}.vue-hover-mask_action:hover{opacity:1}.week-mode[data-v-d814995c]{overflow:hidden;-webkit-filter:invert(80%);filter:invert(80%)}.beauty-scroll[data-v-d814995c]{-ms-overflow-style:none;position:relative}.beauty-scroll[data-v-d814995c]::-webkit-scrollbar{width:3px;height:1px}.beauty-scroll[data-v-d814995c]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.beauty-scroll[data-v-d814995c]::-webkit-scrollbar-track{-webkit-box-shadow:inset 0 0 1px rgba(0,0,0,0);border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-d814995c],.ant-select-dropdown-menu[data-v-d814995c],.ant-select-tree[data-v-d814995c]{-ms-overflow-style:none}.ant-cascader-menu[data-v-d814995c]::-webkit-scrollbar,.ant-select-dropdown-menu[data-v-d814995c]::-webkit-scrollbar,.ant-select-tree[data-v-d814995c]::-webkit-scrollbar{width:3px;height:1px}.ant-cascader-menu[data-v-d814995c]::-webkit-scrollbar-thumb,.ant-select-dropdown-menu[data-v-d814995c]::-webkit-scrollbar-thumb,.ant-select-tree[data-v-d814995c]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.ant-cascader-menu[data-v-d814995c]::-webkit-scrollbar-track,.ant-select-dropdown-menu[data-v-d814995c]::-webkit-scrollbar-track,.ant-select-tree[data-v-d814995c]::-webkit-scrollbar-track{border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-d814995c]::-webkit-scrollbar-button,.ant-select-dropdown-menu[data-v-d814995c]::-webkit-scrollbar-button,.ant-select-tree[data-v-d814995c]::-webkit-scrollbar-button{display:none;width:0;height:0}.split-right[data-v-d814995c]:not(:last-child){border-right:1px solid rgba(98,98,98,.2)}.disabled[data-v-d814995c]{cursor:not-allowed;color:rgba(0,0,0,.25);pointer-events:none}#nprogress[data-v-d814995c]{pointer-events:none}#nprogress .bar[data-v-d814995c]{background:#13c2c2;position:fixed;z-index:1031;top:0;left:0;width:100%;height:2px}#nprogress .peg[data-v-d814995c]{display:block;position:absolute;right:0;width:100px;height:100%;-webkit-box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;opacity:1;-webkit-transform:rotate(3deg) translateY(-4px);transform:rotate(3deg) translateY(-4px)}#nprogress .spinner[data-v-d814995c]{display:block;position:fixed;z-index:1031;top:15px;right:15px}#nprogress .spinner-icon[data-v-d814995c]{width:18px;height:18px;-webkit-box-sizing:border-box;box-sizing:border-box;border:2px solid transparent;border-top-color:#13c2c2;border-left-color:#13c2c2;border-radius:50%;-webkit-animation:nprogress-spinner-d814995c .4s linear infinite;animation:nprogress-spinner-d814995c .4s linear infinite}.nprogress-custom-parent[data-v-d814995c]{overflow:hidden;position:relative}.nprogress-custom-parent #nprogress .bar[data-v-d814995c],.nprogress-custom-parent #nprogress .spinner[data-v-d814995c]{position:absolute}@-webkit-keyframes nprogress-spinner-d814995c{0%{-webkit-transform:rotate(0deg)}to{-webkit-transform:rotate(1turn)}}@keyframes nprogress-spinner-d814995c{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}}.digital-twin-page[data-v-d814995c]{min-height:calc(100vh - 156px);padding:8px 10px 12px;background:#f5f7fa}[data-v-d814995c] .digital-twin-list-card{min-height:464px;overflow:hidden;border:1px solid #e4eaf1!important;border-radius:8px!important;background:#fff;-webkit-box-shadow:0 3px 14px rgba(23,35,44,.04)!important;box-shadow:0 3px 14px rgba(23,35,44,.04)!important}[data-v-d814995c] .digital-twin-list-card>.ant-card-head{min-height:52px;padding:0 20px;background:#fff!important;border-bottom:1px solid #e4eaf1!important}[data-v-d814995c] .digital-twin-list-card>.ant-card-head .ant-card-head-title{position:relative;padding:15px 0 15px 12px;color:#1f2933;font-size:16px;font-weight:700}[data-v-d814995c] .digital-twin-list-card>.ant-card-head .ant-card-head-title:before{content:"";position:absolute;left:0;top:50%;width:3px;height:16px;border-radius:2px;background:#13c2c2;-webkit-transform:translateY(-50%);transform:translateY(-50%)}[data-v-d814995c] .digital-twin-list-card>.ant-card-head .ant-card-extra{padding:10px 0}[data-v-d814995c] .digital-twin-list-card>.ant-card-body{min-height:398px;padding:16px 20px 24px}[data-v-d814995c] .digital-twin-list-card .ant-list-item{padding:0 0 18px}[data-v-d814995c] .digital-twin-card{width:300px;overflow:hidden;border:1px solid #e4eaf1!important;border-radius:8px!important;background:#fff;-webkit-box-shadow:0 2px 10px rgba(23,35,44,.04)!important;box-shadow:0 2px 10px rgba(23,35,44,.04)!important;-webkit-transition:border-color .18s ease,-webkit-transform .18s ease,-webkit-box-shadow .18s ease;transition:border-color .18s ease,-webkit-transform .18s ease,-webkit-box-shadow .18s ease;transition:transform .18s ease,box-shadow .18s ease,border-color .18s ease;transition:transform .18s ease,box-shadow .18s ease,border-color .18s ease,-webkit-transform .18s ease,-webkit-box-shadow .18s ease}[data-v-d814995c] .digital-twin-card:hover{border-color:#8bdede!important;-webkit-box-shadow:0 6px 18px rgba(23,35,44,.08)!important;box-shadow:0 6px 18px rgba(23,35,44,.08)!important;-webkit-transform:translateY(-1px);transform:translateY(-1px)}[data-v-d814995c] .digital-twin-cover{display:block;width:100%;height:184px;-o-object-fit:cover;object-fit:cover;cursor:pointer;background:#f1f4f7}.digital-twin-upload-mask[data-v-d814995c]{margin-top:20%}[data-v-d814995c] .digital-twin-upload-icon{display:-webkit-inline-box;display:-ms-inline-flexbox;display:inline-flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;-webkit-box-pack:center;-ms-flex-pack:center;justify-content:center;width:44px;height:44px;border-radius:50%;background:rgba(255,255,255,.92);color:#526170;font-size:21px}[data-v-d814995c] .digital-twin-upload-text{display:inline-block;margin-top:8px;color:#fff;font-size:14px}[data-v-d814995c] #display3dCard .ant-card-body{padding:0;margin-top:0;margin-bottom:0;border-top:1px solid #edf1f5}[data-v-d814995c] .vue-hover-mask{border-radius:8px 8px 0 0}[data-v-d814995c] #display3dCard .ant-card-meta-detail{min-height:58px;margin:0;padding:11px 14px 10px}[data-v-d814995c] #display3dCard .ant-card-meta-detail>div:not(:last-child){margin-bottom:3px}[data-v-d814995c] #display3dCard .ant-card-meta-title{color:#17232c;font-size:14px;font-weight:700;line-height:20px}[data-v-d814995c] #display3dCard .ant-card-meta-description{color:#6b7785;font-size:13px;line-height:18px;overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2}[data-v-d814995c] #display3dCard .ant-card-head{min-height:28px;margin-bottom:-1px;padding:0 8px;color:#000;font-weight:500;font-size:13px;background-color:#fff;border-bottom:1px solid #f0f0f0;border-radius:2px 2px 0 0;zoom:1}[data-v-d814995c] .ant-card-actions{background:#fbfcfd;border-top:1px solid #edf1f5}[data-v-d814995c] #display3dCard .ant-card-actions>li{margin:8px 0}[data-v-d814995c] #display3dCard .digital-twin-action{display:-webkit-inline-box;display:-ms-inline-flexbox;display:inline-flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;-webkit-box-pack:center;-ms-flex-pack:center;justify-content:center;gap:4px;color:#526170;font-size:13px!important;line-height:20px;-webkit-transition:color .16s ease;transition:color .16s ease}[data-v-d814995c] #display3dCard .digital-twin-action:hover{color:#13c2c2}[data-v-d814995c] #display3dCard .digital-twin-action-muted{color:#6b7785}
</style>


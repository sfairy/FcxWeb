<template>
<a-spin style="padding: 1px" :spinning="messageShowLoad" :tip="$t('account.settings.basic.loading')">
  <div class="account-settings-info-view">
    <a-row :gutter="16" type="flex" justify="center">
      <a-col :order="isMobile?2:1" :md="24" :lg="16">
        <a-card>
          <a-form :form="EditForm" layout="vertical">
            <a-form-item :label="$t('account.settings.basic.UserName')">
              <a-input :placeholder="$t('account.settings.basic.name-message')" v-decorator="['UserName',{rules:[{required:true,message:$t('account.settings.basic.UserName-message')}]}]">
              </a-input>
            </a-form-item>
            <a-form-item :label="$t('account.settings.basic.Role')">
              <a-select v-decorator="['Role',{rules:[{required:true,message:$t('account.settings.basic.Role'),whitespace:true}]}]">
                <template v-for="item in RoleList">
                  <a-select-option :value="item.RoleId" :key="item.RoleId">
                    <template v-if="'Operator'==item.RoleId">
                      <span>
                        {{ $t('account.settings.UserList.RoleOperator') }}</span>
                      </template>
                      <template v-if="'User'==item.RoleId">
                        <span>
                          {{ $t('account.settings.UserList.RoleUser') }}</span>
                        </template>
                        <template v-if="'Operator'!=item.RoleId&amp;&amp;'User'!=item.RoleId">
                          <span>
                            {{ item.RoleName||item.RoleId }}</span>
                          </template>
                        </a-select-option>
                      </template>
                    </a-select>
                  </a-form-item>
                  <a-form-item :label="$t('account.settings.security.NewPassword')">
                    <a-input-password :placeholder="$t('account.settings.security.NewPassword')" v-decorator="['NewPassword',{rules:[{required:true,message:$t('account.settings.security.NewPassword')},{validator:validatePasswordComplexityRule},{validator:validateToNextPassword}]}]">
                    </a-input-password>
                  </a-form-item>
                  <a-form-item :label="$t('account.settings.security.ConfirmNewPassword')">
                    <a-input-password type="password" :placeholder="$t('account.settings.security.ConfirmNewPassword')" v-decorator="['ConfirmPassword',{rules:[{required:true,message:$t('account.settings.security.ConfirmNewPassword-description')},{validator:compareToFirstPassword}]}]" @blur="handleConfirmBlur">
                    </a-input-password>
                  </a-form-item>
                  <a-form-item :label="$t('account.settings.basic.name')">
                    <a-input :placeholder="$t('account.settings.basic.name-message')" v-decorator="['name',{rules:[{required:true,message:$t('account.settings.basic.name-message')}]}]">
                    </a-input>
                  </a-form-item>
                  <a-form-item :label="$t('account.settings.basic.position')">
                    <a-input :placeholder="$t('account.settings.basic.position-message')" v-decorator="['job',{rules:[{required:true,message:$t('account.settings.basic.position-message')}]}]">
                    </a-input>
                  </a-form-item>
                  <a-form-item :label="$t('account.settings.basic.phone')">
                    <a-input :placeholder="$t('account.settings.basic.phone-message')" v-decorator="['phone',{rules:[{required:true,message:$t('account.settings.basic.phone-message')}]}]">
                    </a-input>
                  </a-form-item>
                  <a-form-item :label="$t('account.settings.basic.email')">
                    <a-input :placeholder="$t('account.settings.basic.email-placeholder')" v-decorator="['email',{rules:[{required:true,message:$t('account.settings.basic.email-message')},{type:'email',message:$t('account.settings.basic.email-invalid')}]}]">
                    </a-input>
                  </a-form-item>
                  <a-form-item :label="$t('account.settings.basic.profile')">
                    <a-textarea rows="4" :placeholder="$t('account.settings.basic.profile-message')" v-decorator="['profile',{rules:[{required:true,message:$t('account.settings.basic.profile-message')}]}]">
                    </a-textarea>
                  </a-form-item>
                  <a-form-item>
                    <a-button type="primary" @click="AddUser">
                      {{ $t('account.settings.UserAdd.AddBtn') }}</a-button>
                      <a-button style="margin-left: 10px" type="default" @click="Back">
                        {{ $t('dataModel.back') }}</a-button>
                      </a-form-item>
                    </a-form>
                  </a-card>
                </a-col>
              </a-row>
            </div>
          </a-spin>
</template>

<script>import extendsHelper from "@babel/runtime/helpers/esm/extends";
import * as userAuthApi from "@/api/services/UserAuthApi";
import * as systemApi from "@/api/services/SystemApi";
import md5 from "js-md5";
import * as vuexHelpers from "vuex";
import * as passwordPolicy from "@/utils/modules/PasswordPolicy";
import * as componentNormalizer from "@/utils/modules/ComponentNormalizer";
const computedValue = md5;
export default {
  name: "UserAdd",
  data: function () {
    return {
      RoleList: [],
      EditForm: this.$form.createForm(this),
      messageShowLoad: false,
      preview: {},
      option: {
        img: "/avatar2.jpg",
        info: true,
        size: 1,
        outputType: "jpeg",
        canScale: false,
        autoCrop: true,
        autoCropWidth: 180,
        autoCropHeight: 180,
        fixedBox: true,
        fixed: true,
        fixedNumber: [1, 1]
      }
    };
  },
  created: function () {
    this.SystemRolesList();
  },
  activated: function () {
    this.SystemRolesList();
  },
  computed: extendsHelper({}, vuexHelpers.mapState("setting", ["isMobile", "systemName"])),
  methods: {
    SystemRolesList: function () {
      var componentInstance = this;
      componentInstance.RoleList = [];
      this.messageShowLoad = true;
      systemApi.systemRolesList().then(function (response) {
        response.data.code == 0 && (componentInstance.RoleList = response.data.list);
      }).finally(function (itemValue) {
        componentInstance.messageShowLoad = false;
      });
    },
    AddUser: function () {
      var componentInstanceSecondary = this,
        componentInstanceTertiary = this;
      this.EditForm.validateFields(function (currentValue) {
        if (!currentValue) {
          var usernameRecord = {
            Username: componentInstanceSecondary.EditForm.getFieldValue("UserName"),
            password: computedValue.a(componentInstanceSecondary.EditForm.getFieldValue("NewPassword")),
            name: componentInstanceSecondary.EditForm.getFieldValue("name"),
            phone: componentInstanceSecondary.EditForm.getFieldValue("phone"),
            email: componentInstanceSecondary.EditForm.getFieldValue("email"),
            job: componentInstanceSecondary.EditForm.getFieldValue("job"),
            profile: componentInstanceSecondary.EditForm.getFieldValue("profile"),
            role: componentInstanceSecondary.EditForm.getFieldValue("Role")
          };
          componentInstanceTertiary.messageShowLoad = true;
          userAuthApi.systemUserAdd(usernameRecord).then(function (responseSecondary) {
            responseSecondary.data.code == 200 ? (componentInstanceTertiary.$message.success(componentInstanceTertiary.$t("account.settings.UserAdd.AddSuccess")), componentInstanceTertiary.$router.push("/Setting/UserManager")) : responseSecondary.data.code == 1009 ? componentInstanceTertiary.$message.error(componentInstanceTertiary.$t("account.settings.UserAdd.AddUserExist")) : componentInstanceTertiary.$message.error(componentInstanceTertiary.$t("account.settings.UserAdd.AddFailed"));
          }).catch(function (entryValue) {
            componentInstanceTertiary.messageShowLoad = false;
            componentInstanceTertiary.$message.error(componentInstanceTertiary.$t("account.settings.UserAdd.AddFailed"));
          }).finally(function (dataValue) {
            componentInstanceTertiary.messageShowLoad = false;
          });
        }
      });
    },
    handleConfirmBlur: function (event) {
      var fieldValue = event.target.value;
      this.confirmDirty = this.confirmDirty || !!fieldValue;
    },
    compareToFirstPassword: function (optionValue, inputValue, resultValue) {
      var editFormValue = this.EditForm;
      inputValue && inputValue !== editFormValue.getFieldValue("NewPassword") ? resultValue(this.$t("account.settings.security.PasswordNotSame")) : resultValue();
    },
    validateToNextPassword: function (selectedValue, cellValue, rowValue) {
      var editFormValueSecondary = this.EditForm;
      cellValue && this.confirmDirty && editFormValueSecondary.validateFields(["ConfirmPassword"], {
        force: true
      });
      rowValue();
    },
    validatePasswordComplexityRule: function (payloadValue, fieldValueSecondary, fieldValueTertiary) {
      fieldValueSecondary && !passwordPolicy.isValidStrongPassword(fieldValueSecondary) ? fieldValueTertiary(this.$t("account.settings.security.password-complexity")) : fieldValueTertiary();
    },
    Back: function () {
      this.$router.push("/Setting/UserManager");
    }
  }
};</script>
<style>
.week-mode[data-v-3a898f04]{overflow:hidden;-webkit-filter:invert(80%);filter:invert(80%)}.beauty-scroll[data-v-3a898f04]{-ms-overflow-style:none;position:relative}.beauty-scroll[data-v-3a898f04]::-webkit-scrollbar{width:3px;height:1px}.beauty-scroll[data-v-3a898f04]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.beauty-scroll[data-v-3a898f04]::-webkit-scrollbar-track{-webkit-box-shadow:inset 0 0 1px rgba(0,0,0,0);border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-3a898f04],.ant-select-dropdown-menu[data-v-3a898f04],.ant-select-tree[data-v-3a898f04]{-ms-overflow-style:none}.ant-cascader-menu[data-v-3a898f04]::-webkit-scrollbar,.ant-select-dropdown-menu[data-v-3a898f04]::-webkit-scrollbar,.ant-select-tree[data-v-3a898f04]::-webkit-scrollbar{width:3px;height:1px}.ant-cascader-menu[data-v-3a898f04]::-webkit-scrollbar-thumb,.ant-select-dropdown-menu[data-v-3a898f04]::-webkit-scrollbar-thumb,.ant-select-tree[data-v-3a898f04]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.ant-cascader-menu[data-v-3a898f04]::-webkit-scrollbar-track,.ant-select-dropdown-menu[data-v-3a898f04]::-webkit-scrollbar-track,.ant-select-tree[data-v-3a898f04]::-webkit-scrollbar-track{border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-3a898f04]::-webkit-scrollbar-button,.ant-select-dropdown-menu[data-v-3a898f04]::-webkit-scrollbar-button,.ant-select-tree[data-v-3a898f04]::-webkit-scrollbar-button{display:none;width:0;height:0}.split-right[data-v-3a898f04]:not(:last-child){border-right:1px solid rgba(98,98,98,.2)}.disabled[data-v-3a898f04]{cursor:not-allowed;color:rgba(0,0,0,.25);pointer-events:none}#nprogress[data-v-3a898f04]{pointer-events:none}#nprogress .bar[data-v-3a898f04]{background:#13c2c2;position:fixed;z-index:1031;top:0;left:0;width:100%;height:2px}#nprogress .peg[data-v-3a898f04]{display:block;position:absolute;right:0;width:100px;height:100%;-webkit-box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;opacity:1;-webkit-transform:rotate(3deg) translateY(-4px);transform:rotate(3deg) translateY(-4px)}#nprogress .spinner[data-v-3a898f04]{display:block;position:fixed;z-index:1031;top:15px;right:15px}#nprogress .spinner-icon[data-v-3a898f04]{width:18px;height:18px;-webkit-box-sizing:border-box;box-sizing:border-box;border:2px solid transparent;border-top-color:#13c2c2;border-left-color:#13c2c2;border-radius:50%;-webkit-animation:nprogress-spinner-3a898f04 .4s linear infinite;animation:nprogress-spinner-3a898f04 .4s linear infinite}.nprogress-custom-parent[data-v-3a898f04]{overflow:hidden;position:relative}.nprogress-custom-parent #nprogress .bar[data-v-3a898f04],.nprogress-custom-parent #nprogress .spinner[data-v-3a898f04]{position:absolute}@-webkit-keyframes nprogress-spinner-3a898f04{0%{-webkit-transform:rotate(0deg)}to{-webkit-transform:rotate(1turn)}}@keyframes nprogress-spinner-3a898f04{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}}.ant-form-item[data-v-3a898f04]{margin-bottom:2px}.avatar-upload-wrapper[data-v-3a898f04]{height:200px;width:100%}.ant-upload-preview[data-v-3a898f04]{position:relative;margin:0 auto;width:100%;max-width:180px;border-radius:50%;-webkit-box-shadow:0 0 4px #ccc;box-shadow:0 0 4px #ccc}.ant-upload-preview .upload-icon[data-v-3a898f04]{position:absolute;top:0;right:10px;font-size:1.4rem;padding:.5rem;background:rgba(222,221,221,.7);border-radius:50%;border:1px solid rgba(0,0,0,.2)}.ant-upload-preview .mask[data-v-3a898f04]{opacity:0;position:absolute;background:rgba(0,0,0,.4);cursor:pointer;-webkit-transition:opacity .4s;transition:opacity .4s}.ant-upload-preview .mask[data-v-3a898f04]:hover{opacity:1}.ant-upload-preview .mask i[data-v-3a898f04]{font-size:2rem;position:absolute;top:50%;left:50%;margin-left:-1rem;margin-top:-1rem;color:#d6d6d6}.ant-upload-preview .mask[data-v-3a898f04],.ant-upload-preview img[data-v-3a898f04]{width:100%;max-width:180px;height:100%;border-radius:50%;overflow:hidden}
</style>

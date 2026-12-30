<template>
<a-spin :spinning="messageShowLoad" :tip="$t('account.settings.basic.loading')" style="padding: 1px">
  <div class="account-settings-info-view">
    <a-row gutter="16" type="flex" justify="center">
      <a-col :order="isMobile?2:1" md="24" lg="16">
        <a-card>
          <a-form :form="EditForm" layout="vertical">
            <a-form-item :label="$t('account.settings.basic.UserName')">
              <a-input :placeholder="$t('account.settings.basic.name-message')" v-decorator="['UserName',{rules:[{required:true,message:$t('account.settings.basic.UserName-message')}]}]">
              </a-input>
            </a-form-item>
            <a-form-item :label="$t('account.settings.basic.Role')">
              <a-select v-decorator="['Role',{rules:[{required:true,message:$t('account.settings.basic.Role'),whitespace:true}]}]">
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
                {{ $t("account.settings.UserAdd.AddBtn") }}</a-button>
                <a-button type="default" style="margin-left: 10px" @click="Back">
                  {{ $t("dataModel.back") }}</a-button>
                </a-form-item>
              </a-form>
            </a-card>
          </a-col>
        </a-row>
      </div>
    </a-spin>
</template>

<script>import { interopDefault } from "@/utils/runtime.js";
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import * as userAuthApi from "@/api/services/userAuthApi.js";
import * as systemApi from "@/api/services/systemApi.js";
import * as md5 from "@/constants/modules/md5.js";
import * as vuexHelpers from "@/constants/modules/vuexHelpers.js";
import * as passwordPolicy from "@/utils/modules/passwordPolicy.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
const computedValue = interopDefault(md5);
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
      var componentInstance2 = this,
        componentInstance3 = this;
      this.EditForm.validateFields(function (currentValue) {
        if (!currentValue) {
          var usernameRecord = {
            Username: componentInstance2.EditForm.getFieldValue("UserName"),
            password: computedValue.a(componentInstance2.EditForm.getFieldValue("NewPassword")),
            name: componentInstance2.EditForm.getFieldValue("name"),
            phone: componentInstance2.EditForm.getFieldValue("phone"),
            email: componentInstance2.EditForm.getFieldValue("email"),
            job: componentInstance2.EditForm.getFieldValue("job"),
            profile: componentInstance2.EditForm.getFieldValue("profile"),
            role: componentInstance2.EditForm.getFieldValue("Role")
          };
          componentInstance3.messageShowLoad = true;
          userAuthApi.systemUserAdd(usernameRecord).then(function (response2) {
            response2.data.code == 200 ? (componentInstance3.$message.success(componentInstance3.$t("account.settings.UserAdd.AddSuccess")), componentInstance3.$router.push("/Setting/UserManager")) : response2.data.code == 1009 ? componentInstance3.$message.error(componentInstance3.$t("account.settings.UserAdd.AddUserExist")) : componentInstance3.$message.error(componentInstance3.$t("account.settings.UserAdd.AddFailed"));
          }).catch(function (entryValue) {
            componentInstance3.messageShowLoad = false;
            componentInstance3.$message.error(componentInstance3.$t("account.settings.UserAdd.AddFailed"));
          }).finally(function (dataValue) {
            componentInstance3.messageShowLoad = false;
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
      var editFormValue2 = this.EditForm;
      cellValue && this.confirmDirty && editFormValue2.validateFields(["ConfirmPassword"], {
        force: true
      });
      rowValue();
    },
    validatePasswordComplexityRule: function (payloadValue, valueA, valueB) {
      valueA && !passwordPolicy.isValidStrongPassword(valueA) ? valueB(this.$t("account.settings.security.password-complexity")) : valueB();
    },
    Back: function () {
      this.$router.push("/Setting/UserManager");
    }
  }
};</script>
<style src="@/styles/chunks/chunk-4f8e5e61.css"></style>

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

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import * as userAuthApi from "@/api/services/UserAuthApi";
import * as systemApi from "@/api/services/SystemApi";
import md5 from "js-md5";
import * as vuexHelpers from "vuex";
import * as passwordPolicy from "@/utils/modules/PasswordPolicy";
const computedValue: any = md5;
export default defineLooseComponent({
  name: "UserAdd",
  data: function(this: any) {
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
  created: function(this: any) {
    this.SystemRolesList();
  },
  activated: function(this: any) {
    this.SystemRolesList();
  },
  computed: extendsHelper({}, vuexHelpers.mapState("setting", ["isMobile", "systemName"])),
  methods: {
    SystemRolesList: function(this: any) {
      var componentInstance = this;
      componentInstance.RoleList = [];
      this.messageShowLoad = true;
      systemApi.systemRolesList().then(function(this: any, response?: any) {
        response.data.code == 0 && (componentInstance.RoleList = response.data.list);
      }).finally(function(this: any) {
        componentInstance.messageShowLoad = false;
      });
    },
    AddUser: function(this: any) {
      var componentInstanceSecondary = this,
        componentInstanceTertiary = this;
      this.EditForm.validateFields(function(this: any, currentValue?: any) {
        if (!currentValue) {
          var usernameRecord: Record<string, any> = {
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
          userAuthApi.systemUserAdd(usernameRecord).then(function(this: any, responseSecondary?: any) {
            responseSecondary.data.code == 200 ? (componentInstanceTertiary.$message.success(componentInstanceTertiary.$t("account.settings.UserAdd.AddSuccess")), componentInstanceTertiary.$router.push("/Setting/UserManager")) : responseSecondary.data.code == 1009 ? componentInstanceTertiary.$message.error(componentInstanceTertiary.$t("account.settings.UserAdd.AddUserExist")) : componentInstanceTertiary.$message.error(componentInstanceTertiary.$t("account.settings.UserAdd.AddFailed"));
          }).catch(function(this: any, entryValue?: any) {
            componentInstanceTertiary.messageShowLoad = false;
            componentInstanceTertiary.$message.error(componentInstanceTertiary.$t("account.settings.UserAdd.AddFailed"));
          }).finally(function(this: any) {
            componentInstanceTertiary.messageShowLoad = false;
          });
        }
      });
    },
    handleConfirmBlur: function(this: any, event?: any) {
      var fieldValue = event.target.value;
      this.confirmDirty = this.confirmDirty || !!fieldValue;
    },
    compareToFirstPassword: function(this: any, optionValue?: any, inputValue?: any, resultValue?: any) {
      var editFormValue = this.EditForm;
      inputValue && inputValue !== editFormValue.getFieldValue("NewPassword") ? resultValue(this.$t("account.settings.security.PasswordNotSame")) : resultValue();
    },
    validateToNextPassword: function(this: any, selectedValue?: any, cellValue?: any, rowValue?: any) {
      var editFormValueSecondary = this.EditForm;
      cellValue && this.confirmDirty && editFormValueSecondary.validateFields(["ConfirmPassword"], {
        force: true
      });
      rowValue();
    },
    validatePasswordComplexityRule: function(this: any, payloadValue?: any, fieldValueSecondary?: any, fieldValueTertiary?: any) {
      fieldValueSecondary && !passwordPolicy.isValidStrongPassword(fieldValueSecondary) ? fieldValueTertiary(this.$t("account.settings.security.password-complexity")) : fieldValueTertiary();
    },
    Back: function(this: any) {
      this.$router.push("/Setting/UserManager");
    }
  }
});
</script>
<style src="@/styles/views/system/UserManager.css"></style>

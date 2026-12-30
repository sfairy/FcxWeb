<template>
<a-spin :spinning="messageShowLoad" :tip="$t(&quot;account.settings.basic.loading&quot;)" style="padding: 1px">
  <div class="account-settings-info-view">
    <a-row gutter="16" type="flex" justify="center">
      <a-col :order="isMobile?2:1" md="24" lg="16">
        <a-card>
          <a-form :form="EditForm" layout="vertical">
            <a-form-item :label="$t(&quot;account.settings.basic.UserName&quot;)">
              <a-input :placeholder="$t(&quot;account.settings.basic.name-message&quot;)" v-decorator="[&quot;UserName&quot;,{rules:[{required:true,message:$t(&quot;account.settings.basic.UserName-message&quot;)}]}]">
              </a-input>
            </a-form-item>
            <a-form-item :label="$t(&quot;account.settings.basic.Role&quot;)">
              <a-select v-decorator="[&quot;Role&quot;,{rules:[{required:true,message:$t(&quot;account.settings.basic.Role&quot;),whitespace:true}]}]">
              </a-select>
            </a-form-item>
            <a-form-item :label="$t(&quot;account.settings.security.NewPassword&quot;)">
              <a-input-password :placeholder="$t(&quot;account.settings.security.NewPassword&quot;)" v-decorator="[&quot;NewPassword&quot;,{rules:[{required:true,message:$t(&quot;account.settings.security.NewPassword&quot;)},{validator:validatePasswordComplexityRule},{validator:validateToNextPassword}]}]">
              </a-input-password>
            </a-form-item>
            <a-form-item :label="$t(&quot;account.settings.security.ConfirmNewPassword&quot;)">
              <a-input-password type="password" :placeholder="$t(&quot;account.settings.security.ConfirmNewPassword&quot;)" v-decorator="[&quot;ConfirmPassword&quot;,{rules:[{required:true,message:$t(&quot;account.settings.security.ConfirmNewPassword-description&quot;)},{validator:compareToFirstPassword}]}]" @blur="handleConfirmBlur">
              </a-input-password>
            </a-form-item>
            <a-form-item :label="$t(&quot;account.settings.basic.name&quot;)">
              <a-input :placeholder="$t(&quot;account.settings.basic.name-message&quot;)" v-decorator="[&quot;name&quot;,{rules:[{required:true,message:$t(&quot;account.settings.basic.name-message&quot;)}]}]">
              </a-input>
            </a-form-item>
            <a-form-item :label="$t(&quot;account.settings.basic.position&quot;)">
              <a-input :placeholder="$t(&quot;account.settings.basic.position-message&quot;)" v-decorator="[&quot;job&quot;,{rules:[{required:true,message:$t(&quot;account.settings.basic.position-message&quot;)}]}]">
              </a-input>
            </a-form-item>
            <a-form-item :label="$t(&quot;account.settings.basic.phone&quot;)">
              <a-input :placeholder="$t(&quot;account.settings.basic.phone-message&quot;)" v-decorator="[&quot;phone&quot;,{rules:[{required:true,message:$t(&quot;account.settings.basic.phone-message&quot;)}]}]">
              </a-input>
            </a-form-item>
            <a-form-item :label="$t(&quot;account.settings.basic.email&quot;)">
              <a-input :placeholder="$t(&quot;account.settings.basic.email-placeholder&quot;)" v-decorator="[&quot;email&quot;,{rules:[{required:true,message:$t(&quot;account.settings.basic.email-message&quot;)},{type:&quot;email&quot;,message:$t(&quot;account.settings.basic.email-invalid&quot;)}]}]">
              </a-input>
            </a-form-item>
            <a-form-item :label="$t(&quot;account.settings.basic.profile&quot;)">
              <a-textarea rows="4" :placeholder="$t(&quot;account.settings.basic.profile-message&quot;)" v-decorator="[&quot;profile&quot;,{rules:[{required:true,message:$t(&quot;account.settings.basic.profile-message&quot;)}]}]">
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

<script>import { interopDefault as __interopDefault } from "@/utils/runtime.js";
import * as module_10 from "@/constants/modules/5530.js";
import * as module_11 from "@/constants/modules/93d6.js";
import * as module_12 from "@/constants/modules/1d40.js";
import * as module_13 from "@/constants/modules/8237.js";
import * as module_15 from "@/constants/modules/2f62.js";
import * as module_16 from "@/utils/modules/df9b.js";
import * as module_18 from "@/utils/modules/2877.js";
import * as __inline_df9b from "@/utils/modules/df9b.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_a394 from "@/constants/modules/a394.js";
const local14 = __interopDefault(module_13);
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
  computed: module_10.a({}, module_15.e("setting", ["isMobile", "systemName"])),
  methods: {
    SystemRolesList: function () {
      var vm33 = this;
      vm33.RoleList = [];
      this.messageShowLoad = true;
      module_12.lb().then(function (param35) {
        param35.data.code == 0 && (vm33.RoleList = param35.data.list);
      }).finally(function (param37) {
        vm33.messageShowLoad = false;
      });
    },
    AddUser: function () {
      var vm39 = this,
        vm40 = this;
      this.EditForm.validateFields(function (param43) {
        if (!param43) {
          var record44 = {
            Username: vm39.EditForm.getFieldValue("UserName"),
            password: local14()(vm39.EditForm.getFieldValue("NewPassword")),
            name: vm39.EditForm.getFieldValue("name"),
            phone: vm39.EditForm.getFieldValue("phone"),
            email: vm39.EditForm.getFieldValue("email"),
            job: vm39.EditForm.getFieldValue("job"),
            profile: vm39.EditForm.getFieldValue("profile"),
            role: vm39.EditForm.getFieldValue("Role")
          };
          vm40.messageShowLoad = true;
          module_11.a(record44).then(function (param47) {
            param47.data.code == 200 ? (vm40.$message.success(vm40.$t("account.settings.UserAdd.AddSuccess")), vm40.$router.push("/Setting/UserManager")) : param47.data.code == 1009 ? vm40.$message.error(vm40.$t("account.settings.UserAdd.AddUserExist")) : vm40.$message.error(vm40.$t("account.settings.UserAdd.AddFailed"));
          }).catch(function (param49) {
            vm40.messageShowLoad = false;
            vm40.$message.error(vm40.$t("account.settings.UserAdd.AddFailed"));
          }).finally(function (param51) {
            vm40.messageShowLoad = false;
          });
        }
      });
    },
    handleConfirmBlur: function (param53) {
      var local54 = param53.target.value;
      this.confirmDirty = this.confirmDirty || !!local54;
    },
    compareToFirstPassword: function (param57, param58, param59) {
      var local60 = this.EditForm;
      param58 && param58 !== local60.getFieldValue("NewPassword") ? param59(this.$t("account.settings.security.PasswordNotSame")) : param59();
    },
    validateToNextPassword: function (param65, param66, param67) {
      var local68 = this.EditForm;
      param66 && this.confirmDirty && local68.validateFields(["ConfirmPassword"], {
        force: true
      });
      param67();
    },
    validatePasswordComplexityRule: function (param73, param74, param75) {
      param74 && !module_16.a(param74) ? param75(this.$t("account.settings.security.password-complexity")) : param75();
    },
    Back: function () {
      this.$router.push("/Setting/UserManager");
    }
  }
};</script>
<style src="@/styles/chunks/chunk-4f8e5e61.css"></style>

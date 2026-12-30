<template>
<div :style="styleVar" class="boxer">
  <div class="header">
    <div class="inner-header flex">
      <div class="box1">
        <div class="middle1">
          <div class="middle_left">
            <img :src="systemLoginBg" style="width: 670px; height: 600px; object-fit: cover"/>
          </div>
          <div class="middle_right">
            <div class="mr_box">
              <div>
                <div>
                  <img :src="systemLogo" alt="logo"/>
                </div>
                <h2>
                  {{ $t("loginPage.AuthTitle") }}</h2>
                </div>
                <a-form :form="form" @submit="onSubmit">
                  <a-alert type="error" :closable="true" :message="error" showIcon="" v-show="error" style="margin-bottom: 24px">
                  </a-alert>
                  <a-form-item :label="$t('loginPage.MachineCode')">
                    <a-input :value="ProtectedID" autocomplete="autocomplete" size="large" class="form-control">
                      <a-icon slot="prefix" type="code" style="position: absolute; top: -5px; right: -15px; color: #13c2c2; font-size: 20px">
                      </a-icon>
                    </a-input>
                  </a-form-item>
                  <a-form-item :label="$t('loginPage.LicenseCode')" style="margin-bottom: 5px">
                    <a-textarea size="large" :auto-size="{minRows:3,maxRows:5}" autocomplete="autocomplete" v-decorator="['license',{rules:[{required:true,message:$t('loginPage.LicenseCodePlaceholder'),whitespace:true}]}]" class="form-control">
                      <a-icon slot="prefix" type="lock" size="large" style="position: absolute; top: -5px; right: -15px; color: #13c2c2; font-size: 20px">
                      </a-icon>
                    </a-textarea>
                  </a-form-item>
                  <a-form-item>
                    <a-button :loading="logging" size="large" htmlType="submit" type="primary" class="login" style="width: 100%; margin-top: 2px">
                      {{ $t("loginPage.AuthButton") }}</a-button>
                    </a-form-item>
                  </a-form>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div>
          <svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 24 150 28" preserveAspectRatio="none" shape-rendering="auto" class="waves">
            <defs>
              <path id="gentle-wave" d="M-160 44c30 0 58-18 88-18s 58 18 88 18 58-18 88-18 58 18 88 18 v44h-352z">
              </path>
            </defs>
            <g class="parallax">
              <use xlink:href="#gentle-wave" x="48" y="0" fill="rgba(255,255,255,0.7">
              </use>
              <use xlink:href="#gentle-wave" x="48" y="3" fill="rgba(255,255,255,0.5)">
              </use>
              <use xlink:href="#gentle-wave" x="48" y="5" fill="rgba(255,255,255,0.3)">
              </use>
              <use xlink:href="#gentle-wave" x="48" y="7" fill="#fff">
              </use>
            </g>
          </svg>
        </div>
      </div>
    </div>
</template>

<script>import extendsHelper from "@babel/runtime/helpers/esm/extends";
import * as vuexHelpers from "@/constants/modules/vuexHelpers.js";
import * as systemApi from "@/api/services/systemApi.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
export default {
  name: "Login",
  components: {},
  data: function () {
    return {
      logging: false,
      error: "",
      form: this.$form.createForm(this)
    };
  },
  computed: extendsHelper(extendsHelper({}, vuexHelpers.mapState("setting", ["langList", "isMobile", "lang"])), {}, {
    systemName: function () {
      return this.$store.state.setting.systemName;
    },
    systemLogo: function () {
      return this.$store.state.setting.SystemLogo;
    },
    ProtectedID: function () {
      return this.$store.state.setting.ProtectedID;
    },
    systemLoginBg: function () {
      return this.$store.state.setting.systemLoginBg;
    },
    styleVar: function () {
      return {
        "--bgImage": "url('".concat(this.$store.state.setting.systemBg, "')")
      };
    }
  }),
  mounted: function () {},
  created: function () {},
  methods: extendsHelper(extendsHelper(extendsHelper({}, vuexHelpers.mapActions("setting", ["setLang"])), vuexHelpers.mapActions("account", ["setUser", "setPermissions", "setRoles"])), {}, {
    onSubmit: function (event) {
      var componentInstance = this;
      event.preventDefault();
      this.form.validateFields(function (value) {
        if (!value) {
          componentInstance.logging = true;
          var localValue = componentInstance,
            authCodeRecord = {
              authCode: componentInstance.form.getFieldValue("license")
            };
          systemApi.witePhysicalId(authCodeRecord).then(function (response) {
            localValue.logging = false;
            response.data.code == 0 ? localValue.$router.push("/login") : -5 == response.data.code ? localValue.$message.error(localValue.$t("loginPage.WriteAuthFileError"), 3) : localValue.$message.error(localValue.$t("loginPage.LicenseCodeError"), 3);
          }).catch(function () {
            localValue.logging = false;
            localValue.$message.error(localValue.$t("loginPage.serverError"), 3);
          });
        }
      });
    }
  })
};</script>
<style src="@/styles/chunks/chunk-49ddafdc.css"></style>

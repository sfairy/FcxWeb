<template>
<div class="boxer" :style="styleVar">
  <div class="header">
    <div class="inner-header flex">
      <div class="box1">
        <div class="middle1">
          <div class="middle_left">
            <img style="width: 670px; height: 600px; object-fit: cover" :src="systemLoginBg"/>
          </div>
          <div class="middle_right">
            <div class="mr_box">
              <div>
                <div>
                  <img :src="systemLogo" alt="logo"/>
                </div>
                <h2>
                  {{ $t('loginPage.AuthTitle') }}</h2>
                </div>
                <a-form :form="form" @submit="onSubmit">
                  <a-alert style="margin-bottom: 24px" type="error" :closable="true" :message="error" showIcon="" v-show="error">
                  </a-alert>
                  <a-form-item :label="$t('loginPage.MachineCode')">
                    <a-input class="form-control" :value="ProtectedID" autocomplete="autocomplete" size="large">
                      <a-icon style="position: absolute; top: -5px; right: -15px; color: #13c2c2; font-size: 20px" type="code" slot="prefix">
                      </a-icon>
                    </a-input>
                  </a-form-item>
                  <a-form-item style="margin-bottom: 5px" :label="$t('loginPage.LicenseCode')">
                    <a-textarea class="form-control" size="large" :auto-size="{minRows:3,maxRows:5}" autocomplete="autocomplete" v-decorator="['license',{rules:[{required:true,message:$t('loginPage.LicenseCodePlaceholder'),whitespace:true}]}]">
                      <a-icon style="position: absolute; top: -5px; right: -15px; color: #13c2c2; font-size: 20px" type="lock" size="large" slot="prefix">
                      </a-icon>
                    </a-textarea>
                  </a-form-item>
                  <a-form-item>
                    <a-button class="login" style="width: 100%; margin-top: 2px" :loading="logging" size="large" htmlType="submit" type="primary">
                      {{ $t('loginPage.AuthButton') }}</a-button>
                    </a-form-item>
                  </a-form>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div>
          <svg class="waves" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 24 150 28" preserveAspectRatio="none" shape-rendering="auto">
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

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import * as vuexHelpers from "vuex";
import * as systemApi from "@/api/services/SystemApi";
export default defineLooseComponent({
  name: "Login",
  components: {},
  data: function(this: any) {
    return {
      logging: false,
      error: "",
      form: this.$form.createForm(this)
    };
  },
  computed: extendsHelper(extendsHelper({}, vuexHelpers.mapState("setting", ["langList", "isMobile", "lang"])), {}, {
    systemName: function(this: any) {
      return this.$store.state.setting.systemName;
    },
    systemLogo: function(this: any) {
      return this.$store.state.setting.SystemLogo;
    },
    ProtectedID: function(this: any) {
      return this.$store.state.setting.ProtectedID;
    },
    systemLoginBg: function(this: any) {
      return this.$store.state.setting.systemLoginBg;
    },
    styleVar: function(this: any) {
      return {
        "--bgImage": "url('".concat(this.$store.state.setting.systemBg, "')")
      };
    }
  }),
  mounted: function(this: any) {},
  created: function(this: any) {},
  methods: extendsHelper(extendsHelper(extendsHelper({}, vuexHelpers.mapActions("setting", ["setLang"])), vuexHelpers.mapActions("account", ["setUser", "setPermissions", "setRoles"])), {}, {
    onSubmit: function(this: any, event?: any) {
      var componentInstance = this;
      event.preventDefault();
      this.form.validateFields(function(this: any, fieldValue?: any) {
        if (!fieldValue) {
          componentInstance.logging = true;
          var localValue = componentInstance,
            authCodeRecord: Record<string, any> = {
              authCode: componentInstance.form.getFieldValue("license")
            };
          systemApi.witePhysicalId(authCodeRecord).then(function(this: any, response?: any) {
            localValue.logging = false;
            response.data.code == 0 ? localValue.$router.push("/login") : -5 == response.data.code ? localValue.$message.error(localValue.$t("loginPage.WriteAuthFileError"), 3) : localValue.$message.error(localValue.$t("loginPage.LicenseCodeError"), 3);
          }).catch(function(this: any) {
            localValue.logging = false;
            localValue.$message.error(localValue.$t("loginPage.serverError"), 3);
          });
        }
      });
    }
  })
});
</script>
<style>
.week-mode[data-v-63c094a6]{overflow:hidden;-webkit-filter:invert(80%);filter:invert(80%)}.beauty-scroll[data-v-63c094a6]{-ms-overflow-style:none;position:relative}.beauty-scroll[data-v-63c094a6]::-webkit-scrollbar{width:3px;height:1px}.beauty-scroll[data-v-63c094a6]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.beauty-scroll[data-v-63c094a6]::-webkit-scrollbar-track{-webkit-box-shadow:inset 0 0 1px rgba(0,0,0,0);border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-63c094a6],.ant-select-dropdown-menu[data-v-63c094a6],.ant-select-tree[data-v-63c094a6]{-ms-overflow-style:none}.ant-cascader-menu[data-v-63c094a6]::-webkit-scrollbar,.ant-select-dropdown-menu[data-v-63c094a6]::-webkit-scrollbar,.ant-select-tree[data-v-63c094a6]::-webkit-scrollbar{width:3px;height:1px}.ant-cascader-menu[data-v-63c094a6]::-webkit-scrollbar-thumb,.ant-select-dropdown-menu[data-v-63c094a6]::-webkit-scrollbar-thumb,.ant-select-tree[data-v-63c094a6]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.ant-cascader-menu[data-v-63c094a6]::-webkit-scrollbar-track,.ant-select-dropdown-menu[data-v-63c094a6]::-webkit-scrollbar-track,.ant-select-tree[data-v-63c094a6]::-webkit-scrollbar-track{border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-63c094a6]::-webkit-scrollbar-button,.ant-select-dropdown-menu[data-v-63c094a6]::-webkit-scrollbar-button,.ant-select-tree[data-v-63c094a6]::-webkit-scrollbar-button{display:none;width:0;height:0}.split-right[data-v-63c094a6]:not(:last-child){border-right:1px solid rgba(98,98,98,.2)}.disabled[data-v-63c094a6]{cursor:not-allowed;color:rgba(0,0,0,.25);pointer-events:none}#nprogress[data-v-63c094a6]{pointer-events:none}#nprogress .bar[data-v-63c094a6]{background:#13c2c2;position:fixed;z-index:1031;top:0;left:0;width:100%;height:2px}#nprogress .peg[data-v-63c094a6]{display:block;position:absolute;right:0;width:100px;height:100%;-webkit-box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;opacity:1;-webkit-transform:rotate(3deg) translateY(-4px);transform:rotate(3deg) translateY(-4px)}#nprogress .spinner[data-v-63c094a6]{display:block;position:fixed;z-index:1031;top:15px;right:15px}#nprogress .spinner-icon[data-v-63c094a6]{width:18px;height:18px;-webkit-box-sizing:border-box;box-sizing:border-box;border:2px solid transparent;border-top-color:#13c2c2;border-left-color:#13c2c2;border-radius:50%;-webkit-animation:nprogress-spinner-63c094a6 .4s linear infinite;animation:nprogress-spinner-63c094a6 .4s linear infinite}.nprogress-custom-parent[data-v-63c094a6]{overflow:hidden;position:relative}.nprogress-custom-parent #nprogress .bar[data-v-63c094a6],.nprogress-custom-parent #nprogress .spinner[data-v-63c094a6]{position:absolute}@-webkit-keyframes nprogress-spinner-63c094a6{0%{-webkit-transform:rotate(0deg)}to{-webkit-transform:rotate(1turn)}}@keyframes nprogress-spinner-63c094a6{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}}.common-layout[data-v-63c094a6]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-orient:vertical;-webkit-box-direction:normal;-ms-flex-direction:column;flex-direction:column;height:100vh;overflow:auto;background-color:#f0f2f5;background-image:url(https://gw.alipayobjects.com/zos/rmsportal/TVYTbAXWheQpRcWDaDMu.svg);background-repeat:no-repeat;background-position-x:center;background-position-y:110px;background-size:100%}.common-layout .content[data-v-63c094a6]{padding:32px 0;-webkit-box-flex:1;-ms-flex:1;flex:1}@media (min-width:768px){.common-layout .content[data-v-63c094a6]{padding:112px 0 24px}}.week-mode[data-v-11a01923]{overflow:hidden;-webkit-filter:invert(80%);filter:invert(80%)}.beauty-scroll[data-v-11a01923]{-ms-overflow-style:none;position:relative}.beauty-scroll[data-v-11a01923]::-webkit-scrollbar{width:3px;height:1px}.beauty-scroll[data-v-11a01923]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.beauty-scroll[data-v-11a01923]::-webkit-scrollbar-track{-webkit-box-shadow:inset 0 0 1px rgba(0,0,0,0);border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-11a01923],.ant-select-dropdown-menu[data-v-11a01923],.ant-select-tree[data-v-11a01923]{-ms-overflow-style:none}.ant-cascader-menu[data-v-11a01923]::-webkit-scrollbar,.ant-select-dropdown-menu[data-v-11a01923]::-webkit-scrollbar,.ant-select-tree[data-v-11a01923]::-webkit-scrollbar{width:3px;height:1px}.ant-cascader-menu[data-v-11a01923]::-webkit-scrollbar-thumb,.ant-select-dropdown-menu[data-v-11a01923]::-webkit-scrollbar-thumb,.ant-select-tree[data-v-11a01923]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.ant-cascader-menu[data-v-11a01923]::-webkit-scrollbar-track,.ant-select-dropdown-menu[data-v-11a01923]::-webkit-scrollbar-track,.ant-select-tree[data-v-11a01923]::-webkit-scrollbar-track{border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-11a01923]::-webkit-scrollbar-button,.ant-select-dropdown-menu[data-v-11a01923]::-webkit-scrollbar-button,.ant-select-tree[data-v-11a01923]::-webkit-scrollbar-button{display:none;width:0;height:0}.split-right[data-v-11a01923]:not(:last-child){border-right:1px solid rgba(98,98,98,.2)}.disabled[data-v-11a01923]{cursor:not-allowed;color:rgba(0,0,0,.25);pointer-events:none}#nprogress[data-v-11a01923]{pointer-events:none}#nprogress .bar[data-v-11a01923]{background:#13c2c2;position:fixed;z-index:1031;top:0;left:0;width:100%;height:2px}#nprogress .peg[data-v-11a01923]{display:block;position:absolute;right:0;width:100px;height:100%;-webkit-box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;opacity:1;-webkit-transform:rotate(3deg) translateY(-4px);transform:rotate(3deg) translateY(-4px)}#nprogress .spinner[data-v-11a01923]{display:block;position:fixed;z-index:1031;top:15px;right:15px}#nprogress .spinner-icon[data-v-11a01923]{width:18px;height:18px;-webkit-box-sizing:border-box;box-sizing:border-box;border:2px solid transparent;border-top-color:#13c2c2;border-left-color:#13c2c2;border-radius:50%;-webkit-animation:nprogress-spinner-11a01923 .4s linear infinite;animation:nprogress-spinner-11a01923 .4s linear infinite}.nprogress-custom-parent[data-v-11a01923]{overflow:hidden;position:relative}.nprogress-custom-parent #nprogress .bar[data-v-11a01923],.nprogress-custom-parent #nprogress .spinner[data-v-11a01923]{position:absolute}@-webkit-keyframes nprogress-spinner-11a01923{0%{-webkit-transform:rotate(0deg)}to{-webkit-transform:rotate(1turn)}}@keyframes nprogress-spinner-11a01923{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}}.header[data-v-11a01923]{position:relative;text-align:center;height:90%;background-size:100% 100%;color:white}.inner-header[data-v-11a01923]{height:100%;width:100%;margin:0;padding:0}.flex[data-v-11a01923]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-pack:center;-ms-flex-pack:center;justify-content:center;-webkit-box-align:center;-ms-flex-align:center;align-items:center;text-align:center}.waves[data-v-11a01923]{position:relative;width:100%;height:15vh;margin-bottom:-7px;min-height:100px;max-height:150px}.content[data-v-11a01923]{position:relative;height:20vh;text-align:center;background-color:white}.parallax>use[data-v-11a01923]{-webkit-animation:move-forever-11a01923 25s cubic-bezier(.55,.5,.45,.5) infinite;animation:move-forever-11a01923 25s cubic-bezier(.55,.5,.45,.5) infinite}.parallax>use[data-v-11a01923]:first-child{-webkit-animation-delay:-2s;animation-delay:-2s;-webkit-animation-duration:7s;animation-duration:7s}.parallax>use[data-v-11a01923]:nth-child(2){-webkit-animation-delay:-3s;animation-delay:-3s;-webkit-animation-duration:10s;animation-duration:10s}.parallax>use[data-v-11a01923]:nth-child(3){-webkit-animation-delay:-4s;animation-delay:-4s;-webkit-animation-duration:13s;animation-duration:13s}.parallax>use[data-v-11a01923]:nth-child(4){-webkit-animation-delay:-5s;animation-delay:-5s;-webkit-animation-duration:20s;animation-duration:20s}@-webkit-keyframes move-forever-11a01923{0%{-webkit-transform:translate3d(-90px,0,0);transform:translate3d(-90px,0,0)}to{-webkit-transform:translate3d(85px,0,0);transform:translate3d(85px,0,0)}}@keyframes move-forever-11a01923{0%{-webkit-transform:translate3d(-90px,0,0);transform:translate3d(-90px,0,0)}to{-webkit-transform:translate3d(85px,0,0);transform:translate3d(85px,0,0)}}@media (max-width:768px){.waves[data-v-11a01923]{height:40px;min-height:40px}.content[data-v-11a01923]{height:30vh}h1[data-v-11a01923]{font-size:24px}}.logo[data-v-11a01923]{position:absolute;top:10px;left:10px}.logo img[data-v-11a01923]{width:70px}.boxer[data-v-11a01923]{background-image:var(--bgImage);height:100%;position:relative;overflow:hidden;background-repeat:no-repeat;background-size:cover}.box1[data-v-11a01923]{width:1156px;margin:6% auto 0;overflow:hidden;-webkit-box-shadow:0 0 13px 5px rgba(14,25,80,.2);box-shadow:0 0 13px 5px rgba(14,25,80,.2);border-radius:10px}.middle1[data-v-11a01923]{overflow:hidden}.middle_left[data-v-11a01923]{float:left;width:500px}.middle_right[data-v-11a01923]{width:500px;height:600px;float:right;background:#ffffff}.mr_box[data-v-11a01923]{width:318px;margin:0 auto;margin-top:50px}.mr_box form[data-v-11a01923]{text-align:center}.mr_box h2[data-v-11a01923]{letter-spacing:2px;margin-bottom:50px;display:block;text-align:center;color:#13c2c2;font-size:30px}input[data-v-11a01923]::-webkit-input-placeholder{color:#c1c1c1}.form-group[data-v-11a01923]{margin-bottom:44px;position:relative}.mar_b[data-v-11a01923]{margin-bottom:20px}.form-control[data-v-11a01923]{height:30px;width:320px}.login[data-v-11a01923]{height:50px;line-height:50px;width:82%;border:none;border-radius:60px;background:#13c2c2;color:#fff;font-size:18px;letter-spacing:2px;cursor:pointer;margin-top:40px}.login[data-v-11a01923],.login[data-v-11a01923]:hover{-webkit-transition:all .3s linear;transition:all .3s linear}.login[data-v-11a01923]:hover{background:#035757}.f_pass[data-v-11a01923]{height:40px;line-height:40px;padding:0 8px;margin:6px 0}.font-s[data-v-11a01923]{position:relative}.custom-control[data-v-11a01923]{position:relative;display:block;min-height:1.5rem;padding-left:1.5rem}.small[data-v-11a01923],small[data-v-11a01923]{font-size:80%;font-weight:400;text-align:right}input[type=checkbox][data-v-11a01923],input[type=radio][data-v-11a01923]{-webkit-box-sizing:border-box;box-sizing:border-box;padding:0}.custom-control-input[data-v-11a01923]{position:absolute;z-index:-1;opacity:0}.custom-control-label[data-v-11a01923]{font-size:15px}.custom-control-input:not(:disabled):active~.custom-control-label[data-v-11a01923]:before{color:#fff;background-color:#e5ebfa;border-color:#e5ebfa}.custom-control-input:focus:not(:checked)~.custom-control-label[data-v-11a01923]:before{border-color:#bac8f3}.custom-control-input:focus~.custom-control-label[data-v-11a01923]:before{-webkit-box-shadow:0 0 0 .2rem rgba(78,115,223,.25);box-shadow:0 0 0 .2rem rgba(78,115,223,.25)}.custom-control-input:checked~.custom-control-label[data-v-11a01923]:before{color:#fff;border-color:#059df6;background-color:#059df6}.custom-checkbox .custom-control-label[data-v-11a01923]:before{border-radius:4px}.custom-control-label[data-v-11a01923]:before,.custom-file-label[data-v-11a01923],.custom-select[data-v-11a01923]{-webkit-transition:background-color .15s ease-in-out,border-color .15s ease-in-out,-webkit-box-shadow .15s ease-in-out;transition:background-color .15s ease-in-out,border-color .15s ease-in-out,-webkit-box-shadow .15s ease-in-out;transition:background-color .15s ease-in-out,border-color .15s ease-in-out,box-shadow .15s ease-in-out;transition:background-color .15s ease-in-out,border-color .15s ease-in-out,box-shadow .15s ease-in-out,-webkit-box-shadow .15s ease-in-out}.custom-control-label[data-v-11a01923]:before{position:absolute;top:1px;right:64px;display:block;width:16px;height:16px;pointer-events:none;content:"";background-color:#fff;border:1px solid #b7b9cc}.custom-checkbox .custom-control-input:checked~.custom-control-label[data-v-11a01923]:after{background:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAsAAAAICAYAAAAvOAWIAAAAmElEQVQoU5XQMS7EYRQE8N8Usk6h07kEF6GhkN0LUGwisRegIqLQK2UdxWWMfPJfsY2NV71kZt7MvPjHZBe37RKXOP6T3PYKt/jEYdoe4R2vSRYbp7Zz3KE4TfIyyAf4wD5WSa7bnuNhEl4keRz7d4y2J3jDDM84m7BFkvuN20/mSbDG3gQuk9z8fsBWwbaj9bj0lGRE2ZovXvYuTzv4KnMAAAAASUVORK5CYII=) no-repeat}.custom-control-label[data-v-11a01923]:after{position:absolute;top:5px;right:62px;display:block;width:16px;height:16px;content:"";background:no-repeat 1% 50%}.f_pass i[data-v-11a01923]{margin:11px 6px 0 0}.f_pass p[data-v-11a01923]{color:#dc0a0a;text-align:left}@media screen and (min-width:960px) and (max-width:1200px){.box1[data-v-11a01923]{margin-top:144px;width:960px}.mr_box[data-v-11a01923]{margin-top:40px}.mr_box h2[data-v-11a01923]{margin-bottom:26px}.middle_left[data-v-11a01923]{width:560px}.middle_left img[data-v-11a01923]{width:100%;height:470px}.middle1[data-v-11a01923]{overflow:hidden;height:470px}.middle_right[data-v-11a01923]{width:400px;overflow:hidden;height:470px}.login[data-v-11a01923]{margin-top:20px}.form-group[data-v-11a01923]{margin-bottom:36px}}@media screen and (max-width:960px){.box1[data-v-11a01923]{margin-top:80px;width:418px}.mr_box[data-v-11a01923]{margin-top:40px}.mr_box h2[data-v-11a01923]{margin-bottom:34px}.middle_left[data-v-11a01923]{display:none;float:none}.middle_right[data-v-11a01923]{float:none;margin:0 auto;overflow:hidden;height:470px;width:418px}.login[data-v-11a01923]{margin-top:18px}.form-group[data-v-11a01923]{margin-bottom:28px}}
</style>

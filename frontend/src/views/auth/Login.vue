<template>
<div class="boxer" :style="styleVar">
  <div class="header">
    <div class="inner-header flex">
      <div class="box1">
        <div class="middle1">
          <div class="middle_left">
            <a-skeleton :loading="skeletonLoading" active="">
              <img style="width: 670px; height: 600px; object-fit: cover" :src="systemLoginBg"/>
            </a-skeleton>
          </div>
          <div class="middle_right">
            <div class="mr_box">
              <div>
                <div>
                  <a-skeleton :loading="skeletonLoading" active="">
                    <img style="width: 128px; height: 128px" :src="systemLogo" alt="logo"/>
                  </a-skeleton>
                </div>
                <h2>
                  {{ $t('loginPage.logonBtn') }}</h2>
                </div>
                <a-form :form="form" @submit="onSubmit">
                  <a-alert style="margin-bottom: 24px" type="error" :closable="true" :message="error" showIcon="" v-show="error">
                  </a-alert>
                  <a-form-item>
                    <a-input class="form-control" autocomplete="autocomplete" size="large" v-decorator="['name',{rules:[{required:true,message:$t('loginPage.logonUserTips'),whitespace:true}]}]">
                      <a-icon style="position: absolute; top: -5px; right: -15px; color: #13c2c2; font-size: 20px" type="user" slot="prefix">
                      </a-icon>
                    </a-input>
                  </a-form-item>
                  <a-form-item style="margin-bottom: 5px">
                    <a-input class="form-control" size="large" autocomplete="autocomplete" type="password" v-decorator="['password',{rules:[{required:true,message:$t('loginPage.logonPasswordTips'),whitespace:true}]}]">
                      <a-icon style="position: absolute; top: -5px; right: -15px; color: #13c2c2; font-size: 20px" type="lock" size="large" slot="prefix">
                      </a-icon>
                    </a-input>
                  </a-form-item>
                  <a-form-item style="margin-bottom: 5px">
                    <a-checkbox style="float: left" v-decorator="['autologin']">
                      {{ $t('loginPage.AutoLogin') }}</a-checkbox>
                    </a-form-item>
                    <a-form-item>
                      <a-button class="login" style="width: 100%; margin-top: 2px" :loading="logging" size="large" htmlType="submit" type="primary">
                        {{ $t('loginPage.logonBtn') }}</a-button>
                      </a-form-item>
                      <div>
                        <a-breadcrumb>
                          <template v-for="item in langList">
                            <a-breadcrumb-item :key="item.key">
                              <a @click="setLang(item.key)">
                                {{ item.name }}</a>
                              </a-breadcrumb-item>
                            </template>
                          </a-breadcrumb>
                        </div>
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

<script>import createForOfIteratorHelper from "@babel/runtime/helpers/esm/createForOfIteratorHelper";
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import * as userAuthApi from "@/api/services/UserAuthApi";
import * as request from "@/api/services/Request";
import * as menuStorage from "@/utils/modules/MenuStorage";
import * as vuexHelpers from "vuex";
import md5 from "js-md5";
import * as systemApi from "@/api/services/SystemApi";
import * as componentNormalizer from "@/utils/modules/ComponentNormalizer";
const computedValue = md5;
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
  computed: extendsHelper(extendsHelper({}, vuexHelpers.mapState("setting", ["langList", "isMobile", "lang", "skeletonLoading"])), {}, {
    systemName: function () {
      return this.$store.state.setting.systemName;
    },
    systemLogo: function () {
      return this.$store.state.setting.SystemLogo;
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
  created: function () {
    this.isMobile && this.$router.push("/loginPhone");
    this.GetSystemCas();
    var cachedValue = localStorage.getItem("autologin"),
      cachedValueSecondary = localStorage.getItem("User"),
      cachedValueTertiary = localStorage.getItem("Password");
    cachedValue && cachedValueSecondary && cachedValueTertiary && this.autoLogin(cachedValueSecondary, cachedValueTertiary);
  },
  methods: extendsHelper(extendsHelper(extendsHelper({}, vuexHelpers.mapActions("setting", ["setLang"])), vuexHelpers.mapActions("account", ["setUser", "setPermissions", "setRoles", "setRoutesConfig"])), {}, {
    autoLogin: function (itemValue, currentValue) {
      var componentInstance = this,
        localValue = itemValue,
        currentValueSecondary = currentValue;
      userAuthApi.login(localValue, currentValueSecondary).then(this.afterLogin).catch(function () {
        componentInstance.logging = false;
        componentInstance.$message.error(componentInstance.$t("loginPage.serverError"), 3);
      });
    },
    onSubmit: function (event) {
      var componentInstanceSecondary = this;
      event.preventDefault();
      this.form.validateFields(function (entryValue) {
        if (!entryValue) {
          componentInstanceSecondary.logging = true;
          var currentValueTertiary = componentInstanceSecondary,
            getFieldValueValue = componentInstanceSecondary.form.getFieldValue("name"),
            resolvedValue = computedValue.a(componentInstanceSecondary.form.getFieldValue("password")),
            getFieldValueValueSecondary = componentInstanceSecondary.form.getFieldValue("autologin");
          getFieldValueValueSecondary && (localStorage.setItem("autologin", getFieldValueValueSecondary), localStorage.setItem("User", getFieldValueValue), localStorage.setItem("Password", resolvedValue));
          userAuthApi.login(getFieldValueValue, resolvedValue).then(componentInstanceSecondary.afterLogin).catch(function () {
            currentValueTertiary.logging = false;
            currentValueTertiary.$message.error(currentValueTertiary.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    hasBackendMenu: function (optionValue) {
      if (!Array.isArray(optionValue)) return false;
      var handleAction = function (someValue) {
        return !!Array.isArray(someValue) && someValue.some(function (entryItem) {
          return !(!entryItem || !entryItem.router) && ("root" !== entryItem.router && "Application" !== entryItem.router || handleAction(entryItem.children));
        });
      };
      return handleAction(optionValue);
    },
    getFirstMenuPath: function (inputValue) {
      var handleActionSecondary = function (resultValue, cellValue) {
        if (!Array.isArray(resultValue)) return "";
        var currentValueQuaternary,
          computedValueSecondary = createForOfIteratorHelper(resultValue);
        try {
          for (computedValueSecondary.s(); !(currentValueQuaternary = computedValueSecondary.n()).done;) {
            var fieldValue = currentValueQuaternary.value;
            if (fieldValue && fieldValue.router) {
              var selectedValue = "root" === fieldValue.router ? "" : "".concat(cellValue, "/").concat(fieldValue.router);
              if ("root" !== fieldValue.router) return selectedValue;
              var computedValueTertiary = handleActionSecondary(fieldValue.children, selectedValue);
              if (computedValueTertiary) return computedValueTertiary;
            }
          }
        } catch (currentValueQuinary) {
          computedValueSecondary.e(currentValueQuinary);
        } finally {
          computedValueSecondary.f();
        }
        return "";
      };
      return handleActionSecondary(inputValue, "") || "/dashboard";
    },
    afterLogin: function (response) {
      this.logging = false;
      var dataValue = response.data;
      if (dataValue.code == 1000) {
        var dataValueSecondary = dataValue.data,
          userValue = dataValueSecondary.user,
          rolesValue = dataValueSecondary.roles,
          permissionsValue = dataValueSecondary.permissions,
          selectedValueSecondary = rolesValue && rolesValue[0] ? rolesValue[0].id : "",
          hasBackendMenuValue = this.hasBackendMenu(userValue.Menu);
        if (this.setUser(userValue), this.setRoles(rolesValue), this.setPermissions(permissionsValue || []), this.setRoutesConfig(userValue.Menu), localStorage.setItem("LoginFrom", "/login"), menuStorage.saveMenuStorage(userValue.Menu), request.setAuthToken({
          token: dataValue.data.token,
          expireAt: dataValue.data.expireAt
        }), "Admin" === selectedValueSecondary) return request.clearAuthTokens(request.authModes.AUTH1), this.$router.push("/project"), void this.$message.success(this.$t("loginPage.logonSuccess"), 3);
        "Admin" !== selectedValueSecondary && userValue.ProjectUUID && request.setAuthToken({
          token: userValue.ProjectUUID
        }, request.authModes.AUTH1);
        hasBackendMenuValue ? this.$router.push(this.getFirstMenuPath(userValue.Menu)) : userValue.ProjectUUID ? this.$router.push("/UserDisplayList/" + userValue.Uuid) : "Operator" == selectedValueSecondary ? this.$router.push("/dashboard") : this.$router.push("/project");
        this.$message.success(this.$t("loginPage.logonSuccess"), 3);
      } else this.$message.error(this.$t("loginPage.logonFailed"), 3);
    },
    GetSystemCas: function () {
      var componentInstanceTertiary = this;
      systemApi.getSystemParams().then(function (responseSecondary) {
        if (request.hasAuthToken() && null != responseSecondary.data.list.UserData) {
          var userDataValue = responseSecondary.data.list.UserData,
            userValueSecondary = userDataValue.user,
            rolesValueSecondary = userDataValue.roles,
            permissionsValueSecondary = userDataValue.permissions;
          if (componentInstanceTertiary.setUser(userValueSecondary), componentInstanceTertiary.setRoles(rolesValueSecondary), componentInstanceTertiary.setPermissions(permissionsValueSecondary || []), componentInstanceTertiary.setRoutesConfig(userValueSecondary.Menu), menuStorage.saveMenuStorage(userValueSecondary.Menu), "Admin" == rolesValueSecondary[0].id) return request.clearAuthTokens(request.authModes.AUTH1), void componentInstanceTertiary.$router.push("/project");
          "Admin" != rolesValueSecondary[0].id && userValueSecondary.ProjectUUID && request.setAuthToken({
            token: userValueSecondary.ProjectUUID
          }, request.authModes.AUTH1);
        }
      }).catch(function (rowValue) {});
    }
  })
};</script>
<style>
.week-mode[data-v-63c094a6]{overflow:hidden;-webkit-filter:invert(80%);filter:invert(80%)}.beauty-scroll[data-v-63c094a6]{-ms-overflow-style:none;position:relative}.beauty-scroll[data-v-63c094a6]::-webkit-scrollbar{width:3px;height:1px}.beauty-scroll[data-v-63c094a6]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.beauty-scroll[data-v-63c094a6]::-webkit-scrollbar-track{-webkit-box-shadow:inset 0 0 1px rgba(0,0,0,0);border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-63c094a6],.ant-select-dropdown-menu[data-v-63c094a6],.ant-select-tree[data-v-63c094a6]{-ms-overflow-style:none}.ant-cascader-menu[data-v-63c094a6]::-webkit-scrollbar,.ant-select-dropdown-menu[data-v-63c094a6]::-webkit-scrollbar,.ant-select-tree[data-v-63c094a6]::-webkit-scrollbar{width:3px;height:1px}.ant-cascader-menu[data-v-63c094a6]::-webkit-scrollbar-thumb,.ant-select-dropdown-menu[data-v-63c094a6]::-webkit-scrollbar-thumb,.ant-select-tree[data-v-63c094a6]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.ant-cascader-menu[data-v-63c094a6]::-webkit-scrollbar-track,.ant-select-dropdown-menu[data-v-63c094a6]::-webkit-scrollbar-track,.ant-select-tree[data-v-63c094a6]::-webkit-scrollbar-track{border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-63c094a6]::-webkit-scrollbar-button,.ant-select-dropdown-menu[data-v-63c094a6]::-webkit-scrollbar-button,.ant-select-tree[data-v-63c094a6]::-webkit-scrollbar-button{display:none;width:0;height:0}.split-right[data-v-63c094a6]:not(:last-child){border-right:1px solid rgba(98,98,98,.2)}.disabled[data-v-63c094a6]{cursor:not-allowed;color:rgba(0,0,0,.25);pointer-events:none}#nprogress[data-v-63c094a6]{pointer-events:none}#nprogress .bar[data-v-63c094a6]{background:#13c2c2;position:fixed;z-index:1031;top:0;left:0;width:100%;height:2px}#nprogress .peg[data-v-63c094a6]{display:block;position:absolute;right:0;width:100px;height:100%;-webkit-box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;opacity:1;-webkit-transform:rotate(3deg) translateY(-4px);transform:rotate(3deg) translateY(-4px)}#nprogress .spinner[data-v-63c094a6]{display:block;position:fixed;z-index:1031;top:15px;right:15px}#nprogress .spinner-icon[data-v-63c094a6]{width:18px;height:18px;-webkit-box-sizing:border-box;box-sizing:border-box;border:2px solid transparent;border-top-color:#13c2c2;border-left-color:#13c2c2;border-radius:50%;-webkit-animation:nprogress-spinner-63c094a6 .4s linear infinite;animation:nprogress-spinner-63c094a6 .4s linear infinite}.nprogress-custom-parent[data-v-63c094a6]{overflow:hidden;position:relative}.nprogress-custom-parent #nprogress .bar[data-v-63c094a6],.nprogress-custom-parent #nprogress .spinner[data-v-63c094a6]{position:absolute}@-webkit-keyframes nprogress-spinner-63c094a6{0%{-webkit-transform:rotate(0deg)}to{-webkit-transform:rotate(1turn)}}@keyframes nprogress-spinner-63c094a6{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}}.common-layout[data-v-63c094a6]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-orient:vertical;-webkit-box-direction:normal;-ms-flex-direction:column;flex-direction:column;height:100vh;overflow:auto;background-color:#f0f2f5;background-image:url(https://gw.alipayobjects.com/zos/rmsportal/TVYTbAXWheQpRcWDaDMu.svg);background-repeat:no-repeat;background-position-x:center;background-position-y:110px;background-size:100%}.common-layout .content[data-v-63c094a6]{padding:32px 0;-webkit-box-flex:1;-ms-flex:1;flex:1}@media (min-width:768px){.common-layout .content[data-v-63c094a6]{padding:112px 0 24px}}.week-mode[data-v-81de6cc2]{overflow:hidden;-webkit-filter:invert(80%);filter:invert(80%)}.beauty-scroll[data-v-81de6cc2]{-ms-overflow-style:none;position:relative}.beauty-scroll[data-v-81de6cc2]::-webkit-scrollbar{width:3px;height:1px}.beauty-scroll[data-v-81de6cc2]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.beauty-scroll[data-v-81de6cc2]::-webkit-scrollbar-track{-webkit-box-shadow:inset 0 0 1px rgba(0,0,0,0);border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-81de6cc2],.ant-select-dropdown-menu[data-v-81de6cc2],.ant-select-tree[data-v-81de6cc2]{-ms-overflow-style:none}.ant-cascader-menu[data-v-81de6cc2]::-webkit-scrollbar,.ant-select-dropdown-menu[data-v-81de6cc2]::-webkit-scrollbar,.ant-select-tree[data-v-81de6cc2]::-webkit-scrollbar{width:3px;height:1px}.ant-cascader-menu[data-v-81de6cc2]::-webkit-scrollbar-thumb,.ant-select-dropdown-menu[data-v-81de6cc2]::-webkit-scrollbar-thumb,.ant-select-tree[data-v-81de6cc2]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.ant-cascader-menu[data-v-81de6cc2]::-webkit-scrollbar-track,.ant-select-dropdown-menu[data-v-81de6cc2]::-webkit-scrollbar-track,.ant-select-tree[data-v-81de6cc2]::-webkit-scrollbar-track{border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-81de6cc2]::-webkit-scrollbar-button,.ant-select-dropdown-menu[data-v-81de6cc2]::-webkit-scrollbar-button,.ant-select-tree[data-v-81de6cc2]::-webkit-scrollbar-button{display:none;width:0;height:0}.split-right[data-v-81de6cc2]:not(:last-child){border-right:1px solid rgba(98,98,98,.2)}.disabled[data-v-81de6cc2]{cursor:not-allowed;color:rgba(0,0,0,.25);pointer-events:none}#nprogress[data-v-81de6cc2]{pointer-events:none}#nprogress .bar[data-v-81de6cc2]{background:#13c2c2;position:fixed;z-index:1031;top:0;left:0;width:100%;height:2px}#nprogress .peg[data-v-81de6cc2]{display:block;position:absolute;right:0;width:100px;height:100%;-webkit-box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;opacity:1;-webkit-transform:rotate(3deg) translateY(-4px);transform:rotate(3deg) translateY(-4px)}#nprogress .spinner[data-v-81de6cc2]{display:block;position:fixed;z-index:1031;top:15px;right:15px}#nprogress .spinner-icon[data-v-81de6cc2]{width:18px;height:18px;-webkit-box-sizing:border-box;box-sizing:border-box;border:2px solid transparent;border-top-color:#13c2c2;border-left-color:#13c2c2;border-radius:50%;-webkit-animation:nprogress-spinner-81de6cc2 .4s linear infinite;animation:nprogress-spinner-81de6cc2 .4s linear infinite}.nprogress-custom-parent[data-v-81de6cc2]{overflow:hidden;position:relative}.nprogress-custom-parent #nprogress .bar[data-v-81de6cc2],.nprogress-custom-parent #nprogress .spinner[data-v-81de6cc2]{position:absolute}@-webkit-keyframes nprogress-spinner-81de6cc2{0%{-webkit-transform:rotate(0deg)}to{-webkit-transform:rotate(1turn)}}@keyframes nprogress-spinner-81de6cc2{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}}.header[data-v-81de6cc2]{position:relative;text-align:center;height:90%;background-size:100% 100%;color:white}.inner-header[data-v-81de6cc2]{height:100%;width:100%;margin:0;padding:0}.flex[data-v-81de6cc2]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-pack:center;-ms-flex-pack:center;justify-content:center;-webkit-box-align:center;-ms-flex-align:center;align-items:center;text-align:center}.waves[data-v-81de6cc2]{position:relative;width:100%;height:15vh;margin-bottom:-7px;min-height:100px;max-height:150px}.content[data-v-81de6cc2]{position:relative;height:20vh;text-align:center;background-color:white}.parallax>use[data-v-81de6cc2]{-webkit-animation:move-forever-81de6cc2 25s cubic-bezier(.55,.5,.45,.5) infinite;animation:move-forever-81de6cc2 25s cubic-bezier(.55,.5,.45,.5) infinite}.parallax>use[data-v-81de6cc2]:first-child{-webkit-animation-delay:-2s;animation-delay:-2s;-webkit-animation-duration:7s;animation-duration:7s}.parallax>use[data-v-81de6cc2]:nth-child(2){-webkit-animation-delay:-3s;animation-delay:-3s;-webkit-animation-duration:10s;animation-duration:10s}.parallax>use[data-v-81de6cc2]:nth-child(3){-webkit-animation-delay:-4s;animation-delay:-4s;-webkit-animation-duration:13s;animation-duration:13s}.parallax>use[data-v-81de6cc2]:nth-child(4){-webkit-animation-delay:-5s;animation-delay:-5s;-webkit-animation-duration:20s;animation-duration:20s}@-webkit-keyframes move-forever-81de6cc2{0%{-webkit-transform:translate3d(-90px,0,0);transform:translate3d(-90px,0,0)}to{-webkit-transform:translate3d(85px,0,0);transform:translate3d(85px,0,0)}}@keyframes move-forever-81de6cc2{0%{-webkit-transform:translate3d(-90px,0,0);transform:translate3d(-90px,0,0)}to{-webkit-transform:translate3d(85px,0,0);transform:translate3d(85px,0,0)}}@media (max-width:768px){.waves[data-v-81de6cc2]{height:40px;min-height:40px}.content[data-v-81de6cc2]{height:30vh}h1[data-v-81de6cc2]{font-size:24px}}.logo[data-v-81de6cc2]{position:absolute;top:10px;left:10px}.logo img[data-v-81de6cc2]{width:70px}.boxer[data-v-81de6cc2]{background-image:var(--bgImage);height:100%;position:relative;overflow:hidden;background-repeat:no-repeat;background-size:cover}.box1[data-v-81de6cc2]{width:1156px;margin:6% auto 0;overflow:hidden;-webkit-box-shadow:0 0 13px 5px rgba(14,25,80,.2);box-shadow:0 0 13px 5px rgba(14,25,80,.2);border-radius:10px}.middle1[data-v-81de6cc2]{overflow:hidden}.middle_left[data-v-81de6cc2]{float:left;width:500px}.middle_right[data-v-81de6cc2]{width:500px;height:600px;float:right;background:#ffffff}.mr_box[data-v-81de6cc2]{width:318px;margin:0 auto;margin-top:50px}.mr_box form[data-v-81de6cc2]{text-align:center}.mr_box h2[data-v-81de6cc2]{letter-spacing:2px;margin-bottom:50px;display:block;text-align:center;color:#13c2c2;font-size:30px}input[data-v-81de6cc2]::-webkit-input-placeholder{color:#c1c1c1}.form-group[data-v-81de6cc2]{margin-bottom:44px;position:relative}.mar_b[data-v-81de6cc2]{margin-bottom:20px}.form-control[data-v-81de6cc2]{height:30px;width:320px}.login[data-v-81de6cc2]{height:50px;line-height:50px;width:82%;border:none;border-radius:60px;background:#13c2c2;color:#fff;font-size:18px;letter-spacing:2px;cursor:pointer;margin-top:40px}.login[data-v-81de6cc2],.login[data-v-81de6cc2]:hover{-webkit-transition:all .3s linear;transition:all .3s linear}.login[data-v-81de6cc2]:hover{background:#035757}.f_pass[data-v-81de6cc2]{height:40px;line-height:40px;padding:0 8px;margin:6px 0}.font-s[data-v-81de6cc2]{position:relative}.custom-control[data-v-81de6cc2]{position:relative;display:block;min-height:1.5rem;padding-left:1.5rem}.small[data-v-81de6cc2],small[data-v-81de6cc2]{font-size:80%;font-weight:400;text-align:right}input[type=checkbox][data-v-81de6cc2],input[type=radio][data-v-81de6cc2]{-webkit-box-sizing:border-box;box-sizing:border-box;padding:0}.custom-control-input[data-v-81de6cc2]{position:absolute;z-index:-1;opacity:0}.custom-control-label[data-v-81de6cc2]{font-size:15px}.custom-control-input:not(:disabled):active~.custom-control-label[data-v-81de6cc2]:before{color:#fff;background-color:#e5ebfa;border-color:#e5ebfa}.custom-control-input:focus:not(:checked)~.custom-control-label[data-v-81de6cc2]:before{border-color:#bac8f3}.custom-control-input:focus~.custom-control-label[data-v-81de6cc2]:before{-webkit-box-shadow:0 0 0 .2rem rgba(78,115,223,.25);box-shadow:0 0 0 .2rem rgba(78,115,223,.25)}.custom-control-input:checked~.custom-control-label[data-v-81de6cc2]:before{color:#fff;border-color:#059df6;background-color:#059df6}.custom-checkbox .custom-control-label[data-v-81de6cc2]:before{border-radius:4px}.custom-control-label[data-v-81de6cc2]:before,.custom-file-label[data-v-81de6cc2],.custom-select[data-v-81de6cc2]{-webkit-transition:background-color .15s ease-in-out,border-color .15s ease-in-out,-webkit-box-shadow .15s ease-in-out;transition:background-color .15s ease-in-out,border-color .15s ease-in-out,-webkit-box-shadow .15s ease-in-out;transition:background-color .15s ease-in-out,border-color .15s ease-in-out,box-shadow .15s ease-in-out;transition:background-color .15s ease-in-out,border-color .15s ease-in-out,box-shadow .15s ease-in-out,-webkit-box-shadow .15s ease-in-out}.custom-control-label[data-v-81de6cc2]:before{position:absolute;top:1px;right:64px;display:block;width:16px;height:16px;pointer-events:none;content:"";background-color:#fff;border:1px solid #b7b9cc}.custom-checkbox .custom-control-input:checked~.custom-control-label[data-v-81de6cc2]:after{background:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAsAAAAICAYAAAAvOAWIAAAAmElEQVQoU5XQMS7EYRQE8N8Usk6h07kEF6GhkN0LUGwisRegIqLQK2UdxWWMfPJfsY2NV71kZt7MvPjHZBe37RKXOP6T3PYKt/jEYdoe4R2vSRYbp7Zz3KE4TfIyyAf4wD5WSa7bnuNhEl4keRz7d4y2J3jDDM84m7BFkvuN20/mSbDG3gQuk9z8fsBWwbaj9bj0lGRE2ZovXvYuTzv4KnMAAAAASUVORK5CYII=) no-repeat}.custom-control-label[data-v-81de6cc2]:after{position:absolute;top:5px;right:62px;display:block;width:16px;height:16px;content:"";background:no-repeat 1% 50%}.f_pass i[data-v-81de6cc2]{margin:11px 6px 0 0}.f_pass p[data-v-81de6cc2]{color:#dc0a0a;text-align:left}@media screen and (min-width:960px) and (max-width:1200px){.box1[data-v-81de6cc2]{margin-top:144px;width:960px}.mr_box[data-v-81de6cc2]{margin-top:40px}.mr_box h2[data-v-81de6cc2]{margin-bottom:26px}.middle_left[data-v-81de6cc2]{width:560px}.middle_left img[data-v-81de6cc2]{width:100%;height:470px}.middle1[data-v-81de6cc2]{overflow:hidden;height:470px}.middle_right[data-v-81de6cc2]{width:400px;overflow:hidden;height:470px}.login[data-v-81de6cc2]{margin-top:20px}.form-group[data-v-81de6cc2]{margin-bottom:36px}}@media screen and (max-width:960px){.box1[data-v-81de6cc2]{margin-top:80px;width:418px}.mr_box[data-v-81de6cc2]{margin-top:40px}.mr_box h2[data-v-81de6cc2]{margin-bottom:34px}.middle_left[data-v-81de6cc2]{display:none;float:none}.middle_right[data-v-81de6cc2]{float:none;margin:0 auto;overflow:hidden;height:470px;width:418px}.login[data-v-81de6cc2]{margin-top:18px}.form-group[data-v-81de6cc2]{margin-bottom:28px}}
</style>

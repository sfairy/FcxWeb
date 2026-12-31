<template>
<div class="page-header-index-wide">
  <a-card :style="{height:'100%'}" :bordered="false" :bodyStyle="{padding:'16px 0',height:'100%'}">
    <div class="account-settings-info-main" :class="{mobile:isMobile}">
      <div class="account-settings-info-left">
        <a-menu :class="['avatar-menu']" :style="{border:'0',width:isMobile?'560px':'auto'}" :mode="isMobile?'horizontal':'inline'" :selectedKeys="selectedKeys" type="inner">
          <a-menu-item :class="'basic'==openKeys?'ant-menu-item ant-menu-item-selected':''" key="/account/settings/basic" @click="onOpenChange('basic')">
            {{ $t('account.settings.menuMap.basic') }}</a-menu-item>
            <a-menu-item :class="'security'==openKeys?'ant-menu-item ant-menu-item-selected':''" key="/account/settings/security" @click="onOpenChange('security')">
              {{ $t('account.settings.menuMap.security') }}</a-menu-item>
              <template v-if="isAdmin">
                <a-menu-item :class="'device'==openKeys?'ant-menu-item ant-menu-item-selected':''" key="/account/settings/device" @click="onOpenChange('device')">
                  设备安全</a-menu-item>
                </template>
              </a-menu>
            </div>
            <div class="account-settings-info-right">
              <template v-if="'basic'==openKeys">
                <basic-setting>
                </basic-setting>
              </template>
              <template v-if="'security'==openKeys">
                <security-setting>
                </security-setting>
              </template>
              <template v-if="'device'==openKeys">
                <device-security>
                </device-security>
              </template>
            </div>
          </div>
        </a-card>
      </div>
</template>

<script>import extendsHelper from "@babel/runtime/helpers/esm/extends";
import cookie from "js-cookie";
import * as routes from "@/constants/Routes";
import * as componentNormalizer from "@/utils/modules/ComponentNormalizer";
import * as userAuthApi from "@/api/services/UserAuthApi";
import * as vuexHelpers from "vuex";
import * as request from "@/api/services/Request";
import md5 from "js-md5";
import * as passwordPolicy from "@/utils/modules/PasswordPolicy";
import * as vueCropperModule from "@/mixins/VueCropper";
import i18nModule from "@/locales/Index";
const computedValue = cookie;
const computedValueSecondary = md5;
var componentsRecord = {
    components: {
      VueCropper: vueCropperModule.VueCropper
    },
    i18n: i18nModule,
    data: function () {
      return {
        visible: false,
        id: null,
        confirmLoading: false,
        fileList: [],
        uploading: false,
        uploadUrl: routes.UPLOADUSERAVATAR,
        fileName: "",
        isMobile: false,
        options: {
          img: "",
          autoCrop: true,
          autoCropWidth: 200,
          autoCropHeight: 200,
          fixedBox: true
        },
        previews: {}
      };
    },
    methods: {
      edit: function (itemValue) {
        this.visible = true;
        this.id = itemValue;
      },
      close: function () {
        this.id = null;
        this.visible = false;
      },
      cancelHandel: function () {
        this.close();
      },
      changeScale: function (currentValue) {
        currentValue = currentValue || 1;
        this.$refs.cropper.changeScale(currentValue);
      },
      rotateLeft: function () {
        this.$refs.cropper.rotateLeft();
      },
      rotateRight: function () {
        this.$refs.cropper.rotateRight();
      },
      beforeUpload: function (recordItem) {
        var componentInstance = this;
        this.fileName = recordItem.name;
        var fileReaderInstance = new FileReader();
        return fileReaderInstance.readAsDataURL(recordItem), fileReaderInstance.onload = function () {
          componentInstance.options.img = fileReaderInstance.result;
        }, false;
      },
      finish: function (entryValue) {
        var componentInstanceSecondary = this,
          componentInstanceTertiary = this,
          formData = new FormData();
        "blob" === entryValue ? this.$refs.cropper.getCropBlob(function (optionValue) {
          var createObjectURLValue = window.URL.createObjectURL(optionValue);
          componentInstanceSecondary.model = true;
          componentInstanceSecondary.modelSrc = createObjectURLValue;
          formData.append("file", optionValue, componentInstanceSecondary.fileName);
          componentInstanceSecondary.$http.post(componentInstanceSecondary.uploadUrl, formData, {
            contentType: false,
            processData: false,
            headers: {
              Authorization: computedValue.a.get("Authorization"),
              "Content-Type": "application/x-www-form-urlencoded"
            }
          }).then(function (response) {
            var dataValue = response.data;
            dataValue.code === 2002 ? (componentInstanceTertiary.$message.success(componentInstanceTertiary.$t("account.settings.basic.UploadAvatarSuccess")), componentInstanceTertiary.$emit("UploadAvatarFinish", dataValue.path), componentInstanceSecondary.visible = false) : componentInstanceTertiary.$message.error(componentInstanceTertiary.$t("account.settings.basic.UploadAvatarFailed"));
          });
        }) : this.$refs.cropper.getCropData(function (inputValue) {
          componentInstanceSecondary.model = true;
          componentInstanceSecondary.modelSrc = inputValue;
        });
      },
      realTime: function (resultValue) {
        this.previews = resultValue;
      }
    }
  },
  componentOptions = componentNormalizer.normalizeComponent(componentsRecord, function () {
    var componentInstanceQuaternary = this,
      cValue = componentInstanceQuaternary._self._c;
    return cValue("a-modal", {
      attrs: {
        title: componentInstanceQuaternary.$t("account.settings.basic.EditAvatar"),
        visible: componentInstanceQuaternary.visible,
        maskClosable: false,
        confirmLoading: componentInstanceQuaternary.confirmLoading,
        width: 800,
        footer: null
      },
      on: {
        cancel: componentInstanceQuaternary.cancelHandel
      }
    }, [cValue("a-row", [cValue("a-col", {
      style: {
        height: "350px"
      },
      attrs: {
        xs: 24,
        md: 12
      }
    }, [cValue("vue-cropper", {
      ref: "cropper",
      attrs: {
        img: componentInstanceQuaternary.options.img,
        info: true,
        autoCrop: componentInstanceQuaternary.options.autoCrop,
        autoCropWidth: componentInstanceQuaternary.options.autoCropWidth,
        autoCropHeight: componentInstanceQuaternary.options.autoCropHeight,
        fixedBox: componentInstanceQuaternary.options.fixedBox
      },
      on: {
        realTime: componentInstanceQuaternary.realTime
      }
    })], 1), cValue("a-col", {
      style: {
        height: "350px"
      },
      attrs: {
        xs: 24,
        md: 12
      }
    }, [cValue("div", {
      staticClass: "avatar-upload-preview"
    }, [cValue("img", {
      style: componentInstanceQuaternary.previews.img,
      attrs: {
        src: componentInstanceQuaternary.previews.url
      }
    })])])], 1), cValue("br"), cValue("a-row", [cValue("a-col", {
      attrs: {
        lg: 2,
        md: 2
      }
    }, [cValue("a-upload", {
      attrs: {
        name: "file",
        beforeUpload: componentInstanceQuaternary.beforeUpload,
        showUploadList: false
      }
    }, [cValue("a-button", {
      attrs: {
        icon: "upload"
      }
    }, [componentInstanceQuaternary._v(componentInstanceQuaternary._s(componentInstanceQuaternary.$t("account.settings.basic.SelectAvatar")))])], 1)], 1), cValue("a-col", {
      attrs: {
        lg: {
          span: 1,
          offset: 2
        },
        md: 2
      }
    }, [cValue("a-button", {
      attrs: {
        icon: "plus"
      },
      on: {
        click: function (selectedValue) {
          return componentInstanceQuaternary.changeScale(1);
        }
      }
    })], 1), cValue("a-col", {
      attrs: {
        lg: {
          span: 1,
          offset: 1
        },
        md: 2
      }
    }, [cValue("a-button", {
      attrs: {
        icon: "minus"
      },
      on: {
        click: function (cellValue) {
          return componentInstanceQuaternary.changeScale(-1);
        }
      }
    })], 1), cValue("a-col", {
      attrs: {
        lg: {
          span: 1,
          offset: 1
        },
        md: 2
      }
    }, [cValue("a-button", {
      attrs: {
        icon: "undo"
      },
      on: {
        click: componentInstanceQuaternary.rotateLeft
      }
    })], 1), cValue("a-col", {
      attrs: {
        lg: {
          span: 1,
          offset: 1
        },
        md: 2
      }
    }, [cValue("a-button", {
      attrs: {
        icon: "redo"
      },
      on: {
        click: componentInstanceQuaternary.rotateRight
      }
    })], 1), cValue("a-col", {
      attrs: {
        lg: {
          span: 2,
          offset: 6
        },
        md: 2
      }
    }, [cValue("a-button", {
      attrs: {
        type: "primary"
      },
      on: {
        click: function (rowValue) {
          return componentInstanceQuaternary.finish("blob");
        }
      }
    }, [componentInstanceQuaternary._v(componentInstanceQuaternary._s(componentInstanceQuaternary.$t("account.settings.basic.AvatarSave")))])], 1)], 1)], 1);
  }, [], false, null, "49f2e7fe", null).exports,
  componentOptionsSecondary = {
    name: "BasicSetting",
    i18n: i18nModule,
    components: {
      AvatarModal: componentOptions
    },
    data: function () {
      return {
        EditForm: this.$form.createForm(this),
        messageShowLoad: false,
        preview: {},
        isMobile: false,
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
    computed: extendsHelper(extendsHelper({}, vuexHelpers.mapGetters("account", ["user"])), {}, {
      isAdmin: function () {
        return this.user && ("Admin" === this.user.Role || "Admin" === this.user.role);
      }
    }),
    created: function () {
      this.GetUserInfo();
    },
    methods: extendsHelper(extendsHelper({}, vuexHelpers.mapActions("account", ["setUser"])), {}, {
      GetUserInfo: function () {
        var componentInstanceQuinary = this;
        this.messageShowLoad = true;
        userAuthApi.getUserInfo().then(function (responseSecondary) {
          if (responseSecondary.data.code == 200) {
            var infoValue = responseSecondary.data.info;
            componentInstanceQuinary.option.img = infoValue.avatar;
            var jobRecord = {
              job: infoValue.job,
              name: infoValue.name,
              phone: infoValue.phone,
              profile: infoValue.profile,
              email: infoValue.email
            };
            componentInstanceQuinary.isAdmin && (jobRecord.UserName = infoValue.Username);
            componentInstanceQuinary.EditForm.setFieldsValue(jobRecord);
          }
        }).finally(function (payloadValue) {
          componentInstanceQuinary.messageShowLoad = false;
        });
      },
      SetUserInfo: function () {
        var componentInstanceSenary = this,
          componentInstanceSeptenary = this;
        this.EditForm.validateFields(function (fieldValueSecondary) {
          if (!fieldValueSecondary) {
            var usernameRecord = {
              Username: componentInstanceSenary.isAdmin ? componentInstanceSenary.EditForm.getFieldValue("UserName") : void 0,
              job: componentInstanceSenary.EditForm.getFieldValue("job"),
              name: componentInstanceSenary.EditForm.getFieldValue("name"),
              phone: componentInstanceSenary.EditForm.getFieldValue("phone"),
              profile: componentInstanceSenary.EditForm.getFieldValue("profile"),
              email: componentInstanceSenary.EditForm.getFieldValue("email")
            };
            componentInstanceSeptenary.messageShowLoad = true;
            userAuthApi.setUserInfo(usernameRecord).then(function (responseTertiary) {
              responseTertiary.data.code == 200 ? (responseTertiary.data.token && responseTertiary.data.expireAt && request.setAuthToken({
                token: responseTertiary.data.token,
                expireAt: responseTertiary.data.expireAt
              }), responseTertiary.data.user && componentInstanceSeptenary.setUser(Object.assign({}, componentInstanceSeptenary.user, responseTertiary.data.user)), componentInstanceSeptenary.$message.success(componentInstanceSeptenary.$t("account.settings.basic.UserUpdateSuccess"))) : componentInstanceSeptenary.$message.error(responseTertiary.data.code == 1001 ? componentInstanceSeptenary.$t("account.settings.UserAdd.AddUserExist") : componentInstanceSeptenary.$t("account.settings.basic.UserUpdateFailed"));
            }).catch(function (fieldValueTertiary) {
              componentInstanceSeptenary.messageShowLoad = false;
              componentInstanceSeptenary.$message.error(componentInstanceSeptenary.$t("account.settings.basic.UserUpdateFailed"));
            }).finally(function (fieldValueQuaternary) {
              componentInstanceSeptenary.messageShowLoad = false;
            });
          }
        });
      },
      setAvatar: function (fieldValueQuinary) {
        this.option.img = fieldValueQuinary;
        this.user.avatar = this.option.img;
        this.setUser(this.user);
      }
    })
  },
  componentOptionsTertiary = {
    name: "SecuritySetting",
    i18n: i18nModule,
    data: function () {
      return {
        isMobile: false,
        messageShowLoad: false,
        EditForm: this.$form.createForm(this)
      };
    },
    methods: {
      SetUserPassword: function () {
        var componentInstanceOctonary = this,
          componentInstanceNonary = this;
        this.EditForm.validateFields(function (fieldValueSenary) {
          if (!fieldValueSenary) {
            var oldPasswordRecord = {
              oldPassword: computedValueSecondary.a(componentInstanceOctonary.EditForm.getFieldValue("OldPassword")),
              newPassword: computedValueSecondary.a(componentInstanceOctonary.EditForm.getFieldValue("ConfirmPassword"))
            };
            componentInstanceNonary.messageShowLoad = true;
            userAuthApi.setUserPassword(oldPasswordRecord).then(function (responseQuaternary) {
              responseQuaternary.data.code == 200 ? componentInstanceNonary.$message.success(componentInstanceNonary.$t("account.settings.security.PasswordUpdateSuccess")) : componentInstanceNonary.$message.error(componentInstanceNonary.$t("account.settings.security.PasswordUpdateFailed"));
            }).catch(function (fieldValueSeptenary) {
              componentInstanceNonary.messageShowLoad = false;
              componentInstanceNonary.$message.error(componentInstanceNonary.$t("account.settings.security.PasswordUpdateFailed"));
            }).finally(function (fieldValueOctonary) {
              componentInstanceNonary.messageShowLoad = false;
            });
          }
        });
      },
      handleConfirmBlur: function (event) {
        var fieldValue = event.target.value;
        this.confirmDirty = this.confirmDirty || !!fieldValue;
      },
      compareToFirstPassword: function (fieldValueNonary, fieldValueDenary, fieldValueAuxiliary) {
        var editFormValue = this.EditForm;
        fieldValueDenary && fieldValueDenary !== editFormValue.getFieldValue("NewPassword") ? fieldValueAuxiliary(this.$t("account.settings.security.PasswordNotSame")) : fieldValueAuxiliary();
      },
      validateToNextPassword: function (fieldValueAlternate, fieldValueBackup, fieldValueCached) {
        var editFormValueSecondary = this.EditForm;
        fieldValueBackup && this.confirmDirty && editFormValueSecondary.validateFields(["ConfirmPassword"], {
          force: true
        });
        fieldValueCached();
      },
      validatePasswordComplexityRule: function (fieldValueCandidate, fieldValueCaptured, fieldValueCombined) {
        fieldValueCaptured && !passwordPolicy.isValidStrongPassword(fieldValueCaptured) ? fieldValueCombined(this.$t("account.settings.security.password-complexity")) : fieldValueCombined();
      }
    }
  };
export default {
  data: function () {
    return {
      mode: "inline",
      page: {},
      openKeys: "basic",
      selectedKeys: [],
      isMobile: false,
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
      },
      pageTitle: ""
    };
  },
  components: {
    BasicSetting: componentOptionsSecondary,
    SecuritySetting: componentOptionsTertiary,
    DeviceSecurity: {
      name: "DeviceSecurity",
      render: function (createElement) {
        return createElement("div", {
          class: "device-security"
        });
      }
    }
  },
  computed: extendsHelper(extendsHelper({}, vuexHelpers.mapGetters("account", ["user"])), {}, {
    isAdmin: function () {
      return this.user && ("Admin" === this.user.Role || "Admin" === this.user.role);
    }
  }),
  mounted: function () {
    this.updateMenu();
  },
  methods: {
    onOpenChange: function (fieldValueCompact) {
      this.openKeys = fieldValueCompact;
    },
    updateMenu: function () {
      var derivedList = this.$route.matched.concat();
      this.selectedKeys = [derivedList.pop().path];
    }
  },
  watch: {
    $route: function (fieldValueComputed) {
      this.updateMenu();
    }
  }
};</script>
<style>
.week-mode[data-v-49f2e7fe]{overflow:hidden;-webkit-filter:invert(80%);filter:invert(80%)}.beauty-scroll[data-v-49f2e7fe]{-ms-overflow-style:none;position:relative}.beauty-scroll[data-v-49f2e7fe]::-webkit-scrollbar{width:3px;height:1px}.beauty-scroll[data-v-49f2e7fe]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.beauty-scroll[data-v-49f2e7fe]::-webkit-scrollbar-track{-webkit-box-shadow:inset 0 0 1px rgba(0,0,0,0);border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-49f2e7fe],.ant-select-dropdown-menu[data-v-49f2e7fe],.ant-select-tree[data-v-49f2e7fe]{-ms-overflow-style:none}.ant-cascader-menu[data-v-49f2e7fe]::-webkit-scrollbar,.ant-select-dropdown-menu[data-v-49f2e7fe]::-webkit-scrollbar,.ant-select-tree[data-v-49f2e7fe]::-webkit-scrollbar{width:3px;height:1px}.ant-cascader-menu[data-v-49f2e7fe]::-webkit-scrollbar-thumb,.ant-select-dropdown-menu[data-v-49f2e7fe]::-webkit-scrollbar-thumb,.ant-select-tree[data-v-49f2e7fe]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.ant-cascader-menu[data-v-49f2e7fe]::-webkit-scrollbar-track,.ant-select-dropdown-menu[data-v-49f2e7fe]::-webkit-scrollbar-track,.ant-select-tree[data-v-49f2e7fe]::-webkit-scrollbar-track{border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-49f2e7fe]::-webkit-scrollbar-button,.ant-select-dropdown-menu[data-v-49f2e7fe]::-webkit-scrollbar-button,.ant-select-tree[data-v-49f2e7fe]::-webkit-scrollbar-button{display:none;width:0;height:0}.split-right[data-v-49f2e7fe]:not(:last-child){border-right:1px solid rgba(98,98,98,.2)}.disabled[data-v-49f2e7fe]{cursor:not-allowed;color:rgba(0,0,0,.25);pointer-events:none}#nprogress[data-v-49f2e7fe]{pointer-events:none}#nprogress .bar[data-v-49f2e7fe]{background:#13c2c2;position:fixed;z-index:1031;top:0;left:0;width:100%;height:2px}#nprogress .peg[data-v-49f2e7fe]{display:block;position:absolute;right:0;width:100px;height:100%;-webkit-box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;opacity:1;-webkit-transform:rotate(3deg) translateY(-4px);transform:rotate(3deg) translateY(-4px)}#nprogress .spinner[data-v-49f2e7fe]{display:block;position:fixed;z-index:1031;top:15px;right:15px}#nprogress .spinner-icon[data-v-49f2e7fe]{width:18px;height:18px;-webkit-box-sizing:border-box;box-sizing:border-box;border:2px solid transparent;border-top-color:#13c2c2;border-left-color:#13c2c2;border-radius:50%;-webkit-animation:nprogress-spinner-49f2e7fe .4s linear infinite;animation:nprogress-spinner-49f2e7fe .4s linear infinite}.nprogress-custom-parent[data-v-49f2e7fe]{overflow:hidden;position:relative}.nprogress-custom-parent #nprogress .bar[data-v-49f2e7fe],.nprogress-custom-parent #nprogress .spinner[data-v-49f2e7fe]{position:absolute}@-webkit-keyframes nprogress-spinner-49f2e7fe{0%{-webkit-transform:rotate(0deg)}to{-webkit-transform:rotate(1turn)}}@keyframes nprogress-spinner-49f2e7fe{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}}.avatar-upload-preview[data-v-49f2e7fe]{position:absolute;top:50%;-webkit-transform:translate(50%,-50%);transform:translate(50%,-50%);width:180px;height:180px;border-radius:50%;-webkit-box-shadow:0 0 4px #ccc;box-shadow:0 0 4px #ccc;overflow:hidden}.avatar-upload-preview img[data-v-49f2e7fe]{width:100%;height:100%}.week-mode[data-v-d039bd32]{overflow:hidden;-webkit-filter:invert(80%);filter:invert(80%)}.beauty-scroll[data-v-d039bd32]{-ms-overflow-style:none;position:relative}.beauty-scroll[data-v-d039bd32]::-webkit-scrollbar{width:3px;height:1px}.beauty-scroll[data-v-d039bd32]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.beauty-scroll[data-v-d039bd32]::-webkit-scrollbar-track{-webkit-box-shadow:inset 0 0 1px rgba(0,0,0,0);border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-d039bd32],.ant-select-dropdown-menu[data-v-d039bd32],.ant-select-tree[data-v-d039bd32]{-ms-overflow-style:none}.ant-cascader-menu[data-v-d039bd32]::-webkit-scrollbar,.ant-select-dropdown-menu[data-v-d039bd32]::-webkit-scrollbar,.ant-select-tree[data-v-d039bd32]::-webkit-scrollbar{width:3px;height:1px}.ant-cascader-menu[data-v-d039bd32]::-webkit-scrollbar-thumb,.ant-select-dropdown-menu[data-v-d039bd32]::-webkit-scrollbar-thumb,.ant-select-tree[data-v-d039bd32]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.ant-cascader-menu[data-v-d039bd32]::-webkit-scrollbar-track,.ant-select-dropdown-menu[data-v-d039bd32]::-webkit-scrollbar-track,.ant-select-tree[data-v-d039bd32]::-webkit-scrollbar-track{border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-d039bd32]::-webkit-scrollbar-button,.ant-select-dropdown-menu[data-v-d039bd32]::-webkit-scrollbar-button,.ant-select-tree[data-v-d039bd32]::-webkit-scrollbar-button{display:none;width:0;height:0}.split-right[data-v-d039bd32]:not(:last-child){border-right:1px solid rgba(98,98,98,.2)}.disabled[data-v-d039bd32]{cursor:not-allowed;color:rgba(0,0,0,.25);pointer-events:none}#nprogress[data-v-d039bd32]{pointer-events:none}#nprogress .bar[data-v-d039bd32]{background:#13c2c2;position:fixed;z-index:1031;top:0;left:0;width:100%;height:2px}#nprogress .peg[data-v-d039bd32]{display:block;position:absolute;right:0;width:100px;height:100%;-webkit-box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;opacity:1;-webkit-transform:rotate(3deg) translateY(-4px);transform:rotate(3deg) translateY(-4px)}#nprogress .spinner[data-v-d039bd32]{display:block;position:fixed;z-index:1031;top:15px;right:15px}#nprogress .spinner-icon[data-v-d039bd32]{width:18px;height:18px;-webkit-box-sizing:border-box;box-sizing:border-box;border:2px solid transparent;border-top-color:#13c2c2;border-left-color:#13c2c2;border-radius:50%;-webkit-animation:nprogress-spinner-d039bd32 .4s linear infinite;animation:nprogress-spinner-d039bd32 .4s linear infinite}.nprogress-custom-parent[data-v-d039bd32]{overflow:hidden;position:relative}.nprogress-custom-parent #nprogress .bar[data-v-d039bd32],.nprogress-custom-parent #nprogress .spinner[data-v-d039bd32]{position:absolute}@-webkit-keyframes nprogress-spinner-d039bd32{0%{-webkit-transform:rotate(0deg)}to{-webkit-transform:rotate(1turn)}}@keyframes nprogress-spinner-d039bd32{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}}.ant-form-item[data-v-d039bd32]{margin-bottom:2px}.avatar-upload-wrapper[data-v-d039bd32]{height:200px;width:100%}.ant-upload-preview[data-v-d039bd32]{position:relative;margin:0 auto;width:100%;max-width:180px;border-radius:50%;-webkit-box-shadow:0 0 4px #ccc;box-shadow:0 0 4px #ccc}.ant-upload-preview .upload-icon[data-v-d039bd32]{position:absolute;top:0;right:10px;font-size:1.4rem;padding:.5rem;background:rgba(222,221,221,.7);border-radius:50%;border:1px solid rgba(0,0,0,.2)}.ant-upload-preview .mask[data-v-d039bd32]{opacity:0;position:absolute;background:rgba(0,0,0,.4);cursor:pointer;-webkit-transition:opacity .4s;transition:opacity .4s}.ant-upload-preview .mask[data-v-d039bd32]:hover{opacity:1}.ant-upload-preview .mask i[data-v-d039bd32]{font-size:2rem;position:absolute;top:50%;left:50%;margin-left:-1rem;margin-top:-1rem;color:#d6d6d6}.ant-upload-preview .mask[data-v-d039bd32],.ant-upload-preview img[data-v-d039bd32]{width:100%;max-width:180px;height:100%;border-radius:50%;overflow:hidden}.week-mode[data-v-682c1f00]{overflow:hidden;-webkit-filter:invert(80%);filter:invert(80%)}.beauty-scroll[data-v-682c1f00]{-ms-overflow-style:none;position:relative}.beauty-scroll[data-v-682c1f00]::-webkit-scrollbar{width:3px;height:1px}.beauty-scroll[data-v-682c1f00]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.beauty-scroll[data-v-682c1f00]::-webkit-scrollbar-track{-webkit-box-shadow:inset 0 0 1px rgba(0,0,0,0);border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-682c1f00],.ant-select-dropdown-menu[data-v-682c1f00],.ant-select-tree[data-v-682c1f00]{-ms-overflow-style:none}.ant-cascader-menu[data-v-682c1f00]::-webkit-scrollbar,.ant-select-dropdown-menu[data-v-682c1f00]::-webkit-scrollbar,.ant-select-tree[data-v-682c1f00]::-webkit-scrollbar{width:3px;height:1px}.ant-cascader-menu[data-v-682c1f00]::-webkit-scrollbar-thumb,.ant-select-dropdown-menu[data-v-682c1f00]::-webkit-scrollbar-thumb,.ant-select-tree[data-v-682c1f00]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.ant-cascader-menu[data-v-682c1f00]::-webkit-scrollbar-track,.ant-select-dropdown-menu[data-v-682c1f00]::-webkit-scrollbar-track,.ant-select-tree[data-v-682c1f00]::-webkit-scrollbar-track{border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-682c1f00]::-webkit-scrollbar-button,.ant-select-dropdown-menu[data-v-682c1f00]::-webkit-scrollbar-button,.ant-select-tree[data-v-682c1f00]::-webkit-scrollbar-button{display:none;width:0;height:0}.split-right[data-v-682c1f00]:not(:last-child){border-right:1px solid rgba(98,98,98,.2)}.disabled[data-v-682c1f00]{cursor:not-allowed;color:rgba(0,0,0,.25);pointer-events:none}#nprogress[data-v-682c1f00]{pointer-events:none}#nprogress .bar[data-v-682c1f00]{background:#13c2c2;position:fixed;z-index:1031;top:0;left:0;width:100%;height:2px}#nprogress .peg[data-v-682c1f00]{display:block;position:absolute;right:0;width:100px;height:100%;-webkit-box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;opacity:1;-webkit-transform:rotate(3deg) translateY(-4px);transform:rotate(3deg) translateY(-4px)}#nprogress .spinner[data-v-682c1f00]{display:block;position:fixed;z-index:1031;top:15px;right:15px}#nprogress .spinner-icon[data-v-682c1f00]{width:18px;height:18px;-webkit-box-sizing:border-box;box-sizing:border-box;border:2px solid transparent;border-top-color:#13c2c2;border-left-color:#13c2c2;border-radius:50%;-webkit-animation:nprogress-spinner-682c1f00 .4s linear infinite;animation:nprogress-spinner-682c1f00 .4s linear infinite}.nprogress-custom-parent[data-v-682c1f00]{overflow:hidden;position:relative}.nprogress-custom-parent #nprogress .bar[data-v-682c1f00],.nprogress-custom-parent #nprogress .spinner[data-v-682c1f00]{position:absolute}@-webkit-keyframes nprogress-spinner-682c1f00{0%{-webkit-transform:rotate(0deg)}to{-webkit-transform:rotate(1turn)}}@keyframes nprogress-spinner-682c1f00{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}}.ant-form-item[data-v-682c1f00]{margin-bottom:20px}.avatar-upload-wrapper[data-v-682c1f00]{height:200px;width:100%}.ant-upload-preview[data-v-682c1f00]{position:relative;margin:0 auto;width:100%;max-width:180px;border-radius:50%;-webkit-box-shadow:0 0 4px #ccc;box-shadow:0 0 4px #ccc}.ant-upload-preview .upload-icon[data-v-682c1f00]{position:absolute;top:0;right:10px;font-size:1.4rem;padding:.5rem;background:rgba(222,221,221,.7);border-radius:50%;border:1px solid rgba(0,0,0,.2)}.ant-upload-preview .mask[data-v-682c1f00]{opacity:0;position:absolute;background:rgba(0,0,0,.4);cursor:pointer;-webkit-transition:opacity .4s;transition:opacity .4s}.ant-upload-preview .mask[data-v-682c1f00]:hover{opacity:1}.ant-upload-preview .mask i[data-v-682c1f00]{font-size:2rem;position:absolute;top:50%;left:50%;margin-left:-1rem;margin-top:-1rem;color:#d6d6d6}.ant-upload-preview .mask[data-v-682c1f00],.ant-upload-preview img[data-v-682c1f00]{width:100%;max-width:180px;height:100%;border-radius:50%;overflow:hidden}.week-mode[data-v-837904f8]{overflow:hidden;-webkit-filter:invert(80%);filter:invert(80%)}.beauty-scroll[data-v-837904f8]{-ms-overflow-style:none;position:relative}.beauty-scroll[data-v-837904f8]::-webkit-scrollbar{width:3px;height:1px}.beauty-scroll[data-v-837904f8]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.beauty-scroll[data-v-837904f8]::-webkit-scrollbar-track{-webkit-box-shadow:inset 0 0 1px rgba(0,0,0,0);border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-837904f8],.ant-select-dropdown-menu[data-v-837904f8],.ant-select-tree[data-v-837904f8]{-ms-overflow-style:none}.ant-cascader-menu[data-v-837904f8]::-webkit-scrollbar,.ant-select-dropdown-menu[data-v-837904f8]::-webkit-scrollbar,.ant-select-tree[data-v-837904f8]::-webkit-scrollbar{width:3px;height:1px}.ant-cascader-menu[data-v-837904f8]::-webkit-scrollbar-thumb,.ant-select-dropdown-menu[data-v-837904f8]::-webkit-scrollbar-thumb,.ant-select-tree[data-v-837904f8]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.ant-cascader-menu[data-v-837904f8]::-webkit-scrollbar-track,.ant-select-dropdown-menu[data-v-837904f8]::-webkit-scrollbar-track,.ant-select-tree[data-v-837904f8]::-webkit-scrollbar-track{border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-837904f8]::-webkit-scrollbar-button,.ant-select-dropdown-menu[data-v-837904f8]::-webkit-scrollbar-button,.ant-select-tree[data-v-837904f8]::-webkit-scrollbar-button{display:none;width:0;height:0}.split-right[data-v-837904f8]:not(:last-child){border-right:1px solid rgba(98,98,98,.2)}.disabled[data-v-837904f8]{cursor:not-allowed;color:rgba(0,0,0,.25);pointer-events:none}#nprogress[data-v-837904f8]{pointer-events:none}#nprogress .bar[data-v-837904f8]{background:#13c2c2;position:fixed;z-index:1031;top:0;left:0;width:100%;height:2px}#nprogress .peg[data-v-837904f8]{display:block;position:absolute;right:0;width:100px;height:100%;-webkit-box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;opacity:1;-webkit-transform:rotate(3deg) translateY(-4px);transform:rotate(3deg) translateY(-4px)}#nprogress .spinner[data-v-837904f8]{display:block;position:fixed;z-index:1031;top:15px;right:15px}#nprogress .spinner-icon[data-v-837904f8]{width:18px;height:18px;-webkit-box-sizing:border-box;box-sizing:border-box;border:2px solid transparent;border-top-color:#13c2c2;border-left-color:#13c2c2;border-radius:50%;-webkit-animation:nprogress-spinner-837904f8 .4s linear infinite;animation:nprogress-spinner-837904f8 .4s linear infinite}.nprogress-custom-parent[data-v-837904f8]{overflow:hidden;position:relative}.nprogress-custom-parent #nprogress .bar[data-v-837904f8],.nprogress-custom-parent #nprogress .spinner[data-v-837904f8]{position:absolute}@-webkit-keyframes nprogress-spinner-837904f8{0%{-webkit-transform:rotate(0deg)}to{-webkit-transform:rotate(1turn)}}@keyframes nprogress-spinner-837904f8{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}}.device-security[data-v-837904f8]{max-width:100%}.device-binding-status[data-v-837904f8]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;gap:10px;margin:32px 0 12px;font-size:18px}.device-binding-hint[data-v-837904f8]{margin:12px 0 0;color:rgba(0,0,0,.65);line-height:1.6}.week-mode[data-v-fdb76a3c]{overflow:hidden;-webkit-filter:invert(80%);filter:invert(80%)}.beauty-scroll[data-v-fdb76a3c]{-ms-overflow-style:none;position:relative}.beauty-scroll[data-v-fdb76a3c]::-webkit-scrollbar{width:3px;height:1px}.beauty-scroll[data-v-fdb76a3c]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.beauty-scroll[data-v-fdb76a3c]::-webkit-scrollbar-track{-webkit-box-shadow:inset 0 0 1px rgba(0,0,0,0);border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-fdb76a3c],.ant-select-dropdown-menu[data-v-fdb76a3c],.ant-select-tree[data-v-fdb76a3c]{-ms-overflow-style:none}.ant-cascader-menu[data-v-fdb76a3c]::-webkit-scrollbar,.ant-select-dropdown-menu[data-v-fdb76a3c]::-webkit-scrollbar,.ant-select-tree[data-v-fdb76a3c]::-webkit-scrollbar{width:3px;height:1px}.ant-cascader-menu[data-v-fdb76a3c]::-webkit-scrollbar-thumb,.ant-select-dropdown-menu[data-v-fdb76a3c]::-webkit-scrollbar-thumb,.ant-select-tree[data-v-fdb76a3c]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.ant-cascader-menu[data-v-fdb76a3c]::-webkit-scrollbar-track,.ant-select-dropdown-menu[data-v-fdb76a3c]::-webkit-scrollbar-track,.ant-select-tree[data-v-fdb76a3c]::-webkit-scrollbar-track{border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-fdb76a3c]::-webkit-scrollbar-button,.ant-select-dropdown-menu[data-v-fdb76a3c]::-webkit-scrollbar-button,.ant-select-tree[data-v-fdb76a3c]::-webkit-scrollbar-button{display:none;width:0;height:0}.split-right[data-v-fdb76a3c]:not(:last-child){border-right:1px solid rgba(98,98,98,.2)}.disabled[data-v-fdb76a3c]{cursor:not-allowed;color:rgba(0,0,0,.25);pointer-events:none}#nprogress[data-v-fdb76a3c]{pointer-events:none}#nprogress .bar[data-v-fdb76a3c]{background:#13c2c2;position:fixed;z-index:1031;top:0;left:0;width:100%;height:2px}#nprogress .peg[data-v-fdb76a3c]{display:block;position:absolute;right:0;width:100px;height:100%;-webkit-box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;opacity:1;-webkit-transform:rotate(3deg) translateY(-4px);transform:rotate(3deg) translateY(-4px)}#nprogress .spinner[data-v-fdb76a3c]{display:block;position:fixed;z-index:1031;top:15px;right:15px}#nprogress .spinner-icon[data-v-fdb76a3c]{width:18px;height:18px;-webkit-box-sizing:border-box;box-sizing:border-box;border:2px solid transparent;border-top-color:#13c2c2;border-left-color:#13c2c2;border-radius:50%;-webkit-animation:nprogress-spinner-fdb76a3c .4s linear infinite;animation:nprogress-spinner-fdb76a3c .4s linear infinite}.nprogress-custom-parent[data-v-fdb76a3c]{overflow:hidden;position:relative}.nprogress-custom-parent #nprogress .bar[data-v-fdb76a3c],.nprogress-custom-parent #nprogress .spinner[data-v-fdb76a3c]{position:absolute}@-webkit-keyframes nprogress-spinner-fdb76a3c{0%{-webkit-transform:rotate(0deg)}to{-webkit-transform:rotate(1turn)}}@keyframes nprogress-spinner-fdb76a3c{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}}.account-settings-info-main[data-v-fdb76a3c]{display:-webkit-box;display:-ms-flexbox;display:flex;width:100%;height:100%;overflow:hidden}.account-settings-info-main.mobile[data-v-fdb76a3c]{-webkit-box-orient:vertical;-webkit-box-direction:normal;-ms-flex-direction:column;flex-direction:column;padding:0 16px}.account-settings-info-left[data-v-fdb76a3c]{-webkit-box-flex:0;-ms-flex:0 0 220px;flex:0 0 220px;padding:0 16px;border-right:1px solid #f0f2f5;-webkit-box-sizing:border-box;box-sizing:border-box}.account-settings-info-left.mobile[data-v-fdb76a3c]{-webkit-box-flex:0;-ms-flex:none;flex:none;border-right:none;border-bottom:1px solid #f0f2f5;padding:0 0 16px;margin-bottom:16px;width:100%!important}.account-settings-info-right[data-v-fdb76a3c]{-webkit-box-flex:1;-ms-flex:1;flex:1;padding:0 24px;overflow-y:auto;-webkit-box-sizing:border-box;box-sizing:border-box;height:100%}.account-settings-info-right.mobile[data-v-fdb76a3c]{padding:0;height:calc(100% - 60px)}.footer[data-v-fdb76a3c]{padding:20px 20px 15px;text-align:center;background-color:#f9fafb;border-top:1px solid #f0f2f5}.footer .links[data-v-fdb76a3c]{margin-bottom:12px}.footer .links a[data-v-fdb76a3c]{color:#4e5969;font-size:14px;margin:0 15px;text-decoration:none;-webkit-transition:all .2s ease;transition:all .2s ease}.footer .links a[data-v-fdb76a3c]:hover{color:#2c83d8}.footer .links a .anticon[data-v-fdb76a3c]{margin-right:5px;vertical-align:middle;font-size:15px}.footer .copyright[data-v-fdb76a3c]{color:#86909c;font-size:13px;line-height:1.5;margin:5px 0}.footer .copyright a[data-v-fdb76a3c]{color:#6b7785;text-decoration:none;-webkit-transition:color .2s ease;transition:color .2s ease}.footer .copyright a[data-v-fdb76a3c]:hover{color:#2c83d8}.footer .copyright .anticon[data-v-fdb76a3c]{margin:0 4px;vertical-align:middle;color:#86909c}.footer .copyright[data-v-fdb76a3c]:last-child{margin-top:8px;font-size:12px;color:#aeb4bb}
</style>

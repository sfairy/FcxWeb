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

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import extendsHelper from "@babel/runtime/helpers/esm/extends";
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
const computedValue: any = cookie;
const computedValueSecondary: any = md5;
var componentsRecord: Record<string, any> = {
    components: {
      VueCropper: vueCropperModule.VueCropper
    },
    i18n: i18nModule,
    data: function(this: any) {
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
      edit: function(this: any, itemValue?: any) {
        this.visible = true;
        this.id = itemValue;
      },
      close: function(this: any) {
        this.id = null;
        this.visible = false;
      },
      cancelHandel: function(this: any) {
        this.close();
      },
      changeScale: function(this: any, currentValue?: any) {
        currentValue = currentValue || 1;
        this.$refs.cropper.changeScale(currentValue);
      },
      rotateLeft: function(this: any) {
        this.$refs.cropper.rotateLeft();
      },
      rotateRight: function(this: any) {
        this.$refs.cropper.rotateRight();
      },
      beforeUpload: function(this: any, recordItem?: any) {
        var componentInstance = this;
        this.fileName = recordItem.name;
        var fileReaderInstance = new FileReader();
        return fileReaderInstance.readAsDataURL(recordItem), fileReaderInstance.onload = function(this: any) {
          componentInstance.options.img = fileReaderInstance.result;
        }, false;
      },
      finish: function(this: any, entryValue?: any) {
        var componentInstanceSecondary = this,
          componentInstanceTertiary = this,
          formData = new FormData();
        "blob" === entryValue ? this.$refs.cropper.getCropBlob(function(this: any, optionValue?: any) {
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
          }).then(function(this: any, response?: any) {
            var dataValue = response.data;
            dataValue.code === 2002 ? (componentInstanceTertiary.$message.success(componentInstanceTertiary.$t("account.settings.basic.UploadAvatarSuccess")), componentInstanceTertiary.$emit("UploadAvatarFinish", dataValue.path), componentInstanceSecondary.visible = false) : componentInstanceTertiary.$message.error(componentInstanceTertiary.$t("account.settings.basic.UploadAvatarFailed"));
          });
        }) : this.$refs.cropper.getCropData(function(this: any, inputValue?: any) {
          componentInstanceSecondary.model = true;
          componentInstanceSecondary.modelSrc = inputValue;
        });
      },
      realTime: function(this: any, resultValue?: any) {
        this.previews = resultValue;
      }
    }
  },
  componentOptions = componentNormalizer.normalizeComponent(componentsRecord, function(this: any) {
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
        click: function(this: any, selectedValue?: any) {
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
        click: function(this: any, cellValue?: any) {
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
        click: function(this: any, rowValue?: any) {
          return componentInstanceQuaternary.finish("blob");
        }
      }
    }, [componentInstanceQuaternary._v(componentInstanceQuaternary._s(componentInstanceQuaternary.$t("account.settings.basic.AvatarSave")))])], 1)], 1)], 1);
  }, [], false, null, "49f2e7fe", null).exports,
  componentOptionsSecondary: Record<string, any> = {
    name: "BasicSetting",
    i18n: i18nModule,
    components: {
      AvatarModal: componentOptions
    },
    data: function(this: any) {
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
      isAdmin: function(this: any) {
        return this.user && ("Admin" === this.user.Role || "Admin" === this.user.role);
      }
    }),
    created: function(this: any) {
      this.GetUserInfo();
    },
    methods: extendsHelper(extendsHelper({}, vuexHelpers.mapActions("account", ["setUser"])), {}, {
      GetUserInfo: function(this: any) {
        var componentInstanceQuinary = this;
        this.messageShowLoad = true;
        userAuthApi.getUserInfo().then(function(this: any, responseSecondary?: any) {
          if (responseSecondary.data.code == 200) {
            var infoValue = responseSecondary.data.info;
            componentInstanceQuinary.option.img = infoValue.avatar;
            var jobRecord: Record<string, any> = {
              job: infoValue.job,
              name: infoValue.name,
              phone: infoValue.phone,
              profile: infoValue.profile,
              email: infoValue.email
            };
            componentInstanceQuinary.isAdmin && (jobRecord.UserName = infoValue.Username);
            componentInstanceQuinary.EditForm.setFieldsValue(jobRecord);
          }
        }).finally(function(this: any) {
          componentInstanceQuinary.messageShowLoad = false;
        });
      },
      SetUserInfo: function(this: any) {
        var componentInstanceSenary = this,
          componentInstanceSeptenary = this;
        this.EditForm.validateFields(function(this: any, fieldValueSecondary?: any) {
          if (!fieldValueSecondary) {
            var usernameRecord: Record<string, any> = {
              Username: componentInstanceSenary.isAdmin ? componentInstanceSenary.EditForm.getFieldValue("UserName") : void 0,
              job: componentInstanceSenary.EditForm.getFieldValue("job"),
              name: componentInstanceSenary.EditForm.getFieldValue("name"),
              phone: componentInstanceSenary.EditForm.getFieldValue("phone"),
              profile: componentInstanceSenary.EditForm.getFieldValue("profile"),
              email: componentInstanceSenary.EditForm.getFieldValue("email")
            };
            componentInstanceSeptenary.messageShowLoad = true;
            userAuthApi.setUserInfo(usernameRecord).then(function(this: any, responseTertiary?: any) {
              responseTertiary.data.code == 200 ? (responseTertiary.data.token && responseTertiary.data.expireAt && request.setAuthToken({
                token: responseTertiary.data.token,
                expireAt: responseTertiary.data.expireAt
              }), responseTertiary.data.user && componentInstanceSeptenary.setUser(Object.assign({}, componentInstanceSeptenary.user, responseTertiary.data.user)), componentInstanceSeptenary.$message.success(componentInstanceSeptenary.$t("account.settings.basic.UserUpdateSuccess"))) : componentInstanceSeptenary.$message.error(responseTertiary.data.code == 1001 ? componentInstanceSeptenary.$t("account.settings.UserAdd.AddUserExist") : componentInstanceSeptenary.$t("account.settings.basic.UserUpdateFailed"));
            }).catch(function(this: any, fieldValueTertiary?: any) {
              componentInstanceSeptenary.messageShowLoad = false;
              componentInstanceSeptenary.$message.error(componentInstanceSeptenary.$t("account.settings.basic.UserUpdateFailed"));
            }).finally(function(this: any) {
              componentInstanceSeptenary.messageShowLoad = false;
            });
          }
        });
      },
      setAvatar: function(this: any, fieldValueQuinary?: any) {
        this.option.img = fieldValueQuinary;
        this.user.avatar = this.option.img;
        this.setUser(this.user);
      }
    })
  },
  componentOptionsTertiary: Record<string, any> = {
    name: "SecuritySetting",
    i18n: i18nModule,
    data: function(this: any) {
      return {
        isMobile: false,
        messageShowLoad: false,
        EditForm: this.$form.createForm(this)
      };
    },
    methods: {
      SetUserPassword: function(this: any) {
        var componentInstanceOctonary = this,
          componentInstanceNonary = this;
        this.EditForm.validateFields(function(this: any, fieldValueSenary?: any) {
          if (!fieldValueSenary) {
            var oldPasswordRecord: Record<string, any> = {
              oldPassword: computedValueSecondary.a(componentInstanceOctonary.EditForm.getFieldValue("OldPassword")),
              newPassword: computedValueSecondary.a(componentInstanceOctonary.EditForm.getFieldValue("ConfirmPassword"))
            };
            componentInstanceNonary.messageShowLoad = true;
            userAuthApi.setUserPassword(oldPasswordRecord).then(function(this: any, responseQuaternary?: any) {
              responseQuaternary.data.code == 200 ? componentInstanceNonary.$message.success(componentInstanceNonary.$t("account.settings.security.PasswordUpdateSuccess")) : componentInstanceNonary.$message.error(componentInstanceNonary.$t("account.settings.security.PasswordUpdateFailed"));
            }).catch(function(this: any, fieldValueSeptenary?: any) {
              componentInstanceNonary.messageShowLoad = false;
              componentInstanceNonary.$message.error(componentInstanceNonary.$t("account.settings.security.PasswordUpdateFailed"));
            }).finally(function(this: any) {
              componentInstanceNonary.messageShowLoad = false;
            });
          }
        });
      },
      handleConfirmBlur: function(this: any, event?: any) {
        var fieldValue = event.target.value;
        this.confirmDirty = this.confirmDirty || !!fieldValue;
      },
      compareToFirstPassword: function(this: any, fieldValueNonary?: any, fieldValueDenary?: any, fieldValueAuxiliary?: any) {
        var editFormValue = this.EditForm;
        fieldValueDenary && fieldValueDenary !== editFormValue.getFieldValue("NewPassword") ? fieldValueAuxiliary(this.$t("account.settings.security.PasswordNotSame")) : fieldValueAuxiliary();
      },
      validateToNextPassword: function(this: any, fieldValueAlternate?: any, fieldValueBackup?: any, fieldValueCached?: any) {
        var editFormValueSecondary = this.EditForm;
        fieldValueBackup && this.confirmDirty && editFormValueSecondary.validateFields(["ConfirmPassword"], {
          force: true
        });
        fieldValueCached();
      },
      validatePasswordComplexityRule: function(this: any, fieldValueCandidate?: any, fieldValueCaptured?: any, fieldValueCombined?: any) {
        fieldValueCaptured && !passwordPolicy.isValidStrongPassword(fieldValueCaptured) ? fieldValueCombined(this.$t("account.settings.security.password-complexity")) : fieldValueCombined();
      }
    }
  };
export default defineLooseComponent({
  data: function(this: any) {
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
      render: function(this: any, createElement?: any) {
        return createElement("div", {
          class: "device-security"
        });
      }
    }
  },
  computed: extendsHelper(extendsHelper({}, vuexHelpers.mapGetters("account", ["user"])), {}, {
    isAdmin: function(this: any) {
      return this.user && ("Admin" === this.user.Role || "Admin" === this.user.role);
    }
  }),
  mounted: function(this: any) {
    this.updateMenu();
  },
  methods: {
    onOpenChange: function(this: any, fieldValueCompact?: any) {
      this.openKeys = fieldValueCompact;
    },
    updateMenu: function(this: any) {
      var derivedList = this.$route.matched.concat();
      this.selectedKeys = [derivedList.pop().path];
    }
  },
  watch: {
    $route: function(this: any, fieldValueComputed?: any) {
      this.updateMenu();
    }
  }
});
</script>
<style src="@/styles/views/system/Account.css"></style>

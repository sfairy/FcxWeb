(window.webpackJsonp = window.webpackJsonp || []).push([["chunk-4f23a5e4"], {
  a106: function (arg_1, arg_2, arg_3) {
    'use strict';

    arg_3("e631");
  },
  d0e7: function (arg_7, arg_8, arg_9) {
    'use strict';

    arg_9.r(arg_8);
    var v_10 = arg_9("5530"),
      v_11 = (arg_9("b0c0"), arg_9("1d40")),
      v_12 = arg_9("2f62"),
      v_13 = arg_9("7424"),
      v_14 = (arg_9("3dd1"), arg_9("2345"), {
        name: "SystemParams",
        i18n: arg_9("89fe"),
        data: function () {
          return {
            currentVersionDes: "",
            RemoteVersionDes: "",
            remoteVersion: "",
            localUpgradeUrl: v_13.AUTHUPLOAD,
            remoteDate: "",
            remoteVersionLog: "",
            remoteIsBete: !1,
            messageShowLoad: !1
          };
        },
        components: {},
        created: function () {},
        computed: Object(v_10.a)(Object(v_10.a)({}, Object(v_12.e)("setting", ["isMobile", "theme", "layout", "footerLinks", "systemName", "copyright", "fixedHeader", "fixedSideBar", "fixedTabs", "versionDate", "versionBete", "systemVersion"])), {}, {
          systemLogo: function () {
            return this.$store.state.setting.SystemLogo;
          },
          IsLicense: function () {
            return this.$store.state.setting.IsOEM;
          }
        }),
        methods: {
          beforeUpload: function () {
            this.$message.loading({
              content: this.$t("dataModel.opcuaModel.ImportNodeIDLoading"),
              duration: 0
            });
          },
          BeginUpgrade: function () {
            var v_27 = this;
            this.$confirm({
              title: this.$t("SystemUpgrade.UpgradeConfirm"),
              content: this.$t("SystemUpgrade.UpgradeContent"),
              okText: this.$t("SystemUpgrade.ConfirmUpgrade"),
              cancelText: this.$t("SystemUpgrade.ConfirmCancel"),
              onOk: function () {
                v_27.$message.loading(v_27.$t("SystemUpgrade.BeginUpgradeLoading"), 0), Object(v_11.a)().then(function (arg_29) {
                  v_27.$message.destroy(), 0 == arg_29.data.code ? (v_27.remoteVersion = arg_29.data.Result.currentVersion, v_27.remoteIsBete = arg_29.data.Result.IsBete, v_27.remoteDate = arg_29.data.Result.versionData, v_27.remoteVersionLog = arg_29.data.Result.currentVersionDescribeCH, v_27.RemoteVersionDes = v_27.$t("SystemUpgrade.RemoteVersion") + ":" + v_27.remoteVersion + "  (" + (v_27.remoteIsBete ? v_27.$t("SystemUpgrade.BeteVersion") : v_27.$t("SystemUpgrade.RCVersion")) + ")    " + v_27.$t("SystemUpgrade.VersionDate") + ":" + v_27.remoteDate + "    (x64)") : 4006 == arg_29.data.code ? v_27.$message.error(v_27.$t("SystemUpgrade.OnlineCheckNoAuth")) : v_27.$message.error(v_27.$t("SystemUpgrade.OnlineCheckError")), setTimeout(function () {
                    v_27.$message.destroy();
                  }, 5000), v_27.messageShowLoad = !1;
                }).catch(function (arg_31) {
                  v_27.messageShowLoad = !1, v_27.$message.success(v_27.$t("SystemUpgrade.BeginUpgradeLoading")), setTimeout(function () {
                    location.reload();
                  }, 10000);
                });
              }
            });
          },
          OnlineUpgrade: function () {
            var v_33 = this,
              v_34 = {
                DebugEnable: this.DebugEnable
              };
            this.messageShowLoad = !0, Object(v_11.I)(v_34).then(function (arg_37) {
              0 == arg_37.data.code ? (v_33.remoteVersion = arg_37.data.Result.currentVersion, v_33.remoteIsBete = arg_37.data.Result.IsBete, v_33.remoteDate = arg_37.data.Result.versionData, v_33.remoteVersionLog = arg_37.data.Result.currentVersionDescribeCH) : v_33.$message.error(v_33.$t("SystemUpgrade.OnlineCheckError")), v_33.messageShowLoad = !1;
            }).catch(function (arg_39) {
              v_33.messageShowLoad = !1, v_33.$message.error(v_33.$t("loginPage.serverError"), 3);
            });
          },
          localUpgradeCharge: function (arg_41) {
            this.dataSource = [];
            if (this.messageShowLoad = !0, "done" === arg_41.file.status) {
              var v_42 = arg_41.file.response;
              this.$message.destroy(), 0 == v_42.Code ? (this.$message.success("".concat(arg_41.file.name, " ") + this.$t("SystemUpgrade.AuthUploadLoading")), this.$store.state.setting.IsOEM = v_42.Oem, window.location.reload()) : -2 == v_42.Code ? this.$message.error("".concat(arg_41.file.name, " ") + this.$t("SystemUpgrade.UpgradeFileError")) : this.$message.error("".concat(arg_41.file.name, " ") + this.$t("SystemUpgrade.UpgradeFileSaveError"));
            } else {
              if ("uploading" === arg_41.file.status) ;else "error" === arg_41.file.status && (this.$message.loading(this.$t("SystemUpgrade.BeginUpgradeLoading"), 0), setTimeout(function () {
                location.reload();
              }, 10000));
            }
            this.messageShowLoad = !1;
          }
        }
      }),
      v_15 = (arg_9("a106"), arg_9("2877")),
      v_16 = Object(v_15.a)(v_14, function () {
        var v_45 = this,
          v_46 = v_45._self._c;
        return v_46("a-card", {
          attrs: {
            title: v_45.$t("SystemUpgrade.about"),
            headStyle: {
              "font-size": "20px",
              "font-weight": 600
            }
          }
        }, [v_46("a-list", {
          attrs: {
            "item-layout": "horizontal"
          }
        }, [v_46("a-list-item", [v_46("a-list-item-meta", {
          attrs: {
            description: v_45.currentVersionDes
          }
        }, [v_46("a", {
          attrs: {
            slot: "title"
          },
          slot: "title"
        }, [v_45._v(v_45._s(v_45.systemName))]), v_46("a-avatar", {
          attrs: {
            slot: "avatar",
            src: v_45.systemLogo
          },
          slot: "avatar"
        })], 1)], 1)], 1), v_46("a-spin", {
          attrs: {
            spinning: v_45.messageShowLoad
          }
        }, [v_46("a-card", [v_46("p", {
          staticStyle: {
            "margin-top": "20px"
          }
        }, [v_46("a-upload", {
          attrs: {
            name: "file",
            multiple: !1,
            action: v_45.localUpgradeUrl,
            showUploadList: !1,
            beforeUpload: v_45.beforeUpload
          },
          on: {
            change: v_45.localUpgradeCharge
          }
        }, [v_46("a-button", {
          attrs: {
            type: "default"
          }
        }, [v_46("a-icon", {
          attrs: {
            type: "upload"
          }
        }), v_45._v(" " + v_45._s(v_45.$t("SystemUpgrade.AuthUpload")) + " ")], 1)], 1)], 1)])], 1)], 1);
      }, [], !1, null, "caf25476", null);
    arg_8.default = v_16.exports;
  },
  e631: function (arg_49, arg_50, arg_51) {}
}]);
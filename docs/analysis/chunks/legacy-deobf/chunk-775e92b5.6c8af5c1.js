(window.webpackJsonp = window.webpackJsonp || []).push([["chunk-775e92b5"], {
  4524: function (arg_1, arg_2, arg_3) {
    'use strict';

    arg_3("cb41");
  },
  b197: function (arg_7, arg_8, arg_9) {
    'use strict';

    arg_9.r(arg_8);
    var v_10 = arg_9("5530"),
      v_11 = (arg_9("b0c0"), arg_9("1d40")),
      v_12 = arg_9("2f62"),
      v_13 = arg_9("7424"),
      v_14 = arg_9("3dd1"),
      v_15 = arg_9.n(v_14),
      v_16 = (arg_9("2345"), {
        name: "SystemParams",
        i18n: arg_9("89fe"),
        data: function () {
          return {
            currentVersionDes: "",
            RemoteVersionDes: "",
            remoteVersion: "",
            localUpgradeUrl: v_13.LOCALUPGRADE,
            remoteDate: "",
            remoteVersionLog: "",
            remoteIsBete: !1,
            messageShowLoad: !1,
            licenseRemainDays: 0,
            licenseRemainHours: 0,
            licenseRemainMinutes: 0,
            licenseStatus: "",
            IsAuthLimit: !1,
            IsAuthTimeLimit: !1
          };
        },
        components: {},
        created: function () {
          this.currentVersionDes = this.$t("SystemUpgrade.Version") + ":" + this.systemVersion + "  (" + (this.versionBete ? this.$t("SystemUpgrade.BeteVersion") : this.$t("SystemUpgrade.RCVersion")) + ")    " + this.$t("SystemUpgrade.VersionDate") + ":" + this.versionDate + "    (x64)", this.OnlineUpgrade(), this.GetSystemParams();
        },
        computed: Object(v_10.a)(Object(v_10.a)({}, Object(v_12.e)("setting", ["isMobile", "theme", "layout", "footerLinks", "systemName", "copyright", "fixedHeader", "fixedSideBar", "fixedTabs", "versionDate", "versionBete", "systemVersion"])), {}, {
          systemLogo: function () {
            return this.$store.state.setting.SystemLogo;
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
            var v_31 = this;
            this.$confirm({
              title: this.$t("SystemUpgrade.UpgradeConfirm"),
              content: this.$t("SystemUpgrade.UpgradeContent"),
              okText: this.$t("SystemUpgrade.ConfirmUpgrade"),
              cancelText: this.$t("SystemUpgrade.ConfirmCancel"),
              onOk: function () {
                v_31.$message.loading(v_31.$t("SystemUpgrade.BeginUpgradeLoading"), 0), Object(v_11.a)().then(function (arg_33) {
                  v_31.$message.destroy(), 0 == arg_33.data.code ? (v_31.remoteVersion = arg_33.data.Result.currentVersion, v_31.remoteIsBete = arg_33.data.Result.IsBete, v_31.remoteDate = arg_33.data.Result.versionData, v_31.remoteVersionLog = arg_33.data.Result.currentVersionDescribeCH, v_31.RemoteVersionDes = v_31.$t("SystemUpgrade.RemoteVersion") + ":" + v_31.remoteVersion + "  (" + (v_31.remoteIsBete ? v_31.$t("SystemUpgrade.BeteVersion") : v_31.$t("SystemUpgrade.RCVersion")) + ")    " + v_31.$t("SystemUpgrade.VersionDate") + ":" + v_31.remoteDate + "    (x64)") : 4006 == arg_33.data.code ? v_31.$message.error(v_31.$t("SystemUpgrade.OnlineCheckNoAuth")) : v_31.$message.error(v_31.$t("SystemUpgrade.OnlineCheckError")), setTimeout(function () {
                    v_31.$message.destroy();
                  }, 5000), v_31.messageShowLoad = !1;
                }).catch(function (arg_35) {
                  v_31.messageShowLoad = !1, v_31.$message.success(v_31.$t("SystemUpgrade.BeginUpgradeLoading")), setTimeout(function () {
                    location.reload();
                  }, 10000);
                });
              }
            });
          },
          OnlineUpgrade: function () {
            var v_37 = this,
              v_38 = {
                DebugEnable: this.DebugEnable
              };
            this.messageShowLoad = !0, Object(v_11.I)(v_38).then(function (arg_41) {
              0 == arg_41.data.code ? (v_37.remoteVersion = arg_41.data.Result.currentVersion, v_37.remoteIsBete = arg_41.data.Result.IsBete, v_37.remoteDate = arg_41.data.Result.versionData, v_37.remoteVersionLog = arg_41.data.Result.currentVersionDescribeCH, v_37.RemoteVersionDes = v_37.$t("SystemUpgrade.RemoteVersion") + ":" + v_37.remoteVersion + " (" + (v_37.remoteIsBete ? v_37.$t("SystemUpgrade.BeteVersion") : v_37.$t("SystemUpgrade.RCVersion")) + ") " + v_37.$t("SystemUpgrade.VersionDate") + ":" + v_37.remoteDate + " (x64)", v_37.remoteVersion != v_37.systemVersion && v_15.a.fire({
                title: v_37.$t("SystemUpgrade.HaveNewVersion"),
                text: v_37.RemoteVersionDes,
                html: "<div style=\"white-space: pre-wrap;text-align:left\" >" + v_37.RemoteVersionDes + "\n\n" + v_37.$t("SystemUpgrade.UpgradeLogger") + "\n" + v_37.remoteVersionLog + "</div>",
                icon: "success",
                showCancelButton: !0,
                cancelButtonText: v_37.$t("SystemUpgrade.ConfirmCancel"),
                confirmButtonText: v_37.$t("SystemUpgrade.BeginUpgrade"),
                preConfirm: function () {
                  v_37.BeginUpgrade();
                }
              })) : v_37.$message.error(v_37.$t("SystemUpgrade.OnlineCheckError")), v_37.messageShowLoad = !1;
            }).catch(function (arg_43) {
              v_37.messageShowLoad = !1, v_37.$message.error(v_37.$t("loginPage.serverError"), 3);
            });
          },
          localUpgradeCharge: function (arg_45) {
            if (this.dataSource = [], this.messageShowLoad = !0, "done" === arg_45.file.status) {
              var v_46 = arg_45.file.response;
              this.$message.destroy(), 0 == v_46.Code ? (this.$message.success("".concat(arg_45.file.name, " ") + this.$t("SystemUpgrade.BeginUpgradeLoading")), this.OnlineUpgrade()) : -2 == v_46.Code ? this.$message.error("".concat(arg_45.file.name, " ") + this.$t("SystemUpgrade.UpgradeFileError")) : this.$message.error("".concat(arg_45.file.name, " ") + this.$t("SystemUpgrade.UpgradeFileSaveError"));
            } else {
              if ("uploading" === arg_45.file.status) ;else "error" === arg_45.file.status && (this.$message.loading(this.$t("SystemUpgrade.BeginUpgradeLoading"), 0), setTimeout(function () {
                location.reload();
              }, 10000));
            }
            this.messageShowLoad = !1;
          },
          GetSystemParams: function () {
            var v_49 = this;
            Object(v_11.D)().then(function (arg_51) {
              v_49.licenseRemainDays = arg_51.data.list.AuthRemainingTimeDays, v_49.licenseRemainHours = arg_51.data.list.AuthRemainingTimeHours, v_49.licenseRemainMinutes = arg_51.data.list.AuthRemainingTimeMinutes, v_49.IsAuthLimit = arg_51.data.list.IsAuthLimit, v_49.IsAuthTimeLimit = arg_51.data.list.IsAuthTimeLimit;
            }).catch(function (arg_53) {});
          }
        }
      }),
      v_17 = (arg_9("4524"), arg_9("2877")),
      v_18 = Object(v_17.a)(v_16, function () {
        var v_55 = this,
          v_56 = v_55._self._c;
        return v_56("a-card", {
          attrs: {
            title: v_55.$t("SystemUpgrade.about"),
            headStyle: {
              "font-size": "20px",
              "font-weight": 600
            }
          }
        }, [v_56("a-list", {
          attrs: {
            "item-layout": "horizontal"
          }
        }, [v_56("a-list-item", [v_56("a-list-item-meta", {
          attrs: {
            description: v_55.currentVersionDes
          }
        }, [v_56("a", {
          attrs: {
            slot: "title"
          },
          slot: "title"
        }, [v_55._v(v_55._s(v_55.systemName))]), v_56("a-avatar", {
          attrs: {
            slot: "avatar",
            src: v_55.systemLogo
          },
          slot: "avatar"
        })], 1)], 1)], 1), v_55.IsAuthTimeLimit ? v_56("div", {
          staticStyle: {
            margin: "16px 0",
            padding: "20px",
            background: "#fff5f5",
            "border-radius": "8px",
            border: "1px solid #ffccc7"
          }
        }, [v_56("div", {
          staticStyle: {
            display: "flex",
            "align-items": "center"
          }
        }, [v_56("a-icon", {
          staticStyle: {
            color: "#ff4d4f",
            "font-size": "20px",
            "margin-right": "10px"
          },
          attrs: {
            type: "exclamation-circle"
          }
        }), v_56("div", [v_56("h4", {
          staticStyle: {
            margin: "0 0 8px 0",
            "font-size": "15px",
            "font-weight": "600",
            color: "#2d3748"
          }
        }, [v_55._v(" " + v_55._s(v_55.$t("SystemUpgrade.AuthExpiredTitle")) + " ")]), v_56("p", {
          staticStyle: {
            margin: "0",
            "font-size": "14px",
            color: "#e53e3e"
          }
        }, [v_55._v(" " + v_55._s(v_55.$t("SystemUpgrade.AuthExpiredDesc")) + " ")])])], 1)]) : v_55._e(), v_55.IsAuthLimit && !v_55.IsAuthTimeLimit ? v_56("div", {
          staticStyle: {
            margin: "16px 0",
            padding: "20px",
            background: "#f0f7ff",
            "border-radius": "8px",
            border: "1px solid #dee2e6"
          }
        }, [v_56("div", {
          staticStyle: {
            display: "flex",
            "align-items": "center",
            "margin-bottom": "16px"
          }
        }, [v_56("a-icon", {
          staticStyle: {
            color: "#40a9ff",
            "font-size": "20px",
            "margin-right": "10px"
          },
          attrs: {
            type: "clock-circle"
          }
        }), v_56("h4", {
          staticStyle: {
            margin: "0",
            "font-size": "15px",
            "font-weight": "600",
            color: "#2d3748"
          }
        }, [v_55._v(" " + v_55._s(v_55.$t("SystemUpgrade.RemainingLicenseTime")) + " ")])], 1), v_56("div", {
          staticStyle: {
            display: "flex",
            gap: "30px",
            "align-items": "center"
          }
        }, [v_56("div", {
          staticStyle: {
            "text-align": "center"
          }
        }, [v_56("p", {
          staticStyle: {
            margin: "0",
            "font-size": "32px",
            "font-weight": "700",
            color: "#1890ff"
          }
        }, [v_55._v(" " + v_55._s(v_55.licenseRemainDays) + " ")]), v_56("p", {
          staticStyle: {
            margin: "0",
            "font-size": "14px",
            color: "#718096"
          }
        }, [v_55._v(" " + v_55._s(v_55.$t("SystemUpgrade.Days")) + " ")])]), v_56("span", {
          staticStyle: {
            "font-size": "24px",
            color: "#cbd5e0"
          }
        }, [v_55._v(":")]), v_56("div", {
          staticStyle: {
            "text-align": "center"
          }
        }, [v_56("p", {
          staticStyle: {
            margin: "0",
            "font-size": "32px",
            "font-weight": "700",
            color: "#1890ff"
          }
        }, [v_55._v(" " + v_55._s(v_55.licenseRemainHours) + " ")]), v_56("p", {
          staticStyle: {
            margin: "0",
            "font-size": "14px",
            color: "#718096"
          }
        }, [v_55._v(" " + v_55._s(v_55.$t("SystemUpgrade.Hours")) + " ")])]), v_56("span", {
          staticStyle: {
            "font-size": "24px",
            color: "#cbd5e0"
          }
        }, [v_55._v(":")]), v_56("div", {
          staticStyle: {
            "text-align": "center"
          }
        }, [v_56("p", {
          staticStyle: {
            margin: "0",
            "font-size": "32px",
            "font-weight": "700",
            color: "#1890ff"
          }
        }, [v_55._v(" " + v_55._s(v_55.licenseRemainMinutes) + " ")]), v_56("p", {
          staticStyle: {
            margin: "0",
            "font-size": "14px",
            color: "#718096"
          }
        }, [v_55._v(" " + v_55._s(v_55.$t("SystemUpgrade.Minutes")) + " ")])])])]) : v_55._e(), v_56("a-spin", {
          attrs: {
            spinning: v_55.messageShowLoad
          }
        }, [v_56("a-card", [v_55.remoteVersion == v_55.systemVersion ? v_56("p", {
          staticStyle: {
            "font-size": "14px",
            "line-height": "20px",
            "font-weight": "600"
          }
        }, [v_55._v(v_55._s(v_55.$t("SystemUpgrade.LastVersion")))]) : v_56("p", [v_56("a-button", {
          attrs: {
            type: "dashed"
          },
          on: {
            click: v_55.BeginUpgrade
          }
        }, [v_55._v(" " + v_55._s(v_55.RemoteVersionDes))])], 1), v_55.remoteVersion != v_55.systemVersion ? v_56("div", {
          staticStyle: {
            "white-space": "pre-wrap"
          }
        }, [v_55._v(" " + v_55._s(v_55.remoteVersionLog) + " ")]) : v_55._e(), v_56("p", {
          staticStyle: {
            "margin-top": "20px"
          }
        }, [v_56("a-button", {
          staticStyle: {
            "margin-right": "10px"
          },
          attrs: {
            type: "primary",
            icon: "check"
          },
          on: {
            click: v_55.OnlineUpgrade
          }
        }, [v_55._v(" " + v_55._s(v_55.$t("SystemUpgrade.OnlineCheck")) + " ")]), v_56("a-upload", {
          attrs: {
            name: "file",
            multiple: !1,
            action: v_55.localUpgradeUrl,
            showUploadList: !1,
            beforeUpload: v_55.beforeUpload
          },
          on: {
            change: v_55.localUpgradeCharge
          }
        }, [v_56("a-button", {
          attrs: {
            type: "default"
          }
        }, [v_56("a-icon", {
          attrs: {
            type: "upload"
          }
        }), v_55._v(" " + v_55._s(v_55.$t("SystemUpgrade.localUpgrade")) + " ")], 1)], 1)], 1)])], 1)], 1);
      }, [], !1, null, "7beda9a1", null);
    arg_8.default = v_18.exports;
  },
  cb41: function (arg_59, arg_60, arg_61) {}
}]);
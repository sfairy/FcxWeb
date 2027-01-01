(window.webpackJsonp = window.webpackJsonp || []).push([["chunk-cc2f2818"], {
  "0ce3": function (arg_1, arg_2, arg_3) {
    'use strict';

    arg_3.r(arg_2), arg_3("99af"), arg_3("4de4"), arg_3("7db0"), arg_3("d81d"), arg_3("14d9"), arg_3("fb6a"), arg_3("b0c0"), arg_3("d3b7"), arg_3("0643"), arg_3("2382"), arg_3("fffc"), arg_3("4e3e"), arg_3("a573"), arg_3("159b");
    var v_4 = arg_3("1d40"),
      v_5 = arg_3("a06e"),
      v_6 = arg_3("b775"),
      v_7 = arg_3("a78e"),
      v_8 = arg_3.n(v_7),
      v_9 = arg_3("89a5"),
      v_10 = {
        CN: {
          title: "项目菜单配置",
          desc: "列表为系统全量菜单，默认全部勾选。取消勾选要排除的菜单并保存后，勾选项立即纳入全局菜单池；普通角色授权时只能从全局菜单池中选择，管理员不受此限制。所有项目保存的配置合并构成全局菜单池。仅超级管理员可配置。",
          limitedTip: "当前项目配置已纳入全局菜单池",
          limitedDesc: "普通角色授权时只能从全局菜单池中选择，用户登录可见菜单也受全局菜单池限制；管理员不受此限制。取消勾选并保存即可排除菜单，清空配置后该项目不再向菜单池贡献菜单。",
          currentProject: "当前项目",
          currentProjectFallback: "当前项目",
          noProject: "未获取到当前项目，请在页面顶部选择项目后重试",
          refresh: "刷新",
          clear: "清空配置",
          clearConfirm: "确定清空当前项目的菜单配置吗？清空后该项目将不再向全局菜单池贡献菜单。",
          loading: "加载中...",
          selectAll: "全选",
          unselectAll: "全不选",
          selectedCount: "已选菜单数",
          noCatalog: "未获取到系统菜单目录",
          save: "保存配置",
          unsaved: "有未保存的修改",
          loadFail: "加载配置失败",
          saveOk: "保存成功",
          saveFail: "保存失败",
          clearOk: "已清空配置"
        },
        US: {
          title: "Project Menu Configuration",
          desc: "The full system menu is listed and all items are checked by default. Uncheck menus to exclude them; once saved, the checked items immediately contribute to the global menu pool. Non-admin roles can only be granted menus from the pool; administrators are not restricted. All projects combine into the global pool. Admin only.",
          limitedTip: "This project is contributing to the global menu pool",
          limitedDesc: "Non-admin roles can only be granted menus from the global pool, and user-visible menus are limited by it; administrators are not restricted. Uncheck and save to exclude menus; clearing the config stops this project from contributing.",
          currentProject: "Current project",
          currentProjectFallback: "Current project",
          noProject: "No active project detected. Please select a project from the header.",
          refresh: "Refresh",
          clear: "Clear config",
          clearConfirm: "Clear menu config for the current project? This project will no longer contribute to the global menu pool.",
          loading: "Loading...",
          selectAll: "Select all",
          unselectAll: "Clear all",
          selectedCount: "Selected menus",
          noCatalog: "No menu catalog available",
          save: "Save config",
          unsaved: "Unsaved changes",
          loadFail: "Failed to load config",
          saveOk: "Saved",
          saveFail: "Failed to save",
          clearOk: "Config cleared"
        }
      },
      v_11 = {
        name: "MenuManager",
        data: function () {
          return {
            ui: v_10.CN,
            projectUuid: "",
            projectName: "",
            loading: !1,
            saving: !1,
            configured: !1,
            treeData: [],
            checkedKeys: [],
            halfKeys: [],
            catalogNodes: 0,
            dirty: !1
          };
        },
        computed: {
          totalNodes: function () {
            return this.catalogNodes;
          }
        },
        created: function () {
          var v_27 = (this.$store.state.setting.lang || "CN").toUpperCase();
          this.ui = 0 === v_27.indexOf("US") || 0 === v_27.indexOf("EN") ? v_10.US : v_10.CN, this.initCurrentProject();
        },
        methods: {
          initCurrentProject: function () {
            var v_29 = this,
              v_30 = Object(v_6.d)(v_6.a.AUTH1) || "",
              v_31 = v_8.a.get("ProjectName") || "";
            v_29.projectUuid = v_30, v_29.projectName = v_31, Object(v_5.f)().then(function (arg_35) {
              var v_36 = (arg_35.data && arg_35.data.list ? arg_35.data.list : []).map(function (arg_41) {
                var v_42 = arg_41.ProjectInfo || {};
                return {
                  uuid: v_42.uuid || arg_41.uuid || "",
                  name: v_42.name || arg_41.name || ""
                };
              }).filter(function (arg_45) {
                return !!arg_45.uuid;
              });
              v_29.projectUuid || 1 !== v_36.length || (v_29.projectUuid = v_36[0].uuid, v_29.projectName = v_36[0].name);
              var v_37 = v_36.find(function (arg_47) {
                return arg_47.uuid === v_29.projectUuid;
              });
              v_37 && v_37.name && (v_29.projectName = v_37.name), v_29.projectUuid && v_29.loadConfig(v_29.projectUuid);
            }).catch(function () {
              v_29.projectUuid && v_29.loadConfig(v_29.projectUuid);
            }).finally(function () {
              v_30 && Object(v_6.h)({
                token: v_30
              }, v_6.a.AUTH1);
            });
          },
          reload: function () {
            this.initCurrentProject();
          },
          loadConfig: function (arg_49) {
            var v_50 = this;
            v_50.loading = !0, Object(v_4.bb)({
              ProjectUuid: arg_49
            }).then(function (arg_53) {
              var v_54 = arg_53.data || {};
              if (0 == v_54.code || 200 == v_54.code) {
                v_50.configured = !!v_54.configured;
                var v_55 = Array.isArray(v_54.catalog) ? v_54.catalog : [],
                  v_56 = v_50.buildTree(v_55, "");
                v_50.treeData = v_56.nodes, v_50.catalogNodes = v_56.count, v_50.configured && Array.isArray(v_54.menus) ? v_50.checkedKeys = v_54.menus.slice() : v_50.checkedKeys = v_50.collectLeaves(v_56.nodes, []), v_50.halfKeys = [], v_50.dirty = !1;
              } else v_50.$message.error(v_50.ui.loadFail);
            }).catch(function () {
              v_50.$message.error(v_50.ui.loadFail);
            }).finally(function () {
              v_50.loading = !1;
            });
          },
          buildTree: function (arg_61, arg_62) {
            var v_63 = this,
              v_64 = 0,
              v_65 = function (arg_75, arg_76) {
                return (arg_75 || []).map(function (arg_79) {
                  var v_80 = arg_79.router || "",
                    v_81 = "root" === v_80 ? "" : arg_76 ? arg_76 + "/" + v_80 : "/" + v_80,
                    v_82 = v_65(arg_79.children, v_81);
                  return v_64 += v_81 ? 1 : 0, {
                    key: v_81,
                    title: v_81 ? v_63.menuLabel(v_81, v_80) : v_80,
                    children: v_82.length ? v_82 : void 0
                  };
                });
              },
              v_66 = v_65(arg_61, arg_62),
              v_67 = v_66;
            return 1 === v_66.length && "" === v_66[0].key && (v_67 = v_66[0].children || []), {
              nodes: v_67,
              count: v_64
            };
          },
          menuLabel: function (arg_87, arg_88) {
            var v_89 = Object(v_9.b)(arg_87),
              v_90 = "";
            try {
              v_90 = this.$t(v_89);
            } catch (v_95) {
              v_90 = "";
            }
            return v_90 && v_90 !== v_89 ? v_90 : arg_88;
          },
          onCheck: function (arg_97, arg_98) {
            this.checkedKeys = arg_97 || [], this.halfKeys = arg_98 && arg_98.halfCheckedKeys ? arg_98.halfCheckedKeys : [], this.dirty = !0;
          },
          collectLeaves: function (arg_101, arg_102) {
            var v_103 = this;
            return (arg_101 || []).forEach(function (arg_107) {
              arg_107.children && arg_107.children.length ? v_103.collectLeaves(arg_107.children, arg_102) : arg_107.key && arg_102.push(arg_107.key);
            }), arg_102;
          },
          selectAll: function () {
            this.checkedKeys = this.collectLeaves(this.treeData, []), this.halfKeys = [], this.dirty = !0;
          },
          unselectAll: function () {
            this.checkedKeys = [], this.halfKeys = [], this.dirty = !0;
          },
          clearAll: function () {
            var v_109 = this;
            v_109.projectUuid && (v_109.saving = !0, Object(v_4.db)({
              ProjectUuid: v_109.projectUuid,
              Menus: []
            }).then(function (arg_111) {
              !arg_111.data || 0 != arg_111.data.code && 200 != arg_111.data.code ? v_109.$message.error(v_109.ui.saveFail) : (v_109.$message.success(v_109.ui.clearOk), v_109.loadConfig(v_109.projectUuid));
            }).catch(function () {
              v_109.$message.error(v_109.ui.saveFail);
            }).finally(function () {
              v_109.saving = !1;
            }));
          },
          save: function () {
            var v_113 = this;
            if (v_113.projectUuid) {
              v_113.saving = !0;
              var v_114 = v_113.checkedKeys.concat(v_113.halfKeys).filter(function (arg_117, arg_118, arg_119) {
                return !!arg_117 && arg_119.indexOf(arg_117) === arg_118;
              });
              Object(v_4.db)({
                ProjectUuid: v_113.projectUuid,
                Menus: v_114
              }).then(function (arg_123) {
                !arg_123.data || 0 != arg_123.data.code && 200 != arg_123.data.code ? v_113.$message.error(v_113.ui.saveFail) : (v_113.$message.success(v_113.ui.saveOk), v_113.dirty = !1, v_113.configured = !0);
              }).catch(function () {
                v_113.$message.error(v_113.ui.saveFail);
              }).finally(function () {
                v_113.saving = !1;
              });
            }
          }
        }
      },
      v_12 = (arg_3("ba7c"), arg_3("2877")),
      v_13 = Object(v_12.a)(v_11, function () {
        var v_125 = this,
          v_126 = v_125._self._c;
        return v_126("a-card", [v_126("div", {
          staticClass: "mm-head"
        }, [v_126("div", {
          staticClass: "mm-title"
        }, [v_125._v(v_125._s(v_125.ui.title))]), v_126("div", {
          staticClass: "mm-desc"
        }, [v_125._v(v_125._s(v_125.ui.desc))])]), v_125.configured ? v_126("a-alert", {
          staticClass: "mm-alert",
          attrs: {
            type: "warning",
            "show-icon": "",
            message: v_125.ui.limitedTip,
            description: v_125.ui.limitedDesc
          }
        }) : v_125._e(), v_126("a-space", {
          staticClass: "mm-toolbar"
        }, [v_126("span", {
          staticClass: "mm-current-project"
        }, [v_126("a-icon", {
          attrs: {
            type: "database"
          }
        }), v_126("b", [v_125._v(v_125._s(v_125.projectName || v_125.ui.currentProjectFallback))])], 1), v_126("a-button", {
          attrs: {
            type: "default",
            icon: "sync",
            loading: v_125.loading
          },
          on: {
            click: v_125.reload
          }
        }, [v_125._v(v_125._s(v_125.ui.refresh))]), v_126("a-popconfirm", {
          attrs: {
            title: v_125.ui.clearConfirm
          },
          on: {
            confirm: v_125.clearAll
          }
        }, [v_126("a-button", {
          attrs: {
            type: "danger",
            icon: "delete",
            disabled: !v_125.projectUuid
          }
        }, [v_125._v(v_125._s(v_125.ui.clear))])], 1)], 1), v_126("a-spin", {
          attrs: {
            spinning: v_125.loading,
            tip: v_125.ui.loading
          }
        }, [v_125.projectUuid ? v_126("div", {
          staticClass: "mm-body"
        }, [v_126("div", {
          staticClass: "mm-tree-toolbar"
        }, [v_126("a-button", {
          attrs: {
            type: "link",
            size: "small"
          },
          on: {
            click: v_125.selectAll
          }
        }, [v_125._v(v_125._s(v_125.ui.selectAll))]), v_126("a-divider", {
          attrs: {
            type: "vertical"
          }
        }), v_126("a-button", {
          attrs: {
            type: "link",
            size: "small"
          },
          on: {
            click: v_125.unselectAll
          }
        }, [v_125._v(v_125._s(v_125.ui.unselectAll))]), v_126("span", {
          staticClass: "mm-count"
        }, [v_125._v(v_125._s(v_125.ui.selectedCount) + ": "), v_126("b", [v_125._v(v_125._s(v_125.checkedKeys.length))]), v_125._v(" / " + v_125._s(v_125.totalNodes))])], 1), v_126("div", {
          staticClass: "mm-tree-wrap"
        }, [v_125.treeData.length ? v_126("a-tree", {
          attrs: {
            checkable: "",
            defaultExpandAll: !0,
            "tree-data": v_125.treeData,
            checkedKeys: v_125.checkedKeys
          },
          on: {
            check: v_125.onCheck
          }
        }) : v_126("a-empty", {
          attrs: {
            description: v_125.ui.noCatalog
          }
        })], 1), v_126("div", {
          staticClass: "mm-footer"
        }, [v_126("a-button", {
          attrs: {
            type: "primary",
            icon: "save",
            loading: v_125.saving,
            disabled: !v_125.projectUuid
          },
          on: {
            click: v_125.save
          }
        }, [v_125._v(" " + v_125._s(v_125.ui.save) + " ")]), v_125.dirty ? v_126("span", {
          staticClass: "mm-dirty"
        }, [v_125._v(v_125._s(v_125.ui.unsaved))]) : v_125._e()], 1)]) : v_126("div", {
          staticClass: "mm-empty"
        }, [v_126("a-empty", {
          attrs: {
            description: v_125.ui.noProject
          }
        })], 1)])], 1);
      }, [], !1, null, "17a9edc1", null);
    arg_2.default = v_13.exports;
  },
  a316: function (arg_129, arg_130, arg_131) {},
  ba7c: function (arg_135, arg_136, arg_137) {
    'use strict';

    arg_137("a316");
  }
}]);
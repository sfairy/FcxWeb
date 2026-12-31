(window.webpackJsonp = window.webpackJsonp || []).push([["chunk-0c748950"], {
  c160: function (arg_1, arg_2, arg_3) {
    'use strict';

    arg_3.r(arg_2), arg_3("b0c0");
    var v_4 = arg_3("c7eb"),
      v_5 = arg_3("1da1"),
      v_6 = (arg_3("d9e2"), arg_3("4de4"), arg_3("d81d"), arg_3("fb6a"), arg_3("a9e3"), arg_3("d3b7"), arg_3("0643"), arg_3("2382"), arg_3("a573"), arg_3("9a9a"), arg_3("1432")),
      v_7 = {
        enabled: !0,
        apiKey: "",
        baseUrl: "",
        model: "",
        mcpEnabled: !1,
        mcpUrl: "",
        mcpApiKey: "",
        mcpToolName: "",
        mcpToolArgs: "{}",
        timeoutSeconds: 120,
        helpPromptBudget: 0
      },
      v_8 = {
        name: "AIConfig",
        data: function () {
          return {
            loading: !1,
            saving: !1,
            errorMsg: "",
            apiKeyConfigured: !1,
            modelLoading: !1,
            modelError: "",
            modelOptions: [],
            form: Object.assign({}, v_7)
          };
        },
        watch: {
          "form.baseUrl": "resetModelOptions",
          "form.apiKey": "resetModelOptions"
        },
        mounted: function () {
          this.load();
        },
        methods: {
          load: function () {
            var v_21 = this;
            return Object(v_5.a)(Object(v_4.a)().mark(function v_23() {
              var v_24, v_25, v_26;
              return Object(v_4.a)().wrap(function (arg_31) {
                for (;;) switch (arg_31.prev = arg_31.next) {
                  case 0:
                    return v_21.loading = !0, v_21.errorMsg = "", arg_31.prev = 2, arg_31.next = 5, Object(v_6.h)({});
                  case 5:
                    if (v_24 = arg_31.sent, !(v_25 = v_24 && v_24.data ? v_24.data : v_24).code || 0 === v_25.code) {
                      arg_31.next = 10;
                      break;
                    }
                    return v_21.errorMsg = v_25.msg || "读取配置失败", arg_31.abrupt("return");
                  case 10:
                    v_26 = v_25.result || {}, v_21.form.enabled = !1 !== v_26.enabled, v_21.form.apiKey = v_26.apiKey || "", v_21.form.baseUrl = v_26.baseUrl || "", v_21.form.model = v_26.model || "", v_21.form.mcpEnabled = !0 === v_26.mcpEnabled, v_21.form.mcpUrl = v_26.mcpUrl || "", v_21.form.mcpApiKey = v_26.mcpApiKey || "", v_21.form.mcpToolName = v_26.mcpToolName || "", v_21.form.mcpToolArgs = v_26.mcpToolArgs || "{}", v_21.form.timeoutSeconds = v_26.timeoutSeconds || 120, v_21.form.helpPromptBudget = v_26.helpPromptBudget || 0, v_21.apiKeyConfigured = !0 === v_26.apiKeyConfigured, v_21.modelOptions = v_21.builtinModelOptions(v_26.model), arg_31.next = 29;
                    break;
                  case 26:
                    arg_31.prev = 26, arg_31.t0 = arg_31.catch(2), v_21.errorMsg = "读取配置失败：" + (arg_31.t0 && arg_31.t0.message ? arg_31.t0.message : arg_31.t0);
                  case 29:
                    return arg_31.prev = 29, v_21.loading = !1, arg_31.finish(29);
                  case 32:
                  case "end":
                    return arg_31.stop();
                }
              }, v_23, null, [[2, 26, 29, 32]]);
            }))();
          },
          save: function () {
            var v_33 = this;
            return Object(v_5.a)(Object(v_4.a)().mark(function v_35() {
              var v_36, v_37, v_38, v_39;
              return Object(v_4.a)().wrap(function (arg_45) {
                for (;;) switch (arg_45.prev = arg_45.next) {
                  case 0:
                    if (v_33.form.model) {
                      arg_45.next = 3;
                      break;
                    }
                    return v_33.errorMsg = "请先获取模型列表并选择模型", arg_45.abrupt("return");
                  case 3:
                    if (0 === (v_36 = Number(v_33.form.helpPromptBudget) || 0) || !(v_36 < 2000 || v_36 > 200000)) {
                      arg_45.next = 7;
                      break;
                    }
                    return v_33.errorMsg = "帮助提示词预算应为 0（不限制）或 2000 ~ 200000 之间", arg_45.abrupt("return");
                  case 7:
                    return v_33.saving = !0, v_33.errorMsg = "", arg_45.prev = 9, arg_45.next = 12, Object(v_6.j)({
                      enabled: v_33.form.enabled,
                      apiKey: v_33.form.apiKey,
                      baseUrl: v_33.form.baseUrl,
                      model: v_33.form.model,
                      mcpEnabled: v_33.form.mcpEnabled,
                      mcpUrl: v_33.form.mcpUrl,
                      mcpApiKey: v_33.form.mcpApiKey,
                      mcpToolName: v_33.form.mcpToolName,
                      mcpToolArgs: v_33.form.mcpToolArgs,
                      timeoutSeconds: v_33.form.timeoutSeconds,
                      helpPromptBudget: v_36
                    });
                  case 12:
                    if (v_37 = arg_45.sent, !(v_38 = v_37 && v_37.data ? v_37.data : v_37).code || 0 === v_38.code) {
                      arg_45.next = 18;
                      break;
                    }
                    v_33.errorMsg = v_38.msg || "保存失败", arg_45.next = 23;
                    break;
                  case 18:
                    return v_33.$message.success("AI 配置已保存"), v_39 = v_33.modelOptions.slice(), arg_45.next = 22, v_33.load();
                  case 22:
                    v_33.modelOptions = v_39;
                  case 23:
                    arg_45.next = 28;
                    break;
                  case 25:
                    arg_45.prev = 25, arg_45.t0 = arg_45.catch(9), v_33.errorMsg = "保存失败：" + (arg_45.t0 && arg_45.t0.message ? arg_45.t0.message : arg_45.t0);
                  case 28:
                    return arg_45.prev = 28, v_33.saving = !1, arg_45.finish(28);
                  case 31:
                  case "end":
                    return arg_45.stop();
                }
              }, v_35, null, [[9, 25, 28, 31]]);
            }))();
          },
          fetchModels: function () {
            var v_47 = this;
            return Object(v_5.a)(Object(v_4.a)().mark(function v_49() {
              var v_50, v_51, v_52, v_53, v_54, v_55;
              return Object(v_4.a)().wrap(function (arg_63) {
                for (;;) switch (arg_63.prev = arg_63.next) {
                  case 0:
                    return v_47.modelLoading = !0, v_47.modelError = "", v_50 = v_47.form.baseUrl, v_51 = v_47.form.apiKey, arg_63.prev = 4, arg_63.next = 7, Object(v_6.b)({
                      baseUrl: v_50,
                      apiKey: v_51,
                      timeoutSeconds: v_47.form.timeoutSeconds
                    });
                  case 7:
                    if (v_52 = arg_63.sent, v_50 === v_47.form.baseUrl && v_51 === v_47.form.apiKey) {
                      arg_63.next = 10;
                      break;
                    }
                    throw new Error("接口地址或 API Key 已变化，请重新获取模型列表");
                  case 10:
                    if (!(v_53 = v_52 && v_52.data ? v_52.data : v_52).code || 0 === v_53.code) {
                      arg_63.next = 13;
                      break;
                    }
                    throw new Error(v_53.msg || "获取模型列表失败");
                  case 13:
                    if ((v_54 = Array.isArray(v_53.result) ? v_53.result : []).length) {
                      arg_63.next = 16;
                      break;
                    }
                    throw new Error("服务商没有返回可用模型");
                  case 16:
                    v_55 = v_54.filter(function (arg_65) {
                      return arg_65 && arg_65.id;
                    }).map(function (arg_67) {
                      var v_68 = arg_67.name || arg_67.id;
                      return {
                        id: arg_67.id,
                        name: v_68,
                        label: v_68 === arg_67.id ? arg_67.id : v_68 + " (" + arg_67.id + ")"
                      };
                    }), v_47.form.model && !v_55.some(function (arg_71) {
                      return arg_71.id === v_47.form.model;
                    }) && (v_47.form.model = "", v_47.modelError = "当前配置的模型不在服务商清单中，请重新选择"), v_47.modelOptions = v_55, v_47.$message.success("已获取 " + v_55.length + " 个模型"), arg_63.next = 25;
                    break;
                  case 22:
                    arg_63.prev = 22, arg_63.t0 = arg_63.catch(4), v_47.modelError = arg_63.t0 && arg_63.t0.message ? arg_63.t0.message : String(arg_63.t0);
                  case 25:
                    return arg_63.prev = 25, v_47.modelLoading = !1, arg_63.finish(25);
                  case 28:
                  case "end":
                    return arg_63.stop();
                }
              }, v_49, null, [[4, 22, 25, 28]]);
            }))();
          },
          resetModelOptions: function () {
            this.saving || (this.modelOptions = this.builtinModelOptions(this.form.model), this.modelError = "");
          },
          builtinModelOptions: function (arg_73) {
            var v_74 = [];
            return arg_73 && !v_74.some(function (arg_77) {
              return arg_77.id === arg_73;
            }) && v_74.unshift({
              id: arg_73,
              name: arg_73,
              label: arg_73 + "（当前配置）"
            }), v_74;
          }
        }
      },
      v_9 = (arg_3("ebcd"), arg_3("2877")),
      v_10 = Object(v_9.a)(v_8, function () {
        var v_79 = this,
          v_80 = v_79._self._c;
        return v_80("div", {
          staticClass: "ai-config-page"
        }, [v_80("a-card", {
          attrs: {
            title: "AI 服务配置"
          }
        }, [v_80("a-alert", {
          staticClass: "page-alert",
          attrs: {
            type: "info",
            "show-icon": "",
            message: "配置大模型服务后，「智创中心」才能生成 2D/3D 画面与脚本。API Key 保存后不会明文回显，只显示后 4 位。"
          }
        }), v_80("a-spin", {
          attrs: {
            spinning: v_79.loading
          }
        }, [v_80("a-form", {
          staticClass: "ai-config-form",
          attrs: {
            "label-col": {
              span: 5
            },
            "wrapper-col": {
              span: 19
            }
          }
        }, [v_80("a-divider", {
          staticClass: "section-divider",
          attrs: {
            orientation: "left"
          }
        }, [v_79._v("基础配置")]), v_80("a-row", {
          staticClass: "basic-config-row",
          attrs: {
            gutter: 16
          }
        }, [v_80("a-col", {
          attrs: {
            xs: 24,
            sm: 24,
            md: 12,
            lg: 8,
            xl: 7
          }
        }, [v_80("a-form-item", {
          attrs: {
            label: "启用 AI 服务",
            "label-col": {
              span: 9
            },
            "wrapper-col": {
              span: 15
            }
          }
        }, [v_80("a-switch", {
          attrs: {
            "checked-children": "开",
            "un-checked-children": "关"
          },
          model: {
            value: v_79.form.enabled,
            callback: function (arg_83) {
              v_79.$set(v_79.form, "enabled", arg_83);
            },
            expression: "form.enabled"
          }
        })], 1)], 1), v_80("a-col", {
          attrs: {
            xs: 24,
            sm: 24,
            md: 12,
            lg: 8,
            xl: 8
          }
        }, [v_80("a-form-item", {
          attrs: {
            label: "超时（秒）",
            "label-col": {
              span: 9
            },
            "wrapper-col": {
              span: 15
            }
          }
        }, [v_80("a-input-number", {
          staticClass: "timeout-input",
          attrs: {
            min: 10,
            max: 600
          },
          model: {
            value: v_79.form.timeoutSeconds,
            callback: function (arg_85) {
              v_79.$set(v_79.form, "timeoutSeconds", arg_85);
            },
            expression: "form.timeoutSeconds"
          }
        })], 1)], 1), v_80("a-col", {
          attrs: {
            xs: 24,
            sm: 24,
            md: 24,
            lg: 8,
            xl: 9
          }
        }, [v_80("a-form-item", {
          attrs: {
            label: "提示词预算",
            "label-col": {
              span: 8
            },
            "wrapper-col": {
              span: 16
            }
          }
        }, [v_80("a-input-number", {
          staticClass: "timeout-input",
          attrs: {
            min: 0,
            max: 200000,
            step: 1000
          },
          model: {
            value: v_79.form.helpPromptBudget,
            callback: function (arg_87) {
              v_79.$set(v_79.form, "helpPromptBudget", arg_87);
            },
            expression: "form.helpPromptBudget"
          }
        })], 1)], 1)], 1), v_80("div", {
          staticClass: "field-hints"
        }, [v_80("span", [v_79._v("超时 10 ~ 600 秒，超出范围保持原值。")]), v_80("span", [v_79._v("提示词预算：0 = 不限制；8K 模型 4000 ~ 5000，16K 模型 8000 ~ 10000。")]), v_80("span", [v_79._v("预算保存后立即生效；修改提示词文件需重启服务。")])]), v_80("div", {
          staticClass: "ai-budget-note"
        }, [v_79._v(" 配置预算后，帮助提示词按预算分片注入：数据查询与操作指令协议、回答规范、平台概述始终保留，功能章节按提问命中；历史对话、本次提问与数据回注额度按比例同步缩放。填 0 或留空表示使用全量提示词。 ")]), v_80("a-form-item", {
          attrs: {
            label: "接口地址 BaseURL"
          }
        }, [v_80("a-input", {
          attrs: {
            placeholder: "https://ark.cn-beijing.volces.com/api/v3/responses"
          },
          model: {
            value: v_79.form.baseUrl,
            callback: function (arg_89) {
              v_79.$set(v_79.form, "baseUrl", arg_89);
            },
            expression: "form.baseUrl"
          }
        })], 1), v_80("a-form-item", {
          attrs: {
            label: "API Key"
          }
        }, [v_80("a-input", {
          attrs: {
            type: "password",
            placeholder: "填写后保存；留空或保持掩码表示不修改"
          },
          model: {
            value: v_79.form.apiKey,
            callback: function (arg_91) {
              v_79.$set(v_79.form, "apiKey", arg_91);
            },
            expression: "form.apiKey"
          }
        }), v_79.apiKeyConfigured ? v_80("div", {
          staticClass: "hint"
        }, [v_79._v("已配置，当前显示为掩码：" + v_79._s(v_79.form.apiKey))]) : v_80("div", {
          staticClass: "hint warn"
        }, [v_79._v("尚未配置 API Key")])], 1), v_80("a-form-item", {
          attrs: {
            label: "模型 Model"
          }
        }, [v_80("div", {
          staticClass: "model-selector"
        }, [v_80("a-select", {
          attrs: {
            "show-search": "",
            "option-filter-prop": "children",
            placeholder: v_79.modelOptions.length ? "请选择模型" : "请先获取模型列表",
            "not-found-content": v_79.modelLoading ? "正在获取模型列表…" : "没有匹配的模型"
          },
          model: {
            value: v_79.form.model,
            callback: function (arg_93) {
              v_79.$set(v_79.form, "model", arg_93);
            },
            expression: "form.model"
          }
        }, v_79._l(v_79.modelOptions, function (arg_95) {
          return v_80("a-select-option", {
            key: arg_95.id,
            attrs: {
              value: arg_95.id
            }
          }, [v_79._v(" " + v_79._s(arg_95.label || arg_95.name || arg_95.id) + " ")]);
        }), 1), v_80("a-button", {
          attrs: {
            loading: v_79.modelLoading,
            disabled: !v_79.form.baseUrl || !v_79.form.apiKey
          },
          on: {
            click: v_79.fetchModels
          }
        }, [v_79._v(" 获取模型列表 ")])], 1), v_80("div", {
          staticClass: "hint"
        }, [v_79._v("默认提供智谱免费模型；也可通过服务商 API 获取完整模型列表，地址或 API Key 修改后请重新获取。")]), v_79.modelError ? v_80("a-alert", {
          staticStyle: {
            "margin-top": "6px"
          },
          attrs: {
            type: "error",
            message: v_79.modelError,
            "show-icon": ""
          }
        }) : v_79._e()], 1), v_80("a-divider", {
          staticClass: "section-divider",
          attrs: {
            orientation: "left"
          }
        }, [v_79._v("MCP 上下文（可选）")]), v_80("a-form-item", {
          attrs: {
            label: "启用 MCP"
          }
        }, [v_80("a-switch", {
          attrs: {
            "checked-children": "开",
            "un-checked-children": "关"
          },
          model: {
            value: v_79.form.mcpEnabled,
            callback: function (arg_97) {
              v_79.$set(v_79.form, "mcpEnabled", arg_97);
            },
            expression: "form.mcpEnabled"
          }
        })], 1), v_80("a-form-item", {
          attrs: {
            label: "MCP 工具名"
          }
        }, [v_80("a-input", {
          model: {
            value: v_79.form.mcpToolName,
            callback: function (arg_99) {
              v_79.$set(v_79.form, "mcpToolName", arg_99);
            },
            expression: "form.mcpToolName"
          }
        })], 1), v_80("a-form-item", {
          attrs: {
            label: "MCP 地址"
          }
        }, [v_80("a-input", {
          attrs: {
            placeholder: "https://your-mcp-server"
          },
          model: {
            value: v_79.form.mcpUrl,
            callback: function (arg_101) {
              v_79.$set(v_79.form, "mcpUrl", arg_101);
            },
            expression: "form.mcpUrl"
          }
        })], 1), v_80("a-form-item", {
          attrs: {
            label: "MCP API Key"
          }
        }, [v_80("a-input", {
          attrs: {
            type: "password",
            placeholder: "留空或保持掩码表示不修改"
          },
          model: {
            value: v_79.form.mcpApiKey,
            callback: function (arg_103) {
              v_79.$set(v_79.form, "mcpApiKey", arg_103);
            },
            expression: "form.mcpApiKey"
          }
        })], 1), v_80("a-form-item", {
          attrs: {
            label: "MCP 工具参数"
          }
        }, [v_80("a-textarea", {
          attrs: {
            rows: 3,
            placeholder: "必须是合法 JSON，例如 {\"key\":\"value\"}"
          },
          model: {
            value: v_79.form.mcpToolArgs,
            callback: function (arg_105) {
              v_79.$set(v_79.form, "mcpToolArgs", arg_105);
            },
            expression: "form.mcpToolArgs"
          }
        })], 1), v_80("a-form-item", {
          staticClass: "actions",
          attrs: {
            "wrapper-col": {
              span: 19,
              offset: 5
            }
          }
        }, [v_80("a-button", {
          attrs: {
            type: "primary",
            loading: v_79.saving
          },
          on: {
            click: v_79.save
          }
        }, [v_79._v("保存配置")]), v_80("a-button", {
          staticStyle: {
            "margin-left": "8px"
          },
          on: {
            click: v_79.load
          }
        }, [v_79._v("重新加载")])], 1)], 1)], 1), v_79.errorMsg ? v_80("a-alert", {
          staticStyle: {
            "margin-top": "12px"
          },
          attrs: {
            type: "error",
            message: v_79.errorMsg,
            "show-icon": ""
          }
        }) : v_79._e()], 1)], 1);
      }, [], !1, null, "be04cdec", null);
    arg_2.default = v_10.exports;
  },
  df8c: function (arg_107, arg_108, arg_109) {},
  ebcd: function (arg_113, arg_114, arg_115) {
    'use strict';

    arg_115("df8c");
  }
}]);
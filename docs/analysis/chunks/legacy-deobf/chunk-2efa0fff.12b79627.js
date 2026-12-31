(window.webpackJsonp = window.webpackJsonp || []).push([["chunk-2efa0fff"], {
  "501b": function (arg_1, arg_2, arg_3) {},
  "5b3a": function (arg_7, arg_8, arg_9) {
    'use strict';

    arg_9("6003");
  },
  6003: function (arg_13, arg_14, arg_15) {},
  "639e": function (arg_19, arg_20, arg_21) {
    'use strict';

    arg_21.r(arg_20), arg_21("99af"), arg_21("b0c0");
    var v_22 = arg_21("b85c"),
      v_23 = arg_21("5530"),
      v_24 = arg_21("c7eb"),
      v_25 = arg_21("1da1"),
      v_26 = arg_21("2909"),
      v_27 = arg_21("53ca"),
      v_28 = (arg_21("a4d3"), arg_21("e01a"), arg_21("cb29"), arg_21("4de4"), arg_21("7db0"), arg_21("c740"), arg_21("caad"), arg_21("a15b"), arg_21("d81d"), arg_21("14d9"), arg_21("fb6a"), arg_21("4e82"), arg_21("a434"), arg_21("e9c4"), arg_21("a9e3"), arg_21("f00c"), arg_21("8ba4"), arg_21("9129"), arg_21("c35a"), arg_21("25eb"), arg_21("b64b"), arg_21("d3b7"), arg_21("4d63"), arg_21("c607"), arg_21("ac1f"), arg_21("2c3e"), arg_21("00b4"), arg_21("25f0"), arg_21("6062"), arg_21("1e70"), arg_21("79a4"), arg_21("c1a1"), arg_21("8b00"), arg_21("a4e7"), arg_21("1e5a"), arg_21("72c3"), arg_21("8a79"), arg_21("2532"), arg_21("3ca3"), arg_21("466d"), arg_21("4d90"), arg_21("5319"), arg_21("2ca0"), arg_21("498a"), arg_21("0643"), arg_21("76d6"), arg_21("2382"), arg_21("fffc"), arg_21("4e3e"), arg_21("a573"), arg_21("9a9a"), arg_21("159b"), arg_21("ddb0"), arg_21("5728")),
      v_29 = arg_21("a069"),
      v_30 = arg_21("600d"),
      v_31 = arg_21("3d15"),
      v_32 = arg_21("b369"),
      v_33 = arg_21("d27a"),
      v_34 = arg_21("ade3"),
      v_35 = arg_21("3835"),
      v_36 = (arg_21("4fad"), {
        name: "FlowFieldEditor",
        props: {
          field: {
            type: Object,
            required: !0
          },
          value: {
            default: void 0
          },
          labeler: {
            type: Function,
            default: null
          },
          optionLabeler: {
            type: Function,
            default: null
          },
          ruleChainOptions: {
            type: Array,
            default: function () {
              return [];
            }
          },
          nodeOptions: {
            type: Array,
            default: function () {
              return [];
            }
          },
          toolOptions: {
            type: Array,
            default: function () {
              return [];
            }
          }
        },
        computed: {
          component: function () {
            return this.field.component || {};
          },
          editorType: function () {
            var v_63 = this.component.type;
            return "textarea" === this.field.widget ? "textarea" : "code" === this.field.widget || "codeEditor" === this.field.widget || "json" === this.field.widget ? "code" : "number" === this.field.widget ? "number" : "tools" === v_63 || "subAgents" === v_63 ? "tools" : "Boolean" === v_63 || "boolean" === v_63 ? "bool" : "input-number" === v_63 ? "number" : ["codeEditor", "json-editor", "jsonEditor", "sql", "SQL", "expr", "expression", "tools", "subAgents"].includes(v_63) ? "code" : "textarea" === v_63 ? "textarea" : "slider" === v_63 ? "slider" : "select" === v_63 ? "select" : "ruleChainSelector" === v_63 ? "ruleChainSelector" : "table" === v_63 || "switchNode" === v_63 ? "table" : "map" === v_63 ? "map" : "array" === v_63 ? "array" : "struct" === v_63 || "object" === v_63 ? "struct" : /^(bool|boolean)$/i.test(this.field.type || "") ? "bool" : /^(u?int|float|number)/i.test(this.field.type || "") ? "number" : /^(struct|object)$/i.test(this.field.type || "") && this.nestedFields.length ? "struct" : /^array$/i.test(this.field.type || "") ? this.tableFields.length ? "table" : "array" : /^map$/i.test(this.field.type || "") ? "map" : /^json$/i.test(this.field.type || "") ? "json" : "input";
          },
          numberValue: function () {
            return "" === this.value || null == this.value ? void 0 : Number(this.value);
          },
          stringValue: function () {
            return null == this.value ? "" : "string" == typeof this.value ? this.value : JSON.stringify(this.value, null, 2);
          },
          objectValue: function () {
            return this.value && "object" === Object(v_27.a)(this.value) && !Array.isArray(this.value) ? this.value : {};
          },
          arrayValue: function () {
            return Array.isArray(this.value) ? this.value : [];
          },
          toolsValue: function () {
            return Array.isArray(this.value) ? this.value : [];
          },
          nestedFields: function () {
            return Array.isArray(this.field.fields) ? this.field.fields : [];
          },
          tableFields: function () {
            return Array.isArray(this.component.options) && "table" === this.component.type ? this.component.options : "switchNode" === this.component.type ? [{
              name: "case",
              type: "string",
              label: "Case",
              labelCn: "条件",
              required: !0
            }, {
              name: "then",
              type: "string",
              label: "Target node",
              labelCn: "目标节点",
              required: !0
            }] : this.nestedFields;
          },
          selectOptions: function () {
            return Array.isArray(this.component.options) && this.component.options.length ? this.component.options : null === this.component.loadData ? this.nodeOptions : [];
          },
          selectMode: function () {
            return this.component.multiple ? this.component.allowCreate ? "tags" : "multiple" : this.component.allowCreate ? "combobox" : "default";
          },
          selectValue: function () {
            return "tags" === this.selectMode || "multiple" === this.selectMode ? Array.isArray(this.value) ? this.value : null == this.value || "" === this.value ? [] : [this.value] : this.value;
          },
          mapEntries: function () {
            return Object.entries(this.objectValue).map(function (arg_65) {
              var v_66 = Object(v_35.a)(arg_65, 2);
              return {
                key: v_66[0],
                value: v_66[1]
              };
            });
          },
          isPassword: function () {
            return /password|secret|token|apiKey|certKey/i.test(this.field.name || "");
          },
          addText: function () {
            return this.optionLabeler ? this.optionLabeler({
              label: "添加",
              value: "Add"
            }) : "添加";
          },
          mapKeyText: function () {
            return this.optionLabeler ? this.optionLabeler({
              label: "键",
              value: "Key"
            }) : "键";
          },
          mapValueText: function () {
            return this.optionLabeler ? this.optionLabeler({
              label: "值",
              value: "Value"
            }) : "值";
          }
        },
        methods: {
          emitValue: function (arg_69) {
            this.$emit("input", arg_69), this.$emit("change", arg_69);
          },
          emitStructured: function (arg_71) {
            if (null != arg_71 && "" !== arg_71) try {
              this.emitValue(JSON.parse(arg_71));
            } catch (v_73) {
              this.emitValue(arg_71);
            } else this.emitValue(Array.isArray(this.value) ? [] : {});
          },
          toolOptionValue: function (arg_75) {
            return String(arg_75 && (arg_75.value || arg_75.name || arg_75.type) || "");
          },
          toolOptionLabel: function (arg_77) {
            return arg_77 && (arg_77.label || arg_77.name || arg_77.type) || "";
          },
          addTool: function () {
            this.emitValue([].concat(Object(v_26.a)(this.toolsValue), [{
              type: "builtin",
              name: "",
              targetId: "",
              description: "",
              parameters: "{}",
              config: {}
            }]));
          },
          removeTool: function (arg_79) {
            this.emitValue(this.toolsValue.filter(function (arg_81, arg_82) {
              return arg_82 !== arg_79;
            }));
          },
          setTool: function (arg_85, arg_86, arg_87) {
            var v_88 = this.toolsValue.map(function (arg_93, arg_94) {
              return arg_94 === arg_85 ? Object(v_23.a)(Object(v_23.a)({}, arg_93), {}, Object(v_34.a)({}, arg_86, arg_87)) : Object(v_23.a)({}, arg_93);
            });
            "type" === arg_86 && "builtin" === arg_87 && (v_88[arg_85] = {
              type: "builtin",
              name: "",
              targetId: "",
              description: "",
              parameters: "{}",
              config: {}
            }), "type" === arg_86 && "rulechain" === arg_87 && (v_88[arg_85] = {
              type: "rulechain",
              name: "",
              targetId: "",
              description: "",
              parameters: "{}",
              config: {}
            }), this.emitValue(v_88);
          },
          setBuiltinTool: function (arg_97, arg_98) {
            var v_99 = this,
              v_100 = this.toolOptions.find(function (arg_109) {
                return v_99.toolOptionValue(arg_109) === arg_98;
              }),
              v_101 = {};
            (v_100 && v_100.fields || []).forEach(function (arg_111) {
              void 0 !== arg_111.defaultValue && (v_101[arg_111.name] = v_99.cloneValue(arg_111.defaultValue));
            });
            var v_102 = this.toolDescription(v_100);
            this.emitValue(this.toolsValue.map(function (arg_113, arg_114) {
              return arg_114 === arg_97 ? Object(v_23.a)(Object(v_23.a)({}, arg_113), {}, {
                type: "builtin",
                name: arg_98 || "",
                targetId: arg_98 || "",
                description: v_102,
                parameters: v_99.toolParameters(v_100),
                config: v_101
              }) : Object(v_23.a)({}, arg_113);
            }));
          },
          setRuleChainToolTarget: function (arg_117, arg_118) {
            var v_119 = this.ruleChainOptions.find(function (arg_123) {
              return arg_123.value === arg_118;
            });
            this.emitValue(this.toolsValue.map(function (arg_125, arg_126) {
              return arg_126 === arg_117 ? Object(v_23.a)(Object(v_23.a)({}, arg_125), {}, {
                type: "rulechain",
                targetId: arg_118 || "",
                name: v_119 ? v_119.label : arg_125.name || "",
                description: v_119 && v_119.description || arg_125.description || "",
                parameters: v_119 && v_119.parameters || arg_125.parameters || "{}"
              }) : Object(v_23.a)({}, arg_125);
            }));
          },
          toolDescription: function (arg_129) {
            return arg_129 && arg_129.desc ? String(arg_129.desc).replace(/<[^>]+>/g, "").trim() : "";
          },
          toolParameters: function (arg_131) {
            var v_132 = arg_131 && (arg_131.paramsOneOf || arg_131.params_one_of);
            try {
              return JSON.stringify(v_132 || {}, null, 2);
            } catch (v_135) {
              return "{}";
            }
          },
          toolFields: function (arg_137) {
            var v_138 = this;
            if (!arg_137 || "builtin" !== arg_137.type || !arg_137.name) return [];
            var v_139 = this.toolOptions.find(function (arg_143) {
              return v_138.toolOptionValue(arg_143) === arg_137.name;
            });
            return v_139 && Array.isArray(v_139.fields) ? v_139.fields : [];
          },
          setToolConfigField: function (arg_145, arg_146, arg_147) {
            this.emitValue(this.toolsValue.map(function (arg_151, arg_152) {
              return arg_152 === arg_145 ? Object(v_23.a)(Object(v_23.a)({}, arg_151), {}, {
                config: Object(v_23.a)(Object(v_23.a)({}, arg_151.config || {}), {}, Object(v_34.a)({}, arg_146, arg_147))
              }) : Object(v_23.a)({}, arg_151);
            }));
          },
          cloneValue: function (arg_155) {
            if (null == arg_155 || "object" !== Object(v_27.a)(arg_155)) return arg_155;
            try {
              return JSON.parse(JSON.stringify(arg_155));
            } catch (v_157) {
              return arg_155;
            }
          },
          isRequired: function (arg_159) {
            return Boolean(arg_159 && (arg_159.required || (arg_159.rules || []).some(function (arg_161) {
              return arg_161 && arg_161.required;
            })));
          },
          handleSelect: function (arg_163) {
            if ("tags" !== this.selectMode || this.component.multiple) this.emitValue(arg_163);else {
              var v_164 = Array.isArray(arg_163) ? arg_163 : [arg_163];
              this.emitValue(v_164[v_164.length - 1] || "");
            }
          },
          labelText: function (arg_167) {
            return this.labeler ? this.labeler(arg_167, "label") : arg_167.label || arg_167.name;
          },
          descText: function (arg_169) {
            return this.labeler ? this.labeler(arg_169, "desc") : arg_169.desc || "";
          },
          optionText: function (arg_171) {
            return this.optionLabeler ? this.optionLabeler(arg_171, this.field) : null == arg_171.label ? arg_171.value : arg_171.label;
          },
          setObjectField: function (arg_173, arg_174) {
            this.emitValue(Object(v_23.a)(Object(v_23.a)({}, this.objectValue), {}, Object(v_34.a)({}, arg_173, arg_174)));
          },
          defaultFor: function (arg_177) {
            return void 0 !== arg_177.defaultValue && null !== arg_177.defaultValue ? JSON.parse(JSON.stringify(arg_177.defaultValue)) : !/^(bool|boolean)$/i.test(arg_177.type || "") && (/^(u?int|float|number)/i.test(arg_177.type || "") ? 0 : /^array$/i.test(arg_177.type || "") ? [] : /^(map|struct|object)$/i.test(arg_177.type || "") ? {} : "");
          },
          addArrayRow: function () {
            var v_179 = this,
              v_180 = {};
            this.tableFields.forEach(function (arg_183) {
              v_180[arg_183.name] = v_179.defaultFor(arg_183);
            }), this.emitValue([].concat(Object(v_26.a)(this.arrayValue), [v_180]));
          },
          removeArrayRow: function (arg_185) {
            this.emitValue(this.arrayValue.filter(function (arg_187, arg_188) {
              return arg_188 !== arg_185;
            }));
          },
          setTableCell: function (arg_191, arg_192, arg_193) {
            var v_194 = this.arrayValue.map(function (arg_199, arg_200) {
              return arg_200 === arg_191 ? Object(v_23.a)(Object(v_23.a)({}, arg_199 || {}), {}, Object(v_34.a)({}, arg_192, arg_193)) : arg_199;
            });
            this.emitValue(v_194);
          },
          setMapEntry: function (arg_203, arg_204, arg_205) {
            var v_206 = this.mapEntries.map(function (arg_213) {
              return Object(v_23.a)({}, arg_213);
            });
            v_206[arg_203][arg_204] = arg_205;
            var v_207 = {};
            v_206.forEach(function (arg_215) {
              arg_215.key && (v_207[arg_215.key] = arg_215.value);
            }), this.emitValue(v_207);
          },
          addMapEntry: function () {
            for (var v_217 = Object(v_23.a)({}, this.objectValue), v_218 = "key", v_219 = 1; Object.prototype.hasOwnProperty.call(v_217, v_218);) v_218 = "key".concat(v_219++);
            v_217[v_218] = "", this.emitValue(v_217);
          },
          removeMapEntry: function (arg_223) {
            var v_224 = {};
            this.mapEntries.forEach(function (arg_227, arg_228) {
              arg_228 !== arg_223 && (v_224[arg_227.key] = arg_227.value);
            }), this.emitValue(v_224);
          }
        }
      }),
      v_37 = (arg_21("7d80"), arg_21("2877")),
      v_38 = {
        name: "FlowManager",
        components: {
          FlowFieldEditor: Object(v_37.a)(v_36, function () {
            var v_231 = this,
              v_232 = v_231._self._c;
            return v_232("div", {
              staticClass: "flow-field-editor",
              class: "editor-".concat(v_231.editorType)
            }, ["bool" === v_231.editorType ? v_232("a-switch", {
              attrs: {
                checked: Boolean(v_231.value),
                disabled: v_231.field.disabled
              },
              on: {
                change: v_231.emitValue
              }
            }) : "slider" === v_231.editorType ? v_232("div", {
              staticClass: "slider-editor"
            }, [v_232("a-slider", {
              attrs: {
                value: v_231.numberValue,
                min: v_231.component.min,
                max: v_231.component.max,
                step: v_231.component.step,
                disabled: v_231.field.disabled
              },
              on: {
                change: v_231.emitValue
              }
            }), !1 !== v_231.component.showInput ? v_232("a-input-number", {
              attrs: {
                value: v_231.numberValue,
                min: v_231.component.min,
                max: v_231.component.max,
                step: v_231.component.step,
                disabled: v_231.field.disabled
              },
              on: {
                change: v_231.emitValue
              }
            }) : v_231._e()], 1) : "number" === v_231.editorType ? v_232("a-input-number", {
              staticStyle: {
                width: "100%"
              },
              attrs: {
                value: v_231.numberValue,
                min: v_231.component.min,
                max: v_231.component.max,
                step: v_231.component.step,
                disabled: v_231.field.disabled
              },
              on: {
                change: v_231.emitValue
              }
            }) : "select" === v_231.editorType ? v_232("a-select", {
              staticStyle: {
                width: "100%"
              },
              attrs: {
                value: v_231.selectValue,
                mode: v_231.selectMode,
                "show-search": !1 !== v_231.component.filterable,
                "allow-clear": !1 !== v_231.component.clearable && !v_231.field.required,
                disabled: v_231.field.disabled,
                placeholder: v_231.component.placeholder || v_231.field.label,
                "option-filter-prop": "children"
              },
              on: {
                change: v_231.handleSelect
              }
            }, v_231._l(v_231.selectOptions, function (arg_235) {
              return v_232("a-select-option", {
                key: String(arg_235.value),
                attrs: {
                  value: arg_235.value
                }
              }, [v_231._v(" " + v_231._s(v_231.optionText(arg_235)) + " ")]);
            }), 1) : "ruleChainSelector" === v_231.editorType ? v_232("a-select", {
              staticStyle: {
                width: "100%"
              },
              attrs: {
                value: v_231.value,
                "show-search": "",
                "allow-clear": "",
                "option-filter-prop": "children",
                disabled: v_231.field.disabled
              },
              on: {
                change: v_231.emitValue
              }
            }, v_231._l(v_231.ruleChainOptions, function (arg_237) {
              return v_232("a-select-option", {
                key: arg_237.value,
                attrs: {
                  value: arg_237.value
                }
              }, [v_231._v(" " + v_231._s(arg_237.label) + " ")]);
            }), 1) : "textarea" === v_231.editorType || "code" === v_231.editorType || "json" === v_231.editorType ? v_232("a-textarea", {
              class: {
                "code-editor": "code" === v_231.editorType || "json" === v_231.editorType
              },
              attrs: {
                value: v_231.stringValue,
                rows: v_231.component.rows || ("code" === v_231.editorType || "json" === v_231.editorType ? 8 : 4),
                placeholder: v_231.component.placeholder,
                disabled: v_231.field.disabled
              },
              on: {
                change: function (arg_239) {
                  "json" === v_231.editorType || "json-editor" === v_231.component.type || "tools" === v_231.component.type || "subAgents" === v_231.component.type ? v_231.emitStructured(arg_239.target.value) : v_231.emitValue(arg_239.target.value);
                }
              }
            }) : "struct" === v_231.editorType ? v_232("div", {
              staticClass: "nested-editor"
            }, v_231._l(v_231.nestedFields, function (arg_241) {
              return v_232("div", {
                key: arg_241.name,
                staticClass: "nested-field"
              }, [v_232("label", [v_231._v(v_231._s(v_231.labelText(arg_241))), v_231.isRequired(arg_241) ? v_232("span", {
                staticClass: "required"
              }, [v_231._v(" *")]) : v_231._e()]), v_232("flow-field-editor", {
                attrs: {
                  field: arg_241,
                  value: v_231.objectValue[arg_241.name],
                  labeler: v_231.labeler,
                  "option-labeler": v_231.optionLabeler,
                  "rule-chain-options": v_231.ruleChainOptions,
                  "node-options": v_231.nodeOptions,
                  "tool-options": v_231.toolOptions
                },
                on: {
                  input: function (arg_243) {
                    return v_231.setObjectField(arg_241.name, arg_243);
                  }
                }
              }), v_231.descText(arg_241) ? v_232("small", [v_231._v(v_231._s(v_231.descText(arg_241)))]) : v_231._e()], 1);
            }), 0) : "tools" === v_231.editorType ? v_232("div", {
              staticClass: "tools-editor"
            }, [v_231._l(v_231.toolsValue, function (arg_245, arg_246) {
              return v_232("div", {
                key: arg_246,
                staticClass: "tool-row-card"
              }, [v_232("div", {
                staticClass: "tool-row-head"
              }, [v_232("a-select", {
                staticStyle: {
                  width: "110px"
                },
                attrs: {
                  value: arg_245.type || "builtin"
                },
                on: {
                  change: function (arg_249) {
                    return v_231.setTool(arg_246, "type", arg_249);
                  }
                }
              }, [v_232("a-select-option", {
                attrs: {
                  value: "builtin"
                }
              }, [v_231._v(v_231._s(v_231.$t("FlowManager.toolBuiltin")))]), v_232("a-select-option", {
                attrs: {
                  value: "rulechain"
                }
              }, [v_231._v(v_231._s(v_231.$t("FlowManager.toolRuleChain")))])], 1), "builtin" === (arg_245.type || "builtin") ? v_232("a-select", {
                staticStyle: {
                  flex: "1"
                },
                attrs: {
                  value: arg_245.name,
                  "show-search": "",
                  "allow-clear": "",
                  "option-filter-prop": "children"
                },
                on: {
                  change: function (arg_251) {
                    return v_231.setBuiltinTool(arg_246, arg_251);
                  }
                }
              }, v_231._l(v_231.toolOptions, function (arg_253) {
                return v_232("a-select-option", {
                  key: v_231.toolOptionValue(arg_253),
                  attrs: {
                    value: v_231.toolOptionValue(arg_253)
                  }
                }, [v_231._v(v_231._s(v_231.toolOptionLabel(arg_253)))]);
              }), 1) : v_232("a-select", {
                staticStyle: {
                  flex: "1"
                },
                attrs: {
                  value: arg_245.targetId,
                  "show-search": "",
                  "allow-clear": "",
                  "option-filter-prop": "children"
                },
                on: {
                  change: function (arg_255) {
                    return v_231.setRuleChainToolTarget(arg_246, arg_255);
                  }
                }
              }, v_231._l(v_231.ruleChainOptions, function (arg_257) {
                return v_232("a-select-option", {
                  key: arg_257.value,
                  attrs: {
                    value: arg_257.value
                  }
                }, [v_231._v(v_231._s(arg_257.label))]);
              }), 1), v_232("a-button", {
                attrs: {
                  icon: "delete"
                },
                on: {
                  click: function (arg_259) {
                    return v_231.removeTool(arg_246);
                  }
                }
              })], 1), v_232("div", {
                staticClass: "tool-detail-fields"
              }, [v_232("label", [v_231._v(v_231._s(v_231.$t("FlowManager.toolName")))]), v_232("a-input", {
                attrs: {
                  value: arg_245.name,
                  disabled: "builtin" === (arg_245.type || "builtin")
                },
                on: {
                  change: function (arg_261) {
                    return v_231.setTool(arg_246, "name", arg_261.target.value);
                  }
                }
              }), v_232("label", [v_231._v(v_231._s(v_231.$t("FlowManager.description")))]), v_232("a-textarea", {
                attrs: {
                  value: arg_245.description,
                  rows: 2
                },
                on: {
                  change: function (arg_263) {
                    return v_231.setTool(arg_246, "description", arg_263.target.value);
                  }
                }
              }), "builtin" !== (arg_245.type || "builtin") ? [v_232("label", [v_231._v(v_231._s(v_231.$t("FlowManager.toolParameters")))]), v_232("a-textarea", {
                staticClass: "code-editor",
                attrs: {
                  value: arg_245.parameters || "{}",
                  rows: 5
                },
                on: {
                  change: function (arg_265) {
                    return v_231.setTool(arg_246, "parameters", arg_265.target.value);
                  }
                }
              })] : v_231._e(), v_231.toolFields(arg_245).length ? [v_232("label", [v_231._v(v_231._s(v_231.$t("FlowManager.toolConfiguration")))]), v_232("div", {
                staticClass: "nested-editor"
              }, v_231._l(v_231.toolFields(arg_245), function (arg_267) {
                return v_232("div", {
                  key: arg_267.name,
                  staticClass: "nested-field"
                }, [v_232("label", [v_231._v(v_231._s(v_231.labelText(arg_267))), v_231.isRequired(arg_267) ? v_232("span", {
                  staticClass: "required"
                }, [v_231._v(" *")]) : v_231._e()]), v_232("flow-field-editor", {
                  attrs: {
                    field: arg_267,
                    value: (arg_245.config || {})[arg_267.name],
                    labeler: v_231.labeler,
                    "option-labeler": v_231.optionLabeler,
                    "rule-chain-options": v_231.ruleChainOptions,
                    "node-options": v_231.nodeOptions,
                    "tool-options": v_231.toolOptions
                  },
                  on: {
                    input: function (arg_269) {
                      return v_231.setToolConfigField(arg_246, arg_267.name, arg_269);
                    }
                  }
                }), v_231.descText(arg_267) ? v_232("small", [v_231._v(v_231._s(v_231.descText(arg_267)))]) : v_231._e()], 1);
              }), 0)] : v_231._e()], 2)]);
            }), v_232("a-button", {
              attrs: {
                block: "",
                icon: "plus"
              },
              on: {
                click: v_231.addTool
              }
            }, [v_231._v(v_231._s(v_231.addText))])], 2) : "table" === v_231.editorType ? v_232("div", {
              staticClass: "table-editor"
            }, [v_231._l(v_231.arrayValue, function (arg_271, arg_272) {
              return v_232("div", {
                key: arg_272,
                staticClass: "table-row-card"
              }, [v_232("div", {
                staticClass: "table-row-head"
              }, [v_232("span", [v_231._v(v_231._s(arg_272 + 1))]), v_232("a-button", {
                staticClass: "remove-row",
                attrs: {
                  type: "link",
                  icon: "delete"
                },
                on: {
                  click: function (arg_275) {
                    return v_231.removeArrayRow(arg_272);
                  }
                }
              })], 1), v_231._l(v_231.tableFields, function (arg_277) {
                return v_232("div", {
                  key: arg_277.name,
                  staticClass: "nested-field"
                }, [v_232("label", [v_231._v(v_231._s(v_231.labelText(arg_277))), v_231.isRequired(arg_277) ? v_232("span", {
                  staticClass: "required"
                }, [v_231._v(" *")]) : v_231._e()]), v_232("flow-field-editor", {
                  attrs: {
                    field: arg_277,
                    value: arg_271 && arg_271[arg_277.name],
                    labeler: v_231.labeler,
                    "option-labeler": v_231.optionLabeler,
                    "rule-chain-options": v_231.ruleChainOptions,
                    "node-options": v_231.nodeOptions,
                    "tool-options": v_231.toolOptions
                  },
                  on: {
                    input: function (arg_279) {
                      return v_231.setTableCell(arg_272, arg_277.name, arg_279);
                    }
                  }
                }), v_231.descText(arg_277) ? v_232("small", [v_231._v(v_231._s(v_231.descText(arg_277)))]) : v_231._e()], 1);
              })], 2);
            }), v_232("a-button", {
              attrs: {
                block: "",
                icon: "plus"
              },
              on: {
                click: v_231.addArrayRow
              }
            }, [v_231._v(v_231._s(v_231.addText))])], 2) : "array" === v_231.editorType ? v_232("a-select", {
              staticStyle: {
                width: "100%"
              },
              attrs: {
                value: v_231.arrayValue,
                mode: "tags",
                disabled: v_231.field.disabled
              },
              on: {
                change: v_231.emitValue
              }
            }) : "map" === v_231.editorType ? v_232("div", {
              staticClass: "map-editor"
            }, [v_231._l(v_231.mapEntries, function (arg_281, arg_282) {
              return v_232("div", {
                key: "".concat(arg_281.key, "-").concat(arg_282),
                staticClass: "map-row"
              }, [v_232("a-input", {
                attrs: {
                  value: arg_281.key,
                  placeholder: v_231.mapKeyText
                },
                on: {
                  change: function (arg_285) {
                    return v_231.setMapEntry(arg_282, "key", arg_285.target.value);
                  }
                }
              }), v_232("a-input", {
                attrs: {
                  value: arg_281.value,
                  placeholder: v_231.mapValueText
                },
                on: {
                  change: function (arg_287) {
                    return v_231.setMapEntry(arg_282, "value", arg_287.target.value);
                  }
                }
              }), v_232("a-button", {
                attrs: {
                  icon: "delete"
                },
                on: {
                  click: function (arg_289) {
                    return v_231.removeMapEntry(arg_282);
                  }
                }
              })], 1);
            }), v_232("a-button", {
              attrs: {
                block: "",
                icon: "plus"
              },
              on: {
                click: v_231.addMapEntry
              }
            }, [v_231._v(v_231._s(v_231.addText))])], 2) : v_232("a-input", {
              attrs: {
                value: v_231.stringValue,
                type: v_231.isPassword ? "password" : "text",
                placeholder: v_231.component.placeholder,
                disabled: v_231.field.disabled
              },
              on: {
                change: function (arg_291) {
                  return v_231.emitValue(arg_291.target.value);
                }
              }
            })], 1);
          }, [], !1, null, "a08f70ee", null).exports
        },
        data: function () {
          return {
            graph: null,
            flows: [],
            components: [],
            current: null,
            selectedNode: null,
            selectedEdge: null,
            draggingComponent: null,
            editorVisible: this.$route && "FlowDesigner" === this.$route.name,
            nodeForm: {},
            loading: !1,
            saving: !1,
            paletteSearch: "",
            paletteCollapsed: !1,
            selectedCategory: "ism",
            flowDrawer: !1,
            propertiesVisible: !1,
            debugVisible: !1,
            debugging: !1,
            debugStatus: "",
            debugEvents: [],
            debugResponse: null,
            debugTrace: "debug-".concat(Date.now()),
            debugInputLoading: !1,
            debugInputs: [],
            debugInputKey: "",
            debugPlaybackSteps: [],
            debugPlaybackIndex: -1,
            debugPlaybackState: "idle",
            debugPlaybackTimer: null,
            debugPlaybackActiveEdges: [],
            nodeActionStyle: {
              visibility: "hidden"
            },
            nodeExecuting: !1,
            nodeExecutionMode: "",
            quickEditVisible: !1,
            quickEditing: !1,
            quickEditForm: {},
            endpointRouterVisible: !1,
            endpointRouterEditing: !1,
            endpointRouterIndex: -1,
            endpointRouterForm: {
              id: "",
              params: [],
              from: {
                path: "",
                configuration: {},
                processors: []
              },
              to: {
                path: "",
                configuration: {},
                processors: [],
                wait: !1
              }
            },
            devicePointVisible: !1,
            deviceCatalogLoading: !1,
            outputDeviceTree: [],
            outputDataPoints: [],
            devicePointForm: {
              deviceUuid: "",
              dataUuid: "",
              dataUuids: [],
              deviceName: "",
              dataName: "",
              unit: "",
              dataPoints: []
            }
          };
        },
        computed: {
          standaloneDesigner: function () {
            return this.$route && "FlowDesigner" === this.$route.name;
          },
          debugDrawerWidth: function () {
            return "undefined" != typeof window && window.innerWidth < 1100 ? "96%" : 920;
          },
          debugPlaybackLabel: function () {
            var v_293 = this.debugPlaybackSteps[this.debugPlaybackIndex];
            if (!v_293) return this.$t("FlowManager.playbackReady");
            var v_294 = this.debugNodeName(v_293.nodeId);
            return "completed" === this.debugPlaybackState ? this.$t("FlowManager.playbackCompleted") : "route" === v_293.type && v_293.relation ? "".concat(v_294, " · ").concat(this.relationText(v_293.relation, v_293.nodeId)) : this.$t("FlowManager.playbackAtNode", {
              node: v_294
            });
          },
          debugResponseText: function () {
            return this.debugResponse ? this.formatDebugValue(this.debugResponse) : "";
          },
          debugSelectedInput: function () {
            var v_297 = this;
            return this.debugInputs.find(function (arg_299) {
              return arg_299.key === v_297.debugInputKey;
            }) || null;
          },
          debugSelectedPayload: function () {
            var v_301 = this.debugSelectedInput;
            return v_301 && v_301.available ? v_301.eventPayload ? v_301.eventPayload : {
              deviceUuid: v_301.deviceUuid,
              deviceName: v_301.deviceName || "",
              dataUuid: v_301.dataUuid,
              dataName: v_301.dataName || "",
              value: v_301.value
            } : null;
          },
          debugSelectedPreview: function () {
            var v_303 = this.debugSelectedInput;
            return v_303 ? ["historyData", "historyAlarm"].includes(v_303.sourceType) ? {
              sourceNodeId: v_303.nodeId,
              configuration: v_303.queryConfiguration
            } : this.debugSelectedPayload : null;
          },
          debugTraceGroups: function () {
            var v_305 = [];
            return (this.debugEvents || []).forEach(function (arg_307) {
              var v_308 = String(arg_307.flowType || "").toUpperCase();
              if ("IN" !== v_308) {
                for (var v_309 = null, v_310 = v_305.length - 1; v_310 >= 0; v_310 -= 1) if (v_305[v_310].nodeId === arg_307.nodeId && !v_305[v_310].output) {
                  v_309 = v_305[v_310];
                  break;
                }
                v_309 || (v_309 = {
                  nodeId: arg_307.nodeId,
                  input: null,
                  output: null,
                  logs: [],
                  relation: "",
                  error: ""
                }, v_305.push(v_309)), "OUT" === v_308 ? (v_309.output = arg_307, v_309.relation = arg_307.relation || "") : v_309.logs.push(arg_307), arg_307.error && (v_309.error = arg_307.error);
              } else v_305.push({
                nodeId: arg_307.nodeId,
                input: arg_307,
                output: null,
                logs: [],
                relation: "",
                error: arg_307.error || ""
              });
            }), v_305;
          },
          deviceDataBindingNode: function () {
            return ["ism/deviceInput", "ism/deviceOutput", "ism/realtimeAlarm", "ism/historyData", "ism/historyAlarm", "ism/writeAndConfirm", "ism/deviceStatusInput", "ism/staleDetector", "ism/derivedDataOutput", "ism/alarmAction", "ism/historyStats"].includes(this.nodeForm.type);
          },
          deviceDataMultiSelect: function () {
            return ["ism/deviceInput", "ism/realtimeAlarm", "ism/historyData", "ism/historyAlarm", "ism/staleDetector", "ism/historyStats"].includes(this.nodeForm.type);
          },
          deviceOnlyBindingNode: function () {
            return "ism/deviceStatusInput" === this.nodeForm.type;
          },
          selectedNodeIsEndpoint: function () {
            return Boolean(this.selectedNode && "ec" === (this.selectedNode.getData() || {}).componentKind);
          },
          flowRuleChainOptions: function () {
            return (this.flows || []).map(function (arg_315) {
              var v_316 = arg_315.AdditionalInfo || arg_315.additionalInfo || {},
                v_317 = v_316.inputSchema;
              return {
                value: arg_315.FlowUuid,
                label: arg_315.Name || arg_315.FlowUuid,
                description: arg_315.Description || v_316.description || "",
                parameters: "string" == typeof v_317 ? v_317 : v_317 ? JSON.stringify(v_317, null, 2) : "{}"
              };
            });
          },
          flowNodeOptions: function () {
            var v_321 = this;
            return this.graph ? this.graph.getNodes().filter(function (arg_323) {
              return !v_321.selectedNode || arg_323.id !== v_321.selectedNode.id;
            }).map(function (arg_325) {
              var v_326 = arg_325.getData() || {};
              return {
                value: arg_325.id,
                label: v_326.name || v_326.type || arg_325.id
              };
            }) : [];
          },
          endpointRouterFields: function () {
            if (!this.selectedNodeIsEndpoint || !this.nodeForm.routerForm || this.nodeForm.routerForm.hide) return [];
            var v_329 = this.nodeForm.routerForm,
              v_330 = [];
            return v_329.from && v_329.from.path && v_329.from.path.name && v_330.push(v_329.from.path), v_330;
          },
          nodePrimaryRefField: function () {
            return (this.nodeForm.fields || []).find(function (arg_333) {
              return arg_333 && "primary" === arg_333.ref;
            }) || null;
          },
          nodeRefMode: function () {
            var v_335 = this.nodePrimaryRefField,
              v_336 = v_335 && this.nodeForm.configuration && this.nodeForm.configuration[v_335.name];
            return v_336 && String(v_336).startsWith("ref://") ? "shared" : "custom";
          },
          sharedRefId: function () {
            var v_339 = this.nodePrimaryRefField,
              v_340 = v_339 && this.nodeForm.configuration && this.nodeForm.configuration[v_339.name];
            return v_340 && String(v_340).startsWith("ref://") ? String(v_340).slice(6) : "";
          },
          sharedRefOptions: function () {
            var v_343 = this.nodePrimaryRefField;
            if (!v_343) return [];
            if (Array.isArray(v_343.refCanvasEndpoints) && v_343.refCanvasEndpoints.length) return this.fieldNodeOptions(v_343);
            var v_344 = v_343.component && v_343.component.options;
            return Array.isArray(v_344) ? v_344.map(function (arg_347) {
              return "object" === Object(v_27.a)(arg_347) ? arg_347 : {
                label: arg_347,
                value: arg_347
              };
            }) : [];
          },
          endpointRouterConfiguration: function () {
            var v_349 = this.nodeForm.routers && this.nodeForm.routers[0] || {};
            return {
              path: v_349.from && null != v_349.from.path ? v_349.from.path : "",
              params: Array.isArray(v_349.params) ? v_349.params : []
            };
          },
          endpointRouteVisible: function () {
            return Boolean(this.selectedNodeIsEndpoint && this.nodeForm.routerForm && !this.nodeForm.routerForm.hide);
          },
          endpointRoutePathLabel: function () {
            var v_351 = this.nodeForm.routerForm && this.nodeForm.routerForm.from && this.nodeForm.routerForm.from.path;
            return this.fieldText(v_351 || {
              name: "path",
              label: "Path"
            }, "label") || "Path";
          },
          endpointHttpMethods: function () {
            return ["POST", "GET", "DELETE", "PUT", "PATCH"];
          },
          endpointMethod: function () {
            return this.endpointRouterConfiguration.params[0] || "POST";
          },
          endpointFromProcessors: function () {
            var v_353 = this.nodeForm.routers && this.nodeForm.routers[0];
            return v_353 && v_353.from && Array.isArray(v_353.from.processors) ? v_353.from.processors : [];
          },
          endpointToProcessors: function () {
            var v_355 = this.nodeForm.routers && this.nodeForm.routers[0];
            return v_355 && v_355.to && Array.isArray(v_355.to.processors) ? v_355.to.processors : [];
          },
          endpointShowFromProcessors: function () {
            var v_357 = this.nodeForm.routerForm && this.nodeForm.routerForm.from && this.nodeForm.routerForm.from.processors;
            return Boolean(this.endpointRouteVisible && (!v_357 || !0 !== v_357.hide));
          },
          endpointShowToProcessors: function () {
            var v_359 = this.nodeForm.routerForm && this.nodeForm.routerForm.to && this.nodeForm.routerForm.to.processors;
            return Boolean(this.endpointRouteVisible && (!v_359 || !0 !== v_359.hide));
          },
          endpointWait: function () {
            var v_361 = this.nodeForm.routers && this.nodeForm.routers[0];
            return Boolean(v_361 && v_361.to && v_361.to.wait);
          },
          endpointScheduleMessage: function () {
            return this.endpointRouterConfiguration.params[0] || "";
          },
          endpointScheduleType: function () {
            return this.endpointRouterConfiguration.params[1] || "";
          },
          endpointMcpDescription: function () {
            var v_363 = this.nodeForm.routers && this.nodeForm.routers[0];
            return v_363 && (Array.isArray(v_363.params) && v_363.params[0] || v_363.from && v_363.from.desc || v_363.from && v_363.from.configuration && v_363.from.configuration.description) || "";
          },
          endpointMcpInputSchema: function () {
            var v_365 = this.nodeForm.routers && this.nodeForm.routers[0];
            return v_365 && (Array.isArray(v_365.params) && v_365.params[1] || v_365.from && v_365.from.inputSchema) || "";
          },
          fieldLabeler: function () {
            var v_367 = this;
            return function (arg_369, arg_370) {
              return v_367.fieldText(arg_369, arg_370);
            };
          },
          fieldOptionLabeler: function () {
            var v_373 = this;
            return function (arg_375, arg_376) {
              return v_373.fieldOptionText(arg_375, arg_376);
            };
          },
          deviceDataPointFieldLabel: function () {
            var v_379 = {
              "ism/deviceInput": "inputDataPoint",
              "ism/deviceOutput": "outputDataPoint",
              "ism/realtimeAlarm": "alarmDataPoint",
              "ism/historyData": "historyDataPoint",
              "ism/historyAlarm": "historyAlarmDataPoint",
              "ism/deviceStatusInput": "statusDevice",
              "ism/staleDetector": "staleDataPoint",
              "ism/historyStats": "historyStatsDataPoint"
            }[this.nodeForm.type] || "targetDataPoint";
            return this.$t("FlowManager.".concat(v_379));
          },
          deviceDataPointHelp: function () {
            var v_381 = {
              "ism/deviceInput": "inputDataPointHelp",
              "ism/deviceOutput": "outputDataPointHelp",
              "ism/realtimeAlarm": "alarmDataPointHelp",
              "ism/historyData": "historyDataPointHelp",
              "ism/historyAlarm": "historyAlarmDataPointHelp",
              "ism/deviceStatusInput": "statusDeviceHelp",
              "ism/staleDetector": "staleDataPointHelp",
              "ism/historyStats": "historyStatsDataPointHelp"
            }[this.nodeForm.type] || "targetDataPointHelp";
            return this.$t("FlowManager.".concat(v_381));
          },
          deviceDataPointPlaceholder: function () {
            var v_383 = {
              "ism/deviceInput": "selectInputDataPoint",
              "ism/deviceOutput": "selectOutputDataPoint",
              "ism/realtimeAlarm": "selectAlarmDataPoint",
              "ism/historyData": "selectHistoryDataPoint",
              "ism/historyAlarm": "selectHistoryAlarmDataPoint",
              "ism/deviceStatusInput": "selectStatusDevice",
              "ism/staleDetector": "selectStaleDataPoint",
              "ism/historyStats": "selectHistoryStatsDataPoint"
            }[this.nodeForm.type] || "selectTargetDataPoint";
            return this.$t("FlowManager.".concat(v_383));
          },
          visibleNodeFields: function () {
            var v_385 = this,
              v_386 = (this.nodeForm.fields || []).filter(function (arg_389) {
                return !arg_389.hide && v_385.isFieldVisible(arg_389) && (!v_385.isPrimaryRefField(arg_389) || "custom" === v_385.nodeRefMode);
              });
            return this.deviceDataBindingNode ? v_386.filter(function (arg_391) {
              return !["deviceUuid", "dataUuid", "dataUuids"].includes(arg_391.name);
            }) : v_386;
          },
          deviceDataPointDisplay: function () {
            var v_393 = this;
            if (!this.deviceDataBindingNode) return "";
            var v_394 = this.nodeForm.additionalInfo || {},
              v_395 = v_394.deviceDataBinding || v_394.deviceOutputBinding || {},
              v_396 = Array.isArray(v_395.dataPoints) ? v_395.dataPoints : [];
            if (v_395.deviceName && v_396.length) return "".concat(v_395.deviceName, " / ").concat(v_396.map(function (arg_403) {
              return v_393.dataPointName(arg_403.dataName);
            }).filter(Boolean).join("、"));
            if (v_395.deviceName && v_395.dataName) return "".concat(v_395.deviceName, " / ").concat(this.dataPointName(v_395.dataName));
            var v_397 = this.nodeForm.configuration || {};
            return this.deviceOnlyBindingNode && v_397.deviceUuid ? v_395.deviceName || this.$t("FlowManager.selectedDevice") : v_397.deviceUuid && Array.isArray(v_397.dataUuids) && v_397.dataUuids.length ? this.$t("FlowManager.selectedDataPoints", {
              count: v_397.dataUuids.length
            }) : v_397.deviceUuid && v_397.dataUuid ? this.$t("FlowManager.selectedDataPoint") : "";
          },
          flowColumns: function () {
            return [{
              title: this.$t("FlowManager.flowName"),
              dataIndex: "Name",
              width: 220
            }, {
              title: this.$t("FlowManager.description"),
              dataIndex: "Description",
              width: 240
            }, {
              title: this.$t("FlowManager.version"),
              dataIndex: "Version",
              width: 100
            }, {
              title: this.$t("FlowManager.status"),
              dataIndex: "Status",
              width: 120,
              scopedSlots: {
                customRender: "status"
              }
            }, {
              title: this.$t("FlowManager.updatedAt"),
              dataIndex: "UpdatedAt",
              width: 190,
              scopedSlots: {
                customRender: "updatedAt"
              }
            }, {
              title: this.$t("tableCommon.operation"),
              width: 250,
              scopedSlots: {
                customRender: "operation"
              }
            }];
          },
          catalogCategories: function () {
            var v_405 = this,
              v_406 = {};
            this.components.forEach(function (arg_411) {
              var v_412 = v_405.componentCategory(arg_411);
              v_406[v_412] = (v_406[v_412] || 0) + 1;
            });
            var v_407 = ["ism", "endpoint", "common", "filter", "transform", "flow", "action", "external", "ai", "ci", "iot", "stats", "storage", "file", "knowledge", "other"];
            return Object.keys(v_406).sort(function (arg_415, arg_416) {
              var v_417 = v_407.indexOf(arg_415),
                v_418 = v_407.indexOf(arg_416);
              return (v_417 < 0 ? v_407.length : v_417) - (v_418 < 0 ? v_407.length : v_418);
            }).map(function (arg_423) {
              return {
                category: arg_423,
                count: v_406[arg_423]
              };
            });
          },
          activeCatalogCategory: function () {
            return this.selectedCategory || this.catalogCategories[0] && this.catalogCategories[0].category || "other";
          },
          activeCatalogTitle: function () {
            return this.paletteSearch.trim() ? this.$t("FlowManager.searchComponents") : this.categoryLabel(this.activeCatalogCategory);
          },
          visibleComponents: function () {
            var v_425 = this,
              v_426 = this.paletteSearch.trim().toLowerCase();
            return this.components.filter(function (arg_429) {
              return !(!v_426 && v_425.componentCategory(arg_429) !== v_425.activeCatalogCategory) && (!v_426 || "".concat(v_425.componentLabel(arg_429), " ").concat(arg_429.type, " ").concat(arg_429.category, " ").concat(arg_429.sourceCategory).toLowerCase().includes(v_426));
            }).sort(function (arg_431, arg_432) {
              return v_425.componentLabel(arg_431).localeCompare(v_425.componentLabel(arg_432));
            });
          },
          edgeRelation: function () {
            return this.selectedEdge ? (this.selectedEdge.getData() || {}).relation || "Success" : "";
          },
          edgeRelations: function () {
            var v_435 = this;
            if (!this.selectedEdge) return [];
            var v_436 = this.graph.getCellById(this.selectedEdge.getSourceCellId()),
              v_437 = v_436 && (v_436.getData() || {});
            if (v_437 && "ec" === v_437.componentKind) {
              var v_438 = new Set(this.graph.getEdges().filter(function (arg_449) {
                  return arg_449 !== v_435.selectedEdge && arg_449.getSourceCellId() === v_436.id;
                }).map(function (arg_451) {
                  return (arg_451.getData() || {}).routerId;
                }).filter(Boolean)),
                v_439 = Array.isArray(v_437.routers) ? v_437.routers.map(function (arg_453) {
                  return arg_453 && arg_453.id;
                }).filter(function (arg_455) {
                  return arg_455 && !v_438.has(arg_455);
                }) : [];
              return this.edgeRelation && !v_439.includes(this.edgeRelation) && v_439.push(this.edgeRelation), v_439;
            }
            var v_440 = v_437 && v_437.relationTypes,
              v_441 = v_440 && v_440.length ? Object(v_26.a)(v_440) : ["Success", "Failure"];
            return this.edgeRelation && !v_441.includes(this.edgeRelation) && v_441.push(this.edgeRelation), v_441;
          },
          edgeRelationAllowCreate: function () {
            if (!this.selectedEdge || !this.graph) return !1;
            var v_457 = this.graph.getCellById(this.selectedEdge.getSourceCellId()),
              v_458 = v_457 && (v_457.getData() || {});
            return Boolean(v_458 && (v_458.relationTypeAllowCreate || !Array.isArray(v_458.relationTypes) || !v_458.relationTypes.length));
          }
        },
        watch: {
          "$i18n.locale": function () {
            var v_461 = this;
            this.graph && this.graph.getEdges().forEach(function (arg_463) {
              var v_464 = (arg_463.getData() || {}).relation || "Success";
              v_461.updateEdgeLabel(arg_463, v_464);
            });
          }
        },
        mounted: function () {
          var v_467 = this;
          return Object(v_25.a)(Object(v_24.a)().mark(function v_469() {
            var v_470;
            return Object(v_24.a)().wrap(function (arg_473) {
              for (;;) switch (arg_473.prev = arg_473.next) {
                case 0:
                  return window.addEventListener("keydown", v_467.handleFlowKeydown), arg_473.next = 3, v_467.loadComponents();
                case 3:
                  if (!v_467.standaloneDesigner) {
                    arg_473.next = 12;
                    break;
                  }
                  if ((v_470 = v_467.$route.params.flowUuid) && "new" !== v_470) {
                    arg_473.next = 9;
                    break;
                  }
                  v_467.createNewFlow(), arg_473.next = 11;
                  break;
                case 9:
                  return arg_473.next = 11, v_467.loadFlow({
                    FlowUuid: v_470
                  });
                case 11:
                  return arg_473.abrupt("return");
                case 12:
                  return arg_473.next = 14, v_467.refresh();
                case 14:
                case "end":
                  return arg_473.stop();
              }
            }, v_469);
          }))();
        },
        beforeDestroy: function () {
          window.removeEventListener("keydown", this.handleFlowKeydown), this.stopDebugRealtimeListener(), this.stopDebugPlaybackTimer(), this.graph && this.graph.dispose();
        },
        methods: {
          clearGraphSelection: function () {
            (!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0]) && this.graph && this.graph.cleanSelection && this.graph.cleanSelection(), this.selectedNode = null, this.selectedEdge = null, this.nodeActionStyle = {
              visibility: "hidden"
            };
          },
          getGraphSelectedCell: function (arg_475) {
            if (!this.graph || !this.graph.getSelectedCells) return null;
            var v_476 = this.graph.getSelectedCells();
            return Object(v_26.a)(v_476).reverse().find(function (arg_479) {
              return "node" === arg_475 ? arg_479 && arg_479.isNode && arg_479.isNode() : arg_479 && arg_479.isEdge && arg_479.isEdge();
            }) || null;
          },
          handleFlowKeydown: function (arg_481) {
            if (this.editorVisible && "Delete" === arg_481.key && !(this.debugVisible || this.devicePointVisible || this.quickEditVisible || this.endpointRouterVisible)) {
              var v_482 = arg_481.target,
                v_483 = v_482 && v_482.tagName ? v_482.tagName.toLowerCase() : "";
              ["input", "textarea", "select"].includes(v_483) || v_482 && v_482.isContentEditable || (this.getGraphSelectedCell("node") || this.selectedNode ? (arg_481.preventDefault(), this.deleteSelected()) : (this.getGraphSelectedCell("edge") || this.selectedEdge) && (arg_481.preventDefault(), this.deleteSelectedEdge()));
            }
          },
          initGraph: function () {
            var v_487 = this;
            this.graph = new v_28.d({
              container: this.$refs.graph,
              background: {
                color: "#f4f6f8"
              },
              grid: {
                visible: !0,
                size: 16,
                args: {
                  color: "#e1e6eb",
                  thickness: 1
                }
              },
              autoResize: !0,
              panning: !0,
              mousewheel: {
                enabled: !0,
                modifiers: ["ctrl", "meta"]
              },
              connecting: {
                allowBlank: !1,
                allowLoop: !1,
                snap: !0,
                highlight: !0,
                connector: "rounded",
                router: {
                  name: "manhattan"
                },
                createEdge: function () {
                  return new v_28.k.Edge({
                    attrs: {
                      line: {
                        stroke: "#78909c",
                        strokeWidth: 2,
                        targetMarker: {
                          name: "block",
                          width: 8,
                          height: 6
                        }
                      }
                    }
                  });
                }
              }
            }), this.graph.use(new v_28.j({
              enabled: !0,
              multiple: !1,
              rubberband: !1,
              movable: !0,
              showNodeSelectionBox: !0,
              showEdgeSelectionBox: !0
            })), this.graph.on("cell:selected", function (arg_489) {
              var v_490 = arg_489.cell;
              v_490 && v_490.isNode && v_490.isNode() ? v_487.selectNode(v_490) : v_490 && v_490.isEdge && v_490.isEdge() && (v_487.selectedNode = null, v_487.selectedEdge = v_490, v_487.propertiesVisible = !0, v_487.$nextTick(function () {
                return v_487.updateNodeActionPosition();
              }));
            }), this.graph.on("cell:unselected", function (arg_493) {
              var v_494 = arg_493.cell,
                v_495 = v_494 && v_487.selectedNode && v_494.id === v_487.selectedNode.id,
                v_496 = v_494 && v_487.selectedEdge && v_494.id === v_487.selectedEdge.id;
              (v_495 || v_496) && v_487.clearGraphSelection(!1);
            }), this.graph.on("node:mousedown", function (arg_501) {
              var v_502 = arg_501.node;
              v_487.graph.resetSelection && v_487.graph.resetSelection(v_502), v_487.selectedNode && v_487.selectedNode.id === v_502.id || v_487.selectNode(v_502);
            }), this.graph.on("node:click", function (arg_505) {
              var v_506 = arg_505.node;
              v_487.selectedNode && v_487.selectedNode.id === v_506.id || v_487.selectNode(v_506);
            }), this.graph.on("edge:click", function (arg_509) {
              var v_510 = arg_509.edge;
              v_487.selectedNode = null, v_487.selectedEdge = v_510, v_487.propertiesVisible = !0, v_487.$nextTick(function () {
                return v_487.updateNodeActionPosition();
              });
            }), this.graph.on("blank:click", function () {
              return v_487.clearGraphSelection();
            }), this.graph.on("node:moved", function () {
              return v_487.updateNodeActionPosition();
            }), this.graph.on("node:change:position", function () {
              return v_487.updateNodeActionPosition();
            }), this.graph.on("node:removed", function (arg_513) {
              var v_514 = arg_513.node;
              v_487.selectedNode && v_487.selectedNode.id === v_514.id && v_487.clearGraphSelection();
            }), this.graph.on("scale", function () {
              return v_487.updateNodeActionPosition();
            }), this.graph.on("translate", function () {
              return v_487.updateNodeActionPosition();
            }), this.graph.on("edge:connected", function (arg_517) {
              var v_518 = arg_517.edge,
                v_519 = v_487.graph.getCellById(v_518.getSourceCellId()),
                v_520 = v_519 && (v_519.getData() || {});
              if (v_520 && "ec" === v_520.componentKind) v_487.ensureEndpointEdgeRouter(v_518);else {
                var v_521 = v_520 && v_520.relationTypes;
                v_487.updateEdgeLabel(v_518, v_521 && v_521.length ? v_521[0] : "Success");
              }
            });
          },
          loadComponents: function () {
            var v_527 = this;
            return Object(v_25.a)(Object(v_24.a)().mark(function v_529() {
              var v_530;
              return Object(v_24.a)().wrap(function (arg_533) {
                for (;;) switch (arg_533.prev = arg_533.next) {
                  case 0:
                    return arg_533.prev = 0, arg_533.next = 3, Object(v_29.d)();
                  case 3:
                    v_530 = arg_533.sent, v_527.components = v_530.data.data || [], v_527.catalogCategories.some(function (arg_535) {
                      return arg_535.category === v_527.selectedCategory;
                    }) || (v_527.selectedCategory = v_527.catalogCategories[0] && v_527.catalogCategories[0].category || "other"), arg_533.next = 11;
                    break;
                  case 8:
                    arg_533.prev = 8, arg_533.t0 = arg_533.catch(0), v_527.$message.error(v_527.$t("FlowManager.componentsFailed"));
                  case 11:
                  case "end":
                    return arg_533.stop();
                }
              }, v_529, null, [[0, 8]]);
            }))();
          },
          refresh: function () {
            var v_537 = this;
            return Object(v_25.a)(Object(v_24.a)().mark(function v_539() {
              var v_540;
              return Object(v_24.a)().wrap(function (arg_543) {
                for (;;) switch (arg_543.prev = arg_543.next) {
                  case 0:
                    return v_537.loading = !0, arg_543.prev = 1, arg_543.next = 4, Object(v_29.e)();
                  case 4:
                    v_540 = arg_543.sent, v_537.flows = v_540.data.data || [];
                  case 6:
                    return arg_543.prev = 6, v_537.loading = !1, arg_543.finish(6);
                  case 9:
                  case "end":
                    return arg_543.stop();
                }
              }, v_539, null, [[1,, 6, 9]]);
            }))();
          },
          showEditor: function (arg_545) {
            var v_546 = this;
            this.editorVisible = !0, this.$nextTick(function () {
              v_546.graph || v_546.initGraph(), arg_545(), v_546.resizeGraph();
            });
          },
          resizeGraph: function () {
            var v_549 = this;
            this.$nextTick(function () {
              v_549.graph && v_549.$refs.graph && (v_549.graph.resize(v_549.$refs.graph.clientWidth, v_549.$refs.graph.clientHeight), v_549.updateNodeActionPosition());
            });
          },
          togglePalette: function () {
            this.paletteCollapsed = !this.paletteCollapsed, this.resizeGraph();
          },
          toggleProperties: function () {
            this.propertiesVisible = !this.propertiesVisible, this.resizeGraph();
          },
          selectCategory: function (arg_551) {
            this.selectedCategory = arg_551, this.paletteSearch = "";
          },
          closeEditor: function () {
            if (this.clearDebugPlayback(), this.standaloneDesigner) return window.opener && !window.opener.closed ? void window.close() : void this.$router.push({
              name: "FlowManager"
            });
            this.graph && (this.graph.dispose(), this.graph = null), this.editorVisible = !1, this.current = null, this.selectedNode = null, this.selectedEdge = null, this.refresh();
          },
          newFlow: function () {
            this.standaloneDesigner ? this.createNewFlow() : this.openDesigner("new");
          },
          createNewFlow: function () {
            var v_553 = this;
            this.showEditor(function () {
              v_553.current = {
                FlowUuid: "",
                Name: v_553.$t("FlowManager.newFlowName"),
                Description: "",
                Status: 0,
                Version: 0
              }, v_553.clearDebugPlayback(), v_553.graph.clearCells(), v_553.selectedNode = null, v_553.propertiesVisible = !1, v_553.addInput(180, 180);
            });
          },
          openFlow: function (arg_555) {
            if (this.standaloneDesigner) return this.loadFlow(arg_555);
            this.openDesigner(arg_555.FlowUuid);
          },
          loadFlow: function (arg_557) {
            var v_558 = this;
            return Object(v_25.a)(Object(v_24.a)().mark(function v_561() {
              var v_562;
              return Object(v_24.a)().wrap(function (arg_565) {
                for (;;) switch (arg_565.prev = arg_565.next) {
                  case 0:
                    return arg_565.next = 2, Object(v_29.c)(arg_557.FlowUuid);
                  case 2:
                    v_562 = arg_565.sent, v_558.showEditor(function () {
                      v_558.current = v_562.data.data, v_558.loadDSL(v_558.current.DraftJSON), v_558.selectedNode = null, v_558.propertiesVisible = !1;
                    });
                  case 4:
                  case "end":
                    return arg_565.stop();
                }
              }, v_561);
            }))();
          },
          openDesigner: function (arg_567) {
            var v_568 = this.$router.resolve({
              name: "FlowDesigner",
              params: {
                flowUuid: arg_567 || "new"
              }
            });
            window.open(v_568.href, "_blank") || (window.location.href = v_568.href);
          },
          openHelp: function () {
            var v_571 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
              v_572 = this.$router.resolve({
                name: "FlowDesignerHelp",
                query: v_571 ? {
                  component: v_571
                } : {}
              });
            window.open(v_572.href, "_blank") || (window.location.href = v_572.href);
          },
          openDebug: function () {
            var v_575 = this;
            return Object(v_25.a)(Object(v_24.a)().mark(function v_577() {
              return Object(v_24.a)().wrap(function (arg_579) {
                for (;;) switch (arg_579.prev = arg_579.next) {
                  case 0:
                    return v_575.debugVisible = !0, v_575.debugTrace = "debug-".concat(Date.now()), v_575.debugStatus = "", v_575.debugEvents = [], v_575.debugResponse = null, v_575.clearDebugPlayback(), arg_579.next = 8, v_575.refreshDebugInputs();
                  case 8:
                    v_575.debugVisible && v_575.startDebugRealtimeListener();
                  case 9:
                  case "end":
                    return arg_579.stop();
                }
              }, v_577);
            }))();
          },
          closeDebug: function () {
            this.debugging || (this.debugVisible = !1, this.stopDebugRealtimeListener());
          },
          startDebugRealtimeListener: function () {
            this.$EventBus && (this.$EventBus.$off("readDataPush", this.handleDebugRealtimePush), this.$EventBus.$off("RealAlarm", this.handleDebugRealtimeAlarm), this.$EventBus.$on("readDataPush", this.handleDebugRealtimePush), this.$EventBus.$on("RealAlarm", this.handleDebugRealtimeAlarm));
          },
          stopDebugRealtimeListener: function () {
            this.$EventBus && (this.$EventBus.$off("readDataPush", this.handleDebugRealtimePush), this.$EventBus.$off("RealAlarm", this.handleDebugRealtimeAlarm));
          },
          handleDebugRealtimePush: function (arg_581) {
            var v_582 = this,
              v_583 = arg_581 && (arg_581.DeviceUuid || arg_581.deviceUuid),
              v_584 = arg_581 && (arg_581.Data || arg_581.data);
            if (v_583 && Array.isArray(v_584) && this.debugInputs.length) {
              var v_585 = this.formatDateTime(new Date());
              this.debugInputs = this.debugInputs.map(function (arg_591) {
                if (arg_591.deviceUuid !== v_583) return arg_591;
                var v_592 = v_584.find(function (arg_597) {
                  return (arg_597 && (arg_597.ModelDataUuid || arg_597.modelDataUuid || arg_597.Uuid || arg_597.uuid)) === arg_591.dataUuid || arg_597 && (arg_597.Uuid === arg_591.dataUuid || arg_597.uuid === arg_591.dataUuid);
                });
                if (!v_592) return arg_591;
                var v_593 = Object.prototype.hasOwnProperty.call(v_592, "Value") ? v_592.Value : v_592.value;
                return Object(v_23.a)(Object(v_23.a)({}, arg_591), {}, {
                  value: v_582.normalizeRealtimeValue(v_593),
                  rawValue: v_593,
                  updatedAt: v_585,
                  available: !0,
                  error: ""
                });
              });
            }
          },
          handleDebugRealtimeAlarm: function (arg_599) {
            var v_600 = this,
              v_601 = arg_599 && (arg_599.DeviceUuid || arg_599.deviceUuid),
              v_602 = arg_599 && (arg_599.ModelDataUuid || arg_599.modelDataUuid || arg_599.DataUuid || arg_599.dataUuid);
            v_601 && v_602 && this.debugInputs.length && (this.debugInputs = this.debugInputs.map(function (arg_607) {
              if ("alarm" !== arg_607.sourceType || arg_607.deviceUuid !== v_601 || arg_607.dataUuid !== v_602) return arg_607;
              var v_608 = v_600.alarmDebugPayload(arg_599, arg_607);
              return Object(v_23.a)(Object(v_23.a)({}, arg_607), {}, {
                deviceName: v_608.deviceName || arg_607.deviceName,
                dataName: v_608.dataName || arg_607.dataName,
                value: v_600.normalizeRealtimeValue(v_608.realValue),
                rawValue: v_608.realValue,
                updatedAt: v_608.happenTime || v_600.formatDateTime(new Date()),
                available: !0,
                eventPayload: v_608,
                error: ""
              });
            }));
          },
          alarmDebugPayload: function (arg_611, arg_612, arg_613) {
            var v_614 = function (arg_623, arg_624) {
                var v_625 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
                return arg_611 && Object.prototype.hasOwnProperty.call(arg_611, arg_623) ? arg_611[arg_623] : arg_611 && Object.prototype.hasOwnProperty.call(arg_611, arg_624) ? arg_611[arg_624] : v_625;
              },
              v_615 = v_614("ModelDataUuid", "modelDataUuid", v_614("DataUuid", "dataUuid", arg_612.dataUuid)),
              v_616 = v_614("RealValue", "realValue", null == arg_613 ? "" : arg_613);
            return {
              deviceUuid: v_614("DeviceUuid", "deviceUuid", arg_612.deviceUuid),
              deviceName: v_614("DeviceName", "deviceName", arg_612.deviceName || ""),
              dataUuid: v_615,
              dataName: v_614("DataName", "dataName", arg_612.dataName || ""),
              value: String(v_614("Value", "value", "1")),
              alarmId: v_614("ID", "id", v_614("AlarmID", "alarmId", 0)),
              alarmLevel: v_614("AlarmLevel", "alarmLevel", 0),
              alarmMessage: v_614("AlarmMessage", "alarmMessage", ""),
              alarmClearMessage: v_614("AlarmClearMessage", "alarmClearMessage", ""),
              realValue: null == v_616 ? "" : String(v_616),
              happenTime: v_614("HappenTime", "happenTime", "")
            };
          },
          debugInputBindings: function () {
            var v_629 = this;
            if (!this.graph) return [];
            var v_630 = [];
            return this.graph.getNodes().forEach(function (arg_633) {
              var v_634 = arg_633.getData() || {},
                v_635 = v_634.configuration || {},
                v_636 = Array.isArray(v_635.dataUuids) ? v_635.dataUuids : v_635.dataUuid ? [v_635.dataUuid] : [],
                v_637 = v_634.additionalInfo || {},
                v_638 = v_637.deviceDataBinding || v_637.deviceOutputBinding || {};
              if (["ism/historyData", "ism/historyAlarm", "ism/historyStats"].includes(v_634.type)) {
                if ((v_629.graph.getIncomingEdges(arg_633) || []).length || !v_635.deviceUuid || !v_636.filter(Boolean).length) return;
                v_630.push({
                  key: "".concat(arg_633.id, ":").concat(v_635.deviceUuid, ":query"),
                  nodeId: arg_633.id,
                  sourceType: "ism/historyAlarm" === v_634.type ? "historyAlarm" : "ism/historyStats" === v_634.type ? "historyStats" : "historyData",
                  deviceUuid: v_635.deviceUuid,
                  deviceName: v_638.deviceName || "",
                  dataUuid: v_636.filter(Boolean)[0],
                  dataUuids: v_636.filter(Boolean),
                  dataName: (v_638.dataPoints || []).map(function (arg_645) {
                    return arg_645 && arg_645.dataName;
                  }).filter(Boolean).join("、"),
                  unit: "",
                  queryConfiguration: Object(v_23.a)({}, v_635)
                });
              } else "ism/deviceStatusInput" === v_634.type && v_635.deviceUuid ? v_630.push({
                key: "".concat(arg_633.id, ":").concat(v_635.deviceUuid, ":status"),
                nodeId: arg_633.id,
                sourceType: "status",
                deviceUuid: v_635.deviceUuid,
                deviceName: v_638.deviceName || "",
                dataUuid: "device-status",
                dataName: v_629.$t("FlowManager.deviceStatusSource"),
                unit: ""
              }) : ["ism/deviceInput", "ism/realtimeAlarm", "ism/staleDetector"].includes(v_634.type) && v_636.filter(Boolean).forEach(function (arg_647) {
                var v_648 = (v_638.dataPoints || []).find(function (arg_651) {
                  return arg_651 && arg_651.dataUuid === arg_647;
                }) || {};
                v_630.push({
                  key: "".concat(arg_633.id, ":").concat(v_635.deviceUuid, ":").concat(arg_647),
                  nodeId: arg_633.id,
                  sourceType: "ism/realtimeAlarm" === v_634.type ? "alarm" : "ism/staleDetector" === v_634.type ? "stale" : "device",
                  deviceUuid: v_635.deviceUuid,
                  deviceName: v_638.deviceName || "",
                  dataUuid: arg_647,
                  dataName: v_648.dataName || (1 === v_636.length ? v_638.dataName : "") || "",
                  unit: v_648.unit || (1 === v_636.length ? v_638.unit : "") || ""
                });
              });
            }), v_630.filter(function (arg_653) {
              return arg_653.deviceUuid && arg_653.dataUuid;
            });
          },
          refreshDebugInputs: function () {
            var v_655 = this;
            return Object(v_25.a)(Object(v_24.a)().mark(function v_657() {
              var v_658, v_659, v_660, v_661, v_662, v_663, v_664, v_665, v_666, v_667, v_668, v_669, v_670;
              return Object(v_24.a)().wrap(function (arg_685) {
                for (;;) switch (arg_685.prev = arg_685.next) {
                  case 0:
                    if (!v_655.debugInputLoading) {
                      arg_685.next = 2;
                      break;
                    }
                    return arg_685.abrupt("return");
                  case 2:
                    if ((v_658 = v_655.debugInputBindings()).length) {
                      arg_685.next = 7;
                      break;
                    }
                    return v_655.debugInputs = [], v_655.debugInputKey = "", arg_685.abrupt("return");
                  case 7:
                    if (v_659 = v_655.debugInputKey, v_655.debugInputLoading = !0, arg_685.prev = 9, v_655.outputDeviceTree.length) {
                      arg_685.next = 13;
                      break;
                    }
                    return arg_685.next = 13, v_655.loadOutputDeviceTree();
                  case 13:
                    return v_660 = {}, v_661 = v_658.filter(function (arg_687) {
                      return ["device", "alarm"].includes(arg_687.sourceType);
                    }), arg_685.next = 17, Promise.all(Object(v_26.a)(new Set(v_661.map(function (arg_689) {
                      return arg_689.deviceUuid;
                    }))).map(function () {
                      var v_691 = Object(v_25.a)(Object(v_24.a)().mark(function v_694(arg_693) {
                        var v_695, v_696, v_697, v_698, v_699;
                        return Object(v_24.a)().wrap(function (arg_707) {
                          for (;;) switch (arg_707.prev = arg_707.next) {
                            case 0:
                              return v_695 = v_655.findOutputDevice(v_655.outputDeviceTree, arg_693), v_696 = v_695 && v_695.value || {}, arg_707.prev = 2, arg_707.next = 5, Object(v_30.k)({
                                uuid: arg_693,
                                IsRemoveGW: Boolean(v_696.IsRemoteGw),
                                ProjectUuid: v_696.ProjectUUID || ""
                              });
                            case 5:
                              v_697 = arg_707.sent, v_698 = v_697.data && 0 === v_697.data.code, v_660[arg_693] = {
                                device: v_695,
                                data: v_698 && v_697.data.realData || [],
                                error: v_698 ? "" : v_697.data && v_697.data.msg || v_655.$t("FlowManager.realtimeReadFailed")
                              }, arg_707.next = 14;
                              break;
                            case 10:
                              arg_707.prev = 10, arg_707.t0 = arg_707.catch(2), v_699 = arg_707.t0.response && arg_707.t0.response.data, v_660[arg_693] = {
                                device: v_695,
                                data: [],
                                error: v_699 && v_699.msg || arg_707.t0.message || v_655.$t("FlowManager.realtimeReadFailed")
                              };
                            case 14:
                            case "end":
                              return arg_707.stop();
                          }
                        }, v_694, null, [[2, 10]]);
                      }));
                      return function (arg_709) {
                        return v_691.apply(this, arguments);
                      };
                    }()));
                  case 17:
                    if (v_662 = v_658.filter(function (arg_711) {
                      return "alarm" === arg_711.sourceType;
                    }), v_663 = [], v_664 = "", !v_662.length) {
                      arg_685.next = 32;
                      break;
                    }
                    return arg_685.prev = 21, arg_685.next = 24, Object(v_31.e)({
                      deviceList: Object(v_26.a)(new Set(v_662.map(function (arg_713) {
                        return arg_713.deviceUuid;
                      }))),
                      dataList: Object(v_26.a)(new Set(v_662.map(function (arg_715) {
                        return arg_715.dataUuid;
                      })))
                    });
                  case 24:
                    (v_665 = arg_685.sent).data && 0 === v_665.data.code ? v_663 = v_665.data.list || [] : v_664 = v_665.data && v_665.data.msg || v_655.$t("FlowManager.alarmReadFailed"), arg_685.next = 32;
                    break;
                  case 28:
                    arg_685.prev = 28, arg_685.t0 = arg_685.catch(21), v_666 = arg_685.t0.response && arg_685.t0.response.data, v_664 = v_666 && v_666.msg || arg_685.t0.message || v_655.$t("FlowManager.alarmReadFailed");
                  case 32:
                    v_655.debugInputs = v_658.map(function (arg_717) {
                      if (["historyData", "historyAlarm", "historyStats"].includes(arg_717.sourceType)) {
                        var v_718 = v_655.findOutputDevice(v_655.outputDeviceTree, arg_717.deviceUuid);
                        return Object(v_23.a)(Object(v_23.a)({}, arg_717), {}, {
                          deviceName: arg_717.deviceName || v_718 && v_718.text || arg_717.deviceUuid,
                          dataName: arg_717.dataName || v_655.$t("FlowManager.selectedDataPoints", {
                            count: arg_717.dataUuids.length
                          }),
                          value: v_655.$t("FlowManager.queryOnExecution"),
                          rawValue: null,
                          updatedAt: v_655.$t("FlowManager.queryUsesCurrentTime"),
                          available: !0,
                          eventPayload: {},
                          error: ""
                        });
                      }
                      if (["status", "stale"].includes(arg_717.sourceType)) {
                        var v_719 = v_655.findOutputDevice(v_655.outputDeviceTree, arg_717.deviceUuid),
                          v_720 = arg_717.deviceName || v_719 && v_719.text || arg_717.deviceUuid,
                          v_721 = "status" === arg_717.sourceType ? {
                            deviceUuid: arg_717.deviceUuid,
                            deviceName: v_720,
                            status: "online",
                            statusCode: 1
                          } : {
                            deviceUuid: arg_717.deviceUuid,
                            deviceName: v_720,
                            dataUuid: arg_717.dataUuid,
                            dataName: arg_717.dataName,
                            status: "stale"
                          };
                        return Object(v_23.a)(Object(v_23.a)({}, arg_717), {}, {
                          deviceName: v_720,
                          value: "status" === arg_717.sourceType ? "online" : "stale",
                          rawValue: null,
                          updatedAt: v_655.$t("FlowManager.queryUsesCurrentTime"),
                          available: !0,
                          eventPayload: v_721,
                          error: ""
                        });
                      }
                      var v_722 = v_660[arg_717.deviceUuid] || {
                          data: []
                        },
                        v_723 = v_722.data.find(function (arg_739) {
                          return arg_739.mduid === arg_717.dataUuid || arg_739.uuid === arg_717.dataUuid || arg_739.ModelDataUuid === arg_717.dataUuid;
                        }) || null,
                        v_724 = v_723 && Object.prototype.hasOwnProperty.call(v_723, "value") ? v_723.value : v_723 && v_723.Value,
                        v_725 = "alarm" === arg_717.sourceType && v_663.find(function (arg_741) {
                          var v_742 = arg_741.DeviceUuid || arg_741.deviceUuid,
                            v_743 = arg_741.ModelDataUuid || arg_741.modelDataUuid || arg_741.DataUuid || arg_741.dataUuid;
                          return v_742 === arg_717.deviceUuid && v_743 === arg_717.dataUuid;
                        }) || null,
                        v_726 = v_725 ? v_655.alarmDebugPayload(v_725, arg_717, v_724) : null,
                        v_727 = "alarm" === arg_717.sourceType ? Boolean(v_725) : Boolean(v_723);
                      return Object(v_23.a)(Object(v_23.a)({}, arg_717), {}, {
                        deviceName: arg_717.deviceName || v_722.device && v_722.device.text || arg_717.deviceUuid,
                        dataName: v_723 && (v_723.name || v_723.DataName) || arg_717.dataName || arg_717.dataUuid,
                        unit: v_723 && (v_723.unit || v_723.Unit) || arg_717.unit || "",
                        value: v_723 ? v_655.normalizeRealtimeValue(v_724) : v_726 ? v_655.normalizeRealtimeValue(v_726.realValue) : null,
                        rawValue: v_723 ? v_724 : null,
                        updatedAt: v_726 ? v_726.happenTime : v_723 && (v_723.UpdatedAt || v_723.updatedAt || v_723.UpdateTime) || "",
                        available: v_727,
                        eventPayload: v_726,
                        error: "alarm" === arg_717.sourceType ? v_664 || (v_725 ? "" : v_655.$t("FlowManager.noActiveAlarm")) : v_722.error || ""
                      });
                    }), v_667 = v_655.debugInputs.find(function (arg_747) {
                      return arg_747.key === v_659 && arg_747.available;
                    }), v_668 = v_655.debugInputs.find(function (arg_749) {
                      return arg_749.available;
                    }), v_655.debugInputKey = (v_667 || v_668 || v_655.debugInputs[0] || {}).key || "", arg_685.next = 44;
                    break;
                  case 38:
                    arg_685.prev = 38, arg_685.t1 = arg_685.catch(9), v_669 = arg_685.t1.response && arg_685.t1.response.data, v_670 = v_669 && v_669.msg || arg_685.t1.message || v_655.$t("FlowManager.realtimeReadFailed"), v_655.debugInputs = v_658.map(function (arg_751) {
                      return Object(v_23.a)(Object(v_23.a)({}, arg_751), {}, {
                        value: null,
                        rawValue: null,
                        updatedAt: "",
                        available: !1,
                        error: v_670
                      });
                    }), v_655.debugInputKey = (v_655.debugInputs[0] || {}).key || "";
                  case 44:
                    return arg_685.prev = 44, v_655.debugInputLoading = !1, arg_685.finish(44);
                  case 47:
                  case "end":
                    return arg_685.stop();
                }
              }, v_657, null, [[9, 38, 44, 47], [21, 28]]);
            }))();
          },
          normalizeRealtimeValue: function (arg_753) {
            if ("string" != typeof arg_753) return arg_753;
            var v_754 = arg_753.trim();
            return "true" === v_754 || "false" !== v_754 && (/^-?\d+$/.test(v_754) ? Number.parseInt(v_754, 10) : /^-?(?:\d+\.\d*|\d*\.\d+)(?:e[+-]?\d+)?$/i.test(v_754) ? Number.parseFloat(v_754) : arg_753);
          },
          debugInputLabel: function (arg_757) {
            var v_758 = "".concat(arg_757.deviceName || arg_757.deviceUuid, " / ").concat(arg_757.dataName || arg_757.dataUuid),
              v_759 = {
                alarm: "realtimeAlarmSource",
                historyData: "historyDataSource",
                historyAlarm: "historyAlarmSource",
                historyStats: "historyStatsSource",
                status: "deviceStatusSource",
                stale: "staleSource"
              }[arg_757.sourceType] || "deviceDataSource",
              v_760 = this.$t("FlowManager.".concat(v_759));
            return arg_757.available ? "[".concat(v_760, "] ").concat(v_758, " = ").concat(this.displayRealtimeValue(arg_757)).concat(arg_757.unit ? " ".concat(arg_757.unit) : "") : "[".concat(v_760, "] ").concat(v_758, " (").concat(arg_757.error || this.$t("FlowManager.realtimeUnavailable"), ")");
          },
          displayRealtimeValue: function (arg_765) {
            return arg_765 && arg_765.available ? null === arg_765.value ? "null" : "object" === Object(v_27.a)(arg_765.value) ? this.formatDebugValue(arg_765.value) : String(arg_765.value) : "-";
          },
          debugInputValueLabel: function (arg_767) {
            return this.$t(["historyData", "historyAlarm", "historyStats"].includes(arg_767 && arg_767.sourceType) ? "FlowManager.realtimeInput" : "FlowManager.currentValue");
          },
          realtimeDebugRequest: function () {
            var v_769 = arguments,
              v_770 = this;
            return Object(v_25.a)(Object(v_24.a)().mark(function v_773() {
              var v_774, v_775, v_776, v_777, v_778, v_779;
              return Object(v_24.a)().wrap(function (arg_787) {
                for (;;) switch (arg_787.prev = arg_787.next) {
                  case 0:
                    return v_774 = v_769.length > 0 && void 0 !== v_769[0] ? v_769[0] : "debug", arg_787.next = 3, v_770.refreshDebugInputs();
                  case 3:
                    if (v_775 = v_770.debugSelectedInput) {
                      arg_787.next = 7;
                      break;
                    }
                    return v_770.$message.warning(v_770.$t("FlowManager.noConfiguredRealtimeInput")), arg_787.abrupt("return", null);
                  case 7:
                    if (v_775.available) {
                      arg_787.next = 10;
                      break;
                    }
                    return v_770.$message.error(v_775.error || v_770.$t("FlowManager.realtimeUnavailable")), arg_787.abrupt("return", null);
                  case 10:
                    return v_776 = "".concat(v_774, "-").concat(v_775.dataUuid, "-").concat(Date.now()), v_770.debugTrace = v_776, v_777 = ["historyData", "historyAlarm", "historyStats"].includes(v_775.sourceType), v_778 = ["status", "stale"].includes(v_775.sourceType), v_779 = {
                      msgType: "alarm" === v_775.sourceType ? "ISM_REALTIME_ALARM" : v_777 ? "ISM_CONFIGURED_QUERY" : "status" === v_775.sourceType ? "ISM_DEVICE_STATUS" : "stale" === v_775.sourceType ? "ISM_DATA_STALE" : "ISM_DEVICE_DATA",
                      traceId: v_776,
                      deviceUuid: v_775.deviceUuid,
                      deviceName: v_775.deviceName || "",
                      dataUuid: v_775.dataUuid,
                      dataName: v_775.dataName || "",
                      value: v_775.value
                    }, ("alarm" === v_775.sourceType || v_777 || v_778) && (v_779.payload = v_775.eventPayload), v_779.startNodeId = v_775.nodeId, arg_787.abrupt("return", v_779);
                  case 18:
                  case "end":
                    return arg_787.stop();
                }
              }, v_773);
            }))();
          },
          aggregateDebugRequests: function (arg_789) {
            var v_790 = this.graph && this.graph.getNodes().some(function (arg_797) {
                return "ism/dataAggregate" === (arg_797.getData() || {}).type;
              }),
              v_791 = this.debugSelectedInput;
            if (!v_790 || !v_791 || !["device", "alarm"].includes(v_791.sourceType)) return [];
            var v_792 = this.debugInputs.filter(function (arg_799) {
              return arg_799.nodeId === v_791.nodeId && arg_799.sourceType === v_791.sourceType && arg_799.available;
            });
            return v_792.length < 2 ? [] : v_792.map(function (arg_801) {
              var v_802 = {
                msgType: "alarm" === arg_801.sourceType ? "ISM_REALTIME_ALARM" : "ISM_DEVICE_DATA",
                traceId: arg_789.traceId,
                deviceUuid: arg_801.deviceUuid,
                deviceName: arg_801.deviceName || "",
                dataUuid: arg_801.dataUuid,
                dataName: arg_801.dataName || "",
                value: arg_801.value,
                startNodeId: arg_801.nodeId
              };
              return "alarm" === arg_801.sourceType && (v_802.payload = arg_801.eventPayload), v_802;
            });
          },
          runDebug: function () {
            var v_805 = this;
            return Object(v_25.a)(Object(v_24.a)().mark(function v_807() {
              var v_808, v_809, v_810, v_811, v_812, v_813, v_814;
              return Object(v_24.a)().wrap(function (arg_823) {
                for (;;) switch (arg_823.prev = arg_823.next) {
                  case 0:
                    if (v_805.current && !v_805.debugging) {
                      arg_823.next = 2;
                      break;
                    }
                    return arg_823.abrupt("return");
                  case 2:
                    return arg_823.next = 4, v_805.realtimeDebugRequest("debug");
                  case 4:
                    if (v_808 = arg_823.sent) {
                      arg_823.next = 7;
                      break;
                    }
                    return arg_823.abrupt("return");
                  case 7:
                    return v_805.debugging = !0, v_805.debugStatus = "", v_805.debugEvents = [], v_805.debugResponse = null, v_805.clearDebugPlayback(), arg_823.prev = 12, v_809 = v_805.aggregateDebugRequests(v_808), arg_823.next = 16, Object(v_29.h)(v_805.current.FlowUuid || "", v_808, v_805.buildDSL(), v_809);
                  case 16:
                    v_810 = arg_823.sent, v_811 = v_810.data || {}, v_812 = v_811.data || {}, v_805.debugEvents = Array.isArray(v_812.events) ? v_812.events : [], 0 === v_811.code ? (v_813 = v_805.debugEvents.slice().reverse().find(function (arg_825) {
                      return "OUT" === String(arg_825.flowType || "").toUpperCase();
                    }), v_805.debugStatus = "success", v_805.debugResponse = {
                      message: v_811.msg || v_805.$t("FlowManager.debugSuccess"),
                      output: v_813 ? v_805.parseDebugPayload(v_813.messageData) : null,
                      writes: v_812.writes || []
                    }) : (v_805.debugStatus = "failed", v_805.debugResponse = {
                      code: v_811.code,
                      message: v_811.msg || v_805.$t("FlowManager.requestFailed")
                    }), arg_823.next = 28;
                    break;
                  case 23:
                    arg_823.prev = 23, arg_823.t0 = arg_823.catch(12), v_814 = arg_823.t0.response && arg_823.t0.response.data, v_805.debugStatus = "failed", v_805.debugResponse = {
                      message: v_814 && v_814.msg || arg_823.t0.message || v_805.$t("FlowManager.requestFailed")
                    };
                  case 28:
                    return arg_823.prev = 28, v_805.debugging = !1, v_805.startDebugPlayback(), arg_823.finish(28);
                  case 32:
                  case "end":
                    return arg_823.stop();
                }
              }, v_807, null, [[12, 23, 28, 32]]);
            }))();
          },
          parseDebugPayload: function (arg_827) {
            if (null == arg_827 || "" === arg_827) return null == arg_827 ? null : arg_827;
            if ("string" != typeof arg_827) return arg_827;
            try {
              return JSON.parse(arg_827);
            } catch (v_829) {
              return arg_827;
            }
          },
          formatDebugPayload: function (arg_831) {
            return null == arg_831 || "" === arg_831 ? this.$t("FlowManager.noData") : this.formatDebugValue(this.parseDebugPayload(arg_831));
          },
          formatDebugValue: function (arg_833) {
            try {
              return JSON.stringify(arg_833, null, 2);
            } catch (v_835) {
              return String(null == arg_833 ? "" : arg_833);
            }
          },
          debugNodeData: function (arg_837) {
            var v_838 = this.graph && this.graph.getCellById(arg_837);
            return v_838 && v_838.isNode && v_838.isNode() && v_838.getData() || {};
          },
          debugNodeName: function (arg_841) {
            return this.debugNodeData(arg_841).name || arg_841 || this.$t("FlowManager.unknownNode");
          },
          debugNodeType: function (arg_843) {
            return this.debugNodeData(arg_843).type || "";
          },
          debugDuration: function (arg_845) {
            return arg_845.input && arg_845.output && arg_845.input.timestamp && arg_845.output.timestamp ? Math.max(0, arg_845.output.timestamp - arg_845.input.timestamp) : null;
          },
          debugTraceIcon: function (arg_847) {
            return arg_847.error ? "close-circle" : arg_847.output ? "check-circle" : "loading";
          },
          debugTraceClass: function (arg_849) {
            return arg_849.error ? "debug-trace-error" : arg_849.output ? "debug-trace-success" : "debug-trace-running";
          },
          debugRelationColor: function (arg_851, arg_852) {
            return arg_852 || ["Failure", "False"].includes(arg_851) ? "red" : ["Success", "True"].includes(arg_851) ? "green" : "blue";
          },
          buildDebugPlaybackSteps: function () {
            var v_855 = this;
            if (!this.graph) return [];
            var v_856 = [];
            return this.debugTraceGroups.forEach(function (arg_859) {
              var v_860 = arg_859.relation || "",
                v_861 = {
                  nodeId: arg_859.nodeId,
                  relation: v_860,
                  error: arg_859.error || ""
                };
              if (v_856.push(Object(v_23.a)(Object(v_23.a)({}, v_861), {}, {
                type: "node"
              })), v_860) {
                var v_862 = v_855.graph.getEdges().filter(function (arg_867) {
                  return arg_867.getSourceCellId() === arg_859.nodeId && ((arg_867.getData() || {}).relation || "Success") === v_860;
                }).map(function (arg_869) {
                  return arg_869.id;
                });
                v_862.length && v_856.push(Object(v_23.a)(Object(v_23.a)({}, v_861), {}, {
                  type: "route",
                  edgeIds: v_862
                }));
              }
            }), v_856;
          },
          debugPlaybackColor: function (arg_871) {
            return arg_871 ? arg_871.error || "Failure" === arg_871.relation ? "#f5222d" : "Pending" === arg_871.relation ? "#d48806" : ["Success", "True"].includes(arg_871.relation) ? "#52c41a" : "#1677ff" : "#1677ff";
          },
          debugCellView: function (arg_873) {
            return this.graph && arg_873 && this.graph.findViewByCell ? this.graph.findViewByCell(arg_873) : null;
          },
          clearDebugPlaybackClasses: function () {
            var v_875 = this;
            this.graph && (this.graph.getNodes().forEach(function (arg_877) {
              var v_878 = v_875.debugCellView(arg_877);
              v_878 && v_878.removeClass(["flow-debug-node-current", "flow-debug-node-waiting", "flow-debug-node-error", "flow-debug-playback-paused"]);
            }), this.graph.getEdges().forEach(function (arg_881) {
              var v_882 = v_875.debugCellView(arg_881);
              v_882 && v_882.removeClass(["flow-debug-edge-current", "flow-debug-playback-paused"]);
            }));
          },
          resetDebugPlaybackVisuals: function () {
            var v_885 = this;
            this.graph && (this.clearDebugPlaybackClasses(), this.graph.getNodes().forEach(function (arg_887) {
              var v_888 = arg_887.getData() || {},
                v_889 = v_885.components.find(function (arg_895) {
                  return arg_895.type === v_888.type;
                }) || {},
                v_890 = v_885.nodeColor(v_885.componentCategory(v_889), v_888.type);
              arg_887.attr("body/stroke", v_890.stroke), arg_887.attr("body/strokeWidth", 1);
            }), this.graph.getEdges().forEach(function (arg_897) {
              arg_897.attr("line/stroke", "#909090"), arg_897.attr("line/strokeWidth", 2), arg_897.attr("line/strokeDasharray", ""), arg_897.attr("line/targetMarker/fill", "#909090"), arg_897.attr("line/targetMarker/stroke", "#909090");
            }), this.debugPlaybackActiveEdges = []);
          },
          stopDebugPlaybackTimer: function () {
            this.debugPlaybackTimer && (window.clearTimeout(this.debugPlaybackTimer), this.debugPlaybackTimer = null);
          },
          startDebugPlayback: function () {
            this.stopDebugPlaybackTimer(), this.resetDebugPlaybackVisuals(), this.debugPlaybackSteps = this.buildDebugPlaybackSteps(), this.debugPlaybackIndex = -1, this.debugPlaybackSteps.length ? (this.debugPlaybackState = "playing", this.playNextDebugStep()) : this.debugPlaybackState = "idle";
          },
          playNextDebugStep: function () {
            var v_899 = this;
            if (this.stopDebugPlaybackTimer(), "playing" === this.debugPlaybackState) {
              this.debugPlaybackIndex >= 0 && this.settleDebugPlaybackStep(this.debugPlaybackSteps[this.debugPlaybackIndex]);
              var v_900 = this.debugPlaybackIndex + 1;
              v_900 >= this.debugPlaybackSteps.length ? this.debugPlaybackState = "completed" : (this.debugPlaybackIndex = v_900, this.applyDebugPlaybackStep(this.debugPlaybackSteps[v_900]), this.debugPlaybackTimer = window.setTimeout(function () {
                return v_899.playNextDebugStep();
              }, 850));
            }
          },
          applyDebugPlaybackStep: function (arg_903) {
            var v_904 = this;
            if (this.graph && arg_903) {
              var v_905 = this.debugPlaybackColor(arg_903),
                v_906 = this.graph.getCellById(arg_903.nodeId);
              if (v_906 && v_906.isNode && v_906.isNode()) {
                v_906.attr("body/stroke", v_905), v_906.attr("body/strokeWidth", 4);
                var v_907 = this.debugCellView(v_906);
                v_907 && (v_907.addClass("flow-debug-node-current"), "Pending" === arg_903.relation && v_907.addClass("flow-debug-node-waiting"), (arg_903.error || "Failure" === arg_903.relation) && v_907.addClass("flow-debug-node-error"));
              }
              "route" === arg_903.type && (this.debugPlaybackActiveEdges = arg_903.edgeIds || [], this.debugPlaybackActiveEdges.forEach(function (arg_913) {
                var v_914 = v_904.graph.getCellById(arg_913);
                if (v_914 && v_914.isEdge && v_914.isEdge()) {
                  v_914.attr("line/stroke", v_905), v_914.attr("line/strokeWidth", 3), v_914.attr("line/strokeDasharray", "9 7"), v_914.attr("line/targetMarker/fill", v_905), v_914.attr("line/targetMarker/stroke", v_905);
                  var v_915 = v_904.debugCellView(v_914);
                  v_915 && v_915.addClass("flow-debug-edge-current");
                }
              }));
            }
          },
          settleDebugPlaybackStep: function (arg_919) {
            var v_920 = this;
            if (this.graph && arg_919) {
              var v_921 = this.debugPlaybackColor(arg_919),
                v_922 = this.graph.getCellById(arg_919.nodeId);
              if (v_922 && v_922.isNode && v_922.isNode()) {
                v_922.attr("body/stroke", v_921), v_922.attr("body/strokeWidth", 3);
                var v_923 = this.debugCellView(v_922);
                v_923 && v_923.removeClass(["flow-debug-node-current", "flow-debug-node-waiting", "flow-debug-node-error"]);
              }
              (arg_919.edgeIds || []).forEach(function (arg_929) {
                var v_930 = v_920.graph.getCellById(arg_929);
                if (v_930 && v_930.isEdge && v_930.isEdge()) {
                  v_930.attr("line/stroke", v_921), v_930.attr("line/strokeWidth", 3), v_930.attr("line/strokeDasharray", "");
                  var v_931 = v_920.debugCellView(v_930);
                  v_931 && v_931.removeClass(["flow-debug-edge-current", "flow-debug-playback-paused"]);
                }
              }), this.debugPlaybackActiveEdges = [];
            }
          },
          setDebugPlaybackPaused: function (arg_935) {
            var v_936 = this,
              v_937 = this.debugPlaybackSteps[this.debugPlaybackIndex];
            if (v_937 && this.graph) {
              var v_938 = this.graph.getCellById(v_937.nodeId),
                v_939 = v_938 && this.debugCellView(v_938);
              v_939 && (arg_935 ? v_939.addClass("flow-debug-playback-paused") : v_939.removeClass("flow-debug-playback-paused")), this.debugPlaybackActiveEdges.forEach(function (arg_945) {
                var v_946 = v_936.graph.getCellById(arg_945);
                if (v_946) {
                  var v_947 = v_936.debugCellView(v_946);
                  v_947 && (arg_935 ? v_947.addClass("flow-debug-playback-paused") : v_947.removeClass("flow-debug-playback-paused"));
                }
              });
            }
          },
          toggleDebugPlayback: function () {
            var v_951 = this;
            if ("playing" === this.debugPlaybackState) return this.debugPlaybackState = "paused", this.stopDebugPlaybackTimer(), void this.setDebugPlaybackPaused(!0);
            "paused" === this.debugPlaybackState && (this.debugPlaybackState = "playing", this.setDebugPlaybackPaused(!1), this.debugPlaybackTimer = window.setTimeout(function () {
              return v_951.playNextDebugStep();
            }, 120));
          },
          replayDebugPlayback: function () {
            this.debugPlaybackSteps.length && (this.stopDebugPlaybackTimer(), this.resetDebugPlaybackVisuals(), this.debugPlaybackIndex = -1, this.debugPlaybackState = "playing", this.playNextDebugStep());
          },
          clearDebugPlayback: function () {
            this.stopDebugPlaybackTimer(), this.resetDebugPlaybackVisuals(), this.debugPlaybackSteps = [], this.debugPlaybackIndex = -1, this.debugPlaybackState = "idle";
          },
          openQuickEdit: function (arg_953) {
            var v_954 = this;
            return Object(v_25.a)(Object(v_24.a)().mark(function v_957() {
              var v_958;
              return Object(v_24.a)().wrap(function (arg_961) {
                for (;;) switch (arg_961.prev = arg_961.next) {
                  case 0:
                    return arg_961.next = 2, Object(v_29.c)(arg_953.FlowUuid);
                  case 2:
                    v_958 = arg_961.sent, v_954.quickEditForm = Object(v_23.a)({}, v_958.data.data), v_954.quickEditVisible = !0;
                  case 5:
                  case "end":
                    return arg_961.stop();
                }
              }, v_957);
            }))();
          },
          saveQuickEdit: function () {
            var v_963 = this;
            return Object(v_25.a)(Object(v_24.a)().mark(function v_965() {
              var v_966;
              return Object(v_24.a)().wrap(function (arg_969) {
                for (;;) switch (arg_969.prev = arg_969.next) {
                  case 0:
                    if (v_963.quickEditForm.Name && v_963.quickEditForm.Name.trim()) {
                      arg_969.next = 2;
                      break;
                    }
                    return arg_969.abrupt("return");
                  case 2:
                    return v_963.quickEditing = !0, arg_969.prev = 3, arg_969.next = 6, Object(v_29.g)(v_963.quickEditForm);
                  case 6:
                    0 === (v_966 = arg_969.sent).data.code ? (v_963.quickEditVisible = !1, v_963.$message.success(v_963.$t("FlowManager.saveDraftSuccess")), v_963.refresh()) : v_963.$message.error(v_966.data.msg || v_963.$t("FlowManager.requestFailed"));
                  case 8:
                    return arg_969.prev = 8, v_963.quickEditing = !1, arg_969.finish(8);
                  case 11:
                  case "end":
                    return arg_969.stop();
                }
              }, v_965, null, [[3,, 8, 11]]);
            }))();
          },
          ports: function () {
            var v_971 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            return {
              groups: {
                in: {
                  position: "left",
                  attrs: {
                    circle: {
                      r: 5,
                      magnet: "passive",
                      stroke: "#9aa8b5",
                      strokeWidth: 1.5,
                      fill: "#fff"
                    }
                  }
                },
                out: {
                  position: "right",
                  attrs: {
                    circle: {
                      r: 5,
                      magnet: !0,
                      stroke: "#0f9d8c",
                      strokeWidth: 1.5,
                      fill: "#fff"
                    }
                  }
                }
              },
              items: [].concat(Object(v_26.a)(v_971.notInput || "ec" === v_971.componentKind ? [] : [{
                id: "in",
                group: "in"
              }]), Object(v_26.a)(v_971.notOutput ? [] : [{
                id: "out",
                group: "out"
              }]))
            };
          },
          addCondition: function () {
            var v_973 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 260,
              v_974 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 220;
            return this.addNode("exprFilter", this.$t("FlowManager.conditionName"), {
              expr: "msg.value > 80"
            }, v_973, v_974);
          },
          addInput: function () {
            var v_977 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 180,
              v_978 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 220;
            return this.addNode("ism/deviceInput", this.$t("FlowManager.inputName"), {
              deviceUuid: "",
              dataUuids: []
            }, v_977, v_978);
          },
          addOutput: function () {
            var v_981 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 520,
              v_982 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 220;
            return this.addNode("ism/deviceOutput", this.$t("FlowManager.outputName"), {
              deviceUuid: "",
              dataUuid: "",
              value: "${msg.value}"
            }, v_981, v_982);
          },
          loadDemo: function () {
            var v_985 = this,
              v_986 = function () {
                v_985.graph.clearCells();
                var v_989 = v_985.addCondition(180, 180),
                  v_990 = v_985.components.find(function (arg_1001) {
                    return "metadataTransform" === arg_1001.type;
                  }) || {},
                  v_991 = v_985.components.find(function (arg_1003) {
                    return "end" === arg_1003.type;
                  }) || {},
                  v_992 = v_985.addNode("metadataTransform", v_985.componentLabel(v_990) || "metadataTransform", {
                    mapping: {
                      alarm: "\"temperature_high\""
                    },
                    isNew: !1
                  }, 450, 120, null, v_990),
                  v_993 = v_985.addNode("end", v_985.$t("FlowManager.demoAlarmEnd"), {}, 720, 120, null, v_991),
                  v_994 = v_985.addNode("end", v_985.$t("FlowManager.demoNormalEnd"), {}, 450, 300, null, v_991);
                v_985.addDemoEdge(v_989, v_992, "True"), v_985.addDemoEdge(v_989, v_994, "False"), v_985.addDemoEdge(v_992, v_993, "Success");
              };
            if (!this.graph.getCells().length) return v_986();
            this.$confirm({
              title: this.$t("FlowManager.demoConfirm"),
              onOk: v_986
            });
          },
          addDemoEdge: function (arg_1005, arg_1006, arg_1007) {
            var v_1008 = this.graph.addEdge({
              source: {
                cell: arg_1005.id,
                port: "out"
              },
              target: {
                cell: arg_1006.id,
                port: "in"
              },
              attrs: {
                line: {
                  stroke: "#909090",
                  strokeWidth: 2,
                  targetMarker: {
                    name: "block",
                    width: 8,
                    height: 6
                  }
                }
              }
            });
            return this.updateEdgeLabel(v_1008, arg_1007), v_1008;
          },
          addCatalogNode: function (arg_1013) {
            var v_1014 = this,
              v_1015 = {};
            return (arg_1013.fields || []).forEach(function (arg_1019) {
              v_1014.hasOfficialDefault(arg_1019.defaultValue) && (v_1015[arg_1019.name] = v_1014.cloneFieldValue(arg_1019.defaultValue));
            }), this.addNode(arg_1013.type, this.componentLabel(arg_1013), v_1015, 220 + 80 * Math.random(), 160 + 100 * Math.random(), null, arg_1013);
          },
          startComponentDrag: function (arg_1021, arg_1022) {
            if (arg_1021.unsafe) return arg_1022.preventDefault();
            this.draggingComponent = arg_1021, arg_1022.dataTransfer.effectAllowed = "copy", arg_1022.dataTransfer.setData("text/plain", arg_1021.type);
          },
          dropComponent: function (arg_1025) {
            var v_1026 = this,
              v_1027 = arg_1025.dataTransfer.getData("text/plain"),
              v_1028 = this.draggingComponent || this.components.find(function (arg_1037) {
                return arg_1037.type === v_1027;
              });
            if (this.draggingComponent = null, v_1028 && !v_1028.unsafe && this.graph) {
              var v_1029 = this.graph.clientToLocal(arg_1025.clientX, arg_1025.clientY),
                v_1030 = {};
              (v_1028.fields || []).forEach(function (arg_1039) {
                v_1026.hasOfficialDefault(arg_1039.defaultValue) && (v_1030[arg_1039.name] = v_1026.cloneFieldValue(arg_1039.defaultValue));
              }), this.addNode(v_1028.type, this.componentLabel(v_1028), v_1030, v_1029.x - 85, v_1029.y - 27, null, v_1028);
            }
          },
          addNode: function (arg_1041, arg_1042, arg_1043, arg_1044, arg_1045, arg_1046, arg_1047, arg_1048) {
            arg_1047 = arg_1047 || this.components.find(function (arg_1061) {
              return arg_1061.type === arg_1041;
            }) || {}, arg_1043 = this.normalizeDataPointConfiguration(arg_1041, arg_1043);
            var v_1049 = this.resolveNodeRelationTypes(arg_1041, arg_1043, arg_1047.relationTypes, arg_1047.relationTypeDynamics),
              v_1050 = this.nodeColor(this.componentCategory(arg_1047), arg_1041);
            return this.graph.addNode({
              id: arg_1046,
              x: arg_1044,
              y: arg_1045,
              width: 184,
              height: 62,
              shape: "rect",
              ports: this.ports(arg_1047),
              attrs: {
                body: {
                  fill: v_1050.fill,
                  stroke: v_1050.stroke,
                  strokeWidth: 1.5,
                  rx: 10,
                  ry: 10
                },
                label: {
                  text: arg_1042,
                  fill: "#21313c",
                  fontSize: 13,
                  fontWeight: 600,
                  refX: 92,
                  refY: 31,
                  textAnchor: "middle",
                  textVerticalAnchor: "middle"
                }
              },
              data: {
                type: arg_1041,
                name: arg_1042,
                configuration: arg_1043,
                fields: arg_1047.fields || [],
                toolOptions: arg_1047.toolOptions || [],
                aiProviders: arg_1047.aiProviders || [],
                aiEmbeddingProviders: arg_1047.aiEmbeddingProviders || [],
                relationTypes: v_1049,
                relationTypeDynamics: Boolean(arg_1047.relationTypeDynamics),
                relationTypeAllowCreate: Boolean(arg_1047.relationTypeAllowCreate),
                relationTypeLabels: arg_1047.relationTypeLabels || {},
                notInput: Boolean(arg_1047.notInput || "ec" === arg_1047.componentKind),
                notOutput: Boolean(arg_1047.notOutput),
                nodeType: arg_1047.nodeType || ("ec" === arg_1047.componentKind ? "endpoint-node" : "simple-node"),
                componentKind: arg_1047.componentKind || "",
                routerForm: arg_1047.routerForm || arg_1047.router || null,
                routers: arg_1047.routers || [],
                additionalInfo: arg_1048 || {}
              }
            });
          },
          selectNode: function (arg_1063) {
            var v_1064 = this;
            this.selectedNode = arg_1063, this.selectedEdge = null;
            var v_1065 = arg_1063.getData(),
              v_1066 = Object(v_23.a)({}, v_1065.configuration || {});
            (v_1065.fields || []).forEach(function (arg_1071) {
              !Object.prototype.hasOwnProperty.call(v_1066, arg_1071.name) && v_1064.hasOfficialDefault(arg_1071.defaultValue) && (v_1066[arg_1071.name] = v_1064.cloneFieldValue(arg_1071.defaultValue));
            }), this.nodeForm = {
              type: v_1065.type,
              name: v_1065.name,
              configuration: v_1066,
              fields: v_1065.fields || [],
              toolOptions: v_1065.toolOptions || [],
              aiProviders: v_1065.aiProviders || [],
              aiEmbeddingProviders: v_1065.aiEmbeddingProviders || [],
              relationTypes: v_1065.relationTypes || [],
              relationTypeDynamics: Boolean(v_1065.relationTypeDynamics),
              relationTypeAllowCreate: Boolean(v_1065.relationTypeAllowCreate),
              relationTypeLabels: v_1065.relationTypeLabels || {},
              componentKind: v_1065.componentKind || "",
              routerForm: JSON.parse(JSON.stringify(v_1065.routerForm || null)),
              routers: JSON.parse(JSON.stringify(v_1065.routers || [])),
              additionalInfo: JSON.parse(JSON.stringify(v_1065.additionalInfo || {}))
            }, this.syncProviderModelOptions(v_1066.provider), JSON.stringify(v_1066) !== JSON.stringify(v_1065.configuration || {}) && arg_1063.setData(Object(v_23.a)(Object(v_23.a)({}, v_1065), {}, {
              configuration: v_1066
            })), this.propertiesVisible = !0, this.$nextTick(function () {
              return v_1064.updateNodeActionPosition();
            });
          },
          updateNodeActionPosition: function () {
            if (this.graph && this.selectedNode && this.$refs.designer) {
              var v_1073 = this.graph.localToClient(this.selectedNode.getBBox()),
                v_1074 = this.$refs.designer.getBoundingClientRect(),
                v_1075 = v_1073.y - v_1074.top >= 52;
              this.nodeActionStyle = {
                visibility: "visible",
                left: "".concat(v_1073.x - v_1074.left + v_1073.width / 2, "px"),
                top: "".concat(v_1075 ? v_1073.y - v_1074.top - 8 : v_1073.y - v_1074.top + v_1073.height + 8, "px"),
                transform: v_1075 ? "translate(-50%, -100%)" : "translate(-50%, 0)"
              };
            } else this.nodeActionStyle = {
              visibility: "hidden"
            };
          },
          editSelectedNode: function () {
            this.selectedNode && (this.propertiesVisible = !0, this.selectNode(this.selectedNode), this.resizeGraph());
          },
          runSelectedNode: function (arg_1079) {
            var v_1080 = this;
            return Object(v_25.a)(Object(v_24.a)().mark(function v_1083() {
              var v_1084, v_1085, v_1086, v_1087;
              return Object(v_24.a)().wrap(function (arg_1093) {
                for (;;) switch (arg_1093.prev = arg_1093.next) {
                  case 0:
                    if (v_1080.current && v_1080.selectedNode && !v_1080.selectedNodeIsEndpoint && !v_1080.nodeExecuting) {
                      arg_1093.next = 2;
                      break;
                    }
                    return arg_1093.abrupt("return");
                  case 2:
                    if (v_1080.validateRequiredFields()) {
                      arg_1093.next = 4;
                      break;
                    }
                    return arg_1093.abrupt("return");
                  case 4:
                    return v_1080.nodeExecuting = !0, v_1080.nodeExecutionMode = arg_1079 ? "only" : "from", arg_1093.prev = 6, arg_1093.next = 9, v_1080.realtimeDebugRequest("node");
                  case 9:
                    if (v_1084 = arg_1093.sent) {
                      arg_1093.next = 12;
                      break;
                    }
                    return arg_1093.abrupt("return");
                  case 12:
                    return v_1085 = Object(v_23.a)(Object(v_23.a)({}, v_1084), {}, {
                      startNodeId: v_1080.selectedNode.id,
                      onlyNode: arg_1079
                    }), arg_1093.next = 15, Object(v_29.h)(v_1080.current.FlowUuid || "", v_1085, v_1080.buildDSL());
                  case 15:
                    0 === (v_1086 = arg_1093.sent).data.code ? v_1080.$message.success(v_1080.$t(arg_1079 ? "FlowManager.runOnlyNodeSuccess" : "FlowManager.runFromNodeSuccess")) : v_1080.$message.error(v_1086.data.msg || v_1080.$t("FlowManager.nodeRunFailed")), arg_1093.next = 23;
                    break;
                  case 19:
                    arg_1093.prev = 19, arg_1093.t0 = arg_1093.catch(6), v_1087 = arg_1093.t0.response && arg_1093.t0.response.data, v_1080.$message.error(v_1087 && v_1087.msg || arg_1093.t0.message || v_1080.$t("FlowManager.nodeRunFailed"));
                  case 23:
                    return arg_1093.prev = 23, v_1080.nodeExecuting = !1, v_1080.nodeExecutionMode = "", arg_1093.finish(23);
                  case 27:
                  case "end":
                    return arg_1093.stop();
                }
              }, v_1083, null, [[6, 19, 23, 27]]);
            }))();
          },
          applyNodeForm: function () {
            if (this.selectedNode) {
              var v_1095 = this.nodeForm,
                v_1096 = v_1095.type,
                v_1097 = v_1095.name,
                v_1098 = v_1095.configuration,
                v_1099 = v_1095.fields,
                v_1100 = v_1095.toolOptions,
                v_1101 = v_1095.aiProviders,
                v_1102 = v_1095.aiEmbeddingProviders,
                v_1103 = v_1095.additionalInfo,
                v_1104 = v_1095.componentKind,
                v_1105 = v_1095.routerForm,
                v_1106 = v_1095.routers,
                v_1107 = v_1095.relationTypeDynamics,
                v_1108 = v_1095.relationTypeAllowCreate,
                v_1109 = v_1095.relationTypeLabels,
                v_1110 = this.selectedNode.getData(),
                v_1111 = this.resolveNodeRelationTypes(v_1096, v_1098, this.nodeForm.relationTypes || v_1110.relationTypes, v_1107);
              this.nodeForm.relationTypes = v_1111, this.selectedNode.setData(Object(v_23.a)(Object(v_23.a)({}, v_1110), {}, {
                type: v_1096,
                name: v_1097,
                configuration: v_1098,
                fields: v_1099,
                toolOptions: v_1100,
                aiProviders: v_1101,
                aiEmbeddingProviders: v_1102,
                additionalInfo: v_1103,
                componentKind: v_1104,
                routerForm: v_1105,
                routers: v_1106,
                relationTypes: v_1111,
                relationTypeDynamics: v_1107,
                relationTypeAllowCreate: v_1108,
                relationTypeLabels: v_1109
              })), this.selectedNode.attr("label/text", v_1097);
            }
          },
          resolveNodeRelationTypes: function (arg_1129, arg_1130, arg_1131, arg_1132) {
            var v_1133 = (Array.isArray(arg_1131) ? arg_1131 : []).map(function (arg_1141) {
              return "object" === Object(v_27.a)(arg_1141) ? arg_1141.value : arg_1141;
            }).filter(Boolean);
            if (!arg_1132 || !["switch", "inclusive"].includes(arg_1129)) return Object(v_26.a)(new Set(v_1133));
            var v_1134 = (Array.isArray(arg_1130 && arg_1130.cases) ? arg_1130.cases : []).map(function (arg_1143) {
              return arg_1143 && null != arg_1143.then ? String(arg_1143.then).trim() : "";
            }).filter(Boolean);
            return Object(v_26.a)(new Set([].concat(Object(v_26.a)(v_1134), ["Default", "Failure"])));
          },
          isMultiDataPointType: function (arg_1145) {
            return ["ism/deviceInput", "ism/realtimeAlarm", "ism/historyData", "ism/historyAlarm", "ism/staleDetector", "ism/historyStats"].includes(arg_1145);
          },
          dataPointName: function (arg_1147) {
            return arg_1147 && this.$te && this.$te(arg_1147) ? this.$t(arg_1147) : arg_1147 || "";
          },
          normalizeDataPointConfiguration: function (arg_1149, arg_1150) {
            var v_1151 = Object(v_23.a)({}, arg_1150 || {});
            if (!this.isMultiDataPointType(arg_1149)) return v_1151;
            var v_1152 = Array.isArray(v_1151.dataUuids) ? v_1151.dataUuids : v_1151.dataUuid ? [v_1151.dataUuid] : [];
            return v_1151.dataUuids = Object(v_26.a)(new Set(v_1152.filter(Boolean))), delete v_1151.dataUuid, v_1151;
          },
          openDevicePointSelector: function () {
            var v_1157 = this;
            return Object(v_25.a)(Object(v_24.a)().mark(function v_1159() {
              var v_1160, v_1161, v_1162, v_1163;
              return Object(v_24.a)().wrap(function (arg_1169) {
                for (;;) switch (arg_1169.prev = arg_1169.next) {
                  case 0:
                    if (v_1160 = v_1157.nodeForm.configuration || {}, v_1161 = v_1157.nodeForm.additionalInfo || {}, v_1162 = v_1161.deviceDataBinding || v_1161.deviceOutputBinding || {}, v_1163 = Array.isArray(v_1160.dataUuids) ? v_1160.dataUuids : v_1160.dataUuid ? [v_1160.dataUuid] : [], v_1157.devicePointForm = {
                      deviceUuid: v_1160.deviceUuid || "",
                      dataUuid: v_1157.deviceDataMultiSelect ? "" : v_1163[0] || "",
                      dataUuids: v_1157.deviceDataMultiSelect ? Object(v_26.a)(v_1163) : [],
                      deviceName: v_1162.deviceName || "",
                      dataName: v_1162.dataName || "",
                      unit: v_1162.unit || "",
                      dataPoints: Array.isArray(v_1162.dataPoints) ? Object(v_26.a)(v_1162.dataPoints) : []
                    }, v_1157.devicePointVisible = !0, v_1157.outputDeviceTree.length) {
                      arg_1169.next = 9;
                      break;
                    }
                    return arg_1169.next = 9, v_1157.loadOutputDeviceTree();
                  case 9:
                    if (!v_1157.devicePointForm.deviceUuid || v_1157.deviceOnlyBindingNode) {
                      arg_1169.next = 12;
                      break;
                    }
                    return arg_1169.next = 12, v_1157.loadOutputDataPoints(v_1157.devicePointForm.deviceUuid);
                  case 12:
                  case "end":
                    return arg_1169.stop();
                }
              }, v_1159);
            }))();
          },
          loadOutputDeviceTree: function () {
            var v_1171 = this;
            return Object(v_25.a)(Object(v_24.a)().mark(function v_1173() {
              var v_1174, v_1175;
              return Object(v_24.a)().wrap(function (arg_1179) {
                for (;;) switch (arg_1179.prev = arg_1179.next) {
                  case 0:
                    return v_1171.deviceCatalogLoading = !0, arg_1179.prev = 1, arg_1179.next = 4, Object(v_30.j)();
                  case 4:
                    v_1174 = arg_1179.sent, v_1175 = v_1174.data && 0 === v_1174.data.code && v_1174.data.list || [], v_1171.outputDeviceTree = v_1171.prepareOutputDeviceTree(v_1175);
                  case 7:
                    return arg_1179.prev = 7, v_1171.deviceCatalogLoading = !1, arg_1179.finish(7);
                  case 10:
                  case "end":
                    return arg_1179.stop();
                }
              }, v_1173, null, [[1,, 7, 10]]);
            }))();
          },
          prepareOutputDeviceTree: function (arg_1181) {
            var v_1182 = this;
            return (arg_1181 || []).map(function (arg_1185) {
              return Object(v_23.a)(Object(v_23.a)({}, arg_1185), {}, {
                selectable: Boolean(arg_1185.value && 1 === arg_1185.value.type),
                children: v_1182.prepareOutputDeviceTree(arg_1185.children || [])
              });
            });
          },
          findOutputDevice: function (arg_1187, arg_1188) {
            var v_1189,
              v_1190 = Object(v_22.a)(arg_1187 || []);
            try {
              for (v_1190.s(); !(v_1189 = v_1190.n()).done;) {
                var v_1191 = v_1189.value;
                if (v_1191.key === arg_1188) return v_1191;
                var v_1192 = this.findOutputDevice(v_1191.children || [], arg_1188);
                if (v_1192) return v_1192;
              }
            } catch (v_1199) {
              v_1190.e(v_1199);
            } finally {
              v_1190.f();
            }
            return null;
          },
          selectOutputDevice: function (arg_1201) {
            var v_1202 = this;
            return Object(v_25.a)(Object(v_24.a)().mark(function v_1205() {
              var v_1206;
              return Object(v_24.a)().wrap(function (arg_1209) {
                for (;;) switch (arg_1209.prev = arg_1209.next) {
                  case 0:
                    if (v_1206 = v_1202.findOutputDevice(v_1202.outputDeviceTree, arg_1201), v_1202.devicePointForm = {
                      deviceUuid: arg_1201 || "",
                      dataUuid: "",
                      dataUuids: [],
                      deviceName: v_1206 ? v_1206.text : "",
                      dataName: "",
                      unit: "",
                      dataPoints: []
                    }, v_1202.outputDataPoints = [], !arg_1201 || v_1202.deviceOnlyBindingNode) {
                      arg_1209.next = 6;
                      break;
                    }
                    return arg_1209.next = 6, v_1202.loadOutputDataPoints(arg_1201);
                  case 6:
                  case "end":
                    return arg_1209.stop();
                }
              }, v_1205);
            }))();
          },
          loadOutputDataPoints: function (arg_1211) {
            var v_1212 = this;
            return Object(v_25.a)(Object(v_24.a)().mark(function v_1215() {
              var v_1216, v_1217, v_1218, v_1219, v_1220, v_1221;
              return Object(v_24.a)().wrap(function (arg_1229) {
                for (;;) switch (arg_1229.prev = arg_1229.next) {
                  case 0:
                    if (v_1216 = v_1212.findOutputDevice(v_1212.outputDeviceTree, arg_1211)) {
                      arg_1229.next = 3;
                      break;
                    }
                    return arg_1229.abrupt("return");
                  case 3:
                    return v_1217 = v_1212.deviceDataMultiSelect ? Object(v_26.a)(v_1212.devicePointForm.dataUuids || []) : v_1212.devicePointForm.dataUuid ? [v_1212.devicePointForm.dataUuid] : [], v_1212.deviceCatalogLoading = !0, arg_1229.prev = 5, v_1218 = v_1216.value || {}, arg_1229.next = 9, Object(v_30.k)({
                      uuid: arg_1211,
                      IsRemoveGW: Boolean(v_1218.IsRemoteGw),
                      ProjectUuid: v_1218.ProjectUUID || ""
                    });
                  case 9:
                    v_1219 = arg_1229.sent, v_1220 = v_1219.data && 0 === v_1219.data.code && v_1219.data.realData || [], v_1212.outputDataPoints = v_1220.map(function (arg_1231) {
                      return {
                        dataUuid: arg_1231.mduid,
                        name: arg_1231.name,
                        value: arg_1231.value,
                        unit: arg_1231.unit || ""
                      };
                    }), v_1221 = v_1212.outputDataPoints.filter(function (arg_1233) {
                      return v_1217.includes(arg_1233.dataUuid);
                    }), v_1212.devicePointForm = Object(v_23.a)(Object(v_23.a)({}, v_1212.devicePointForm), {}, {
                      deviceName: v_1216.text,
                      dataUuid: v_1212.deviceDataMultiSelect ? "" : v_1221[0] ? v_1221[0].dataUuid : "",
                      dataUuids: v_1212.deviceDataMultiSelect ? v_1221.map(function (arg_1235) {
                        return arg_1235.dataUuid;
                      }) : [],
                      dataName: v_1221[0] ? v_1221[0].name : "",
                      unit: v_1221[0] ? v_1221[0].unit : "",
                      dataPoints: v_1221.map(function (arg_1237) {
                        return {
                          dataUuid: arg_1237.dataUuid,
                          dataName: arg_1237.name,
                          unit: arg_1237.unit
                        };
                      })
                    });
                  case 14:
                    return arg_1229.prev = 14, v_1212.deviceCatalogLoading = !1, arg_1229.finish(14);
                  case 17:
                  case "end":
                    return arg_1229.stop();
                }
              }, v_1215, null, [[5,, 14, 17]]);
            }))();
          },
          selectOutputPoint: function (arg_1239) {
            var v_1240 = this.deviceDataMultiSelect ? Array.isArray(arg_1239) ? arg_1239 : [] : arg_1239 ? [arg_1239] : [],
              v_1241 = this.outputDataPoints.filter(function (arg_1245) {
                return v_1240.includes(arg_1245.dataUuid);
              });
            this.devicePointForm = Object(v_23.a)(Object(v_23.a)({}, this.devicePointForm), {}, {
              dataUuid: this.deviceDataMultiSelect ? "" : v_1240[0] || "",
              dataUuids: this.deviceDataMultiSelect ? v_1240 : [],
              dataName: v_1241[0] ? v_1241[0].name : "",
              unit: v_1241[0] ? v_1241[0].unit : "",
              dataPoints: v_1241.map(function (arg_1247) {
                return {
                  dataUuid: arg_1247.dataUuid,
                  dataName: arg_1247.name,
                  unit: arg_1247.unit
                };
              })
            });
          },
          confirmDevicePoint: function () {
            var v_1249 = this.devicePointForm,
              v_1250 = this.deviceDataMultiSelect ? v_1249.dataUuids || [] : v_1249.dataUuid ? [v_1249.dataUuid] : [];
            if (!v_1249.deviceUuid || !this.deviceOnlyBindingNode && !v_1250.length) return this.$message.warning(this.$t(this.deviceOnlyBindingNode ? "FlowManager.deviceRequired" : "FlowManager.dataPointRequired"));
            this.$set(this.nodeForm.configuration, "deviceUuid", v_1249.deviceUuid), this.deviceOnlyBindingNode ? (this.$delete(this.nodeForm.configuration, "dataUuid"), this.$delete(this.nodeForm.configuration, "dataUuids")) : this.deviceDataMultiSelect ? (this.$set(this.nodeForm.configuration, "dataUuids", Object(v_26.a)(v_1250)), this.$delete(this.nodeForm.configuration, "dataUuid")) : (this.$set(this.nodeForm.configuration, "dataUuid", v_1250[0]), this.$delete(this.nodeForm.configuration, "dataUuids")), this.nodeForm.additionalInfo || this.$set(this.nodeForm, "additionalInfo", {}), this.$set(this.nodeForm.additionalInfo, "deviceDataBinding", {
              deviceName: v_1249.deviceName,
              dataName: v_1249.dataName,
              unit: v_1249.unit,
              dataPoints: v_1249.dataPoints || []
            }), this.nodeForm.additionalInfo.deviceOutputBinding && this.$delete(this.nodeForm.additionalInfo, "deviceOutputBinding"), this.applyNodeForm(), this.devicePointVisible = !1;
          },
          deleteSelected: function () {
            var v_1253 = this.getGraphSelectedCell("node") || this.selectedNode;
            v_1253 && this.graph && this.graph.getCellById(v_1253.id) && (this.graph.removeNode(v_1253), this.clearGraphSelection());
          },
          buildDSL: function () {
            var v_1255 = this.graph.getNodes(),
              v_1256 = this.current.FlowUuid || "draft-".concat(Date.now()),
              v_1257 = v_1255.filter(function (arg_1269) {
                return "ec" !== (arg_1269.getData() || {}).componentKind;
              }).map(function (arg_1271) {
                var v_1272 = arg_1271.getData(),
                  v_1273 = arg_1271.position();
                return {
                  id: arg_1271.id,
                  type: v_1272.type,
                  name: v_1272.name,
                  debugMode: !0,
                  configuration: v_1272.configuration,
                  additionalInfo: Object(v_23.a)(Object(v_23.a)({}, v_1272.additionalInfo || {}), {}, {
                    layoutX: v_1273.x,
                    layoutY: v_1273.y
                  })
                };
              }),
              v_1258 = new Set(v_1255.filter(function (arg_1277) {
                return "ec" === (arg_1277.getData() || {}).componentKind;
              }).map(function (arg_1279) {
                return arg_1279.id;
              })),
              v_1259 = this.graph.getEdges(),
              v_1260 = v_1259.filter(function (arg_1281) {
                return !v_1258.has(arg_1281.getSourceCellId()) && !v_1258.has(arg_1281.getTargetCellId());
              }).map(function (arg_1283) {
                return {
                  fromId: arg_1283.getSourceCellId(),
                  toId: arg_1283.getTargetCellId(),
                  type: (arg_1283.getData() || {}).relation || "Success"
                };
              }),
              v_1261 = v_1255.filter(function (arg_1285) {
                return v_1258.has(arg_1285.id);
              }).map(function (arg_1287) {
                var v_1288 = arg_1287.getData(),
                  v_1289 = arg_1287.position(),
                  v_1290 = v_1259.filter(function (arg_1299) {
                    return arg_1299.getSourceCellId() === arg_1287.id;
                  }),
                  v_1291 = (v_1288.routers || []).map(function (arg_1301) {
                    return JSON.parse(JSON.stringify(arg_1301));
                  });
                !v_1291.length && v_1288.routerForm && Array.isArray(v_1288.routerForm.defaultValue) && (v_1291 = JSON.parse(JSON.stringify(v_1288.routerForm.defaultValue))), v_1291.length || (v_1291 = [{
                  id: "".concat(arg_1287.id, "-router"),
                  params: [],
                  from: {
                    path: v_1288.routerForm && v_1288.routerForm.hide ? "*" : "",
                    configuration: {},
                    processors: []
                  },
                  to: {
                    path: "",
                    configuration: {},
                    processors: []
                  }
                }]), "endpoint/http" !== v_1288.type || Array.isArray(v_1291[0].params) && v_1291[0].params.length || (v_1291[0].params = ["POST"]), "endpoint/schedule" === v_1288.type && (!Array.isArray(v_1291[0].params) || v_1291[0].params.length < 2) && (v_1291[0].params = ["", ""]);
                var v_1292 = new Set();
                return v_1290.forEach(function (arg_1303, arg_1304) {
                  var v_1305 = arg_1303.getData() || {},
                    v_1306 = v_1305.routerId || (v_1291.some(function (arg_1315) {
                      return arg_1315 && arg_1315.id === v_1305.relation;
                    }) ? v_1305.relation : ""),
                    v_1307 = v_1291.find(function (arg_1317) {
                      return arg_1317 && arg_1317.id === v_1306;
                    }) || v_1291[arg_1304] || JSON.parse(JSON.stringify(v_1291[0]));
                  v_1307.id = v_1307.id || "".concat(arg_1287.id, "-router-").concat(arg_1304 + 1), v_1307.from = v_1307.from || {
                    path: "",
                    configuration: {},
                    processors: []
                  }, v_1307.to = v_1307.to || {
                    configuration: {},
                    processors: []
                  }, "endpoint/mcpServer" === v_1288.type && (v_1307.params = Array.isArray(v_1307.params) ? v_1307.params : [], v_1307.params[0] || (v_1307.params[0] = v_1307.from.desc || v_1307.from.configuration && v_1307.from.configuration.description || ""), v_1307.params[1] || (v_1307.params[1] = v_1307.from.inputSchema || ""), delete v_1307.from.desc, delete v_1307.from.inputSchema), v_1307.to.path = "".concat(v_1256, ":").concat(arg_1303.getTargetCellId());
                  var v_1308 = v_1291.findIndex(function (arg_1319) {
                    return arg_1319 && arg_1319.id === v_1307.id;
                  });
                  v_1308 >= 0 ? v_1291[v_1308] = v_1307 : v_1291.push(v_1307), v_1292.add(v_1307.id);
                }), v_1291 = v_1291.filter(function (arg_1321) {
                  if (v_1292.has(arg_1321 && arg_1321.id)) return !0;
                  var v_1322 = arg_1321 && arg_1321.to && (arg_1321.to.path || arg_1321.to.to);
                  return Boolean(v_1322 && !/^node:/.test(v_1322) && !String(v_1322).startsWith("".concat(v_1256, ":")));
                }), {
                  id: arg_1287.id,
                  type: v_1288.type,
                  name: v_1288.name,
                  debugMode: !0,
                  configuration: v_1288.configuration,
                  additionalInfo: Object(v_23.a)(Object(v_23.a)({}, v_1288.additionalInfo || {}), {}, {
                    layoutX: v_1289.x,
                    layoutY: v_1289.y
                  }),
                  processors: [],
                  routers: v_1291
                };
              });
            return JSON.stringify({
              ruleChain: {
                id: v_1256,
                name: this.current.Name,
                root: !0
              },
              metadata: {
                nodes: v_1257,
                connections: v_1260,
                endpoints: v_1261
              }
            }, null, 2);
          },
          loadDSL: function (arg_1325) {
            var v_1326 = this;
            if (this.clearDebugPlayback(), this.graph.clearCells(), arg_1325) try {
              var v_1327 = JSON.parse(arg_1325);
              (v_1327.metadata.nodes || []).forEach(function (arg_1331, arg_1332) {
                return v_1326.addNode(arg_1331.type, arg_1331.name, arg_1331.configuration || {}, null != arg_1331.x ? arg_1331.x : arg_1331.additionalInfo && null != arg_1331.additionalInfo.layoutX ? arg_1331.additionalInfo.layoutX : 180 + 220 * arg_1332, null != arg_1331.y ? arg_1331.y : arg_1331.additionalInfo && null != arg_1331.additionalInfo.layoutY ? arg_1331.additionalInfo.layoutY : 180, arg_1331.id, null, arg_1331.additionalInfo);
              }), (v_1327.metadata.endpoints || []).forEach(function (arg_1335, arg_1336) {
                return v_1326.addNode(arg_1335.type, arg_1335.name, arg_1335.configuration || {}, null != arg_1335.x ? arg_1335.x : arg_1335.additionalInfo && null != arg_1335.additionalInfo.layoutX ? arg_1335.additionalInfo.layoutX : 80, null != arg_1335.y ? arg_1335.y : arg_1335.additionalInfo && null != arg_1335.additionalInfo.layoutY ? arg_1335.additionalInfo.layoutY : 120 + 90 * arg_1336, arg_1335.id, Object(v_23.a)(Object(v_23.a)({}, v_1326.components.find(function (arg_1339) {
                  return arg_1339.type === arg_1335.type;
                }) || {}), {}, {
                  componentKind: "ec",
                  routers: arg_1335.routers || []
                }), arg_1335.additionalInfo);
              }), (v_1327.metadata.connections || []).forEach(function (arg_1341) {
                var v_1342 = arg_1341.type || "Success",
                  v_1343 = v_1326.graph.addEdge({
                    source: {
                      cell: arg_1341.fromId,
                      port: "out"
                    },
                    target: {
                      cell: arg_1341.toId,
                      port: "in"
                    },
                    data: {
                      relation: v_1342
                    },
                    attrs: {
                      line: {
                        stroke: "#909090",
                        strokeWidth: 2,
                        targetMarker: {
                          name: "block",
                          width: 8,
                          height: 6
                        }
                      }
                    }
                  });
                v_1326.updateEdgeLabel(v_1343, v_1342);
              }), (v_1327.metadata.endpoints || []).forEach(function (arg_1347) {
                return (arg_1347.routers || []).forEach(function (arg_1349) {
                  var v_1350 = arg_1349.to && (arg_1349.to.path || arg_1349.to.to) || "",
                    v_1351 = v_1350.match(/^node:(.+)$/),
                    v_1352 = v_1351 ? v_1351[1] : v_1350.includes(":") ? v_1350.split(":").pop() : "";
                  v_1352 && v_1326.graph.getCellById(v_1352) && v_1326.graph.addEdge({
                    source: {
                      cell: arg_1347.id,
                      port: "out"
                    },
                    target: {
                      cell: v_1352,
                      port: "in"
                    },
                    data: {
                      relation: arg_1349.id || "",
                      routerId: arg_1349.id || ""
                    },
                    labels: [{
                      attrs: {
                        label: {
                          text: v_1326.endpointRouterLabel(arg_1349, arg_1347.type),
                          fill: "#0759a5"
                        },
                        body: {
                          fill: "#fff",
                          stroke: "#0759a5",
                          rx: 10,
                          ry: 10
                        }
                      }
                    }],
                    attrs: {
                      line: {
                        stroke: "#909090",
                        strokeWidth: 2,
                        targetMarker: {
                          name: "block",
                          width: 8,
                          height: 6
                        }
                      }
                    }
                  });
                });
              });
            } catch (v_1357) {
              this.$message.error(this.$t("FlowManager.parseFailed"));
            }
          },
          saveCurrent: function () {
            var v_1359 = arguments,
              v_1360 = this;
            return Object(v_25.a)(Object(v_24.a)().mark(function v_1363() {
              var v_1364, v_1365, v_1366, v_1367;
              return Object(v_24.a)().wrap(function (arg_1373) {
                for (;;) switch (arg_1373.prev = arg_1373.next) {
                  case 0:
                    if (v_1364 = v_1359.length > 0 && void 0 !== v_1359[0] ? v_1359[0] : {}, v_1360.current) {
                      arg_1373.next = 3;
                      break;
                    }
                    return arg_1373.abrupt("return", v_1360.newFlow());
                  case 3:
                    return v_1365 = !1 !== v_1364.notifyDraft, v_1360.saving = !0, arg_1373.prev = 5, arg_1373.next = 8, Object(v_29.g)(Object(v_23.a)(Object(v_23.a)({}, v_1360.current), {}, {
                      DraftJSON: v_1360.buildDSL()
                    }));
                  case 8:
                    if (0 !== (v_1366 = arg_1373.sent).data.code) {
                      arg_1373.next = 15;
                      break;
                    }
                    return v_1360.current = v_1366.data.data, v_1365 && v_1360.$message.success(v_1360.$t("FlowManager.saveDraftSuccess")), arg_1373.next = 14, v_1360.refresh();
                  case 14:
                    return arg_1373.abrupt("return", !0);
                  case 15:
                    return v_1360.$message.error(v_1366.data.msg || v_1360.$t("FlowManager.requestFailed")), arg_1373.abrupt("return", !1);
                  case 19:
                    return arg_1373.prev = 19, arg_1373.t0 = arg_1373.catch(5), v_1367 = arg_1373.t0.response && arg_1373.t0.response.data, v_1360.$message.error(v_1367 && v_1367.msg || arg_1373.t0.message || v_1360.$t("FlowManager.requestFailed")), arg_1373.abrupt("return", !1);
                  case 24:
                    return arg_1373.prev = 24, v_1360.saving = !1, arg_1373.finish(24);
                  case 27:
                  case "end":
                    return arg_1373.stop();
                }
              }, v_1363, null, [[5, 19, 24, 27]]);
            }))();
          },
          validateCurrent: function () {
            var v_1375 = this;
            return Object(v_25.a)(Object(v_24.a)().mark(function v_1377() {
              var v_1378, v_1379;
              return Object(v_24.a)().wrap(function (arg_1383) {
                for (;;) switch (arg_1383.prev = arg_1383.next) {
                  case 0:
                    if (v_1375.validateRequiredFields()) {
                      arg_1383.next = 2;
                      break;
                    }
                    return arg_1383.abrupt("return");
                  case 2:
                    return arg_1383.prev = 2, arg_1383.next = 5, Object(v_29.i)(v_1375.current.FlowUuid, v_1375.buildDSL());
                  case 5:
                    0 === (v_1378 = arg_1383.sent).data.code ? v_1375.$message.success(v_1375.$t("FlowManager.validateSuccess")) : v_1375.$message.error(v_1378.data.msg || v_1375.$t("FlowManager.requestFailed")), arg_1383.next = 13;
                    break;
                  case 9:
                    arg_1383.prev = 9, arg_1383.t0 = arg_1383.catch(2), v_1379 = arg_1383.t0.response && arg_1383.t0.response.data, v_1375.$message.error(v_1379 && v_1379.msg || arg_1383.t0.message || v_1375.$t("FlowManager.requestFailed"));
                  case 13:
                  case "end":
                    return arg_1383.stop();
                }
              }, v_1377, null, [[2, 9]]);
            }))();
          },
          publishCurrent: function () {
            var v_1385 = this;
            return Object(v_25.a)(Object(v_24.a)().mark(function v_1387() {
              var v_1388, v_1389;
              return Object(v_24.a)().wrap(function (arg_1393) {
                for (;;) switch (arg_1393.prev = arg_1393.next) {
                  case 0:
                    if (v_1385.validateRequiredFields()) {
                      arg_1393.next = 2;
                      break;
                    }
                    return arg_1393.abrupt("return");
                  case 2:
                    return arg_1393.next = 4, v_1385.saveCurrent({
                      notifyDraft: !1
                    });
                  case 4:
                    if (arg_1393.sent) {
                      arg_1393.next = 6;
                      break;
                    }
                    return arg_1393.abrupt("return");
                  case 6:
                    return arg_1393.prev = 6, arg_1393.next = 9, Object(v_29.f)(v_1385.current.FlowUuid);
                  case 9:
                    0 === (v_1388 = arg_1393.sent).data.code ? (v_1385.current = v_1388.data.data, v_1385.$message.success(v_1385.$t("FlowManager.publishSuccess")), v_1385.refresh()) : v_1385.$message.error(v_1388.data.msg || v_1385.$t("FlowManager.requestFailed")), arg_1393.next = 17;
                    break;
                  case 13:
                    arg_1393.prev = 13, arg_1393.t0 = arg_1393.catch(6), v_1389 = arg_1393.t0.response && arg_1393.t0.response.data, v_1385.$message.error(v_1389 && v_1389.msg || arg_1393.t0.message || v_1385.$t("FlowManager.requestFailed"));
                  case 17:
                  case "end":
                    return arg_1393.stop();
                }
              }, v_1387, null, [[6, 13]]);
            }))();
          },
          stopCurrent: function () {
            var v_1395 = this;
            return Object(v_25.a)(Object(v_24.a)().mark(function v_1397() {
              return Object(v_24.a)().wrap(function (arg_1399) {
                for (;;) switch (arg_1399.prev = arg_1399.next) {
                  case 0:
                    return arg_1399.next = 2, Object(v_29.b)(v_1395.current.FlowUuid);
                  case 2:
                    0 === arg_1399.sent.data.code && (v_1395.current.Status = 0, v_1395.$message.success(v_1395.$t("FlowManager.disableSuccess")), v_1395.refresh());
                  case 4:
                  case "end":
                    return arg_1399.stop();
                }
              }, v_1397);
            }))();
          },
          stopFlow: function (arg_1401) {
            var v_1402 = this;
            return Object(v_25.a)(Object(v_24.a)().mark(function v_1405() {
              return Object(v_24.a)().wrap(function (arg_1407) {
                for (;;) switch (arg_1407.prev = arg_1407.next) {
                  case 0:
                    return arg_1407.next = 2, Object(v_29.b)(arg_1401.FlowUuid);
                  case 2:
                    0 === arg_1407.sent.data.code && (arg_1401.Status = 0, v_1402.$message.success(v_1402.$t("FlowManager.disableSuccess")), v_1402.refresh());
                  case 4:
                  case "end":
                    return arg_1407.stop();
                }
              }, v_1405);
            }))();
          },
          removeFlow: function (arg_1409) {
            var v_1410 = this;
            return Object(v_25.a)(Object(v_24.a)().mark(function v_1413() {
              return Object(v_24.a)().wrap(function (arg_1415) {
                for (;;) switch (arg_1415.prev = arg_1415.next) {
                  case 0:
                    return arg_1415.next = 2, Object(v_29.a)(arg_1409.FlowUuid);
                  case 2:
                    0 === arg_1415.sent.data.code && (v_1410.current && v_1410.current.FlowUuid === arg_1409.FlowUuid && (v_1410.current = null, v_1410.graph.clearCells()), v_1410.refresh());
                  case 4:
                  case "end":
                    return arg_1415.stop();
                }
              }, v_1413);
            }))();
          },
          componentLabel: function (arg_1417) {
            var v_1418 = Object(v_33.a)(this.$i18n.locale, arg_1417.type);
            if (v_1418) return v_1418;
            if (arg_1417.labelCn) return Object(v_32.b)(this.$i18n.locale, arg_1417.labelCn, arg_1417.label);
            var v_1419 = "FlowManager.components.".concat(arg_1417.type),
              v_1420 = this.$t(v_1419);
            if (v_1420 !== v_1419) return v_1420;
            var v_1421 = {
              "ai/mcpClient": "MCP Client",
              "ci/gitClone": "Git Clone",
              "ci/gitCommit": "Git Commit",
              "ci/gitCreateTag": "Git Create Tag",
              "ci/gitLog": "Git Log",
              "ci/gitPush": "Git Push",
              "ci/ps": "PowerShell",
              "x/modbus": "Modbus",
              "x/opcuaRead": "OPC UA Read",
              "x/opcuaWrite": "OPC UA Write",
              "x/serialControl": "Serial Control",
              "x/serialIn": "Serial Input",
              "x/serialOut": "Serial Output",
              "x/serialRequest": "Serial Request"
            };
            return v_1421[arg_1417.type] ? v_1421[arg_1417.type] : (String(arg_1417.type || "").split("/").pop() || arg_1417.label || arg_1417.type || "").replace(/Node$/i, "").replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/([A-Z])([A-Z][a-z])/g, "$1 $2").replace(/\bopcua\b/gi, "OPC UA").replace(/\bmcp\b/gi, "MCP").replace(/\bmqtt\b/gi, "MQTT").replace(/\bhttp\b/gi, "HTTP").replace(/\bgrpc\b/gi, "gRPC").replace(/\bapi\b/gi, "API").replace(/^./, function (arg_1427) {
              return arg_1427.toUpperCase();
            });
          },
          componentCategory: function (arg_1429) {
            if ("ec" === arg_1429.componentKind) return "endpoint";
            var v_1430 = String(arg_1429.type || "").toLowerCase(),
              v_1431 = String(arg_1429.category || "").toLowerCase(),
              v_1432 = String(arg_1429.sourceCategory || v_1431).toLowerCase();
            return 0 === v_1430.indexOf("ism/") ? "ism" : 0 === v_1430.indexOf("ai/") ? "ai" : 0 === v_1430.indexOf("ci/") ? "ci" : v_1432.indexOf("iot/") >= 0 || 0 === v_1430.indexOf("iot/") ? "iot" : 0 === v_1432.indexOf("stats/") ? "stats" : 0 === v_1432.indexOf("storage/") ? "storage" : 0 === v_1432.indexOf("file/") ? "file" : 0 === v_1432.indexOf("knowledge/") ? "knowledge" : ["filter", "transform", "action", "external", "endpoint", "ism"].indexOf(v_1431) >= 0 ? v_1431 : "flow" === v_1431 || "common" === v_1431 ? "flow" : "filter" === v_1432 || /(^|\/)filter(\/|$)/.test(v_1432) ? "filter" : "transform" === v_1432 || /(^|\/)transform(\/|$)/.test(v_1432) ? "transform" : "flow" === v_1432 || "common" === v_1432 || /(^|\/)(flow|common)(\/|$)/.test(v_1432) ? "flow" : "action" === v_1432 || /(^|\/)action(\/|$)/.test(v_1432) || 0 === v_1430.indexOf("ci/") ? "action" : "endpoint" === v_1432 || /(^|\/)endpoint(\/|$)/.test(v_1432) ? "endpoint" : "external" === v_1432 || /(^|\/)external(\/|$)/.test(v_1432) || 0 === v_1430.indexOf("x/") || 0 === v_1430.indexOf("ai/") ? "external" : "other";
          },
          componentSourceLabel: function (arg_1437) {
            return arg_1437.type || arg_1437.sourceCategory || "";
          },
          componentIcon: function (arg_1439) {
            var v_1440 = String(arg_1439.type || "").toLowerCase();
            return 0 === v_1440.indexOf("ci/") ? "code" : v_1440.indexOf("modbus") >= 0 || v_1440.indexOf("opcua") >= 0 ? "deployment-unit" : v_1440.indexOf("serial") >= 0 ? "usb" : this.categoryIcon(this.componentCategory(arg_1439));
          },
          fieldIsRequired: function (arg_1443) {
            return Boolean(arg_1443 && (arg_1443.required || (arg_1443.rules || []).some(function (arg_1445) {
              return arg_1445 && arg_1445.required;
            })));
          },
          fieldRulesValid: function (arg_1447, arg_1448) {
            return (arg_1447.rules || []).every(function (arg_1451) {
              if (!arg_1451 || arg_1451.required) return !0;
              if ("number" === arg_1451.type) return Number.isFinite(Number(arg_1448));
              if ("integer" === arg_1451.type) return Number.isInteger(Number(arg_1448));
              if (arg_1451.pattern) try {
                return new RegExp(arg_1451.pattern).test(String(arg_1448));
              } catch (v_1453) {
                return !0;
              }
              return !0;
            });
          },
          validJson: function (arg_1455) {
            if (arg_1455 && "object" === Object(v_27.a)(arg_1455)) return !0;
            try {
              return JSON.parse(String(arg_1455)), !0;
            } catch (v_1457) {
              return !1;
            }
          },
          fieldValidationIssue: function (arg_1459, arg_1460) {
            var v_1461,
              v_1462 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : arg_1459,
              v_1463 = arg_1460 && "object" === Object(v_27.a)(arg_1460) ? arg_1460 : {},
              v_1464 = Object(v_22.a)(arg_1459 || []);
            try {
              for (v_1464.s(); !(v_1461 = v_1464.n()).done;) {
                var v_1465 = v_1461.value;
                if (v_1465 && !v_1465.hide && this.isFieldVisibleForConfiguration(v_1465, v_1463, v_1462)) {
                  var v_1466 = v_1463[v_1465.name],
                    v_1467 = null == v_1466 || "" === v_1466 || Array.isArray(v_1466) && !v_1466.length;
                  if (this.fieldIsRequired(v_1465) && v_1467) return {
                    kind: "required",
                    field: v_1465
                  };
                  if (!v_1467 && !this.fieldRulesValid(v_1465, v_1466)) return {
                    kind: "invalid",
                    field: v_1465
                  };
                  if (!v_1467) {
                    var v_1468 = v_1465.component && v_1465.component.type,
                      v_1469 = Array.isArray(v_1465.fields) ? v_1465.fields : [];
                    if (v_1469.length && v_1466 && "object" === Object(v_27.a)(v_1466) && !Array.isArray(v_1466)) {
                      var v_1470 = this.fieldValidationIssue(v_1469, v_1466, v_1462);
                      if (v_1470) return v_1470;
                    }
                    var v_1471 = "switchNode" === v_1468 ? [{
                      name: "case",
                      label: "Case",
                      labelCn: "条件",
                      required: !0
                    }, {
                      name: "then",
                      label: "Relation",
                      labelCn: "输出关系",
                      required: !0
                    }] : "table" === v_1468 ? Array.isArray(v_1465.component.options) && v_1465.component.options.length ? v_1465.component.options : v_1469 : [];
                    if (v_1471.length && Array.isArray(v_1466)) {
                      var v_1472,
                        v_1473 = Object(v_22.a)(v_1466);
                      try {
                        for (v_1473.s(); !(v_1472 = v_1473.n()).done;) {
                          var v_1474 = v_1472.value,
                            v_1475 = this.fieldValidationIssue(v_1471, v_1474 || {}, v_1462);
                          if (v_1475) return v_1475;
                        }
                      } catch (v_1493) {
                        v_1473.e(v_1493);
                      } finally {
                        v_1473.f();
                      }
                    }
                  }
                }
              }
            } catch (v_1495) {
              v_1464.e(v_1495);
            } finally {
              v_1464.f();
            }
            return null;
          },
          toolValidationIssue: function (arg_1497, arg_1498) {
            var v_1499 = this,
              v_1500 = (arg_1497.fields || []).find(function (arg_1515) {
                return arg_1515 && arg_1515.component && ["tools", "subAgents"].includes(arg_1515.component.type);
              }),
              v_1501 = v_1500 && arg_1498 && arg_1498[v_1500.name];
            if (!v_1500 || !Array.isArray(v_1501)) return null;
            var v_1502,
              v_1503 = Object(v_22.a)(v_1501);
            try {
              var v_1504,
                v_1505 = function () {
                  var v_1517 = v_1502.value;
                  if (!v_1517 || !String(v_1517.name || "").trim()) return {
                    v: {
                      kind: "required",
                      field: v_1500
                    }
                  };
                  if ("rulechain" === v_1517.type && !v_1517.targetId) return {
                    v: {
                      kind: "required",
                      field: v_1500
                    }
                  };
                  if ("builtin" !== v_1517.type && v_1517.parameters) try {
                    JSON.parse(v_1517.parameters);
                  } catch (v_1523) {
                    return {
                      v: {
                        kind: "invalid",
                        field: v_1500
                      }
                    };
                  }
                  if ("builtin" === v_1517.type) {
                    var v_1518 = (arg_1497.toolOptions || []).find(function (arg_1525) {
                        return String(arg_1525.type || arg_1525.name || "") === String(v_1517.name);
                      }),
                      v_1519 = v_1518 && v_1499.fieldValidationIssue(v_1518.fields || [], v_1517.config || {}, v_1518.fields || []);
                    if (v_1519) return {
                      v: v_1519
                    };
                  }
                };
              for (v_1503.s(); !(v_1502 = v_1503.n()).done;) if (v_1504 = v_1505()) return v_1504.v;
            } catch (v_1527) {
              v_1503.e(v_1527);
            } finally {
              v_1503.f();
            }
            return null;
          },
          isFieldVisible: function (arg_1529) {
            return this.isFieldVisibleForConfiguration(arg_1529, this.nodeForm.configuration || {});
          },
          isFieldVisibleForConfiguration: function (arg_1531, arg_1532) {
            var v_1533 = ((arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.nodeForm.fields || []) || []).find(function (arg_1545) {
                return arg_1545 && "primary" === arg_1545.ref;
              }),
              v_1534 = v_1533 && (arg_1532 || {})[v_1533.name],
              v_1535 = Boolean(v_1533 && v_1534 && String(v_1534).startsWith("ref://"));
            if (arg_1531 && arg_1531.showWhenRef && !v_1535) return !1;
            if (v_1535 && arg_1531 && ["primary", "shared"].includes(arg_1531.ref)) return !1;
            var v_1536 = arg_1531 && arg_1531.dependsOn;
            if (!v_1536) return !0;
            var v_1537 = (arg_1532 || {})[v_1536.field];
            return !(v_1536.notEmpty && (null == v_1537 || "" === v_1537 || Array.isArray(v_1537) && !v_1537.length)) && !(v_1536.empty && null != v_1537 && "" !== v_1537 && (!Array.isArray(v_1537) || v_1537.length)) && (!Object.prototype.hasOwnProperty.call(v_1536, "eq") || v_1537 === v_1536.eq) && (!Object.prototype.hasOwnProperty.call(v_1536, "ne") || v_1537 !== v_1536.ne);
          },
          isPrimaryRefField: function (arg_1547) {
            return Boolean(arg_1547 && this.nodePrimaryRefField && arg_1547.name === this.nodePrimaryRefField.name);
          },
          fieldText: function (arg_1549, arg_1550) {
            var v_1551 = "label" === arg_1550 ? arg_1549.labelCn : arg_1549.descCn;
            if (v_1551) {
              var v_1552 = ("label" === arg_1550 ? arg_1549.label : arg_1549.desc) || Object(v_32.a)("US", this.nodeForm.type, arg_1549, arg_1550);
              return Object(v_32.b)(this.$i18n.locale, v_1551, v_1552);
            }
            var v_1553 = Object(v_32.a)(this.$i18n.locale, this.nodeForm.type, arg_1549, arg_1550);
            if (v_1553) return v_1553;
            var v_1554 = "FlowManager.componentFields.".concat(String(this.nodeForm.type || "").replace(/\//g, "_"), ".").concat(arg_1549.name, ".").concat(arg_1550),
              v_1555 = this.$t(v_1554);
            if (v_1555 !== v_1554) return v_1555;
            var v_1556 = "label" === arg_1550 ? arg_1549.label || arg_1549.name : arg_1549.desc || "",
              v_1557 = String(v_1556).replace(/<[^>]+>/g, "").trim();
            return "HK" === this.$i18n.locale ? Object(v_32.b)("HK", v_1557, v_1557) : v_1557;
          },
          fieldNodeOptions: function (arg_1567) {
            var v_1568 = this,
              v_1569 = this.flowNodeOptions,
              v_1570 = v_1569.filter(function (arg_1579) {
                var v_1580 = v_1568.graph && v_1568.graph.getCellById(arg_1579.value);
                return v_1580 && "ec" === (v_1580.getData() || {}).componentKind;
              }),
              v_1571 = arg_1567 && arg_1567.refCanvasEndpoints;
            if (arg_1567 && "primary" === arg_1567.ref) {
              if (Array.isArray(arg_1567.component && arg_1567.component.options) && arg_1567.component.options.length) return arg_1567.component.options;
              if (!Array.isArray(v_1571) || !v_1571.length || !this.graph) return [];
            } else {
              if (!Array.isArray(v_1571) || !v_1571.length || !this.graph) return v_1569;
            }
            var v_1572 = new Set(v_1571);
            return v_1570.filter(function (arg_1583) {
              var v_1584 = v_1568.graph.getCellById(arg_1583.value);
              return v_1584 && v_1572.has((v_1584.getData() || {}).type);
            });
          },
          fieldOptionText: function (arg_1587, arg_1588) {
            var v_1589 = arg_1587 && null != arg_1587.value ? String(arg_1587.value) : "",
              v_1590 = arg_1587 && null != arg_1587.label ? String(arg_1587.label) : v_1589,
              v_1591 = {
                mode: {
                  sliding: ["滑动窗口", "Sliding"],
                  tumbling: ["滚动窗口", "Tumbling"]
                },
                action: {
                  clear: ["清除告警", "Clear"],
                  shield: ["屏蔽告警", "Shield"],
                  unshield: ["取消屏蔽", "Unshield"]
                }
              },
              v_1592 = arg_1588 && v_1591[arg_1588.name] && v_1591[arg_1588.name][v_1589];
            if (v_1592) return Object(v_32.b)(this.$i18n.locale, v_1592[0], v_1592[1]);
            if ("US" === this.$i18n.locale && /[\u3400-\u9fff]/.test(v_1590)) {
              var v_1593 = {
                mode: {
                  0: "Synchronous (ignore result)",
                  1: "Synchronous (merge result)",
                  2: "Synchronous (replace result)",
                  3: "Asynchronous (ignore result)"
                },
                packetMode: {
                  line: "Line",
                  fixed: "Fixed length",
                  delimiter: "Custom delimiter",
                  length_prefix_le: "Little-endian length prefix",
                  length_prefix_be: "Big-endian length prefix"
                },
                encode: {
                  none: "None",
                  hex: "Hex",
                  base64: "Base64"
                },
                protocol: {
                  tcp: "TCP",
                  udp: "UDP"
                },
                outputMode: {
                  metadata: "Metadata",
                  msg: "Message"
                }
              };
              return arg_1588 && v_1593[arg_1588.name] && v_1593[arg_1588.name][v_1589] || {
                chain: "Rule chain",
                global: "Global",
                user: "User",
                assistant: "Assistant",
                Success: "Success",
                Failure: "Failure",
                Stream: "Stream",
                True: "True",
                False: "False",
                GET: "GET",
                POST: "POST",
                PUT: "PUT",
                DELETE: "DELETE",
                PATCH: "PATCH"
              }[v_1589] || v_1589 || v_1590;
            }
            return "HK" === this.$i18n.locale ? Object(v_32.b)("HK", v_1590, v_1590) : v_1590;
          },
          relationText: function (arg_1601) {
            var v_1602 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "",
              v_1603 = v_1602 ? this.graph && this.graph.getCellById(v_1602) : this.selectedEdge && this.graph && this.graph.getCellById(this.selectedEdge.getSourceCellId()),
              v_1604 = v_1603 && (v_1603.getData() || {});
            if (v_1604 && "ec" === v_1604.componentKind) {
              var v_1605 = (v_1604.routers || []).find(function (arg_1615) {
                return arg_1615 && arg_1615.id === arg_1601;
              });
              return this.endpointRouterLabel(v_1605, v_1604.type);
            }
            var v_1606 = v_1604 && v_1604.relationTypeLabels,
              v_1607 = v_1606 && v_1606[arg_1601] ? v_1606[arg_1601] : {
                Success: "成功",
                Pending: "等待",
                Failure: "失败",
                Default: "默认",
                Filtered: "过滤",
                True: "真",
                False: "假",
                PartialFailure: "部分失败",
                Changed: "已变化",
                Unchanged: "未变化",
                Ready: "就绪",
                Confirmed: "已确认",
                Timeout: "超时",
                Online: "在线",
                Offline: "离线",
                Inactive: "未激活",
                Disabled: "已禁用",
                Stale: "数据超时",
                Recovered: "已恢复",
                Good: "质量正常",
                Bad: "质量异常",
                Uncertain: "质量不确定",
                NotFound: "未找到",
                Empty: "无数据",
                window_event: "窗口事件",
                stream_event: "流事件"
              }[arg_1601] || arg_1601;
            return Object(v_32.b)(this.$i18n.locale, v_1607, arg_1601);
          },
          setNodeField: function (arg_1617, arg_1618) {
            if (this.$set(this.nodeForm.configuration, arg_1617, arg_1618), "provider" === arg_1617 && arg_1618 && "custom" !== arg_1618) {
              var v_1619 = (("ai/localIntent" === this.nodeForm.type ? this.nodeForm.aiEmbeddingProviders : this.nodeForm.aiProviders) || []).find(function (arg_1625) {
                return arg_1625.id === arg_1618;
              });
              if (v_1619) {
                v_1619.url && this.$set(this.nodeForm.configuration, "url", v_1619.url);
                var v_1620 = (Array.isArray(v_1619.models) ? v_1619.models : []).map(function (arg_1627) {
                  return arg_1627 && null != arg_1627.value ? arg_1627.value : arg_1627;
                }).filter(Boolean);
                v_1619.defaultModel ? this.$set(this.nodeForm.configuration, "model", v_1619.defaultModel) : v_1620.includes(this.nodeForm.configuration.model) || this.$set(this.nodeForm.configuration, "model", v_1620[0] || "");
              }
            }
            "provider" === arg_1617 && this.syncProviderModelOptions(arg_1618), this.applyNodeForm();
          },
          setNodeRefMode: function (arg_1629) {
            var v_1630 = this.nodePrimaryRefField;
            v_1630 && "custom" === arg_1629 && (this.$set(this.nodeForm.configuration, v_1630.name, ""), this.applyNodeForm());
          },
          setSharedRef: function (arg_1633) {
            var v_1634 = this.nodePrimaryRefField;
            v_1634 && (this.$set(this.nodeForm.configuration, v_1634.name, arg_1633 ? "ref://".concat(arg_1633) : ""), this.applyNodeForm());
          },
          syncProviderModelOptions: function (arg_1637) {
            if (arg_1637 && "custom" !== arg_1637) {
              var v_1638 = (("ai/localIntent" === this.nodeForm.type ? this.nodeForm.aiEmbeddingProviders : this.nodeForm.aiProviders) || []).find(function (arg_1645) {
                  return arg_1645.id === arg_1637;
                }),
                v_1639 = (this.nodeForm.fields || []).findIndex(function (arg_1647) {
                  return "model" === arg_1647.name;
                });
              if (v_1638 && !(v_1639 < 0)) {
                var v_1640 = this.nodeForm.fields[v_1639];
                this.$set(this.nodeForm.fields, v_1639, Object(v_23.a)(Object(v_23.a)({}, v_1640), {}, {
                  component: Object(v_23.a)(Object(v_23.a)({}, v_1640.component || {}), {}, {
                    type: "select",
                    options: v_1638.models || []
                  })
                }));
              }
            }
          },
          setEndpointRouterField: function (arg_1649, arg_1650) {
            var v_1651 = Array.isArray(this.nodeForm.routers) ? JSON.parse(JSON.stringify(this.nodeForm.routers)) : [],
              v_1652 = v_1651[0] || {
                id: "".concat(this.selectedNode && this.selectedNode.id, "-router"),
                params: [],
                from: {
                  path: "",
                  configuration: {},
                  processors: []
                },
                to: {
                  path: "",
                  configuration: {},
                  processors: []
                }
              };
            "path" === arg_1649 ? (v_1652.from = v_1652.from || {
              configuration: {},
              processors: []
            }, v_1652.from.path = arg_1650) : v_1652[arg_1649] = arg_1650, v_1651[0] = v_1652, this.$set(this.nodeForm, "routers", v_1651), this.applyNodeForm();
          },
          setEndpointRouteProperty: function (arg_1657, arg_1658) {
            var v_1659 = Array.isArray(this.nodeForm.routers) ? JSON.parse(JSON.stringify(this.nodeForm.routers)) : [],
              v_1660 = v_1659[0] || {
                id: "".concat(this.selectedNode && this.selectedNode.id, "-router"),
                params: [],
                from: {
                  path: "",
                  configuration: {},
                  processors: []
                },
                to: {
                  path: "",
                  configuration: {},
                  processors: []
                }
              };
            v_1660.params = Array.isArray(v_1660.params) ? v_1660.params : [], v_1660.from = v_1660.from || {
              path: "",
              configuration: {},
              processors: []
            }, v_1660.to = v_1660.to || {
              path: "",
              configuration: {},
              processors: []
            }, v_1660.from.configuration = v_1660.from.configuration || {}, v_1660.to.configuration = v_1660.to.configuration || {}, "method" === arg_1657 ? v_1660.params[0] = arg_1658 : "fromProcessors" === arg_1657 ? v_1660.from.processors = Array.isArray(arg_1658) ? arg_1658 : [] : "toProcessors" === arg_1657 ? v_1660.to.processors = Array.isArray(arg_1658) ? arg_1658 : [] : "wait" === arg_1657 ? v_1660.to.wait = Boolean(arg_1658) : "scheduleMessage" === arg_1657 ? v_1660.params[0] = arg_1658 : "scheduleType" === arg_1657 ? v_1660.params[1] = arg_1658 : "mcpDescription" === arg_1657 ? v_1660.params[0] = arg_1658 : "mcpInputSchema" === arg_1657 && (v_1660.params[1] = arg_1658), v_1659[0] = v_1660, this.$set(this.nodeForm, "routers", v_1659), this.applyNodeForm();
          },
          endpointProcessorOptions: function (arg_1665) {
            var v_1666 = this.nodeForm.routerForm && this.nodeForm.routerForm.options && this.nodeForm.routerForm.options[arg_1665];
            return Array.isArray(v_1666) ? v_1666 : [];
          },
          endpointRouterShowProcessors: function (arg_1669) {
            if (!this.nodeForm.routerForm) return !1;
            var v_1670 = this.nodeForm.routerForm["from" === arg_1669 ? "from" : "to"] && this.nodeForm.routerForm["from" === arg_1669 ? "from" : "to"].processors;
            return !v_1670 || !0 !== v_1670.hide;
          },
          blankEndpointRouter: function () {
            var v_1673 = this.nodeForm.type,
              v_1674 = "endpoint/http" === v_1673 ? ["POST"] : "endpoint/schedule" === v_1673 ? ["", ""] : [],
              v_1675 = {
                id: "router-".concat(this.selectedNode && this.selectedNode.id, "-").concat(Date.now()),
                params: v_1674,
                from: {
                  path: "",
                  desc: "",
                  inputSchema: "",
                  configuration: {},
                  processors: []
                },
                to: {
                  path: "",
                  configuration: {},
                  processors: [],
                  wait: !1
                }
              };
            return this.nodeForm.routerForm && this.nodeForm.routerForm.hide && (v_1675.from.path = "*"), v_1675;
          },
          addEndpointRouter: function () {
            this.endpointRouterForm = this.blankEndpointRouter(), this.endpointRouterEditing = !1, this.endpointRouterIndex = -1, this.endpointRouterVisible = !0;
          },
          editEndpointRouter: function (arg_1679) {
            if (this.endpointRouterForm = JSON.parse(JSON.stringify(arg_1679 || this.blankEndpointRouter())), this.endpointRouterForm.params = Array.isArray(this.endpointRouterForm.params) ? this.endpointRouterForm.params : [], "endpoint/mcpServer" === this.nodeForm.type) {
              var v_1680 = this.endpointRouterForm.from || {},
                v_1681 = v_1680.configuration || {};
              this.endpointRouterForm.params = [this.endpointRouterForm.params[0] || v_1680.desc || v_1681.description || "", this.endpointRouterForm.params[1] || v_1680.inputSchema || ""], delete v_1680.desc, delete v_1680.inputSchema, this.endpointRouterForm.from = v_1680;
            }
            this.endpointRouterForm.from = Object(v_23.a)(Object(v_23.a)({}, this.endpointRouterForm.from || {}), {}, {
              processors: Array.isArray(this.endpointRouterForm.from && this.endpointRouterForm.from.processors) ? this.endpointRouterForm.from.processors : []
            }), this.endpointRouterForm.to = Object(v_23.a)(Object(v_23.a)({}, this.endpointRouterForm.to || {}), {}, {
              processors: Array.isArray(this.endpointRouterForm.to && this.endpointRouterForm.to.processors) ? this.endpointRouterForm.to.processors : []
            }), this.endpointRouterIndex = (this.nodeForm.routers || []).findIndex(function (arg_1685) {
              return arg_1685 && arg_1685.id === arg_1679.id;
            }), this.endpointRouterEditing = !0, this.endpointRouterVisible = !0;
          },
          removeEndpointRouter: function (arg_1687) {
            var v_1688 = this;
            arg_1687 && this.selectedNode && this.graph && this.graph.getEdges().filter(function (arg_1693) {
              return arg_1693.getSourceCellId() === v_1688.selectedNode.id && (arg_1693.getData() || {}).routerId === arg_1687.id;
            }).forEach(function (arg_1695) {
              return v_1688.graph.removeEdge(arg_1695);
            });
            var v_1689 = (this.nodeForm.routers || []).filter(function (arg_1697) {
              return !arg_1687 || arg_1697.id !== arg_1687.id;
            });
            this.$set(this.nodeForm, "routers", v_1689), this.applyNodeForm(), this.endpointRouterIndex >= v_1689.length && (this.endpointRouterIndex = -1);
          },
          saveEndpointRouter: function () {
            var v_1699 = JSON.parse(JSON.stringify(this.endpointRouterForm || this.blankEndpointRouter()));
            if (v_1699.from = v_1699.from || {
              path: "",
              configuration: {},
              processors: []
            }, v_1699.to = v_1699.to || {
              path: "",
              configuration: {},
              processors: []
            }, v_1699.params = Array.isArray(v_1699.params) ? v_1699.params : [], delete v_1699.from.desc, delete v_1699.from.inputSchema, v_1699.id || (v_1699.id = "router-".concat(this.selectedNode && this.selectedNode.id, "-").concat(Date.now())), !(v_1699.from.path || this.nodeForm.routerForm && this.nodeForm.routerForm.hide)) return this.$message.error(this.$t("FlowManager.requiredField", {
              node: this.nodeForm.name,
              field: this.endpointRoutePathLabel
            }));
            if (["endpoint/schedule", "endpoint/mcpServer"].includes(this.nodeForm.type) && v_1699.params.length < 2 && (v_1699.params = [].concat(Object(v_26.a)(v_1699.params), Object(v_26.a)(Array(2 - v_1699.params.length).fill("")))), "endpoint/mcpServer" === this.nodeForm.type && !String(v_1699.params[0] || "").trim()) return this.$message.error(this.$t("FlowManager.requiredField", {
              node: this.nodeForm.name,
              field: this.$t("FlowManager.endpointMcpDescription")
            }));
            "endpoint/http" !== this.nodeForm.type || v_1699.params.length || (v_1699.params = ["POST"]);
            var v_1700 = (this.nodeForm.routers || []).map(function (arg_1705) {
              return JSON.parse(JSON.stringify(arg_1705));
            });
            if (this.endpointRouterEditing && this.endpointRouterIndex >= 0 ? v_1700.splice(this.endpointRouterIndex, 1, v_1699) : v_1700.push(v_1699), "endpoint/mcpServer" === this.nodeForm.type) {
              var v_1701 = v_1700.map(function (arg_1707) {
                return arg_1707 && arg_1707.from && arg_1707.from.path;
              }).filter(Boolean);
              if (new Set(v_1701).size !== v_1701.length) return this.$message.error(this.$t("FlowManager.duplicateRoute"));
            }
            this.$set(this.nodeForm, "routers", v_1700), this.applyNodeForm(), this.endpointRouterVisible = !1;
          },
          validateRequiredFields: function () {
            var v_1709,
              v_1710 = this,
              v_1711 = this.graph ? this.graph.getNodes() : [],
              v_1712 = Object(v_22.a)(v_1711);
            try {
              var v_1713,
                v_1714 = function () {
                  var v_1721 = v_1709.value,
                    v_1722 = v_1721.getData() || {},
                    v_1723 = v_1722.configuration || {},
                    v_1724 = v_1710.isMultiDataPointType(v_1722.type),
                    v_1725 = "ism/deviceStatusInput" === v_1722.type;
                  if ((v_1724 || ["ism/deviceOutput", "ism/writeAndConfirm", "ism/derivedDataOutput", "ism/alarmAction"].includes(v_1722.type)) && (!v_1723.deviceUuid || (v_1724 ? !(Array.isArray(v_1723.dataUuids) && v_1723.dataUuids.length) : !v_1723.dataUuid)) || v_1725 && !v_1723.deviceUuid) return v_1710.selectNode(v_1721), v_1710.$message.error(v_1710.$t(v_1725 ? "FlowManager.nodeDeviceRequired" : "FlowManager.nodeDataPointRequired", {
                    node: v_1722.name || v_1722.type
                  })), v_1710.$nextTick(function () {
                    return v_1710.openDevicePointSelector();
                  }), {
                    v: !1
                  };
                  if ("ec" === v_1722.componentKind && v_1722.routerForm && !v_1722.routerForm.hide) {
                    var v_1726 = Array.isArray(v_1722.routers) ? v_1722.routers : [],
                      v_1727 = v_1722.routerForm.from && v_1722.routerForm.from.path,
                      v_1728 = v_1722.routerForm.params,
                      v_1729 = v_1722.routerForm.from && v_1722.routerForm.from.desc,
                      v_1730 = v_1722.routerForm.from && v_1722.routerForm.from.inputSchema,
                      v_1731 = v_1726.length ? null : v_1727 || v_1728 || {
                        name: "path",
                        label: "Path",
                        required: !0
                      };
                    if (v_1726.some(function (arg_1747) {
                      var v_1748 = arg_1747 && arg_1747.from && arg_1747.from.path;
                      return v_1727 && v_1710.fieldIsRequired(v_1727) && !v_1748 ? (v_1731 = v_1727, !0) : !v_1728 || !v_1710.fieldIsRequired(v_1728) || "endpoint/schedule" !== v_1722.type || Array.isArray(arg_1747 && arg_1747.params) && arg_1747.params[0] ? !(!v_1729 || !v_1710.fieldIsRequired(v_1729) || "endpoint/mcpServer" !== v_1722.type || arg_1747 && String(Array.isArray(arg_1747.params) && arg_1747.params[0] || arg_1747.from && arg_1747.from.desc || "").trim()) && (v_1731 = Object(v_23.a)(Object(v_23.a)({}, v_1729), {}, {
                        name: "desc"
                      }), !0) : (v_1731 = v_1728, !0);
                    }), v_1731) return v_1710.selectNode(v_1721), v_1710.$message.error(v_1710.$t("FlowManager.requiredField", {
                      node: v_1722.name || v_1722.type,
                      field: v_1710.fieldText(v_1731, "label")
                    })), {
                      v: !1
                    };
                    if ("endpoint/mcpServer" === v_1722.type && v_1730) {
                      if (v_1726.find(function (arg_1751) {
                        return arg_1751 && (Array.isArray(arg_1751.params) && arg_1751.params[1] || arg_1751.from && arg_1751.from.inputSchema) && !v_1710.validJson(Array.isArray(arg_1751.params) && arg_1751.params[1] || arg_1751.from && arg_1751.from.inputSchema);
                      })) return v_1710.selectNode(v_1721), v_1710.$message.error(v_1710.$t("FlowManager.invalidField", {
                        node: v_1722.name || v_1722.type,
                        field: v_1710.fieldText(Object(v_23.a)(Object(v_23.a)({}, v_1730), {}, {
                          name: "inputSchema"
                        }), "label")
                      })), {
                        v: !1
                      };
                    }
                    if (v_1722.routerForm.from && v_1722.routerForm.from.path && v_1722.routerForm.from.path.unique) {
                      var v_1732 = v_1726.map(function (arg_1753) {
                        return arg_1753 && arg_1753.from && arg_1753.from.path;
                      }).filter(Boolean);
                      if (new Set(v_1732).size !== v_1732.length) return v_1710.selectNode(v_1721), v_1710.$message.error(v_1710.$t("FlowManager.duplicateRoute")), {
                        v: !1
                      };
                    }
                  }
                  var v_1733 = v_1710.fieldValidationIssue(v_1722.fields || [], v_1723) || v_1710.toolValidationIssue(v_1722, v_1723);
                  return v_1733 && "required" === v_1733.kind ? (v_1710.selectNode(v_1721), v_1710.$message.error(v_1710.$t("FlowManager.requiredField", {
                    node: v_1722.name || v_1722.type,
                    field: v_1710.fieldText(v_1733.field, "label")
                  })), {
                    v: !1
                  }) : v_1733 && "invalid" === v_1733.kind ? (v_1710.selectNode(v_1721), v_1710.$message.error(v_1710.$t("FlowManager.invalidField", {
                    node: v_1722.name || v_1722.type,
                    field: v_1710.fieldText(v_1733.field, "label")
                  })), {
                    v: !1
                  }) : void 0;
                };
              for (v_1712.s(); !(v_1709 = v_1712.n()).done;) if (v_1713 = v_1714()) return v_1713.v;
            } catch (v_1755) {
              v_1712.e(v_1755);
            } finally {
              v_1712.f();
            }
            return !0;
          },
          categoryLabel: function (arg_1757) {
            var v_1758 = "FlowManager.categories.".concat(arg_1757),
              v_1759 = this.$t(v_1758);
            return v_1759 === v_1758 ? arg_1757 : v_1759;
          },
          categoryIcon: function (arg_1763) {
            return {
              endpoint: "import",
              filter: "filter",
              transform: "swap",
              action: "thunderbolt",
              external: "api",
              ai: "robot",
              ci: "code",
              iot: "usb",
              stats: "line-chart",
              storage: "database",
              file: "file",
              knowledge: "book",
              flow: "branches",
              common: "branches",
              ism: "export"
            }[arg_1763] || "appstore";
          },
          categoryClass: function (arg_1765) {
            return "category-".concat(String(arg_1765 || "other").replace(/[^a-z0-9_-]/gi, "-"));
          },
          nodeColor: function (arg_1767, arg_1768) {
            return ["ism/deviceInput", "ism/realtimeAlarm", "ism/deviceStatusInput", "ism/staleDetector"].includes(arg_1768) ? {
              fill: "#eef8f7",
              stroke: "#0f9d8c"
            } : ["ism/historyData", "ism/historyAlarm", "ism/historyStats", "ism/changeFilter", "ism/dataQuality"].includes(arg_1768) ? {
              fill: "#fff8e8",
              stroke: "#c58b18"
            } : ["ism/dataAggregate", "ism/windowAggregate"].includes(arg_1768) ? {
              fill: "#eef7f3",
              stroke: "#3c8975"
            } : ["ism/deviceOutput", "ism/deviceBatchOutput", "ism/derivedDataOutput", "ism/writeAndConfirm", "ism/alarmAction"].includes(arg_1768) ? {
              fill: "#f1f8ee",
              stroke: "#559c3b"
            } : {
              endpoint: {
                fill: "#eef8f7",
                stroke: "#0f9d8c"
              },
              filter: {
                fill: "#fff8e8",
                stroke: "#c58b18"
              },
              transform: {
                fill: "#eff4fb",
                stroke: "#5176a8"
              },
              action: {
                fill: "#f1f8ee",
                stroke: "#559c3b"
              },
              external: {
                fill: "#fff3eb",
                stroke: "#c86c32"
              },
              flow: {
                fill: "#f3f0fa",
                stroke: "#7867a8"
              },
              common: {
                fill: "#f3f0fa",
                stroke: "#7867a8"
              }
            }[arg_1767] || {
              fill: "#f7f9fa",
              stroke: "#6f8190"
            };
          },
          defaultFieldValue: function (arg_1771) {
            return "bool" !== arg_1771.type && (this.isNumberField(arg_1771) ? 0 : this.isComplexField(arg_1771) ? arg_1771.type && arg_1771.type.startsWith("map") ? {} : [] : "");
          },
          hasOfficialDefault: function (arg_1773) {
            return Boolean(arg_1773) || 0 === arg_1773;
          },
          cloneFieldValue: function (arg_1775) {
            if (null == arg_1775) return arg_1775;
            if ("object" !== Object(v_27.a)(arg_1775)) return arg_1775;
            try {
              return JSON.parse(JSON.stringify(arg_1775));
            } catch (v_1777) {
              return arg_1775;
            }
          },
          isNumberField: function (arg_1779) {
            return /^(u?int|float)/.test(arg_1779.type || "");
          },
          isComplexField: function (arg_1781) {
            return /^(\[|map|struct)/.test(arg_1781.type || "") || arg_1781.fields && arg_1781.fields.length;
          },
          isCodeField: function (arg_1783) {
            return arg_1783.component && "codeEditor" === arg_1783.component.type;
          },
          complexFieldValue: function (arg_1785) {
            var v_1786 = this.nodeForm.configuration[arg_1785.name];
            try {
              return JSON.stringify(v_1786, null, 2);
            } catch (v_1789) {
              return String(null == v_1786 ? "" : v_1786);
            }
          },
          setComplexField: function (arg_1791, arg_1792) {
            try {
              this.$set(this.nodeForm.configuration, arg_1791.name, JSON.parse(arg_1792)), this.applyNodeForm();
            } catch (v_1795) {
              return;
            }
          },
          updateEdgeLabel: function (arg_1797, arg_1798) {
            var v_1799 = this.graph && this.graph.getCellById(arg_1797.getSourceCellId()),
              v_1800 = v_1799 && (v_1799.getData() || {}),
              v_1801 = v_1800 && v_1800.relationTypeLabels || {},
              v_1802 = v_1800 && "ec" === v_1800.componentKind && (v_1800.routers || []).find(function (arg_1811) {
                return arg_1811 && arg_1811.id === arg_1798;
              }),
              v_1803 = v_1802 ? this.endpointRouterLabel(v_1802, v_1800.type) : Object(v_32.b)(this.$i18n.locale, v_1801[arg_1798] || {
                Success: "成功",
                Pending: "等待",
                Failure: "失败",
                Default: "默认",
                Filtered: "过滤",
                True: "真",
                False: "假",
                window_event: "窗口事件",
                stream_event: "流事件"
              }[arg_1798] || arg_1798, arg_1798);
            arg_1797.setData(Object(v_23.a)(Object(v_23.a)({}, arg_1797.getData()), {}, {
              relation: arg_1798
            })), arg_1797.setLabels([{
              attrs: {
                label: {
                  text: v_1803,
                  fill: "#425466",
                  fontSize: 11,
                  fontWeight: 600
                },
                body: {
                  fill: "#fff",
                  stroke: "#cbd5dc",
                  strokeWidth: 1,
                  rx: 8,
                  ry: 8
                }
              }
            }]);
          },
          endpointRouterLabel: function (arg_1813, arg_1814) {
            if (!arg_1813) return "";
            if ("endpoint/mcpServer" === arg_1814) return arg_1813.from && arg_1813.from.path || arg_1813.id || "";
            var v_1815 = Array.isArray(arg_1813.params) ? arg_1813.params.join(" ") : "",
              v_1816 = arg_1813.from && arg_1813.from.path || "";
            return "".concat(v_1815).concat(v_1815 && v_1816 ? " " : "").concat(v_1816).trim() || arg_1813.id || "";
          },
          ensureEndpointEdgeRouter: function (arg_1821) {
            var v_1822 = this,
              v_1823 = this.graph && this.graph.getCellById(arg_1821.getSourceCellId());
            if (v_1823) {
              var v_1824 = v_1823.getData() || {},
                v_1825 = Array.isArray(v_1824.routers) ? JSON.parse(JSON.stringify(v_1824.routers)) : [],
                v_1826 = arg_1821.getTargetCellId(),
                v_1827 = v_1825.find(function (arg_1837) {
                  return arg_1837 && arg_1837.to && v_1822.endpointPathTargets(arg_1837.to.path, v_1826);
                });
              if (!v_1827) {
                var v_1828 = new Set(this.graph.getEdges().filter(function (arg_1839) {
                  return arg_1839 !== arg_1821 && arg_1839.getSourceCellId() === v_1823.id;
                }).map(function (arg_1841) {
                  return (arg_1841.getData() || {}).routerId;
                }).filter(Boolean));
                v_1827 = v_1825.find(function (arg_1843) {
                  return arg_1843 && arg_1843.id && !v_1828.has(arg_1843.id) && !(arg_1843.to && arg_1843.to.path);
                });
              }
              if (!v_1827) v_1827 = {
                id: "router-".concat(v_1823.id, "-").concat(v_1825.length + 1),
                params: [],
                from: {
                  path: v_1824.routerForm && v_1824.routerForm.hide ? "*" : "",
                  configuration: {},
                  processors: []
                },
                to: {
                  path: "node:".concat(v_1826),
                  configuration: {},
                  processors: []
                }
              }, v_1825.push(v_1827);
              arg_1821.setData(Object(v_23.a)(Object(v_23.a)({}, arg_1821.getData() || {}), {}, {
                relation: v_1827.id,
                routerId: v_1827.id
              })), v_1823.setData(Object(v_23.a)(Object(v_23.a)({}, v_1824), {}, {
                routers: v_1825
              })), this.selectedNode && this.selectedNode.id === v_1823.id && this.$set(this.nodeForm, "routers", JSON.parse(JSON.stringify(v_1825))), this.updateEdgeLabel(arg_1821, v_1827.id);
            }
          },
          endpointPathTargets: function (arg_1845, arg_1846) {
            var v_1847 = String(arg_1845 || "");
            return v_1847 === "node:".concat(arg_1846) || v_1847.endsWith(":".concat(arg_1846));
          },
          setEdgeRelation: function (arg_1851) {
            if (this.selectedEdge) {
              var v_1852 = this.graph && this.graph.getCellById(this.selectedEdge.getSourceCellId()),
                v_1853 = v_1852 && (v_1852.getData() || {});
              if (v_1853 && "ec" === v_1853.componentKind) (v_1853.routers || []).find(function (arg_1857) {
                return arg_1857 && arg_1857.id === arg_1851;
              }), this.selectedEdge.setData(Object(v_23.a)(Object(v_23.a)({}, this.selectedEdge.getData()), {}, {
                relation: arg_1851,
                routerId: arg_1851
              })), this.updateEdgeLabel(this.selectedEdge, arg_1851);else this.updateEdgeLabel(this.selectedEdge, arg_1851);
            }
          },
          deleteSelectedEdge: function () {
            var v_1859 = this.getGraphSelectedCell("edge") || this.selectedEdge;
            v_1859 && this.graph && this.graph.getCellById(v_1859.id) && (this.graph.removeEdge(v_1859), this.clearGraphSelection());
          },
          formatDateTime: function (arg_1861) {
            if (!arg_1861) return "-";
            var v_1862 = new Date(arg_1861);
            if (Number.isNaN(v_1862.getTime())) return String(arg_1861);
            var v_1863 = function (arg_1867) {
              return String(arg_1867).padStart(2, "0");
            };
            return "".concat(v_1862.getFullYear(), "-").concat(v_1863(v_1862.getMonth() + 1), "-").concat(v_1863(v_1862.getDate()), " ").concat(v_1863(v_1862.getHours()), ":").concat(v_1863(v_1862.getMinutes()), ":").concat(v_1863(v_1862.getSeconds()));
          }
        }
      },
      v_39 = v_38,
      v_40 = (arg_21("5b3a"), Object(v_37.a)(v_39, function () {
        var v_1869 = this,
          v_1870 = v_1869._self._c;
        return v_1870("div", {
          staticClass: "flow-page",
          class: {
            "standalone-designer": v_1869.standaloneDesigner
          }
        }, [v_1869.editorVisible ? [v_1870("header", {
          staticClass: "flow-toolbar"
        }, [v_1870("div", {
          staticClass: "toolbar-leading"
        }, [v_1870("a-button", {
          staticClass: "toolbar-back",
          attrs: {
            title: v_1869.$t("FlowManager.backToList"),
            shape: "circle",
            icon: "arrow-left"
          },
          on: {
            click: v_1869.closeEditor
          }
        }), v_1870("span", {
          staticClass: "toolbar-divider"
        }), v_1870("a-button", {
          staticClass: "toolbar-command",
          attrs: {
            title: v_1869.$t("FlowManager.toolbox"),
            icon: "appstore",
            type: v_1869.paletteCollapsed ? "default" : "primary"
          },
          on: {
            click: v_1869.togglePalette
          }
        }, [v_1869._v(" " + v_1869._s(v_1869.$t("FlowManager.toolbox")) + " ")]), v_1870("a-button", {
          staticClass: "toolbar-command",
          attrs: {
            title: v_1869.$t("FlowManager.properties"),
            icon: "setting",
            type: v_1869.propertiesVisible ? "primary" : "default"
          },
          on: {
            click: v_1869.toggleProperties
          }
        }, [v_1869._v(" " + v_1869._s(v_1869.$t("FlowManager.properties")) + " ")]), v_1870("span", {
          staticClass: "toolbar-divider"
        }), v_1870("a-button", {
          staticClass: "toolbar-command",
          attrs: {
            title: v_1869.$t("FlowManager.validate"),
            icon: "check-circle",
            disabled: !v_1869.current
          },
          on: {
            click: v_1869.validateCurrent
          }
        }, [v_1869._v(" " + v_1869._s(v_1869.$t("FlowManager.validate")) + " ")]), v_1870("a-button", {
          staticClass: "toolbar-command",
          attrs: {
            title: v_1869.$t("FlowManager.publish"),
            icon: "cloud-upload",
            disabled: !v_1869.current || !v_1869.current.FlowUuid
          },
          on: {
            click: v_1869.publishCurrent
          }
        }, [v_1869._v(" " + v_1869._s(v_1869.$t("FlowManager.publish")) + " ")]), v_1870("span", {
          staticClass: "toolbar-divider"
        }), v_1870("a-button", {
          staticClass: "toolbar-command",
          attrs: {
            title: v_1869.$t("FlowManager.undo"),
            icon: "undo"
          },
          on: {
            click: function (arg_1873) {
              v_1869.graph && v_1869.graph.undo && v_1869.graph.undo();
            }
          }
        }, [v_1869._v(" " + v_1869._s(v_1869.$t("FlowManager.undo")) + " ")]), v_1870("a-button", {
          staticClass: "toolbar-command",
          attrs: {
            title: v_1869.$t("FlowManager.redo"),
            icon: "redo"
          },
          on: {
            click: function (arg_1875) {
              v_1869.graph && v_1869.graph.redo && v_1869.graph.redo();
            }
          }
        }, [v_1869._v(" " + v_1869._s(v_1869.$t("FlowManager.redo")) + " ")]), v_1870("a-button", {
          staticClass: "toolbar-command",
          attrs: {
            title: v_1869.$t("FlowManager.zoomToFit"),
            icon: "fullscreen"
          },
          on: {
            click: function (arg_1877) {
              v_1869.graph && v_1869.graph.zoomToFit({
                padding: 40
              });
            }
          }
        }, [v_1869._v(" " + v_1869._s(v_1869.$t("FlowManager.zoomToFit")) + " ")]), v_1870("div", {
          staticClass: "header-confirm-actions"
        }, [v_1870("a-button", {
          staticClass: "header-save toolbar-command",
          attrs: {
            title: v_1869.$t("FlowManager.save"),
            icon: "check",
            loading: v_1869.saving
          },
          on: {
            click: v_1869.saveCurrent
          }
        }, [v_1869._v(" " + v_1869._s(v_1869.$t("FlowManager.save")) + " ")]), v_1870("a-button", {
          staticClass: "header-cancel toolbar-command",
          attrs: {
            title: v_1869.$t("FlowManager.cancel"),
            icon: "close"
          },
          on: {
            click: function (arg_1879) {
              v_1869.current && v_1869.loadDSL(v_1869.current.DraftJSON);
            }
          }
        }, [v_1869._v(" " + v_1869._s(v_1869.$t("FlowManager.cancel")) + " ")])], 1)], 1), v_1869.current ? v_1870("div", {
          staticClass: "flow-title"
        }, [v_1870("div", {
          staticClass: "flow-title-main"
        }, [v_1870("span", {
          staticClass: "run-dot",
          class: 1 === v_1869.current.Status ? "online" : "offline"
        }), v_1870("strong", [v_1869._v(v_1869._s(v_1869.current.Name))])]), v_1870("div", {
          staticClass: "flow-title-meta"
        }, [v_1870("span", {
          staticClass: "flow-status",
          class: 1 === v_1869.current.Status ? "is-online" : "is-draft"
        }, [v_1869._v(" " + v_1869._s(1 === v_1869.current.Status ? v_1869.$t("FlowManager.running") : v_1869.$t("FlowManager.unpublished")) + " ")]), v_1870("span", {
          staticClass: "flow-meta-divider"
        }), v_1870("small", [v_1869._v(v_1869._s(v_1869.$t("FlowManager.version")) + " " + v_1869._s(v_1869.current.Version || 0))])])]) : v_1870("div", {
          staticClass: "flow-title"
        }, [v_1870("strong", [v_1869._v(v_1869._s(v_1869.$t("FlowManager.title")))])]), v_1870("div", {
          staticClass: "toolbar-actions"
        }, [v_1870("a-button", {
          staticClass: "toolbar-text-button",
          attrs: {
            title: v_1869.$t("FlowManager.debugHint"),
            icon: "bug",
            disabled: !v_1869.current
          },
          on: {
            click: v_1869.openDebug
          }
        }, [v_1869._v(v_1869._s(v_1869.$t("FlowManager.debug")))]), v_1870("a-button", {
          staticClass: "toolbar-text-button",
          attrs: {
            title: v_1869.$t("FlowManager.helpHint"),
            icon: "question-circle"
          },
          on: {
            click: function (arg_1881) {
              return v_1869.openHelp();
            }
          }
        }, [v_1869._v(v_1869._s(v_1869.$t("FlowManager.help")))])], 1)]), v_1870("div", {
          staticClass: "flow-workspace"
        }, [v_1869.paletteCollapsed ? v_1870("aside", {
          staticClass: "collapsed-panel collapsed-panel-left",
          on: {
            click: v_1869.togglePalette
          }
        }, [v_1870("a-icon", {
          attrs: {
            type: "double-right"
          }
        }), v_1870("span", [v_1869._v(v_1869._s(v_1869.$t("FlowManager.toolbox")))])], 1) : v_1870("aside", {
          staticClass: "component-palette"
        }, [v_1870("div", {
          staticClass: "panel-header"
        }, [v_1870("strong", [v_1869._v(v_1869._s(v_1869.$t("FlowManager.toolbox")))]), v_1870("a-button", {
          attrs: {
            type: "link",
            icon: "double-left",
            title: v_1869.$t("displayConfig.collapse")
          },
          on: {
            click: v_1869.togglePalette
          }
        })], 1), v_1870("div", {
          staticClass: "palette-body"
        }, [v_1870("nav", {
          staticClass: "palette-categories"
        }, v_1869._l(v_1869.catalogCategories, function (arg_1883) {
          return v_1870("a-tooltip", {
            key: arg_1883.category,
            attrs: {
              placement: "right"
            }
          }, [v_1870("template", {
            slot: "title"
          }, [v_1869._v(v_1869._s(v_1869.categoryLabel(arg_1883.category)) + "（" + v_1869._s(arg_1883.count) + "）")]), v_1870("button", {
            class: {
              active: v_1869.selectedCategory === arg_1883.category
            },
            on: {
              click: function (arg_1885) {
                return v_1869.selectCategory(arg_1883.category);
              }
            }
          }, [v_1870("a-icon", {
            attrs: {
              type: v_1869.categoryIcon(arg_1883.category)
            }
          }), v_1870("span", [v_1869._v(v_1869._s(arg_1883.count))])], 1)], 2);
        }), 1), v_1870("div", {
          staticClass: "palette-content"
        }, [v_1870("a-input", {
          staticClass: "palette-search",
          attrs: {
            "allow-clear": "",
            placeholder: v_1869.$t("FlowManager.searchComponents")
          },
          model: {
            value: v_1869.paletteSearch,
            callback: function (arg_1887) {
              v_1869.paletteSearch = arg_1887;
            },
            expression: "paletteSearch"
          }
        }, [v_1870("a-icon", {
          attrs: {
            slot: "prefix",
            type: "search"
          },
          slot: "prefix"
        })], 1), v_1870("div", {
          staticClass: "palette-heading"
        }, [v_1870("span", [v_1870("a-icon", {
          attrs: {
            type: v_1869.categoryIcon(v_1869.activeCatalogCategory)
          }
        }), v_1869._v(v_1869._s(v_1869.activeCatalogTitle))], 1), v_1870("small", [v_1869._v(v_1869._s(v_1869.visibleComponents.length))])]), v_1869.visibleComponents.length ? v_1870("div", {
          staticClass: "palette-grid"
        }, v_1869._l(v_1869.visibleComponents, function (arg_1889) {
          return v_1870("button", {
            key: arg_1889.type,
            staticClass: "palette-node",
            class: v_1869.categoryClass(v_1869.componentCategory(arg_1889)),
            attrs: {
              title: arg_1889.unsafe ? v_1869.$t("FlowManager.unsafeComponent") : arg_1889.desc || arg_1889.type,
              disabled: arg_1889.unsafe,
              draggable: !arg_1889.unsafe
            },
            on: {
              dragstart: function (arg_1891) {
                return v_1869.startComponentDrag(arg_1889, arg_1891);
              },
              dragend: function (arg_1893) {
                v_1869.draggingComponent = null;
              },
              click: function (arg_1895) {
                return v_1869.addCatalogNode(arg_1889);
              }
            }
          }, [v_1870("span", {
            staticClass: "node-icon"
          }, [v_1870("a-icon", {
            attrs: {
              type: v_1869.componentIcon(arg_1889)
            }
          })], 1), v_1870("span", {
            staticClass: "node-copy"
          }, [v_1870("strong", [v_1869._v(v_1869._s(v_1869.componentLabel(arg_1889)))]), v_1870("small", [v_1869._v(v_1869._s(v_1869.componentSourceLabel(arg_1889)))])]), arg_1889.unsafe ? v_1870("a-icon", {
            staticClass: "node-lock",
            attrs: {
              type: "lock"
            }
          }) : v_1869._e()], 1);
        }), 0) : v_1870("a-empty", {
          attrs: {
            description: v_1869.$t("FlowManager.noComponents")
          }
        })], 1)])]), v_1870("main", {
          ref: "designer",
          staticClass: "designer",
          on: {
            dragover: function (arg_1897) {
              arg_1897.preventDefault();
            },
            drop: function (arg_1899) {
              return arg_1899.preventDefault(), v_1869.dropComponent.apply(null, arguments);
            }
          }
        }, [v_1870("div", {
          ref: "graph",
          staticClass: "graph"
        }), v_1870("div", {
          staticClass: "canvas-toolbar",
          on: {
            mousedown: function (arg_1901) {
              arg_1901.stopPropagation();
            },
            click: function (arg_1903) {
              arg_1903.stopPropagation();
            }
          }
        }, [v_1870("span", {
          staticClass: "canvas-toolbar-label"
        }, [v_1870("a-icon", {
          attrs: {
            type: "deployment-unit"
          }
        }), v_1869._v(v_1869._s(v_1869.$t("FlowManager.title")))], 1), v_1869.debugPlaybackSteps.length ? [v_1870("span", {
          staticClass: "debug-playback-status",
          class: "is-".concat(v_1869.debugPlaybackState)
        }, [v_1870("span", {
          staticClass: "debug-playback-dot"
        }), v_1870("strong", [v_1869._v(v_1869._s(v_1869.debugPlaybackLabel))]), v_1870("small", [v_1869._v(v_1869._s(Math.min(v_1869.debugPlaybackIndex + 1, v_1869.debugPlaybackSteps.length)) + "/" + v_1869._s(v_1869.debugPlaybackSteps.length))])]), v_1870("a-tooltip", {
          attrs: {
            title: "playing" === v_1869.debugPlaybackState ? v_1869.$t("FlowManager.pausePlayback") : v_1869.$t("FlowManager.resumePlayback")
          }
        }, [v_1870("a-button", {
          attrs: {
            shape: "circle",
            icon: "playing" === v_1869.debugPlaybackState ? "pause" : "caret-right",
            disabled: "completed" === v_1869.debugPlaybackState
          },
          on: {
            click: v_1869.toggleDebugPlayback
          }
        })], 1), v_1870("a-tooltip", {
          attrs: {
            title: v_1869.$t("FlowManager.replayPlayback")
          }
        }, [v_1870("a-button", {
          attrs: {
            shape: "circle",
            icon: "reload"
          },
          on: {
            click: v_1869.replayDebugPlayback
          }
        })], 1), v_1870("a-tooltip", {
          attrs: {
            title: v_1869.$t("FlowManager.clearPlayback")
          }
        }, [v_1870("a-button", {
          attrs: {
            shape: "circle",
            icon: "close"
          },
          on: {
            click: v_1869.clearDebugPlayback
          }
        })], 1)] : v_1869._e(), v_1870("span", {
          staticClass: "canvas-toolbar-divider"
        }), v_1870("a-button", {
          attrs: {
            shape: "circle",
            icon: "fullscreen",
            title: v_1869.$t("FlowManager.zoomToFit")
          },
          on: {
            click: function (arg_1905) {
              v_1869.graph && v_1869.graph.zoomToFit({
                padding: 40
              });
            }
          }
        })], 2), v_1869.selectedNode ? v_1870("div", {
          staticClass: "node-action-toolbar",
          style: v_1869.nodeActionStyle,
          on: {
            mousedown: function (arg_1907) {
              arg_1907.stopPropagation();
            },
            click: function (arg_1909) {
              arg_1909.stopPropagation();
            }
          }
        }, [v_1870("a-tooltip", {
          attrs: {
            title: v_1869.$t("FlowManager.editNode")
          }
        }, [v_1870("a-button", {
          staticClass: "node-action-edit",
          attrs: {
            shape: "circle",
            icon: "edit"
          },
          on: {
            click: v_1869.editSelectedNode
          }
        })], 1), v_1870("a-tooltip", {
          attrs: {
            title: v_1869.$t("FlowManager.deleteNode")
          }
        }, [v_1870("a-button", {
          staticClass: "node-action-delete",
          attrs: {
            shape: "circle",
            icon: "delete"
          },
          on: {
            click: v_1869.deleteSelected
          }
        })], 1), v_1870("a-tooltip", {
          attrs: {
            title: v_1869.selectedNodeIsEndpoint ? v_1869.$t("FlowManager.endpointRunUnsupported") : v_1869.$t("FlowManager.runFromNode")
          }
        }, [v_1870("a-button", {
          staticClass: "node-action-run",
          attrs: {
            shape: "circle",
            icon: "play-circle",
            disabled: v_1869.selectedNodeIsEndpoint || v_1869.nodeExecuting,
            loading: v_1869.nodeExecuting && "from" === v_1869.nodeExecutionMode
          },
          on: {
            click: function (arg_1911) {
              return v_1869.runSelectedNode(!1);
            }
          }
        })], 1), v_1870("a-tooltip", {
          attrs: {
            title: v_1869.selectedNodeIsEndpoint ? v_1869.$t("FlowManager.endpointRunUnsupported") : v_1869.$t("FlowManager.runOnlyNode")
          }
        }, [v_1870("a-button", {
          staticClass: "node-action-only",
          attrs: {
            shape: "circle",
            icon: "caret-right",
            disabled: v_1869.selectedNodeIsEndpoint || v_1869.nodeExecuting,
            loading: v_1869.nodeExecuting && "only" === v_1869.nodeExecutionMode
          },
          on: {
            click: function (arg_1913) {
              return v_1869.runSelectedNode(!0);
            }
          }
        })], 1)], 1) : v_1869._e(), v_1870("div", {
          staticClass: "canvas-status"
        }, [v_1870("span", {
          staticClass: "canvas-status-dot"
        }), v_1869._v(v_1869._s(v_1869.current ? v_1869.$t("FlowManager.version") + " " + (v_1869.current.Version || 0) : v_1869.$t("FlowManager.title")))])]), v_1869.propertiesVisible ? v_1870("aside", {
          staticClass: "flow-properties"
        }, [v_1870("div", {
          staticClass: "panel-header"
        }, [v_1870("strong", [v_1869._v(v_1869._s(v_1869.$t("FlowManager.properties")))]), v_1870("span", {
          staticClass: "panel-header-actions"
        }, [v_1869.selectedNode ? v_1870("a-button", {
          attrs: {
            type: "link",
            icon: "question-circle",
            title: v_1869.$t("FlowManager.componentHelp")
          },
          on: {
            click: function (arg_1915) {
              return v_1869.openHelp(v_1869.nodeForm.type);
            }
          }
        }) : v_1869._e(), v_1870("a-button", {
          attrs: {
            type: "link",
            icon: "double-right",
            title: v_1869.$t("displayConfig.collapse")
          },
          on: {
            click: v_1869.toggleProperties
          }
        })], 1)]), v_1870("div", {
          staticClass: "properties-content"
        }, [v_1869.selectedNode ? [v_1870("a-form", {
          attrs: {
            layout: "vertical"
          }
        }, [v_1870("a-form-item", {
          attrs: {
            label: v_1869.$t("FlowManager.nodeName")
          }
        }, [v_1870("a-input", {
          on: {
            change: v_1869.applyNodeForm
          },
          model: {
            value: v_1869.nodeForm.name,
            callback: function (arg_1917) {
              v_1869.$set(v_1869.nodeForm, "name", arg_1917);
            },
            expression: "nodeForm.name"
          }
        })], 1), v_1869.deviceDataBindingNode ? v_1870("a-form-item", {
          attrs: {
            label: v_1869.deviceDataPointFieldLabel,
            required: "",
            help: v_1869.deviceDataPointHelp
          }
        }, [v_1870("a-button", {
          staticClass: "data-point-selector",
          attrs: {
            block: ""
          },
          on: {
            click: v_1869.openDevicePointSelector
          }
        }, [v_1870("a-icon", {
          attrs: {
            type: "database"
          }
        }), v_1870("span", [v_1869._v(v_1869._s(v_1869.deviceDataPointDisplay || v_1869.deviceDataPointPlaceholder))]), v_1870("a-icon", {
          attrs: {
            type: "right"
          }
        })], 1)], 1) : v_1869._e(), v_1869.nodePrimaryRefField ? [v_1870("a-form-item", {
          attrs: {
            label: v_1869.$t("FlowManager.connectionMode")
          }
        }, [v_1870("a-select", {
          staticStyle: {
            width: "100%"
          },
          attrs: {
            value: v_1869.nodeRefMode
          },
          on: {
            change: v_1869.setNodeRefMode
          }
        }, [v_1870("a-select-option", {
          attrs: {
            value: "custom"
          }
        }, [v_1869._v(v_1869._s(v_1869.$t("FlowManager.customConnection")))]), v_1870("a-select-option", {
          attrs: {
            value: "shared"
          }
        }, [v_1869._v(v_1869._s(v_1869.$t("FlowManager.sharedConnection")))])], 1)], 1), "shared" === v_1869.nodeRefMode ? v_1870("a-form-item", {
          attrs: {
            label: v_1869.fieldText(v_1869.nodePrimaryRefField, "label")
          }
        }, [v_1870("a-select", {
          staticStyle: {
            width: "100%"
          },
          attrs: {
            value: v_1869.sharedRefId,
            "show-search": "",
            "allow-clear": "",
            "option-filter-prop": "children"
          },
          on: {
            change: v_1869.setSharedRef
          }
        }, v_1869._l(v_1869.sharedRefOptions, function (arg_1919) {
          return v_1870("a-select-option", {
            key: arg_1919.value,
            attrs: {
              value: arg_1919.value
            }
          }, [v_1869._v(v_1869._s(arg_1919.label))]);
        }), 1)], 1) : v_1869._e()] : v_1869._e(), v_1869._l(v_1869.visibleNodeFields, function (arg_1921) {
          return v_1870("a-form-item", {
            key: arg_1921.name,
            attrs: {
              label: v_1869.fieldText(arg_1921, "label"),
              required: v_1869.fieldIsRequired(arg_1921),
              help: v_1869.fieldText(arg_1921, "desc")
            }
          }, [v_1870("flow-field-editor", {
            attrs: {
              field: arg_1921,
              value: v_1869.nodeForm.configuration[arg_1921.name],
              labeler: v_1869.fieldLabeler,
              "option-labeler": v_1869.fieldOptionLabeler,
              "rule-chain-options": v_1869.flowRuleChainOptions,
              "node-options": v_1869.fieldNodeOptions(arg_1921),
              "tool-options": v_1869.nodeForm.toolOptions || []
            },
            on: {
              input: function (arg_1923) {
                return v_1869.setNodeField(arg_1921.name, arg_1923);
              }
            }
          })], 1);
        }), v_1869.selectedNodeIsEndpoint && v_1869.endpointRouterFields.length ? [v_1870("a-divider", {
          attrs: {
            orientation: "left"
          }
        }, [v_1869._v(v_1869._s(v_1869.$t("FlowManager.endpointRoute")))]), v_1869._l(v_1869.endpointRouterFields, function (arg_1925) {
          return v_1870("a-form-item", {
            key: "router-".concat(arg_1925.name),
            attrs: {
              label: v_1869.fieldText(arg_1925, "label"),
              required: v_1869.fieldIsRequired(arg_1925),
              help: v_1869.fieldText(arg_1925, "desc")
            }
          }, [v_1870("flow-field-editor", {
            attrs: {
              field: arg_1925,
              value: v_1869.endpointRouterConfiguration[arg_1925.name],
              labeler: v_1869.fieldLabeler,
              "option-labeler": v_1869.fieldOptionLabeler,
              "rule-chain-options": v_1869.flowRuleChainOptions,
              "node-options": v_1869.flowNodeOptions
            },
            on: {
              input: function (arg_1927) {
                return v_1869.setEndpointRouterField(arg_1925.name, arg_1927);
              }
            }
          })], 1);
        })] : v_1869._e(), v_1869.selectedNodeIsEndpoint && v_1869.endpointRouteVisible ? [v_1870("div", {
          staticClass: "endpoint-router-toolbar"
        }, [v_1870("strong", [v_1869._v(v_1869._s(v_1869.$t("FlowManager.endpointRoutes")))]), v_1870("a-button", {
          attrs: {
            type: "primary",
            size: "small",
            icon: "plus"
          },
          on: {
            click: v_1869.addEndpointRouter
          }
        }, [v_1869._v(v_1869._s(v_1869.$t("FlowManager.addRoute")))])], 1), v_1869.nodeForm.routers && v_1869.nodeForm.routers.length ? v_1870("a-list", {
          staticClass: "endpoint-router-list",
          attrs: {
            size: "small",
            bordered: ""
          }
        }, v_1869._l(v_1869.nodeForm.routers, function (arg_1929) {
          return v_1870("a-list-item", {
            key: arg_1929.id
          }, [v_1870("div", {
            staticClass: "endpoint-router-row"
          }, [v_1870("span", {
            staticClass: "endpoint-router-label"
          }, [v_1869._v(v_1869._s(v_1869.endpointRouterLabel(arg_1929, v_1869.nodeForm.type) || arg_1929.id))]), v_1870("span", [v_1870("a-button", {
            attrs: {
              type: "link",
              size: "small",
              icon: "edit"
            },
            on: {
              click: function (arg_1931) {
                return v_1869.editEndpointRouter(arg_1929);
              }
            }
          }), v_1870("a-button", {
            staticClass: "danger-link",
            attrs: {
              type: "link",
              size: "small",
              icon: "delete"
            },
            on: {
              click: function (arg_1933) {
                return v_1869.removeEndpointRouter(arg_1929);
              }
            }
          })], 1)])]);
        }), 1) : v_1869._e(), "endpoint/http" === v_1869.nodeForm.type ? v_1870("a-form-item", {
          attrs: {
            label: v_1869.$t("FlowManager.endpointMethod")
          }
        }, [v_1870("a-select", {
          staticStyle: {
            width: "100%"
          },
          attrs: {
            value: v_1869.endpointMethod
          },
          on: {
            change: function (arg_1935) {
              return v_1869.setEndpointRouteProperty("method", arg_1935);
            }
          }
        }, v_1869._l(v_1869.endpointHttpMethods, function (arg_1937) {
          return v_1870("a-select-option", {
            key: arg_1937,
            attrs: {
              value: arg_1937
            }
          }, [v_1869._v(v_1869._s(arg_1937))]);
        }), 1)], 1) : v_1869._e(), v_1869.endpointShowFromProcessors ? v_1870("a-form-item", {
          attrs: {
            label: v_1869.$t("FlowManager.endpointFromProcessors")
          }
        }, [v_1870("a-select", {
          staticStyle: {
            width: "100%"
          },
          attrs: {
            value: v_1869.endpointFromProcessors,
            mode: "tags"
          },
          on: {
            change: function (arg_1939) {
              return v_1869.setEndpointRouteProperty("fromProcessors", arg_1939);
            }
          }
        }, v_1869._l(v_1869.endpointProcessorOptions("inProcessors"), function (arg_1941) {
          return v_1870("a-select-option", {
            key: arg_1941,
            attrs: {
              value: arg_1941
            }
          }, [v_1869._v(v_1869._s(arg_1941))]);
        }), 1)], 1) : v_1869._e(), v_1869.endpointShowToProcessors ? v_1870("a-form-item", {
          attrs: {
            label: v_1869.$t("FlowManager.endpointToProcessors")
          }
        }, [v_1870("a-select", {
          staticStyle: {
            width: "100%"
          },
          attrs: {
            value: v_1869.endpointToProcessors,
            mode: "tags"
          },
          on: {
            change: function (arg_1943) {
              return v_1869.setEndpointRouteProperty("toProcessors", arg_1943);
            }
          }
        }, v_1869._l(v_1869.endpointProcessorOptions("outProcessors"), function (arg_1945) {
          return v_1870("a-select-option", {
            key: arg_1945,
            attrs: {
              value: arg_1945
            }
          }, [v_1869._v(v_1869._s(arg_1945))]);
        }), 1)], 1) : v_1869._e(), "endpoint/http" === v_1869.nodeForm.type ? v_1870("a-form-item", {
          attrs: {
            label: v_1869.$t("FlowManager.endpointWait")
          }
        }, [v_1870("a-switch", {
          attrs: {
            checked: v_1869.endpointWait
          },
          on: {
            change: function (arg_1947) {
              return v_1869.setEndpointRouteProperty("wait", arg_1947);
            }
          }
        })], 1) : v_1869._e(), "endpoint/schedule" === v_1869.nodeForm.type ? [v_1870("a-form-item", {
          attrs: {
            label: v_1869.$t("FlowManager.endpointScheduleMessage")
          }
        }, [v_1870("a-textarea", {
          attrs: {
            value: v_1869.endpointScheduleMessage,
            rows: 3
          },
          on: {
            change: function (arg_1949) {
              return v_1869.setEndpointRouteProperty("scheduleMessage", arg_1949.target.value);
            }
          }
        })], 1), v_1870("a-form-item", {
          attrs: {
            label: v_1869.$t("FlowManager.endpointScheduleType")
          }
        }, [v_1870("a-select", {
          staticStyle: {
            width: "100%"
          },
          attrs: {
            value: v_1869.endpointScheduleType
          },
          on: {
            change: function (arg_1951) {
              return v_1869.setEndpointRouteProperty("scheduleType", arg_1951);
            }
          }
        }, [v_1870("a-select-option", {
          attrs: {
            value: "JSON"
          }
        }, [v_1869._v("JSON")]), v_1870("a-select-option", {
          attrs: {
            value: "TEXT"
          }
        }, [v_1869._v("TEXT")])], 1)], 1)] : v_1869._e(), "endpoint/mcpServer" === v_1869.nodeForm.type ? v_1870("a-form-item", {
          attrs: {
            label: v_1869.$t("FlowManager.endpointMcpDescription")
          }
        }, [v_1870("a-textarea", {
          attrs: {
            value: v_1869.endpointMcpDescription,
            rows: 3
          },
          on: {
            change: function (arg_1953) {
              return v_1869.setEndpointRouteProperty("mcpDescription", arg_1953.target.value);
            }
          }
        })], 1) : v_1869._e(), "endpoint/mcpServer" === v_1869.nodeForm.type ? v_1870("a-form-item", {
          attrs: {
            label: v_1869.$t("FlowManager.endpointMcpSchema")
          }
        }, [v_1870("a-textarea", {
          staticClass: "code-editor",
          attrs: {
            value: v_1869.endpointMcpInputSchema,
            rows: 8
          },
          on: {
            change: function (arg_1955) {
              return v_1869.setEndpointRouteProperty("mcpInputSchema", arg_1955.target.value);
            }
          }
        })], 1) : v_1869._e()] : v_1869._e(), v_1870("a-button", {
          attrs: {
            type: "danger",
            icon: "delete",
            block: ""
          },
          on: {
            click: v_1869.deleteSelected
          }
        }, [v_1869._v(v_1869._s(v_1869.$t("FlowManager.deleteNode")))])], 2)] : v_1869.selectedEdge ? [v_1870("a-form", {
          attrs: {
            layout: "vertical"
          }
        }, [v_1870("a-form-item", {
          attrs: {
            label: v_1869.$t("FlowManager.relationship")
          }
        }, [v_1869.edgeRelationAllowCreate ? v_1870("a-select", {
          staticStyle: {
            width: "100%"
          },
          attrs: {
            value: v_1869.edgeRelation,
            mode: "combobox",
            "show-search": ""
          },
          on: {
            change: v_1869.setEdgeRelation
          }
        }, v_1869._l(v_1869.edgeRelations, function (arg_1957) {
          return v_1870("a-select-option", {
            key: arg_1957,
            attrs: {
              value: arg_1957
            }
          }, [v_1869._v(v_1869._s(v_1869.relationText(arg_1957)))]);
        }), 1) : v_1870("a-select", {
          staticStyle: {
            width: "100%"
          },
          attrs: {
            value: v_1869.edgeRelation
          },
          on: {
            change: v_1869.setEdgeRelation
          }
        }, v_1869._l(v_1869.edgeRelations, function (arg_1959) {
          return v_1870("a-select-option", {
            key: arg_1959,
            attrs: {
              value: arg_1959
            }
          }, [v_1869._v(v_1869._s(v_1869.relationText(arg_1959)))]);
        }), 1)], 1), v_1870("a-button", {
          attrs: {
            type: "danger",
            icon: "delete",
            block: ""
          },
          on: {
            click: v_1869.deleteSelectedEdge
          }
        }, [v_1869._v(v_1869._s(v_1869.$t("FlowManager.deleteConnection")))])], 1)] : v_1869.current ? [v_1870("a-form", {
          attrs: {
            layout: "vertical"
          }
        }, [v_1870("a-form-item", {
          attrs: {
            label: v_1869.$t("FlowManager.flowName")
          }
        }, [v_1870("a-input", {
          model: {
            value: v_1869.current.Name,
            callback: function (arg_1961) {
              v_1869.$set(v_1869.current, "Name", arg_1961);
            },
            expression: "current.Name"
          }
        })], 1), v_1870("a-form-item", {
          attrs: {
            label: v_1869.$t("FlowManager.description")
          }
        }, [v_1870("a-textarea", {
          attrs: {
            rows: 4
          },
          model: {
            value: v_1869.current.Description,
            callback: function (arg_1963) {
              v_1869.$set(v_1869.current, "Description", arg_1963);
            },
            expression: "current.Description"
          }
        })], 1), v_1870("a-form-item", {
          attrs: {
            label: v_1869.$t("FlowManager.status")
          }
        }, [v_1870("a-tag", {
          attrs: {
            color: 1 === v_1869.current.Status ? "green" : "default"
          }
        }, [v_1869._v(v_1869._s(1 === v_1869.current.Status ? v_1869.$t("FlowManager.running") : v_1869.$t("FlowManager.unpublished")))]), 1 === v_1869.current.Status ? v_1870("a-button", {
          attrs: {
            type: "link"
          },
          on: {
            click: v_1869.stopCurrent
          }
        }, [v_1869._v(v_1869._s(v_1869.$t("FlowManager.disable")))]) : v_1869._e()], 1)], 1)] : v_1870("a-empty", {
          attrs: {
            description: v_1869.$t("FlowManager.empty")
          }
        })], 2)]) : v_1870("aside", {
          staticClass: "collapsed-panel collapsed-panel-right",
          on: {
            click: v_1869.toggleProperties
          }
        }, [v_1870("a-icon", {
          attrs: {
            type: "double-left"
          }
        }), v_1870("span", [v_1869._v(v_1869._s(v_1869.$t("FlowManager.properties")))])], 1)])] : v_1870("div", {
          staticClass: "flow-list-page"
        }, [v_1870("div", {
          staticClass: "flow-list-actions"
        }, [v_1870("a-button", {
          attrs: {
            type: "primary",
            icon: "plus"
          },
          on: {
            click: v_1869.newFlow
          }
        }, [v_1869._v(v_1869._s(v_1869.$t("FlowManager.newFlow")))]), v_1870("a-button", {
          attrs: {
            icon: "reload",
            loading: v_1869.loading
          },
          on: {
            click: v_1869.refresh
          }
        }, [v_1869._v(v_1869._s(v_1869.$t("FlowManager.refresh")))])], 1), v_1870("a-table", {
          attrs: {
            columns: v_1869.flowColumns,
            "data-source": v_1869.flows,
            "row-key": function (arg_1965) {
              return arg_1965.FlowUuid;
            },
            loading: v_1869.loading,
            pagination: !1,
            bordered: ""
          },
          scopedSlots: v_1869._u([{
            key: "status",
            fn: function (arg_1967) {
              return [v_1870("a-tag", {
                attrs: {
                  color: 1 === arg_1967 ? "green" : "orange"
                }
              }, [v_1869._v(v_1869._s(1 === arg_1967 ? v_1869.$t("FlowManager.running") : v_1869.$t("FlowManager.unpublished")))])];
            }
          }, {
            key: "updatedAt",
            fn: function (arg_1969) {
              return [v_1869._v(v_1869._s(v_1869.formatDateTime(arg_1969)))];
            }
          }, {
            key: "operation",
            fn: function (arg_1971, arg_1972) {
              return [v_1870("span", {
                staticClass: "flow-operation-actions"
              }, [v_1870("a-button", {
                attrs: {
                  type: "link",
                  icon: "edit"
                },
                on: {
                  click: function (arg_1975) {
                    return v_1869.openQuickEdit(arg_1972);
                  }
                }
              }, [v_1869._v(v_1869._s(v_1869.$t("FlowManager.edit")))]), v_1870("span", {
                staticClass: "flow-operation-divider",
                attrs: {
                  "aria-hidden": "true"
                }
              }), v_1870("a-button", {
                attrs: {
                  type: "link",
                  icon: "branches"
                },
                on: {
                  click: function (arg_1977) {
                    return v_1869.openFlow(arg_1972);
                  }
                }
              }, [v_1869._v(v_1869._s(v_1869.$t("FlowManager.design")))]), v_1870("span", {
                staticClass: "flow-operation-divider",
                attrs: {
                  "aria-hidden": "true"
                }
              }), 1 === arg_1972.Status ? [v_1870("a-button", {
                attrs: {
                  type: "link",
                  icon: "stop"
                },
                on: {
                  click: function (arg_1979) {
                    return v_1869.stopFlow(arg_1972);
                  }
                }
              }, [v_1869._v(v_1869._s(v_1869.$t("FlowManager.disable")))]), v_1870("span", {
                staticClass: "flow-operation-divider",
                attrs: {
                  "aria-hidden": "true"
                }
              })] : v_1869._e(), v_1870("a-popconfirm", {
                attrs: {
                  title: v_1869.$t("FlowManager.deleteConfirm")
                },
                on: {
                  confirm: function (arg_1981) {
                    return v_1869.removeFlow(arg_1972);
                  }
                }
              }, [v_1870("a-button", {
                staticClass: "danger-link",
                attrs: {
                  type: "link",
                  icon: "delete"
                }
              }, [v_1869._v(v_1869._s(v_1869.$t("FlowManager.delete")))])], 1)], 2)];
            }
          }], null, !1, 3291404447)
        })], 1), v_1870("a-drawer", {
          attrs: {
            title: v_1869.$t("FlowManager.flows"),
            placement: "left",
            width: 300,
            visible: v_1869.flowDrawer
          },
          on: {
            close: function (arg_1983) {
              v_1869.flowDrawer = !1;
            }
          }
        }, [v_1870("a-spin", {
          attrs: {
            spinning: v_1869.loading
          }
        }, v_1869._l(v_1869.flows, function (arg_1985) {
          return v_1870("button", {
            key: arg_1985.FlowUuid,
            staticClass: "flow-row",
            class: {
              active: v_1869.current && v_1869.current.FlowUuid === arg_1985.FlowUuid
            },
            on: {
              click: function (arg_1987) {
                v_1869.openFlow(arg_1985), v_1869.flowDrawer = !1;
              }
            }
          }, [v_1870("span", {
            staticClass: "status",
            class: 1 === arg_1985.Status ? "online" : "offline"
          }), v_1870("span", {
            staticClass: "flow-name"
          }, [v_1869._v(v_1869._s(arg_1985.Name))]), v_1870("a-icon", {
            staticClass: "delete",
            attrs: {
              type: "delete"
            },
            on: {
              click: function (arg_1989) {
                return arg_1989.stopPropagation(), v_1869.removeFlow(arg_1985);
              }
            }
          })], 1);
        }), 0)], 1), v_1870("a-drawer", {
          staticClass: "flow-debug-drawer",
          attrs: {
            title: v_1869.$t("FlowManager.debugTitle"),
            placement: "right",
            width: v_1869.debugDrawerWidth,
            visible: v_1869.debugVisible,
            "mask-closable": !1
          },
          on: {
            close: v_1869.closeDebug
          }
        }, [v_1870("div", {
          staticClass: "debug-drawer-content"
        }, [v_1870("div", {
          staticClass: "debug-drawer-toolbar"
        }, [v_1870("a-alert", {
          attrs: {
            message: v_1869.$t("FlowManager.debugDraftHint"),
            type: "info",
            "show-icon": ""
          }
        }), v_1870("a-button", {
          attrs: {
            type: "primary",
            icon: "play-circle",
            loading: v_1869.debugging || v_1869.debugInputLoading,
            disabled: !v_1869.current || v_1869.debugInputLoading
          },
          on: {
            click: v_1869.runDebug
          }
        }, [v_1869._v(" " + v_1869._s(v_1869.$t("FlowManager.sendDebug")) + " ")])], 1), v_1870("div", {
          staticClass: "debug-request-response"
        }, [v_1870("section", {
          staticClass: "debug-panel"
        }, [v_1870("div", {
          staticClass: "debug-panel-heading"
        }, [v_1870("h3", [v_1869._v(v_1869._s(v_1869.$t("FlowManager.realtimeInput")))]), v_1870("a-button", {
          attrs: {
            size: "small",
            icon: "reload",
            loading: v_1869.debugInputLoading
          },
          on: {
            click: v_1869.refreshDebugInputs
          }
        }, [v_1869._v(" " + v_1869._s(v_1869.$t("FlowManager.refreshRealtime")) + " ")])], 1), v_1870("a-spin", {
          attrs: {
            spinning: v_1869.debugInputLoading
          }
        }, [v_1869.debugInputs.length ? [v_1870("a-select", {
          staticClass: "debug-source-select",
          model: {
            value: v_1869.debugInputKey,
            callback: function (arg_1991) {
              v_1869.debugInputKey = arg_1991;
            },
            expression: "debugInputKey"
          }
        }, v_1869._l(v_1869.debugInputs, function (arg_1993) {
          return v_1870("a-select-option", {
            key: arg_1993.key,
            attrs: {
              value: arg_1993.key,
              disabled: !arg_1993.available
            }
          }, [v_1869._v(" " + v_1869._s(v_1869.debugInputLabel(arg_1993)) + " ")]);
        }), 1), v_1869.debugSelectedInput ? v_1870("div", {
          staticClass: "debug-realtime-card"
        }, [v_1870("div", {
          staticClass: "debug-realtime-value"
        }, [v_1870("span", [v_1869._v(v_1869._s(v_1869.debugInputValueLabel(v_1869.debugSelectedInput)))]), v_1870("strong", [v_1869._v(v_1869._s(v_1869.displayRealtimeValue(v_1869.debugSelectedInput)))]), v_1870("em", [v_1869._v(v_1869._s(v_1869.debugSelectedInput.unit || ""))])]), v_1870("dl", [v_1870("dt", [v_1869._v(v_1869._s(v_1869.$t("FlowManager.device")))]), v_1870("dd", [v_1869._v(v_1869._s(v_1869.debugSelectedInput.deviceName || v_1869.debugSelectedInput.deviceUuid))]), v_1870("dt", [v_1869._v(v_1869._s(v_1869.$t("FlowManager.dataPoint")))]), v_1870("dd", [v_1869._v(v_1869._s(v_1869.debugSelectedInput.dataName || v_1869.debugSelectedInput.dataUuid))]), v_1870("dt", [v_1869._v(v_1869._s(v_1869.$t("FlowManager.updateTime")))]), v_1870("dd", [v_1869._v(v_1869._s(v_1869.debugSelectedInput.updatedAt || "-"))])]), v_1870("strong", {
          staticClass: "debug-payload-title"
        }, [v_1869._v(v_1869._s(v_1869.$t("FlowManager.actualPayload")))]), v_1870("pre", {
          staticClass: "debug-realtime-payload"
        }, [v_1869._v(v_1869._s(v_1869.formatDebugValue(v_1869.debugSelectedPreview)))])]) : v_1869._e()] : v_1870("a-alert", {
          attrs: {
            message: v_1869.$t("FlowManager.noConfiguredRealtimeInput"),
            type: "warning",
            "show-icon": ""
          }
        })], 2)], 1), v_1870("section", {
          staticClass: "debug-panel debug-response-panel"
        }, [v_1870("div", {
          staticClass: "debug-panel-heading"
        }, [v_1870("h3", [v_1869._v(v_1869._s(v_1869.$t("FlowManager.responseResult")))]), v_1869.debugStatus ? v_1870("a-tag", {
          attrs: {
            color: "success" === v_1869.debugStatus ? "green" : "red"
          }
        }, [v_1869._v(" " + v_1869._s(v_1869.$t("success" === v_1869.debugStatus ? "FlowManager.debugSuccess" : "FlowManager.debugFailed")) + " ")]) : v_1869._e()], 1), v_1869.debugResponseText ? v_1870("pre", {
          staticClass: "debug-json-output"
        }, [v_1869._v(v_1869._s(v_1869.debugResponseText))]) : v_1870("a-empty", {
          attrs: {
            description: v_1869.$t("FlowManager.noDebugResult")
          }
        })], 1)]), v_1870("section", {
          staticClass: "debug-trace-panel"
        }, [v_1870("div", {
          staticClass: "debug-panel-heading"
        }, [v_1870("h3", [v_1869._v(v_1869._s(v_1869.$t("FlowManager.nodeTrace")))]), v_1869.debugTraceGroups.length ? v_1870("a-tag", [v_1869._v(v_1869._s(v_1869.$t("FlowManager.traceCount", {
          count: v_1869.debugTraceGroups.length
        })))]) : v_1869._e()], 1), v_1869.debugTraceGroups.length ? v_1870("a-collapse", {
          attrs: {
            accordion: ""
          }
        }, v_1869._l(v_1869.debugTraceGroups, function (arg_1995, arg_1996) {
          return v_1870("a-collapse-panel", {
            key: "".concat(arg_1995.nodeId, "-").concat(arg_1996)
          }, [v_1870("template", {
            slot: "header"
          }, [v_1870("span", {
            staticClass: "debug-trace-title"
          }, [v_1870("a-icon", {
            class: v_1869.debugTraceClass(arg_1995),
            attrs: {
              type: v_1869.debugTraceIcon(arg_1995)
            }
          }), v_1870("strong", [v_1869._v(v_1869._s(v_1869.debugNodeName(arg_1995.nodeId)))]), v_1870("code", [v_1869._v(v_1869._s(v_1869.debugNodeType(arg_1995.nodeId)))]), arg_1995.relation ? v_1870("a-tag", {
            attrs: {
              color: v_1869.debugRelationColor(arg_1995.relation, arg_1995.error)
            }
          }, [v_1869._v(v_1869._s(v_1869.relationText(arg_1995.relation, arg_1995.nodeId)))]) : v_1869._e(), null !== v_1869.debugDuration(arg_1995) ? v_1870("small", [v_1869._v(v_1869._s(v_1869.debugDuration(arg_1995)) + " ms")]) : v_1869._e()], 1)]), v_1870("div", {
            staticClass: "debug-event-detail"
          }, [v_1870("div", [v_1870("strong", [v_1869._v(v_1869._s(v_1869.$t("FlowManager.nodeInput")))]), v_1870("pre", [v_1869._v(v_1869._s(v_1869.formatDebugPayload(arg_1995.input && arg_1995.input.messageData)))])]), v_1870("div", [v_1870("strong", [v_1869._v(v_1869._s(v_1869.$t("FlowManager.nodeOutput")))]), v_1870("pre", [v_1869._v(v_1869._s(v_1869.formatDebugPayload(arg_1995.output && arg_1995.output.messageData)))])]), v_1870("div", [v_1870("strong", [v_1869._v(v_1869._s(v_1869.$t("FlowManager.nodeMetadata")))]), v_1870("pre", [v_1869._v(v_1869._s(v_1869.formatDebugValue((arg_1995.output || arg_1995.input || {}).metadata || {})))])]), arg_1995.error ? v_1870("a-alert", {
            attrs: {
              message: arg_1995.error,
              type: "error",
              "show-icon": ""
            }
          }) : v_1869._e()], 1)], 2);
        }), 1) : v_1870("a-empty", {
          attrs: {
            description: v_1869.$t("FlowManager.noNodeTrace")
          }
        })], 1)])]), v_1870("a-modal", {
          attrs: {
            title: v_1869.$t("FlowManager.edit"),
            visible: v_1869.quickEditVisible,
            "confirm-loading": v_1869.quickEditing
          },
          on: {
            cancel: function (arg_1999) {
              v_1869.quickEditVisible = !1;
            },
            ok: v_1869.saveQuickEdit
          }
        }, [v_1870("a-form", {
          attrs: {
            layout: "vertical"
          }
        }, [v_1870("a-form-item", {
          attrs: {
            label: v_1869.$t("FlowManager.flowName")
          }
        }, [v_1870("a-input", {
          model: {
            value: v_1869.quickEditForm.Name,
            callback: function (arg_2001) {
              v_1869.$set(v_1869.quickEditForm, "Name", arg_2001);
            },
            expression: "quickEditForm.Name"
          }
        })], 1), v_1870("a-form-item", {
          attrs: {
            label: v_1869.$t("FlowManager.description")
          }
        }, [v_1870("a-textarea", {
          attrs: {
            rows: 3
          },
          model: {
            value: v_1869.quickEditForm.Description,
            callback: function (arg_2003) {
              v_1869.$set(v_1869.quickEditForm, "Description", arg_2003);
            },
            expression: "quickEditForm.Description"
          }
        })], 1)], 1)], 1), v_1870("a-modal", {
          attrs: {
            title: v_1869.deviceDataPointPlaceholder,
            visible: v_1869.devicePointVisible,
            "mask-closable": !1
          },
          on: {
            cancel: function (arg_2005) {
              v_1869.devicePointVisible = !1;
            },
            ok: v_1869.confirmDevicePoint
          }
        }, [v_1870("a-spin", {
          attrs: {
            spinning: v_1869.deviceCatalogLoading
          }
        }, [v_1870("a-form", {
          attrs: {
            layout: "vertical"
          }
        }, [v_1870("a-form-item", {
          attrs: {
            label: v_1869.$t("FlowManager.chooseDevice"),
            required: ""
          }
        }, [v_1870("a-tree-select", {
          staticStyle: {
            width: "100%"
          },
          attrs: {
            "tree-data": v_1869.outputDeviceTree,
            "replace-fields": {
              value: "key",
              title: "text",
              children: "children"
            },
            "tree-default-expand-all": "",
            "show-search": "",
            "tree-node-filter-prop": "title",
            placeholder: v_1869.$t("FlowManager.chooseDevice")
          },
          on: {
            change: v_1869.selectOutputDevice
          },
          model: {
            value: v_1869.devicePointForm.deviceUuid,
            callback: function (arg_2007) {
              v_1869.$set(v_1869.devicePointForm, "deviceUuid", arg_2007);
            },
            expression: "devicePointForm.deviceUuid"
          }
        })], 1), v_1869.deviceOnlyBindingNode ? v_1869._e() : v_1870("a-form-item", {
          attrs: {
            label: v_1869.deviceDataMultiSelect ? v_1869.$t("FlowManager.chooseDataPoints") : v_1869.$t("FlowManager.chooseDataPoint"),
            required: ""
          }
        }, [v_1870("a-select", {
          staticStyle: {
            width: "100%"
          },
          attrs: {
            value: v_1869.deviceDataMultiSelect ? v_1869.devicePointForm.dataUuids : v_1869.devicePointForm.dataUuid,
            mode: v_1869.deviceDataMultiSelect ? "multiple" : "default",
            "show-search": "",
            "option-filter-prop": "children",
            disabled: !v_1869.devicePointForm.deviceUuid,
            placeholder: v_1869.devicePointForm.deviceUuid ? v_1869.deviceDataMultiSelect ? v_1869.$t("FlowManager.chooseDataPoints") : v_1869.$t("FlowManager.chooseDataPoint") : v_1869.$t("FlowManager.selectDeviceFirst")
          },
          on: {
            change: v_1869.selectOutputPoint
          }
        }, v_1869._l(v_1869.outputDataPoints, function (arg_2009) {
          return v_1870("a-select-option", {
            key: arg_2009.dataUuid,
            attrs: {
              value: arg_2009.dataUuid
            }
          }, [v_1869._v(" " + v_1869._s(v_1869.dataPointName(arg_2009.name)) + " ")]);
        }), 1)], 1)], 1)], 1)], 1), v_1870("a-modal", {
          attrs: {
            title: v_1869.endpointRouterEditing ? v_1869.$t("FlowManager.editRoute") : v_1869.$t("FlowManager.addRoute"),
            visible: v_1869.endpointRouterVisible,
            "mask-closable": !1
          },
          on: {
            cancel: function (arg_2011) {
              v_1869.endpointRouterVisible = !1;
            },
            ok: v_1869.saveEndpointRouter
          }
        }, [v_1870("a-form", {
          attrs: {
            layout: "vertical"
          }
        }, [v_1870("a-form-item", {
          attrs: {
            label: v_1869.endpointRoutePathLabel,
            required: ""
          }
        }, [v_1870("a-input", {
          model: {
            value: v_1869.endpointRouterForm.from.path,
            callback: function (arg_2013) {
              v_1869.$set(v_1869.endpointRouterForm.from, "path", arg_2013);
            },
            expression: "endpointRouterForm.from.path"
          }
        })], 1), "endpoint/http" === v_1869.nodeForm.type ? v_1870("a-form-item", {
          attrs: {
            label: v_1869.$t("FlowManager.endpointMethod")
          }
        }, [v_1870("a-select", {
          staticStyle: {
            width: "100%"
          },
          model: {
            value: v_1869.endpointRouterForm.params[0],
            callback: function (arg_2015) {
              v_1869.$set(v_1869.endpointRouterForm.params, 0, arg_2015);
            },
            expression: "endpointRouterForm.params[0]"
          }
        }, v_1869._l(v_1869.endpointHttpMethods, function (arg_2017) {
          return v_1870("a-select-option", {
            key: arg_2017,
            attrs: {
              value: arg_2017
            }
          }, [v_1869._v(v_1869._s(arg_2017))]);
        }), 1)], 1) : v_1869._e(), v_1869.endpointRouterShowProcessors("from") ? v_1870("a-form-item", {
          attrs: {
            label: v_1869.$t("FlowManager.endpointFromProcessors")
          }
        }, [v_1870("a-select", {
          staticStyle: {
            width: "100%"
          },
          attrs: {
            mode: "tags"
          },
          model: {
            value: v_1869.endpointRouterForm.from.processors,
            callback: function (arg_2019) {
              v_1869.$set(v_1869.endpointRouterForm.from, "processors", arg_2019);
            },
            expression: "endpointRouterForm.from.processors"
          }
        }, v_1869._l(v_1869.endpointProcessorOptions("inProcessors"), function (arg_2021) {
          return v_1870("a-select-option", {
            key: arg_2021,
            attrs: {
              value: arg_2021
            }
          }, [v_1869._v(v_1869._s(arg_2021))]);
        }), 1)], 1) : v_1869._e(), v_1869.endpointRouterShowProcessors("to") ? v_1870("a-form-item", {
          attrs: {
            label: v_1869.$t("FlowManager.endpointToProcessors")
          }
        }, [v_1870("a-select", {
          staticStyle: {
            width: "100%"
          },
          attrs: {
            mode: "tags"
          },
          model: {
            value: v_1869.endpointRouterForm.to.processors,
            callback: function (arg_2023) {
              v_1869.$set(v_1869.endpointRouterForm.to, "processors", arg_2023);
            },
            expression: "endpointRouterForm.to.processors"
          }
        }, v_1869._l(v_1869.endpointProcessorOptions("outProcessors"), function (arg_2025) {
          return v_1870("a-select-option", {
            key: arg_2025,
            attrs: {
              value: arg_2025
            }
          }, [v_1869._v(v_1869._s(arg_2025))]);
        }), 1)], 1) : v_1869._e(), "endpoint/http" === v_1869.nodeForm.type ? v_1870("a-form-item", {
          attrs: {
            label: v_1869.$t("FlowManager.endpointWait")
          }
        }, [v_1870("a-switch", {
          model: {
            value: v_1869.endpointRouterForm.to.wait,
            callback: function (arg_2027) {
              v_1869.$set(v_1869.endpointRouterForm.to, "wait", arg_2027);
            },
            expression: "endpointRouterForm.to.wait"
          }
        })], 1) : v_1869._e(), "endpoint/schedule" === v_1869.nodeForm.type ? [v_1870("a-form-item", {
          attrs: {
            label: v_1869.$t("FlowManager.endpointScheduleMessage")
          }
        }, [v_1870("a-textarea", {
          attrs: {
            rows: 3
          },
          model: {
            value: v_1869.endpointRouterForm.params[0],
            callback: function (arg_2029) {
              v_1869.$set(v_1869.endpointRouterForm.params, 0, arg_2029);
            },
            expression: "endpointRouterForm.params[0]"
          }
        })], 1), v_1870("a-form-item", {
          attrs: {
            label: v_1869.$t("FlowManager.endpointScheduleType")
          }
        }, [v_1870("a-select", {
          staticStyle: {
            width: "100%"
          },
          model: {
            value: v_1869.endpointRouterForm.params[1],
            callback: function (arg_2031) {
              v_1869.$set(v_1869.endpointRouterForm.params, 1, arg_2031);
            },
            expression: "endpointRouterForm.params[1]"
          }
        }, [v_1870("a-select-option", {
          attrs: {
            value: "JSON"
          }
        }, [v_1869._v("JSON")]), v_1870("a-select-option", {
          attrs: {
            value: "TEXT"
          }
        }, [v_1869._v("TEXT")])], 1)], 1)] : v_1869._e(), "endpoint/mcpServer" === v_1869.nodeForm.type ? [v_1870("a-form-item", {
          attrs: {
            label: v_1869.$t("FlowManager.endpointMcpDescription"),
            required: ""
          }
        }, [v_1870("a-textarea", {
          attrs: {
            rows: 3
          },
          model: {
            value: v_1869.endpointRouterForm.params[0],
            callback: function (arg_2033) {
              v_1869.$set(v_1869.endpointRouterForm.params, 0, arg_2033);
            },
            expression: "endpointRouterForm.params[0]"
          }
        })], 1), v_1870("a-form-item", {
          attrs: {
            label: v_1869.$t("FlowManager.endpointMcpSchema")
          }
        }, [v_1870("a-textarea", {
          staticClass: "code-editor",
          attrs: {
            rows: 8
          },
          model: {
            value: v_1869.endpointRouterForm.params[1],
            callback: function (arg_2035) {
              v_1869.$set(v_1869.endpointRouterForm.params, 1, arg_2035);
            },
            expression: "endpointRouterForm.params[1]"
          }
        })], 1)] : v_1869._e()], 2)], 1)], 2);
      }, [], !1, null, "121493f2", null));
    arg_20.default = v_40.exports;
  },
  "7d80": function (arg_2037, arg_2038, arg_2039) {
    'use strict';

    arg_2039("501b");
  },
  d27a: function (arg_2043, arg_2044, arg_2045) {
    'use strict';

    arg_2045.d(arg_2044, "a", function () {
      return v_2051;
    });
    var v_2046 = arg_2045("5530"),
      v_2047 = {
        "endpoint/beanstalkdTubeset": "Beanstalkd 管道集",
        "endpoint/grpc/stream": "gRPC 流服务",
        "endpoint/http": "HTTP 服务",
        "endpoint/kafka": "Kafka 消费端",
        "endpoint/mcpServer": "MCP 服务端",
        "endpoint/mqtt": "MQTT 服务",
        "endpoint/mysql_cdc": "MySQL 数据变更",
        "endpoint/nats": "NATS 服务",
        "endpoint/net": "网络服务",
        "endpoint/net_client": "网络客户端",
        "endpoint/nsq": "NSQ 消费端",
        "endpoint/opcua": "OPC UA 服务",
        "endpoint/pulsar": "Pulsar 消费端",
        "endpoint/rabbitmq": "RabbitMQ 消费端",
        "endpoint/redis": "Redis 服务",
        "endpoint/redis/stream": "Redis 流",
        "endpoint/schedule": "定时调度",
        "endpoint/ws": "WebSocket 服务",
        "endpoint/ws_client": "WebSocket 客户端",
        "endpoint/wukongim": "悟空 IM 服务",
        "ai/agent": "AI 智能体",
        "ai/createImage": "AI 图像生成",
        "ai/intent": "意图识别",
        "ai/llm": "文本生成",
        "ai/localIntent": "本地意图识别",
        "ai/mcpClient": "MCP 客户端",
        break: "中断循环",
        cacheDelete: "删除缓存",
        cacheGet: "读取缓存",
        cacheSet: "写入缓存",
        "ci/gitClone": "克隆 Git 仓库",
        "ci/gitCommit": "提交 Git 更改",
        "ci/gitCreateTag": "创建 Git 标签",
        "ci/gitLog": "读取 Git 日志",
        "ci/gitPush": "推送 Git 仓库",
        "ci/ps": "PowerShell 脚本",
        comment: "注释",
        dbClient: "数据库操作",
        delay: "延时",
        end: "结束",
        exec: "执行命令",
        exprFilter: "条件判断",
        exprTransform: "表达式转换",
        fetchNodeOutput: "获取节点输出",
        fieldFilter: "字段过滤",
        flow: "子流程",
        for: "循环",
        fork: "并行分支",
        functions: "函数调用",
        groupAction: "动作组",
        groupFilter: "过滤器组",
        inclusive: "包容网关",
        join: "汇合",
        jsFilter: "JavaScript 过滤",
        jsSwitch: "JavaScript 分支",
        jsTransform: "JavaScript 转换",
        log: "日志",
        metadataTransform: "元数据转换",
        mqttClient: "MQTT 客户端",
        msgTypeSwitch: "消息类型分支",
        net: "网络请求",
        ref: "引用节点",
        restApiCall: "REST API 调用",
        sendEmail: "发送邮件",
        ssh: "SSH 命令",
        switch: "条件分支",
        "text/template": "文本模板",
        while: "条件循环",
        "x/beanstalkdTube": "Beanstalkd 管道",
        "x/beanstalkdWorker": "Beanstalkd 工作器",
        "x/fileDelete": "删除文件",
        "x/fileList": "文件列表",
        "x/fileRead": "读取文件",
        "x/fileWrite": "写入文件",
        "x/grpcClient": "gRPC 客户端",
        "x/kafkaProducer": "Kafka 生产端",
        "x/luaFilter": "Lua 过滤",
        "x/luaTransform": "Lua 转换",
        "x/modbus": "Modbus 客户端",
        "x/mongodbClient": "MongoDB 客户端",
        "x/natsClient": "NATS 客户端",
        "x/nsqClient": "NSQ 客户端",
        "x/opcuaRead": "读取 OPC UA",
        "x/opcuaWrite": "写入 OPC UA",
        "x/opengeminiQuery": "查询 openGemini",
        "x/opengeminiWrite": "写入 openGemini",
        "x/otel": "OpenTelemetry 追踪",
        "x/pulsarClient": "Pulsar 客户端",
        "x/python": "Python 脚本",
        "x/rabbitmqClient": "RabbitMQ 客户端",
        "x/receiveEmail": "接收邮件",
        "x/redisClient": "Redis 客户端",
        "x/redisPub": "Redis 发布",
        "x/serialControl": "串口控制",
        "x/serialIn": "串口输入",
        "x/serialOut": "串口输出",
        "x/serialRequest": "串口请求",
        "x/streamAggregator": "流数据聚合",
        "x/streamTransform": "流数据转换",
        "x/wukongimSender": "悟空 IM 发送",
        "ism/deviceInput": "设备数据输入",
        "ism/dataAggregate": "多点数据聚合",
        "ism/deviceOutput": "设备数据输出",
        "ism/realtimeAlarm": "实时告警输入",
        "ism/historyData": "历史数据读取",
        "ism/historyAlarm": "历史告警读取",
        "ism/deviceBatchOutput": "设备批量输出",
        "ism/changeFilter": "数据变化过滤",
        "ism/windowAggregate": "时间窗口聚合",
        "ism/writeAndConfirm": "写入并确认",
        "ism/deviceStatusInput": "设备状态输入",
        "ism/staleDetector": "数据超时监测",
        "ism/derivedDataOutput": "派生数据输出",
        "ism/dataQuality": "数据质量判断",
        "ism/alarmAction": "告警操作",
        "ism/historyStats": "历史数据统计",
        simple_admission: "极简录取规则链"
      },
      v_2048 = {
        "endpoint/beanstalkdTubeset": "Beanstalkd Tube Set",
        "endpoint/grpc/stream": "gRPC Stream Server",
        "endpoint/http": "HTTP Server",
        "endpoint/kafka": "Kafka Consumer",
        "endpoint/mcpServer": "MCP Server",
        "endpoint/mqtt": "MQTT Server",
        "endpoint/mysql_cdc": "MySQL CDC",
        "endpoint/nats": "NATS Server",
        "endpoint/net": "Network Server",
        "endpoint/net_client": "Network Client",
        "endpoint/nsq": "NSQ Consumer",
        "endpoint/opcua": "OPC UA Server",
        "endpoint/pulsar": "Pulsar Consumer",
        "endpoint/rabbitmq": "RabbitMQ Consumer",
        "endpoint/redis": "Redis Server",
        "endpoint/redis/stream": "Redis Stream",
        "endpoint/schedule": "Scheduler",
        "endpoint/ws": "WebSocket Server",
        "endpoint/ws_client": "WebSocket Client",
        "endpoint/wukongim": "WukongIM Server",
        "ai/agent": "AI Agent",
        "ai/createImage": "AI Image Generation",
        "ai/intent": "Intent Recognition",
        "ai/llm": "Text Generation",
        "ai/localIntent": "Local Intent Recognition",
        "ai/mcpClient": "MCP Client",
        break: "Break Loop",
        cacheDelete: "Delete Cache",
        cacheGet: "Read Cache",
        cacheSet: "Write Cache",
        "ci/gitClone": "Git Clone",
        "ci/gitCommit": "Git Commit",
        "ci/gitCreateTag": "Git Create Tag",
        "ci/gitLog": "Git Log",
        "ci/gitPush": "Git Push",
        "ci/ps": "PowerShell Script",
        comment: "Comment",
        dbClient: "Database Operation",
        delay: "Delay",
        end: "End",
        exec: "Execute Command",
        exprFilter: "Condition",
        exprTransform: "Expression Transform",
        fetchNodeOutput: "Fetch Node Output",
        fieldFilter: "Field Filter",
        flow: "Subflow",
        for: "For Loop",
        fork: "Parallel Fork",
        functions: "Function Call",
        groupAction: "Action Group",
        groupFilter: "Filter Group",
        inclusive: "Inclusive Gateway",
        join: "Join",
        jsFilter: "JavaScript Filter",
        jsSwitch: "JavaScript Switch",
        jsTransform: "JavaScript Transform",
        log: "Log",
        metadataTransform: "Metadata Transform",
        mqttClient: "MQTT Client",
        msgTypeSwitch: "Message Type Switch",
        net: "Network Request",
        ref: "Reference Node",
        restApiCall: "REST API Call",
        sendEmail: "Send Email",
        ssh: "SSH Command",
        switch: "Conditional Switch",
        "text/template": "Text Template",
        while: "While Loop",
        "x/beanstalkdTube": "Beanstalkd Tube",
        "x/beanstalkdWorker": "Beanstalkd Worker",
        "x/fileDelete": "Delete File",
        "x/fileList": "List Files",
        "x/fileRead": "Read File",
        "x/fileWrite": "Write File",
        "x/grpcClient": "gRPC Client",
        "x/kafkaProducer": "Kafka Producer",
        "x/luaFilter": "Lua Filter",
        "x/luaTransform": "Lua Transform",
        "x/modbus": "Modbus Client",
        "x/mongodbClient": "MongoDB Client",
        "x/natsClient": "NATS Client",
        "x/nsqClient": "NSQ Client",
        "x/opcuaRead": "OPC UA Read",
        "x/opcuaWrite": "OPC UA Write",
        "x/opengeminiQuery": "openGemini Query",
        "x/opengeminiWrite": "openGemini Write",
        "x/otel": "OpenTelemetry Tracing",
        "x/pulsarClient": "Pulsar Client",
        "x/python": "Python Script",
        "x/rabbitmqClient": "RabbitMQ Client",
        "x/receiveEmail": "Receive Email",
        "x/redisClient": "Redis Client",
        "x/redisPub": "Redis Publish",
        "x/serialControl": "Serial Control",
        "x/serialIn": "Serial Input",
        "x/serialOut": "Serial Output",
        "x/serialRequest": "Serial Request",
        "x/streamAggregator": "Stream Aggregation",
        "x/streamTransform": "Stream Transform",
        "x/wukongimSender": "WukongIM Sender",
        "ism/deviceInput": "Device Data Input",
        "ism/dataAggregate": "Multi-point Data Aggregate",
        "ism/deviceOutput": "Device Data Output",
        "ism/realtimeAlarm": "Real-time Alarm Input",
        "ism/historyData": "Read History Data",
        "ism/historyAlarm": "Read History Alarms",
        "ism/deviceBatchOutput": "Device Batch Output",
        "ism/changeFilter": "Data Change Filter",
        "ism/windowAggregate": "Time Window Aggregate",
        "ism/writeAndConfirm": "Write and Confirm",
        "ism/deviceStatusInput": "Device Status Input",
        "ism/staleDetector": "Data Stale Detector",
        "ism/derivedDataOutput": "Derived Data Output",
        "ism/dataQuality": "Data Quality",
        "ism/alarmAction": "Alarm Action",
        "ism/historyStats": "History Statistics",
        simple_admission: "Simple Admission Rule Chain"
      },
      v_2049 = Object(v_2046.a)(Object(v_2046.a)({}, v_2047), {}, {
        "endpoint/beanstalkdTubeset": "Beanstalkd 管道集",
        "endpoint/grpc/stream": "gRPC 串流服務",
        "endpoint/http": "HTTP 服務",
        "endpoint/kafka": "Kafka 消費端",
        "endpoint/mcpServer": "MCP 服務端",
        "endpoint/mqtt": "MQTT 服務",
        "endpoint/mysql_cdc": "MySQL 數據變更",
        "endpoint/nats": "NATS 服務",
        "endpoint/net": "網絡服務",
        "endpoint/net_client": "網絡客戶端",
        "endpoint/nsq": "NSQ 消費端",
        "endpoint/opcua": "OPC UA 服務",
        "endpoint/pulsar": "Pulsar 消費端",
        "endpoint/rabbitmq": "RabbitMQ 消費端",
        "endpoint/redis": "Redis 服務",
        "endpoint/redis/stream": "Redis 串流",
        "endpoint/schedule": "定時調度",
        "endpoint/ws": "WebSocket 服務",
        "endpoint/ws_client": "WebSocket 客戶端",
        "endpoint/wukongim": "悟空 IM 服務",
        "ai/agent": "AI 智能體",
        "ai/createImage": "AI 圖像生成",
        "ai/intent": "意圖識別",
        "ai/llm": "文本生成",
        "ai/localIntent": "本地意圖識別",
        "ai/mcpClient": "MCP 客戶端",
        break: "中斷循環",
        cacheDelete: "刪除緩存",
        cacheGet: "讀取緩存",
        cacheSet: "寫入緩存",
        "ci/gitClone": "克隆 Git 倉庫",
        "ci/gitCommit": "提交 Git 更改",
        "ci/gitCreateTag": "建立 Git 標籤",
        "ci/gitLog": "讀取 Git 日誌",
        "ci/gitPush": "推送 Git 倉庫",
        comment: "註釋",
        dbClient: "數據庫操作",
        delay: "延時",
        end: "結束",
        exec: "執行命令",
        exprFilter: "條件判斷",
        exprTransform: "表達式轉換",
        fetchNodeOutput: "取得節點輸出",
        fieldFilter: "欄位過濾",
        flow: "子流程",
        for: "循環",
        fork: "並行分支",
        functions: "函數調用",
        groupAction: "動作組",
        groupFilter: "過濾器組",
        inclusive: "包容閘道",
        join: "匯合",
        jsFilter: "JavaScript 過濾",
        jsSwitch: "JavaScript 分支",
        jsTransform: "JavaScript 轉換",
        log: "日誌",
        metadataTransform: "元數據轉換",
        mqttClient: "MQTT 客戶端",
        msgTypeSwitch: "消息類型分支",
        net: "網絡請求",
        ref: "引用節點",
        restApiCall: "REST API 調用",
        sendEmail: "發送郵件",
        ssh: "SSH 命令",
        switch: "條件分支",
        "text/template": "文本模板",
        while: "條件循環",
        "x/beanstalkdTube": "Beanstalkd 管道",
        "x/beanstalkdWorker": "Beanstalkd 工作器",
        "x/fileDelete": "刪除文件",
        "x/fileList": "文件列表",
        "x/fileRead": "讀取文件",
        "x/fileWrite": "寫入文件",
        "x/grpcClient": "gRPC 客戶端",
        "x/kafkaProducer": "Kafka 生產端",
        "x/luaFilter": "Lua 過濾",
        "x/luaTransform": "Lua 轉換",
        "x/modbus": "Modbus 客戶端",
        "x/mongodbClient": "MongoDB 客戶端",
        "x/natsClient": "NATS 客戶端",
        "x/nsqClient": "NSQ 客戶端",
        "x/opcuaRead": "讀取 OPC UA",
        "x/opcuaWrite": "寫入 OPC UA",
        "x/opengeminiQuery": "查詢 openGemini",
        "x/opengeminiWrite": "寫入 openGemini",
        "x/otel": "OpenTelemetry 追蹤",
        "x/pulsarClient": "Pulsar 客戶端",
        "x/python": "Python 腳本",
        "x/rabbitmqClient": "RabbitMQ 客戶端",
        "x/receiveEmail": "接收郵件",
        "x/redisClient": "Redis 客戶端",
        "x/redisPub": "Redis 發佈",
        "x/serialControl": "串口控制",
        "x/serialIn": "串口輸入",
        "x/serialOut": "串口輸出",
        "x/serialRequest": "串口請求",
        "x/streamAggregator": "串流數據聚合",
        "x/streamTransform": "串流數據轉換",
        "x/wukongimSender": "悟空 IM 發送",
        "ism/deviceInput": "設備數據輸入",
        "ism/dataAggregate": "多點數據聚合",
        "ism/deviceOutput": "設備數據輸出",
        "ism/realtimeAlarm": "實時告警輸入",
        "ism/historyData": "歷史數據讀取",
        "ism/historyAlarm": "歷史告警讀取",
        "ism/deviceBatchOutput": "設備批量輸出",
        "ism/changeFilter": "數據變化過濾",
        "ism/windowAggregate": "時間窗口聚合",
        "ism/writeAndConfirm": "寫入並確認",
        "ism/deviceStatusInput": "設備狀態輸入",
        "ism/staleDetector": "數據超時監測",
        "ism/derivedDataOutput": "派生數據輸出",
        "ism/dataQuality": "數據質量判斷",
        "ism/alarmAction": "告警操作",
        "ism/historyStats": "歷史數據統計"
      }),
      v_2050 = {
        CN: v_2047,
        US: v_2048,
        HK: v_2049
      };
    function v_2051(arg_2061, arg_2062) {
      return (v_2050[arg_2061] || v_2048)[arg_2062] || "";
    }
  }
}]);
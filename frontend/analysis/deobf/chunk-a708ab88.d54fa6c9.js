(window.webpackJsonp = window.webpackJsonp || []).push([["chunk-a708ab88"], {
  1238: function (arg_1, arg_2, arg_3) {},
  "1f0c": function (arg_7, arg_8, arg_9) {
    'use strict';

    arg_9.d(arg_8, "e", function () {
      return v_12;
    }), arg_9.d(arg_8, "h", function () {
      return v_13;
    }), arg_9.d(arg_8, "f", function () {
      return v_14;
    }), arg_9.d(arg_8, "g", function () {
      return v_15;
    }), arg_9.d(arg_8, "a", function () {
      return v_16;
    }), arg_9.d(arg_8, "b", function () {
      return v_17;
    }), arg_9.d(arg_8, "c", function () {
      return v_18;
    }), arg_9.d(arg_8, "d", function () {
      return v_19;
    });
    var v_10 = arg_9("b775"),
      v_11 = arg_9("7424"),
      v_12 = function (arg_33) {
        return Object(v_10.g)(v_11.COMLI_MODEL_ADD, v_10.b.POST, arg_33);
      },
      v_13 = function (arg_35) {
        return Object(v_10.g)(v_11.COMLI_MODEL_LIST, v_10.b.POST, arg_35);
      },
      v_14 = function (arg_37) {
        return Object(v_10.g)(v_11.COMLI_MODEL_DEL, v_10.b.POST, arg_37);
      },
      v_15 = function (arg_39) {
        return Object(v_10.g)(v_11.COMLI_MODEL_EDIT, v_10.b.POST, arg_39);
      },
      v_16 = function (arg_41) {
        return Object(v_10.g)(v_11.COMLI_DATA_ADD, v_10.b.POST, arg_41);
      },
      v_17 = function (arg_43) {
        return Object(v_10.g)(v_11.COMLI_DATA_DEL, v_10.b.POST, arg_43);
      },
      v_18 = function (arg_45) {
        return Object(v_10.g)(v_11.COMLI_DATA_EDIT, v_10.b.POST, arg_45);
      },
      v_19 = function (arg_47) {
        return Object(v_10.g)(v_11.COMLI_DATA_LIST, v_10.b.POST, arg_47);
      };
  },
  2751: function (arg_49, arg_50, arg_51) {
    'use strict';

    arg_51.d(arg_50, "e", function () {
      return v_54;
    }), arg_51.d(arg_50, "h", function () {
      return v_55;
    }), arg_51.d(arg_50, "f", function () {
      return v_56;
    }), arg_51.d(arg_50, "g", function () {
      return v_57;
    }), arg_51.d(arg_50, "a", function () {
      return v_58;
    }), arg_51.d(arg_50, "b", function () {
      return v_59;
    }), arg_51.d(arg_50, "c", function () {
      return v_60;
    }), arg_51.d(arg_50, "d", function () {
      return v_61;
    });
    var v_52 = arg_51("b775"),
      v_53 = arg_51("7424"),
      v_54 = function (arg_75) {
        return Object(v_52.g)(v_53.ETHERNETIP_MODEL_ADD, v_52.b.POST, arg_75);
      },
      v_55 = function (arg_77) {
        return Object(v_52.g)(v_53.ETHERNETIP_MODEL_LIST, v_52.b.POST, arg_77);
      },
      v_56 = function (arg_79) {
        return Object(v_52.g)(v_53.ETHERNETIP_MODEL_DEL, v_52.b.POST, arg_79);
      },
      v_57 = function (arg_81) {
        return Object(v_52.g)(v_53.ETHERNETIP_MODEL_EDIT, v_52.b.POST, arg_81);
      },
      v_58 = function (arg_83) {
        return Object(v_52.g)(v_53.ETHERNETIP_DATA_ADD, v_52.b.POST, arg_83);
      },
      v_59 = function (arg_85) {
        return Object(v_52.g)(v_53.ETHERNETIP_DATA_DEL, v_52.b.POST, arg_85);
      },
      v_60 = function (arg_87) {
        return Object(v_52.g)(v_53.ETHERNETIP_DATA_EDIT, v_52.b.POST, arg_87);
      },
      v_61 = function (arg_89) {
        return Object(v_52.g)(v_53.ETHERNETIP_DATA_LIST, v_52.b.POST, arg_89);
      };
  },
  "32dc": function (arg_91, arg_92, arg_93) {
    'use strict';

    arg_93("4de4"), arg_93("d81d"), arg_93("14d9"), arg_93("d3b7"), arg_93("0643"), arg_93("2382"), arg_93("a573"), arg_93("9a9a");
    var v_94 = arg_93("600d"),
      v_95 = {
        name: "deviceTree",
        data: function () {
          return {
            selection: null,
            defaultSelectKey: [],
            selectNode: null,
            selectKey: null,
            expandedKeys: [],
            searchValue: "",
            dataList: [],
            findResult: !1,
            autoExpandParent: !0,
            treeData: []
          };
        },
        mounted: function () {
          this.getMonitorTree();
        },
        activated: function () {
          this._hasBeenActivated && this.getMonitorTree(), this._hasBeenActivated = !0;
        },
        methods: {
          generateList: function (arg_105) {
            for (var v_106 = 0; v_106 < arg_105.length; v_106++) {
              var v_107 = arg_105[v_106],
                v_108 = v_107.key;
              this.dataList.push({
                key: v_108,
                title: v_108
              }), v_107.children && this.generateList(v_107.children);
            }
          },
          getMonitorTree: function () {
            var v_113 = this;
            Object(v_94.j)().then(function (arg_115) {
              0 == arg_115.data.code && (arg_115.data.list.length, v_113.treeData = arg_115.data.list, null != v_113.selectKey && (v_113.dataSource = [], v_113.getTreeChildren(v_113.selectKey, v_113.treeData), v_113.$emit("updateTree", v_113.dataSource)), 0 == v_113.treeData.length && (v_113.selectKey = null, v_113.selectNode = null), v_113.generateList(v_113.treeData));
            });
          },
          checkHavedDevice: function (arg_117, arg_118) {
            for (var v_119 = 0; v_119 < arg_118.length; v_119++) {
              var v_120 = arg_118[v_119];
              v_120.key == arg_117 ? v_120.children && v_120.children.length > 0 && (this.findResult = !0) : v_120.children && this.checkHavedDevice(arg_117, v_120.children);
            }
            return this.findResult;
          },
          checkZoneHavedDevice: function (arg_125) {
            return this.findResult = !1, this.checkHavedDevice(arg_125, this.treeData);
          },
          checkIsEmpty: function () {
            return !this.treeData.length;
          },
          checkChildrenHavedDevice: function (arg_127) {
            if (arg_127 && arg_127.length > 0) for (var v_128 = 0; v_128 < arg_127.length; v_128++) {
              var v_129 = arg_127[v_128];
              if (1 == v_129.value.type) return !0;
              v_129.children && v_129.children.length > 0 && this.getChildren(v_129.children);
            }
          },
          getTreeChildren: function (arg_133, arg_134) {
            for (var v_135 = 0; v_135 < arg_134.length; v_135++) {
              var v_136 = arg_134[v_135];
              if (v_136.key == arg_133) {
                var v_137 = {
                  key: v_136.key,
                  no: v_136.value.ID,
                  nodeName: v_136.text,
                  nodeType: v_136.value.type,
                  Status: v_136.value.Status,
                  deviceType: v_136.value.deviceType,
                  IsEnable: v_136.value.IsEnable,
                  extra: v_136.value
                };
                this.dataSource.push(v_137), this.getChildren(v_136.children);
              } else {
                if (v_136.children) {
                  for (var v_138 = !1, v_139 = 0; v_139 < v_136.children.length; v_139++) if (v_136.children[v_139].key == arg_133) {
                    v_138 = !0;
                    var v_140 = v_136.children[v_139],
                      v_141 = {
                        key: v_140.key,
                        no: v_140.value.ID,
                        nodeName: v_140.text,
                        nodeType: v_140.value.type,
                        Status: v_140.value.Status,
                        deviceType: v_136.value.deviceType,
                        IsEnable: v_136.value.IsEnable,
                        extra: v_140.value
                      };
                    this.dataSource.push(v_141), this.getChildren(v_136.children[v_139].children);
                    break;
                  }
                  v_138 || this.getTreeChildren(arg_133, v_136.children);
                }
              }
            }
          },
          getChildren: function (arg_151) {
            if (arg_151 && arg_151.length > 0) for (var v_152 = 0; v_152 < arg_151.length; v_152++) {
              var v_153 = arg_151[v_152],
                v_154 = {
                  key: v_153.key,
                  no: v_153.value.ID,
                  nodeName: v_153.text,
                  Status: v_153.value.Status,
                  nodeType: v_153.value.type,
                  deviceType: v_153.value.deviceType,
                  IsEnable: v_153.value.IsEnable,
                  extra: v_153.value
                };
              this.dataSource.push(v_154), v_153.children && v_153.children.length > 0 && this.getChildren(v_153.children);
            }
          },
          onSelect: function (arg_159, arg_160) {
            0 == arg_160.node.value.type && (this.editIsDevice = !1, this.selectKey = arg_159[0], this.dataSource = [], this.getTreeChildren(this.selectKey, this.treeData));
            var v_161 = {
              key: arg_159[0],
              info: arg_160.node,
              tableList: this.dataSource
            };
            this.$emit("onSelect", v_161);
          },
          onExpand: function (arg_165) {
            this.expandedKeys = arg_165, this.autoExpandParent = !1;
          },
          getParentKey: function (arg_167, arg_168) {
            for (var v_169, v_170 = 0; v_170 < arg_168.length; v_170++) {
              var v_171 = arg_168[v_170];
              v_171.children && (v_171.children.some(function (arg_177) {
                return arg_177.key === arg_167;
              }) ? v_169 = v_171.key : this.getParentKey(arg_167, v_171.children) && (v_169 = this.getParentKey(arg_167, v_171.children)));
            }
            return v_169;
          },
          onTreeChange: function (arg_179) {
            var v_180 = this,
              v_181 = arg_179.target.value,
              v_182 = v_180.dataList.map(function (arg_187) {
                return arg_187.title.indexOf(v_181) > -1 ? v_180.getParentKey(arg_187.key, v_180.treeData) : null;
              }).filter(function (arg_189, arg_190, arg_191) {
                return arg_189 && arg_191.indexOf(arg_189) === arg_190;
              });
            Object.assign(v_180, {
              expandedKeys: v_182,
              searchValue: v_181,
              autoExpandParent: !0
            });
          },
          onChange: function (arg_195) {
            var v_196 = arg_195.target.value,
              v_197 = this,
              v_198 = this.dataList.map(function (arg_203) {
                return arg_203.title.indexOf(v_196) > -1 ? v_197.getParentKey(arg_203.key, v_197.treeData) : null;
              }).filter(function (arg_205, arg_206, arg_207) {
                return arg_205 && arg_207.indexOf(arg_205) === arg_206;
              });
            this.searchValue = v_196, this.autoExpandParent = !0, this.expandedKeys = v_198;
          }
        }
      },
      v_96 = (arg_93("4549"), arg_93("2877")),
      v_97 = Object(v_96.a)(v_95, function () {
        var v_211 = this,
          v_212 = v_211._self._c;
        return v_212("div", {
          staticClass: "TreeBox",
          staticStyle: {
            padding: "5px",
            height: "85vh",
            "overflow-y": "auto"
          }
        }, [v_212("a-input-search", {
          staticStyle: {
            "margin-bottom": "8px"
          },
          attrs: {
            placeholder: "Search"
          },
          on: {
            change: v_211.onTreeChange
          }
        }), v_212("a-directory-tree", {
          attrs: {
            "tree-data": v_211.treeData,
            "expanded-keys": v_211.expandedKeys,
            "auto-expand-parent": v_211.autoExpandParent,
            "replace-fields": {
              value: "key",
              title: "text"
            }
          },
          on: {
            expand: v_211.onExpand,
            select: v_211.onSelect
          },
          scopedSlots: v_211._u([{
            key: "title",
            fn: function (arg_215) {
              var v_216 = arg_215.title;
              return [v_211._v(" " + v_211._s(v_216) + " "), v_216.indexOf(v_211.searchValue) > -1 ? v_212("span", [v_211._v(" " + v_211._s(v_216.substr(0, v_216.indexOf(v_211.searchValue))) + " "), v_212("span", {
                staticStyle: {
                  color: "#f50"
                }
              }, [v_211._v(v_211._s(v_211.searchValue))]), v_211._v(" " + v_211._s(v_216.substr(v_216.indexOf(v_211.searchValue) + v_211.searchValue.length)) + " ")]) : v_212("span", [v_211._v(v_211._s(v_216))])];
            }
          }])
        })], 1);
      }, [], !1, null, "6f2f6286", null);
    arg_92.a = v_97.exports;
  },
  4549: function (arg_219, arg_220, arg_221) {
    'use strict';

    arg_221("944d");
  },
  "52ae": function (arg_225, arg_226, arg_227) {
    'use strict';

    arg_227.d(arg_226, "e", function () {
      return v_232;
    }), arg_227.d(arg_226, "c", function () {
      return v_234;
    }), arg_227.d(arg_226, "h", function () {
      return v_236;
    }), arg_227.d(arg_226, "k", function () {
      return v_238;
    }), arg_227.d(arg_226, "j", function () {
      return v_240;
    }), arg_227.d(arg_226, "f", function () {
      return v_242;
    }), arg_227.d(arg_226, "i", function () {
      return v_244;
    }), arg_227.d(arg_226, "g", function () {
      return v_246;
    }), arg_227.d(arg_226, "d", function () {
      return v_248;
    }), arg_227.d(arg_226, "a", function () {
      return v_250;
    }), arg_227.d(arg_226, "b", function () {
      return v_252;
    });
    var v_228 = arg_227("c7eb"),
      v_229 = arg_227("1da1"),
      v_230 = arg_227("7424"),
      v_231 = arg_227("b775");
    function v_232(arg_283) {
      return v_233.apply(this, arguments);
    }
    function v_233() {
      return (v_233 = Object(v_229.a)(Object(v_228.a)().mark(function v_286(arg_285) {
        return Object(v_228.a)().wrap(function (arg_289) {
          for (;;) switch (arg_289.prev = arg_289.next) {
            case 0:
              return arg_289.abrupt("return", Object(v_231.g)(v_230.SNMPMODELADD, v_231.b.POST, arg_285));
            case 1:
            case "end":
              return arg_289.stop();
          }
        }, v_286);
      }))).apply(this, arguments);
    }
    function v_234(arg_291) {
      return v_235.apply(this, arguments);
    }
    function v_235() {
      return (v_235 = Object(v_229.a)(Object(v_228.a)().mark(function v_294(arg_293) {
        return Object(v_228.a)().wrap(function (arg_297) {
          for (;;) switch (arg_297.prev = arg_297.next) {
            case 0:
              return arg_297.abrupt("return", Object(v_231.g)(v_230.SNMPMODELSINGLE, v_231.b.POST, arg_293));
            case 1:
            case "end":
              return arg_297.stop();
          }
        }, v_294);
      }))).apply(this, arguments);
    }
    function v_236(arg_299) {
      return v_237.apply(this, arguments);
    }
    function v_237() {
      return (v_237 = Object(v_229.a)(Object(v_228.a)().mark(function v_302(arg_301) {
        return Object(v_228.a)().wrap(function (arg_305) {
          for (;;) switch (arg_305.prev = arg_305.next) {
            case 0:
              return arg_305.abrupt("return", Object(v_231.g)(v_230.SNMPMODELEDIT, v_231.b.POST, arg_301));
            case 1:
            case "end":
              return arg_305.stop();
          }
        }, v_302);
      }))).apply(this, arguments);
    }
    function v_238(arg_307) {
      return v_239.apply(this, arguments);
    }
    function v_239() {
      return (v_239 = Object(v_229.a)(Object(v_228.a)().mark(function v_310(arg_309) {
        return Object(v_228.a)().wrap(function (arg_313) {
          for (;;) switch (arg_313.prev = arg_313.next) {
            case 0:
              return arg_313.abrupt("return", Object(v_231.g)(v_230.SAVEMIB, v_231.b.POST, arg_309, {
                timeout: 600000000
              }));
            case 1:
            case "end":
              return arg_313.stop();
          }
        }, v_310);
      }))).apply(this, arguments);
    }
    function v_240(arg_315) {
      return v_241.apply(this, arguments);
    }
    function v_241() {
      return (v_241 = Object(v_229.a)(Object(v_228.a)().mark(function v_318(arg_317) {
        return Object(v_228.a)().wrap(function (arg_321) {
          for (;;) switch (arg_321.prev = arg_321.next) {
            case 0:
              return arg_321.abrupt("return", Object(v_231.g)(v_230.SNMPMODELLIST, v_231.b.POST, arg_317));
            case 1:
            case "end":
              return arg_321.stop();
          }
        }, v_318);
      }))).apply(this, arguments);
    }
    function v_242(arg_323) {
      return v_243.apply(this, arguments);
    }
    function v_243() {
      return (v_243 = Object(v_229.a)(Object(v_228.a)().mark(function v_326(arg_325) {
        return Object(v_228.a)().wrap(function (arg_329) {
          for (;;) switch (arg_329.prev = arg_329.next) {
            case 0:
              return arg_329.abrupt("return", Object(v_231.g)(v_230.SNMPMODELDELETE, v_231.b.POST, arg_325));
            case 1:
            case "end":
              return arg_329.stop();
          }
        }, v_326);
      }))).apply(this, arguments);
    }
    function v_244(arg_331) {
      return v_245.apply(this, arguments);
    }
    function v_245() {
      return (v_245 = Object(v_229.a)(Object(v_228.a)().mark(function v_334(arg_333) {
        return Object(v_228.a)().wrap(function (arg_337) {
          for (;;) switch (arg_337.prev = arg_337.next) {
            case 0:
              return arg_337.abrupt("return", Object(v_231.g)(v_230.GETMIBS, v_231.b.POST, arg_333));
            case 1:
            case "end":
              return arg_337.stop();
          }
        }, v_334);
      }))).apply(this, arguments);
    }
    function v_246(arg_339) {
      return v_247.apply(this, arguments);
    }
    function v_247() {
      return (v_247 = Object(v_229.a)(Object(v_228.a)().mark(function v_342(arg_341) {
        return Object(v_228.a)().wrap(function (arg_345) {
          for (;;) switch (arg_345.prev = arg_345.next) {
            case 0:
              return arg_345.abrupt("return", Object(v_231.g)(v_230.DELETEMIBS, v_231.b.POST, arg_341));
            case 1:
            case "end":
              return arg_345.stop();
          }
        }, v_342);
      }))).apply(this, arguments);
    }
    function v_248(arg_347) {
      return v_249.apply(this, arguments);
    }
    function v_249() {
      return (v_249 = Object(v_229.a)(Object(v_228.a)().mark(function v_350(arg_349) {
        return Object(v_228.a)().wrap(function (arg_353) {
          for (;;) switch (arg_353.prev = arg_353.next) {
            case 0:
              return arg_353.abrupt("return", Object(v_231.g)(v_230.MODELDATAEDIT, v_231.b.POST, arg_349));
            case 1:
            case "end":
              return arg_353.stop();
          }
        }, v_350);
      }))).apply(this, arguments);
    }
    function v_250(arg_355) {
      return v_251.apply(this, arguments);
    }
    function v_251() {
      return (v_251 = Object(v_229.a)(Object(v_228.a)().mark(function v_358(arg_357) {
        return Object(v_228.a)().wrap(function (arg_361) {
          for (;;) switch (arg_361.prev = arg_361.next) {
            case 0:
              return arg_361.abrupt("return", Object(v_231.g)(v_230.GETMIBS, v_231.b.POST, arg_357));
            case 1:
            case "end":
              return arg_361.stop();
          }
        }, v_358);
      }))).apply(this, arguments);
    }
    function v_252(arg_363) {
      return v_253.apply(this, arguments);
    }
    function v_253() {
      return (v_253 = Object(v_229.a)(Object(v_228.a)().mark(function v_366(arg_365) {
        return Object(v_228.a)().wrap(function (arg_369) {
          for (;;) switch (arg_369.prev = arg_369.next) {
            case 0:
              return arg_369.abrupt("return", Object(v_231.g)(v_230.GETHistoryMIBS, v_231.b.POST, arg_365));
            case 1:
            case "end":
              return arg_369.stop();
          }
        }, v_366);
      }))).apply(this, arguments);
    }
  },
  "63c5": function (arg_371, arg_372, arg_373) {
    'use strict';

    arg_373.d(arg_372, "a", function () {
      return v_378;
    }), arg_373.d(arg_372, "c", function () {
      return v_380;
    }), arg_373.d(arg_372, "b", function () {
      return v_382;
    }), arg_373.d(arg_372, "d", function () {
      return v_384;
    }), arg_373.d(arg_372, "e", function () {
      return v_386;
    }), arg_373.d(arg_372, "f", function () {
      return v_388;
    }), arg_373.d(arg_372, "h", function () {
      return v_390;
    }), arg_373.d(arg_372, "g", function () {
      return v_392;
    }), arg_373.d(arg_372, "i", function () {
      return v_394;
    }), arg_373.d(arg_372, "m", function () {
      return v_396;
    }), arg_373.d(arg_372, "l", function () {
      return v_398;
    }), arg_373.d(arg_372, "j", function () {
      return v_400;
    }), arg_373.d(arg_372, "k", function () {
      return v_402;
    });
    var v_374 = arg_373("c7eb"),
      v_375 = arg_373("1da1"),
      v_376 = arg_373("7424"),
      v_377 = arg_373("b775");
    function v_378() {
      return v_379.apply(this, arguments);
    }
    function v_379() {
      return (v_379 = Object(v_375.a)(Object(v_374.a)().mark(function v_437() {
        return Object(v_374.a)().wrap(function (arg_439) {
          for (;;) switch (arg_439.prev = arg_439.next) {
            case 0:
              return arg_439.abrupt("return", Object(v_377.g)(v_376.COMLIST, v_377.b.POST));
            case 1:
            case "end":
              return arg_439.stop();
          }
        }, v_437);
      }))).apply(this, arguments);
    }
    function v_380(arg_441) {
      return v_381.apply(this, arguments);
    }
    function v_381() {
      return (v_381 = Object(v_375.a)(Object(v_374.a)().mark(function v_444(arg_443) {
        return Object(v_374.a)().wrap(function (arg_447) {
          for (;;) switch (arg_447.prev = arg_447.next) {
            case 0:
              return arg_447.abrupt("return", Object(v_377.g)(v_376.MODBUSMODELADD, v_377.b.POST, arg_443));
            case 1:
            case "end":
              return arg_447.stop();
          }
        }, v_444);
      }))).apply(this, arguments);
    }
    function v_382(arg_449) {
      return v_383.apply(this, arguments);
    }
    function v_383() {
      return (v_383 = Object(v_375.a)(Object(v_374.a)().mark(function v_452(arg_451) {
        return Object(v_374.a)().wrap(function (arg_455) {
          for (;;) switch (arg_455.prev = arg_455.next) {
            case 0:
              return arg_455.abrupt("return", Object(v_377.g)(v_376.MODBUSMODELLIST, v_377.b.POST, arg_451));
            case 1:
            case "end":
              return arg_455.stop();
          }
        }, v_452);
      }))).apply(this, arguments);
    }
    function v_384(arg_457) {
      return v_385.apply(this, arguments);
    }
    function v_385() {
      return (v_385 = Object(v_375.a)(Object(v_374.a)().mark(function v_460(arg_459) {
        return Object(v_374.a)().wrap(function (arg_463) {
          for (;;) switch (arg_463.prev = arg_463.next) {
            case 0:
              return arg_463.abrupt("return", Object(v_377.g)(v_376.MODBUSMODELDEL, v_377.b.POST, arg_459));
            case 1:
            case "end":
              return arg_463.stop();
          }
        }, v_460);
      }))).apply(this, arguments);
    }
    function v_386(arg_465) {
      return v_387.apply(this, arguments);
    }
    function v_387() {
      return (v_387 = Object(v_375.a)(Object(v_374.a)().mark(function v_468(arg_467) {
        return Object(v_374.a)().wrap(function (arg_471) {
          for (;;) switch (arg_471.prev = arg_471.next) {
            case 0:
              return arg_471.abrupt("return", Object(v_377.g)(v_376.MODBUSMODELEDIT, v_377.b.POST, arg_467));
            case 1:
            case "end":
              return arg_471.stop();
          }
        }, v_468);
      }))).apply(this, arguments);
    }
    function v_388(arg_473) {
      return v_389.apply(this, arguments);
    }
    function v_389() {
      return (v_389 = Object(v_375.a)(Object(v_374.a)().mark(function v_476(arg_475) {
        return Object(v_374.a)().wrap(function (arg_479) {
          for (;;) switch (arg_479.prev = arg_479.next) {
            case 0:
              return arg_479.abrupt("return", Object(v_377.g)(v_376.MODBUSMODELGROUPADD, v_377.b.POST, arg_475));
            case 1:
            case "end":
              return arg_479.stop();
          }
        }, v_476);
      }))).apply(this, arguments);
    }
    function v_390(arg_481) {
      return v_391.apply(this, arguments);
    }
    function v_391() {
      return (v_391 = Object(v_375.a)(Object(v_374.a)().mark(function v_484(arg_483) {
        return Object(v_374.a)().wrap(function (arg_487) {
          for (;;) switch (arg_487.prev = arg_487.next) {
            case 0:
              return arg_487.abrupt("return", Object(v_377.g)(v_376.MODBUSMODELGROUPEDIT, v_377.b.POST, arg_483));
            case 1:
            case "end":
              return arg_487.stop();
          }
        }, v_484);
      }))).apply(this, arguments);
    }
    function v_392(arg_489) {
      return v_393.apply(this, arguments);
    }
    function v_393() {
      return (v_393 = Object(v_375.a)(Object(v_374.a)().mark(function v_492(arg_491) {
        return Object(v_374.a)().wrap(function (arg_495) {
          for (;;) switch (arg_495.prev = arg_495.next) {
            case 0:
              return arg_495.abrupt("return", Object(v_377.g)(v_376.MODBUSMODELGROUPDEL, v_377.b.POST, arg_491));
            case 1:
            case "end":
              return arg_495.stop();
          }
        }, v_492);
      }))).apply(this, arguments);
    }
    function v_394(arg_497) {
      return v_395.apply(this, arguments);
    }
    function v_395() {
      return (v_395 = Object(v_375.a)(Object(v_374.a)().mark(function v_500(arg_499) {
        return Object(v_374.a)().wrap(function (arg_503) {
          for (;;) switch (arg_503.prev = arg_503.next) {
            case 0:
              return arg_503.abrupt("return", Object(v_377.g)(v_376.MODBUSMODELGROUPLIST, v_377.b.POST, arg_499));
            case 1:
            case "end":
              return arg_503.stop();
          }
        }, v_500);
      }))).apply(this, arguments);
    }
    function v_396(arg_505) {
      return v_397.apply(this, arguments);
    }
    function v_397() {
      return (v_397 = Object(v_375.a)(Object(v_374.a)().mark(function v_508(arg_507) {
        return Object(v_374.a)().wrap(function (arg_511) {
          for (;;) switch (arg_511.prev = arg_511.next) {
            case 0:
              return arg_511.abrupt("return", Object(v_377.g)(v_376.MODBUSMODELREGISTERADDRESSLIST, v_377.b.POST, arg_507));
            case 1:
            case "end":
              return arg_511.stop();
          }
        }, v_508);
      }))).apply(this, arguments);
    }
    function v_398(arg_513) {
      return v_399.apply(this, arguments);
    }
    function v_399() {
      return (v_399 = Object(v_375.a)(Object(v_374.a)().mark(function v_516(arg_515) {
        return Object(v_374.a)().wrap(function (arg_519) {
          for (;;) switch (arg_519.prev = arg_519.next) {
            case 0:
              return arg_519.abrupt("return", Object(v_377.g)(v_376.MODBUSMODELREGISTERADDRESSEDIT, v_377.b.POST, arg_515));
            case 1:
            case "end":
              return arg_519.stop();
          }
        }, v_516);
      }))).apply(this, arguments);
    }
    function v_400(arg_521) {
      return v_401.apply(this, arguments);
    }
    function v_401() {
      return (v_401 = Object(v_375.a)(Object(v_374.a)().mark(function v_524(arg_523) {
        return Object(v_374.a)().wrap(function (arg_527) {
          for (;;) switch (arg_527.prev = arg_527.next) {
            case 0:
              return arg_527.abrupt("return", Object(v_377.g)(v_376.MODBUSMODELREGISTERADDRESSADD, v_377.b.POST, arg_523));
            case 1:
            case "end":
              return arg_527.stop();
          }
        }, v_524);
      }))).apply(this, arguments);
    }
    function v_402(arg_529) {
      return v_403.apply(this, arguments);
    }
    function v_403() {
      return (v_403 = Object(v_375.a)(Object(v_374.a)().mark(function v_532(arg_531) {
        return Object(v_374.a)().wrap(function (arg_535) {
          for (;;) switch (arg_535.prev = arg_535.next) {
            case 0:
              return arg_535.abrupt("return", Object(v_377.g)(v_376.MODBUSMODELREGISTERADDRESSDEL, v_377.b.POST, arg_531));
            case 1:
            case "end":
              return arg_535.stop();
          }
        }, v_532);
      }))).apply(this, arguments);
    }
  },
  "6e8c": function (arg_537, arg_538, arg_539) {
    'use strict';

    arg_539.d(arg_538, "a", function () {
      return v_540;
    }), arg_539.d(arg_538, "b", function () {
      return v_541;
    }), arg_539("498a");
    var v_540 = "04BeCXvIjhMuZCmsrqVsBhXW1G8p3DKp";
    function v_541(arg_547) {
      return "string" == typeof arg_547 && arg_547.trim() ? arg_547.trim() : v_540;
    }
  },
  "775d": function (arg_549, arg_550, arg_551) {
    'use strict';

    arg_551.d(arg_550, "e", function () {
      return v_554;
    }), arg_551.d(arg_550, "h", function () {
      return v_555;
    }), arg_551.d(arg_550, "f", function () {
      return v_556;
    }), arg_551.d(arg_550, "g", function () {
      return v_557;
    }), arg_551.d(arg_550, "a", function () {
      return v_558;
    }), arg_551.d(arg_550, "b", function () {
      return v_559;
    }), arg_551.d(arg_550, "c", function () {
      return v_560;
    }), arg_551.d(arg_550, "d", function () {
      return v_561;
    });
    var v_552 = arg_551("b775"),
      v_553 = arg_551("7424"),
      v_554 = function (arg_575) {
        return Object(v_552.g)(v_553.SL651_MODEL_ADD, v_552.b.POST, arg_575);
      },
      v_555 = function (arg_577) {
        return Object(v_552.g)(v_553.SL651_MODEL_LIST, v_552.b.POST, arg_577);
      },
      v_556 = function (arg_579) {
        return Object(v_552.g)(v_553.SL651_MODEL_DEL, v_552.b.POST, arg_579);
      },
      v_557 = function (arg_581) {
        return Object(v_552.g)(v_553.SL651_MODEL_EDIT, v_552.b.POST, arg_581);
      },
      v_558 = function (arg_583) {
        return Object(v_552.g)(v_553.SL651_DATA_ADD, v_552.b.POST, arg_583);
      },
      v_559 = function (arg_585) {
        return Object(v_552.g)(v_553.SL651_DATA_DEL, v_552.b.POST, arg_585);
      },
      v_560 = function (arg_587) {
        return Object(v_552.g)(v_553.SL651_DATA_EDIT, v_552.b.POST, arg_587);
      },
      v_561 = function (arg_589) {
        return Object(v_552.g)(v_553.SL651_DATA_LIST, v_552.b.POST, arg_589);
      };
  },
  "944d": function (arg_591, arg_592, arg_593) {},
  "9c6b": function (arg_597, arg_598, arg_599) {
    'use strict';

    arg_599.r(arg_598), arg_599("b0c0");
    var v_600 = arg_599("53ca"),
      v_601 = (arg_599("a4d3"), arg_599("e01a"), arg_599("d9e2"), arg_599("4de4"), arg_599("caad"), arg_599("a15b"), arg_599("d81d"), arg_599("14d9"), arg_599("a434"), arg_599("e9c4"), arg_599("a9e3"), arg_599("8ba4"), arg_599("b64b"), arg_599("d3b7"), arg_599("ac1f"), arg_599("00b4"), arg_599("25f0"), arg_599("5319"), arg_599("498a"), arg_599("0643"), arg_599("76d6"), arg_599("2382"), arg_599("a573"), arg_599("52ae")),
      v_602 = arg_599("ea78"),
      v_603 = arg_599("2751"),
      v_604 = arg_599("1f0c"),
      v_605 = arg_599("775d"),
      v_606 = arg_599("600d"),
      v_607 = arg_599("32dc"),
      v_608 = arg_599("456a"),
      v_609 = (arg_599("63c5"), arg_599("6e8c")),
      v_610 = {
        _auchCRCHi: [0, 193, 129, 64, 1, 192, 128, 65, 1, 192, 128, 65, 0, 193, 129, 64, 1, 192, 128, 65, 0, 193, 129, 64, 0, 193, 129, 64, 1, 192, 128, 65, 1, 192, 128, 65, 0, 193, 129, 64, 0, 193, 129, 64, 1, 192, 128, 65, 0, 193, 129, 64, 1, 192, 128, 65, 1, 192, 128, 65, 0, 193, 129, 64, 1, 192, 128, 65, 0, 193, 129, 64, 0, 193, 129, 64, 1, 192, 128, 65, 0, 193, 129, 64, 1, 192, 128, 65, 1, 192, 128, 65, 0, 193, 129, 64, 0, 193, 129, 64, 1, 192, 128, 65, 1, 192, 128, 65, 0, 193, 129, 64, 1, 192, 128, 65, 0, 193, 129, 64, 0, 193, 129, 64, 1, 192, 128, 65, 1, 192, 128, 65, 0, 193, 129, 64, 0, 193, 129, 64, 1, 192, 128, 65, 0, 193, 129, 64, 1, 192, 128, 65, 1, 192, 128, 65, 0, 193, 129, 64, 0, 193, 129, 64, 1, 192, 128, 65, 1, 192, 128, 65, 0, 193, 129, 64, 1, 192, 128, 65, 0, 193, 129, 64, 0, 193, 129, 64, 1, 192, 128, 65, 0, 193, 129, 64, 1, 192, 128, 65, 1, 192, 128, 65, 0, 193, 129, 64, 1, 192, 128, 65, 0, 193, 129, 64, 0, 193, 129, 64, 1, 192, 128, 65, 1, 192, 128, 65, 0, 193, 129, 64, 0, 193, 129, 64, 1, 192, 128, 65, 0, 193, 129, 64, 1, 192, 128, 65, 1, 192, 128, 65, 0, 193, 129, 64],
        _auchCRCLo: [0, 192, 193, 1, 195, 3, 2, 194, 198, 6, 7, 199, 5, 197, 196, 4, 204, 12, 13, 205, 15, 207, 206, 14, 10, 202, 203, 11, 201, 9, 8, 200, 216, 24, 25, 217, 27, 219, 218, 26, 30, 222, 223, 31, 221, 29, 28, 220, 20, 212, 213, 21, 215, 23, 22, 214, 210, 18, 19, 211, 17, 209, 208, 16, 240, 48, 49, 241, 51, 243, 242, 50, 54, 246, 247, 55, 245, 53, 52, 244, 60, 252, 253, 61, 255, 63, 62, 254, 250, 58, 59, 251, 57, 249, 248, 56, 40, 232, 233, 41, 235, 43, 42, 234, 238, 46, 47, 239, 45, 237, 236, 44, 228, 36, 37, 229, 39, 231, 230, 38, 34, 226, 227, 35, 225, 33, 32, 224, 160, 96, 97, 161, 99, 163, 162, 98, 102, 166, 167, 103, 165, 101, 100, 164, 108, 172, 173, 109, 175, 111, 110, 174, 170, 106, 107, 171, 105, 169, 168, 104, 120, 184, 185, 121, 187, 123, 122, 186, 190, 126, 127, 191, 125, 189, 188, 124, 180, 116, 117, 181, 119, 183, 182, 118, 114, 178, 179, 115, 177, 113, 112, 176, 80, 144, 145, 81, 147, 83, 82, 146, 150, 86, 87, 151, 85, 149, 148, 84, 156, 92, 93, 157, 95, 159, 158, 94, 90, 154, 155, 91, 153, 89, 88, 152, 136, 72, 73, 137, 75, 139, 138, 74, 78, 142, 143, 79, 141, 77, 76, 140, 68, 132, 133, 69, 135, 71, 70, 134, 130, 66, 67, 131, 65, 129, 128, 64],
        CRC16: function (arg_633) {
          for (var v_634 = 255, v_635 = 255, v_636 = 0; v_636 < arg_633.length; v_636++) {
            var v_637 = v_634 ^ arg_633[v_636];
            v_634 = v_635 ^ v_610._auchCRCHi[v_637], v_635 = v_610._auchCRCLo[v_637];
          }
          return v_610.padLeft((v_634 << 8 | v_635).toString(16).toUpperCase(), 4, "0");
        },
        isArray: function (arg_643) {
          return "[object Array]" === Object.prototype.toString.call(arg_643);
        },
        ToCRC16: function (arg_645) {
          return v_610.CRC16(v_610.isArray(arg_645) ? arg_645 : v_610.strToByte(arg_645));
        },
        ToModbusCRC16: function (arg_647) {
          return v_610.CRC16(v_610.isArray(arg_647) ? arg_647 : v_610.strToHex(arg_647));
        },
        strToByte: function (arg_649) {
          for (var v_650 = arg_649.split(""), v_651 = [], v_652 = 0, v_653 = v_650.length; v_652 < v_653; v_652++) {
            var v_654 = encodeURI(v_650[v_652]);
            if (1 == v_654.length) v_651.push(v_654.charCodeAt());else {
              for (var v_655 = v_654.split("%"), v_656 = 1; v_656 < v_655.length; v_656++) v_651.push(parseInt("0x" + v_655[v_656]));
            }
          }
          return v_651;
        },
        convertChinese: function (arg_665) {
          for (var v_666 = arg_665.split(""), v_667 = [], v_668 = 0, v_669 = v_666.length; v_668 < v_669; v_668++) {
            var v_670 = v_666[v_668].charCodeAt();
            v_670 <= 0 || v_670 >= 127 ? v_667.push(v_670.toString(16)) : v_667.push(v_666[v_668]);
          }
          return v_667;
        },
        filterChinese: function (arg_677) {
          for (var v_678 = arg_677.split(""), v_679 = [], v_680 = 0, v_681 = v_678.length; v_680 < v_681; v_680++) {
            var v_682 = v_678[v_680].charCodeAt();
            v_682 > 0 && v_682 < 127 && v_679.push(v_678[v_680]);
          }
          return v_679;
        },
        strToHex: function (arg_689, arg_690) {
          arg_689 = (arg_689 = arg_690 ? v_610.filterChinese(arg_689).join("") : v_610.convertChinese(arg_689).join("")).replace(/\s/g, "");
          for (var v_691 = (arg_689 += arg_689.length % 2 != 0 ? " " : "").length / 2, v_692 = [], v_693 = 0; v_693 < v_691; v_693++) v_692.push(parseInt(arg_689.substr(2 * v_693, 2), 16));
          return v_692;
        },
        padLeft: function (arg_699, arg_700, arg_701) {
          null == arg_701 && (arg_701 = "0");
          for (var v_702 = 0, v_703 = arg_700 - arg_699.length; v_702 < v_703; v_702++) arg_699 = arg_701 + arg_699;
          return arg_699;
        }
      },
      v_611 = "updatable",
      v_612 = {
        name: "ISMDeviceConfig",
        i18n: arg_599("89fe"),
        authorize: {
          showDrawer: "add",
          testAddFinsConnection: "add",
          testAddEthernetIPConnection: "add",
          editDeviceOrZone: "edit",
          testEditFinsConnection: "edit",
          testEditEthernetIPConnection: "edit",
          goToEdit: "edit",
          SetDeviceEnable: "edit",
          deleteAllRecord: "delete",
          deleteRecord: "delete"
        },
        data: function () {
          return {
            selectNodeKey: "",
            deviceTreeData: [],
            CopyNumber: 2,
            CopyDeviceType: "",
            CopyType: 0,
            CopyUuid: "",
            CopyVisible: !1,
            baiduAk: v_609.a,
            searchJingwei: "",
            infoWindowShow: !1,
            longitude: "",
            latitude: "",
            point: "",
            mapVisible: !1,
            isTesting: !1,
            selectNodeSid: -6535,
            pagination: {
              pageSize: 15,
              showSizeChanger: !0
            },
            rowSelection: {
              columnWidth: 10,
              columnAlign: "center",
              onSelect: this.onDataTableSelect,
              onSelectAll: this.onDataTableSelectAll
            },
            RegisterPackByte: "",
            displayPageList: [],
            dataList: [],
            configurationModel: [],
            editType: 0,
            selectNode: null,
            selectDataTableUuid: [],
            selectKey: null,
            form: this.$form.createForm(this),
            editForm: this.$form.createForm(this),
            edit: !1,
            DeviceType: 0,
            finsTransport: "udp",
            editFinsTransport: "udp",
            comliTransport: "serial",
            editComliTransport: "serial",
            finsPLCSeries: "Other",
            editFinsPLCSeries: "Other",
            editIsDevice: !1,
            editUuid: "",
            isDevice: !1,
            visible: !1,
            expandedKeys: [],
            supportDeviceList: [],
            modbusConnectType: "",
            DLT645ConnectType: "",
            CJT188ConnectType: "",
            columns: [{
              width: "5%",
              slotName: "monitor.nodeIndex",
              scopedSlots: {
                customRender: "nodeIndex",
                title: "monitor.nodeIndex"
              },
              dataIndex: "no"
            }, {
              width: "15%",
              slotName: "monitor.nodeName",
              scopedSlots: {
                customRender: "serial",
                title: "monitor.nodeName"
              },
              dataIndex: "nodeName"
            }, {
              slotName: "monitor.nodeType",
              width: "7%",
              scopedSlots: {
                customRender: "nodeType",
                title: "monitor.nodeType"
              },
              dataIndex: "nodeType"
            }, {
              slotName: "monitor.DeviceType",
              width: "10%",
              scopedSlots: {
                customRender: "deviceType",
                title: "monitor.DeviceType"
              },
              dataIndex: "deviceType"
            }, {
              slotName: "monitor.Status",
              width: "5%",
              scopedSlots: {
                customRender: "Status",
                title: "monitor.Status"
              },
              dataIndex: "Status"
            }, {
              slotName: "dataModel.modelTableOpt",
              width: "20%",
              scopedSlots: {
                customRender: "action",
                title: "dataModel.modelTableOpt"
              }
            }],
            tableDataSource: [],
            selectedRows: [],
            searchValue: "",
            modelList: [],
            autoExpandParent: !0,
            treeData: []
          };
        },
        components: {
          deviceTree: v_607.a
        },
        mounted: function () {
          this.getSupportDevice(), this.getConfigurationModel(), this.getMonitorTree(), this.tryOpenGB28181Edit();
        },
        activated: function () {
          this._hasBeenActivated && (this.getSupportDevice(), this.getConfigurationModel()), this._hasBeenActivated = !0, this.tryOpenGB28181Edit();
        },
        methods: {
          tryOpenGB28181Edit: function () {
            var v_709 = this,
              v_710 = this.$route,
              v_711 = v_710 && v_710.query && v_710.query.gbEditUuid;
            v_711 && Object(v_606.j)().then(function (arg_715) {
              if (arg_715 && arg_715.data && 0 === arg_715.data.code) {
                var v_716 = v_709.findGB28181TreeNode(arg_715.data.list || [], v_711);
                if (v_716) {
                  if (v_709.goToEdit(v_716), 540 === Number(v_716.deviceType)) {
                    var v_717 = {};
                    try {
                      v_717 = JSON.parse(v_716.extra || "{}").gb28181 || {};
                    } catch (v_721) {
                      v_717 = {};
                    }
                    v_709.$nextTick(function () {
                      v_709.editForm.setFieldsValue({
                        GBDeviceId: v_717.deviceId || "",
                        GBChannelId: v_717.channelId || ""
                      });
                    });
                  }
                  v_709.$router && v_709.$router.replace && v_709.$router.replace({
                    path: v_710.path,
                    query: {}
                  }).catch(function () {});
                }
              }
            }).catch(function () {});
          },
          findGB28181TreeNode: function (arg_723, arg_724) {
            for (var v_725 = 0; v_725 < arg_723.length; v_725++) {
              var v_726 = arg_723[v_725];
              if (v_726.value && v_726.value.uuid === arg_724) return v_726.value;
              if (v_726.children) {
                var v_727 = this.findGB28181TreeNode(v_726.children, arg_724);
                if (v_727) return v_727;
              }
            }
            return null;
          },
          buildGB28181Extra: function (arg_733) {
            var v_734 = String(arg_733("GBDeviceId") || "").trim(),
              v_735 = String(arg_733("GBChannelId") || "").trim();
            return JSON.stringify({
              gb28181: {
                key: v_734 + "/" + v_735,
                deviceId: v_734,
                channelId: v_735,
                name: String(arg_733("name") || "").trim()
              }
            });
          },
          finsIntegerOrDefault: function (arg_739, arg_740, arg_741, arg_742) {
            if (null == arg_739 || "string" == typeof arg_739 && "" === arg_739.trim()) return arg_740;
            var v_743 = Number(arg_739);
            return Number.isInteger(v_743) && v_743 >= arg_741 && v_743 <= arg_742 ? v_743 : arg_740;
          },
          isValidFinsAddress: function (arg_749) {
            var v_750 = String(arg_749 || "").trim();
            if (!v_750 || v_750.length > 253) return !1;
            var v_751 = v_750.split(".");
            return !(4 !== v_751.length || !v_751.every(function (arg_755) {
              return /^(0|[1-9]\d{0,2})$/.test(arg_755) && Number(arg_755) <= 255;
            })) || !/^[0-9.]+$/.test(v_750) && v_751.every(function (arg_757) {
              return arg_757.length > 0 && arg_757.length <= 63 && /^[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?$/.test(arg_757);
            });
          },
          validateFinsAddress: function (arg_759, arg_760, arg_761) {
            this.isValidFinsAddress(arg_760) ? arg_761() : arg_761(new Error(this.$t("fins.invalidConfig")));
          },
          changeFinsTransport: function (arg_765, arg_766) {
            arg_766 ? this.editFinsTransport = arg_765 : this.finsTransport = arg_765;
          },
          changeFinsPLCSeries: function (arg_769, arg_770) {
            var v_771 = arg_770 ? this.editForm : this.form;
            arg_770 ? this.editFinsPLCSeries = arg_769 : this.finsPLCSeries = arg_769;
            var v_772 = v_771.getFieldValue("FinsMaxReadWords"),
              v_773 = v_771.getFieldValue("FinsMaxWriteWords"),
              v_774 = "CP1" === arg_769 ? 499 : 999,
              v_775 = "CP1" === arg_769 ? 496 : 996,
              v_776 = {};
            (null == v_772 || "" === v_772 || Number(v_772) > v_774) && (v_776.FinsMaxReadWords = v_774), (null == v_773 || "" === v_773 || Number(v_773) > v_775) && (v_776.FinsMaxWriteWords = v_775), Object.keys(v_776).length > 0 && v_771.setFieldsValue(v_776), this.$nextTick(function () {
              return v_771.validateFields(["FinsMaxReadWords", "FinsMaxWriteWords"], {
                force: !0
              });
            });
          },
          buildFinsConfig: function (arg_785) {
            var v_786 = String(arg_785.getFieldValue("FinsTransport") || "").toLowerCase(),
              v_787 = String(arg_785.getFieldValue("FinsPLCSeries") || ""),
              v_788 = String(arg_785.getFieldValue("FinsIP") || "").trim(),
              v_789 = function (arg_809) {
                var v_810 = arg_785.getFieldValue(arg_809);
                return null == v_810 || "string" == typeof v_810 && "" === v_810.trim() ? NaN : Number(v_810);
              },
              v_790 = v_789("FinsPort"),
              v_791 = v_789("FinsTimeout"),
              v_792 = v_789("FinsRetry"),
              v_793 = v_789("FinsMaxReadWords"),
              v_794 = v_789("FinsMaxWriteWords"),
              v_795 = "CP1" === v_787 ? 499 : 999,
              v_796 = "CP1" === v_787 ? 496 : 996;
            return !["udp", "tcp"].includes(v_786) || !["CP1", "Other"].includes(v_787) || !this.isValidFinsAddress(v_788) || !Number.isInteger(v_790) || v_790 < 1 || v_790 > 65535 || !Number.isInteger(v_791) || v_791 < 100 || v_791 > 60000 || !Number.isInteger(v_792) || v_792 < 0 || v_792 > 10 || !Number.isInteger(v_793) || v_793 < 1 || v_793 > v_795 || !Number.isInteger(v_794) || v_794 < 1 || v_794 > v_796 ? (this.$message.error(this.$t("fins.invalidConfig")), null) : {
              fins: {
                transport: v_786,
                ip: v_788,
                port: v_790,
                localNetwork: 0,
                localNode: 0,
                localUnit: 0,
                remoteNetwork: 0,
                remoteNode: 0,
                remoteUnit: 0,
                timeoutMs: v_791,
                retry: v_792,
                plcSeries: v_787,
                maxReadWords: v_793,
                maxWriteWords: v_794
              }
            };
          },
          buildEthernetIPConfig: function (arg_813) {
            var v_814 = String(arg_813.getFieldValue("EthernetIPIP") || "").trim(),
              v_815 = function (arg_825) {
                return Number(arg_813.getFieldValue(arg_825));
              },
              v_816 = v_815("EthernetIPPort"),
              v_817 = v_815("EthernetIPSlot"),
              v_818 = v_815("EthernetIPTimeout");
            return !this.isValidFinsAddress(v_814) || !Number.isInteger(v_816) || v_816 < 1 || v_816 > 65535 || !Number.isInteger(v_817) || v_817 < 0 || v_817 > 255 || !Number.isInteger(v_818) || v_818 < 100 || v_818 > 60000 ? (this.$message.error(this.$t("ethernetip.invalidConfig")), null) : {
              ethernetip: {
                ip: v_814,
                port: v_816,
                slot: v_817,
                timeoutMs: v_818
              }
            };
          },
          validateEthernetIPAddress: function (arg_827, arg_828, arg_829) {
            this.isValidFinsAddress(arg_828) ? arg_829() : arg_829(new Error(this.$t("ethernetip.invalidConfig")));
          },
          validateCOMLIAddress: function (arg_833, arg_834, arg_835) {
            this.isValidFinsAddress(arg_834) ? arg_835() : arg_835(new Error(this.$t("comli.invalidConfig")));
          },
          buildCOMLIConfig: function (arg_839) {
            var v_840 = String(arg_839.getFieldValue("COMLITransport") || "").toLowerCase(),
              v_841 = function (arg_861) {
                return Number(arg_839.getFieldValue(arg_861));
              },
              v_842 = v_841("COMLIStation"),
              v_843 = v_841("COMLITimeout"),
              v_844 = v_841("COMLIRetry"),
              v_845 = v_841("COMLICommandInterval"),
              v_846 = v_841("COMLIProbeArea"),
              v_847 = v_841("COMLIProbeAddress"),
              v_848 = {
                transport: v_840,
                station: v_842,
                timeoutMs: v_843,
                retry: v_844,
                commandIntervalMs: v_845,
                probeArea: v_846,
                probeAddress: v_847
              },
              v_849 = 0 === v_846 ? 16383 : 3071;
            if (!["serial", "tcp"].includes(v_840) || !Number.isInteger(v_842) || v_842 < 1 || v_842 > 247 || !Number.isInteger(v_843) || v_843 < 100 || v_843 > 60000 || !Number.isInteger(v_844) || v_844 < 0 || v_844 > 10 || !Number.isInteger(v_845) || v_845 < 0 || v_845 > 60000 || ![0, 1].includes(v_846) || !Number.isInteger(v_847) || v_847 < 0 || v_847 > v_849) return this.$message.error(this.$t("comli.invalidConfig")), null;
            if ("tcp" === v_840) {
              if (v_848.ip = String(arg_839.getFieldValue("COMLIIP") || "").trim(), v_848.port = v_841("COMLIPort"), !this.isValidFinsAddress(v_848.ip) || !Number.isInteger(v_848.port) || v_848.port < 1 || v_848.port > 65535) return this.$message.error(this.$t("comli.invalidConfig")), null;
            } else {
              if (v_848.serialPort = String(arg_839.getFieldValue("COMLISerialPort") || "").trim(), v_848.baudRate = v_841("COMLIBaudRate"), v_848.dataBits = v_841("COMLIDataBits"), v_848.parity = String(arg_839.getFieldValue("COMLIParity") || "").toLowerCase(), v_848.stopBits = String(arg_839.getFieldValue("COMLIStopBits") || ""), !v_848.serialPort || !Number.isInteger(v_848.baudRate) || v_848.baudRate < 300 || 8 !== v_848.dataBits || !["none", "odd", "even"].includes(v_848.parity) || !["1", "1.5", "2"].includes(v_848.stopBits)) return this.$message.error(this.$t("comli.invalidConfig")), null;
            }
            return {
              comli: v_848
            };
          },
          testProtocolConnection: function (arg_863) {
            530 !== this.DeviceType ? 520 !== this.DeviceType ? arg_863 ? this.testEditFinsConnection() : this.testAddFinsConnection() : arg_863 ? this.testEditEthernetIPConnection() : this.testAddEthernetIPConnection() : this.TestConnect(arg_863 ? "edit" : "add");
          },
          getMonitorTree: function () {
            var v_865 = this;
            this.deviceTreeData = [], Object(v_606.j)().then(function (arg_867) {
              0 == arg_867.data.code && (v_865.deviceTreeData = null == arg_867.data.list ? [] : arg_867.data.list);
            });
          },
          SelectDevice: function (arg_869, arg_870) {
            var v_871 = arg_870.$options.propsData.dataRef.value;
            0 != v_871.type ? (this.$message.error(this.$t("dataModel.ZoneListError")), this.selectNodeSid = -6535) : this.selectNodeSid = v_871.sid;
          },
          deleteAllRecord: function () {
            var v_875 = this;
            this.$confirm({
              content: v_875.$t("dataModel.deleteConfirm"),
              okText: v_875.$t("displayModel.ConfirmOk"),
              onOk: function () {
                if (0 != v_875.selectDataTableUuid.length) {
                  var v_877 = {
                    uuid: v_875.selectDataTableUuid
                  };
                  v_875.$message.loading({
                    content: "Waiting...",
                    loadingKey: v_611,
                    duration: 0
                  }), Object(v_606.g)(v_877).then(function (arg_879) {
                    if (v_875.$message.destroy(), 0 == arg_879.data.code) {
                      v_875.$message.success(v_875.$t("dataModel.deleteSuccess"));
                      for (var v_880 = function (arg_885) {
                          v_875.tableDataSource = v_875.tableDataSource.filter(function (arg_887) {
                            return arg_887.key !== v_875.selectDataTableUuid[arg_885];
                          }), v_875.selectedRows = v_875.selectedRows.filter(function (arg_889) {
                            return arg_889.key !== v_875.selectDataTableUuid[arg_885];
                          });
                        }, v_881 = 0; v_881 < v_875.selectDataTableUuid.length; v_881++) v_880(v_881);
                      v_875.$refs.deviceTree.getMonitorTree(), v_875.selectDataTableUuid = [];
                    } else v_875.$message.error(v_875.$t("dataModel.deleteFailed"));
                  });
                }
              },
              cancelText: v_875.$t("displayModel.ConfirmCancel"),
              onCancel: function () {}
            });
          },
          findDataTableSelectIndex: function (arg_891) {
            for (var v_892 = 0; v_892 < this.selectDataTableUuid.length; v_892++) if (this.selectDataTableUuid[v_892] == arg_891) return v_892;
            return -1;
          },
          onDataTableSelect: function (arg_895, arg_896, arg_897) {
            if (0 != arg_895.nodeType) {
              if (arg_896) this.selectDataTableUuid.push(arg_895.key);else {
                var v_898 = this.findDataTableSelectIndex(arg_895.key);
                -1 != v_898 && this.selectDataTableUuid.splice(v_898, 1);
              }
            }
          },
          onDataTableSelectAll: function (arg_903, arg_904, arg_905) {
            if (arg_903) for (var v_906 = 0; v_906 < arg_904.length; v_906++) {
              if (0 != arg_904[v_906].nodeType) -1 == this.findDataTableSelectIndex(arg_904[v_906].key) && this.selectDataTableUuid.push(arg_904[v_906].key);
            } else for (var v_907 = 0; v_907 < arg_905.length; v_907++) {
              var v_908 = this.findDataTableSelectIndex(arg_905[v_907].key);
              -1 != v_908 && this.selectDataTableUuid.splice(v_908, 1);
            }
          },
          CopyHandleOk: function () {
            var v_915 = this,
              v_916 = Number(this.CopyNumber);
            if (!Number.isInteger(v_916) || v_916 < 1 || v_916 > 100) this.$message.error(this.$t("monitor.nodeCopyNumberRule"));else {
              var v_917 = {
                CopyType: parseInt(this.CopyType),
                CopyUuid: this.CopyUuid,
                CopyDeviceType: parseInt(this.CopyDeviceType),
                CopyCount: v_916
              };
              this.$refs.deviceTree.checkIsEmpty() || null == this.selectNode ? v_917.pid = 0 : v_917.pid = this.selectNode.value.sid, this.$message.loading({
                content: "Waiting...",
                loadingKey: v_611,
                duration: 0
              }), Object(v_606.a)(v_917).then(function (arg_921) {
                0 == arg_921.data.code ? (v_915.$refs.deviceTree.getMonitorTree(), v_915.CopyVisible = !1, v_915.$message.success(v_915.$t("device.DeviceAddSuccess"))) : 3001 == arg_921.data.code ? v_915.$message.error(v_915.$t("device.DeviceExist")) : 3003 == arg_921.data.code ? v_915.$message.error(v_915.$t("device.DeviceAddressExist")) : v_915.$message.error(v_915.$t("device.DeviceAddFailed")), setTimeout(function () {
                  v_915.$message.destroy();
                }, 500);
              }).catch(function () {
                v_915.$message.error(v_915.$t("device.DeviceAddFailed")), setTimeout(function () {
                  v_915.$message.destroy();
                }, 500);
              });
            }
          },
          isSpec: function (arg_923) {
            return /[~!@#$%^&*<>|'-]/gi.test(arg_923);
          },
          isValidateTxtNonSpec: function (arg_925, arg_926, arg_927) {
            if (null != arg_926 && "" !== arg_926) {
              var v_928 = arg_926.charAt(0);
              this.isSpec(arg_926) || -1 !== arg_926.indexOf(" ") || !isNaN(parseFloat(v_928)) && isFinite(v_928) ? arg_927(new Error(this.$t("status.noSpecialCharOrSpace"))) : arg_927();
            } else arg_927();
          },
          mapReady: function (arg_933) {
            var v_934 = arg_933.BMap,
              v_935 = arg_933.map;
            this.point = new v_934.Point(113.27, 23.13), v_935.centerAndZoom(this.point, 12), this.BMap = v_934, this.map = v_935;
          },
          getLocation: function (arg_939) {
            this.longitude = arg_939.point.lng, this.latitude = arg_939.point.lat, this.infoWindowShow = !0;
          },
          getBaiduMapPoint: function () {
            var v_941 = this;
            new this.BMap.Geocoder().getPoint(this.searchJingwei, function (arg_943) {
              arg_943 && (v_941.map.centerAndZoom(arg_943, 15), v_941.latitude = arg_943.lat, v_941.longitude = arg_943.lng, v_941.infoWindowShow = !0);
            });
          },
          infoWindowClose: function () {
            this.latitude = "", this.longitude = "", this.infoWindowShow = !1;
          },
          copyFn: function (arg_945) {
            var v_946 = document.createElement("input");
            v_946.setAttribute("value", arg_945), document.body.appendChild(v_946), v_946.select();
            try {
              document.execCommand("copy") && (document.body.removeChild(v_946), this.$message.success(this.$t("device.CopySuccess")));
            } catch (v_949) {
              this.$message.error(this.$t("device.CopyFailed"));
            }
          },
          RegisterPack: function (arg_951, arg_952) {
            this.$nextTick(function () {
              var v_955 = "";
              v_955 = 1 == arg_952 ? this.editForm.getFieldValue("RegisterPack") : this.form.getFieldValue("RegisterPack"), this.RegisterPackByte = this.Value2Bytes(v_955);
            });
          },
          Value2Bytes: function (arg_957) {
            for (var v_958 = arg_957 = (arg_957 = parseInt(arg_957)).toString(16), v_959 = (v_958 + "").length; v_959 < 8; v_959 = v_958.length) v_958 = "0" + v_958;
            v_958 = "FF" + v_958, v_958 += v_610.ToModbusCRC16(v_958, !0);
            for (var v_960 = ""; v_958.length >= 2;) {
              var v_961 = v_958.substring(0, 2);
              v_958 = v_958.substring(2, v_958.length), v_960 = v_960 + v_961 + " ";
            }
            return v_960;
          },
          getSupportDevice: function () {
            var v_967 = this;
            Object(v_606.m)().then(function (arg_969) {
              v_967.supportDeviceList = arg_969.data.list;
            });
          },
          getConfigurationModel: function () {
            this.configurationModel = [];
            var v_971 = this;
            Object(v_608.p)({
              DisplayType: 1
            }).then(function (arg_973) {
              var v_974 = {};
              if (null != arg_973.data.list) {
                for (var v_975 = 0; v_975 < arg_973.data.list.length; v_975++) v_974.name = arg_973.data.list[v_975].name, v_974.description = arg_973.data.list[v_975].description, v_974.uuid = arg_973.data.list[v_975].displayUid, v_971.configurationModel.push(v_974), v_974 = {};
              }
            });
          },
          GetDisplayPage: function (arg_979) {
            var v_980 = {
                muid: arg_979
              },
              v_981 = this;
            Object(v_608.q)(v_980).then(function (arg_985) {
              if (v_981.displayPageList = [], 0 == arg_985.data.code) {
                var v_986 = arg_985.data.layer;
                if (v_986.length > 0) for (var v_987 = 0; v_987 < v_986.length; v_987++) {
                  var v_988 = {};
                  v_988.label = v_986[v_987].PageName, v_988.value = v_986[v_987].PageId, v_988.pageType = v_986[v_987].PageType, v_988.pageModelUuid = v_986[v_987].modelId, v_981.displayPageList.push(v_988);
                }
              }
            });
          },
          afterVisibleChange: function (arg_993) {
            arg_993 || (this.edit = !1);
          },
          validateIPAddress: function (arg_995, arg_996, arg_997) {
            var v_998 = /^((2(5[0-5]|[0-4]\d))|[0-1]?\d{1,2})(\.((2(5[0-5]|[0-4]\d))|[0-1]?\d{1,2})){3}$/,
              v_999 = arg_996.split(","),
              v_1000 = !0;
            if (v_999.length) {
              for (var v_1001 = 0; v_1001 < v_999.length; v_1001++) 0 == v_998.test(v_999[v_1001]) && (v_1000 = !1);
            }
            if ("" == arg_996) return arg_997(new Error(this.$t("status.inputIpAddress")));
            v_1000 ? arg_997() : arg_997(new Error(this.$t("status.inputCorrectIpAddress")));
          },
          showDrawer: function (arg_1009) {
            this.form.resetFields(), this.finsTransport = "udp", this.finsPLCSeries = "Other", this.comliTransport = "serial", this.isDevice = "device" == arg_1009, this.visible = !0;
          },
          onClose: function () {
            this.visible = !1;
          },
          addDeviceOrZone: function (arg_1011) {
            var v_1012 = this;
            arg_1011.preventDefault();
            var v_1013 = this;
            this.form.validateFields(function (arg_1017) {
              if (!arg_1017) {
                if (null == v_1012.selectNode || 1 == v_1012.selectNode.value.type) return void v_1012.$message.error(v_1012.$t("monitor.SelectZoneTips"));
                var v_1018 = {};
                if (v_1012.isDevice) {
                  if (1 == (v_1018 = {
                    type: 1,
                    name: v_1012.form.getFieldValue("name"),
                    longitude: v_1013.longitude.toString(),
                    latitude: v_1013.latitude.toString(),
                    timeout: parseInt(v_1012.form.getFieldValue("timeout")),
                    interval: parseInt(v_1012.form.getFieldValue("interval")),
                    failedTimes: parseInt(v_1012.form.getFieldValue("failedTimes")),
                    muid: v_1012.form.getFieldValue("model"),
                    configUid: v_1012.form.getFieldValue("configurationModel"),
                    PageUUID: v_1012.form.getFieldValue("configurationPageUUID"),
                    deviceType: parseInt(v_1012.form.getFieldValue("DeviceType")),
                    description: v_1012.form.getFieldValue("description"),
                    offlineClear: parseInt(v_1012.form.getFieldValue("offlineClear")),
                    offlineDefaultValue: v_1012.form.getFieldValue("offlineDefaultValue")
                  }).deviceType) v_1018.extra = JSON.stringify({
                    snmp: {
                      ipaddress: v_1012.form.getFieldValue("agentIpaddress")
                    }
                  });else {
                    if (2 == v_1018.deviceType) {
                      if (void 0 !== v_1012.form.getFieldValue("RegisterPack") && (parseInt(v_1012.form.getFieldValue("RegisterPack")) <= 0 || parseInt(v_1012.form.getFieldValue("RegisterPack")) > 1000000)) return void v_1013.$message.error(v_1013.$t("device.DeviceAddIDError"));
                      v_1018.extra = JSON.stringify({
                        modbus: {
                          IPAddress: v_1012.form.getFieldValue("IPAddress") ? v_1012.form.getFieldValue("IPAddress") : null,
                          Port: v_1012.form.getFieldValue("Port") ? v_1012.form.getFieldValue("Port") : null,
                          address: v_1012.form.getFieldValue("DeviceAddress"),
                          packTime: v_1012.form.getFieldValue("packTime") ? parseInt(v_1012.form.getFieldValue("packTime")) : 100,
                          RegisterPack: v_1012.form.getFieldValue("RegisterPack") ? parseInt(v_1012.form.getFieldValue("RegisterPack")) : -1
                        }
                      });
                    } else {
                      if (3 == v_1018.deviceType) v_1018.extra = JSON.stringify({
                        OpcuaExtraData: {
                          endpoint: v_1012.form.getFieldValue("OPCUAEndPoint")
                        }
                      });else {
                        if (15 == v_1018.deviceType) v_1018.extra = JSON.stringify({
                          SimS7: {
                            IpAddress: v_1012.form.getFieldValue("IPAddress"),
                            Slot: v_1012.form.getFieldValue("Slot"),
                            Rack: v_1012.form.getFieldValue("Rack"),
                            packTime: v_1012.form.getFieldValue("packTime") ? parseInt(v_1012.form.getFieldValue("packTime")) : 100
                          }
                        });else {
                          if (25 == v_1018.deviceType) {
                            var v_1019 = v_1012.buildFinsConfig(v_1012.form);
                            if (!v_1019) return;
                            v_1018.timeout = v_1019.fins.timeoutMs, v_1018.extra = JSON.stringify(v_1019);
                          } else {
                            if (520 == v_1018.deviceType) {
                              var v_1020 = v_1012.buildEthernetIPConfig(v_1012.form);
                              if (!v_1020) return;
                              v_1018.timeout = v_1020.ethernetip.timeoutMs, v_1018.extra = JSON.stringify(v_1020);
                            } else {
                              if (530 == v_1018.deviceType) {
                                var v_1021 = v_1012.buildCOMLIConfig(v_1012.form);
                                if (!v_1021) return;
                                v_1018.timeout = v_1021.comli.timeoutMs, v_1018.extra = JSON.stringify(v_1021);
                              } else {
                                if (20 == v_1018.deviceType) v_1018.extra = JSON.stringify({
                                  Mqtt: {
                                    ClientID: v_1012.form.getFieldValue("ClientID")
                                  }
                                });else {
                                  if (30 == v_1018.deviceType) v_1018.extra = JSON.stringify({
                                    DLT645: {
                                      IPAddress: v_1012.form.getFieldValue("IPAddress") ? v_1012.form.getFieldValue("IPAddress") : null,
                                      Port: v_1012.form.getFieldValue("Port") ? v_1012.form.getFieldValue("Port") : null,
                                      RegisterPack: v_1012.form.getFieldValue("RegisterPack") ? parseInt(v_1012.form.getFieldValue("RegisterPack")) : -1,
                                      ConnectAddress: v_1012.form.getFieldValue("ConnectAddress"),
                                      OperatorCode: v_1012.form.getFieldValue("OperatorCode"),
                                      Password: v_1012.form.getFieldValue("Password"),
                                      BeforeCode: v_1012.form.getFieldValue("BeforeCode"),
                                      packTime: v_1012.form.getFieldValue("packTime") ? parseInt(v_1012.form.getFieldValue("packTime")) : 100
                                    }
                                  });else {
                                    if (40 == v_1018.deviceType) v_1018.extra = JSON.stringify({
                                      IEC104: {
                                        IPAddress: v_1012.form.getFieldValue("IPAddress") ? v_1012.form.getFieldValue("IPAddress") : "127.0.0.1",
                                        Port: v_1012.form.getFieldValue("Port") ? v_1012.form.getFieldValue("Port") : 2404,
                                        DeviceAddress: v_1012.form.getFieldValue("DeviceAddress") ? v_1012.form.getFieldValue("DeviceAddress") : 1
                                      }
                                    });else {
                                      if (350 == v_1018.deviceType) v_1018.extra = JSON.stringify({
                                        IEC61850: {
                                          IPAddress: v_1012.form.getFieldValue("IEC61850EndPoint") ? v_1012.form.getFieldValue("IEC61850EndPoint") : "127.0.0.1",
                                          Port: v_1012.form.getFieldValue("IEC61850Port") ? v_1012.form.getFieldValue("IEC61850Port") : 102
                                        }
                                      });else {
                                        if (470 == v_1018.deviceType) v_1018.extra = JSON.stringify({
                                          HJ212: {
                                            DeviceSN: v_1012.form.getFieldValue("HJ212DeviceSN") ? v_1012.form.getFieldValue("HJ212DeviceSN") : "",
                                            PW: v_1012.form.getFieldValue("HJ212PW") ? v_1012.form.getFieldValue("HJ212PW") : ""
                                          }
                                        });else {
                                          if (531 == v_1018.deviceType) v_1018.extra = JSON.stringify({
                                            SL651: {
                                              StationCode: v_1012.form.getFieldValue("SL651StationCode") ? v_1012.form.getFieldValue("SL651StationCode") : "",
                                              Password: v_1012.form.getFieldValue("SL651Password") ? v_1012.form.getFieldValue("SL651Password") : "",
                                              CenterAddr: v_1012.form.getFieldValue("SL651CenterAddr") ? v_1012.form.getFieldValue("SL651CenterAddr") : 1
                                            }
                                          });else {
                                            if (490 == v_1018.deviceType) v_1018.extra = JSON.stringify({
                                              CJT188: {
                                                IPAddress: v_1012.form.getFieldValue("IPAddress") ? v_1012.form.getFieldValue("IPAddress") : null,
                                                Port: v_1012.form.getFieldValue("Port") ? v_1012.form.getFieldValue("Port") : null,
                                                RegisterPack: v_1012.form.getFieldValue("RegisterPack") ? parseInt(v_1012.form.getFieldValue("RegisterPack")) : -1,
                                                ConnectAddress: v_1012.form.getFieldValue("ConnectAddress")
                                              }
                                            });else {
                                              if (500 == v_1018.deviceType) v_1018.extra = JSON.stringify({
                                                BACnet: {
                                                  IPAddress: v_1012.form.getFieldValue("BACnetIPAddress") ? v_1012.form.getFieldValue("BACnetIPAddress") : "127.0.0.1",
                                                  Port: v_1012.form.getFieldValue("BACnetPort") ? parseInt(v_1012.form.getFieldValue("BACnetPort")) : 48089
                                                }
                                              });else {
                                                if (540 == v_1018.deviceType) {
                                                  if (!String(v_1012.form.getFieldValue("GBDeviceId") || "").trim()) return void v_1012.$message.error(v_1012.$t("SystemParams.GB28181Server.DeviceFromRegisterOnly"));
                                                  v_1018.extra = v_1012.buildGB28181Extra(function (arg_1027) {
                                                    return v_1012.form.getFieldValue(arg_1027);
                                                  });
                                                }
                                              }
                                            }
                                          }
                                        }
                                      }
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                } else 0 == v_1012.isDevice && (v_1018 = {
                  type: 0,
                  name: v_1012.form.getFieldValue("name"),
                  description: v_1012.form.getFieldValue("description"),
                  configUid: v_1012.form.getFieldValue("configurationModel"),
                  PageUUID: v_1012.form.getFieldValue("configurationPageUUID")
                });
                v_1012.$refs.deviceTree.checkIsEmpty() || null == v_1012.selectNode ? v_1018.pid = 0 : v_1018.pid = v_1012.selectNode.value.sid, v_1012.$message.loading({
                  content: "Waiting...",
                  loadingKey: v_611,
                  duration: 0
                }), Object(v_606.f)(v_1018).then(function (arg_1029) {
                  0 == arg_1029.data.code ? (v_1013.$refs.deviceTree.getMonitorTree(), v_1013.getMonitorTree(), v_1013.visible = !1, v_1013.$message.success(v_1013.$t("device.DeviceAddSuccess"))) : 3001 == arg_1029.data.code ? v_1013.$message.error(v_1013.$t("device.DeviceExist")) : 3003 == arg_1029.data.code ? v_1013.$message.error(v_1013.$t("device.DeviceAddressExist")) : v_1013.$message.error(v_1013.$t("device.DeviceAddFailed")), setTimeout(function () {
                    v_1013.$message.destroy();
                  }, 500);
                }).catch(function () {
                  v_1013.$message.error(v_1013.$t("device.DeviceAddFailed")), setTimeout(function () {
                    v_1013.$message.destroy();
                  }, 500);
                });
              }
            });
          },
          testAddFinsConnection: function () {
            this.TestConnect("add");
          },
          testEditFinsConnection: function () {
            this.TestConnect("edit");
          },
          testAddEthernetIPConnection: function () {
            this.TestConnect("add");
          },
          testEditEthernetIPConnection: function () {
            this.TestConnect("edit");
          },
          TestConnect: function (arg_1031) {
            if (!this.isTesting) {
              var v_1032 = this,
                v_1033 = {
                  deviceType: "add" == arg_1031 ? parseInt(this.form.getFieldValue("DeviceType")) : parseInt(this.editForm.getFieldValue("DeviceType"))
                };
              if ("add" == arg_1031) {
                if (1 == v_1033.deviceType) v_1033.IP = this.form.getFieldValue("agentIpaddress") ? this.form.getFieldValue("agentIpaddress") : null;else {
                  if (2 == v_1033.deviceType) v_1033.IP = this.form.getFieldValue("IPAddress") ? this.form.getFieldValue("IPAddress") : null;else {
                    if (3 == v_1033.deviceType) v_1033.IP = this.form.getFieldValue("OPCUAEndPoint") ? this.form.getFieldValue("OPCUAEndPoint") : null;else {
                      if (15 == v_1033.deviceType) v_1033.IP = this.form.getFieldValue("IPAddress") ? this.form.getFieldValue("IPAddress") : null;else {
                        if (25 == v_1033.deviceType) {
                          var v_1034 = this.buildFinsConfig(this.form);
                          if (!v_1034) return;
                          v_1033.IP = v_1034.fins.ip, v_1033.extra = JSON.stringify(v_1034);
                        } else {
                          if (520 == v_1033.deviceType) {
                            var v_1035 = this.buildEthernetIPConfig(this.form);
                            if (!v_1035) return;
                            v_1033.IP = v_1035.ethernetip.ip, v_1033.extra = JSON.stringify(v_1035);
                          } else {
                            if (530 == v_1033.deviceType) {
                              var v_1036 = this.buildCOMLIConfig(this.form);
                              if (!v_1036) return;
                              v_1033.IP = "tcp" === v_1036.comli.transport ? v_1036.comli.ip : v_1036.comli.serialPort, v_1033.extra = JSON.stringify(v_1036);
                            } else 30 == v_1033.deviceType || 40 == v_1033.deviceType ? v_1033.IP = this.form.getFieldValue("IPAddress") ? this.form.getFieldValue("IPAddress") : null : 350 == v_1033.deviceType ? v_1033.IP = this.form.getFieldValue("IEC61850EndPoint") ? this.form.getFieldValue("IEC61850EndPoint") : null : v_1033.IP = null;
                          }
                        }
                      }
                    }
                  }
                }
              } else {
                if (1 == v_1033.deviceType) v_1033.IP = this.editForm.getFieldValue("agentIpaddress") ? this.editForm.getFieldValue("agentIpaddress") : null;else {
                  if (2 == v_1033.deviceType) v_1033.IP = this.editForm.getFieldValue("IPAddress") ? this.editForm.getFieldValue("IPAddress") : null;else {
                    if (3 == v_1033.deviceType) v_1033.IP = this.editForm.getFieldValue("OPCUAEndPoint") ? this.editForm.getFieldValue("OPCUAEndPoint") : null;else {
                      if (15 == v_1033.deviceType) v_1033.IP = this.editForm.getFieldValue("IPAddress") ? this.editForm.getFieldValue("IPAddress") : null;else {
                        if (25 == v_1033.deviceType) {
                          var v_1037 = this.buildFinsConfig(this.editForm);
                          if (!v_1037) return;
                          v_1033.IP = v_1037.fins.ip, v_1033.extra = JSON.stringify(v_1037);
                        } else {
                          if (520 == v_1033.deviceType) {
                            var v_1038 = this.buildEthernetIPConfig(this.editForm);
                            if (!v_1038) return;
                            v_1033.IP = v_1038.ethernetip.ip, v_1033.extra = JSON.stringify(v_1038);
                          } else {
                            if (530 == v_1033.deviceType) {
                              var v_1039 = this.buildCOMLIConfig(this.editForm);
                              if (!v_1039) return;
                              v_1033.IP = "tcp" === v_1039.comli.transport ? v_1039.comli.ip : v_1039.comli.serialPort, v_1033.extra = JSON.stringify(v_1039);
                            } else 30 == v_1033.deviceType || 40 == v_1033.deviceType ? v_1033.IP = this.editForm.getFieldValue("IPAddress") ? this.editForm.getFieldValue("IPAddress") : null : 350 == v_1033.deviceType ? v_1033.IP = this.editForm.getFieldValue("IEC61850EndPoint") ? this.editForm.getFieldValue("IEC61850EndPoint") : null : v_1033.IP = null;
                          }
                        }
                      }
                    }
                  }
                }
              }
              "" != v_1033.IP && null != v_1033.IP ? (this.isTesting = !0, Object(v_606.e)(v_1033).then(function (arg_1049) {
                0 == arg_1049.data.code ? v_1032.$message.success(v_1032.$t("device.DeviceOnline")) : v_1032.$message.error(v_1032.$t("device.DeviceOffline")), v_1032.isTesting = !1;
              }).catch(function () {
                v_1032.isTesting = !1, v_1032.$message.error(v_1032.$t("device.DeviceOffline"));
              })) : v_1032.$message.error(v_1032.$t("device.DeviceNotIp"));
            }
          },
          editDeviceOrZone: function (arg_1051) {
            var v_1052 = this;
            arg_1051.preventDefault(), this.editForm.validateFields(function (arg_1055) {
              if (!arg_1055) {
                var v_1056 = {},
                  v_1057 = v_1052;
                if (v_1052.isDevice) {
                  if (1 == (v_1056 = {
                    uuid: v_1052.editUuid,
                    editData: {
                      type: 1,
                      pid: v_1052.selectNodeSid,
                      longitude: v_1057.longitude.toString(),
                      latitude: v_1057.latitude.toString(),
                      name: v_1052.editForm.getFieldValue("name"),
                      muid: v_1052.editForm.getFieldValue("model"),
                      configUid: v_1052.editForm.getFieldValue("configurationModel") || null,
                      PageUUID: v_1052.editForm.getFieldValue("configurationPageUUID") || null,
                      timeout: parseInt(v_1052.editForm.getFieldValue("timeout")),
                      interval: parseInt(v_1052.editForm.getFieldValue("interval")),
                      failedTimes: parseInt(v_1052.editForm.getFieldValue("failedTimes")),
                      deviceType: parseInt(v_1052.editForm.getFieldValue("DeviceType")),
                      description: v_1052.editForm.getFieldValue("description"),
                      offlineClear: parseInt(v_1052.editForm.getFieldValue("offlineClear")),
                      offlineDefaultValue: v_1052.editForm.getFieldValue("offlineDefaultValue")
                    }
                  }).editData.deviceType) v_1056.editData.extra = JSON.stringify({
                    snmp: {
                      ipaddress: v_1052.editForm.getFieldValue("agentIpaddress")
                    }
                  });else {
                    if (2 == v_1056.editData.deviceType) {
                      if (void 0 !== v_1052.editForm.getFieldValue("RegisterPack") && (parseInt(v_1052.editForm.getFieldValue("RegisterPack")) <= 0 || parseInt(v_1052.editForm.getFieldValue("RegisterPack")) > 1000000)) return void v_1057.$message.error(v_1057.$t("device.DeviceAddIDError"));
                      v_1056.editData.extra = JSON.stringify({
                        modbus: {
                          IPAddress: v_1052.editForm.getFieldValue("IPAddress") ? v_1052.editForm.getFieldValue("IPAddress") : null,
                          Port: v_1052.editForm.getFieldValue("Port") ? v_1052.editForm.getFieldValue("Port") : null,
                          address: v_1052.editForm.getFieldValue("DeviceAddress"),
                          packTime: v_1052.editForm.getFieldValue("packTime") ? parseInt(v_1052.editForm.getFieldValue("packTime")) : 100,
                          RegisterPack: v_1052.editForm.getFieldValue("RegisterPack") ? parseInt(v_1052.editForm.getFieldValue("RegisterPack")) : -1
                        }
                      });
                    } else {
                      if (3 == v_1056.editData.deviceType) v_1056.editData.extra = JSON.stringify({
                        OpcuaExtraData: {
                          endpoint: v_1052.editForm.getFieldValue("OPCUAEndPoint")
                        }
                      });else {
                        if (15 == v_1056.editData.deviceType) v_1056.editData.extra = JSON.stringify({
                          SimS7: {
                            IpAddress: v_1052.editForm.getFieldValue("IPAddress"),
                            Slot: v_1052.editForm.getFieldValue("Slot"),
                            Rack: v_1052.editForm.getFieldValue("Rack"),
                            packTime: v_1052.editForm.getFieldValue("packTime") ? parseInt(v_1052.editForm.getFieldValue("packTime")) : 100
                          }
                        });else {
                          if (25 == v_1056.editData.deviceType) {
                            var v_1058 = v_1052.buildFinsConfig(v_1052.editForm);
                            if (!v_1058) return;
                            v_1056.editData.timeout = v_1058.fins.timeoutMs, v_1056.editData.extra = JSON.stringify(v_1058);
                          } else {
                            if (520 == v_1056.editData.deviceType) {
                              var v_1059 = v_1052.buildEthernetIPConfig(v_1052.editForm);
                              if (!v_1059) return;
                              v_1056.editData.timeout = v_1059.ethernetip.timeoutMs, v_1056.editData.extra = JSON.stringify(v_1059);
                            } else {
                              if (530 == v_1056.editData.deviceType) {
                                var v_1060 = v_1052.buildCOMLIConfig(v_1052.editForm);
                                if (!v_1060) return;
                                v_1056.editData.timeout = v_1060.comli.timeoutMs, v_1056.editData.extra = JSON.stringify(v_1060);
                              } else 20 == v_1056.editData.deviceType ? v_1056.editData.extra = JSON.stringify({
                                Mqtt: {
                                  ClientID: v_1052.editForm.getFieldValue("ClientID")
                                }
                              }) : 30 == v_1056.editData.deviceType ? v_1056.editData.extra = JSON.stringify({
                                DLT645: {
                                  IPAddress: v_1052.editForm.getFieldValue("IPAddress") ? v_1052.editForm.getFieldValue("IPAddress") : null,
                                  Port: v_1052.editForm.getFieldValue("Port") ? v_1052.editForm.getFieldValue("Port") : null,
                                  RegisterPack: v_1052.editForm.getFieldValue("RegisterPack") ? parseInt(v_1052.editForm.getFieldValue("RegisterPack")) : -1,
                                  ConnectAddress: v_1052.editForm.getFieldValue("ConnectAddress"),
                                  OperatorCode: v_1052.editForm.getFieldValue("OperatorCode"),
                                  Password: v_1052.editForm.getFieldValue("Password"),
                                  BeforeCode: v_1052.editForm.getFieldValue("BeforeCode"),
                                  packTime: v_1052.editForm.getFieldValue("packTime") ? parseInt(v_1052.editForm.getFieldValue("packTime")) : 100
                                }
                              }) : 40 == v_1056.editData.deviceType ? v_1056.editData.extra = JSON.stringify({
                                IEC104: {
                                  IPAddress: v_1052.editForm.getFieldValue("IPAddress") ? v_1052.editForm.getFieldValue("IPAddress") : null,
                                  Port: v_1052.editForm.getFieldValue("Port") ? v_1052.editForm.getFieldValue("Port") : null,
                                  DeviceAddress: v_1052.editForm.getFieldValue("DeviceAddress") ? v_1052.editForm.getFieldValue("DeviceAddress") : 1
                                }
                              }) : 350 == v_1056.editData.deviceType ? v_1056.editData.extra = JSON.stringify({
                                IEC61850: {
                                  IPAddress: v_1052.editForm.getFieldValue("IEC61850EndPoint") ? v_1052.editForm.getFieldValue("IEC61850EndPoint") : "127.0.0.1",
                                  Port: v_1052.editForm.getFieldValue("IEC61850Port") ? v_1052.editForm.getFieldValue("IEC61850Port") : 102
                                }
                              }) : 470 == v_1056.editData.deviceType ? v_1056.editData.extra = JSON.stringify({
                                HJ212: {
                                  DeviceSN: v_1052.editForm.getFieldValue("HJ212DeviceSN") ? v_1052.editForm.getFieldValue("HJ212DeviceSN") : "",
                                  PW: v_1052.editForm.getFieldValue("HJ212PW") ? v_1052.editForm.getFieldValue("HJ212PW") : ""
                                }
                              }) : 531 == v_1056.editData.deviceType ? v_1056.editData.extra = JSON.stringify({
                                SL651: {
                                  StationCode: v_1052.editForm.getFieldValue("SL651StationCode") ? v_1052.editForm.getFieldValue("SL651StationCode") : "",
                                  Password: v_1052.editForm.getFieldValue("SL651Password") ? v_1052.editForm.getFieldValue("SL651Password") : "",
                                  CenterAddr: v_1052.editForm.getFieldValue("SL651CenterAddr") ? v_1052.editForm.getFieldValue("SL651CenterAddr") : 1
                                }
                              }) : 490 == v_1056.editData.deviceType ? v_1056.editData.extra = JSON.stringify({
                                CJT188: {
                                  IPAddress: v_1052.editForm.getFieldValue("IPAddress") ? v_1052.editForm.getFieldValue("IPAddress") : null,
                                  Port: v_1052.editForm.getFieldValue("Port") ? v_1052.editForm.getFieldValue("Port") : null,
                                  RegisterPack: v_1052.editForm.getFieldValue("RegisterPack") ? parseInt(v_1052.editForm.getFieldValue("RegisterPack")) : -1,
                                  ConnectAddress: v_1052.editForm.getFieldValue("ConnectAddress")
                                }
                              }) : 500 == v_1056.editData.deviceType ? v_1056.editData.extra = JSON.stringify({
                                BACnet: {
                                  IPAddress: v_1052.editForm.getFieldValue("BACnetIPAddress") ? v_1052.editForm.getFieldValue("BACnetIPAddress") : "127.0.0.1",
                                  Port: v_1052.editForm.getFieldValue("BACnetPort") ? parseInt(v_1052.editForm.getFieldValue("BACnetPort")) : 48089
                                }
                              }) : 540 == v_1056.editData.deviceType && (v_1056.editData.extra = v_1052.buildGB28181Extra(function (arg_1067) {
                                return v_1052.editForm.getFieldValue(arg_1067);
                              }));
                            }
                          }
                        }
                      }
                    }
                  }
                } else v_1056 = {
                  uuid: v_1052.editUuid,
                  editData: {
                    type: 0,
                    name: v_1052.editForm.getFieldValue("name"),
                    description: v_1052.editForm.getFieldValue("description"),
                    configUid: v_1052.editForm.getFieldValue("configurationModel") || null,
                    PageUUID: v_1052.editForm.getFieldValue("configurationPageUUID") || null
                  }
                };
                v_1052.$message.loading({
                  content: "Waiting...",
                  loadingKey: v_611,
                  duration: 0
                }), Object(v_606.i)(v_1056).then(function (arg_1069) {
                  v_1057.$message.destroy(), 0 == arg_1069.data.code ? (v_1057.$refs.deviceTree.getMonitorTree(), v_1057.getMonitorTree(), v_1057.visible = !1, v_1057.$message.success(v_1057.$t("monitor.EditSuccess"))) : v_1057.$message.error(v_1057.$t("monitor.EditFailed")), setTimeout(function () {
                    v_1057.$message.destroy();
                  }, 1000);
                });
              }
            });
          },
          onSelect: function (arg_1071) {
            var v_1072 = arg_1071.info;
            this.selectNode = v_1072, 1 == this.selectNode.value.type ? (this.isDevice = !0, this.goToEdit(this.selectNode.value)) : (this.editIsDevice = !1, this.isDevice = !1, this.selectKey = arg_1071.key, this.tableDataSource = arg_1071.tableList);
          },
          getModelList: function () {
            var v_1075 = this;
            this.modelList = [];
            var v_1076 = Number(this.DeviceType),
              v_1077 = {
                type: v_1076
              };
            (25 === v_1076 ? Object(v_602.i)({}) : 520 === v_1076 ? Object(v_603.h)({}) : 530 === v_1076 ? Object(v_604.h)({}) : 531 === v_1076 ? Object(v_605.h)({}) : Object(v_601.j)(v_1077)).then(function (arg_1081) {
              var v_1082 = {};
              if (null != arg_1081.data.list) {
                for (var v_1083 = 0; v_1083 < arg_1081.data.list.length; v_1083++) v_1082.uuid = arg_1081.data.list[v_1083].uuid, v_1082.modelName = arg_1081.data.list[v_1083].name, v_1082.modbusConnectType = arg_1081.data.list[v_1083].modbusConnectType, v_1082.DLT645ConnectType = arg_1081.data.list[v_1083].DLT645ConnectType, v_1082.CJT188ConnectType = arg_1081.data.list[v_1083].CJT188ConnectType, v_1075.modelList.push(v_1082), v_1082 = {};
              }
            }).catch(function () {
              v_1075.modelList = [];
            });
          },
          goToEdit: function (arg_1087) {
            if (this.editForm.resetFields(), this.editFinsTransport = "udp", this.editFinsPLCSeries = "Other", this.editComliTransport = "serial", this.editUuid = arg_1087.uuid, this.editType = arg_1087.type, this.editIsDevice = !0, this.selectNodeKey = arg_1087.uuid, this.selectNodeSid = arg_1087.pid, "" != arg_1087.configUid && this.GetDisplayPage(arg_1087.configUid), 1 == arg_1087.type) {
              this.isDevice = !0;
              var v_1088 = this;
              this.DeviceType = arg_1087.deviceType;
              var v_1089 = {};
              try {
                v_1089 = JSON.parse(arg_1087.extra);
              } catch (v_1095) {
                v_1089 = {};
              }
              v_1089 && "object" === Object(v_600.a)(v_1089) && !Array.isArray(v_1089) || (v_1089 = {}), v_1088.longitude = arg_1087.longitude, v_1088.latitude = arg_1087.latitude, this.getModelList(), this.$message.loading(this.$t("monitor.loading"), 0.5), setTimeout(function () {
                if (v_1088.editForm.setFieldsValue({
                  name: arg_1087.name,
                  DeviceType: arg_1087.deviceType,
                  model: arg_1087.muid,
                  configurationModel: arg_1087.configUid,
                  configurationPageUUID: arg_1087.PageUUID,
                  description: arg_1087.description,
                  timeout: arg_1087.timeout.toString(),
                  interval: arg_1087.interval.toString(),
                  failedTimes: arg_1087.failedTimes.toString(),
                  offlineClear: arg_1087.offlineClear.toString(),
                  offlineDefaultValue: arg_1087.offlineDefaultValue
                }), 1 == arg_1087.deviceType) v_1088.editForm.setFieldsValue({
                  agentIpaddress: v_1089.snmp.ipaddress
                });else {
                  if (2 == arg_1087.deviceType) v_1088.editForm.setFieldsValue({
                    DeviceAddress: v_1089.modbus.address,
                    packTime: v_1089.modbus.packTime ? v_1089.modbus.packTime : 100
                  }), void 0 !== v_1089.modbus.RegisterPack && -1 != v_1089.modbus.RegisterPack ? (v_1088.modbusConnectType = "TCPServer", v_1088.$nextTick(function () {
                    v_1088.RegisterPackByte = v_1088.Value2Bytes(v_1089.modbus.RegisterPack), v_1088.editForm.setFieldsValue({
                      RegisterPack: v_1089.modbus.RegisterPack
                    });
                  })) : null != v_1089.modbus.IPAddress && null != v_1089.modbus.Port ? (v_1088.modbusConnectType = "TCPClient", v_1088.$nextTick(function () {
                    v_1088.editForm.setFieldsValue({
                      IPAddress: v_1089.modbus.IPAddress,
                      Port: v_1089.modbus.Port
                    });
                  })) : v_1088.modbusConnectType = "";else {
                    if (3 == arg_1087.deviceType) v_1088.editForm.setFieldsValue({
                      OPCUAEndPoint: v_1089.OpcuaExtraData.endpoint
                    });else {
                      if (5 == arg_1087.deviceType) v_1088.editForm.setFieldsValue({
                        DeviceFlag: arg_1087.uuid
                      });else {
                        if (15 == arg_1087.deviceType) v_1088.editForm.setFieldsValue({
                          IPAddress: v_1089.SimS7.IpAddress,
                          Slot: v_1089.SimS7.Slot,
                          Rack: v_1089.SimS7.Rack,
                          packTime: v_1089.SimS7.packTime ? v_1089.SimS7.packTime : 100
                        });else {
                          if (25 == arg_1087.deviceType) {
                            var v_1097 = v_1089.fins && "object" === Object(v_600.a)(v_1089.fins) && !Array.isArray(v_1089.fins) ? v_1089.fins : {};
                            v_1088.editFinsTransport = "tcp" === String(v_1097.transport || "").trim().toLowerCase() ? "tcp" : "udp", v_1088.editFinsPLCSeries = "CP1" === String(v_1097.plcSeries || "").trim().toUpperCase() ? "CP1" : "Other";
                            var v_1098 = "CP1" === v_1088.editFinsPLCSeries ? 499 : 999,
                              v_1099 = "CP1" === v_1088.editFinsPLCSeries ? 496 : 996,
                              v_1100 = {
                                FinsTransport: v_1088.editFinsTransport,
                                FinsIP: String(v_1097.ip || "").trim(),
                                FinsPort: v_1088.finsIntegerOrDefault(v_1097.port, 9600, 1, 65535),
                                FinsTimeout: v_1088.finsIntegerOrDefault(v_1097.timeoutMs, 1000, 100, 60000),
                                FinsRetry: v_1088.finsIntegerOrDefault(v_1097.retry, 2, 0, 10),
                                FinsPLCSeries: v_1088.editFinsPLCSeries,
                                FinsMaxReadWords: v_1088.finsIntegerOrDefault(v_1097.maxReadWords, v_1098, 1, v_1098),
                                FinsMaxWriteWords: v_1088.finsIntegerOrDefault(v_1097.maxWriteWords, v_1099, 1, v_1099)
                              };
                            v_1088.$nextTick(function () {
                              return v_1088.editForm.setFieldsValue(v_1100);
                            });
                          } else {
                            if (520 == arg_1087.deviceType) {
                              var v_1101 = v_1089.ethernetip && "object" === Object(v_600.a)(v_1089.ethernetip) ? v_1089.ethernetip : {};
                              v_1088.$nextTick(function () {
                                return v_1088.editForm.setFieldsValue({
                                  EthernetIPIP: String(v_1101.ip || "").trim(),
                                  EthernetIPPort: v_1088.finsIntegerOrDefault(v_1101.port, 44818, 1, 65535),
                                  EthernetIPSlot: v_1088.finsIntegerOrDefault(v_1101.slot, 0, 0, 255),
                                  EthernetIPTimeout: v_1088.finsIntegerOrDefault(v_1101.timeoutMs, 1000, 100, 60000)
                                });
                              });
                            } else {
                              if (530 == arg_1087.deviceType) {
                                var v_1102 = v_1089.comli && "object" === Object(v_600.a)(v_1089.comli) ? v_1089.comli : {};
                                v_1088.editComliTransport = "tcp" === String(v_1102.transport || "").toLowerCase() ? "tcp" : "serial", v_1088.$nextTick(function () {
                                  return v_1088.editForm.setFieldsValue({
                                    COMLITransport: v_1088.editComliTransport,
                                    COMLIStation: v_1088.finsIntegerOrDefault(v_1102.station, 1, 1, 247),
                                    COMLIIP: String(v_1102.ip || "").trim(),
                                    COMLIPort: v_1088.finsIntegerOrDefault(v_1102.port, 5000, 1, 65535),
                                    COMLISerialPort: String(v_1102.serialPort || "").trim(),
                                    COMLIBaudRate: v_1088.finsIntegerOrDefault(v_1102.baudRate, 9600, 300, 4000000),
                                    COMLIDataBits: 8,
                                    COMLIParity: ["none", "odd", "even"].includes(v_1102.parity) ? v_1102.parity : "odd",
                                    COMLIStopBits: ["1", "1.5", "2"].includes(String(v_1102.stopBits)) ? String(v_1102.stopBits) : "1",
                                    COMLITimeout: v_1088.finsIntegerOrDefault(v_1102.timeoutMs, 1000, 100, 60000),
                                    COMLIRetry: v_1088.finsIntegerOrDefault(v_1102.retry, 2, 0, 10),
                                    COMLICommandInterval: v_1088.finsIntegerOrDefault(v_1102.commandIntervalMs, 0, 0, 60000),
                                    COMLIProbeArea: v_1088.finsIntegerOrDefault(v_1102.probeArea, 0, 0, 1),
                                    COMLIProbeAddress: v_1088.finsIntegerOrDefault(v_1102.probeAddress, 0, 0, "1" === String(v_1102.probeArea) ? 3071 : 16383)
                                  });
                                });
                              } else {
                                if (20 == arg_1087.deviceType) v_1088.editForm.setFieldsValue({
                                  ClientID: v_1089.Mqtt.ClientID
                                });else {
                                  if (30 == arg_1087.deviceType) v_1088.editForm.setFieldsValue({
                                    ConnectAddress: v_1089.DLT645.ConnectAddress,
                                    OperatorCode: v_1089.DLT645.OperatorCode,
                                    Password: v_1089.DLT645.Password,
                                    BeforeCode: v_1089.DLT645.BeforeCode,
                                    packTime: v_1089.DLT645.packTime ? v_1089.DLT645.packTime : 100
                                  }), void 0 !== v_1089.DLT645.RegisterPack && -1 != v_1089.DLT645.RegisterPack ? (v_1088.DLT645ConnectType = "TCPServer", v_1088.$nextTick(function () {
                                    v_1088.RegisterPackByte = v_1088.Value2Bytes(v_1089.DLT645.RegisterPack), v_1088.editForm.setFieldsValue({
                                      RegisterPack: v_1089.DLT645.RegisterPack
                                    });
                                  })) : null != v_1089.DLT645.IPAddress && null != v_1089.DLT645.Port ? (v_1088.DLT645ConnectType = "TCPClient", v_1088.$nextTick(function () {
                                    v_1088.editForm.setFieldsValue({
                                      IPAddress: v_1089.DLT645.IPAddress,
                                      Port: v_1089.DLT645.Port
                                    });
                                  })) : v_1088.DLT645ConnectType = "";else {
                                    if (40 == arg_1087.deviceType) v_1088.editForm.setFieldsValue({
                                      IPAddress: v_1089.IEC104.IPAddress,
                                      Port: v_1089.IEC104.Port,
                                      DeviceAddress: v_1089.IEC104.DeviceAddress
                                    });else {
                                      if (350 == arg_1087.deviceType) v_1088.editForm.setFieldsValue({
                                        IEC61850EndPoint: v_1089.IEC61850.IPAddress,
                                        IEC61850Port: v_1089.IEC61850.Port
                                      });else {
                                        if (470 == arg_1087.deviceType) v_1088.editForm.setFieldsValue({
                                          HJ212DeviceSN: v_1089.HJ212.DeviceSN,
                                          HJ212PW: v_1089.HJ212.PW
                                        });else {
                                          if (531 == arg_1087.deviceType) v_1088.editForm.setFieldsValue({
                                            SL651StationCode: v_1089.SL651 ? v_1089.SL651.StationCode : "",
                                            SL651Password: v_1089.SL651 ? v_1089.SL651.Password : "",
                                            SL651CenterAddr: v_1089.SL651 && v_1089.SL651.CenterAddr ? v_1089.SL651.CenterAddr : 1
                                          });else {
                                            if (490 == arg_1087.deviceType) v_1088.editForm.setFieldsValue({
                                              ConnectAddress: v_1089.CJT188.ConnectAddress
                                            }), void 0 !== v_1089.CJT188.RegisterPack && -1 != v_1089.CJT188.RegisterPack ? (v_1088.CJT188ConnectType = "TCPServer", v_1088.$nextTick(function () {
                                              v_1088.RegisterPackByte = v_1088.Value2Bytes(v_1089.CJT188.RegisterPack), v_1088.editForm.setFieldsValue({
                                                RegisterPack: v_1089.CJT188.RegisterPack
                                              });
                                            })) : null != v_1089.CJT188.IPAddress && null != v_1089.CJT188.Port ? (v_1088.CJT188ConnectType = "TCPClient", v_1088.$nextTick(function () {
                                              v_1088.editForm.setFieldsValue({
                                                IPAddress: v_1089.CJT188.IPAddress,
                                                Port: v_1089.CJT188.Port
                                              });
                                            })) : v_1088.CJT188ConnectType = "";else {
                                              if (500 == arg_1087.deviceType) v_1088.editForm.setFieldsValue({
                                                BACnetIPAddress: v_1089.BACnet.IPAddress,
                                                BACnetPort: v_1089.BACnet.Port
                                              });else {
                                                if (540 == arg_1087.deviceType) {
                                                  var v_1103 = v_1089.gb28181 || {};
                                                  v_1088.editForm.setFieldsValue({
                                                    GBDeviceId: v_1103.deviceId || "",
                                                    GBChannelId: v_1103.channelId || ""
                                                  });
                                                }
                                              }
                                            }
                                          }
                                        }
                                      }
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }, 500);
            } else {
              this.isDevice = !1;
              var v_1090 = this;
              this.$message.loading(this.$t("monitor.loading"), 0.5), setTimeout(function () {
                v_1090.editForm.setFieldsValue({
                  name: arg_1087.name,
                  configurationModel: arg_1087.configUid,
                  configurationPageUUID: arg_1087.PageUUID,
                  description: arg_1087.description
                });
              }, 500);
            }
          },
          goToCopy: function (arg_1111) {
            this.CopyUuid = arg_1111.uuid, this.CopyType = arg_1111.type, this.CopyDeviceType = arg_1111.deviceType, this.CopyVisible = !0;
          },
          changeDeviceType: function (arg_1113) {
            var v_1114 = this;
            this.DeviceType = arg_1113, 25 == arg_1113 && (this.finsTransport = "udp", this.finsPLCSeries = "Other", this.$nextTick(function () {
              return v_1114.form.setFieldsValue({
                FinsTransport: "udp",
                FinsIP: "",
                FinsPort: 9600,
                FinsTimeout: 1000,
                FinsRetry: 2,
                FinsPLCSeries: "Other",
                FinsMaxReadWords: 999,
                FinsMaxWriteWords: 996,
                EthernetIPIP: "",
                EthernetIPPort: 44818,
                EthernetIPSlot: 0,
                EthernetIPTimeout: 1000
              });
            })), 520 == arg_1113 && this.$nextTick(function () {
              return v_1114.form.setFieldsValue({
                EthernetIPIP: "",
                EthernetIPPort: 44818,
                EthernetIPSlot: 0,
                EthernetIPTimeout: 1000
              });
            }), 530 == arg_1113 && (this.comliTransport = "serial", this.$nextTick(function () {
              return v_1114.form.setFieldsValue({
                COMLITransport: "serial",
                COMLIStation: 1,
                COMLIIP: "",
                COMLIPort: 5000,
                COMLISerialPort: "",
                COMLIBaudRate: 9600,
                COMLIDataBits: 8,
                COMLIParity: "odd",
                COMLIStopBits: "1",
                COMLITimeout: 1000,
                COMLIRetry: 2,
                COMLICommandInterval: 0,
                COMLIProbeArea: 0,
                COMLIProbeAddress: 0
              });
            })), this.getModelList();
          },
          changeModelType: function (arg_1117) {
            for (var v_1118 = 0; v_1118 < this.modelList.length; v_1118++) if (this.modelList[v_1118].uuid == arg_1117) return this.modbusConnectType = this.modelList[v_1118].modbusConnectType, this.DLT645ConnectType = this.modelList[v_1118].DLT645ConnectType, void (this.CJT188ConnectType = this.modelList[v_1118].CJT188ConnectType);
            this.CJT188ConnectType = "", this.DLT645ConnectType = "", this.modbusConnectType = "";
          },
          deleteRecord: function (arg_1121, arg_1122) {
            if (1 != arg_1122 && this.$refs.deviceTree.checkZoneHavedDevice(arg_1121)) return void this.$message.error(this.$t("monitor.ZoneHavedDevice"));
            var v_1123 = {
                uuid: arg_1121
              },
              v_1124 = this;
            this.$message.loading({
              content: "Waiting...",
              loadingKey: v_611,
              duration: 0
            }), Object(v_606.h)(v_1123).then(function (arg_1129) {
              v_1124.$message.destroy(), 0 == arg_1129.data.code ? (v_1124.$message.success(v_1124.$t("dataModel.deleteSuccess")), v_1124.tableDataSource = v_1124.tableDataSource.filter(function (arg_1131) {
                return arg_1131.key !== arg_1121;
              }), v_1124.selectedRows = v_1124.selectedRows.filter(function (arg_1133) {
                return arg_1133.key !== arg_1121;
              }), v_1124.$refs.deviceTree.getMonitorTree(), v_1124.editUuid === arg_1121 && v_1124.backZoneList()) : v_1124.$message.error(v_1124.$t("dataModel.deleteFailed"));
            }).catch(function () {
              v_1124.$message.destroy(), v_1124.$message.error(v_1124.$t("dataModel.deleteFailed"));
            });
          },
          backZoneList: function () {
            this.editIsDevice = !1, this.editUuid = "";
          },
          updateTable: function (arg_1135) {
            this.tableDataSource = arg_1135;
          },
          SetDeviceEnable: function (arg_1137, arg_1138, arg_1139, arg_1140) {
            var v_1141 = this,
              v_1142 = {
                uuid: arg_1138,
                editData: {
                  IsEnable: arg_1137 ? 1 : 0,
                  name: arg_1140,
                  deviceType: arg_1139
                }
              };
            this.$message.loading({
              content: "Waiting...",
              loadingKey: v_611,
              duration: 0
            }), Object(v_606.d)(v_1142).then(function (arg_1149) {
              v_1141.$message.destroy(), 0 == arg_1149.data.code ? (v_1141.$refs.deviceTree.getMonitorTree(), v_1141.visible = !1, v_1141.$message.success(v_1141.$t("monitor.EditSuccess"))) : v_1141.$message.error(v_1141.$t("monitor.EditFailed")), setTimeout(function () {
                v_1141.$message.destroy();
              }, 1000);
            });
          }
        }
      },
      v_613 = (arg_599("c56c3"), arg_599("2877")),
      v_614 = Object(v_613.a)(v_612, function () {
        var v_1151 = this,
          v_1152 = v_1151._self._c;
        return v_1152("div", [v_1152("a-layout", {
          staticStyle: {
            height: "100%"
          },
          attrs: {
            id: "components-layout-demo-side"
          }
        }, [v_1152("a-drawer", {
          attrs: {
            title: v_1151.isDevice ? v_1151.$t("monitor.AddDevice") : v_1151.$t("monitor.AddZone"),
            width: 720,
            visible: v_1151.visible,
            "body-style": {
              paddingBottom: "80px"
            },
            "after-visible-change": v_1151.afterVisibleChange
          },
          on: {
            close: v_1151.onClose
          }
        }, [v_1151.isDevice ? v_1152("a-form", {
          attrs: {
            form: v_1151.form,
            layout: "vertical"
          }
        }, [v_1152("a-row", {
          attrs: {
            gutter: 16
          }
        }, [v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("device.deviceName")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["name", {
              rules: [{
                required: !0,
                validator: v_1151.isValidateTxtNonSpec,
                message: v_1151.$t("device.deviceNameVal")
              }]
            }],
            expression: "[\r\n                  'name',\r\n                  {\r\n                    rules: [{ required: true,  validator: isValidateTxtNonSpec,message: $t('device.deviceNameVal') }],\r\n                  },\r\n                ]"
          }]
        })], 1)], 1), v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("monitor.DeviceType")
          }
        }, [v_1152("a-select", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["DeviceType", {
              rules: [{
                required: !0,
                message: v_1151.$t("monitor.DeviceType")
              }]
            }],
            expression: "[\r\n                  'DeviceType',\r\n                  {\r\n                    rules: [{ required: true, message: $t('monitor.DeviceType') }],\r\n                  },\r\n                ]"
          }],
          attrs: {
            disabled: v_1151.edit
          },
          on: {
            change: v_1151.changeDeviceType
          }
        }, [v_1151._l(v_1151.supportDeviceList, function (arg_1155, arg_1156) {
          return [540 !== arg_1155.type ? v_1152("a-select-option", {
            key: arg_1156,
            attrs: {
              value: arg_1155.type
            }
          }, [v_1151._v(" " + v_1151._s(v_1151.$t(arg_1155.name)) + " ")]) : v_1151._e()];
        })], 2)], 1)], 1)], 1), v_1152("a-row", {
          attrs: {
            gutter: 16
          }
        }, [v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("device.deviceModelName")
          }
        }, [v_1152("a-select", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["model", {
              rules: [{
                required: 540 != v_1151.DeviceType,
                message: v_1151.$t("device.deviceModelName")
              }]
            }],
            expression: "[\r\n                  'model',\r\n                  {\r\n                    rules: [{ required: DeviceType!=540, message: $t('device.deviceModelName') }],\r\n                  },\r\n                ]"
          }],
          attrs: {
            disabled: v_1151.edit || 540 == v_1151.DeviceType
          },
          on: {
            select: v_1151.changeModelType
          }
        }, v_1151._l(v_1151.modelList, function (arg_1159, arg_1160) {
          return v_1152("a-select-option", {
            key: arg_1160,
            attrs: {
              value: arg_1159.uuid
            }
          }, [v_1151._v(" " + v_1151._s(arg_1159.modelName) + " ")]);
        }), 1)], 1)], 1), v_1152("a-col", {
          staticStyle: {
            display: "none"
          },
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("device.deviceConfigurationModelName")
          }
        }, [v_1152("a-select", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["configurationModel", {
              rules: [{
                required: !1,
                message: v_1151.$t("device.deviceConfigurationModelName")
              }]
            }],
            expression: "[\r\n                  'configurationModel',\r\n                  {\r\n                    rules: [{ required: false, message: $t('device.deviceConfigurationModelName') }],\r\n                  },\r\n                ]"
          }],
          attrs: {
            disabled: v_1151.edit
          },
          on: {
            select: v_1151.GetDisplayPage
          }
        }, v_1151._l(v_1151.configurationModel, function (arg_1163, arg_1164) {
          return v_1152("a-select-option", {
            key: arg_1164,
            attrs: {
              value: arg_1163.uuid
            }
          }, [v_1151._v(" " + v_1151._s(arg_1163.name) + " ")]);
        }), 1)], 1)], 1), v_1152("a-col", {
          staticStyle: {
            display: "none"
          },
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("device.deviceConfigurationPageName")
          }
        }, [v_1152("a-select", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["configurationPageUUID", {
              rules: [{
                required: !1,
                message: v_1151.$t("device.deviceConfigurationPageName")
              }]
            }],
            expression: "[\r\n                  'configurationPageUUID',\r\n                  {\r\n                    rules: [{ required: false, message: $t('device.deviceConfigurationPageName') }],\r\n                  },\r\n                ]"
          }],
          attrs: {
            disabled: v_1151.edit
          }
        }, v_1151._l(v_1151.displayPageList, function (arg_1167, arg_1168) {
          return v_1152("a-select-option", {
            key: arg_1168,
            attrs: {
              value: arg_1167.value
            }
          }, [v_1151._v(" " + v_1151._s(arg_1167.label) + " ")]);
        }), 1)], 1)], 1), 1 == v_1151.DeviceType ? v_1152("div", [v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("device.deviceAgent")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["agentIpaddress", {
              rules: [{
                required: !0,
                message: v_1151.$t("device.deviceAgentEnd")
              }]
            }],
            expression: "[\r\n                  'agentIpaddress',\r\n                  {\r\n                    rules: [{ required: true, message: $t('device.deviceAgentEnd') }],\r\n                  },\r\n                ]"
          }],
          staticStyle: {
            width: "100%"
          }
        })], 1)], 1)], 1) : v_1151._e(), 2 == v_1151.DeviceType ? v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, ["TCPServer" == v_1151.modbusConnectType ? v_1152("a-form-item", [v_1152("span", {
          attrs: {
            slot: "label"
          },
          slot: "label"
        }, [v_1151._v(" " + v_1151._s(v_1151.$t("device.RegisterPack")) + "\xA0 " + v_1151._s(v_1151.$t("device.RegisterPackByte")) + "\xA0 "), v_1152("span", {
          staticStyle: {
            cursor: "pointer"
          },
          on: {
            click: function (arg_1171) {
              return v_1151.copyFn(v_1151.RegisterPackByte);
            }
          }
        }, [v_1151._v(v_1151._s(v_1151.RegisterPackByte))])]), v_1152("a-input-number", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["RegisterPack", {
              rules: [{
                required: !0,
                message: v_1151.$t("device.RegisterPack")
              }]
            }],
            expression: "[\r\n                  'RegisterPack',\r\n                  {\r\n                    rules: [{ required: true, message: $t('device.RegisterPack') }],\r\n                  },\r\n                ]"
          }],
          staticStyle: {
            width: "100%"
          },
          on: {
            change: function (arg_1173) {
              return v_1151.RegisterPack(arg_1173, 0);
            }
          }
        })], 1) : v_1151._e()], 1) : v_1151._e(), "TCPClient" == v_1151.modbusConnectType ? v_1152("div", [2 == v_1151.DeviceType ? v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("dataModel.modbusModel.IpAddress")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["IPAddress", {
              rules: [{
                required: !0,
                message: v_1151.$t("dataModel.modbusModel.IpAddress"),
                whitespace: !0
              }]
            }],
            expression: "['IPAddress', {rules: [{ required: true, message: $t('dataModel.modbusModel.IpAddress'), whitespace: true}]}]"
          }],
          attrs: {
            autocomplete: "autocomplete"
          }
        })], 1)], 1) : v_1151._e(), 2 == v_1151.DeviceType ? v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("dataModel.modbusModel.Port")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["Port", {
              rules: [{
                required: !0,
                message: v_1151.$t("dataModel.modbusModel.Port"),
                whitespace: !0
              }]
            }],
            expression: "['Port', {rules: [{ required: true, message: $t('dataModel.modbusModel.Port'), whitespace: true}]}]"
          }],
          attrs: {
            autocomplete: "autocomplete"
          }
        })], 1)], 1) : v_1151._e()], 1) : v_1151._e(), 2 == v_1151.DeviceType ? v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("device.DeviceAddress")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["DeviceAddress", {
              rules: [{
                required: !0,
                message: v_1151.$t("device.DeviceAddress")
              }]
            }],
            expression: "[\r\n                  'DeviceAddress',\r\n                  {\r\n                    rules: [{ required: true, message: $t('device.DeviceAddress') }],\r\n                  },\r\n                ]"
          }],
          staticStyle: {
            width: "100%"
          }
        })], 1)], 1) : v_1151._e(), 2 == v_1151.DeviceType ? v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("device.packTime")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["packTime", {
              rules: [{
                required: !0,
                message: v_1151.$t("device.packTime")
              }]
            }],
            expression: "[\r\n                  'packTime',\r\n                  {\r\n                    rules: [{ required: true, message: $t('device.packTime') }],\r\n                  },\r\n                ]"
          }],
          staticStyle: {
            width: "100%"
          }
        })], 1)], 1) : v_1151._e(), 3 == v_1151.DeviceType ? v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("device.OPCUAEndPoint")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["OPCUAEndPoint", {
              rules: [{
                required: !0,
                message: v_1151.$t("device.OPCUAEndPoint"),
                whitespace: !0
              }]
            }],
            expression: "['OPCUAEndPoint', {rules: [{ required: true, message: $t('device.OPCUAEndPoint'), whitespace: true}]}]"
          }]
        })], 1)], 1) : v_1151._e(), 15 == v_1151.DeviceType ? v_1152("div", [v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("dataModel.SimS7Model.IPAddress")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["IPAddress", {
              rules: [{
                required: !0,
                message: v_1151.$t("dataModel.SimS7Model.Slot"),
                whitespace: !0
              }]
            }],
            expression: "['IPAddress', {rules: [{ required: true, message: $t('dataModel.SimS7Model.Slot'), whitespace: true}]}]"
          }]
        })], 1)], 1), v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("dataModel.SimS7Model.Slot")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["Slot", {
              rules: [{
                required: !0,
                message: v_1151.$t("dataModel.SimS7Model.Slot"),
                whitespace: !0
              }]
            }],
            expression: "['Slot', {rules: [{ required: true, message: $t('dataModel.SimS7Model.Slot'), whitespace: true}]}]"
          }],
          attrs: {
            type: "number",
            min: "0"
          }
        })], 1)], 1), v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("dataModel.SimS7Model.Rack")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["Rack", {
              rules: [{
                required: !0,
                message: v_1151.$t("dataModel.SimS7Model.Rack"),
                whitespace: !0
              }]
            }],
            expression: "['Rack', {rules: [{ required: true, message: $t('dataModel.SimS7Model.Rack'), whitespace: true}]}]"
          }],
          attrs: {
            type: "number",
            min: "0"
          }
        })], 1)], 1), v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("device.packTime")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["packTime", {
              rules: [{
                required: !0,
                message: v_1151.$t("device.packTime")
              }]
            }],
            expression: "[\r\n                  'packTime',\r\n                  {\r\n                    rules: [{ required: true, message: $t('device.packTime') }],\r\n                  },\r\n                ]"
          }],
          staticStyle: {
            width: "100%"
          }
        })], 1)], 1)], 1) : v_1151._e(), 25 == v_1151.DeviceType ? v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("fins.transport")
          }
        }, [v_1152("a-select", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["FinsTransport", {
              initialValue: "udp"
            }],
            expression: "['FinsTransport', {initialValue:'udp'}]"
          }],
          on: {
            change: function (arg_1175) {
              return v_1151.changeFinsTransport(arg_1175, !1);
            }
          }
        }, [v_1152("a-select-option", {
          attrs: {
            value: "udp"
          }
        }, [v_1151._v("UDP")]), v_1152("a-select-option", {
          attrs: {
            value: "tcp"
          }
        }, [v_1151._v("TCP")])], 1)], 1)], 1) : v_1151._e(), 25 == v_1151.DeviceType ? v_1152("a-col", {
          attrs: {
            span: 24
          }
        }, [v_1152("a-row", {
          attrs: {
            gutter: 16
          }
        }, [v_1152("a-col", {
          attrs: {
            span: 8
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("fins.ip")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["FinsIP", {
              rules: [{
                required: !0,
                whitespace: !0,
                message: v_1151.$t("fins.required")
              }, {
                validator: v_1151.validateFinsAddress
              }]
            }],
            expression: "['FinsIP', {rules: [{ required: true, whitespace: true, message: $t('fins.required') }, { validator: validateFinsAddress }]}]"
          }]
        })], 1)], 1), v_1152("a-col", {
          attrs: {
            span: 8
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("fins.port")
          }
        }, [v_1152("a-input-number", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["FinsPort", {
              initialValue: 9600,
              rules: [{
                required: !0,
                message: v_1151.$t("fins.required")
              }]
            }],
            expression: "['FinsPort', {initialValue:9600, rules: [{ required: true, message: $t('fins.required') }]}]"
          }],
          staticStyle: {
            width: "100%"
          },
          attrs: {
            min: 1,
            max: 65535
          }
        })], 1)], 1), v_1152("a-col", {
          attrs: {
            span: 8
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("fins.timeout")
          }
        }, [v_1152("a-input-number", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["FinsTimeout", {
              initialValue: 1000,
              rules: [{
                required: !0
              }]
            }],
            expression: "['FinsTimeout', {initialValue:1000, rules: [{ required: true }]}]"
          }],
          staticStyle: {
            width: "100%"
          },
          attrs: {
            min: 100,
            max: 60000
          }
        })], 1)], 1), v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("fins.retry")
          }
        }, [v_1152("a-input-number", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["FinsRetry", {
              initialValue: 2,
              rules: [{
                required: !0
              }]
            }],
            expression: "['FinsRetry', {initialValue:2, rules: [{ required: true }]}]"
          }],
          staticStyle: {
            width: "100%"
          },
          attrs: {
            min: 0,
            max: 10
          }
        })], 1)], 1), v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("fins.plcSeries")
          }
        }, [v_1152("a-select", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["FinsPLCSeries", {
              initialValue: "Other"
            }],
            expression: "['FinsPLCSeries', {initialValue:'Other'}]"
          }],
          on: {
            change: function (arg_1177) {
              return v_1151.changeFinsPLCSeries(arg_1177, !1);
            }
          }
        }, [v_1152("a-select-option", {
          attrs: {
            value: "Other"
          }
        }, [v_1151._v(v_1151._s(v_1151.$t("fins.genericSeries")))]), v_1152("a-select-option", {
          attrs: {
            value: "CP1"
          }
        }, [v_1151._v("CP1")])], 1)], 1)], 1), v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("fins.maxReadWords")
          }
        }, [v_1152("a-input-number", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["FinsMaxReadWords", {
              initialValue: 999,
              rules: [{
                required: !0
              }]
            }],
            expression: "['FinsMaxReadWords', {initialValue:999, rules: [{ required: true }]}]"
          }],
          staticStyle: {
            width: "100%"
          },
          attrs: {
            min: 1,
            max: "CP1" === v_1151.finsPLCSeries ? 499 : 999
          }
        })], 1)], 1), v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("fins.maxWriteWords")
          }
        }, [v_1152("a-input-number", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["FinsMaxWriteWords", {
              initialValue: 996,
              rules: [{
                required: !0
              }]
            }],
            expression: "['FinsMaxWriteWords', {initialValue:996, rules: [{ required: true }]}]"
          }],
          staticStyle: {
            width: "100%"
          },
          attrs: {
            min: 1,
            max: "CP1" === v_1151.finsPLCSeries ? 496 : 996
          }
        })], 1)], 1)], 1)], 1) : v_1151._e(), 520 == v_1151.DeviceType ? v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("ethernetip.ip")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["EthernetIPIP", {
              rules: [{
                required: !0,
                whitespace: !0,
                message: v_1151.$t("ethernetip.required")
              }, {
                validator: v_1151.validateEthernetIPAddress
              }]
            }],
            expression: "['EthernetIPIP', {rules: [{ required: true, whitespace: true, message: $t('ethernetip.required') }, { validator: validateEthernetIPAddress }]}]"
          }]
        })], 1)], 1) : v_1151._e(), 520 == v_1151.DeviceType ? v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("ethernetip.port")
          }
        }, [v_1152("a-input-number", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["EthernetIPPort", {
              initialValue: 44818,
              rules: [{
                required: !0
              }]
            }],
            expression: "['EthernetIPPort', {initialValue:44818, rules: [{ required: true }]}]"
          }],
          staticStyle: {
            width: "100%"
          },
          attrs: {
            min: 1,
            max: 65535
          }
        })], 1)], 1) : v_1151._e(), 520 == v_1151.DeviceType ? v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("ethernetip.slot")
          }
        }, [v_1152("a-input-number", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["EthernetIPSlot", {
              initialValue: 0,
              rules: [{
                required: !0
              }]
            }],
            expression: "['EthernetIPSlot', {initialValue:0, rules: [{ required: true }]}]"
          }],
          staticStyle: {
            width: "100%"
          },
          attrs: {
            min: 0,
            max: 255
          }
        })], 1)], 1) : v_1151._e(), 520 == v_1151.DeviceType ? v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("ethernetip.timeout")
          }
        }, [v_1152("a-input-number", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["EthernetIPTimeout", {
              initialValue: 1000,
              rules: [{
                required: !0
              }]
            }],
            expression: "['EthernetIPTimeout', {initialValue:1000, rules: [{ required: true }]}]"
          }],
          staticStyle: {
            width: "100%"
          },
          attrs: {
            min: 100,
            max: 60000
          }
        })], 1)], 1) : v_1151._e(), 530 == v_1151.DeviceType ? v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("comli.transport")
          }
        }, [v_1152("a-select", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["COMLITransport", {
              initialValue: "serial"
            }],
            expression: "['COMLITransport', {initialValue:'serial'}]"
          }],
          on: {
            change: function (arg_1179) {
              v_1151.comliTransport = arg_1179;
            }
          }
        }, [v_1152("a-select-option", {
          attrs: {
            value: "serial"
          }
        }, [v_1151._v(v_1151._s(v_1151.$t("comli.serial")))]), v_1152("a-select-option", {
          attrs: {
            value: "tcp"
          }
        }, [v_1151._v("TCP")])], 1)], 1)], 1) : v_1151._e(), 530 == v_1151.DeviceType ? v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("comli.station")
          }
        }, [v_1152("a-input-number", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["COMLIStation", {
              initialValue: 1,
              rules: [{
                required: !0
              }]
            }],
            expression: "['COMLIStation', {initialValue:1, rules:[{required:true}]}]"
          }],
          staticStyle: {
            width: "100%"
          },
          attrs: {
            min: 1,
            max: 247
          }
        })], 1)], 1) : v_1151._e(), 530 == v_1151.DeviceType ? v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("comli.probeArea")
          }
        }, [v_1152("a-select", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["COMLIProbeArea", {
              initialValue: 0,
              rules: [{
                required: !0
              }]
            }],
            expression: "['COMLIProbeArea', {initialValue:0, rules:[{required:true}]}]"
          }]
        }, [v_1152("a-select-option", {
          attrs: {
            value: 0
          }
        }, [v_1151._v(v_1151._s(v_1151.$t("comli.area0")))]), v_1152("a-select-option", {
          attrs: {
            value: 1
          }
        }, [v_1151._v(v_1151._s(v_1151.$t("comli.area1")))])], 1)], 1)], 1) : v_1151._e(), 530 == v_1151.DeviceType ? v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("comli.probeAddress")
          }
        }, [v_1152("a-input-number", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["COMLIProbeAddress", {
              initialValue: 0,
              rules: [{
                required: !0
              }]
            }],
            expression: "['COMLIProbeAddress', {initialValue:0, rules:[{required:true}]}]"
          }],
          staticStyle: {
            width: "100%"
          },
          attrs: {
            min: 0,
            max: 1 === v_1151.form.getFieldValue("COMLIProbeArea") ? 3071 : 16383
          }
        })], 1)], 1) : v_1151._e(), 530 == v_1151.DeviceType && "tcp" === v_1151.comliTransport ? v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("comli.ip")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["COMLIIP", {
              rules: [{
                required: !0,
                whitespace: !0
              }, {
                validator: v_1151.validateCOMLIAddress
              }]
            }],
            expression: "['COMLIIP', {rules:[{required:true, whitespace:true}, {validator:validateCOMLIAddress}]}]"
          }]
        })], 1)], 1) : v_1151._e(), 530 == v_1151.DeviceType && "tcp" === v_1151.comliTransport ? v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("comli.port")
          }
        }, [v_1152("a-input-number", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["COMLIPort", {
              initialValue: 5000,
              rules: [{
                required: !0
              }]
            }],
            expression: "['COMLIPort', {initialValue:5000, rules:[{required:true}]}]"
          }],
          staticStyle: {
            width: "100%"
          },
          attrs: {
            min: 1,
            max: 65535
          }
        })], 1)], 1) : v_1151._e(), 530 == v_1151.DeviceType && "serial" === v_1151.comliTransport ? v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("comli.serialPort")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["COMLISerialPort", {
              rules: [{
                required: !0,
                whitespace: !0
              }]
            }],
            expression: "['COMLISerialPort', {rules:[{required:true, whitespace:true}]}]"
          }],
          attrs: {
            placeholder: "COM1 / /dev/ttyUSB0"
          }
        })], 1)], 1) : v_1151._e(), 530 == v_1151.DeviceType && "serial" === v_1151.comliTransport ? v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("comli.baudRate")
          }
        }, [v_1152("a-select", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["COMLIBaudRate", {
              initialValue: 9600
            }],
            expression: "['COMLIBaudRate', {initialValue:9600}]"
          }]
        }, v_1151._l([1200, 2400, 4800, 9600, 19200, 38400, 57600, 115200], function (arg_1181) {
          return v_1152("a-select-option", {
            key: arg_1181,
            attrs: {
              value: arg_1181
            }
          }, [v_1151._v(v_1151._s(arg_1181))]);
        }), 1)], 1)], 1) : v_1151._e(), 530 == v_1151.DeviceType && "serial" === v_1151.comliTransport ? v_1152("a-col", {
          attrs: {
            span: 8
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("comli.dataBits")
          }
        }, [v_1152("a-input-number", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["COMLIDataBits", {
              initialValue: 8
            }],
            expression: "['COMLIDataBits', {initialValue:8}]"
          }],
          staticStyle: {
            width: "100%"
          },
          attrs: {
            min: 8,
            max: 8,
            disabled: ""
          }
        })], 1)], 1) : v_1151._e(), 530 == v_1151.DeviceType && "serial" === v_1151.comliTransport ? v_1152("a-col", {
          attrs: {
            span: 8
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("comli.parity")
          }
        }, [v_1152("a-select", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["COMLIParity", {
              initialValue: "odd"
            }],
            expression: "['COMLIParity', {initialValue:'odd'}]"
          }]
        }, [v_1152("a-select-option", {
          attrs: {
            value: "none"
          }
        }, [v_1151._v("None")]), v_1152("a-select-option", {
          attrs: {
            value: "odd"
          }
        }, [v_1151._v("Odd")]), v_1152("a-select-option", {
          attrs: {
            value: "even"
          }
        }, [v_1151._v("Even")])], 1)], 1)], 1) : v_1151._e(), 530 == v_1151.DeviceType && "serial" === v_1151.comliTransport ? v_1152("a-col", {
          attrs: {
            span: 8
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("comli.stopBits")
          }
        }, [v_1152("a-select", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["COMLIStopBits", {
              initialValue: "1"
            }],
            expression: "['COMLIStopBits', {initialValue:'1'}]"
          }]
        }, [v_1152("a-select-option", {
          attrs: {
            value: "1"
          }
        }, [v_1151._v("1")]), v_1152("a-select-option", {
          attrs: {
            value: "1.5"
          }
        }, [v_1151._v("1.5")]), v_1152("a-select-option", {
          attrs: {
            value: "2"
          }
        }, [v_1151._v("2")])], 1)], 1)], 1) : v_1151._e(), 530 == v_1151.DeviceType ? v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("comli.timeout")
          }
        }, [v_1152("a-input-number", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["COMLITimeout", {
              initialValue: 1000,
              rules: [{
                required: !0
              }]
            }],
            expression: "['COMLITimeout', {initialValue:1000, rules:[{required:true}]}]"
          }],
          staticStyle: {
            width: "100%"
          },
          attrs: {
            min: 100,
            max: 60000
          }
        })], 1)], 1) : v_1151._e(), 530 == v_1151.DeviceType ? v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("comli.retry")
          }
        }, [v_1152("a-input-number", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["COMLIRetry", {
              initialValue: 2,
              rules: [{
                required: !0
              }]
            }],
            expression: "['COMLIRetry', {initialValue:2, rules:[{required:true}]}]"
          }],
          staticStyle: {
            width: "100%"
          },
          attrs: {
            min: 0,
            max: 10
          }
        })], 1)], 1) : v_1151._e(), 530 == v_1151.DeviceType ? v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("comli.commandInterval")
          }
        }, [v_1152("a-input-number", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["COMLICommandInterval", {
              initialValue: 0,
              rules: [{
                required: !0
              }]
            }],
            expression: "['COMLICommandInterval', {initialValue:0, rules:[{required:true}]}]"
          }],
          staticStyle: {
            width: "100%"
          },
          attrs: {
            min: 0,
            max: 60000
          }
        })], 1)], 1) : v_1151._e(), 20 == v_1151.DeviceType ? v_1152("div", [v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("dataModel.SimS7Model.ClientID")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["ClientID", {
              rules: [{
                required: !0,
                message: v_1151.$t("dataModel.SimS7Model.ClientID"),
                whitespace: !0
              }]
            }],
            expression: "['ClientID', {rules: [{ required: true, message: $t('dataModel.SimS7Model.ClientID'), whitespace: true}]}]"
          }]
        })], 1)], 1)], 1) : v_1151._e(), 30 == v_1151.DeviceType ? v_1152("div", ["TCPServer" == v_1151.DLT645ConnectType ? v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", [v_1152("span", {
          attrs: {
            slot: "label"
          },
          slot: "label"
        }, [v_1151._v(" " + v_1151._s(v_1151.$t("device.RegisterPack")) + "\xA0 " + v_1151._s(v_1151.$t("device.RegisterPackByte")) + "\xA0 "), v_1152("span", {
          staticStyle: {
            cursor: "pointer"
          },
          on: {
            click: function (arg_1183) {
              return v_1151.copyFn(v_1151.RegisterPackByte);
            }
          }
        }, [v_1151._v(v_1151._s(v_1151.RegisterPackByte))])]), v_1152("a-input-number", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["RegisterPack", {
              rules: [{
                required: !0,
                message: v_1151.$t("device.RegisterPack")
              }]
            }],
            expression: "[\r\n                    'RegisterPack',\r\n                    {\r\n                      rules: [{ required: true, message: $t('device.RegisterPack') }],\r\n                    },\r\n                  ]"
          }],
          staticStyle: {
            width: "100%"
          },
          on: {
            change: function (arg_1185) {
              return v_1151.RegisterPack(arg_1185, 0);
            }
          }
        })], 1)], 1) : v_1151._e(), "TCPClient" == v_1151.DLT645ConnectType ? v_1152("div", [v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("dataModel.modbusModel.IpAddress")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["IPAddress", {
              rules: [{
                required: !0,
                message: v_1151.$t("dataModel.modbusModel.IpAddress"),
                whitespace: !0
              }]
            }],
            expression: "['IPAddress', {rules: [{ required: true, message: $t('dataModel.modbusModel.IpAddress'), whitespace: true}]}]"
          }],
          attrs: {
            autocomplete: "autocomplete"
          }
        })], 1)], 1), v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("dataModel.modbusModel.Port")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["Port", {
              rules: [{
                required: !0,
                message: v_1151.$t("dataModel.modbusModel.Port"),
                whitespace: !0
              }]
            }],
            expression: "['Port', {rules: [{ required: true, message: $t('dataModel.modbusModel.Port'), whitespace: true}]}]"
          }],
          attrs: {
            autocomplete: "autocomplete"
          }
        })], 1)], 1)], 1) : v_1151._e(), v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("device.packTime")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["packTime", {
              rules: [{
                required: !0,
                message: v_1151.$t("device.packTime")
              }]
            }],
            expression: "[\r\n                  'packTime',\r\n                  {\r\n                    rules: [{ required: true, message: $t('device.packTime') }],\r\n                  },\r\n                ]"
          }],
          staticStyle: {
            width: "100%"
          }
        })], 1)], 1), v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("dataModel.DLT645Model.ConnectAddress")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["ConnectAddress", {
              rules: [{
                required: !0,
                message: v_1151.$t("dataModel.DLT645Model.ConnectAddress"),
                whitespace: !0
              }]
            }],
            expression: "['ConnectAddress', {rules: [{ required: true, message: $t('dataModel.DLT645Model.ConnectAddress'), whitespace: true}]}]"
          }]
        })], 1)], 1), v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("dataModel.DLT645Model.OperatorCode")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["OperatorCode", {
              rules: [{
                required: !0,
                message: v_1151.$t("dataModel.DLT645Model.OperatorCode"),
                whitespace: !0
              }]
            }],
            expression: "['OperatorCode', {rules: [{ required: true, message: $t('dataModel.DLT645Model.OperatorCode'), whitespace: true}]}]"
          }]
        })], 1)], 1), v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("dataModel.DLT645Model.Password")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["Password", {
              rules: [{
                required: !0,
                message: v_1151.$t("dataModel.DLT645Model.Password"),
                whitespace: !0
              }]
            }],
            expression: "['Password', {rules: [{ required: true, message: $t('dataModel.DLT645Model.Password'), whitespace: true}]}]"
          }]
        })], 1)], 1), v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("dataModel.DLT645Model.BeforeCode")
          }
        }, [v_1152("a-select", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["BeforeCode", {
              rules: [{
                required: !0,
                message: v_1151.$t("dataModel.DLT645Model.BeforeCode"),
                whitespace: !0
              }]
            }],
            expression: "['BeforeCode', {rules: [{ required: true, message: $t('dataModel.DLT645Model.BeforeCode'), whitespace: true}]}]"
          }]
        }, [v_1152("a-select-option", {
          attrs: {
            value: "1"
          }
        }, [v_1151._v(v_1151._s(v_1151.$t("dataModel.DLT645Model.Enable")))]), v_1152("a-select-option", {
          attrs: {
            value: "0"
          }
        }, [v_1151._v(v_1151._s(v_1151.$t("dataModel.DLT645Model.Disable")))])], 1)], 1)], 1)], 1) : v_1151._e(), 40 == v_1151.DeviceType ? v_1152("div", [v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("dataModel.modbusModel.IpAddress")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["IPAddress", {
              rules: [{
                required: !0,
                message: v_1151.$t("dataModel.modbusModel.IpAddress"),
                whitespace: !0
              }]
            }],
            expression: "['IPAddress', {rules: [{ required: true, message: $t('dataModel.modbusModel.IpAddress'), whitespace: true}]}]"
          }],
          attrs: {
            autocomplete: "autocomplete"
          }
        })], 1)], 1), v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("dataModel.modbusModel.Port")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["Port", {
              rules: [{
                required: !0,
                message: v_1151.$t("dataModel.modbusModel.Port"),
                whitespace: !0
              }]
            }],
            expression: "['Port', {rules: [{ required: true, message: $t('dataModel.modbusModel.Port'), whitespace: true}]}]"
          }],
          attrs: {
            autocomplete: "autocomplete"
          }
        })], 1)], 1), v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("dataModel.IEC104Model.DeviceAddress")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["DeviceAddress", {
              rules: [{
                required: !0,
                message: v_1151.$t("dataModel.IEC104Model.DeviceAddress"),
                whitespace: !0
              }]
            }],
            expression: "['DeviceAddress', {rules: [{ required: true, message: $t('dataModel.IEC104Model.DeviceAddress'), whitespace: true}]}]"
          }],
          attrs: {
            autocomplete: "autocomplete"
          }
        })], 1)], 1)], 1) : v_1151._e(), 350 == v_1151.DeviceType ? v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("device.IEC61850EndPoint")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["IEC61850EndPoint", {
              rules: [{
                required: !0,
                message: v_1151.$t("device.IEC61850EndPoint"),
                whitespace: !0
              }]
            }],
            expression: "['IEC61850EndPoint', {rules: [{ required: true, message: $t('device.IEC61850EndPoint'), whitespace: true}]}]"
          }]
        })], 1)], 1) : v_1151._e(), 350 == v_1151.DeviceType ? v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("dataModel.modbusModel.Port")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["IEC61850Port", {
              rules: [{
                required: !0,
                message: v_1151.$t("dataModel.modbusModel.Port"),
                whitespace: !0
              }]
            }],
            expression: "['IEC61850Port', {rules: [{ required: true, message: $t('dataModel.modbusModel.Port'), whitespace: true}]}]"
          }],
          attrs: {
            autocomplete: "autocomplete"
          }
        })], 1)], 1) : v_1151._e(), 470 == v_1151.DeviceType ? v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("device.HJ212DeviceSN")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["HJ212DeviceSN", {
              rules: [{
                required: !0,
                message: v_1151.$t("device.HJ212DeviceSN"),
                whitespace: !0
              }]
            }],
            expression: "['HJ212DeviceSN', {rules: [{ required: true, message: $t('device.HJ212DeviceSN'), whitespace: true}]}]"
          }]
        })], 1)], 1) : v_1151._e(), 470 == v_1151.DeviceType ? v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("device.HJ212PW")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["HJ212PW", {
              rules: [{
                required: !1,
                message: v_1151.$t("device.HJ212PW"),
                whitespace: !0
              }]
            }],
            expression: "['HJ212PW', {rules: [{ required: false, message: $t('device.HJ212PW'), whitespace: true}]}]"
          }],
          attrs: {
            autocomplete: "autocomplete"
          }
        })], 1)], 1) : v_1151._e(), 531 == v_1151.DeviceType ? v_1152("div", [v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("device.SL651StationCode")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["SL651StationCode", {
              initialValue: "0010100001",
              rules: [{
                required: !1,
                message: v_1151.$t("device.SL651StationCode"),
                whitespace: !0
              }]
            }],
            expression: "['SL651StationCode', {initialValue:'0010100001', rules: [{ required: false, message: $t('device.SL651StationCode'), whitespace: true}]}]"
          }],
          attrs: {
            placeholder: "10位遥测站地址，留空则接收所有站码"
          }
        })], 1)], 1), v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("device.SL651Password")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["SL651Password", {
              initialValue: "",
              rules: [{
                required: !1,
                whitespace: !0
              }]
            }],
            expression: "['SL651Password', {initialValue:'', rules: [{ required: false, whitespace: true}]}]"
          }],
          attrs: {
            placeholder: "4位HEX，留空则不校验"
          }
        })], 1)], 1), v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("device.SL651CenterAddr")
          }
        }, [v_1152("a-input-number", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["SL651CenterAddr", {
              initialValue: 1
            }],
            expression: "['SL651CenterAddr', {initialValue:1}]"
          }],
          staticStyle: {
            width: "100%"
          },
          attrs: {
            min: 1,
            max: 255,
            placeholder: "默认1"
          }
        })], 1)], 1)], 1) : v_1151._e(), 490 == v_1151.DeviceType ? v_1152("div", ["TCPServer" == v_1151.CJT188ConnectType ? v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", [v_1152("span", {
          attrs: {
            slot: "label"
          },
          slot: "label"
        }, [v_1151._v(" " + v_1151._s(v_1151.$t("device.RegisterPack")) + "\xA0 " + v_1151._s(v_1151.$t("device.RegisterPackByte")) + "\xA0 "), v_1152("span", {
          staticStyle: {
            cursor: "pointer"
          },
          on: {
            click: function (arg_1187) {
              return v_1151.copyFn(v_1151.RegisterPackByte);
            }
          }
        }, [v_1151._v(v_1151._s(v_1151.RegisterPackByte))])]), v_1152("a-input-number", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["RegisterPack", {
              rules: [{
                required: !0,
                message: v_1151.$t("device.RegisterPack")
              }]
            }],
            expression: "[\r\n                    'RegisterPack',\r\n                    {\r\n                      rules: [{ required: true, message: $t('device.RegisterPack') }],\r\n                    },\r\n                  ]"
          }],
          staticStyle: {
            width: "100%"
          },
          on: {
            change: function (arg_1189) {
              return v_1151.RegisterPack(arg_1189, 0);
            }
          }
        })], 1)], 1) : v_1151._e(), "TCPClient" == v_1151.CJT188ConnectType ? v_1152("div", [v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("dataModel.modbusModel.IpAddress")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["IPAddress", {
              rules: [{
                required: !0,
                message: v_1151.$t("dataModel.modbusModel.IpAddress"),
                whitespace: !0
              }]
            }],
            expression: "['IPAddress', {rules: [{ required: true, message: $t('dataModel.modbusModel.IpAddress'), whitespace: true}]}]"
          }],
          attrs: {
            autocomplete: "autocomplete"
          }
        })], 1)], 1), v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("dataModel.modbusModel.Port")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["Port", {
              rules: [{
                required: !0,
                message: v_1151.$t("dataModel.modbusModel.Port"),
                whitespace: !0
              }]
            }],
            expression: "['Port', {rules: [{ required: true, message: $t('dataModel.modbusModel.Port'), whitespace: true}]}]"
          }],
          attrs: {
            autocomplete: "autocomplete"
          }
        })], 1)], 1)], 1) : v_1151._e(), v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("dataModel.DLT645Model.ConnectAddress")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["ConnectAddress", {
              rules: [{
                required: !0,
                message: v_1151.$t("dataModel.DLT645Model.ConnectAddress"),
                whitespace: !0
              }]
            }],
            expression: "['ConnectAddress', {rules: [{ required: true, message: $t('dataModel.DLT645Model.ConnectAddress'), whitespace: true}]}]"
          }]
        })], 1)], 1)], 1) : v_1151._e(), 500 == v_1151.DeviceType ? v_1152("div", [v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("dataModel.modbusModel.IpAddress")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["BACnetIPAddress", {
              rules: [{
                required: !0,
                message: v_1151.$t("dataModel.modbusModel.IpAddress"),
                whitespace: !0
              }]
            }],
            expression: "['BACnetIPAddress', {rules: [{ required: true, message: $t('dataModel.modbusModel.IpAddress'), whitespace: true}]}]"
          }],
          attrs: {
            autocomplete: "autocomplete"
          }
        })], 1)], 1), v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("dataModel.modbusModel.Port")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["BACnetPort", {
              rules: [{
                required: !0,
                message: v_1151.$t("dataModel.modbusModel.Port"),
                whitespace: !0
              }]
            }],
            expression: "['BACnetPort', {rules: [{ required: true, message: $t('dataModel.modbusModel.Port'), whitespace: true}]}]"
          }],
          attrs: {
            autocomplete: "autocomplete"
          }
        })], 1)], 1)], 1) : v_1151._e(), 540 == v_1151.DeviceType ? v_1152("div", [v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("SystemParams.GB28181Server.DeviceID")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["GBDeviceId"],
            expression: "['GBDeviceId']"
          }],
          attrs: {
            disabled: ""
          }
        })], 1)], 1), v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("SystemParams.GB28181Server.ChannelStream")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["GBChannelId"],
            expression: "['GBChannelId']"
          }],
          attrs: {
            disabled: ""
          }
        })], 1)], 1)], 1) : v_1151._e(), v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("dataModel.longitude")
          }
        }, [v_1152("a-input", {
          on: {
            dblclick: function (arg_1191) {
              v_1151.mapVisible = !0;
            }
          },
          model: {
            value: v_1151.longitude,
            callback: function (arg_1193) {
              v_1151.longitude = arg_1193;
            },
            expression: "longitude"
          }
        })], 1)], 1), v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("dataModel.latitude")
          }
        }, [v_1152("a-input", {
          on: {
            dblclick: function (arg_1195) {
              v_1151.mapVisible = !0;
            }
          },
          model: {
            value: v_1151.latitude,
            callback: function (arg_1197) {
              v_1151.latitude = arg_1197;
            },
            expression: "latitude"
          }
        })], 1)], 1), 20 != v_1151.DeviceType ? v_1152("div", [25 != v_1151.DeviceType ? v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("dataModel.TimeOut")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["timeout", {
              initialValue: "1000",
              rules: [{
                required: !0,
                message: v_1151.$t("dataModel.TimeOut"),
                whitespace: !0
              }]
            }],
            expression: "['timeout', {initialValue:'1000',rules: [{ required: true, message: $t('dataModel.TimeOut'), whitespace: true,}]}]"
          }],
          attrs: {
            type: "number"
          }
        })], 1)], 1) : v_1151._e(), v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("dataModel.FailedTimes")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["failedTimes", {
              initialValue: "5",
              rules: [{
                required: !0,
                message: v_1151.$t("dataModel.FailedTimes"),
                whitespace: !0
              }]
            }],
            expression: "['failedTimes', {initialValue:'5',rules: [{ required: true, message: $t('dataModel.FailedTimes'), whitespace: true}]}]"
          }],
          attrs: {
            type: "number"
          }
        })], 1)], 1), 5 != v_1151.DeviceType ? v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("dataModel.Interval")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["interval", {
              initialValue: "1000",
              rules: [{
                required: !0,
                message: v_1151.$t("dataModel.Interval"),
                whitespace: !0
              }]
            }],
            expression: "['interval', {initialValue:'1000',rules: [{ required: true, message: $t('dataModel.Interval'), whitespace: true}]}]"
          }],
          attrs: {
            type: "number"
          }
        })], 1)], 1) : v_1151._e()], 1) : v_1151._e(), v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("dataModel.offlineClear")
          }
        }, [v_1152("a-select", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["offlineClear", {
              rules: [{
                required: !0,
                message: v_1151.$t("dataModel.offlineClear")
              }],
              initialValue: "2"
            }],
            expression: "[\r\n                  'offlineClear',\r\n                  {\r\n                    rules: [{ required: true, message: $t('dataModel.offlineClear') }],\r\n                    initialValue: '2'\r\n                  },\r\n                ]"
          }]
        }, [v_1152("a-select-option", {
          attrs: {
            value: "1"
          }
        }, [v_1151._v(" " + v_1151._s(v_1151.$t("dataModel.offlineClearIs")) + " ")]), v_1152("a-select-option", {
          attrs: {
            value: "2"
          }
        }, [v_1151._v(" " + v_1151._s(v_1151.$t("dataModel.offlineClearNo")) + " ")])], 1)], 1)], 1), v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("dataModel.offlineClearDefault")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["offlineDefaultValue", {
              initialValue: "0",
              rules: [{
                required: !0,
                message: v_1151.$t("dataModel.offlineClearDefault"),
                whitespace: !0
              }]
            }],
            expression: "['offlineDefaultValue', {initialValue:'0',rules: [{ required: true, message: $t('dataModel.offlineClearDefault'), whitespace: true}]}]"
          }]
        })], 1)], 1)], 1), v_1152("a-row", {
          attrs: {
            gutter: 16
          }
        }, [v_1152("a-col", {
          attrs: {
            span: 24
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("device.deviceDec")
          }
        }, [v_1152("a-textarea", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["description", {
              rules: [{
                required: !1,
                message: v_1151.$t("device.deviceDec")
              }]
            }],
            expression: "[\r\n                  'description',\r\n                  {\r\n                    rules: [{ required: false, message: $t('device.deviceDec') }],\r\n                  },\r\n                ]"
          }],
          attrs: {
            rows: 4
          }
        })], 1)], 1)], 1)], 1) : v_1151.isDevice ? v_1151._e() : v_1152("a-form", {
          attrs: {
            form: v_1151.form,
            layout: "vertical"
          }
        }, [v_1152("a-row", {
          attrs: {
            gutter: 16
          }
        }, [v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("monitor.ZoneName")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["name", {
              rules: [{
                required: !0,
                message: v_1151.$t("device.ZoneName")
              }]
            }],
            expression: "[\r\n                  'name',\r\n                  {\r\n                    rules: [{ required: true, message: $t('device.ZoneName') }],\r\n                  },\r\n                ]"
          }]
        })], 1)], 1), v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("device.deviceConfigurationModelName")
          }
        }, [v_1152("a-select", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["configurationModel", {
              rules: [{
                required: !1,
                message: v_1151.$t("device.deviceConfigurationModelName")
              }]
            }],
            expression: "[\r\n                  'configurationModel',\r\n                  {\r\n                    rules: [{ required: false, message: $t('device.deviceConfigurationModelName') }],\r\n                  },\r\n                ]"
          }],
          attrs: {
            disabled: v_1151.edit,
            allowClear: ""
          }
        }, v_1151._l(v_1151.configurationModel, function (arg_1199, arg_1200) {
          return v_1152("a-select-option", {
            key: arg_1200,
            attrs: {
              value: arg_1199.uuid
            }
          }, [v_1151._v(" " + v_1151._s(arg_1199.name) + " ")]);
        }), 1)], 1)], 1), v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("device.deviceConfigurationPageName")
          }
        }, [v_1152("a-select", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["configurationPageUUID", {
              rules: [{
                required: !1,
                message: v_1151.$t("device.deviceConfigurationPageName")
              }]
            }],
            expression: "[\r\n                  'configurationPageUUID',\r\n                  {\r\n                    rules: [{ required: false, message: $t('device.deviceConfigurationPageName') }],\r\n                  },\r\n                ]"
          }],
          attrs: {
            disabled: v_1151.edit,
            allowClear: ""
          }
        }, v_1151._l(v_1151.displayPageList, function (arg_1203, arg_1204) {
          return v_1152("a-select-option", {
            key: arg_1204,
            attrs: {
              value: arg_1203.value
            }
          }, [v_1151._v(" " + v_1151._s(arg_1203.label) + " ")]);
        }), 1)], 1)], 1)], 1), v_1152("a-row", {
          attrs: {
            gutter: 16
          }
        }, [v_1152("a-col", {
          attrs: {
            span: 24
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("monitor.ZoneDes")
          }
        }, [v_1152("a-textarea", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["description", {
              rules: [{
                required: !1,
                message: v_1151.$t("device.deviceDec")
              }]
            }],
            expression: "[\r\n                  'description',\r\n                  {\r\n                    rules: [{ required: false, message: $t('device.deviceDec') }],\r\n                  },\r\n                ]"
          }],
          attrs: {
            rows: 4
          }
        })], 1)], 1)], 1)], 1), v_1152("div", {
          style: {
            position: "absolute",
            right: 0,
            bottom: 0,
            width: "100%",
            borderTop: "1px solid #e9e9e9",
            padding: "10px 16px",
            background: "#fff",
            textAlign: "right",
            zIndex: 1
          }
        }, [v_1151.edit ? v_1152("a-button", {
          style: {
            marginRight: "8px"
          },
          attrs: {
            type: "primary"
          },
          on: {
            click: v_1151.editDeviceOrZone
          }
        }, [v_1151._v(" " + v_1151._s(v_1151.$t("device.EditButton")) + " ")]) : v_1152("a-button", {
          style: {
            marginRight: "8px"
          },
          attrs: {
            type: "primary"
          },
          on: {
            click: v_1151.addDeviceOrZone
          }
        }, [v_1151._v(" " + v_1151._s(v_1151.$t("device.AddButton")) + " ")]), !v_1151.isDevice || 25 != v_1151.DeviceType && 520 != v_1151.DeviceType && 530 != v_1151.DeviceType ? v_1151._e() : v_1152("a-button", {
          directives: [{
            name: "auth",
            rawName: "v-auth:role",
            value: "add",
            expression: "`add`",
            arg: "role"
          }],
          style: {
            marginRight: "8px"
          },
          attrs: {
            icon: "api",
            loading: v_1151.isTesting
          },
          on: {
            click: function (arg_1207) {
              return v_1151.testProtocolConnection(!1);
            }
          }
        }, [v_1151._v(" " + v_1151._s(v_1151.$t("device.TestConnect")) + " ")]), v_1152("a-button", {
          on: {
            click: v_1151.onClose
          }
        }, [v_1151._v(" " + v_1151._s(v_1151.$t("device.CancelButton")) + " ")])], 1)], 1), v_1152("a-layout-sider", {
          staticStyle: {
            background: "#fff",
            "min-width": "300px"
          },
          attrs: {
            collapsedWidth: "20"
          }
        }, [v_1152("device-tree", {
          ref: "deviceTree",
          staticStyle: {
            "min-height": "95vh"
          },
          on: {
            onSelect: v_1151.onSelect,
            updateTree: v_1151.updateTable
          }
        })], 1), v_1152("a-layout", [v_1152("a-layout-content", {
          staticStyle: {
            margin: "0 5px"
          }
        }, [v_1152("a-card", {
          staticStyle: {
            padding: "0px"
          }
        }, [v_1152("a-space", {
          staticClass: "operator"
        }, [v_1152("a-button", {
          directives: [{
            name: "auth",
            rawName: "v-auth:role",
            value: "add",
            expression: "`add`",
            arg: "role"
          }],
          attrs: {
            type: "default",
            icon: "plus"
          },
          on: {
            click: function (arg_1209) {
              return v_1151.showDrawer("zone");
            }
          }
        }, [v_1151._v(v_1151._s(v_1151.$t("monitor.newZone")))]), v_1152("a-button", {
          directives: [{
            name: "auth",
            rawName: "v-auth:role",
            value: "add",
            expression: "`add`",
            arg: "role"
          }],
          attrs: {
            type: "primary",
            icon: "plus"
          },
          on: {
            click: function (arg_1211) {
              return v_1151.showDrawer("device");
            }
          }
        }, [v_1151._v(v_1151._s(v_1151.$t("monitor.newDevice")))]), v_1152("a-button", {
          directives: [{
            name: "auth",
            rawName: "v-auth:role",
            value: "delete",
            expression: "`delete`",
            arg: "role"
          }],
          attrs: {
            type: "danger"
          },
          on: {
            click: v_1151.deleteAllRecord
          }
        }, [v_1152("a-icon", {
          attrs: {
            type: "delete"
          }
        }), v_1151._v(v_1151._s(v_1151.$t("monitor.DelAllDevice")))], 1)], 1), v_1151.editIsDevice ? v_1151.editIsDevice ? v_1152("div", [v_1152("a-form", {
          attrs: {
            form: v_1151.editForm,
            layout: "vertical"
          }
        }, [1 == v_1151.editType ? v_1152("div", [v_1152("a-row", {
          directives: [{
            name: "auth",
            rawName: "v-auth:role",
            value: "edit",
            expression: "`edit`",
            arg: "role"
          }],
          attrs: {
            gutter: 16
          }
        }, [v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("device.deviceName")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["name", {
              rules: [{
                required: !0,
                validator: v_1151.isValidateTxtNonSpec,
                message: v_1151.$t("device.deviceNameVal")
              }]
            }],
            expression: "[\r\n                          'name',\r\n                          {\r\n                            rules: [{ required: true,validator: isValidateTxtNonSpec, message: $t('device.deviceNameVal') }],\r\n                          },\r\n                      ]"
          }]
        })], 1)], 1), v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("dataModel.ZoneList")
          }
        }, [v_1152("a-tree-select", {
          attrs: {
            "show-search": "",
            "tree-node-filter-prop": "title",
            "dropdown-style": {
              "z-index": 9999999,
              maxHeight: "400px",
              overflow: "auto"
            },
            "tree-data": v_1151.deviceTreeData,
            "replace-fields": {
              value: "key",
              title: "text"
            },
            placeholder: "Please select",
            "tree-default-expand-all": ""
          },
          on: {
            select: v_1151.SelectDevice
          },
          model: {
            value: v_1151.selectNodeKey,
            callback: function (arg_1213) {
              v_1151.selectNodeKey = arg_1213;
            },
            expression: "selectNodeKey"
          }
        })], 1)], 1), v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("monitor.DeviceType")
          }
        }, [v_1152("a-select", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["DeviceType", {
              rules: [{
                required: !0,
                message: v_1151.$t("monitor.DeviceType")
              }]
            }],
            expression: "[\r\n                  'DeviceType',\r\n                  {\r\n                    rules: [{ required: true, message: $t('monitor.DeviceType') }],\r\n                  },\r\n                ]"
          }],
          attrs: {
            disabled: !0
          },
          on: {
            change: v_1151.changeDeviceType
          }
        }, v_1151._l(v_1151.supportDeviceList, function (arg_1215, arg_1216) {
          return v_1152("a-select-option", {
            key: arg_1216,
            attrs: {
              value: arg_1215.type
            }
          }, [v_1151._v(" " + v_1151._s(v_1151.$t(arg_1215.name)) + " ")]);
        }), 1)], 1)], 1), 5 == v_1151.DeviceType ? v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("monitor.DeviceFlag")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["DeviceFlag", {
              rules: [{
                required: !1,
                message: v_1151.$t("monitor.DeviceFlag")
              }]
            }],
            expression: "[\r\n                          'DeviceFlag',\r\n                          {\r\n                            rules: [{ required: false, message: $t('monitor.DeviceFlag') }],\r\n                          },\r\n                      ]"
          }]
        })], 1)], 1) : v_1151._e(), v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("device.deviceModelName")
          }
        }, [v_1152("a-select", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["model", {
              rules: [{
                required: 540 != v_1151.DeviceType,
                message: v_1151.$t("device.deviceModelName")
              }]
            }],
            expression: "[\r\n                  'model',\r\n                  {\r\n                    rules: [{ required: DeviceType!=540, message: $t('device.deviceModelName') }],\r\n                  },\r\n                ]"
          }],
          attrs: {
            disabled: !0
          }
        }, v_1151._l(v_1151.modelList, function (arg_1219, arg_1220) {
          return v_1152("a-select-option", {
            key: arg_1220,
            attrs: {
              value: arg_1219.uuid
            }
          }, [v_1151._v(" " + v_1151._s(arg_1219.modelName) + " ")]);
        }), 1)], 1)], 1), v_1152("a-col", {
          staticStyle: {
            display: "none"
          },
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("device.deviceConfigurationModelName")
          }
        }, [v_1152("a-select", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["configurationModel", {
              rules: [{
                required: !1,
                message: v_1151.$t("device.deviceConfigurationModelName")
              }]
            }],
            expression: "[\r\n                  'configurationModel',\r\n                  {\r\n                    rules: [{ required: false, message: $t('device.deviceConfigurationModelName') }],\r\n                  },\r\n                ]"
          }],
          attrs: {
            disabled: v_1151.edit
          },
          on: {
            select: v_1151.GetDisplayPage
          }
        }, v_1151._l(v_1151.configurationModel, function (arg_1223, arg_1224) {
          return v_1152("a-select-option", {
            key: arg_1224,
            attrs: {
              value: arg_1223.uuid
            }
          }, [v_1151._v(" " + v_1151._s(arg_1223.name) + " ")]);
        }), 1)], 1)], 1), v_1152("a-col", {
          staticStyle: {
            display: "none"
          },
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("device.deviceConfigurationPageName")
          }
        }, [v_1152("a-select", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["configurationPageUUID", {
              rules: [{
                required: !1,
                message: v_1151.$t("device.deviceConfigurationPageName")
              }]
            }],
            expression: "[\r\n                  'configurationPageUUID',\r\n                  {\r\n                    rules: [{ required: false, message: $t('device.deviceConfigurationPageName') }],\r\n                  },\r\n                ]"
          }],
          attrs: {
            disabled: v_1151.edit
          }
        }, v_1151._l(v_1151.displayPageList, function (arg_1227, arg_1228) {
          return v_1152("a-select-option", {
            key: arg_1228,
            attrs: {
              value: arg_1227.value
            }
          }, [v_1151._v(" " + v_1151._s(arg_1227.label) + " ")]);
        }), 1)], 1)], 1), 1 == v_1151.DeviceType ? v_1152("div", [v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("device.deviceAgent")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["agentIpaddress", {
              rules: [{
                required: !0,
                message: v_1151.$t("device.deviceAgentEnd")
              }]
            }],
            expression: "[\r\n                  'agentIpaddress',\r\n                  {\r\n                    rules: [{ required: true, message: $t('device.deviceAgentEnd') }],\r\n                  },\r\n                ]"
          }],
          staticStyle: {
            width: "100%"
          }
        })], 1)], 1)], 1) : v_1151._e(), 2 == v_1151.DeviceType & "TCPServer" == v_1151.modbusConnectType ? v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", [v_1152("span", {
          attrs: {
            slot: "label"
          },
          slot: "label"
        }, [v_1151._v(" " + v_1151._s(v_1151.$t("device.RegisterPack")) + "\xA0 " + v_1151._s(v_1151.$t("device.RegisterPackByte")) + "\xA0 "), v_1152("span", {
          staticStyle: {
            cursor: "pointer"
          },
          on: {
            click: function (arg_1231) {
              return v_1151.copyFn(v_1151.RegisterPackByte);
            }
          }
        }, [v_1151._v(v_1151._s(v_1151.RegisterPackByte))])]), v_1152("a-input-number", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["RegisterPack", {
              rules: [{
                required: !0,
                message: v_1151.$t("device.RegisterPack")
              }]
            }],
            expression: "[\r\n                  'RegisterPack',\r\n                  {\r\n                    rules: [{ required: true, message: $t('device.RegisterPack') }],\r\n                  },\r\n                ]"
          }],
          staticStyle: {
            width: "100%"
          },
          on: {
            change: function (arg_1233) {
              return v_1151.RegisterPack(arg_1233, 1);
            }
          }
        })], 1)], 1) : v_1151._e(), 2 == v_1151.DeviceType & "TCPClient" == v_1151.modbusConnectType ? v_1152("div", [v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("dataModel.modbusModel.IpAddress")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["IPAddress", {
              rules: [{
                required: !0,
                message: v_1151.$t("dataModel.modbusModel.IpAddress"),
                whitespace: !0
              }]
            }],
            expression: "['IPAddress', {rules: [{ required: true, message: $t('dataModel.modbusModel.IpAddress'), whitespace: true}]}]"
          }],
          attrs: {
            autocomplete: "autocomplete"
          }
        })], 1)], 1), 2 == v_1151.DeviceType ? v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("dataModel.modbusModel.Port")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["Port", {
              rules: [{
                required: !0,
                message: v_1151.$t("dataModel.modbusModel.Port"),
                whitespace: !0
              }]
            }],
            expression: "['Port', {rules: [{ required: true, message: $t('dataModel.modbusModel.Port'), whitespace: true}]}]"
          }],
          attrs: {
            autocomplete: "autocomplete"
          }
        })], 1)], 1) : v_1151._e()], 1) : v_1151._e(), 2 == v_1151.DeviceType ? v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("device.DeviceAddress")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["DeviceAddress", {
              rules: [{
                required: !0,
                message: v_1151.$t("device.DeviceAddress")
              }]
            }],
            expression: "[\r\n                  'DeviceAddress',\r\n                  {\r\n                    rules: [{ required: true, message: $t('device.DeviceAddress') }],\r\n                  },\r\n                ]"
          }],
          staticStyle: {
            width: "100%"
          }
        })], 1)], 1) : v_1151._e(), 2 == v_1151.DeviceType ? v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("device.packTime")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["packTime", {
              rules: [{
                required: !0,
                message: v_1151.$t("device.packTime")
              }]
            }],
            expression: "[\r\n                  'packTime',\r\n                  {\r\n                    rules: [{ required: true, message: $t('device.packTime') }],\r\n                  },\r\n                ]"
          }],
          staticStyle: {
            width: "100%"
          }
        })], 1)], 1) : v_1151._e(), 3 == v_1151.DeviceType ? v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("device.OPCUAEndPoint")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["OPCUAEndPoint", {
              rules: [{
                required: !0,
                message: v_1151.$t("device.OPCUAEndPoint"),
                whitespace: !0
              }]
            }],
            expression: "['OPCUAEndPoint', {rules: [{ required: true, message: $t('device.OPCUAEndPoint'), whitespace: true}]}]"
          }]
        })], 1)], 1) : v_1151._e(), 15 == v_1151.DeviceType ? v_1152("div", [v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("dataModel.SimS7Model.IPAddress")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["IPAddress", {
              rules: [{
                required: !0,
                message: v_1151.$t("dataModel.SimS7Model.Slot"),
                whitespace: !0
              }]
            }],
            expression: "['IPAddress', {rules: [{ required: true, message: $t('dataModel.SimS7Model.Slot'), whitespace: true}]}]"
          }]
        })], 1)], 1), v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("dataModel.SimS7Model.Slot")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["Slot", {
              rules: [{
                required: !0,
                message: v_1151.$t("dataModel.SimS7Model.Slot"),
                whitespace: !0
              }]
            }],
            expression: "['Slot', {rules: [{ required: true, message: $t('dataModel.SimS7Model.Slot'), whitespace: true}]}]"
          }],
          attrs: {
            type: "number"
          }
        })], 1)], 1), v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("dataModel.SimS7Model.Rack")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["Rack", {
              rules: [{
                required: !0,
                message: v_1151.$t("dataModel.SimS7Model.Rack"),
                whitespace: !0
              }]
            }],
            expression: "['Rack', {rules: [{ required: true, message: $t('dataModel.SimS7Model.Rack'), whitespace: true}]}]"
          }],
          attrs: {
            type: "number"
          }
        })], 1)], 1), v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("device.packTime")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["packTime", {
              rules: [{
                required: !0,
                message: v_1151.$t("device.packTime")
              }]
            }],
            expression: "[\r\n                          'packTime',\r\n                          {\r\n                            rules: [{ required: true, message: $t('device.packTime') }],\r\n                          },\r\n                        ]"
          }],
          staticStyle: {
            width: "100%"
          }
        })], 1)], 1)], 1) : v_1151._e(), 25 == v_1151.DeviceType ? v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("fins.transport")
          }
        }, [v_1152("a-select", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["FinsTransport", {
              initialValue: "udp"
            }],
            expression: "['FinsTransport', {initialValue:'udp'}]"
          }],
          on: {
            change: function (arg_1235) {
              return v_1151.changeFinsTransport(arg_1235, !0);
            }
          }
        }, [v_1152("a-select-option", {
          attrs: {
            value: "udp"
          }
        }, [v_1151._v("UDP")]), v_1152("a-select-option", {
          attrs: {
            value: "tcp"
          }
        }, [v_1151._v("TCP")])], 1)], 1)], 1) : v_1151._e(), 25 == v_1151.DeviceType ? v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("fins.ip")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["FinsIP", {
              rules: [{
                required: !0,
                whitespace: !0,
                message: v_1151.$t("fins.required")
              }, {
                validator: v_1151.validateFinsAddress
              }]
            }],
            expression: "['FinsIP', {rules: [{ required: true, whitespace: true, message: $t('fins.required') }, { validator: validateFinsAddress }]}]"
          }]
        })], 1)], 1) : v_1151._e(), 25 == v_1151.DeviceType ? v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("fins.port")
          }
        }, [v_1152("a-input-number", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["FinsPort", {
              initialValue: 9600,
              rules: [{
                required: !0
              }]
            }],
            expression: "['FinsPort', {initialValue:9600, rules: [{ required: true }]}]"
          }],
          staticStyle: {
            width: "100%"
          },
          attrs: {
            min: 1,
            max: 65535
          }
        })], 1)], 1) : v_1151._e(), 25 == v_1151.DeviceType ? v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("fins.timeout")
          }
        }, [v_1152("a-input-number", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["FinsTimeout", {
              initialValue: 1000,
              rules: [{
                required: !0
              }]
            }],
            expression: "['FinsTimeout', {initialValue:1000, rules: [{ required: true }]}]"
          }],
          staticStyle: {
            width: "100%"
          },
          attrs: {
            min: 100,
            max: 60000
          }
        })], 1)], 1) : v_1151._e(), 25 == v_1151.DeviceType ? v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("fins.retry")
          }
        }, [v_1152("a-input-number", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["FinsRetry", {
              initialValue: 2,
              rules: [{
                required: !0
              }]
            }],
            expression: "['FinsRetry', {initialValue:2, rules: [{ required: true }]}]"
          }],
          staticStyle: {
            width: "100%"
          },
          attrs: {
            min: 0,
            max: 10
          }
        })], 1)], 1) : v_1151._e(), 25 == v_1151.DeviceType ? v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("fins.plcSeries")
          }
        }, [v_1152("a-select", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["FinsPLCSeries", {
              initialValue: "Other"
            }],
            expression: "['FinsPLCSeries', {initialValue:'Other'}]"
          }],
          on: {
            change: function (arg_1237) {
              return v_1151.changeFinsPLCSeries(arg_1237, !0);
            }
          }
        }, [v_1152("a-select-option", {
          attrs: {
            value: "Other"
          }
        }, [v_1151._v(v_1151._s(v_1151.$t("fins.genericSeries")))]), v_1152("a-select-option", {
          attrs: {
            value: "CP1"
          }
        }, [v_1151._v("CP1")])], 1)], 1)], 1) : v_1151._e(), 25 == v_1151.DeviceType ? v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("fins.maxReadWords")
          }
        }, [v_1152("a-input-number", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["FinsMaxReadWords", {
              initialValue: 999,
              rules: [{
                required: !0
              }]
            }],
            expression: "['FinsMaxReadWords', {initialValue:999, rules: [{ required: true }]}]"
          }],
          staticStyle: {
            width: "100%"
          },
          attrs: {
            min: 1,
            max: "CP1" === v_1151.editFinsPLCSeries ? 499 : 999
          }
        })], 1)], 1) : v_1151._e(), 25 == v_1151.DeviceType ? v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("fins.maxWriteWords")
          }
        }, [v_1152("a-input-number", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["FinsMaxWriteWords", {
              initialValue: 996,
              rules: [{
                required: !0
              }]
            }],
            expression: "['FinsMaxWriteWords', {initialValue:996, rules: [{ required: true }]}]"
          }],
          staticStyle: {
            width: "100%"
          },
          attrs: {
            min: 1,
            max: "CP1" === v_1151.editFinsPLCSeries ? 496 : 996
          }
        })], 1)], 1) : v_1151._e(), 520 == v_1151.DeviceType ? v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("ethernetip.ip")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["EthernetIPIP", {
              rules: [{
                required: !0,
                whitespace: !0,
                message: v_1151.$t("ethernetip.required")
              }, {
                validator: v_1151.validateEthernetIPAddress
              }]
            }],
            expression: "['EthernetIPIP', {rules: [{ required: true, whitespace: true, message: $t('ethernetip.required') }, { validator: validateEthernetIPAddress }]}]"
          }]
        })], 1)], 1) : v_1151._e(), 520 == v_1151.DeviceType ? v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("ethernetip.port")
          }
        }, [v_1152("a-input-number", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["EthernetIPPort", {
              initialValue: 44818,
              rules: [{
                required: !0
              }]
            }],
            expression: "['EthernetIPPort', {initialValue:44818, rules: [{ required: true }]}]"
          }],
          staticStyle: {
            width: "100%"
          },
          attrs: {
            min: 1,
            max: 65535
          }
        })], 1)], 1) : v_1151._e(), 520 == v_1151.DeviceType ? v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("ethernetip.slot")
          }
        }, [v_1152("a-input-number", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["EthernetIPSlot", {
              initialValue: 0,
              rules: [{
                required: !0
              }]
            }],
            expression: "['EthernetIPSlot', {initialValue:0, rules: [{ required: true }]}]"
          }],
          staticStyle: {
            width: "100%"
          },
          attrs: {
            min: 0,
            max: 255
          }
        })], 1)], 1) : v_1151._e(), 520 == v_1151.DeviceType ? v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("ethernetip.timeout")
          }
        }, [v_1152("a-input-number", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["EthernetIPTimeout", {
              initialValue: 1000,
              rules: [{
                required: !0
              }]
            }],
            expression: "['EthernetIPTimeout', {initialValue:1000, rules: [{ required: true }]}]"
          }],
          staticStyle: {
            width: "100%"
          },
          attrs: {
            min: 100,
            max: 60000
          }
        })], 1)], 1) : v_1151._e(), 530 == v_1151.DeviceType ? v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("comli.transport")
          }
        }, [v_1152("a-select", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["COMLITransport", {
              initialValue: "serial"
            }],
            expression: "['COMLITransport', {initialValue:'serial'}]"
          }],
          on: {
            change: function (arg_1239) {
              v_1151.editComliTransport = arg_1239;
            }
          }
        }, [v_1152("a-select-option", {
          attrs: {
            value: "serial"
          }
        }, [v_1151._v(v_1151._s(v_1151.$t("comli.serial")))]), v_1152("a-select-option", {
          attrs: {
            value: "tcp"
          }
        }, [v_1151._v("TCP")])], 1)], 1)], 1) : v_1151._e(), 530 == v_1151.DeviceType ? v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("comli.station")
          }
        }, [v_1152("a-input-number", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["COMLIStation", {
              initialValue: 1,
              rules: [{
                required: !0
              }]
            }],
            expression: "['COMLIStation', {initialValue:1, rules:[{required:true}]}]"
          }],
          staticStyle: {
            width: "100%"
          },
          attrs: {
            min: 1,
            max: 247
          }
        })], 1)], 1) : v_1151._e(), 530 == v_1151.DeviceType ? v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("comli.probeArea")
          }
        }, [v_1152("a-select", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["COMLIProbeArea", {
              initialValue: 0,
              rules: [{
                required: !0
              }]
            }],
            expression: "['COMLIProbeArea', {initialValue:0, rules:[{required:true}]}]"
          }]
        }, [v_1152("a-select-option", {
          attrs: {
            value: 0
          }
        }, [v_1151._v(v_1151._s(v_1151.$t("comli.area0")))]), v_1152("a-select-option", {
          attrs: {
            value: 1
          }
        }, [v_1151._v(v_1151._s(v_1151.$t("comli.area1")))])], 1)], 1)], 1) : v_1151._e(), 530 == v_1151.DeviceType ? v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("comli.probeAddress")
          }
        }, [v_1152("a-input-number", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["COMLIProbeAddress", {
              initialValue: 0,
              rules: [{
                required: !0
              }]
            }],
            expression: "['COMLIProbeAddress', {initialValue:0, rules:[{required:true}]}]"
          }],
          staticStyle: {
            width: "100%"
          },
          attrs: {
            min: 0,
            max: 1 === v_1151.editForm.getFieldValue("COMLIProbeArea") ? 3071 : 16383
          }
        })], 1)], 1) : v_1151._e(), 530 == v_1151.DeviceType && "tcp" === v_1151.editComliTransport ? v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("comli.ip")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["COMLIIP", {
              rules: [{
                required: !0,
                whitespace: !0
              }, {
                validator: v_1151.validateCOMLIAddress
              }]
            }],
            expression: "['COMLIIP', {rules:[{required:true, whitespace:true}, {validator:validateCOMLIAddress}]}]"
          }]
        })], 1)], 1) : v_1151._e(), 530 == v_1151.DeviceType && "tcp" === v_1151.editComliTransport ? v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("comli.port")
          }
        }, [v_1152("a-input-number", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["COMLIPort", {
              initialValue: 5000,
              rules: [{
                required: !0
              }]
            }],
            expression: "['COMLIPort', {initialValue:5000, rules:[{required:true}]}]"
          }],
          staticStyle: {
            width: "100%"
          },
          attrs: {
            min: 1,
            max: 65535
          }
        })], 1)], 1) : v_1151._e(), 530 == v_1151.DeviceType && "serial" === v_1151.editComliTransport ? v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("comli.serialPort")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["COMLISerialPort", {
              rules: [{
                required: !0,
                whitespace: !0
              }]
            }],
            expression: "['COMLISerialPort', {rules:[{required:true, whitespace:true}]}]"
          }]
        })], 1)], 1) : v_1151._e(), 530 == v_1151.DeviceType && "serial" === v_1151.editComliTransport ? v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("comli.baudRate")
          }
        }, [v_1152("a-select", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["COMLIBaudRate", {
              initialValue: 9600
            }],
            expression: "['COMLIBaudRate', {initialValue:9600}]"
          }]
        }, v_1151._l([1200, 2400, 4800, 9600, 19200, 38400, 57600, 115200], function (arg_1241) {
          return v_1152("a-select-option", {
            key: arg_1241,
            attrs: {
              value: arg_1241
            }
          }, [v_1151._v(v_1151._s(arg_1241))]);
        }), 1)], 1)], 1) : v_1151._e(), 530 == v_1151.DeviceType && "serial" === v_1151.editComliTransport ? v_1152("a-col", {
          attrs: {
            span: 8
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("comli.dataBits")
          }
        }, [v_1152("a-input-number", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["COMLIDataBits", {
              initialValue: 8
            }],
            expression: "['COMLIDataBits', {initialValue:8}]"
          }],
          staticStyle: {
            width: "100%"
          },
          attrs: {
            min: 8,
            max: 8,
            disabled: ""
          }
        })], 1)], 1) : v_1151._e(), 530 == v_1151.DeviceType && "serial" === v_1151.editComliTransport ? v_1152("a-col", {
          attrs: {
            span: 8
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("comli.parity")
          }
        }, [v_1152("a-select", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["COMLIParity", {
              initialValue: "odd"
            }],
            expression: "['COMLIParity', {initialValue:'odd'}]"
          }]
        }, [v_1152("a-select-option", {
          attrs: {
            value: "none"
          }
        }, [v_1151._v("None")]), v_1152("a-select-option", {
          attrs: {
            value: "odd"
          }
        }, [v_1151._v("Odd")]), v_1152("a-select-option", {
          attrs: {
            value: "even"
          }
        }, [v_1151._v("Even")])], 1)], 1)], 1) : v_1151._e(), 530 == v_1151.DeviceType && "serial" === v_1151.editComliTransport ? v_1152("a-col", {
          attrs: {
            span: 8
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("comli.stopBits")
          }
        }, [v_1152("a-select", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["COMLIStopBits", {
              initialValue: "1"
            }],
            expression: "['COMLIStopBits', {initialValue:'1'}]"
          }]
        }, [v_1152("a-select-option", {
          attrs: {
            value: "1"
          }
        }, [v_1151._v("1")]), v_1152("a-select-option", {
          attrs: {
            value: "1.5"
          }
        }, [v_1151._v("1.5")]), v_1152("a-select-option", {
          attrs: {
            value: "2"
          }
        }, [v_1151._v("2")])], 1)], 1)], 1) : v_1151._e(), 530 == v_1151.DeviceType ? v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("comli.timeout")
          }
        }, [v_1152("a-input-number", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["COMLITimeout", {
              initialValue: 1000,
              rules: [{
                required: !0
              }]
            }],
            expression: "['COMLITimeout', {initialValue:1000, rules:[{required:true}]}]"
          }],
          staticStyle: {
            width: "100%"
          },
          attrs: {
            min: 100,
            max: 60000
          }
        })], 1)], 1) : v_1151._e(), 530 == v_1151.DeviceType ? v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("comli.retry")
          }
        }, [v_1152("a-input-number", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["COMLIRetry", {
              initialValue: 2,
              rules: [{
                required: !0
              }]
            }],
            expression: "['COMLIRetry', {initialValue:2, rules:[{required:true}]}]"
          }],
          staticStyle: {
            width: "100%"
          },
          attrs: {
            min: 0,
            max: 10
          }
        })], 1)], 1) : v_1151._e(), 530 == v_1151.DeviceType ? v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("comli.commandInterval")
          }
        }, [v_1152("a-input-number", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["COMLICommandInterval", {
              initialValue: 0,
              rules: [{
                required: !0
              }]
            }],
            expression: "['COMLICommandInterval', {initialValue:0, rules:[{required:true}]}]"
          }],
          staticStyle: {
            width: "100%"
          },
          attrs: {
            min: 0,
            max: 60000
          }
        })], 1)], 1) : v_1151._e(), 20 == v_1151.DeviceType ? v_1152("div", [v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("dataModel.SimS7Model.ClientID")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["ClientID", {
              rules: [{
                required: !0,
                message: v_1151.$t("dataModel.SimS7Model.ClientID"),
                whitespace: !0
              }]
            }],
            expression: "['ClientID', {rules: [{ required: true, message: $t('dataModel.SimS7Model.ClientID'), whitespace: true}]}]"
          }]
        })], 1)], 1)], 1) : v_1151._e(), 30 == v_1151.DeviceType ? v_1152("div", ["TCPServer" == v_1151.DLT645ConnectType ? v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", [v_1152("span", {
          attrs: {
            slot: "label"
          },
          slot: "label"
        }, [v_1151._v(" " + v_1151._s(v_1151.$t("device.RegisterPack")) + "\xA0 " + v_1151._s(v_1151.$t("device.RegisterPackByte")) + "\xA0 "), v_1152("span", {
          staticStyle: {
            cursor: "pointer"
          },
          on: {
            click: function (arg_1243) {
              return v_1151.copyFn(v_1151.RegisterPackByte);
            }
          }
        }, [v_1151._v(v_1151._s(v_1151.RegisterPackByte))])]), v_1152("a-input-number", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["RegisterPack", {
              rules: [{
                required: !0,
                message: v_1151.$t("device.RegisterPack")
              }]
            }],
            expression: "[\r\n                    'RegisterPack',\r\n                    {\r\n                      rules: [{ required: true, message: $t('device.RegisterPack') }],\r\n                    },\r\n                  ]"
          }],
          staticStyle: {
            width: "100%"
          },
          on: {
            change: function (arg_1245) {
              return v_1151.RegisterPack(arg_1245, 1);
            }
          }
        })], 1)], 1) : v_1151._e(), "TCPClient" == v_1151.DLT645ConnectType ? v_1152("div", [v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("dataModel.modbusModel.IpAddress")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["IPAddress", {
              rules: [{
                required: !0,
                message: v_1151.$t("dataModel.modbusModel.IpAddress"),
                whitespace: !0
              }]
            }],
            expression: "['IPAddress', {rules: [{ required: true, message: $t('dataModel.modbusModel.IpAddress'), whitespace: true}]}]"
          }],
          attrs: {
            autocomplete: "autocomplete"
          }
        })], 1)], 1), v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("dataModel.modbusModel.Port")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["Port", {
              rules: [{
                required: !0,
                message: v_1151.$t("dataModel.modbusModel.Port"),
                whitespace: !0
              }]
            }],
            expression: "['Port', {rules: [{ required: true, message: $t('dataModel.modbusModel.Port'), whitespace: true}]}]"
          }],
          attrs: {
            autocomplete: "autocomplete"
          }
        })], 1)], 1)], 1) : v_1151._e(), v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("device.packTime")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["packTime", {
              rules: [{
                required: !0,
                message: v_1151.$t("device.packTime")
              }]
            }],
            expression: "[\r\n                  'packTime',\r\n                  {\r\n                    rules: [{ required: true, message: $t('device.packTime') }],\r\n                  },\r\n                ]"
          }],
          staticStyle: {
            width: "100%"
          }
        })], 1)], 1), v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("dataModel.DLT645Model.ConnectAddress")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["ConnectAddress", {
              rules: [{
                required: !0,
                message: v_1151.$t("dataModel.DLT645Model.ConnectAddress"),
                whitespace: !0
              }]
            }],
            expression: "['ConnectAddress', {rules: [{ required: true, message: $t('dataModel.DLT645Model.ConnectAddress'), whitespace: true}]}]"
          }]
        })], 1)], 1), v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("dataModel.DLT645Model.OperatorCode")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["OperatorCode", {
              rules: [{
                required: !0,
                message: v_1151.$t("dataModel.DLT645Model.OperatorCode"),
                whitespace: !0
              }]
            }],
            expression: "['OperatorCode', {rules: [{ required: true, message: $t('dataModel.DLT645Model.OperatorCode'), whitespace: true}]}]"
          }]
        })], 1)], 1), v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("dataModel.DLT645Model.Password")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["Password", {
              rules: [{
                required: !0,
                message: v_1151.$t("dataModel.DLT645Model.Password"),
                whitespace: !0
              }]
            }],
            expression: "['Password', {rules: [{ required: true, message: $t('dataModel.DLT645Model.Password'), whitespace: true}]}]"
          }]
        })], 1)], 1), v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("dataModel.DLT645Model.BeforeCode")
          }
        }, [v_1152("a-select", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["BeforeCode", {
              rules: [{
                required: !0,
                message: v_1151.$t("dataModel.DLT645Model.BeforeCode"),
                whitespace: !0
              }]
            }],
            expression: "['BeforeCode', {rules: [{ required: true, message: $t('dataModel.DLT645Model.BeforeCode'), whitespace: true}]}]"
          }]
        }, [v_1152("a-select-option", {
          attrs: {
            value: "1"
          }
        }, [v_1151._v(v_1151._s(v_1151.$t("dataModel.DLT645Model.Enable")))]), v_1152("a-select-option", {
          attrs: {
            value: "0"
          }
        }, [v_1151._v(v_1151._s(v_1151.$t("dataModel.DLT645Model.Disable")))])], 1)], 1)], 1)], 1) : v_1151._e(), 40 == v_1151.DeviceType ? v_1152("div", [v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("dataModel.modbusModel.IpAddress")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["IPAddress", {
              rules: [{
                required: !0,
                message: v_1151.$t("dataModel.modbusModel.IpAddress"),
                whitespace: !0
              }]
            }],
            expression: "['IPAddress', {rules: [{ required: true, message: $t('dataModel.modbusModel.IpAddress'), whitespace: true}]}]"
          }],
          attrs: {
            autocomplete: "autocomplete"
          }
        })], 1)], 1), v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("dataModel.modbusModel.Port")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["Port", {
              rules: [{
                required: !0,
                message: v_1151.$t("dataModel.modbusModel.Port"),
                whitespace: !0
              }]
            }],
            expression: "['Port', {rules: [{ required: true, message: $t('dataModel.modbusModel.Port'), whitespace: true}]}]"
          }],
          attrs: {
            autocomplete: "autocomplete"
          }
        })], 1)], 1), v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("dataModel.IEC104Model.DeviceAddress")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["DeviceAddress", {
              rules: [{
                required: !0,
                message: v_1151.$t("dataModel.IEC104Model.DeviceAddress"),
                whitespace: !0
              }]
            }],
            expression: "['DeviceAddress', {rules: [{ required: true, message: $t('dataModel.IEC104Model.DeviceAddress'), whitespace: true}]}]"
          }],
          attrs: {
            autocomplete: "autocomplete"
          }
        })], 1)], 1)], 1) : v_1151._e(), 350 == v_1151.DeviceType ? v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("device.IEC61850EndPoint")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["IEC61850EndPoint", {
              rules: [{
                required: !0,
                message: v_1151.$t("device.IEC61850EndPoint"),
                whitespace: !0
              }]
            }],
            expression: "['IEC61850EndPoint', {rules: [{ required: true, message: $t('device.IEC61850EndPoint'), whitespace: true}]}]"
          }]
        })], 1)], 1) : v_1151._e(), 350 == v_1151.DeviceType ? v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("dataModel.modbusModel.Port")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["IEC61850Port", {
              rules: [{
                required: !0,
                message: v_1151.$t("dataModel.modbusModel.Port"),
                whitespace: !0
              }]
            }],
            expression: "['IEC61850Port', {rules: [{ required: true, message: $t('dataModel.modbusModel.Port'), whitespace: true}]}]"
          }],
          attrs: {
            autocomplete: "autocomplete"
          }
        })], 1)], 1) : v_1151._e(), 470 == v_1151.DeviceType ? v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("device.HJ212DeviceSN")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["HJ212DeviceSN", {
              rules: [{
                required: !0,
                message: v_1151.$t("device.HJ212DeviceSN"),
                whitespace: !0
              }]
            }],
            expression: "['HJ212DeviceSN', {rules: [{ required: true, message: $t('device.HJ212DeviceSN'), whitespace: true}]}]"
          }]
        })], 1)], 1) : v_1151._e(), 470 == v_1151.DeviceType ? v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("device.HJ212PW")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["HJ212PW", {
              rules: [{
                required: !0,
                message: v_1151.$t("device.HJ212PW"),
                whitespace: !0
              }]
            }],
            expression: "['HJ212PW', {rules: [{ required: true, message: $t('device.HJ212PW'), whitespace: true}]}]"
          }],
          attrs: {
            autocomplete: "autocomplete"
          }
        })], 1)], 1) : v_1151._e(), 531 == v_1151.DeviceType ? v_1152("div", [v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("device.SL651StationCode")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["SL651StationCode", {
              initialValue: "0010100001",
              rules: [{
                required: !1,
                message: v_1151.$t("device.SL651StationCode"),
                whitespace: !0
              }]
            }],
            expression: "['SL651StationCode', {initialValue:'0010100001', rules: [{ required: false, message: $t('device.SL651StationCode'), whitespace: true}]}]"
          }],
          attrs: {
            placeholder: "10位遥测站地址，留空则接收所有站码"
          }
        })], 1)], 1), v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("device.SL651Password")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["SL651Password", {
              initialValue: "",
              rules: [{
                required: !1,
                whitespace: !0
              }]
            }],
            expression: "['SL651Password', {initialValue:'', rules: [{ required: false, whitespace: true}]}]"
          }],
          attrs: {
            placeholder: "4位HEX，留空则不校验"
          }
        })], 1)], 1), v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("device.SL651CenterAddr")
          }
        }, [v_1152("a-input-number", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["SL651CenterAddr", {
              initialValue: 1
            }],
            expression: "['SL651CenterAddr', {initialValue:1}]"
          }],
          staticStyle: {
            width: "100%"
          },
          attrs: {
            min: 1,
            max: 255,
            placeholder: "默认1"
          }
        })], 1)], 1)], 1) : v_1151._e(), 490 == v_1151.DeviceType ? v_1152("div", ["TCPServer" == v_1151.CJT188ConnectType ? v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", [v_1152("span", {
          attrs: {
            slot: "label"
          },
          slot: "label"
        }, [v_1151._v(" " + v_1151._s(v_1151.$t("device.RegisterPack")) + "\xA0 " + v_1151._s(v_1151.$t("device.RegisterPackByte")) + "\xA0 "), v_1152("span", {
          staticStyle: {
            cursor: "pointer"
          },
          on: {
            click: function (arg_1247) {
              return v_1151.copyFn(v_1151.RegisterPackByte);
            }
          }
        }, [v_1151._v(v_1151._s(v_1151.RegisterPackByte))])]), v_1152("a-input-number", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["RegisterPack", {
              rules: [{
                required: !0,
                message: v_1151.$t("device.RegisterPack")
              }]
            }],
            expression: "[\r\n                    'RegisterPack',\r\n                    {\r\n                      rules: [{ required: true, message: $t('device.RegisterPack') }],\r\n                    },\r\n                  ]"
          }],
          staticStyle: {
            width: "100%"
          },
          on: {
            change: function (arg_1249) {
              return v_1151.RegisterPack(arg_1249, 1);
            }
          }
        })], 1)], 1) : v_1151._e(), "TCPClient" == v_1151.CJT188ConnectType ? v_1152("div", [v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("dataModel.modbusModel.IpAddress")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["IPAddress", {
              rules: [{
                required: !0,
                message: v_1151.$t("dataModel.modbusModel.IpAddress"),
                whitespace: !0
              }]
            }],
            expression: "['IPAddress', {rules: [{ required: true, message: $t('dataModel.modbusModel.IpAddress'), whitespace: true}]}]"
          }],
          attrs: {
            autocomplete: "autocomplete"
          }
        })], 1)], 1), v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("dataModel.modbusModel.Port")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["Port", {
              rules: [{
                required: !0,
                message: v_1151.$t("dataModel.modbusModel.Port"),
                whitespace: !0
              }]
            }],
            expression: "['Port', {rules: [{ required: true, message: $t('dataModel.modbusModel.Port'), whitespace: true}]}]"
          }],
          attrs: {
            autocomplete: "autocomplete"
          }
        })], 1)], 1)], 1) : v_1151._e(), v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("dataModel.DLT645Model.ConnectAddress")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["ConnectAddress", {
              rules: [{
                required: !0,
                message: v_1151.$t("dataModel.DLT645Model.ConnectAddress"),
                whitespace: !0
              }]
            }],
            expression: "['ConnectAddress', {rules: [{ required: true, message: $t('dataModel.DLT645Model.ConnectAddress'), whitespace: true}]}]"
          }]
        })], 1)], 1)], 1) : v_1151._e(), 500 == v_1151.DeviceType ? v_1152("div", [v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("dataModel.modbusModel.IpAddress")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["BACnetIPAddress", {
              rules: [{
                required: !0,
                message: v_1151.$t("dataModel.modbusModel.IpAddress"),
                whitespace: !0
              }]
            }],
            expression: "['BACnetIPAddress', {rules: [{ required: true, message: $t('dataModel.modbusModel.IpAddress'), whitespace: true}]}]"
          }],
          attrs: {
            autocomplete: "autocomplete"
          }
        })], 1)], 1), v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("dataModel.modbusModel.Port")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["BACnetPort", {
              rules: [{
                required: !0,
                message: v_1151.$t("dataModel.modbusModel.Port"),
                whitespace: !0
              }]
            }],
            expression: "['BACnetPort', {rules: [{ required: true, message: $t('dataModel.modbusModel.Port'), whitespace: true}]}]"
          }],
          attrs: {
            autocomplete: "autocomplete"
          }
        })], 1)], 1)], 1) : v_1151._e(), 540 == v_1151.DeviceType ? v_1152("div", [v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("SystemParams.GB28181Server.DeviceID")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["GBDeviceId"],
            expression: "['GBDeviceId']"
          }],
          attrs: {
            disabled: ""
          }
        })], 1)], 1), v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("SystemParams.GB28181Server.ChannelStream")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["GBChannelId"],
            expression: "['GBChannelId']"
          }],
          attrs: {
            disabled: ""
          }
        })], 1)], 1)], 1) : v_1151._e(), 20 != v_1151.DeviceType ? v_1152("div", [25 != v_1151.DeviceType ? v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("dataModel.TimeOut")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["timeout", {
              rules: [{
                required: !0,
                message: v_1151.$t("dataModel.TimeOut"),
                whitespace: !0
              }]
            }],
            expression: "['timeout', {rules: [{ required: true, message: $t('dataModel.TimeOut'), whitespace: true}]}]"
          }]
        })], 1)], 1) : v_1151._e(), v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("dataModel.FailedTimes")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["failedTimes", {
              rules: [{
                required: !0,
                message: v_1151.$t("dataModel.FailedTimes"),
                whitespace: !0
              }]
            }],
            expression: "['failedTimes', {rules: [{ required: true, message: $t('dataModel.FailedTimes'), whitespace: true}]}]"
          }]
        })], 1)], 1), v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [5 != v_1151.DeviceType ? v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("dataModel.Interval")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["interval", {
              rules: [{
                required: !0,
                message: v_1151.$t("dataModel.Interval"),
                whitespace: !0
              }]
            }],
            expression: "['interval', {rules: [{ required: true, message: $t('dataModel.Interval'), whitespace: true}]}]"
          }]
        })], 1) : v_1151._e()], 1)], 1) : v_1151._e(), v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("dataModel.offlineClear")
          }
        }, [v_1152("a-select", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["offlineClear", {
              rules: [{
                required: !0,
                message: v_1151.$t("dataModel.offlineClear")
              }],
              initialValue: "2"
            }],
            expression: "[\r\n                  'offlineClear',\r\n                  {\r\n                    rules: [{ required: true, message: $t('dataModel.offlineClear') }],\r\n                    initialValue: '2'\r\n                  },\r\n                ]"
          }]
        }, [v_1152("a-select-option", {
          attrs: {
            value: "1"
          }
        }, [v_1151._v(" " + v_1151._s(v_1151.$t("dataModel.offlineClearIs")) + " ")]), v_1152("a-select-option", {
          attrs: {
            value: "2"
          }
        }, [v_1151._v(" " + v_1151._s(v_1151.$t("dataModel.offlineClearNo")) + " ")])], 1)], 1)], 1), v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("dataModel.offlineClearDefault")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["offlineDefaultValue", {
              initialValue: "0",
              rules: [{
                required: !0,
                message: v_1151.$t("dataModel.offlineClearDefault"),
                whitespace: !0
              }]
            }],
            expression: "['offlineDefaultValue', {initialValue:'0',rules: [{ required: true, message: $t('dataModel.offlineClearDefault'), whitespace: true}]}]"
          }]
        })], 1)], 1), v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("dataModel.longitude")
          }
        }, [v_1152("a-input", {
          on: {
            dblclick: function (arg_1251) {
              v_1151.mapVisible = !0;
            }
          },
          model: {
            value: v_1151.longitude,
            callback: function (arg_1253) {
              v_1151.longitude = arg_1253;
            },
            expression: "longitude"
          }
        })], 1)], 1), v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("dataModel.latitude")
          }
        }, [v_1152("a-input", {
          on: {
            dblclick: function (arg_1255) {
              v_1151.mapVisible = !0;
            }
          },
          model: {
            value: v_1151.latitude,
            callback: function (arg_1257) {
              v_1151.latitude = arg_1257;
            },
            expression: "latitude"
          }
        })], 1)], 1)], 1)], 1) : 0 == v_1151.editType ? v_1152("div", {
          directives: [{
            name: "auth",
            rawName: "v-auth:role",
            value: "edit",
            expression: "`edit`",
            arg: "role"
          }]
        }, [v_1152("a-row", {
          attrs: {
            gutter: 16
          }
        }, [v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("monitor.ZoneName")
          }
        }, [v_1152("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["name", {
              rules: [{
                required: !0,
                message: v_1151.$t("monitor.ZoneName")
              }]
            }],
            expression: "[\r\n                  'name',\r\n                  {\r\n                    rules: [{ required: true, message: $t('monitor.ZoneName') }],\r\n                  },\r\n                ]"
          }]
        })], 1)], 1), v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("device.deviceConfigurationModelName")
          }
        }, [v_1152("a-select", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["configurationModel", {
              rules: [{
                required: !1,
                message: v_1151.$t("device.deviceConfigurationModelName")
              }]
            }],
            expression: "[\r\n                  'configurationModel',\r\n                  {\r\n                    rules: [{ required: false, message: $t('device.deviceConfigurationModelName') }],\r\n                  },\r\n                ]"
          }],
          attrs: {
            disabled: v_1151.edit,
            allowClear: ""
          }
        }, v_1151._l(v_1151.configurationModel, function (arg_1259, arg_1260) {
          return v_1152("a-select-option", {
            key: arg_1260,
            attrs: {
              value: arg_1259.uuid
            }
          }, [v_1151._v(" " + v_1151._s(arg_1259.name) + " ")]);
        }), 1)], 1)], 1), v_1152("a-col", {
          attrs: {
            span: 12
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("device.deviceConfigurationPageName")
          }
        }, [v_1152("a-select", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["configurationPageUUID", {
              rules: [{
                required: !1,
                message: v_1151.$t("device.deviceConfigurationPageName")
              }]
            }],
            expression: "[\r\n                  'configurationPageUUID',\r\n                  {\r\n                    rules: [{ required: false, message: $t('device.deviceConfigurationPageName') }],\r\n                  },\r\n                ]"
          }],
          attrs: {
            disabled: v_1151.edit,
            allowClear: ""
          }
        }, v_1151._l(v_1151.displayPageList, function (arg_1263, arg_1264) {
          return v_1152("a-select-option", {
            key: arg_1264,
            attrs: {
              value: arg_1263.value
            }
          }, [v_1151._v(" " + v_1151._s(arg_1263.label) + " ")]);
        }), 1)], 1)], 1)], 1)], 1) : v_1151._e(), v_1152("a-row", {
          directives: [{
            name: "auth",
            rawName: "v-auth:role",
            value: "edit",
            expression: "`edit`",
            arg: "role"
          }],
          attrs: {
            gutter: 16
          }
        }, [v_1152("a-col", {
          attrs: {
            span: 24
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("device.deviceDec")
          }
        }, [v_1152("a-textarea", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["description", {
              rules: [{
                required: !1,
                message: v_1151.$t("device.deviceDec")
              }]
            }],
            expression: "[\r\n                  'description',\r\n                  {\r\n                    rules: [{ required: false, message: $t('device.deviceDec') }],\r\n                  },\r\n                ]"
          }],
          attrs: {
            rows: 4
          }
        })], 1)], 1)], 1), v_1152("a-form-item", {
          staticStyle: {
            "margin-top": "24px"
          },
          attrs: {
            wrapperCol: {
              span: 10,
              offset: 7
            }
          }
        }, [v_1152("a-button", {
          directives: [{
            name: "auth",
            rawName: "v-auth:role",
            value: "edit",
            expression: "`edit`",
            arg: "role"
          }],
          attrs: {
            type: "primary",
            htmlType: "submit"
          },
          on: {
            click: v_1151.editDeviceOrZone
          }
        }, [v_1151._v(v_1151._s(v_1151.$t("dataModel.edit")))]), !v_1151.editIsDevice || 25 != v_1151.DeviceType && 520 != v_1151.DeviceType && 530 != v_1151.DeviceType ? v_1151._e() : v_1152("a-button", {
          directives: [{
            name: "auth",
            rawName: "v-auth:role",
            value: "edit",
            expression: "`edit`",
            arg: "role"
          }],
          staticStyle: {
            "margin-left": "8px"
          },
          attrs: {
            icon: "api",
            loading: v_1151.isTesting
          },
          on: {
            click: function (arg_1267) {
              return v_1151.testProtocolConnection(!0);
            }
          }
        }, [v_1151._v(" " + v_1151._s(v_1151.$t("device.TestConnect")) + " ")]), v_1152("a-popconfirm", {
          directives: [{
            name: "auth",
            rawName: "v-auth:role",
            value: "delete",
            expression: "`delete`",
            arg: "role"
          }],
          attrs: {
            title: v_1151.$t("dataModel.deleteConfirm")
          },
          on: {
            confirm: function (arg_1269) {
              return v_1151.deleteRecord(v_1151.editUuid, 1);
            }
          }
        }, [v_1152("a-button", {
          staticStyle: {
            "margin-left": "8px"
          },
          attrs: {
            type: "danger"
          }
        }, [v_1151._v(v_1151._s(v_1151.$t("dataModel.delete")))])], 1), v_1152("a-button", {
          staticStyle: {
            "margin-left": "8px"
          },
          on: {
            click: function (arg_1271) {
              return v_1151.backZoneList();
            }
          }
        }, [v_1151._v(v_1151._s(v_1151.$t("dataModel.back")))])], 1)], 1)], 1) : v_1151._e() : v_1152("a-table", {
          attrs: {
            loading: !1,
            rowKey: "no",
            "row-selection": v_1151.rowSelection,
            pagination: v_1151.pagination,
            columns: v_1151.columns,
            "data-source": v_1151.tableDataSource
          },
          scopedSlots: v_1151._u([{
            key: "nodeType",
            fn: function (arg_1273) {
              return v_1152("span", {}, [0 == arg_1273 ? v_1152("div", {
                staticStyle: {
                  color: "#FFCC00"
                }
              }, [v_1151._v(" " + v_1151._s(v_1151.$t("monitor.ZoneType")) + " ")]) : 1 == arg_1273 ? v_1152("div", {
                staticStyle: {
                  color: "#990000"
                }
              }, [v_1151._v(" " + v_1151._s(v_1151.$t("monitor.DeivceType")) + " ")]) : v_1151._e()]);
            }
          }, {
            key: "deviceType",
            fn: function (arg_1275, arg_1276) {
              return v_1152("span", {}, [1 == arg_1276.nodeType ? v_1152("div", v_1151._l(v_1151.supportDeviceList, function (arg_1279) {
                return v_1152("div", {
                  key: arg_1279.type
                }, [arg_1279.type == arg_1275 ? v_1152("div", [v_1151._v(" " + v_1151._s(v_1151.$t(arg_1279.name)))]) : v_1151._e()]);
              }), 0) : v_1152("div", [v_1151._v("-")])]);
            }
          }, {
            key: "Status",
            fn: function (arg_1281, arg_1282) {
              return v_1152("span", {}, [1 == arg_1282.nodeType ? v_1152("div", {
                staticStyle: {
                  color: "grey"
                }
              }, [0 == arg_1281 ? v_1152("div", {
                staticStyle: {
                  color: "grey"
                }
              }, [v_1151._v(" " + v_1151._s(v_1151.$t("monitor.Offline")) + " ")]) : 1 == arg_1281 ? v_1152("div", {
                staticStyle: {
                  color: "green"
                }
              }, [v_1151._v(" " + v_1151._s(v_1151.$t("monitor.Online")) + " ")]) : 2 == arg_1281 ? v_1152("div", {
                staticStyle: {
                  color: "#e60927"
                }
              }, [v_1151._v(" " + v_1151._s(v_1151.$t("monitor.NonActivated")) + " ")]) : 3 == arg_1281 ? v_1152("div", {
                staticStyle: {
                  color: "#e60927"
                }
              }, [v_1151._v(" " + v_1151._s(v_1151.$t("monitor.deviceStop")) + " ")]) : v_1151._e()]) : v_1152("div", [v_1151._v(" - ")])]);
            }
          }, {
            key: "action",
            fn: function (arg_1285, arg_1286) {
              return v_1152("div", {}, [v_1152("a", {
                directives: [{
                  name: "auth",
                  rawName: "v-auth:role",
                  value: "edit",
                  expression: "`edit`",
                  arg: "role"
                }],
                staticStyle: {
                  cursor: "pointer",
                  color: "#13C2C2"
                },
                attrs: {
                  type: "link"
                },
                on: {
                  click: function (arg_1289) {
                    return v_1151.goToEdit(arg_1286.extra);
                  }
                }
              }, [v_1152("a-icon", {
                attrs: {
                  type: "edit"
                }
              }), v_1152("span", {
                staticStyle: {
                  "margin-left": "2px"
                }
              }, [v_1151._v(v_1151._s(v_1151.$t("monitor.nodeEdit")))])], 1), v_1152("a-divider", {
                attrs: {
                  type: "vertical"
                }
              }), 1 == arg_1286.nodeType ? v_1152("a", {
                directives: [{
                  name: "auth",
                  rawName: "v-auth:role",
                  value: "edit",
                  expression: "`edit`",
                  arg: "role"
                }],
                staticStyle: {
                  cursor: "pointer",
                  color: "#13C2C2"
                },
                attrs: {
                  type: "link"
                },
                on: {
                  click: function (arg_1291) {
                    return v_1151.goToCopy(arg_1286.extra);
                  }
                }
              }, [v_1152("a-icon", {
                attrs: {
                  type: "copy"
                }
              }), v_1151._v(" "), v_1152("span", {
                staticStyle: {
                  "margin-left": "2px"
                }
              }, [v_1151._v(v_1151._s(v_1151.$t("monitor.nodeCopy")) + " ")])], 1) : v_1151._e(), 1 == arg_1286.nodeType || 0 != arg_1286.extra.pid ? v_1152("a-popconfirm", {
                directives: [{
                  name: "auth",
                  rawName: "v-auth:role",
                  value: "delete",
                  expression: "`delete`",
                  arg: "role"
                }],
                attrs: {
                  title: v_1151.$t("dataModel.deleteConfirm")
                },
                on: {
                  confirm: function (arg_1293) {
                    return v_1151.deleteRecord(arg_1286.key, arg_1286.nodeType);
                  }
                }
              }, [v_1152("a-divider", {
                attrs: {
                  type: "vertical"
                }
              }), v_1151._v(" "), v_1152("a-icon", {
                staticStyle: {
                  color: "red"
                },
                attrs: {
                  slot: "icon",
                  type: "question-circle-o"
                },
                slot: "icon"
              }), v_1152("a-icon", {
                attrs: {
                  type: "delete",
                  theme: "twoTone",
                  "two-tone-color": "#eb2f96"
                }
              }), v_1152("a", {
                staticStyle: {
                  color: "#eb2f96"
                }
              }, [v_1151._v(v_1151._s(v_1151.$t("dataModel.delete")))]), v_1151._v(" "), v_1152("a-divider", {
                attrs: {
                  type: "vertical"
                }
              })], 1) : v_1151._e(), arg_1286.IsEnable && 1 == arg_1286.nodeType && 480 != arg_1286.deviceType ? v_1152("a-popconfirm", {
                directives: [{
                  name: "auth",
                  rawName: "v-auth:role",
                  value: "edit",
                  expression: "`edit`",
                  arg: "role"
                }],
                attrs: {
                  title: v_1151.$t("monitor.StopDeviceTips"),
                  "ok-text": v_1151.$t("component.systemImageModel.delImageYes"),
                  "cancel-text": v_1151.$t("component.systemImageModel.delImageNo")
                },
                on: {
                  confirm: function (arg_1295) {
                    return v_1151.SetDeviceEnable(!1, arg_1286.extra.uuid, arg_1286.deviceType, arg_1286.nodeName);
                  }
                }
              }, [v_1152("a", {
                staticStyle: {
                  cursor: "pointer",
                  color: "#d73165"
                },
                attrs: {
                  type: "link"
                }
              }, [v_1152("a-icon", {
                attrs: {
                  type: "stop"
                }
              }), v_1152("span", {
                staticStyle: {
                  "margin-left": "2px"
                }
              }, [v_1151._v(v_1151._s(v_1151.$t("monitor.NodeStop")))])], 1)]) : v_1151._e(), arg_1286.IsEnable || 1 != arg_1286.nodeType || 480 == arg_1286.deviceType ? v_1151._e() : v_1152("a", {
                directives: [{
                  name: "auth",
                  rawName: "v-auth:role",
                  value: "edit",
                  expression: "`edit`",
                  arg: "role"
                }],
                staticStyle: {
                  cursor: "pointer",
                  color: "#F4A460"
                },
                attrs: {
                  type: "link"
                },
                on: {
                  click: function (arg_1297) {
                    return v_1151.SetDeviceEnable(!0, arg_1286.extra.uuid, arg_1286.deviceType, arg_1286.nodeName);
                  }
                }
              }, [v_1152("a-icon", {
                attrs: {
                  type: "caret-right"
                }
              }), v_1152("span", {
                staticStyle: {
                  "margin-left": "2px"
                }
              }, [v_1151._v(v_1151._s(v_1151.$t("monitor.NodeStart")))])], 1)], 1);
            }
          }], null, !1, 3835461514)
        }, [v_1151._l(v_1151.columns, function (arg_1299, arg_1300) {
          return v_1152("template", {
            slot: arg_1299.slotName
          }, [v_1152("span", {
            key: arg_1300
          }, [v_1151._v(v_1151._s(v_1151.$t(arg_1299.slotName)))])]);
        })], 2)], 1)], 1)], 1)], 1), v_1152("a-modal", {
          directives: [{
            name: "drag-modal",
            rawName: "v-drag-modal"
          }],
          attrs: {
            title: v_1151.$t("status.tooltipPickCoordinates"),
            footer: null,
            zIndex: 999999
          },
          model: {
            value: v_1151.mapVisible,
            callback: function (arg_1303) {
              v_1151.mapVisible = arg_1303;
            },
            expression: "mapVisible"
          }
        }, [v_1152("baidu-map", {
          staticStyle: {
            display: "flex",
            "flex-direction": "column-reverse"
          },
          attrs: {
            id: "allmap",
            ak: v_1151.baiduAk,
            "scroll-wheel-zoom": !0
          },
          on: {
            ready: v_1151.mapReady,
            click: v_1151.getLocation
          }
        }, [v_1152("div", {
          staticStyle: {
            display: "flex",
            "justify-content": "center",
            margin: "15px"
          }
        }, [v_1152("bm-auto-complete", {
          attrs: {
            sugStyle: {
              zIndex: 999999
            }
          },
          model: {
            value: v_1151.searchJingwei,
            callback: function (arg_1305) {
              v_1151.searchJingwei = arg_1305;
            },
            expression: "searchJingwei"
          }
        }, [v_1152("a-input", {
          staticStyle: {
            width: "300px",
            "margin-right": "15px"
          },
          attrs: {
            placeholder: v_1151.$t("status.placeholderInputAddress")
          },
          model: {
            value: v_1151.searchJingwei,
            callback: function (arg_1307) {
              v_1151.searchJingwei = arg_1307;
            },
            expression: "searchJingwei"
          }
        })], 1), v_1152("a-button", {
          attrs: {
            type: "primary"
          },
          on: {
            click: v_1151.getBaiduMapPoint
          }
        }, [v_1151._v(v_1151._s(v_1151.$t("status.search")))])], 1), v_1152("bm-map-type", {
          attrs: {
            "map-types": ["BMAP_NORMAL_MAP", "BMAP_HYBRID_MAP"],
            anchor: "BMAP_ANCHOR_TOP_LEFT"
          }
        }), v_1151.infoWindowShow ? v_1152("bm-marker", {
          attrs: {
            position: {
              lng: v_1151.longitude,
              lat: v_1151.latitude
            }
          }
        }, [v_1152("bm-label", {
          attrs: {
            content: "",
            labelStyle: {
              color: "red",
              fontSize: "24px"
            },
            offset: {
              width: -35,
              height: 30
            }
          }
        })], 1) : v_1151._e(), v_1152("bm-info-window", {
          attrs: {
            position: {
              lng: v_1151.longitude,
              lat: v_1151.latitude
            },
            show: v_1151.infoWindowShow
          },
          on: {
            clickclose: v_1151.infoWindowClose
          }
        }, [v_1152("p", [v_1151._v(v_1151._s(v_1151.$t("dataModel.latitude")) + ":" + v_1151._s(v_1151.latitude))]), v_1152("p", [v_1151._v(v_1151._s(v_1151.$t("dataModel.longitude")) + ":" + v_1151._s(v_1151.longitude))])])], 1)], 1), v_1152("a-modal", {
          attrs: {
            title: v_1151.$t("monitor.nodeCopyTitle"),
            visible: v_1151.CopyVisible
          },
          on: {
            ok: v_1151.CopyHandleOk,
            cancel: function (arg_1309) {
              v_1151.CopyVisible = !1;
            }
          }
        }, [v_1152("a-form", {
          attrs: {
            form: v_1151.form,
            "label-col": {
              span: 5
            },
            "wrapper-col": {
              span: 12
            }
          }
        }, [v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("monitor.nodeCopyNumber")
          }
        }, [v_1152("a-input-number", {
          staticStyle: {
            width: "100%"
          },
          attrs: {
            min: 1,
            max: 100
          },
          model: {
            value: v_1151.CopyNumber,
            callback: function (arg_1311) {
              v_1151.CopyNumber = arg_1311;
            },
            expression: "CopyNumber"
          }
        })], 1), v_1152("a-form-item", {
          attrs: {
            label: v_1151.$t("monitor.nodeCopyType")
          }
        }, [v_1152("a-select", {
          attrs: {
            disabled: !0
          },
          model: {
            value: v_1151.CopyDeviceType,
            callback: function (arg_1313) {
              v_1151.CopyDeviceType = arg_1313;
            },
            expression: "CopyDeviceType"
          }
        }, v_1151._l(v_1151.supportDeviceList, function (arg_1315, arg_1316) {
          return v_1152("a-select-option", {
            key: arg_1316,
            attrs: {
              value: arg_1315.type
            }
          }, [v_1151._v(" " + v_1151._s(v_1151.$t(arg_1315.name)) + " ")]);
        }), 1)], 1)], 1)], 1)], 1);
      }, [], !1, null, "2e17f43e", null);
    arg_598.default = v_614.exports;
  },
  c56c3: function (arg_1319, arg_1320, arg_1321) {
    'use strict';

    arg_1321("1238");
  },
  ea78: function (arg_1325, arg_1326, arg_1327) {
    'use strict';

    arg_1327.d(arg_1326, "f", function () {
      return v_1331;
    }), arg_1327.d(arg_1326, "g", function () {
      return v_1332;
    }), arg_1327.d(arg_1326, "h", function () {
      return v_1333;
    }), arg_1327.d(arg_1326, "i", function () {
      return v_1334;
    }), arg_1327.d(arg_1326, "a", function () {
      return v_1335;
    }), arg_1327.d(arg_1326, "b", function () {
      return v_1336;
    }), arg_1327.d(arg_1326, "c", function () {
      return v_1337;
    }), arg_1327.d(arg_1326, "e", function () {
      return v_1338;
    }), arg_1327.d(arg_1326, "d", function () {
      return v_1339;
    });
    var v_1328 = arg_1327("5530"),
      v_1329 = (arg_1327("99af"), arg_1327("7424")),
      v_1330 = arg_1327("b775"),
      v_1331 = function (arg_1355) {
        return Object(v_1330.g)(v_1329.FINS_MODEL_ADD, v_1330.b.POST, arg_1355);
      },
      v_1332 = function (arg_1357) {
        return Object(v_1330.g)(v_1329.FINS_MODEL_DEL, v_1330.b.POST, arg_1357);
      },
      v_1333 = function (arg_1359) {
        return Object(v_1330.g)(v_1329.FINS_MODEL_EDIT, v_1330.b.POST, arg_1359);
      },
      v_1334 = function (arg_1361) {
        return Object(v_1330.g)(v_1329.FINS_MODEL_LIST, v_1330.b.POST, arg_1361);
      },
      v_1335 = function (arg_1363) {
        return Object(v_1330.g)(v_1329.FINS_DATA_ADD, v_1330.b.POST, arg_1363);
      },
      v_1336 = function (arg_1365) {
        return Object(v_1330.g)(v_1329.FINS_DATA_DEL, v_1330.b.POST, arg_1365);
      },
      v_1337 = function (arg_1367) {
        return Object(v_1330.g)(v_1329.FINS_DATA_EDIT, v_1330.b.POST, arg_1367);
      },
      v_1338 = function (arg_1369) {
        return Object(v_1330.g)(v_1329.FINS_DATA_LIST, v_1330.b.POST, arg_1369);
      },
      v_1339 = function (arg_1371, arg_1372) {
        var v_1373 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        return Object(v_1330.g)("".concat(v_1329.FINS_DATA_IMPORT, "/").concat(encodeURIComponent(arg_1371)), v_1330.b.POST, arg_1372, Object(v_1328.a)({
          timeout: 120000
        }, v_1373));
      };
  }
}]);
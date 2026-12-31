(window.webpackJsonp = window.webpackJsonp || []).push([["chunk-15063817"], {
  "29b4": function (arg_1, arg_2, arg_3) {},
  bb397: function (arg_7, arg_8, arg_9) {
    'use strict';

    arg_9.r(arg_8), arg_9("b0c0");
    var v_10 = arg_9("c7eb"),
      v_11 = arg_9("1da1"),
      v_12 = (arg_9("99af"), arg_9("4de4"), arg_9("14d9"), arg_9("fb6a"), arg_9("a9e3"), arg_9("d3b7"), arg_9("ac1f"), arg_9("5319"), arg_9("498a"), arg_9("0643"), arg_9("2382"), arg_9("4e3e"), arg_9("9a9a"), arg_9("159b"), arg_9("600d")),
      v_13 = arg_9("3d15"),
      v_14 = arg_9("c1df"),
      v_15 = arg_9.n(v_14),
      v_16 = arg_9("cf45"),
      v_17 = arg_9("e39e"),
      v_18 = {
        name: "CurrentAlarm",
        i18n: arg_9("89fe"),
        components: {},
        data: function () {
          var v_35 = this;
          return {
            dataZ: [],
            valueData: "",
            treePageSize: 100,
            scrollPage: 1,
            frontDataZ: [],
            pagination: {
              pageSize: 15,
              showSizeChanger: !0
            },
            loadExecl: null,
            isLoadExecl: !1,
            exportName: "",
            json_fields_cn: {
              "名称": {
                field: "AlarmName",
                callback: function (arg_37) {
                  return v_35.$t(arg_37);
                }
              },
              "设备": "DeviceName",
              "告警显示": {
                field: "AlarmMessage",
                callback: function (arg_39) {
                  return v_35.$t(arg_39);
                }
              },
              "告警时间": {
                field: "HappenTime",
                callback: function (arg_41) {
                  return Object(v_16.a)(arg_41, "yyyy-MM-dd hh:mm:ss");
                }
              },
              "告警等级": {
                field: "alarmLevel",
                callback: function (arg_43) {
                  return v_35.levelText(arg_43);
                }
              }
            },
            json_fields_en: {
              AlarmName: {
                field: "AlarmName",
                callback: function (arg_45) {
                  return v_35.$t(arg_45);
                }
              },
              DeviceName: "DeviceName",
              AlarmMessage: {
                field: "AlarmMessage",
                callback: function (arg_47) {
                  return v_35.$t(arg_47);
                }
              },
              HappenTime: {
                field: "HappenTime",
                callback: function (arg_49) {
                  return Object(v_16.a)(arg_49, "yyyy-MM-dd hh:mm:ss");
                }
              },
              AlarmLevel: {
                field: "alarmLevel",
                callback: function (arg_51) {
                  return v_35.levelText(arg_51);
                }
              }
            },
            json_fields: {},
            json_meta: [[{
              " key ": " charset ",
              " value ": " utf- 8 "
            }]],
            SelectDevice: [],
            SelectAlarmData: [],
            deviceTreeData: [],
            AlarmDataTree: [],
            form: this.$form.createForm(this),
            messageShowLoad: !1,
            advanced: !0,
            refIconLoading: !1,
            dataSource: [],
            conditionExpress: "",
            selectedRows: [],
            levelFilter: void 0,
            statusFilter: void 0,
            keyword: "",
            page: 1,
            pageSize: 8,
            selectedAlarm: null,
            selectedKey: "",
            detailVisible: !1,
            nowTick: Date.now()
          };
        },
        computed: {
          canCreateMaintenanceOrder: function () {
            return (this.$store.getters["account/roles"] || []).some(function (arg_53) {
              return "Admin" === arg_53 || "Operator" === arg_53 || "Admin" === arg_53.id || "Operator" === arg_53.id;
            });
          },
          zh: function () {
            return "CN" === this.$i18n.locale;
          },
          ui: function () {
            var v_55 = this.zh;
            return {
              title: v_55 ? "实时告警工作台" : "Live Alarm Workbench",
              live: v_55 ? "实时接入中" : "Live",
              updated: v_55 ? "数据更新于" : "Updated at",
              refresh: v_55 ? "刷新" : "Refresh",
              export: v_55 ? "导出" : "Export",
              unit: v_55 ? "条" : "",
              deviceList: v_55 ? "全部设备" : "All devices",
              dataList: v_55 ? "告警数据" : "Alarm data",
              allLevel: v_55 ? "全部等级" : "All levels",
              allStatus: v_55 ? "全部状态" : "All status",
              lvUrgency: v_55 ? "紧急" : "Urgent",
              lvImportant: v_55 ? "重要" : "Important",
              lvMinor: v_55 ? "次要" : "Minor",
              lvTips: v_55 ? "提示" : "Info",
              stUnconfirmed: v_55 ? "未确认" : "Unconfirmed",
              stProcessing: v_55 ? "处理中" : "Processing",
              close: v_55 ? "关闭" : "Close",
              stRestored: v_55 ? "已恢复" : "Restored",
              searchPh: v_55 ? "搜索设备 / 告警内容" : "Search device / alarm",
              reset: v_55 ? "重置" : "Reset",
              query: v_55 ? "查询" : "Query",
              alarmList: v_55 ? "告警列表" : "Alarm list",
              total: v_55 ? "共" : "Total",
              colLevel: v_55 ? "等级" : "Level",
              colContent: v_55 ? "告警内容" : "Content",
              colDevice: v_55 ? "设备 / 位置" : "Device / Location",
              colValue: v_55 ? "当前值" : "Value",
              colTime: v_55 ? "发生时间" : "Time",
              colDuration: v_55 ? "持续" : "Duration",
              colStatus: v_55 ? "状态" : "Status",
              colAction: v_55 ? "操作" : "Action",
              ack: v_55 ? "确认" : "Ack",
              ackFull: v_55 ? "确认告警" : "Acknowledge",
              acked: v_55 ? "已确认" : "Acknowledged",
              detail: v_55 ? "详情" : "Detail",
              shield: v_55 ? "屏蔽" : "Shield",
              noData: v_55 ? "暂无告警数据" : "No alarms",
              showing: v_55 ? "显示" : "Showing",
              alarmNo: v_55 ? "告警编号：" : "No.",
              rule: v_55 ? "规则：" : "Rule:",
              relatedDevice: v_55 ? "关联设备" : "Related device",
              deviceUuid: v_55 ? "设备 UUID：" : "Device UUID:",
              active: v_55 ? "在线" : "Online",
              dataPoint: v_55 ? "点位" : "Point",
              trend: v_55 ? "实时趋势（近 30 分钟）" : "Trend (last 30 min)",
              trendTip: v_55 ? "（示意）" : "(demo)",
              alarmDetail: v_55 ? "告警详情" : "Alarm detail",
              currentValue: v_55 ? "当前值" : "Current value",
              firstTime: v_55 ? "首次发生" : "First occurred",
              duration: v_55 ? "持续时长" : "Duration",
              level: v_55 ? "等级" : "Level",
              progress: v_55 ? "处置进度" : "Progress",
              tlTrigger: v_55 ? "告警触发" : "Triggered",
              tlOrder: v_55 ? "已创建工单" : "Work order created",
              tlNoOrder: v_55 ? "待创建工单" : "No work order",
              tlNoOrderDesc: v_55 ? "尚未派发处理工单" : "No repair order dispatched",
              tlOrderNo: v_55 ? "工单号 " : "Order ",
              tlWaiting: v_55 ? "等待确认" : "Awaiting ack",
              tlCurrent: v_55 ? "当前节点 · " : "Current · ",
              tlRecovered: v_55 ? "告警已恢复" : "Recovered",
              createOrder: v_55 ? "创建工单" : "Create work order",
              selectTip: v_55 ? "请从左侧选择一条告警查看详情" : "Select an alarm to view details",
              thresholdLine: v_55 ? "阈值" : "Threshold",
              urgentFoot: v_55 ? "需立即处理" : "Needs immediate action",
              importantFoot: v_55 ? "较昨日 +3" : "+3 vs yesterday",
              minorFoot: v_55 ? "已确认 11 条" : "11 acknowledged",
              tipsFoot: v_55 ? "今日新增 6 条" : "6 new today"
            };
          },
          statCards: function () {
            var v_57 = this.levelCounts;
            return this.zh, [{
              lv: "4",
              label: this.ui.lvUrgency,
              count: v_57[4] + v_57[3],
              color: "#ef4444",
              icon: "alert",
              foot: "".concat(this.ui.urgentFoot, " · <b style=\"color:#ef4444\">").concat(v_57[4] + v_57[3], " ").concat(this.ui.unit, "</b>")
            }, {
              lv: "3",
              label: this.ui.lvImportant,
              count: v_57[2],
              color: "#f59e0b",
              icon: "alert",
              foot: "".concat(this.ui.importantFoot)
            }, {
              lv: "2",
              label: this.ui.lvMinor,
              count: v_57[1],
              color: "#13c2c2",
              icon: "info",
              foot: "".concat(this.ui.minorFoot)
            }, {
              lv: "1",
              label: this.ui.lvTips,
              count: v_57[0],
              color: "#9aa7bb",
              icon: "info",
              foot: "".concat(this.ui.tipsFoot)
            }];
          },
          levelCounts: function () {
            var v_59 = {
              0: 0,
              1: 0,
              2: 0,
              3: 0,
              4: 0
            };
            return this.dataSource.forEach(function (arg_61) {
              var v_62 = Number(arg_61.AlarmLevel);
              v_62 in v_59 && v_59[v_62]++;
            }), v_59;
          },
          filteredAlarms: function () {
            var v_65 = this,
              v_66 = (this.keyword || "").trim().toLowerCase();
            return this.dataSource.filter(function (arg_69) {
              var v_70 = v_65.levelGroup(arg_69.AlarmLevel),
                v_71 = v_65.statusOf(arg_69);
              if (v_65.levelFilter && v_70 !== String(v_65.levelFilter)) return !1;
              if (v_65.statusFilter && v_71 !== String(v_65.statusFilter)) return !1;
              if (v_66 && ((arg_69.DeviceName || "") + " " + v_65.alarmText(arg_69) + " " + v_65.currentValue(arg_69)).toLowerCase().indexOf(v_66) < 0) return !1;
              return !0;
            });
          },
          pagedAlarms: function () {
            var v_75 = (this.page - 1) * this.pageSize;
            return this.filteredAlarms.slice(v_75, v_75 + this.pageSize);
          },
          rangeText: function () {
            var v_77 = this.filteredAlarms.length;
            if (!v_77) return "0 - 0 / 0";
            var v_78 = (this.page - 1) * this.pageSize + 1,
              v_79 = Math.min(this.page * this.pageSize, v_77);
            return "".concat(v_78, "-").concat(v_79, " / ").concat(v_77);
          },
          updateTime: function () {
            return Object(v_16.a)(new Date(this.nowTick), "hh:mm:ss");
          }
        },
        authorize: {
          deleteRecord: "delete"
        },
        mounted: function () {
          var v_83 = this;
          this.getMonitorTree(), this.GetDeviceModelDataList(), "CN" == this.$i18n.locale ? this.json_fields = this.json_fields_cn : this.json_fields = this.json_fields_en, this.exportName = this.$t("alarm.current.CurrentAlarmReport") + "." + Object(v_16.a)(new Date(), "yyyy-MM-dd hh:mm:ss") + ".xls", this.QueryAlarmList(), this._tick = setInterval(function () {
            v_83.nowTick = Date.now();
          }, 1000);
        },
        activated: function () {
          this._hasBeenActivated && this.getMonitorTree(), this._hasBeenActivated = !0;
        },
        beforeDestroy: function () {
          this._tick && clearInterval(this._tick);
        },
        filters: {
          formatDate: function (arg_85) {
            return Object(v_16.a)(arg_85, "yyyy-MM-dd hh:mm:ss");
          }
        },
        created: function () {},
        watch: {
          $i18n: function () {
            "CN" == this.$i18n.locale ? this.json_fields = this.json_fields_cn : this.json_fields = this.json_fields_en, this.exportName = this.$t("alarm.current.CurrentAlarmReport") + "." + Object(v_16.a)(new Date(), "yyyy-MM-dd hh:mm:ss") + ".xls";
          },
          filteredAlarms: function () {
            this.page > Math.max(1, Math.ceil(this.filteredAlarms.length / this.pageSize)) && (this.page = 1);
          }
        },
        methods: {
          levelGroup: function (arg_87) {
            var v_88 = Number(arg_87);
            return v_88 >= 3 ? "4" : 2 === v_88 ? "3" : 1 === v_88 ? "2" : "1";
          },
          levelInfo: function (arg_91) {
            var v_92 = Number(arg_91);
            return v_92 >= 4 ? {
              cls: "l4",
              text: this.$t("dataModel.alarm.Deadly")
            } : 3 === v_92 ? {
              cls: "l4",
              text: this.$t("dataModel.alarm.Urgency")
            } : 2 === v_92 ? {
              cls: "l3",
              text: this.$t("dataModel.alarm.Importance")
            } : 1 === v_92 ? {
              cls: "l2",
              text: this.$t("dataModel.alarm.Minor")
            } : {
              cls: "l1",
              text: this.$t("dataModel.alarm.Tips")
            };
          },
          levelText: function (arg_95) {
            return this.levelInfo(arg_95).text;
          },
          tr: function (arg_97) {
            if (!arg_97) return "";
            if ("string" == typeof arg_97 && arg_97.indexOf(".") >= 0) {
              var v_98 = this.$t(arg_97);
              if (v_98 && v_98 !== arg_97) return v_98;
            }
            return arg_97;
          },
          alarmText: function (arg_101) {
            return this.tr(arg_101.AlarmName) || this.tr(arg_101.AlarmMessage) || "-";
          },
          ruleText: function (arg_103) {
            return this.tr(arg_103.DataName) || this.tr(arg_103.AlarmName) || "-";
          },
          currentValue: function (arg_105) {
            return this.tr(arg_105.CurrentValue || arg_105.Value || arg_105.AlarmValue) || this.tr(arg_105.AlarmMessage) || "-";
          },
          formatTime: function (arg_107) {
            return arg_107 ? Object(v_16.a)(arg_107, "hh:mm:ss") : "-";
          },
          durationOf: function (arg_109) {
            if (!arg_109) return "-";
            var v_110 = v_15()(arg_109);
            if (!v_110.isValid()) return "-";
            var v_111 = Math.max(0, Math.floor((this.nowTick - v_110.valueOf()) / 60000));
            if (v_111 < 1) return this.zh ? "刚刚" : "just now";
            if (v_111 < 60) return this.zh ? v_111 + " 分钟" : v_111 + " min";
            var v_112 = Math.floor(v_111 / 60),
              v_113 = v_111 % 60;
            return this.zh ? v_112 + " 小时" + (v_113 ? " " + v_113 + " 分钟" : "") : v_112 + " h" + (v_113 ? " " + v_113 + " m" : "");
          },
          timelineOf: function (arg_119) {
            if (!arg_119) return [];
            var v_120 = this.ui,
              v_121 = [];
            return v_121.push({
              cls: "warn",
              title: v_120.tlTrigger,
              desc: this.formatTime(arg_119.HappenTime) + " · " + this.alarmText(arg_119)
            }), arg_119.work_order_uuid ? v_121.push({
              cls: "",
              title: v_120.tlOrder,
              desc: v_120.tlOrderNo + String(arg_119.work_order_uuid).slice(-8)
            }) : v_121.push({
              cls: "",
              title: v_120.tlNoOrder,
              desc: v_120.tlNoOrderDesc
            }), this.isCleared(arg_119) ? v_121.push({
              cls: "act",
              title: v_120.tlRecovered,
              desc: this.formatTime(arg_119.ClearTime)
            }) : v_121.push({
              cls: "act",
              title: v_120.tlWaiting,
              desc: v_120.tlCurrent + this.durationOf(arg_119.HappenTime)
            }), v_121;
          },
          isCleared: function (arg_125) {
            if (!arg_125 || !arg_125.ClearTime) return !1;
            var v_126 = v_15()(arg_125.ClearTime);
            return !!v_126.isValid() && v_126.year() > 2007;
          },
          statusOf: function (arg_129) {
            return this.isCleared(arg_129) ? "done" : arg_129.work_order_uuid ? "2" : "1";
          },
          statusText: function (arg_131) {
            var v_132 = this.statusOf(arg_131);
            return "done" === v_132 ? this.ui.stRestored : "2" === v_132 ? this.ui.stProcessing : this.ui.stUnconfirmed;
          },
          rowKey: function (arg_135, arg_136) {
            return (arg_135.DeviceUuid || "") + "_" + (arg_135.DataUuid || "") + "_" + arg_136;
          },
          selectAlarm: function (arg_139, arg_140) {
            this.selectedAlarm = arg_139, this.selectedKey = this.rowKey(arg_139, arg_140), this.detailVisible = !0;
          },
          clickStat: function (arg_143) {
            this.levelFilter = this.levelFilter === arg_143 ? void 0 : arg_143, this.page = 1;
          },
          onPageChange: function (arg_145) {
            this.page = arg_145;
          },
          onFilterChange: function () {
            this.page = 1;
          },
          resetFilters: function () {
            this.SelectDevice = [], this.SelectAlarmData = [], this.levelFilter = void 0, this.statusFilter = void 0, this.keyword = "", this.page = 1, this.GetDeviceModelDataList(), this.QueryAlarmList();
          },
          quickClear: function (arg_147, arg_148) {
            arg_148.stopPropagation(), this.ClearAlarm(arg_147);
          },
          ClearAlarm: function (arg_151) {
            var v_152 = this;
            v_152.dataSource = [];
            var v_153 = {
              type: 1,
              update: {
                duid: arg_151.DeviceUuid,
                uuid: arg_151.DataUuid
              }
            };
            this.messageShowLoad = !0, Object(v_13.g)(v_153).then(function (arg_157) {
              0 == arg_157.data.code ? (v_152.QueryAlarmList(), v_152.$message.success(v_152.$t("alarm.current.ClearSuccess"), 3)) : v_152.$message.error(v_152.$t("alarm.current.ClearFailed"), 3), v_152.messageShowLoad = !1;
            }).catch(function () {
              v_152.messageShowLoad = !1, v_152.$message.error(v_152.$t("loginPage.serverError"), 3);
            });
          },
          ShieldAlarm: function (arg_159, arg_160) {
            var v_161 = this,
              v_162 = {
                type: 2,
                update: {
                  duid: arg_159.DeviceUuid,
                  uuid: arg_159.DataUuid,
                  AlarmShield: arg_160
                }
              };
            this.messageShowLoad = !0, Object(v_13.g)(v_162).then(function (arg_167) {
              0 == arg_167.data.code ? (v_161.QueryAlarmList(), v_161.$message.success(v_161.$t("alarm.current.ShieldSuccess"), 3)) : v_161.$message.error(v_161.$t("alarm.current.ShieldFailed"), 3), v_161.messageShowLoad = !1;
            }).catch(function () {
              v_161.messageShowLoad = !1, v_161.$message.error(v_161.$t("loginPage.serverError"), 3);
            });
          },
          CreateMaintenanceRepair: function (arg_169) {
            this.$router.push({
              path: "/Maintenance/MaintenanceRepair",
              query: {
                alarm_id: String(arg_169.ID || ""),
                device_uuid: arg_169.DeviceUuid || "",
                device_name: arg_169.DeviceName || "",
                alarm_prefill: "1"
              }
            });
          },
          handleSearch: function (arg_171) {
            var v_172 = this;
            this.valueData = arg_171, arg_171 ? (this.frontDataZ = [], this.scrollPage = 1, this.dataZ.forEach(function (arg_175) {
              arg_175.name.indexOf(arg_171) >= 0 && v_172.frontDataZ.push(arg_175);
            }), this.allDataZ = this.frontDataZ, this.frontDataZ = this.frontDataZ.slice(0, 100)) : this.GetDeviceModelDataList();
          },
          handlePopupScroll: function (arg_177) {
            var v_178 = arg_177.target,
              v_179 = v_178.scrollHeight - v_178.scrollTop,
              v_180 = v_178.clientHeight;
            if (0 === v_179 && 0 === v_180) this.scrollPage = 1;else {
              if (v_179 < v_180 + 5) {
                this.scrollPage = this.scrollPage + 1;
                var v_181 = this.scrollPage,
                  v_182 = this.treePageSize * (v_181 || 1),
                  v_183 = [],
                  v_184 = "";
                v_184 = this.dataZ.length > v_182 ? v_182 : this.dataZ.length, this.valueData ? this.allDataZ.forEach(function (arg_193, arg_194) {
                  arg_194 < v_184 && v_183.push(arg_193);
                }) : this.dataZ.forEach(function (arg_197, arg_198) {
                  arg_198 < v_184 && v_183.push(arg_197);
                }), this.frontDataZ = v_183;
              }
            }
          },
          handleExport: function () {
            var v_201 = this;
            return Object(v_11.a)(Object(v_10.a)().mark(function v_203() {
              return Object(v_10.a)().wrap(function (arg_205) {
                for (;;) switch (arg_205.prev = arg_205.next) {
                  case 0:
                    return v_201.isLoadExecl = !0, v_201.loadExecl = v_201.$message.loading(v_201.$t("reporting.DataHistory.LoadingExecl"), 0), arg_205.prev = 2, arg_205.next = 5, Object(v_17.a)(v_201.dataSource, v_201.json_fields, v_201.exportName.replace(".xls", ""));
                  case 5:
                    return arg_205.prev = 5, v_201.$message.destroy(v_201.loadExecl), v_201.isLoadExecl = !1, arg_205.finish(5);
                  case 9:
                  case "end":
                    return arg_205.stop();
                }
              }, v_203, null, [[2,, 5, 9]]);
            }))();
          },
          filterOption: function (arg_207, arg_208) {
            return arg_208.componentOptions.children[0].text.toLowerCase().indexOf(arg_207.toLowerCase()) >= 0;
          },
          SelectTreeDevice: function (arg_211, arg_212, arg_213) {
            this.GetDeviceModelDataList();
          },
          GetDeviceModelDataList: function () {
            var v_217 = this;
            this.AlarmDataTree = [], v_217.dataZ = [], v_217.frontDataZ = [];
            var v_218 = {
              SelectDevice: this.SelectDevice,
              getType: 1
            };
            Object(v_12.b)(v_218).then(function (arg_221) {
              if (0 == arg_221.data.code) {
                for (var v_222 = 0; v_222 < arg_221.data.list.length; v_222++) if (void 0 !== arg_221.data.list[v_222].DataList && null != arg_221.data.list[v_222].DataList) {
                  for (var v_223 = 0; v_223 < arg_221.data.list[v_222].DataList.length; v_223++) v_217.dataZ.push(arg_221.data.list[v_222].DataList[v_223]), v_217.AlarmDataTree.push(arg_221.data.list[v_222].DataList[v_223]);
                }
                v_217.frontDataZ = v_217.dataZ.slice(0, 100);
              }
            });
          },
          getMonitorTree: function () {
            var v_227 = this;
            this.deviceTreeData = [], Object(v_12.j)().then(function (arg_229) {
              0 == arg_229.data.code && (v_227.deviceTreeData = arg_229.data.list);
            });
          },
          QueryAlarmList: function () {
            var v_231 = this,
              v_232 = {
                deviceList: this.SelectDevice,
                dataList: this.SelectAlarmData
              };
            this.messageShowLoad = !0, Object(v_13.e)(v_232).then(function (arg_235) {
              0 == arg_235.data.code && (v_231.dataSource = arg_235.data.list || [], v_231.dataSource.length && !v_231.selectedAlarm && (v_231.selectedAlarm = v_231.dataSource[0], v_231.selectedKey = v_231.rowKey(v_231.dataSource[0], 0)), v_231.dataSource.length || (v_231.selectedAlarm = null)), v_231.messageShowLoad = !1;
            }).catch(function () {
              v_231.messageShowLoad = !1, v_231.$message.error(v_231.$t("loginPage.serverError"), 3);
            });
          }
        }
      },
      v_19 = (arg_9("f7c8"), arg_9("2877")),
      v_20 = Object(v_19.a)(v_18, function () {
        var v_237 = this,
          v_238 = v_237._self._c;
        return v_238("div", {
          staticClass: "alarm-workbench"
        }, [v_238("div", {
          staticClass: "aw-head"
        }, [v_238("div", {
          staticClass: "aw-head-l"
        }, [v_238("h1", {
          staticClass: "aw-title"
        }, [v_237._v(v_237._s(v_237.ui.title) + " "), v_238("span", {
          staticClass: "aw-live"
        }, [v_238("i"), v_237._v(v_237._s(v_237.ui.live))])])]), v_238("div", {
          staticClass: "aw-head-r"
        }, [v_238("span", {
          staticClass: "aw-updated"
        }, [v_237._v(v_237._s(v_237.ui.updated) + " " + v_237._s(v_237.updateTime))]), v_238("a-button", {
          staticClass: "aw-btn",
          attrs: {
            loading: v_237.messageShowLoad
          },
          on: {
            click: v_237.QueryAlarmList
          }
        }, [v_238("a-icon", {
          attrs: {
            type: "reload"
          }
        }), v_237._v(v_237._s(v_237.ui.refresh))], 1), v_238("a-button", {
          staticClass: "aw-btn aw-btn-pri",
          attrs: {
            loading: v_237.isLoadExecl
          },
          on: {
            click: v_237.handleExport
          }
        }, [v_238("a-icon", {
          attrs: {
            type: "export"
          }
        }), v_237._v(v_237._s(v_237.ui.export))], 1)], 1)]), v_238("div", {
          staticClass: "aw-stats"
        }, v_237._l(v_237.statCards, function (arg_241) {
          return v_238("div", {
            key: arg_241.lv,
            staticClass: "aw-st",
            class: {
              on: v_237.levelFilter === arg_241.lv
            },
            on: {
              click: function (arg_243) {
                return v_237.clickStat(arg_241.lv);
              }
            }
          }, [v_238("div", {
            staticClass: "aw-st-h"
          }, [v_238("span", {
            staticClass: "aw-st-l"
          }, [v_238("i", {
            style: {
              background: arg_241.color
            }
          }), v_237._v(v_237._s(arg_241.label))]), v_238("a-icon", {
            style: {
              color: arg_241.color
            },
            attrs: {
              type: arg_241.icon
            }
          })], 1), v_238("div", {
            staticClass: "aw-st-v"
          }, [v_237._v(v_237._s(arg_241.count)), v_238("small", [v_237._v(v_237._s(v_237.ui.unit))])]), v_238("div", {
            staticClass: "aw-st-f",
            domProps: {
              innerHTML: v_237._s(arg_241.foot)
            }
          })]);
        }), 0), v_238("div", {
          staticClass: "aw-filter"
        }, [v_238("a-tree-select", {
          staticStyle: {
            width: "190px"
          },
          attrs: {
            "show-search": "",
            "tree-node-filter-prop": "title",
            "tree-checkable": "",
            "allow-clear": "",
            "dropdown-style": {
              maxHeight: "360px",
              overflow: "auto"
            },
            "tree-data": v_237.deviceTreeData,
            "replace-fields": {
              value: "key",
              title: "text"
            },
            placeholder: v_237.ui.deviceList,
            "tree-default-expand-all": ""
          },
          on: {
            change: v_237.onFilterChange
          },
          model: {
            value: v_237.SelectDevice,
            callback: function (arg_245) {
              v_237.SelectDevice = arg_245;
            },
            expression: "SelectDevice"
          }
        }), v_238("a-select", {
          staticStyle: {
            width: "190px"
          },
          attrs: {
            allowClear: "",
            "show-search": "",
            optionFilterProp: "children",
            mode: "multiple",
            "token-separators": [","],
            placeholder: v_237.ui.dataList
          },
          on: {
            dropdownVisibleChange: v_237.GetDeviceModelDataList,
            popupScroll: v_237.handlePopupScroll,
            search: v_237.handleSearch
          },
          model: {
            value: v_237.SelectAlarmData,
            callback: function (arg_247) {
              v_237.SelectAlarmData = arg_247;
            },
            expression: "SelectAlarmData"
          }
        }, v_237._l(v_237.frontDataZ, function (arg_249, arg_250) {
          return v_238("a-select-option", {
            key: arg_250,
            attrs: {
              value: arg_249.uuid
            }
          }, [v_237._v(" " + v_237._s(v_237.$t(arg_249.name)) + " ")]);
        }), 1), v_238("a-select", {
          staticStyle: {
            width: "120px"
          },
          attrs: {
            placeholder: v_237.ui.allLevel,
            allowClear: ""
          },
          model: {
            value: v_237.levelFilter,
            callback: function (arg_253) {
              v_237.levelFilter = arg_253;
            },
            expression: "levelFilter"
          }
        }, [v_238("a-select-option", {
          attrs: {
            value: "4"
          }
        }, [v_237._v(v_237._s(v_237.ui.lvUrgency))]), v_238("a-select-option", {
          attrs: {
            value: "3"
          }
        }, [v_237._v(v_237._s(v_237.ui.lvImportant))]), v_238("a-select-option", {
          attrs: {
            value: "2"
          }
        }, [v_237._v(v_237._s(v_237.ui.lvMinor))]), v_238("a-select-option", {
          attrs: {
            value: "1"
          }
        }, [v_237._v(v_237._s(v_237.ui.lvTips))])], 1), v_238("a-select", {
          staticStyle: {
            width: "120px"
          },
          attrs: {
            placeholder: v_237.ui.allStatus,
            allowClear: ""
          },
          model: {
            value: v_237.statusFilter,
            callback: function (arg_255) {
              v_237.statusFilter = arg_255;
            },
            expression: "statusFilter"
          }
        }, [v_238("a-select-option", {
          attrs: {
            value: "1"
          }
        }, [v_237._v(v_237._s(v_237.ui.stUnconfirmed))]), v_238("a-select-option", {
          attrs: {
            value: "2"
          }
        }, [v_237._v(v_237._s(v_237.ui.stProcessing))])], 1), v_238("a-input", {
          staticStyle: {
            width: "180px"
          },
          attrs: {
            placeholder: v_237.ui.searchPh,
            allowClear: ""
          },
          on: {
            pressEnter: v_237.QueryAlarmList
          },
          model: {
            value: v_237.keyword,
            callback: function (arg_257) {
              v_237.keyword = arg_257;
            },
            expression: "keyword"
          }
        }), v_238("a-button", {
          on: {
            click: v_237.resetFilters
          }
        }, [v_237._v(v_237._s(v_237.ui.reset))]), v_238("a-button", {
          attrs: {
            type: "primary",
            loading: v_237.messageShowLoad
          },
          on: {
            click: v_237.QueryAlarmList
          }
        }, [v_237._v(v_237._s(v_237.ui.query))])], 1), v_238("div", {
          staticClass: "aw-main"
        }, [v_238("div", {
          staticClass: "aw-card aw-list"
        }, [v_238("div", {
          staticClass: "aw-ch"
        }, [v_238("b", [v_237._v(v_237._s(v_237.ui.alarmList) + " "), v_238("span", [v_237._v(v_237._s(v_237.ui.total) + " " + v_237._s(v_237.filteredAlarms.length))])])]), v_238("a-spin", {
          attrs: {
            spinning: v_237.messageShowLoad,
            tip: "Loading..."
          }
        }, [v_238("table", {
          staticClass: "aw-table"
        }, [v_238("thead", [v_238("tr", [v_238("th", {
          staticStyle: {
            width: "58px"
          }
        }, [v_237._v(v_237._s(v_237.ui.colLevel))]), v_238("th", [v_237._v(v_237._s(v_237.ui.colContent))]), v_238("th", {
          staticStyle: {
            width: "130px"
          }
        }, [v_237._v(v_237._s(v_237.ui.colDevice))]), v_238("th", {
          staticStyle: {
            width: "82px"
          }
        }, [v_237._v(v_237._s(v_237.ui.colValue))]), v_238("th", {
          staticStyle: {
            width: "130px"
          }
        }, [v_237._v(v_237._s(v_237.ui.colTime))]), v_238("th", {
          staticStyle: {
            width: "76px"
          }
        }, [v_237._v(v_237._s(v_237.ui.colDuration))]), v_238("th", {
          staticStyle: {
            width: "82px"
          }
        }, [v_237._v(v_237._s(v_237.ui.colStatus))]), v_238("th", {
          staticStyle: {
            width: "120px"
          }
        }, [v_237._v(v_237._s(v_237.ui.colAction))])])]), v_238("tbody", [v_237._l(v_237.pagedAlarms, function (arg_259, arg_260) {
          return v_238("tr", {
            key: v_237.rowKey(arg_259, arg_260),
            class: {
              sel: v_237.selectedAlarm && v_237.rowKey(arg_259, arg_260) === v_237.selectedKey
            },
            on: {
              click: function (arg_263) {
                return v_237.selectAlarm(arg_259, arg_260);
              }
            }
          }, [v_238("td", [v_238("span", {
            staticClass: "aw-lv",
            class: v_237.levelInfo(arg_259.AlarmLevel).cls
          }, [v_237._v(v_237._s(v_237.levelInfo(arg_259.AlarmLevel).text))])]), v_238("td", {
            staticClass: "aw-ct",
            attrs: {
              title: v_237.alarmText(arg_259)
            }
          }, [v_237._v(v_237._s(v_237.alarmText(arg_259)))]), v_238("td", {
            attrs: {
              title: arg_259.DeviceName
            }
          }, [v_237._v(v_237._s(arg_259.DeviceName || "-"))]), v_238("td", {
            staticClass: "aw-val"
          }, [v_237._v(v_237._s(v_237.currentValue(arg_259)))]), v_238("td", [v_237._v(v_237._s(v_237.formatTime(arg_259.HappenTime)))]), v_238("td", [v_237._v(v_237._s(v_237.durationOf(arg_259.HappenTime)))]), v_238("td", [v_238("span", {
            staticClass: "aw-stt",
            class: {
              done: "done" === v_237.statusOf(arg_259)
            }
          }, [v_238("i"), v_237._v(v_237._s(v_237.statusText(arg_259)))])]), v_238("td", ["done" !== v_237.statusOf(arg_259) ? v_238("a", {
            on: {
              click: function (arg_265) {
                return arg_265.stopPropagation(), v_237.quickClear(arg_259, arg_265);
              }
            }
          }, [v_237._v(v_237._s(v_237.ui.ack))]) : v_238("a", {
            on: {
              click: function (arg_267) {
                return arg_267.stopPropagation(), v_237.selectAlarm(arg_259, arg_260);
              }
            }
          }, [v_237._v(v_237._s(v_237.ui.detail))]), v_238("a-divider", {
            attrs: {
              type: "vertical"
            }
          }), v_238("a-popconfirm", {
            attrs: {
              title: v_237.$t("alarm.current.AlarmMaskTips")
            },
            on: {
              confirm: function (arg_269) {
                return v_237.ShieldAlarm(arg_259, 1);
              }
            }
          }, [v_238("a-icon", {
            staticStyle: {
              color: "red"
            },
            attrs: {
              slot: "icon",
              type: "question-circle-o"
            },
            slot: "icon"
          }), v_238("a", {
            on: {
              click: function (arg_271) {
                arg_271.stopPropagation();
              }
            }
          }, [v_237._v(v_237._s(v_237.ui.shield))])], 1)], 1)]);
        }), v_237.pagedAlarms.length ? v_237._e() : v_238("tr", [v_238("td", {
          staticClass: "aw-empty-row",
          attrs: {
            colspan: "8"
          }
        }, [v_237._v(v_237._s(v_237.ui.noData))])])], 2)])]), v_238("div", {
          staticClass: "aw-pager"
        }, [v_238("span", [v_237._v(v_237._s(v_237.ui.showing) + " " + v_237._s(v_237.rangeText))]), v_238("a-pagination", {
          attrs: {
            size: "small",
            current: v_237.page,
            "page-size": v_237.pageSize,
            total: v_237.filteredAlarms.length,
            "show-size-changer": !1
          },
          on: {
            change: v_237.onPageChange
          }
        })], 1)], 1)]), v_238("a-drawer", {
          staticClass: "aw-drawer",
          attrs: {
            visible: v_237.detailVisible,
            width: 620,
            placement: "right",
            bodyStyle: {
              padding: 0
            },
            closable: !1
          },
          on: {
            close: function (arg_273) {
              v_237.detailVisible = !1;
            }
          }
        }, [v_237.selectedAlarm ? v_238("div", {
          staticClass: "aw-detail-pop"
        }, [v_238("div", {
          staticClass: "aw-det-h"
        }, [v_238("div", {
          staticClass: "aw-det-t"
        }, [v_238("span", {
          staticClass: "aw-lv",
          class: v_237.levelInfo(v_237.selectedAlarm.AlarmLevel).cls
        }, [v_237._v(v_237._s(v_237.levelInfo(v_237.selectedAlarm.AlarmLevel).text))]), v_238("h3", [v_237._v(v_237._s(v_237.alarmText(v_237.selectedAlarm)))]), v_238("span", {
          staticClass: "aw-tag-s"
        }, [v_237._v(v_237._s(v_237.statusText(v_237.selectedAlarm)))])]), v_238("div", {
          staticClass: "aw-det-sub"
        }, [v_238("span", [v_237._v(v_237._s(v_237.ui.alarmNo) + " " + v_237._s(v_237.selectedAlarm.ID || v_237.selectedAlarm.DataUuid || "-"))]), v_238("span", [v_237._v(v_237._s(v_237.ui.rule) + " " + v_237._s(v_237.ruleText(v_237.selectedAlarm)))])]), v_238("button", {
          staticClass: "aw-det-close",
          attrs: {
            title: v_237.ui.close
          },
          on: {
            click: function (arg_275) {
              v_237.detailVisible = !1;
            }
          }
        }, [v_238("a-icon", {
          attrs: {
            type: "close"
          }
        })], 1)]), v_238("div", {
          staticClass: "aw-det-body"
        }, [v_238("div", {
          staticClass: "aw-sec"
        }, [v_238("div", {
          staticClass: "aw-sec-t"
        }, [v_237._v(v_237._s(v_237.ui.relatedDevice))]), v_238("div", {
          staticClass: "aw-dev"
        }, [v_238("div", {
          staticClass: "aw-dev-ic"
        }, [v_238("a-icon", {
          attrs: {
            type: "hdd"
          }
        })], 1), v_238("div", {
          staticClass: "aw-dev-txt"
        }, [v_238("div", {
          staticClass: "aw-dev-n"
        }, [v_237._v(v_237._s(v_237.selectedAlarm.DeviceName || "-"))]), v_238("div", {
          staticClass: "aw-dev-m"
        }, [v_237._v(v_237._s(v_237.ui.deviceUuid) + " " + v_237._s(v_237.selectedAlarm.DeviceUuid || "-"))])]), v_238("div", {
          staticClass: "aw-dev-st"
        }, [v_238("b", [v_237._v(v_237._s(v_237.ui.active))]), v_237._v(v_237._s(v_237.ui.dataPoint) + " " + v_237._s(v_237.selectedAlarm.DataUuid || "-"))])])]), v_238("div", {
          staticClass: "aw-sec"
        }, [v_238("div", {
          staticClass: "aw-sec-t"
        }, [v_237._v(v_237._s(v_237.ui.trend) + " "), v_238("em", [v_237._v(v_237._s(v_237.ui.trendTip))])]), v_238("div", {
          staticClass: "aw-chart"
        }, [v_238("svg", {
          attrs: {
            viewBox: "0 0 300 100",
            preserveAspectRatio: "none"
          }
        }, [v_238("defs", [v_238("linearGradient", {
          attrs: {
            id: "ag",
            x1: "0",
            y1: "0",
            x2: "0",
            y2: "1"
          }
        }, [v_238("stop", {
          attrs: {
            offset: "0",
            "stop-color": "#ef4444",
            "stop-opacity": ".25"
          }
        }), v_238("stop", {
          attrs: {
            offset: "1",
            "stop-color": "#ef4444",
            "stop-opacity": "0"
          }
        })], 1)], 1), v_238("g", {
          staticStyle: {
            stroke: "#e8ecf2"
          },
          attrs: {
            "stroke-width": "1"
          }
        }, [v_238("path", {
          attrs: {
            d: "M0 22h300M0 50h300M0 78h300"
          }
        })]), v_238("path", {
          attrs: {
            d: "M28 72 L58 68 L88 62 L118 66 L148 52 L178 44 L208 36 L238 26 L268 18 L300 12 L300 100 L28 100Z",
            fill: "url(#ag)"
          }
        }), v_238("path", {
          attrs: {
            d: "M28 72 L58 68 L88 62 L118 66 L148 52 L178 44 L208 36 L238 26 L268 18 L300 12",
            fill: "none",
            stroke: "#ef4444",
            "stroke-width": "2"
          }
        }), v_238("path", {
          attrs: {
            d: "M0 40 H300",
            stroke: "#f59e0b",
            "stroke-width": "1.5",
            "stroke-dasharray": "5 4"
          }
        }), v_238("text", {
          attrs: {
            x: "3",
            y: "36",
            fill: "#f59e0b",
            "font-size": "9"
          }
        }, [v_237._v(v_237._s(v_237.ui.thresholdLine))]), v_238("circle", {
          attrs: {
            cx: "300",
            cy: "12",
            r: "3.5",
            fill: "#ef4444"
          }
        })])])]), v_238("div", {
          staticClass: "aw-sec"
        }, [v_238("div", {
          staticClass: "aw-sec-t"
        }, [v_237._v(v_237._s(v_237.ui.alarmDetail))]), v_238("div", {
          staticClass: "aw-kv"
        }, [v_238("div", [v_238("span", [v_237._v(v_237._s(v_237.ui.currentValue))]), v_238("b", {
          staticClass: "red"
        }, [v_237._v(v_237._s(v_237.currentValue(v_237.selectedAlarm)))])]), v_238("div", [v_238("span", [v_237._v(v_237._s(v_237.ui.firstTime))]), v_238("b", [v_237._v(v_237._s(v_237.formatTime(v_237.selectedAlarm.HappenTime)))])]), v_238("div", [v_238("span", [v_237._v(v_237._s(v_237.ui.duration))]), v_238("b", [v_237._v(v_237._s(v_237.durationOf(v_237.selectedAlarm.HappenTime)))])]), v_238("div", [v_238("span", [v_237._v(v_237._s(v_237.ui.level))]), v_238("b", [v_237._v(v_237._s(v_237.levelInfo(v_237.selectedAlarm.AlarmLevel).text))])])])]), v_238("div", {
          staticClass: "aw-sec"
        }, [v_238("div", {
          staticClass: "aw-sec-t"
        }, [v_237._v(v_237._s(v_237.ui.progress))]), v_238("div", {
          staticClass: "aw-tl"
        }, v_237._l(v_237.timelineOf(v_237.selectedAlarm), function (arg_277, arg_278) {
          return v_238("div", {
            key: arg_278,
            staticClass: "aw-ti",
            class: arg_277.cls
          }, [v_238("b", [v_237._v(v_237._s(arg_277.title))]), v_238("span", [v_237._v(v_237._s(arg_277.desc))])]);
        }), 0)])]), v_238("div", {
          staticClass: "aw-det-foot"
        }, [v_238("a-button", {
          staticClass: "aw-btn aw-btn-ok",
          class: {
            "aw-btn-done": "done" === v_237.statusOf(v_237.selectedAlarm)
          },
          attrs: {
            disabled: "done" === v_237.statusOf(v_237.selectedAlarm)
          },
          on: {
            click: function (arg_281) {
              return v_237.ClearAlarm(v_237.selectedAlarm);
            }
          }
        }, [v_238("a-icon", {
          attrs: {
            type: "check"
          }
        }), v_237._v(v_237._s("done" === v_237.statusOf(v_237.selectedAlarm) ? v_237.ui.acked : v_237.ui.ackFull))], 1), v_237.canCreateMaintenanceOrder ? v_238("a-button", {
          staticClass: "aw-btn aw-btn-pri",
          attrs: {
            disabled: !!v_237.selectedAlarm.work_order_uuid
          },
          on: {
            click: function (arg_283) {
              return v_237.CreateMaintenanceRepair(v_237.selectedAlarm);
            }
          }
        }, [v_238("a-icon", {
          attrs: {
            type: "tool"
          }
        }), v_237._v(v_237._s(v_237.ui.createOrder))], 1) : v_237._e(), v_238("a-popconfirm", {
          attrs: {
            title: v_237.$t("alarm.current.AlarmMaskTips")
          },
          on: {
            confirm: function (arg_285) {
              return v_237.ShieldAlarm(v_237.selectedAlarm, 1);
            }
          }
        }, [v_238("a-icon", {
          staticStyle: {
            color: "red"
          },
          attrs: {
            slot: "icon",
            type: "question-circle-o"
          },
          slot: "icon"
        }), v_238("a-button", {
          staticClass: "aw-btn"
        }, [v_238("a-icon", {
          attrs: {
            type: "eye-invisible"
          }
        }), v_237._v(v_237._s(v_237.ui.shield))], 1)], 1)], 1)]) : v_237._e()])], 1);
      }, [], !1, null, "ad09d550", null);
    arg_8.default = v_20.exports;
  },
  f7c8: function (arg_287, arg_288, arg_289) {
    'use strict';

    arg_289("29b4");
  }
}]);
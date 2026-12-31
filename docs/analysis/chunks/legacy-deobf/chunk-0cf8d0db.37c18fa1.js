(window.webpackJsonp = window.webpackJsonp || []).push([["chunk-0cf8d0db"], {
  "5a38": function (arg_1, arg_2, arg_3) {},
  "76bf": function (arg_7, arg_8, arg_9) {
    'use strict';

    arg_9.r(arg_8), arg_9("a4d3"), arg_9("e01a"), arg_9("99af"), arg_9("b0c0");
    var v_10 = arg_9("53ca"),
      v_11 = arg_9("5530"),
      v_12 = arg_9("3835"),
      v_13 = (arg_9("d9e2"), arg_9("4de4"), arg_9("7db0"), arg_9("caad"), arg_9("a15b"), arg_9("d81d"), arg_9("14d9"), arg_9("fb6a"), arg_9("a434"), arg_9("e9c4"), arg_9("a9e3"), arg_9("b64b"), arg_9("d3b7"), arg_9("ac1f"), arg_9("6062"), arg_9("1e70"), arg_9("79a4"), arg_9("c1a1"), arg_9("8b00"), arg_9("a4e7"), arg_9("1e5a"), arg_9("72c3"), arg_9("8a79"), arg_9("2532"), arg_9("3ca3"), arg_9("5319"), arg_9("498a"), arg_9("0643"), arg_9("2382"), arg_9("fffc"), arg_9("4e3e"), arg_9("a573"), arg_9("9a9a"), arg_9("159b"), arg_9("ddb0"), arg_9("600d")),
      v_14 = arg_9("8a21"),
      v_15 = arg_9("c1df"),
      v_16 = arg_9.n(v_15),
      v_17 = {
        name: "MaintenancePage",
        data: function () {
          return {
            loading: !1,
            saving: !1,
            visible: !1,
            editing: !1,
            keyword: "",
            status: void 0,
            list: [],
            devices: [],
            deviceTree: [],
            archives: [],
            organization: {},
            users: [],
            planTargetType: void 0,
            planTreeKeys: [],
            repairTreeKeys: [],
            alarmPrefillKey: "",
            form: {
              uuid: "",
              device_uuid: "",
              device_name: "",
              target_type: "device_list",
              target_uuid: "",
              target_name: "",
              archive_uuid: "",
              archive_name: "",
              device_uuids: [],
              device_names: [],
              images: [],
              alarm_id: "",
              title: "",
              description: "",
              warranty_value: 0,
              warranty_unit: "day",
              cycle_value: 1,
              cycle_unit: "day",
              cycle_type: "month",
              start_date: "",
              next_date: "",
              scheduled_date: "",
              stop_on_expire: !0,
              dispatch_advance_value: 1,
              dispatch_advance_unit: "day",
              priority: "medium",
              status: "",
              assignee_uuid: "",
              assignee_name: "",
              reporter_name: "",
              manufacturer: "",
              model: "",
              serial_number: "",
              install_date: "",
              expire_date: "",
              remark: ""
            },
            stats: {
              active_plans: 0,
              pending_repairs: 0,
              open_orders: 0,
              overdue_plans: 0
            }
          };
        },
        computed: {
          mode: function () {
            var v_35 = this.$route.path || "";
            if (v_35.endsWith("/MaintenancePlan")) return "plan";
            if (v_35.endsWith("/MaintenanceRepair")) return "repair";
            if (v_35.endsWith("/MaintenanceWorkOrder")) return "workOrder";
            if (v_35.endsWith("/MaintenanceMyWorkOrder")) return "myWorkOrder";
            if (v_35.endsWith("/MaintenanceDeviceArchive")) return "archive";
            var v_36 = this.$route.name || "";
            return "维保计划" === v_36 ? "plan" : "维保报修" === v_36 ? "repair" : "工单管理" === v_36 ? "workOrder" : "我的工单" === v_36 ? "myWorkOrder" : "archive";
          },
          title: function () {
            return this.translateMaintenanceText(this.$t("maintenance.titles.".concat(this.mode)));
          },
          createText: function () {
            return "plan" === this.mode ? this.$t("maintenance.plan.create") : "repair" === this.mode ? this.$t("maintenance.submitRepair") : this.$t("maintenance.create");
          },
          isManager: function () {
            return (this.$store.getters["account/roles"] || []).some(function (arg_39) {
              return "Admin" === arg_39 || "Operator" === arg_39 || "Admin" === arg_39.id || "Operator" === arg_39.id;
            });
          },
          canCreate: function () {
            return "repair" === this.mode || this.isManager && ["plan", "archive"].includes(this.mode);
          },
          canEdit: function () {
            return "myWorkOrder" === this.mode || this.isManager && ["plan", "workOrder", "archive"].includes(this.mode);
          },
          canDelete: function () {
            return this.isManager && ["plan", "repair", "workOrder", "archive"].includes(this.mode);
          },
          canCreateOrder: function () {
            return this.isManager;
          },
          needsDevice: function () {
            return ["plan", "repair", "archive"].includes(this.mode);
          },
          needsTitle: function () {
            return ["plan", "repair"].includes(this.mode);
          },
          needsDescription: function () {
            return ["repair", "myWorkOrder"].includes(this.mode);
          },
          needsRemark: function () {
            return ["plan", "workOrder", "myWorkOrder", "archive"].includes(this.mode);
          },
          showStatusField: function () {
            return ["plan", "workOrder", "myWorkOrder", "archive"].includes(this.mode);
          },
          statusOptions: function () {
            var v_41 = this;
            return {
              plan: [["active", "maintenance.status.active"], ["paused", "maintenance.status.paused"]],
              repair: [["pending", "maintenance.status.pending"], ["assigned", "maintenance.status.assigned"], ["closed", "maintenance.status.closed"]],
              workOrder: [["pending", "maintenance.status.pending"], ["assigned", "maintenance.status.assigned"], ["in_progress", "maintenance.status.inProgress"], ["paused", "maintenance.status.paused"], ["closed", "maintenance.status.completed"]],
              myWorkOrder: [["pending", "maintenance.status.pending"], ["assigned", "maintenance.status.assigned"], ["in_progress", "maintenance.status.inProgress"], ["paused", "maintenance.status.paused"], ["closed", "maintenance.status.completed"]],
              archive: [["active", "maintenance.status.active"], ["disabled", "maintenance.status.disabled"], ["scrapped", "maintenance.status.scrapped"]]
            }[this.mode].map(function (arg_43) {
              return {
                value: arg_43[0],
                label: v_41.$t(arg_43[1])
              };
            });
          },
          maintenanceUnits: function () {
            var v_45 = this;
            return ["day", "week", "month", "year"].map(function (arg_47) {
              return {
                value: arg_47,
                label: v_45.$t("maintenance.units.".concat(arg_47))
              };
            });
          },
          summaryItems: function () {
            var v_49 = "US" === String(this.$i18n && this.$i18n.locale || "").toUpperCase() ? {
              active_plans: "Active Plans",
              pending_repairs: "Pending Repairs",
              open_orders: "Open Work Orders",
              overdue_plans: "Overdue Plans"
            } : {
              active_plans: "启用计划",
              pending_repairs: "待处理报修",
              open_orders: "未完成工单",
              overdue_plans: "逾期计划"
            };
            return Object.keys(v_49).map(function (arg_51) {
              return {
                key: arg_51,
                label: v_49[arg_51]
              };
            });
          },
          deviceMap: function () {
            var v_53 = {};
            this.devices.forEach(function (arg_57) {
              arg_57.uuid && (v_53[arg_57.uuid] = {
                uuid: arg_57.uuid,
                name: arg_57.name
              });
            });
            var v_54 = function (arg_59) {
              (arg_59 || []).forEach(function (arg_61) {
                arg_61.value && 1 === arg_61.value.type && arg_61.key && (v_53[arg_61.key] = {
                  uuid: arg_61.key,
                  name: arg_61.text
                }), v_54(arg_61.children);
              });
            };
            return v_54(this.deviceTree), v_53;
          },
          actionColumn: function () {
            return {
              title: this.$t("maintenance.fields.actions"),
              key: "actions",
              scopedSlots: {
                customRender: "actions"
              }
            };
          },
          columns: function () {
            var v_63 = [{
              title: this.$t("maintenance.fields.device"),
              dataIndex: "device_name",
              key: "device_name"
            }, {
              title: this.$t("maintenance.fields.title"),
              dataIndex: "title",
              key: "title",
              scopedSlots: {
                customRender: "maintenanceTitle"
              }
            }, {
              title: this.$t("maintenance.fields.status"),
              dataIndex: "status",
              key: "status",
              scopedSlots: {
                customRender: "status"
              }
            }];
            return "plan" === this.mode ? [{
              title: this.$t("maintenance.plan.organization"),
              dataIndex: "organization_name",
              key: "organization_name"
            }, {
              title: this.$t("maintenance.plan.planName"),
              dataIndex: "title",
              key: "title",
              scopedSlots: {
                customRender: "maintenanceTitle"
              }
            }, {
              title: this.$t("maintenance.plan.target"),
              dataIndex: "target_name",
              key: "target_name"
            }, {
              title: this.$t("maintenance.plan.cycle"),
              dataIndex: "cycle_value",
              key: "cycle_value",
              scopedSlots: {
                customRender: "planCycle"
              }
            }, {
              title: this.$t("maintenance.plan.startDate"),
              dataIndex: "start_date",
              key: "start_date"
            }, {
              title: this.$t("maintenance.fields.status"),
              dataIndex: "status",
              key: "status",
              scopedSlots: {
                customRender: "status"
              }
            }, this.actionColumn] : "repair" === this.mode ? [].concat(v_63, [{
              title: this.$t("maintenance.fields.reporter"),
              dataIndex: "reporter_name",
              key: "reporter_name"
            }, {
              title: this.$t("maintenance.fields.priority"),
              dataIndex: "priority",
              key: "priority",
              scopedSlots: {
                customRender: "priority"
              }
            }, this.actionColumn]) : "workOrder" === this.mode || "myWorkOrder" === this.mode ? [].concat(v_63, [{
              title: this.$t("maintenance.fields.nextDate"),
              dataIndex: "scheduled_date",
              key: "scheduled_date"
            }, {
              title: this.$t("maintenance.fields.dispatcher"),
              dataIndex: "dispatcher_name",
              key: "dispatcher_name",
              scopedSlots: {
                customRender: "dispatcher"
              }
            }, {
              title: this.$t("maintenance.fields.assignee"),
              dataIndex: "assignee_name",
              key: "assignee_name"
            }, {
              title: this.$t("maintenance.fields.alarm"),
              dataIndex: "alarm_count",
              key: "alarm_count",
              scopedSlots: {
                customRender: "alarms"
              }
            }, this.actionColumn]) : [{
              title: this.$t("maintenance.fields.device"),
              dataIndex: "device_name",
              key: "device_name"
            }, {
              title: this.$t("maintenance.fields.manufacturer"),
              dataIndex: "manufacturer",
              key: "manufacturer"
            }, {
              title: this.$t("maintenance.fields.model"),
              dataIndex: "model",
              key: "model"
            }, {
              title: this.$t("maintenance.fields.serialNumber"),
              dataIndex: "serial_number",
              key: "serial_number"
            }, {
              title: this.$t("maintenance.fields.status"),
              dataIndex: "status",
              key: "status",
              scopedSlots: {
                customRender: "status"
              }
            }, this.actionColumn];
          }
        },
        created: function () {
          this.loadOptions(), this.load(), this.loadStats();
        },
        watch: {
          "$route.path": function () {
            this.status = void 0, this.form = {
              uuid: "",
              device_uuid: "",
              device_name: "",
              target_type: "device_list",
              target_uuid: "",
              target_name: "",
              archive_uuid: "",
              archive_name: "",
              device_uuids: [],
              device_names: [],
              images: [],
              alarm_id: "",
              title: "",
              description: "",
              warranty_value: 0,
              warranty_unit: "day",
              cycle_value: 1,
              cycle_unit: "day",
              cycle_type: "month",
              start_date: "",
              next_date: "",
              scheduled_date: "",
              stop_on_expire: !0,
              dispatch_advance_value: 1,
              dispatch_advance_unit: "day",
              priority: "medium",
              status: "",
              assignee_uuid: "",
              assignee_name: "",
              reporter_name: "",
              manufacturer: "",
              model: "",
              serial_number: "",
              install_date: "",
              expire_date: "",
              remark: ""
            }, this.planTreeKeys = [], this.repairTreeKeys = [], this.alarmPrefillKey = "", this.applyAlarmPrefill(), this.load(), this.loadStats();
          },
          "$route.query": function () {
            this.applyAlarmPrefill();
          }
        },
        methods: {
          loadOptions: function () {
            var v_65 = this;
            Promise.all([v_14.a.options(), Object(v_13.j)().catch(function () {
              return {
                data: {}
              };
            })]).then(function (arg_67) {
              var v_68 = Object(v_12.a)(arg_67, 2),
                v_69 = v_68[0],
                v_70 = v_68[1],
                v_71 = v_69.data || {},
                v_72 = v_71.data && !Array.isArray(v_71.data) ? v_71.data : v_71.list && !Array.isArray(v_71.list) ? v_71.list : v_71;
              if (v_72) {
                v_65.devices = v_72.devices || [];
                var v_73 = v_70 && v_70.data ? v_70.data : {},
                  v_74 = 0 === v_73.code && Array.isArray(v_73.list) ? v_73.list : v_72.device_tree || [];
                v_65.deviceTree = v_65.decorateDeviceTree(v_74), v_65.archives = v_72.archives || [], v_65.organization = v_72.organization || {}, v_65.users = v_72.users || [], v_65.applyAlarmPrefill(!0);
              }
            });
          },
          applyAlarmPrefill: function () {
            var v_83 = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if ("repair" === this.mode) {
              var v_84 = this.$route.query || {},
                v_85 = String(v_84.alarm_id || "");
              if (v_85) {
                if ("1" === v_84.alarm_prefill) {
                  var v_86 = String(v_84.device_uuid || ""),
                    v_87 = "".concat(v_85, ":").concat(v_86);
                  if ((v_83 || this.alarmPrefillKey !== v_87) && (!(v_83 && this.form.alarm_id === v_85 && v_86 && this.form.device_uuids && this.form.device_uuids.length) || this.form.device_uuids.includes(v_86))) {
                    if (this.form.alarm_id !== v_85) {
                      this.form = {
                        uuid: "",
                        device_uuid: "",
                        device_name: "",
                        target_type: "device_list",
                        target_uuid: "",
                        target_name: "",
                        archive_uuid: "",
                        archive_name: "",
                        device_uuids: [],
                        device_names: [],
                        images: [],
                        alarm_id: "",
                        title: "",
                        description: "",
                        warranty_value: 0,
                        warranty_unit: "day",
                        cycle_value: 1,
                        cycle_unit: "day",
                        cycle_type: "month",
                        start_date: "",
                        next_date: "",
                        scheduled_date: "",
                        stop_on_expire: !0,
                        dispatch_advance_value: 1,
                        dispatch_advance_unit: "day",
                        priority: "medium",
                        status: "",
                        assignee_uuid: "",
                        assignee_name: "",
                        reporter_name: "",
                        manufacturer: "",
                        model: "",
                        serial_number: "",
                        install_date: "",
                        expire_date: "",
                        remark: ""
                      }, this.editing = !1;
                      var v_88 = this.$store.getters["account/user"] || {};
                      this.form.reporter_name = v_88.name || v_88.Name || v_88.username || v_88.Username || "";
                    }
                    if (this.form.alarm_id = v_85, !v_86) return this.alarmPrefillKey = v_87, this.visible = !0, void this.clearAlarmPrefillQuery(v_84);
                    var v_89 = this.deviceMap[v_86] || {
                      uuid: v_86,
                      name: String(v_84.device_name || "")
                    };
                    this.form.target_type = "device_list", this.form.target_uuid = v_89.uuid, this.form.target_name = v_89.name, this.form.device_uuid = v_89.uuid, this.form.device_name = v_89.name, this.form.device_uuids = [v_89.uuid], this.form.device_names = v_89.name ? [v_89.name] : [], this.repairTreeKeys = [v_89.uuid], this.alarmPrefillKey = v_87, this.visible = !0, this.clearAlarmPrefillQuery(v_84);
                  }
                } else this.clearAlarmPrefillQuery(v_84);
              }
            }
          },
          clearAlarmPrefillQuery: function (arg_97) {
            var v_98 = Object(v_11.a)({}, arg_97);
            delete v_98.alarm_id, delete v_98.device_uuid, delete v_98.device_name, delete v_98.alarm_prefill, this.$router.replace({
              path: this.$route.path,
              query: v_98
            });
          },
          load: function () {
            var v_101 = this;
            this.loading = !0;
            var v_102 = {
              keyword: this.keyword,
              status: this.status || ""
            };
            "plan" === this.mode && (v_102.target_type = this.planTargetType || "");
            var v_103 = v_14.a.archiveList;
            "plan" === this.mode && (v_103 = v_14.a.planList), "repair" === this.mode && (v_103 = v_14.a.repairList), "workOrder" === this.mode && (v_103 = v_14.a.workOrderList), "myWorkOrder" === this.mode && (v_103 = v_14.a.myWorkOrderList), v_103(v_102).then(function (arg_107) {
              var v_108 = arg_107.data || {};
              v_101.list = v_108.list || v_108.data || [];
            }).finally(function () {
              v_101.loading = !1;
            });
          },
          loadStats: function () {
            var v_111 = this;
            v_14.a.stats().then(function (arg_113) {
              var v_114 = arg_113.data || {},
                v_115 = v_114.data && !Array.isArray(v_114.data) ? v_114.data : v_114;
              v_111.stats = Object(v_11.a)(Object(v_11.a)({}, v_111.stats), v_115 || {});
            }).catch(function () {});
          },
          openCreate: function () {
            if (this.editing = !1, this.form = {
              uuid: "",
              device_uuid: "",
              device_name: "",
              target_type: "device_list",
              target_uuid: "",
              target_name: "",
              archive_uuid: "",
              archive_name: "",
              device_uuids: [],
              device_names: [],
              images: [],
              alarm_id: "",
              title: "",
              description: "",
              warranty_value: 0,
              warranty_unit: "day",
              cycle_value: 1,
              cycle_unit: "day",
              cycle_type: "month",
              start_date: "",
              next_date: "",
              scheduled_date: "",
              stop_on_expire: !0,
              dispatch_advance_value: 1,
              dispatch_advance_unit: "day",
              priority: "medium",
              status: "",
              assignee_uuid: "",
              assignee_name: "",
              reporter_name: "",
              manufacturer: "",
              model: "",
              serial_number: "",
              install_date: "",
              expire_date: "",
              remark: ""
            }, this.planTreeKeys = [], this.repairTreeKeys = [], "repair" === this.mode) {
              var v_119 = this.$store.getters["account/user"] || {};
              this.form.reporter_name = v_119.name || v_119.Name || v_119.username || v_119.Username || "";
            }
            this.form.status = this.statusOptions[0] && this.statusOptions[0].value, "plan" === this.mode && (this.form.start_date = v_16()().format("YYYY-MM-DD"), this.form.next_date = this.form.start_date), this.visible = !0;
          },
          openEdit: function (arg_121) {
            this.editing = !0, this.form = Object(v_11.a)(Object(v_11.a)({}, {
              uuid: "",
              device_uuid: "",
              device_name: "",
              target_type: "device_list",
              target_uuid: "",
              target_name: "",
              archive_uuid: "",
              archive_name: "",
              device_uuids: [],
              device_names: [],
              images: [],
              alarm_id: "",
              title: "",
              description: "",
              warranty_value: 0,
              warranty_unit: "day",
              cycle_value: 1,
              cycle_unit: "day",
              cycle_type: "month",
              start_date: "",
              next_date: "",
              scheduled_date: "",
              stop_on_expire: !0,
              dispatch_advance_value: 1,
              dispatch_advance_unit: "day",
              priority: "medium",
              status: "",
              assignee_uuid: "",
              assignee_name: "",
              reporter_name: "",
              manufacturer: "",
              model: "",
              serial_number: "",
              install_date: "",
              expire_date: "",
              remark: ""
            }), arg_121), this.form.images = this.parseImages(arg_121.images), "plan" === this.mode ? (this.form.target_type = arg_121.target_type || "device_list", this.form.target_uuid = arg_121.target_uuid || arg_121.archive_uuid || arg_121.device_uuid || "", this.form.target_name = arg_121.target_name || arg_121.device_name || "", this.form.device_uuids = this.parseList(arg_121.device_uuids), "device_list" === this.form.target_type && 0 === this.form.device_uuids.length && this.form.target_uuid && (this.form.device_uuids = [this.form.target_uuid]), this.form.device_names = this.parseList(arg_121.device_names), "device_list" === this.form.target_type && 0 === this.form.device_names.length && this.form.target_name && (this.form.device_names = [this.form.target_name]), this.planTreeKeys = this.form.device_uuids.slice(), "device_archive" === this.form.target_type && (this.planTreeKeys = []), this.form.start_date = arg_121.start_date || arg_121.next_date || "", this.form.warranty_value = Number(arg_121.warranty_value || 0), this.form.cycle_value = Number(arg_121.cycle_value || 1), this.form.dispatch_advance_value = Number(arg_121.dispatch_advance_value || 1)) : "repair" === this.mode && (this.form.target_type = arg_121.target_type || "device_list", this.form.target_uuid = arg_121.target_uuid || arg_121.archive_uuid || arg_121.device_uuid || "", this.form.target_name = arg_121.target_name || arg_121.device_name || "", this.form.device_uuids = this.parseList(arg_121.device_uuids), 0 === this.form.device_uuids.length && this.form.device_uuid && (this.form.device_uuids = [this.form.device_uuid]), this.repairTreeKeys = "device_list" === this.form.target_type ? this.form.device_uuids.slice() : []), this.visible = !0;
          },
          syncDevice: function (arg_123) {
            var v_124 = this.devices.find(function (arg_127) {
              return arg_127.uuid === arg_123;
            });
            this.form.device_name = v_124 ? v_124.name : "";
          },
          syncAssignee: function (arg_129) {
            var v_130 = this.users.find(function (arg_133) {
              return arg_133.uuid === arg_129;
            });
            this.form.assignee_name = v_130 ? v_130.name || v_130.username : "";
          },
          onPlanTargetTypeChange: function () {
            this.form.target_uuid = "", this.form.target_name = "", this.form.device_uuids = [], this.form.device_names = [], this.planTreeKeys = [], this.form.device_uuid = "", this.form.device_name = "", this.form.archive_uuid = "", this.form.archive_name = "";
          },
          syncPlanTarget: function (arg_135) {
            if ("device_archive" === this.form.target_type) {
              var v_136 = this.archives.find(function (arg_141) {
                return arg_141.uuid === arg_135;
              });
              this.form.archive_uuid = v_136 ? v_136.uuid : "", this.form.archive_name = v_136 ? v_136.device_name : "", this.form.target_name = v_136 ? v_136.device_name : "", this.form.device_uuid = v_136 ? v_136.device_uuid : "", this.form.device_name = v_136 ? v_136.device_name : "";
            } else {
              var v_137 = this.devices.find(function (arg_143) {
                return arg_143.uuid === arg_135;
              });
              this.form.device_uuid = v_137 ? v_137.uuid : "", this.form.device_name = v_137 ? v_137.name : "", this.form.target_name = v_137 ? v_137.name : "", this.form.archive_uuid = "", this.form.archive_name = "";
            }
          },
          syncPlanTargets: function (arg_145) {
            var v_146 = this,
              v_147 = this.getSelectedDeviceUuids(arg_145),
              v_148 = v_147.map(function (arg_153) {
                return v_146.deviceMap[arg_153];
              }).filter(Boolean).map(function (arg_155) {
                return arg_155.name;
              });
            this.form.device_uuids = v_147, this.form.device_names = v_148, this.form.target_uuid = v_147[0] || "", this.form.target_name = v_148.join(", "), this.form.device_uuid = v_147[0] || "", this.form.device_name = v_148[0] || "";
          },
          onRepairTargetTypeChange: function () {
            this.form.target_uuid = "", this.form.target_name = "", this.form.archive_uuid = "", this.form.archive_name = "", this.form.device_uuid = "", this.form.device_name = "", this.form.device_uuids = [], this.form.device_names = [], this.repairTreeKeys = [];
          },
          syncRepairTargets: function (arg_157) {
            var v_158 = this,
              v_159 = this.getSelectedDeviceUuids(arg_157),
              v_160 = v_159.map(function (arg_165) {
                return v_158.deviceMap[arg_165];
              }).filter(Boolean).map(function (arg_167) {
                return arg_167.name;
              });
            this.form.device_uuids = v_159, this.form.device_names = v_160, this.form.device_uuid = v_159[0] || "", this.form.device_name = v_160[0] || "", this.form.target_uuid = v_159[0] || "", this.form.target_name = v_160.join(", "), this.form.archive_uuid = "", this.form.archive_name = "";
          },
          syncRepairArchive: function (arg_169) {
            var v_170 = this.archives.find(function (arg_173) {
              return arg_173.uuid === arg_169;
            });
            this.form.archive_uuid = v_170 ? v_170.uuid : "", this.form.archive_name = v_170 ? v_170.device_name : "", this.form.target_uuid = v_170 ? v_170.uuid : "", this.form.target_name = v_170 ? v_170.device_name : "", this.form.device_uuid = v_170 ? v_170.device_uuid : "", this.form.device_name = v_170 ? v_170.device_name : "", this.form.device_uuids = v_170 && v_170.device_uuid ? [v_170.device_uuid] : [], this.form.device_names = v_170 && v_170.device_name ? [v_170.device_name] : [], this.repairTreeKeys = [];
          },
          parseImages: function (arg_175) {
            if (Array.isArray(arg_175)) return arg_175;
            if (!arg_175) return [];
            try {
              var v_176 = JSON.parse(arg_175);
              return Array.isArray(v_176) ? v_176 : [];
            } catch (v_179) {
              return [];
            }
          },
          beforeRepairUpload: function (arg_181) {
            var v_182 = this,
              v_183 = String(arg_181.type || "").toLowerCase(),
              v_184 = String(arg_181.name || "").toLowerCase().split(".").pop();
            if (!["image/jpeg", "image/png"].includes(v_183) && !["jpg", "jpeg", "png"].includes(v_184)) return this.$message.error(this.$t("maintenance.repair.invalidImageType")), !1;
            if (arg_181.size > 5242880) return this.$message.error(this.$t("maintenance.repair.invalidImageSize")), !1;
            if (this.form.images.length >= 5) return this.$message.warning(this.$t("maintenance.repair.maxImages")), !1;
            var v_185 = new FileReader();
            return v_185.onload = function (arg_191) {
              v_182.form.images.length < 5 && v_182.form.images.push({
                name: arg_181.name,
                url: arg_191.target.result
              });
            }, v_185.onerror = function () {
              return v_182.$message.error(v_182.$t("maintenance.repair.imageReadFailed"));
            }, v_185.readAsDataURL(arg_181), !1;
          },
          removeRepairImage: function (arg_193) {
            this.form.images.splice(arg_193, 1);
          },
          decorateDeviceTree: function (arg_195) {
            var v_196 = this;
            return (arg_195 || []).map(function (arg_199) {
              return Object(v_11.a)(Object(v_11.a)({}, arg_199), {}, {
                children: v_196.decorateDeviceTree(arg_199.children)
              });
            });
          },
          getSelectedDeviceUuids: function (arg_201) {
            var v_202 = new Set(Array.isArray(arg_201) ? arg_201 : []),
              v_203 = [],
              v_204 = {},
              v_205 = function (arg_213) {
                (arg_213 || []).forEach(function (arg_215) {
                  1 === (arg_215.value || {}).type && arg_215.key && !v_204[arg_215.key] && (v_204[arg_215.key] = !0, v_203.push(arg_215.key)), v_205(arg_215.children);
                });
              },
              v_206 = function (arg_217) {
                (arg_217 || []).forEach(function (arg_219) {
                  v_202.has(arg_219.key) && (arg_219.value && 1 === arg_219.value.type ? v_204[arg_219.key] || (v_204[arg_219.key] = !0, v_203.push(arg_219.key)) : v_205(arg_219.children)), v_206(arg_219.children);
                });
              };
            return v_206(this.deviceTree), v_203;
          },
          parseList: function (arg_221) {
            if (Array.isArray(arg_221)) return arg_221;
            if (!arg_221) return [];
            try {
              var v_222 = JSON.parse(arg_221);
              return Array.isArray(v_222) ? v_222 : [arg_221];
            } catch (v_225) {
              return String(arg_221).split(",").map(function (arg_227) {
                return arg_227.trim();
              }).filter(Boolean);
            }
          },
          datePickerValue: function (arg_229) {
            return arg_229 ? v_16()(arg_229, "YYYY-MM-DD") : null;
          },
          onDateChange: function (arg_231, arg_232) {
            this.form[arg_231] = arg_232 ? arg_232.format("YYYY-MM-DD") : "", "start_date" !== arg_231 || this.form.next_date || (this.form.next_date = this.form.start_date);
          },
          save: function () {
            var v_235 = this;
            if (("plan" !== this.mode || this.validatePlan()) && ("repair" !== this.mode || this.validateRepair())) {
              var v_236;
              this.saving = !0, "plan" === this.mode && (v_236 = this.editing ? v_14.a.planEdit : v_14.a.planAdd), "repair" === this.mode && (v_236 = v_14.a.repairAdd), "workOrder" === this.mode && (v_236 = v_14.a.workOrderEdit), "myWorkOrder" === this.mode && (v_236 = v_14.a.myWorkOrderEdit), "archive" === this.mode && (v_236 = this.editing ? v_14.a.archiveEdit : v_14.a.archiveAdd), "plan" === this.mode && (this.form.next_date = this.form.start_date, this.form.cycle_type = "".concat(this.form.cycle_value).concat(this.form.cycle_unit));
              var v_237 = Object(v_11.a)({}, this.form);
              "plan" === this.mode && (v_237.device_uuids = JSON.stringify(this.form.device_uuids || []), v_237.device_names = JSON.stringify(this.form.device_names || [])), "repair" === this.mode && (v_237.alarm_id = this.form.alarm_id ? Number(this.form.alarm_id) : 0, v_237.device_uuids = JSON.stringify(this.form.device_uuids || []), v_237.device_names = JSON.stringify(this.form.device_names || []), v_237.images = JSON.stringify(this.form.images || [])), v_236(v_237).then(function () {
                v_235.$message.success(v_235.$t("maintenance.saveSuccess")), v_235.visible = !1, v_235.load(), v_235.loadStats();
              }).catch(function () {
                v_235.$message.error(v_235.$t("maintenance.saveFailed"));
              }).finally(function () {
                v_235.saving = !1;
              });
            }
          },
          validatePlan: function () {
            var v_241 = "device_list" === this.form.target_type ? this.form.device_uuids && this.form.device_uuids.length > 0 : this.form.target_uuid;
            return this.form.title && v_241 && this.form.start_date ? !(!this.form.cycle_value || this.form.cycle_value < 1) || (this.$message.warning(this.$t("maintenance.plan.invalidCycle")), !1) : (this.$message.warning(this.$t("maintenance.plan.requiredFields")), !1);
          },
          validateRepair: function () {
            return !!(("device_archive" === this.form.target_type ? Boolean(this.form.target_uuid) : Boolean(this.form.device_uuids && this.form.device_uuids.length)) && String(this.form.title || "").trim() && String(this.form.description || "").trim() && String(this.form.reporter_name || "").trim()) || (this.$message.warning(this.$t("maintenance.repair.requiredFields")), !1);
          },
          remove: function (arg_243) {
            var v_244,
              v_245 = this;
            "plan" === this.mode && (v_244 = v_14.a.planDelete), "repair" === this.mode && (v_244 = v_14.a.repairDelete), "workOrder" === this.mode && (v_244 = v_14.a.workOrderDelete), "archive" === this.mode && (v_244 = v_14.a.archiveDelete), v_244({
              uuid: arg_243.uuid
            }).then(function (arg_249) {
              var v_250 = arg_249 && arg_249.data ? Number(arg_249.data.code) : -1;
              if (![0, 200].includes(v_250)) throw new Error("maintenance delete failed");
              v_245.$message.success(v_245.$t("maintenance.deleteSuccess")), v_245.load(), v_245.loadStats();
            }).catch(function () {
              v_245.$message.error(v_245.$t("maintenance.deleteFailed"));
            });
          },
          canDeleteRecord: function (arg_253) {
            return !!this.canDelete && ("repair" !== this.mode || !arg_253.work_order_uuid);
          },
          createOrder: function (arg_255) {
            var v_256 = this;
            this.$confirm({
              title: this.$t("maintenance.createOrder"),
              content: this.$t("maintenance.confirmCreateOrder"),
              onOk: function () {
                return v_14.a.repairCreateOrder({
                  uuid: arg_255.uuid
                }).then(function () {
                  v_256.$message.success(v_256.$t("maintenance.orderCreated")), v_256.load(), v_256.loadStats();
                }).catch(function () {
                  v_256.$message.error(v_256.$t("maintenance.createOrderFailed"));
                });
              }
            });
          },
          alarmSummary: function (arg_259) {
            var v_260 = this;
            return (Array.isArray(arg_259 && arg_259.alarms) ? arg_259.alarms : arg_259 && arg_259.alarms ? [arg_259.alarms] : []).map(function (arg_263) {
              return arg_263 && "object" === Object(v_10.a)(arg_263) ? v_260.translateMaintenanceText(arg_263.alarm_name || arg_263.alarm_message || arg_263.name || arg_263.message || arg_263.title) : v_260.translateMaintenanceText(arg_263);
            }).filter(Boolean).join(", ");
          },
          dispatcherLabel: function (arg_265) {
            return arg_265 ? "system" === arg_265 ? this.$t("maintenance.dispatcher.system") : arg_265 : "-";
          },
          translateMaintenanceText: function (arg_267) {
            var v_268 = this.extractMaintenanceText(arg_267);
            return v_268 ? this.$te(v_268) && this.extractMaintenanceText(this.$t(v_268)) || v_268 : "";
          },
          extractMaintenanceText: function (arg_271) {
            var v_272 = this;
            if (null == arg_271) return "";
            if ("string" == typeof arg_271 || "number" == typeof arg_271 || "boolean" == typeof arg_271) return String(arg_271);
            if (Array.isArray(arg_271)) return arg_271.map(function (arg_283) {
              return v_272.extractMaintenanceText(arg_283);
            }).filter(Boolean).join(", ");
            if ("object" === Object(v_10.a)(arg_271)) for (var v_273 = 0, v_274 = [this.mode, "name", "title", "label", "message", "text", "value", "alarm_name", "alarm_message"]; v_273 < v_274.length; v_273++) {
              var v_275 = v_274[v_273];
              if (Object.prototype.hasOwnProperty.call(arg_271, v_275)) {
                var v_276 = this.extractMaintenanceText(arg_271[v_275]);
                if (v_276) return v_276;
              }
            }
            return "";
          },
          statusLabel: function (arg_285) {
            var v_286 = this.statusOptions.find(function (arg_289) {
              return arg_289.value === arg_285;
            });
            return v_286 ? v_286.label : arg_285;
          },
          cycleLabel: function (arg_291) {
            return this.$t("maintenance.cycle.".concat(arg_291));
          },
          planCycleLabel: function (arg_293) {
            if (!arg_293) return "";
            var v_294 = arg_293.cycle_value || 0,
              v_295 = arg_293.cycle_unit || "day";
            return "".concat(v_294, " ").concat(this.$t("maintenance.units.".concat(v_295)));
          },
          statusColor: function (arg_299) {
            return {
              active: "green",
              assigned: "blue",
              in_progress: "orange",
              closed: "green",
              paused: "orange",
              pending: "gold",
              disabled: "grey",
              scrapped: "red"
            }[arg_299] || "blue";
          },
          priorityLabel: function (arg_301) {
            return this.$t("maintenance.priority.".concat(arg_301));
          },
          priorityColor: function (arg_303) {
            return {
              low: "green",
              medium: "orange",
              high: "red"
            }[arg_303] || "blue";
          }
        }
      },
      v_18 = v_17,
      v_19 = (arg_9("f1ea"), arg_9("2877")),
      v_20 = Object(v_19.a)(v_18, function () {
        var v_305 = this,
          v_306 = v_305._self._c;
        return v_306("a-card", {
          attrs: {
            title: v_305.title,
            bordered: !1
          }
        }, [v_306("div", {
          staticClass: "maintenance-toolbar"
        }, ["plan" === v_305.mode ? v_306("a-select", {
          staticStyle: {
            width: "180px"
          },
          attrs: {
            value: v_305.organization.uuid,
            disabled: "",
            placeholder: v_305.$t("maintenance.plan.selectOrganization")
          }
        }, [v_305.organization.uuid ? v_306("a-select-option", {
          attrs: {
            value: v_305.organization.uuid
          }
        }, [v_305._v(" " + v_305._s(v_305.organization.name) + " ")]) : v_305._e()], 1) : v_305._e(), "plan" === v_305.mode ? v_306("a-select", {
          staticStyle: {
            width: "160px"
          },
          attrs: {
            "allow-clear": "",
            placeholder: v_305.$t("maintenance.plan.allTypes")
          },
          on: {
            change: v_305.load
          },
          model: {
            value: v_305.planTargetType,
            callback: function (arg_309) {
              v_305.planTargetType = arg_309;
            },
            expression: "planTargetType"
          }
        }, [v_306("a-select-option", {
          attrs: {
            value: "device_list"
          }
        }, [v_305._v(v_305._s(v_305.$t("maintenance.plan.deviceList")))]), v_306("a-select-option", {
          attrs: {
            value: "device_archive"
          }
        }, [v_305._v(v_305._s(v_305.$t("maintenance.plan.deviceArchive")))])], 1) : v_305._e(), v_306("a-input-search", {
          staticStyle: {
            width: "260px"
          },
          attrs: {
            placeholder: v_305.$t("maintenance.searchPlaceholder")
          },
          on: {
            search: v_305.load
          },
          model: {
            value: v_305.keyword,
            callback: function (arg_311) {
              v_305.keyword = arg_311;
            },
            expression: "keyword"
          }
        }), v_306("a-select", {
          staticStyle: {
            width: "150px"
          },
          attrs: {
            "allow-clear": "",
            placeholder: v_305.$t("maintenance.statusPlaceholder")
          },
          on: {
            change: v_305.load
          },
          model: {
            value: v_305.status,
            callback: function (arg_313) {
              v_305.status = arg_313;
            },
            expression: "status"
          }
        }, v_305._l(v_305.statusOptions, function (arg_315) {
          return v_306("a-select-option", {
            key: arg_315.value,
            attrs: {
              value: arg_315.value
            }
          }, [v_305._v(" " + v_305._s(arg_315.label) + " ")]);
        }), 1), v_305.canCreate ? v_306("a-button", {
          attrs: {
            type: "primary",
            icon: "plus"
          },
          on: {
            click: v_305.openCreate
          }
        }, [v_305._v(v_305._s(v_305.createText))]) : v_305._e(), v_306("a-button", {
          attrs: {
            icon: "reload"
          },
          on: {
            click: v_305.load
          }
        }, [v_305._v(v_305._s(v_305.$t("maintenance.refresh")))])], 1), v_306("div", {
          staticClass: "maintenance-summary"
        }, v_305._l(v_305.summaryItems, function (arg_317) {
          return v_306("div", {
            key: arg_317.key,
            staticClass: "maintenance-summary-item"
          }, [v_306("div", {
            staticClass: "maintenance-summary-label"
          }, [v_305._v(v_305._s(arg_317.label))]), v_306("div", {
            staticClass: "maintenance-summary-value",
            class: "is-".concat(arg_317.key)
          }, [v_305._v(v_305._s(v_305.stats[arg_317.key] || 0))])]);
        }), 0), v_306("a-table", {
          attrs: {
            loading: v_305.loading,
            columns: v_305.columns,
            "data-source": v_305.list,
            "row-key": function (arg_319) {
              return arg_319.uuid;
            },
            pagination: {
              pageSize: 10
            },
            size: "middle"
          },
          scopedSlots: v_305._u([{
            key: "status",
            fn: function (arg_321) {
              return [v_306("a-tag", {
                attrs: {
                  color: v_305.statusColor(arg_321)
                }
              }, [v_305._v(v_305._s(v_305.statusLabel(arg_321)))])];
            }
          }, {
            key: "priority",
            fn: function (arg_323) {
              return [v_306("a-tag", {
                attrs: {
                  color: v_305.priorityColor(arg_323)
                }
              }, [v_305._v(v_305._s(v_305.priorityLabel(arg_323)))])];
            }
          }, {
            key: "maintenanceTitle",
            fn: function (arg_325) {
              return [v_305._v(" " + v_305._s(v_305.translateMaintenanceText(arg_325)) + " ")];
            }
          }, {
            key: "planCycle",
            fn: function (arg_327, arg_328) {
              return [v_305._v(" " + v_305._s(v_305.planCycleLabel(arg_328)) + " ")];
            }
          }, {
            key: "alarms",
            fn: function (arg_331, arg_332) {
              return [arg_332.alarm_count ? v_306("a-tooltip", {
                attrs: {
                  title: v_305.alarmSummary(arg_332)
                }
              }, [v_306("span", {
                staticClass: "maintenance-alarm-count"
              }, [v_305._v(v_305._s(arg_332.alarm_count))])]) : v_306("span", [v_305._v("-")])];
            }
          }, {
            key: "dispatcher",
            fn: function (arg_335) {
              return [v_305._v(" " + v_305._s(v_305.dispatcherLabel(arg_335)) + " ")];
            }
          }, {
            key: "actions",
            fn: function (arg_337) {
              return [v_305.canEdit ? v_306("a-button", {
                attrs: {
                  type: "link",
                  size: "small"
                },
                on: {
                  click: function (arg_339) {
                    return v_305.openEdit(arg_337);
                  }
                }
              }, [v_305._v(" " + v_305._s(v_305.$t("maintenance.edit")) + " ")]) : v_305._e(), "repair" === v_305.mode && v_305.canCreateOrder && !arg_337.work_order_uuid ? v_306("a-button", {
                attrs: {
                  type: "link",
                  size: "small"
                },
                on: {
                  click: function (arg_341) {
                    return v_305.createOrder(arg_337);
                  }
                }
              }, [v_305._v(" " + v_305._s(v_305.$t("maintenance.createOrder")) + " ")]) : "repair" === v_305.mode && arg_337.work_order_uuid ? v_306("span", {
                staticClass: "maintenance-order-created"
              }, [v_305._v(" " + v_305._s(v_305.$t("maintenance.orderCreated")) + " ")]) : v_305._e(), v_305.canDeleteRecord(arg_337) ? v_306("a-popconfirm", {
                attrs: {
                  title: v_305.$t("maintenance.deleteConfirm")
                },
                on: {
                  confirm: function (arg_343) {
                    return v_305.remove(arg_337);
                  }
                }
              }, [v_306("a-button", {
                staticClass: "danger-link",
                attrs: {
                  type: "link",
                  size: "small"
                }
              }, [v_305._v(v_305._s(v_305.$t("maintenance.delete")))])], 1) : v_305._e()];
            }
          }])
        }), "plan" === v_305.mode ? v_306("a-drawer", {
          attrs: {
            title: v_305.editing ? v_305.$t("maintenance.edit") : v_305.$t("maintenance.plan.create"),
            visible: v_305.visible,
            width: "560",
            "mask-closable": !1
          },
          on: {
            close: function (arg_345) {
              v_305.visible = !1;
            }
          }
        }, [v_306("a-form-model", {
          attrs: {
            model: v_305.form,
            "label-col": {
              span: 7
            },
            "wrapper-col": {
              span: 16
            }
          }
        }, [v_306("a-form-model-item", {
          attrs: {
            label: v_305.$t("maintenance.plan.planName"),
            required: ""
          }
        }, [v_306("a-input", {
          model: {
            value: v_305.form.title,
            callback: function (arg_347) {
              v_305.$set(v_305.form, "title", arg_347);
            },
            expression: "form.title"
          }
        })], 1), v_306("a-form-model-item", {
          attrs: {
            label: v_305.$t("maintenance.plan.target"),
            required: ""
          }
        }, [v_306("a-radio-group", {
          on: {
            change: v_305.onPlanTargetTypeChange
          },
          model: {
            value: v_305.form.target_type,
            callback: function (arg_349) {
              v_305.$set(v_305.form, "target_type", arg_349);
            },
            expression: "form.target_type"
          }
        }, [v_306("a-radio", {
          attrs: {
            value: "device_list"
          }
        }, [v_305._v(v_305._s(v_305.$t("maintenance.plan.deviceList")))]), v_306("a-radio", {
          attrs: {
            value: "device_archive"
          }
        }, [v_305._v(v_305._s(v_305.$t("maintenance.plan.deviceArchive")))])], 1)], 1), "device_list" === v_305.form.target_type ? v_306("a-form-model-item", {
          attrs: {
            label: v_305.$t("maintenance.plan.deviceName"),
            required: ""
          }
        }, [v_306("a-tree-select", {
          staticStyle: {
            width: "100%"
          },
          attrs: {
            "show-search": "",
            "tree-checkable": "",
            "allow-clear": "",
            placeholder: v_305.$t("maintenance.plan.selectDevice"),
            "tree-data": v_305.deviceTree,
            "replace-fields": {
              value: "key",
              title: "text",
              children: "children"
            },
            "dropdown-style": {
              maxHeight: "400px",
              overflow: "auto"
            },
            "tree-default-expand-all": "",
            "tree-node-filter-prop": "title"
          },
          on: {
            change: v_305.syncPlanTargets
          },
          model: {
            value: v_305.planTreeKeys,
            callback: function (arg_351) {
              v_305.planTreeKeys = arg_351;
            },
            expression: "planTreeKeys"
          }
        })], 1) : v_306("a-form-model-item", {
          attrs: {
            label: v_305.$t("maintenance.plan.deviceArchive"),
            required: ""
          }
        }, [v_306("a-select", {
          staticStyle: {
            width: "100%"
          },
          attrs: {
            "show-search": "",
            "allow-clear": "",
            placeholder: v_305.$t("maintenance.plan.selectArchive")
          },
          on: {
            change: v_305.syncPlanTarget
          },
          model: {
            value: v_305.form.target_uuid,
            callback: function (arg_353) {
              v_305.$set(v_305.form, "target_uuid", arg_353);
            },
            expression: "form.target_uuid"
          }
        }, v_305._l(v_305.archives, function (arg_355) {
          return v_306("a-select-option", {
            key: arg_355.uuid,
            attrs: {
              value: arg_355.uuid
            }
          }, [v_305._v(" " + v_305._s(arg_355.device_name) + " ")]);
        }), 1)], 1), v_306("a-form-model-item", {
          attrs: {
            label: v_305.$t("maintenance.plan.warrantyTime"),
            required: ""
          }
        }, [v_306("div", {
          staticClass: "maintenance-unit-control"
        }, [v_306("a-input-number", {
          attrs: {
            min: 0
          },
          model: {
            value: v_305.form.warranty_value,
            callback: function (arg_357) {
              v_305.$set(v_305.form, "warranty_value", arg_357);
            },
            expression: "form.warranty_value"
          }
        }), v_306("a-select", {
          model: {
            value: v_305.form.warranty_unit,
            callback: function (arg_359) {
              v_305.$set(v_305.form, "warranty_unit", arg_359);
            },
            expression: "form.warranty_unit"
          }
        }, v_305._l(v_305.maintenanceUnits, function (arg_361) {
          return v_306("a-select-option", {
            key: arg_361.value,
            attrs: {
              value: arg_361.value
            }
          }, [v_305._v(" " + v_305._s(arg_361.label) + " ")]);
        }), 1)], 1)]), v_306("a-form-model-item", {
          attrs: {
            label: v_305.$t("maintenance.plan.cycle"),
            required: ""
          }
        }, [v_306("div", {
          staticClass: "maintenance-unit-control"
        }, [v_306("a-input-number", {
          attrs: {
            min: 1
          },
          model: {
            value: v_305.form.cycle_value,
            callback: function (arg_363) {
              v_305.$set(v_305.form, "cycle_value", arg_363);
            },
            expression: "form.cycle_value"
          }
        }), v_306("a-select", {
          model: {
            value: v_305.form.cycle_unit,
            callback: function (arg_365) {
              v_305.$set(v_305.form, "cycle_unit", arg_365);
            },
            expression: "form.cycle_unit"
          }
        }, v_305._l(v_305.maintenanceUnits, function (arg_367) {
          return v_306("a-select-option", {
            key: arg_367.value,
            attrs: {
              value: arg_367.value
            }
          }, [v_305._v(" " + v_305._s(arg_367.label) + " ")]);
        }), 1)], 1)]), v_306("a-form-model-item", {
          attrs: {
            label: v_305.$t("maintenance.plan.startDate"),
            required: ""
          }
        }, [v_306("a-date-picker", {
          staticStyle: {
            width: "100%"
          },
          attrs: {
            value: v_305.datePickerValue(v_305.form.start_date),
            format: "YYYY-MM-DD",
            placeholder: v_305.$t("maintenance.selectDate")
          },
          on: {
            change: function (arg_369) {
              return v_305.onDateChange("start_date", arg_369);
            }
          }
        })], 1), v_306("a-form-model-item", {
          attrs: {
            "wrapper-col": {
              span: 16,
              offset: 7
            }
          }
        }, [v_306("a-checkbox", {
          model: {
            value: v_305.form.stop_on_expire,
            callback: function (arg_371) {
              v_305.$set(v_305.form, "stop_on_expire", arg_371);
            },
            expression: "form.stop_on_expire"
          }
        }, [v_305._v(" " + v_305._s(v_305.$t("maintenance.plan.stopOnExpire")) + " ")])], 1), v_306("a-form-model-item", {
          attrs: {
            label: v_305.$t("maintenance.plan.dispatchAdvance"),
            required: ""
          }
        }, [v_306("div", {
          staticClass: "maintenance-unit-control"
        }, [v_306("a-input-number", {
          attrs: {
            min: 0
          },
          model: {
            value: v_305.form.dispatch_advance_value,
            callback: function (arg_373) {
              v_305.$set(v_305.form, "dispatch_advance_value", arg_373);
            },
            expression: "form.dispatch_advance_value"
          }
        }), v_306("a-select", {
          model: {
            value: v_305.form.dispatch_advance_unit,
            callback: function (arg_375) {
              v_305.$set(v_305.form, "dispatch_advance_unit", arg_375);
            },
            expression: "form.dispatch_advance_unit"
          }
        }, v_305._l(v_305.maintenanceUnits, function (arg_377) {
          return v_306("a-select-option", {
            key: arg_377.value,
            attrs: {
              value: arg_377.value
            }
          }, [v_305._v(" " + v_305._s(arg_377.label) + " ")]);
        }), 1)], 1)]), v_306("a-form-model-item", {
          attrs: {
            label: v_305.$t("maintenance.fields.status")
          }
        }, [v_306("a-select", {
          staticStyle: {
            width: "100%"
          },
          model: {
            value: v_305.form.status,
            callback: function (arg_379) {
              v_305.$set(v_305.form, "status", arg_379);
            },
            expression: "form.status"
          }
        }, v_305._l(v_305.statusOptions, function (arg_381) {
          return v_306("a-select-option", {
            key: arg_381.value,
            attrs: {
              value: arg_381.value
            }
          }, [v_305._v(" " + v_305._s(arg_381.label) + " ")]);
        }), 1)], 1), v_306("a-form-model-item", {
          attrs: {
            label: v_305.$t("maintenance.fields.remark")
          }
        }, [v_306("a-textarea", {
          attrs: {
            rows: 3
          },
          model: {
            value: v_305.form.remark,
            callback: function (arg_383) {
              v_305.$set(v_305.form, "remark", arg_383);
            },
            expression: "form.remark"
          }
        })], 1)], 1), v_306("div", {
          staticClass: "maintenance-drawer-footer"
        }, [v_306("a-button", {
          on: {
            click: function (arg_385) {
              v_305.visible = !1;
            }
          }
        }, [v_305._v(v_305._s(v_305.$t("maintenance.plan.cancel")))]), v_306("a-button", {
          attrs: {
            type: "primary",
            loading: v_305.saving
          },
          on: {
            click: v_305.save
          }
        }, [v_305._v(v_305._s(v_305.$t("maintenance.plan.save")))])], 1)], 1) : "repair" === v_305.mode ? v_306("a-drawer", {
          attrs: {
            title: v_305.$t("maintenance.repair.create"),
            visible: v_305.visible,
            width: "960",
            "mask-closable": !1,
            "body-style": {
              paddingBottom: "72px"
            }
          },
          on: {
            close: function (arg_387) {
              v_305.visible = !1;
            }
          }
        }, [v_306("a-form-model", {
          attrs: {
            model: v_305.form,
            "label-col": {
              span: 6
            },
            "wrapper-col": {
              span: 17
            }
          }
        }, [v_306("a-form-model-item", {
          attrs: {
            label: v_305.$t("maintenance.repair.target"),
            required: ""
          }
        }, [v_306("a-radio-group", {
          on: {
            change: v_305.onRepairTargetTypeChange
          },
          model: {
            value: v_305.form.target_type,
            callback: function (arg_389) {
              v_305.$set(v_305.form, "target_type", arg_389);
            },
            expression: "form.target_type"
          }
        }, [v_306("a-radio", {
          attrs: {
            value: "device_list"
          }
        }, [v_305._v(v_305._s(v_305.$t("maintenance.repair.deviceList")))]), v_306("a-radio", {
          attrs: {
            value: "device_archive"
          }
        }, [v_305._v(v_305._s(v_305.$t("maintenance.repair.deviceArchive")))])], 1)], 1), "device_list" === v_305.form.target_type ? v_306("a-form-model-item", {
          attrs: {
            label: v_305.$t("maintenance.repair.deviceName"),
            required: ""
          }
        }, [v_306("a-tree-select", {
          staticStyle: {
            width: "100%"
          },
          attrs: {
            "show-search": "",
            "tree-checkable": "",
            "allow-clear": "",
            placeholder: v_305.$t("maintenance.repair.selectDevice"),
            "tree-data": v_305.deviceTree,
            "replace-fields": {
              value: "key",
              title: "text",
              children: "children"
            },
            "dropdown-style": {
              maxHeight: "400px",
              overflow: "auto"
            },
            "tree-default-expand-all": "",
            "tree-node-filter-prop": "title"
          },
          on: {
            change: v_305.syncRepairTargets
          },
          model: {
            value: v_305.repairTreeKeys,
            callback: function (arg_391) {
              v_305.repairTreeKeys = arg_391;
            },
            expression: "repairTreeKeys"
          }
        })], 1) : v_306("a-form-model-item", {
          attrs: {
            label: v_305.$t("maintenance.repair.deviceArchive"),
            required: ""
          }
        }, [v_306("a-select", {
          staticStyle: {
            width: "100%"
          },
          attrs: {
            "show-search": "",
            "allow-clear": "",
            placeholder: v_305.$t("maintenance.repair.selectArchive")
          },
          on: {
            change: v_305.syncRepairArchive
          },
          model: {
            value: v_305.form.target_uuid,
            callback: function (arg_393) {
              v_305.$set(v_305.form, "target_uuid", arg_393);
            },
            expression: "form.target_uuid"
          }
        }, v_305._l(v_305.archives, function (arg_395) {
          return v_306("a-select-option", {
            key: arg_395.uuid,
            attrs: {
              value: arg_395.uuid
            }
          }, [v_305._v(" " + v_305._s(arg_395.device_name) + " ")]);
        }), 1)], 1), v_306("a-form-model-item", {
          attrs: {
            label: v_305.$t("maintenance.fields.title"),
            required: ""
          }
        }, [v_306("a-input", {
          attrs: {
            "max-length": 250
          },
          model: {
            value: v_305.form.title,
            callback: function (arg_397) {
              v_305.$set(v_305.form, "title", arg_397);
            },
            expression: "form.title"
          }
        })], 1), v_306("a-form-model-item", {
          attrs: {
            label: v_305.$t("maintenance.repair.description"),
            required: ""
          }
        }, [v_306("a-textarea", {
          attrs: {
            rows: 5,
            "max-length": 240,
            placeholder: v_305.$t("maintenance.repair.descriptionPlaceholder")
          },
          model: {
            value: v_305.form.description,
            callback: function (arg_399) {
              v_305.$set(v_305.form, "description", arg_399);
            },
            expression: "form.description"
          }
        }), v_306("div", {
          staticClass: "repair-description-counter"
        }, [v_305._v(v_305._s((v_305.form.description || "").length) + " / 240")])], 1), v_306("a-form-model-item", {
          attrs: {
            label: v_305.$t("maintenance.repair.uploadImages")
          }
        }, [v_306("div", {
          staticClass: "repair-upload-list"
        }, [v_305._l(v_305.form.images, function (arg_401, arg_402) {
          return v_306("div", {
            key: "".concat(arg_401.name, "-").concat(arg_402),
            staticClass: "repair-image-item"
          }, [v_306("img", {
            attrs: {
              src: arg_401.url,
              alt: arg_401.name
            }
          }), v_306("a-button", {
            staticClass: "repair-image-remove",
            attrs: {
              type: "link",
              icon: "close-circle"
            },
            on: {
              click: function (arg_405) {
                return v_305.removeRepairImage(arg_402);
              }
            }
          })], 1);
        }), v_305.form.images.length < 5 ? v_306("a-upload", {
          attrs: {
            accept: ".jpg,.jpeg,.png,image/jpeg,image/png",
            multiple: !0,
            "show-upload-list": !1,
            "before-upload": v_305.beforeRepairUpload
          }
        }, [v_306("div", {
          staticClass: "repair-upload-entry"
        }, [v_306("a-icon", {
          attrs: {
            type: "plus"
          }
        })], 1)]) : v_305._e()], 2), v_306("div", {
          staticClass: "repair-upload-tip"
        }, [v_305._v(v_305._s(v_305.$t("maintenance.repair.uploadTip")))])]), v_306("a-form-model-item", {
          attrs: {
            label: v_305.$t("maintenance.repair.reporter"),
            required: ""
          }
        }, [v_306("a-input", {
          attrs: {
            placeholder: v_305.$t("maintenance.repair.reporterPlaceholder")
          },
          model: {
            value: v_305.form.reporter_name,
            callback: function (arg_407) {
              v_305.$set(v_305.form, "reporter_name", arg_407);
            },
            expression: "form.reporter_name"
          }
        })], 1)], 1), v_306("div", {
          staticClass: "maintenance-drawer-footer"
        }, [v_306("a-button", {
          on: {
            click: function (arg_409) {
              v_305.visible = !1;
            }
          }
        }, [v_305._v(v_305._s(v_305.$t("maintenance.repair.cancel")))]), v_306("a-button", {
          attrs: {
            type: "primary",
            loading: v_305.saving
          },
          on: {
            click: v_305.save
          }
        }, [v_305._v(v_305._s(v_305.$t("maintenance.repair.save")))])], 1)], 1) : v_306("a-modal", {
          attrs: {
            title: v_305.editing ? v_305.$t("maintenance.edit") : v_305.createText,
            visible: v_305.visible,
            "confirm-loading": v_305.saving
          },
          on: {
            ok: v_305.save,
            cancel: function (arg_411) {
              v_305.visible = !1;
            }
          }
        }, [v_306("a-form-model", {
          attrs: {
            model: v_305.form,
            "label-col": {
              span: 6
            },
            "wrapper-col": {
              span: 17
            }
          }
        }, [v_305.needsDevice && "plan" !== v_305.mode ? v_306("a-form-model-item", {
          attrs: {
            label: v_305.$t("maintenance.fields.device")
          }
        }, [v_306("a-select", {
          staticStyle: {
            width: "100%"
          },
          attrs: {
            "show-search": "",
            "allow-clear": ""
          },
          on: {
            change: v_305.syncDevice
          },
          model: {
            value: v_305.form.device_uuid,
            callback: function (arg_413) {
              v_305.$set(v_305.form, "device_uuid", arg_413);
            },
            expression: "form.device_uuid"
          }
        }, v_305._l(v_305.devices, function (arg_415) {
          return v_306("a-select-option", {
            key: arg_415.uuid,
            attrs: {
              value: arg_415.uuid
            }
          }, [v_305._v(" " + v_305._s(arg_415.name) + " ")]);
        }), 1)], 1) : v_305._e(), v_305.needsTitle ? v_306("a-form-model-item", {
          attrs: {
            label: v_305.$t("maintenance.fields.title")
          }
        }, [v_306("a-input", {
          model: {
            value: v_305.form.title,
            callback: function (arg_417) {
              v_305.$set(v_305.form, "title", arg_417);
            },
            expression: "form.title"
          }
        })], 1) : v_305._e(), v_305.needsDescription ? v_306("a-form-model-item", {
          attrs: {
            label: v_305.$t("maintenance.fields.description")
          }
        }, [v_306("a-textarea", {
          attrs: {
            rows: 3
          },
          model: {
            value: v_305.form.description,
            callback: function (arg_419) {
              v_305.$set(v_305.form, "description", arg_419);
            },
            expression: "form.description"
          }
        })], 1) : v_305._e(), "repair" === v_305.mode ? v_306("a-form-model-item", {
          attrs: {
            label: v_305.$t("maintenance.fields.priority")
          }
        }, [v_306("a-select", {
          staticStyle: {
            width: "100%"
          },
          model: {
            value: v_305.form.priority,
            callback: function (arg_421) {
              v_305.$set(v_305.form, "priority", arg_421);
            },
            expression: "form.priority"
          }
        }, [v_306("a-select-option", {
          attrs: {
            value: "low"
          }
        }, [v_305._v(v_305._s(v_305.$t("maintenance.priority.low")))]), v_306("a-select-option", {
          attrs: {
            value: "medium"
          }
        }, [v_305._v(v_305._s(v_305.$t("maintenance.priority.medium")))]), v_306("a-select-option", {
          attrs: {
            value: "high"
          }
        }, [v_305._v(v_305._s(v_305.$t("maintenance.priority.high")))])], 1)], 1) : v_305._e(), "workOrder" === v_305.mode ? v_306("a-form-model-item", {
          attrs: {
            label: v_305.$t("maintenance.fields.assignee")
          }
        }, [v_306("a-select", {
          staticStyle: {
            width: "100%"
          },
          attrs: {
            "allow-clear": ""
          },
          on: {
            change: v_305.syncAssignee
          },
          model: {
            value: v_305.form.assignee_uuid,
            callback: function (arg_423) {
              v_305.$set(v_305.form, "assignee_uuid", arg_423);
            },
            expression: "form.assignee_uuid"
          }
        }, v_305._l(v_305.users, function (arg_425) {
          return v_306("a-select-option", {
            key: arg_425.uuid,
            attrs: {
              value: arg_425.uuid
            }
          }, [v_305._v(" " + v_305._s(arg_425.name || arg_425.username) + " ")]);
        }), 1)], 1) : v_305._e(), "workOrder" === v_305.mode ? v_306("a-form-model-item", {
          attrs: {
            label: v_305.$t("maintenance.fields.nextDate")
          }
        }, [v_306("a-date-picker", {
          staticStyle: {
            width: "100%"
          },
          attrs: {
            value: v_305.datePickerValue(v_305.form.scheduled_date),
            format: "YYYY-MM-DD",
            placeholder: v_305.$t("maintenance.selectDate")
          },
          on: {
            change: function (arg_427) {
              return v_305.onDateChange("scheduled_date", arg_427);
            }
          }
        })], 1) : v_305._e(), v_305.showStatusField ? v_306("a-form-model-item", {
          attrs: {
            label: v_305.$t("maintenance.fields.status")
          }
        }, [v_306("a-select", {
          staticStyle: {
            width: "100%"
          },
          model: {
            value: v_305.form.status,
            callback: function (arg_429) {
              v_305.$set(v_305.form, "status", arg_429);
            },
            expression: "form.status"
          }
        }, v_305._l(v_305.statusOptions, function (arg_431) {
          return v_306("a-select-option", {
            key: arg_431.value,
            attrs: {
              value: arg_431.value
            }
          }, [v_305._v(" " + v_305._s(arg_431.label) + " ")]);
        }), 1)], 1) : v_305._e(), "archive" === v_305.mode ? [v_306("a-form-model-item", {
          attrs: {
            label: v_305.$t("maintenance.fields.manufacturer")
          }
        }, [v_306("a-input", {
          model: {
            value: v_305.form.manufacturer,
            callback: function (arg_433) {
              v_305.$set(v_305.form, "manufacturer", arg_433);
            },
            expression: "form.manufacturer"
          }
        })], 1), v_306("a-form-model-item", {
          attrs: {
            label: v_305.$t("maintenance.fields.model")
          }
        }, [v_306("a-input", {
          model: {
            value: v_305.form.model,
            callback: function (arg_435) {
              v_305.$set(v_305.form, "model", arg_435);
            },
            expression: "form.model"
          }
        })], 1), v_306("a-form-model-item", {
          attrs: {
            label: v_305.$t("maintenance.fields.serialNumber")
          }
        }, [v_306("a-input", {
          model: {
            value: v_305.form.serial_number,
            callback: function (arg_437) {
              v_305.$set(v_305.form, "serial_number", arg_437);
            },
            expression: "form.serial_number"
          }
        })], 1), v_306("a-form-model-item", {
          attrs: {
            label: v_305.$t("maintenance.fields.installDate")
          }
        }, [v_306("a-date-picker", {
          staticStyle: {
            width: "100%"
          },
          attrs: {
            value: v_305.datePickerValue(v_305.form.install_date),
            format: "YYYY-MM-DD",
            placeholder: v_305.$t("maintenance.selectDate")
          },
          on: {
            change: function (arg_439) {
              return v_305.onDateChange("install_date", arg_439);
            }
          }
        })], 1), v_306("a-form-model-item", {
          attrs: {
            label: v_305.$t("maintenance.fields.expireDate")
          }
        }, [v_306("a-date-picker", {
          staticStyle: {
            width: "100%"
          },
          attrs: {
            value: v_305.datePickerValue(v_305.form.expire_date),
            format: "YYYY-MM-DD",
            placeholder: v_305.$t("maintenance.selectDate")
          },
          on: {
            change: function (arg_441) {
              return v_305.onDateChange("expire_date", arg_441);
            }
          }
        })], 1)] : v_305._e(), v_305.needsRemark ? v_306("a-form-model-item", {
          attrs: {
            label: v_305.$t("maintenance.fields.remark")
          }
        }, [v_306("a-textarea", {
          attrs: {
            rows: 3
          },
          model: {
            value: v_305.form.remark,
            callback: function (arg_443) {
              v_305.$set(v_305.form, "remark", arg_443);
            },
            expression: "form.remark"
          }
        })], 1) : v_305._e()], 2)], 1)], 1);
      }, [], !1, null, "7dca67dc", null);
    arg_8.default = v_20.exports;
  },
  "8a21": function (arg_445, arg_446, arg_447) {
    'use strict';

    arg_447.d(arg_446, "a", function () {
      return v_450;
    });
    var v_448 = arg_447("7424"),
      v_449 = arg_447("b775"),
      v_450 = {
        options: function () {
          return Object(v_449.g)(v_448.MAINTENANCEOPTIONS, v_449.b.POST);
        },
        stats: function () {
          return Object(v_449.g)(v_448.MAINTENANCESTATS, v_449.b.POST);
        },
        planList: function (arg_457) {
          return Object(v_449.g)(v_448.MAINTENANCEPLANLIST, v_449.b.POST, arg_457);
        },
        planAdd: function (arg_459) {
          return Object(v_449.g)(v_448.MAINTENANCEPLANADD, v_449.b.POST, arg_459);
        },
        planEdit: function (arg_461) {
          return Object(v_449.g)(v_448.MAINTENANCEPLANEDIT, v_449.b.POST, arg_461);
        },
        planDelete: function (arg_463) {
          return Object(v_449.g)(v_448.MAINTENANCEPLANDELETE, v_449.b.POST, arg_463);
        },
        repairList: function (arg_465) {
          return Object(v_449.g)(v_448.MAINTENANCEREPAIRLIST, v_449.b.POST, arg_465);
        },
        repairAdd: function (arg_467) {
          return Object(v_449.g)(v_448.MAINTENANCEREPAIRADD, v_449.b.POST, arg_467);
        },
        repairDelete: function (arg_469) {
          return Object(v_449.g)(v_448.MAINTENANCEREPAIRDELETE, v_449.b.POST, arg_469);
        },
        repairCreateOrder: function (arg_471) {
          return Object(v_449.g)(v_448.MAINTENANCEREPAIRCREATEORDER, v_449.b.POST, arg_471);
        },
        workOrderList: function (arg_473) {
          return Object(v_449.g)(v_448.MAINTENANCEWORKORDERLIST, v_449.b.POST, arg_473);
        },
        workOrderEdit: function (arg_475) {
          return Object(v_449.g)(v_448.MAINTENANCEWORKORDEREDIT, v_449.b.POST, arg_475);
        },
        workOrderDelete: function (arg_477) {
          return Object(v_449.g)(v_448.MAINTENANCEWORKORDERDELETE, v_449.b.POST, arg_477);
        },
        myWorkOrderList: function (arg_479) {
          return Object(v_449.g)(v_448.MAINTENANCEMYWORKORDERLIST, v_449.b.POST, arg_479);
        },
        myWorkOrderEdit: function (arg_481) {
          return Object(v_449.g)(v_448.MAINTENANCEMYWORKORDEREDIT, v_449.b.POST, arg_481);
        },
        archiveList: function (arg_483) {
          return Object(v_449.g)(v_448.MAINTENANCEARCHIVELIST, v_449.b.POST, arg_483);
        },
        archiveAdd: function (arg_485) {
          return Object(v_449.g)(v_448.MAINTENANCEARCHIVEADD, v_449.b.POST, arg_485);
        },
        archiveEdit: function (arg_487) {
          return Object(v_449.g)(v_448.MAINTENANCEARCHIVEEDIT, v_449.b.POST, arg_487);
        },
        archiveDelete: function (arg_489) {
          return Object(v_449.g)(v_448.MAINTENANCEARCHIVEDELETE, v_449.b.POST, arg_489);
        }
      };
  },
  f1ea: function (arg_491, arg_492, arg_493) {
    'use strict';

    arg_493("5a38");
  }
}]);
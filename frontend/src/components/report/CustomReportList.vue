<template>
<div class="custom-report-list">
  <div class="report-list-toolbar">
    <div class="report-list-heading">
      <h2>
        {{ $t("customReport.reportList") }}</h2>
        <span class="report-list-subtitle">
          {{ $t("customReport.reportListDesc") }}</span>
        </div>
        <div class="report-list-actions">
          <a-input-search :placeholder="$t(&quot;customReport.searchReport&quot;)" allow-clear="" v-model="search" class="report-search">
          </a-input-search>
          <a-button icon="folder" @click="(event223) => ($refs.groupManager.open())">
            {{ $t("customReport.groups") }}</a-button>
            <a-button icon="database" @click="(event225) => ($refs.dataSourceManager.open())">
              {{ $t("customReport.dataSources") }}</a-button>
              <a-button type="primary" icon="plus" @click="openCreate">
                {{ $t("customReport.newReport") }}</a-button>
              </div>
            </div>
            <div class="report-list-meta">
              <div class="report-filter-row">
                <a-select allow-clear="" :placeholder="$t(&quot;customReport.allGroups&quot;)" v-model="groupUuid" class="group-filter">
                </a-select>
                <span class="muted">
                  {{ $t("customReport.recordCount",{total:filteredReports.length}) }}
                </span>
              </div>
              <div class="report-summary">
                <span>
                  <strong>
                    {{ reports.length }}</strong>
                    {{ " "+$t("customReport.reportCount",{count:reports.length}) }}
                  </span>
                  <span>
                    <i class="status-dot is-published">
                    </i>
                    {{ $t("customReport.publishedCount",{count:publishedCount}) }}
                  </span>
                  <span>
                    <i class="status-dot is-draft">
                    </i>
                    {{ $t("customReport.draftCount",{count:reports.length-publishedCount}) }}
                  </span>
                </div>
              </div>
              <a-table :columns="columns" :data-source="filteredReports" :loading="loading" row-key="uuid" :pagination="{pageSize:12,showSizeChanger:true,pageSizeOptions:[&quot;12&quot;,&quot;24&quot;,&quot;48&quot;]}" :scroll="{x:1080}" class="report-list-table">
                <template #status="slotProps">
                  <a-tag :color="&quot;published&quot;===slotProps?&quot;green&quot;:&quot;orange&quot;">
                    {{ "published"===slotProps?$t("customReport.statusPublished"):$t("customReport.statusDraft") }}
                  </a-tag>
                </template>
                <template #updated="slotProps">
                  {{ formatDate(slotProps) }}</template>
                  <template #actions="slotProps">
                    <router-link :to="{path:&quot;/CustomReportDesigner/&quot;.concat(slotIndex.uuid)}" target="_blank" rel="noopener noreferrer" class="report-design-link">
                      <a-icon type="edit">
                      </a-icon>
                      {{ $t("customReport.actionDesign") }}</router-link>
                      <a-button type="link" icon="eye" @click="(event239) => (preview(slotIndex))">
                        {{ $t("customReport.actionPreview") }}</a-button>
                        <template v-if="&quot;published&quot;===slotIndex.status&&slotIndex.publishedVersion">
                          <a-button type="link" icon="play-circle" @click="(event241) => (run(slotIndex))">
                            {{ " "+$t("customReport.actionRun")+" " }}</a-button>
                          </template>
                          <template v-else>
                          </template>
                          <a-dropdown :trigger="[&quot;click&quot;]">
                            <a-button type="link" icon="ellipsis" :title="$t(&quot;customReport.actionMore&quot;)" :aria-label="$t(&quot;customReport.actionMore&quot;)">
                            </a-button>
                            <a-menu slot="overlay">
                              <a-menu-item key="runtime" @click="(event243) => (openRuntime(slotIndex))">
                                <a-icon type="clock-circle">
                                </a-icon>
                                {{ $t("customReport.menuRuntime") }}</a-menu-item>
                                <a-menu-item key="versions" @click="(event245) => (showVersions(slotIndex))">
                                  <a-icon type="history">
                                  </a-icon>
                                  {{ $t("customReport.reportVersions") }}</a-menu-item>
                                </a-menu>
                              </a-dropdown>
                              <a-popconfirm :title="$t(&quot;customReport.confirmDelete&quot;)" @confirm="(event247) => (remove(slotIndex))">
                                <a-button type="link" danger="" icon="delete">
                                  {{ $t("customReport.actionDelete") }}</a-button>
                                </a-popconfirm>
                              </template>
                            </a-table>
                            <a-modal :title="$t(&quot;customReport.reportVersions&quot;)" footer="" width="min(640px, calc(100vw - 32px))" wrap-class-name="custom-report-dialog" v-model="versionsVisible">
                              <a-table size="small" row-key="uuid" :columns="versionColumns" :data-source="versions" :loading="versionsLoading" :pagination="{pageSize:6}">
                                <template #publishedAt="slotProps">
                                  {{ formatDate(slotProps) }}</template>
                                  <template #versionStatus="slotProps">
                                    <a-tag :color="slotIndex.version===selectedReport.publishedVersion?&quot;green&quot;:&quot;default&quot;">
                                      {{ " "+(slotIndex.version===selectedReport.publishedVersion?$t("customReport.currentPublished"):$t("customReport.historicalVersions"))+" " }}
                                    </a-tag>
                                  </template>
                                  <template #versionActions="slotProps">
                                    <a-popconfirm :title="$t(&quot;customReport.restoreConfirm&quot;)" @confirm="(event259) => (restoreVersion(slotProps))">
                                      <a-button type="link" :loading="restoringUuid===slotProps.uuid" icon="rollback">
                                        {{ $t("customReport.restoreVersion") }}</a-button>
                                      </a-popconfirm>
                                    </template>
                                  </a-table>
                                </a-modal>
                                <a-modal :title="$t(&quot;customReport.modalCreateReport&quot;)" :confirm-loading="creating" width="min(520px, calc(100vw - 32px))" wrap-class-name="custom-report-dialog" v-model="createVisible" @ok="create">
                                  <a-form layout="vertical">
                                    <a-form-item :label="$t(&quot;customReport.reportName&quot;)" required="">
                                      <a-input :placeholder="$t(&quot;customReport.reportNamePlaceholder&quot;)" v-model="draft.name" ref="&quot;nameInput&quot;" @pressEnter="create">
                                      </a-input>
                                    </a-form-item>
                                    <a-form-item :label="$t(&quot;customReport.description&quot;)">
                                      <a-textarea rows="3" :placeholder="$t(&quot;customReport.reportDescPlaceholder&quot;)" v-model="draft.description">
                                      </a-textarea>
                                    </a-form-item>
                                  </a-form>
                                </a-modal>
                                <custom-report-data-source-manager ref="&quot;dataSourceManager&quot;">
                                </custom-report-data-source-manager>
                                <custom-report-group-manager ref="&quot;groupManager&quot;" @changed="load">
                                </custom-report-group-manager>
                                <custom-report-runtime-panel ref="&quot;runtimePanel&quot;">
                                </custom-report-runtime-panel>
                              </div>
</template>

<script>import * as module_4 from "@/utils/runtime/c7eb.js";
import * as module_5 from "@/utils/runtime/1da1.js";
import * as module_6 from "@/constants/modules/comp_b6fc.js";
import * as module_7 from "@/constants/modules/5530.js";
import * as module_8 from "@/api/services/41b1.js";
import * as module_11 from "@/utils/modules/2877.js";
import * as module_13 from "@/constants/modules/comp_3bef.js";
import * as module_14 from "@/utils/modules/28e6.js";
import * as module_16 from "@/constants/modules/f13f.js";
import * as __inline_b6fc from "@/utils/modules/b6fc.js";
import * as __inline_41b1 from "@/api/services/41b1.js";
import * as __inline_8ea8 from "@/constants/modules/8ea8.js";
import * as __inline_a734 from "@/constants/modules/a734.js";
import * as __inline_3bef from "@/utils/modules/3bef.js";
import * as __inline_28e6 from "@/utils/modules/28e6.js";
import * as __inline_f13f from "@/constants/modules/f13f.js";
function fn9(param33) {
  var record34 = {},
    list35 = [];
  param33.forEach(function (param43) {
    record34[param43.uuid] = module_7.a(module_7.a({}, param43), {}, {
      children: []
    });
  });
  param33.forEach(function (param45) {
    param45.parentUuid && record34[param45.parentUuid] ? record34[param45.parentUuid].children.push(record34[param45.uuid]) : list35.push(record34[param45.uuid]);
  });
  var list36 = [],
    handler37 = function (param47, param48) {
      list36.push(module_7.a(module_7.a({}, param47), {}, {
        depth: param48
      }));
      param47.children.sort(function (param51, param52) {
        return (param51.sortOrder || 0) - (param52.sortOrder || 0);
      }).forEach(function (param55) {
        return handler37(param55, param48 + 1);
      });
    };
  return list35.sort(function (param57, param58) {
    return Number(param58.isRoot) - Number(param57.isRoot);
  }).forEach(function (param61) {
    return handler37(param61, 0);
  }), list36;
}
var record10 = {
    name: "CustomReportGroupManager",
    data: function () {
      return {
        visible: false,
        formVisible: false,
        saving: false,
        editing: false,
        groups: [],
        draft: {
          uuid: "",
          name: "",
          parentUuid: ""
        }
      };
    },
    computed: {
      columns: function () {
        return [{
          title: this.$t("customReport.groupName"),
          dataIndex: "name",
          key: "name",
          scopedSlots: {
            customRender: "name"
          }
        }, {
          title: this.$t("customReport.operation"),
          key: "actions",
          scopedSlots: {
            customRender: "actions"
          },
          width: 150
        }];
      }
    },
    methods: {
      open: function () {
        var vm63 = this;
        return module_5.a(module_4.a().mark(function fn65() {
          return module_4.a().wrap(function (param67) {
            for (;;) switch (param67.prev = param67.next) {
              case 0:
                return vm63.visible = true, param67.next = 3, vm63.load();
              case 3:
              case "end":
                return param67.stop();
            }
          }, fn65);
        }))();
      },
      load: function () {
        var vm69 = this;
        return module_5.a(module_4.a().mark(function fn71() {
          var local72, local73;
          return module_4.a().wrap(function (param77) {
            for (;;) switch (param77.prev = param77.next) {
              case 0:
                return param77.prev = 0, param77.next = 3, module_8.x();
              case 3:
                if (local72 = param77.sent, (local73 = local72 && local72.data) && Number(local73.code) === 0) {
                  param77.next = 7;
                  break;
                }
                throw new Error(local73 && local73.error ? local73.error : vm69.$t("customReport.operationFailed"));
              case 7:
                vm69.groups = fn9(Array.isArray(local73.list) ? local73.list : []);
                param77.next = 13;
                break;
              case 10:
                param77.prev = 10;
                param77.t0 = param77.catch(0);
                vm69.$message.error(param77.t0.message || vm69.$t("customReport.operationFailed"));
              case 13:
              case "end":
                return param77.stop();
            }
          }, fn71, null, [[0, 10]]);
        }))();
      },
      openCreate: function () {
        var local79 = this.groups.find(function (param81) {
          return param81.isRoot;
        });
        this.draft = {
          uuid: "",
          name: "",
          parentUuid: local79 ? local79.uuid : ""
        };
        this.editing = false;
        this.formVisible = true;
      },
      openEdit: function (param83) {
        this.draft = {
          uuid: param83.uuid,
          name: param83.name,
          parentUuid: param83.parentUuid
        };
        this.editing = true;
        this.formVisible = true;
      },
      save: function () {
        var vm85 = this;
        return module_5.a(module_4.a().mark(function fn87() {
          var local88, local89;
          return module_4.a().wrap(function (param93) {
            for (;;) switch (param93.prev = param93.next) {
              case 0:
                if (vm85.draft.name) {
                  param93.next = 3;
                  break;
                }
                return vm85.$message.warning(vm85.$t("customReport.groupNameRequired")), param93.abrupt("return");
              case 3:
                if (vm85.saving = true, param93.prev = 4, !vm85.editing) {
                  param93.next = 11;
                  break;
                }
                return param93.next = 8, module_8.L(vm85.draft.uuid, vm85.draft);
              case 8:
                param93.t0 = param93.sent;
                param93.next = 14;
                break;
              case 11:
                return param93.next = 13, module_8.d(vm85.draft);
              case 13:
                param93.t0 = param93.sent;
              case 14:
                if (local88 = param93.t0, (local89 = local88 && local88.data) && Number(local89.code) === 0) {
                  param93.next = 18;
                  break;
                }
                throw new Error(local89 && local89.error ? local89.error : vm85.$t("customReport.operationFailed"));
              case 18:
                return vm85.formVisible = false, param93.next = 21, vm85.load();
              case 21:
                vm85.$emit("changed");
                param93.next = 27;
                break;
              case 24:
                param93.prev = 24;
                param93.t1 = param93.catch(4);
                vm85.$message.error(param93.t1.message || vm85.$t("customReport.operationFailed"));
              case 27:
                return param93.prev = 27, vm85.saving = false, param93.finish(27);
              case 30:
              case "end":
                return param93.stop();
            }
          }, fn87, null, [[4, 24, 27, 30]]);
        }))();
      },
      remove: function (param95) {
        var vm96 = this;
        return module_5.a(module_4.a().mark(function fn99() {
          var local100, local101;
          return module_4.a().wrap(function (param105) {
            for (;;) switch (param105.prev = param105.next) {
              case 0:
                return param105.prev = 0, param105.next = 3, module_8.h(param95.uuid);
              case 3:
                if (local100 = param105.sent, (local101 = local100 && local100.data) && Number(local101.code) === 0) {
                  param105.next = 7;
                  break;
                }
                throw new Error(local101 && local101.error ? local101.error : vm96.$t("customReport.operationFailed"));
              case 7:
                return param105.next = 9, vm96.load();
              case 9:
                vm96.$emit("changed");
                param105.next = 15;
                break;
              case 12:
                param105.prev = 12;
                param105.t0 = param105.catch(0);
                vm96.$message.error(param105.t0.message || vm96.$t("customReport.operationFailed"));
              case 15:
              case "end":
                return param105.stop();
            }
          }, fn99, null, [[0, 12]]);
        }))();
      }
    }
  },
  local12 = module_11.a(record10, function () {
    var vm107 = this,
      local108 = vm107._self._c;
    return local108("a-modal", {
      attrs: {
        title: vm107.$t("customReport.groupManager"),
        footer: null,
        width: "min(620px, calc(100vw - 32px))",
        "wrap-class-name": "custom-report-dialog"
      },
      model: {
        value: vm107.visible,
        callback: function (param111) {
          vm107.visible = param111;
        },
        expression: "visible"
      }
    }, [local108("div", {
      staticClass: "group-toolbar"
    }, [local108("span", [vm107._v(vm107._s(vm107.$t("customReport.groupTooltip")))]), local108("a-button", {
      attrs: {
        type: "primary",
        icon: "plus"
      },
      on: {
        click: vm107.openCreate
      }
    }, [vm107._v(vm107._s(vm107.$t("customReport.groupNew")))])], 1), local108("a-table", {
      attrs: {
        columns: vm107.columns,
        "data-source": vm107.groups,
        "row-key": "uuid",
        size: "small",
        pagination: false
      },
      scopedSlots: vm107._u([{
        key: "name",
        fn: function (param113, param114) {
          return [local108("span", {
            style: {
              paddingLeft: "".concat(18 * param114.depth, "px")
            }
          }, [vm107._v(vm107._s(param114.depth ? "└ " : "") + vm107._s(param113))])];
        }
      }, {
        key: "actions",
        fn: function (param117, param118) {
          return [param118.isRoot ? vm107._e() : local108("a-button", {
            attrs: {
              type: "link",
              icon: "edit"
            },
            on: {
              click: function (param121) {
                return vm107.openEdit(param118);
              }
            }
          }, [vm107._v(vm107._s(vm107.$t("customReport.edit")))]), param118.isRoot ? vm107._e() : local108("a-popconfirm", {
            attrs: {
              title: vm107.$t("customReport.groupDeleteConfirm", {
                name: param118.name
              })
            },
            on: {
              confirm: function (param123) {
                return vm107.remove(param118);
              }
            }
          }, [local108("a-button", {
            attrs: {
              type: "link",
              danger: "",
              icon: "delete"
            }
          }, [vm107._v(vm107._s(vm107.$t("customReport.delete")))])], 1)];
        }
      }])
    }), local108("a-modal", {
      attrs: {
        title: vm107.editing ? vm107.$t("customReport.groupEdit") : vm107.$t("customReport.groupNew"),
        "confirm-loading": vm107.saving,
        width: "min(460px, calc(100vw - 32px))",
        "wrap-class-name": "custom-report-dialog"
      },
      on: {
        ok: vm107.save
      },
      model: {
        value: vm107.formVisible,
        callback: function (param125) {
          vm107.formVisible = param125;
        },
        expression: "formVisible"
      }
    }, [local108("a-form", {
      attrs: {
        layout: "vertical"
      }
    }, [local108("a-form-item", {
      attrs: {
        label: vm107.$t("customReport.groupName"),
        required: ""
      }
    }, [local108("a-input", {
      model: {
        value: vm107.draft.name,
        callback: function (param127) {
          vm107.$set(vm107.draft, "name", "string" == typeof param127 ? param127.trim() : param127);
        },
        expression: "draft.name"
      }
    })], 1), local108("a-form-item", {
      attrs: {
        label: vm107.$t("customReport.groupParent")
      }
    }, [local108("a-select", {
      model: {
        value: vm107.draft.parentUuid,
        callback: function (param129) {
          vm107.$set(vm107.draft, "parentUuid", param129);
        },
        expression: "draft.parentUuid"
      }
    }, vm107._l(vm107.groups.filter(function (param131) {
      return param131.uuid !== vm107.draft.uuid;
    }), function (param133) {
      return local108("a-select-option", {
        key: param133.uuid,
        attrs: {
          value: param133.uuid
        }
      }, [vm107._v(" " + vm107._s(param133.name) + " ")]);
    }), 1)], 1)], 1)], 1)], 1);
  }, [], false, null, "0192e6d0", null).exports;
export default {
  name: "CustomReportList",
  components: {
    CustomReportDataSourceManager: module_6.a,
    CustomReportGroupManager: local12,
    CustomReportRuntimePanel: module_13.a
  },
  data: function () {
    return {
      search: "",
      groupUuid: void 0,
      loading: false,
      creating: false,
      createVisible: false,
      draft: {
        name: "",
        description: ""
      },
      reports: [],
      groups: [],
      versionsVisible: false,
      versionsLoading: false,
      versions: [],
      selectedReport: {},
      restoringUuid: ""
    };
  },
  computed: {
    versionColumns: function () {
      return [{
        title: this.$t("customReport.versionNumber", {
          n: ""
        }).replace(/ /g, ""),
        dataIndex: "version",
        key: "version",
        width: 80
      }, {
        title: this.$t("customReport.publishedAt"),
        dataIndex: "publishedAt",
        key: "publishedAt",
        scopedSlots: {
          customRender: "publishedAt"
        }
      }, {
        title: this.$t("customReport.publishedBy"),
        dataIndex: "publishedByName",
        key: "publishedByName"
      }, {
        title: this.$t("customReport.status"),
        key: "status",
        scopedSlots: {
          customRender: "versionStatus"
        },
        width: 100
      }, {
        title: this.$t("customReport.action"),
        key: "action",
        scopedSlots: {
          customRender: "versionActions"
        },
        width: 140
      }];
    },
    columns: function () {
      return [{
        title: this.$t("customReport.reportName"),
        dataIndex: "name",
        key: "name",
        width: 220,
        ellipsis: true
      }, {
        title: this.$t("customReport.description"),
        dataIndex: "description",
        key: "description",
        ellipsis: true
      }, {
        title: this.$t("customReport.status"),
        dataIndex: "status",
        key: "status",
        width: 100,
        align: "center",
        scopedSlots: {
          customRender: "status"
        }
      }, {
        title: this.$t("customReport.version"),
        dataIndex: "version",
        key: "version",
        width: 90,
        align: "center"
      }, {
        title: this.$t("customReport.updatedAt"),
        dataIndex: "updatedAt",
        key: "updatedAt",
        width: 190,
        scopedSlots: {
          customRender: "updated"
        }
      }, {
        title: this.$t("customReport.action"),
        key: "actions",
        width: 320,
        className: "report-actions-cell",
        scopedSlots: {
          customRender: "actions"
        }
      }];
    },
    filteredReports: function () {
      var vm135 = this,
        local136 = this.search.trim().toLowerCase();
      return this.reports.filter(function (param139) {
        return (!local136 || "".concat(param139.name || "", " ").concat(param139.description || "").toLowerCase().includes(local136)) && (!vm135.groupUuid || param139.groupUuid === vm135.groupUuid);
      });
    },
    publishedCount: function () {
      return this.reports.filter(function (param141) {
        return "published" === param141.status;
      }).length;
    }
  },
  mounted: function () {
    this.load();
  },
  activated: function () {
    this.load();
  },
  methods: {
    load: function () {
      var vm143 = this;
      return module_5.a(module_4.a().mark(function fn145() {
        var local146, local147;
        return module_4.a().wrap(function (param151) {
          for (;;) switch (param151.prev = param151.next) {
            case 0:
              return vm143.loading = true, param151.prev = 1, param151.next = 4, module_8.B();
            case 4:
              if ((local146 = param151.sent).data && Number(local146.data.code) === 0) {
                param151.next = 7;
                break;
              }
              throw new Error(vm143.$t("customReport.loadFailed"));
            case 7:
              return vm143.reports = Array.isArray(local146.data.list) ? local146.data.list : [], param151.next = 10, module_8.x();
            case 10:
              local147 = param151.sent;
              vm143.groups = local147.data && Array.isArray(local147.data.list) ? local147.data.list : [];
              param151.next = 17;
              break;
            case 14:
              param151.prev = 14;
              param151.t0 = param151.catch(1);
              vm143.$message.error(vm143.$t("customReport.loadFailed"));
            case 17:
              return param151.prev = 17, vm143.loading = false, param151.finish(17);
            case 20:
            case "end":
              return param151.stop();
          }
        }, fn145, null, [[1, 14, 17, 20]]);
      }))();
    },
    openCreate: function () {
      var vm153 = this;
      this.draft = {
        name: "",
        description: ""
      };
      this.createVisible = true;
      this.$nextTick(function () {
        return vm153.$refs.nameInput && vm153.$refs.nameInput.focus();
      });
    },
    create: function () {
      var vm155 = this;
      return module_5.a(module_4.a().mark(function fn157() {
        var local158, local159, local160;
        return module_4.a().wrap(function (param165) {
          for (;;) switch (param165.prev = param165.next) {
            case 0:
              if (!vm155.creating) {
                param165.next = 2;
                break;
              }
              return param165.abrupt("return");
            case 2:
              if (vm155.draft.name) {
                param165.next = 5;
                break;
              }
              return vm155.$message.warning(vm155.$t("customReport.inputNameRequired")), param165.abrupt("return");
            case 5:
              return vm155.creating = true, (local158 = window.open("about:blank", "_blank")) && (local158.opener = null), param165.prev = 8, param165.next = 11, module_8.a({
                name: vm155.draft.name,
                description: vm155.draft.description,
                groupUuid: vm155.groupUuid || "",
                schema: {}
              });
            case 11:
              if ((local159 = param165.sent).data && Number(local159.data.code) === 0 && local159.data.data) {
                param165.next = 14;
                break;
              }
              throw new Error(local159.data && (local159.data.error || local159.data.msg) || vm155.$t("customReport.saveFailed"));
            case 14:
              vm155.createVisible = false;
              local160 = {
                path: "/CustomReportDesigner/".concat(local159.data.data.uuid)
              };
              local158 && !local158.closed ? local158.location.replace(vm155.$router.resolve(local160).href) : vm155.$router.push(local160);
              vm155.load();
              param165.next = 24;
              break;
            case 20:
              param165.prev = 20;
              param165.t0 = param165.catch(8);
              local158 && !local158.closed && local158.close();
              vm155.$message.error(param165.t0.message || vm155.$t("customReport.saveFailed"));
            case 24:
              return param165.prev = 24, vm155.creating = false, param165.finish(24);
            case 27:
            case "end":
              return param165.stop();
          }
        }, fn157, null, [[8, 20, 24, 27]]);
      }))();
    },
    preview: function (param167) {
      this.openPreview({
        path: "/CustomReportPreview/".concat(param167.uuid)
      });
    },
    run: function (param169) {
      this.openPreview({
        path: "/CustomReportPreview/".concat(param169.uuid),
        query: {
          mode: "published"
        }
      });
    },
    openPreview: function (param171) {
      var local172 = window.open("about:blank", "_blank");
      local172 && (local172.opener = null);
      local172 && !local172.closed ? local172.location.replace(this.$router.resolve(param171).href) : this.$router.push(param171);
    },
    openRuntime: function (param175) {
      this.$refs.runtimePanel.open(param175.uuid, param175.name);
    },
    showVersions: function (param177) {
      var vm178 = this;
      return module_5.a(module_4.a().mark(function fn181() {
        var local182, local183;
        return module_4.a().wrap(function (param187) {
          for (;;) switch (param187.prev = param187.next) {
            case 0:
              return vm178.selectedReport = param177, vm178.versionsVisible = true, vm178.versionsLoading = true, param187.prev = 3, param187.next = 6, module_8.A(param177.uuid);
            case 6:
              if (local182 = param187.sent, (local183 = local182 && local182.data) && Number(local183.code) === 0) {
                param187.next = 10;
                break;
              }
              throw new Error(vm178.$t("customReport.operationFailed"));
            case 10:
              vm178.versions = Array.isArray(local183.list) ? local183.list : [];
              param187.next = 16;
              break;
            case 13:
              param187.prev = 13;
              param187.t0 = param187.catch(3);
              vm178.$message.error(param187.t0.message || vm178.$t("customReport.operationFailed"));
            case 16:
              return param187.prev = 16, vm178.versionsLoading = false, param187.finish(16);
            case 19:
            case "end":
              return param187.stop();
          }
        }, fn181, null, [[3, 13, 16, 19]]);
      }))();
    },
    restoreVersion: function (param189) {
      var vm190 = this;
      return module_5.a(module_4.a().mark(function fn193() {
        var local194, local195, local196, local197;
        return module_4.a().wrap(function (param203) {
          for (;;) switch (param203.prev = param203.next) {
            case 0:
              if (vm190.selectedReport.uuid && !vm190.restoringUuid) {
                param203.next = 2;
                break;
              }
              return param203.abrupt("return");
            case 2:
              return vm190.restoringUuid = param189.uuid, param203.prev = 3, param203.next = 6, module_8.o(vm190.selectedReport.uuid, param189.uuid);
            case 6:
              if (local194 = param203.sent, (local195 = local194 && local194.data) && Number(local195.code) === 0 && local195.data) {
                param203.next = 10;
                break;
              }
              throw new Error(local195 && local195.error || vm190.$t("customReport.operationFailed"));
            case 10:
              return local196 = "string" == typeof local195.data.schema ? JSON.parse(local195.data.schema) : local195.data.schema, module_14.a(local196), module_14.b(local196), param203.next = 15, module_8.I(vm190.selectedReport.uuid, {
                name: vm190.selectedReport.name,
                description: vm190.selectedReport.description,
                schema: local196
              });
            case 15:
              if ((local197 = param203.sent).data && Number(local197.data.code) === 0) {
                param203.next = 18;
                break;
              }
              throw new Error(local197.data && (local197.data.error || local197.data.msg) || vm190.$t("customReport.restoreFailed"));
            case 18:
              return param203.next = 20, Promise.all([vm190.load(), vm190.showVersions(vm190.selectedReport)]);
            case 20:
              vm190.$message.success(vm190.$t("customReport.restoreSuccess", {
                version: param189.version
              }));
              param203.next = 26;
              break;
            case 23:
              param203.prev = 23;
              param203.t0 = param203.catch(3);
              vm190.$message.error(param203.t0.message || vm190.$t("customReport.restoreFailed"));
            case 26:
              return param203.prev = 26, vm190.restoringUuid = "", param203.finish(26);
            case 29:
            case "end":
              return param203.stop();
          }
        }, fn193, null, [[3, 23, 26, 29]]);
      }))();
    },
    remove: function (param205) {
      var vm206 = this;
      return module_5.a(module_4.a().mark(function fn209() {
        var local210;
        return module_4.a().wrap(function (param213) {
          for (;;) switch (param213.prev = param213.next) {
            case 0:
              return param213.prev = 0, param213.next = 3, module_8.e(param205.uuid);
            case 3:
              if ((local210 = param213.sent).data && Number(local210.data.code) === 0) {
                param213.next = 6;
                break;
              }
              throw new Error(local210.data && local210.data.error || vm206.$t("customReport.deleteFailed"));
            case 6:
              return param213.next = 8, vm206.load();
            case 8:
              param213.next = 13;
              break;
            case 10:
              param213.prev = 10;
              param213.t0 = param213.catch(0);
              vm206.$message.error(param213.t0.message || vm206.$t("customReport.deleteFailed"));
            case 13:
            case "end":
              return param213.stop();
          }
        }, fn209, null, [[0, 10]]);
      }))();
    },
    formatDate: function (param215) {
      return param215 ? new Date(param215).toLocaleString() : "-";
    }
  }
};</script>
<style src="@/styles/chunks/chunk-55eb2f5a.css"></style>

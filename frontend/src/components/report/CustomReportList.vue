<template>
<div class="custom-report-list">
  <div class="report-list-toolbar">
    <div class="report-list-heading">
      <h2>
        {{ $t('customReport.reportList') }}</h2>
        <span class="report-list-subtitle">
          {{ $t('customReport.reportListDesc') }}</span>
        </div>
        <div class="report-list-actions">
          <a-input-search class="report-search" :placeholder="$t('customReport.searchReport')" allow-clear="" v-model="search">
          </a-input-search>
          <a-button icon="folder" @click="$refs.groupManager.open()">
            {{ $t('customReport.groups') }}</a-button>
            <a-button icon="database" @click="$refs.dataSourceManager.open()">
              {{ $t('customReport.dataSources') }}</a-button>
              <a-button type="primary" icon="plus" @click="openCreate">
                {{ $t('customReport.newReport') }}</a-button>
              </div>
            </div>
            <div class="report-list-meta">
              <div class="report-filter-row">
                <a-select class="group-filter" allow-clear="" :placeholder="$t('customReport.allGroups')" v-model="groupUuid">
                  <template v-for="item in groups">
                    <a-select-option :value="item.uuid" :key="item.uuid">
                      {{ item.name }}</a-select-option>
                    </template>
                  </a-select>
                  <span class="muted">
                    {{ $t('customReport.recordCount',{total:filteredReports.length}) }}
                  </span>
                </div>
                <div class="report-summary">
                  <span>
                    <strong>
                      {{ reports.length }}</strong>
                      {{ $t('customReport.reportCount',{count:reports.length}) }}</span>
                      <span>
                        <i class="status-dot is-published">
                        </i>
                        {{ $t('customReport.publishedCount',{count:publishedCount}) }}
                      </span>
                      <span>
                        <i class="status-dot is-draft">
                        </i>
                        {{ $t('customReport.draftCount',{count:reports.length-publishedCount}) }}
                      </span>
                    </div>
                  </div>
                  <a-table class="report-list-table" :columns="columns" :data-source="filteredReports" :loading="loading" row-key="uuid" :pagination="{pageSize:12,showSizeChanger:true,pageSizeOptions:['12','24','48']}" :scroll="{x:1080}">
                    <template #status="slotScope">
                      <a-tag :color="'published'===slotScope?'green':'orange'">
                        {{ 'published'===slotScope?$t('customReport.statusPublished'):$t('customReport.statusDraft') }}
                      </a-tag>
                    </template>
                    <template #updated="slotScope">
                      {{ formatDate(slotScope) }}</template>
                      <template #actions="slotScope, slotData">
                        <router-link class="report-design-link" :to="{path:'/CustomReportDesigner/'.concat(slotData.uuid)}" target="_blank" rel="noopener noreferrer">
                          <a-icon type="edit">
                          </a-icon>
                          {{ $t('customReport.actionDesign') }}</router-link>
                          <a-button type="link" icon="eye" @click="preview(slotData)">
                            {{ $t('customReport.actionPreview') }}</a-button>
                            <template v-if="'published'===slotData.status&amp;&amp;slotData.publishedVersion">
                              <a-button type="link" icon="play-circle" @click="run(slotData)">
                                {{ $t('customReport.actionRun') }}</a-button>
                              </template>
                              <a-dropdown :trigger="['click']">
                                <a-button type="link" icon="ellipsis" :title="$t('customReport.actionMore')" :aria-label="$t('customReport.actionMore')">
                                </a-button>
                                <a-menu slot="overlay">
                                  <a-menu-item key="runtime" @click="openRuntime(slotData)">
                                    <a-icon type="clock-circle">
                                    </a-icon>
                                    {{ $t('customReport.menuRuntime') }}</a-menu-item>
                                    <a-menu-item key="versions" @click="showVersions(slotData)">
                                      <a-icon type="history">
                                      </a-icon>
                                      {{ $t('customReport.reportVersions') }}</a-menu-item>
                                    </a-menu>
                                  </a-dropdown>
                                  <a-popconfirm :title="$t('customReport.confirmDelete')" @confirm="remove(slotData)">
                                    <a-button type="link" danger="" icon="delete">
                                      {{ $t('customReport.actionDelete') }}</a-button>
                                    </a-popconfirm>
                                  </template>
                                </a-table>
                                <a-modal :title="$t('customReport.reportVersions')" :footer="null" width="min(640px, calc(100vw - 32px))" wrap-class-name="custom-report-dialog" v-model="versionsVisible">
                                  <a-table size="small" row-key="uuid" :columns="versionColumns" :data-source="versions" :loading="versionsLoading" :pagination="{pageSize:6}">
                                    <template #publishedAt="slotScope">
                                      {{ formatDate(slotScope) }}</template>
                                      <template #versionStatus="slotScope, slotData">
                                        <a-tag :color="slotData.version===selectedReport.publishedVersion?'green':'default'">
                                          {{ slotData.version===selectedReport.publishedVersion?$t('customReport.currentPublished'):$t('customReport.historicalVersions') }}
                                        </a-tag>
                                      </template>
                                      <template #versionActions="slotScope">
                                        <a-popconfirm :title="$t('customReport.restoreConfirm')" @confirm="restoreVersion(slotScope)">
                                          <a-button type="link" :loading="restoringUuid===slotScope.uuid" icon="rollback">
                                            {{ $t('customReport.restoreVersion') }}</a-button>
                                          </a-popconfirm>
                                        </template>
                                      </a-table>
                                    </a-modal>
                                    <a-modal :title="$t('customReport.modalCreateReport')" :confirm-loading="creating" width="min(520px, calc(100vw - 32px))" wrap-class-name="custom-report-dialog" v-model="createVisible" @ok="create">
                                      <a-form layout="vertical">
                                        <a-form-item :label="$t('customReport.reportName')" required="">
                                          <a-input :placeholder="$t('customReport.reportNamePlaceholder')" v-model.trim="draft.name" ref="nameInput" @pressEnter="create">
                                          </a-input>
                                        </a-form-item>
                                        <a-form-item :label="$t('customReport.description')">
                                          <a-textarea :rows="3" :placeholder="$t('customReport.reportDescPlaceholder')" v-model.trim="draft.description">
                                          </a-textarea>
                                        </a-form-item>
                                      </a-form>
                                    </a-modal>
                                    <custom-report-data-source-manager ref="dataSourceManager">
                                    </custom-report-data-source-manager>
                                    <custom-report-group-manager ref="groupManager" @changed="load">
                                    </custom-report-group-manager>
                                    <custom-report-runtime-panel ref="runtimePanel">
                                    </custom-report-runtime-panel>
                                  </div>
</template>

<script>import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import CustomReportDataSourceManagerComponent from "@/components/report/CustomReportDataSourceManager.vue";
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import * as customReportApi from "@/api/services/CustomReportApi";
import * as componentNormalizer from "@/utils/modules/ComponentNormalizer";
import IndexComponent from "@/views/reporting/Reporting.vue";
import * as reportTemplateWorkbook from "@/utils/modules/ReportTemplateWorkbook";
function sortResult(forEachValue) {
  var resultRecord = {},
    itemList = [];
  forEachValue.forEach(function (entryItem) {
    resultRecord[entryItem.uuid] = extendsHelper(extendsHelper({}, entryItem), {}, {
      children: []
    });
  });
  forEachValue.forEach(function (entryItemSecondary) {
    entryItemSecondary.parentUuid && resultRecord[entryItemSecondary.parentUuid] ? resultRecord[entryItemSecondary.parentUuid].children.push(resultRecord[entryItemSecondary.uuid]) : itemList.push(resultRecord[entryItemSecondary.uuid]);
  });
  var itemListSecondary = [],
    handleAction = function (recordItemSecondary, itemValue) {
      itemListSecondary.push(extendsHelper(extendsHelper({}, recordItemSecondary), {}, {
        depth: itemValue
      }));
      recordItemSecondary.children.sort(function (leftItem, leftItemSecondary) {
        return (leftItem.sortOrder || 0) - (leftItemSecondary.sortOrder || 0);
      }).forEach(function (entryItemTertiary) {
        return handleAction(entryItemTertiary, itemValue + 1);
      });
    };
  return itemList.sort(function (leftItemTertiary, leftItemQuaternary) {
    return Number(leftItemQuaternary.isRoot) - Number(leftItemTertiary.isRoot);
  }).forEach(function (entryItemQuaternary) {
    return handleAction(entryItemQuaternary, 0);
  }), itemListSecondary;
}
var componentOptions = {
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
        var componentInstance = this;
        return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue() {
          return regeneratorRuntime.a().wrap(function (prevValue) {
            for (;;) switch (prevValue.prev = prevValue.next) {
              case 0:
                return componentInstance.visible = true, prevValue.next = 3, componentInstance.load();
              case 3:
              case "end":
                return prevValue.stop();
            }
          }, resolveValue);
        }))();
      },
      load: function () {
        var componentInstanceSecondary = this;
        return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSecondary() {
          var localValue, currentValueSecondary;
          return regeneratorRuntime.a().wrap(function (iteratorState) {
            for (;;) switch (iteratorState.prev = iteratorState.next) {
              case 0:
                return iteratorState.prev = 0, iteratorState.next = 3, customReportApi.customReportGroups();
              case 3:
                if (localValue = iteratorState.sent, (currentValueSecondary = localValue && localValue.data) && Number(currentValueSecondary.code) === 0) {
                  iteratorState.next = 7;
                  break;
                }
                throw new Error(currentValueSecondary && currentValueSecondary.error ? currentValueSecondary.error : componentInstanceSecondary.$t("customReport.operationFailed"));
              case 7:
                componentInstanceSecondary.groups = sortResult(Array.isArray(currentValueSecondary.list) ? currentValueSecondary.list : []);
                iteratorState.next = 13;
                break;
              case 10:
                iteratorState.prev = 10;
                iteratorState.t0 = iteratorState.catch(0);
                componentInstanceSecondary.$message.error(iteratorState.t0.message || componentInstanceSecondary.$t("customReport.operationFailed"));
              case 13:
              case "end":
                return iteratorState.stop();
            }
          }, resolveValueSecondary, null, [[0, 10]]);
        }))();
      },
      openCreate: function () {
        var findValue = this.groups.find(function (entryItemQuinary) {
          return entryItemQuinary.isRoot;
        });
        this.draft = {
          uuid: "",
          name: "",
          parentUuid: findValue ? findValue.uuid : ""
        };
        this.editing = false;
        this.formVisible = true;
      },
      openEdit: function (recordData) {
        this.draft = {
          uuid: recordData.uuid,
          name: recordData.name,
          parentUuid: recordData.parentUuid
        };
        this.editing = true;
        this.formVisible = true;
      },
      save: function () {
        var componentInstanceTertiary = this;
        return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueTertiary() {
          var currentValueTertiary, currentValueQuaternary;
          return regeneratorRuntime.a().wrap(function (iteratorStateSecondary) {
            for (;;) switch (iteratorStateSecondary.prev = iteratorStateSecondary.next) {
              case 0:
                if (componentInstanceTertiary.draft.name) {
                  iteratorStateSecondary.next = 3;
                  break;
                }
                return componentInstanceTertiary.$message.warning(componentInstanceTertiary.$t("customReport.groupNameRequired")), iteratorStateSecondary.abrupt("return");
              case 3:
                if (componentInstanceTertiary.saving = true, iteratorStateSecondary.prev = 4, !componentInstanceTertiary.editing) {
                  iteratorStateSecondary.next = 11;
                  break;
                }
                return iteratorStateSecondary.next = 8, customReportApi.customReportGroupSecondary(componentInstanceTertiary.draft.uuid, componentInstanceTertiary.draft);
              case 8:
                iteratorStateSecondary.t0 = iteratorStateSecondary.sent;
                iteratorStateSecondary.next = 14;
                break;
              case 11:
                return iteratorStateSecondary.next = 13, customReportApi.customReportGroup(componentInstanceTertiary.draft);
              case 13:
                iteratorStateSecondary.t0 = iteratorStateSecondary.sent;
              case 14:
                if (currentValueTertiary = iteratorStateSecondary.t0, (currentValueQuaternary = currentValueTertiary && currentValueTertiary.data) && Number(currentValueQuaternary.code) === 0) {
                  iteratorStateSecondary.next = 18;
                  break;
                }
                throw new Error(currentValueQuaternary && currentValueQuaternary.error ? currentValueQuaternary.error : componentInstanceTertiary.$t("customReport.operationFailed"));
              case 18:
                return componentInstanceTertiary.formVisible = false, iteratorStateSecondary.next = 21, componentInstanceTertiary.load();
              case 21:
                componentInstanceTertiary.$emit("changed");
                iteratorStateSecondary.next = 27;
                break;
              case 24:
                iteratorStateSecondary.prev = 24;
                iteratorStateSecondary.t1 = iteratorStateSecondary.catch(4);
                componentInstanceTertiary.$message.error(iteratorStateSecondary.t1.message || componentInstanceTertiary.$t("customReport.operationFailed"));
              case 27:
                return iteratorStateSecondary.prev = 27, componentInstanceTertiary.saving = false, iteratorStateSecondary.finish(27);
              case 30:
              case "end":
                return iteratorStateSecondary.stop();
            }
          }, resolveValueTertiary, null, [[4, 24, 27, 30]]);
        }))();
      },
      remove: function (recordItem) {
        var componentInstanceQuaternary = this;
        return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueQuaternary() {
          var currentValueQuinary, currentValueSenary;
          return regeneratorRuntime.a().wrap(function (iteratorStateTertiary) {
            for (;;) switch (iteratorStateTertiary.prev = iteratorStateTertiary.next) {
              case 0:
                return iteratorStateTertiary.prev = 0, iteratorStateTertiary.next = 3, customReportApi.customReportGroupDelete(recordItem.uuid);
              case 3:
                if (currentValueQuinary = iteratorStateTertiary.sent, (currentValueSenary = currentValueQuinary && currentValueQuinary.data) && Number(currentValueSenary.code) === 0) {
                  iteratorStateTertiary.next = 7;
                  break;
                }
                throw new Error(currentValueSenary && currentValueSenary.error ? currentValueSenary.error : componentInstanceQuaternary.$t("customReport.operationFailed"));
              case 7:
                return iteratorStateTertiary.next = 9, componentInstanceQuaternary.load();
              case 9:
                componentInstanceQuaternary.$emit("changed");
                iteratorStateTertiary.next = 15;
                break;
              case 12:
                iteratorStateTertiary.prev = 12;
                iteratorStateTertiary.t0 = iteratorStateTertiary.catch(0);
                componentInstanceQuaternary.$message.error(iteratorStateTertiary.t0.message || componentInstanceQuaternary.$t("customReport.operationFailed"));
              case 15:
              case "end":
                return iteratorStateTertiary.stop();
            }
          }, resolveValueQuaternary, null, [[0, 12]]);
        }))();
      }
    }
  },
  componentOptionsSecondary = componentNormalizer.normalizeComponent(componentOptions, function () {
    var componentInstanceQuinary = this,
      cValue = componentInstanceQuinary._self._c;
    return cValue("a-modal", {
      attrs: {
        title: componentInstanceQuinary.$t("customReport.groupManager"),
        footer: null,
        width: "min(620px, calc(100vw - 32px))",
        "wrap-class-name": "custom-report-dialog"
      },
      model: {
        value: componentInstanceQuinary.visible,
        callback: function (currentValue) {
          componentInstanceQuinary.visible = currentValue;
        },
        expression: "visible"
      }
    }, [cValue("div", {
      staticClass: "group-toolbar"
    }, [cValue("span", [componentInstanceQuinary._v(componentInstanceQuinary._s(componentInstanceQuinary.$t("customReport.groupTooltip")))]), cValue("a-button", {
      attrs: {
        type: "primary",
        icon: "plus"
      },
      on: {
        click: componentInstanceQuinary.openCreate
      }
    }, [componentInstanceQuinary._v(componentInstanceQuinary._s(componentInstanceQuinary.$t("customReport.groupNew")))])], 1), cValue("a-table", {
      attrs: {
        columns: componentInstanceQuinary.columns,
        "data-source": componentInstanceQuinary.groups,
        "row-key": "uuid",
        size: "small",
        pagination: false
      },
      scopedSlots: componentInstanceQuinary._u([{
        key: "name",
        fn: function (fieldValue, depthValue) {
          return [cValue("span", {
            style: {
              paddingLeft: "".concat(18 * depthValue.depth, "px")
            }
          }, [componentInstanceQuinary._v(componentInstanceQuinary._s(depthValue.depth ? "└ " : "") + componentInstanceQuinary._s(fieldValue))])];
        }
      }, {
        key: "actions",
        fn: function (entryValue, recordInfo) {
          return [recordInfo.isRoot ? componentInstanceQuinary._e() : cValue("a-button", {
            attrs: {
              type: "link",
              icon: "edit"
            },
            on: {
              click: function (dataValue) {
                return componentInstanceQuinary.openEdit(recordInfo);
              }
            }
          }, [componentInstanceQuinary._v(componentInstanceQuinary._s(componentInstanceQuinary.$t("customReport.edit")))]), recordInfo.isRoot ? componentInstanceQuinary._e() : cValue("a-popconfirm", {
            attrs: {
              title: componentInstanceQuinary.$t("customReport.groupDeleteConfirm", {
                name: recordInfo.name
              })
            },
            on: {
              confirm: function (optionValue) {
                return componentInstanceQuinary.remove(recordInfo);
              }
            }
          }, [cValue("a-button", {
            attrs: {
              type: "link",
              danger: "",
              icon: "delete"
            }
          }, [componentInstanceQuinary._v(componentInstanceQuinary._s(componentInstanceQuinary.$t("customReport.delete")))])], 1)];
        }
      }])
    }), cValue("a-modal", {
      attrs: {
        title: componentInstanceQuinary.editing ? componentInstanceQuinary.$t("customReport.groupEdit") : componentInstanceQuinary.$t("customReport.groupNew"),
        "confirm-loading": componentInstanceQuinary.saving,
        width: "min(460px, calc(100vw - 32px))",
        "wrap-class-name": "custom-report-dialog"
      },
      on: {
        ok: componentInstanceQuinary.save
      },
      model: {
        value: componentInstanceQuinary.formVisible,
        callback: function (inputValue) {
          componentInstanceQuinary.formVisible = inputValue;
        },
        expression: "formVisible"
      }
    }, [cValue("a-form", {
      attrs: {
        layout: "vertical"
      }
    }, [cValue("a-form-item", {
      attrs: {
        label: componentInstanceQuinary.$t("customReport.groupName"),
        required: ""
      }
    }, [cValue("a-input", {
      model: {
        value: componentInstanceQuinary.draft.name,
        callback: function (trimValue) {
          componentInstanceQuinary.$set(componentInstanceQuinary.draft, "name", "string" == typeof trimValue ? trimValue.trim() : trimValue);
        },
        expression: "draft.name"
      }
    })], 1), cValue("a-form-item", {
      attrs: {
        label: componentInstanceQuinary.$t("customReport.groupParent")
      }
    }, [cValue("a-select", {
      model: {
        value: componentInstanceQuinary.draft.parentUuid,
        callback: function (resultValue) {
          componentInstanceQuinary.$set(componentInstanceQuinary.draft, "parentUuid", resultValue);
        },
        expression: "draft.parentUuid"
      }
    }, componentInstanceQuinary._l(componentInstanceQuinary.groups.filter(function (entryItemSenary) {
      return entryItemSenary.uuid !== componentInstanceQuinary.draft.uuid;
    }), function (recordEntry) {
      return cValue("a-select-option", {
        key: recordEntry.uuid,
        attrs: {
          value: recordEntry.uuid
        }
      }, [componentInstanceQuinary._v(" " + componentInstanceQuinary._s(recordEntry.name) + " ")]);
    }), 1)], 1)], 1)], 1)], 1);
  }, [], false, null, "0192e6d0", null).exports;
export default {
  name: "CustomReportList",
  components: {
    CustomReportDataSourceManager: CustomReportDataSourceManagerComponent,
    CustomReportGroupManager: componentOptionsSecondary,
    CustomReportRuntimePanel: IndexComponent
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
      var componentInstanceSenary = this,
        normalizedText = this.search.trim().toLowerCase();
      return this.reports.filter(function (entryItemSeptenary) {
        return (!normalizedText || "".concat(entryItemSeptenary.name || "", " ").concat(entryItemSeptenary.description || "").toLowerCase().includes(normalizedText)) && (!componentInstanceSenary.groupUuid || entryItemSeptenary.groupUuid === componentInstanceSenary.groupUuid);
      });
    },
    publishedCount: function () {
      return this.reports.filter(function (entryItemOctonary) {
        return "published" === entryItemOctonary.status;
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
      var componentInstanceSeptenary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueQuinary() {
        var currentValueSeptenary, currentValueOctonary;
        return regeneratorRuntime.a().wrap(function (iteratorStateQuaternary) {
          for (;;) switch (iteratorStateQuaternary.prev = iteratorStateQuaternary.next) {
            case 0:
              return componentInstanceSeptenary.loading = true, iteratorStateQuaternary.prev = 1, iteratorStateQuaternary.next = 4, customReportApi.customReportTemplates();
            case 4:
              if ((currentValueSeptenary = iteratorStateQuaternary.sent).data && Number(currentValueSeptenary.data.code) === 0) {
                iteratorStateQuaternary.next = 7;
                break;
              }
              throw new Error(componentInstanceSeptenary.$t("customReport.loadFailed"));
            case 7:
              return componentInstanceSeptenary.reports = Array.isArray(currentValueSeptenary.data.list) ? currentValueSeptenary.data.list : [], iteratorStateQuaternary.next = 10, customReportApi.customReportGroups();
            case 10:
              currentValueOctonary = iteratorStateQuaternary.sent;
              componentInstanceSeptenary.groups = currentValueOctonary.data && Array.isArray(currentValueOctonary.data.list) ? currentValueOctonary.data.list : [];
              iteratorStateQuaternary.next = 17;
              break;
            case 14:
              iteratorStateQuaternary.prev = 14;
              iteratorStateQuaternary.t0 = iteratorStateQuaternary.catch(1);
              componentInstanceSeptenary.$message.error(componentInstanceSeptenary.$t("customReport.loadFailed"));
            case 17:
              return iteratorStateQuaternary.prev = 17, componentInstanceSeptenary.loading = false, iteratorStateQuaternary.finish(17);
            case 20:
            case "end":
              return iteratorStateQuaternary.stop();
          }
        }, resolveValueQuinary, null, [[1, 14, 17, 20]]);
      }))();
    },
    openCreate: function () {
      var componentInstanceOctonary = this;
      this.draft = {
        name: "",
        description: ""
      };
      this.createVisible = true;
      this.$nextTick(function () {
        return componentInstanceOctonary.$refs.nameInput && componentInstanceOctonary.$refs.nameInput.focus();
      });
    },
    create: function () {
      var componentInstanceNonary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSenary() {
        var currentValueNonary, currentValueDenary, currentValueAuxiliary;
        return regeneratorRuntime.a().wrap(function (iteratorStateQuinary) {
          for (;;) switch (iteratorStateQuinary.prev = iteratorStateQuinary.next) {
            case 0:
              if (!componentInstanceNonary.creating) {
                iteratorStateQuinary.next = 2;
                break;
              }
              return iteratorStateQuinary.abrupt("return");
            case 2:
              if (componentInstanceNonary.draft.name) {
                iteratorStateQuinary.next = 5;
                break;
              }
              return componentInstanceNonary.$message.warning(componentInstanceNonary.$t("customReport.inputNameRequired")), iteratorStateQuinary.abrupt("return");
            case 5:
              return componentInstanceNonary.creating = true, (currentValueNonary = window.open("about:blank", "_blank")) && (currentValueNonary.opener = null), iteratorStateQuinary.prev = 8, iteratorStateQuinary.next = 11, customReportApi.customReportTemplate({
                name: componentInstanceNonary.draft.name,
                description: componentInstanceNonary.draft.description,
                groupUuid: componentInstanceNonary.groupUuid || "",
                schema: {}
              });
            case 11:
              if ((currentValueDenary = iteratorStateQuinary.sent).data && Number(currentValueDenary.data.code) === 0 && currentValueDenary.data.data) {
                iteratorStateQuinary.next = 14;
                break;
              }
              throw new Error(currentValueDenary.data && (currentValueDenary.data.error || currentValueDenary.data.msg) || componentInstanceNonary.$t("customReport.saveFailed"));
            case 14:
              componentInstanceNonary.createVisible = false;
              currentValueAuxiliary = {
                path: "/CustomReportDesigner/".concat(currentValueDenary.data.data.uuid)
              };
              currentValueNonary && !currentValueNonary.closed ? currentValueNonary.location.replace(componentInstanceNonary.$router.resolve(currentValueAuxiliary).href) : componentInstanceNonary.$router.push(currentValueAuxiliary);
              componentInstanceNonary.load();
              iteratorStateQuinary.next = 24;
              break;
            case 20:
              iteratorStateQuinary.prev = 20;
              iteratorStateQuinary.t0 = iteratorStateQuinary.catch(8);
              currentValueNonary && !currentValueNonary.closed && currentValueNonary.close();
              componentInstanceNonary.$message.error(iteratorStateQuinary.t0.message || componentInstanceNonary.$t("customReport.saveFailed"));
            case 24:
              return iteratorStateQuinary.prev = 24, componentInstanceNonary.creating = false, iteratorStateQuinary.finish(24);
            case 27:
            case "end":
              return iteratorStateQuinary.stop();
          }
        }, resolveValueSenary, null, [[8, 20, 24, 27]]);
      }))();
    },
    preview: function (entityRecord) {
      this.openPreview({
        path: "/CustomReportPreview/".concat(entityRecord.uuid)
      });
    },
    run: function (optionRecord) {
      this.openPreview({
        path: "/CustomReportPreview/".concat(optionRecord.uuid),
        query: {
          mode: "published"
        }
      });
    },
    openPreview: function (selectedValue) {
      var openValue = window.open("about:blank", "_blank");
      openValue && (openValue.opener = null);
      openValue && !openValue.closed ? openValue.location.replace(this.$router.resolve(selectedValue).href) : this.$router.push(selectedValue);
    },
    openRuntime: function (currentRecord) {
      this.$refs.runtimePanel.open(currentRecord.uuid, currentRecord.name);
    },
    showVersions: function (selectedRecord) {
      var componentInstanceDenary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSeptenary() {
        var currentValueAlternate, currentValueBackup;
        return regeneratorRuntime.a().wrap(function (iteratorStateSenary) {
          for (;;) switch (iteratorStateSenary.prev = iteratorStateSenary.next) {
            case 0:
              return componentInstanceDenary.selectedReport = selectedRecord, componentInstanceDenary.versionsVisible = true, componentInstanceDenary.versionsLoading = true, iteratorStateSenary.prev = 3, iteratorStateSenary.next = 6, customReportApi.customReportTemplateQuinary(selectedRecord.uuid);
            case 6:
              if (currentValueAlternate = iteratorStateSenary.sent, (currentValueBackup = currentValueAlternate && currentValueAlternate.data) && Number(currentValueBackup.code) === 0) {
                iteratorStateSenary.next = 10;
                break;
              }
              throw new Error(componentInstanceDenary.$t("customReport.operationFailed"));
            case 10:
              componentInstanceDenary.versions = Array.isArray(currentValueBackup.list) ? currentValueBackup.list : [];
              iteratorStateSenary.next = 16;
              break;
            case 13:
              iteratorStateSenary.prev = 13;
              iteratorStateSenary.t0 = iteratorStateSenary.catch(3);
              componentInstanceDenary.$message.error(iteratorStateSenary.t0.message || componentInstanceDenary.$t("customReport.operationFailed"));
            case 16:
              return iteratorStateSenary.prev = 16, componentInstanceDenary.versionsLoading = false, iteratorStateSenary.finish(16);
            case 19:
            case "end":
              return iteratorStateSenary.stop();
          }
        }, resolveValueSeptenary, null, [[3, 13, 16, 19]]);
      }))();
    },
    restoreVersion: function (recordItemTertiary) {
      var componentInstanceAuxiliary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueOctonary() {
        var currentValueCached, currentValueCandidate, currentValueCaptured, currentValueCombined;
        return regeneratorRuntime.a().wrap(function (iteratorStateSeptenary) {
          for (;;) switch (iteratorStateSeptenary.prev = iteratorStateSeptenary.next) {
            case 0:
              if (componentInstanceAuxiliary.selectedReport.uuid && !componentInstanceAuxiliary.restoringUuid) {
                iteratorStateSeptenary.next = 2;
                break;
              }
              return iteratorStateSeptenary.abrupt("return");
            case 2:
              return componentInstanceAuxiliary.restoringUuid = recordItemTertiary.uuid, iteratorStateSeptenary.prev = 3, iteratorStateSeptenary.next = 6, customReportApi.customReportTemplateSenary(componentInstanceAuxiliary.selectedReport.uuid, recordItemTertiary.uuid);
            case 6:
              if (currentValueCached = iteratorStateSeptenary.sent, (currentValueCandidate = currentValueCached && currentValueCached.data) && Number(currentValueCandidate.code) === 0 && currentValueCandidate.data) {
                iteratorStateSeptenary.next = 10;
                break;
              }
              throw new Error(currentValueCandidate && currentValueCandidate.error || componentInstanceAuxiliary.$t("customReport.operationFailed"));
            case 10:
              return currentValueCaptured = "string" == typeof currentValueCandidate.data.schema ? JSON.parse(currentValueCandidate.data.schema) : currentValueCandidate.data.schema, reportTemplateWorkbook.normalizeReportTemplate(currentValueCaptured), reportTemplateWorkbook.validateReportTemplate(currentValueCaptured), iteratorStateSeptenary.next = 15, customReportApi.customReportTemplateTertiary(componentInstanceAuxiliary.selectedReport.uuid, {
                name: componentInstanceAuxiliary.selectedReport.name,
                description: componentInstanceAuxiliary.selectedReport.description,
                schema: currentValueCaptured
              });
            case 15:
              if ((currentValueCombined = iteratorStateSeptenary.sent).data && Number(currentValueCombined.data.code) === 0) {
                iteratorStateSeptenary.next = 18;
                break;
              }
              throw new Error(currentValueCombined.data && (currentValueCombined.data.error || currentValueCombined.data.msg) || componentInstanceAuxiliary.$t("customReport.restoreFailed"));
            case 18:
              return iteratorStateSeptenary.next = 20, Promise.all([componentInstanceAuxiliary.load(), componentInstanceAuxiliary.showVersions(componentInstanceAuxiliary.selectedReport)]);
            case 20:
              componentInstanceAuxiliary.$message.success(componentInstanceAuxiliary.$t("customReport.restoreSuccess", {
                version: recordItemTertiary.version
              }));
              iteratorStateSeptenary.next = 26;
              break;
            case 23:
              iteratorStateSeptenary.prev = 23;
              iteratorStateSeptenary.t0 = iteratorStateSeptenary.catch(3);
              componentInstanceAuxiliary.$message.error(iteratorStateSeptenary.t0.message || componentInstanceAuxiliary.$t("customReport.restoreFailed"));
            case 26:
              return iteratorStateSeptenary.prev = 26, componentInstanceAuxiliary.restoringUuid = "", iteratorStateSeptenary.finish(26);
            case 29:
            case "end":
              return iteratorStateSeptenary.stop();
          }
        }, resolveValueOctonary, null, [[3, 23, 26, 29]]);
      }))();
    },
    remove: function (recordItemQuaternary) {
      var componentInstanceAlternate = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueNonary() {
        var currentValueCompact;
        return regeneratorRuntime.a().wrap(function (iteratorStateOctonary) {
          for (;;) switch (iteratorStateOctonary.prev = iteratorStateOctonary.next) {
            case 0:
              return iteratorStateOctonary.prev = 0, iteratorStateOctonary.next = 3, customReportApi.customReportTemplateDelete(recordItemQuaternary.uuid);
            case 3:
              if ((currentValueCompact = iteratorStateOctonary.sent).data && Number(currentValueCompact.data.code) === 0) {
                iteratorStateOctonary.next = 6;
                break;
              }
              throw new Error(currentValueCompact.data && currentValueCompact.data.error || componentInstanceAlternate.$t("customReport.deleteFailed"));
            case 6:
              return iteratorStateOctonary.next = 8, componentInstanceAlternate.load();
            case 8:
              iteratorStateOctonary.next = 13;
              break;
            case 10:
              iteratorStateOctonary.prev = 10;
              iteratorStateOctonary.t0 = iteratorStateOctonary.catch(0);
              componentInstanceAlternate.$message.error(iteratorStateOctonary.t0.message || componentInstanceAlternate.$t("customReport.deleteFailed"));
            case 13:
            case "end":
              return iteratorStateOctonary.stop();
          }
        }, resolveValueNonary, null, [[0, 10]]);
      }))();
    },
    formatDate: function (cellValue) {
      return cellValue ? new Date(cellValue).toLocaleString() : "-";
    }
  }
};</script>
<style>
.group-toolbar[data-v-0192e6d0]{display:-webkit-box;display:-ms-flexbox;display:flex;min-height:32px;-webkit-box-align:center;-ms-flex-align:center;align-items:center;-webkit-box-pack:justify;-ms-flex-pack:justify;justify-content:space-between;gap:12px;margin-bottom:12px;color:#748089;font-size:12px}.custom-report-list[data-v-652db624]{min-height:calc(100vh - 120px);padding:18px 20px 24px;-webkit-box-sizing:border-box;box-sizing:border-box;background:#fff}.report-list-toolbar[data-v-652db624]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:end;-ms-flex-align:end;align-items:flex-end;-webkit-box-pack:justify;-ms-flex-pack:justify;justify-content:space-between;gap:16px;margin-bottom:12px}.report-list-heading[data-v-652db624]{display:-webkit-box;display:-ms-flexbox;display:flex;min-width:0;-webkit-box-orient:vertical;-webkit-box-direction:normal;-ms-flex-direction:column;flex-direction:column;gap:3px}.report-list-heading h2[data-v-652db624]{margin:0;color:#22343d;font-size:20px;font-weight:650;line-height:1.25}.report-list-subtitle[data-v-652db624]{color:#8b979d;font-size:12px}.report-list-actions[data-v-652db624]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-flex:0;-ms-flex:0 0 auto;flex:0 0 auto;-webkit-box-align:center;-ms-flex-align:center;align-items:center;gap:8px}.report-list-actions[data-v-652db624] .ant-btn{height:32px;border-radius:4px}.report-search[data-v-652db624]{width:210px}.report-search[data-v-652db624] .ant-input{height:32px;border-radius:4px 0 0 4px}.report-search[data-v-652db624] .ant-input-search-button{height:32px;border-radius:0 4px 4px 0}.report-list-meta[data-v-652db624]{-webkit-box-pack:justify;-ms-flex-pack:justify;justify-content:space-between;gap:16px;margin-bottom:12px;padding:10px 0;border-top:1px solid #edf1f3;border-bottom:1px solid #edf1f3}.report-list-meta[data-v-652db624],.report-filter-row[data-v-652db624]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center}.report-filter-row[data-v-652db624]{min-width:0;gap:10px}.group-filter[data-v-652db624]{width:200px}.group-filter[data-v-652db624] .ant-select-selection--single{height:32px;border-radius:4px;line-height:30px}.group-filter[data-v-652db624] .ant-select-selection__rendered{line-height:30px}.report-summary[data-v-652db624]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-flex:0;-ms-flex:0 0 auto;flex:0 0 auto;-webkit-box-align:center;-ms-flex-align:center;align-items:center;gap:20px;color:#6f7c84;font-size:12px;white-space:nowrap}.report-summary strong[data-v-652db624]{color:#25333a;font-weight:600}.muted[data-v-652db624]{color:#748089;font-size:12px;white-space:nowrap}.report-design-link[data-v-652db624]{display:-webkit-inline-box;display:-ms-inline-flexbox;display:inline-flex;height:28px;-webkit-box-align:center;-ms-flex-align:center;align-items:center;gap:5px;padding:0 6px;color:#0f8a80;font-size:13px;vertical-align:middle}.report-design-link[data-v-652db624]:hover{color:#16a39a}.report-list-table[data-v-652db624] .ant-table-thead>tr>th{padding:12px 16px;background:#f7fafb;color:#4a5a63;font-size:12px;font-weight:600}.report-list-table[data-v-652db624] .ant-table-tbody>tr>td{padding:11px 16px;color:#3b4b54;font-size:13px}.report-list-table[data-v-652db624] .ant-table-tbody>tr>td.report-actions-cell{white-space:nowrap}.report-list-table[data-v-652db624] .ant-table-tbody>tr>td.report-actions-cell .ant-btn-link{height:28px;padding:0 6px;line-height:28px}.report-list-table[data-v-652db624] .ant-table-tbody>tr>td.report-actions-cell .ant-btn+.ant-btn{margin-left:2px}.report-list-table[data-v-652db624] .ant-table-body{overflow-x:hidden!important}.status-dot[data-v-652db624]{display:inline-block;width:7px;height:7px;margin-right:6px;border-radius:50%}.status-dot.is-published[data-v-652db624]{background:#4d9c73}.status-dot.is-draft[data-v-652db624]{background:#d6a247}@media (max-width:900px){.report-list-toolbar[data-v-652db624]{-webkit-box-align:start;-ms-flex-align:start;align-items:flex-start;-webkit-box-orient:vertical;-webkit-box-direction:normal;-ms-flex-direction:column;flex-direction:column}.report-list-actions[data-v-652db624]{width:100%;-ms-flex-wrap:wrap;flex-wrap:wrap}.report-search[data-v-652db624]{-webkit-box-flex:1;-ms-flex:1 1 180px;flex:1 1 180px;width:auto}.report-list-meta[data-v-652db624]{-webkit-box-align:start;-ms-flex-align:start;align-items:flex-start;-webkit-box-orient:vertical;-webkit-box-direction:normal;-ms-flex-direction:column;flex-direction:column;gap:10px}.report-summary[data-v-652db624]{-ms-flex-wrap:wrap;flex-wrap:wrap;gap:12px 20px}}@media (max-width:720px){.custom-report-list[data-v-652db624]{padding:12px}.group-filter[data-v-652db624],.report-filter-row[data-v-652db624]{width:100%}}@media (max-width:480px){.report-summary[data-v-652db624]{white-space:normal}}
</style>

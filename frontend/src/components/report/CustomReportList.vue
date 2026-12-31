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

<script>

import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import CustomReportDataSourceManagerComponent from "@/components/report/CustomReportDataSourceManager.vue";
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import * as customReportApi from "@/api/services/customReportApi.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
import IndexComponent from "@/views/reporting/reporting.vue";
import * as reportTemplateWorkbook from "@/utils/modules/reportTemplateWorkbook.js";
function sortResult(forEachValue) {
  var resultRecord = {},
    itemList = [];
  forEachValue.forEach(function (item) {
    resultRecord[item.uuid] = extendsHelper(extendsHelper({}, item), {}, {
      children: []
    });
  });
  forEachValue.forEach(function (item2) {
    item2.parentUuid && resultRecord[item2.parentUuid] ? resultRecord[item2.parentUuid].children.push(resultRecord[item2.uuid]) : itemList.push(resultRecord[item2.uuid]);
  });
  var itemList2 = [],
    handleAction = function (record, itemValue) {
      itemList2.push(extendsHelper(extendsHelper({}, record), {}, {
        depth: itemValue
      }));
      record.children.sort(function (leftItem, leftItem2) {
        return (leftItem.sortOrder || 0) - (leftItem2.sortOrder || 0);
      }).forEach(function (item3) {
        return handleAction(item3, itemValue + 1);
      });
    };
  return itemList.sort(function (leftItem3, leftItem4) {
    return Number(leftItem4.isRoot) - Number(leftItem3.isRoot);
  }).forEach(function (item4) {
    return handleAction(item4, 0);
  }), itemList2;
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
        var componentInstance2 = this;
        return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue2() {
          var localValue, localValue2;
          return regeneratorRuntime.a().wrap(function (prevValue2) {
            for (;;) switch (prevValue2.prev = prevValue2.next) {
              case 0:
                return prevValue2.prev = 0, prevValue2.next = 3, customReportApi.customReportGroups();
              case 3:
                if (localValue = prevValue2.sent, (localValue2 = localValue && localValue.data) && Number(localValue2.code) === 0) {
                  prevValue2.next = 7;
                  break;
                }
                throw new Error(localValue2 && localValue2.error ? localValue2.error : componentInstance2.$t("customReport.operationFailed"));
              case 7:
                componentInstance2.groups = sortResult(Array.isArray(localValue2.list) ? localValue2.list : []);
                prevValue2.next = 13;
                break;
              case 10:
                prevValue2.prev = 10;
                prevValue2.t0 = prevValue2.catch(0);
                componentInstance2.$message.error(prevValue2.t0.message || componentInstance2.$t("customReport.operationFailed"));
              case 13:
              case "end":
                return prevValue2.stop();
            }
          }, resolveValue2, null, [[0, 10]]);
        }))();
      },
      openCreate: function () {
        var findValue = this.groups.find(function (item5) {
          return item5.isRoot;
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
        var componentInstance3 = this;
        return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue3() {
          var localValue3, localValue4;
          return regeneratorRuntime.a().wrap(function (prevValue3) {
            for (;;) switch (prevValue3.prev = prevValue3.next) {
              case 0:
                if (componentInstance3.draft.name) {
                  prevValue3.next = 3;
                  break;
                }
                return componentInstance3.$message.warning(componentInstance3.$t("customReport.groupNameRequired")), prevValue3.abrupt("return");
              case 3:
                if (componentInstance3.saving = true, prevValue3.prev = 4, !componentInstance3.editing) {
                  prevValue3.next = 11;
                  break;
                }
                return prevValue3.next = 8, customReportApi.customReportGroup2(componentInstance3.draft.uuid, componentInstance3.draft);
              case 8:
                prevValue3.t0 = prevValue3.sent;
                prevValue3.next = 14;
                break;
              case 11:
                return prevValue3.next = 13, customReportApi.customReportGroup(componentInstance3.draft);
              case 13:
                prevValue3.t0 = prevValue3.sent;
              case 14:
                if (localValue3 = prevValue3.t0, (localValue4 = localValue3 && localValue3.data) && Number(localValue4.code) === 0) {
                  prevValue3.next = 18;
                  break;
                }
                throw new Error(localValue4 && localValue4.error ? localValue4.error : componentInstance3.$t("customReport.operationFailed"));
              case 18:
                return componentInstance3.formVisible = false, prevValue3.next = 21, componentInstance3.load();
              case 21:
                componentInstance3.$emit("changed");
                prevValue3.next = 27;
                break;
              case 24:
                prevValue3.prev = 24;
                prevValue3.t1 = prevValue3.catch(4);
                componentInstance3.$message.error(prevValue3.t1.message || componentInstance3.$t("customReport.operationFailed"));
              case 27:
                return prevValue3.prev = 27, componentInstance3.saving = false, prevValue3.finish(27);
              case 30:
              case "end":
                return prevValue3.stop();
            }
          }, resolveValue3, null, [[4, 24, 27, 30]]);
        }))();
      },
      remove: function (recordItem) {
        var componentInstance4 = this;
        return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue4() {
          var localValue5, localValue6;
          return regeneratorRuntime.a().wrap(function (prevValue4) {
            for (;;) switch (prevValue4.prev = prevValue4.next) {
              case 0:
                return prevValue4.prev = 0, prevValue4.next = 3, customReportApi.customReportGroupDelete(recordItem.uuid);
              case 3:
                if (localValue5 = prevValue4.sent, (localValue6 = localValue5 && localValue5.data) && Number(localValue6.code) === 0) {
                  prevValue4.next = 7;
                  break;
                }
                throw new Error(localValue6 && localValue6.error ? localValue6.error : componentInstance4.$t("customReport.operationFailed"));
              case 7:
                return prevValue4.next = 9, componentInstance4.load();
              case 9:
                componentInstance4.$emit("changed");
                prevValue4.next = 15;
                break;
              case 12:
                prevValue4.prev = 12;
                prevValue4.t0 = prevValue4.catch(0);
                componentInstance4.$message.error(prevValue4.t0.message || componentInstance4.$t("customReport.operationFailed"));
              case 15:
              case "end":
                return prevValue4.stop();
            }
          }, resolveValue4, null, [[0, 12]]);
        }))();
      }
    }
  },
  componentOptions2 = componentNormalizer.normalizeComponent(componentOptions, function () {
    var componentInstance5 = this,
      cValue = componentInstance5._self._c;
    return cValue("a-modal", {
      attrs: {
        title: componentInstance5.$t("customReport.groupManager"),
        footer: null,
        width: "min(620px, calc(100vw - 32px))",
        "wrap-class-name": "custom-report-dialog"
      },
      model: {
        value: componentInstance5.visible,
        callback: function (currentValue) {
          componentInstance5.visible = currentValue;
        },
        expression: "visible"
      }
    }, [cValue("div", {
      staticClass: "group-toolbar"
    }, [cValue("span", [componentInstance5._v(componentInstance5._s(componentInstance5.$t("customReport.groupTooltip")))]), cValue("a-button", {
      attrs: {
        type: "primary",
        icon: "plus"
      },
      on: {
        click: componentInstance5.openCreate
      }
    }, [componentInstance5._v(componentInstance5._s(componentInstance5.$t("customReport.groupNew")))])], 1), cValue("a-table", {
      attrs: {
        columns: componentInstance5.columns,
        "data-source": componentInstance5.groups,
        "row-key": "uuid",
        size: "small",
        pagination: false
      },
      scopedSlots: componentInstance5._u([{
        key: "name",
        fn: function (fieldValue, depthValue) {
          return [cValue("span", {
            style: {
              paddingLeft: "".concat(18 * depthValue.depth, "px")
            }
          }, [componentInstance5._v(componentInstance5._s(depthValue.depth ? "└ " : "") + componentInstance5._s(fieldValue))])];
        }
      }, {
        key: "actions",
        fn: function (entryValue, recordInfo) {
          return [recordInfo.isRoot ? componentInstance5._e() : cValue("a-button", {
            attrs: {
              type: "link",
              icon: "edit"
            },
            on: {
              click: function (dataValue) {
                return componentInstance5.openEdit(recordInfo);
              }
            }
          }, [componentInstance5._v(componentInstance5._s(componentInstance5.$t("customReport.edit")))]), recordInfo.isRoot ? componentInstance5._e() : cValue("a-popconfirm", {
            attrs: {
              title: componentInstance5.$t("customReport.groupDeleteConfirm", {
                name: recordInfo.name
              })
            },
            on: {
              confirm: function (optionValue) {
                return componentInstance5.remove(recordInfo);
              }
            }
          }, [cValue("a-button", {
            attrs: {
              type: "link",
              danger: "",
              icon: "delete"
            }
          }, [componentInstance5._v(componentInstance5._s(componentInstance5.$t("customReport.delete")))])], 1)];
        }
      }])
    }), cValue("a-modal", {
      attrs: {
        title: componentInstance5.editing ? componentInstance5.$t("customReport.groupEdit") : componentInstance5.$t("customReport.groupNew"),
        "confirm-loading": componentInstance5.saving,
        width: "min(460px, calc(100vw - 32px))",
        "wrap-class-name": "custom-report-dialog"
      },
      on: {
        ok: componentInstance5.save
      },
      model: {
        value: componentInstance5.formVisible,
        callback: function (inputValue) {
          componentInstance5.formVisible = inputValue;
        },
        expression: "formVisible"
      }
    }, [cValue("a-form", {
      attrs: {
        layout: "vertical"
      }
    }, [cValue("a-form-item", {
      attrs: {
        label: componentInstance5.$t("customReport.groupName"),
        required: ""
      }
    }, [cValue("a-input", {
      model: {
        value: componentInstance5.draft.name,
        callback: function (trimValue) {
          componentInstance5.$set(componentInstance5.draft, "name", "string" == typeof trimValue ? trimValue.trim() : trimValue);
        },
        expression: "draft.name"
      }
    })], 1), cValue("a-form-item", {
      attrs: {
        label: componentInstance5.$t("customReport.groupParent")
      }
    }, [cValue("a-select", {
      model: {
        value: componentInstance5.draft.parentUuid,
        callback: function (resultValue) {
          componentInstance5.$set(componentInstance5.draft, "parentUuid", resultValue);
        },
        expression: "draft.parentUuid"
      }
    }, componentInstance5._l(componentInstance5.groups.filter(function (item6) {
      return item6.uuid !== componentInstance5.draft.uuid;
    }), function (recordEntry) {
      return cValue("a-select-option", {
        key: recordEntry.uuid,
        attrs: {
          value: recordEntry.uuid
        }
      }, [componentInstance5._v(" " + componentInstance5._s(recordEntry.name) + " ")]);
    }), 1)], 1)], 1)], 1)], 1);
  }, [], false, null, "0192e6d0", null).exports;
export default {
  name: "CustomReportList",
  components: {
    CustomReportDataSourceManager: CustomReportDataSourceManagerComponent,
    CustomReportGroupManager: componentOptions2,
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
      var componentInstance6 = this,
        normalizedText = this.search.trim().toLowerCase();
      return this.reports.filter(function (item7) {
        return (!normalizedText || "".concat(item7.name || "", " ").concat(item7.description || "").toLowerCase().includes(normalizedText)) && (!componentInstance6.groupUuid || item7.groupUuid === componentInstance6.groupUuid);
      });
    },
    publishedCount: function () {
      return this.reports.filter(function (item8) {
        return "published" === item8.status;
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
      var componentInstance7 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue5() {
        var localValue7, localValue8;
        return regeneratorRuntime.a().wrap(function (prevValue5) {
          for (;;) switch (prevValue5.prev = prevValue5.next) {
            case 0:
              return componentInstance7.loading = true, prevValue5.prev = 1, prevValue5.next = 4, customReportApi.customReportTemplates();
            case 4:
              if ((localValue7 = prevValue5.sent).data && Number(localValue7.data.code) === 0) {
                prevValue5.next = 7;
                break;
              }
              throw new Error(componentInstance7.$t("customReport.loadFailed"));
            case 7:
              return componentInstance7.reports = Array.isArray(localValue7.data.list) ? localValue7.data.list : [], prevValue5.next = 10, customReportApi.customReportGroups();
            case 10:
              localValue8 = prevValue5.sent;
              componentInstance7.groups = localValue8.data && Array.isArray(localValue8.data.list) ? localValue8.data.list : [];
              prevValue5.next = 17;
              break;
            case 14:
              prevValue5.prev = 14;
              prevValue5.t0 = prevValue5.catch(1);
              componentInstance7.$message.error(componentInstance7.$t("customReport.loadFailed"));
            case 17:
              return prevValue5.prev = 17, componentInstance7.loading = false, prevValue5.finish(17);
            case 20:
            case "end":
              return prevValue5.stop();
          }
        }, resolveValue5, null, [[1, 14, 17, 20]]);
      }))();
    },
    openCreate: function () {
      var componentInstance8 = this;
      this.draft = {
        name: "",
        description: ""
      };
      this.createVisible = true;
      this.$nextTick(function () {
        return componentInstance8.$refs.nameInput && componentInstance8.$refs.nameInput.focus();
      });
    },
    create: function () {
      var componentInstance9 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue6() {
        var localValue9, localValue10, localValue11;
        return regeneratorRuntime.a().wrap(function (prevValue6) {
          for (;;) switch (prevValue6.prev = prevValue6.next) {
            case 0:
              if (!componentInstance9.creating) {
                prevValue6.next = 2;
                break;
              }
              return prevValue6.abrupt("return");
            case 2:
              if (componentInstance9.draft.name) {
                prevValue6.next = 5;
                break;
              }
              return componentInstance9.$message.warning(componentInstance9.$t("customReport.inputNameRequired")), prevValue6.abrupt("return");
            case 5:
              return componentInstance9.creating = true, (localValue9 = window.open("about:blank", "_blank")) && (localValue9.opener = null), prevValue6.prev = 8, prevValue6.next = 11, customReportApi.customReportTemplate({
                name: componentInstance9.draft.name,
                description: componentInstance9.draft.description,
                groupUuid: componentInstance9.groupUuid || "",
                schema: {}
              });
            case 11:
              if ((localValue10 = prevValue6.sent).data && Number(localValue10.data.code) === 0 && localValue10.data.data) {
                prevValue6.next = 14;
                break;
              }
              throw new Error(localValue10.data && (localValue10.data.error || localValue10.data.msg) || componentInstance9.$t("customReport.saveFailed"));
            case 14:
              componentInstance9.createVisible = false;
              localValue11 = {
                path: "/CustomReportDesigner/".concat(localValue10.data.data.uuid)
              };
              localValue9 && !localValue9.closed ? localValue9.location.replace(componentInstance9.$router.resolve(localValue11).href) : componentInstance9.$router.push(localValue11);
              componentInstance9.load();
              prevValue6.next = 24;
              break;
            case 20:
              prevValue6.prev = 20;
              prevValue6.t0 = prevValue6.catch(8);
              localValue9 && !localValue9.closed && localValue9.close();
              componentInstance9.$message.error(prevValue6.t0.message || componentInstance9.$t("customReport.saveFailed"));
            case 24:
              return prevValue6.prev = 24, componentInstance9.creating = false, prevValue6.finish(24);
            case 27:
            case "end":
              return prevValue6.stop();
          }
        }, resolveValue6, null, [[8, 20, 24, 27]]);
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
      var componentInstance10 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue7() {
        var localValue12, localValue13;
        return regeneratorRuntime.a().wrap(function (prevValue7) {
          for (;;) switch (prevValue7.prev = prevValue7.next) {
            case 0:
              return componentInstance10.selectedReport = selectedRecord, componentInstance10.versionsVisible = true, componentInstance10.versionsLoading = true, prevValue7.prev = 3, prevValue7.next = 6, customReportApi.customReportTemplate5(selectedRecord.uuid);
            case 6:
              if (localValue12 = prevValue7.sent, (localValue13 = localValue12 && localValue12.data) && Number(localValue13.code) === 0) {
                prevValue7.next = 10;
                break;
              }
              throw new Error(componentInstance10.$t("customReport.operationFailed"));
            case 10:
              componentInstance10.versions = Array.isArray(localValue13.list) ? localValue13.list : [];
              prevValue7.next = 16;
              break;
            case 13:
              prevValue7.prev = 13;
              prevValue7.t0 = prevValue7.catch(3);
              componentInstance10.$message.error(prevValue7.t0.message || componentInstance10.$t("customReport.operationFailed"));
            case 16:
              return prevValue7.prev = 16, componentInstance10.versionsLoading = false, prevValue7.finish(16);
            case 19:
            case "end":
              return prevValue7.stop();
          }
        }, resolveValue7, null, [[3, 13, 16, 19]]);
      }))();
    },
    restoreVersion: function (recordA) {
      var componentInstance11 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue8() {
        var localValue14, localValue15, localValue16, localValue17;
        return regeneratorRuntime.a().wrap(function (prevValue8) {
          for (;;) switch (prevValue8.prev = prevValue8.next) {
            case 0:
              if (componentInstance11.selectedReport.uuid && !componentInstance11.restoringUuid) {
                prevValue8.next = 2;
                break;
              }
              return prevValue8.abrupt("return");
            case 2:
              return componentInstance11.restoringUuid = recordA.uuid, prevValue8.prev = 3, prevValue8.next = 6, customReportApi.customReportTemplate6(componentInstance11.selectedReport.uuid, recordA.uuid);
            case 6:
              if (localValue14 = prevValue8.sent, (localValue15 = localValue14 && localValue14.data) && Number(localValue15.code) === 0 && localValue15.data) {
                prevValue8.next = 10;
                break;
              }
              throw new Error(localValue15 && localValue15.error || componentInstance11.$t("customReport.operationFailed"));
            case 10:
              return localValue16 = "string" == typeof localValue15.data.schema ? JSON.parse(localValue15.data.schema) : localValue15.data.schema, reportTemplateWorkbook.normalizeReportTemplate(localValue16), reportTemplateWorkbook.validateReportTemplate(localValue16), prevValue8.next = 15, customReportApi.customReportTemplate3(componentInstance11.selectedReport.uuid, {
                name: componentInstance11.selectedReport.name,
                description: componentInstance11.selectedReport.description,
                schema: localValue16
              });
            case 15:
              if ((localValue17 = prevValue8.sent).data && Number(localValue17.data.code) === 0) {
                prevValue8.next = 18;
                break;
              }
              throw new Error(localValue17.data && (localValue17.data.error || localValue17.data.msg) || componentInstance11.$t("customReport.restoreFailed"));
            case 18:
              return prevValue8.next = 20, Promise.all([componentInstance11.load(), componentInstance11.showVersions(componentInstance11.selectedReport)]);
            case 20:
              componentInstance11.$message.success(componentInstance11.$t("customReport.restoreSuccess", {
                version: recordA.version
              }));
              prevValue8.next = 26;
              break;
            case 23:
              prevValue8.prev = 23;
              prevValue8.t0 = prevValue8.catch(3);
              componentInstance11.$message.error(prevValue8.t0.message || componentInstance11.$t("customReport.restoreFailed"));
            case 26:
              return prevValue8.prev = 26, componentInstance11.restoringUuid = "", prevValue8.finish(26);
            case 29:
            case "end":
              return prevValue8.stop();
          }
        }, resolveValue8, null, [[3, 23, 26, 29]]);
      }))();
    },
    remove: function (recordB) {
      var componentInstance12 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue9() {
        var localValue18;
        return regeneratorRuntime.a().wrap(function (prevValue9) {
          for (;;) switch (prevValue9.prev = prevValue9.next) {
            case 0:
              return prevValue9.prev = 0, prevValue9.next = 3, customReportApi.customReportTemplateDelete(recordB.uuid);
            case 3:
              if ((localValue18 = prevValue9.sent).data && Number(localValue18.data.code) === 0) {
                prevValue9.next = 6;
                break;
              }
              throw new Error(localValue18.data && localValue18.data.error || componentInstance12.$t("customReport.deleteFailed"));
            case 6:
              return prevValue9.next = 8, componentInstance12.load();
            case 8:
              prevValue9.next = 13;
              break;
            case 10:
              prevValue9.prev = 10;
              prevValue9.t0 = prevValue9.catch(0);
              componentInstance12.$message.error(prevValue9.t0.message || componentInstance12.$t("customReport.deleteFailed"));
            case 13:
            case "end":
              return prevValue9.stop();
          }
        }, resolveValue9, null, [[0, 10]]);
      }))();
    },
    formatDate: function (cellValue) {
      return cellValue ? new Date(cellValue).toLocaleString() : "-";
    }
  }
};</script>
<style>
/* 反编译自原项目编译样式 chunk-55eb2f5a.css */
.group-toolbar {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  min-height: 32px;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: justify;
  -ms-flex-pack: justify;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 12px;
  color: #748089;
  font-size: 12px;
}
.custom-report-list {
  min-height: calc(100vh - 120px);
  padding: 18px 20px 24px;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  background: #fff;
}
.report-list-toolbar {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: end;
  -ms-flex-align: end;
  align-items: flex-end;
  -webkit-box-pack: justify;
  -ms-flex-pack: justify;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 12px;
}
.report-list-heading {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  min-width: 0;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  gap: 3px;
}
.report-list-heading h2 {
  margin: 0;
  color: #22343d;
  font-size: 20px;
  font-weight: 650;
  line-height: 1.25;
}
.report-list-subtitle {
  color: #8b979d;
  font-size: 12px;
}
.report-list-actions {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-flex: 0;
  -ms-flex: 0 0 auto;
  flex: 0 0 auto;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 8px;
}
.report-list-actions .ant-btn {
  height: 32px;
  border-radius: 4px;
}
.report-search {
  width: 210px;
}
.report-search .ant-input {
  height: 32px;
  border-radius: 4px 0 0 4px;
}
.report-search .ant-input-search-button {
  height: 32px;
  border-radius: 0 4px 4px 0;
}
.report-list-meta {
  -webkit-box-pack: justify;
  -ms-flex-pack: justify;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 12px;
  padding: 10px 0;
  border-top: 1px solid #edf1f3;
  border-bottom: 1px solid #edf1f3;
}
.report-list-meta,
.report-filter-row {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
}
.report-filter-row {
  min-width: 0;
  gap: 10px;
}
.group-filter {
  width: 200px;
}
.group-filter .ant-select-selection--single {
  height: 32px;
  border-radius: 4px;
  line-height: 30px;
}
.group-filter .ant-select-selection__rendered {
  line-height: 30px;
}
.report-summary {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-flex: 0;
  -ms-flex: 0 0 auto;
  flex: 0 0 auto;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 20px;
  color: #6f7c84;
  font-size: 12px;
  white-space: nowrap;
}
.report-summary strong {
  color: #25333a;
  font-weight: 600;
}
.muted {
  color: #748089;
  font-size: 12px;
  white-space: nowrap;
}
.report-design-link {
  display: -webkit-inline-box;
  display: -ms-inline-flexbox;
  display: inline-flex;
  height: 28px;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 5px;
  padding: 0 6px;
  color: #0f8a80;
  font-size: 13px;
  vertical-align: middle;
}
.report-design-link:hover {
  color: #16a39a;
}
.report-list-table .ant-table-thead > tr > th {
  padding: 12px 16px;
  background: #f7fafb;
  color: #4a5a63;
  font-size: 12px;
  font-weight: 600;
}
.report-list-table .ant-table-tbody > tr > td {
  padding: 11px 16px;
  color: #3b4b54;
  font-size: 13px;
}
.report-list-table .ant-table-tbody > tr > td.report-actions-cell {
  white-space: nowrap;
}
.report-list-table .ant-table-tbody > tr > td.report-actions-cell .ant-btn-link {
  height: 28px;
  padding: 0 6px;
  line-height: 28px;
}
.report-list-table .ant-table-tbody > tr > td.report-actions-cell .ant-btn + .ant-btn {
  margin-left: 2px;
}
.report-list-table .ant-table-body {
  overflow-x: hidden !important;
}
.status-dot {
  display: inline-block;
  width: 7px;
  height: 7px;
  margin-right: 6px;
  border-radius: 50%;
}
.status-dot.is-published {
  background: #4d9c73;
}
.status-dot.is-draft {
  background: #d6a247;
}
@media (max-width: 900px) {
  .report-list-toolbar {
    -webkit-box-align: start;
    -ms-flex-align: start;
    align-items: flex-start;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
  }
  .report-list-actions {
    width: 100%;
    -ms-flex-wrap: wrap;
    flex-wrap: wrap;
  }
  .report-search {
    -webkit-box-flex: 1;
    -ms-flex: 1 1 180px;
    flex: 1 1 180px;
    width: auto;
  }
  .report-list-meta {
    -webkit-box-align: start;
    -ms-flex-align: start;
    align-items: flex-start;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    gap: 10px;
  }
  .report-summary {
    -ms-flex-wrap: wrap;
    flex-wrap: wrap;
    gap: 12px 20px;
  }
}
@media (max-width: 720px) {
  .custom-report-list {
    padding: 12px;
  }
  .group-filter,
  .report-filter-row {
    width: 100%;
  }
}
@media (max-width: 480px) {
  .report-summary {
    white-space: normal;
  }
}
</style>

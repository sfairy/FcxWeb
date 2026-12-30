(window.webpackJsonp = window.webpackJsonp || []).push([["chunk-2d0cebcd"], {
  6173: function (arg_1, arg_2, arg_3) {
    'use strict';

    arg_3.r(arg_2);
    var v_4 = {
        name: "AmisEditor",
        components: {},
        data: function () {
          return {
            preview: !0,
            schema: {}
          };
        },
        created: function () {
          this.schema = {
            type: "page",
            title: this.$t("amisEditor.cssSupport"),
            body: [{
              type: "crud",
              draggable: !0,
              syncLocation: !1,
              api: "http://127.0.0.1:18089/RestApi",
              keepItemSelectionOnPageChange: !0,
              autoGenerateFilter: !0,
              bulkActions: [{
                type: "button",
                label: this.$t("amisEditor.batchDelete"),
                actionType: "ajax",
                api: "delete:https://3xsw4ap8wah59.cfc-execute.bj.baidubce.com/api/amis-mock/mock2/sample/${ids|raw}",
                confirmText: this.$t("amisEditor.confirmBatchDelete"),
                id: "u:cdd3f6a89ad7"
              }, {
                type: "button",
                label: this.$t("amisEditor.batchModify"),
                actionType: "dialog",
                dialog: {
                  title: this.$t("amisEditor.batchEdit"),
                  name: "sample-bulk-edit",
                  body: {
                    type: "form",
                    api: "https://3xsw4ap8wah59.cfc-execute.bj.baidubce.com/api/amis-mock/mock2/sample/bulkUpdate2",
                    body: [{
                      type: "hidden",
                      name: "ids"
                    }, {
                      type: "input-text",
                      name: "engine",
                      label: "Engine"
                    }]
                  }
                },
                id: "u:1d09bed8de6e"
              }],
              quickSaveApi: "https://3xsw4ap8wah59.cfc-execute.bj.baidubce.com/api/amis-mock/mock2/sample/bulkUpdate",
              quickSaveItemApi: "https://3xsw4ap8wah59.cfc-execute.bj.baidubce.com/api/amis-mock/mock2/sample/$id",
              headerToolbar: ["bulkActions", {
                type: "button",
                label: this.$t("amisEditor.resetTestData"),
                actionType: "ajax",
                size: "sm",
                api: "https://3xsw4ap8wah59.cfc-execute.bj.baidubce.com/api/amis-mock/mock2/sample/reset",
                id: "u:3b4250586b32"
              }, "export-excel", {
                type: "tpl",
                tpl: this.$t("amisEditor.totalRows"),
                className: "v-middle",
                id: "u:c13c4d1b4ee5"
              }, {
                type: "columns-toggler",
                align: "right",
                draggable: !0
              }, {
                type: "drag-toggler",
                align: "right"
              }],
              footerToolbar: ["statistics", "switch-per-page", "pagination"],
              columns: [{
                name: "Id",
                label: "ID",
                width: 20,
                sortable: !0,
                type: "text",
                searchable: {
                  type: "input-text",
                  name: "id",
                  label: this.$t("amisEditor.primaryKey"),
                  placeholder: this.$t("amisEditor.inputId"),
                  id: "u:f5d4e8272960"
                },
                id: "u:757100a0d226"
              }, {
                name: "Browser",
                label: "Browser",
                searchable: {
                  type: "select",
                  name: "browser",
                  label: this.$t("amisEditor.browser"),
                  placeholder: this.$t("amisEditor.selectBrowser"),
                  options: [{
                    label: "Internet Explorer ",
                    value: "ie"
                  }, {
                    label: "AOL browser",
                    value: "aol"
                  }, {
                    label: "Firefox",
                    value: "firefox"
                  }],
                  id: "u:6cab195138de"
                },
                id: "u:8672b62de77b"
              }, {
                name: "Platform",
                label: this.$t("amisEditor.platform"),
                popOver: {
                  trigger: "hover",
                  body: {
                    type: "tpl",
                    tpl: this.$t("amisEditor.popoverDemo")
                  }
                },
                sortable: !0,
                type: "text",
                id: "u:5b2b605e5614"
              }, {
                name: "Grade",
                label: this.$t("amisEditor.cssLevel"),
                type: "select",
                options: ["A", "B", "C", "D", "X"],
                id: "u:abd42b710ce9"
              }, {
                type: "Operation",
                label: this.$t("amisEditor.operation"),
                width: 100,
                buttons: [{
                  type: "button",
                  actionType: "ajax",
                  label: this.$t("amisEditor.delete"),
                  confirmText: this.$t("amisEditor.confirmDelete"),
                  api: "delete:https://3xsw4ap8wah59.cfc-execute.bj.baidubce.com/api/amis-mock/mock2/sample/$id",
                  id: "u:536bacccc8a7"
                }],
                id: "u:e7ced0ae0197"
              }],
              id: "u:be141af79f8e"
            }],
            remark: this.$t("amisEditor.dataDisclaimer"),
            id: "u:b02ec829e806"
          };
        }
      },
      v_5 = arg_3("2877"),
      v_6 = Object(v_5.a)(v_4, function () {
        return (0, this._self._c)("div", {
          attrs: {
            id: "app"
          }
        });
      }, [], !1, null, "5e42da64", null);
    arg_2.default = v_6.exports;
  }
}]);
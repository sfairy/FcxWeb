(window.webpackJsonp = window.webpackJsonp || []).push([["chunk-6072226e"], {
  "3bbc": function (arg_1, arg_2, arg_3) {
    'use strict';

    arg_3("efcc");
  },
  ef6a: function (arg_7, arg_8, arg_9) {
    'use strict';

    arg_9.r(arg_8), arg_9("a4d3"), arg_9("e01a"), arg_9("b0c0");
    var v_10 = arg_9("5530"),
      v_11 = (arg_9("14d9"), arg_9("456a")),
      v_12 = arg_9("028b"),
      v_13 = arg_9("7424"),
      v_14 = arg_9("b775"),
      v_15 = arg_9("2f62"),
      v_16 = {
        name: "UserDisplayModelList",
        i18n: arg_9("89fe"),
        data: function () {
          return {
            editIndex: 0,
            isEditStatus: 0,
            loading: !1,
            uploadDisPlayUrl: v_13.DISPLAYIMAGEUPLOAD,
            visible: !1,
            listIndex: -1,
            pagination: {
              hideOnSinglePage: !0,
              showQuickJumper: !0,
              pageSize: 4
            },
            modelList: []
          };
        },
        components: {
          ProjectLayout: v_12.a
        },
        computed: Object(v_10.a)({}, Object(v_15.e)("setting", ["isMobile"])),
        mounted: function () {},
        activated: function () {},
        created: function () {
          this.getModelList();
        },
        watch: {
          "$route.params.uuid": function (arg_31) {
            arg_31 && (this.modelList = [], this.getModelList());
          }
        },
        methods: {
          GoToRun: function (arg_33) {
            this.$router.push("/AppRun/" + arg_33);
          },
          getModelList: function () {
            this.modelList = [];
            var v_35 = this,
              v_36 = {
                uuid: this.$route.params.uuid
              };
            this.loading = !0, Object(v_11.l)(v_36).then(function (arg_39) {
              if (null != arg_39.data.list) {
                if (arg_39.data.list.length > 1) for (var v_40 = 0; v_40 < arg_39.data.list.length; v_40++) {
                  var v_41 = {};
                  v_41.name = arg_39.data.list[v_40].name, v_41.description = arg_39.data.list[v_40].description, v_41.uuid = arg_39.data.list[v_40].displayUid, "" == arg_39.data.list[v_40].DisplayImage ? v_41.DisplayImage = "" : v_41.DisplayImage = arg_39.data.list[v_40].DisplayImage, v_35.modelList.push(v_41), v_41 = {};
                } else 1 == arg_39.data.list.length && (Object(v_14.h)({
                  token: arg_39.data.list[0].project_uuid
                }, v_14.a.AUTH1), v_35.$router.push("/AppRun/" + arg_39.data.list[0].displayUid));
              }
              v_35.loading = !1;
            });
          }
        }
      },
      v_17 = (arg_9("3bbc"), arg_9("2877")),
      v_18 = Object(v_17.a)(v_16, function () {
        var v_45 = this,
          v_46 = v_45._self._c;
        return v_46("project-layout", [v_46("div", {
          staticClass: "card-list"
        }, [v_46("a-row", v_45._l(v_45.modelList, function (arg_49, arg_50) {
          return v_46("a-col", {
            key: arg_50,
            attrs: {
              span: v_45.isMobile ? 24 : 6
            },
            on: {
              click: function (arg_53) {
                return v_45.GoToRun(arg_49.uuid);
              }
            }
          }, [v_46("a-card", {
            staticStyle: {
              width: "300px",
              "border-radius": "2px 2px 0 0",
              "margin-bottom": "20px"
            },
            attrs: {
              id: "displayCard",
              hoverable: ""
            },
            scopedSlots: v_45._u([{
              key: "cover",
              fn: function () {
                return [v_46("img", {
                  staticStyle: {
                    width: "298px",
                    height: "220px",
                    cursor: "pointer"
                  },
                  attrs: {
                    src: "" == arg_49.DisplayImage ? "/static/images/pcDefaultCover.jpg" : arg_49.DisplayImage
                  }
                })];
              },
              proxy: !0
            }], null, !0)
          }, [v_46("a-card-meta", {
            attrs: {
              title: arg_49.name,
              description: arg_49.description
            }
          })], 1)], 1);
        }), 1)], 1)]);
      }, [], !1, null, "4ab45959", null);
    arg_8.default = v_18.exports;
  },
  efcc: function (arg_55, arg_56, arg_57) {}
}]);
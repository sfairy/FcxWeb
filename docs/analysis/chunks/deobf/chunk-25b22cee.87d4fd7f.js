(window.webpackJsonp = window.webpackJsonp || []).push([["chunk-25b22cee"], {
  "58be": function (arg_1, arg_2, arg_3) {
    'use strict';

    arg_3("74d6");
  },
  5908: function (arg_7, arg_8, arg_9) {},
  5985: function (arg_13, arg_14, arg_15) {
    'use strict';

    arg_15("5908");
  },
  "6d14": function (arg_19, arg_20, arg_21) {
    'use strict';

    arg_21("cfe6");
  },
  "74d6": function (arg_25, arg_26, arg_27) {},
  c8c3: function (arg_31, arg_32, arg_33) {
    'use strict';

    arg_33.r(arg_32), arg_33("b0c0");
    var v_34 = arg_33("5530"),
      v_35 = (arg_33("4de4"), arg_33("caad"), arg_33("14d9"), arg_33("d3b7"), arg_33("2532"), arg_33("0643"), arg_33("2382"), arg_33("4e3e"), arg_33("159b"), arg_33("2f62")),
      v_36 = {
        name: "PageHeader",
        props: {
          title: {
            type: [String, Boolean],
            required: !1
          },
          breadcrumb: {
            type: Array,
            required: !1
          },
          logo: {
            type: String,
            required: !1
          },
          avatar: {
            type: String,
            required: !1
          }
        },
        computed: Object(v_34.a)({}, Object(v_35.e)("setting", ["layout", "showPageTitle", "pageWidth"])),
        mounted: function () {}
      },
      v_37 = (arg_33("6d14"), arg_33("2877")),
      v_38 = Object(v_37.a)(v_36, function () {
        var v_59 = this,
          v_60 = v_59._self._c;
        return v_60("div", {
          class: ["page-header", v_59.layout, v_59.pageWidth]
        }, [v_60("div", {
          staticClass: "page-header-wide"
        }, [v_60("div", {
          staticClass: "breadcrumb"
        }, [v_60("a-breadcrumb", v_59._l(v_59.breadcrumb, function (arg_63, arg_64) {
          return v_60("a-breadcrumb-item", {
            key: arg_64
          }, [v_60("span", [v_59._v(v_59._s(arg_63))])]);
        }), 1)], 1), v_60("div", {
          staticClass: "detail"
        }, [v_60("div", {
          staticClass: "main"
        }, [v_60("div", {
          staticClass: "row"
        }, [v_59.showPageTitle && v_59.title ? v_60("h1", {
          staticClass: "title"
        }, [v_59._v(v_59._s(v_59.title))]) : v_59._e(), v_60("div", {
          staticClass: "action"
        }, [v_59._t("action")], 2)]), v_60("div", {
          staticClass: "row"
        }, [this.$slots.content ? v_60("div", {
          staticClass: "content"
        }, [v_59.avatar ? v_60("div", {
          staticClass: "avatar"
        }, [v_60("a-avatar", {
          attrs: {
            src: v_59.avatar,
            size: 72
          }
        })], 1) : v_59._e(), v_59._t("content")], 2) : v_59._e(), this.$slots.extra ? v_60("div", {
          staticClass: "extra"
        }, [v_59._t("extra")], 2) : v_59._e()])])])])]);
      }, [], !1, null, "1f76a225", null).exports,
      v_39 = arg_33("89a5"),
      v_40 = {
        name: "PageLayout",
        components: {
          PageHeader: v_38
        },
        props: ["desc", "logo", "title", "avatar", "linkList", "extraImage"],
        data: function () {
          return {
            page: {},
            pageHeaderHeight: 0
          };
        },
        watch: {
          $route: function () {
            this.page = this.$route.meta.page;
          }
        },
        updated: function () {
          this._inactive || this.updatePageHeight();
        },
        activated: function () {
          this.updatePageHeight();
        },
        deactivated: function () {
          this.updatePageHeight(0);
        },
        mounted: function () {
          this.updatePageHeight();
        },
        created: function () {
          this.page = this.$route.meta.page;
        },
        beforeDestroy: function () {
          this.updatePageHeight(0);
        },
        computed: Object(v_34.a)(Object(v_34.a)({}, Object(v_35.e)("setting", ["layout", "multiPage", "pageMinHeight", "pageWidth", "customTitles"])), {}, {
          pageTitle: function () {
            var v_67 = this.page && this.page.title;
            return this.customTitle || v_67 && this.$t(v_67) || this.title || this.routeName;
          },
          routeName: function () {
            var v_69 = this.$route;
            return this.$t(Object(v_39.b)(v_69.matched[v_69.matched.length - 1].path));
          },
          breadcrumb: function () {
            var v_71 = this,
              v_72 = this.page,
              v_73 = v_72 && v_72.breadcrumb;
            if (v_73) {
              var v_74 = [];
              return v_73.forEach(function (arg_79) {
                v_74.push(v_71.$t(arg_79));
              }), v_74;
            }
            return this.getRouteBreadcrumb();
          },
          marginCorrect: function () {
            return this.multiPage ? 24 : 0;
          }
        }),
        methods: Object(v_34.a)(Object(v_34.a)({}, Object(v_35.d)("setting", ["correctPageMinHeight"])), {}, {
          getRouteBreadcrumb: function () {
            var v_81 = this,
              v_82 = this.$route.matched,
              v_83 = this.$route.path,
              v_84 = [];
            v_82.filter(function (arg_91) {
              return v_83.includes(arg_91.path);
            }).forEach(function (arg_93) {
              var v_94 = 0 === arg_93.path.length ? "/home" : arg_93.path;
              v_84.push(v_81.$t(Object(v_39.b)(v_94)));
            });
            var v_85 = this.page && this.page.title;
            return (this.customTitle || v_85) && (v_84[v_84.length - 1] = this.customTitle || v_85), v_84;
          },
          updatePageHeight: function () {
            var v_97 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.$refs.pageHeader.$el.offsetHeight + this.marginCorrect;
            this.correctPageMinHeight(this.pageHeaderHeight - v_97), this.pageHeaderHeight = v_97;
          }
        })
      },
      v_41 = v_40,
      v_42 = (arg_33("58be"), Object(v_37.a)(v_41, function () {
        var v_99 = this,
          v_100 = v_99._self._c;
        return v_100("div", {
          staticClass: "page-layout"
        }, [v_100("page-header", {
          ref: "pageHeader",
          style: "margin-top: ".concat(v_99.multiPage ? 0 : -24, "px"),
          attrs: {
            breadcrumb: v_99.breadcrumb,
            title: v_99.pageTitle,
            logo: v_99.logo,
            avatar: v_99.avatar
          }
        }, [v_99._t("action", null, {
          slot: "action"
        }), v_99._t("headerContent", null, {
          slot: "content"
        }), !this.$slots.headerContent && v_99.desc ? v_100("div", {
          attrs: {
            slot: "content"
          },
          slot: "content"
        }, [v_100("p", [v_99._v(v_99._s(v_99.desc))]), this.linkList ? v_100("div", {
          staticClass: "link"
        }, [v_99._l(v_99.linkList, function (arg_103, arg_104) {
          return [v_100("a", {
            key: arg_104,
            attrs: {
              href: arg_103.href
            }
          }, [v_100("a-icon", {
            attrs: {
              type: arg_103.icon
            }
          }), v_99._v(v_99._s(arg_103.title))], 1)];
        })], 2) : v_99._e()]) : v_99._e(), this.$slots.extra ? v_99._t("extra", null, {
          slot: "extra"
        }) : v_99._e()], 2), v_100("div", {
          ref: "page",
          class: ["page-content", v_99.layout, v_99.pageWidth]
        }, [v_99._t("default")], 2)], 1);
      }, [], !1, null, null, null).exports),
      v_43 = {
        name: "PageView",
        components: {
          PageToggleTransition: arg_33("7664").a,
          PageLayout: v_42
        },
        data: function () {
          return {
            page: {}
          };
        },
        computed: Object(v_34.a)(Object(v_34.a)({}, Object(v_35.e)("setting", ["isMobile", "multiPage", "animate"])), {}, {
          desc: function () {
            return this.page.desc;
          },
          linkList: function () {
            return this.page.linkList;
          },
          extraImage: function () {
            return this.page.extraImage;
          }
        }),
        mounted: function () {
          this.page = this.$refs.page;
        },
        updated: function () {
          this.page = this.$refs.page;
        }
      },
      v_44 = (arg_33("5985"), Object(v_37.a)(v_43, function () {
        var v_107 = this,
          v_108 = v_107._self._c;
        return v_108("page-layout", {
          attrs: {
            desc: v_107.desc,
            linkList: v_107.linkList
          }
        }, [this.extraImage && !v_107.isMobile ? v_108("div", {
          staticClass: "extraImg",
          attrs: {
            slot: "extra"
          },
          slot: "extra"
        }, [v_108("img", {
          attrs: {
            src: v_107.extraImage
          }
        })]) : v_107._e(), v_108("page-toggle-transition", {
          attrs: {
            disabled: v_107.animate.disabled,
            animate: v_107.animate.name,
            direction: v_107.animate.direction
          }
        }, [v_108("router-view", {
          ref: "page"
        })], 1)], 1);
      }, [], !1, null, "38fc72ea", null));
    arg_32.default = v_44.exports;
  },
  cfe6: function (arg_111, arg_112, arg_113) {}
}]);
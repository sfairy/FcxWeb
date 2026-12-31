(window.webpackJsonp = window.webpackJsonp || []).push([["chunk-4ff7b317"], {
  "4acf": function (arg_1, arg_2, arg_3) {
    'use strict';

    arg_3("6b5c");
  },
  "6b5c": function (arg_7, arg_8, arg_9) {},
  "7a3e": function (arg_13, arg_14, arg_15) {
    'use strict';

    arg_15.r(arg_14);
    var v_16 = {
        name: "help",
        i18n: arg_15("89fe"),
        data: function () {
          return {
            width: 1024,
            height: 768
          };
        },
        mounted: function () {
          this.width = window.innerWidth - 260, this.height = window.innerHeight;
        },
        methods: {
          handleAnchorClick: function (arg_25, arg_26) {
            arg_25.preventDefault(), document.getElementById(arg_26.href).scrollIntoView({
              block: "start",
              behavior: "smooth"
            });
          }
        }
      },
      v_17 = (arg_15("4acf"), arg_15("2877")),
      v_18 = Object(v_17.a)(v_16, function () {
        var v_29 = this,
          v_30 = v_29._self._c;
        return v_30("div", {
          style: {
            height: v_29.height + "px",
            width: v_29.width + "px"
          }
        }, [v_30("iframe", {
          attrs: {
            src: "https://www.yuque.com/jiahangseng-qsywc/zzwr7r",
            width: "100%",
            height: "100%",
            frameborder: "0",
            scrolling: "yes"
          }
        })]);
      }, [], !1, null, null, null);
    arg_14.default = v_18.exports;
  }
}]);
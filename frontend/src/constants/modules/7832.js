// Recovered external module 7832 (mapped from original bundle evidence).
// Extracted shared module 7832
import * as module_6 from "@/utils/modules/2877";
import * as __req_89fe from "@/constants/modules/89fe";
var record4 = {
    403: {
      img: "https://gw.alipayobjects.com/zos/rmsportal/wZcnGqRDyhPOEYFcZDnb.svg",
      title: "403",
      descKey: "exception.forbidden"
    },
    404: {
      img: "https://gw.alipayobjects.com/zos/rmsportal/KpnpchXsobRgLElEozzI.svg",
      title: "404",
      descKey: "exception.notFound"
    },
    500: {
      img: "https://gw.alipayobjects.com/zos/rmsportal/RVRUAYdCGeYNBWoKiIwB.svg",
      title: "500",
      descKey: "exception.serverError"
    }
  },
  record5 = {
    name: "ExceptionPage",
    i18n: __req_89fe,
    props: ["type", "homeRoute"],
    data: function () {
      return {
        config: record4
      };
    },
    methods: {
      backHome: function () {
        this.homeRoute && this.$router.push(this.homeRoute);
        this.$emit("backHome", this.type);
      }
    }
  },
  local7 = module_6.a(record5, function () {
    var vm15 = this,
      local16 = vm15._self._c;
    return local16("div", {
      staticClass: "exception-page"
    }, [local16("div", {
      staticClass: "img"
    }, [local16("img", {
      attrs: {
        src: vm15.config[vm15.type].img
      }
    })]), local16("div", {
      staticClass: "content"
    }, [local16("h1", [vm15._v(vm15._s(vm15.config[vm15.type].title))]), local16("div", {
      staticClass: "desc"
    }, [vm15._v(vm15._s(vm15.$t(vm15.config[vm15.type].descKey)))]), local16("div", {
      staticClass: "action"
    }, [local16("a-button", {
      attrs: {
        type: "primary"
      },
      on: {
        click: vm15.backHome
      }
    }, [vm15._v(vm15._s(vm15.$t("exception.backHome")))])], 1)])]);
  }, [], false, null, "5d3016bf", null);
export default local7.exports;

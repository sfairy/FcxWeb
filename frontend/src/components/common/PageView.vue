<template>
<page-layout :desc="desc" :linkList="linkList">
  <template v-if="extraImage&&!isMobile">
    <div slot="extra" class="extraImg">
      <img :src="extraImage"/>
    </div>
  </template>
  <template v-else>
  </template>
  <page-toggle-transition :disabled="animate.disabled" :animate="animate.name" :direction="animate.direction">
    <router-view ref="&quot;page&quot;">
    </router-view>
  </page-toggle-transition>
</page-layout>
</template>

<script>import * as module_34 from "@/constants/modules/5530.js";
import * as module_35 from "@/constants/modules/2f62.js";
import * as module_37 from "@/utils/modules/2877.js";
import * as module_39 from "@/utils/modules/89a5.js";
import * as module_42 from "@/constants/modules/58be.js";
import * as module_44 from "@/constants/modules/5985.js";
import * as __inline_6d14 from "@/constants/modules/6d14.js";
import * as __inline_58be from "@/constants/modules/58be.js";
import * as __inline_7664 from "@/constants/modules/7664.js";
import * as __inline_5985 from "@/constants/modules/5985.js";
var record36 = {
    name: "PageHeader",
    props: {
      title: {
        type: [String, Boolean],
        required: false
      },
      breadcrumb: {
        type: Array,
        required: false
      },
      logo: {
        type: String,
        required: false
      },
      avatar: {
        type: String,
        required: false
      }
    },
    computed: module_34.a({}, module_35.e("setting", ["layout", "showPageTitle", "pageWidth"])),
    mounted: function () {}
  },
  local38 = module_37.a(record36, function () {
    var vm59 = this,
      local60 = vm59._self._c;
    return local60("div", {
      class: ["page-header", vm59.layout, vm59.pageWidth]
    }, [local60("div", {
      staticClass: "page-header-wide"
    }, [local60("div", {
      staticClass: "breadcrumb"
    }, [local60("a-breadcrumb", vm59._l(vm59.breadcrumb, function (param63, param64) {
      return local60("a-breadcrumb-item", {
        key: param64
      }, [local60("span", [vm59._v(vm59._s(param63))])]);
    }), 1)], 1), local60("div", {
      staticClass: "detail"
    }, [local60("div", {
      staticClass: "main"
    }, [local60("div", {
      staticClass: "row"
    }, [vm59.showPageTitle && vm59.title ? local60("h1", {
      staticClass: "title"
    }, [vm59._v(vm59._s(vm59.title))]) : vm59._e(), local60("div", {
      staticClass: "action"
    }, [vm59._t("action")], 2)]), local60("div", {
      staticClass: "row"
    }, [this.$slots.content ? local60("div", {
      staticClass: "content"
    }, [vm59.avatar ? local60("div", {
      staticClass: "avatar"
    }, [local60("a-avatar", {
      attrs: {
        src: vm59.avatar,
        size: 72
      }
    })], 1) : vm59._e(), vm59._t("content")], 2) : vm59._e(), this.$slots.extra ? local60("div", {
      staticClass: "extra"
    }, [vm59._t("extra")], 2) : vm59._e()])])])])]);
  }, [], false, null, "1f76a225", null).exports,
  record40 = {
    name: "PageLayout",
    components: {
      PageHeader: local38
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
    computed: module_34.a(module_34.a({}, module_35.e("setting", ["layout", "multiPage", "pageMinHeight", "pageWidth", "customTitles"])), {}, {
      pageTitle: function () {
        var local67 = this.page && this.page.title;
        return this.customTitle || local67 && this.$t(local67) || this.title || this.routeName;
      },
      routeName: function () {
        var local69 = this.$route;
        return this.$t(module_39.b(local69.matched[local69.matched.length - 1].path));
      },
      breadcrumb: function () {
        var vm71 = this,
          local72 = this.page,
          local73 = local72 && local72.breadcrumb;
        if (local73) {
          var list74 = [];
          return local73.forEach(function (param79) {
            list74.push(vm71.$t(param79));
          }), list74;
        }
        return this.getRouteBreadcrumb();
      },
      marginCorrect: function () {
        return this.multiPage ? 24 : 0;
      }
    }),
    methods: module_34.a(module_34.a({}, module_35.d("setting", ["correctPageMinHeight"])), {}, {
      getRouteBreadcrumb: function () {
        var vm81 = this,
          local82 = this.$route.matched,
          local83 = this.$route.path,
          list84 = [];
        local82.filter(function (param91) {
          return local83.includes(param91.path);
        }).forEach(function (param93) {
          var local94 = param93.path.length === 0 ? "/home" : param93.path;
          list84.push(vm81.$t(module_39.b(local94)));
        });
        var local85 = this.page && this.page.title;
        return (this.customTitle || local85) && (list84[list84.length - 1] = this.customTitle || local85), list84;
      },
      updatePageHeight: function () {
        var local97 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.$refs.pageHeader.$el.offsetHeight + this.marginCorrect;
        this.correctPageMinHeight(this.pageHeaderHeight - local97);
        this.pageHeaderHeight = local97;
      }
    })
  },
  local41 = record40;
export default {
  name: "PageView",
  components: {
    PageToggleTransition: __inline_7664.a,
    PageLayout: module_42
  },
  data: function () {
    return {
      page: {}
    };
  },
  computed: module_34.a(module_34.a({}, module_35.e("setting", ["isMobile", "multiPage", "animate"])), {}, {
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
};</script>
<style src="@/styles/chunks/chunk-25b22cee.css"></style>

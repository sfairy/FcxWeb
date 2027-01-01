// any-boundary: restored decompiled module surface
// 全局状态入口：聚合各业务模块。
import Vue from "vue";
import Vuex from "vuex";
import user from "./modules/User";
import permission from "./modules/Permission";
import project from "./modules/Project";
import setting from "./modules/Setting";
import account from "./modules/Account";
Vue.use(Vuex);

// 状态模块清单（显式导出，便于按域追踪与门禁校验）
export const storeModules: any = {
  user,
  permission,
  project,
  setting,
  account
};
export const storeModuleNames = Object.keys(storeModules);
export default new Vuex.Store({
  modules: storeModules
});

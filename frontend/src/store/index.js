// 全局状态入口：聚合各业务模块。
import Vue from "vue"
import Vuex from "vuex"
import user from "./modules/user"
import permission from "./modules/permission"
import project from "./modules/project"
import setting from "./modules/setting"
import account from "./modules/account"

Vue.use(Vuex)

export default new Vuex.Store({
  modules: { user, permission, project, setting, account }
})

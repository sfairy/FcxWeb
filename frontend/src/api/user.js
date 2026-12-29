// API —— user 业务域（对应控制器 user）
import request from "@/utils/request"

// user 相关接口
export function userList(params) { return request({ url: "/v1/user/list", method: "get", params }) }
export function userAdd(data) { return request({ url: "/v1/user/add", method: "post", data }) }
export function userDel(params) { return request({ url: "/v1/user/del", method: "delete", params }) }

// 登录：返回 {code, token, user}
export function userLogin(data) { return request({ url: "/v1/user/login", method: "post", data }) }

// 当前用户可访问的菜单树（登录白名单接口）
export function userRoutes() { return request({ url: "/v1/user/routes", method: "get" }) }

// 项目菜单配置读取
export function projectMenuGet(params) { return request({ url: "/v1/ismSystem/projectMenuGet", method: "get", params }) }

// 全局菜单池（角色可勾选目录）
export function projectMenuGetPool() { return request({ url: "/v1/ismSystem/projectMenuGetPool", method: "get" }) }

// 项目菜单保存
export function projectMenuSave(data) { return request({ url: "/v1/ismSystem/projectMenuSave", method: "post", data }) }
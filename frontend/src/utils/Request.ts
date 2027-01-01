// any-boundary: restored decompiled module surface
// HTTP 请求封装：按原程序契约使用 authorization 令牌头、XSRF 双提交与 PascalCase 路由。
import axios from "axios";
import { message } from "ant-design-vue";
const service: any = axios.create({
  baseURL: "",
  timeout: 60000,
  withCredentials: true
});
service.interceptors.request.use((config?: any) => {
  const token: any = localStorage.getItem("ism-token");
  if (token) {
    // 原服务使用小写 authorization 头承载 JWT（无 Bearer 前缀）
    config.headers["authorization"] = token;
  }
  const cookies: any = document.cookie ? document.cookie.split("; ") : [];
  const xsrf: any = cookies.find((cookieEntry?: any) => cookieEntry.indexOf("XSRF-TOKEN=") === 0);
  if (xsrf) {
    config.headers["X-XSRF-TOKEN"] = decodeURIComponent(xsrf.split("=")[1]);
  }
  // 当前项目上下文
  const project: any = localStorage.getItem("ism-project");
  if (project && config.method === "get") {
    config.params = Object.assign({
      project_uuid: project
    }, config.params || {});
  }
  return config;
}, (error?: any) => Promise.reject(error));
service.interceptors.response.use((response?: any) => {
  const responseResult: any = response.data;
  if (response.config && response.config.responseType === "blob") return response;
  if (responseResult && typeof responseResult === "object" && "code" in responseResult) {
    // 原程序成功码为 1000 或 0；-1 表示业务失败
    if (responseResult.code !== 1000 && responseResult.code !== 0 && responseResult.code !== 200) {
      const err: any = new Error(responseResult.msg || responseResult.message || "请求失败");
      err.responseData = responseResult;
      if (responseResult.code === 401 || responseResult.code === 403) {
        localStorage.removeItem("ism-token");
      }
      return Promise.reject(err);
    }
  }
  return responseResult;
}, (error?: any) => {
  const status: any = error.response && error.response.status;
  if (status === 401 || status === 403) {
    localStorage.removeItem("ism-token");
    if (window.location.pathname !== "/login") window.location.href = "/login";
  }
  const messageText: any = error.response && error.response.data && (error.response.data.msg || error.response.data.message) || error.message || "网络错误";
  if (message) message.error(messageText);
  return Promise.reject(error);
});
export default service;

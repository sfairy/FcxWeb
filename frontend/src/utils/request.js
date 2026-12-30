// HTTP 请求封装：按原程序契约使用 authorization 令牌头、XSRF 双提交与 PascalCase 路由。
import axios from "axios"
import { message } from "ant-design-vue"

const service = axios.create({
  baseURL: "",
  timeout: 60000,
  withCredentials: true
})

service.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("ism-token")
    if (token) {
      // 原服务使用小写 authorization 头承载 JWT（无 Bearer 前缀）
      config.headers["authorization"] = token
    }
    const cookies = document.cookie ? document.cookie.split("; ") : []
    const xsrf = cookies.find((c) => c.indexOf("XSRF-TOKEN=") === 0)
    if (xsrf) {
      config.headers["X-XSRF-TOKEN"] = decodeURIComponent(xsrf.split("=")[1])
    }
    // 当前项目上下文
    const project = localStorage.getItem("ism-project")
    if (project && config.method === "get") {
      config.params = Object.assign({ project_uuid: project }, config.params || {})
    }
    return config
  },
  (error) => Promise.reject(error)
)

service.interceptors.response.use(
  (response) => {
    const res = response.data
    if (response.config && response.config.responseType === "blob") return response
    if (res && typeof res === "object" && "code" in res) {
      // 原程序成功码为 1000 或 0；-1 表示业务失败
      if (res.code !== 1000 && res.code !== 0 && res.code !== 200) {
        const err = new Error(res.msg || res.message || "请求失败")
        err.responseData = res
        if (res.code === 401 || res.code === 403) {
          localStorage.removeItem("ism-token")
        }
        return Promise.reject(err)
      }
    }
    return res
  },
  (error) => {
    const status = error.response && error.response.status
    if (status === 401 || status === 403) {
      localStorage.removeItem("ism-token")
      if (window.location.pathname !== "/login") window.location.href = "/login"
    }
    const msg = (error.response && error.response.data && (error.response.data.msg || error.response.data.message)) || error.message || "网络错误"
    if (message) message.error(msg)
    return Promise.reject(error)
  }
)

export default service

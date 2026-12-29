// HTTP 请求封装：统一 baseURL、令牌注入与错误处理。
import axios from "axios"

// 统一以站点根路径为前缀，由后端 /v1 路由承接
const service = axios.create({
  baseURL: "/",
  timeout: 30000
})

// 请求拦截器：附加登录令牌与 XSRF 双提交令牌
service.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("ism-token")
    if (token) {
      config.headers["Authorization"] = "Bearer " + token
    }
    // 后端 XSRF 双提交：GET 惰性下发 XSRF-TOKEN cookie，写方法需回填请求头
    const xsrf = document.cookie
      .split("; ")
      .find((c) => c.startsWith("XSRF-TOKEN="))
    if (xsrf) {
      config.headers["X-XSRF-TOKEN"] = decodeURIComponent(xsrf.split("=")[1])
    }
    return config
  },
  (error) => Promise.reject(error)
)

// 响应拦截器：401 视为登录失效，其余抛出后端提示
service.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const status = error.response && error.response.status
    if (status === 401) {
      localStorage.removeItem("ism-token")
    }
    // 具体的提示样式由业务层的全局提示组件接管，此处不引入 UI 库
    return Promise.reject(error)
  }
)

export default service
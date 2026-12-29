<template>
  <div class="login-page">
    <div class="login-card">
      <h1 class="login-title">ISM 工业监控平台</h1>
      <AmisPage :schema="loginSchema" class="login-form" />
    </div>
  </div>
</template>

<script>
import AmisPage from "@/components/AmisPage.vue"

export default {
  name: "Login",
  components: { AmisPage },
  computed: {
    // 登录表单 schema：提交走 amis fetcher 契约（/v1/user/login）
    loginSchema() {
      const self = this
      return {
        type: "page",
        body: {
          type: "form",
          title: "",
          api: "post:/v1/user/login",
          requests: {},
          body: [
            {
              type: "input-text",
              name: "username",
              label: false,
              placeholder: "用户名",
              required: true,
              value: "admin"
            },
            {
              type: "input-password",
              name: "password",
              label: false,
              placeholder: "密码",
              required: true
            },
            {
              type: "submit",
              label: "登 录",
              block: true,
              primary: true,
              // 提交动作：交给 Vue 层调 store（保持令牌持久化单一入口）
              actionType: "custom",
              onEvent: {
                click: (e) => {
                  // amis custom action 兜底：直接调后端接口
                  const data = e.data || {}
                  return fetch("/v1/user/login", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ username: data.username, password: data.password })
                  })
                    .then((r) => r.json())
                    .then((res) => {
                      if (res && res.code === 0 && res.token) {
                        localStorage.setItem("ism-token", res.token)
                        localStorage.setItem("ism-user", JSON.stringify(res.user || {}))
                        self.$router.push("/root")
                      } else {
                        throw new Error((res && res.msg) || "登录失败")
                      }
                    })
                    .catch((err) => {
                      window.alert(err.message || "登录失败")
                    })
                }
              }
            }
          ]
        }
      }
    }
  }
}
</script>

<style scoped>
.login-page {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #1f2d3d 0%, #2c3e50 100%);
}
.login-card {
  width: 360px;
  padding: 32px;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
}
.login-title {
  margin: 0 0 24px;
  font-size: 20px;
  text-align: center;
  color: #1f2d3d;
}
.login-form {
  min-height: 120px;
}
</style>
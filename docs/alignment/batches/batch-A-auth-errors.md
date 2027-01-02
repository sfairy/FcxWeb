# 批次 A：认证、授权与错误页

- 范围：`views/auth/{AccessToken,AppLogin,AuthPage,Login,LoginPhone,SystemAuth}.vue`、`views/ops/{Error403,Error404,Error500}.vue`、`components/common/LoginPage.vue`
- 状态：aligned
- 核对项：登录回跳 → `/project` 或安全 `redirect`；未授权 → `/license?redirect=`；首次改密 → `/Setting/Account?tab=security`；错误页跳转；`LoginPage` 样式已抽离到 `styles/components/loginpage*.css`。

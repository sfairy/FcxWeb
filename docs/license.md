# FcxWeb 授权协议与 FcxWeb-Store 接口契约

本文档记录共享授权协议包 `packages/license`、主项目 FcxWeb 授权链路、FcxWeb-Store 用户后台/管理员后台接口契约、兼容签名信封以及部署与初始化注意事项。

## 1. 协议总览（授权码与 OEM 文件均不签名）

| 文件 / 数据 | 格式 | 用途 |
| --- | --- | --- |
| `active.dat` / 商店 `AuthCode` | SM4-CBC/PKCS7(JSON) 的 Hex 文本（不签名；兼容读取旧 `FCXLSIG1.active.*` 签名信封） | 机器绑定授权 + 有效期 |
| `license.lic` | AES-128-ECB/PKCS7(JSON) 的 Base64 文本（不签名；兼容读取旧 `FCXLSIG1.oem.*` 签名信封） | OEM 品牌与授权信息 |
| 旧版签名授权码 | `FCXLSIG1.active.<key_id>.<payload_b64>.<sig_b64>` | 仅用于兼容读取历史数据；Store 新建/编辑均输出无签名 Hex |

实现位置：`packages/license`（Go module `fcxweb/license`），由 `FcxWeb/backend` 与 `FcxWeb-Store/backend` 通过 `replace ../../packages/license` 共同引用。

### 1.1 兼容签名信封与密钥

- 默认生成的授权码与 `license.lic` 均不签名；仅当内容以 `FCXLSIG1.` 开头时按历史签名信封验签（`active`/`oem` 类型必须匹配）。
- 信封前缀 `FCXLSIG1`，算法 `ed25519`；`key_id = SHA-256(public_key)[:16]` hex；验签方按 `key_id` 选择受信任公钥，未知 key_id、篡改任一字段、错误 kind 均拒绝。
- 商店签名私钥（仅用于兼容验签历史签名数据）：
  - 支持 `FCXWEB_LICENSE_PRIVATE_KEY` 直接提供 PKCS#8 PEM 文本；
  - 或通过 `FCXWEB_LICENSE_KEY_PATH` / `STORE_LICENSE_PRIVATE_KEY` 指向 PEM 文件（默认 `${STORE_DATA_DIR}/keys/license-private.pem`，文件存在时优先加载）；
  - 均未配置时使用与主项目内嵌公钥配对的开发/单机默认私钥；生产部署建议改为外部注入的独立密钥对。
- 主项目验签公钥：
  - 默认内嵌与商店默认私钥配对的 Ed25519 公钥；
  - 可通过 `FCXWEB_LICENSE_PUBLIC_KEY` / `FCXWEB_LICENSE_PUBLIC_KEYS`（PEM 文本，多个用换行或 `,` 分隔）追加信任公钥；
  - 或通过 `FCXWEB_LICENSE_PUBLIC_KEY_PATH` / `FCXWEB_LICENSE_PUBLIC_KEYS_PATH` 指向 PEM 文件路径。
- 切换密钥对时，需要同时配置 Store 私钥与 FcxWeb 信任公钥，并使用新 Store 重新签发授权码。

### 1.2 `active.dat` / `AuthCode` JSON 字段

```json
{
  "ISMProtectedID": "B2C451737492755E",
  "CreateDate": "2027-01-01_12-30-45",
  "IsBatch": 0,
  "AuthorizationDays": 365,
  "IsAuthLimit": 1
}
```

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `ISMProtectedID` | string | 绑定的机器码（16 位大写 hex），必须与当前设备机器码一致（比较时忽略大小写） |
| `CreateDate` | string | 创建时间，主格式 `YYYY-MM-DD_HH-mm-ss`；解析同时兼容 `YYYY-MM-DD HH:mm:ss`、RFC3339、`YYYY-MM-DD` |
| `IsBatch` | int | `1` 表示批量授权，不做时间限制；`0` 为普通授权 |
| `AuthorizationDays` | int | 授权有效天数（从 `CreateDate` 起算） |
| `IsAuthLimit` | int | `1` 表示启用时间限制；`0` 或 `AuthorizationDays <= 0` 视为不限期 |

### 1.3 `license.lic` OEM JSON 字段

| 字段 | JSON key | 说明 |
| --- | --- | --- |
| 授权内容 | `AuthSecretContent` | 授权说明内容 |
| 授权密钥 | `AuthSecretKey` | 授权密钥标识 |
| 授权码 | `AuthCode` | 授权码标识 |
| 系统名称 | `systemName` | 浏览器标题/登录显示名称 |
| 系统地址 | `systemUrl` | 系统访问地址 |
| 动态地址 | `SystemDynamicUrl` | 动态服务地址 |
| APP 名称 | `SystemAPPName` | 应用显示名称 |
| 公司名称 | `systemCompany` | OEM 公司名称 |
| 版权信息 | `copyright` | 页脚/版权文案 |
| Logo | `SystemLogo` | Logo 资源地址 |
| 登录背景 | `systemLoginBg` | 登录页背景 |
| 系统背景 | `systemBg` | 系统背景 |

`Validate` 至少要求 `AuthCode`、`AuthSecretContent`、`AuthSecretKey`、`SystemName` 之一非空。

### 1.4 授权状态语义（`shared.Evaluate`）

- 无授权文件 / 解析或验签失败：`Licensed=false`，`Message` 为“未导入授权”或校验失败原因。
- 机器码不一致：`Licensed=false`，`Message="机器码不匹配"`。
- `IsBatch == 1` 或 `IsAuthLimit != 1` 或 `AuthorizationDays <= 0`：不限期授权，`Licensed=true`、`IsLicense=true`、`IsAuthLimit=false`、`IsAuthTimeLimit=false`，`Message="授权有效（不限期）"`。
- `IsAuthLimit == 1 && AuthorizationDays > 0 && IsBatch != 1`：按 `CreateDate + AuthorizationDays*24h` 计算到期时间，输出 `AuthRemainingTimeDays/Hours/Minutes`；到期后 `Licensed=false`、`IsLicense=false`、`IsAuthTimeLimit=true`、`Message="授权已过期"`。
- 主项目 `license.State()` 在授权文件 mtime/size 变化时自动刷新；`Refresh()` 强制重载。

## 2. 机器码规则

主项目与共享包 `packages/license/machine.go` 的机器码派生流程：

1. 读取稳定机器标识 `MachineID()`，优先级：
   1. 环境变量 `FCXWEB_MACHINE_ID`；
   2. 只读挂载的 `/host/etc/machine-id`；
   3. `/etc/machine-id`、`/var/lib/dbus/machine-id`；
   4. 数据目录持久化的 `data/auth/machine-id`（随 `FCXWEB_DATA_DIR` 变化）；
   5. macOS `IOPlatformUUID` 或主机名派生，并持久化到 `data/auth/machine-id`。
2. `ProtectedID = hex(HMAC-SHA256(key=machineID, message="FcxWeb"))`；
3. `machineCode = MD5Upper(ProtectedID)[8:24]`，即 16 位大写十六进制字符串。

## 3. 授权链路流程图

### 3.1 授权码激活（Store → FcxWeb）

```mermaid
flowchart LR
  A["FcxWeb 激活页<br/>/license"] -->|"GET/POST /GetPhysicalIDCheck"| B["返回机器码<br/>ProtectedID"]
  B --> C["用户/管理员在 FcxWeb-Store<br/>用户后台或管理员后台创建授权码"]
  C -->|"EncryptActiveCode<br/>SM4-CBC Hex（不签名）"| D["Store 入库并返回 AuthCode"]
  D --> E["FcxWeb 提交授权码<br/>POST /WritePhysicalID"]
  E --> F["DecryptActiveCodeCompat<br/>兼容签名信封/Hex + 校验机器码与有效期"]
  F -->|合法| G["写入 data/auth/active.dat<br/>Refresh() 刷新状态"]
  G --> H["/GetAuthLicenseInfo 返回<br/>IsLicense/剩余时间"]
  H --> I["授权门禁放行全部业务 API"]
  F -->|非法/篡改/密文错误/过期| J["返回 code=-1<br/>不覆盖有效授权"]
```

> 旧拼写 `/WitePhysicalID` 已下线并返回 410 Gone，仅保留提示；正式接口为 `/WritePhysicalID`。

### 3.2 OEM 授权（Store → FcxWeb）

```mermaid
flowchart LR
  A["Store 用户后台 /user/oem<br/>或管理员后台跨用户管理"] --> B["保存/导入时签发并写入<br/>static/company/license.lic"]
  B --> C["固定公开地址<br/>GET /static/company/license.lic"]
  C --> D["FcxWeb 启动/在线同步<br/>FCXWEB_LICENSE_SERVER_URL"]
  C --> E["管理员手工上传<br/>POST /AuthUpload multipart"]
  D --> F["DecryptOEMLicenseBytesCompat + Validate"]
  E --> F
  F -->|合法| G["保存 static/company/license.lic<br/>（唯一 OEM 授权文件）"]
  G --> H["/GetAuthLicenseInfo 与系统参数<br/>返回 IsOEM/品牌字段"]
  F -->|格式/签名错误| I["返回 Code=-2<br/>不写文件"]
```

`GET /static/company/license.lic` 直接对应 `${STORE_DATA_DIR}/static/company/license.lic`，保存或导入 OEM 配置后自动覆盖为最新文件；各用户的 OEM 配置记录仍按 `user_uuid` 隔离保存。

## 4. FcxWeb 后端授权接口

未授权或授权过期时，授权门禁中间件只放行登录、授权接口、`/healthz`、`/static/*`、`/assets/*` 与非 API 的 GET 页面，其余业务 API 返回 `4030 系统未授权或授权已过期`。授权成功后无需重启立即生效。授权管理写接口（`/AuthUpload`、`/WritePhysicalID` 等）按管理员路由鉴权，不再匿名开放。

| 接口 | 方法 | 说明 | 关键返回 |
| --- | --- | --- | --- |
| `/GetPhysicalIDCheck` | GET/POST | 查询机器码与授权状态 | 有效时 `code=0`，未授权 `code=-1` |
| `/WritePhysicalID` | POST | 提交 `{authCode}`（兼容 `AuthCode/license/code` 等字段） | 成功 `{code:0,...}`；无效/篡改/过期 `code=-1`；写入失败 `code=-5` |
| `/GetAuthLicenseInfo` | GET/POST | 查询 OEM 与剩余时间 | `{Code:0, list:{...}}` |
| `/AuthUpload` | POST multipart / base64 JSON | 上传 `.lic` 文件（字段 `file/upload/license/lic`，支持无签名与签名信封） | 成功 `{Code:0, Oem:true, ...}`；格式/验签错误 `Code=-2`；写入失败 `Code=-3` |
| `/checkLicense` | GET/POST | 检查是否已授权（含验签结果） | `{"islicense": bool}` |
| `/saveLicense` | POST | 以 `{authCode, license}` 保存授权 | 成功 `{code:0, islicense:true, data:{...}}` |
| `/WitePhysicalID` | ANY | 已下线旧拼写 | HTTP 410 Gone |
| `/healthz` | GET | 主项目健康检查（带授权状态摘要） | `{"status":"ok", ...}` |
| `/debug/healthz`（6060） | GET | 健康检查与运行态/授权摘要 | 默认仅监听 `127.0.0.1`；`/debug/license` 需要 `FCXWEB_DEBUG_TOKEN` |

数据文件：

- 激活授权：`${FCXWEB_DATA_DIR:-data}/auth/active.dat`（SM4-CBC Hex 文本，兼容旧签名信封）
- OEM 授权：`static/company/license.lic`（唯一一份，开发布局为 `FcxWeb/frontend/public/static/company/license.lic`；位于静态目录，可直接通过 `/static/company/license.lic` 访问）
- 机器标识持久化：`${FCXWEB_DATA_DIR:-data}/auth/machine-id`

## 5. 主项目认证与安全配置

- **JWT 会话**：仅接受 HS256，强制 `iss=FcxWeb`、`exp/iat/nbf` 与服务端 `user_sessions.jti` 校验；浏览器登录通过 HttpOnly Cookie（`fcxweb_session`）承载会话，响应体不再返回可复制的 JWT；注销、改密、禁用/删除用户、角色变更立即吊销相关会话。
- **启动密钥**：必须通过 `JWT_KEY`（或 `JWT_SECRET`）配置至少 16 位的随机密钥；仓库默认密钥已移除，缺失或弱密钥启动 fail-fast。本地 `bun run dev` 会自动生成并持久化 `.runtime/dev/jwt.key`。
- **密码与强制改密**：口令哈希统一为真实 scrypt PHC 风格 `$scrypt$ln=15,r=8,p=1$...`（v2）；旧 MD5/bcrypt/明文/坏哈希在成功登录后在线迁移。策略为 8–64 位且包含字母与数字、无首尾空白；管理员重置密码（`POST /AdminResetPassword`）或标记 `must_change_password` 后，用户仅可访问 `/GetUserInfo`、`/SetUserPassword`、`/logout`，前端自动跳转 `/Setting/Account?tab=security` 完成改密。
- **XSRF/Origin**：Cookie 会话的写请求强制 `X-XSRF-TOKEN` 双提交校验并校验 Origin/Referer；登录、注销、改密时轮换 XSRF Cookie；Cookie 可按环境设置 `Secure`/`SameSite`。
- **调试端口**：`FCXWEB_DEBUG_HOST` 默认 `127.0.0.1`；`/debug/healthz` 开放用于健康检查，`/debug/license` 需要 `FCXWEB_DEBUG_TOKEN`。

## 6. FcxWeb-Store 初始化和双后台接口契约（端口 5566）

默认配置：`STORE_HOST=0.0.0.0`、`STORE_PORT=5566`、`STORE_DATA_DIR=./data`（容器 `/data`）、`STORE_FRONTEND_DIR`（容器 `/app/dist`）。

### 6.1 首次初始化 `/setup`

- **新库不创建任何默认管理员**，也不读取任何默认口令/欢迎码环境变量。
- `GET /store/v1/setup/status` 返回 `{initialized: bool, setupTokenRequired: bool, allowLocalSetup: bool}`。
- `POST /store/v1/setup/admin` 需要 `setupToken`（`STORE_SETUP_TOKEN`；未配置时启动生成一次性随机令牌并打印日志；`STORE_ALLOW_LOCAL_SETUP=true` 可允许本机免令牌）、用户名、邮箱与符合策略的密码；重复初始化返回 409。
- 初始化成功后创建首个管理员（`is_admin=true`、`is_admin_session=true` 会话）并直接进入 `/admin`；已有管理员后 `/setup` 服务端重定向 `/admin`，空库时 `/`、`/admin` 重定向 `/setup`。
- 本地 `bun run dev` 自动完成首次初始化：默认 `STORE_SETUP_TOKEN=fcxweb-local-dev-setup-token`（可用环境变量覆盖），自动生成随机管理员密码并输出到控制台，同时写入 `.runtime/dev/store-admin-dev.json`（0600）。也可通过 `STORE_ADMIN_PASSWORD` 指定。

### 6.2 会话与权限

- Cookie 会话：登录生成 32 字节随机令牌写入 `store_session` Cookie（`HttpOnly`、`SameSite=Lax`、生产 `Secure`、`Path=/`），数据库 `user_sessions` 只保存令牌 SHA-256；登录响应不返回 token。
- 写请求（登录、注册、注销、改密等）强制 CSRF 双提交（Cookie `store_csrf` + 请求头 `X-CSRF-Token`）并校验 Origin/Referer；权限失败返回真实 HTTP 401/403。
- 用户后台 `/store/v1/*` 需要有效会话（`requireUser`）；管理员后台 `/store-admin/v1/*` 还要求账号 `is_admin=true` 且当前会话 `is_admin_session=true`（`requireAdmin`）。
- 提权时同步标记该账号未过期会话为管理员会话；降权、停用、删除、管理员重置密码时吊销全部会话；改密保留并轮换当前会话、吊销其它会话；注销删除当前会话并清 Cookie。
- `must_change_password=true` 的账号仅可访问 `/store/v1/auth/me`、`/store/v1/auth/change-password`、`/store/v1/auth/logout`、`/store/v1/auth/profile`，前端强制进入 `/user/profile`。
- 注册默认关闭，由管理员后台 `store_settings` 配置 `registration_open` 与 `welcome_code`；开放注册但欢迎码为空时仍拒绝注册（fail-closed）。用户名大小写唯一。

### 6.3 用户后台接口 `/store/v1/*`

| 接口 | 方法 | 说明 |
| --- | --- | --- |
| `/store/v1/setup/status` | GET | 初始化状态 |
| `/store/v1/setup/admin` | POST | 创建首个管理员 |
| `/store/v1/auth/login` | POST | 登录，设置 `store_session` Cookie |
| `/store/v1/auth/register` | POST | 注册（需开放注册且欢迎码匹配） |
| `/store/v1/auth/logout` | POST | 注销并清 Cookie |
| `/store/v1/auth/me` | GET | 当前会话探针（含 `isAdminSession`、`mustChangePassword`） |
| `/store/v1/auth/change-password` | POST | 修改密码（保留当前会话并轮换，吊销其它会话） |
| `/store/v1/auth/profile` | PATCH/PUT | 更新本人资料 |
| `/store/v1/auth/csrf` | GET | 获取/刷新 CSRF 令牌 |
| `/store/v1/auth-codes`（兼容 `/store/v1/authcodes`） | GET/POST | 当前用户授权码列表/创建 |
| `/store/v1/auth-codes/:id` | PUT/PATCH/DELETE | 当前用户授权码更新/删除 |
| `/store/v1/company-license`（兼容 `/store/v1/license`） | GET/PUT/POST | 当前用户 OEM 配置读取/保存 |
| `/store/v1/company-license/upload`（兼容 `/license/upload`） | POST | 上传并验签当前用户 `.lic` |

### 6.4 管理员后台接口 `/store-admin/v1/*`

| 接口 | 方法 | 说明 |
| --- | --- | --- |
| `/store-admin/v1/overview` | GET | 统计概览 |
| `/store-admin/v1/accounts` | GET/POST | 账号列表/创建 |
| `/store-admin/v1/accounts/:uuid` | PATCH/PUT/DELETE | 更新（管理员标记等）/删除（自锁与最后管理员保护） |
| `/store-admin/v1/accounts/:uuid/activate` | POST | 启用账号 |
| `/store-admin/v1/accounts/:uuid/deactivate` | POST | 停用账号并吊销会话 |
| `/store-admin/v1/accounts/:uuid/reset-password` | POST | 管理员重置密码（强制改密 + 吊销会话） |
| `/store-admin/v1/auth-codes`（兼容 `/authcodes`） | GET/POST | 跨用户授权码列表/代建 |
| `/store-admin/v1/auth-codes/:id` | PATCH/PUT/DELETE | 跨用户授权码更新/删除 |
| `/store-admin/v1/company-licenses` | GET | 全部用户 OEM 配置列表 |
| `/store-admin/v1/company-licenses/:user_uuid` | GET/PUT/POST | 指定用户 OEM 读取/保存 |
| `/store-admin/v1/company-licenses/:user_uuid/upload` | POST | 代用户上传 `.lic` |
| `/store-admin/v1/audits` | GET | 审计日志 |
| `/store-admin/v1/settings` | GET/PUT/PATCH | 注册开关/欢迎码等全局设置 |

所有管理员跨用户操作写入 `audit_logs`（记录 `actor_uuid`、`target_uuid`、动作与 IP）；管理员不能停用/降权/删除自己或最后一个启用管理员。

### 6.5 公开地址与旧接口下线

| 接口 | 方法 | 说明 |
| --- | --- | --- |
| `/static/company/license.lic` | GET | 返回 `static/company/license.lic`（OEM 授权文件，`Cache-Control: no-store`） |
| `/login`、`/register` | GET | 302 跳转 `/user/authentication/login`、`/user/authentication/register` |
| `/healthz` | GET | 健康检查 `{"status":"ok"}` |
| 旧扁平 `/GetUserInfo`、`/GetSystemAuthCode` 等 | ANY | 410 Gone（用户接口迁 `/store/v1/*`，管理接口迁 `/store-admin/v1/*`） |
| `/` 及其他 GET | GET | 托管商店前端构建产物并支持 SPA 路由回退（未初始化时跳 `/setup`） |

### 6.6 多租户数据隔离

- `company_licenses.user_uuid` 唯一；OEM 读取/保存/上传与授权码 CRUD 均按会话用户隔离，忽略/拒绝伪造 `user_uuid`。公开的 `/static/company/license.lic` 为单文件，反映最近一次保存/导入的 OEM 配置。
- 管理员通过 `/store-admin/v1/*` 跨用户管理时显式指定目标用户并写审计。

## 7. 商店前端页面

- 用户后台（`/user/*`）：
  - `/user/authentication/login`、`/user/authentication/register`（旧 `/login` `/register` 服务端 302 至此）；
  - `/user/dashboard/index`：授权码管理；
  - `/user/oem`：个人 OEM 品牌配置、`.lic` 上传与 `/static/company/license.lic` 下载地址；
  - `/user/profile`：账号资料、修改密码（`mustChangePassword` 时强制停留）；
  - 管理员可见跳转 `/admin/overview` 入口。
- 管理员后台（`/admin/*`）：
  - `/admin/overview`、`/admin/accounts`、`/admin/auth-codes`、`/admin/oem`、`/admin/audits`、`/admin/settings`；
  - 普通用户进入 `/admin` 仅看到管理员登录/无权限提示。
- 首次初始化：`/setup`。

## 8. 部署与机器码稳定

- `docker-compose.yml` / `docker-compose.app.yml` 为 `fcxweb` 固定 `hostname: fcxweb`，并只读挂载宿主 machine-id 与 DMI 信息：
  - `${FCXWEB_MACHINE_ID_PATH:-/etc/machine-id}:/host/etc/machine-id:ro`
  - `${FCXWEB_DMI_PATH:-/sys/class/dmi/id}:/host/sys/class/dmi/id:ro`
- 容器重建后数据卷 `/app/data` 保留，`data/auth/machine-id` 作为最后回退保证机器码不变。
- 部署必须显式配置 `JWT_KEY`（至少 16 位随机值，建议 32 字节以上）、`STORE_SETUP_TOKEN`（初始化后妥善保存），以及生产环境 HTTPS/Cookie 安全选项（`STORE_COOKIE_SECURE=true`）。
- 同机部署时通过 `FCXWEB_LICENSE_SERVER_URL=http://fcxweb-store:5566` 会自动拉取 `/static/company/license.lic`（也可用 `FCXWEB_LICENSE_URL` 指定完整地址）；离线失败仅告警并继续使用本地缓存。
- 设备证书绑定：`device_bind_enabled=true` 的用户需提供有效客户端证书，服务端按 `RequireAndVerifyClientCert` 校验并比对 `device_cert_fingerprint`/序列号/有效期。

# FcxWeb 授权协议与 FcxWeb-Store 接口契约

本文档记录原 `FcxWebServer` / `FcxWebServer` 授权机制的还原结果、共享协议包 `packages/license`、主项目 FcxWeb 授权链路、FcxWeb-Store 接口契约以及部署注意事项。

## 1. 协议总览

| 文件 / 数据 | 格式 | 核心密钥 | 用途 |
| --- | --- | --- | --- |
| `active.dat` / 商店 `AuthCode` | `Hex(SM4-CBC(PKCS7(JSON)))`，256 字符 hex（128 字节密文） | Key `eJ#fw@8ezaayeC#b`，IV `rewf*kNT2jh^5Gx8` | 机器绑定授权 + 有效期 |
| `license.lic` | `Base64(AES-128-ECB(PKCS7(JSON)))` | Key `abcdsxyzhkj12345` | OEM 品牌与授权信息 |
| 旧版授权串（仅兼容回退） | SM4-CBC（`AuthSM4Key/AuthSM4IV`） | `cT5VN*9=G5V=C8z5` / `pGLqPB*TGhC7R3j7` | 兼容历史授权数据 |

实现位置：`packages/license`（Go module `fcxweb/license`），由 `FcxWeb/backend` 与 `FcxWeb-Store/backend` 通过 `replace ../../packages/license` 共同引用，避免两端密钥/结构漂移。

### 1.1 `active.dat` / `AuthCode` JSON 字段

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

`EncryptActiveCode` 要求机器码非空；`CreateDate` 为空时自动填当前时间。解密支持 256 字符 hex 文本，也兼容直接保存二进制密文的旧文件。

### 1.2 `license.lic` OEM JSON 字段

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

`Validate` 至少要求 `AuthCode`、`AuthSecretContent`、`AuthSecretKey`、`SystemName` 之一非空；解密同时兼容 UTF-8 BOM、带换行/空格的 Base64、裸 Base64 以及明文 JSON。

### 1.3 授权状态语义（`shared.Evaluate`）

- 无授权文件 / 解析失败：`Licensed=false`，`Message` 为“未导入授权”或解密错误原因。
- 机器码不一致：`Licensed=false`，`Message="机器码不匹配"`。
- `IsBatch == 1` 或 `IsAuthLimit != 1` 或 `AuthorizationDays <= 0`：不限期授权，`Licensed=true`、`IsLicense=true`、`IsAuthLimit=false`、`IsAuthTimeLimit=false`，`Message="授权有效（不限期）"`。（不限期授权仍校验非空 `CreateDate` 的格式。）
- `IsAuthLimit == 1 && AuthorizationDays > 0 && IsBatch != 1`：按 `CreateDate + AuthorizationDays*24h` 计算到期时间，输出 `AuthRemainingTimeDays/Hours/Minutes`；到期后 `Licensed=false`、`IsLicense=false`、`IsAuthTimeLimit=true`、`Message="授权已过期"`。
- 主项目 `license.State()` 在授权文件 mtime/size 变化时自动刷新，并在剩余时间计算时按当前时间重算；`Refresh()` 强制重载。

## 2. 机器码规则

主项目与共享包 `packages/license/machine.go` 的机器码派生流程：

1. 读取稳定机器标识 `MachineID()`，优先级：
   1. 环境变量 `FCXWEB_MACHINE_ID`；
   2. 只读挂载的 `/host/etc/machine-id`；
   3. `/etc/machine-id`、`/var/lib/dbus/machine-id`；
   4. 数据目录持久化的 `data/auth/machine-id`（随 `FCXWEB_DATA_DIR` 变化）；
   5. macOS `IOPlatformUUID` 或主机名派生，并持久化到 `data/auth/machine-id`，保证容器/数据卷重建后机器码不变。
2. `ProtectedID = hex(HMAC-SHA256(key=machineID, message="FcxWeb"))`；
3. `machineCode = MD5Upper(ProtectedID)[8:24]`，即 16 位大写十六进制字符串。

已用真实样本验证：

- `FcxWeb/backend/data/auth/active.dat` → 机器码 `B2C451737492755E`
- 原 `FcxServer/data/auth/active.dat` 样本 → 机器码 `910A58D4D5B86BDD`

## 3. 授权链路流程图

### 3.1 授权码激活（Store → FcxWeb）

```mermaid
flowchart LR
  A["FcxWeb 激活页<br/>/license"] -->|"GET/POST /GetPhysicalIDCheck"| B["返回真实机器码<br/>ProtectedID"]
  B --> C["管理员在 FcxWeb-Store 登录<br/>新增授权码"]
  C -->|"POST /AddSystemAuthCode<br/>EncryptActiveCode(SM4-CBC)"| D["Store 入库并返回 AuthCode"]
  D --> E["FcxWeb 提交授权码<br/>POST /WitePhysicalID"]
  E --> F["DecryptActiveCode<br/>校验机器码 + 有效期"]
  F -->|合法| G["写入 data/auth/active.dat<br/>Refresh() 刷新状态"]
  G --> H["/GetAuthLicenseInfo 返回<br/>IsLicense/剩余时间"]
  H --> I["授权门禁放行全部业务 API"]
  F -->|非法/机器码不匹配/过期| J["返回 code=-1<br/>不覆盖有效授权"]
```

### 3.2 OEM 授权（Store → FcxWeb）

```mermaid
flowchart LR
  A["Store 个人中心/管理页<br/>编辑 OEM 品牌字段或上传 .lic"] --> B["GET /static/company/license.lic<br/>Base64(AES-128-ECB(JSON))"]
  B --> C["FcxWeb 启动/在线同步<br/>FCXWEB_LICENSE_SERVER_URL"]
  B --> D["管理员手工上传<br/>POST /AuthUpload multipart"]
  C --> E["DecryptOEMLicenseBytes + Validate"]
  D --> E
  E -->|合法| F["保存 data/auth/license.lic<br/>并同步 static/company/license.lic（若存在）"]
  F --> G["/GetAuthLicenseInfo 与系统参数<br/>返回 IsOEM/品牌字段"]
  E -->|格式错误| H["返回 Code=-2<br/>不写文件"]
```

## 4. FcxWeb 后端授权接口

未授权或授权过期时，授权门禁中间件（`FcxWeb/backend/internal/routers/license_gate.go`）只放行登录、授权接口、`/healthz`、`/static/*`、`/assets/*` 与非 API 的 GET 页面（SPA 入口），其余业务 API 返回 `4030 系统未授权或授权已过期`。授权成功后无需重启立即生效。

| 接口 | 方法 | 说明 | 关键返回 |
| --- | --- | --- | --- |
| `/GetPhysicalIDCheck` | GET/POST | 查询机器码与授权状态 | `{code, id, ProtectedID, IsLicense, IsOEM, IsBatch, IsAuthLimit, IsAuthTimeLimit, AuthorizationDays, AuthRemainingTime*, Message}`；有效时 `code=0`，未授权 `code=-1` |
| `/WitePhysicalID` | POST | 提交 `{authCode}`（兼容 `AuthCode/license/code` 等字段） | 成功 `{code:0,...}`；授权码无效/机器码不匹配/过期 `code=-1`；写入失败 `code=-5` |
| `/GetAuthLicenseInfo` | GET/POST | 查询 OEM 与剩余时间 | `{Code:0, list:{AuthRemainingTimeDays/Hours/Minutes, IsAuthLimit, IsAuthTimeLimit, IsLicense, IsOEM, IsBatch, ProtectedID, AuthorizationDays, AuthorizationCreateDate, Message, ...OEM 品牌字段}}` |
| `/AuthUpload` | POST multipart / base64 JSON | 上传 `.lic` 文件（字段 `file/upload/license/lic`） | 成功 `{Code:0, Oem:true, SystemName, ...}`；解密/格式错误 `Code=-2`；写入失败 `Code=-3` |
| `/checkLicense` | GET/POST | 检查是否已授权 | `{"islicense": bool}` |
| `/saveLicense` | POST | 以 `{authCode, license}` 保存授权码 | 成功 `{code:0, islicense:true, data:{...}}` |
| `/healthz` | GET | 主项目健康检查（带授权状态摘要） | `{"status":"ok", ...}` |
| `/debug/healthz`（端口 6060） | GET | 容器健康检查与运行态/授权摘要 | JSON 状态 |

数据文件：

- 激活授权：`${FCXWEB_DATA_DIR:-data}/auth/active.dat`（hex 授权码）
- OEM 授权：`${FCXWEB_DATA_DIR:-data}/auth/license.lic`，并兼容读取 `static/company/license.lic`
- 机器标识持久化：`${FCXWEB_DATA_DIR:-data}/auth/machine-id`

## 5. FcxWeb-Store 接口契约（端口 5566）

默认配置：`STORE_HOST=0.0.0.0`、`STORE_PORT=5566`、`STORE_DATA_DIR=./data`（容器 `/data`）、`STORE_FRONTEND_DIR`（容器 `/app/dist`）。首次空库启动会创建管理员 `sfairy / fcx6041246`（可用 `STORE_ADMIN_USERNAME`、`STORE_ADMIN_PASSWORD`、`STORE_ADMIN_EMAIL` 覆盖），默认欢迎码 `fcxweb`（`STORE_WELCOME_CODE`），并为空库初始化一份默认 OEM `license.lic` 配置。

鉴权支持 `Authorization: Bearer <token>`、`token` 请求头与 Cookie；令牌为 HS256 JWT（`STORE_JWT_SECRET`，默认有效期 `STORE_TOKEN_TTL_HOURS=168`）。

| 接口 | 方法 | 请求 | 响应 / 说明 |
| --- | --- | --- | --- |
| `/login` | POST | `{name,password}` 或 `{username,password}` | 成功 `{code:1000,data:{token,user:{Name,Uuid,Email,CodeCount,LicenseCount}}}`；失败 `code:1001` |
| `/register` | POST | `{username,password,email,WelcomeCode}` | 成功 `{code:0,data:{user}}`；欢迎码错误 `1002`；用户名/邮箱已存在 `1003` |
| `/GetUserInfo` | GET/POST | 令牌 | 当前用户信息 |
| `/GetSystemAuthCode` | GET/POST | 令牌 | `{code:0, List:[{ID,UserUuid,Code,Project,AuthCode,IsAuthLimit,AuthorizationDays,CreatedAt,UpdatedAt}], list:[...]}` |
| `/AddSystemAuthCode` | POST | `{Code,Project,IsAuthLimit,AuthorizationDays}`（兼容 `MachineCode/ProtectedID` 等别名） | 用共享包生成 `AuthCode`（`ISMProtectedID=Code`、`IsBatch=0`、`CreateDate=当前时间`），入库并递增 `CodeCount`，返回 `{code:0, ID, AuthCode, data, list}` |
| `/EditSystemAuthCode` | POST | `{Id, Data:{Code,Project,IsAuthLimit,AuthorizationDays,AuthCode}}` | 更新字段并按需重新生成加密授权码，返回 `{code:0,...}`；不存在 `404` |
| `/DeleteSystemAuthCode` | POST | `{Id}` / 查询参数 | 删除记录并递减 `CodeCount`，返回 `{code:0}` |
| `/GetCompanyLicense` | GET/POST | 令牌 | `{code:0, list:OEMLicense, data:OEMLicense, LicenseFileUrl:"/static/company/license.lic"}` |
| `/SaveCompanyLicense` | POST | `{Data:{...OEM 字段}}` 或平铺字段 | 校验后入库，返回 `{code:0, list, data}` |
| `/UploadCompanyLicense` | POST | multipart 文件或 Base64 JSON | 解密校验后替换 OEM 配置，返回 `{code:0, Code:0, Oem:true, list, data}`；非法返回 `code:-2` |
| `/static/company/license.lic` | GET | 公开 | 按原 AES 格式生成的 OEM 授权文件，`Cache-Control: no-store` |
| `/healthz` | GET | 公开 | `{"status":"ok"}` |
| `/` 及其他 GET | GET | 公开 | 托管商店前端构建产物并支持 SPA 路由回退 |

## 6. 商店前端页面

- `/login`：登录页；成功后保存 token 并跳转 `/AuthCode`。
- `/register`：用户名、密码、邮箱、欢迎码注册。
- `/AuthCode`：授权码列表与新增/编辑弹窗，支持复制 `AuthCode`、下载 `.dat` 文件，显示剩余额度与空状态。
- `/Profile`：用户信息、OEM 品牌字段编辑、`license.lic` 上传与下载。

## 7. 部署与机器码稳定

- `docker-compose.yml` / `docker-compose.app.yml` 为 `fcxweb` 固定 `hostname: fcxweb`，并只读挂载宿主 machine-id 与 DMI 信息：
  - `${FCXWEB_MACHINE_ID_PATH:-/etc/machine-id}:/host/etc/machine-id:ro`
  - `${FCXWEB_DMI_PATH:-/sys/class/dmi/id}:/host/sys/class/dmi/id:ro`
- 容器重建后数据卷 `/app/data` 保留，`data/auth/machine-id` 作为最后回退保证机器码不变。
- macOS / Docker Desktop 没有 `/etc/machine-id` 时可通过 `FCXWEB_MACHINE_ID=<固定标识>` 固定机器码；重新生成授权码时需使用该设备实际 `/GetPhysicalIDCheck` 返回的机器码。
- 同机部署时主项目通过 `FCXWEB_LICENSE_SERVER_URL=http://fcxweb-store:5566` 自动拉取 OEM `license.lic`；离线失败仅告警并继续使用本地缓存。

// AI tool metadata records.
type Value = ReturnType<typeof JSON.parse>;
export const aiToolsRecord: Value = {
    "ai/tools": {
      tools: [{
        category: "AI Tool",
        componentKind: "",
        desc: "Read files, search content, and list directories.",
        disabled: false,
        fields: [{
          component: null,
          defaultValue: ".",
          desc: "文件操作的默认工作目录",
          fields: null,
          label: "工作目录",
          name: "workDir",
          required: false,
          rules: null,
          type: "string",
          validate: ""
        }, {
          component: null,
          defaultValue: 1000,
          desc: "单次读取最大行数",
          fields: null,
          label: "最大读取行数",
          name: "maxReadLines",
          required: false,
          rules: null,
          type: "int",
          validate: ""
        }, {
          component: null,
          defaultValue: 30,
          desc: "搜索内容时返回的最大匹配文件数",
          fields: null,
          label: "最大搜索结果数",
          name: "maxSearchResults",
          required: false,
          rules: null,
          type: "int",
          validate: ""
        }],
        icon: "",
        label: "read",
        paramsOneOf: {},
        relationTypes: null,
        type: "read",
        version: ""
      }, {
        category: "AI Tool",
        componentKind: "",
        desc: "Write content to files. Supports create, overwrite, and append modes.",
        disabled: false,
        fields: [{
          component: null,
          defaultValue: "",
          desc: "文件操作的默认工作目录",
          fields: null,
          label: "工作目录",
          name: "workDir",
          required: false,
          rules: null,
          type: "string",
          validate: ""
        }, {
          component: null,
          defaultValue: 0,
          desc: "单次写入最大字节数，0表示不限制",
          fields: null,
          label: "最大文件大小",
          name: "maxFileSize",
          required: false,
          rules: null,
          type: "int64",
          validate: ""
        }],
        icon: "",
        label: "write",
        paramsOneOf: {},
        relationTypes: null,
        type: "write",
        version: ""
      }, {
        category: "AI Tool",
        componentKind: "",
        desc: "调用 MCP 服务器提供的工具。连接到: ",
        disabled: false,
        fields: [{
          component: null,
          defaultValue: "",
          desc: "MCP 服务器地址，可以是命令行或 HTTP URL",
          fields: null,
          label: "MCP服务器",
          name: "server",
          required: false,
          rules: null,
          type: "string",
          validate: ""
        }, {
          component: null,
          defaultValue: 0,
          desc: "MCP 连接超时时间（秒）",
          fields: null,
          label: "超时时间",
          name: "timeout",
          required: false,
          rules: null,
          type: "int",
          validate: ""
        }, {
          component: null,
          defaultValue: "",
          desc: "MCP 客户端名称",
          fields: null,
          label: "客户端名称",
          name: "client_name",
          required: false,
          rules: null,
          type: "string",
          validate: ""
        }, {
          component: null,
          defaultValue: "",
          desc: "MCP 客户端版本",
          fields: null,
          label: "客户端版本",
          name: "client_version",
          required: false,
          rules: null,
          type: "string",
          validate: ""
        }],
        icon: "",
        label: "mcp_tool",
        paramsOneOf: {},
        relationTypes: null,
        type: "mcp_tool",
        version: ""
      }, {
        category: "AI Tool",
        componentKind: "",
        desc: "Shell 命令执行工具。执行 shell 命令并返回结果。当前平台: linux, Shell类型: sh。使用 Unix/Shell 风格命令: ls, cat, grep, find, cp, mv, rm, mkdir。 超时时间: 60秒。输出超过 65536 字节会被截断。",
        disabled: false,
        fields: [{
          component: null,
          defaultValue: "",
          desc: "命令执行的默认工作目录",
          fields: null,
          label: "工作目录",
          name: "workDir",
          required: false,
          rules: null,
          type: "string",
          validate: ""
        }, {
          component: null,
          defaultValue: 60,
          desc: "命令执行超时时间（秒）",
          fields: null,
          label: "超时时间",
          name: "timeout",
          required: false,
          rules: null,
          type: "int",
          validate: ""
        }, {
          component: null,
          defaultValue: 65536,
          desc: "输出最大字节数，超过则截断（默认64KB）",
          fields: null,
          label: "最大输出",
          name: "maxOutputSize",
          required: false,
          rules: null,
          type: "int",
          validate: ""
        }, {
          component: {
            options: [{
              label: "allow - 白名单模式",
              value: "allow"
            }, {
              label: "deny - 黑名单模式",
              value: "deny"
            }],
            type: "select"
          },
          defaultValue: "allow",
          desc: "安全模式：allow(只允许列表中的命令) 或 deny(允许所有，拒绝列表中的命令)",
          fields: null,
          label: "安全模式",
          name: "mode",
          required: false,
          rules: null,
          type: "SecurityMode",
          validate: ""
        }, {
          component: null,
          defaultValue: ["git", "npm", "npx", "node", "yarn", "pnpm", "bun", "deno", "go", "python", "python3", "pip", "pip3", "docker", "kubectl", "helm", "cargo", "rustc", "make", "cmake", "gradle", "mvn", "aws", "gcloud", "az", "terraform", "openteam", "jq", "yq", "netstat", "ping", "ps", "df", "du", "uname", "whoami", "hostname", "ls", "pwd", "echo", "cat", "head", "tail", "grep", "find", "wc", "mkdir", "touch", "cp", "mv", "sed", "awk", "rm", "cd"],
          desc: "允许执行的命令列表（allow 模式生效）",
          fields: null,
          label: "允许列表",
          name: "allow",
          required: false,
          rules: null,
          type: "array",
          validate: ""
        }, {
          component: null,
          defaultValue: ["su", "chmod", "chown", "dd", "mkfs", "fdisk", "shutdown", "reboot"],
          desc: "拒绝执行的命令列表",
          fields: null,
          label: "拒绝列表",
          name: "deny",
          required: false,
          rules: null,
          type: "array",
          validate: ""
        }, {
          component: null,
          defaultValue: ["-rf /", "-rf /*", "--no-preserve-root", "/dev/sd", "-rf /etc", "-rf /usr", "-rf /var", "-rf /home", "-rf /root", "-rf /bin", "-rf /sbin", "-rf /lib", "-rf /boot"],
          desc: "拒绝的参数模式",
          fields: null,
          label: "拒绝参数",
          name: "denyArgs",
          required: false,
          rules: null,
          type: "array",
          validate: ""
        }, {
          component: null,
          defaultValue: "",
          desc: "指定使用的 Shell 路径（例如 bash.exe 的绝对路径）。如果为空，则自动检测。",
          fields: null,
          label: "Shell路径",
          name: "shellPath",
          required: false,
          rules: null,
          type: "string",
          validate: ""
        }],
        icon: "",
        label: "bash",
        paramsOneOf: {},
        relationTypes: null,
        type: "bash",
        version: ""
      }, {
        category: "AI Tool",
        componentKind: "",
        desc: "Edit files with line-level editing, search-replace, insert, and delete operations. Supports backup and restore.",
        disabled: false,
        fields: [{
          component: null,
          defaultValue: "",
          desc: "文件操作的默认工作目录",
          fields: null,
          label: "工作目录",
          name: "workDir",
          required: false,
          rules: null,
          type: "string",
          validate: ""
        }, {
          component: null,
          defaultValue: 0,
          desc: "保留的最大历史版本数",
          fields: null,
          label: "最大历史数",
          name: "maxHistory",
          required: false,
          rules: null,
          type: "int",
          validate: ""
        }],
        icon: "",
        label: "edit",
        paramsOneOf: {},
        relationTypes: null,
        type: "edit",
        version: ""
      }, {
        category: "AI Tool",
        componentKind: "",
        defaultGlobalDir: "./data/skills",
        defaultScope: "global",
        desc: "技能调用工具 - 调用预定义的技能文件，支持从目录加载和执行技能",
        disabled: false,
        fields: [{
          name: "globalDirs",
          type: "array",
          defaultValue: null,
          label: "全局技能目录",
          desc: "全局技能目录列表，所有用户共享的技能，多个目录用逗号分隔",
          validate: "",
          rules: null,
          fields: null,
          component: null,
          required: false
        }, {
          name: "localDirs",
          type: "array",
          defaultValue: null,
          label: "本地技能目录",
          desc: "本地技能目录列表，当前智能体专属的技能，优先级高于全局技能",
          validate: "",
          rules: null,
          fields: null,
          component: null,
          required: false
        }, {
          name: "useChinese",
          type: "bool",
          defaultValue: false,
          label: "使用中文",
          desc: "是否使用中文提示",
          validate: "",
          rules: null,
          fields: null,
          component: null,
          required: false
        }],
        icon: "",
        label: "skill",
        manageTarget: "global-skills",
        manageable: true,
        relationTypes: null,
        type: "skill",
        version: ""
      }, {
        category: "AI Tool",
        componentKind: "",
        desc: "浏览器自动化工具 - 使用 Chrome/Chromium 进行网页导航、元素交互、内容提取和标签页管理。注意：此工具会启动真实浏览器，仅用于网页操作。图片识别/分析请直接使用大模型的多模态能力，不要调用此工具。支持操作: go_to_url, click_element, input_text, scroll_down/up, wait, extract_content, open_tab, switch_tab, close_tab",
        disabled: false,
        fields: [{
          component: null,
          defaultValue: false,
          desc: "是否使用无头浏览器模式（不显示界面）",
          fields: null,
          label: "无头模式",
          name: "headless",
          required: false,
          rules: null,
          type: "bool",
          validate: ""
        }, {
          component: null,
          defaultValue: false,
          desc: "是否禁用浏览器安全策略",
          fields: null,
          label: "禁用安全",
          name: "disableSecurity",
          required: false,
          rules: null,
          type: "bool",
          validate: ""
        }, {
          component: null,
          defaultValue: null,
          desc: "额外的 Chromium 布尔命令行参数，如 disable-gpu, no-sandbox",
          fields: null,
          label: "额外参数",
          name: "extraChromiumArgs",
          required: false,
          rules: null,
          type: "array",
          validate: ""
        }, {
          component: null,
          defaultValue: null,
          desc: "Chromium 命令行参数（支持带值），如 lang, disable-blink-features 等",
          fields: null,
          label: "Chromium参数",
          name: "chromiumFlags",
          required: false,
          rules: null,
          type: "map",
          validate: ""
        }, {
          component: null,
          defaultValue: "",
          desc: "Chrome/Chromium 可执行文件路径（为空则自动查找）",
          fields: null,
          label: "Chrome路径",
          name: "chromeInstancePath",
          required: false,
          rules: null,
          type: "string",
          validate: ""
        }, {
          component: null,
          defaultValue: "",
          desc: "HTTP 代理地址，如 http://127.0.0.1:7890",
          fields: null,
          label: "代理地址",
          name: "proxyServer",
          required: false,
          rules: null,
          type: "string",
          validate: ""
        }, {
          component: null,
          defaultValue: "",
          desc: "Chrome 用户数据目录，用于保留登录状态和浏览数据（支持相对路径）",
          fields: null,
          label: "用户数据目录",
          name: "userDataDir",
          required: false,
          rules: null,
          type: "string",
          validate: ""
        }, {
          component: null,
          defaultValue: "",
          desc: "默认搜索引擎 (google, baidu, bing, duckduckgo) 或自定义 URL 模板",
          fields: null,
          label: "搜索引擎",
          name: "searchEngine",
          required: false,
          rules: null,
          type: "string",
          validate: ""
        }, {
          component: null,
          defaultValue: 0,
          desc: "操作超时时间（秒），用于页面加载、元素等待等操作，默认 30 秒",
          fields: null,
          label: "超时时间",
          name: "timeout",
          required: false,
          rules: null,
          type: "int",
          validate: ""
        }],
        icon: "",
        label: "browser_use",
        relationTypes: null,
        type: "browser_use",
        version: ""
      }]
    },
    endpoints: {
      inProcessors: ["headersToMetadata", "setJsonDataType", "setTextDataType", "setBinaryDataType", "toHex"],
      outProcessors: ["responseToBody", "metadataToHeaders", "openaiStreamingResponse"]
    },
    functions: {
      functionName: []
    },
    globals: ["data_dir", "llm_api_key", "llm_model", "llm_url", "skill_path", "sqlDriver", "sqlDsn"],
    nodePool: {},
    "x/serialControl": {
      port: []
    },
    "x/serialIn": {
      port: []
    },
    "x/serialOut": {
      port: []
    },
    "x/serialRequest": {
      port: []
    }
  };

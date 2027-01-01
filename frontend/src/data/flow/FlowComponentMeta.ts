// 流程组件元数据与选项表（从 flowApi.js 拆分，保持全部数据定义不变）。
import type { DynamicValue } from "@/types/dynamic";
import { mergeRecords } from "@/utils/common/collection";
import { itemList } from "./FlowComponentCatalog";
var aiToolsRecord: DynamicValue = {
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
  },
  itemListSecondary: DynamicValue = [],
  itemListTertiary: DynamicValue = [{
    id: "gitee_ai",
    label: "Gitee AI",
    url: "https://ai.gitee.com/v1",
    defaultModel: "DeepSeek-V4-Flash",
    models: [{
      label: "DeepSeek-V4-Flash",
      value: "DeepSeek-V4-Flash"
    }, {
      label: "DeepSeek-V4-Pro",
      value: "DeepSeek-V4-Pro"
    }, {
      label: "DeepSeek-V3.2",
      value: "DeepSeek-V3.2"
    }, {
      label: "DeepSeek-R1",
      value: "DeepSeek-R1"
    }, {
      label: "GLM-5.1",
      value: "GLM-5.1"
    }, {
      label: "GLM-5",
      value: "GLM-5"
    }, {
      label: "GLM-4.7",
      value: "GLM-4.7"
    }, {
      label: "GLM-4.7-Flash（免费）",
      value: "GLM-4.7-Flash"
    }, {
      label: "Qwen3-Coder",
      value: "Qwen3-Coder"
    }, {
      label: "Qwen3-235B-A22B",
      value: "Qwen3-235B-A22B"
    }, {
      label: "Qwen2.5-72B-Instruct",
      value: "Qwen2.5-72B-Instruct"
    }, {
      label: "MiniMax-M2.7",
      value: "MiniMax-M2.7"
    }, {
      label: "Kimi-K2-Instruct",
      value: "Kimi-K2-Instruct"
    }]
  }, {
    id: "deepseek",
    label: "DeepSeek",
    url: "https://api.deepseek.com",
    defaultModel: "deepseek-chat",
    models: [{
      label: "DeepSeek-V4-Flash",
      value: "deepseek-v4-flash"
    }, {
      label: "DeepSeek-V4-Pro",
      value: "deepseek-v4-pro"
    }, {
      label: "DeepSeek-V3.2（兼容旧名）",
      value: "deepseek-chat"
    }, {
      label: "DeepSeek-R1（兼容旧名）",
      value: "deepseek-reasoner"
    }]
  }, {
    id: "qwen",
    label: "通义千问",
    url: "https://dashscope.aliyuncs.com/compatible-mode/v1",
    defaultModel: "qwen-plus",
    models: [{
      label: "qwen-plus",
      value: "qwen-plus"
    }, {
      label: "qwen-turbo",
      value: "qwen-turbo"
    }, {
      label: "qwen-max",
      value: "qwen-max"
    }, {
      label: "qwen-max-longcontext",
      value: "qwen-max-longcontext"
    }, {
      label: "qwen-long",
      value: "qwen-long"
    }, {
      label: "qwen-coder-plus",
      value: "qwen-coder-plus"
    }]
  }, {
    id: "zhipu",
    label: "智谱 AI",
    url: "https://open.bigmodel.cn/api/paas/v4",
    defaultModel: "glm-5",
    models: [{
      label: "glm-5.1",
      value: "glm-5.1"
    }, {
      label: "glm-5",
      value: "glm-5"
    }, {
      label: "glm-5-turbo",
      value: "glm-5-turbo"
    }, {
      label: "glm-4.7",
      value: "glm-4.7"
    }, {
      label: "glm-4.6v",
      value: "glm-4.6v"
    }, {
      label: "glm-4.5-air",
      value: "glm-4.5-air"
    }]
  }, {
    id: "zhipu_coding",
    label: "智谱 Coding",
    url: "https://open.bigmodel.cn/api/coding/paas/v4",
    defaultModel: "glm-5",
    models: [{
      label: "glm-5.1",
      value: "glm-5.1"
    }, {
      label: "glm-5",
      value: "glm-5"
    }, {
      label: "glm-5-turbo",
      value: "glm-5-turbo"
    }, {
      label: "glm-4.6v",
      value: "glm-4.6v"
    }, {
      label: "glm-4.5-air",
      value: "glm-4.5-air"
    }]
  }, {
    id: "aliyun_bailian",
    label: "阿里云百炼",
    url: "https://dashscope.aliyuncs.com/compatible-mode/v1",
    defaultModel: "qwen3.5-plus",
    models: [{
      label: "qwen3.5-plus",
      value: "qwen3.5-plus"
    }, {
      label: "qwen-turbo",
      value: "qwen-turbo"
    }, {
      label: "qwen-plus",
      value: "qwen-plus"
    }, {
      label: "qwen-max",
      value: "qwen-max"
    }, {
      label: "qwen-long",
      value: "qwen-long"
    }, {
      label: "qwen-coder-plus",
      value: "qwen-coder-plus"
    }, {
      label: "qwen-coder-turbo",
      value: "qwen-coder-turbo"
    }]
  }, {
    id: "aliyun_bailian_coding",
    label: "阿里云百炼 Coding",
    url: "https://coding.dashscope.aliyuncs.com/v1",
    defaultModel: "qwen3.5-plus",
    models: [{
      label: "qwen3.5-plus",
      value: "qwen3.5-plus"
    }, {
      label: "qwen3-max-2026-01-23",
      value: "qwen3-max-2026-01-23"
    }, {
      label: "qwen3-coder-next",
      value: "qwen3-coder-next"
    }, {
      label: "qwen3-coder-plus",
      value: "qwen3-coder-plus"
    }, {
      label: "glm-5",
      value: "glm-5"
    }, {
      label: "kimi-k2.5",
      value: "kimi-k2.5"
    }, {
      label: "MiniMax-M2.5",
      value: "MiniMax-M2.5"
    }]
  }, {
    id: "moonshot",
    label: "Moonshot",
    url: "https://api.moonshot.cn/v1",
    defaultModel: "moonshot-v1-8k",
    models: [{
      label: "moonshot-v1-8k",
      value: "moonshot-v1-8k"
    }, {
      label: "moonshot-v1-32k",
      value: "moonshot-v1-32k"
    }, {
      label: "moonshot-v1-128k",
      value: "moonshot-v1-128k"
    }, {
      label: "moonshot-v1-auto",
      value: "moonshot-v1-auto"
    }]
  }, {
    id: "doubao",
    label: "豆包",
    url: "https://ark.cn-beijing.volces.com/api/v3",
    defaultModel: "doubao-pro-32k",
    models: [{
      label: "doubao-pro-4k",
      value: "doubao-pro-4k"
    }, {
      label: "doubao-pro-32k",
      value: "doubao-pro-32k"
    }, {
      label: "doubao-pro-128k",
      value: "doubao-pro-128k"
    }]
  }, {
    id: "volcengine",
    label: "火山方舟",
    url: "https://ark.cn-beijing.volces.com/api/v3",
    defaultModel: "doubao-pro-32k",
    models: [{
      label: "doubao-pro-4k",
      value: "doubao-pro-4k"
    }, {
      label: "doubao-pro-32k",
      value: "doubao-pro-32k"
    }, {
      label: "doubao-pro-128k",
      value: "doubao-pro-128k"
    }, {
      label: "doubao-lite-4k",
      value: "doubao-lite-4k"
    }, {
      label: "doubao-lite-32k",
      value: "doubao-lite-32k"
    }, {
      label: "doubao-lite-128k",
      value: "doubao-lite-128k"
    }]
  }, {
    id: "minimax",
    label: "MiniMax",
    url: "https://api.minimax.chat/v1",
    defaultModel: "MiniMax-M2.5",
    models: [{
      label: "MiniMax-M2.7",
      value: "MiniMax-M2.7"
    }, {
      label: "MiniMax-M2.5",
      value: "MiniMax-M2.5"
    }, {
      label: "MiniMax-M2.1",
      value: "MiniMax-M2.1"
    }, {
      label: "abab6.5-chat",
      value: "abab6.5-chat"
    }]
  }, {
    id: "baidu",
    label: "百度文心",
    url: "https://aip.baidubce.com/rpc/2.0/ai_custom/v1/wenxinworkshop/chat",
    defaultModel: "ernie-4.0-8k",
    models: [{
      label: "ernie-4.0-8k",
      value: "ernie-4.0-8k"
    }, {
      label: "ernie-4.0",
      value: "ernie-4.0"
    }, {
      label: "ernie-3.5-8k",
      value: "ernie-3.5-8k"
    }, {
      label: "ernie-3.5",
      value: "ernie-3.5"
    }]
  }, {
    id: "siliconflow",
    label: "硅基流动",
    url: "https://api.siliconflow.cn/v1",
    defaultModel: "DeepSeek-R1-Distill-Qwen-32B",
    models: [{
      label: "DeepSeek-R1-Distill-Qwen-32B",
      value: "DeepSeek-R1-Distill-Qwen-32B"
    }, {
      label: "Qwen2-7B-Instruct",
      value: "Qwen2-7B-Instruct"
    }, {
      label: "Qwen2-VL-72B",
      value: "Qwen2-VL-72B"
    }]
  }, {
    id: "xiaomimimo_tokenplan",
    label: "小米 MiMo Token Plan",
    url: "https://token-plan-cn.xiaomimimo.com/v1",
    defaultModel: "mimo-v2.5-pro",
    models: [{
      label: "mimo-v2.5-pro",
      value: "mimo-v2.5-pro"
    }, {
      label: "mimo-v2.5",
      value: "mimo-v2.5"
    }, {
      label: "mimo-v2-pro",
      value: "mimo-v2-pro"
    }, {
      label: "mimo-v2-omni",
      value: "mimo-v2-omni"
    }, {
      label: "mimo-v2-flash",
      value: "mimo-v2-flash"
    }]
  }, {
    id: "openai",
    label: "OpenAI",
    url: "https://api.openai.com/v1",
    defaultModel: "gpt-4o",
    models: [{
      label: "gpt-4o",
      value: "gpt-4o"
    }, {
      label: "gpt-4o-mini",
      value: "gpt-4o-mini"
    }, {
      label: "o3-mini",
      value: "o3-mini"
    }, {
      label: "o4-mini",
      value: "o4-mini"
    }, {
      label: "gpt-4-turbo",
      value: "gpt-4-turbo"
    }, {
      label: "gpt-4",
      value: "gpt-4"
    }, {
      label: "gpt-3.5-turbo",
      value: "gpt-3.5-turbo"
    }]
  }, {
    id: "ollama",
    label: "Ollama (本地)",
    url: "http://localhost:11434/v1",
    defaultModel: "llama3",
    models: [{
      label: "llama3",
      value: "llama3"
    }, {
      label: "llama3.1",
      value: "llama3.1"
    }, {
      label: "qwen2",
      value: "qwen2"
    }, {
      label: "mistral",
      value: "mistral"
    }, {
      label: "codellama",
      value: "codellama"
    }]
  }],
  itemListQuaternary: DynamicValue = [{
    id: "gitee_ai",
    label: "Gitee AI",
    url: "https://ai.gitee.com/v1",
    defaultModel: "BAAI/bge-m3",
    models: [{
      label: "bge-m3（免费）",
      value: "BAAI/bge-m3"
    }, {
      label: "bge-large-zh-v1.5（免费）",
      value: "BAAI/bge-large-zh-v1.5"
    }, {
      label: "bge-small-zh-v1.5（免费）",
      value: "BAAI/bge-small-zh-v1.5"
    }, {
      label: "Qwen3-Embedding-0.6B（免费）",
      value: "Qwen/Qwen3-Embedding-0.6B"
    }, {
      label: "Qwen3-Embedding-4B（免费）",
      value: "Qwen/Qwen3-Embedding-4B"
    }, {
      label: "Qwen3-Embedding-8B（免费）",
      value: "Qwen/Qwen3-Embedding-8B"
    }]
  }, {
    id: "siliconflow",
    label: "硅基流动",
    url: "https://api.siliconflow.cn/v1",
    defaultModel: "BAAI/bge-large-zh-v1.5",
    models: [{
      label: "bge-large-zh-v1.5",
      value: "BAAI/bge-large-zh-v1.5"
    }, {
      label: "bge-small-zh-v1.5",
      value: "BAAI/bge-small-zh-v1.5"
    }, {
      label: "bge-m3",
      value: "BAAI/bge-m3"
    }, {
      label: "Qwen3-Embedding-8B",
      value: "Qwen/Qwen3-Embedding-8B"
    }]
  }, {
    id: "qwen",
    label: "通义千问",
    url: "https://dashscope.aliyuncs.com/compatible-mode/v1",
    defaultModel: "text-embedding-v3",
    models: [{
      label: "text-embedding-v3",
      value: "text-embedding-v3"
    }, {
      label: "text-embedding-v2",
      value: "text-embedding-v2"
    }, {
      label: "text-embedding-v1",
      value: "text-embedding-v1"
    }]
  }, {
    id: "zhipu",
    label: "智谱 AI",
    url: "https://open.bigmodel.cn/api/paas/v4",
    defaultModel: "embedding-3",
    models: [{
      label: "embedding-3",
      value: "embedding-3"
    }]
  }, {
    id: "openai",
    label: "OpenAI",
    url: "https://api.openai.com/v1",
    defaultModel: "text-embedding-3-small",
    models: [{
      label: "text-embedding-3-small",
      value: "text-embedding-3-small"
    }, {
      label: "text-embedding-3-large",
      value: "text-embedding-3-large"
    }, {
      label: "text-embedding-ada-002",
      value: "text-embedding-ada-002"
    }]
  }, {
    id: "ollama",
    label: "Ollama (本地)",
    url: "http://localhost:11434/v1",
    defaultModel: "nomic-embed-text",
    models: [{
      label: "nomic-embed-text",
      value: "nomic-embed-text"
    }, {
      label: "mxbai-embed-large",
      value: "mxbai-embed-large"
    }, {
      label: "bge-m3",
      value: "bge-m3"
    }, {
      label: "snowflake-arctic-embed",
      value: "snowflake-arctic-embed"
    }]
  }, {
    id: "tei",
    label: "TEI (本地)",
    url: "http://localhost:8080",
    defaultModel: "BAAI/bge-small-zh-v1.5",
    models: [{
      label: "bge-small-zh-v1.5",
      value: "BAAI/bge-small-zh-v1.5"
    }, {
      label: "bge-large-zh-v1.5",
      value: "BAAI/bge-large-zh-v1.5"
    }, {
      label: "bge-m3",
      value: "BAAI/bge-m3"
    }, {
      label: "all-MiniLM-L6-v2",
      value: "sentence-transformers/all-MiniLM-L6-v2"
    }]
  }],
  categoryRecord: DynamicValue = {
    category: {
      endpoints: {
        label: "输入端",
        background: "#A6BBCFFF",
        nodeType: "endpoint-node"
      },
      common: {
        label: "公共",
        background: "#D1D5DB",
        nodeType: "simple-node"
      },
      filter: {
        label: "过滤器",
        background: "#f1e861",
        nodeType: "simple-node"
      },
      transform: {
        label: "转换器",
        background: "#79cef1",
        nodeType: "simple-node"
      },
      action: {
        label: "动作",
        background: "#f1928f",
        nodeType: "simple-node"
      },
      external: {
        label: "外部的",
        background: "#fbc766",
        nodeType: "simple-node"
      },
      ai: {
        label: "AI",
        background: "#7cbaf8",
        nodeType: "simple-node"
      },
      knowledge: {
        label: "知识库",
        background: "#D1C4E9",
        nodeType: "simple-node"
      },
      ci: {
        label: "CI/CD",
        background: "#9ec9c9",
        nodeType: "simple-node"
      },
      iot: {
        label: "IoT",
        background: "#FFA500",
        nodeType: "simple-node"
      },
      flow: {
        label: "子规则链",
        background: "#E6E0F8FF",
        nodeType: "simple-node"
      },
      stats: {
        label: "流式计算",
        background: "#f1cfbd",
        nodeType: "simple-node"
      },
      storage: {
        label: "存储",
        background: "#b2d8d8",
        nodeType: "simple-node"
      },
      file: {
        label: "文件",
        background: "#ffe5b4",
        nodeType: "simple-node"
      },
      custom: {
        label: "自定义",
        background: "#C6EFCB",
        nodeType: "simple-node"
      }
    },
    component: {
      endpoints: {
        "endpoint/beanstalkdTubeset": {
          notInput: true,
          label: "Beanstalkd",
          icon: "/images/endpoint/beanstalkd.svg",
          desc: "<ul><li>Beanstalkd订阅接入端</li><li>连接Beanstalkd Server，订阅消息，获取消息信传递下个节点处理,</li><a href=\"https://rulego.cc/pages/endpoint-beanstalkd\" target=\"_blank\">帮助文档</a></ul>",
          server: {
            ref: "primary",
            label: "Beanstalkd Server地址",
            rules: [{
              required: true,
              message: "该项是必须的"
            }],
            desc: "示例：127.0.0.1:11300，如果流程中存在多节点操作消息并改变状态时，应使用复用连接（ref://）",
            component: {
              type: "select",
              filterable: true,
              allowCreate: true,
              multiple: false
            }
          },
          tubesets: {
            label: "tube列表",
            desc: "",
            rules: [{
              required: true,
              message: "该项是必须的"
            }]
          },
          timeout: {
            label: "订阅Job超时时间，单位秒",
            desc: ""
          },
          router: {
            hide: true
          }
        },
        "endpoint/mqtt": {
          notInput: true,
          label: "MQTT",
          icon: "/images/endpoint/mqtt.svg",
          desc: "<ul><li>MQTT订阅接入端</li><li>连接MQTT Server，通过订阅路由给定主题触发规则链</li><a href=\"https://rulego.cc/pages/endpoint-mqtt/\" target=\"_blank\">帮助文档</a></ul>",
          server: {
            ref: "primary",
            label: "MQTT Server地址",
            rules: [{
              required: true,
              message: "该项是必须的"
            }],
            desc: "",
            component: {
              type: "select",
              filterable: true,
              allowCreate: true,
              multiple: false
            }
          },
          username: {
            ref: "shared",
            label: "用户名",
            desc: ""
          },
          password: {
            ref: "shared",
            label: "密码",
            desc: ""
          },
          maxReconnectInterval: {
            label: "重连间隔，单位秒"
          },
          qos: {
            label: "QOS"
          },
          cleanSession: {
            label: "清除会话"
          },
          clientId: {
            label: "客户端ID",
            desc: "空则随机生成"
          },
          caFile: {
            ref: "shared",
            label: "CA证书文件",
            desc: "填文件路径"
          },
          certFile: {
            ref: "shared",
            label: "证书文件",
            desc: "填文件路径"
          },
          certKeyFile: {
            ref: "shared",
            label: "证书密钥文件",
            desc: "填文件路径"
          },
          router: {
            from: {
              path: {
                label: "订阅主题",
                rules: [{
                  required: true,
                  message: "该项是必须的"
                }],
                desc: "订阅主题数据触发，例如: devices/msg"
              }
            }
          }
        },
        "endpoint/net": {
          notInput: true,
          label: "TCP/UDP",
          icon: "/images/endpoint/net.svg",
          desc: "<ul><li>TCP/UDP服务器接入端。</li><li>启动TCP/UPD服务器，通过正则表达式路由数据触发规则链。</li><a href=\"https://rulego.cc/pages/endpoint-net/\" target=\"_blank\">帮助文档</a></ul>",
          protocol: {
            label: "协议",
            desc: "tcp/udp",
            rules: [{
              required: true,
              message: "协议是必须的"
            }],
            component: {
              type: "select",
              filterable: true,
              allowCreate: false,
              multiple: false,
              options: [{
                label: "TCP",
                value: "tcp"
              }, {
                label: "UDP",
                value: "udp"
              }]
            }
          },
          server: {
            ref: "primary",
            label: "监听地址",
            rules: [{
              required: true,
              message: "该项是必须的"
            }],
            desc: "示例: :6335"
          },
          readTimeout: {
            label: "读超时，单位：秒",
            desc: ""
          },
          encode: {
            label: "编码",
            desc: "把字节流转换成hex/base64，默认不转换",
            rules: [],
            component: {
              type: "select",
              filterable: true,
              allowCreate: false,
              multiple: false,
              clearable: true,
              options: [{
                label: "无",
                value: "none"
              }, {
                label: "hex",
                value: "hex"
              }, {
                label: "base64",
                value: "base64"
              }]
            }
          },
          packetMode: {
            label: "数据包分割模式",
            desc: "",
            component: {
              type: "select",
              filterable: true,
              allowCreate: false,
              multiple: false,
              clearable: true,
              options: [{
                label: "按行分割",
                value: "line"
              }, {
                label: "固定长度分割",
                value: "fixed"
              }, {
                label: "自定义分隔符分割",
                value: "delimiter"
              }, {
                label: "长度前缀小端序，长度不包含前缀",
                value: "length_prefix_le"
              }, {
                label: "长度前缀大端序，长度不包含前缀",
                value: "length_prefix_be"
              }, {
                label: "长度前缀小端序，长度包含前缀",
                value: "length_prefix_le_inc"
              }, {
                label: "长度前缀大端序，长度包含前缀 ",
                value: "length_prefix_be_inc"
              }]
            }
          },
          packetSize: {
            label: "包大小",
            desc: "固定长度分割模式：固定数据包的字节数。长度前缀模式：长度字节数（1-4字节）"
          },
          delimiter: {
            label: "分隔符",
            desc: "自定义分隔符模式，有效。（支持十六进制格式如\"0x0A\"表示\n）"
          },
          maxPacketSize: {
            label: "最大数据包大小，单位:字节",
            desc: "默认65536 (64KB)"
          },
          sessionKey: {
            label: "会话Key",
            desc: "设备寻址键，留空用 RemoteAddr(IP)。支持 ${} 表达式，如 ${msg.deviceId} / ${msg.header.sn} / ${hex(data[4:14])} / ${reFind(\"ID:(\\w+)\", data)}；数组为多候选",
            component: {
              type: "input"
            },
            placeholder: "${msg.deviceId}"
          },
          router: {
            from: {
              path: {
                label: "路由正则表达式",
                rules: [{
                  required: true,
                  message: "该项是必须的"
                }],
                desc: "通过正则表达式匹配满足条件的数据触发，*表示匹配所有"
              }
            }
          }
        },
        "endpoint/net_client": {
          notInput: true,
          label: "TCP/UDP客户端",
          icon: "/images/endpoint/net.svg",
          desc: "<ul><li>TCP/UDP客户端接入端。</li><li>主动连接远程TCP/UDP服务器，接收数据并路由到规则链处理。</li><a href=\"https://rulego.cc/pages/endpoint-net-client/\" target=\"_blank\">帮助文档</a></ul>",
          protocol: {
            label: "协议",
            desc: "tcp/udp",
            rules: [{
              required: true,
              message: "协议是必须的"
            }],
            component: {
              type: "select",
              filterable: true,
              allowCreate: false,
              multiple: false,
              options: [{
                label: "TCP",
                value: "tcp"
              }, {
                label: "TCP4",
                value: "tcp4"
              }, {
                label: "TCP6",
                value: "tcp6"
              }, {
                label: "UDP",
                value: "udp"
              }, {
                label: "UDP4",
                value: "udp4"
              }, {
                label: "UDP6",
                value: "udp6"
              }, {
                label: "Unix",
                value: "unix"
              }, {
                label: "UnixPacket",
                value: "unixpacket"
              }]
            }
          },
          server: {
            ref: "primary",
            label: "服务器地址",
            rules: [{
              required: true,
              message: "该项是必须的"
            }],
            desc: "示例: 192.168.1.100:8080"
          },
          connectTimeout: {
            label: "连接超时，单位：秒",
            desc: "默认5"
          },
          readTimeout: {
            label: "读超时，单位：秒",
            desc: "0表示不设置超时"
          },
          reconnectInterval: {
            label: "断线重连间隔，单位：秒",
            desc: "默认5，0表示不重连"
          },
          encode: {
            label: "编码",
            desc: "把字节流转换成hex/base64，默认不转换",
            component: {
              type: "select",
              filterable: true,
              allowCreate: false,
              multiple: false,
              clearable: true,
              options: [{
                label: "无",
                value: "none"
              }, {
                label: "hex",
                value: "hex"
              }, {
                label: "base64",
                value: "base64"
              }]
            }
          },
          packetMode: {
            label: "数据包分割模式",
            desc: "",
            component: {
              type: "select",
              filterable: true,
              allowCreate: false,
              multiple: false,
              clearable: true,
              options: [{
                label: "按行分割",
                value: "line"
              }, {
                label: "固定长度分割",
                value: "fixed"
              }, {
                label: "自定义分隔符分割",
                value: "delimiter"
              }, {
                label: "长度前缀小端序，长度不包含前缀",
                value: "length_prefix_le"
              }, {
                label: "长度前缀大端序，长度不包含前缀",
                value: "length_prefix_be"
              }, {
                label: "长度前缀小端序，长度包含前缀",
                value: "length_prefix_le_inc"
              }, {
                label: "长度前缀大端序，长度包含前缀",
                value: "length_prefix_be_inc"
              }]
            }
          },
          packetSize: {
            label: "包大小",
            desc: "固定长度分割模式：固定数据包的字节数。长度前缀模式：长度字节数（1-4字节）"
          },
          delimiter: {
            label: "分隔符",
            desc: "自定义分隔符模式，有效。（支持十六进制格式如\"0x0A\"表示\n）"
          },
          maxPacketSize: {
            label: "最大数据包大小，单位:字节",
            desc: "默认65536 (64KB)"
          },
          heartbeatInterval: {
            label: "心跳间隔，单位：秒",
            desc: "0不发送心跳"
          },
          heartbeatData: {
            label: "心跳包内容",
            desc: "支持十六进制格式如\"0x0D0A\"，默认\"ping\\n\""
          },
          router: {
            from: {
              path: {
                label: "路由正则表达式",
                rules: [{
                  required: true,
                  message: "该项是必须的"
                }],
                desc: "通过正则表达式匹配满足条件的数据触发，*表示匹配所有"
              }
            }
          }
        },
        "endpoint/http": {
          notInput: true,
          label: "HTTP",
          icon: "/images/endpoint/http.svg",
          desc: "<ul><li>HTTP服务器接入端。</li><li>启动HTTP服务器，处理路由给定URL请求，把请求数据路路由到规则链。</li><a href=\"https://rulego.cc/pages/endpoint-rest/\" target=\"_blank\">帮助文档</a></ul>",
          server: {
            ref: "primary",
            label: "监听地址",
            rules: [{
              required: true,
              message: "该项是必须的"
            }],
            desc: "示例: :6335",
            component: {
              type: "select",
              filterable: true,
              allowCreate: true,
              multiple: false
            }
          },
          allowCors: {
            label: "是否允许跨域",
            desc: "是否允许跨域"
          },
          certFile: {
            label: "证书文件路径",
            desc: "https使用"
          },
          certKeyFile: {
            label: "密钥文件路径",
            desc: "https使用"
          },
          readTimeout: {
            label: "读超时(单位:秒)",
            desc: ""
          },
          writeTimeout: {
            label: "写超时(单位:秒)",
            desc: ""
          },
          idleTimeout: {
            label: "空闲超时(单位:秒)",
            desc: ""
          },
          concurrency: {
            label: "并发数",
            desc: ""
          },
          disableKeepalive: {
            label: "禁用keepalive",
            desc: ""
          },
          maxRequestSize: {
            label: "最大请求大小",
            desc: "示例:10M 10K"
          },
          router: {
            from: {
              path: {
                label: "Path",
                rules: [{
                  required: true,
                  message: "该项是必须的"
                }],
                desc: "客户端请求该URL触发，如:/api/v1/msg"
              }
            }
          }
        },
        "endpoint/ws": {
          notInput: true,
          label: "Websocket",
          icon: "/images/endpoint/websocket.svg",
          desc: "<ul><li>Websocket服务器接入端。</li><li>启动Websocket服务器，处理路由给定URL请求，把请求数据路路由到规则链。</li><a href=\"https://rulego.cc/pages/endpoint-websocket/\" target=\"_blank\">帮助文档</a></ul>",
          server: {
            ref: "primary",
            label: "监听地址",
            rules: [{
              required: true,
              message: "该项是必须的"
            }],
            desc: "示例: :6335",
            component: {
              type: "select",
              filterable: true,
              allowCreate: true,
              multiple: false
            }
          },
          allowCors: {
            label: "是否允许跨域"
          },
          certFile: {
            label: "证书文件路径",
            desc: "https使用"
          },
          certKeyFile: {
            label: "密钥文件路径",
            desc: "https使用"
          },
          router: {
            from: {
              path: {
                label: "Path",
                rules: [{
                  required: true,
                  message: "该项是必须的"
                }],
                desc: "客户端请求该URL触发，如:/api/ms/ws "
              }
            }
          }
        },
        "endpoint/ws_client": {
          notInput: true,
          label: "Websocket客户端",
          icon: "/images/endpoint/websocket.svg",
          desc: "<ul><li>Websocket客户端接入端。</li><li>主动连接远程Websocket服务器，接收数据并路由到规则链处理。</li><a href=\"https://rulego.cc/pages/endpoint-ws-client/\" target=\"_blank\">帮助文档</a></ul>",
          server: {
            ref: "primary",
            label: "服务器地址",
            rules: [{
              required: true,
              message: "该项是必须的"
            }],
            desc: "示例: ws://127.0.0.1:8080/ws 或 wss://127.0.0.1:8080/ws",
            component: {
              type: "select",
              filterable: true,
              allowCreate: true,
              multiple: false
            }
          },
          headers: {
            label: "自定义请求头",
            desc: "连接时携带的自定义Header，JSON格式",
            component: {
              type: "json-editor"
            }
          },
          reconnectInterval: {
            label: "断线重连间隔，单位：秒",
            desc: "默认5，0表示不重连"
          },
          heartbeatInterval: {
            label: "心跳间隔，单位：秒",
            desc: "0不发送心跳"
          },
          heartbeatData: {
            label: "心跳包内容",
            desc: "空字符串默认发送Ping帧，非空则发送TextMessage"
          },
          allowText: {
            label: "接收文本消息",
            desc: "是否接收TextMessage，默认true"
          },
          allowBinary: {
            label: "接收二进制消息",
            desc: "是否接收BinaryMessage，默认true"
          },
          router: {
            from: {
              path: {
                label: "Path",
                rules: [{
                  required: true,
                  message: "该项是必须的"
                }],
                desc: "数据路由标识"
              }
            }
          }
        },
        "endpoint/schedule": {
          notInput: true,
          label: "定时调度",
          icon: "/images/endpoint/schedule.svg",
          desc: "<ul><li>定时调度接入端</li><li>通过路由给定Cron表达式周期触发规则链</li><a href=\"https://rulego.cc/pages/endpoint-schedule/\" target=\"_blank\">帮助文档</a></ul>",
          router: {
            from: {
              path: {
                label: "cron表达式",
                rules: [{
                  required: true,
                  message: "请输入cron表达式如: */10 * * * * *"
                }],
                desc: "通过cron表达式周期触发，如: */10 * * * * *"
              },
              processors: {
                hide: true
              }
            },
            to: {
              processors: {
                hide: true
              }
            }
          }
        },
        "endpoint/kafka": {
          notInput: true,
          label: "Kafka",
          icon: "/images/endpoint/kafka.svg",
          desc: "<ul><li>Kafka订阅接入端</li><li>连接Kafka服务器，通过订阅路由给定主题触发规则链</li><a href=\"https://rulego.cc/pages/endpoint-kafka/\" target=\"_blank\">帮助文档</a></ul>",
          server: {
            ref: "primary",
            label: "kafka服务器地址",
            desc: "多个地址用逗号隔开，如: 127.0.0.1:9092,127.0.0.2:9092",
            rules: [{
              required: true,
              message: "服务器地址是必须的"
            }]
          },
          groupId: {
            label: "消费者组ID",
            desc: "默认rulego"
          },
          sasl: {
            label: "认证配置",
            desc: "",
            enable: {
              label: "启用SASL认证"
            },
            mechanism: {
              label: "认证机制",
              component: {
                type: "select",
                filterable: true,
                allowCreate: true,
                multiple: false,
                options: [{
                  label: "PLAIN",
                  value: "PLAIN"
                }, {
                  label: "SCRAM-SHA-256",
                  value: "SCRAM-SHA-256"
                }, {
                  label: "SCRAM-SHA-512",
                  value: "SCRAM-SHA-512"
                }]
              }
            },
            username: {
              label: "用户名"
            },
            password: {
              label: "密码"
            }
          },
          tls: {
            label: "TLS配置",
            desc: "",
            enable: {
              label: "启用TLS"
            },
            insecureSkipVerify: {
              label: "跳过证书验证"
            }
          },
          router: {
            from: {
              path: {
                label: "订阅主题",
                rules: [{
                  required: true,
                  message: "该项是必须的"
                }],
                desc: "订阅主题数据触发，例如: devices/msg"
              }
            }
          }
        },
        "endpoint/nats": {
          notInput: true,
          label: "Nats",
          icon: "/images/endpoint/nats.svg",
          desc: "<ul><li>Nats订阅接入端</li><li>连接Nats服务器，通过订阅路由给定主题触发规则链</li><a href=\"https://rulego.cc/pages/endpoint-nats/\" target=\"_blank\">帮助文档</a></ul>",
          server: {
            ref: "primary",
            label: "NATS服务地址",
            rules: [{
              required: true,
              message: "该项是必须的"
            }],
            desc: "示例: nats://127.0.0.1:4222",
            component: {
              type: "select",
              filterable: true,
              allowCreate: true,
              multiple: false
            }
          },
          username: {
            label: "用户名",
            desc: ""
          },
          password: {
            label: "密码",
            desc: ""
          },
          groupId: {
            label: "队列组ID",
            desc: "设置后使用队列订阅模式实现负载均衡"
          },
          router: {
            from: {
              path: {
                label: "订阅主题",
                rules: [{
                  required: true,
                  message: "该项是必须的"
                }],
                desc: "订阅主题数据触发，例如: devices/msg"
              }
            }
          }
        },
        "endpoint/redis": {
          notInput: true,
          label: "Redis",
          icon: "/images/endpoint/redis.svg",
          desc: "<ul><li>Redis订阅接入端</li><li>连接Redis服务器，通过订阅路由给定订阅通道触发规则链</li><a href=\"https://rulego.cc/pages/endpoint-redis-sub/\" target=\"_blank\">帮助文档</a></ul>",
          server: {
            ref: "primary",
            label: "Redis服务地址",
            rules: [{
              required: true,
              message: "该项是必须的"
            }],
            desc: "示例: 127.0.0.1:6379",
            component: {
              type: "select",
              filterable: true,
              allowCreate: true,
              multiple: false
            }
          },
          password: {
            label: "密码",
            desc: ""
          },
          db: {
            label: "数据库编号",
            rules: [{
              required: true,
              message: "该项是必须的"
            }, {
              type: "integer",
              required: true,
              message: "必须是整型"
            }],
            desc: "默认0"
          },
          router: {
            from: {
              path: {
                label: "订阅Redis通道",
                rules: [{
                  required: true,
                  message: "该项是必须的"
                }],
                desc: "多个通道与逗号分割，例如: devices/msg,devices/msg2"
              }
            }
          }
        },
        "endpoint/redis/stream": {
          notInput: true,
          label: "Redis流",
          icon: "/images/endpoint/redis_stream.svg",
          desc: "<ul><li>Redis Steam接入端</li><li>连接Redis服务器，通过订阅路由给定流名称触发规则链</li><a href=\"https://rulego.cc/pages/endpoint-redis-stream/\" target=\"_blank\">帮助文档</a></ul>",
          server: {
            ref: "primary",
            label: "Redis服务地址",
            rules: [{
              required: true,
              message: "该项是必须的"
            }],
            desc: "示例: 127.0.0.1:6379",
            component: {
              type: "select",
              filterable: true,
              allowCreate: true,
              multiple: false
            }
          },
          password: {
            label: "密码",
            desc: ""
          },
          db: {
            label: "数据库编号",
            rules: [{
              required: true,
              message: "该项是必须的"
            }, {
              type: "integer",
              required: true,
              message: "必须是整型"
            }],
            desc: "默认0"
          },
          groupId: {
            label: "消费者组ID",
            desc: "默认rulego"
          },
          router: {
            from: {
              path: {
                label: "订阅流名称",
                rules: [{
                  required: true,
                  message: "该项是必须的"
                }],
                desc: "多个流与逗号分割，例如: devices/msg,devices/msg2"
              }
            }
          }
        },
        "endpoint/rabbitmq": {
          notInput: true,
          label: "RabbitMQ",
          icon: "/images/endpoint/rabbitmq.svg",
          desc: "<ul><li>rabbitmq订阅接入端</li><li>支持AMQP协议</li><li>连接rabbitmq服务器，通过订阅路由给定路由键触发规则链</li><li>如果交换机不存在则自动声明</li><a href=\"https://rulego.cc/pages/endpoint-rabbitmq/\" target=\"_blank\">帮助文档</a></ul>",
          server: {
            ref: "primary",
            label: "服务地址",
            rules: [{
              required: true,
              message: "该项是必须的"
            }],
            desc: "格式:amqp://[用户名:密码]@host/[虚拟机名称]",
            component: {
              type: "select",
              filterable: true,
              allowCreate: true,
              multiple: false
            }
          },
          exchange: {
            label: "交换机名称",
            desc: ""
          },
          exchangeType: {
            label: "交换机类型",
            desc: "direct/fanout/headers/topic"
          },
          durable: {
            label: "是否持久化",
            desc: ""
          },
          autoDelete: {
            label: "是否自动删除",
            desc: ""
          },
          router: {
            from: {
              path: {
                label: "路由键",
                rules: [{
                  required: true,
                  message: "该项是必须的"
                }],
                desc: "通过路由键匹配满足条件的数据触发"
              }
            }
          }
        },
        "endpoint/mysql_cdc": {
          notInput: true,
          label: "MYSQL CDC",
          icon: "/images/endpoint/mysql_cdc.svg",
          desc: "<ul><li>监听mysql表数据变化触发。</li></li><a href=\"https://rulego.cc/pages/mysql-cdc/\" target=\"_blank\">帮助文档</a></ul>",
          server: {
            ref: "primary",
            label: "MYSQL地址",
            rules: [{
              required: true,
              message: "该项是必须的"
            }],
            desc: "示例: 127.0.0.1:3306"
          },
          user: {
            label: "用户名"
          },
          password: {
            label: "密码",
            desc: ""
          },
          fromOldest: {
            label: "是否全量同步",
            desc: "开启后，每次重启服务都会从第一行开始同步数据，否则只同步增量数据"
          },
          dbs: {
            label: "监听数据库，如果空则包含所有表",
            desc: "如：test"
          },
          includeTables: {
            label: "包含表名，如果空则包含所有表",
            desc: "如：test.users，支持正则表达式，如：.*\\.canal或test.*"
          },
          excludeTables: {
            label: "排除表名",
            desc: "如：mysql.component，支持正则表达式，如：mysql\\..*"
          },
          executionPath: {
            label: "mysqldump执行路径",
            desc: "如：mysqldump或者/usr/bin/mysqldump"
          },
          charset: {
            label: "字符集",
            desc: "如：utf8"
          },
          flavor: {
            label: "数据库类型",
            component: {
              type: "select",
              filterable: true,
              allowCreate: true,
              multiple: false,
              options: [{
                label: "mysql",
                value: "mysql"
              }, {
                label: "mariadb",
                value: "mariadb"
              }]
            }
          },
          heartbeat: {
            label: "心跳时间，单位秒"
          },
          readTimeout: {
            label: "读超时，单位秒"
          },
          limit: {
            label: "限制同步条数",
            desc: "用于批量操作，不处理超过限制数据。0:不限制。其他:超过该值则不处理"
          },
          router: {
            from: {
              path: {
                label: "路由表名",
                rules: [{
                  required: true,
                  message: "该项是必须的"
                }],
                desc: "根据表名路由，表名格式：dbName.tableName，如:test.users。*表示所有表"
              },
              processors: {
                hide: true
              }
            },
            to: {
              processors: {
                hide: true
              }
            }
          }
        },
        "endpoint/opcua": {
          category: "iot",
          notInput: true,
          nodeType: "endpoint-node",
          label: "OPC_UA订阅",
          icon: "/images/endpoint/opcua.svg",
          desc: "<ul><li>定时从OPCUA服务器读取数据。</li><a href=\"https://rulego.cc/pages/endpoint-opcua/\" target=\"_blank\">帮助文档</a></ul>",
          server: {
            ref: "primary",
            label: "服务器地址",
            rules: [{
              required: true,
              message: "该项是必须的"
            }],
            desc: "示例: opc.tcp://localhost:4840",
            component: {
              type: "select",
              filterable: true,
              allowCreate: true,
              multiple: false
            }
          },
          interval: {
            label: "读任务时间配置",
            desc: "示例: @every 1m (每隔1分钟) 0 0 0 * * * (凌晨12点触发)",
            rules: [{
              required: true,
              message: "该项是必须的"
            }]
          },
          nodeIds: {
            label: "节点ID列表",
            desc: "示例:ns=3;i=1003",
            rules: [{
              required: true,
              message: "该项是必须的"
            }]
          },
          auth: {
            label: "授权方式",
            component: {
              type: "select",
              filterable: true,
              allowCreate: true,
              multiple: false,
              options: [{
                label: "匿名",
                value: "anonymous"
              }, {
                label: "用户名",
                value: "username"
              }, {
                label: "证书",
                value: "certificate"
              }]
            }
          },
          username: {
            label: "用户名",
            desc: "如果授权方式是用户名需要填写"
          },
          password: {
            label: "密码",
            desc: "如果授权方式是用户名需要填写"
          },
          certFile: {
            label: "证书文件路径",
            desc: "如果授权方式是证书需要填写"
          },
          certKeyFile: {
            label: "密钥文件路径",
            desc: "如果授权方式是证书需要填写"
          },
          mode: {
            label: "模式",
            component: {
              type: "select",
              filterable: true,
              allowCreate: true,
              multiple: false,
              options: [{
                label: "Auto",
                value: "auto"
              }, {
                label: "None",
                value: "none"
              }, {
                label: "Sign",
                value: "sign"
              }, {
                label: "Signandencrypt",
                value: "signandencrypt"
              }]
            }
          },
          policy: {
            label: "策略",
            component: {
              type: "select",
              filterable: true,
              allowCreate: true,
              multiple: false,
              options: [{
                label: "Auto",
                value: "auto"
              }, {
                label: "None",
                value: "none"
              }, {
                label: "Basic128Rsa15",
                value: "Basic128Rsa15"
              }, {
                label: "Basic256",
                value: "Basic256"
              }, {
                label: "Basic256Sha256",
                value: "Basic256Sha256"
              }, {
                label: "Aes128_Sha256_RsaOaep",
                value: "Aes128_Sha256_RsaOaep"
              }, {
                label: "Aes256_Sha256_RsaPss",
                value: "Aes256_Sha256_RsaPss"
              }]
            }
          },
          router: {
            hide: true
          }
        },
        "endpoint/grpc/stream": {
          label: "gRPC流客户端",
          icon: "/images/grpc.svg",
          desc: "<ul><li>接收gRPC服务器推送数据，并转发到规则链处理</li></ul><a href=\"https://rulego.cc/pages/endpoint-grpc-stream/\" target=\"_blank\">帮助文档</a>",
          server: {
            ref: "primary",
            label: "gRPC服务地址",
            desc: "格式: 主机名:端口",
            rules: [{
              required: true,
              message: "服务地址是必须的"
            }],
            component: {
              type: "select",
              filterable: true,
              allowCreate: true,
              multiple: false
            }
          },
          service: {
            label: "服务名称",
            desc: "示例：helloworld.Greeter",
            rules: [{
              required: true,
              message: "服务名称是必须的"
            }]
          },
          method: {
            label: "方法名称",
            desc: "示例：SayHello",
            rules: [{
              required: true,
              message: "方法名称是必须的"
            }]
          },
          request: {
            label: "请求参数内容(允许空)",
            desc: "示例：{\"name\":\"lala\"}",
            component: {
              type: "textarea"
            }
          },
          headers: {
            label: "请求头",
            desc: ""
          },
          checkInterval: {
            label: "服务检查间隔,单位:毫秒",
            desc: ""
          },
          router: {
            hide: true
          }
        },
        "endpoint/wukongim": {
          label: "WuKongIM收",
          icon: "/images/endpoint/wukongim.svg",
          desc: "<ul><li>接收WuKongIM推送数据，并转发到规则链处理</li></ul><a href=\"https://rulego.cc/pages/endpoint-wukongim/\" target=\"_blank\">帮助文档</a>",
          server: {
            ref: "primary",
            label: "服务器地址",
            rules: [{
              required: true,
              message: "该项是必须的"
            }],
            desc: "示例: tcp://175.27.245.108:15100",
            component: {
              type: "select",
              filterable: true,
              allowCreate: true,
              multiple: false
            }
          },
          uid: {
            label: "用户ID",
            rules: [{
              required: true,
              message: "该项是必须的"
            }]
          },
          token: {
            label: "登录密码",
            desc: ""
          },
          connectTimeout: {
            label: "连接超时，单位秒",
            desc: ""
          },
          protoVersion: {
            label: "协议版本",
            desc: "示例:3"
          },
          pingInterval: {
            label: "心跳间隔，单位秒",
            desc: "示例:30"
          },
          reconnect: {
            label: "是否自动重连",
            desc: ""
          },
          autoAck: {
            label: "是否自动确认消息",
            desc: ""
          },
          router: {
            hide: true
          }
        },
        "endpoint/mcpServer": {
          notInput: true,
          label: "MCP服务器",
          icon: "/images/endpoint/mcp.svg",
          desc: "<ul><li>启动MCP服务器。</li><li>把规则链转成MCP工具提供给AI智能体调用。</li><a href=\"https://rulego.cc/pages/ai-mcp-server/\" target=\"_blank\">帮助文档</a></ul>",
          server: {
            ref: "primary",
            label: "监听地址",
            rules: [{
              required: true,
              message: "该项是必须的"
            }],
            desc: "示例: :6335",
            component: {
              type: "select",
              filterable: true,
              allowCreate: true,
              multiple: false
            }
          },
          allowCors: {
            label: "是否允许跨域"
          },
          certFile: {
            label: "证书文件路径",
            desc: "https使用"
          },
          certKeyFile: {
            label: "密钥文件路径",
            desc: "https使用"
          },
          name: {
            label: "MCP服务器名称",
            desc: "如果空，则从规则链名称获取"
          },
          version: {
            label: "MCP服务器版本",
            desc: "如果空，则从规则链版本获取"
          },
          basePath: {
            label: "MCP服务器根路径",
            desc: "如果空，则使用:/api/v1/rules/{规则链ID}/mcp。MCP服务器配置URL：http://{ip}:{port}/api/v1/rules/{规则链ID}/mcp/sse"
          },
          router: {
            from: {
              path: {
                label: "工具标识",
                rules: [{
                  required: true,
                  message: "该项是必须的"
                }],
                desc: "",
                unique: true
              },
              desc: {
                label: "工具描述",
                rules: [{
                  required: true,
                  message: "该项是必须的"
                }],
                desc: ""
              },
              inputSchema: {
                label: "工具入参JsonSchema"
              },
              processors: {
                hide: true
              }
            },
            to: {
              processors: {
                hide: true
              }
            }
          }
        },
        "endpoint/nsq": {
          notInput: true,
          label: "NSQ",
          icon: "/images/endpoint/nsq_blue.png",
          desc: "<ul><li>NSQ订阅接入端</li><li>连接NSQ服务器，通过订阅路由给定主题触发规则链</li><a href=\"https://rulego.cc/pages/endpoint-nsq/\" target=\"_blank\">帮助文档</a></ul>",
          server: {
            ref: "primary",
            label: "NSQ服务器地址",
            rules: [{
              required: true,
              message: "该项是必须的"
            }],
            desc: "NSQ服务器地址，多个地址用逗号分隔"
          },
          channel: {
            label: "通道名称",
            desc: "默认通道名称，路由中未指定时使用"
          },
          authToken: {
            label: "认证Token",
            desc: ""
          },
          certFile: {
            label: "证书文件",
            desc: ""
          },
          certKeyFile: {
            label: "密钥文件",
            desc: ""
          },
          router: {
            from: {
              path: {
                label: "订阅主题",
                rules: [{
                  required: true,
                  message: "该项是必须的"
                }],
                desc: "订阅主题数据触发，例如: devices_msg"
              }
            }
          }
        },
        "endpoint/pulsar": {
          notInput: true,
          label: "Pulsar",
          icon: "/images/endpoint/pulsar.svg",
          desc: "<ul><li>pulsar订阅接入端</li><li>连接pulsar服务器，通过订阅路由给定主题触发规则链</li><a href=\"https://rulego.cc/pages/endpoint-pulsar/\" target=\"_blank\">帮助文档</a></ul>",
          server: {
            ref: "primary",
            label: "Pulsar服务地址",
            rules: [{
              required: true,
              message: "该项是必须的"
            }],
            desc: "示例: pulsar://127.0.0.1:6650",
            component: {
              type: "select",
              filterable: true,
              allowCreate: true,
              multiple: false
            }
          },
          subName: {
            label: "订阅名称",
            desc: "默认订阅名称，路由中未指定时使用"
          },
          poolSize: {
            label: "消息通道缓冲区大小",
            desc: "默认100"
          },
          authToken: {
            label: "认证Token",
            desc: "Pulsar JWT认证Token"
          },
          certFile: {
            label: "证书文件",
            desc: "TLS证书文件路径"
          },
          certKeyFile: {
            label: "密钥文件",
            desc: "TLS密钥文件路径"
          },
          subType: {
            label: "订阅类型",
            rules: [{
              required: true,
              message: "该项是必须的"
            }],
            component: {
              type: "select",
              filterable: true,
              allowCreate: false,
              multiple: false,
              options: [{
                label: "Exclusive",
                value: "Exclusive"
              }, {
                label: "Shared",
                value: "Shared"
              }, {
                label: "Failover",
                value: "Failover"
              }, {
                label: "KeyShared",
                value: "KeyShared"
              }]
            }
          },
          router: {
            from: {
              path: {
                label: "订阅主题",
                rules: [{
                  required: true,
                  message: "该项是必须的"
                }],
                desc: "订阅主题数据触发，例如: devices/msg"
              }
            }
          }
        }
      },
      nodes: {
        comment: {
          notInput: true,
          notOutput: true,
          label: "注释",
          icon: "/images/comment.svg",
          desc: "把节点名称作为注释内容显示在画布上",
          nodeType: "comment-node"
        },
        end: {
          notOutput: true,
          label: "结束",
          icon: "/images/end.svg",
          desc: "控制流程结束",
          nodeType: "end-node"
        },
        fetchNodeOutput: {
          label: "取回节点输出",
          icon: "/images/fetch_node_output.svg",
          desc: "获取指定已经执行的节点输出",
          nodeId: {
            label: "目标节点",
            desc: "选择要获取输出的目标节点",
            rules: [{
              required: true,
              message: "目标节点是必须的"
            }],
            component: {
              type: "select",
              filterable: true,
              allowCreate: true,
              multiple: false,
              loadData: null
            }
          }
        },
        delay: {
          label: "延迟",
          icon: "/images/delay.svg",
          desc: "<a href=\"https://rulego.cc/pages/delay/\" target=\"_blank\">帮助文档</a>",
          delayMs: {
            label: "延迟时间(毫秒)",
            desc: "支持数字和动态表达式，如：1000 或 ${metadata.delay}"
          },
          maxPendingMsgs: {
            label: "最大允许挂起消息的数量",
            desc: "如果启用覆盖模式，该参数失效"
          },
          overwrite: {
            label: "覆盖模式",
            desc: "如果启用，周期内只允许挂起一条消息，新消息会覆盖上一条消息"
          },
          periodInSeconds: {
            label: "延迟时间(秒) 弃用",
            desc: "使用 延迟时间(毫秒) 代替"
          },
          periodInSecondsPattern: {
            label: "延迟时间表达式(秒) 弃用",
            desc: "使用 延迟时间(毫秒) 代替"
          }
        },
        log: {
          label: "日志",
          icon: "/images/log.svg",
          desc: "<a href=\"https://rulego.cc/pages/log/\" target=\"_blank\">帮助文档</a>",
          jsScript: {
            label: "function String(msg: any, metadata: any, msgType: any, dataType: any) {",
            desc: "}"
          }
        },
        for: {
          label: "循环",
          icon: "/images/for.svg",
          desc: "<a href=\"https://rulego.cc/pages/for/\" target=\"_blank\">帮助文档</a>",
          range: {
            label: "迭代值表达式",
            desc: "例如:msg.items;1..3;如果空则遍历整个msg"
          },
          do: {
            label: "处理节点ID",
            desc: "处理链的起始节点ID",
            component: {
              type: "select",
              filterable: true,
              allowCreate: false,
              multiple: false,
              loadData: null,
              strategy: "firstAvailable"
            }
          },
          mode: {
            label: "执行模式",
            component: {
              type: "select",
              filterable: true,
              allowCreate: true,
              multiple: false,
              options: [{
                label: "同步不合并执行结果",
                value: 0
              }, {
                label: "同步合并执行结果",
                value: 1
              }, {
                label: "同步覆盖执行结果",
                value: 2
              }, {
                label: "异步不合并执行结果",
                value: 3
              }]
            }
          },
          nodeType: "group-node"
        },
        while: {
          label: "While循环",
          icon: "/images/while.svg",
          desc: "<a href=\"https://rulego.cc/pages/while/\" target=\"_blank\">帮助文档</a>",
          condition: {
            label: "循环条件",
            desc: "例如: msg.count==nil || msg.count< 5",
            rules: [{
              required: true,
              message: "该项是必须的"
            }],
            component: {
              type: "expr"
            }
          },
          do: {
            label: "处理节点",
            desc: "处理链的起始节点",
            rules: [{
              required: true,
              message: "该项是必须的"
            }],
            component: {
              type: "select",
              filterable: true,
              allowCreate: false,
              multiple: false,
              loadData: null,
              strategy: "firstAvailable"
            }
          },
          mode: {
            label: "执行模式",
            component: {
              type: "select",
              filterable: true,
              allowCreate: true,
              multiple: false,
              options: [{
                label: "不合并执行结果",
                value: 0
              }, {
                label: "合并执行结果",
                value: 1
              }, {
                label: "覆盖执行结果",
                value: 2
              }]
            }
          },
          nodeType: "group-node"
        },
        functions: {
          label: "函数",
          desc: "<a href=\"https://rulego.cc/pages/functions/\" target=\"_blank\">帮助文档</a>",
          functionName: {
            label: "函数名称",
            rules: [{
              required: true,
              message: "该项是必须的"
            }],
            desc: "",
            component: {
              type: "select",
              filterable: true,
              allowCreate: true,
              placeholder: "请选择或者输入函数名"
            }
          },
          param: {
            label: "函数入参",
            desc: "支持表达式取值进行替换，示例：${msg.value}、{\"name\":\"${msg.name}\",\"type\":\"admin\"}。如果空，则使用当前消息负荷作为参数",
            component: {
              type: "codeEditor"
            }
          }
        },
        cacheSet: {
          label: "缓存设置",
          icon: "/images/cache_set.svg",
          desc: "<a href=\"https://rulego.cc/pages/cache-set/\" target=\"_blank\">帮助文档</a>",
          items: {
            label: "缓存项",
            component: {
              type: "table",
              options: [{
                name: "level",
                label: "缓存级别",
                type: "string",
                rules: [{
                  required: true,
                  message: "该项是必须的"
                }],
                component: {
                  type: "select",
                  filterable: true,
                  allowCreate: false,
                  multiple: false,
                  options: [{
                    label: "规则链",
                    value: "chain"
                  }, {
                    label: "全局",
                    value: "global"
                  }]
                }
              }, {
                name: "key",
                label: "键",
                type: "string",
                desc: "可以使用 ${metadata.key} 读取元数据中的变量或者使用 ${msg.key} 读取消息负荷中的变量进行替换",
                rules: [{
                  required: true,
                  message: "该项是必须的"
                }]
              }, {
                name: "value",
                label: "值",
                type: "string",
                rules: [{
                  required: true,
                  message: "该项是必须的"
                }],
                desc: "可以使用 ${metadata.key} 读取元数据中的变量或者使用 ${msg.key} 读取消息负荷中的变量进行替换",
                component: {
                  type: "textarea"
                }
              }, {
                name: "ttl",
                label: "过期时间",
                type: "string",
                desc: "示例：1h(1小时) 1h30m(1小时30分钟) 10m(10分钟) 10s(10秒)，如果为空或者0，则表示永不过期"
              }]
            }
          }
        },
        cacheGet: {
          label: "缓存获取",
          icon: "/images/cache_get.svg",
          desc: "<a href=\"https://rulego.cc/pages/cache-get/\" target=\"_blank\">帮助文档</a>",
          keys: {
            label: "缓存键列表",
            component: {
              type: "table",
              options: [{
                name: "level",
                label: "缓存级别",
                type: "string",
                rules: [{
                  required: true,
                  message: "该项是必须的"
                }],
                component: {
                  type: "select",
                  filterable: true,
                  allowCreate: false,
                  multiple: false,
                  options: [{
                    label: "规则链",
                    value: "chain"
                  }, {
                    label: "全局",
                    value: "global"
                  }]
                }
              }, {
                name: "key",
                label: "键",
                type: "string",
                desc: "支持通配符，例如：test*，删除以 test 开头的项。可以使用 ${metadata.key} 读取元数据中的变量或者使用 ${msg.key} 读取消息负荷中的变量进行替换",
                rules: [{
                  required: true,
                  message: "该项是必须的"
                }]
              }]
            }
          },
          outputMode: {
            label: "输出模式",
            desc: "查询结果的输出模式",
            component: {
              type: "select",
              filterable: true,
              allowCreate: false,
              multiple: false,
              options: [{
                label: "合并到当前消息元数据",
                value: 0
              }, {
                label: "合并到当前消息负荷",
                value: 1
              }, {
                label: "覆盖原消息负荷",
                value: 2
              }]
            }
          },
          whenKeyNotFound: {
            label: "key未找到处理策略",
            desc: "当缓存key未找到时的处理方式",
            component: {
              type: "select",
              filterable: true,
              allowCreate: true,
              multiple: false,
              options: [{
                label: "默认行为",
                value: ""
              }, {
                label: "走失败链",
                value: "failure"
              }, {
                label: "走成功链",
                value: "success"
              }]
            }
          }
        },
        cacheDelete: {
          label: "缓存删除",
          icon: "/images/cache_delete.svg",
          desc: "<a href=\"https://rulego.cc/pages/cache-delete/\" target=\"_blank\">帮助文档</a>",
          keys: {
            label: "缓存键列表",
            component: {
              type: "table",
              options: [{
                name: "level",
                label: "缓存级别",
                type: "string",
                rules: [{
                  required: true,
                  message: "该项是必须的"
                }],
                component: {
                  type: "select",
                  filterable: true,
                  allowCreate: false,
                  multiple: false,
                  options: [{
                    label: "规则链",
                    value: "chain"
                  }, {
                    label: "全局",
                    value: "global"
                  }]
                }
              }, {
                name: "key",
                label: "键",
                type: "string",
                desc: "支持通配符，例如：test*，删除以 test 开头的项。可以使用 ${metadata.key} 读取元数据中的变量或者使用 ${msg.key} 读取消息负荷中的变量进行替换",
                rules: [{
                  required: true,
                  message: "该项是必须的"
                }]
              }]
            }
          }
        },
        dbClient: {
          label: "数据库",
          icon: "/images/db.svg",
          desc: "<a href=\"https://rulego.cc/pages/db-client/\" target=\"_blank\">帮助文档</a>",
          opType: {
            label: "SQL类型",
            desc: "可以为空，默认从SQL语句中获取",
            component: {
              type: "select",
              filterable: true,
              allowCreate: false,
              multiple: false,
              options: [{
                label: "自动",
                value: " "
              }, {
                label: "SELECT",
                value: "SELECT"
              }, {
                label: "INSERT",
                value: "INSERT"
              }, {
                label: "UPDATE",
                value: "UPDATE"
              }, {
                label: "DELETE",
                value: "DELETE"
              }, {
                label: "EXEC",
                value: "EXEC"
              }]
            }
          },
          sql: {
            label: "SQL语句",
            rules: [{
              required: true,
              message: "该项是必须的"
            }],
            desc: "可以使用 ${metadata.key} 或者 ${msg.key}变量，SQL参数允许使用 ? 占位符",
            component: {
              type: "textarea",
              rows: 4
            }
          },
          params: {
            label: "占位符参数列表",
            desc: "可以使用 ${metadata.key} 读取元数据中的变量或者使用 ${msg.key} 读取消息负荷中的变量进行替换"
          },
          getOne: {
            label: "返回一条记录",
            desc: "true=返回第一条记录"
          },
          poolSize: {
            label: "连接池大小",
            desc: ""
          },
          driverName: {
            label: "数据库驱动名称",
            rules: [{
              required: true,
              message: "该项是必须的"
            }],
            desc: "mysql或postgres，如需其他数据库类型需引入对应数据库驱动",
            component: {
              type: "select",
              filterable: true,
              allowCreate: true,
              multiple: false,
              options: [{
                label: "mysql",
                value: "mysql"
              }, {
                label: "postgres",
                value: "postgres"
              }]
            }
          },
          dsn: {
            ref: "primary",
            label: "数据库连接",
            rules: [{
              required: true,
              message: "该项是必须的"
            }],
            desc: "Mysql配置示例: username:password@tcp(127.0.0.1:3306)/db Postgres配置示例：postgres://username:password@127.0.0.1:5432/db?sslmode=disable",
            component: {
              type: "select",
              filterable: true,
              allowCreate: true,
              multiple: false
            }
          }
        },
        mqttClient: {
          label: "MQTT发布者",
          icon: "/images/mqtt.svg",
          desc: "<a href=\"https://rulego.cc/pages/mqtt-client/\" target=\"_blank\">帮助文档</a>",
          topic: {
            label: "发布主题",
            rules: [{
              required: true,
              message: "该项是必须的"
            }],
            desc: "可以使用 ${metadata.key} 读取元数据中的变量或者使用 ${msg.key} 读取消息负荷中的变量进行替换"
          },
          server: {
            ref: "primary",
            label: "MQTT 服务器地址",
            rules: [{
              required: true,
              message: "该项是必须的"
            }],
            desc: "示例: 127.0.0.1:1883 。允许选择连接池进行连接",
            component: {
              type: "select",
              filterable: true,
              allowCreate: true,
              multiple: false
            }
          },
          username: {
            label: "用户名",
            desc: ""
          },
          password: {
            label: "密码",
            desc: ""
          },
          maxReconnectInterval: {
            label: "重连间隔，单位秒",
            desc: ""
          },
          qos: {
            label: "QoS",
            desc: "服务质量等级: 0(最多一次), 1(至少一次), 2(恰好一次)"
          },
          clientId: {
            label: "客户端ID",
            desc: "空则随机生成"
          },
          cleanSession: {
            label: "清除会话",
            desc: "是否清除上一次会话状态"
          },
          caFile: {
            label: "证书颁发机构(CA)文件",
            desc: ""
          },
          certFile: {
            label: "证书文件",
            desc: ""
          },
          certKeyFile: {
            label: "证书密钥文件",
            desc: ""
          }
        },
        restApiCall: {
          label: "HTTP客户端",
          icon: "/images/rest.svg",
          desc: "<a href=\"https://rulego.cc/pages/rest-api-call/\" target=\"_blank\">帮助文档</a>",
          restEndpointUrlPattern: {
            label: "HTTP URL地址",
            rules: [{
              required: true,
              message: "该项是必须的"
            }],
            desc: "可以使用 ${metadata.key} 读取元数据中的变量或者使用 ${msg.key} 读取消息负荷中的变量进行替换"
          },
          requestMethod: {
            label: "请求方法",
            rules: [{
              required: true,
              message: "该项是必须的"
            }],
            component: {
              type: "select",
              filterable: true,
              allowCreate: false,
              multiple: false,
              options: [{
                label: "POST",
                value: "POST"
              }, {
                label: "GET",
                value: "GET"
              }, {
                label: "DELETE",
                value: "DELETE"
              }, {
                label: "PUT",
                value: "PUT"
              }, {
                label: "PATCH",
                value: "PATCH"
              }, {
                label: "HEAD",
                value: "HEAD"
              }]
            },
            desc: "POST/GET/DELETE/PUT/PATCH/HEAD"
          },
          withoutRequestBody: {
            label: "不传输请求体",
            desc: ""
          },
          headers: {
            label: "请求头",
            desc: "可以使用 ${metadata.key} 读取元数据中的变量或者使用 ${msg.key} 读取消息负荷中的变量进行替换"
          },
          body: {
            label: "请求体",
            desc: "支持表达式取值进行替换，示例：${msg.value}、{\"name\":\"${msg.name}\",\"type\":\"admin\"}。如果空，则传输当前节点消息",
            component: {
              type: "codeEditor"
            }
          },
          readTimeoutMs: {
            label: "超时，单位毫秒。默认:0",
            desc: "0代表不超时"
          },
          insecureSkipVerify: {
            label: "禁用证书验证",
            desc: "自签证书需要打开禁用证书验证"
          },
          maxParallelRequestsCount: {
            label: "最大并发大小",
            desc: "0代表不限制"
          },
          enableProxy: {
            label: "开启代理",
            desc: ""
          },
          useSystemProxyProperties: {
            label: "使用系统代理配置",
            desc: ""
          },
          proxyScheme: {
            label: "代理协议",
            component: {
              type: "select",
              filterable: true,
              allowCreate: false,
              multiple: false,
              options: [{
                label: "socks5",
                value: "socks5"
              }, {
                label: "http",
                value: "http"
              }, {
                label: "https",
                value: "https"
              }]
            },
            desc: ""
          },
          proxyHost: {
            label: "代理主机",
            desc: ""
          },
          proxyPort: {
            label: "代理端口",
            desc: ""
          },
          proxyUser: {
            label: "用户名",
            desc: ""
          },
          proxyPassword: {
            label: "密码",
            desc: ""
          }
        },
        sendEmail: {
          label: "发邮件",
          icon: "/images/email.svg",
          desc: "<a href=\"https://rulego.cc/pages/send-mail/\" target=\"_blank\">帮助文档</a>",
          smtpHost: {
            label: "SMTP 主机地址",
            rules: [{
              required: true,
              message: "该项是必须的"
            }],
            desc: ""
          },
          smtpPort: {
            label: "SMTP 主机端口",
            rules: [{
              required: true,
              message: "该项是必须的"
            }],
            desc: "默认25"
          },
          username: {
            label: "用户名",
            rules: [{
              required: true,
              message: "该项是必须的"
            }],
            desc: ""
          },
          password: {
            label: "授权码",
            rules: [{
              required: true,
              message: "该项是必须的"
            }],
            desc: ""
          },
          enableTls: {
            label: "是否开启TLS",
            desc: ""
          },
          email: {
            label: "邮件内容",
            desc: "",
            from: {
              label: "发件人邮箱",
              desc: "多个与`,`隔开"
            },
            to: {
              label: "收件人邮箱",
              desc: "多个与`,`隔开"
            },
            cc: {
              label: "抄送人邮箱",
              desc: "多个与`,`隔开"
            },
            bcc: {
              label: "密送人邮箱",
              desc: "多个与`,`隔开"
            },
            subject: {
              label: "邮件主题",
              desc: "可以使用 ${metadata.key} 读取元数据中的变量或者使用 ${msg.key} 读取消息负荷中的变量进行替换"
            },
            body: {
              label: "邮件内容",
              desc: "可以使用 ${metadata.key} 读取元数据中的变量或者使用 ${msg.key} 读取消息负荷中的变量进行替换"
            }
          },
          connectTimeout: {
            label: "连接超时,单位秒。默认:10",
            desc: ""
          }
        },
        ssh: {
          label: "SSH",
          icon: "/images/ssh.svg",
          desc: "<a href=\"https://rulego.cc/pages/ssh/\" target=\"_blank\">帮助文档</a>",
          host: {
            label: "ssh主机地址",
            rules: [{
              required: true,
              message: "该项是必须的"
            }],
            desc: ""
          },
          port: {
            label: "ssh主机端口",
            rules: [{
              required: true,
              message: "该项是必须的"
            }],
            desc: ""
          },
          username: {
            label: "ssh登录用户名",
            desc: ""
          },
          password: {
            label: "ssh登录密码",
            desc: ""
          },
          cmd: {
            label: "shell命令",
            rules: [{
              required: true,
              message: "该项是必须的"
            }],
            desc: "可以使用 ${metadata.key} 读取元数据中的变量或者使用 ${msg.key} 读取消息负荷中的变量进行替换"
          }
        },
        fieldFilter: {
          label: "字段过滤",
          desc: "<a href=\"https://rulego.cc/pages/field-filter/\" target=\"_blank\">帮助文档</a>",
          checkAllKeys: {
            label: "是否满足需要所有字段key存在",
            desc: "true=所有字段都必须存在(AND)，false=任一字段存在即可(OR)"
          },
          dataNames: {
            label: "msg data字段key",
            desc: "多个与逗号隔开"
          },
          metadataNames: {
            label: "metadata字段key",
            desc: "多个与逗号隔开"
          }
        },
        jsFilter: {
          label: "js过滤",
          icon: "/images/jsFilter.svg",
          desc: "<a href=\"https://rulego.cc/pages/js-filter/\" target=\"_blank\">帮助文档</a>",
          jsScript: {
            label: "function Filter(msg: any, metadata: any, msgType: any, dataType: any) {",
            desc: "}"
          }
        },
        jsSwitch: {
          label: "js路由",
          desc: "<a href=\"https://rulego.cc/pages/js-switch/\" target=\"_blank\">帮助文档</a>",
          jsScript: {
            label: "function Switch(msg: any, metadata: any, msgType: any, dataType: any) {",
            desc: "}"
          }
        },
        msgTypeSwitch: {
          label: "消息路由",
          icon: "/images/msgTypeSwitch.svg",
          desc: "<a href=\"https://rulego.cc/pages/msg-type-switch/\" target=\"_blank\">帮助文档</a>"
        },
        exprFilter: {
          label: "表达式过滤",
          icon: "/images/exp.svg",
          desc: "<ul><li>使用expr表达式过滤消息</li><li>通过`msg`变量访问消息体。例如 `msg.temperature`</li><li>通过`metadata`变量访问消息元数据。例如 `metadata.customerName`</li><li>通过`type`变量访问消息类型</li><li>通过`dataType`变量访问数据类型</li><a href=\"https://rulego.cc/pages/expr-filter/\" target=\"_blank\">帮助文档</a></ul>",
          expr: {
            label: "过滤表达式",
            desc: "例如:msg.temperature>50，返回值必须是布尔类型",
            component: {
              type: "expr"
            },
            rules: [{
              required: true,
              message: "过滤表达式是必须的"
            }]
          }
        },
        switch: {
          label: "条件分支",
          icon: "/images/msgTypeSwitch.svg",
          desc: "将消息按顺序匹配，仅执行第一条满足的后续链路；如果无任何匹配 Default 链<a href=\"https://rulego.cc/pages/switch/\" target=\"_blank\">帮助文档</a>",
          cases: {
            label: "条件列表",
            desc: "按顺序匹配条件，仅执行第一条满足的后续链路；若全部不满足则走 Default 链。",
            component: {
              type: "switchNode",
              caseType: "expr"
            }
          },
          relationTypeDynamics: true
        },
        inclusive: {
          label: "包容分支",
          icon: "/images/inclusive.svg",
          desc: "将消息同时路由到所有匹配的关系；如果无任何匹配，则路由到默认的Default关系。 <a href=\"https://rulego.cc/pages/inclusive/\" target=\"_blank\">帮助文档</a>",
          cases: {
            label: "条件列表",
            desc: "按顺序匹配条件，所有满足的条件都会独立执行后续链路；若全部不满足则走 Default 链。",
            component: {
              type: "switchNode",
              caseType: "expr"
            }
          },
          relationTypeDynamics: true
        },
        break: {
          label: "中断",
          icon: "/images/break.svg",
          desc: "中断 for 循环节点。<a href=\"https://rulego.cc/pages/break/\" target=\"_blank\">帮助文档</a>"
        },
        exprTransform: {
          label: "表达式转换",
          icon: "/images/exp.svg",
          desc: "<ul><li>使用expr表达式转换或者创建新的msg</li><li>通过`msg`变量访问消息体。例如 `msg.temperature`</li><li>通过`metadata`变量访问消息元数据。例如 `metadata.customerName`</li><li>通过`type`变量访问消息类型</li><li>通过`dataType`变量访问数据类型</li><a href=\"https://rulego.cc/pages/expr-transform/\" target=\"_blank\">帮助文档</a></ul>",
          expr: {
            label: "转换表达式",
            desc: "例如:msg.name。如果该字段有值则优先使用该字段。"
          },
          mapping: {
            label: "字段-表达式映射列表（创建新的Msg）",
            desc: "Key:字段名,Value:表达式。如果该字段有值，根据指定的字段和转换表达式创建新的Msg"
          }
        },
        metadataTransform: {
          label: "元数据转换",
          icon: "/images/metadata.svg",
          desc: "<ul><li>使用expr表达式转换或者创建新的元数据</li><li>通过`msg`变量访问消息体。例如 `msg.temperature`</li><li>通过`metadata`变量访问消息元数据。例如 `metadata.customerName`</li><li>通过`type`变量访问消息类型</li><li>通过`dataType`变量访问数据类型</li><a href=\"https://rulego.cc/pages/metadata-transform/\" target=\"_blank\">帮助文档</a></ul>",
          mapping: {
            label: "字段-表达式映射列表",
            desc: "Key:字段名,Value:转换表达式。如果不是表达式，使用单引号，如：'xx'"
          },
          isNew: {
            label: "是否创建新的元数据列表",
            desc: "true:创建新的元数据列表,false:更新对应的元数据key"
          }
        },
        jsTransform: {
          label: "js转换",
          desc: "<a href=\"https://rulego.cc/pages/js-transform/\" target=\"_blank\">帮助文档</a>",
          jsScript: {
            label: "function Transform(msg: any, metadata: any, msgType: any, dataType: any) {",
            desc: "}"
          }
        },
        net: {
          label: "TCP/UDP",
          icon: "/images/net.svg",
          desc: "<a href=\"https://rulego.cc/pages/net/\" target=\"_blank\">帮助文档</a>",
          protocol: {
            label: "协议",
            desc: "tcp/udp",
            rules: [{
              required: true,
              message: "协议是必须的"
            }],
            component: {
              type: "select",
              filterable: true,
              allowCreate: false,
              multiple: false,
              options: [{
                label: "TCP",
                value: "tcp"
              }, {
                label: "UDP",
                value: "udp"
              }]
            }
          },
          server: {
            ref: "primary",
            refCanvasEndpoints: ["endpoint/net"],
            label: "服务地址",
            rules: [{
              required: true,
              message: "服务地址是必须的"
            }],
            desc: "直接填地址（如 127.0.0.1:6335）拨号发送；或切「共享连接」选当前画布的 endpoint/net，按 target 寻址推送"
          },
          connectTimeout: {
            label: "连接超时，单位秒，默认60"
          },
          heartbeatInterval: {
            label: "心跳间隔，单位秒，0不发送心跳"
          },
          target: {
            label: "目标",
            desc: "仅 server 为 ref://（共享连接选画布 endpoint）时生效。填 IP / deviceId / *（广播）；支持 ${metadata.xxx}",
            component: {
              type: "input"
            },
            showWhenRef: true
          }
        },
        ws: {
          label: "WebSocket",
          server: {
            ref: "primary",
            refCanvasEndpoints: ["endpoint/ws"],
            label: "服务地址",
            rules: [{
              required: true,
              message: "服务地址是必须的"
            }],
            desc: "ws://host:port 拨号发送；或切「共享连接」选当前画布的 endpoint/ws，按 target 寻址推送"
          },
          target: {
            label: "目标",
            desc: "仅 ref:// 时生效。IP/deviceId/*（广播）；支持 ${metadata.xxx}",
            component: {
              type: "input"
            },
            showWhenRef: true
          },
          headers: {
            label: "请求头",
            desc: "握手 HTTP 头键值对（拨号模式），如 Authorization: Bearer xxx",
            component: {
              type: "map"
            }
          },
          subprotocol: {
            label: "子协议",
            desc: "Sec-WebSocket-Protocol（拨号模式）。选预设或自定义输入，留空不协商",
            component: {
              type: "select",
              filterable: true,
              allowCreate: true,
              options: [{
                label: "MQTT",
                value: "mqtt"
              }, {
                label: "OCPP 1.6",
                value: "ocpp1.6"
              }, {
                label: "OCPP 2.0",
                value: "ocpp2.0"
              }, {
                label: "STOMP",
                value: "v10.stomp"
              }, {
                label: "GraphQL WS",
                value: "graphql-transport-wase"
              }]
            }
          },
          connectTimeout: {
            label: "连接超时，单位秒，0默认"
          },
          insecureSkipVerify: {
            label: "跳过TLS验证",
            desc: "wss:// 自签证书场景，true 跳过证书校验（拨号模式）",
            component: {
              type: "Boolean"
            }
          },
          messageType: {
            label: "消息类型",
            desc: "text/binary（默认 text）",
            component: {
              type: "select",
              options: [{
                label: "text",
                value: "text"
              }, {
                label: "binary",
                value: "binary"
              }]
            }
          }
        },
        flow: {
          label: "子规则链",
          desc: "<a href=\"https://rulego.cc/pages/sub-rule-chain/\" target=\"_blank\">帮助文档</a>",
          targetId: {
            label: "规则链ID",
            desc: "",
            rules: [{
              required: true,
              message: "规则链ID是必须的"
            }],
            component: {
              type: "ruleChainSelector"
            }
          },
          extend: {
            label: "继承模式",
            desc: "如果开启，不合并子规则链输出关系和消息"
          }
        },
        ref: {
          label: "节点引用",
          icon: "/images/ref.svg",
          relationTypeAllowCreate: true,
          relationTypes: [{
            label: "成功",
            value: "Success"
          }, {
            label: "失败",
            value: "Failure"
          }, {
            label: "真",
            value: "True"
          }, {
            label: "假",
            value: "False"
          }],
          desc: "<a href=\"https://rulego.cc/pages/ref/\" target=\"_blank\">帮助文档</a>",
          targetId: {
            label: "引用节点",
            desc: "引用本规则链中的其他节点",
            rules: [{
              required: true,
              message: "引用节点是必须的"
            }],
            component: {
              type: "select",
              filterable: true,
              allowCreate: true,
              multiple: false,
              loadData: null
            }
          },
          tellChain: {
            label: "是否执行后续子链",
            desc: "True:执行整条子链，False:只执行引用节点"
          }
        },
        groupFilter: {
          label: "过滤器组",
          icon: "/images/groupFilter.svg",
          desc: "<a href=\"https://rulego.cc/pages/group-filter/\" target=\"_blank\">帮助文档</a>",
          allMatches: {
            label: "是否需要全匹配",
            desc: "true=所有过滤器都必须通过(AND)，false=任一通过即可(OR)"
          },
          nodeIds: {
            label: "组内节点ID列表",
            desc: "",
            component: {
              type: "select",
              filterable: true,
              allowCreate: false,
              multiple: true,
              loadData: null,
              strategy: "allNodes"
            }
          },
          timeout: {
            label: "组内执行超时，单位秒，默认0",
            desc: "默认0，代表不超时"
          },
          mergeToMap: {
            label: "结果合并到map",
            desc: "false: 结果为[]WrapperMsg列表; true: 结果合并为Map(JSON合并字段，其他以nodeId为key)"
          },
          nodeType: "group-node"
        },
        groupAction: {
          label: "节点组",
          desc: "<ul><li>异步执行多个节点，把所有节点结果合并，发送到下一个节点</li><li>如果匹配到指定数量节点都是指定关系类型，则把数据到`Success`链, 否则发到`Failure`链</li><a href=\"https://rulego.cc/pages/group-action/\" target=\"_blank\">帮助文档</a></ul>",
          icon: "/images/groupAction.svg",
          matchRelationType: {
            label: "匹配关系，默认Success",
            desc: ""
          },
          matchNum: {
            label: "匹配满足节点数量，默认0",
            desc: "默认0，表示所有节点都满足指定关系"
          },
          nodeIds: {
            label: "组内节点ID列表",
            desc: "",
            component: {
              type: "select",
              filterable: true,
              allowCreate: false,
              multiple: true,
              loadData: null,
              strategy: "allNodes"
            }
          },
          timeout: {
            label: "组内执行超时，单位秒，默认0",
            desc: "默认0，代表不超时"
          },
          mergeToMap: {
            label: "结果合并到map",
            desc: "false: 结果为[]WrapperMsg列表; true: 结果合并为Map(JSON合并字段，其他以nodeId为key)"
          },
          nodeType: "group-node"
        },
        iterator: {
          label: "迭代器",
          desc: "<ul><li>弃用，使用for组件代替</li><li>遍历msg或者msg中指定字段item值到下一个节点，遍历字段值必须是`数组`或者`{key:value}`类型</li><li>如果item满足jsScript，则会把item数据通过`True`链发到下一个节点，否则通过`False`链发到下一个节点</li><li>如果找不到指定字段、js脚本执行失败或者遍历的对象不是 `数组`或者`{key:value}`，则会把错误信息通过`Failure`链发到下一个节点</li><li>遍历结束后，通过`Success`链把原始msg发送到下一个节点</li><a href=\"https://rulego.cc/pages/iterator/\" target=\"_blank\">帮助文档</a></ul>",
          icon: "/images/iterator.svg",
          fieldName: {
            label: "遍历字段",
            desc: "如果空，遍历整个msg，支持嵌套方式获取msg字段值，例如items.value、items"
          },
          jsScript: {
            label: "function Filter(item: any,index: any,metadata: any) {",
            desc: "} 匹配item的js脚本，可选，如果空则遍历所有item"
          }
        },
        join: {
          label: "合并",
          desc: "<ul><li>合并多个异步节点执行结果</li><a href=\"https://rulego.cc/pages/join/\" target=\"_blank\">帮助文档</a></ul>",
          icon: "/images/join.svg",
          timeout: {
            label: "执行超时，单位秒，默认0",
            desc: "默认0，代表不超时"
          },
          mergeToMap: {
            label: "结果合并到map",
            desc: "false: 结果为[]WrapperMsg列表; true: 结果合并为Map(JSON合并字段，其他以nodeId为key)"
          }
        },
        fork: {
          label: "并行分支",
          desc: "<ul><li>把流分成多个并行执行的路径</li><a href=\"https://rulego.cc/pages/fork/\" target=\"_blank\">帮助文档</a></ul>",
          icon: "/images/fork.svg"
        },
        "text/template": {
          label: "模板转换",
          icon: "/images/template.svg",
          desc: "<a href=\"https://rulego.cc/pages/template/\" target=\"_blank\">帮助文档</a>",
          template: {
            label: "模板内容或者文件路径",
            desc: "如果是模板文件路径使用file:开头",
            component: {
              type: "codeEditor"
            }
          }
        },
        exec: {
          label: "命令行",
          icon: "/images/ssh.svg",
          desc: "<ul><li>只执行系统白名单的命令</li><a href=\"https://rulego.cc/pages/exec/\" target=\"_blank\">帮助文档</a></ul>",
          cmd: {
            label: "执行命令",
            desc: "",
            rules: [{
              required: true,
              message: "执行命令是必须的"
            }]
          },
          args: {
            label: "参数",
            desc: "可以使用 ${metadata.key} 读取元数据中的变量或者使用 ${msg.key} 读取消息负荷中的变量进行替换"
          },
          log: {
            label: "打印标准输出",
            desc: "true=将命令标准输出打印到调试日志"
          },
          replaceData: {
            label: "替换Data",
            desc: "把Data替换为标准输出，默认为false"
          }
        },
        "ci/exec": {
          label: "命令行",
          icon: "/images/ssh.svg",
          desc: "<ul><li>只执行系统白名单的命令</li></ul>",
          command: {
            label: "执行命令",
            desc: ""
          },
          args: {
            label: "参数",
            desc: "可以使用 ${metadata.key} 读取元数据中的变量或者使用 ${msg.key} 读取消息负荷中的变量进行替换"
          },
          log: {
            label: "打印标准输出",
            desc: ""
          },
          replaceData: {
            label: "替换Data",
            desc: "把Data替换为标准输出，默认为false"
          }
        },
        "ci/gitClone": {
          label: "Git拉取",
          icon: "/images/git.svg",
          desc: "<ul><li>git克隆或者拉取仓库代码</li><a href=\"https://rulego.cc/pages/ci-git-clone/\" target=\"_blank\">帮助文档</a></ul>",
          repository: {
            label: "仓库地址",
            desc: "示例:https://github.com/rulego/rulego.git"
          },
          directory: {
            label: "克隆到本地目录",
            desc: "默认取元数据中workDir值"
          },
          reference: {
            label: "引用名称",
            desc: "可以是分支名、标签名完整引用名。例如：refs/heads/main。默认取元数据中ref值"
          },
          authType: {
            label: "认证类型",
            desc: "可以是:ssh/password/token"
          },
          authUser: {
            label: "用户名",
            desc: ""
          },
          authPassword: {
            label: "密码或 token",
            desc: "密码或 token"
          },
          authPemFile: {
            label: "秘钥文件路径",
            desc: ""
          },
          proxyUrl: {
            label: "代理URL",
            desc: ""
          },
          proxyUsername: {
            label: "代理用户名",
            desc: ""
          },
          proxyPassword: {
            label: "代理密码",
            desc: ""
          }
        },
        "ci/gitPush": {
          label: "Git推送",
          icon: "/images/git-push.svg",
          desc: "<ul><li>git推送</li><a href=\"https://rulego.cc/pages/ci-git-push/\" target=\"_blank\">帮助文档</a></ul>",
          repository: {
            label: "仓库地址",
            desc: "示例:https://github.com/rulego/rulego.git"
          },
          directory: {
            label: "本地目录",
            desc: "默认取元数据中workDir值"
          },
          refSpecs: {
            label: "本地分支与远程分支映射关系",
            desc: "例如：refs/heads/your-branch:refs/heads/your-branch，多个映射关系与逗号隔开"
          },
          authType: {
            label: "认证类型",
            desc: "可以是:ssh/password/token"
          },
          authUser: {
            label: "用户名",
            desc: ""
          },
          authPassword: {
            label: "密码或 token",
            desc: "密码或 token"
          },
          authPemFile: {
            label: "秘钥文件路径",
            desc: ""
          },
          proxyUrl: {
            label: "代理地址",
            desc: ""
          },
          proxyUsername: {
            label: "代理用户名",
            desc: ""
          },
          proxyPassword: {
            label: "代理密码",
            desc: ""
          }
        },
        "ci/gitCommit": {
          label: "Git提交",
          icon: "/images/git-commit.svg",
          desc: "<ul><li>git提交，如果文件没变更则转发到失败链</li><a href=\"https://rulego.cc/pages/ci-git-commit/\" target=\"_blank\">帮助文档</a></ul>",
          directory: {
            label: "本地目录",
            desc: "默认取元数据中workDir值"
          },
          pattern: {
            label: "添加的文件匹配模式",
            desc: "必须当前工作区相对目录。例如：/example/*.go",
            rules: [{
              required: true,
              message: "添加的文件匹配模式是必须的"
            }]
          },
          message: {
            label: "Git提交",
            desc: "",
            rules: [{
              required: true,
              message: "提交消息是必须的"
            }]
          },
          signature: {
            label: "作者信息",
            desc: "",
            authorName: {
              label: "作者名称",
              desc: ""
            },
            authorEmail: {
              label: "作者邮箱",
              desc: ""
            }
          }
        },
        "ci/gitCreateTag": {
          label: "Git创建标签",
          icon: "/images/git-tag.svg",
          desc: "<ul><li>git提交，如果文件没变更则转发到失败链</li><a href=\"https://rulego.cc/pages/ci-git-create-tag/\" target=\"_blank\">帮助文档</a></ul>",
          directory: {
            label: "本地目录",
            desc: "默认取元数据中workDir值"
          },
          tag: {
            label: "标签名称",
            desc: "",
            rules: [{
              required: true,
              message: "标签名称是必须的"
            }]
          },
          message: {
            label: "标签消息",
            desc: "",
            rules: [{
              required: true,
              message: "标签消息是必须的"
            }]
          },
          signature: {
            label: "作者信息",
            desc: "",
            authorName: {
              label: "作者名称",
              desc: ""
            },
            authorEmail: {
              label: "作者邮箱",
              desc: ""
            }
          }
        },
        "ci/gitLog": {
          label: "获取Git日志",
          icon: "/images/git-log.svg",
          desc: "<ul><li>获取git提交日志</li><a href=\"https://rulego.cc/pages/ci-git-log/\" target=\"_blank\">帮助文档</a></ul>",
          directory: {
            label: "本地目录",
            desc: "允许通过变量${msg.xx}获取。默认取${metadata.workDir}值"
          },
          limit: {
            label: "最大日志数量",
            desc: "",
            rules: []
          },
          startTime: {
            label: "起始提交时间",
            desc: "允许通过变量${msg.xx}获取。yyyy-MM-dd或者yyyy-MM-dd HH:mm:ss 格式示例：2006-01-02 15:04:05"
          },
          endTime: {
            label: "结束提交时间",
            desc: "允许通过变量${msg.xx}获取。yyyy-MM-dd或者yyyy-MM-dd HH:mm:ss 格式示例：2006-01-02 15:04:05"
          }
        },
        "ci/ps": {
          label: "服务器指标",
          icon: "/images/ps.svg",
          desc: "用于监控服务器CPU、内存、磁盘等指标。<a href=\"https://rulego.cc/pages/ci-server-monitoring/\" target=\"_blank\">帮助文档</a>",
          options: {
            label: "指标列表",
            desc: "如果为空，则查询所有指标",
            component: {
              type: "select",
              filterable: true,
              allowCreate: true,
              multiple: true,
              options: [{
                label: "主机信息",
                value: "host/info"
              }, {
                label: "CPU信息",
                value: "cpu/info"
              }, {
                label: "虚拟内存信息",
                value: "mem/virtualMemory"
              }, {
                label: "交换内存信息",
                value: "mem/swapMemory"
              }, {
                label: "磁盘使用情况",
                value: "disk/usage"
              }, {
                label: "磁盘IO计数器信息",
                value: "disk/ioCounters"
              }, {
                label: "网络IO计数器信息",
                value: "net/ioCounters"
              }, {
                label: "网络接口信息",
                value: "net/interfaces"
              }],
              placeholder: "请选择查询指标"
            }
          }
        },
        "ai/llm": {
          label: "AI文本生成",
          icon: "/images/generate-text.svg",
          desc: "<ul><li>通过提示词生成文本</li><a href=\"https://rulego.cc/pages/llm/\" target=\"_blank\">帮助文档</a></ul>",
          url: {
            label: "API地址",
            desc: ""
          },
          key: {
            label: "授权秘钥",
            desc: ""
          },
          model: {
            label: "模型",
            desc: "允许手动输入模型",
            component: {
              type: "select",
              filterable: true,
              allowCreate: true,
              multiple: false,
              options: [{
                label: "DeepSeek-R1-Distill-Qwen-32B",
                value: "DeepSeek-R1-Distill-Qwen-32B"
              }, {
                label: "DeepSeek-R1",
                value: "DeepSeek-R1"
              }, {
                label: "Qwen2-7B-Instruct",
                value: "Qwen2-7B-Instruct"
              }, {
                label: "Qwen2-VL-72B",
                value: "Qwen2-VL-72B"
              }, {
                label: "o1-mini",
                value: "o1-mini"
              }, {
                label: "gpt-4o",
                value: "gpt-4o"
              }, {
                label: "gpt-4o-mini",
                value: "gpt-4o-mini"
              }]
            }
          },
          systemPrompt: {
            label: "系统提示",
            desc: "用于预先定义模型的基础行为框架和响应风格。可以使用${} 占位符变量",
            component: {
              type: "textarea"
            }
          },
          messages: {
            label: "上下文/用户消息列表",
            desc: "",
            rules: [{
              required: true,
              message: "该项是必须的"
            }],
            component: {
              type: "table",
              options: [{
                name: "role",
                label: "角色",
                type: "string",
                rules: [{
                  required: true,
                  message: "该项是必须的"
                }],
                component: {
                  type: "select",
                  multiple: false,
                  options: [{
                    label: "USER",
                    value: "user"
                  }, {
                    label: "ASSISTANT",
                    value: "assistant"
                  }]
                }
              }, {
                name: "content",
                label: "消息内容",
                type: "string",
                rules: [{
                  required: true,
                  message: "该项是必须的"
                }],
                desc: "USER角色：向模型提供指令、查询或任何基于文本的输入。 ASSISTANT角色：基于用户消息的模型回复",
                component: {
                  type: "textarea"
                }
              }]
            }
          },
          images: {
            label: "视觉",
            desc: "图像URL列表，大模型将根据图像内容的理解回答用户问题。该功能需要大模型api支持(Qwen2-VL-72B支持视觉)。可以使用${} 占位符变量"
          },
          params: {
            label: "大模型参数",
            desc: "",
            temperature: {
              label: "温度",
              desc: "采样温度控制输出的随机性。温度值在 [0.0, 2.0] 范围内，值越高，输出越随机和创造性；值越低，输出越稳定。",
              component: {
                type: "slider",
                showInput: true,
                showTooltip: true,
                min: 0,
                max: 2,
                step: 0.1
              }
            },
            topP: {
              label: "Top P",
              desc: "通过核心采样控制多样性：0.5表示考虑了一半的所有可能性加权选项。取值范围：[0.0, 1.0]",
              component: {
                type: "slider",
                showInput: true,
                showTooltip: true,
                min: 0,
                max: 1,
                step: 0.1
              }
            },
            presencePenalty: {
              label: "存在惩罚",
              desc: "对文本中已有的标记的对数概率施加惩罚",
              component: {
                type: "slider",
                showInput: true,
                showTooltip: true,
                min: 0,
                max: 1,
                step: 0.1
              }
            },
            frequencyPenalty: {
              label: "频率惩罚",
              desc: "对文本中出现的标记的对数概率施加惩罚。取值范围[0.0,1.0]",
              component: {
                type: "slider",
                showInput: true,
                showTooltip: true,
                min: 0,
                max: 1,
                step: 0.1
              }
            },
            maxTokens: {
              label: "最大输出长度",
              desc: "",
              component: {
                type: "input-number",
                min: 0,
                max: 1000000,
                step: 10
              }
            },
            stop: {
              label: "模型停止输出的标记",
              desc: "最多 4 个停止序列，模型生成到任一标记时停止",
              component: {
                type: "array"
              }
            },
            responseFormat: {
              label: "输出结果的格式",
              desc: "取值：text、json_object、json_schema。默认为 text。",
              component: {
                type: "select",
                multiple: false,
                options: [{
                  label: "text",
                  value: "text"
                }, {
                  label: "json_object",
                  value: "json_object"
                }, {
                  label: "json_schema",
                  value: "json_schema"
                }]
              }
            },
            jsonSchema: {
              label: "JSON Schema",
              desc: "",
              component: {
                type: "codeEditor"
              }
            },
            keepThink: {
              label: "是否保留输出思考过程",
              desc: "只对text响应格式生效"
            }
          }
        },
        "ai/agent": {
          label: "智能体",
          desc: "基于ReAct框架的AI智能体，支持调用工具和技能完成复杂任务",
          icon: "/images/llm.svg",
          relationTypes: [{
            label: "成功",
            value: "Success"
          }, {
            label: "失败",
            value: "Failure"
          }, {
            label: "流式",
            value: "Stream"
          }],
          groups: {
            reliability: {
              label: "可靠性",
              collapsed: true
            }
          },
          provider: {
            label: "AI服务商",
            desc: "选择AI服务提供商，自动填充API地址和模型列表"
          },
          url: {
            label: "API地址",
            desc: "API基础URL",
            type: "string",
            defaultValue: "https://api.openai.com/v1",
            rules: [{
              required: true,
              message: "API地址是必填项"
            }]
          },
          key: {
            label: "API密钥",
            desc: "API密钥",
            type: "string"
          },
          model: {
            label: "模型",
            desc: "允许手动输入模型",
            defaultValue: "gpt-4",
            component: {
              type: "select",
              filterable: true,
              allowCreate: true,
              multiple: false,
              options: [{
                label: "DeepSeek-R1-Distill-Qwen-32B",
                value: "DeepSeek-R1-Distill-Qwen-32B"
              }, {
                label: "DeepSeek-R1",
                value: "DeepSeek-R1"
              }, {
                label: "Qwen2-7B-Instruct",
                value: "Qwen2-7B-Instruct"
              }, {
                label: "Qwen2-VL-72B",
                value: "Qwen2-VL-72B"
              }, {
                label: "o1-mini",
                value: "o1-mini"
              }, {
                label: "gpt-4o",
                value: "gpt-4o"
              }, {
                label: "gpt-4o-mini",
                value: "gpt-4o-mini"
              }]
            }
          },
          systemPrompt: {
            label: "系统提示",
            desc: "用于预先定义模型的基础行为框架和响应风格。可以使用${} 占位符变量",
            component: {
              type: "textarea"
            }
          },
          messages: {
            label: "内置消息列表",
            desc: "预设的消息列表，当输入消息为非JSON格式或JSON中没有messages字段时自动使用。支持${}占位符变量。适用于定时任务触发、纯文本输入等场景",
            component: {
              type: "table",
              options: [{
                name: "role",
                label: "角色",
                type: "string",
                rules: [{
                  required: true,
                  message: "该项是必须的"
                }],
                component: {
                  type: "select",
                  multiple: false,
                  options: [{
                    label: "USER",
                    value: "user"
                  }, {
                    label: "ASSISTANT",
                    value: "assistant"
                  }]
                }
              }, {
                name: "content",
                label: "消息内容",
                type: "string",
                rules: [{
                  required: true,
                  message: "该项是必须的"
                }],
                desc: "USER角色：向模型提供指令、查询或任何基于文本的输入。 ASSISTANT角色：基于用户消息的模型回复",
                component: {
                  type: "textarea"
                }
              }]
            }
          },
          images: {
            label: "视觉",
            desc: "图像URL列表，大模型将根据图像内容的理解回答用户问题。该功能需要大模型api支持(Qwen2-VL-72B支持视觉)。可以使用${} 占位符变量"
          },
          params: {
            label: "大模型参数",
            desc: "",
            temperature: {
              label: "温度",
              desc: "采样温度控制输出的随机性。温度值在 [0.0, 2.0] 范围内，值越高，输出越随机和创造性；值越低，输出越稳定。",
              component: {
                type: "slider",
                showInput: true,
                showTooltip: true,
                min: 0,
                max: 2,
                step: 0.1
              },
              defaultValue: 0.7
            },
            topP: {
              label: "Top P",
              desc: "通过核心采样控制多样性：0.5表示考虑了一半的所有可能性加权选项。取值范围：[0.0, 1.0]",
              component: {
                type: "slider",
                showInput: true,
                showTooltip: true,
                min: 0,
                max: 1,
                step: 0.1
              }
            },
            presencePenalty: {
              label: "存在惩罚",
              desc: "对文本中已有的标记的对数概率施加惩罚",
              component: {
                type: "slider",
                showInput: true,
                showTooltip: true,
                min: 0,
                max: 1,
                step: 0.1
              }
            },
            frequencyPenalty: {
              label: "频率惩罚",
              desc: "对文本中出现的标记的对数概率施加惩罚。取值范围[0.0,1.0]",
              component: {
                type: "slider",
                showInput: true,
                showTooltip: true,
                min: 0,
                max: 1,
                step: 0.1
              }
            },
            maxTokens: {
              label: "最大输出长度",
              desc: "",
              component: {
                type: "input-number",
                min: 0,
                max: 1000000,
                step: 10
              }
            },
            stop: {
              label: "模型停止输出的标记",
              desc: "最多 4 个停止序列，模型生成到任一标记时停止",
              component: {
                type: "array"
              }
            },
            responseFormat: {
              label: "输出结果的格式",
              desc: "取值：text、json_object、json_schema。默认为 text。",
              component: {
                type: "select",
                multiple: false,
                options: [{
                  label: "text",
                  value: "text"
                }, {
                  label: "json_object",
                  value: "json_object"
                }, {
                  label: "json_schema",
                  value: "json_schema"
                }]
              }
            },
            jsonSchema: {
              label: "JSON Schema",
              desc: "",
              component: {
                type: "codeEditor"
              }
            },
            keepThink: {
              label: "是否保留输出思考过程",
              desc: "只对text响应格式生效",
              component: {
                type: "bool"
              }
            },
            extraFields: {
              label: "扩展字段",
              desc: "模型特定的额外参数，如 reasoning_effort、thinking.type。key 支持点路径",
              component: {
                type: "map"
              }
            }
          },
          tools: {
            label: "工具列表",
            desc: "配置大模型可调用的工具",
            component: {
              type: "tools"
            }
          },
          maxStep: {
            label: "最大迭代次数",
            desc: ""
          },
          maxToolOutputLength: {
            label: "工具输出最大长度",
            desc: "限制工具返回内容的最大字节数，超出将被截断，默认 50000"
          },
          maxRetries: {
            label: "最大重试次数",
            desc: "对 429/5xx/网络错误/超时自动重试，0 表示不重试",
            defaultValue: 3,
            group: "reliability"
          },
          streamRetryMode: {
            type: "string",
            label: "流式重试模式",
            desc: "off=仅探测窗口内重试（实时逐字输出）；full=完整缓冲重放（中途断流也能重试，首字较慢）",
            defaultValue: "off",
            group: "reliability",
            component: {
              type: "select",
              multiple: false,
              options: [{
                label: "关闭（默认，实时）",
                value: "off"
              }, {
                label: "完整重试（缓冲重放）",
                value: "full"
              }]
            }
          },
          failover: {
            type: "array",
            label: "故障转移端点",
            desc: "主端点重试耗尽后依次切换的备用端点（不配则不启用故障转移）",
            group: "reliability",
            component: {
              type: "table",
              options: [{
                name: "url",
                label: "备用 URL",
                type: "string",
                desc: "支持 ${global.models.providers.X.base_url}",
                rules: [{
                  required: true,
                  message: "备用 URL 必填"
                }]
              }, {
                name: "key",
                label: "API Key",
                type: "string",
                desc: "空=沿用主端点"
              }, {
                name: "model",
                label: "模型",
                type: "string",
                desc: "空=沿用主端点",
                component: {
                  type: "select",
                  filterable: true,
                  allowCreate: true
                }
              }, {
                name: "params",
                label: "模型参数",
                type: "struct",
                tableColumn: false,
                desc: "可选：覆盖主端点参数；不配则继承主",
                fields: [{
                  name: "temperature",
                  label: "温度",
                  type: "float32",
                  defaultValue: 0.7,
                  component: {
                    type: "slider",
                    min: 0,
                    max: 2,
                    step: 0.1
                  }
                }, {
                  name: "topP",
                  label: "Top P",
                  type: "float32",
                  defaultValue: 0.9,
                  component: {
                    type: "slider",
                    min: 0,
                    max: 1,
                    step: 0.1
                  }
                }, {
                  name: "presencePenalty",
                  label: "存在惩罚",
                  type: "float32",
                  defaultValue: 0.5,
                  component: {
                    type: "slider",
                    min: 0,
                    max: 1,
                    step: 0.1
                  }
                }, {
                  name: "frequencyPenalty",
                  label: "频率惩罚",
                  type: "float32",
                  defaultValue: 0.5,
                  component: {
                    type: "slider",
                    min: 0,
                    max: 1,
                    step: 0.1
                  }
                }, {
                  name: "maxTokens",
                  label: "最大长度",
                  type: "int",
                  defaultValue: 0,
                  component: {
                    type: "input-number",
                    min: 0
                  }
                }, {
                  name: "extraFields",
                  label: "扩展参数",
                  type: "object",
                  desc: "模型特定的额外参数，如 reasoning_effort、thinking.type。key 支持点路径",
                  component: {
                    type: "map"
                  }
                }]
              }]
            }
          },
          circuitCooldownSec: {
            type: "int",
            label: "熔断冷却秒数",
            desc: "熔断后跳过主端点的基础冷却时长（秒）。0=默认 60；主持续故障时探测冷却逐次翻倍，封顶 10 分钟",
            defaultValue: 60,
            group: "reliability",
            dependsOn: {
              field: "failover",
              notEmpty: true
            },
            component: {
              type: "input-number",
              min: 0,
              max: 3600
            }
          }
        },
        "ai/createImage": {
          label: "图像生成",
          desc: "调用 DALL-E 或兼容接口生成图像",
          icon: "/images/generate-image.svg",
          url: {
            label: "API地址",
            desc: "API基础URL",
            type: "string",
            defaultValue: "https://ai.gitee.com/v1"
          },
          key: {
            label: "API密钥",
            desc: "API密钥",
            type: "string"
          },
          model: {
            label: "模型名称",
            desc: "模型名称",
            type: "string",
            defaultValue: "dall-e-3"
          },
          prompt: {
            label: "提示词",
            desc: "图像生成的描述文本",
            type: "string",
            widget: "textarea",
            defaultValue: "A futuristic cityscape at sunset"
          },
          n: {
            label: "数量",
            desc: "生成图像的数量",
            type: "number",
            defaultValue: 1
          },
          size: {
            label: "尺寸",
            desc: "图像尺寸，如 1024x1024",
            type: "string",
            defaultValue: "1024x1024"
          },
          quality: {
            label: "质量",
            desc: "图像质量 (standard/hd)",
            type: "string",
            defaultValue: "standard"
          },
          style: {
            label: "风格",
            desc: "图像风格 (vivid/natural)",
            type: "string",
            defaultValue: "vivid"
          },
          response_format: {
            label: "响应格式",
            desc: "url 或 b64_json",
            type: "string",
            defaultValue: "url"
          }
        },
        "ai/intent": {
          label: "意图识别",
          desc: "基于大模型分析用户输入的意图，并路由到对应分支",
          icon: "/images/intent.svg",
          url: {
            label: "API地址",
            desc: "API基础URL",
            type: "string",
            defaultValue: "https://ai.gitee.com/v1"
          },
          key: {
            label: "API密钥",
            desc: "API密钥",
            type: "string"
          },
          model: {
            label: "模型",
            desc: "允许手动输入模型",
            defaultValue: "Qwen2.5-72B-Instruct",
            component: {
              type: "select",
              filterable: true,
              allowCreate: true,
              multiple: false,
              options: [{
                label: "DeepSeek-R1-Distill-Qwen-32B",
                value: "DeepSeek-R1-Distill-Qwen-32B"
              }, {
                label: "DeepSeek-R1",
                value: "DeepSeek-R1"
              }, {
                label: "Qwen2-7B-Instruct",
                value: "Qwen2-7B-Instruct"
              }, {
                label: "Qwen2.5-72B-Instruct",
                value: "Qwen2.5-72B-Instruct"
              }, {
                label: "gpt-4o",
                value: "gpt-4o"
              }, {
                label: "gpt-4o-mini",
                value: "gpt-4o-mini"
              }]
            }
          },
          input: {
            label: "用户输入表达式",
            desc: "提取用户输入的模板表达式，支持${msg.key}和${metadata.key}，为空时使用消息体数据",
            type: "string"
          },
          intents: {
            label: "意图列表",
            desc: "预定义的意图配置，与意图文件路径二选一，优先使用此项",
            component: {
              type: "table",
              options: [{
                name: "name",
                label: "意图名称",
                type: "string",
                rules: [{
                  required: true,
                  message: "该项是必须的"
                }],
                desc: "意图标识，同时作为路由连接类型"
              }, {
                name: "description",
                label: "意图描述",
                type: "string",
                rules: [{
                  required: true,
                  message: "该项是必须的"
                }],
                desc: "描述意图的含义，帮助模型识别",
                component: {
                  type: "textarea"
                }
              }]
            }
          },
          defaultIntent: {
            label: "默认意图",
            desc: "无法识别时返回的意图，对应路由连接中的连接类型",
            type: "string",
            defaultValue: "default"
          },
          systemPrompt: {
            label: "系统提示",
            desc: "自定义意图识别提示词，为空时使用内置默认提示词。支持${include()}引用文件",
            component: {
              type: "textarea"
            }
          },
          temperature: {
            label: "温度",
            desc: "采样温度，值越低输出越稳定，适合分类任务",
            component: {
              type: "slider",
              showInput: true,
              showTooltip: true,
              min: 0,
              max: 2,
              step: 0.1
            },
            defaultValue: 0.1
          },
          maxTokens: {
            label: "最大输出长度",
            desc: "意图识别响应的最大token数，0表示使用模型默认值",
            component: {
              type: "input-number",
              min: 0,
              max: 1000,
              step: 10
            },
            defaultValue: 0
          }
        },
        "ai/localIntent": {
          label: "本地意图识别",
          desc: "基于嵌入向量的本地意图分类，无需调用LLM，通过语义相似度匹配意图",
          icon: "/images/intent.svg",
          relationTypes: [{
            label: "成功",
            value: "Success"
          }, {
            label: "失败",
            value: "Failure"
          }],
          provider: {
            label: "AI服务商",
            desc: "选择嵌入模型服务商，自动填充API地址和模型列表",
            providerType: "embedding"
          },
          url: {
            label: "API地址",
            desc: "嵌入模型API地址",
            type: "string",
            rules: [{
              required: true,
              message: "API地址是必填项"
            }]
          },
          key: {
            label: "API密钥",
            desc: "嵌入模型API密钥",
            type: "string"
          },
          model: {
            label: "嵌入模型",
            desc: "嵌入模型名称",
            component: {
              type: "select",
              filterable: true,
              allowCreate: true,
              options: []
            }
          },
          input: {
            label: "用户输入表达式",
            desc: "提取用户输入的模板表达式，支持${msg.key}和${metadata.key}，为空时使用消息体数据",
            type: "string"
          },
          intents: {
            label: "意图列表",
            desc: "预定义的意图配置，与意图文件路径二选一，优先使用此项",
            component: {
              type: "table",
              options: [{
                name: "name",
                label: "意图名称",
                type: "string",
                rules: [{
                  required: true,
                  message: "该项是必须的"
                }],
                desc: "意图标识，同时作为路由连接类型"
              }, {
                name: "description",
                label: "意图描述",
                type: "string",
                rules: [{
                  required: true,
                  message: "该项是必须的"
                }],
                desc: "描述意图的含义，用于语义匹配",
                component: {
                  type: "textarea"
                }
              }, {
                name: "examples",
                label: "示例语句",
                type: "array",
                desc: "该意图的典型示例语句列表，建议3-10条"
              }]
            }
          },
          intentsFile: {
            label: "意图文件路径",
            desc: "外部意图配置文件路径，支持 YAML 和 JSON 格式，与意图列表二选一",
            type: "string"
          },
          threshold: {
            label: "相似度阈值",
            desc: "最低匹配相似度阈值，低于该值时使用默认意图",
            type: "number",
            defaultValue: 0.65
          },
          minGap: {
            label: "最小置信度差值",
            desc: "最高分与第二高分的最小差值，低于该值时使用默认意图",
            type: "number",
            defaultValue: 0.05
          },
          defaultIntent: {
            label: "默认意图",
            desc: "无法识别时返回的意图，对应路由连接中的连接类型",
            type: "string",
            defaultValue: "Default"
          }
        },
        "ai/mcpClient": {
          label: "MCP 客户端",
          desc: "连接远程 MCP 服务器，调用指定的 MCP 工具并将结果写入消息体",
          icon: "/images/mcp_client.svg",
          relationTypes: [{
            label: "成功",
            value: "Success"
          }, {
            label: "失败",
            value: "Failure"
          }],
          server: {
            label: "MCP服务器",
            desc: "MCP 服务器地址，支持 HTTP URL（如 http://localhost:8080/mcp）或 stdio 命令（如 python server.py）",
            type: "string",
            rules: [{
              required: true,
              message: "MCP服务器地址是必填项"
            }]
          },
          toolName: {
            label: "工具名称",
            desc: "调用的远程 MCP 工具名称，支持 ${msg.xxx}、${metadata.xxx} 表达式动态指定。为空时从消息 metadata 的 mcpToolName 获取",
            type: "string"
          },
          args: {
            label: "工具参数",
            desc: "工具参数 JSON 模板，支持 ${msg.xxx}、${metadata.xxx} 表达式。为空时使用消息体 JSON 作为参数",
            type: "string",
            component: {
              type: "codeEditor"
            }
          },
          toolFilter: {
            label: "工具过滤",
            desc: "ToolProvider 注册时的工具名称过滤器，空表示全部工具，支持 * 通配。仅影响 agent 的 self 模式",
            type: "json",
            defaultValue: []
          }
        },
        "ai/transform/documentLoader": {
          label: "文档加载器",
          desc: "加载文件、URL或S3文档",
          icon: "/images/document.svg",
          sourceType: {
            label: "源类型",
            desc: "file, url, s3, direct",
            type: "string",
            defaultValue: "file"
          },
          basePath: {
            label: "基础路径",
            desc: "文件加载的基础路径",
            type: "string"
          },
          supportedTypes: {
            label: "支持类型",
            desc: "支持的文件扩展名列表",
            type: "json",
            defaultValue: []
          },
          recursiveLoad: {
            label: "递归加载",
            desc: "是否递归加载子目录",
            type: "boolean",
            defaultValue: false
          }
        },
        "ai/transform/textChunker": {
          label: "文本分块器",
          desc: "将长文档分割为小块",
          icon: "/images/text_chunker.svg",
          chunkStrategy: {
            label: "分块策略",
            desc: "text, markdown, code",
            type: "string",
            defaultValue: "text"
          },
          chunkSize: {
            label: "分块大小",
            desc: "每个分块的字符数",
            type: "number",
            defaultValue: 1000
          },
          chunkOverlap: {
            label: "重叠大小",
            desc: "分块间的重叠字符数",
            type: "number",
            defaultValue: 200
          },
          separators: {
            label: "分隔符",
            desc: "用于分割的字符列表",
            type: "json",
            defaultValue: []
          }
        },
        "ai/embedding/openai": {
          label: "OpenAI 嵌入",
          desc: "使用OpenAI模型生成文本向量",
          url: {
            label: "API地址",
            desc: "API基础URL",
            type: "string",
            defaultValue: "https://api.openai.com/v1/embeddings"
          },
          apiKey: {
            label: "API密钥",
            desc: "API密钥",
            type: "string"
          },
          model: {
            label: "模型名称",
            desc: "嵌入模型名称",
            type: "string",
            defaultValue: "text-embedding-ada-002"
          },
          batchSize: {
            label: "批量大小",
            desc: "单次处理的文本数量",
            type: "number",
            defaultValue: 100
          }
        },
        "ai/indexer/milvus": {
          label: "Milvus 索引",
          desc: "将向量数据写入Milvus数据库",
          icon: "/images/indexer.svg",
          address: {
            label: "地址",
            desc: "Milvus服务器地址",
            type: "string",
            defaultValue: "localhost:19530"
          },
          collectionName: {
            label: "集合名称",
            desc: "Milvus集合名称",
            type: "string"
          },
          embedding: {
            label: "嵌入配置",
            desc: "嵌入模型配置",
            type: "struct",
            fields: [{
              name: "enabled",
              label: "是否启用",
              type: "boolean",
              defaultValue: true
            }, {
              name: "url",
              label: "API地址",
              type: "string"
            }, {
              name: "apiKey",
              label: "API密钥",
              type: "string"
            }, {
              name: "model",
              label: "模型名称",
              type: "string"
            }]
          }
        },
        "ai/indexer/redis": {
          label: "Redis 索引",
          desc: "将向量数据写入Redis数据库",
          icon: "/images/indexer.svg",
          redis: {
            label: "Redis配置",
            desc: "Redis连接配置",
            type: "struct",
            fields: [{
              name: "server",
              label: "服务器地址",
              type: "string",
              defaultValue: "127.0.0.1:6379"
            }, {
              name: "password",
              label: "密码",
              type: "string"
            }, {
              name: "db",
              label: "数据库编号",
              type: "number",
              defaultValue: 0
            }, {
              name: "poolSize",
              label: "连接池大小",
              type: "number",
              defaultValue: 10
            }, {
              name: "maxRetries",
              label: "最大重试次数",
              type: "number",
              defaultValue: 3
            }]
          },
          knowledgeType: {
            label: "知识类型",
            desc: "知识库类型标识，用于分类，支持模板变量",
            type: "string",
            defaultValue: "general"
          },
          indexName: {
            label: "索引名称",
            desc: "向量索引名称，支持模板变量",
            type: "string",
            defaultValue: "knowledge_index"
          },
          vectorField: {
            label: "向量字段",
            desc: "向量字段名称",
            type: "string",
            defaultValue: "content_vector"
          },
          dimensions: {
            label: "向量维度",
            desc: "向量维度，如 OpenAI 通常为 1536",
            type: "number",
            defaultValue: 1536
          },
          distanceType: {
            label: "距离类型",
            desc: "距离计算类型",
            component: {
              type: "select",
              options: [{
                label: "COSINE",
                value: "COSINE"
              }, {
                label: "L2",
                value: "L2"
              }, {
                label: "IP",
                value: "IP"
              }]
            },
            defaultValue: "COSINE"
          },
          vectorType: {
            label: "向量类型",
            desc: "向量数据类型",
            component: {
              type: "select",
              options: [{
                label: "FLOAT32",
                value: "FLOAT32"
              }, {
                label: "FLOAT64",
                value: "FLOAT64"
              }]
            },
            defaultValue: "FLOAT32"
          },
          keyPrefix: {
            label: "键前缀",
            desc: "Redis 键前缀，支持模板变量",
            type: "string",
            defaultValue: "knowledge:"
          },
          key: {
            label: "键表达式",
            desc: "动态键表达式，支持模板变量",
            type: "string",
            defaultValue: "${keyPrefix}${id}"
          },
          embedding: {
            label: "嵌入配置",
            desc: "内置向量化配置",
            type: "struct",
            fields: [{
              name: "enabled",
              label: "是否启用",
              type: "boolean",
              defaultValue: true
            }, {
              name: "url",
              label: "API地址",
              type: "string",
              defaultValue: "https://ai.gitee.com/v1/embeddings"
            }, {
              name: "apiKey",
              label: "API密钥",
              type: "string"
            }, {
              name: "model",
              label: "模型名称",
              type: "string",
              defaultValue: "Qwen3-Embedding-8B"
            }, {
              name: "enableRetry",
              label: "启用重试",
              type: "boolean",
              defaultValue: true
            }, {
              name: "retryCount",
              label: "重试次数",
              type: "number",
              defaultValue: 3
            }, {
              name: "retryInterval",
              label: "重试间隔(ms)",
              type: "number",
              defaultValue: 1000
            }]
          },
          advanced: {
            label: "高级配置",
            desc: "HNSW算法及存储选项",
            type: "struct",
            fields: [{
              name: "initialCapacity",
              label: "初始容量",
              type: "number",
              defaultValue: 1000
            }, {
              name: "m",
              label: "HNSW M参数",
              type: "number",
              defaultValue: 16
            }, {
              name: "efConstruction",
              label: "EfConstruction",
              type: "number",
              defaultValue: 200
            }, {
              name: "efRuntime",
              label: "EfRuntime",
              type: "number",
              defaultValue: 10
            }, {
              name: "metadataFields",
              label: "元数据字段",
              type: "json",
              defaultValue: ["text", "source", "timestamp", "knowledge_type"]
            }, {
              name: "textFields",
              label: "文本字段",
              type: "json",
              defaultValue: ["text", "content"]
            }, {
              name: "autoCreateID",
              label: "自动创建ID",
              type: "boolean",
              defaultValue: true
            }]
          }
        },
        "ai/retriever/milvus": {
          label: "Milvus 检索",
          desc: "从Milvus数据库检索向量数据",
          icon: "/images/retriever.svg",
          address: {
            label: "地址",
            desc: "Milvus服务器地址",
            type: "string",
            defaultValue: "localhost:19530"
          },
          collectionName: {
            label: "集合名称",
            desc: "Milvus集合名称",
            type: "string"
          },
          topK: {
            label: "TopK",
            desc: "返回的最相似结果数量",
            type: "number",
            defaultValue: 5
          },
          embedding: {
            label: "嵌入配置",
            desc: "嵌入模型配置",
            type: "struct",
            fields: [{
              name: "enabled",
              label: "是否启用",
              type: "boolean",
              defaultValue: true
            }, {
              name: "url",
              label: "API地址",
              type: "string"
            }, {
              name: "apiKey",
              label: "API密钥",
              type: "string"
            }, {
              name: "model",
              label: "模型名称",
              type: "string"
            }]
          }
        },
        "ai/retriever/redis": {
          label: "Redis 检索",
          desc: "从Redis数据库检索向量数据",
          icon: "/images/retriever.svg",
          redis: {
            label: "Redis配置",
            desc: "Redis连接配置",
            type: "struct",
            fields: [{
              name: "server",
              label: "服务器地址",
              type: "string",
              defaultValue: "127.0.0.1:6379"
            }, {
              name: "password",
              label: "密码",
              type: "string"
            }, {
              name: "db",
              label: "数据库编号",
              type: "number",
              defaultValue: 0
            }, {
              name: "poolSize",
              label: "连接池大小",
              type: "number",
              defaultValue: 10
            }, {
              name: "maxRetries",
              label: "最大重试次数",
              type: "number",
              defaultValue: 3
            }]
          },
          knowledgeType: {
            label: "知识类型",
            desc: "知识库类型标识，用于过滤，支持模板变量",
            type: "string",
            defaultValue: "general"
          },
          indexName: {
            label: "索引名称",
            desc: "向量索引名称，支持模板变量",
            type: "string",
            defaultValue: "knowledge_index"
          },
          vectorField: {
            label: "向量字段",
            desc: "向量字段名称",
            type: "string",
            defaultValue: "content_vector"
          },
          topK: {
            label: "TopK",
            desc: "返回的结果数量",
            type: "number",
            defaultValue: 10
          },
          distanceType: {
            label: "距离类型",
            desc: "距离计算类型",
            component: {
              type: "select",
              options: [{
                label: "COSINE",
                value: "COSINE"
              }, {
                label: "L2",
                value: "L2"
              }, {
                label: "IP",
                value: "IP"
              }]
            },
            defaultValue: "COSINE"
          },
          vectorType: {
            label: "向量类型",
            desc: "向量数据类型",
            component: {
              type: "select",
              options: [{
                label: "FLOAT32",
                value: "FLOAT32"
              }, {
                label: "FLOAT64",
                value: "FLOAT64"
              }]
            },
            defaultValue: "FLOAT32"
          },
          keyPrefix: {
            label: "键前缀",
            desc: "Redis 键前缀，支持模板变量",
            type: "string",
            defaultValue: "knowledge:"
          },
          queryField: {
            label: "查询字段",
            desc: "查询文本在消息中的字段名称，支持模板变量",
            type: "string",
            defaultValue: "query"
          },
          embedding: {
            label: "嵌入配置",
            desc: "内置向量化配置",
            type: "struct",
            fields: [{
              name: "enabled",
              label: "是否启用",
              type: "boolean",
              defaultValue: true
            }, {
              name: "url",
              label: "API地址",
              type: "string",
              defaultValue: "https://ai.gitee.com/v1/embeddings"
            }, {
              name: "apiKey",
              label: "API密钥",
              type: "string"
            }, {
              name: "model",
              label: "模型名称",
              type: "string",
              defaultValue: "Qwen3-Embedding-8B"
            }, {
              name: "enableRetry",
              label: "启用重试",
              type: "boolean",
              defaultValue: true
            }, {
              name: "retryCount",
              label: "重试次数",
              type: "number",
              defaultValue: 3
            }, {
              name: "retryInterval",
              label: "重试间隔(ms)",
              type: "number",
              defaultValue: 1000
            }]
          },
          advanced: {
            label: "高级配置",
            desc: "检索高级选项",
            type: "struct",
            fields: [{
              name: "efRuntime",
              label: "EfRuntime",
              type: "number",
              defaultValue: 10
            }, {
              name: "filters",
              label: "过滤条件",
              type: "map"
            }]
          }
        }
      }
    },
    Input: "输入",
    "Input node already exists": "输入节点只能存在一个",
    relationTypes: {
      Success: "成功",
      Failure: "失败",
      Filtered: "过滤",
      True: "真",
      False: "假",
      window_event: "窗口事件",
      stream_event: "流事件"
    }
  },
  valueMap: DynamicValue = new Map(itemList.map(function (entryItem?: DynamicValue) {
    return [entryItem.type, entryItem];
  })),
  selectedValue: DynamicValue = categoryRecord.component && categoryRecord.component.nodes || {},
  selectedValueSecondary: DynamicValue = categoryRecord.component && categoryRecord.component.endpoints || {},
  dataBitsRecord: DynamicValue = {
    dataBits: [5, 6, 7, 8],
    stopBits: ["1", "1.5", "2"],
    parity: [{
      label: "N - None",
      value: "N"
    }, {
      label: "O - Odd",
      value: "O"
    }, {
      label: "E - Even",
      value: "E"
    }, {
      label: "M - Mark",
      value: "M"
    }, {
      label: "S - Space",
      value: "S"
    }]
  },
  computedValue: DynamicValue = mergeRecords(mergeRecords({}, dataBitsRecord), {}, {
    splitType: ["char", "timeout", "fixed"],
    dataType: ["text", "binary", "hex", "base64"]
  }),
  valueSet: DynamicValue = new Set(["groupAction.matchRelationType", "x/serialControl.action"]),
  groupActionRecord: DynamicValue = {
    groupAction: {
      matchRelationType: ["Success", "Failure", "True", "False"]
    },
    mqttClient: {
      qos: [0, 1, 2]
    },
    "endpoint/mqtt": {
      qos: [0, 1, 2]
    },
    "endpoint/rabbitmq": {
      exchangeType: ["direct", "topic", "fanout", "headers"]
    },
    "x/fileRead": {
      dataType: ["text", "base64"]
    },
    "x/mongodbClient": {
      opType: ["INSERT", "UPDATE", "DELETE", "QUERY"]
    },
    "x/otel": {
      protocol: ["HTTP", "GRPC"]
    },
    "x/rabbitmqClient": {
      exchangeType: ["direct", "fanout", "topic"]
    },
    "x/wukongimSender": {
      channelType: [{
        label: "1 - Personal",
        value: "1"
      }, {
        label: "2 - Group",
        value: "2"
      }, {
        label: "3 - Customer service",
        value: "3"
      }]
    },
    "x/receiveEmail": {
      "fetch.contentType": ["full", "headers", "body"],
      "postAction.action": ["none", "markRead", "move", "delete"]
    },
    "ai/createImage": {
      response_format: ["url", "b64_json"],
      quality: ["standard", "hd"],
      style: ["vivid", "natural"]
    },
    "ci/gitClone": {
      authType: ["ssh", "password", "token"]
    },
    "ci/gitPush": {
      authType: ["ssh", "password", "token"]
    },
    "x/kafkaProducer": {
      "sasl.mechanism": ["PLAIN", "SCRAM-SHA-256", "SCRAM-SHA-512"]
    },
    "x/modbus": {
      cmd: ["ReadCoils", "ReadCoil", "ReadDiscreteInputs", "ReadDiscreteInput", "ReadRegisters", "ReadRegister", "ReadUint32s", "ReadUint32", "ReadFloat32s", "ReadFloat32", "ReadUint64s", "ReadUint64", "ReadFloat64s", "ReadFloat64", "ReadBytes", "ReadRawBytes", "WriteCoil", "WriteCoils", "WriteRegister", "WriteRegisters", "WriteUint32", "WriteUint32s", "WriteFloat32", "WriteFloat32s", "WriteUint64", "WriteUint64s", "WriteFloat64", "WriteFloat64s", "WriteBytes", "WriteRawBytes"],
      regType: [{
        label: "0 - Holding",
        value: "0"
      }, {
        label: "1 - Input",
        value: "1"
      }],
      "rtuConfig.dataBits": [5, 6, 7, 8],
      "rtuConfig.parity": [{
        label: "0 - None",
        value: 0
      }, {
        label: "1 - Odd",
        value: 1
      }, {
        label: "2 - Even",
        value: 2
      }],
      "rtuConfig.stopBits": [1, 2],
      "encodingConfig.endianness": [{
        label: "1 - Big Endian",
        value: 1
      }, {
        label: "2 - Little Endian",
        value: 2
      }],
      "encodingConfig.wordOrder": [{
        label: "1 - High Word First",
        value: 1
      }, {
        label: "2 - Low Word First",
        value: 2
      }]
    },
    "x/serialControl": mergeRecords(mergeRecords({}, dataBitsRecord), {}, {
      action: ["open", "close", "dtr=1", "dtr=0", "rts=1", "rts=0", "flush", "flush_in", "flush_out"]
    }),
    "x/serialIn": computedValue,
    "x/serialOut": mergeRecords(mergeRecords({}, dataBitsRecord), {}, {
      dataType: ["text", "hex", "base64"]
    }),
    "x/serialRequest": computedValue
  };
export { aiToolsRecord, itemListSecondary, itemListTertiary, itemListQuaternary, categoryRecord, valueMap, selectedValue, selectedValueSecondary, dataBitsRecord, computedValue, valueSet, groupActionRecord };
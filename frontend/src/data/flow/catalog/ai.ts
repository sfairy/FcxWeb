// Flow component definitions: ai category group.
export const items: DynamicValue = [
{
  type: "ai/createImage",
  category: "github.com/rulego/rulego-components-ai/action",
  fields: [{
    name: "url",
    type: "string",
    defaultValue: "https://ai.gitee.com/v1",
    label: "API URL",
    desc: "Image generation API base URL. Supports OpenAI-compatible endpoints",
    validate: "",
    rules: [{
      message: "This field is required",
      required: true
    }],
    fields: null,
    component: null,
    required: false
  }, {
    name: "key",
    type: "string",
    defaultValue: "",
    label: "API Key",
    desc: "API key for authentication",
    validate: "",
    rules: [{
      message: "This field is required",
      required: true
    }],
    fields: null,
    component: null,
    required: false
  }, {
    name: "model",
    type: "string",
    defaultValue: "dall-e-3",
    label: "Model",
    desc: "Model name, e.g. dall-e-3",
    validate: "",
    rules: [{
      message: "This field is required",
      required: true
    }],
    fields: null,
    component: null,
    required: false
  }, {
    name: "prompt",
    type: "string",
    defaultValue: "A futuristic cityscape at sunset",
    label: "Prompt",
    desc: "Image generation prompt. Supports ${} placeholder variables",
    validate: "",
    rules: [{
      message: "This field is required",
      required: true
    }],
    fields: null,
    component: null,
    required: false
  }, {
    name: "n",
    type: "int",
    defaultValue: 1,
    label: "Number of Images",
    desc: "Number of images to generate. Default is 1",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "response_format",
    type: "string",
    defaultValue: "url",
    label: "Response Format",
    desc: "Response format: url or b64_json. Default is url",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "quality",
    type: "string",
    defaultValue: "standard",
    label: "Quality",
    desc: "Image quality: hd or standard. Default is standard",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "size",
    type: "string",
    defaultValue: "1024x1024",
    label: "Size",
    desc: "Image size, e.g. 256x256, 512x512, 1024x1024, 1792x1024, 1024x1792",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "style",
    type: "string",
    defaultValue: "vivid",
    label: "Style",
    desc: "Image style: vivid or natural. Default is vivid",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }],
  label: "GenerateImageNode",
  desc: "Generate images using an AI model via image generation API. Supports configurable prompt, size, quality, and style. Routes image URLs or base64 data to Success/Failure chain.",
  icon: "",
  relationTypes: ["Success", "Failure"],
  disabled: false,
  version: "",
  componentKind: "nc"
},
{
  type: "ai/llm",
  category: "github.com/rulego/rulego-components-ai/action",
  fields: [{
    name: "url",
    type: "string",
    defaultValue: "https://ai.gitee.com/v1",
    label: "API URL",
    desc: "LLM API base URL. Supports OpenAI-compatible endpoints",
    validate: "",
    rules: [{
      message: "This field is required",
      required: true
    }],
    fields: null,
    component: null,
    required: false
  }, {
    name: "key",
    type: "string",
    defaultValue: "",
    label: "API Key",
    desc: "API key for authentication",
    validate: "",
    rules: [{
      message: "This field is required",
      required: true
    }],
    fields: null,
    component: null,
    required: false
  }, {
    name: "model",
    type: "string",
    defaultValue: "o1-mini",
    label: "Model",
    desc: "Model name, e.g. gpt-4o, o1-mini",
    validate: "",
    rules: [{
      message: "This field is required",
      required: true
    }],
    fields: null,
    component: null,
    required: false
  }, {
    name: "systemPrompt",
    type: "string",
    defaultValue: "",
    label: "System Prompt",
    desc: "System prompt to define model behavior and response style. Supports ${} placeholder variables",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "messages",
    type: "array",
    defaultValue: null,
    label: "Messages",
    desc: "Chat message list for conversation context. Each item has role and content fields",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "images",
    type: "array",
    defaultValue: null,
    label: "Images",
    desc: "Image URLs for multimodal input. Supports ${} placeholder variables",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "params",
    type: "struct",
    defaultValue: {
      temperature: 0.6,
      topP: 0.75,
      presencePenalty: 0,
      frequencyPenalty: 0,
      maxTokens: 0,
      stop: null,
      responseFormat: "",
      jsonSchema: "",
      keepThink: false
    },
    label: "Parameters",
    desc: "LLM generation parameters including temperature, maxTokens, etc.",
    validate: "",
    rules: null,
    fields: [{
      name: "temperature",
      type: "float32",
      defaultValue: 0.6,
      label: "Temperature",
      desc: "Sampling temperature in [0.0, 2.0]. Higher values produce more random and creative output",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "topP",
      type: "float32",
      defaultValue: 0.75,
      label: "Top P",
      desc: "Nucleus sampling threshold in [0.0, 1.0]. Selects tokens from top p% probability candidates",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "presencePenalty",
      type: "float32",
      defaultValue: 0,
      label: "Presence Penalty",
      desc: "Penalty for tokens already present in text. Range [0.0, 1.0]",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "frequencyPenalty",
      type: "float32",
      defaultValue: 0,
      label: "Frequency Penalty",
      desc: "Penalty based on token frequency in text. Range [0.0, 1.0]",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "maxTokens",
      type: "int",
      defaultValue: 0,
      label: "Max Tokens",
      desc: "Maximum number of tokens in the output",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "stop",
      type: "array",
      defaultValue: null,
      label: "Stop Sequences",
      desc: "List of strings that cause the model to stop generating",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "responseFormat",
      type: "string",
      defaultValue: "",
      label: "Response Format",
      desc: "Output format: text, json_object, or json_schema. Default is text",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "jsonSchema",
      type: "string",
      defaultValue: "",
      label: "JSON Schema",
      desc: "JSON Schema for structured output when responseFormat is json_schema",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "keepThink",
      type: "bool",
      defaultValue: false,
      label: "Keep Think",
      desc: "Keep thinking process in output. Only applies to text response format",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }],
    component: null,
    required: false
  }],
  label: "TextGenerateNode",
  desc: "Send prompts to an AI LLM model via chat completion API. Supports system/user messages, multimodal image input, and configurable generation parameters. Routes result to Success/Failure chain.",
  icon: "",
  relationTypes: ["Success", "Failure"],
  disabled: false,
  version: "",
  componentKind: "nc"
},
{
  type: "ai/agent",
  category: "github.com/rulego/rulego-components-ai/agent",
  fields: [{
    name: "url",
    type: "string",
    defaultValue: "",
    label: "",
    desc: "",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "key",
    type: "string",
    defaultValue: "",
    label: "",
    desc: "",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "model",
    type: "string",
    defaultValue: "",
    label: "",
    desc: "",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "systemPrompt",
    type: "string",
    defaultValue: "",
    label: "",
    desc: "",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "messages",
    type: "array",
    defaultValue: null,
    label: "",
    desc: "",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "images",
    type: "array",
    defaultValue: null,
    label: "",
    desc: "",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "params",
    type: "struct",
    defaultValue: {
      temperature: 0.7,
      topP: 0.9,
      presencePenalty: 0.5,
      frequencyPenalty: 0.5,
      maxTokens: 0,
      stop: null,
      responseFormat: "",
      jsonSchema: "",
      keepThink: false,
      extraFields: null
    },
    label: "",
    desc: "",
    validate: "",
    rules: null,
    fields: [{
      name: "temperature",
      type: "float32",
      defaultValue: 0.7,
      label: "",
      desc: "",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "topP",
      type: "float32",
      defaultValue: 0.9,
      label: "",
      desc: "",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "presencePenalty",
      type: "float32",
      defaultValue: 0.5,
      label: "",
      desc: "",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "frequencyPenalty",
      type: "float32",
      defaultValue: 0.5,
      label: "",
      desc: "",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "maxTokens",
      type: "int",
      defaultValue: 0,
      label: "",
      desc: "",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "stop",
      type: "array",
      defaultValue: null,
      label: "",
      desc: "",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "responseFormat",
      type: "string",
      defaultValue: "",
      label: "",
      desc: "",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "jsonSchema",
      type: "string",
      defaultValue: "",
      label: "",
      desc: "",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "keepThink",
      type: "bool",
      defaultValue: false,
      label: "",
      desc: "",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "extraFields",
      type: "map",
      defaultValue: null,
      label: "",
      desc: "",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }],
    component: null,
    required: false
  }, {
    name: "tools",
    type: "array",
    defaultValue: null,
    label: "",
    desc: "",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "maxRetries",
    type: "int",
    defaultValue: 0,
    label: "",
    desc: "",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "maxStep",
    type: "int",
    defaultValue: 150,
    label: "Max Steps",
    desc: "Maximum number of reasoning-tool loops the agent can perform",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "maxToolOutputLength",
    type: "int",
    defaultValue: 0,
    label: "Max Tool Output Length",
    desc: "Truncate tool output beyond this length to prevent context overflow. Default 50000",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }],
  label: "ReactAgentNode",
  desc: "",
  icon: "",
  relationTypes: ["Success", "Failure"],
  disabled: false,
  version: "",
  componentKind: "nc"
},
{
  type: "ai/intent",
  category: "github.com/rulego/rulego-components-ai/intent",
  fields: [{
    name: "url",
    type: "string",
    defaultValue: "https://ai.gitee.com/v1",
    label: "API URL",
    desc: "LLM API base URL, e.g. https://ai.gitee.com/v1. Supports ${include()} for file references",
    validate: "",
    rules: [{
      message: "This field is required",
      required: true
    }],
    fields: null,
    component: null,
    required: false
  }, {
    name: "key",
    type: "string",
    defaultValue: "",
    label: "API Key",
    desc: "LLM API key for authentication",
    validate: "",
    rules: [{
      message: "This field is required",
      required: true
    }],
    fields: null,
    component: null,
    required: false
  }, {
    name: "model",
    type: "string",
    defaultValue: "Qwen2.5-72B-Instruct",
    label: "Model",
    desc: "LLM model name, e.g. Qwen2.5-72B-Instruct",
    validate: "",
    rules: [{
      message: "This field is required",
      required: true
    }],
    fields: null,
    component: null,
    required: false
  }, {
    name: "input",
    type: "string",
    defaultValue: "",
    label: "Input Expression",
    desc: "User input expression. Supports ${msg.key} and ${metadata.key}. Empty uses msg.GetData()",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "intents",
    type: "array",
    defaultValue: [{
      name: "createRule",
      description: "创建联动规则"
    }, {
      name: "control",
      description: "控制设备"
    }, {
      name: "query",
      description: "查询设备状态"
    }],
    label: "Intents",
    desc: "Predefined intent list for classification",
    validate: "",
    rules: [{
      message: "This field is required",
      required: true
    }],
    fields: null,
    component: null,
    required: false
  }, {
    name: "defaultIntent",
    type: "string",
    defaultValue: "Default",
    label: "Default Intent",
    desc: "Fallback intent when no match found",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "systemPrompt",
    type: "string",
    defaultValue: "",
    label: "System Prompt",
    desc: "Custom system prompt. Supports ${include()} for file references. Empty uses built-in default",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "temperature",
    type: "float32",
    defaultValue: 0.1,
    label: "Temperature",
    desc: "Model temperature parameter, lower values for more deterministic output",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "maxTokens",
    type: "int",
    defaultValue: 0,
    label: "Max Tokens",
    desc: "Maximum output tokens. 0 uses model default",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }],
  label: "IntentNode",
  desc: "Classify user intent via LLM and route to matching connection. Sends user input with predefined intent list to LLM, routes to matched intent name or default",
  icon: "",
  relationTypes: ["Success", "Failure"],
  disabled: false,
  version: "",
  componentKind: "nc"
},
{
  type: "ai/localIntent",
  category: "github.com/rulego/rulego-components-ai/intent",
  fields: [{
    name: "url",
    type: "string",
    defaultValue: "",
    label: "API URL",
    desc: "Embedding API endpoint, e.g. http://localhost:8080/v1/embeddings for TEI or https://ai.gitee.com/v1/embeddings for cloud",
    validate: "",
    rules: [{
      message: "This field is required",
      required: true
    }],
    fields: null,
    component: null,
    required: false
  }, {
    name: "key",
    type: "string",
    defaultValue: "",
    label: "API Key",
    desc: "API key for embedding service. Empty for private deployments without auth",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "model",
    type: "string",
    defaultValue: "",
    label: "Model",
    desc: "Model name, e.g. BAAI/bge-small-zh-v1.5 or Qwen3-Embedding-8B",
    validate: "",
    rules: [{
      message: "This field is required",
      required: true
    }],
    fields: null,
    component: null,
    required: false
  }, {
    name: "input",
    type: "string",
    defaultValue: "",
    label: "Input Expression",
    desc: "User input expression. Supports ${msg.key} and ${metadata.key}. Empty uses msg.GetData()",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "intents",
    type: "array",
    defaultValue: [{
      name: "createRule",
      description: "创建条件触发的自动化联动规则",
      examples: ["有人就开灯", "温度大于30度开空调", "水浸时开风机", "下雨天自动关窗", "离开家的时候关掉所有电器", "每天早上7点开窗帘", "空气质量差就开净化器", "燃气泄漏立刻关阀门"]
    }, {
      name: "control",
      description: "控制设备开关或调节参数",
      examples: ["打开灯光", "把风机关闭", "关闭客厅灯", "空调调到26度", "让窗帘拉下来", "把门锁上", "电视声音大一点", "关掉所有灯", "启动扫地机器人"]
    }, {
      name: "query",
      description: "查询设备当前状态或数值",
      examples: ["当前温度多少", "灯是不是开着的", "风机状态怎么样", "空调现在几度", "窗帘拉开着吗", "门锁了没", "现在湿度多少", "热水器还在加热吗"]
    }],
    label: "Intents",
    desc: "Inline intent list. Use this or intentsFile",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "intentsFile",
    type: "string",
    defaultValue: "",
    label: "Intents File",
    desc: "External YAML/JSON file path. Format: {\"intents\":[{\"name\":\"...\",\"description\":\"...\",\"examples\":[\"...\"]}]",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "threshold",
    type: "float64",
    defaultValue: 0.65,
    label: "Threshold",
    desc: "Minimum cosine similarity score [0,1] to accept a match. Below this returns defaultIntent",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "minGap",
    type: "float64",
    defaultValue: 0.05,
    label: "Min Gap",
    desc: "Minimum score gap between best and second-best intent. Below this treats as ambiguous match and returns defaultIntent",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "defaultIntent",
    type: "string",
    defaultValue: "Default",
    label: "Default Intent",
    desc: "Fallback intent when score is below threshold or match is ambiguous",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }],
  label: "LocalIntentNode",
  desc: "Classify user intent via embedding cosine similarity and route to matching connection. Fast low-cost alternative to LLM-based intent recognition. Pre-computes intent vectors at init, matches at runtime. Routes to matched intent name or default",
  icon: "",
  relationTypes: ["Success", "Failure"],
  disabled: false,
  version: "",
  componentKind: "nc"
},
{
  type: "ai/mcpClient",
  category: "github.com/rulego/rulego-components-ai/mcp",
  fields: [{
    name: "server",
    type: "string",
    defaultValue: "",
    label: "MCP Server",
    desc: "MCP server address, supports HTTP URL or stdio command",
    validate: "",
    rules: [{
      message: "This field is required",
      required: true
    }],
    fields: null,
    component: null,
    required: false
  }, {
    name: "toolName",
    type: "string",
    defaultValue: "",
    label: "Tool Name",
    desc: "Remote MCP tool name to call. Supports ${metadata.xxx} and ${msg.xxx} expressions",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "args",
    type: "string",
    defaultValue: "",
    label: "Arguments",
    desc: "Tool arguments JSON template. Supports ${msg.xxx} and ${metadata.xxx} expressions. Falls back to message body",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }, {
    name: "toolFilter",
    type: "array",
    defaultValue: null,
    label: "Tool Filter",
    desc: "Filter tools for ToolProvider registration. Empty means all. Supports * wildcard",
    validate: "",
    rules: null,
    fields: null,
    component: null,
    required: false
  }],
  label: "Client",
  desc: "",
  icon: "",
  relationTypes: ["Success", "Failure"],
  disabled: false,
  version: "",
  componentKind: "nc"
}
];

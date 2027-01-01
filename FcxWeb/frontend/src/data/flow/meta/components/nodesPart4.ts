// Flow node metadata part 4.
type Value = ReturnType<typeof JSON.parse>;
export const nodesPart4: Value = {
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
};

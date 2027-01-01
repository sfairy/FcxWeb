// Flow node metadata part 3.
type Value = ReturnType<typeof JSON.parse>;
export const nodesPart3: Value = {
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
        }
};

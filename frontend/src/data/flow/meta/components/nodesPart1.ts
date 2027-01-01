// Flow node metadata part 1.
type Value = ReturnType<typeof JSON.parse>;
export const nodesPart1: Value = {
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
        }
};

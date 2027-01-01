// Flow endpoint metadata part 2.
type Value = ReturnType<typeof JSON.parse>;
export const endpointsPart2: Value = {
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
};

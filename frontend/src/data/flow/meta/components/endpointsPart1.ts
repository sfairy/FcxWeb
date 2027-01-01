// Flow endpoint metadata part 1.
type Value = ReturnType<typeof JSON.parse>;
export const endpointsPart1: Value = {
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
        }
};

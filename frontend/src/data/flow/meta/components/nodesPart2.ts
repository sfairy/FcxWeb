// Flow node metadata part 2.
type Value = ReturnType<typeof JSON.parse>;
export const nodesPart2: Value = {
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
        }
};

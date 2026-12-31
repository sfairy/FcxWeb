// 流程组件目录数据（从 flowApi.js 拆分，保持组件定义与顺序不变）。
export const itemList = [{
    type: "delay",
    category: "action",
    fields: [{
      name: "maxPendingMsgs",
      type: "int",
      defaultValue: 1000,
      label: "Max Pending Messages",
      desc: "Maximum pending messages in delay queue, default 1000",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "delayMs",
      type: "string",
      defaultValue: "60000",
      label: "Delay (ms)",
      desc: "Delay duration in ms. Supports numbers or ${metadata.key} expressions",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }, {
      name: "overwrite",
      type: "bool",
      defaultValue: false,
      label: "Overwrite",
      desc: "true=keep only one pending message (new overwrites old), false=queue all messages",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "periodInSeconds",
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
      name: "periodInSecondsPattern",
      type: "string",
      defaultValue: "",
      label: "",
      desc: "",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }],
    label: "DelayNode",
    desc: "Delay message delivery. delayMs supports static values or ${metadata.key} expressions. overwrite=true keeps only one pending message. Routes to Success/Failure",
    icon: "",
    relationTypes: ["Success", "Failure"],
    disabled: false,
    version: "",
    componentKind: "nc"
  }, {
    type: "exec",
    category: "action",
    fields: [{
      name: "cmd",
      type: "string",
      defaultValue: "",
      label: "Command",
      desc: "Command to execute. Supports ${metadata.key} and ${msg.key} substitution",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }, {
      name: "args",
      type: "array",
      defaultValue: null,
      label: "Arguments",
      desc: "Command arguments, each supports ${metadata.key} and ${msg.key} substitution",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "log",
      type: "bool",
      defaultValue: false,
      label: "Log Output",
      desc: "true=redirect command stdout to debug log",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "replaceData",
      type: "bool",
      defaultValue: false,
      label: "Replace Data",
      desc: "true=replace message data with command output",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }],
    label: "ExecCommandNode",
    desc: "Execute local system commands with security controls (whitelist/deny). Supports ${metadata.key} and ${msg.key} substitution. Routes to Success/Failure",
    icon: "",
    relationTypes: ["Success", "Failure"],
    disabled: false,
    version: "",
    componentKind: "nc"
  }, {
    type: "fetchNodeOutput",
    category: "action",
    fields: [{
      name: "nodeId",
      type: "string",
      defaultValue: "",
      label: "Node ID",
      desc: "Target node ID whose output will be retrieved",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }],
    label: "FetchNodeOutputNode",
    desc: "Retrieve cached output of a specified node by nodeId. Auto-establishes node dependency for output caching. Routes to Success/Failure",
    icon: "",
    relationTypes: ["Success", "Failure"],
    disabled: false,
    version: "",
    componentKind: "nc"
  }, {
    type: "functions",
    category: "action",
    fields: [{
      name: "functionName",
      type: "string",
      defaultValue: "test",
      label: "Function Name",
      desc: "Registered function name. Supports ${metadata.key} and ${msg.key} substitution",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }, {
      name: "param",
      type: "string",
      defaultValue: "",
      label: "Parameter",
      desc: "Function input parameter. Supports ${metadata.key} and ${msg.key}. If empty, uses message payload",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }],
    label: "FunctionsNode",
    desc: "Invoke a registered custom function by name. functionName supports ${metadata.key} and ${msg.key} substitution. Routes to Success/Failure",
    icon: "",
    relationTypes: ["Success", "Failure"],
    disabled: false,
    version: "",
    componentKind: "nc"
  }, {
    type: "log",
    category: "action",
    fields: [{
      name: "jsScript",
      type: "string",
      defaultValue: "return 'Incoming message:\\n' + JSON.stringify(msg) + '\\nIncoming metadata:\\n' + JSON.stringify(metadata);",
      label: "Log Script",
      desc: "JavaScript script to format log message. Must return a string. Params: msg, metadata, msgType, dataType",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }],
    label: "LogNode",
    desc: "Format and log messages using JavaScript. Script must return a string. Params: msg, metadata, msgType, dataType. Routes to Success/Failure",
    icon: "",
    relationTypes: ["Success", "Failure"],
    disabled: false,
    version: "",
    componentKind: "nc"
  }, {
    type: "x/python",
    category: "action/python",
    fields: [{
      name: "script",
      type: "string",
      defaultValue: "return msg, metadata, msgType",
      label: "Script",
      desc: "Python script content or .py file path",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }, {
      name: "pythonPath",
      type: "string",
      defaultValue: "python3",
      label: "Python Path",
      desc: "Python interpreter path, uses system PATH by default",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "timeout",
      type: "string",
      defaultValue: "",
      label: "Timeout",
      desc: "Script execution timeout, e.g. 10s, 1m",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "maxRunning",
      type: "int",
      defaultValue: 10,
      label: "Max Running",
      desc: "Max concurrent executions, default 1",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }],
    label: "PythonNode",
    desc: "Execute Python script for message transformation. Script must return dict with msg, metadata, msgType. Routes to Success/Failure",
    icon: "",
    relationTypes: ["Success", "Failure"],
    disabled: false,
    version: "",
    componentKind: "nc"
  }, {
    type: "break",
    category: "common",
    fields: null,
    label: "BreakNode",
    desc: "Break out of a for loop. Sets _break flag in metadata to signal the for node to stop iterating",
    icon: "",
    relationTypes: ["Success"],
    disabled: false,
    version: "",
    componentKind: "nc"
  }, {
    type: "comment",
    category: "common",
    fields: null,
    label: "CommentNode",
    desc: "Comment node for visual editor annotations. Passes messages through unchanged",
    icon: "",
    relationTypes: ["Success"],
    disabled: false,
    version: "",
    componentKind: "nc"
  }, {
    type: "end",
    category: "common",
    fields: null,
    label: "EndNode",
    desc: "End node that triggers the rule chain end callback. Replaces default branch ending behavior",
    icon: "",
    relationTypes: [],
    disabled: false,
    version: "",
    componentKind: "nc"
  }, {
    type: "for",
    category: "common",
    fields: [{
      name: "range",
      type: "string",
      defaultValue: "1..3",
      label: "Range",
      desc: "Target to iterate: msg.items, metadata.list, 1..5, or expression. Empty=msg payload",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }, {
      name: "do",
      type: "string",
      defaultValue: "s3",
      label: "Do",
      desc: "Node ID or sub-chain to process each item. Format: {nodeId} or chain:{chainId}",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }, {
      name: "mode",
      type: "int",
      defaultValue: 0,
      label: "Mode",
      desc: "0=ignore results, 1=merge into array, 2=replace msg each iteration, 3=async fire-and-forget",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }],
    label: "ForNode",
    desc: "Iterate over collections with range expression. do specifies processing node/chain. mode: 0=ignore, 1=merge, 2=replace, 3=async. Routes to Success/Failure",
    icon: "",
    relationTypes: ["Success", "Failure"],
    disabled: false,
    version: "",
    componentKind: "nc"
  }, {
    type: "fork",
    category: "common",
    fields: null,
    label: "ForkNode",
    desc: "Parallel gateway that broadcasts message to all connected outbound relations. Use with join to collect results",
    icon: "",
    relationTypes: ["Success"],
    disabled: false,
    version: "",
    componentKind: "nc"
  }, {
    type: "groupAction",
    category: "common",
    fields: [{
      name: "matchRelationType",
      type: "string",
      defaultValue: "Success",
      label: "Match Relation",
      desc: "Relation type to match: Success, Failure, True, False, or custom. Default: Success",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "matchNum",
      type: "int",
      defaultValue: 0,
      label: "Match Count",
      desc: "Nodes that must match relation type. 0=all must match for Success",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "nodeIds",
      type: "",
      defaultValue: null,
      label: "Node IDs",
      desc: "Comma-separated node IDs or string array",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }, {
      name: "timeout",
      type: "int",
      defaultValue: 0,
      label: "Timeout",
      desc: "Execution timeout in seconds, 0=no limit",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "mergeToMap",
      type: "bool",
      defaultValue: false,
      label: "Merge to Map",
      desc: "true=merge all outputs into {nodeId: result} map",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }],
    label: "GroupActionNode",
    desc: "Group multiple nodes and execute asynchronously. Route based on matchRelationType and matchNum conditions. Supports timeout and output merging. Routes to Success/Failure",
    icon: "",
    relationTypes: ["Success", "Failure"],
    disabled: false,
    version: "",
    componentKind: "nc"
  }, {
    type: "inclusive",
    category: "common",
    fields: [{
      name: "cases",
      type: "array",
      defaultValue: [{
        case: "msg.temperature>=20 && msg.temperature<=50",
        then: "Case1"
      }, {
        case: "msg.temperature>50",
        then: "Case2"
      }],
      label: "Cases",
      desc: "Condition-expression pairs evaluated in order. First match determines route. then value is the connection type",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }],
    label: "InclusiveNode",
    desc: "Inclusive gateway that evaluates all cases and routes to ALL matching branches simultaneously. Unmatched goes to Default. Same config as switch node",
    icon: "",
    relationTypes: ["Success", "Failure"],
    disabled: false,
    version: "",
    componentKind: "nc"
  }, {
    type: "join",
    category: "common",
    fields: [{
      name: "timeout",
      type: "int",
      defaultValue: 0,
      label: "Timeout",
      desc: "Timeout waiting for all branches in seconds, 0=no limit",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "mergeToMap",
      type: "bool",
      defaultValue: false,
      label: "Merge to Map",
      desc: "true=merge all branch outputs into {branchName: result} map, false=use last message",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }],
    label: "JoinNode",
    desc: "Wait for all fork branches to complete and merge results. mergeToMap=true creates {branchName: result} map. Routes to Success/Failure",
    icon: "",
    relationTypes: ["Success", "Failure"],
    disabled: false,
    version: "",
    componentKind: "nc"
  }, {
    type: "ref",
    category: "common",
    fields: [{
      name: "targetId",
      type: "string",
      defaultValue: "",
      label: "Target ID",
      desc: "Target node ID. Format: {nodeId} or {chainId}:{nodeId}",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }, {
      name: "tellChain",
      type: "bool",
      defaultValue: false,
      label: "Tell Chain",
      desc: "true=execute entire chain from target, false=execute target node only",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }],
    label: "RefNode",
    desc: "Reference and execute a node from same or different rule chain. Format: {nodeId} or {chainId}:{nodeId}. tellChain=true executes entire sub-chain",
    icon: "",
    relationTypes: ["Success", "Failure", "True", "False"],
    disabled: false,
    version: "",
    componentKind: "nc"
  }, {
    type: "switch",
    category: "common",
    fields: [{
      name: "cases",
      type: "array",
      defaultValue: [{
        case: "msg.temperature>=20 && msg.temperature<=50",
        then: "Case1"
      }, {
        case: "msg.temperature>50",
        then: "Case2"
      }],
      label: "Cases",
      desc: "Condition-expression pairs evaluated in order. First match determines route. then value is the connection type",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }],
    label: "SwitchNode",
    desc: "Exclusive conditional routing. Evaluates cases in order, first match determines route. then value is the connection type. Unmatched goes to Default",
    icon: "",
    relationTypes: [],
    disabled: false,
    version: "",
    componentKind: "nc"
  }, {
    type: "while",
    category: "common",
    fields: [{
      name: "condition",
      type: "string",
      defaultValue: "msg.count==nil || msg.count < 3",
      label: "Condition",
      desc: "Expression checked each iteration. Loop continues while true. Example: ${msg.count} < 10",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }, {
      name: "do",
      type: "string",
      defaultValue: "",
      label: "Do",
      desc: "Node ID or sub-chain per iteration. Format: {nodeId} or chain:{chainId}",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }, {
      name: "mode",
      type: "int",
      defaultValue: 2,
      label: "Mode",
      desc: "0=ignore results, 1=merge into array, 2=replace msg",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }],
    label: "WhileNode",
    desc: "While loop that repeatedly executes do node/chain while condition is true. condition uses el expression. Routes to Success/Failure",
    icon: "",
    relationTypes: ["Success", "Failure"],
    disabled: false,
    version: "",
    componentKind: "nc"
  }, {
    type: "simple_admission",
    category: "custom",
    fields: null,
    label: "极简录取规则链",
    desc: "",
    icon: "custom-node",
    relationTypes: ["Success", "Failure"],
    disabled: false,
    version: "",
    componentKind: "dc"
  }, {
    type: "cacheDelete",
    category: "external",
    fields: [{
      name: "keys",
      type: "array",
      defaultValue: [{
        level: "chain",
        key: "key1"
      }],
      label: "Keys",
      desc: "Cache keys to delete",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }],
    label: "CacheDeleteNode",
    desc: "Delete data from chain/global cache. Supports exact keys and wildcard prefix deletion (*). Routes to Success/Failure",
    icon: "",
    relationTypes: ["Success", "Failure"],
    disabled: false,
    version: "",
    componentKind: "nc"
  }, {
    type: "cacheGet",
    category: "external",
    fields: [{
      name: "keys",
      type: "array",
      defaultValue: [{
        level: "chain",
        key: "key1"
      }],
      label: "Keys",
      desc: "Cache keys to query",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }, {
      name: "outputMode",
      type: "int",
      defaultValue: 2,
      label: "Output Mode",
      desc: "0=merge to metadata, 1=replace msg",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "whenKeyNotFound",
      type: "string",
      defaultValue: "",
      label: "When Not Found",
      desc: "Behavior when key not found: ignore, error, default(return empty)",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }],
    label: "CacheGetNode",
    desc: "Retrieve data from chain/global cache. Supports wildcard keys (*), variable substitution. outputMode: 0=metadata, 1=merge to msg, 2=replace msg. Routes to Success/Failure",
    icon: "",
    relationTypes: ["Success", "Failure"],
    disabled: false,
    version: "",
    componentKind: "nc"
  }, {
    type: "cacheSet",
    category: "external",
    fields: [{
      name: "items",
      type: "array",
      defaultValue: [{
        level: "chain",
        key: "key1",
        value: "value1",
        ttl: "1h"
      }],
      label: "Items",
      desc: "Cache items to set",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }],
    label: "CacheSetNode",
    desc: "Store data in chain/global cache with TTL. Keys and values support ${metadata.key} and ${msg.key} substitution. TTL format: 1h, 30m, 10s. Routes to Success/Failure",
    icon: "",
    relationTypes: ["Success", "Failure"],
    disabled: false,
    version: "",
    componentKind: "nc"
  }, {
    type: "dbClient",
    category: "external",
    fields: [{
      name: "driverName",
      type: "string",
      defaultValue: "mysql",
      label: "Driver",
      desc: "Database driver, e.g. mysql, postgres, sqlite3",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false,
      ref: "shared"
    }, {
      name: "dsn",
      type: "string",
      defaultValue: "root:root@tcp(127.0.0.1:3306)/test",
      label: "DSN",
      desc: "Database connection string, e.g. user:password@tcp(host:port)/dbname",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false,
      ref: "primary"
    }, {
      name: "poolSize",
      type: "int",
      defaultValue: 0,
      label: "Pool Size",
      desc: "Database connection pool size",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false,
      ref: "shared"
    }, {
      name: "opType",
      type: "string",
      defaultValue: "",
      label: "Op Type",
      desc: "Operation type: SELECT, INSERT, UPDATE, DELETE",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }, {
      name: "sql",
      type: "string",
      defaultValue: "select * from test",
      label: "SQL",
      desc: "SQL statement, supports ${metadata.key} and ${msg.key} substitution",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }, {
      name: "params",
      type: "array",
      defaultValue: null,
      label: "Params",
      desc: "SQL parameter list, supports ${metadata.key} substitution",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "getOne",
      type: "bool",
      defaultValue: false,
      label: "Get One",
      desc: "true=return only first record, false=return all records",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }],
    label: "DbClientNode",
    desc: "Database client for SQL databases (MySQL, PostgreSQL, etc.). opType auto-detected or manual. params support ${metadata.key} and ${msg.key}. IN clause expands slices. Routes to Success/Failure",
    icon: "",
    relationTypes: ["Success", "Failure"],
    disabled: false,
    version: "",
    componentKind: "nc"
  }, {
    type: "mqttClient",
    category: "external",
    fields: [{
      name: "server",
      type: "string",
      defaultValue: "127.0.0.1:1883",
      label: "Server",
      desc: "MQTT server address, format: tcp://host:port",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false,
      ref: "primary"
    }, {
      name: "username",
      type: "string",
      defaultValue: "",
      label: "Username",
      desc: "MQTT authentication username",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false,
      ref: "shared"
    }, {
      name: "password",
      type: "string",
      defaultValue: "",
      label: "Password",
      desc: "MQTT authentication password",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false,
      ref: "shared"
    }, {
      name: "topic",
      type: "string",
      defaultValue: "/device/msg",
      label: "Topic",
      desc: "Publish topic, supports ${metadata.key} and ${msg.key} substitution",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }, {
      name: "maxReconnectInterval",
      type: "int",
      defaultValue: 60,
      label: "Max Reconnect Interval (ms)",
      desc: "Max reconnection interval in milliseconds",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "qos",
      type: "uint8",
      defaultValue: 0,
      label: "QoS",
      desc: "Quality of Service level: 0(at most once), 1(at least once), 2(exactly once)",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "cleanSession",
      type: "bool",
      defaultValue: false,
      label: "Clean Session",
      desc: "Whether to clear previous session state",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "clientId",
      type: "string",
      defaultValue: "",
      label: "Client ID",
      desc: "MQTT client unique identifier",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "caFile",
      type: "string",
      defaultValue: "",
      label: "CA File",
      desc: "CA certificate file path",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false,
      ref: "shared"
    }, {
      name: "certFile",
      type: "string",
      defaultValue: "",
      label: "Cert File",
      desc: "TLS client certificate file path",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false,
      ref: "shared"
    }, {
      name: "certKeyFile",
      type: "string",
      defaultValue: "",
      label: "Cert Key File",
      desc: "TLS client private key file path",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false,
      ref: "shared"
    }],
    label: "MqttClientNode",
    desc: "MQTT client for publishing messages to MQTT brokers. Topic supports ${metadata.key} and ${msg.key} substitution. QoS 0/1/2. Auto-reconnection. Routes to Success/Failure",
    icon: "",
    relationTypes: ["Success", "Failure"],
    disabled: false,
    version: "",
    componentKind: "nc"
  }, {
    type: "net",
    category: "external",
    fields: [{
      name: "protocol",
      type: "string",
      defaultValue: "tcp",
      label: "Protocol",
      desc: "Network protocol: tcp, udp, default is tcp",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "server",
      type: "string",
      defaultValue: "",
      label: "Server",
      desc: "Server address, format: host:port",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false,
      ref: "primary"
    }, {
      name: "connectTimeout",
      type: "int",
      defaultValue: 60,
      label: "Connect Timeout (s)",
      desc: "Connection timeout in seconds",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "heartbeatInterval",
      type: "int",
      defaultValue: 60,
      label: "Heartbeat Interval (s)",
      desc: "Heartbeat interval in seconds",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }],
    label: "NetNode",
    desc: "Network protocol communication (TCP, UDP, Unix sockets etc.) with heartbeat and auto-reconnection. Binary data sent raw, text/JSON appends newline. Routes to Success/Failure",
    icon: "",
    relationTypes: ["Success", "Failure"],
    disabled: false,
    version: "",
    componentKind: "nc"
  }, {
    type: "restApiCall",
    category: "external",
    fields: [{
      name: "restEndpointUrlPattern",
      type: "string",
      defaultValue: "",
      label: "Request URL",
      desc: "HTTP request URL, supports ${msg.xxx}, ${metadata.xxx}, ${global.xxx} variable substitution",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }, {
      name: "requestMethod",
      type: "string",
      defaultValue: "POST",
      label: "Request Method",
      desc: "HTTP method: GET/POST/PUT/DELETE/PATCH, default POST",
      validate: "",
      rules: null,
      fields: null,
      component: {
        options: [{
          label: "GET",
          value: "GET"
        }, {
          label: "POST",
          value: "POST"
        }, {
          label: "PUT",
          value: "PUT"
        }, {
          label: "DELETE",
          value: "DELETE"
        }, {
          label: "PATCH",
          value: "PATCH"
        }],
        type: "select"
      },
      required: false
    }, {
      name: "withoutRequestBody",
      type: "bool",
      defaultValue: false,
      label: "No Request Body",
      desc: "Set to true to skip sending request body",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "headers",
      type: "map",
      defaultValue: {
        "Content-Type": "application/json"
      },
      label: "Headers",
      desc: "HTTP header key-value pairs, e.g. {\"Content-Type\":\"application/json\",\"Authorization\":\"Bearer ${global.token}\"}",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "body",
      type: "string",
      defaultValue: "",
      label: "Body",
      desc: "Custom request body template, supports ${msg.xxx} variables. Defaults to msg JSON when empty",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "readTimeoutMs",
      type: "int",
      defaultValue: 2000,
      label: "Timeout (ms)",
      desc: "Request timeout in milliseconds, default 2000",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "insecureSkipVerify",
      type: "bool",
      defaultValue: true,
      label: "Skip TLS Verify",
      desc: "Set to true to skip HTTPS certificate verification",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "maxParallelRequestsCount",
      type: "int",
      defaultValue: 200,
      label: "Max Parallel Requests",
      desc: "Connection pool size, default 200, 0 for unlimited",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "enableProxy",
      type: "bool",
      defaultValue: false,
      label: "Enable Proxy",
      desc: "Whether to enable proxy",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "useSystemProxyProperties",
      type: "bool",
      defaultValue: false,
      label: "Use System Proxy",
      desc: "Use system environment variable proxy settings",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "proxyScheme",
      type: "string",
      defaultValue: "",
      label: "Proxy Scheme",
      desc: "Proxy protocol: http/https/socks5",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "proxyHost",
      type: "string",
      defaultValue: "",
      label: "Proxy Host",
      desc: "Proxy server address",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "proxyPort",
      type: "int",
      defaultValue: 0,
      label: "Proxy Port",
      desc: "Proxy server port",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "proxyUser",
      type: "string",
      defaultValue: "",
      label: "Proxy Username",
      desc: "Proxy authentication username",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "proxyPassword",
      type: "string",
      defaultValue: "",
      label: "Proxy Password",
      desc: "Proxy authentication password",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }],
    label: "RestApiCallNode",
    desc: "Send HTTP requests to external APIs. Body defaults to msg JSON, response written back to msg. Supports ${msg.xxx}, ${metadata.xxx}, ${global.xxx} substitution. Routes to Success/Failure",
    icon: "",
    relationTypes: ["Success", "Failure"],
    disabled: false,
    version: "",
    componentKind: "nc"
  }, {
    type: "sendEmail",
    category: "external",
    fields: [{
      name: "smtpHost",
      type: "string",
      defaultValue: "",
      label: "SMTP Host",
      desc: "SMTP server address",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }, {
      name: "smtpPort",
      type: "int",
      defaultValue: 0,
      label: "SMTP Port",
      desc: "SMTP server port, default 25",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "username",
      type: "string",
      defaultValue: "",
      label: "Username",
      desc: "SMTP authentication username",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "password",
      type: "string",
      defaultValue: "",
      label: "Password",
      desc: "SMTP authentication password",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "enableTls",
      type: "bool",
      defaultValue: false,
      label: "Enable TLS",
      desc: "Enable TLS encryption",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "email",
      type: "struct",
      defaultValue: {
        from: "",
        to: "",
        cc: "",
        bcc: "",
        subject: "",
        body: ""
      },
      label: "Email",
      desc: "Email content configuration",
      validate: "",
      rules: null,
      fields: [{
        name: "from",
        type: "string",
        defaultValue: "",
        label: "From",
        desc: "Sender email address",
        validate: "",
        rules: [{
          message: "This field is required",
          required: true
        }],
        fields: null,
        component: null,
        required: false
      }, {
        name: "to",
        type: "string",
        defaultValue: "",
        label: "To",
        desc: "Recipient email addresses, comma-separated for multiple",
        validate: "",
        rules: [{
          message: "This field is required",
          required: true
        }],
        fields: null,
        component: null,
        required: false
      }, {
        name: "cc",
        type: "string",
        defaultValue: "",
        label: "CC",
        desc: "CC email addresses, comma-separated for multiple",
        validate: "",
        rules: null,
        fields: null,
        component: null,
        required: false
      }, {
        name: "bcc",
        type: "string",
        defaultValue: "",
        label: "BCC",
        desc: "BCC email addresses, comma-separated for multiple",
        validate: "",
        rules: null,
        fields: null,
        component: null,
        required: false
      }, {
        name: "subject",
        type: "string",
        defaultValue: "",
        label: "Subject",
        desc: "Email subject, supports ${metadata.key} and ${msg.key} substitution",
        validate: "",
        rules: [{
          message: "This field is required",
          required: true
        }],
        fields: null,
        component: null,
        required: false
      }, {
        name: "body",
        type: "string",
        defaultValue: "",
        label: "Body",
        desc: "Email body content, supports ${metadata.key} and ${msg.key} substitution",
        validate: "",
        rules: [{
          message: "This field is required",
          required: true
        }],
        fields: null,
        component: null,
        required: false
      }],
      component: null,
      required: false
    }, {
      name: "connectTimeout",
      type: "int",
      defaultValue: 10,
      label: "Connect Timeout (s)",
      desc: "SMTP connection timeout in seconds",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }],
    label: "SendEmailNode",
    desc: "Send email via SMTP with TLS support. Subject and body support ${metadata.key} and ${msg.key} substitution. Multiple recipients via comma separation. Routes to Success/Failure",
    icon: "",
    relationTypes: ["Success", "Failure"],
    disabled: false,
    version: "",
    componentKind: "nc"
  }, {
    type: "ssh",
    category: "external",
    fields: [{
      name: "host",
      type: "string",
      defaultValue: "127.0.0.1",
      label: "Host",
      desc: "SSH server host address",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }, {
      name: "port",
      type: "int",
      defaultValue: 22,
      label: "Port",
      desc: "SSH server port, default 22",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }, {
      name: "username",
      type: "string",
      defaultValue: "root",
      label: "Username",
      desc: "SSH login username",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }, {
      name: "password",
      type: "string",
      defaultValue: "password",
      label: "Password",
      desc: "SSH login password",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }, {
      name: "cmd",
      type: "string",
      defaultValue: "",
      label: "Command",
      desc: "Shell command to execute. Supports ${metadata.key} and ${msg.key} substitution",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }],
    label: "SshNode",
    desc: "SSH remote command execution. Connects to remote host and executes shell commands. cmd supports ${metadata.key} and ${msg.key} substitution. Routes to Success/Failure",
    icon: "",
    relationTypes: ["Success", "Failure"],
    disabled: false,
    version: "",
    componentKind: "nc"
  }, {
    type: "x/receiveEmail",
    category: "external/email",
    fields: [{
      name: "server",
      type: "string",
      defaultValue: "",
      label: "Server",
      desc: "IMAP server address",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false,
      ref: "primary"
    }, {
      name: "port",
      type: "int",
      defaultValue: 993,
      label: "Port",
      desc: "IMAP server port, default 993",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "username",
      type: "string",
      defaultValue: "",
      label: "Username",
      desc: "Email login username",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false,
      ref: "shared"
    }, {
      name: "password",
      type: "string",
      defaultValue: "",
      label: "Password",
      desc: "Email login password",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false,
      ref: "shared"
    }, {
      name: "enableTls",
      type: "bool",
      defaultValue: true,
      label: "Enable TLS",
      desc: "Enable TLS encryption",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "connectTimeout",
      type: "int",
      defaultValue: 10,
      label: "Connect Timeout (s)",
      desc: "Connection timeout in seconds",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "search",
      type: "struct",
      defaultValue: {
        folder: "INBOX",
        since: "",
        before: "",
        lastDays: 0,
        from: "",
        to: "",
        subject: "",
        unread: false,
        limit: 0
      },
      label: "Search",
      desc: "Email search criteria configuration",
      validate: "",
      rules: null,
      fields: [{
        name: "folder",
        type: "string",
        defaultValue: "INBOX",
        label: "Folder",
        desc: "Mailbox folder name, e.g. INBOX, Sent",
        validate: "",
        rules: null,
        fields: null,
        component: null,
        required: false
      }, {
        name: "since",
        type: "string",
        defaultValue: "",
        label: "Since",
        desc: "Search start date, format: 2006-01-02",
        validate: "",
        rules: null,
        fields: null,
        component: null,
        required: false
      }, {
        name: "before",
        type: "string",
        defaultValue: "",
        label: "Before",
        desc: "Search end date, format: 2006-01-02",
        validate: "",
        rules: null,
        fields: null,
        component: null,
        required: false
      }, {
        name: "lastDays",
        type: "int",
        defaultValue: 0,
        label: "Last Days",
        desc: "Search emails from the last N days",
        validate: "",
        rules: null,
        fields: null,
        component: null,
        required: false
      }, {
        name: "from",
        type: "string",
        defaultValue: "",
        label: "From",
        desc: "Filter by sender address",
        validate: "",
        rules: null,
        fields: null,
        component: null,
        required: false
      }, {
        name: "to",
        type: "string",
        defaultValue: "",
        label: "To",
        desc: "Filter by recipient address",
        validate: "",
        rules: null,
        fields: null,
        component: null,
        required: false
      }, {
        name: "subject",
        type: "string",
        defaultValue: "",
        label: "Subject",
        desc: "Filter by email subject",
        validate: "",
        rules: null,
        fields: null,
        component: null,
        required: false
      }, {
        name: "unread",
        type: "bool",
        defaultValue: false,
        label: "Unread Only",
        desc: "Search only unread emails",
        validate: "",
        rules: null,
        fields: null,
        component: null,
        required: false
      }, {
        name: "limit",
        type: "int",
        defaultValue: 0,
        label: "Limit",
        desc: "Maximum number of emails to return",
        validate: "",
        rules: null,
        fields: null,
        component: null,
        required: false
      }],
      component: null,
      required: false
    }, {
      name: "fetch",
      type: "struct",
      defaultValue: {
        contentType: "full",
        includeAttachments: false,
        maxAttachmentSizeMb: 0,
        attachmentSavePath: ""
      },
      label: "Fetch",
      desc: "Email content fetch configuration",
      validate: "",
      rules: null,
      fields: [{
        name: "contentType",
        type: "string",
        defaultValue: "full",
        label: "Content Type",
        desc: "Email content type: text, html, default text",
        validate: "",
        rules: null,
        fields: null,
        component: null,
        required: false
      }, {
        name: "includeAttachments",
        type: "bool",
        defaultValue: false,
        label: "Include Attachments",
        desc: "Download email attachments",
        validate: "",
        rules: null,
        fields: null,
        component: null,
        required: false
      }, {
        name: "maxAttachmentSizeMb",
        type: "int",
        defaultValue: 0,
        label: "Max Attachment Size (MB)",
        desc: "Max attachment size in MB, skip if exceeded",
        validate: "",
        rules: null,
        fields: null,
        component: null,
        required: false
      }, {
        name: "attachmentSavePath",
        type: "string",
        defaultValue: "",
        label: "Attachment Save Path",
        desc: "Directory path to save attachments",
        validate: "",
        rules: null,
        fields: null,
        component: null,
        required: false
      }],
      component: null,
      required: false
    }, {
      name: "postAction",
      type: "struct",
      defaultValue: {
        action: "none",
        targetFolder: ""
      },
      label: "Post Action",
      desc: "Post-fetch action configuration",
      validate: "",
      rules: null,
      fields: [{
        name: "action",
        type: "string",
        defaultValue: "none",
        label: "Action",
        desc: "Post-fetch action: markRead, move, delete",
        validate: "",
        rules: null,
        fields: null,
        component: null,
        required: false
      }, {
        name: "targetFolder",
        type: "string",
        defaultValue: "",
        label: "Target Folder",
        desc: "Target folder for move action",
        validate: "",
        rules: null,
        fields: null,
        component: null,
        required: false
      }],
      component: null,
      required: false
    }],
    label: "ReceiveEmailNode",
    desc: "Receive emails via IMAP protocol. Supports SSL/TLS. Routes to Success/Failure",
    icon: "",
    relationTypes: ["Success", "Failure"],
    disabled: false,
    version: "",
    componentKind: "nc"
  }, {
    type: "x/fileDelete",
    category: "external/file",
    fields: [{
      name: "path",
      type: "string",
      defaultValue: "/tmp/data.txt",
      label: "Path",
      desc: "File path to delete, supports ${metadata.key} and ${msg.key} substitution",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }],
    label: "FileDeleteNode",
    desc: "Delete file. Path supports ${metadata.key} substitution. Routes to Success/Failure",
    icon: "",
    relationTypes: ["Success", "Failure"],
    disabled: false,
    version: "",
    componentKind: "nc"
  }, {
    type: "x/fileList",
    category: "external/file",
    fields: [{
      name: "path",
      type: "string",
      defaultValue: "/tmp/*.txt",
      label: "Path",
      desc: "Directory path, supports ${metadata.key} and ${msg.key} substitution",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }, {
      name: "recursive",
      type: "bool",
      defaultValue: false,
      label: "Recursive",
      desc: "Recursively list files in subdirectories",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }],
    label: "FileListNode",
    desc: "List files matching path pattern. Supports wildcards and ${metadata.key} substitution. Routes to Success/Failure",
    icon: "",
    relationTypes: ["Success", "Failure"],
    disabled: false,
    version: "",
    componentKind: "nc"
  }, {
    type: "x/fileRead",
    category: "external/file",
    fields: [{
      name: "path",
      type: "string",
      defaultValue: "/tmp/data.txt",
      label: "Path",
      desc: "File or directory path, supports ${metadata.key} and ${msg.key} substitution",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }, {
      name: "dataType",
      type: "string",
      defaultValue: "text",
      label: "Data Type",
      desc: "Read data type: TEXT, JSON, BINARY, default TEXT",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "recursive",
      type: "bool",
      defaultValue: false,
      label: "Recursive",
      desc: "Recursively read subdirectories when path is a directory",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }],
    label: "FileReadNode",
    desc: "Read file content. Path supports ${metadata.key} substitution. Routes to Success/Failure",
    icon: "",
    relationTypes: ["Success", "Failure"],
    disabled: false,
    version: "",
    componentKind: "nc"
  }, {
    type: "x/fileWrite",
    category: "external/file",
    fields: [{
      name: "path",
      type: "string",
      defaultValue: "/tmp/data.txt",
      label: "Path",
      desc: "File path, supports ${metadata.key} and ${msg.key} substitution",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }, {
      name: "content",
      type: "string",
      defaultValue: "${data}",
      label: "Content",
      desc: "Content to write, supports ${metadata.key} and ${msg.key} substitution",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }, {
      name: "append",
      type: "bool",
      defaultValue: false,
      label: "Append",
      desc: "true=append to file, false=overwrite file",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }],
    label: "FileWriteNode",
    desc: "Write content to file. Path and content support ${metadata.key} substitution. Routes to Success/Failure",
    icon: "",
    relationTypes: ["Success", "Failure"],
    disabled: false,
    version: "",
    componentKind: "nc"
  }, {
    type: "x/grpcClient",
    category: "external/grpc",
    fields: [{
      name: "server",
      type: "string",
      defaultValue: "127.0.0.1:50051",
      label: "Server",
      desc: "gRPC server address, format: host:port",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false,
      ref: "primary"
    }, {
      name: "service",
      type: "string",
      defaultValue: "helloworld.Greeter",
      label: "Service",
      desc: "gRPC service name, e.g. pkg.ServiceName",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }, {
      name: "method",
      type: "string",
      defaultValue: "SayHello",
      label: "Method",
      desc: "gRPC method name",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }, {
      name: "request",
      type: "string",
      defaultValue: "",
      label: "Request",
      desc: "Request JSON data, supports ${metadata.key} and ${msg.key} substitution",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "headers",
      type: "map",
      defaultValue: null,
      label: "Headers",
      desc: "Custom gRPC request headers",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }],
    label: "ClientNode",
    desc: "gRPC client for calling remote gRPC services. Routes to Success/Failure",
    icon: "",
    relationTypes: ["Success", "Failure"],
    disabled: false,
    version: "",
    componentKind: "nc"
  }, {
    type: "x/kafkaProducer",
    category: "external/kafka",
    fields: [{
      name: "server",
      type: "string",
      defaultValue: "127.0.0.1:9092",
      label: "Server",
      desc: "Kafka server address, multiple addresses separated by commas",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false,
      ref: "primary"
    }, {
      name: "topic",
      type: "string",
      defaultValue: "",
      label: "Topic",
      desc: "Publish topic, supports ${metadata.key} and ${msg.key} replacement",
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
      label: "Key",
      desc: "Message partition key, supports ${metadata.key} and ${msg.key} replacement",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "partition",
      type: "int32",
      defaultValue: 0,
      label: "Partition",
      desc: "Partition number, -1 for auto selection",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "sasl",
      type: "struct",
      defaultValue: {
        enable: false,
        mechanism: "PLAIN",
        username: "",
        password: ""
      },
      label: "SASL Auth",
      desc: "SASL authentication configuration",
      validate: "",
      rules: null,
      fields: [{
        name: "enable",
        type: "bool",
        defaultValue: false,
        label: "Enable",
        desc: "Enable SASL authentication",
        validate: "",
        rules: null,
        fields: null,
        component: null,
        required: false
      }, {
        name: "mechanism",
        type: "string",
        defaultValue: "PLAIN",
        label: "Mechanism",
        desc: "SASL mechanism: PLAIN, SCRAM-SHA-256, SCRAM-SHA-512",
        validate: "",
        rules: null,
        fields: null,
        component: null,
        required: false
      }, {
        name: "username",
        type: "string",
        defaultValue: "",
        label: "Username",
        desc: "SASL authentication username",
        validate: "",
        rules: null,
        fields: null,
        component: null,
        required: false,
        ref: "shared"
      }, {
        name: "password",
        type: "string",
        defaultValue: "",
        label: "Password",
        desc: "SASL authentication password",
        validate: "",
        rules: null,
        fields: null,
        component: null,
        required: false,
        ref: "shared"
      }],
      component: null,
      required: false
    }, {
      name: "tls",
      type: "struct",
      defaultValue: {
        enable: false,
        insecureSkipVerify: false
      },
      label: "TLS",
      desc: "TLS encryption configuration",
      validate: "",
      rules: null,
      fields: [{
        name: "enable",
        type: "bool",
        defaultValue: false,
        label: "Enable",
        desc: "Enable TLS encryption",
        validate: "",
        rules: null,
        fields: null,
        component: null,
        required: false
      }, {
        name: "insecureSkipVerify",
        type: "bool",
        defaultValue: false,
        label: "Skip Verify",
        desc: "Skip server certificate verification",
        validate: "",
        rules: null,
        fields: null,
        component: null,
        required: false
      }],
      component: null,
      required: false
    }],
    label: "ProducerNode",
    desc: "Kafka producer for publishing messages. Topic and key support ${metadata.key} and ${msg.key} substitution. Routes to Success/Failure",
    icon: "",
    relationTypes: ["Success", "Failure"],
    disabled: false,
    version: "",
    componentKind: "nc"
  }, {
    type: "x/mongodbClient",
    category: "external/mongodb",
    fields: [{
      name: "server",
      type: "string",
      defaultValue: "mongodb://localhost:27017",
      label: "Server",
      desc: "MongoDB connection string, e.g. mongodb://user:pass@localhost:27017",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false,
      ref: "primary"
    }, {
      name: "database",
      type: "string",
      defaultValue: "test",
      label: "Database",
      desc: "Database name. Supports ${metadata.key} and ${msg.key} substitution",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }, {
      name: "collection",
      type: "string",
      defaultValue: "user",
      label: "Collection",
      desc: "Collection name. Supports ${metadata.key} and ${msg.key} substitution",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }, {
      name: "opType",
      type: "string",
      defaultValue: "QUERY",
      label: "Op Type",
      desc: "Operation type: INSERT, UPDATE, DELETE, QUERY",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }, {
      name: "filter",
      type: "string",
      defaultValue: "{\"age\": {\"$gte\": 18}}",
      label: "Filter",
      desc: "MongoDB filter query. Supports ${metadata.key} and ${msg.key} substitution",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "doc",
      type: "string",
      defaultValue: "",
      label: "Document",
      desc: "Document for insert/update. Supports ${metadata.key} and ${msg.key} substitution",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "one",
      type: "bool",
      defaultValue: false,
      label: "One",
      desc: "true=operate single document, false=operate multiple",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }],
    label: "ClientNode",
    desc: "MongoDB client for CRUD operations. OpType: INSERT, UPDATE, DELETE, QUERY. All fields support ${metadata.key} and ${msg.key} substitution. Routes to Success/Failure",
    icon: "",
    relationTypes: ["Success", "Failure"],
    disabled: false,
    version: "",
    componentKind: "nc"
  }, {
    type: "x/natsClient",
    category: "external/nats",
    fields: [{
      name: "server",
      type: "string",
      defaultValue: "nats://127.0.0.1:4222",
      label: "Server",
      desc: "NATS server address, e.g. nats://127.0.0.1:4222",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false,
      ref: "primary"
    }, {
      name: "username",
      type: "string",
      defaultValue: "",
      label: "Username",
      desc: "NATS username",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false,
      ref: "shared"
    }, {
      name: "password",
      type: "string",
      defaultValue: "",
      label: "Password",
      desc: "NATS password",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false,
      ref: "shared"
    }, {
      name: "topic",
      type: "string",
      defaultValue: "/device/msg",
      label: "Topic",
      desc: "Publish topic. Supports ${metadata.key} and ${msg.key} substitution",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }],
    label: "ClientNode",
    desc: "NATS client for publishing messages. Topic supports ${metadata.key} and ${msg.key} substitution. Routes to Success/Failure",
    icon: "",
    relationTypes: ["Success", "Failure"],
    disabled: false,
    version: "",
    componentKind: "nc"
  }, {
    type: "x/nsqClient",
    category: "external/nsq",
    fields: [{
      name: "server",
      type: "string",
      defaultValue: "127.0.0.1:4150",
      label: "Server",
      desc: "NSQ server address, comma-separated for multiple",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false,
      ref: "primary"
    }, {
      name: "topic",
      type: "string",
      defaultValue: "devices_msg",
      label: "Topic",
      desc: "Publish topic. Supports ${metadata.key} and ${msg.key} substitution",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }, {
      name: "authToken",
      type: "string",
      defaultValue: "",
      label: "Auth Token",
      desc: "NSQ authentication token",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false,
      ref: "shared"
    }, {
      name: "certFile",
      type: "string",
      defaultValue: "",
      label: "Cert File",
      desc: "TLS certificate file path",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false,
      ref: "shared"
    }, {
      name: "certKeyFile",
      type: "string",
      defaultValue: "",
      label: "Cert Key File",
      desc: "TLS private key file path",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false,
      ref: "shared"
    }],
    label: "ClientNode",
    desc: "NSQ client for publishing messages. Topic supports ${metadata.key} and ${msg.key} substitution. Routes to Success/Failure",
    icon: "",
    relationTypes: ["Success", "Failure"],
    disabled: false,
    version: "",
    componentKind: "nc"
  }, {
    type: "x/opengeminiQuery",
    category: "external/opengemini",
    fields: [{
      name: "server",
      type: "string",
      defaultValue: "127.0.0.1:8086",
      label: "Server",
      desc: "OpenGemini server address, format: http://host:port",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false,
      ref: "primary"
    }, {
      name: "database",
      type: "string",
      defaultValue: "db0",
      label: "Database",
      desc: "Database name",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }, {
      name: "username",
      type: "string",
      defaultValue: "",
      label: "Username",
      desc: "Authentication username",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false,
      ref: "shared"
    }, {
      name: "password",
      type: "string",
      defaultValue: "",
      label: "Password",
      desc: "Authentication password",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false,
      ref: "shared"
    }, {
      name: "token",
      type: "string",
      defaultValue: "",
      label: "Token",
      desc: "Authentication token",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false,
      ref: "shared"
    }, {
      name: "command",
      type: "string",
      defaultValue: "select * from cpu_load",
      label: "Query",
      desc: "SQL query, supports ${metadata.key} and ${msg.key} substitution",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }],
    label: "QueryNode",
    desc: "OpenGemini client for querying time-series data. Routes to Success/Failure",
    icon: "",
    relationTypes: ["Success", "Failure"],
    disabled: false,
    version: "",
    componentKind: "nc"
  }, {
    type: "x/opengeminiWrite",
    category: "external/opengemini",
    fields: [{
      name: "server",
      type: "string",
      defaultValue: "127.0.0.1:8086",
      label: "Server",
      desc: "OpenGemini server address, format: http://host:port",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false,
      ref: "primary"
    }, {
      name: "database",
      type: "string",
      defaultValue: "db0",
      label: "Database",
      desc: "Database name",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }, {
      name: "username",
      type: "string",
      defaultValue: "",
      label: "Username",
      desc: "Authentication username",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false,
      ref: "shared"
    }, {
      name: "password",
      type: "string",
      defaultValue: "",
      label: "Password",
      desc: "Authentication password",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false,
      ref: "shared"
    }, {
      name: "token",
      type: "string",
      defaultValue: "",
      label: "Token",
      desc: "Authentication token",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false,
      ref: "shared"
    }],
    label: "WriteNode",
    desc: "OpenGemini client for writing time-series data. Routes to Success/Failure",
    icon: "",
    relationTypes: ["Success", "Failure"],
    disabled: false,
    version: "",
    componentKind: "nc"
  }, {
    type: "x/otel",
    category: "external/otel",
    fields: [{
      name: "server",
      type: "string",
      defaultValue: "localhost:4318",
      label: "Server",
      desc: "OTel Collector address, format: host:port",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false,
      ref: "primary"
    }, {
      name: "protocol",
      type: "string",
      defaultValue: "HTTP",
      label: "Protocol",
      desc: "Export protocol: grpc, http, default grpc",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "metricExpr",
      type: "string",
      defaultValue: "${msg.metrics}",
      label: "Metric Expression",
      desc: "JSON expression to extract metrics from message",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "metrics",
      type: "array",
      defaultValue: null,
      label: "Metrics",
      desc: "Custom metric configuration list",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }],
    label: "OtelNode",
    desc: "OpenTelemetry client for sending metrics/traces/logs via OTLP. Supports grpc and http protocols. Routes to Success/Failure",
    icon: "",
    relationTypes: ["Success", "Failure"],
    disabled: false,
    version: "",
    componentKind: "nc"
  }, {
    type: "x/pulsarClient",
    category: "external/pulsar",
    fields: [{
      name: "server",
      type: "string",
      defaultValue: "pulsar://localhost:6650",
      label: "Server",
      desc: "Pulsar server address, e.g. pulsar://host:port",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false,
      ref: "primary"
    }, {
      name: "topic",
      type: "string",
      defaultValue: "/device/msg",
      label: "Topic",
      desc: "Publish topic. Supports ${metadata.key} and ${msg.key} substitution",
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
      label: "Key",
      desc: "Message key. Supports ${metadata.key} and ${msg.key} substitution",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "headers",
      type: "map",
      defaultValue: null,
      label: "Headers",
      desc: "Message headers. Supports ${metadata.key} and ${msg.key} substitution",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "authToken",
      type: "string",
      defaultValue: "",
      label: "Auth Token",
      desc: "Pulsar JWT authentication token",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false,
      ref: "shared"
    }, {
      name: "certFile",
      type: "string",
      defaultValue: "",
      label: "Cert File",
      desc: "TLS certificate file path",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false,
      ref: "shared"
    }, {
      name: "certKeyFile",
      type: "string",
      defaultValue: "",
      label: "Cert Key File",
      desc: "TLS private key file path",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false,
      ref: "shared"
    }],
    label: "ClientNode",
    desc: "Pulsar client for publishing messages. Topic and key support ${metadata.key} and ${msg.key} substitution. Routes to Success/Failure",
    icon: "",
    relationTypes: ["Success", "Failure"],
    disabled: false,
    version: "",
    componentKind: "nc"
  }, {
    type: "x/rabbitmqClient",
    category: "external/rabbitmq",
    fields: [{
      name: "server",
      type: "string",
      defaultValue: "amqp://guest:guest@127.0.0.1:5672/",
      label: "Server",
      desc: "RabbitMQ server address, e.g. amqp://user:pass@host:5672",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false,
      ref: "primary"
    }, {
      name: "key",
      type: "string",
      defaultValue: "device.msg.request",
      label: "Routing Key",
      desc: "Routing key. Supports ${metadata.key} and ${msg.key} substitution",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }, {
      name: "exchange",
      type: "string",
      defaultValue: "rulego",
      label: "Exchange",
      desc: "Exchange name",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }, {
      name: "exchangeType",
      type: "string",
      defaultValue: "topic",
      label: "Exchange Type",
      desc: "Exchange type: direct, fanout, topic",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "durable",
      type: "bool",
      defaultValue: true,
      label: "Durable",
      desc: "true=persistent exchange survives server restart",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "autoDelete",
      type: "bool",
      defaultValue: true,
      label: "Auto Delete",
      desc: "true=auto-delete when no queues bound",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }],
    label: "ClientNode",
    desc: "RabbitMQ client for publishing messages. Key supports ${metadata.key} and ${msg.key} substitution. Routes to Success/Failure",
    icon: "",
    relationTypes: ["Success", "Failure"],
    disabled: false,
    version: "",
    componentKind: "nc"
  }, {
    type: "x/redisClient",
    category: "external/redis",
    fields: [{
      name: "server",
      type: "string",
      defaultValue: "127.0.0.1:6379",
      label: "Server",
      desc: "Redis server address, e.g. 127.0.0.1:6379",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false,
      ref: "primary"
    }, {
      name: "password",
      type: "string",
      defaultValue: "",
      label: "Password",
      desc: "Redis password",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false,
      ref: "shared"
    }, {
      name: "db",
      type: "int",
      defaultValue: 0,
      label: "DB",
      desc: "Redis database index",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "poolSize",
      type: "int",
      defaultValue: 0,
      label: "Pool Size",
      desc: "Connection pool size",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "cmd",
      type: "string",
      defaultValue: "GET",
      label: "Command",
      desc: "Redis command, e.g. GET, SET. Supports ${metadata.key} substitution",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }, {
      name: "params",
      type: "array",
      defaultValue: ["${metadata.key}"],
      label: "Params",
      desc: "Command parameters. Supports ${metadata.key} substitution",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }],
    label: "ClientNode",
    desc: "Redis client for executing commands (GET, SET, etc.). cmd and params support ${metadata.key} substitution. Routes to Success/Failure",
    icon: "",
    relationTypes: ["Success", "Failure"],
    disabled: false,
    version: "",
    componentKind: "nc"
  }, {
    type: "x/redisPub",
    category: "external/redis",
    fields: [{
      name: "server",
      type: "string",
      defaultValue: "127.0.0.1:6379",
      label: "Server",
      desc: "Redis server address, e.g. 127.0.0.1:6379",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false,
      ref: "primary"
    }, {
      name: "password",
      type: "string",
      defaultValue: "",
      label: "Password",
      desc: "Redis password",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false,
      ref: "shared"
    }, {
      name: "poolSize",
      type: "int",
      defaultValue: 0,
      label: "Pool Size",
      desc: "Connection pool size",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "db",
      type: "int",
      defaultValue: 0,
      label: "DB",
      desc: "Redis database index",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "channel",
      type: "string",
      defaultValue: "default",
      label: "Channel",
      desc: "Pub/sub channel. Supports ${metadata.key} substitution",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }],
    label: "PublisherNode",
    desc: "Redis pub/sub publisher. Channel supports ${metadata.key} substitution. Subscriber count stored in metadata.result. Routes to Success/Failure",
    icon: "",
    relationTypes: ["Success", "Failure"],
    disabled: false,
    version: "",
    componentKind: "nc"
  }, {
    type: "x/wukongimSender",
    category: "external/wukongim",
    fields: [{
      name: "server",
      type: "string",
      defaultValue: "tcp://175.27.245.108:15100",
      label: "Server",
      desc: "WuKongIM server address, format: tcp://host:port",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false,
      ref: "primary"
    }, {
      name: "uid",
      type: "string",
      defaultValue: "test1",
      label: "UID",
      desc: "Login user UID",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }, {
      name: "token",
      type: "string",
      defaultValue: "test1",
      label: "Token",
      desc: "Login authentication token",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false,
      ref: "shared"
    }, {
      name: "channelType",
      type: "string",
      defaultValue: "1",
      label: "Channel Type",
      desc: "Channel type: 1(personal), 2(group), 3(customer service)",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "channelId",
      type: "string",
      defaultValue: "test2",
      label: "Channel ID",
      desc: "Target channel ID, supports ${metadata.key} and ${msg.key} substitution",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }, {
      name: "connectTimeout",
      type: "int64",
      defaultValue: 5,
      label: "Connect Timeout (s)",
      desc: "Connection timeout in seconds",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "protoVersion",
      type: "int",
      defaultValue: 5,
      label: "Proto Version",
      desc: "Communication protocol version",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "pingInterval",
      type: "int64",
      defaultValue: 30,
      label: "Ping Interval (s)",
      desc: "Heartbeat interval in seconds",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "reconnect",
      type: "bool",
      defaultValue: true,
      label: "Reconnect",
      desc: "Auto-reconnect on disconnect",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "autoAck",
      type: "bool",
      defaultValue: true,
      label: "Auto Ack",
      desc: "Auto-acknowledge messages",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "noPersist",
      type: "bool",
      defaultValue: false,
      label: "No Persist",
      desc: "Do not persist messages",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "syncOnce",
      type: "bool",
      defaultValue: false,
      label: "Sync Once",
      desc: "Sync send, only online users receive",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "redDot",
      type: "bool",
      defaultValue: true,
      label: "Red Dot",
      desc: "Show red dot on receiver side",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "noEncrypt",
      type: "bool",
      defaultValue: false,
      label: "No Encrypt",
      desc: "Do not encrypt messages",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }],
    label: "WukongimSender",
    desc: "WuKongIM client for sending messages. Routes to Success/Failure",
    icon: "",
    relationTypes: ["Success", "Failure"],
    disabled: false,
    version: "",
    componentKind: "nc"
  }, {
    type: "exprFilter",
    category: "filter",
    fields: [{
      name: "expr",
      type: "string",
      defaultValue: "",
      label: "Expression",
      desc: "Boolean expression for filtering. Available: id, ts, data, msg, metadata, type, dataType. Example: msg.temperature > 50",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }],
    label: "ExprFilterNode",
    desc: "Filter messages using expr-lang expressions. Expression must return boolean. Routes to True/False. Variables: id, ts, data, msg, metadata, type, dataType",
    icon: "",
    relationTypes: ["True", "False", "Failure"],
    disabled: false,
    version: "",
    componentKind: "nc"
  }, {
    type: "fieldFilter",
    category: "filter",
    fields: [{
      name: "checkAllKeys",
      type: "bool",
      defaultValue: false,
      label: "Check All Keys",
      desc: "true=ALL fields must exist, false=ANY field exists is sufficient",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "dataNames",
      type: "string",
      defaultValue: "",
      label: "Data Fields",
      desc: "Comma-separated field names to check in message data (JSON only)",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "metadataNames",
      type: "string",
      defaultValue: "",
      label: "Metadata Fields",
      desc: "Comma-separated field names to check in message metadata",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }],
    label: "FieldFilterNode",
    desc: "Filter messages by checking existence of specified fields in message data (JSON) and metadata. checkAllKeys controls AND/OR logic. Routes to True/False",
    icon: "",
    relationTypes: ["True", "False", "Failure"],
    disabled: false,
    version: "",
    componentKind: "nc"
  }, {
    type: "groupFilter",
    category: "filter",
    fields: [{
      name: "allMatches",
      type: "bool",
      defaultValue: false,
      label: "All Matches",
      desc: "true=AND logic (all must pass), false=OR logic (any passes)",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "nodeIds",
      type: "",
      defaultValue: null,
      label: "Node IDs",
      desc: "Comma-separated filter node IDs or string array",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }, {
      name: "timeout",
      type: "int",
      defaultValue: 0,
      label: "Timeout",
      desc: "Execution timeout in seconds, 0=no limit",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }],
    label: "GroupFilterNode",
    desc: "Group multiple filter nodes and evaluate collectively. allMatches=true requires all to pass (AND), false requires any to pass (OR). Routes to True/False",
    icon: "",
    relationTypes: ["True", "False", "Failure"],
    disabled: false,
    version: "",
    componentKind: "nc"
  }, {
    type: "jsFilter",
    category: "filter",
    fields: [{
      name: "jsScript",
      type: "string",
      defaultValue: "return msg.temperature > 50;",
      label: "Filter Script",
      desc: "JavaScript expression that returns true to pass, false to reject. Available variables: msg (message body), metadata, msgType (message type)",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }],
    label: "JsFilterNode",
    desc: "Filter messages using a JavaScript expression. Returns true routes to True, false routes to False. Available variables: msg (message body), metadata, msgType, dataType",
    icon: "",
    relationTypes: ["True", "False", "Failure"],
    disabled: false,
    version: "",
    componentKind: "nc"
  }, {
    type: "jsSwitch",
    category: "filter",
    fields: [{
      name: "jsScript",
      type: "string",
      defaultValue: "return ['msgType1','msgType2'];",
      label: "Switch Script",
      desc: "JavaScript script that returns an array of routing relation types. Example: return ['route1','route2'];",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }],
    label: "JsSwitchNode",
    desc: "Use JavaScript to determine message routing paths. The script must return an array of relation type strings. Available variables: msg, metadata, msgType, dataType",
    icon: "",
    relationTypes: [],
    disabled: false,
    version: "",
    componentKind: "nc"
  }, {
    type: "msgTypeSwitch",
    category: "filter",
    fields: null,
    label: "MsgTypeSwitchNode",
    desc: "Route messages to connections matching their msgType. No configuration needed. Unmatched goes to Default",
    icon: "",
    relationTypes: [],
    disabled: false,
    version: "",
    componentKind: "nc"
  }, {
    type: "x/luaFilter",
    category: "filter/lua",
    fields: [{
      name: "script",
      type: "string",
      defaultValue: "return msg.temperature > 50",
      label: "Script",
      desc: "Lua function body or .lua file path, function signature: Filter(msg, metadata, msgType, dataType) returns bool",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }],
    label: "LuaFilter",
    desc: "Filter messages using Lua script. Script must return boolean. Routes to True/False",
    icon: "",
    relationTypes: ["True", "False", "Failure"],
    disabled: false,
    version: "",
    componentKind: "nc"
  }, {
    type: "flow",
    category: "flow",
    fields: [{
      name: "targetId",
      type: "string",
      defaultValue: "",
      label: "Target Chain ID",
      desc: "Sub-rule chain ID to execute",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }, {
      name: "extend",
      type: "bool",
      defaultValue: false,
      label: "Extend",
      desc: "true=forward each sub-chain output directly, false=merge all outputs into single result",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }],
    label: "ChainNode",
    desc: "Execute a sub-rule chain by targetId. extend=true forwards each output directly, false merges all outputs. Routes to Success/Failure",
    icon: "",
    relationTypes: ["Success", "Failure"],
    disabled: false,
    version: "",
    componentKind: "nc"
  }, {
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
  }, {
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
  }, {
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
  }, {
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
  }, {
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
  }, {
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
  }, {
    type: "ci/gitClone",
    category: "github.com/rulego/rulego-components-ci/ci/action",
    fields: [{
      name: "repository",
      type: "string",
      defaultValue: "",
      label: "Repository",
      desc: "Git repository URL",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "directory",
      type: "string",
      defaultValue: "",
      label: "Directory",
      desc: "Local directory to clone into",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "reference",
      type: "string",
      defaultValue: "refs/heads/main",
      label: "Reference",
      desc: "Branch or tag reference, e.g. refs/heads/main",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "authType",
      type: "string",
      defaultValue: "token",
      label: "Auth Type",
      desc: "Authentication type: ssh, password, token",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "authUser",
      type: "string",
      defaultValue: "",
      label: "Auth User",
      desc: "Authentication username",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "authPassword",
      type: "string",
      defaultValue: "${vars.token}",
      label: "Auth Password",
      desc: "Authentication password or token",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "authPemFile",
      type: "string",
      defaultValue: "",
      label: "Auth PEM File",
      desc: "SSH private key file path",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "proxyUrl",
      type: "string",
      defaultValue: "",
      label: "Proxy URL",
      desc: "Proxy server URL",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "proxyUsername",
      type: "string",
      defaultValue: "",
      label: "Proxy Username",
      desc: "Proxy authentication username",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "proxyPassword",
      type: "string",
      defaultValue: "",
      label: "Proxy Password",
      desc: "Proxy authentication password",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }],
    label: "GitCloneNode",
    desc: "Git clone repository to local directory. Supports ssh, password, token auth. Routes to Success/Failure",
    icon: "",
    relationTypes: ["Success", "Failure"],
    disabled: false,
    version: "",
    componentKind: "nc"
  }, {
    type: "ci/gitCommit",
    category: "github.com/rulego/rulego-components-ci/ci/action",
    fields: [{
      name: "directory",
      type: "string",
      defaultValue: "",
      label: "Directory",
      desc: "Local git repository directory",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "pattern",
      type: "string",
      defaultValue: "",
      label: "Pattern",
      desc: "File pattern to add, e.g. * or *.go",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "message",
      type: "string",
      defaultValue: "",
      label: "Message",
      desc: "Commit message",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "signature",
      type: "struct",
      defaultValue: {
        authorName: "",
        authorEmail: ""
      },
      label: "Signature",
      desc: "Commit signature",
      validate: "",
      rules: null,
      fields: [{
        name: "authorName",
        type: "string",
        defaultValue: "",
        label: "Author Name",
        desc: "Commit author name",
        validate: "",
        rules: null,
        fields: null,
        component: null,
        required: false
      }, {
        name: "authorEmail",
        type: "string",
        defaultValue: "",
        label: "Author Email",
        desc: "Commit author email",
        validate: "",
        rules: null,
        fields: null,
        component: null,
        required: false
      }],
      component: null,
      required: false
    }],
    label: "GitCommitNode",
    desc: "Git commit changes with message. Routes to Success/Failure",
    icon: "",
    relationTypes: ["Success", "Failure"],
    disabled: false,
    version: "",
    componentKind: "nc"
  }, {
    type: "ci/gitCreateTag",
    category: "github.com/rulego/rulego-components-ci/ci/action",
    fields: [{
      name: "directory",
      type: "string",
      defaultValue: "",
      label: "Directory",
      desc: "Local git repository directory",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "tag",
      type: "string",
      defaultValue: "",
      label: "Tag",
      desc: "Tag name to create",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "message",
      type: "string",
      defaultValue: "",
      label: "Message",
      desc: "Tag message",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "signature",
      type: "struct",
      defaultValue: {
        authorName: "",
        authorEmail: ""
      },
      label: "Signature",
      desc: "Tag signature",
      validate: "",
      rules: null,
      fields: [{
        name: "authorName",
        type: "string",
        defaultValue: "",
        label: "Author Name",
        desc: "Commit author name",
        validate: "",
        rules: null,
        fields: null,
        component: null,
        required: false
      }, {
        name: "authorEmail",
        type: "string",
        defaultValue: "",
        label: "Author Email",
        desc: "Commit author email",
        validate: "",
        rules: null,
        fields: null,
        component: null,
        required: false
      }],
      component: null,
      required: false
    }],
    label: "GitCreateTagNode",
    desc: "Git create tag at specified commit. Routes to Success/Failure",
    icon: "",
    relationTypes: ["Success", "Failure"],
    disabled: false,
    version: "",
    componentKind: "nc"
  }, {
    type: "ci/gitLog",
    category: "github.com/rulego/rulego-components-ci/ci/action",
    fields: [{
      name: "directory",
      type: "string",
      defaultValue: "",
      label: "Directory",
      desc: "Local git repository directory",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "limit",
      type: "int",
      defaultValue: 10,
      label: "Limit",
      desc: "Max number of log entries, 0 means no limit",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "startTime",
      type: "string",
      defaultValue: "",
      label: "Start Time",
      desc: "Start time filter, format: yyyy-MM-dd or yyyy-MM-dd HH:mm:ss",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "endTime",
      type: "string",
      defaultValue: "",
      label: "End Time",
      desc: "End time filter, format: yyyy-MM-dd or yyyy-MM-dd HH:mm:ss",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }],
    label: "GitLogNode",
    desc: "Git log to retrieve commit history. Routes to Success/Failure",
    icon: "",
    relationTypes: ["Success", "Failure"],
    disabled: false,
    version: "",
    componentKind: "nc"
  }, {
    type: "ci/gitPush",
    category: "github.com/rulego/rulego-components-ci/ci/action",
    fields: [{
      name: "repository",
      type: "string",
      defaultValue: "",
      label: "Repository",
      desc: "Git repository URL",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "directory",
      type: "string",
      defaultValue: "",
      label: "Directory",
      desc: "Local git repository directory",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "refSpecs",
      type: "string",
      defaultValue: "refs/heads/main:refs/heads/main",
      label: "Ref Specs",
      desc: "Ref specs for push, comma-separated, e.g. refs/heads/main:refs/heads/main",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "authType",
      type: "string",
      defaultValue: "token",
      label: "Auth Type",
      desc: "Authentication type: ssh, password, token",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "authUser",
      type: "string",
      defaultValue: "",
      label: "Auth User",
      desc: "Authentication username",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "authPassword",
      type: "string",
      defaultValue: "${vars.token}",
      label: "Auth Password",
      desc: "Authentication password or token",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "authPemFile",
      type: "string",
      defaultValue: "",
      label: "Auth PEM File",
      desc: "SSH private key file path",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "proxyUrl",
      type: "string",
      defaultValue: "",
      label: "Proxy URL",
      desc: "Proxy server URL",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "proxyUsername",
      type: "string",
      defaultValue: "",
      label: "Proxy Username",
      desc: "Proxy authentication username",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "proxyPassword",
      type: "string",
      defaultValue: "",
      label: "Proxy Password",
      desc: "Proxy authentication password",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }],
    label: "GitPushNode",
    desc: "Git push to remote repository. Routes to Success/Failure",
    icon: "",
    relationTypes: ["Success", "Failure"],
    disabled: false,
    version: "",
    componentKind: "nc"
  }, {
    type: "ci/ps",
    category: "github.com/rulego/rulego-components-ci/ci/action",
    fields: [{
      name: "options",
      type: "array",
      defaultValue: null,
      label: "Options",
      desc: "Metrics to query: host/info, cpu/info, cpu/percent, mem/virtualMemory, mem/swapMemory, disk/usage, disk/ioCounters, net/ioCounters, net/interfaces",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }],
    label: "PsNode",
    desc: "Execute shell command and capture output. Routes to Success/Failure",
    icon: "",
    relationTypes: ["Success", "Failure"],
    disabled: false,
    version: "",
    componentKind: "nc"
  }, {
    type: "x/modbus",
    category: "github.com/rulego/rulego-components-iot/external/modbus",
    fields: [{
      name: "server",
      type: "string",
      defaultValue: "tcp://127.0.0.1:502",
      label: "Server",
      desc: "Modbus server address, format: tcp://host:port or rtu:///dev/ttyUSB0",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false,
      ref: "primary"
    }, {
      name: "cmd",
      type: "string",
      defaultValue: "ReadCoils",
      label: "Command",
      desc: "Modbus command: ReadCoils, ReadRegisters, WriteCoil, WriteRegister, etc.",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "unitId",
      type: "uint8",
      defaultValue: 1,
      label: "Unit ID",
      desc: "Modbus slave unit ID",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "address",
      type: "string",
      defaultValue: "50",
      label: "Address",
      desc: "",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "quantity",
      type: "string",
      defaultValue: "1",
      label: "Quantity",
      desc: "",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "value",
      type: "string",
      defaultValue: "1",
      label: "Value",
      desc: "",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "regType",
      type: "string",
      defaultValue: "0",
      label: "Register Type",
      desc: "Register type: 0=Holding, 1=Input",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "tcpConfig",
      type: "struct",
      defaultValue: {
        timeout: 5,
        certPath: "",
        keyPath: "",
        caPath: ""
      },
      label: "TCP Config",
      desc: "TCP connection configuration",
      validate: "",
      rules: null,
      fields: [{
        name: "timeout",
        type: "int64",
        defaultValue: 5,
        label: "Timeout",
        desc: "Request timeout in seconds",
        validate: "",
        rules: null,
        fields: null,
        component: null,
        required: false
      }, {
        name: "certPath",
        type: "string",
        defaultValue: "",
        label: "Cert Path",
        desc: "TLS client certificate file path",
        validate: "",
        rules: null,
        fields: null,
        component: null,
        required: false
      }, {
        name: "keyPath",
        type: "string",
        defaultValue: "",
        label: "Key Path",
        desc: "TLS client private key file path",
        validate: "",
        rules: null,
        fields: null,
        component: null,
        required: false
      }, {
        name: "caPath",
        type: "string",
        defaultValue: "",
        label: "CA Path",
        desc: "TLS CA certificate file path",
        validate: "",
        rules: null,
        fields: null,
        component: null,
        required: false
      }],
      component: null,
      required: false
    }, {
      name: "rtuConfig",
      type: "struct",
      defaultValue: {
        speed: 19200,
        dataBits: 8,
        parity: 0,
        stopBits: 2
      },
      label: "RTU Config",
      desc: "RTU serial configuration",
      validate: "",
      rules: null,
      fields: [{
        name: "speed",
        type: "uint",
        defaultValue: 19200,
        label: "Speed",
        desc: "Serial link speed in bps",
        validate: "",
        rules: null,
        fields: null,
        component: null,
        required: false
      }, {
        name: "dataBits",
        type: "uint",
        defaultValue: 8,
        label: "Data Bits",
        desc: "Bits per serial character: 5, 6, 7, 8",
        validate: "",
        rules: null,
        fields: null,
        component: null,
        required: false
      }, {
        name: "parity",
        type: "uint",
        defaultValue: 0,
        label: "Parity",
        desc: "Parity mode: 0=None, 1=Odd, 2=Even",
        validate: "",
        rules: null,
        fields: null,
        component: null,
        required: false
      }, {
        name: "stopBits",
        type: "uint",
        defaultValue: 2,
        label: "Stop Bits",
        desc: "Stop bits: 1, 2",
        validate: "",
        rules: null,
        fields: null,
        component: null,
        required: false
      }],
      component: null,
      required: false
    }, {
      name: "encodingConfig",
      type: "struct",
      defaultValue: {
        endianness: 1,
        wordOrder: 1
      },
      label: "Encoding Config",
      desc: "Data encoding configuration",
      validate: "",
      rules: null,
      fields: [{
        name: "endianness",
        type: "uint",
        defaultValue: 1,
        label: "Endianness",
        desc: "Register endianness: 1=Big Endian, 2=Little Endian",
        validate: "",
        rules: null,
        fields: null,
        component: null,
        required: false
      }, {
        name: "wordOrder",
        type: "uint",
        defaultValue: 1,
        label: "Word Order",
        desc: "Word order for 32-bit registers: 1=High Word First, 2=Low Word First",
        validate: "",
        rules: null,
        fields: null,
        component: null,
        required: false
      }],
      component: null,
      required: false
    }],
    label: "ModbusNode",
    desc: "Modbus client for reading/writing registers. Supports TCP and RTU. Routes to Success/Failure",
    icon: "",
    relationTypes: ["Success", "Failure"],
    disabled: false,
    version: "",
    componentKind: "nc"
  }, {
    type: "x/opcuaRead",
    category: "github.com/rulego/rulego-components-iot/external/opcua",
    fields: [{
      name: "server",
      type: "string",
      defaultValue: "opc.tcp://127.0.0.1:53530/OPCUA/SimulationServer",
      label: "Server",
      desc: "OPC UA server endpoint, format: opc.tcp://host:port",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false,
      ref: "primary"
    }, {
      name: "policy",
      type: "string",
      defaultValue: "None",
      label: "Security Policy",
      desc: "Security policy: None, Basic128Rsa15, Basic256, Basic256Sha256",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "mode",
      type: "string",
      defaultValue: "none",
      label: "Security Mode",
      desc: "Security mode: None, Sign, SignAndEncrypt",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "auth",
      type: "string",
      defaultValue: "anonymous",
      label: "Auth Mode",
      desc: "Authentication mode: Anonymous, UserName, Certificate",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "username",
      type: "string",
      defaultValue: "",
      label: "Username",
      desc: "Authentication username",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false,
      ref: "shared"
    }, {
      name: "password",
      type: "string",
      defaultValue: "",
      label: "Password",
      desc: "Authentication password",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false,
      ref: "shared"
    }, {
      name: "certFile",
      type: "string",
      defaultValue: "",
      label: "Cert File",
      desc: "Client certificate file path",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false,
      ref: "shared"
    }, {
      name: "certKeyFile",
      type: "string",
      defaultValue: "",
      label: "Cert Key File",
      desc: "Client private key file path",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false,
      ref: "shared"
    }],
    label: "ReadNode",
    desc: "OPC-UA client for reading node values. Routes to Success/Failure",
    icon: "",
    relationTypes: ["Success", "Failure"],
    disabled: false,
    version: "",
    componentKind: "nc"
  }, {
    type: "x/opcuaWrite",
    category: "github.com/rulego/rulego-components-iot/external/opcua",
    fields: [{
      name: "server",
      type: "string",
      defaultValue: "opc.tcp://127.0.0.1:53530/OPCUA/SimulationServer",
      label: "Server",
      desc: "OPC UA server endpoint, format: opc.tcp://host:port",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false,
      ref: "primary"
    }, {
      name: "policy",
      type: "string",
      defaultValue: "None",
      label: "Security Policy",
      desc: "Security policy: None, Basic128Rsa15, Basic256, Basic256Sha256",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "mode",
      type: "string",
      defaultValue: "none",
      label: "Security Mode",
      desc: "Security mode: None, Sign, SignAndEncrypt",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "auth",
      type: "string",
      defaultValue: "anonymous",
      label: "Auth Mode",
      desc: "Authentication mode: Anonymous, UserName, Certificate",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "username",
      type: "string",
      defaultValue: "",
      label: "Username",
      desc: "Authentication username",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false,
      ref: "shared"
    }, {
      name: "password",
      type: "string",
      defaultValue: "",
      label: "Password",
      desc: "Authentication password",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false,
      ref: "shared"
    }, {
      name: "certFile",
      type: "string",
      defaultValue: "",
      label: "Cert File",
      desc: "Client certificate file path",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false,
      ref: "shared"
    }, {
      name: "certKeyFile",
      type: "string",
      defaultValue: "",
      label: "Cert Key File",
      desc: "Client private key file path",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false,
      ref: "shared"
    }],
    label: "WriteNode",
    desc: "OPC-UA client for writing node values. Routes to Success/Failure",
    icon: "",
    relationTypes: ["Success", "Failure"],
    disabled: false,
    version: "",
    componentKind: "nc"
  }, {
    type: "x/serialControl",
    category: "github.com/rulego/rulego-components-iot/external/serial",
    fields: [{
      name: "port",
      type: "string",
      defaultValue: "",
      label: "Port",
      desc: "Serial port name, e.g. COM1, /dev/ttyUSB0",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false,
      ref: "primary"
    }, {
      name: "baudRate",
      type: "int",
      defaultValue: 115200,
      label: "Baud Rate",
      desc: "Serial baud rate, e.g. 9600, 115200",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "dataBits",
      type: "int",
      defaultValue: 8,
      label: "Data Bits",
      desc: "Data bits per character: 5, 6, 7, 8",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "stopBits",
      type: "string",
      defaultValue: "1",
      label: "Stop Bits",
      desc: "Stop bits: 1, 1.5, 2",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "parity",
      type: "string",
      defaultValue: "N",
      label: "Parity",
      desc: "Parity: N=None, O=Odd, E=Even, M=Mark, S=Space",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "dtr",
      type: "bool",
      defaultValue: true,
      label: "DTR",
      desc: "Data Terminal Ready signal",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "rts",
      type: "bool",
      defaultValue: false,
      label: "RTS",
      desc: "Request To Send signal",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "action",
      type: "string",
      defaultValue: "close",
      label: "Action",
      desc: "",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }],
    label: "SerialControlNode",
    desc: "",
    icon: "",
    relationTypes: ["Success", "Failure"],
    disabled: false,
    version: "",
    componentKind: "nc"
  }, {
    type: "x/serialIn",
    category: "github.com/rulego/rulego-components-iot/external/serial",
    fields: [{
      name: "port",
      type: "string",
      defaultValue: "",
      label: "Port",
      desc: "Serial port name, e.g. COM1, /dev/ttyUSB0",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false,
      ref: "primary"
    }, {
      name: "baudRate",
      type: "int",
      defaultValue: 115200,
      label: "Baud Rate",
      desc: "Serial baud rate, e.g. 9600, 115200",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "dataBits",
      type: "int",
      defaultValue: 8,
      label: "Data Bits",
      desc: "Data bits per character: 5, 6, 7, 8",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "stopBits",
      type: "string",
      defaultValue: "1",
      label: "Stop Bits",
      desc: "Stop bits: 1, 1.5, 2",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "parity",
      type: "string",
      defaultValue: "N",
      label: "Parity",
      desc: "Parity: N=None, O=Odd, E=Even, M=Mark, S=Space",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "dtr",
      type: "bool",
      defaultValue: true,
      label: "DTR",
      desc: "Data Terminal Ready signal",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "rts",
      type: "bool",
      defaultValue: false,
      label: "RTS",
      desc: "Request To Send signal",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "startChar",
      type: "string",
      defaultValue: "",
      label: "Start Char",
      desc: "Optional start character",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "splitType",
      type: "string",
      defaultValue: "timeout",
      label: "Split Type",
      desc: "Split mode: char, timeout, fixed",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "splitKey",
      type: "string",
      defaultValue: "",
      label: "Split Key",
      desc: "Split char (e.g. \\n) or length",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "splitTimeout",
      type: "int64",
      defaultValue: 100,
      label: "Split Timeout",
      desc: "Read split timeout in ms",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "dataType",
      type: "string",
      defaultValue: "text",
      label: "Data Type",
      desc: "Output data type: text, binary, hex, base64",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }],
    label: "SerialInNode",
    desc: "",
    icon: "",
    relationTypes: ["Success", "Failure"],
    disabled: false,
    version: "",
    componentKind: "nc"
  }, {
    type: "x/serialOut",
    category: "github.com/rulego/rulego-components-iot/external/serial",
    fields: [{
      name: "port",
      type: "string",
      defaultValue: "",
      label: "Port",
      desc: "Serial port name, e.g. COM1, /dev/ttyUSB0",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false,
      ref: "primary"
    }, {
      name: "baudRate",
      type: "int",
      defaultValue: 115200,
      label: "Baud Rate",
      desc: "Serial baud rate, e.g. 9600, 115200",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "dataBits",
      type: "int",
      defaultValue: 8,
      label: "Data Bits",
      desc: "Data bits per character: 5, 6, 7, 8",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "stopBits",
      type: "string",
      defaultValue: "1",
      label: "Stop Bits",
      desc: "Stop bits: 1, 1.5, 2",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "parity",
      type: "string",
      defaultValue: "N",
      label: "Parity",
      desc: "Parity: N=None, O=Odd, E=Even, M=Mark, S=Space",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "dtr",
      type: "bool",
      defaultValue: true,
      label: "DTR",
      desc: "Data Terminal Ready signal",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "rts",
      type: "bool",
      defaultValue: false,
      label: "RTS",
      desc: "Request To Send signal",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "data",
      type: "string",
      defaultValue: "",
      label: "Data",
      desc: "",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "addChar",
      type: "string",
      defaultValue: "\r\n",
      label: "Add Char",
      desc: "Character appended when sending, e.g. \\r\\n",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "dataType",
      type: "string",
      defaultValue: "text",
      label: "Data Type",
      desc: "Data type: text, hex, base64",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }],
    label: "SerialOutNode",
    desc: "",
    icon: "",
    relationTypes: ["Success", "Failure"],
    disabled: false,
    version: "",
    componentKind: "nc"
  }, {
    type: "x/serialRequest",
    category: "github.com/rulego/rulego-components-iot/external/serial",
    fields: [{
      name: "port",
      type: "string",
      defaultValue: "",
      label: "Port",
      desc: "Serial port name, e.g. COM1, /dev/ttyUSB0",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false,
      ref: "primary"
    }, {
      name: "baudRate",
      type: "int",
      defaultValue: 115200,
      label: "Baud Rate",
      desc: "Serial baud rate, e.g. 9600, 115200",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "dataBits",
      type: "int",
      defaultValue: 8,
      label: "Data Bits",
      desc: "Data bits per character: 5, 6, 7, 8",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "stopBits",
      type: "string",
      defaultValue: "1",
      label: "Stop Bits",
      desc: "Stop bits: 1, 1.5, 2",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "parity",
      type: "string",
      defaultValue: "N",
      label: "Parity",
      desc: "Parity: N=None, O=Odd, E=Even, M=Mark, S=Space",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "dtr",
      type: "bool",
      defaultValue: true,
      label: "DTR",
      desc: "Data Terminal Ready signal",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "rts",
      type: "bool",
      defaultValue: false,
      label: "RTS",
      desc: "Request To Send signal",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "data",
      type: "string",
      defaultValue: "",
      label: "Data",
      desc: "",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "addChar",
      type: "string",
      defaultValue: "",
      label: "Add Char",
      desc: "Character appended when sending, e.g. \\r\\n",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "dataType",
      type: "string",
      defaultValue: "text",
      label: "Data Type",
      desc: "Data type: text, hex, base64",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "startChar",
      type: "string",
      defaultValue: "",
      label: "Start Char",
      desc: "Optional start character",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "splitType",
      type: "string",
      defaultValue: "timeout",
      label: "Split Type",
      desc: "Split mode: char, timeout, fixed",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "splitKey",
      type: "string",
      defaultValue: "",
      label: "Split Key",
      desc: "Split char (e.g. \\n) or length",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "splitTimeout",
      type: "int64",
      defaultValue: 100,
      label: "Split Timeout",
      desc: "Read split timeout in ms",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "dataType",
      type: "string",
      defaultValue: "text",
      label: "Data Type",
      desc: "Output data type: text, binary, hex, base64",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "requestTimeout",
      type: "int64",
      defaultValue: 10000,
      label: "Request Timeout",
      desc: "Request total timeout in ms",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }],
    label: "SerialRequestNode",
    desc: "",
    icon: "",
    relationTypes: ["Success", "Failure"],
    disabled: false,
    version: "",
    componentKind: "nc"
  }, {
    type: "x/streamAggregator",
    category: "stats/streamsql",
    fields: [{
      name: "sql",
      type: "string",
      defaultValue: "",
      label: "SQL",
      desc: "Aggregation SQL query. Must contain GROUP BY/window functions. Example: SELECT AVG(temperature) FROM stream GROUP BY TumblingWindow('5s')",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }],
    label: "StreamAggregatorNode",
    desc: "Stream aggregation node. Processes aggregation SQL with window functions. Original data passes via Success, aggregation results via window_event",
    icon: "",
    relationTypes: ["Success", "Failure", "window_event"],
    disabled: false,
    version: "",
    componentKind: "nc"
  }, {
    type: "x/streamTransform",
    category: "stats/streamsql",
    fields: [{
      name: "sql",
      type: "string",
      defaultValue: "",
      label: "SQL",
      desc: "Non-aggregation SQL for filtering/transforming. Example: SELECT temperature FROM stream WHERE temperature > 20",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }],
    label: "StreamTransformNode",
    desc: "Stream transform node. Processes non-aggregation SQL for filtering and field transformation. Supports single and array JSON input. Routes to Success/Failure",
    icon: "",
    relationTypes: ["Success", "Failure"],
    disabled: false,
    version: "",
    componentKind: "nc"
  }, {
    type: "exprTransform",
    category: "transform",
    fields: [{
      name: "expr",
      type: "string",
      defaultValue: "",
      label: "Expression",
      desc: "Single expression to transform msg. Result replaces msg data. Takes priority over mapping",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "mapping",
      type: "map",
      defaultValue: null,
      label: "Mapping",
      desc: "Field-to-expression map, e.g. {\"name\":\"upper(msg.name)\"}. Used when expr is empty",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }],
    label: "ExprTransformNode",
    desc: "Transform messages using expr-lang. Single expr replaces msg, or mapping creates multi-field JSON. Variables: id, ts, data, msg, metadata, type, dataType. Routes to Success/Failure",
    icon: "",
    relationTypes: ["Success", "Failure"],
    disabled: false,
    version: "",
    componentKind: "nc"
  }, {
    type: "jsTransform",
    category: "transform",
    fields: [{
      name: "jsScript",
      type: "string",
      defaultValue: "return {'msg':msg,'metadata':metadata,'msgType':msgType,'dataType':dataType};",
      label: "Transform Script",
      desc: "JavaScript script, must return {'msg':msg,'metadata':metadata,'msgType':msgType}. Params: msg, metadata, msgType, dataType",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }],
    label: "JsTransformNode",
    desc: "Transform messages using JavaScript. Must return {'msg':msg,'metadata':metadata,'msgType':msgType}. Params: msg, metadata, msgType, dataType.",
    icon: "",
    relationTypes: ["Success", "Failure"],
    disabled: false,
    version: "",
    componentKind: "nc"
  }, {
    type: "metadataTransform",
    category: "transform",
    fields: [{
      name: "mapping",
      type: "map",
      defaultValue: {
        temperature: "msg.temperature"
      },
      label: "Mapping",
      desc: "Field-to-expression map, e.g. {\"temperature\":\"msg.temperature\"}",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }, {
      name: "isNew",
      type: "bool",
      defaultValue: false,
      label: "Is New",
      desc: "true=create new metadata structure, false=update existing keys",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }],
    label: "MetadataTransformNode",
    desc: "Transform message metadata using expr-lang mapping. isNew=true replaces all metadata, false updates existing keys. Variables: id, ts, data, msg, metadata, type, dataType",
    icon: "",
    relationTypes: ["Success", "Failure"],
    disabled: false,
    version: "",
    componentKind: "nc"
  }, {
    type: "text/template",
    category: "transform",
    fields: [{
      name: "template",
      type: "string",
      defaultValue: "\"id\": \"{{ .id}}\"\n\"ts\": \"{{ .ts}}\"\n\"type\": \"{{ .type}}\"\n\"msgType\": \"{{ .msgType}}\"\n\"data\": \"{{ .data | escape}}\"\n\"dataType\": \"{{ .dataType}}\"\n",
      label: "Template",
      desc: "Go text/template content or 'file:/path/to/template'. Variables: .id, .ts, .data, .msg, .metadata, .type, .dataType",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }],
    label: "TemplateNode",
    desc: "Transform messages using Go text/template. Variables: .id, .ts, .data, .msg, .metadata, .type, .dataType. Supports 'file:' prefix for external templates. Routes to Success/Failure",
    icon: "",
    relationTypes: ["Success", "Failure"],
    disabled: false,
    version: "",
    componentKind: "nc"
  }, {
    type: "x/luaTransform",
    category: "transform/lua",
    fields: [{
      name: "script",
      type: "string",
      defaultValue: "return msg, metadata, msgType",
      label: "Script",
      desc: "Lua function body or .lua file path, function signature: Transform(msg, metadata, msgType, dataType) returns msg, metadata, msgType",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }],
    label: "LuaTransform",
    desc: "Transform messages using Lua script. Script must return table with msg, metadata, msgType. Routes to Success/Failure",
    icon: "",
    relationTypes: ["Success", "Failure"],
    disabled: false,
    version: "",
    componentKind: "nc"
  }, {
    type: "endpoint/http",
    category: "endpoint",
    fields: [{
      name: "server",
      type: "string",
      defaultValue: ":6333",
      label: "Server",
      desc: "HTTP server address and port to bind to, e.g. :8080, 0.0.0.0:9090",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false,
      ref: "primary"
    }, {
      name: "certFile",
      type: "string",
      defaultValue: "",
      label: "Cert File",
      desc: "SSL/TLS certificate file path; provide together with certKeyFile to enable HTTPS",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false,
      ref: "shared"
    }, {
      name: "certKeyFile",
      type: "string",
      defaultValue: "",
      label: "Cert Key File",
      desc: "SSL/TLS private key file path; provide together with certFile to enable HTTPS",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false,
      ref: "shared"
    }, {
      name: "allowCors",
      type: "bool",
      defaultValue: false,
      label: "Allow CORS",
      desc: "Enable Cross-Origin Resource Sharing for browser access",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "readTimeout",
      type: "int",
      defaultValue: 10,
      label: "Read Timeout",
      desc: "Max duration in seconds for reading the entire request, default 10",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "writeTimeout",
      type: "int",
      defaultValue: 10,
      label: "Write Timeout",
      desc: "Max duration in seconds for writing the response, default 10",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "idleTimeout",
      type: "int",
      defaultValue: 60,
      label: "Idle Timeout",
      desc: "Max duration in seconds to wait for the next keep-alive request, default 60",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "disableKeepalive",
      type: "bool",
      defaultValue: false,
      label: "Disable Keepalive",
      desc: "Disable HTTP keep-alive connections, each request uses a new connection",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }],
    label: "Rest",
    desc: "HTTP/REST server endpoint for receiving and processing HTTP requests",
    icon: "",
    relationTypes: [],
    disabled: false,
    version: "",
    componentKind: "ec",
    router: {
      from: {
        path: {
          name: "path",
          type: "string",
          defaultValue: null,
          label: "Path",
          desc: "HTTP route path pattern; supports {param} (e.g. /api/device/{deviceId}) and *filepath catch-all. HTTP method is set via router params, not here",
          validate: "",
          rules: null,
          fields: null,
          component: null,
          required: true
        }
      }
    }
  }, {
    type: "endpoint/mcpServer",
    category: "endpoint",
    fields: [{
      name: "server",
      type: "string",
      defaultValue: ":6334",
      label: "Server Address",
      desc: "Address to listen on, e.g. :8080",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }, {
      name: "certFile",
      type: "string",
      defaultValue: "",
      label: "Cert File",
      desc: "TLS certificate file path",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "certKeyFile",
      type: "string",
      defaultValue: "",
      label: "Cert Key File",
      desc: "TLS private key file path",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "allowCors",
      type: "bool",
      defaultValue: false,
      label: "Allow CORS",
      desc: "Enable Cross-Origin Resource Sharing",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "name",
      type: "string",
      defaultValue: "",
      label: "Server Name",
      desc: "MCP server name. Defaults to RuleChain name",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "version",
      type: "string",
      defaultValue: "",
      label: "Server Version",
      desc: "MCP server version. Defaults to RuleChain version",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "basePath",
      type: "string",
      defaultValue: "",
      label: "Base Path",
      desc: "Root path for MCP endpoints. Defaults to /api/v1/rules/{ruleChain.id}/mcp",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }],
    label: "McpServer",
    desc: "Expose RuleChains as MCP tools via SSE transport. Supports dynamic tool registration, route targeting and CORS",
    icon: "",
    relationTypes: [],
    disabled: false,
    version: "",
    componentKind: "ec",
    router: {
      from: {
        path: {
          name: "path",
          type: "string",
          defaultValue: null,
          label: "Path",
          desc: "HTTP route path pattern; supports {param} (e.g. /api/device/{deviceId}) and *filepath catch-all. HTTP method is set via router params, not here",
          validate: "",
          rules: null,
          fields: null,
          component: null,
          required: true
        }
      }
    }
  }, {
    type: "endpoint/mqtt",
    category: "endpoint",
    fields: [{
      name: "server",
      type: "string",
      defaultValue: "127.0.0.1:1883",
      label: "Server",
      desc: "MQTT broker address, format host:port, e.g. 127.0.0.1:1883",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false,
      ref: "primary"
    }, {
      name: "username",
      type: "string",
      defaultValue: "",
      label: "Username",
      desc: "MQTT authentication username",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false,
      ref: "shared"
    }, {
      name: "password",
      type: "string",
      defaultValue: "",
      label: "Password",
      desc: "MQTT authentication password",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false,
      ref: "shared"
    }, {
      name: "maxReconnectInterval",
      type: "Duration",
      defaultValue: 0,
      label: "Max Reconnect Interval",
      desc: "Max reconnection interval, e.g. 10s, 1m",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "qos",
      type: "uint8",
      defaultValue: 0,
      label: "QoS",
      desc: "QoS level: 0(at most once), 1(at least once), 2(exactly once)",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "cleanSession",
      type: "bool",
      defaultValue: false,
      label: "Clean Session",
      desc: "Whether to clear previous session state",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "clientId",
      type: "string",
      defaultValue: "",
      label: "Client ID",
      desc: "MQTT client unique identifier, default is random",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "caFile",
      type: "string",
      defaultValue: "",
      label: "CA File",
      desc: "CA certificate file path for TLS",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false,
      ref: "shared"
    }, {
      name: "certFile",
      type: "string",
      defaultValue: "",
      label: "Cert File",
      desc: "TLS client certificate file path",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false,
      ref: "shared"
    }, {
      name: "certKeyFile",
      type: "string",
      defaultValue: "",
      label: "Cert Key File",
      desc: "TLS client private key file path",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false,
      ref: "shared"
    }],
    label: "Mqtt",
    desc: "MQTT client endpoint: connects to an MQTT broker, subscribes to topics (supports + / # wildcards), and processes each incoming message",
    icon: "",
    relationTypes: [],
    disabled: false,
    version: "",
    componentKind: "ec",
    router: {
      from: {
        path: {
          name: "path",
          type: "string",
          defaultValue: null,
          label: "Topic",
          desc: "MQTT topic filter to subscribe; supports wildcards + (single level, e.g. sensors/+/temp) and # (multi level, e.g. sensors/#), e.g. devices/msg",
          validate: "",
          rules: null,
          fields: null,
          component: null,
          required: true
        }
      }
    }
  }, {
    type: "endpoint/mysql_cdc",
    category: "endpoint",
    fields: [{
      name: "server",
      type: "string",
      defaultValue: "127.0.0.1:3306",
      label: "Server",
      desc: "MySQL server address, format: host:port",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }, {
      name: "user",
      type: "string",
      defaultValue: "root",
      label: "Username",
      desc: "MySQL authentication username",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "password",
      type: "string",
      defaultValue: "",
      label: "Password",
      desc: "MySQL authentication password",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "fromOldest",
      type: "bool",
      defaultValue: false,
      label: "From Oldest",
      desc: "Sync from oldest binlog, otherwise sync from latest position",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "dbs",
      type: "array",
      defaultValue: null,
      label: "Databases",
      desc: "Database names to watch, empty means all databases",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "includeTables",
      type: "array",
      defaultValue: null,
      label: "Include Tables",
      desc: "Table regex patterns to include, e.g. mydb\\.users, test.*",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "excludeTables",
      type: "array",
      defaultValue: null,
      label: "Exclude Tables",
      desc: "Table regex patterns to exclude, e.g. mysql\\..*",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "executionPath",
      type: "string",
      defaultValue: "mysqldump",
      label: "Execution Path",
      desc: "mysqldump execution path, e.g. mysqldump or /usr/bin/mysqldump",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "charset",
      type: "string",
      defaultValue: "utf8",
      label: "Charset",
      desc: "Connection charset, default utf8",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "flavor",
      type: "string",
      defaultValue: "mysql",
      label: "Flavor",
      desc: "Database flavor: mysql or mariadb",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "heartbeat",
      type: "int",
      defaultValue: 60,
      label: "Heartbeat",
      desc: "Heartbeat interval in seconds",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "readTimeout",
      type: "int",
      defaultValue: 90,
      label: "Read Timeout",
      desc: "Read timeout in seconds",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "limit",
      type: "int",
      defaultValue: 0,
      label: "Limit",
      desc: "Max rows per event, 0 means no limit",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }],
    label: "MySqlCDC",
    desc: "MySQL CDC endpoint for capturing database changes via binlog replication",
    icon: "",
    relationTypes: [],
    disabled: false,
    version: "",
    componentKind: "ec",
    router: {
      from: {
        path: {
          name: "path",
          type: "string",
          defaultValue: null,
          label: "Table Pattern",
          desc: "MySQL table identifier to watch, e.g. mydb.users or regex pattern ^mydb\\..*, use * for all tables",
          validate: "",
          rules: null,
          fields: null,
          component: null,
          required: true
        }
      }
    }
  }, {
    type: "endpoint/net",
    category: "endpoint",
    fields: [{
      name: "protocol",
      type: "string",
      defaultValue: "tcp",
      label: "Protocol",
      desc: "Network protocol: tcp, udp, ip4:1, ip6:ipv6-icmp, ip6:58, unix, unixgram. Default: tcp",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "server",
      type: "string",
      defaultValue: ":6335",
      label: "Server Address",
      desc: "Listen address, format host:port or :port, e.g. 0.0.0.0:6335 or :6335",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }, {
      name: "readTimeout",
      type: "int",
      defaultValue: 60,
      label: "Read Timeout",
      desc: "Read timeout in seconds, 0 for no timeout",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "encode",
      type: "string",
      defaultValue: "none",
      label: "Encode",
      desc: "Data encoding: hex (hex string), base64 (base64 string).",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "packetMode",
      type: "string",
      defaultValue: "line",
      label: "Packet Mode",
      desc: "Packet splitting mode: line, fixed, delimiter, length_prefix_le, length_prefix_be, length_prefix_le_inc, length_prefix_be_inc",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "packetSize",
      type: "int",
      defaultValue: 2,
      label: "Packet Size",
      desc: "Packet size configuration (meaning varies by PacketMode)",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "delimiter",
      type: "string",
      defaultValue: "",
      label: "Delimiter",
      desc: "Custom delimiter byte sequence (supports hex format like 0x0A for \\n)",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "maxPacketSize",
      type: "int",
      defaultValue: 65536,
      label: "Max Packet Size",
      desc: "Maximum packet size to prevent malicious packets, default 64KB",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }],
    label: "Net",
    desc: "TCP/UDP network server endpoint for receiving and processing network data",
    icon: "",
    relationTypes: [],
    disabled: false,
    version: "",
    componentKind: "ec",
    router: {
      from: {
        path: {
          name: "path",
          type: "string",
          defaultValue: null,
          label: "Route Pattern",
          desc: "Regex applied to incoming data to select a router; empty / * / .* matches all (recommended: single default router)",
          validate: "",
          rules: null,
          fields: null,
          component: null,
          required: true
        }
      }
    }
  }, {
    type: "endpoint/net_client",
    category: "endpoint",
    fields: [{
      name: "protocol",
      type: "string",
      defaultValue: "tcp",
      label: "Protocol",
      desc: "Network protocol: tcp, tcp4, tcp6, udp, udp4, udp6, unix, unixpacket. Default: tcp",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "server",
      type: "string",
      defaultValue: "",
      label: "Server Address",
      desc: "Remote server address, format: host:port",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }, {
      name: "connectTimeout",
      type: "int",
      defaultValue: 5,
      label: "Connect Timeout",
      desc: "Connection timeout in seconds, default 5",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "readTimeout",
      type: "int",
      defaultValue: 0,
      label: "Read Timeout",
      desc: "Read timeout in seconds, 0 means no timeout",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "reconnectInterval",
      type: "int",
      defaultValue: 5,
      label: "Reconnect Interval",
      desc: "Reconnection interval in seconds, default 5, 0 means no reconnect",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "encode",
      type: "string",
      defaultValue: "none",
      label: "Encode",
      desc: "Data encoding: hex (hex string), base64 (base64 string), other (default binary)",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "packetMode",
      type: "string",
      defaultValue: "line",
      label: "Packet Mode",
      desc: "Packet splitting mode: line, fixed, delimiter, length_prefix_le, length_prefix_be, length_prefix_le_inc, length_prefix_be_inc",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "packetSize",
      type: "int",
      defaultValue: 2,
      label: "Packet Size",
      desc: "Packet size configuration (meaning varies by PacketMode)",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "delimiter",
      type: "string",
      defaultValue: "",
      label: "Delimiter",
      desc: "Custom delimiter, only effective when PacketMode is delimiter. Supports hex format like 0x0D0A",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "maxPacketSize",
      type: "int",
      defaultValue: 65536,
      label: "Max Packet Size",
      desc: "Maximum packet size to prevent malicious packets, default 64KB",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "heartbeatInterval",
      type: "int",
      defaultValue: 0,
      label: "Heartbeat Interval",
      desc: "Heartbeat send interval in seconds, 0 means no heartbeat",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "heartbeatData",
      type: "string",
      defaultValue: "",
      label: "Heartbeat Data",
      desc: "Heartbeat packet content. Supports hex format like 0x0D0A. Default: ping\\n",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }],
    label: "NetClient",
    desc: "TCP/UDP network client endpoint for connecting to remote servers",
    icon: "",
    relationTypes: [],
    disabled: false,
    version: "",
    componentKind: "ec",
    router: {
      from: {
        path: {
          name: "path",
          type: "string",
          defaultValue: null,
          label: "Route Pattern",
          desc: "Regex applied to incoming data to select a router; empty / * / .* matches all (recommended: single default router)",
          validate: "",
          rules: null,
          fields: null,
          component: null,
          required: true
        }
      }
    }
  }, {
    type: "endpoint/opcua",
    category: "endpoint",
    fields: [{
      name: "server",
      type: "string",
      defaultValue: "opc.tcp://localhost:4840",
      label: "Server",
      desc: "OPC UA server endpoint, format: opc.tcp://host:port",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false,
      ref: "primary"
    }, {
      name: "policy",
      type: "string",
      defaultValue: "None",
      label: "Security Policy",
      desc: "Security policy: None, Basic128Rsa15, Basic256, Basic256Sha256",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "mode",
      type: "string",
      defaultValue: "none",
      label: "Security Mode",
      desc: "Security mode: None, Sign, SignAndEncrypt",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "auth",
      type: "string",
      defaultValue: "anonymous",
      label: "Auth Mode",
      desc: "Authentication mode: Anonymous, UserName, Certificate",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "username",
      type: "string",
      defaultValue: "",
      label: "Username",
      desc: "Authentication username",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false,
      ref: "shared"
    }, {
      name: "password",
      type: "string",
      defaultValue: "",
      label: "Password",
      desc: "Authentication password",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false,
      ref: "shared"
    }, {
      name: "certFile",
      type: "string",
      defaultValue: "",
      label: "Cert File",
      desc: "Client certificate file path",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false,
      ref: "shared"
    }, {
      name: "certKeyFile",
      type: "string",
      defaultValue: "",
      label: "Cert Key File",
      desc: "Client private key file path",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false,
      ref: "shared"
    }, {
      name: "interval",
      type: "string",
      defaultValue: "@every 1m",
      label: "Interval",
      desc: "Read interval, supports cron expression, e.g. @every 1m",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "nodeIds",
      type: "array",
      defaultValue: null,
      label: "Node IDs",
      desc: "OPC UA node IDs to read, e.g. ns=2;s=Channel1.Device1.Tag1",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }],
    label: "OpcUa",
    desc: "OPC-UA endpoint for subscribing to node changes and receiving real-time data updates",
    icon: "",
    relationTypes: [],
    disabled: false,
    version: "",
    componentKind: "ec",
    router: {
      hide: true
    }
  }, {
    type: "endpoint/schedule",
    category: "endpoint",
    fields: null,
    label: "Schedule",
    desc: "Scheduled task endpoint that triggers rule chains at specified times. from.path must be a full 6-field cron expression (Seconds Minutes Hours Day-of-month Month Day-of-week), e.g. `*/5 * * * * *` runs every 5 seconds. A bare `*` is NOT a valid cron expression.",
    icon: "",
    relationTypes: [],
    disabled: false,
    version: "",
    componentKind: "ec",
    router: {
      from: {
        path: {
          name: "path",
          type: "string",
          defaultValue: null,
          label: "Cron",
          desc: "6-field cron expression, e.g. */5 * * * * *",
          validate: "",
          rules: null,
          fields: null,
          component: null,
          required: true
        }
      },
      params: {
        name: "params",
        type: "array",
        defaultValue: null,
        label: "",
        desc: "message body + data type emitted on each scheduled tick (no external input), e.g. [\"{}\",\"JSON\"]; do not leave null",
        validate: "",
        rules: null,
        fields: null,
        component: null,
        required: true
      }
    }
  }, {
    type: "endpoint/ws",
    category: "endpoint",
    fields: [{
      name: "server",
      type: "string",
      defaultValue: ":6334",
      label: "Server",
      desc: "HTTP server address and port to bind to, e.g. :8080, 0.0.0.0:9090",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false,
      ref: "primary"
    }, {
      name: "certFile",
      type: "string",
      defaultValue: "",
      label: "Cert File",
      desc: "SSL/TLS certificate file path; provide together with certKeyFile to enable HTTPS",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false,
      ref: "shared"
    }, {
      name: "certKeyFile",
      type: "string",
      defaultValue: "",
      label: "Cert Key File",
      desc: "SSL/TLS private key file path; provide together with certFile to enable HTTPS",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false,
      ref: "shared"
    }, {
      name: "allowCors",
      type: "bool",
      defaultValue: true,
      label: "Allow CORS",
      desc: "Enable Cross-Origin Resource Sharing for browser access",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "readTimeout",
      type: "int",
      defaultValue: 0,
      label: "Read Timeout",
      desc: "Max duration in seconds for reading the entire request, default 10",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "writeTimeout",
      type: "int",
      defaultValue: 0,
      label: "Write Timeout",
      desc: "Max duration in seconds for writing the response, default 10",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "idleTimeout",
      type: "int",
      defaultValue: 0,
      label: "Idle Timeout",
      desc: "Max duration in seconds to wait for the next keep-alive request, default 60",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "disableKeepalive",
      type: "bool",
      defaultValue: false,
      label: "Disable Keepalive",
      desc: "Disable HTTP keep-alive connections, each request uses a new connection",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }],
    label: "Websocket",
    desc: "WebSocket server endpoint: upgrades HTTP requests (GET) to WebSocket and processes incoming frames; shares HTTP server config (server/cert/cors/timeouts) with the rest endpoint",
    icon: "",
    relationTypes: [],
    disabled: false,
    version: "",
    componentKind: "ec",
    router: {
      from: {
        path: {
          name: "path",
          type: "string",
          defaultValue: null,
          label: "Path",
          desc: "WebSocket upgrade path, e.g. /api/ws (method is fixed to GET)",
          validate: "",
          rules: null,
          fields: null,
          component: null,
          required: true
        }
      }
    }
  }, {
    type: "endpoint/ws_client",
    category: "endpoint",
    fields: [{
      name: "server",
      type: "string",
      defaultValue: "",
      label: "Server URL",
      desc: "WebSocket server URL, format: ws://host:port/path or wss://host:port/path",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }, {
      name: "headers",
      type: "map",
      defaultValue: null,
      label: "Headers",
      desc: "Custom headers to send during connection",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "reconnectInterval",
      type: "int",
      defaultValue: 5,
      label: "Reconnect Interval",
      desc: "Reconnect interval in seconds, default 5, 0 means no reconnect",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "heartbeatInterval",
      type: "int",
      defaultValue: 0,
      label: "Heartbeat Interval",
      desc: "Heartbeat send interval in seconds, 0 means no heartbeat",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "heartbeatData",
      type: "string",
      defaultValue: "",
      label: "Heartbeat Data",
      desc: "Heartbeat packet content. Empty: send Ping frame. Non-empty: send custom text message",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "allowText",
      type: "bool",
      defaultValue: true,
      label: "Allow Text",
      desc: "Allow receiving TextMessage, default true",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "allowBinary",
      type: "bool",
      defaultValue: true,
      label: "Allow Binary",
      desc: "Allow receiving BinaryMessage, default true",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }],
    label: "WsClient",
    desc: "WebSocket client endpoint for connecting to remote WebSocket servers",
    icon: "",
    relationTypes: [],
    disabled: false,
    version: "",
    componentKind: "ec",
    router: {
      from: {
        path: {
          name: "path",
          type: "string",
          defaultValue: null,
          label: "Path",
          desc: "Route key only; no matching is performed — every received frame is delivered to all routers, e.g. default",
          validate: "",
          rules: null,
          fields: null,
          component: null,
          required: true
        }
      }
    }
  }, {
    type: "endpoint/grpc/stream",
    category: "endpoint/grpc_stream",
    fields: [{
      name: "server",
      type: "string",
      defaultValue: "127.0.0.1:9000",
      label: "Server",
      desc: "gRPC server address, format: host:port",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false,
      ref: "primary"
    }, {
      name: "service",
      type: "string",
      defaultValue: "ble.DataService",
      label: "Service",
      desc: "gRPC service name, e.g. pkg.ServiceName",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }, {
      name: "method",
      type: "string",
      defaultValue: "StreamData",
      label: "Method",
      desc: "gRPC method name, e.g. StreamData",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }, {
      name: "headers",
      type: "map",
      defaultValue: null,
      label: "Headers",
      desc: "Custom gRPC request headers",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "request",
      type: "string",
      defaultValue: "",
      label: "Request",
      desc: "Initial request data, sends empty data if not set",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "checkInterval",
      type: "int",
      defaultValue: 10000,
      label: "Check Interval (ms)",
      desc: "Connection health check interval in milliseconds",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }],
    label: "GrpcStream",
    desc: "gRPC stream endpoint: receives streaming data from a gRPC service+method (configured via the 'service'/'method' fields, not from.path) and processes each message",
    icon: "",
    relationTypes: [],
    disabled: false,
    version: "",
    componentKind: "ec",
    router: {
      hide: true
    }
  }, {
    type: "endpoint/kafka",
    category: "endpoint/kafka",
    fields: [{
      name: "server",
      type: "string",
      defaultValue: "127.0.0.1:9092",
      label: "Server",
      desc: "Kafka broker addresses, comma-separated for multiple",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false,
      ref: "primary"
    }, {
      name: "groupId",
      type: "string",
      defaultValue: "rulego",
      label: "Group ID",
      desc: "Kafka consumer group ID",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "sasl",
      type: "struct",
      defaultValue: {
        enable: false,
        mechanism: "PLAIN",
        username: "",
        password: ""
      },
      label: "SASL Auth",
      desc: "SASL authentication configuration",
      validate: "",
      rules: null,
      fields: [{
        name: "enable",
        type: "bool",
        defaultValue: false,
        label: "Enable",
        desc: "Enable SASL authentication",
        validate: "",
        rules: null,
        fields: null,
        component: null,
        required: false
      }, {
        name: "mechanism",
        type: "string",
        defaultValue: "PLAIN",
        label: "Mechanism",
        desc: "SASL mechanism: PLAIN, SCRAM-SHA-256, SCRAM-SHA-512",
        validate: "",
        rules: null,
        fields: null,
        component: null,
        required: false
      }, {
        name: "username",
        type: "string",
        defaultValue: "",
        label: "Username",
        desc: "SASL authentication username",
        validate: "",
        rules: null,
        fields: null,
        component: null,
        required: false,
        ref: "shared"
      }, {
        name: "password",
        type: "string",
        defaultValue: "",
        label: "Password",
        desc: "SASL authentication password",
        validate: "",
        rules: null,
        fields: null,
        component: null,
        required: false,
        ref: "shared"
      }],
      component: null,
      required: false
    }, {
      name: "tls",
      type: "struct",
      defaultValue: {
        enable: false,
        insecureSkipVerify: false
      },
      label: "TLS",
      desc: "TLS encryption configuration",
      validate: "",
      rules: null,
      fields: [{
        name: "enable",
        type: "bool",
        defaultValue: false,
        label: "Enable",
        desc: "Enable TLS encryption",
        validate: "",
        rules: null,
        fields: null,
        component: null,
        required: false
      }, {
        name: "insecureSkipVerify",
        type: "bool",
        defaultValue: false,
        label: "Skip Verify",
        desc: "Skip server certificate verification, disable in production",
        validate: "",
        rules: null,
        fields: null,
        component: null,
        required: false
      }],
      component: null,
      required: false
    }],
    label: "Kafka",
    desc: "Kafka consumer endpoint for subscribing to topics and processing messages",
    icon: "",
    relationTypes: [],
    disabled: false,
    version: "",
    componentKind: "ec",
    router: {
      from: {
        path: {
          name: "path",
          type: "string",
          defaultValue: null,
          label: "Topic",
          desc: "Kafka topic to subscribe, supports multiple topics separated by comma, e.g. topic1,topic2",
          validate: "",
          rules: null,
          fields: null,
          component: null,
          required: true
        }
      }
    }
  }, {
    type: "endpoint/nats",
    category: "endpoint/nats",
    fields: [{
      name: "server",
      type: "string",
      defaultValue: "nats://127.0.0.1:4222",
      label: "Server",
      desc: "NATS server address, format: nats://host:port",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false,
      ref: "primary"
    }, {
      name: "username",
      type: "string",
      defaultValue: "",
      label: "Username",
      desc: "NATS authentication username",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false,
      ref: "shared"
    }, {
      name: "password",
      type: "string",
      defaultValue: "",
      label: "Password",
      desc: "NATS authentication password",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false,
      ref: "shared"
    }, {
      name: "groupId",
      type: "string",
      defaultValue: "",
      label: "Group ID",
      desc: "Queue group ID, uses QueueSubscribe mode for load-balanced delivery when set",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }],
    label: "Nats",
    desc: "NATS client endpoint for subscribing to subjects and processing messages",
    icon: "",
    relationTypes: [],
    disabled: false,
    version: "",
    componentKind: "ec",
    router: {
      from: {
        path: {
          name: "path",
          type: "string",
          defaultValue: null,
          label: "Subject",
          desc: "NATS subject to subscribe, supports wildcards, e.g. orders.*",
          validate: "",
          rules: null,
          fields: null,
          component: null,
          required: true
        }
      }
    }
  }, {
    type: "endpoint/nsq",
    category: "endpoint/nsq",
    fields: [{
      name: "server",
      type: "string",
      defaultValue: "127.0.0.1:4150",
      label: "Server",
      desc: "NSQ server address. Supports nsqd 'host:port' (single or comma-separated multiple) or lookupd 'http://host:port' (comma-separated), e.g. 127.0.0.1:4150 or http://127.0.0.1:4161",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false,
      ref: "primary"
    }, {
      name: "channel",
      type: "string",
      defaultValue: "default",
      label: "Channel",
      desc: "Default channel name, used when AddRouter does not specify one",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "authToken",
      type: "string",
      defaultValue: "",
      label: "Auth Token",
      desc: "NSQ authentication token",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "certFile",
      type: "string",
      defaultValue: "",
      label: "Cert File",
      desc: "TLS certificate file path",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "certKeyFile",
      type: "string",
      defaultValue: "",
      label: "Cert Key File",
      desc: "TLS private key file path",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }],
    label: "Nsq",
    desc: "NSQ consumer endpoint for subscribing to topics and processing messages",
    icon: "",
    relationTypes: [],
    disabled: false,
    version: "",
    componentKind: "ec",
    router: {
      from: {
        path: {
          name: "path",
          type: "string",
          defaultValue: null,
          label: "Topic",
          desc: "NSQ topic to subscribe, e.g. orders",
          validate: "",
          rules: null,
          fields: null,
          component: null,
          required: true
        }
      }
    }
  }, {
    type: "endpoint/pulsar",
    category: "endpoint/pulsar",
    fields: [{
      name: "server",
      type: "string",
      defaultValue: "pulsar://localhost:6650",
      label: "Server",
      desc: "Pulsar server address, format: pulsar://host:port",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false,
      ref: "primary"
    }, {
      name: "subName",
      type: "string",
      defaultValue: "default",
      label: "Subscription Name",
      desc: "Subscription name, used as default when AddRouter does not specify one",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }, {
      name: "subType",
      type: "string",
      defaultValue: "Shared",
      label: "Subscription Type",
      desc: "Subscription type: Exclusive, Shared, Failover, KeyShared",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }, {
      name: "poolSize",
      type: "int",
      defaultValue: 100,
      label: "Pool Size",
      desc: "Message channel buffer size, default is 100",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "authToken",
      type: "string",
      defaultValue: "",
      label: "Auth Token",
      desc: "Pulsar JWT authentication token",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false,
      ref: "shared"
    }, {
      name: "certFile",
      type: "string",
      defaultValue: "",
      label: "Cert File",
      desc: "TLS certificate file path",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false,
      ref: "shared"
    }, {
      name: "certKeyFile",
      type: "string",
      defaultValue: "",
      label: "Cert Key File",
      desc: "TLS private key file path",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false,
      ref: "shared"
    }],
    label: "Pulsar",
    desc: "Pulsar consumer endpoint for subscribing to topics and processing messages",
    icon: "",
    relationTypes: [],
    disabled: false,
    version: "",
    componentKind: "ec",
    router: {
      from: {
        path: {
          name: "path",
          type: "string",
          defaultValue: null,
          label: "Topic",
          desc: "Pulsar topic to subscribe, e.g. persistent://public/default/orders",
          validate: "",
          rules: null,
          fields: null,
          component: null,
          required: true
        }
      }
    }
  }, {
    type: "endpoint/rabbitmq",
    category: "endpoint/rabbitmq",
    fields: [{
      name: "server",
      type: "string",
      defaultValue: "amqp://guest:guest@127.0.0.1:5672/",
      label: "Server",
      desc: "RabbitMQ server address, format: amqp://user:pass@host:port/",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false,
      ref: "primary"
    }, {
      name: "exchange",
      type: "string",
      defaultValue: "rulego",
      label: "Exchange",
      desc: "RabbitMQ exchange name",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }, {
      name: "exchangeType",
      type: "string",
      defaultValue: "topic",
      label: "Exchange Type",
      desc: "Exchange type: direct, topic, fanout, headers, default is topic",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "durable",
      type: "bool",
      defaultValue: true,
      label: "Durable",
      desc: "Whether the exchange persists across server restarts",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "autoDelete",
      type: "bool",
      defaultValue: true,
      label: "Auto Delete",
      desc: "Whether the exchange is auto-deleted when no queues are bound",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }],
    label: "RabbitMQ",
    desc: "RabbitMQ consumer endpoint for receiving messages via exchange and routing key binding",
    icon: "",
    relationTypes: [],
    disabled: false,
    version: "",
    componentKind: "ec",
    router: {
      from: {
        path: {
          name: "path",
          type: "string",
          defaultValue: null,
          label: "Routing Key",
          desc: "RabbitMQ routing key to bind to the exchange, supports patterns, e.g. orders.*",
          validate: "",
          rules: null,
          fields: null,
          component: null,
          required: true
        }
      }
    }
  }, {
    type: "endpoint/redis",
    category: "endpoint/redis",
    fields: [{
      name: "server",
      type: "string",
      defaultValue: "127.0.0.1:6379",
      label: "Server",
      desc: "Redis server address, format: host:port",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false,
      ref: "primary"
    }, {
      name: "password",
      type: "string",
      defaultValue: "",
      label: "Password",
      desc: "Redis authentication password",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false,
      ref: "shared"
    }, {
      name: "db",
      type: "int",
      defaultValue: 0,
      label: "DB Index",
      desc: "Redis database index, default is 0",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }],
    label: "Redis",
    desc: "Redis Pub/Sub endpoint for subscribing to channels and processing messages",
    icon: "",
    relationTypes: [],
    disabled: false,
    version: "",
    componentKind: "ec",
    router: {
      from: {
        path: {
          name: "path",
          type: "string",
          defaultValue: null,
          label: "Channel",
          desc: "Redis channel pattern to subscribe, supports glob-style patterns, e.g. orders.*",
          validate: "",
          rules: null,
          fields: null,
          component: null,
          required: true
        }
      }
    }
  }, {
    type: "endpoint/redis/stream",
    category: "endpoint/redis_stream",
    fields: [{
      name: "server",
      type: "string",
      defaultValue: "127.0.0.1:6379",
      label: "Server",
      desc: "Redis server address, format: host:port",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false,
      ref: "primary"
    }, {
      name: "password",
      type: "string",
      defaultValue: "",
      label: "Password",
      desc: "Redis authentication password",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false,
      ref: "shared"
    }, {
      name: "db",
      type: "int",
      defaultValue: 0,
      label: "DB Index",
      desc: "Redis database index, default is 0",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "groupId",
      type: "string",
      defaultValue: "rulego",
      label: "Group ID",
      desc: "Redis Stream consumer group ID, default is rulego",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }],
    label: "Redis",
    desc: "Redis Stream endpoint for consuming messages from Redis Streams via consumer groups",
    icon: "",
    relationTypes: [],
    disabled: false,
    version: "",
    componentKind: "ec",
    router: {
      from: {
        path: {
          name: "path",
          type: "string",
          defaultValue: null,
          label: "Stream",
          desc: "Redis Stream name to consume, supports multiple streams separated by comma, e.g. stream1,stream2",
          validate: "",
          rules: null,
          fields: null,
          component: null,
          required: true
        }
      }
    }
  }, {
    type: "endpoint/wukongim",
    category: "endpoint/wukongim",
    fields: [{
      name: "server",
      type: "string",
      defaultValue: "tcp://127.0.0.1:15100",
      label: "Server",
      desc: "WuKongIM server address, format: tcp://host:port",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false,
      ref: "primary"
    }, {
      name: "uid",
      type: "string",
      defaultValue: "",
      label: "UID",
      desc: "Login user UID",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false
    }, {
      name: "token",
      type: "string",
      defaultValue: "",
      label: "Token",
      desc: "Login authentication token",
      validate: "",
      rules: [{
        message: "This field is required",
        required: true
      }],
      fields: null,
      component: null,
      required: false,
      ref: "shared"
    }, {
      name: "connectTimeout",
      type: "int64",
      defaultValue: 5,
      label: "Connect Timeout (s)",
      desc: "Connection timeout in seconds",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "protoVersion",
      type: "int",
      defaultValue: 5,
      label: "Proto Version",
      desc: "Communication protocol version",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "pingInterval",
      type: "int64",
      defaultValue: 30,
      label: "Ping Interval (s)",
      desc: "Heartbeat interval in seconds",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "reconnect",
      type: "bool",
      defaultValue: true,
      label: "Reconnect",
      desc: "Whether to auto-reconnect on disconnect",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }, {
      name: "autoAck",
      type: "bool",
      defaultValue: true,
      label: "Auto Ack",
      desc: "Whether to auto-acknowledge messages",
      validate: "",
      rules: null,
      fields: null,
      component: null,
      required: false
    }],
    label: "Wukongim",
    desc: "WuKongIM client endpoint: logs in with UID/Token and processes IM messages addressed to that UID",
    icon: "",
    relationTypes: [],
    disabled: false,
    version: "",
    componentKind: "ec",
    router: {
      hide: true
    }
  }];

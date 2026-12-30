// Recovered webpack module a069 from chunk-2d2073e8.
// Extracted shared module a069
import * as regeneratorRuntime from "@/utils/runtime/regeneratorRuntime";
import toConsumableArray from "@babel/runtime/helpers/esm/toConsumableArray";
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import * as asyncToGenerator from "@/utils/runtime/asyncToGenerator";
import * as routes from "@/constants/routes";
import * as request2 from "@/api/services/request";
import slicedToArray from "@babel/runtime/helpers/esm/slicedToArray";
import typeofValue from "@babel/runtime/helpers/esm/typeof";
var itemList = [{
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
  }],
  aiToolsRecord = {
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
  itemList2 = [],
  itemList3 = [{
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
  itemList4 = [{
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
  categoryRecord = {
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
            label: "function String(msg, metadata, msgType, dataType) {",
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
            label: "function Filter(msg, metadata, msgType, dataType) {",
            desc: "}"
          }
        },
        jsSwitch: {
          label: "js路由",
          desc: "<a href=\"https://rulego.cc/pages/js-switch/\" target=\"_blank\">帮助文档</a>",
          jsScript: {
            label: "function Switch(msg, metadata, msgType, dataType) {",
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
            label: "function Transform(msg, metadata, msgType, dataType) {",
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
            label: "function Filter(item,index,metadata) {",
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
  valueMap = new Map(itemList.map(function (item) {
    return [item.type, item];
  })),
  selectedValue = categoryRecord.component && categoryRecord.component.nodes || {},
  selectedValue2 = categoryRecord.component && categoryRecord.component.endpoints || {},
  dataBitsRecord = {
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
  computedValue = extendsHelper(extendsHelper({}, dataBitsRecord), {}, {
    splitType: ["char", "timeout", "fixed"],
    dataType: ["text", "binary", "hex", "base64"]
  }),
  valueSet = new Set(["groupAction.matchRelationType", "x/serialControl.action"]),
  groupActionRecord = {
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
    "x/serialControl": extendsHelper(extendsHelper({}, dataBitsRecord), {}, {
      action: ["open", "close", "dtr=1", "dtr=0", "rts=1", "rts=0", "flush", "flush_in", "flush_out"]
    }),
    "x/serialIn": computedValue,
    "x/serialOut": extendsHelper(extendsHelper({}, dataBitsRecord), {}, {
      dataType: ["text", "hex", "base64"]
    }),
    "x/serialRequest": computedValue
  };
function entriesResult(itemValue, currentValue) {
  if (!currentValue || "object" !== typeofValue(currentValue) || Array.isArray(currentValue)) return void 0 === currentValue ? itemValue : currentValue;
  var computedValue2 = extendsHelper({}, itemValue || {});
  return Object.entries(currentValue).forEach(function (item2) {
    var computedValue3 = slicedToArray(item2, 2),
      memberValue = computedValue3[0],
      memberValue2 = computedValue3[1];
    computedValue2[memberValue] = memberValue2 && "object" === typeofValue(memberValue2) && !Array.isArray(memberValue2) ? entriesResult(computedValue2[memberValue], memberValue2) : memberValue2;
  }), computedValue2;
}
function resolveValue(componentValue) {
  var selectedValue3 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
    computedValue4 = extendsHelper({}, componentValue);
  ["type", "widget", "ref", "tableColumn", "placeholder", "hide", "rows", "caseType", "refCanvasEndpoints", "showWhenRef", "strategy", "providerType", "unique"].forEach(function (item3) {
    void 0 !== selectedValue3[item3] && (computedValue4[item3] = selectedValue3[item3]);
  });
  selectedValue3.label && (computedValue4.labelCn = selectedValue3.label);
  selectedValue3.desc && (computedValue4.descCn = selectedValue3.desc);
  selectedValue3.component && (computedValue4.component = entriesResult(componentValue.component, selectedValue3.component));
  selectedValue3.rules && (computedValue4.rules = selectedValue3.rules);
  void 0 !== selectedValue3.defaultValue && (computedValue4.defaultValue = selectedValue3.defaultValue);
  void 0 !== selectedValue3.group && (computedValue4.group = selectedValue3.group);
  void 0 !== selectedValue3.dependsOn && (computedValue4.dependsOn = selectedValue3.dependsOn);
  void 0 !== selectedValue3.disabled && (computedValue4.disabled = selectedValue3.disabled);
  void 0 !== selectedValue3.required && (computedValue4.required = selectedValue3.required);
  !computedValue4.rules && /int/i.test(computedValue4.type || "") && (computedValue4.rules = [{
    type: "number",
    message: "必须是数值类型"
  }]);
  !computedValue4.rules && /float/i.test(computedValue4.type || "") && (computedValue4.rules = [{
    pattern: "^-?\\d+(\\.\\d+)?$",
    message: "必须是浮点类型"
  }]);
  var selectedValue4 = Array.isArray(selectedValue3.fields) ? selectedValue3.fields : null;
  if (componentValue.fields || selectedValue4) {
    var selectedValue5 = componentValue.fields && componentValue.fields.length ? componentValue.fields : selectedValue4;
    computedValue4.fields = function (fieldValue, itemIndex) {
      return (fieldValue || []).map(function (item4) {
        return resolveValue(item4, itemIndex && itemIndex[item4.name]);
      });
    }(selectedValue5, selectedValue3);
  }
  return computedValue4;
}
function entriesResult2(entryValue, dataValue) {
  var derivedList = (entryValue || []).map(function (item5) {
      return resolveValue(item5, dataValue && dataValue[item5.name]);
    }),
    valueSet2 = new Set(derivedList.map(function (item6) {
      return item6.name;
    }));
  return Object.entries(dataValue || {}).forEach(function (item7) {
    var computedValue5 = slicedToArray(item7, 2),
      memberValue3 = computedValue5[0],
      memberValue4 = computedValue5[1];
    if (!valueSet2.has(memberValue3)) {
      var computedValue6 = function (optionValue, record) {
        if (!record || "object" !== typeofValue(record) || Array.isArray(record) || !record.component) return null;
        var entityRecord = {
          name: optionValue,
          type: record.type || "string",
          label: record.label || optionValue,
          desc: record.desc || ""
        };
        return ["defaultValue", "rules", "required", "disabled", "group", "dependsOn", "fields", "component"].forEach(function (item8) {
          void 0 !== record[item8] && (entityRecord[item8] = record[item8]);
        }), resolveValue(entityRecord, record);
      }(memberValue3, memberValue4);
      computedValue6 && derivedList.push(computedValue6);
    }
  }), derivedList;
}
function isArrayResult(inputValue, resultValue) {
  var selectedValue6 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
  return (resultValue || []).map(function (item9) {
    var localValue,
      localValue2,
      localValue3,
      localValue4,
      selectedValue7 = selectedValue6 ? "".concat(selectedValue6, ".").concat(item9.name) : item9.name,
      localValue5 = (localValue = inputValue, localValue2 = item9.name, localValue4 = (localValue3 = aiToolsRecord && aiToolsRecord[localValue]) && localValue3[localValue2], (Array.isArray(localValue4) && localValue4.length ? localValue4.map(function (item10) {
        return "object" === typeofValue(item10) ? item10 : {
          label: item10,
          value: item10
        };
      }) : null) || function (cellValue, itemIndex2) {
        var selectedValue9 = groupActionRecord[cellValue] && groupActionRecord[cellValue][itemIndex2];
        return Array.isArray(selectedValue9) && selectedValue9.length ? selectedValue9.map(function (item11) {
          return "object" === typeofValue(item11) ? item11 : {
            label: String(item11),
            value: item11
          };
        }) : null;
      }(inputValue, selectedValue7) || function (rowValue, itemIndex3) {
        if (!["x/opcuaRead", "x/opcuaWrite"].includes(rowValue)) return null;
        var selectedValue10 = selectedValue2["endpoint/opcua"] && selectedValue2["endpoint/opcua"][itemIndex3],
          selectedValue11 = selectedValue10 && selectedValue10.component && selectedValue10.component.options;
        return Array.isArray(selectedValue11) && selectedValue11.length ? selectedValue11 : null;
      }(inputValue, selectedValue7)),
      selectedValue8 = localValue5 ? extendsHelper(extendsHelper({}, item9), {}, {
        component: entriesResult(item9.component, {
          type: "select",
          filterable: true,
          allowCreate: valueSet.has("".concat(inputValue, ".").concat(selectedValue7)),
          multiple: false,
          options: localValue5
        })
      }) : item9;
    return Array.isArray(selectedValue8.fields) && selectedValue8.fields.length && (selectedValue8 = extendsHelper(extendsHelper({}, selectedValue8), {}, {
      fields: isArrayResult(inputValue, selectedValue8.fields, selectedValue7)
    })), selectedValue8;
  });
}
function extendsHelperResult(payloadValue) {
  return (payloadValue || []).map(function (item12) {
    var getValue = valueMap.get(item12.type);
    if (!getValue) return item12;
    var localValue6,
      localValue7,
      localValue8,
      selectedValue12 = getValue.componentKind || item12.componentKind,
      selectedValue13 = function (valueA, itemIndex4) {
        return "ec" === itemIndex4 ? selectedValue2[valueA] : selectedValue[valueA];
      }(item12.type, selectedValue12) || {},
      localValue9 = (localValue6 = getValue.router || item12.routerForm, localValue7 = selectedValue13.router, localValue8 = entriesResult(localValue6 || {}, localValue7 || {}), ["from", "to"].forEach(function (item13) {
        var selectedValue18 = localValue6 && localValue6[item13],
          selectedValue19 = localValue7 && localValue7[item13];
        (selectedValue18 || selectedValue19) && (localValue8[item13] = localValue8[item13] || {}, ["path", "desc", "inputSchema"].forEach(function (item14) {
          var selectedValue20 = selectedValue18 && selectedValue18[item14],
            selectedValue21 = selectedValue19 && selectedValue19[item14];
          if (selectedValue20 || selectedValue21) {
            var item14Value = {
              path: "Path",
              desc: "Description",
              inputSchema: "Input JSON Schema"
            }[item14];
            localValue8[item13][item14] = resolveValue(extendsHelper(extendsHelper({}, selectedValue20 || {
              name: item14,
              type: "string",
              label: item14Value,
              desc: ""
            }), {}, {
              name: selectedValue20 && selectedValue20.name || item14
            }), selectedValue21 || {});
          }
        }));
      }), localValue6 && localValue6.params && (localValue8.params = resolveValue(extendsHelper(extendsHelper({}, localValue6.params), {}, {
        name: localValue6.params.name || "params"
      }), localValue7 && localValue7.params || {})), localValue8);
    selectedValue13.router && selectedValue13.router.hide && (localValue9 = entriesResult(localValue9, {
      hide: true
    }));
    "ec" === selectedValue12 && aiToolsRecord && aiToolsRecord.endpoints && (localValue9 = entriesResult(localValue9 || {}, {
      options: aiToolsRecord.endpoints
    }));
    var selectedValue14 = selectedValue13.relationTypes || getValue.relationTypes || item12.relationTypes,
      selectedValue15 = Array.isArray(selectedValue14) ? selectedValue14.map(function (item15) {
        return "object" === typeofValue(item15) ? item15.value : item15;
      }).filter(Boolean) : selectedValue14,
      selectedValue16 = Array.isArray(selectedValue14) ? selectedValue14.reduce(function (accumulator, currentItem) {
        return currentItem && "object" === typeofValue(currentItem) && null != currentItem.value && null != currentItem.label && (accumulator[currentItem.value] = currentItem.label), accumulator;
      }, {}) : {},
      reduceValue = Object.entries(selectedValue13).reduce(function (accumulator2, currentItem2) {
        var computedValue8 = slicedToArray(currentItem2, 2),
          memberValue5 = computedValue8[0],
          memberValue6 = computedValue8[1];
        return ["fields", "relationTypes", "label", "desc"].includes(memberValue5) || memberValue6 && "object" === typeofValue(memberValue6) && !Array.isArray(memberValue6) && memberValue5 in (getValue.fields || []).reduce(function (accumulator3, currentItem3) {
          return accumulator3[currentItem3.name] = true, accumulator3;
        }, {}) || (accumulator2[memberValue5] = memberValue6), accumulator2;
      }, {}),
      computedValue7 = isArrayResult(item12.type, entriesResult2(getValue.fields, selectedValue13));
    if (!computedValue7.some(function (item16) {
      return "provider" === item16.name;
    }) && computedValue7.some(function (item17) {
      return "url" === item17.name;
    }) && computedValue7.some(function (item18) {
      return "model" === item18.name;
    })) {
      var findIndexValue = computedValue7.findIndex(function (item19) {
          return "url" === item19.name;
        }),
        selectedValue17 = "embedding" === (selectedValue13.provider && selectedValue13.provider.providerType) ? itemList4 : itemList3;
      computedValue7.splice(findIndexValue, 0, {
        name: "provider",
        type: "string",
        label: "Provider",
        labelCn: "AI服务商",
        desc: "",
        component: {
          type: "select",
          filterable: false,
          allowCreate: false,
          multiple: false,
          clearable: true,
          options: [{
            label: "自定义",
            value: "custom"
          }].concat(toConsumableArray((selectedValue17 || []).map(function (item20) {
            return {
              label: item20.label,
              value: item20.id
            };
          })))
        }
      });
    }
    return extendsHelper(extendsHelper(extendsHelper(extendsHelper({}, item12), getValue), reduceValue), {}, {
      category: item12.category || getValue.category,
      sourceCategory: item12.sourceCategory || getValue.category,
      componentKind: selectedValue12,
      labelCn: selectedValue13.label || item12.labelCn,
      descCn: selectedValue13.desc || item12.descCn,
      routerForm: localValue9,
      unsafe: item12.unsafe,
      relationTypes: selectedValue15,
      relationTypeLabels: selectedValue16,
      toolOptions: aiToolsRecord && aiToolsRecord["ai/tools"] && aiToolsRecord["ai/tools"].tools || itemList2 || [],
      aiProviders: itemList3 || [],
      aiEmbeddingProviders: itemList4 || [],
      fields: computedValue7
    });
  });
}
var handleAction = function () {
  return request2.request(routes.FLOWLIST, request2.httpMethods.POST);
};
function flowComponents2() {
  return extendsHelperResult2.apply(this, arguments);
}
function extendsHelperResult2() {
  return (extendsHelperResult2 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue2() {
    var localValue10, localValue11, localValue12, localValue13, localValue14, localValue15, localValue16, localValue17, localValue18, localValue19, localValue20, localValue21, localValue22;
    return regeneratorRuntime.a().wrap(function (prevValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return prevValue.next = 2, request2.request(routes.FLOWCOMPONENTS, request2.httpMethods.POST);
        case 2:
          return localValue10 = prevValue.sent, localValue11 = localValue10.data && Array.isArray(localValue10.data.data) ? localValue10.data.data : [], localValue12 = extendsHelperResult(localValue11), localValue13 = localValue12.find(function (item21) {
            return "ism/deviceOutput" === item21.type;
          }) || {}, localValue14 = (localValue13.fields || [{
            name: "deviceUuid",
            type: "string",
            label: "Device UUID",
            required: true
          }, {
            name: "dataUuid",
            type: "string",
            label: "Data point UUID",
            required: true
          }]).filter(function (item22) {
            return ["deviceUuid", "dataUuid"].includes(item22.name);
          }).map(function (item23) {
            return extendsHelper({}, item23);
          }), localValue15 = localValue14.find(function (item24) {
            return "deviceUuid" === item24.name;
          }) || {
            name: "deviceUuid",
            type: "string",
            label: "Device UUID",
            required: true
          }, localValue16 = [extendsHelper({}, localValue15), {
            name: "dataUuids",
            type: "[]string",
            label: "Data point UUIDs",
            required: true
          }], localValue17 = [{
            type: "exprFilter",
            category: "filter",
            label: "Condition",
            desc: "Evaluate a boolean expression and route to True or False",
            fields: [{
              name: "expr",
              type: "string",
              label: "Expression",
              required: true,
              rules: [{
                required: true,
                message: "This field is required"
              }],
              defaultValue: "msg.value > 80"
            }],
            relationTypes: ["True", "False", "Failure"]
          }, {
            type: "ism/deviceInput",
            label: "Device data input",
            desc: "Receive real-time data from selected ISM device data points",
            fields: localValue16,
            notInput: true
          }, {
            type: "ism/realtimeAlarm",
            label: "Real-time alarm input",
            desc: "Receive real-time alarms from selected ISM device data points",
            fields: localValue16,
            notInput: true
          }, {
            type: "ism/historyData",
            label: "History data",
            desc: "Query historical values for selected ISM device data points",
            fields: [].concat(localValue16, [{
              name: "lookbackMinutes",
              type: "int",
              label: "Lookback minutes",
              defaultValue: 60
            }, {
              name: "limit",
              type: "int",
              label: "Maximum records",
              defaultValue: 100
            }])
          }, {
            type: "ism/historyAlarm",
            label: "History alarm",
            desc: "Query historical alarms for selected ISM device data points",
            fields: [].concat(localValue16, [{
              name: "lookbackMinutes",
              type: "int",
              label: "Lookback minutes",
              defaultValue: 1440
            }, {
              name: "limit",
              type: "int",
              label: "Maximum records",
              defaultValue: 100
            }])
          }, {
            type: "ism/dataAggregate",
            label: "Multi-point data aggregate",
            desc: "Cache selected input values and emit a complete latest-value snapshot",
            fields: [],
            relationTypes: ["Success", "Pending", "Failure"]
          }, {
            type: "ism/deviceOutput",
            label: "Device data output",
            desc: "Write a static value or forward ${msg.value} to a selected ISM device data point",
            fields: [{
              name: "deviceUuid",
              type: "string",
              label: "Device UUID",
              required: true
            }, {
              name: "dataUuid",
              type: "string",
              label: "Data point UUID",
              required: true
            }, {
              name: "value",
              type: "string",
              label: "Write value or ${msg.value}",
              desc: "Static value or ${msg.value} / ${metadata.key}; empty forwards the message payload",
              defaultValue: "${msg.value}"
            }]
          }, {
            type: "ism/deviceBatchOutput",
            label: "Device batch output",
            desc: "Write values to multiple device data points",
            fields: [{
              name: "outputs",
              type: "array",
              label: "Output targets",
              required: true,
              component: {
                type: "table"
              },
              fields: [{
                name: "deviceUuid",
                type: "string",
                label: "Device UUID",
                required: true
              }, {
                name: "dataUuid",
                type: "string",
                label: "Data point UUID",
                required: true
              }, {
                name: "value",
                type: "string",
                label: "Value expression",
                required: true,
                defaultValue: "${msg.value}"
              }]
            }, {
              name: "continueOnError",
              type: "bool",
              label: "Continue on error",
              defaultValue: true
            }],
            relationTypes: ["Success", "PartialFailure", "Failure"]
          }, {
            type: "ism/changeFilter",
            label: "Data change filter",
            desc: "Pass meaningful changes using deadband and interval rules",
            fields: [{
              name: "absoluteDeadband",
              type: "float64",
              label: "Absolute deadband",
              defaultValue: 0
            }, {
              name: "percentDeadband",
              type: "float64",
              label: "Percent deadband",
              defaultValue: 0
            }, {
              name: "minIntervalMs",
              type: "int64",
              label: "Minimum interval (ms)",
              defaultValue: 0
            }, {
              name: "maxSilenceMs",
              type: "int64",
              label: "Maximum silence (ms)",
              defaultValue: 0
            }],
            relationTypes: ["Changed", "Unchanged", "Failure"]
          }, {
            type: "ism/windowAggregate",
            label: "Time window aggregate",
            desc: "Calculate numeric statistics over a time window",
            fields: [{
              name: "mode",
              type: "string",
              label: "Window mode",
              defaultValue: "sliding",
              component: {
                type: "select",
                options: [{
                  label: "Sliding",
                  value: "sliding"
                }, {
                  label: "Tumbling",
                  value: "tumbling"
                }]
              }
            }, {
              name: "windowSeconds",
              type: "int",
              label: "Window seconds",
              defaultValue: 60,
              required: true
            }, {
              name: "minSamples",
              type: "int",
              label: "Minimum samples",
              defaultValue: 1
            }, {
              name: "maxSamples",
              type: "int",
              label: "Maximum samples",
              defaultValue: 1000
            }],
            relationTypes: ["Ready", "Pending", "Failure"]
          }, {
            type: "ism/writeAndConfirm",
            label: "Write and confirm",
            desc: "Write a command and wait for feedback confirmation",
            fields: [].concat(toConsumableArray(localValue14), [{
              name: "value",
              type: "string",
              label: "Command value",
              defaultValue: "${msg.value}",
              required: true
            }, {
              name: "feedbackDeviceUuid",
              type: "string",
              label: "Feedback device UUID"
            }, {
              name: "feedbackDataUuid",
              type: "string",
              label: "Feedback data point UUID"
            }, {
              name: "expectedValue",
              type: "string",
              label: "Expected value"
            }, {
              name: "tolerance",
              type: "float64",
              label: "Numeric tolerance",
              defaultValue: 0
            }, {
              name: "timeoutMs",
              type: "int",
              label: "Confirmation timeout (ms)",
              defaultValue: 3000
            }, {
              name: "pollIntervalMs",
              type: "int",
              label: "Polling interval (ms)",
              defaultValue: 100
            }, {
              name: "retries",
              type: "int",
              label: "Retry count",
              defaultValue: 0
            }, {
              name: "retryDelayMs",
              type: "int",
              label: "Retry delay (ms)",
              defaultValue: 200
            }]),
            relationTypes: ["Confirmed", "Timeout", "Failure"]
          }, {
            type: "ism/deviceStatusInput",
            label: "Device status input",
            desc: "Trigger when a device status changes",
            fields: [extendsHelper({}, localValue15), {
              name: "emitInitial",
              type: "bool",
              label: "Emit initial status",
              defaultValue: false
            }],
            relationTypes: ["Online", "Offline", "Inactive", "Disabled", "Failure"],
            notInput: true
          }, {
            type: "ism/staleDetector",
            label: "Data stale detector",
            desc: "Trigger when selected points stop updating or recover",
            fields: [].concat(localValue16, [{
              name: "timeoutSeconds",
              type: "int",
              label: "Stale timeout (seconds)",
              defaultValue: 60,
              required: true
            }]),
            relationTypes: ["Stale", "Recovered", "Failure"],
            notInput: true
          }, {
            type: "ism/derivedDataOutput",
            label: "Derived data output",
            desc: "Write a calculated value to a device data point",
            fields: [].concat(toConsumableArray(localValue14), [{
              name: "value",
              type: "string",
              label: "Derived value",
              defaultValue: "${msg.value}",
              required: true
            }])
          }, {
            type: "ism/dataQuality",
            label: "Data quality",
            desc: "Classify values by type, range, freshness and rate",
            fields: [{
              name: "allowNull",
              type: "bool",
              label: "Allow null",
              defaultValue: false
            }, {
              name: "requireNumeric",
              type: "bool",
              label: "Require numeric value",
              defaultValue: false
            }, {
              name: "min",
              type: "string",
              label: "Minimum value"
            }, {
              name: "max",
              type: "string",
              label: "Maximum value"
            }, {
              name: "maxAgeSeconds",
              type: "int",
              label: "Maximum data age (seconds)",
              defaultValue: 0
            }, {
              name: "maxRatePerSecond",
              type: "float64",
              label: "Maximum rate per second",
              defaultValue: 0
            }],
            relationTypes: ["Good", "Bad", "Uncertain", "Failure"]
          }, {
            type: "ism/alarmAction",
            label: "Alarm action",
            desc: "Clear, shield or unshield an alarm data point",
            fields: [].concat(toConsumableArray(localValue14), [{
              name: "action",
              type: "string",
              label: "Action",
              defaultValue: "clear",
              component: {
                type: "select",
                options: [{
                  label: "Clear",
                  value: "clear"
                }, {
                  label: "Shield",
                  value: "shield"
                }, {
                  label: "Unshield",
                  value: "unshield"
                }]
              }
            }]),
            relationTypes: ["Success", "NotFound", "Failure"]
          }, {
            type: "ism/historyStats",
            label: "History statistics",
            desc: "Calculate numeric statistics from history data",
            fields: [].concat(localValue16, [{
              name: "lookbackMinutes",
              type: "int",
              label: "Lookback minutes",
              defaultValue: 60
            }, {
              name: "limit",
              type: "int",
              label: "Maximum records",
              defaultValue: 1000
            }]),
            relationTypes: ["Success", "Empty", "Failure"]
          }], localValue18 = new Set(["ism/deviceInput", "ism/realtimeAlarm", "ism/historyData", "ism/historyAlarm", "ism/staleDetector", "ism/historyStats"]), localValue19 = new Set(["ism/deviceInput", "ism/realtimeAlarm", "ism/deviceStatusInput", "ism/staleDetector"]), localValue20 = new Set(["ism/deviceOutput", "ism/derivedDataOutput", "ism/writeAndConfirm"]), localValue21 = localValue12.map(function (item25) {
            if (!localValue18.has(item25.type)) {
              var selectedValue22 = localValue19.has(item25.type) ? extendsHelper(extendsHelper({}, item25), {}, {
                notInput: true
              }) : item25;
              return localValue20.has(item25.type) ? extendsHelper(extendsHelper({}, selectedValue22), {}, {
                fields: (selectedValue22.fields || []).map(function (item26) {
                  return "value" === item26.name ? extendsHelper(extendsHelper({}, item26), {}, {
                    defaultValue: "${msg.value}",
                    desc: item26.desc || "Static value or ${msg.value} / ${metadata.key}; empty forwards the message payload"
                  }) : item26;
                })
              }) : selectedValue22;
            }
            var derivedList2 = (item25.fields || []).filter(function (item27) {
              return !["deviceUuid", "dataUuid", "dataUuids"].includes(item27.name);
            });
            return extendsHelper(extendsHelper({}, item25), {}, {
              notInput: localValue19.has(item25.type) || item25.notInput,
              fields: [].concat(toConsumableArray(localValue16.map(function (item28) {
                return extendsHelper({}, item28);
              })), toConsumableArray(derivedList2))
            });
          }), localValue22 = localValue17.filter(function (item29) {
            return !localValue21.some(function (item30) {
              return item30.type === item29.type;
            });
          }).map(function (item31) {
            return extendsHelper(extendsHelper(extendsHelper({}, localValue13), item31), {}, {
              category: item31.category || "ism",
              sourceCategory: item31.category || "ism",
              componentKind: "nc",
              unsafe: false
            });
          }), localValue10.data.data = [].concat(toConsumableArray(localValue21), toConsumableArray(localValue22)), prevValue.abrupt("return", localValue10);
        case 17:
        case "end":
          return prevValue.stop();
      }
    }, resolveValue2);
  }))).apply(this, arguments);
}
var handleAction2 = function (valueB) {
    return request2.request(routes.FLOWGET, request2.httpMethods.POST, {
      FlowUuid: valueB
    });
  },
  handleAction3 = function (valueC) {
    return request2.request(routes.FLOWSAVE, request2.httpMethods.POST, valueC);
  },
  handleAction4 = function (valueD) {
    return request2.request(routes.FLOWDELETE, request2.httpMethods.POST, {
      FlowUuid: valueD
    });
  },
  handleAction5 = function (valueE, valueF) {
    return request2.request(routes.FLOWVALIDATE, request2.httpMethods.POST, {
      FlowUuid: valueE,
      Definition: valueF
    });
  },
  handleAction6 = function (valueG) {
    return request2.request(routes.FLOWPUBLISH, request2.httpMethods.POST, {
      FlowUuid: valueG
    });
  },
  handleAction7 = function (valueH) {
    return request2.request(routes.FLOWDISABLE, request2.httpMethods.POST, {
      FlowUuid: valueH
    });
  },
  handleAction8 = function (valueJ, valueK) {
    var selectedValue23 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "",
      selectedValue24 = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [];
    return request2.request(routes.FLOWTRIGGER, request2.httpMethods.POST, {
      FlowUuid: valueJ,
      Input: valueK,
      Definition: selectedValue23,
      Inputs: selectedValue24
    });
  };
export { handleAction as flowList };
export { flowComponents2 as flowComponents };
export { handleAction2 as flowGet };
export { handleAction3 as flowSave };
export { handleAction4 as flowDelete };
export { handleAction5 as flowValidate };
export { handleAction6 as flowPublish };
export { handleAction7 as flowDisable };
export { handleAction8 as flowTrigger };
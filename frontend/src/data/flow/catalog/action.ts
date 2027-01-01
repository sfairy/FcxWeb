// Flow component definitions: action category group.
export const items: DynamicValue = [
{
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
},
{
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
},
{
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
},
{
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
},
{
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
},
{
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
}
];

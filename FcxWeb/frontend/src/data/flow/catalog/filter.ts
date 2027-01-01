// Flow component definitions: filter category group.
export const items: DynamicValue = [
{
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
},
{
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
},
{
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
},
{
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
},
{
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
},
{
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
},
{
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
}
];

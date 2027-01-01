// Flow component definitions: transform category group.
export const items: DynamicValue = [
{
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
},
{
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
},
{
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
},
{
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
},
{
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
}
];

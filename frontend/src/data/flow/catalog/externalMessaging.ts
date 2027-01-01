// Flow component definitions: externalMessaging group.
export const items: DynamicValue = [
{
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
},
{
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
},
{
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
},
{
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
},
{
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
},
{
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
}
];

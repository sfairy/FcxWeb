// Flow component definitions: externalServices group.
export const items: DynamicValue = [
{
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
},
{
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
},
{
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
},
{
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
},
{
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
}
];

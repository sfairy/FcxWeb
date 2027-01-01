// Flow component definitions: endpointBrokers group.
export const items: DynamicValue = [
{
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
},
{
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
},
{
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
},
{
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
}
];

// Flow component definitions: externalIntegration group.
export const items: DynamicValue = [
{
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
},
{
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
},
{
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
},
{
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
},
{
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
},
{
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
},
{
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
}
];

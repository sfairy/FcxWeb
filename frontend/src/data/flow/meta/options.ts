// Flow node option tables and serialization helpers.
type Value = ReturnType<typeof JSON.parse>;
import { mergeRecords } from "@/utils/common/collection";
export const dataBitsRecord: Value = {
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
  };
export const computedValue: Value = mergeRecords(mergeRecords({}, dataBitsRecord), {}, {
    splitType: ["char", "timeout", "fixed"],
    dataType: ["text", "binary", "hex", "base64"]
  });
export const valueSet: Value = new Set(["groupAction.matchRelationType", "x/serialControl.action"]);
export const groupActionRecord: Value = {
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
    "x/serialControl": mergeRecords(mergeRecords({}, dataBitsRecord), {}, {
      action: ["open", "close", "dtr=1", "dtr=0", "rts=1", "rts=0", "flush", "flush_in", "flush_out"]
    }),
    "x/serialIn": computedValue,
    "x/serialOut": mergeRecords(mergeRecords({}, dataBitsRecord), {}, {
      dataType: ["text", "hex", "base64"]
    }),
    "x/serialRequest": computedValue
  };

// Flow category labels and descriptions.
type Value = ReturnType<typeof JSON.parse>;
export const category: Value = {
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
    };
export const Input: Value = "输入";
export const inputNodeExistsMessage: Value = "输入节点只能存在一个";
export const relationTypes: Value = {
      Success: "成功",
      Failure: "失败",
      Filtered: "过滤",
      True: "真",
      False: "假",
      window_event: "窗口事件",
      stream_event: "流事件"
    };

# FcxWeb 脚本生成 · AI 生成 · 用户提示词模板

> 部署：本文件位于 conf/skill/ai_script_generate.md，随 conf 目录整体部署；运行时由后端读取并替换占位符，文件缺失时使用内置最小提示词。
> 占位符：{{USER_PROMPT}} 用户需求 / {{SCRIPT_TYPE}} 脚本模式 / {{DATA_SOURCES_SECTION}} 数据点清单 / {{MCP_SECTION}} MCP 上下文。

{{USER_PROMPT}}

脚本模式：{{SCRIPT_TYPE}}

{{DATA_SOURCES_SECTION}}

{{MCP_SECTION}}

---

## 一、生成前必须执行的自检清单

请在生成脚本前逐项确认以下内容，每一项都通过后再输出最终脚本：

### 1. 需求确认
- [ ] 用户的文字需求中有几个操作点？（读数据/写数据/调接口/查数据库/语音/跳转/定时/……）
- [ ] 每个操作点对应的 FcxWeb API 函数是哪个？
- [ ] 用户是否指定了具体的设备名/数据点名？（是 → 原样使用；否 → 用占位示意 + TODO）
- [ ] 用户是否说了"结论""比较""判断"等关键词？（是 → compare 模式；否 → custom 模式）
- [ ] 若为 compare 模式：脚本必须使用系统注入的 sourceA/sourceB（设备点位名字符串）与 dataA/dataB（运行时注入的数值），**禁止调用 GetDeviceData**；最终结果用 `return {...}` 显式返回（引擎不读取 `result` 变量）。

### 2. 数据类型确认
- [ ] 读到的数据可能是什么类型？（数值/字符串/布尔/数组/nil）
- [ ] 如果为 nil，脚本如何处理？（跳过/报错/默认值）
- [ ] 需要数值运算时，是否做了判 nil + 类型确认？

### 3. 模块依赖确认
- [ ] 脚本需要哪些内置模块？（time / strings / json / mqtt / modbus / ……）
- [ ] 所有需要的模块都在可用模块清单中吗？
- [ ] 每个模块都写了 `import("模块名")` 且放在脚本开头吗？

### 4. 语法安全确认
- [ ] 没有使用 func 定义函数
- [ ] 没有使用 package 语句
- [ ] 没有使用 === 或 !==
- [ ] 没有使用 let/const/箭头函数/模板字符串/async/await
- [ ] 字符串拼接用的是 + 而非模板字符串
- [ ] 没有无限循环

### 5. 写入安全确认
- [ ] 所有 SetDeviceData/BitSet 都判断了返回值（与 0 比较）
- [ ] 写入前是否需要先读取当前值确认？
- [ ] 大量写入是否有合理的间隔或提前退出逻辑？

---

## 二、常见需求场景 → 实现策略映射

| 用户需求模式 | 实现策略 | 关键函数 |
|------------|---------|---------|
| 当A点值>阈值时写B点 | 读A → 判nil → 判条件 → 写B | GetDeviceData, SetDeviceData |
| 当A点值>阈值时语音播报 | 读A → 判条件 → 播报 | GetDeviceData, FcxWebSpeeker |
| 当A点值>阈值时跳转页面 | 读A → 判条件 → 跳转 | GetDeviceData, FcxWebGoAppPage |
| A点和B点比较（compare 工作台） | 用注入的 sourceA/sourceB/dataA/dataB 判nil → 计算差值 → `return {...}` 返回 | 仅用注入变量（禁止 GetDeviceData） |
| 定时循环采集多设备 | for+count限制 → GetModuleDevice → 遍历 | GetModuleDevice, GetDeviceData, time.Sleep |
| 调用外部API获取数据写入设备 | try-catch → RequestRESTApi → 判码 → 写设备 | RequestRESTApi, SetDeviceData |
| 读取外部数据库并联动 | try-catch → GetRemoteDbData → 遍历 → 写设备 | GetRemoteDbData, SetDeviceData |
| MQTT订阅消息后联动 | MQTT连接 → Subscribe → 收到消息 → 处理 | mqtt模块 |
| Modbus读取寄存器 | import modbus → 连接 → 读寄存器 → 处理 | modbus模块 |
| 数据存储为历史记录 | 读值 → SaveDeviceData | GetDeviceData, SaveDeviceData |
| A点和B点同时满足条件才执行 | 读A → 读B → 都判nil → 都判条件 → 执行 | GetDeviceData, && |

---

## 三、工业典型场景扩展

### 3.1 阈值联动告警
```
// 场景：温度超过上限报警，低于下限恢复
temp = GetDeviceData("加热炉->温度")
if temp == nil {
    Print("温度数据缺失")
} else if temp > 200 {
    code = SetDeviceData("加热炉->超温报警", 1)
    if code == 0 {
        FcxWebSpeeker("加热炉温度超过200度", "项目名")
        SaveDeviceData("加热炉->超温报警")
    }
} else if temp < 50 {
    code = SetDeviceData("加热炉->超温报警", 0)
    if code == 0 {
        Print("温度正常，报警已恢复")
    }
}
```

### 3.2 多条件AND联动
```
press = GetDeviceData("管道A->压力")
flow = GetDeviceData("管道A->流量")
if press != nil && flow != nil {
    if press > 10 && flow < 5 {
        code = SetDeviceData("管道A->阀门", 0)  // 关闭阀门
        if code == 0 {
            FcxWebSpeeker("管道A压力过高且流量过低，阀门已关闭", "项目名")
        }
    }
}
```

### 3.3 位操作控制
```
reg = GetDeviceData("PLC->控制寄存器")
if reg != nil {
    bit3 = BitGet("PLC->控制寄存器", 3)  // 读第3位
    if bit3 == 0 {
        code = BitSet("PLC->控制寄存器", 3, 1)  // 置位
        if code != 0 {
            Print("置位失败")
        }
    }
}
```

### 3.4 批量设备巡检
```
t = import("time")
devices = GetModuleDevice("水泵模块")
abnormal = 0
for device in devices {
    val = GetDeviceData(device.Name + "->运行状态")
    if val == nil {
        Print(device.Name, ": 数据缺失")
        abnormal++
    } else if val == 0 {
        Print(device.Name, ": 已停机")
        abnormal++
    } else {
        // 读取运行参数
        current = GetDeviceData(device.Name + "->电流")
        temp = GetDeviceData(device.Name + "->轴承温度")
        if current != nil {
            Print(device.Name, " 电流:", current, "A")
        }
        if temp != nil && temp > 85 {
            Print(device.Name, " 轴承温度过高:", temp, "℃")
        }
    }
    t.Sleep(t.Millisecond * 500)  // 0.5 秒
}
Print("巡检完成，异常设备数:", abnormal)
```

### 3.5 外部数据同步写入
```
t = import("time")
j = import("encoding/json")
try {
    code, resp = RequestRESTApi("http://192.168.1.200:8080/api/metrics", "GET", "Bearer token123", "")
    if code == 200 && resp != nil {
        // 遍历响应中的多个数据点
        items = resp["data"]
        if items != nil {
            for item in items {
                pointName = item["name"]
                pointValue = item["value"]
                if pointName != nil && pointValue != nil {
                    writeCode = SetDeviceData("外部数据->" + toString(pointName), pointValue)
                    if writeCode != 0 {
                        Print("写入失败:", pointName, "code:", writeCode)
                    }
                }
            }
        }
        Print("数据同步完成")
    } else {
        Print("API返回异常, 状态码:", code)
    }
} catch e {
    Print("API调用失败:", e)
}
```

---

## 四、禁止模式清单

以下代码模式会直接导致脚本校验失败或被安全策略拦截：

### 4.1 函数定义（禁止）
```
// ❌ 错误 - FcxWeb脚本不允许定义函数
func myFunc(x) {
    return x + 1
}
result = myFunc(5)

// ✅ 正确 - 直接在顶层写逻辑，需要返回结果用 return，否则用 Print 输出
x = 5
Print("结果:", x + 1)
```

### 4.2 JavaScript语法（禁止）
```
// ❌ 错误 - 不能在Anko中使用JS语法
let x = 5;
const y = "hello";
if (x === 5) { }
setTimeout(() => { }, 1000);
await fetch(url);

// ✅ 正确 - 使用Anko语法
x = 5
y = "hello"
if x == 5 { }
t = import("time")
t.Sleep(t.Second * 1)  // 1 秒
try { code, resp = RequestRESTApi(url, "GET", "", "") } catch e { }
```

### 4.3 Go编译文件语法（禁止）
```
// ❌ 错误 - 不能使用package和Go文件式import
package main
import "time"
func main() { }

// ✅ 正确 - Anko顶层执行+运行时import
t = import("time")
// 脚本逻辑从这里开始
```

### 4.4 无限循环（禁止）
```
// ❌ 错误 - 永不退出
for true {
    val = GetDeviceData("设备->温度")
}

// ✅ 正确 - 有限次数循环
count = 0
for count < 100 {
    val = GetDeviceData("设备->温度")
    count++
}

// ❌ 错误 - Anko 没有 while 关键字，条件循环必须用 for 条件 { }
while val < 100 {
    val = GetDeviceData("设备->温度")
}
```

---

## 五、输出格式（硬性约束）

1. **只输出 Anko 脚本代码本身**，从第一行脚本语句开始
2. **禁止用 Markdown 代码围栏包裹**（不用 ```anko 或 ```go 或 ```）
3. **禁止前后附加任何自然语言说明**（不用"以下是脚本""生成完毕"等）
4. **import 语句必须在脚本最顶部**（所有业务逻辑之前）
5. **每一行都必须是合法的 Anko 语句**

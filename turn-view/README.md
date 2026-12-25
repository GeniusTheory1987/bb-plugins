# TurnView

在 BB 的会话输入框上方显示「第 N 轮」。打开旧会话时读取历史；发送新消息时自动更新。分屏中的每个会话独立计数。

计数以 BB 会话大纲中的用户消息为准，包含正在回复的这一轮。同一消息序号只计一次；两次发送相同的内容算两轮。助手分段回复、工具调用和模型内部请求不另计，所以这个数字不代表服务商的调用次数或剩余额度。

历史加载中显示「轮次 …」，读取失败显示「轮次 —」。插件只使用 BB 的实时大纲，不另存聊天内容，也不需要配置密钥。

## 本地安装

需要 BB 0.52 或更新版本及相应的插件 SDK。在本目录运行：

```sh
npm ci
npm run typecheck
npm run build
bb plugin install .
```

本地安装直接引用本目录。修改后运行 `npm run build && bb plugin reload turnview`，停用可运行 `bb plugin disable turnview`。

---
title: "AnyTerm MCP 权限、智能体活动与接管指南"
description: "通过本地 stdio MCP 将 Claude Code、Codex 或 Cursor 接入 AnyTerm，按主机与标签页双层授权、逐条审批命令，并随时接管或全局停用。"
outline: [2, 3]
---

# MCP 权限

AnyTerm 内置本地 Model Context Protocol（MCP）桥接，让 Claude Code、OpenAI Codex、Cursor、Windsurf 或 OpenCode 等外部编程智能体能在你的管控下查日志、看资源指标或执行获批命令，同时全程接触不到你的 SSH 密码、私钥或 OTP 种子。

MCP 桥接默认关闭，仅在本机运行，且无需 GEEKFUN 账号或订阅。

## 接入本地 MCP 客户端

<DocsSteps>

### 开启桥接并仅为测试主机授权

打开 **智能体 → 客户端访问**，开启本地桥接，并先仅为一台测试主机勾选最小必需权限。客户端连接期间保持 AnyTerm 桌面端处于运行状态。

### 在 stdio 客户端中配置 `mcp-serve`

将外部编程客户端的命令指向本机已安装的 AnyTerm 可执行文件，并仅传入 `mcp-serve` 一个参数（请按实际安装路径调整）。不要把任何 SSH 密钥或凭据写进 MCP 客户端配置。

::: code-group

```json [macOS（Claude Code / Cursor）]
{
  "mcpServers": {
    "anyterm": {
      "command": "/Applications/AnyTerm.app/Contents/MacOS/anyterm",
      "args": ["mcp-serve"]
    }
  }
}
```

```json [Windows (x64)]
{
  "mcpServers": {
    "anyterm": {
      "command": "C:\\Program Files\\AnyTerm\\anyterm.exe",
      "args": ["mcp-serve"]
    }
  }
}
```

```json [Linux (.deb / .rpm)]
{
  "mcpServers": {
    "anyterm": {
      "command": "/usr/bin/anyterm",
      "args": ["mcp-serve"]
    }
  }
}
```

:::

如果你同时在使用支持 AnyTerm 的 Data Studio MCP（`@geek-fun/data-studio-mcp`），在桌面应用运行时也会自动发现这套本地桥接。

### 共享单个标签页并演练拒绝与批准

主机授权与终端输出共享是两层独立开关。只为你打算开放的那一个 SSH 标签页开启共享，然后让外部客户端请求在测试机上执行 `pwd`。在 **智能体 → 活动** 核对调用方、目标主机与完整命令：建议先点一次 **拒绝** 验证拦截链路，再重试并 **批准一次**。

</DocsSteps>

<DocsFigure src="/anyterm/agents-zh.webp" :crop="[1392, 0, 1088, 708]" alt="MCP 客户端请求执行 pwd 的审批面板" caption="「智能体 → 活动」把调用客户端、目标主机、环境标签、完整命令与审批按钮并排呈现。" :width="2480" :height="1500" eager />

## 双层权限与审批边界

AnyTerm 会将每一条智能体请求严格绑定到已认证的本地调用方、目标主机、实时会话 ID 与审批截止时间：

| 作用域 | 控制内容 | 安全边界 |
| --- | --- | --- |
| **主机授权**（**智能体 → 客户端访问**） | 外部客户端可以向哪些已保存主机发起哪些能力请求。 | 只读策略禁止执行 Shell 命令，哪怕是 `pwd`。 |
| **按标签页共享** | 外部客户端能否读取某个已打开终端的输出、读写文件或采集指标。 | 未共享的标签页完全不可见；关闭标签页后原运行时会话立即失效。 |
| **命令与文件审批** | 询问模式下的前台命令、后台命令（`anyterm__run_command` 带 `background: true`）、高危操作与文件替换。 | 文件替换必须校验预期版本，远端文件变更后需重新读取并再次审批。 |
| **固定资源采样** | 单次 Linux 资源采样，或限定在当前精确目标上的 5 分钟临时采样许可。 | 停止共享、锁定保险库、切换目标或清空任务会立即回收该许可。 |
| **远程桌面与保险库** | RDP/VNC 画面、键鼠、剪贴板以及已锁定的凭据保险库。 | 智能体权限绝不授予远程桌面控制权，也绝不能触发解锁保险库。 |

## 追踪、接管与紧急停用

打开 **智能体** 页面即可总览并干预跨主机的全部智能体操作：

- **需要处理**：一键筛出待审批请求、等待输入、已过期、失败与结果未知条目；支持按主机、环境、路由、能力、调用方或请求 ID 检索，展开任意行可查看完整事件时间线。
- **接管（Take over）**：点击任务上的 **接管**，立即阻止该调用方在对应终端发起新动作、作废待处理审批，并直接跳回原终端窗格由你手动接手。
- **撤销调用方 vs 撤销全部访问**：**撤销调用方** 在当前进程内拉黑该对话或客户端会话；若要同时阻止新启动的客户端沿用旧配置，请在 **客户端访问** 中移除主机授权或点击 **撤销全部访问**（全局停用跨重启持续生效；日后点击 **恢复智能体访问** 也不会重放旧命令或重新打开已关闭的共享标签）。
- **后台智能体任务**：获批的后台命令会返回 `job_id`，客户端在 SSH 保持连接期间可通过 `anyterm__command_job` 查询 `status` 或请求 `cancel`（最多 6 个并发、单任务上限 24 小时）。点击 **任务通知静音 30 分钟** 可暂时屏蔽完成提醒，同时保留审批提示可见。

::: warning 取消或出现「结果未知」后请核查远端状态
取消后台命令会发送 `TERM` 并关闭该 SSH 执行通道，但无法证明脱离父进程的子任务已全部退出。若任务最终显示为 **结果未知** 或中途失败，请先手动核查远端进程与文件状态，再决定是否重试有副作用的命令。
:::

## 本地信任边界

本地桥接使用每次会话独立的 Bearer 凭据认证客户端，并将不可变审计记录与对话历史分开存放。清理已完成任务会移除临时诊断许可与内存中的脱敏预览缓存（最多 8 份，每份不超过 `64 KiB`），但已拉黑的调用方限制仍然有效。请妥善保护你的本机操作系统账号：同一系统用户下能读取发现凭据的本地进程都处在同一信任边界内。

## 下一步

<DocsCardGrid :cols="2">
  <DocsCard
    title="AI 助手"
    description="搭配内置 AI 助手一起使用，并共享「命令安全」高危模式拦截规则。"
    href="/zh/docs/anyterm/assistant"
    icon="sparkles"
  />
  <DocsCard
    title="凭据保险库"
    description="了解本地 Stronghold 保险库如何隔离密码与私钥，确保 MCP 客户端零接触凭据。"
    href="/zh/docs/anyterm/credential-vault"
    icon="shield"
  />
</DocsCardGrid>

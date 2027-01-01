---
title: "AnyTerm 故障排查 | SSH、保险库、远程桌面与 MCP"
description: "按检查点排查 SSH 超时、macOS 本地网络拦截、HOST_KEY_CHANGED、凭据保险库锁定、SFTP 目标偏移、tmux 恢复与 MCP 桥接异常。"
outline: [2, 3]
---

# 故障排查

远程操作出错时，最快的定位方式是从上一个成功的检查点往后查。网络可达、主机指纹核验、账号认证、保险库解锁、Shell 集成和 MCP 授权各自有不同的报错特征。

<DocsFigure src="/anyterm/hosts-zh.webp" alt="包含 SSH、RDP 与 VNC 连接的主机卡片" caption="进一步排障前，先核对主机卡片与会话顶部的实际地址、登录账号、环境标签与跳板路由。" :width="2480" :height="1500" eager />

## 连接与认证类异常

| 现象 | 常见原因 | 排查与处理步骤 |
| --- | --- | --- |
| **连接超时 / No route to host** | 地址或端口有误、未连 VPN 或跳板机，或被 macOS 本地网络隐私策略拦截。 | 核对地址、端口（SSH `22`、RDP `3389`、VNC `5900`）与 VPN / 跳板机链路。在 macOS 15+ 上，打开 **系统设置 → 隐私与安全性 → 本地网络**，确认已允许 AnyTerm。 |
| **`HOST_KEY_CHANGED` 拒绝连接** | 服务器重装或轮换了主机密钥，也可能是网络劫持。 | 先点取消，通过独立可信渠道向管理员确认新指纹。核实无误后，从本地数据目录的 `known_hosts` 中删去该主机旧记录，再重新连接并信任新指纹。 |
| **认证失败（Authentication failed）** | 用户名写错、关联错钥匙串、混淆了私钥口令与登录密码，或漏答 OTP / 质询。 | 核对连接上的用户名，区分加密私钥的解开口令与远端账号密码。走跳板机时，先单独测试跳板机本身，再测目标主机。 |
| **保险库已锁定 / 钥匙串自动解锁失败** | 系统钥匙串拒绝自动授权，或强化模式触发了锁屏/空闲锁定。 | 打开 **设置 → 凭据保险库** 重试系统解锁或输入主密码。若在同一设备上忘记主密码，在 `vault.snap` 与 `vault.meta.json` 完好的前提下使用 **使用恢复密钥** 搭配对应 `.txt` 文件重置。 |

::: info 本地数据目录与 `known_hosts` 路径
AnyTerm 将 `known_hosts`、`anyterm.db`、`vault.snap` 与 `vault.meta.json` 存放在以下目录：
- **macOS**：`~/Library/Application Support/club.geekfun.anyterm/`
- **Windows**：`%APPDATA%\club.geekfun.anyterm\`
- **Linux**：`~/.local/share/club.geekfun.anyterm/`
:::

## 终端、SFTP 与远程桌面异常

| 现象 | 常见原因 | 排查与处理步骤 |
| --- | --- | --- |
| **会话活动里「命令」列表为空** | 远端 Shell 未输出 OSC 7/133/633 标记，或全屏程序/复用器屏蔽了标记。 | 在 **会话活动 → 设置** 把 **自动** 切换为 **Bash 4.4+**、**Zsh**、**Fish** 或 **PowerShell 7+**，再新开一个普通 SSH 标签。若非登录钩子导致缺少 `.bash_profile` / `.zprofile` 环境，可切回 **自动**。 |
| **文件面板目录不对或保存前报警** | 终端内执行了嵌套 `ssh`、`sudo -i` 或 `docker exec`，但 SFTP 仍连着外层主机。 | 保存前看清文件面板顶部目标。如需读写二级服务器文件，将其单独建档并配置 SSH 跳板路由，不要靠嵌套 Shell 切目录。 |
| **断线后终端标签丢失** | 普通 Shell 随网络断开退出，或远端服务器发生重启。 | 打开 **会话活动 → tmux** 点击 **刷新**，尝试附着仍在运行的 tmux 会话。注意 **恢复并连接** 只恢复布局并重开全新普通 Shell，绝不重放旧命令。 |
| **RDP / VNC 提示证书变化或暂停** | 服务端计划轮换了证书、共享 SSH 路由被关闭，或有人在现场控制台接管了桌面。 | 计划轮换证书时先独立核对新 SHA-256 指纹，在 **证书** 中删旧指纹后重连；若是现场接管，先与现场人员沟通再显式重连。 |
| **图标乱码或中英文/Emoji 错位** | 未选用补丁字体，或远端老程序按旧版 Unicode 宽度排版。 | 在 **设置 → 终端设置** 选择 Nerd Font / Powerline 等宽字体；如需兼容旧程序，切到无字素簇的 Unicode 15 或 Unicode 6 后新开窗格。 |

## AI 助手与 MCP 桥接异常

| 现象 | 常见原因 | 排查与处理步骤 |
| --- | --- | --- |
| **外部 MCP 客户端连不上 AnyTerm** | AnyTerm 桌面端未启动、桥接开关关闭，或 `mcp-serve` 可执行文件路径写错。 | 保持 AnyTerm 打开，确认 **智能体 → 客户端访问** 已启用，并检查客户端配置指向本机真实的 AnyTerm 可执行文件且唯一参数为 `["mcp-serve"]`。 |
| **智能体请求被拒绝或无响应** | 未授予目标主机权限、未共享对应标签页、命中 **命令安全** 规则，或处于 **撤销全部访问** 状态。 | 在 **智能体 → 活动** 展开该请求的时间线查看原因，核对主机授权、标签页共享开关、保险库解锁状态以及全局访问开关。 |
| **任务最终显示「结果未知」** | 执行中途断线或取消通道时无法确认远端命令是否真正结束。 | 重复执行有副作用的命令前，先手动检查远端进程、日志或文件当前状态。 |

## 提交问题反馈前的脱敏清单

如问题仍未解决，请在 [GitHub Issues](https://github.com/geek-fun/AnyTerm/issues) 提交报告，并附上：
- AnyTerm 版本号（见 **设置 → 关于**）与操作系统版本
- 连接方式（直连 SSH、跳板机、本地终端 / WSL、直连或 SSH 隧道 RDP / VNC、MCP）
- 复现步骤与脱敏后的报错信息

提交前务必删去所有密码、私钥、恢复密钥、API 令牌、真实内网地址以及未经脱敏的原始终端日志。

## 下一步

<DocsCardGrid :cols="2">
  <DocsCard
    title="首次 SSH 连接"
    description="核对主机配置、全部认证方式以及主机密钥指纹信任流程。"
    href="/zh/docs/anyterm/first-ssh-connection"
    icon="terminal"
  />
  <DocsCard
    title="凭据保险库"
    description="复核标准与强化模式解锁规则、恢复密钥校验与本地文件结构。"
    href="/zh/docs/anyterm/credential-vault"
    icon="shield"
  />
</DocsCardGrid>

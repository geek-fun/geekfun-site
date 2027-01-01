---
title: "AnyTerm SFTP 文件浏览与远程编辑"
description: "在 SSH 终端旁打开 SFTP 文件工作区，跟随目录、在线编辑配置文件、跟踪传输冲突，并防范跳转容器或跳板机后的误写风险。"
outline: [2, 3]
---

# SFTP 与文件编辑

AnyTerm 直接复用已建立并完成认证的 SSH 连接打开 SFTP 工作区，无需单独配置 FTP 客户端，就能在终端旁并排翻日志、改服务配置或上传下载文件。

## 在终端旁浏览并编辑文件

<DocsSteps>

### 在 SSH 旁打开文件面板

在已连接的 SSH 标签页中，打开分屏菜单并选择 **在旁打开文件**（也可以从主机卡片或远程桌面的 **桌面控制** 菜单进入）。目标服务器需要启用 SSH SFTP 子系统。

### 核对顶部目标路径并浏览目录

读取或修改文件前，先看一眼目录列表顶部显示的实际账号、主机地址与路径。启用 Shell 集成后，文件面板可以自动跟随相邻 SSH 窗格的当前目录；点击终端输出里识别出的 Unix 路径（例如 `/tmp/build.log` 或 `./src/main.rs:21`），也能直接用远端编辑器打开。

<DocsFigure src="/anyterm/files-zh.webp" alt="Edge API 的 SFTP 文件列表" caption="文件面板顶部始终明确标出实际 SFTP 账号与目录路径，与左侧终端并排对照。" :crop="[1208, 154, 1272, 1280]" :width="2480" :height="1500" eager />

### 编辑保存并查看传输队列

点击文本文件即可在内置远端编辑器中修改并保存，随后在终端中复核变更。上传或下载文件时，可在 **传输** 面板实时查看进度、取消任务或处理同名冲突。

<DocsFigure src="/anyterm/editor-zh.webp" :crop="[420, 130, 1640, 1240]" alt="在 Edge API 上编辑 README.md" caption="保存前务必核对编辑器上方显示的完整远端路径与登录账号。" :width="2480" :height="1500" />

</DocsSteps>

如果你希望文件面板固定停留在某个日志或配置目录、不受终端 `cd` 影响，可以在 **会话活动 → 设置** 里单独关闭目录跟随。

## 当终端切换了机器或容器

SFTP 始终绑定在外层 SSH 连接上。只要你在终端里发生了跨环境跳转，终端提示符和 SFTP 面板指向的机器就会出现差异：

- **嵌套 `ssh`、`sudo -i` 或 `docker exec`**：你在终端里进了另一台服务器或容器，提示符变了，但 SFTP 通道仍然连着最初登录的外层主机与账号。
- **自动偏移保护**：当 Shell 集成检测到目标冲突或无法验证时，AnyTerm 会暂停自动目录跟随，并在写入前弹出确认提醒，避免把文件上传或覆盖到错误的服务器。
- **正确做法**：需要读写二级服务器上的文件时，应把它保存为独立主机并配置 SSH 跳板路由，而不是试图通过嵌套 Shell 改写 SFTP 目标。

::: warning 注意远端并发编辑与传输中断
如果文件在你编辑期间被其他同事或进程改写，请先重新加载并比对差异，确认无误再保存。遇到网络中断导致传输结果不明确时，先在远端核对文件大小与内容再决定是否重试。
:::

## 下一步

<DocsCardGrid :cols="2">
  <DocsCard
    title="终端与 tmux"
    description="开启 Shell 标记，让文件面板自动跟随目录并支持点击终端路径直接编辑。"
    href="/zh/docs/anyterm/terminal-and-tmux"
    icon="terminal"
  />
  <DocsCard
    title="主机与跳板机"
    description="为内网服务器配置显式 SSH 跳板路由，直接获得准确的 SFTP 落点。"
    href="/zh/docs/anyterm/hosts-and-routes"
    icon="server"
  />
</DocsCardGrid>

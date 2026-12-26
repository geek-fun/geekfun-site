---
title: "AnyTerm | SFTP 与文件编辑"
description: "通过现有 SSH 连接浏览远程文件。上传或保存前，先确认 SFTP 面板实际连接的账号和目录。"
outline: [2, 3]
---

# SFTP 与文件编辑

通过现有 SSH 连接浏览远程文件。上传或保存前，先确认 SFTP 面板实际连接的账号和目录。

## 在终端旁编辑文件

1. 在已连接的 SSH 终端中打开拆分菜单，选择「并排打开文件」。服务器需要启用 SFTP 子系统。
2. 进入有读取权限的目录。核对文件列表上方的目标和终端里的账号，再打开一个小型文本文件。

<DocsFigure src="/anyterm/files-zh.webp" alt="Edge API 的 SFTP 文件列表" caption="先核对路径上方的实际文件目标。示例中，demo 正在浏览 /srv/edge。" :crop="[1208, 154, 1272, 1280]" :width="2480" :height="1500" eager />

3. 用测试文件尝试修改，保存后重新打开确认。上传或下载时，在传输列表里检查进度并处理冲突。

<DocsFigure src="/anyterm/editor-zh.webp" :crop="[420, 130, 1640, 1240]" alt="在远程编辑器中打开 README.md" caption="保存前，核对编辑器上方显示的完整路径和远程账号。" :width="2480" :height="1500" />

## 终端切换了机器怎么办

跟随目录依赖 Shell 标记。在终端再次 SSH 登录或进入容器后，文件面板仍可能指向原服务器。提示符变化不会授权新的文件目标。要操作另一台机器，请为它单独打开连接。

如果其他程序也更新了文件，先重新载入并比较差异。传输结果不确定时，先查看目标文件再决定是否重试。

## 相关指南

<div class="docs-section-links">

- [终端与 tmux](/zh/docs/anyterm/terminal-and-tmux)
- [主机与跳板机](/zh/docs/anyterm/hosts-and-routes)

</div>

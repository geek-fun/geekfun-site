---
title: "AnyTerm | 主机监控"
description: "对比多台 SSH 主机的负载，再选择其中一台查看趋势，无需为每台服务器都打开交互式终端。"
outline: [2, 3]
---

# 主机监控

对比多台 SSH 主机的负载，再选择其中一台查看趋势，无需为每台服务器都打开交互式终端。

## 关注一组机器

1. 打开主机卡片的操作菜单，选择「关注主机」。把要对比的其他 SSH 主机也加入列表。
2. 进入「监控」，选择刷新间隔，点击「开始监控」。按提示完成认证，等待几轮采样。
3. 选择负载升高的主机行，在相同时间范围内比较 CPU、内存、磁盘和网络活动。

<DocsFigure src="/anyterm/monitor-zh.webp" alt="CPU 趋势与四台主机的指标" caption="选中主机的历史曲线显示在对比表格上方。" :width="2480" :height="1500" eager />

## 识别采样中断

先看最近一次采样时间。暂停或采集失败时，旧值无法反映当前负载。排查完成后可暂停轮询。

只有一台机器停止上报时，先测试它的 SSH 路径和凭据，再确认该账号允许执行远程命令，且采集所需的命令可用。

## 相关指南

<div class="docs-section-links">

- [首次 SSH 连接](/zh/docs/anyterm/first-ssh-connection)
- [故障排查](/zh/docs/anyterm/troubleshooting)

</div>

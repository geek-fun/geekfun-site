---
title: "AnyTerm | Assistant"
description: "Ask the Assistant about a terminal problem while keeping control of which context goes to your model provider."
outline: [2, 3]
---

# Assistant

Ask the Assistant about a terminal problem while keeping control of which context goes to your model provider.

## Review a failed request

1. In **Settings → Assistant**, configure a provider and model. Supply credentials if required by the provider. You can leave the Assistant unconfigured for ordinary SSH work.
2. Open the Assistant in a connected terminal. For a failed command, use **Review with AI** in Session activity and inspect the prepared excerpt. Remove confidential text even after automatic redaction.
3. Ask a precise question, for example “The cache endpoint returned 503 after 506 ms. Which log should I read first?” Check the proposed path and host before copying or inserting a command.

<DocsFigure src="/anyterm/assistant-en.webp" alt="Assistant response to an HTTP 503 error" caption="The Assistant suggests inspecting the cache log. The operator can review the command first." :crop="[1532, 0, 948, 1270]" :width="2480" :height="1500" eager />

## Decide what leaves the machine

The provider receives your prompt and included context. Check its data policy and usage charges. To keep the question general, omit the terminal excerpt and describe the symptom yourself.

A proposed command can change state. Review its arguments, working directory and account before running it. Use **Command safety** to block unwanted patterns.

## Related guides

<div class="docs-section-links">

- [Terminal and tmux](/docs/anyterm/terminal-and-tmux)
- [MCP permissions](/docs/anyterm/mcp)

</div>

---
title: "AI Assistant in AnyTerm"
description: "Configure your own LLM provider with local vault key storage, review redacted terminal excerpts, compact context and block unsafe commands before they run."
outline: [2, 3]
---

# Assistant

AnyTerm includes an optional, bring-your-own-model AI Assistant built directly beside your terminal. You do not need a GEEKFUN account or subscription to use it, and you can leave it completely unconfigured if you prefer plain SSH, SFTP and remote desktop workflows.

## Configure a provider and review an error

<DocsSteps>

### Add a model provider

Open **Settings → Assistant** and configure one or more model providers, models and reasoning controls. Any API keys you enter are encrypted inside your local Stronghold credential vault and sent only to the provider endpoint you configure.

### Attach redacted context intentionally

Open the Assistant from a connected SSH tab. For a failed command, click **Review with AI** inside **Session activity** to prepare a redacted excerpt of the failure. Inspect the staged text before sending, and strip out any remaining internal hostnames, tokens or proprietary data even after automatic redaction. Nothing is sent automatically, and staging an excerpt preserves any existing draft.

### Inspect suggested commands before acting

Ask a specific question grounded in the failure, for example: `"The cache endpoint returned 503 after 506 ms. Which log should I read first?"` Check the proposed command, target host, working directory and remote user. Copy it or insert it into the shell via bracketed paste as an editable draft; running it remains your explicit decision.

</DocsSteps>

<DocsFigure src="/anyterm/assistant-en.webp" alt="Assistant response to an HTTP 503 error" caption="Review both the staged terminal excerpt and any proposed command before inserting or running it on a server." :crop="[1532, 0, 948, 1270]" :width="2480" :height="1500" eager />

## Context budget, command safety and background jobs

- **Compact context**: Long troubleshooting chats accumulate tokens quickly. Check the live token counter in the Assistant panel and click **Compact context** to summarize earlier messages without losing the active investigation.
- **Command safety rules**: Open **Settings → Assistant → Command safety** to define blocked command patterns (such as destructive deletes, firewall flushes or shutdown commands). These rules apply consistently to both Assistant proposals and local MCP requests.
- **Approval and background jobs**: When you ask the Assistant to execute a command directly or run a non-interactive background job, AnyTerm asks for explicit review bound to the exact host and session. Track running background jobs under **Session activity → Agent jobs** (up to 6 concurrent jobs, 24-hour cap per job) or jump to **Agents** for cross-host timelines and takeover controls.

## What leaves your machine

| Data category | Sent to your configured AI provider? |
| --- | --- |
| Your chat prompt and terminal excerpts you explicitly attach | Yes, to the provider endpoint you selected (check its data retention policy and pricing) |
| Saved passwords, SSH private keys, OTP seeds, vault master password | **Never**; secrets stay in the local Stronghold vault |
| Terminal output from tabs you have not attached or shared | **Never** |

If you want general guidance without sharing terminal output, omit the excerpt and describe the symptom in your own words.

## Next steps

<DocsCardGrid :cols="2">
  <DocsCard
    title="MCP permissions & agent control"
    description="Connect external coding agents like Claude Code, Codex or Cursor with per-command approval and Take over."
    href="/docs/anyterm/mcp"
    icon="lock"
  />
  <DocsCard
    title="Terminal and tmux"
    description="Enable shell integration so failed commands appear in Session activity ready for Review with AI."
    href="/docs/anyterm/terminal-and-tmux"
    icon="terminal"
  />
</DocsCardGrid>

---
title: "AnyTerm MCP 권한, 에이전트 활동 및 제어권 전환"
description: "로컬 stdio MCP로 Claude Code, Codex, Cursor를 AnyTerm에 연결하고 호스트 및 탭별 권한 부여, 명령 승인, 실시간 터미널 제어권 전환을 구성합니다."
outline: [2, 3]
---

# MCP 권한

AnyTerm에는 로컬 Model Context Protocol(MCP) 브리지가 내장되어 있습니다. Claude Code, OpenAI Codex, Cursor, Windsurf, OpenCode 같은 외부 코딩 에이전트가 SSH 비밀번호, 개인 키, OTP 시드를 전혀 넘겨받지 않고도 저장된 호스트의 로그를 살피고 리소스를 점검하거나 승인된 명령을 실행할 수 있습니다.

브리지는 기본적으로 꺼져 있으며 로컬 머신에서만 동작하고, GEEKFUN 계정이나 구독이 필요하지 않습니다.

## 로컬 MCP 클라이언트 연결

<DocsSteps>

### 브리지 활성화 및 테스트 호스트 권한 부여

**Agents → Client access**를 열고 로컬 브리지를 켠 뒤 비운영 테스트 호스트에 꼭 필요한 기능만 허용합니다. 클라이언트가 연결되는 동안 AnyTerm 데스크톱 앱을 계속 실행해 두세요.

### stdio MCP 클라이언트를 AnyTerm에 연결

코딩 에이전트가 설치된 AnyTerm 실행 파일에 `mcp-serve`를 유일한 인수로 넘겨 실행하도록 설정합니다(실행 파일 경로는 사용 중인 운영체제의 실제 설치 경로로 바꾸세요). MCP 클라이언트 설정 파일에 SSH 자격 증명이나 호스트 키를 넣지 마세요.

::: code-group

```json [macOS (Claude Code / Cursor)]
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

AnyTerm을 지원하는 Data Studio MCP(`@geek-fun/data-studio-mcp`) 빌드를 함께 사용 중이라면 실행 중인 데스크톱 브리지를 자동으로 감지합니다.

### 탭 하나만 공유하고 승인 흐름 검증

호스트 권한 부여와 터미널 가시성은 별도의 제어 항목입니다. 의도한 SSH 탭의 출력만 공유한 뒤, 코딩 에이전트에게 해당 테스트 호스트에서 `pwd` 실행을 요청하세요. **Agents → Activity**를 열어 요청 클라이언트, 대상 호스트, 정확한 명령을 확인하고, 먼저 첫 요청을 거부해 차단이 정상 작동하는지 검증한 뒤 다시 요청해 한 번만 승인합니다.

</DocsSteps>

<DocsFigure src="/anyterm/agents-en.webp" :crop="[1392, 0, 1088, 708]" alt="pwd 실행에 대한 MCP 승인 요청 화면" caption="Agents → Activity에서는 요청 클라이언트, 대상 호스트, 환경, 정확한 명령을 Approve 및 Deny 버튼과 함께 확인할 수 있습니다." :width="2480" :height="1500" eager />

## 2계층 권한 및 검토 모델

AnyTerm은 모든 에이전트 요청을 인증된 로컬 호출자, 대상 호스트, 런타임 세션 ID, 검토 마감 시간과 묶어 관리합니다.

| 범위 | 제어 대상 | 안전 경계 |
| --- | --- | --- |
| **호스트 권한** (**Agents → Client access**) | 외부 클라이언트가 요청할 수 있는 저장된 호스트와 기능 범위 | 읽기 전용 정책으로는 `pwd` 같은 간단한 셸 명령도 실행할 수 없습니다. |
| **탭별 공유** | MCP 클라이언트가 열려 있는 특정 탭의 터미널 출력 읽기, 파일 조회, 점검 실행을 할 수 있는지 여부 | 공유하지 않은 탭은 보이지 않으며, 탭을 닫으면 런타임 식별자가 즉시 무효화됩니다. |
| **명령 및 파일 검토** | 포그라운드 명령(Ask 모드), 백그라운드 명령(`background: true`인 `anyterm__run_command`), 파괴적 작업, 파일 교체 | 파일 교체는 예상 리비전을 확인하며, 파일이 변경되었다면 새로 읽고 다시 승인해야 합니다. |
| **고정 리소스 점검** | 정확히 해당 대상에 대한 1회성 Linux 리소스 샘플 또는 5분 제한 권한 | 공유 종료, 보관함 잠금, 대상 변경, 작업 정리 시 권한 범위가 즉시 회수됩니다. |
| **원격 데스크톱 및 보관함** | RDP/VNC 화면, 키보드/포인터/클립보드, 잠긴 보관함 | 에이전트 권한은 원격 데스크톱 제어를 절대 허용하지 않으며 잠긴 보관함을 열 수도 없습니다. |

## 작업 추적, 제어권 전환 및 전체 중단

**Agents**에서 열려 있는 모든 호스트의 에이전트 활동을 실시간으로 감시하고 제어할 수 있습니다.

- **Needs attention**: 승인 대기, 입력 요청, 만료된 검토, 실패, 결과 불확실 항목만 바로 필터링합니다. 호스트, 환경, 경로, 기능, 호출자, 요청 ID로 검색하고 아무 행이나 펼쳐 이벤트 타임라인을 확인하세요.
- **Take over**: 작업에서 **Take over**를 클릭하면 해당 터미널에서 그 호출자의 새 작업을 즉시 차단하고 대기 중인 승인을 종료한 뒤 원래 창으로 바로 이동해 수동으로 마무리할 수 있습니다.
- **Revoke caller vs Revoke all access**: **Revoke caller**는 현재 앱 프로세스 동안 해당 대화나 클라이언트 세션만 차단합니다. 새 클라이언트 세션까지 함께 막으려면 **Client access**에서 호스트 권한을 제거하거나 **Revoke all access**를 클릭하세요. 전역 중단은 앱을 재시작해도 유지되며, 나중에 **Resume agent access**를 눌러도 이전 명령을 다시 실행하거나 공유했던 탭을 다시 열지 않습니다.
- **백그라운드 Agent jobs**: 승인된 백그라운드 명령은 `job_id`를 반환하며, SSH 세션이 열려 있는 동안 클라이언트가 `anyterm__command_job`(`status` / `cancel`)으로 상태를 확인하거나 취소할 수 있습니다(동시 최대 6개, 최대 24시간 제한). 승인 프롬프트는 계속 보면서 완료 알림만 잠시 끄려면 **Mute jobs 30 min**을 사용하세요.

::: warning 취소 후 또는 `Outcome unknown` 발생 시 원격 상태 확인
백그라운드 명령 취소는 `TERM` 신호를 보내고 SSH 실행 채널을 닫으므로 분리된 자식 프로세스가 확실히 종료되었다고 보장할 수 없습니다. 작업이 **Outcome unknown**으로 끝나거나 실행 도중 실패했다면 부작용이 있는 명령을 재시도하기 전에 원격 프로세스나 파일 상태를 직접 점검하세요.
:::

## 로컬 신뢰 경계

데스크톱 브리지는 세션별 Bearer 자격 증명으로 로컬 클라이언트를 인증하며, 변경 불가능한 감사 귀속 기록을 채팅 기록과 분리해 유지합니다. 완료된 작업을 정리하면 임시 진단 권한과 메모리 내 마스킹 미리 보기 캐시(최대 8건, 각 `64 KiB`)가 삭제되지만 활성 호출자 차단은 그대로 유지됩니다. 로컬 OS 사용자 계정의 보안을 철저히 관리하세요. 해당 OS 사용자의 검색 자격 증명을 읽을 수 있는 모든 로컬 프로세스는 같은 로컬 신뢰 경계를 공유합니다.

## 다음 단계

<DocsCardGrid :cols="2">
  <DocsCard
    title="AI 도우미"
    description="공통 Command safety 규칙 아래에서 로컬 MCP 클라이언트와 내장 AI 도우미를 함께 활용합니다."
    href="/ko/docs/anyterm/assistant"
    icon="sparkles"
  />
  <DocsCard
    title="자격 증명 보관함"
    description="MCP 클라이언트가 비밀번호나 개인 키를 볼 수 없도록 로컬 보관함이 비밀 정보를 보호하는 구조를 확인합니다."
    href="/ko/docs/anyterm/credential-vault"
    icon="shield"
  />
</DocsCardGrid>

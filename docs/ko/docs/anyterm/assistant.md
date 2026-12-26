---
title: "AnyTerm | AI 도우미"
description: "터미널 문제를 Assistant에 질문하고 모델 제공자에게 전송할 문맥을 직접 선택합니다."
outline: [2, 3]
---

# AI 도우미

터미널 문제를 Assistant에 질문하고 모델 제공자에게 전송할 문맥을 직접 선택합니다.

## 실패한 요청 검토

1. **Settings → Assistant**에서 제공자와 모델을 설정하고 필요하면 인증 정보를 입력합니다. SSH만 사용한다면 설정을 생략할 수 있습니다.
2. 연결된 터미널에서 Assistant를 엽니다. Session activity에서 실패한 명령의 **Review with AI**를 눌러 발췌 내용을 검토합니다. 자동으로 가린 뒤에도 남은 기밀 정보가 없는지 확인하세요.
3. “캐시 엔드포인트가 506ms 뒤에 503을 반환했는데 어떤 로그를 먼저 봐야 하나요?”처럼 구체적으로 질문합니다. 명령을 복사하거나 삽입하기 전에 경로와 호스트를 확인하세요.

<DocsFigure src="/anyterm/assistant-en.webp" alt="HTTP 503 오류에 대한 도우미의 답변" caption="Assistant가 캐시 로그 확인을 제안합니다. 실행할 명령은 먼저 검토할 수 있습니다." :crop="[1532, 0, 948, 1270]" :width="2480" :height="1500" eager />

## 전송할 데이터 결정

제공자는 질문과 첨부한 내용을 받습니다. 데이터 정책과 요금을 확인하세요. 일반적인 질문은 터미널 출력을 빼고 직접 증상을 설명해도 됩니다.

제안받은 명령이 시스템 상태를 바꿀 수 있습니다. 실행 전 인수, 작업 디렉터리, 계정을 확인하세요. **Command safety**에서 원하지 않는 패턴을 차단할 수 있습니다.

## 관련 가이드

<div class="docs-section-links">

- [터미널 및 tmux](/ko/docs/anyterm/terminal-and-tmux)
- [MCP 권한](/ko/docs/anyterm/mcp)

</div>

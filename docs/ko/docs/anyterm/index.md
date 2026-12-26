---
title: "AnyTerm | 문서"
description: "AnyTerm은 macOS, Windows, Linux에서 SSH 터미널과 SFTP 파일, 원격 데스크톱을 한 창에 표시합니다. 사용 권한이 있는 서버와 계정을 준비하세요."
outline: [2, 3]
---

# AnyTerm 문서

AnyTerm은 macOS, Windows, Linux에서 SSH 터미널과 SFTP 파일, 원격 데스크톱을 한 창에 표시합니다. 사용 권한이 있는 서버와 계정을 준비하세요.

호스트는 컴퓨터 한 대를 뜻합니다. 호스트마다 계정이나 프로토콜별로 연결을 추가할 수 있습니다. 이 연결로 연 터미널, 파일 창, 데스크톱이 각각 하나의 세션입니다.

<div class="docs-section-links">

- [설치](/ko/docs/anyterm/installation)
- [첫 SSH 연결](/ko/docs/anyterm/first-ssh-connection)
- [자격 증명 보관함](/ko/docs/anyterm/credential-vault)

</div>

<DocsFigure src="/anyterm/files-en.webp" alt="Edge API의 SSH와 SFTP 분할 화면" caption="셸 옆 SFTP 창에 실제 접속 대상과 /srv/edge의 파일 목록이 보입니다." :width="2480" :height="1500" eager />

화면은 예시 데이터와 영어 인터페이스를 사용합니다. 변경하기 전에 실제 창에서 계정과 환경, 주소를 확인하세요.

## 시작하기

- **[설치](/ko/docs/anyterm/installation)** — 운영체제에 맞는 설치 파일을 선택하고 처음으로 AnyTerm을 실행합니다. GEEKFUN 계정 없이도 서버에 연결할 수 있습니다.
- **[첫 SSH 연결](/ko/docs/anyterm/first-ssh-connection)** — 관리 권한이 있는 컴퓨터에 연결해 봅니다. 서버 관리자에게 호스트 주소와 SSH 포트, 사용자 이름, 호스트 키 지문을 미리 받으세요.
- **[자격 증명 보관함](/ko/docs/anyterm/credential-vault)** — 암호, 개인 키, 일회용 코드의 비밀 키를 보호하는 잠금 해제 정책을 선택합니다. 암호화된 보관함은 이 기기에 저장됩니다.
- **[호스트 및 점프 서버](/ko/docs/anyterm/hosts-and-routes)** — 호스트 하나에 여러 계정을 등록하고 접속 경로를 지정합니다. 사설망에 있는 서버는 먼저 허용된 네트워크 경로나 점프 호스트를 준비하세요.

## 원격 작업

- **[터미널 및 tmux](/ko/docs/anyterm/terminal-and-tmux)** — 셸이 제공한 정보로 실패한 명령을 찾습니다. 연결이 끊길 수 있다면 대화형 장기 작업은 원격 tmux 세션 안에서 실행하세요.
- **[SFTP 및 파일 편집](/ko/docs/anyterm/sftp)** — 기존 SSH 연결로 파일을 탐색합니다. 업로드하거나 저장하기 전에 실제 SFTP 계정과 경로를 확인하세요.
- **[원격 데스크톱](/ko/docs/anyterm/remote-desktop)** — 이미 구성된 RDP 또는 VNC 서비스에 연결합니다. Windows 세션은 RDP를, 호환되는 공유 화면을 보려면 VNC를 선택하세요.
- **[모니터링](/ko/docs/anyterm/monitoring)** — SSH 호스트의 부하를 비교하고 한 대를 골라 자세히 살펴봅니다. 서버마다 대화형 터미널을 열 필요가 없습니다.

## AI 및 접근 제어

- **[AI 도우미](/ko/docs/anyterm/assistant)** — 터미널 문제를 Assistant에 질문하고 모델 제공자에게 전송할 문맥을 직접 선택합니다.
- **[MCP 권한](/ko/docs/anyterm/mcp)** — 로컬 MCP 브리지를 통해 외부 코딩 에이전트에 테스트 호스트 한 대의 접근 권한을 부여합니다. 호스트 권한과 터미널 출력 읽기 권한은 별개입니다.
- **[문제 해결](/ko/docs/anyterm/troubleshooting)** — 마지막으로 성공한 단계부터 점검하세요. 서버 도달, 계정 인증, 셸 실행은 각기 다른 단계입니다.

[AnyTerm 다운로드](/ko/download#anyterm) · [GitHub](https://github.com/geek-fun/AnyTerm)

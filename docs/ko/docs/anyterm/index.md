---
title: "AnyTerm 문서 | SSH, SFTP, 원격 데스크톱 및 MCP 가이드"
description: "macOS, Windows, Linux용 AnyTerm v0.1.0 전체 문서입니다. 네이티브 앱 설치, 로컬 보관함 자격 증명 보호, SSH/SFTP/RDP/VNC 연결, AI 에이전트 접근 제어를 안내합니다."
outline: [2, 3]
---

# AnyTerm 문서

AnyTerm은 Rust와 Tauri로 만든 macOS, Windows, Linux용 오픈 소스 네이티브 원격 작업 공간입니다. SSH 터미널, 로컬 셸(Windows WSL 포함), SFTP 파일 편집, RDP 및 VNC 원격 데스크톱, 호스트 모니터링, 로컬 암호화 자격 증명 보관함, 범위가 제한된 AI 에이전트 제어 기능을 하나의 창에 통합했습니다.

AnyTerm에 포함된 모든 기능은 Apache 2.0 라이선스 아래 로컬에서 동작하며, GEEKFUN 계정이나 구독, 원격 측정이 필요하지 않습니다.

## AnyTerm의 원격 작업 구조

첫 서버를 추가하기 전에 작업 공간을 이루는 네 가지 기본 요소를 파악해 두면 구성과 관리가 훨씬 수월해집니다.

| 개념 | 저장되는 내용 | 저장 위치 |
| --- | --- | --- |
| **호스트(Host)** | 논리적 머신 한 대: 표시 이름, 주소, 감지된 OS, 환경 레이블, 태그 | 로컬 SQLite(`anyterm.db`)에 저장 |
| **연결(Connection)** | 해당 호스트의 프로토콜과 계정: SSH 계정, 점프 경로, 포트 포워딩, RDP 또는 VNC 프로필 | 호스트에 연결되며, 호스트 하나에 여러 연결 등록 가능 |
| **키체인(Keychain)** | 재사용 가능한 이름별 비밀 정보: 비밀번호, SSH 개인 키, 키 암호구, TOTP/HOTP 시드 | 로컬 Stronghold 보관함(`vault.snap`)에 암호화 저장 |
| **세션(Session)** | 현재 실행 중인 탭 또는 분할 창(SSH 터미널, 로컬 셸, SFTP Files, RDP/VNC 데스크톱) | 메모리에서 활성 상태 유지, 명령 재실행 없이 화면 배치 복원 가능 |

<DocsFigure src="/anyterm/files-en.webp" alt="Edge API의 SSH와 SFTP 분할 화면" caption="호스트 하나에서 SSH 터미널, SFTP 파일 목록, 원격 데스크톱을 크기 조절 가능한 분할 창으로 나란히 열 수 있습니다." :width="2480" :height="1500" eager />

이 문서의 스크린샷은 시연용 가상 호스트와 예시 디렉터리를 사용합니다. 실제 작업에서 파일을 수정하거나 명령을 실행하기 전에는 반드시 창 상단에 표시된 유효 계정, 환경 배지, 주소를 확인하세요.

## 시작하기

네이티브 패키지를 설치하고 로컬 보관함을 설정한 뒤, 첫 SSH 로그인을 검증하는 단계부터 시작합니다.

<DocsCardGrid :cols="2">
  <DocsCard
    title="설치"
    description="서명된 macOS 유니버설 DMG, Windows x64 설치 파일, Linux 패키지를 설치하고 선택형 업데이트를 설정합니다."
    href="/ko/docs/anyterm/installation"
    icon="download"
  />
  <DocsCard
    title="첫 SSH 연결"
    description="호스트를 추가하고 비밀번호, SSH 키, 에이전트 또는 OTP 인증을 선택한 뒤 호스트 지문과 로그인을 확인합니다."
    href="/ko/docs/anyterm/first-ssh-connection"
    icon="terminal"
  />
  <DocsCard
    title="자격 증명 보관함"
    description="Standard와 Hardened 잠금 해제 모드를 비교하고, 마스터 비밀번호를 생성해 복구 키를 안전하게 보관합니다."
    href="/ko/docs/anyterm/credential-vault"
    icon="shield"
  />
  <DocsCard
    title="호스트 및 점프 서버"
    description="OpenSSH나 PuTTY 설정을 가져오고, 한 호스트에 여러 계정과 프로토콜을 연결하며 점프 호스트와 포트 포워딩을 구성합니다."
    href="/ko/docs/anyterm/hosts-and-routes"
    icon="server"
  />
</DocsCardGrid>

## 원격 작업

호스트와 접속 경로를 저장했다면 터미널, 파일 편집, 원격 데스크톱, 실시간 지표를 한 작업 공간에서 함께 활용할 수 있습니다.

<DocsCardGrid :cols="2">
  <DocsCard
    title="터미널 및 tmux"
    description="명령 종료 블록을 확인하고, 로컬 셸과 WSL을 열며, 글꼴을 조정하고 검증된 원격 tmux 세션에 다시 연결합니다."
    href="/ko/docs/anyterm/terminal-and-tmux"
    icon="code"
  />
  <DocsCard
    title="SFTP 및 파일 편집"
    description="SSH 옆에서 디렉터리를 탐색하고, 터미널의 파일 경로를 클릭해 원격으로 편집하며 대상 불일치를 방지합니다."
    href="/ko/docs/anyterm/sftp"
    icon="folder"
  />
  <DocsCard
    title="원격 데스크톱"
    description="TLS 인증서 고정, 보기 전용 모드, 클립보드 파일 전송을 지원하며 직접 연결 또는 SSH 경유로 RDP와 VNC에 접속합니다."
    href="/ko/docs/anyterm/remote-desktop"
    icon="monitor"
  />
  <DocsCard
    title="모니터링"
    description="서버마다 셸을 열지 않고도 관심 목록에 등록한 SSH 호스트의 CPU, 메모리, 디스크, 네트워크 추이를 비교합니다."
    href="/ko/docs/anyterm/monitoring"
    icon="zap"
  />
</DocsCardGrid>

## AI 및 접근 제어

AI 기능은 전적으로 선택 사항입니다. 활성화하더라도 자격 증명은 로컬 보관함에 유지되며, 모든 명령 실행과 파일 변경은 사용자의 통제 아래에 남습니다.

<DocsCardGrid :cols="2">
  <DocsCard
    title="AI 도우미"
    description="사용할 모델 제공업체를 직접 설정하고, 민감 정보가 가려진 터미널 발췌 내용을 검토하며, 문맥 압축과 위험 명령 차단을 관리합니다."
    href="/ko/docs/anyterm/assistant"
    icon="sparkles"
  />
  <DocsCard
    title="MCP 권한"
    description="로컬 stdio로 Claude Code, Codex, Cursor를 연결하고 호스트 권한을 제한하며 명령을 승인하거나 터미널 제어권을 가져옵니다."
    href="/ko/docs/anyterm/mcp"
    icon="lock"
  />
  <DocsCard
    title="문제 해결"
    description="연결 시간 초과, macOS 로컬 네트워크 차단, 호스트 키 변경, 보관함 잠금, SFTP 불일치, MCP 오류를 진단합니다."
    href="/ko/docs/anyterm/troubleshooting"
    icon="wrench"
  />
</DocsCardGrid>

[AnyTerm 다운로드](/ko/download#anyterm) · [GitHub](https://github.com/geek-fun/AnyTerm)

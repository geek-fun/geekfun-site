---
title: "AnyTerm 터미널 세션, 로컬 셸 및 tmux 복구"
description: "xterm.js 기반 SSH 및 로컬 WSL 터미널을 사용하고, 셸 통합으로 명령 종료 블록을 검사하며 글꼴 설정과 원격 tmux 세션 재연결을 수행합니다."
outline: [2, 3]
---

# 터미널 및 tmux

AnyTerm의 모든 터미널 창은 `xterm.js` 기반의 완전한 대화형 PTY 세션을 실행합니다. 전체 화면 프로그램(`vim`, `neovim`, `htop`, `btop`, `less`, `man`), 색상 출력, 탭 자동 완성, 검색, 창별 명령 초안, 사용자 지정 단축키를 모두 지원합니다.

하나의 전역 탭 표시줄과 크기 조절 가능한 분할 트리(`SSH + Files`, `SSH + RDP`, `Local + Remote`) 안에 SSH 세션, 로컬 터미널, SFTP Files, RDP 및 VNC 데스크톱을 자유롭게 조합하고, 실행 중인 연결을 끊지 않은 채 창 위치를 바꾸거나 최대화 및 분리할 수 있습니다.

## 로컬 셸과 Windows WSL

원격 SSH 탭 옆에서 **New session**으로 로컬 셸을 바로 열어 로컬 스크립트, Git 명령, 컨테이너 도구를 같은 분할 작업 공간에서 실행할 수 있습니다. Windows에서는 설치된 WSL 배포판을 자동으로 탐지해 앱을 전환하지 않고도 운영 SSH 창 옆에 WSL 셸을 나란히 띄울 수 있습니다.

## 셸 통합으로 명령 결과 검사하기

SSH 창에서 Find 옆의 **Session activity**를 열면 최근 실행한 명령 블록, 소요 시간, 종료 코드를 한눈에 확인할 수 있습니다.

<DocsSteps>

### 셸 통합 모드 선택

**Session activity → Settings → Shell on this host**를 엽니다. 기본값인 **Automatic**은 일반 로그인 셸을 유지하면서 기존 OSC 7, 133, 633 마커를 읽습니다. **Commands** 목록이 비어 있다면 **Bash 4.4+**, **Zsh**, **Fish**, **PowerShell 7+** (`pwsh`) 중 하나를 선택한 뒤 일반 SSH 탭을 새로 여세요.

### 명령 블록과 출력 검토

명령을 실행한 뒤 **Commands**를 엽니다. 활성 창을 선택하면 최대 100개의 최근 명령 블록과 실행 시간, 종료 상태, 제한된 분량의 표시 출력을 확인할 수 있습니다. 인식된 Unix 경로(예: `/tmp/build.log`, `./src/main.rs:21`)를 클릭하면 원격 SFTP 편집기에서 바로 열립니다.

<DocsFigure src="/anyterm/activity-en.webp" :crop="[664, 228, 1152, 1044]" alt="Session activity에 기록된 실패한 상태 점검" caption="명령 블록에 종료 상태와 실행 시간이 기록됩니다. 실패한 블록에서 Review with AI를 누르면 민감 정보가 가려진 발췌본을 준비합니다." :width="2480" :height="1500" eager />

### 호스트별 기록 자동 제안 활용

셸 통합 프롬프트에서 명령 기록을 켜 두면 표시 가능한 문자를 두 글자 이상 입력할 때 해당 호스트의 최근 및 자주 쓴 명령 제안이 나타납니다. <kbd>Alt</kbd>+<kbd>Right</kbd>(macOS에서는 <kbd>Option</kbd>+<kbd>Right</kbd>)를 누르거나 힌트를 클릭해 수락하고, <kbd>Escape</kbd>로 닫을 수 있습니다.

</DocsSteps>

::: info 임시 셸 훅의 동작 방식
명시적 셸(**Bash 4.4+**, **Zsh**, **Fish**, **PowerShell 7+**)을 선택하면 시작 파일을 수정하지 않고 임시 훅이 포함된 대화형 비로그인 셸을 시작합니다. 비로그인 셸이므로 `.bash_profile`, `.zprofile` 또는 Fish의 `status is-login` 블록에만 정의된 `PATH` 항목은 로드되지 않을 수 있습니다. 기본 로그인 환경을 그대로 쓰려면 **Automatic**을, 해당 호스트에서 마커, 제안, 클릭 가능한 경로 링크를 모두 끄려면 **Off**를 선택하세요.
:::

## 터미널 렌더링 및 AI CLI 입력 설정

**Settings → Terminal settings**에서 가독성과 대화형 CLI 호환성을 세밀하게 조정할 수 있습니다.

- **글꼴과 Nerd Font 기호**: 컴퓨터에 설치된 고정폭 글꼴(패치된 Nerd Font 또는 Powerline 글꼴 포함)을 선택하고 간격을 실시간으로 미리 봅니다. 변경 사항은 재연결 없이 열려 있는 창에 즉시 반영됩니다.
- **대비와 색상 팔레트**: 테마 원래 색상을 유지하려면 최소 대비를 `1`로 두고, 흐릿한 ANSI 색상을 또렷하게 보려면 값을 높입니다. 가져온 팔레트는 라이트 및 다크 테마별로 선택할 수 있습니다.
- **유니코드 너비 모드**: 새 터미널은 CJK 문자와 이모지에 Unicode 15 자소 클러스터를 사용합니다. 구형 원격 프로그램이 기존 너비 계산을 가정한다면 클러스터링 없는 Unicode 15 또는 Unicode 6으로 전환한 뒤 새 창을 여세요.
- **입력 구문 강조**: **Session activity → Settings**에서 **Highlight commands as I type**을 켜면 인식된 프롬프트에서 일반 입력 명령에 색상이 적용됩니다.
- **AI CLI용 여러 줄 프롬프트**: 괄호 붙여넣기(bracketed paste)가 켜진 Claude Code, Codex CLI, Gemini CLI에서 <kbd>Shift</kbd>+<kbd>Enter</kbd>를 누르면 전송 없이 줄바꿈을 입력할 수 있습니다. 긴 명령은 **Command Mode**에서 작성하고 검토한 뒤 **Insert**로 삽입하세요.

## tmux로 장기 작업 유지하기

일반 셸은 SSH 전송이 끊기면 함께 종료됩니다. 긴 빌드, 마이그레이션, 원격 코딩 에이전트 작업은 서버의 `tmux` 안에서 실행하세요.

1. 원격 호스트에 `tmux`가 설치되어 있는지 확인합니다.
2. **Session activity → tmux**를 열고 **New tmux session**을 클릭하거나, **Refresh** 후 기존 세션에서 **Attach**를 눌러 다른 클라이언트를 끊지 않고 연결합니다.
3. 기본 tmux 키 바인딩에서는 <kbd>Ctrl</kbd>+<kbd>B</kbd>를 누른 뒤 <kbd>D</kbd>를 눌러 프로세스를 계속 실행한 채 세션을 분리합니다.

<DocsFigure src="/anyterm/tmux-en.webp" :crop="[660, 410, 1160, 680]" alt="분리된 build tmux 세션" caption="다시 연결한 뒤 원격 tmux 목록을 새로 고치고 Attach를 클릭하면 정확히 이전 세션으로 복귀합니다." :width="2480" :height="1500" />

AnyTerm은 다시 연결하기 전에 원격 tmux 서버의 PID, 세션 ID, 생성 시각을 검증하므로 이름이 재사용된 다른 세션에 실수로 붙는 일이 없습니다. 저장된 엔드포인트, 경로, 자격 증명을 변경하지 않은 상태에서 연결이 예기치 않게 끊어지면, 유지 중인 tmux 탭에 대해 자동 재연결을 한 번 시도합니다.

## 앱 재시작 시 작업 공간 배치 복원

AnyTerm을 다시 열었을 때 **Hosts**에서 **Restore and connect**를 선택하면 이전의 탭 표시줄, 혼합 분할 트리, 분할 비율, 포커스가 복원됩니다.

- **검증된 tmux 세션**은 자동으로 다시 연결됩니다.
- **일반 셸**은 새로 시작되며, 검증된 작업 디렉터리가 기록되어 있으면 스냅샷의 명령을 자동 실행하는 대신 명시적인 **Return to directory** 버튼을 제공합니다.
- **안전 경계**: 로컬 배치 스냅샷에는 비밀 정보, 스크롤백, 클립보드 내용, 데스크톱 화면 프레임, 활성 MCP 공유가 포함되지 않습니다. 로컬 콘솔 제어권 전환으로 종료된 원격 데스크톱도 자동 재연결하지 않습니다. 스냅샷을 버리려면 **Discard**를 누르고, 시작 시 복원 기능을 끄려면 **Session activity → Settings**에서 해제하세요.

## 다음 단계

<DocsCardGrid :cols="2">
  <DocsCard
    title="SFTP 및 파일 편집"
    description="분할된 SFTP 창이 터미널 디렉터리를 따라가도록 두고 원격 파일을 안전하게 편집합니다."
    href="/ko/docs/anyterm/sftp"
    icon="folder"
  />
  <DocsCard
    title="AI 도우미"
    description="민감 정보가 가려진 실패 명령 블록을 설정된 모델에 보내고 제안된 해결책을 검토합니다."
    href="/ko/docs/anyterm/assistant"
    icon="sparkles"
  />
</DocsCardGrid>

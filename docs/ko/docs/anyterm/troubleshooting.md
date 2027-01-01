---
title: "AnyTerm 문제 해결 | SSH, 보관함, 원격 데스크톱 및 MCP"
description: "SSH 시간 초과, macOS 로컬 네트워크 차단, HOST_KEY_CHANGED 오류, 보관함 잠금 상태, SFTP 대상 불일치, tmux 복구, MCP 브리지 문제를 진단합니다."
outline: [2, 3]
---

# 문제 해결

원격 작업이 실패할 때는 마지막으로 정상 동작했던 지점부터 차례대로 점검하세요. 네트워크 도달성, 호스트 키 검증, 계정 인증, 보관함 잠금 해제, 셸 통합, MCP 권한은 각기 다른 증상으로 실패합니다.

<DocsFigure src="/anyterm/hosts-en.webp" alt="SSH, RDP, VNC 연결이 저장된 호스트 카드 목록" caption="하위 계층을 추적하기 전에 먼저 활성 호스트 주소, 계정, 환경 배지, 접속 경로가 맞는지 확인합니다." :width="2480" :height="1500" eager />

## 연결 및 인증 오류

| 증상 | 주요 원인 | 확인 및 해결 방법 |
| --- | --- | --- |
| **Connection timed out / No route to host** | 잘못된 주소 또는 포트, VPN/점프 호스트 누락, macOS 로컬 네트워크 개인정보 보호 차단 | 호스트 이름, 포트(SSH `22`, RDP `3389`, VNC `5900`), VPN 또는 점프 호스트를 확인하세요. macOS 15 이상에서는 **시스템 설정 → 개인정보 보호 및 보안 → 로컬 네트워크**에서 AnyTerm이 허용되어 있는지 점검합니다. |
| **`HOST_KEY_CHANGED` 연결 거부** | 서버 재구축, 호스트 키 교체, 또는 트래픽 가로채기 시도 | 먼저 연결을 취소하세요. 신뢰할 수 있는 별도 채널로 서버 관리자에게 새 지문을 확인합니다. 정상 교체임이 확실한 경우에만 AnyTerm 데이터 디렉터리의 `known_hosts`에서 해당 호스트의 기존 항목을 삭제하고 다시 연결하세요. |
| **인증 실패(Authentication failed)** | 잘못된 사용자 이름, 일치하지 않는 키체인, 잘못된 키 암호구, OTP/챌린지 응답 누락 | 연결에 지정된 사용자 이름을 확인하세요. 암호화된 개인 키의 암호구와 원격 로그인 비밀번호를 혼동하지 않도록 주의합니다. 점프 호스트를 경유한다면 배스천과 최종 대상 서버를 각각 따로 테스트하세요. |
| **보관함 잠김 / 키체인 잠금 해제 실패** | OS 키체인이 자동 접근을 거부했거나 Hardened 유휴 잠금이 작동함 | **Settings → Credential vault**에서 시스템 잠금 해제를 다시 시도하거나 마스터 비밀번호를 입력하세요. 같은 기기에서 마스터 비밀번호를 잊었고 `vault.snap`과 `vault.meta.json`이 그대로 있다면 일치하는 `.txt` 파일로 **Use Recovery Key**를 사용합니다. |

::: info 데이터 디렉터리 및 `known_hosts` 위치
AnyTerm은 `known_hosts`, `anyterm.db`, `vault.snap`, `vault.meta.json` 파일을 아래 경로에 저장합니다.
- **macOS**: `~/Library/Application Support/club.geekfun.anyterm/`
- **Windows**: `%APPDATA%\club.geekfun.anyterm\`
- **Linux**: `~/.local/share/club.geekfun.anyterm/`
:::

## 터미널, SFTP 및 원격 데스크톱 문제

| 증상 | 주요 원인 | 확인 및 해결 방법 |
| --- | --- | --- |
| **Session activity의 Commands 목록이 비어 있음** | 원격 셸이 OSC 7/133/633 마커를 출력하지 않거나 전체 화면 앱/멀티플렉서가 마커를 가림 | **Session activity → Settings**에서 **Automatic** 대신 **Bash 4.4+**, **Zsh**, **Fish**, **PowerShell 7+** 중 하나를 선택한 뒤 일반 SSH 탭을 새로 여세요. 임시 비로그인 훅 때문에 `.bash_profile` / `.zprofile` 설정이 빠진다면 다시 **Automatic**으로 되돌립니다. |
| **Files가 다른 디렉터리를 표시하거나 저장 시 경고함** | 터미널에서 중첩 `ssh`, `sudo -i`, `docker exec`로 진입했지만 SFTP는 바깥쪽 SSH 호스트에 머물러 있음 | 쓰기 전에 Files 헤더를 확인하세요. 중첩 셸로 SFTP를 우회하지 말고 두 번째 머신은 SSH 점프 경로가 지정된 별도 호스트로 등록해 사용합니다. |
| **연결 끊김 후 터미널 탭이 사라짐** | 전송 중단으로 일반 셸이 종료되었거나 서버가 재부팅됨 | **Session activity → tmux**에서 **Refresh**를 눌러 살아 있는 tmux 세션에 다시 연결하세요. **Restore and connect**는 창 배치만 복원하고 명령을 재실행하지 않은 채 일반 셸을 새로 시작합니다. |
| **RDP/VNC가 인증서 핀으로 차단되거나 일시 중지됨** | 계획된 서버 인증서 교체, 공유 SSH 경로 종료, 또는 물리 콘솔에서 다른 사용자가 로그인함 | 계획된 교체라면 새 SHA-256 지문을 별도로 검증한 뒤 **Certificates**에서 기존 핀을 삭제하고 재연결합니다. 로컬 콘솔 제어권 전환이 발생했다면 현장 사용자와 협의한 뒤 다시 연결하세요. |
| **선 그리기 문자, CJK 문자 또는 이모지 너비가 깨짐** | 패치된 글꼴이 없거나 구형 원격 프로그램이 기존 유니코드 너비를 가정함 | **Settings → Terminal settings**에서 패치된 Nerd Font 또는 Powerline 고정폭 글꼴을 선택하거나, Unicode 15 자소 클러스터 대신 클러스터링 없는 Unicode 15 또는 Unicode 6으로 바꾼 뒤 새 창을 여세요. |

## AI 도우미 및 MCP 브리지 문제

| 증상 | 주요 원인 | 확인 및 해결 방법 |
| --- | --- | --- |
| **MCP 클라이언트가 AnyTerm에 연결할 수 없음** | AnyTerm 데스크톱 앱이 닫혀 있거나 브리지가 꺼져 있음, 또는 `mcp-serve` 경로가 잘못됨 | AnyTerm을 실행 상태로 두고 **Agents → Client access**가 켜져 있는지 확인한 뒤, `command`가 실제 설치된 실행 파일을 가리키고 인수가 `["mcp-serve"]` 하나뿐인지 점검합니다. |
| **에이전트 요청이 거부되거나 무시됨** | 호스트 권한 없음, 탭 미공유, **Command safety** 차단, 또는 **Revoke all access** 활성화 상태 | **Agents → Activity**에서 이벤트 타임라인을 확인하세요. 호스트 기능 허용, 대상 탭 공유, 보관함 잠금 해제 여부와 전역 에이전트 접근이 일시 중지되어 있지 않은지 점검합니다. |
| **작업 상태가 `Outcome unknown`으로 표시됨** | 원격 명령 상태를 확정하지 못한 상태에서 SSH 채널이 끊기거나 취소가 실행됨 | 상태를 바꾸는 명령을 다시 실행하기 전에 원격 프로세스, 로그, 파일 상태를 수동으로 먼저 확인하세요. |

## 안전하게 버그 제보하기

문제가 계속된다면 [GitHub Issues](https://github.com/geek-fun/AnyTerm/issues)에 이슈를 등록하고 다음 정보를 함께 남겨 주세요.
- AnyTerm 버전(**Settings → About** 확인)과 운영체제
- 접속 경로 유형(직접 SSH, 점프 호스트, 로컬 셸/WSL, 직접 또는 터널링 RDP/VNC, MCP)
- 동작이 달라진 정확한 단계와 민감 정보를 제거한 오류 메시지

이슈를 올리기 전에 비밀번호, 개인 키, 복구 키, API 토큰, 실제 내부 호스트 이름/IP, 필터링되지 않은 터미널 로그는 반드시 삭제하세요.

## 다음 단계

<DocsCardGrid :cols="2">
  <DocsCard
    title="첫 SSH 연결"
    description="호스트 생성, 인증 방식 선택, 호스트 키 지문 검증 과정을 처음부터 다시 확인합니다."
    href="/ko/docs/anyterm/first-ssh-connection"
    icon="terminal"
  />
  <DocsCard
    title="자격 증명 보관함"
    description="Standard와 Hardened 잠금 해제 규칙, 복구 키 검증, 로컬 저장 파일을 검토합니다."
    href="/ko/docs/anyterm/credential-vault"
    icon="shield"
  />
</DocsCardGrid>

---
title: "AnyTerm | 터미널 및 tmux"
description: "셸이 제공한 정보로 실패한 명령을 찾습니다. 연결이 끊길 수 있다면 대화형 장기 작업은 원격 tmux 세션 안에서 실행하세요."
outline: [2, 3]
---

# 터미널 및 tmux

셸이 제공한 정보로 실패한 명령을 찾습니다. 연결이 끊길 수 있다면 대화형 장기 작업은 원격 tmux 세션 안에서 실행하세요.

## 명령 확인

1. SSH 창에서 **Session activity → Settings**를 엽니다. Automatic은 기존 셸 마커를 읽습니다. 명령이 보이지 않으면 Bash 4.4 이상, Zsh 또는 Fish를 선택하고 일반 SSH 탭을 새로 여세요.
2. 점검 명령을 실행하고 **Commands**를 엽니다. 활성 창을 선택하면 최근 명령 블록과 셸이 보고한 실행 시간, 종료 상태를 확인할 수 있습니다.
3. 기록을 켠 상태에서 연동된 프롬프트에 두 글자를 입력합니다. Alt + 오른쪽 화살표(Mac에서는 Option + 오른쪽 화살표)로 제안을 수락하거나 Esc로 닫습니다.

<DocsFigure src="/anyterm/activity-en.webp" :crop="[664, 228, 1152, 1044]" alt="세션 활동에 기록된 상태 점검 실패" caption="종료 코드 1은 예시 점검이 실패했다는 뜻입니다. 공유하기 전에 출력을 검토하세요." :width="2480" :height="1500" eager />

## tmux로 작업 이어가기

원격 컴퓨터에 tmux를 먼저 설치합니다. **Session activity → tmux**에서 세션을 만들어 빌드나 코딩 에이전트를 실행합니다. 기본 키 설정에서는 Ctrl+B를 누른 뒤 D를 눌러 분리합니다. 다시 연결하면 목록을 새로 고치고 **Attach**를 선택하세요.

<DocsFigure src="/anyterm/tmux-en.webp" :crop="[660, 410, 1160, 680]" alt="분리된 tmux 세션 build" caption="build 옆의 Attach를 선택하면 기존 세션으로 돌아갑니다." :width="2480" :height="1500" />

**Restore and connect**는 화면 배치를 복원합니다. 일반 셸은 새로 시작하며 서버가 재부팅되면 tmux도 종료될 수 있습니다. 임시 셸 설정으로 프롬프트가 달라지면 Automatic으로 되돌리고 터미널을 다시 여세요.

## 관련 가이드

<div class="docs-section-links">

- [SFTP 및 파일 편집](/ko/docs/anyterm/sftp)
- [AI 도우미](/ko/docs/anyterm/assistant)

</div>

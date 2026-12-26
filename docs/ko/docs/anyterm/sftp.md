---
title: "AnyTerm | SFTP 및 파일 편집"
description: "기존 SSH 연결로 파일을 탐색합니다. 업로드하거나 저장하기 전에 실제 SFTP 계정과 경로를 확인하세요."
outline: [2, 3]
---

# SFTP 및 파일 편집

기존 SSH 연결로 파일을 탐색합니다. 업로드하거나 저장하기 전에 실제 SFTP 계정과 경로를 확인하세요.

## 원격 파일 편집

1. 연결된 SSH 터미널에서 분할 메뉴를 열고 **Open Files alongside**를 선택합니다. 서버에서 SFTP 하위 시스템을 제공해야 합니다.
2. 읽기 권한이 있는 디렉터리로 이동합니다. 파일 목록 위에 표시된 대상과 터미널을 대조하고 원격 편집기에서 작은 텍스트 파일을 엽니다.

<DocsFigure src="/anyterm/files-en.webp" alt="Edge API의 SFTP 파일 목록" caption="경로 위에 있는 계정을 확인하세요. 예시에서는 demo 계정으로 /srv/edge를 열었습니다." :crop="[1208, 154, 1272, 1280]" :width="2480" :height="1500" eager />

3. 테스트 파일을 수정해 저장한 뒤 다시 열어 확인합니다. 파일 전송 중에는 **Transfers**에서 진행률과 충돌 처리 요청을 확인하세요.

<DocsFigure src="/anyterm/editor-en.webp" :crop="[420, 130, 1640, 1240]" alt="원격 편집기에서 연 README.md" caption="저장하기 전에 편집기 상단에서 전체 경로와 계정을 확인하세요." :width="2480" :height="1500" />

## 터미널에서 다른 컴퓨터로 이동한 경우

디렉터리 추적에는 셸 마커가 필요합니다. 중첩 SSH 로그인이나 컨테이너 전환 후에도 Files는 원래 서버에 연결되어 있을 수 있습니다. 프롬프트만 바뀌어서는 전송 대상이 바뀌지 않습니다. 새 대상에는 별도로 연결하세요.

다른 프로세스가 파일을 바꿨다면 다시 불러와 두 버전을 비교한 다음 저장합니다. 전송 결과가 불확실하면 다시 보내기 전에 목적지를 확인하세요.

## 관련 가이드

<div class="docs-section-links">

- [터미널 및 tmux](/ko/docs/anyterm/terminal-and-tmux)
- [호스트 및 점프 서버](/ko/docs/anyterm/hosts-and-routes)

</div>

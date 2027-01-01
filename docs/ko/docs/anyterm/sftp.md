---
title: "AnyTerm SFTP 파일 탐색기 및 원격 편집기"
description: "SSH 터미널 옆에서 원격 디렉터리를 탐색하고, 충돌 검사를 거쳐 원격 파일을 편집하며 직접 파일 전송과 대상 불일치 방지를 활용합니다."
outline: [2, 3]
---

# SFTP 및 파일 편집

AnyTerm은 이미 인증된 SSH 연결 위에 SFTP 작업 공간을 바로 엽니다. 별도의 FTP 클라이언트를 설정하지 않고도 실행 중인 셸 옆에서 로그를 확인하고 서비스 설정 파일을 수정하며 파일을 전송할 수 있습니다.

## 원격 파일 탐색 및 편집

<DocsSteps>

### SSH 터미널 옆에 Files 창 열기

연결된 SSH 탭에서 분할 메뉴를 열고 **Open Files alongside**를 선택합니다. 호스트 카드나 원격 데스크톱의 **Desktop controls**에서도 Files를 열 수 있습니다. 원격 서버에 SFTP 서브시스템이 활성화되어 있어야 합니다.

### 대상 헤더 확인 후 디렉터리 탐색

파일을 읽거나 수정하기 전에 디렉터리 목록 상단에 표시된 유효 계정, 엔드포인트, 경로를 확인하세요. 셸 통합이 활성화되어 있으면 Files 창이 연결된 SSH 창의 디렉터리 이동을 자동으로 따라가며, 터미널 출력에 나타난 Unix 경로(예: `/tmp/build.log`, `./src/main.rs:21`)를 클릭해 원격 편집기에서 바로 열 수 있습니다.

<DocsFigure src="/anyterm/files-en.webp" alt="Edge API의 SFTP 파일 목록" caption="Files 상단 헤더에는 터미널 창 옆에서 현재 연결된 실제 SFTP 계정과 디렉터리가 항상 표시됩니다." :crop="[1208, 154, 1272, 1280]" :width="2480" :height="1500" eager />

### 편집, 저장 및 전송 상태 추적

텍스트 파일을 클릭해 내장 원격 편집기에서 수정하고 저장합니다. 저장 후에는 셸에서 파일을 다시 열거나 확인해 반영 결과를 검증하세요. 업로드나 다운로드 진행률 확인, 진행 중인 작업 취소, 파일 이름 충돌 처리는 **Transfers**에서 관리할 수 있습니다.

<DocsFigure src="/anyterm/editor-en.webp" :crop="[420, 130, 1640, 1240]" alt="Edge API에서 README.md 파일 편집 화면" caption="변경 사항을 저장하기 전에 편집기 상단의 전체 원격 경로와 계정을 확인합니다." :width="2480" :height="1500" />

</DocsSteps>

셸에서 디렉터리를 오가면서 Files 창은 특정 로그나 설정 폴더에 고정해 두고 싶다면 **Session activity → Settings**에서 자동 디렉터리 추적을 끌 수 있습니다.

## 셸 컨텍스트 전환 시 대상 보호

SFTP는 항상 바깥쪽 SSH 연결을 통해 동작하므로, 터미널 안에서 다른 머신이나 컨테이너로 이동하면 셸과 SFTP 창이 가리키는 대상이 서로 달라질 수 있습니다.

- 터미널에서 중첩 `ssh`, `sudo -i`, `docker exec`로 다른 머신이나 컨테이너에 들어가면 프롬프트는 새 대상을 표시하지만, SFTP 채널은 여전히 바깥쪽 SSH 호스트와 로그인 계정에 묶여 있습니다.
- 셸 통합이 검증되지 않거나 충돌하는 대상을 감지하면 AnyTerm은 자동 디렉터리 추적을 멈추고 쓰기 전에 경고를 띄워 잘못된 호스트에 파일을 올리거나 덮어쓰는 일을 막습니다.
- 두 번째 서버 안의 파일을 편집해야 한다면 중첩 셸로 SFTP를 우회하지 말고 SSH 점프 경로가 설정된 별도 호스트로 등록해 여세요.

::: warning 원격 파일 동시 편집 주의
파일을 열어 둔 사이에 다른 작업자나 프로세스가 서버의 파일을 수정했다면, 저장하기 전에 다시 불러와 두 버전을 비교해 상대방의 변경 사항을 덮어쓰지 않도록 주의하세요. 전송이 중단되어 완료 여부가 불분명할 때도 다시 시도하기 전에 원격 파일 크기와 내용을 먼저 확인해야 합니다.
:::

## 다음 단계

<DocsCardGrid :cols="2">
  <DocsCard
    title="터미널 및 tmux"
    description="Files가 디렉터리를 따라가고 터미널의 클릭 가능한 경로를 바로 열 수 있도록 셸 마커를 활성화합니다."
    href="/ko/docs/anyterm/terminal-and-tmux"
    icon="terminal"
  />
  <DocsCard
    title="호스트 및 점프 서버"
    description="사설망 호스트에 SFTP로 접근할 수 있도록 명시적인 SSH 점프 경로를 구성합니다."
    href="/ko/docs/anyterm/hosts-and-routes"
    icon="server"
  />
</DocsCardGrid>

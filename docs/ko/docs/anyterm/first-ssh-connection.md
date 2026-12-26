---
title: "AnyTerm | 첫 SSH 연결"
description: "관리 권한이 있는 컴퓨터에 연결해 봅니다. 서버 관리자에게 호스트 주소와 SSH 포트, 사용자 이름, 호스트 키 지문을 미리 받으세요."
outline: [2, 3]
---

# 첫 SSH 연결

관리 권한이 있는 컴퓨터에 연결해 봅니다. 서버 관리자에게 호스트 주소와 SSH 포트, 사용자 이름, 호스트 키 지문을 미리 받으세요.

## 셸 열기

1. **Hosts**에서 **+**를 누릅니다. Edge API처럼 구별하기 쉬운 이름과 실제 주소를 입력합니다. 예시에 나온 주소는 설명용입니다.
2. **SSH**를 추가하고 지정된 포트(기본값 22)와 사용자를 입력합니다. 서버가 허용하는 암호, 저장된 키, 로컬 개인 키 파일 또는 SSH 에이전트를 선택하고 호스트를 저장합니다.
3. 호스트 카드에서 **SSH**를 누릅니다. 승인하기 전에 지문 전체를 신뢰할 수 있는 경로로 받은 값과 대조하세요. 다르면 취소합니다.

<DocsFigure src="/anyterm/setup-en.webp" :crop="[606, 140, 1268, 1220]" alt="Edge API의 SSH 설정" caption="실제 호스트 주소와 사용자 이름을 입력하세요. SSH 기본 포트는 22입니다." :width="2480" :height="1500" eager />

## 접속한 서버 확인

유닉스 계열 서버에서는 아래의 읽기 전용 명령을 실행해 사용자 이름과 호스트 이름, 작업 디렉터리를 확인합니다.

```sh
whoami
hostname
pwd
```

<DocsFigure src="/anyterm/identity-en.webp" :crop="[360, 0, 1070, 630]" alt="접속한 계정과 작업 디렉터리 확인" caption="예시에서는 demo 계정으로 edge에 로그인했고 현재 경로는 /srv/edge입니다." :width="2480" :height="1500" />

예상한 사용자가 아니라면 연결을 끊고 호스트 카드에서 올바른 계정을 선택하세요. 로그인 성공 여부만으로는 어느 계정인지 알 수 없습니다.

## 관련 가이드

<div class="docs-section-links">

- [호스트 및 점프 서버](/ko/docs/anyterm/hosts-and-routes)
- [SFTP 및 파일 편집](/ko/docs/anyterm/sftp)

</div>

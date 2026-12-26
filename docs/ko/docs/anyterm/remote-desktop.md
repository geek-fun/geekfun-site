---
title: "AnyTerm | 원격 데스크톱"
description: "이미 구성된 RDP 또는 VNC 서비스에 연결합니다. Windows 세션은 RDP를, 호환되는 공유 화면을 보려면 VNC를 선택하세요."
outline: [2, 3]
---

# 원격 데스크톱

이미 구성된 RDP 또는 VNC 서비스에 연결합니다. Windows 세션은 RDP를, 호환되는 공유 화면을 보려면 VNC를 선택하세요.

## 원격 데스크톱 시작

1. 일회성 연결은 **Sessions**에서 **+ → Remote desktop**을 선택합니다. 설정을 보관하려면 호스트 카드에 해당 프로토콜을 추가하세요.
2. RDP는 보통 포트 3389를 쓰며 TLS와 네트워크 수준 인증이 필요합니다. VNC는 보통 5900을 사용합니다. 관리자에게 실제 포트와 보안 모드를 확인하세요.
3. 직접 연결하거나 저장된 SSH 경로를 통해 SSH 호스트의 루프백 주소에 있는 서비스로 접속합니다. 신뢰하는 경로로 인증서 지문을 확인하세요. 기존 VNC 방식은 SSH 또는 격리된 네트워크에서만 사용합니다.

<DocsFigure src="/anyterm/desktop-en.webp" :crop="[550, 96, 896, 1037]" alt="RDP 빠른 연결 설정" caption="빠른 연결 양식에서 경로, RDP 계정, 해상도와 보기 전용 옵션을 확인할 수 있습니다." :width="1984" :height="1200" eager />

## 입력 제어

관찰할 때는 **View only**로 시작합니다. 제어가 허용되면 화면을 눌러 키보드 입력을 전달하고 Ctrl + Alt + G로 해제합니다.

현장 사용자가 제어를 넘겨받으면 재연결 전에 상의하세요. 공유 SSH 경로를 끊으면 해당 경로에 의존하는 데스크톱도 중단됩니다.

## 관련 가이드

<div class="docs-section-links">

- [호스트 및 점프 서버](/ko/docs/anyterm/hosts-and-routes)
- [문제 해결](/ko/docs/anyterm/troubleshooting)

</div>

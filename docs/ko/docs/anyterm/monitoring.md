---
title: "AnyTerm | 모니터링"
description: "SSH 호스트의 부하를 비교하고 한 대를 골라 자세히 살펴봅니다. 서버마다 대화형 터미널을 열 필요가 없습니다."
outline: [2, 3]
---

# 모니터링

SSH 호스트의 부하를 비교하고 한 대를 골라 자세히 살펴봅니다. 서버마다 대화형 터미널을 열 필요가 없습니다.

## 여러 컴퓨터 관찰

1. 호스트 카드의 작업 메뉴에서 **Watch host**를 선택합니다. 비교할 SSH 호스트마다 반복합니다.
2. **Monitoring**에서 갱신 간격을 정하고 **Start monitoring**을 선택합니다. 연결 요청에 응답하고 여러 번 측정할 때까지 기다립니다.
3. 부하가 높은 호스트의 행을 선택합니다. 같은 시간대의 CPU, 메모리, 디스크, 네트워크 사용량을 비교합니다.

<DocsFigure src="/anyterm/monitor-en.webp" alt="CPU 추세와 호스트 네 대의 측정값" caption="비교 표 위에 선택한 서버의 측정 기록이 표시됩니다." :width="2480" :height="1500" eager />

## 측정값이 비어 있을 때

낮은 수치를 복구 신호로 보기 전에 마지막 측정 시간을 확인하세요. 수집이 중지되거나 실패한 구간은 상태를 판단하기 어렵습니다. 확인 후에는 수집을 일시 정지합니다.

특정 호스트에서만 데이터가 오지 않으면 SSH 경로와 자격 증명, 계정의 원격 명령 실행 권한을 확인하세요. 셸에 접속해도 필요한 명령이 없을 수 있습니다.

## 관련 가이드

<div class="docs-section-links">

- [첫 SSH 연결](/ko/docs/anyterm/first-ssh-connection)
- [문제 해결](/ko/docs/anyterm/troubleshooting)

</div>

---
title: "AnyTerm RDP 및 VNC 원격 데스크톱"
description: "RDP와 VNC 데스크톱에 직접 또는 SSH 경유로 연결하고, 로컬 TLS 인증서 고정, 보기 전용 모드, 창 분리, RDP 클립보드 파일 전송을 설정합니다."
outline: [2, 3]
---

# 원격 데스크톱

AnyTerm은 네이티브 Rust RDP(IronRDP) 및 VNC 클라이언트를 데스크톱 앱 내부에서 직접 실행합니다. 외부 게이트웨이나 GEEKFUN 계정 없이도 SSH 셸과 같은 탭 표시줄과 분할 창에서 RDP로 Windows 서버를 관리하거나 VNC로 공유된 macOS/Linux 화면을 제어할 수 있습니다.

## 지원 프로토콜 및 보안

| 프로토콜 | 기본 포트 | 지원 인증 및 전송 방식 | 보안 권장 사항 |
| --- | --- | --- | --- |
| **RDP** | `3389` | 사용자 이름 또는 `DOMAIN\user`와 비밀번호를 사용하는 TLS + 네트워크 수준 인증(CredSSP) | 구형 RDP 보안, TLS 전용 로그인, 자동 브로커 리디렉션은 비활성화되어 있습니다. |
| **VNC** | `5900` | RFB 3.3 / 3.7 / 3.8, VeNCrypt 0.2(`X509None`, `X509Vnc`), RSA-AES(`RA2`, `RA2r`, 256-bit), SSH 경유 `RSA-AES · Sign-in only` | 클래식 VNC는 암호화나 검증 가능한 인증서가 없으므로 반드시 SSH 경로를 통하거나 격리된 네트워크에서만 사용하세요. |

## 데스크톱 세션 시작

<DocsSteps>

### 호스트에 추가하거나 빠른 연결 열기

경로와 자격 증명 연결을 저장해 두려면 **Hosts**의 머신에 **RDP · Remote desktop** 또는 **VNC · Screen sharing**을 직접 추가하세요. 일회성 접속에는 **New session → Remote desktop**을 선택하면 됩니다.

### 직접 연결 또는 SSH 터널 선택

현재 네트워크에서 데스크톱 포트에 바로 도달할 수 있다면 직접 연결을 사용합니다. 포트 `3389`나 `5900`을 외부에 열지 않고 원격 머신의 루프백 데스크톱(`127.0.0.1`)에 접속하려면 **Route**를 저장된 SSH 연결에 바인딩하세요. AnyTerm은 로컬 수신 포트를 열지 않고 해당 SSH 연결 위에 채널을 생성하며, SSH 경로를 사용할 수 없을 때 몰래 직접 연결로 전환하지 않습니다.

<DocsFigure src="/anyterm/desktop-en.webp" :crop="[550, 96, 896, 1037]" alt="RDP 빠른 연결 설정 화면" caption="연결하기 전에 직접 또는 SSH 터널 경로, 자격 증명, 초기 해상도, 보기 전용(View only) 옵션을 설정합니다." :width="1984" :height="1200" eager />

### 인증서 또는 공개 키 고정 검증

TLS 또는 VNC RSA-AES로 자격 증명을 보내기 전에 AnyTerm은 리프 인증서 또는 RFB 공개 키의 정확한 SHA-256 지문을 로컬에서 검사합니다. 신뢰할 수 있는 별도 채널로 관리자와 전체 지문을 대조한 뒤 **Trust and connect**를 클릭하세요. 고정된 핀은 프로토콜, 경로, 엔드포인트, 포트 단위로 범위가 지정됩니다. 계획된 인증서 교체 시에는 **Certificates**에서 기존 핀을 삭제한 뒤 재연결할 때 새 지문을 검증하세요.

</DocsSteps>

## 작업 공간, 창 관리 및 보기 전용 제어

연결 후에는 도구 모음과 **Desktop controls** (`⋯`) 메뉴로 여러 모니터와 분할 창을 유연하게 다룰 수 있습니다.

- **키보드 입력 캡처**: 화면을 클릭해 키 입력을 전달하고, <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>G</kbd>로 포커스를 해제합니다. <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>Delete</kbd> 전송은 **Desktop controls**에서 실행할 수 있습니다.
- **배율 및 디스플레이 선택**: **Fit**과 **1:1** 사이를 전환하고 손 도구로 화면을 이동합니다. **All displays**에서 단일 모니터를 고르거나 서버가 모니터 구성을 알리지 않을 때 **Select area…**로 영역을 지정할 수 있으며, <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>Enter</kbd>로 전체 화면을 전환합니다.
- **엄격한 보기 전용 모드**: 동료의 화면을 관찰할 때는 연결 전 **View only**를 켜거나 연결 도중 즉시 전환하세요. 보기 전용 모드는 누르고 있던 키를 해제하고, 해당 세션에 연결된 모든 창에서 포인터 입력, 클립보드 공유, 마이크 캡처, 파일 전송을 차단합니다.
- **창 분리 및 미니 창**: **Desktop controls → Move to window**로 독립 창, 원격 디스플레이별 개별 창, 항상 위에 표시되는 **Mini window**를 띄울 수 있습니다. 외장 모니터 연결을 해제해 창이 화면 밖으로 벗어났다면 **Recover off-screen windows**를 사용하고, macOS에서는 <kbd>⌘</kbd>+<kbd>⇧</kbd>+<kbd>W</kbd>로 연결을 끊지 않고 포커스된 분리 창만 닫을 수 있습니다.
- **실시간 진단 및 호스트 바로 가기**: 24px 상태 표시줄의 지연 시간 수치를 클릭하면 수신 전송 속도, 프레임률, 직접 TCP 왕복 시간을 확인할 수 있습니다. **Desktop controls**에서는 실행 중인 데스크톱을 중단하지 않고 같은 저장 호스트의 SSH, Files, Monitoring을 바로 열 수 있습니다.

::: warning 공유 SSH 경로와 로컬 콘솔 제어권 전환
원격 워크스테이션의 실제 화면에서 다른 사용자가 로그인하면 AnyTerm은 세션을 일시 중지하고 사용자가 명시적으로 다시 연결할 때까지 로컬 사용자에게 제어권을 남깁니다. 또한 공유 SSH 탭을 닫기 전에 AnyTerm은 해당 연결에 의존하는 터널링된 데스크톱, 포트 포워딩, Files 창, MCP 공유 목록을 모두 표시합니다.
:::

## RDP 오디오, 디스플레이, 폴더 및 클립보드 파일

RDP 세션을 실행하기 전에 **Displays, audio and folders**를 열어 필요한 장치 리디렉션만 선택적으로 활성화할 수 있습니다.

| 설정 | 동작 | 프로필 저장 여부 |
| --- | --- | --- |
| **Play remote audio here** | 원격 시스템 오디오를 로컬 출력 장치로 스트리밍합니다. | 저장됨 |
| **Use all local monitors in full screen** | **All displays**를 선택한 채 전체 화면으로 전환할 때 확장 다중 모니터 배치를 요청합니다. | 저장됨 |
| **Share microphone** | 빠른 음소거/재개 기능과 함께 원격 앱이 기본 마이크를 쓰도록 허용하며, 탭이나 창이 포커스를 잃으면 자동으로 일시 중지됩니다. | 저장 안 됨 |
| **Choose folder** | 연결이 끊길 때까지 로컬 디렉터리 하나를 `\\tsclient\Shared`에 읽기, 쓰기, 삭제 권한으로 마운트합니다. 신뢰하는 서버에서만 전용 폴더를 지정하세요. | 저장 안 됨 |

서버의 클립보드 정책이 허용하는 경우 RDP 클립보드로 텍스트와 파일도 주고받을 수 있습니다.

- **텍스트 클립보드**: **Share text**를 클릭해 최대 `1 MiB`까지 양방향 동기화합니다(RDP는 Unicode, 클래식 VNC는 Latin-1). 공유는 탭이 비활성화되면 자동으로 일시 중지되고 연결 종료 시 초기화됩니다.
- **파일 또는 이미지 보내기**: 로컬 파일, 폴더 또는 이미지(최대 512개 항목, 총 `8 GiB`, 이미지는 최대 16,777,216픽셀)를 복사하고 **Transfer → Send clipboard**(또는 **Choose files…**)를 클릭한 뒤 원격 앱에 붙여넣습니다. 작업이 끝나면 **Stop sharing**을 누르세요. 5분간 활동이 없거나 연결이 끊기면 공유 제안도 자동으로 만료됩니다.
- **파일 받기**: 원격 머신에서 파일을 복사한 뒤 **Files available → Receive files**를 클릭합니다. AnyTerm은 다운로드 폴더 안의 별도 `AnyTerm-` 디렉터리에 파일을 저장하며, 사용자가 직접 검사하기 전까지 원격 파일을 신뢰할 수 없는 파일로 취급합니다.

## 다음 단계

<DocsCardGrid :cols="2">
  <DocsCard
    title="호스트 및 점프 서버"
    description="같은 호스트에 SSH, RDP, VNC 연결을 함께 구성하고 공유 SSH 터널을 관리합니다."
    href="/ko/docs/anyterm/hosts-and-routes"
    icon="server"
  />
  <DocsCard
    title="문제 해결"
    description="인증서 핀 변경, NLA 인증 실패, SSH 터널 끊김 문제를 해결합니다."
    href="/ko/docs/anyterm/troubleshooting"
    icon="wrench"
  />
</DocsCardGrid>

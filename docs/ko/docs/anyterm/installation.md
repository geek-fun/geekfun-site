---
title: "macOS, Windows, Linux에 AnyTerm 설치하기"
description: "macOS, Windows x64, Linux x86-64에 AnyTerm을 다운로드해 설치하고, 초기 보관함 설정을 마친 뒤 서명된 선택형 데스크톱 업데이트 동작 방식을 확인합니다."
outline: [2, 3]
---

# 설치

AnyTerm은 Chromium 런타임을 별도로 내장하지 않은 경량 네이티브 데스크톱 앱으로, Rust와 Tauri 기반으로 빌드됩니다. 설치를 마치면 GEEKFUN 계정을 만들거나 라이선스 키를 입력하지 않아도 모든 기능을 바로 사용할 수 있습니다.

## 플랫폼별 패키지

검증된 데스크톱 패키지는 [GEEKFUN 다운로드 페이지](/ko/download#anyterm) 또는 [GitHub Releases](https://github.com/geek-fun/AnyTerm/releases)에서 내려받을 수 있습니다.

| 운영체제 | 아키텍처 | 패키지 형식 | 서명 및 참고 사항 |
| --- | --- | --- | --- |
| <DocsPlatform name="macos" /> | Universal (`arm64` + `x86_64`) | `.dmg` | Apple Developer ID 서명 및 공증 완료, Apple Silicon과 Intel Mac 모두 지원 |
| <DocsPlatform name="windows" /> | `x86_64` (64-bit) | `.exe` (NSIS) / `.msi` | 같은 버전에서는 하나의 설치 형식만 선택 권장, WebView2 포함 Windows 10/11 지원 |
| <DocsPlatform name="linux" /> | `x86_64` (64-bit) | `.deb`, `.rpm`, `.AppImage` | Debian/Ubuntu, Fedora/RHEL 또는 시스템 WebKitGTK를 사용하는 포터블 AppImage |

## 운영체제별 설치

### macOS

<DocsSteps>

### 유니버설 디스크 이미지 열기

Finder에서 `AnyTerm_*_universal.dmg` 파일을 더블 클릭합니다.

### 응용 프로그램 폴더로 드래그

**AnyTerm**을 **응용 프로그램(Applications)** 폴더로 옮깁니다. 고정된 경로에 두어야 Spotlight 인덱싱, 로컬 네트워크 권한, 선택형 업데이트가 안정적으로 동작합니다.

### 실행 및 로컬 네트워크 접근 허용

**응용 프로그램** 폴더에서 **AnyTerm**을 실행합니다. 배포 번들은 Apple Developer ID 서명과 공증을 거쳤습니다. macOS 15 이상에서 사설 LAN이나 홈 랩 서버에 접속한다면 시스템 알림이 뜰 때 로컬 네트워크 접근을 허용하세요. 나중에 **시스템 설정 → 개인정보 보호 및 보안 → 로컬 네트워크**에서도 변경할 수 있습니다.

</DocsSteps>

### Windows

1. 단일 사용자 데스크톱 환경이라면 `.exe` 설치 파일을, 중앙 관리 배포 환경이라면 `.msi` 패키지를 내려받습니다.
2. 설치 관리자를 실행하고 안내에 따라 설치를 마칩니다. 업그레이드 시 중복 항목이 생기지 않도록 동일한 설치 형식을 유지하세요.
3. 시작 메뉴에서 **AnyTerm**을 실행합니다. PC에 Windows WSL 배포판이 설치되어 있다면 AnyTerm이 자동으로 감지해 로컬 터미널 탭에서 바로 열 수 있게 표시합니다.

### Linux

사용 중인 배포판에 맞는 패키지 형식을 선택하고, 와일드카드 부분을 실제로 내려받은 파일 이름으로 바꿔 실행합니다.

::: code-group

```bash [Debian / Ubuntu (.deb)]
sudo apt install ./AnyTerm_*_amd64.deb
```

```bash [Fedora / RHEL (.rpm)]
sudo dnf install ./AnyTerm-*.x86_64.rpm
```

```bash [AppImage (포터블)]
chmod +x ./AnyTerm_*_amd64.AppImage
./AnyTerm_*_amd64.AppImage
```

:::

`.deb`와 `.rpm` 패키지는 애플리케이션 런처에 데스크톱 실행 항목을 자동으로 등록합니다.

## 첫 실행 설정

AnyTerm을 처음 실행하면 서버 비밀 정보를 저장하기 전에 로컬 암호화 자격 증명 보관함을 먼저 생성하도록 안내합니다.

<DocsFigure src="/anyterm/vault-en.webp" :crop="[568, 173, 848, 854]" alt="Standard 및 Hardened 잠금 해제 옵션" caption="시스템 키체인으로 자동 잠금 해제하는 Standard 모드와 실행마다 마스터 비밀번호를 요구하는 Hardened 모드 중 하나를 선택합니다." :width="1984" :height="1200" eager />

<DocsSteps>

### 보관함 잠금 해제 모드 선택

앱 시작 시 OS 키체인으로 자동 잠금 해제하려면 **Standard**를, 실행할 때마다 그리고 유휴 잠금 이후에 마스터 비밀번호를 입력하려면 **Hardened**를 선택합니다. 어느 모드를 고르든 마스터 비밀번호를 설정 또는 생성하고, 별도의 복구 키를 내려받아야 합니다.

### 기존 호스트 가져오기 또는 수동 추가

**Hosts**를 엽니다. 이미 `~/.ssh/config`, PuTTY 세션 또는 AnyTerm 내보내기 파일에 SSH 별칭을 관리하고 있다면 **+ → Import hosts**를 클릭해 `~/.ssh/config`를 건드리지 않고 항목을 미리 확인한 뒤 가져올 수 있습니다. 직접 등록하려면 **`+`**를 눌러 첫 호스트를 추가하세요.

### 테마 및 언어 선택

**Settings**에서 Light, Dark, System 테마 중 하나를 고르고 인터페이스 언어(영어, 중국어 간체)를 전환할 수 있습니다.

</DocsSteps>

## 서명된 선택형 업데이트

AnyTerm은 기본적으로 백그라운드에서 몰래 업데이트를 확인하지 않습니다. 새 데스크톱 버전을 확인하고 싶을 때 **Settings → About**에서 업데이트 확인 옵션을 직접 켜세요. 업데이터는 설치 전에 GitHub Releases의 서명된 릴리스 메타데이터(`latest.json` 및 `.sig` 서명)를 검증합니다.

::: tip 데이터 디렉터리 위치
AnyTerm은 로컬 데이터베이스(`anyterm.db`), 암호화된 보관함(`vault.snap`, `vault.meta.json`), `known_hosts` 파일을 운영체제의 앱 데이터 디렉터리에 저장합니다.
- **macOS**: `~/Library/Application Support/club.geekfun.anyterm/`
- **Windows**: `%APPDATA%\club.geekfun.anyterm\`
- **Linux**: `~/.local/share/club.geekfun.anyterm/`
:::

## 다음 단계

<DocsCardGrid :cols="2">
  <DocsCard
    title="자격 증명 보관함 설정"
    description="Standard와 Hardened 모드의 보안 차이, 마스터 비밀번호, 복구 키 검증 방법을 확인합니다."
    href="/ko/docs/anyterm/credential-vault"
    icon="shield"
  />
  <DocsCard
    title="첫 SSH 연결 열기"
    description="SSH 인증 방식을 설정하고 호스트 키 지문을 검증한 뒤 원격 로그인을 확인합니다."
    href="/ko/docs/anyterm/first-ssh-connection"
    icon="terminal"
  />
</DocsCardGrid>

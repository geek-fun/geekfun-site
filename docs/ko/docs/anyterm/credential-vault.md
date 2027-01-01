---
title: "AnyTerm 로컬 자격 증명 보관함 및 복구"
description: "Standard와 Hardened 잠금 해제 모드를 설정하고 마스터 비밀번호와 복구 키를 관리하며, AnyTerm이 Stronghold에 로컬 비밀 정보를 저장하는 방식을 확인합니다."
outline: [2, 3]
---

# 자격 증명 보관함

AnyTerm은 저장된 비밀번호, SSH 개인 키, 키 암호구, 일회용 코드 시드, AI 제공업체 API 키를 로컬 암호화 Stronghold 보관함에 저장합니다. 연결 메타데이터는 SQLite에 별도로 보관되며 비밀 값의 복사본 대신 참조만 유지하므로, 키체인(Keychain) 항목 하나를 갱신하면 해당 항목을 참조하는 모든 연결에 즉시 반영됩니다.

보관함 설정, 마스터 비밀번호 생성, 복구 키 발급에는 GEEKFUN 계정이나 구독이 필요하지 않습니다.

## Standard vs Hardened 잠금 해제 모드

편의성과 워크스테이션 잠금 정책에 맞춰 모드를 선택합니다.

| 모드 | 앱 시작 시 | 화면 잠금 또는 자격 증명 미사용 5분 경과 시 |
| --- | --- | --- |
| **Standard** | OS 키체인에서 한 번 자동 잠금 해제를 시도합니다. 운영체제가 접근 승인을 요청할 수 있습니다. | 기본적으로 잠금 해제 상태를 유지합니다. 원하면 Settings에서 자동 잠금을 켤 수 있습니다. |
| **Hardened** | AnyTerm을 실행할 때마다 마스터 비밀번호 입력을 요청합니다. | 자동으로 잠기며, 다시 사용하려면 마스터 비밀번호를 재입력해야 합니다. |

<DocsFigure src="/anyterm/vault-en.webp" :crop="[568, 173, 848, 854]" alt="Standard 및 Hardened 잠금 해제 옵션" caption="새 보관함을 만들 때는 두 모드 모두 마스터 비밀번호가 필요합니다. 모드는 나중에 Settings에서 확인하거나 변경할 수 있습니다." :width="1984" :height="1200" eager />

사용 도중 보관함이 잠기면 자동 키체인 잠금 해제는 스스로 다시 실행되지 않습니다. 서버 연결, AI 도우미, 로컬 MCP 클라이언트는 사용자 몰래 잠긴 보관함을 열 수 없습니다.

## 새 보관함 설정

<DocsSteps>

### 마스터 비밀번호 설정 또는 생성

새 보관함은 12자 이상, 최대 1,024 UTF-8 바이트 길이의 마스터 비밀번호가 필요합니다. 직접 입력하거나 입력란을 비워 둔 채 **Generate master password**를 클릭할 수 있습니다. 생성된 비밀번호는 초기 설정 중에만 표시되므로 확인 버튼을 누르기 전에 하이픈까지 포함해 비밀번호 관리자에 저장하세요.

### 복구 키 다운로드

보관함을 만든 뒤 **Download Recovery Key**를 눌러 `.txt` 파일을 보관함 데이터 디렉터리와 분리된 안전한 위치에 저장합니다. 보관함이 잠금 해제된 상태라면 나중에 발급할 수도 있습니다.

### 언제든 모드 확인 및 변경

**Settings → Credential vault**에서 현재 모드, 잠금 상태, 자동 잠금 설정, 마스터 비밀번호 상태를 확인합니다. **Change mode**를 눌러 Standard와 Hardened 사이를 전환할 수 있습니다. Standard로 전환해도 마스터 비밀번호는 예비 수단으로 유지되며, 별도로 다시 켜지 않는 한 자동 잠금은 꺼집니다.

</DocsSteps>

## 복구 키 상태와 기기 내 복구

복구 키는 마스터 비밀번호를 잊었을 때 같은 기기에 남아 있는 **기존** 암호화 보관함을 잠금 해제하는 수단입니다. 저장된 비밀 정보 자체를 담고 있지 않으며 삭제된 파일을 되살릴 수는 없습니다.

| Settings 표시 상태 | 의미 및 권장 조치 |
| --- | --- |
| **Not downloaded** | 이 보관함에 아직 복구 키가 없습니다. 보관함이 열려 있을 때 내려받으세요. |
| **Downloaded** | 표시된 시각에 이 기기로 키 파일을 저장했습니다. 이후 사용자가 파일을 옮기거나 삭제했는지는 추적하지 않습니다. |
| **Configured** | 복구 키가 등록되어 있으나 이 기기에 다운로드 기록이 없습니다. **Verify file**로 백업 파일이 일치하는지 점검하세요. |

- **Verify file**을 누르면 비밀번호, 모드, 키를 변경하지 않고 `.txt` 파일이 현재 보관함과 일치하는지 검사합니다.
- 보관함이 열린 상태에서 이전 키 파일을 분실했다면 **Replace key**로 새 키를 발급하세요. 새 파일이 정상 저장된 뒤에만 기존 키가 무효화됩니다.
- 보관함이 잠겼을 때는 **Use Recovery Key**에 일치하는 `.txt` 파일을 불러와 새 마스터 비밀번호를 설정합니다. 복구 후 기기는 Hardened 모드로 전환됩니다.

::: warning 복구 키는 마스터 비밀 정보처럼 관리하세요
복구 키 `.txt` 파일과 일치하는 로컬 보관함 파일(`vault.snap` 및 `vault.meta.json`)을 모두 손에 넣으면 저장된 자격 증명을 복호화할 수 있습니다. 복구 키는 기기 백업이나 보관함 디렉터리와 분리된 곳에 보관하세요.
:::

## 로컬 저장 파일과 기기 이전

AnyTerm은 운영체제의 앱 데이터 디렉터리(macOS: `~/Library/Application Support/club.geekfun.anyterm/`, Windows: `%APPDATA%\club.geekfun.anyterm\`, Linux: `~/.local/share/club.geekfun.anyterm/`)에서 네 개의 파일을 함께 관리합니다.

| 파일 | 역할 |
| --- | --- |
| `anyterm.db` | 호스트, 연결, 경로, 레이블, 자격 증명 참조를 저장하는 SQLite 데이터베이스 |
| `vault.snap` | 저장된 비밀 정보가 들어 있는 암호화된 Stronghold 스냅샷 |
| `vault.meta.json` | 보관함 식별자, 잠금 해제 방식별 래핑 키 슬롯, 원자적 복구 상태 |
| `vault.lock` | 동시 쓰기를 방지하는 잠금 가드 |

이 파일들을 직접 편집하지 말고, `vault.snap`과 `vault.meta.json`은 반드시 쌍으로 유지하세요.

다른 컴퓨터로 옮길 때 **Export hosts**를 사용하면 호스트 설정, 태그, 그룹, OS 레이블, 점프 경로가 담긴 통합 JSON 파일이 생성되며, 비밀번호, 개인 키, OTP 시드는 의도적으로 제외됩니다. 기존 장비를 초기화하기 전에 원본 자격 증명에 접근할 수 있는지 꼭 확인하세요. 계정 로그인만으로는 분실된 로컬 보관함 데이터를 복구할 수 없습니다.

## 다음 단계

<DocsCardGrid :cols="2">
  <DocsCard
    title="호스트 및 점프 서버"
    description="기존 OpenSSH나 PuTTY 설정을 가져오고 프로토콜별로 저장된 키체인을 연결합니다."
    href="/ko/docs/anyterm/hosts-and-routes"
    icon="server"
  />
  <DocsCard
    title="문제 해결"
    description="키체인 잠금 해제 실패, 보관함 잠금 프롬프트, 인증 오류를 해결합니다."
    href="/ko/docs/anyterm/troubleshooting"
    icon="wrench"
  />
</DocsCardGrid>

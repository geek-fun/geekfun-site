---
title: "AnyTerm | 설치"
description: "운영체제에 맞는 설치 파일을 선택하고 처음으로 AnyTerm을 실행합니다. GEEKFUN 계정 없이도 서버에 연결할 수 있습니다."
outline: [2, 3]
---

# 설치

운영체제에 맞는 설치 파일을 선택하고 처음으로 AnyTerm을 실행합니다. GEEKFUN 계정 없이도 서버에 연결할 수 있습니다.

[AnyTerm 다운로드](/ko/download#anyterm) · [GitHub Releases](https://github.com/geek-fun/AnyTerm/releases)

## 운영체제별 설치 방법

- **macOS** · 범용 `.dmg` 파일을 열어 AnyTerm을 응용 프로그램 폴더로 드래그합니다. Apple Silicon과 Intel 모두 이 폴더에서 실행하세요.
- **Windows x64** · `.exe`를 실행하거나 관리형 설치에는 `.msi`를 사용하세요. 같은 버전은 한 가지 방법으로만 설치합니다.
- **Linux x86-64** · Debian과 Ubuntu는 `.deb`, Fedora와 RHEL은 `.rpm`을 사용합니다. AppImage는 파일 속성에서 실행 권한을 부여한 뒤 엽니다.

<DocsFigure src="/anyterm/vault-en.webp" :crop="[568, 173, 848, 854]" alt="보관함 잠금 해제 방식 선택" caption="보관함 설정에서 이 기기의 잠금 해제 방식을 선택합니다." :width="1984" :height="1200" eager />

## 처음 실행할 때

자격 증명 보관함의 잠금 해제 방식을 선택합니다. 실제 서버의 자격 증명을 추가하기 전에 마스터 암호와 복구 키를 따로 보관하세요.

**Hosts**를 엽니다. 기존 OpenSSH 설정이 있다면 **Import hosts**에서 미리 보고, 없다면 첫 SSH 연결을 직접 추가하세요.

## 관련 가이드

<div class="docs-section-links">

- [자격 증명 보관함](/ko/docs/anyterm/credential-vault)
- [첫 SSH 연결](/ko/docs/anyterm/first-ssh-connection)

</div>

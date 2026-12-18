---
title: "오픈소스 SQL GUI 클라이언트 | SqlKit"
description: "GEEKFUN의 SqlKit은 macOS, Windows, Linux용 오픈소스 SQL 클라이언트입니다. PostgreSQL, MySQL, SQL Server의 실행 계획을 확인하고 직접 선택한 AI 모델로 SQL을 작성할 수 있습니다."
layout: product
showBody: sqlkit
titleTemplate: false
ogImage: https://www.geekfun.club/og/sqlkit-en-agentic.png
ogImageAlt: "SqlKit SQL 편집기와 AI 도우미"
head:
  - - script
    - type: application/ld+json
    - |
      {"@context": "https://schema.org", "@type": "SoftwareApplication", "name": "SqlKit", "author": {"@type": "Organization", "name": "GEEKFUN", "url": "https://www.geekfun.club"}, "description": "GEEKFUN의 SqlKit은 macOS, Windows, Linux용 오픈소스 SQL 클라이언트입니다. PostgreSQL, MySQL, SQL Server의 실행 계획을 확인하고 직접 선택한 AI 모델로 SQL을 작성할 수 있습니다.", "url": "https://www.geekfun.club/ko/products/sqlkit/", "applicationCategory": "DeveloperApplication", "operatingSystem": "macOS, Windows, Linux", "downloadUrl": "https://www.geekfun.club/ko/download#sqlkit", "screenshot": "https://www.geekfun.club/sqlkit-client-ui.webp", "sameAs": "https://github.com/geek-fun/sqlkit", "offers": {"@type": "Offer", "name": "Community", "price": "0", "priceCurrency": "USD"}}
hero:
  name: SqlKit
  headline: "오픈소스 SQL GUI 클라이언트"
  tagline: "모든 SQL 데이터베이스를 데스크톱 앱 하나로 관리하세요. GEEKFUN의 SqlKit으로 macOS, Windows, Linux에서 PostgreSQL, MySQL, SQL Server를 조회할 수 있습니다."
  logo: /sqlkit-icon.webp
  screenshot: /sqlkit-client-ui.webp
  screenshotSize: [2944, 1952]
  screenshotAlt: "MySQL, PostgreSQL, ClickHouse, SQL Server가 각각 열린 탭. 현재 PostgreSQL 탭에서 AI 어시스턴트가 배송 지연을 집계하는 SQL 작성을 돕고 있습니다."
  actions:
    - { installer: sqlkit }
    - { text: "Ultimate 시작하기", link: "https://console.geekfun.club/subscribe?intent=trial", theme: "alt", external: true }

platforms:
  title: "지원 운영체제"
  items:
    - { name: macOS, logo: /platform/platform-macos.svg }
    - { name: Windows, logo: /platform/platform-windows.svg }
    - { name: Linux, logo: /platform/platform-linux.svg }

cta:
  title: "내 데이터베이스에 SqlKit 연결하기"
  body: "Community는 무료로 다운로드할 수 있습니다. Ultimate를 7일간 무료로 체험하면서 Agentic Data Studio도 사용해 보세요."
  actions:
    - { installer: sqlkit }
    - { text: "Ultimate 시작하기", link: "https://console.geekfun.club/subscribe?intent=trial", theme: "alt", external: true }

landing:
  anchors:
    work: "sql-실행과-결과-내보내기"
    databases: "사용하는-데이터베이스에-연결하기"
    faq: "자주-묻는-질문"
  zoom: "스크린샷 확대"
  close: "닫기"
  prompt: "“11월에 배송 지연이 가장 많았던 창고는 어디야?”"
  example: "Data Studio가 배송 기록을 읽기 전용으로 조회하니 오클랜드 창고에서 출고한 물량 중 225건이 늦게 도착했습니다. 운송사별로 나눠 보니 그중 154건(68.4%)을 Northline이 맡았습니다."
  studioLearn: "AI로 SQL 작성하기(영어)"
  sample: "가상 데이터로 구성한 대화 예시입니다."
  featuresGuide: "기능 가이드 보기"
  modules:
    studio:
      title: "Agentic Data Studio"
      summary: "일상적인 말로 데이터를 조회하거나 수정할 수 있습니다. 연결 설정에 배송 지연 기준을 저장해 두면 다음부터는 “배송 지연이 가장 많았던 운송사는 어디야?”라고 바로 물어볼 수 있습니다."
      alt: "오클랜드 창고의 운송사별 배송 건수와 지연율을 보여 주는 Data Studio 화면."
      link: "모델 설정하기"
      features:
        chat: "대화로 데이터베이스 관리"
        context: "업무 규칙 반영"
        models: "클라우드와 로컬 모델"
        approval: "변경 실행 전 승인"
    connections:
      title: "연결 관리"
      summary: "MySQL에서 주문을 조회하다가 PostgreSQL에서 배송 기록을 확인해도 탭마다 쿼리와 결과가 남습니다. Ultimate에서 SSH 프로필의 점프 호스트를 바꾸면 해당 프로필을 쓰는 모든 연결에 반영됩니다."
      alt: "저장된 연결 12개, SSH 프로필 3개와 MySQL, PostgreSQL, ClickHouse, SQL Server의 활성 세션 4개가 표시된 연결 관리 화면."
      link: "연결 추가"
      features:
        sources: "여러 데이터베이스 연결"
        sshProfiles: "SSH 터널 프로필 관리"
        search: "이름, 호스트, 종류로 검색"
        views: "그리드와 목록 보기"
        test: "연결 테스트"
        sessions: "활성 세션 확인"
    editor:
      title: "스키마 기반 자동 완성을 지원하는 SQL 편집기"
      summary: "SQL을 입력하면 연결된 데이터베이스의 테이블과 열 이름이 후보로 표시됩니다. 선택한 부분만 실행하거나 기록에서 이전 쿼리를 찾을 수 있습니다."
      alt: "지연율순으로 정렬한 쿼리 결과와 SQL 편집기."
      link: "SQL 편집기 사용법"
      features:
        complete: "테이블 및 열 이름 제안"
        syntax: "구문 강조"
        tabs: "연결별 탭"
        format: "SQL 서식 정리"
        run: "선택 영역 실행"
        saved: "즐겨찾기와 실행 기록"
    plan:
      title: "실행 계획 시각화"
      summary: "F6을 눌러 PostgreSQL 실행 계획을 열면 예상 비용이 가장 높은 단계가 표시됩니다. 이 쿼리에서는 마지막 정렬 단계입니다."
      alt: "조인과 정렬이 표시된 PostgreSQL 실행 계획."
      link: "실행 계획 보기"
      features:
        tree: "연산자 트리"
        cost: "비용이 가장 높은 단계"
        summary: "실행 계획 요약"
        raw: "원본 출력"
    grid:
      title: "테이블 탐색과 행 편집"
      summary: "배송 테이블에서 오클랜드 창고를 출발한 Northline의 지연 배송 154건만 골라 보세요. Ultimate에서는 사이드바의 AI 어시스턴트가 WHERE 절을 작성해 줍니다."
      alt: "발송일, 배송 예정일, 실제 배송일과 AI 어시스턴트가 작성한 SQL 필터."
      link: "행 필터링하기"
      features:
        search: "테이블 검색"
        filter: "열 및 SQL 필터"
        sort: "여러 열로 정렬"
        edit: "행 편집과 복제"
        json: "JSON 뷰어"
        export: "결과 내보내기"
    diagram:
      title: "대화형 ER 다이어그램"
      summary: "JOIN 조건을 작성하기 전에 외래 키를 따라가면 배송 테이블이 주문, 창고, 운송사 테이블과 어떤 열로 연결되는지 알 수 있습니다."
      alt: "테이블 8개의 관계를 보여 주는 ER 다이어그램."
      link: "스키마 살펴보기"
      features:
        relations: "외래 키 관계"
        related: "관련 테이블 강조"
        arrange: "드래그로 배치 변경"
        open: "두 번 클릭해 열기"
    ssh:
      title: "SSH 터널"
      summary: "여러 데이터베이스가 같은 경유 서버를 쓴다면 서버 설정을 SSH 프로필 하나로 저장해 각 연결에서 불러올 수 있습니다."
      alt: "SSH 에이전트를 선택한 경유 서버 프로필."
      link: "SSH 설정하기"
      features:
        hops: "다중 경유"
        auth: "키, 에이전트 또는 비밀번호"
        alias: "SSH 호스트 별칭"
        proxy: "HTTP CONNECT 프록시"
    mcp:
      title: "MCP로 코딩 에이전트 연결"
      summary: "MCP로 Codex, Claude Code, Cursor 등을 SqlKit에 연결하세요. 연결별로 스키마 조회와 읽기 전용 쿼리를 허용할 수 있으며 데이터베이스 비밀번호는 기기에 남습니다."
      alt: "Codex 설정 명령과 읽기 전용 권한을 보여 주는 MCP 브리지."
      link: "MCP 설정하기"
      features:
        agents: "여러 코딩 에이전트 지원"
        setup: "클라이언트 설정 명령어"
        inspect: "스키마 조회"
        read: "읽기 전용 쿼리"
        policy: "연결별 권한 설정"
        clients: "연결된 클라이언트"
  extras:
    title: "자주 쓰는 도구"
    jdbc:
      title: "JDBC 드라이버"
      body: "연결에 필요한 Java 런타임과 JDBC 드라이버를 SqlKit에서 다운로드할 수 있습니다."
    tls:
      title: "TLS 인증서"
      body: "자체 CA로 서버를 검증하고 클라이언트 인증서도 설정할 수 있습니다."
    ddl:
      title: "DDL 뷰어"
      body: "테이블이나 뷰의 CREATE 문을 복사할 수 있습니다."
    create:
      title: "테이블 만들기"
      body: "열과 키, 기본값을 지정한 뒤 테이블을 만들기 전에 SQL을 미리 확인하세요."
    keyboard:
      title: "키보드 단축키"
      body: "⌘ + Enter 또는 Ctrl + Enter를 누르면 커서가 있는 SQL 문이 실행됩니다."
    themes:
      title: "라이트 및 다크 테마"
      body: "시스템 테마를 따르거나 SqlKit에만 별도 테마를 적용할 수 있습니다."
    local:
      title: "로컬 파일"
      body: "SQLite 데이터베이스를 열고 SQL 스크립트를 로컬 파일로 저장할 수 있습니다."
    transfer:
      title: "대량 가져오기 및 내보내기"
      body: "CSV, JSONL, SQL, Excel 파일을 지원합니다. 열을 매핑한 뒤 실제로 가져오기 전에 테스트할 수 있습니다."
    assistant:
      title: "AI 어시스턴트"
      body: "편집기 사이드바에서 AI 어시스턴트가 현재 스키마에 맞게 SQL을 작성하고 오류의 원인을 설명합니다."
  databases:
    title: "지원 데이터베이스"
    guide: "데이터베이스 및 드라이버 가이드(영어)"
  install: "SqlKit 설치"
  query: "첫 쿼리 실행"
  compare:
    title: "DBeaver보다 가벼운 SQL 클라이언트"
    body: "M5 Mac에서 첫 창이 뜨기까지 걸린 시간의 중앙값은 SqlKit이 0.35초, DBeaver Community가 2.76초였습니다. 별도로 설치한 JDBC 드라이버나 저장해 둔 전송 작업이 있다면 전환 전에 SqlKit에서 먼저 테스트해 보세요."
    download: "DMG 크기"
    window: "첫 창 표시"
    memory: "유휴 메모리"
    note: "같은 Mac에서 데이터베이스에 연결하지 않고 두 앱을 각각 5회 실행했습니다. DMG는 SqlKit 유니버설 버전과 DBeaver Apple Silicon 버전을 비교했습니다."
    guide: "전체 비교 및 측정 방법 보기(영어)"
  questions: "자주 묻는 질문"
  docs: "SqlKit 문서"
  faq:
    - question: "무료로 어떤 기능을 쓸 수 있나요?"
      answer: "SqlKit Community는 Apache 2.0 라이선스로 공개한 오픈 소스 SQL 클라이언트입니다. 저장할 수 있는 연결 수에는 제한이 없습니다. SQL을 편집하고 실행 계획을 확인하거나 결과를 CSV 또는 JSON으로 내보낼 수 있습니다."
    - question: "Ultimate에는 어떤 기능이 추가되나요?"
      answer: "구독 하나로 SqlKit과 DocKit을 함께 쓸 수 있습니다. SqlKit에서는 AI 어시스턴트, Agentic Data Studio, MCP, SSH 터널, ER 다이어그램, 대량 데이터 전송을 지원합니다. 무료 체험 기간은 7일입니다."
      link: ["요금제 비교","/pricing"]
    - question: "Linux에서 MySQL과 SQL Server에 연결하려면 Java가 필요한가요?"
      answer: "아니요. Linux, macOS, Windows용 SqlKit에는 MySQL, SQL Server, PostgreSQL 드라이버가 들어 있습니다. 다른 데이터베이스에 연결할 때 JDBC가 필요하면 SqlKit에서 Java 런타임과 드라이버를 내려받을 수 있습니다."
      link: ["데이터베이스 연결하기","connect-to-database"]
    - question: "Ollama나 LM Studio를 오프라인에서 쓸 수 있나요?"
      answer: "네. 모델과 드라이버를 미리 내려받은 뒤 로컬 서버를 시작하세요. SqlKit Ultimate에서 모델을 선택하고 SQLite 같은 로컬 데이터베이스를 열면 됩니다. 원격 데이터베이스에 연결하려면 네트워크가 필요합니다."
      link: ["로컬 모델 설정하기","agentic-datastudio"]
    - question: "Codex나 Claude Code에 읽기 권한만 주려면 어떻게 하나요?"
      answer: "SqlKit Ultimate에서 기본 AI 권한을 ‘접근 없음’으로 설정하고 공유할 연결만 ‘읽기 전용’으로 바꾸세요. 코딩 에이전트에 MCP 브리지를 등록하면 비밀번호를 복사하지 않고도 저장된 연결을 쓸 수 있습니다."
      link: ["MCP 브리지 설정하기","mcp-bridge"]
    - question: "AI 제공업체에 어떤 데이터가 전달되나요?"
      answer: "모델 제공업체는 질문, 스키마 정보, 쿼리 결과를 받을 수 있습니다. 데이터베이스 인증 정보는 기기에 저장됩니다. 에이전트에 허용할 작업은 연결마다 따로 설정할 수 있습니다."
      link: ["AI 권한 확인하기","ai-permissions"]
    - question: "MongoDB나 DynamoDB는 어떻게 관리하나요?"
      answer: "NoSQL 전용 클라이언트인 DocKit의 무료 Community 버전에서 MongoDB, DynamoDB, Elasticsearch, OpenSearch, EasySearch를 관리할 수 있습니다."
      link: ["DocKit 살펴보기","/products/dockit/"]
---

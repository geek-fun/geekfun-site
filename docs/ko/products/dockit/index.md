---
layout: dockit-landing
title: DocKit | AI 에이전트를 갖춘 NoSQL 데스크톱 클라이언트
description: "DocKit은 MongoDB, Elasticsearch, OpenSearch, DynamoDB, EasySearch를 지원하는 오픈 소스 NoSQL 클라이언트입니다. Community는 무료이며 Ultimate에서는 AI 에이전트와 MCP를 쓸 수 있습니다."
ogImage: https://www.geekfun.club/og/dockit-en.png

landing:
  category: "NoSQL GUI 클라이언트"
  intro: "오픈 소스 데스크톱 앱 하나로 MongoDB, Elasticsearch, OpenSearch, DynamoDB, EasySearch를 조회하세요. 레코드가 보이지 않으면 DocKit Ultimate의 AI 에이전트가 여러 데이터베이스에서 찾아줍니다."
  download: "{os}용 다운로드"
  trial: "무료 체험"
  trial7: "Ultimate 7일 무료 체험"
  free: "무료 오픈 소스"
  alt:
    elasticsearch: "Elasticsearch 쿼리와 JSON 응답, AI 도우미가 정리한 도시별 집계 결과."
    mongodb: "DocKit의 MongoDB 편집기에서 펼친 문서와 중첩 필드"
    dynamodb: "DocKit의 PartiQL 쿼리와 결과 표에 표시된 DynamoDB 항목"
    opensearch: "catalog-live 별칭, 인덱스 상태와 문서 수가 표시된 DocKit의 OpenSearch 관리 화면"
    easysearch: "EasySearch 클러스터를 포함한 DocKit의 저장된 연결 목록"
    builder: "파티션 키, 필터와 결과가 표시된 DynamoDB 시각적 쿼리 빌더"
    cluster: "DocKit에 표시된 Elasticsearch 노드별 메모리 및 디스크 사용량과 인덱스 상태"
    collections: "DocKit의 MongoDB 컬렉션별 저장 공간과 문서 수"
    history: "DocKit 쿼리 기록에서 선택한 Elasticsearch 요청과 JSON 본문"
    files: "DocKit 파일 패널에서 .mongo, .partiql, .search 파일이 서로 다른 아이콘으로 표시되고 orders.partiql이 선택된 모습"
  play: "데모 재생"
  zoom: "이미지 확대"
  close: "닫기"
  studio: "에이전트가 사용할 연결과 승인이 필요한 작업을 직접 정합니다. 질문한 뒤 각 단계를 펼치면 에이전트가 실행한 쿼리와 결과를 볼 수 있습니다."
  explore:
    - "데이터 분석"
    - "11월에 네 지역에서 결제한 주문은 14,500건입니다. 환불 건수가 가장 많은 지역은 어디인가요? 환불률이 3%를 넘는 지역도 알려 주세요."
  diagnose:
    - "원인 조사"
    - "TR-284 재고가 MongoDB에는 42개, Elasticsearch에는 0개로 나옵니다. 왜 쇼핑몰에서 이 상품이 검색되지 않나요?"
  manage:
    - "데이터 관리"
    - "창고별로 미처리 주문을 최신순으로 조회할 수 있도록 에이전트가 복합 인덱스를 제안합니다. 필드와 정렬 방향을 확인한 뒤 인덱스를 만들지 결정하세요."
  bridge:
    - "MCP"
    - "MCP로 Codex를 DocKit에 연결하세요. 읽기 전용으로 설정하면 Codex가 스키마를 확인하고 데이터를 조회할 수 있지만, 데이터를 수정할 수는 없습니다."
  sample: "데모에는 예시 데이터와 가상의 대화를 사용했습니다."
  models: "별도로 발급받은 API 키로 OpenAI, Anthropic, DeepSeek에 연결하거나 Ollama 또는 LM Studio로 로컬 모델을 실행하세요."
  databases: "앱 하나로 다섯 가지 데이터베이스에 연결"
  elasticsearch:
    - "어떤 문서가 조건에 맞을까요?"
    - "왼쪽에서 필터를 바꾸고 오른쪽에서 JSON 응답을 확인하세요. 편집기는 인덱스 매핑에 따라 필드 이름을 자동 완성합니다. 요청은 .search 파일로 저장할 수 있습니다."
    - "Elasticsearch 쿼리 편집기"
    - "Kibana와 비교"
  mongodb:
    - "중첩된 필드 편집"
    - "쿼리 결과에서 문서를 펼치면 중첩된 필드가 보입니다. 별도의 셸을 열지 않고도 값을 바로 수정할 수 있습니다."
    - "MongoDB 쿼리 예시"
    - "MongoDB Compass와 비교"
  dynamodb:
    - "파티션 키로 항목 찾기"
    - "PartiQL을 쓰거나 화면에서 파티션 키와 필터를 선택하세요. 결과를 한 페이지씩 보면서 표에서 항목을 수정할 수 있습니다."
    - "DynamoDB 쿼리 예시"
    - "Dynobase와 비교"
  opensearch:
    - "쇼핑몰은 어느 인덱스를 쓸까요?"
    - "편집기에서 GET /_alias를 실행하면 각 별칭이 어느 인덱스를 가리키는지 알 수 있습니다. 여기서는 catalog-live가 catalog-v42를 가리킵니다. Ultimate 관리 패널에서는 별칭과 문서 수, 인덱스 상태를 함께 볼 수 있습니다."
    - "OpenSearch 인덱스 관리"
    - "OpenSearch Dashboards와 비교"
  easysearch:
    - "클러스터별로 연결 설정"
    - "새 연결에서 EasySearch를 선택하고 주소와 포트를 입력합니다. 기본 인증이나 API 키로 연결을 테스트한 뒤 쿼리 편집기를 여세요."
    - "EasySearch 연결 방법"
  work: "개발과 운영에 자주 쓰는 도구"
  editor:
    - "쿼리 편집기와 자동 완성"
    - "ES|QL 편집기에 shipping_를 입력하면 일치하는 필드가 표시됩니다. 여기서는 shipping_region을 선택해 배송에 5일이 넘게 걸린 주문 342건을 지역별로 집계합니다."
  builder:
    - "시각적 쿼리"
    - "DynamoDB 테이블이나 인덱스에서 키로 결과를 좁힐 수 있습니다. 파티션 키를 비워 두면 DocKit이 Scan을 실행하기 전에 알려 줍니다."
  cluster:
    - "클러스터 상태"
    - "Elasticsearch 클러스터는 녹색이지만 coord-2의 RAM 사용률은 94%입니다. Ultimate에서는 노드별로 JVM 힙, RAM, 디스크 사용량을 비교할 수 있습니다."
  collections:
    - "컬렉션 통계"
    - "이 예시에서는 상품 99건이 차지하는 공간이 주문 100건의 거의 두 배입니다. Ultimate에서는 MongoDB 컬렉션별로 문서 수와 저장 공간 사용량을 비교할 수 있습니다."
  export:
    - "대량 가져오기 및 내보내기"
    - "Community에서는 쿼리 결과를 CSV 또는 JSON으로 내보낼 수 있습니다. Ultimate에서 필드를 매핑하면 파일과 데이터베이스 간에 백그라운드로 데이터를 전송할 수 있습니다."
  history:
    - "쿼리 기록"
    - "자주 쓰는 쿼리는 기록에서 즐겨찾기에 추가하세요. 다음에 같은 연결을 열면 바로 찾아서 다시 실행할 수 있습니다."
  files:
    - "로컬 파일"
    - ".search, .mongo, .partiql 파일을 코드와 함께 저장하세요. 요청을 비교하려면 각각 다른 탭에서 여세요."
  privacy: "내 기기에 어떤 데이터가 남나요?"
  local: "요청과 쿼리 기록은 기기에 저장됩니다. 오프라인에서 파일을 편집하고 쿼리를 실행할 때 다시 연결할 수 있습니다."
  cloud: "Ollama나 LM Studio를 쓰면 모델이 내 기기에서 실행됩니다. 클라우드 모델을 쓰면 질문과 데이터베이스 스키마, 쿼리 결과가 모델 제공업체로 전송될 수 있습니다."
  permissions: "AI 권한 확인"
  settings: "DocKit 설정에서 모델 제공업체를 선택하세요."
  plans: "Community와 Ultimate"
  community: "DocKit Community에서는 로그인 없이 다섯 가지 데이터베이스에 연결할 수 있습니다. 자동 완성으로 쿼리를 작성하거나 화면에서 필터를 설정하고, 결과를 CSV 또는 JSON으로 내보내세요."
  cost: "월 9.90달러 또는 연 99달러"
  ultimate: "Ultimate 구독 하나로 DocKit과 SqlKit을 모두 사용할 수 있습니다. DocKit에서는 Agentic Data Studio, MCP 브리지, 클러스터 관리, 대량 가져오기와 내보내기를 지원합니다."
  pricing: "요금제 비교"
  questions: "자주 묻는 질문"
  final: "DocKit 다운로드"
  install: "설치 가이드"
  faq:
    - question: "DocKit은 어떤 앱인가요?"
      answer: "DocKit은 macOS, Windows, Linux에서 사용할 수 있는 오픈 소스 NoSQL 클라이언트입니다. 쿼리를 편집하고 문서를 살펴보거나 여러 연결의 결과를 비교할 수 있습니다."
    - question: "DocKit은 무료 오픈 소스인가요?"
      answer: "네. DocKit Community는 Apache 2.0 라이선스로 배포되며 무료입니다. 계정을 만들지 않아도 데이터베이스에 연결하고 쿼리를 실행할 수 있습니다."
    - question: "어떤 데이터베이스를 지원하나요?"
      answer: "MongoDB, DynamoDB, Elasticsearch, OpenSearch, EasySearch를 지원합니다. PostgreSQL 또는 MySQL에는 SqlKit을 사용하세요."
      link: { text: "SqlKit", path: "/products/sqlkit/" }
    - question: "AI 없이도 DocKit을 쓸 수 있나요?"
      answer: "네. Community에서는 모델 설정이나 구독 없이 쿼리를 작성하고 실행할 수 있습니다."
    - question: "DocKit에서 로컬 AI 모델을 쓸 수 있나요?"
      answer: "네. DocKit Ultimate에서 Ollama 또는 LM Studio를 선택하고 로컬 서버 주소를 입력하세요. 클라우드 서비스의 API 키 없이 모델을 실행할 수 있습니다."
    - question: "DocKit에서 MCP를 쓰려면 Ultimate가 필요한가요?"
      answer: "네. DocKit의 MCP 브리지로 저장된 연결을 사용하려면 Ultimate 계정으로 로그인하거나 7일 무료 체험을 시작하세요. Data Studio Agent의 MCP 패키지 자체는 오픈 소스입니다."
    - question: "에이전트가 데이터를 변경할 수 있나요?"
      answer: "데이터베이스 계정과 DocKit의 AI 권한에서 모두 쓰기를 허용해야 합니다. 문제를 조사할 때는 읽기 전용으로 설정하세요. Agentic Data Studio에서 Ask 모드를 선택하면 쓰기 전에 변경 내용을 검토할 수 있습니다."
    - question: "SqlKit을 따로 구독해야 하나요?"
      answer: "아니요. 두 앱에 같은 Ultimate 계정으로 로그인하세요."
---

// ============================================================================
// SDGs 실천 'AI 메이커로 만드는 지속가능한 미래학교' 프로젝트 공용 데이터 파일
// 보고서 원문 내용 + 알고리즘(순차·반복·선택) + 피지컬 사이트 4종 연계 + AI 윤리·SEL 데이터
// ============================================================================

/**
 * 상단 히어로 영역 핵심 성과 요약 지표
 */
export const HERO_METRICS = [
  {
    label: '참여 학생 규모',
    value: '260명',
    sub: '4~6학년 12학급 전원 참여',
    accent: 'emerald',
  },
  {
    label: '표준 프로젝트 주간',
    value: '10차시',
    sub: '학기당 1회 · 4단계 집중 운영',
    accent: 'indigo',
  },
  {
    label: '모둠 프로젝트 작품',
    value: '10점',
    sub: '4~5명 모둠 협력 제작',
    accent: 'sky',
  },
  {
    label: '성과 공유회 전시',
    value: '5점',
    sub: '11월 우수 작품 교내·외 전시',
    accent: 'amber',
  },
];

/**
 * 1. 프로그램 선정 배경 데이터 (As-Is 한계 → To-Be 해결 방향)
 */
export const BACKGROUND_PILLARS = [
  {
    id: 'ai-focus-core',
    badge: 'AI 중점학교 · 역량 고도화',
    period: 'AI·IoT 선도 → AI 중점학교',
    title: 'AI 중점학교 인프라 및 교원 역량 고도화',
    asIs: 'AI·IoT 선도학교(2023~2025)와 교구·미래체험실 운영을 통해 피지컬 컴퓨팅 장비와 교원 역량을 축적했으나, 수업이 단순 도구 사용법 익히기에 머무르는 한계가 있었음',
    toBe: '축적된 AI·피지컬 컴퓨팅 역량을 AI 중점학교 핵심 교육과정으로 확장하여 학생 스스로 실생활 문제를 해결하는 융합 수업 구현',
  },
  {
    id: 'curriculum-2022',
    badge: '2022 개정 교육과정 연계',
    period: '디지털 소양 & 학교자율시간',
    title: '배우는 대상에서 문제 해결 도구로의 AI 전환',
    asIs: '지식 전달 중심의 분절된 정보 수업으로는 2022 개정 교육과정이 강조하는 디지털 소양과 창의적 문제 해결력 함양에 한계가 존재함',
    toBe: '학교자율시간 도입과 연계하여 AI를 배우는 대상에서 실생활 문제를 해결하는 도구로 전환하는 AI 중점학교 프로젝트형 학습 모델 정립',
  },
  {
    id: 'innovation-sdgs',
    badge: '학생 주도 · 지속가능성',
    period: '혁신학교(2017년 지정~)',
    title: '혁신학교 문화 기반의 SDGs AI 실천 프로젝트',
    asIs: '환경·에너지 교육이 일회성 캠페인이나 이론 학습으로 끝나 학생들의 지속적인 실천 의지로 이어지기 어려웠음',
    toBe: '혁신학교의 학생 주도 문화를 바탕으로 지속가능발전목표(SDGs)와 연계해 학교·지역의 실제 문제를 AI와 피지컬 컴퓨팅으로 직접 해결',
  },
];

/**
 * 2. 운영 개요 4대 영역 데이터
 */
export const OVERVIEW_ITEMS = [
  {
    key: 'target',
    title: '대상 및 시기',
    summary: '4~6학년 12학급 260명 · 학기당 1회(10차시 내외)',
    details: [
      '서울문백초등학교 4~6학년 전체 12학급, 총 260명 학생 참여',
      '학기당 1회 AI 프로젝트 주간(10차시 내외) 집중 편성 및 운영',
      '11월 AI 중점학교 성과 공유회를 통해 학년별 우수 작품 전시 및 확산',
    ],
  },
  {
    key: 'curriculum',
    title: '교육과정 연계',
    summary: '학교자율시간 + 실과(정보) + 사회·과학 재구성',
    details: [
      '학교자율시간 「피지컬 컴퓨팅 기초(10차시)」를 핵심 축으로 운영',
      '실과(정보) 프로그래밍(순차·반복·선택)·데이터 단원과 유기적 연계',
      '사회·과학 교과의 지속가능발전목표(SDGs) 및 AI 윤리·사회정서학습(SEL) 통합 재구성',
    ],
  },
  {
    key: 'resources',
    title: '장소 및 에듀테크 자원',
    summary: 'AI 중점학교 미래체험실 + AI·피지컬 컴퓨팅 플랫폼',
    details: [
      '전용 공간: 본교 미래체험실 (AI 중점학교 전용 융합 실습 공간)',
      '하드웨어: 아이뮤즈탭, 크롬북, 피지컬 컴퓨팅 보드·센서, 햄스터S·치즈스틱·라쿤봇·포니봇',
      '소프트웨어: Teachable Machine, 엔트리 AI 블록, sen스쿨 연계 서울시교육청 AI 서비스, 자체 웹 플랫폼(aiclass·robot·scibot·cpm·ponybot)',
    ],
  },
  {
    key: 'operation',
    title: '운영 및 지도 방식',
    summary: '4~5명 모둠 협력 + 담임·정보교사 협력 지도 + AI 동아리 심화',
    details: [
      '4~5명 모둠 단위 협력 프로젝트(SEL 기반 역할 분담 및 상호 피드백)',
      '담임교사 주도 수업 + 정보 담당 교사 협력 지도(Co-teaching)',
      '「AI 중점학교 크리에이터 동아리」 활동과 연계한 심화 작품 제작',
    ],
  },
];

/**
 * [그림 8] 학교 특색 사업 운영 도식 데이터
 */
export const OPERATION_DIAGRAM_DATA = {
  foundation: [
    {
      id: 'f-aifocus',
      label: 'AI 중점학교 (핵심 거점)',
      desc: '남부 AI 중점학교 거점 역할 수행, 미래체험실·피지컬 컴퓨팅 교구 대여 및 교원학습공동체 확산 주도',
    },
    {
      id: 'f-aiiot',
      label: 'AI·IoT 선도학교 (2023~2025)',
      desc: '아이뮤즈탭, 크롬북, Teachable Machine, 엔트리 AI 블록, sen스쿨 연계 AI 서비스 및 피지컬 웹 플랫폼 활용 역량 축적',
    },
    {
      id: 'f-innovation',
      label: '혁신학교 (2017~)',
      desc: '학생 주도 프로젝트 문화, 사회정서학습(SEL) 협력 배움, 담임·정보 담당 교사 협력 수업 기반',
    },
  ],
  curriculum: [
    {
      id: 'c-auto',
      label: '학교자율시간',
      sub: '피지컬 컴퓨팅 기초 (10차시)',
      desc: '프로젝트 주간 운영의 중심 시간표로, 햄스터S·센서·포니봇 등 하드웨어 제어와 AI 연동을 체계적으로 학습합니다.',
    },
    {
      id: 'c-info',
      label: '실과(정보)',
      sub: '알고리즘(순차·반복·선택) · 데이터',
      desc: '순차·반복·선택 구조 설계, Teachable Machine 데이터 학습, 엔트리 AI 블록 코딩 및 AI 윤리를 연계합니다.',
    },
    {
      id: 'c-sdgs',
      label: '사회 · 과학 · 도덕(SEL)',
      sub: 'SDGs 환경 · 에너지 · 공감 협업',
      desc: 'SDGs 17개 목표로 학교·마을 문제를 탐구하고, SciBot 측정 실험과 사회정서학습(공감·협업·책임)을 통합합니다.',
    },
  ],
  process: [
    { step: '1단계', title: '문제 인식', hours: '2차시', sheet: '활동지 1' },
    { step: '2단계', title: '솔루션 설계', hours: '2차시', sheet: '활동지 2' },
    { step: '3단계', title: '제작·실행', hours: '4차시', sheet: '활동지 3' },
    { step: '4단계', title: '발표·공유', hours: '2차시', sheet: '활동지 4' },
  ],
  outcomes: [
    {
      id: 'o-club',
      label: 'AI 중점학교 크리에이터 동아리',
      desc: '정규 프로젝트에서 도출된 우수 아이디어를 CPM·포니봇 등으로 심화 제작하여 완성도 높은 피지컬 AI 시제품으로 발전',
    },
    {
      id: 'o-showcase',
      label: 'AI 중점학교 성과 공유회 (11월)',
      desc: '모둠 프로젝트 작품 10점 중 우수 작품 5점 전시, 수업 동영상 및 운영 사례 공유',
    },
    {
      id: 'o-mentoring',
      label: "4·2학년 '삐오' 코딩 멘토링 (특색 추가)",
      desc: '4학년 선배가 언플러그드 코딩 로봇 삐오(Pio)의 1일 코딩 멘토가 되어 2학년 동생과 1:1 눈높이 코딩 미션을 함께 해결하며 나눔과 배움의 선순환을 실천하는 특색 활동',
    },
    {
      id: 'o-spread',
      label: '남부 AI 중점학교 · 타 시·도 일반화 확산',
      desc: '표준 운영 자료집 보급, 저비용 AI SW 모델 공유, 피지컬 AI 교구 대여, 남부 AI 중점학교 교원학습공동체 컨설팅 및 경기도교육청미래과학교육원 교감 대상 선도학교 방문 연수(총 5기) 운영',
    },
  ],
};

/**
 * [특색 추가 활동] 나눔과 배움이 자라는 4·2학년 '삐오(Pio)' 코딩 멘토링 데이터
 */
export const PIO_MENTORING_SPECIAL_ACTIVITY = {
  badge: 'AI 중점학교 특색 추가 활동 · 학년 연계 SW 멘토링',
  title: "나눔과 배움이 자라는 4·2학년 '삐오(Pio)' 코딩 멘토링",
  date: '2026.12.08',
  target: '4학년(멘토) × 2학년(멘티) 학년 연계 운영',
  tool: "언플러그드 코딩 로봇 '삐오(Pio)' 및 단계별 미션 활동판",
  bannerSrc: '/photos/banner_pio_mentoring.jpg',
  summary:
    "4학년 학생들이 그동안 AI 중점학교 수업에서 익힌 컴퓨팅 사고력과 로봇 코딩 역량을 바탕으로 직접 '꼬마 코딩 선생님(멘토)'이 되어, 2학년 동생(멘티)들과 1:1로 짝을 지어 언플러그드 코딩 로봇 '삐오(Pio)' 미션을 함께 해결하는 서울문백초등학교만의 따뜻한 학년 연계 특색 활동입니다.",
  phases: [
    {
      step: '1단계 · 사전 준비',
      title: '4학년 멘토 역량 강화 및 수업 시나리오 설계',
      desc: '4학년 학생들이 삐오(Pio) 로봇의 방향 버튼 명령어(앞으로 가기·회전·실행)와 활동판 미션을 스스로 탐구하고, 2학년 동생 눈높이에 맞춘 친절한 설명 방법과 배려 약속을 사전에 준비합니다.',
    },
    {
      step: '2단계 · 학생 주도 멘토링',
      title: '4학년 대표 시연 & 1:1 눈높이 삐오 코딩 실습',
      desc: "4학년 멘토가 전자칠판 앞에서 '앞으로 가기', '도넛을 꺼내 주세요' 명령어를 직접 안내한 뒤, 2학년 동생 책상 옆에 눈높이를 맞추어 앉아 '길을 찾고 코딩해 보세요', '운동장 한 바퀴를 돌아요' 순차 알고리즘 미션을 함께 수행합니다.",
    },
    {
      step: '3단계 · 나눔과 성장',
      title: '배움의 선순환 실현 및 저학년 SW 기초 연계',
      desc: '가르치는 4학년은 알고리즘 개념을 깊이 내면화하고 리더십·책임감을 기르며, 배우는 2학년은 선배의 응원 속에서 코딩에 대한 흥미와 자신감을 키워 고학년 AI 중점학교 교육과정으로 자연스럽게 이어집니다.',
    },
  ],
  highlights: [
    {
      label: '배움의 선순환 (Learning by Teaching)',
      detail: '4학년 학생이 직접 설명하고 질문에 답하며 순차·방향·디버깅 원리를 자기 언어로 완전 체화',
    },
    {
      label: '저학년 맞춤형 언플러그드 SW 교육',
      detail: '화면 없이 버튼과 활동판으로 직관적으로 조작하는 삐오(Pio) 로봇으로 2학년 컴퓨팅 사고력 기초 형성',
    },
    {
      label: '사회정서학습(SEL) 공감·배려 실천',
      detail: '동생 옆에 무릎을 꿇고 기다려 주며 격려하는 과정을 통해 관계 기술과 따뜻한 학교 공동체 문화 확산',
    },
  ],
};

/**
 * [타 시·도 일반화·확산 실적] 2026 경기도교육청미래과학교육원 교감 대상 AI·디지털 기반 교육혁신 교원 연수
 */
export const VICE_PRINCIPAL_TRAINING_DATA = {
  badge: '타 시·도 교육청 확산 실적 · AI·디지털 선도학교 방문 연수',
  title: '경기도교육청미래과학교육원 교감 대상 AI·디지털 기반 교육혁신 연수',
  officialProgramName:
    '2026 경기도교육청미래과학교육원 교감 대상 실행중심 AI·디지털 기반 교육혁신 교원 연수',
  hostOrg: '경기도교육청미래과학교육원',
  operatorOrg: '(사)한국능률협회',
  venue: '서울문백초등학교 (미래체험실 · 몰입형 교실)',
  instructor: '서울문백초등학교 교사 박찬규',
  lectureTopic: '디지털 대전환과 미래 교육의 변화',
  courseTitle: 'AI·디지털 선도학교 방문 - 디지털 기반 학교 비전 수립과 교육혁신 전략 설계',
  totalSessions: '총 5기 (1기~5기, 회당 2시간 · 13:00~15:00)',
  welcomePhotoSrc: '/photos/photo_20_viceprincipal_welcome.jpg',
  lecturePhotoSrc: '/photos/photo_21_viceprincipal_lecture.jpg',
  summary:
    '서울문백초등학교의 AI 중점학교 운영 노하우와 미래형 교실 인프라를 타 시·도 학교 관리자들에게 확산한 대표 일반화 사례입니다. 2026년 9월부터 11월까지 총 5기에 걸쳐 경기도 교감단을 초청해 AI·융합교육 혁신 비전 특강과 공간·수업 사례를 공유했습니다.',
  sessions: [
    { cohort: '1기', date: '2026.09.09.(수)', time: '13:00~15:00', featured: false },
    { cohort: '2기', date: '2026.09.30.(수)', time: '13:00~15:00', featured: false },
    { cohort: '3기', date: '2026.10.14.(수)', time: '13:00~15:00', featured: true },
    { cohort: '4기', date: '2026.10.28.(수)', time: '13:00~15:00', featured: false },
    { cohort: '5기', date: '2026.11.11.(수)', time: '13:00~15:00', featured: false },
  ],
  highlights: [
    {
      label: '타 시·도 교육청으로의 모델 확산',
      detail: '서울시교육청 AI 중점학교 우수 운영 모델을 경기도 초·중등 교감단 대상 5회 연속 선도학교 방문 연수로 확산',
    },
    {
      label: '학교 비전 수립 & 미래공간 참관',
      detail: '3면 파노라마 몰입형 교실 환영 안내와 AI·SW 미래체험실 현장 탐방, 서울문백초 AI·융합교육 혁신 비전 사례 발표 연계',
    },
    {
      label: '실행중심 교육혁신 전략 설계',
      detail: '4단계 SDGs 프로젝트, 피지컬 AI 교구 운영, 교원학습공동체 활성화 등 단위학교에 바로 적용할 수 있는 경영 전략 공유',
    },
  ],
};

/**
 * 3. 4단계 10차시 표준 운영 모델 상세 데이터
 */
export const CURRICULUM_STEPS = [
  {
    step: 1,
    title: '문제 인식',
    hours: '2차시',
    worksheetId: 'sheet1',
    worksheetName: '활동지 1: SDGs 문제 발견 카드',
    color: 'emerald',
    goal: 'SDGs 17개 목표를 이해하고, SciBot 측정·현장 관찰·설문 데이터로 학교와 마을의 환경·에너지 문제를 발견합니다.',
    activities: [
      'SDGs 17개 지속가능발전목표 탐색 및 학교생활 속 불편·환경 문제 연결하기',
      'SciBot(온도·빛·소리·거리 그래프) 측정과 교실·분리수거장 관찰·설문으로 객관적 데이터 수집',
      '사회정서학습(사회적 인식): 문제로 어려움을 겪는 사람·생태계 입장에서 공감하며 핵심 문제 1가지 선정',
    ],
    tools: ['SDGs 17 목표 카드', 'kfcman.link/scibot', '아이뮤즈탭·크롬북(관찰·설문)', '활동지 1'],
    algorithmFocus: '문제 분해 & 데이터 관찰(입력값 정의)',
    ethicsSelFocus: 'SEL 사회적 인식(공감 인터뷰) · 설문 개인정보 익명화',
  },
  {
    step: 2,
    title: '솔루션 설계',
    hours: '2차시',
    worksheetId: 'sheet2',
    worksheetName: '활동지 2: AI 문제해결 설계도',
    color: 'sky',
    goal: '문제-원인-해결 구조를 정리하고, 순차·반복·선택 알고리즘과 AI 모델·센서·출력 장치를 연결한 설계도를 작성합니다.',
    activities: [
      '문제의 원인을 분석하고 AI 모델 유형(이미지 분류 vs 소리 분류) 및 센서 선정',
      '순차(작업 순서) · 반복(계속 감지) · 선택(만약 ~라면) 알고리즘 흐름도 구체화',
      'AI 윤리 사전 점검: 학습 데이터 편향 방지 계획 및 초상권·목소리 동의 약속 수립',
    ],
    tools: ['sen스쿨 연계 서울시교육청 AI 서비스', 'kfcman.link/cpm', '활동지 2'],
    algorithmFocus: '순차 · 반복 · 선택 구조로 해결 절차 설계',
    ethicsSelFocus: 'AI 윤리(편향 예방·동의) · SEL 책임 있는 의사결정',
  },
  {
    step: 3,
    title: '제작 및 실행',
    hours: '4차시',
    worksheetId: 'sheet3',
    worksheetName: '활동지 3: 제작·개선 기록지',
    color: 'indigo',
    goal: 'Teachable Machine으로 데이터를 학습시킨 뒤 엔트리·피지컬 보드(햄스터S·포니봇 등)와 연동해 시제품을 제작하고 반복 개선합니다.',
    activities: [
      'Teachable Machine에서 다양한 조건(각도·조명·배경)의 학습 데이터 수집 및 모델 학습',
      '엔트리 AI 블록과 피지컬 컴퓨팅 보드·센서(또는 robot·ponybot 플랫폼)를 연동하여 알고리즘 구현',
      '시제품 테스트 → 오작동 원인 분석 → 데이터 보강·조건값 수정 과정을 기록하며 개선',
    ],
    tools: ['Teachable Machine', '엔트리 AI 블록', 'kfcman.link/robot · ponybot', '활동지 3'],
    algorithmFocus: '알고리즘 코딩 구현 및 조건(임계치) 디버깅',
    ethicsSelFocus: 'SEL 자기관리(실패 극복·끈기) · 데이터 공정성 검증',
  },
  {
    step: 4,
    title: '발표 및 공유',
    hours: '2차시',
    worksheetId: 'sheet4',
    worksheetName: '활동지 4: 발표 및 성찰지',
    color: 'amber',
    goal: '학급 발표회에서 작품을 시연하고, 동료·자기 평가와 성찰을 거쳐 우수 작품을 11월 성과 공유회에 전시합니다.',
    activities: [
      '모둠별 시제품 작동 시연(순차·반복·선택 작동 원리와 AI 한계 설명 포함)',
      '4개 영역(문제 정의·AI 활용·협업·발표) 과정 중심 평가 및 따뜻한 동료 피드백 나누기',
      '나의 감정·협업·SDGs 실천 다짐 성찰 및 우수 작품 5점 성과 공유회(11월) 전시',
    ],
    tools: ['시제품 시연 부스', '과정 중심 평가 루브릭', '활동지 4'],
    algorithmFocus: '알고리즘 작동 원리 설명 및 일반화 아이디어 제안',
    ethicsSelFocus: 'SEL 자기인식·관계 기술(따뜻한 피드백·실천 다짐)',
  },
];

/**
 * 4. SDGs 17개 목표 데이터
 */
export const SDGS_GOALS = [
  { id: 1, name: '빈곤 퇴치', color: '#E5243B', schoolExample: '나눔 장터 물품 AI 분류 및 기부 현황 안내 보드 만들기' },
  { id: 2, name: '기아 종식', color: '#DDA63A', schoolExample: '급식 잔반량 인식 알림으로 음식물 쓰레기 줄이기' },
  { id: 3, name: '건강과 웰빙', color: '#4C9F38', schoolExample: 'SciBot 소리·온도 센서 기반 교실 소음·환기 알림 장치' },
  { id: 4, name: '양질의 교육', color: '#C5192D', schoolExample: '시각·청각 보조 AI 안내 도우미 제작' },
  { id: 5, name: '성평등', color: '#FF3A21', schoolExample: '모두가 존중받는 교실 언어 습관 소리 감지 알림' },
  { id: 6, name: '깨끗한 물과 위생', color: '#26BDE2', schoolExample: '화장실 수도꼭지 물 잠금 알림 및 절수 모니터링' },
  { id: 7, name: '모두를 위한 깨끗한 에너지', color: '#FCC30B', schoolExample: '교실 전력 사용을 알려 주는 에너지 모니터링 장치 (대표 작품)' },
  { id: 8, name: '양질의 일자리와 경제성장', color: '#A21942', schoolExample: 'CPM 햄스터·라쿤봇 연계 스마트 물류·재고 확인 시스템' },
  { id: 9, name: '산업, 혁신과 사회기반시설', color: '#FD6925', schoolExample: '포니봇 메카넘휠 기반 안전한 학교 복도 자율 순찰 로봇' },
  { id: 10, name: '불평등 감소', color: '#DD1367', schoolExample: '다문화 친구를 위한 AI 그림·음성 번역 도우미' },
  { id: 11, name: '지속가능한 도시와 공동체', color: '#FD9D24', schoolExample: '학교 앞 횡단보도 안전 지킴이 AI 경고 시스템' },
  { id: 12, name: '지속가능한 소비와 생산', color: '#BF8B2E', schoolExample: '쓰레기 종류를 인식하는 스마트 분리수거함 (대표 작품)' },
  { id: 13, name: '기후변화 대응', color: '#3F7E44', schoolExample: '교실 냉난방 적정 온도 유지 및 문 열림 경고 장치' },
  { id: 14, name: '해양생태계 보전', color: '#0A97D9', schoolExample: '플라스틱 병뚜껑·비닐 분리 배출 AI 인식 캠페인' },
  { id: 15, name: '육상생태계 보전', color: '#56C02B', schoolExample: '토양 수분을 감지해 물을 주는 스마트 화분 (대표 작품)' },
  { id: 16, name: '평화, 정의와 제도', color: '#00689D', schoolExample: '모두의 의견이 공평하게 모이는 학급 회의 타이머·투표기' },
  { id: 17, name: '지구촌 협력', color: '#19486A', schoolExample: '우리 반 SDGs 실천 인증 및 관내 학교 사례 공유 보드' },
];

/**
 * 5. SDGs 주제 × 알고리즘(순차·반복·선택) 구체적 연계 활동 데이터
 * 사용자가 각 미션을 선택해 순차/반복/선택 블록이 어떻게 작동하는지 단계별로 실행해 볼 수 있습니다.
 */
export const ALGORITHM_SDGS_ACTIVITIES = [
  {
    id: 'algo-recycle',
    sdgBadge: 'SDG 12 · 지속가능한 소비와 생산',
    sdgColor: '#BF8B2E',
    title: '스마트 분리수거함 알고리즘',
    summary: '쓰레기를 카메라에 비추면 AI가 재질을 분류하고, 조건에 맞는 분리수거함 뚜껑을 자동으로 열어주는 활동입니다.',
    linkedSite: 'Teachable Machine + 엔트리 AI + kfcman.link/cpm(라쿤봇 분류)',
    concepts: {
      sequence: '① 물체 감지 → ② 카메라 촬영 → ③ Teachable Machine 분류 → ④ 결과 화면 안내 → ⑤ 모터 열기·닫기 순서대로 실행',
      loop: '분리수거함이 켜져 있는 동안 [계속 반복하기]로 초음파 센서가 새 쓰레기 접근을 끊임없이 감지',
      selection: '[만약] 플라스틱 신뢰도 ≥ 85%이면 플라스틱 뚜껑 열기, [아니면 만약] 캔이면 캔 뚜껑 열기, [그 외] 다시 확인 안내음 울리기',
    },
    blocks: [
      { type: 'loop', label: '반복', code: '계속 반복하기 (전원이 켜져 있는 동안 대기)' },
      { type: 'selection', label: '선택', code: '만약 [초음파 거리 < 15cm] 라면 쓰레기 인식 시작' },
      { type: 'sequence', label: '순차', code: '1) 카메라로 물체 촬영 → 2) Teachable Machine AI 모델 분석' },
      { type: 'selection', label: '선택', code: '만약 [분류 = 플라스틱 AND 신뢰도 ≥ 85%] → 1번 서보모터 90° 열기' },
      { type: 'selection', label: '선택', code: '아니면 만약 [분류 = 캔 AND 신뢰도 ≥ 85%] → 2번 서보모터 90° 열기' },
      { type: 'selection', label: '선택', code: '그 외(불확실함) → 노란 LED 점등 & "다시 가까이 비춰주세요" 음성 안내' },
      { type: 'sequence', label: '순차', code: '3) 3초 대기 후 뚜껑 닫기 → 4) 분리배출 횟수 +1 누적 기록' },
    ],
  },
  {
    id: 'algo-plant',
    sdgBadge: 'SDG 15 · 육상생태계 보전',
    sdgColor: '#56C02B',
    title: '스마트 자동 급수 화분 알고리즘',
    summary: '교실 화분의 흙 속 수분을 주기적으로 측정해 식물이 목마를 때만 알맞은 양의 물을 자동으로 주는 활동입니다.',
    linkedSite: '피지컬 보드(토양 수분 센서) + kfcman.link/scibot(센서 그래프 분석)',
    concepts: {
      sequence: '① 토양 수분 센서값 읽기 → ② 백분율(%) 변환 → ③ 현재 상태 OLED 표시 → ④ 펌프·LED 제어 순서 실행',
      loop: '[10분마다 반복하기]로 방과 후나 주말에도 식물의 토양 수분 상태를 스스로 점검',
      selection: '[만약] 수분 < 30%이면 워터펌프 3초 작동(건조), [30~70%]이면 초록 LED(적정), [70% 초과]이면 급수 중지(과습 경고)',
    },
    blocks: [
      { type: 'loop', label: '반복', code: '계속 반복하기 (10분 간격 타이머 측정)' },
      { type: 'sequence', label: '순차', code: '1) 토양 수분 센서 아날로그 값 읽기 → 2) 0~100% 값으로 변환' },
      { type: 'selection', label: '선택', code: '만약 [수분 < 30%] → 빨간 LED 켜기 + 워터펌프 3초 작동 ("물 주는 중")' },
      { type: 'selection', label: '선택', code: '아니면 만약 [수분 ≤ 70%] → 초록 LED 켜기 + 워터펌프 정지 ("건강해요")' },
      { type: 'selection', label: '선택', code: '그 외 [수분 > 70%] → 파란 LED 점멸 ("물이 너무 많아요! 환기 필요")' },
      { type: 'sequence', label: '순차', code: '3) 측정 시각과 수분 값을 그래프 기록지에 저장 → 4) 다음 측정 대기' },
    ],
  },
  {
    id: 'algo-energy',
    sdgBadge: 'SDG 7 · 깨끗한 에너지 / SDG 13 · 기후변화 대응',
    sdgColor: '#FCC30B',
    title: '교실 에너지 모니터링 장치 알고리즘',
    summary: '빈 교실에 켜진 전등·에어컨을 감지하고 실시간 소비전력과 탄소 배출 등급을 알려 절전을 유도하는 활동입니다.',
    linkedSite: 'kfcman.link/scibot(조도·온도 측정) + kfcman.link/robot(햄스터S 밝기·경고음)',
    concepts: {
      sequence: '① 조도·움직임·전력 값 수집 → ② 예상 소비전력(W) 및 탄소량 계산 → ③ 신호등 LED 등급 표시 순서 실행',
      loop: '쉬는 시간과 방과 후 동안 [1초마다 계속 반복]하며 교실 전력 낭비 여부를 실시간 모니터링',
      selection: '[만약] 교실에 사람이 없고 조도가 높으면 절전 경고음 울리기, [전력 ≥ 1,500W]이면 적색 경고 LED 표시',
    },
    blocks: [
      { type: 'loop', label: '반복', code: '계속 반복하기 (1초마다 교실 에너지 상태 감시)' },
      { type: 'sequence', label: '순차', code: '1) 조도·온도·움직임 센서 값 읽기 → 2) 현재 소비전력(W) 합산' },
      { type: 'selection', label: '선택', code: '만약 [움직임 = 없음 AND 밝기 > 기준값] → "빈 교실 불을 꺼주세요!" 경고음' },
      { type: 'selection', label: '선택', code: '만약 [소비전력 ≥ 1,500W] → 적색 경고 LED 점등 (냉난방·전자기기 점검)' },
      { type: 'selection', label: '선택', code: '아니면 만약 [소비전력 ≥ 700W] → 황색 주의 LED 점등 (보통 사용)' },
      { type: 'selection', label: '선택', code: '그 외 [소비전력 < 700W] → 녹색 양호 LED 점등 ("절전 우수 교실!")' },
      { type: 'sequence', label: '순차', code: '3) 오늘 절약한 전력량과 CO₂ 감축량을 학급 보드에 업데이트' },
    ],
  },
  {
    id: 'algo-patrol',
    sdgBadge: 'SDG 11 · 지속가능한 도시와 공동체 / SDG 3 · 건강',
    sdgColor: '#FD9D24',
    title: 'AI 자율 순찰 · 안전 지킴이 로봇 알고리즘',
    summary: '포니봇·햄스터S 로봇이 학교 복도나 지정 좌표를 순찰하며 소음·장애물·안전 표지판을 인식해 안내하는 심화 활동입니다.',
    linkedSite: 'kfcman.link/ponybot(메카넘휠 AI 비전) + kfcman.link/cpm(좌표 이동)',
    concepts: {
      sequence: '① 출발 좌표(1,1) 초기화 → ② 순찰 구역 이동 → ③ 센서/AI 비전 촬영 → ④ 안내 방송 → ⑤ 복귀 순서 실행',
      loop: '[지정된 4개 순찰 지점을 모두 방문할 때까지 반복하기] + 이동 중 장애물 감지 반복',
      selection: '[만약] 초음파 거리에 장애물 감지 시 메카넘휠 옆으로 회피, [만약] AI가 "뛰는 학생/위험 표지" 인식 시 안전 안내 표시',
    },
    blocks: [
      { type: 'sequence', label: '순차', code: '1) 로봇 출발 위치 (1,1) 설정 및 OLED에 "SDGs 안전 순찰 시작" 표시' },
      { type: 'loop', label: '반복', code: '4회 반복하기 (교실 → 복도 → 분리수거장 → 화단 순찰 구역 이동)' },
      { type: 'selection', label: '선택', code: '만약 [초음파 거리 < 20cm] → 정지 후 메카넘휠 우측 평행 이동으로 안전 회피' },
      { type: 'sequence', label: '순차', code: '2) 도착 지점에서 웹 AI 비전 또는 소리 센서로 환경 상태 확인' },
      { type: 'selection', label: '선택', code: '만약 [위험 요소 또는 고소음 감지] → 경고 멜로디 + OLED 안전 메시지 출력' },
      { type: 'sequence', label: '순차', code: '3) 순찰 완료 후 출발지 복귀 및 점검 결과 보고' },
    ],
  },
];

/**
 * 6. 기존 피지컬 컴퓨팅 사이트 4종 연계 활동 데이터
 */
export const PHYSICAL_SITES_LINKS = [
  {
    id: 'site-aiclass',
    name: '서울문백초등학교 AI융합교실',
    shortUrl: 'kfcman.link/aiclass',
    url: 'https://kfcman.link/aiclass/',
    badge: 'AI 중점학교 대표 허브 · 전 단계',
    accent: 'indigo',
    hardware: '서울문백초 AI융합교실 웹 플랫폼 · 학년별 AI 수업 콘텐츠 · 태블릿/PC',
    description:
      '서울문백초등학교 AI 중점학교의 핵심 AI 융합 수업·체험·자료 허브 플랫폼입니다. SDGs 프로젝트 주간과 정규 실과·창체·학교자율시간 수업을 유기적으로 연결해 활용할 수 있습니다.',
    sdgsActivities: [
      {
        title: '[SDGs 전 단계 · AI 융합 허브] 학년별 AI 문제해결 수업 연계',
        detail: '서울문백초 AI융합교실의 학년별 체험·수업 자료로 기초 개념을 익힌 뒤, 본 사이트의 4단계 SDGs 프로젝트와 학급운영실로 확장 운영',
      },
      {
        title: '[알고리즘·AI 윤리·SEL] 교실 현장형 AI 리터러시 탐구',
        detail: '디지털 리터러시·AI 윤리·순차·반복·선택 사고력 활동을 AI융합교실 콘텐츠와 연계하여 교사·학생이 함께 탐구',
      },
    ],
    algorithmTags: ['AI융합수업', 'SDGs연계허브', 'AI리터러시'],
  },
  {
    id: 'site-robot',
    name: '햄스터S 웹 코딩 플랫폼',
    shortUrl: 'kfcman.link/robot',
    url: 'https://kfcman.link/robot',
    badge: '피지컬 기초 · 1~3단계',
    accent: 'emerald',
    hardware: '햄스터S 로봇 (근접·바닥·밝기·가속도 센서, LED, 버저, 바퀴)',
    description:
      '별도 복잡한 설치 없이 웹 브라우저에서 햄스터S 로봇을 블록 코딩으로 제어하며 센서 입력과 출력 장치(LED·소리·움직임)의 원리를 익히는 기초 플랫폼입니다.',
    sdgsActivities: [
      {
        title: '[SDG 7 · 선택] 교실 자동 절전 빛 감지 도우미',
        detail: '햄스터S 밝기 센서 값이 기준치 이하로 어두워질 때만 양쪽 LED를 켜고, 밝아지면 자동으로 끄는 선택 구조 실습',
      },
      {
        title: '[SDG 12 · 반복/선택] 분리수거장 접근 안내 로봇',
        detail: '근접 센서로 친구가 다가오는지 계속 반복 감지하다가, 가까이 오면 "라벨을 떼고 버려주세요!" 안내 멜로디 출력',
      },
    ],
    algorithmTags: ['순차 제어', '센서 반복 감지', '임계값 선택 조건'],
  },
  {
    id: 'site-scibot',
    name: 'SciBot 우리 반 과학실험실',
    shortUrl: 'kfcman.link/scibot',
    url: 'https://kfcman.link/scibot',
    badge: '데이터 측정 · 1단계 & 3단계',
    accent: 'sky',
    hardware: '햄스터S · 치즈스틱 센서 + 실시간 그래프 (시뮬레이션 & 실물 브리지)',
    description:
      '온도·빛·소리·거리 센서 값을 실시간 그래프로 측정하고 탐구하는 지능형 과학교실 플랫폼입니다. 실물 교구가 없어도 가상 시뮬레이션으로 1단계 데이터 수집 수업이 가능합니다.',
    sdgsActivities: [
      {
        title: '[SDG 7·13 · 문제 인식 데이터 수집] 교실 온도·조도 일일 그래프 탐구',
        detail: '아침·점심·오후 교실의 빛과 온도 변화를 SciBot 그래프로 기록해 에너지가 낭비되는 시간대를 객관적 데이터로 발견',
      },
      {
        title: '[SDG 3 · 조건 임계치 설정] 우리 반 적정 소음 기준값 찾기',
        detail: '평소 수업 시간과 시끄러운 시간의 소리 센서 값을 그래프로 비교하여, 알림 장치가 작동할 정확한 선택 조건(예: 70 이상) 결정',
      },
    ],
    algorithmTags: ['실시간 반복 측정', '데이터 시각화', '조건 임계치 도출'],
  },
  {
    id: 'site-cpm',
    name: 'CPM 좌표 이동 · 스마트 팩토리',
    shortUrl: 'kfcman.link/cpm',
    url: 'https://kfcman.link/cpm',
    badge: '알고리즘 심화 · 2~3단계',
    accent: 'indigo',
    hardware: 'CPM 격자 맵 (1,1)~(5,4) · 햄스터 AGV + 라쿤봇(4축 로봇팔·컨베이어)',
    description:
      'Change Position Map(CPM) 좌표 위에서 햄스터 로봇이 물품을 이송하고, 라쿤봇(4축 로봇팔)과 컨베이어가 물품을 자동 분류하는 미니 스마트 팩토리 알고리즘 학습 플랫폼입니다.',
    sdgsActivities: [
      {
        title: '[SDG 12 · 순차/반복] 재활용품 무인 이송(AGV) 최단 경로',
        detail: '햄스터 로봇이 교실 수거 구역(1,1)에서 컨베이어 입구(5,1)까지 반복 구조와 함수를 사용해 효율적으로 이동하는 경로 설계',
      },
      {
        title: '[SDG 8·12 · 선택/함수] 라쿤봇 스마트 분리수거 스테이션',
        detail: '컨베이어 센서가 물품 도착을 감지하면 정지한 뒤, 재질 조건에 따라 라쿤봇이 지정 위치(구역1/구역2)로 자동 분류하는 협동 공정 구현',
      },
    ],
    algorithmTags: ['좌표 순차 이동', '반복·함수 추상화', '다중 로봇 협동'],
  },
  {
    id: 'site-ponybot',
    name: '포니봇(Ponybot) 피지컬 AI 자율주행',
    shortUrl: 'kfcman.link/ponybot',
    url: 'https://kfcman.link/ponybot',
    badge: 'AI 비전 심화 · 3단계 & 동아리',
    accent: 'amber',
    hardware: '마이크로비트 V2 + 메카넘휠 + 초음파·컬러·라인센서 + OLED + 웹 AI',
    description:
      '전방위 이동이 가능한 메카넘휠과 다양한 센서, 웹 AI 비전 인식을 결합한 피지컬 AI 로봇 실습 플랫폼으로, AI 중점학교 크리에이터 동아리 심화 작품 제작에 최적화되어 있습니다.',
    sdgsActivities: [
      {
        title: '[SDG 12 · AI 선택/자율주행] 비전 인식 분리배출 배달 로봇',
        detail: '태블릿 웹 AI로 플라스틱·캔·종이를 인식한 뒤, 포니봇 메카넘휠이 해당 수거함 방향으로 전방위 자율 주행하여 전달',
      },
      {
        title: '[SDG 11 · 반복/장애물 회피] 학교 앞 안전 지킴이 자율 순찰',
        detail: '라인 트레이싱과 초음파 센서를 반복 감지하며 안전 구역을 순찰하고, 표지판이나 장애물을 만나면 OLED 경고 표시 후 안전 회피',
      },
    ],
    algorithmTags: ['웹 AI 비전 분류', '전방위 메카넘 제어', '복합 조건 자율주행'],
  },
];

/**
 * 7. AI 윤리(AI Ethics) 연계 활동 및 체크리스트 데이터
 */
export const AI_ETHICS_PRINCIPLES = [
  {
    id: 'ethics-fairness',
    title: '데이터 공정성과 편향 예방',
    stage: '2~3단계 연계',
    dilemma:
      '상황: 맑은 날 창가 책상 위 페트병 사진만 20장 학습시켰더니, 흐린 날이나 구겨진 페트병을 일반 쓰레기로 잘못 분류했어요!',
    solution:
      '다양한 조명(밝음/어두움), 여러 각도, 구겨진 모양·색깔이 다른 페트병 데이터를 골고루 수집해 공정한 학습 데이터셋을 만듭니다.',
    checkQuestion: '우리 모둠은 특정 조건에 치우치지 않도록 다양한 상황의 데이터를 골고루 수집했나요?',
  },
  {
    id: 'ethics-privacy',
    title: '개인정보 및 초상권·음성권 보호',
    stage: '1~3단계 연계',
    dilemma:
      '상황: 교실 소음이나 쓰레기 이미지를 촬영할 때 배경에 친구들의 얼굴이나 대화가 동의 없이 녹화·저장될 수 있어요!',
    solution:
      '설문·관찰 시 학생 실명을 쓰지 않고 익명으로 기록하며, 카메라·마이크 학습 시 주변 친구의 동의를 구하고 실습 후 원본 파일은 삭제합니다.',
    checkQuestion: '데이터 수집 전 친구들에게 동의를 구했고, 실명이나 얼굴이 노출되지 않게 보호했나요?',
  },
  {
    id: 'ethics-transparency',
    title: 'AI 한계 인식과 인간의 최종 책임',
    stage: '3~4단계 연계',
    dilemma:
      '상황: AI가 55%의 낮은 확신으로 캔을 플라스틱으로 판단했는데, 무조건 기계만 믿고 분리배출해 버리면 오히려 재활용이 망가져요!',
    solution:
      '신뢰도 기준(예: 85% 미만이면 "사람이 확인해 주세요" 안내)을 선택 구조로 넣어 AI의 실수를 사람이 보완할 수 있게 설계합니다.',
    checkQuestion: 'AI가 헷갈릴 때(신뢰도가 낮을 때) 사람이 직접 확인할 수 있는 안전장치를 넣었나요?',
  },
  {
    id: 'ethics-sustainability',
    title: '지속가능성과 공동체 배려',
    stage: '전 단계 연계',
    dilemma:
      '상황: 에너지 절약 장치를 만든다면서 불필요하게 큰 소리를 내거나, 일회용 재료를 과도하게 써서 시제품을 만들면 본래 취지에 어긋나요!',
    solution:
      '시제품 외형은 교실의 재활용 상자·우유갑을 활용하고, 친구들의 학습을 방해하지 않는 배려 깊은 알림(빛/부드러운 소리)을 선택합니다.',
    checkQuestion: '시제품 제작 시 재활용 재료를 활용하고, 학교 공동체에 불편을 주지 않도록 배려했나요?',
  },
];

/**
 * 8. 사회정서학습(SEL, CASEL 5대 역량) 연계 활동 데이터
 */
export const SEL_COMPETENCIES = [
  {
    id: 'sel-self-awareness',
    name: '자기인식 (Self-Awareness)',
    stage: '1단계 · 4단계',
    color: 'emerald',
    activityTitle: '감정 온도계 & 나의 AI 프로젝트 강점 카드',
    description:
      '학교의 분리수거장·에너지 낭비 장면을 보고 내가 느낀 감정(안타까움, 해결하고 싶은 마음)을 솔직히 표현하고, 모둠 안에서 내가 잘할 수 있는 강점(아이디어·데이터·코딩·발표)을 스스로 찾습니다.',
    prompt: '“나는 이 문제를 보았을 때 (   )한 마음이 들었고, 우리 모둠에서 (   ) 역할로 기여할 수 있어요.”',
  },
  {
    id: 'sel-social-awareness',
    name: '사회적 인식 (Social Awareness)',
    stage: '1단계 · 2단계',
    color: 'sky',
    activityTitle: 'SDGs 공감 지도 & 사용자 인터뷰',
    description:
      '분리수거를 정리하시는 분, 목마른 교실 화분, 기후위기로 어려움을 겪는 지구촌 이웃의 입장을 상상하며 "누구에게 어떤 도움이 필요한가?"를 공감적으로 탐구합니다.',
    prompt: '“우리가 만든 AI 문제해결 작품이 가장 먼저 미소 짓게 할 사람(또는 생명)은 누구인가요?”',
  },
  {
    id: 'sel-relationship',
    name: '관계 기술 (Relationship Skills)',
    stage: '전 단계 (모둠 협력)',
    color: 'indigo',
    activityTitle: '모둠 협력 약속 & 따뜻한 피드백 대화법',
    description:
      '4~5명 모둠 활동 중 의견이 부딪힐 때 비난 대신 "나는 ~하면 더 좋을 것 같아(나-전달법)"를 사용하고, 4단계 발표회에서는 친구 작품의 좋은 점 2가지 + 발전 제안 1가지를 나눕니다.',
    prompt: '“네 아이디어에서 ~한 점이 정말 인상 깊었어! 여기에 ~을 더하면 더 멋질 것 같아.”',
  },
  {
    id: 'sel-self-management',
    name: '자기관리 (Self-Management)',
    stage: '3단계 제작·개선',
    color: 'violet',
    activityTitle: '실패를 성장으로 바꾸는 디버깅 마음 챙김',
    description:
      '센서가 작동하지 않거나 AI가 오분류할 때 짜증이나 포기를 느끼는 마음을 알아차리고, 잠깐 숨 고르기 후 [활동지 3: 제작·개선 기록지]에 실패 원인을 분석하며 끈기 있게 재도전합니다.',
    prompt: '“오류는 실패가 아니라 더 좋은 작품을 만들기 위한 힌트! 다음 테스트에서는 (   )을 바꿔 보자.”',
  },
  {
    id: 'sel-decision',
    name: '책임 있는 의사결정 (Responsible Decision-Making)',
    stage: '2단계 · 4단계',
    color: 'amber',
    activityTitle: '윤리적 선택 & SDGs 생활 실천 서약',
    description:
      '우리 작품이 안전·개인정보·환경 기준을 지키는지 스스로 점검하고, 프로젝트가 끝난 뒤에도 일상에서 실천할 나만의 작은 SDGs 약속(전등 끄기, 라벨 떼기 등)을 결정합니다.',
    prompt: '“AI 중점학교 프로젝트 이후, 나는 매일 교실과 집에서 (   )을 꾸준히 실천하겠습니다.”',
  },
];

/**
 * 9. 과정 중심 평가 루브릭 4개 영역 데이터
 */
export const RUBRIC_CRITERIA = [
  {
    id: 'problem',
    area: '문제 정의',
    weight: 25,
    levels: {
      3: { label: '매우 잘함 (3점)', desc: 'SDGs 목표와 연계된 학교·마을의 실제 문제를 관찰·설문·센서 데이터에 근거해 구체적이고 공감적으로 정의함' },
      2: { label: '잘함 (2점)', desc: 'SDGs 목표와 관련된 주변의 문제를 찾고, 기본적인 관찰 내용을 바탕으로 문제 상황을 설명함' },
      1: { label: '노력 요함 (1점)', desc: '문제를 다소 막연하게 설정하였으며, 실제 관찰이나 설문 근거가 부족하여 보완이 필요함' },
    },
  },
  {
    id: 'ai',
    area: 'AI·알고리즘 활용',
    weight: 25,
    levels: {
      3: { label: '매우 잘함 (3점)', desc: '순차·반복·선택 알고리즘과 AI 모델을 윤리적으로 설계·학습시키고, 테스트 결과로 데이터와 코드를 주도적으로 개선함' },
      2: { label: '잘함 (2점)', desc: 'Teachable Machine과 엔트리 AI 블록을 활용해 기본적인 모델을 만들고 센서·출력 장치와 연동함' },
      1: { label: '노력 요함 (1점)', desc: 'AI 도구 사용이나 센서 연동 과정에서 교사의 도움이 많이 필요하며, 테스트 개선 기록이 미흡함' },
    },
  },
  {
    id: 'collab',
    area: '협업 (SEL)',
    weight: 25,
    levels: {
      3: { label: '매우 잘함 (3점)', desc: '모둠 내 역할을 책임감 있게 수행하고, 친구의 감정과 의견을 경청하며 갈등이나 제작 오류를 협력해 해결함' },
      2: { label: '잘함 (2점)', desc: '맡은 역할을 성실히 수행하고 모둠 토의 및 제작 활동에 꾸준히 참여함' },
      1: { label: '노력 요함 (1점)', desc: '모둠 활동 참여가 소극적이거나 역할 분담 및 의사소통에 어려움이 있어 지원이 필요함' },
    },
  },
  {
    id: 'presentation',
    area: '발표 및 성찰',
    weight: 25,
    levels: {
      3: { label: '매우 잘함 (3점)', desc: '문제-설계-제작-개선 과정과 AI 윤리 고려 사항을 논리적으로 시연·발표하고, 동료 피드백과 SDGs 실천 성찰을 깊이 정리함' },
      2: { label: '잘함 (2점)', desc: '작품의 작동 원리와 제작 과정을 이해하기 쉽게 발표하고, 기본적인 성찰 내용을 작성함' },
      1: { label: '노력 요함 (1점)', desc: '작품 설명이 다소 단편적이며, 제작 과정이나 SDGs 실천 성찰에 대한 표현이 부족함' },
    },
  },
];

/**
 * 10. 운영 성과 기본 예시 수치 (선생님이 화면에서 직접 수정·저장 가능)
 */
export const DEFAULT_RESULTS_DATA = {
  isSample: true,
  participants: 260,
  totalProjects: 10,
  exhibitedProjects: 5,
  literacyMarch: 71.5,
  literacyOctober: 84.8,
  grade5JulyScore: 81.2,
  grade5JulyNote: '5학년 본검사(7월) 결과: AI 개념 이해·데이터 활용 및 윤리 인식 영역 우수',
  surveyCount: 248,
  efficacyPre: 54.0,
  efficacyPost: 89.5,
  satisfaction: 93.2,
};

/**
 * 11. 서울문백초등학교 AI 중점학교 학급운영실 기본 현황 데이터
 * - 로그인 없이 방문하는 학부모·교원·심사위원에게 2026년 현재 운영 중인
 *   6대 활동 주제별 학급 현황을 기본으로 보여주고,
 *   Upstash Redis에 실시간으로 새로 개설·제출되는 데이터와 자동 합산됩니다.
 */
export const DEFAULT_PORTAL_CLASSROOMS = [
  {
    id: 'base-munbaek-1',
    className: '4학년 3반 (공개수업 · SDGs)',
    activityType: '1단계: SDGs 문제 발견 카드 (관찰·설문·SciBot)',
    linkedPlatform: 'kfcman.link/scibot (센서 측정·그래프)',
    isOpen: true,
    createdAt: '2026-06-09T09:00:00.000Z',
    submissionCount: 22,
    isDefaultSeed: true,
  },
  {
    id: 'base-munbaek-2',
    className: '5학년 1반 (알고리즘 아이디어 설계)',
    activityType: '2단계: AI 문제해결 설계도 (순차·반복·선택 알고리즘)',
    linkedPlatform: 'sen스쿨 연계 서울시교육청 AI 서비스',
    isOpen: true,
    createdAt: '2026-07-07T09:00:00.000Z',
    submissionCount: 24,
    isDefaultSeed: true,
  },
  {
    id: 'base-munbaek-3',
    className: '5학년 2반 (AI 시제품 제작·개선)',
    activityType: '3단계: 제작·개선 기록지 (Teachable Machine·엔트리)',
    linkedPlatform: 'Teachable Machine + 엔트리 AI 블록',
    isOpen: true,
    createdAt: '2026-09-11T09:00:00.000Z',
    submissionCount: 25,
    isDefaultSeed: true,
  },
  {
    id: 'base-munbaek-4',
    className: '6학년 1반 (성과 공유 · 성찰)',
    activityType: '4단계: 발표 및 성찰지 (동료 평가·SDGs 다짐)',
    linkedPlatform: 'kfcman.link/robot (햄스터S 웹 코딩)',
    isOpen: true,
    createdAt: '2026-10-06T09:00:00.000Z',
    submissionCount: 21,
    isDefaultSeed: true,
  },
  {
    id: 'base-munbaek-5',
    className: 'AI 중점학교 로봇캠프반 (포니봇)',
    activityType: '피지컬 AI 연계: kfcman.link/robot · scibot · cpm · ponybot',
    linkedPlatform: 'kfcman.link/ponybot (포니봇 피지컬 AI)',
    isOpen: true,
    createdAt: '2026-11-15T09:00:00.000Z',
    submissionCount: 28,
    isDefaultSeed: true,
  },
  {
    id: 'base-munbaek-6',
    className: '6학년 2반 (AI 정보윤리 · SEL)',
    activityType: 'AI 윤리 · 사회정서학습(SEL) 실천 활동',
    linkedPlatform: 'kfcman.link/cpm (좌표·라쿤봇 스마트팩토리)',
    isOpen: false,
    createdAt: '2026-06-15T09:00:00.000Z',
    submissionCount: 23,
    isDefaultSeed: true,
  },
];

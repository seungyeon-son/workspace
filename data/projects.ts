// ─────────────────────────────────────────────
// 타입 정의
// ─────────────────────────────────────────────

export interface InsightItem {
  id: string
  label: string
  text: string
}

export interface PersonaItem {
  id: string
  name: string
  role: string
  situation: string
  needs: string
  painPoint: string
  motivation: string
  keywords: string[]
  zone: string
}

export interface CompetitorItem {
  name: string
  service: string
  limit: string
}

export interface ScreenItem {
  id: string
  name: string
  image: string
  caption: string
}

export interface QAItem {
  id: string
  status: 'pass' | 'fail' | 'pending'
  label: string
}

export interface ColorToken {
  token: string
  hex: string
  usage: string
}

export interface TypographyToken {
  token: string
  size: string
  lineHeight?: string
  weight?: string
  usage: string
}

export interface ShadowToken {
  token: string
  value: string
  usage: string
}

export interface SpacingToken {
  token: string
  value: string
  usage: string
}

export interface Step1Content {
  summary: string
  role: string
  duration: string
  tools: string[]
  type: string[]
  client: string
  keyMessage?: string
  problemStatement: string
  marketData?: Array<{ label: string; value: string; meaning: string }>
  serviceFlow?: Array<{ step: string; action: string; service: string }>
  kpi?: Array<{ item: string; target: string }>
  heroImage: string
}

export interface Step2Content {
  body: string
  competitors?: CompetitorItem[]
  personas?: PersonaItem[]
  insights: InsightItem[]
  emotionalJourney?: Array<{ stage: string; emotion: string; question: string; page: string; role: string }>
  ia?: string
  images: string[]
}

export interface Step3Content {
  concept: string
  conceptDescription: string
  principles: Array<{ keyword: string; korean: string; description: string }>
  rationale?: Array<{ brandFactor: string; uxInsight: string; designConclusion: string }>
  brandVoice?: Array<{ line: string; type: string; content: string }>
  body: string
  images: string[]
}

export interface Step4Content {
  tokens: {
    color: ColorToken[]
    typography: TypographyToken[]
    shadow?: ShadowToken[]
    spacing?: SpacingToken[]
  }
  cssVariables: string
  componentSpecs?: Array<{ item: string; value: string }>
  zoneMapping?: Array<{ zone: string; goal: string; sections: string }>
  images: string[]
}

export interface Step5Content {
  screens: ScreenItem[]
  body?: string
}

export interface Step6Content {
  body: string
  userFlows?: Array<{ name: string; steps: string[] }>
  qaItems: QAItem[]
  images: string[]
}

export interface Step {
  title: string
  subtitle: string
  content: Step1Content | Step2Content | Step3Content | Step4Content | Step5Content | Step6Content
}

export interface Project {
  id: string
  slug: string
  title: string
  subtitle: string
  thumbnail: string
  category: string
  type: string[]
  year: string
  client: string
  status: string
  order: number
  figmaUrl?: string
  steps: {
    step1: Step
    step2: Step
    step3: Step
    step4: Step
    step5: Step
    step6: Step
  }
}

// ─────────────────────────────────────────────
// 스텝 메타 (사이드바 / 프로그레스 바용)
// ─────────────────────────────────────────────

export const STEP_META = [
  { key: 'step1', label: 'Step 01', title: '프로젝트 개요',        en: 'Overview' },
  { key: 'step2', label: 'Step 02', title: '리서치 & 전략',        en: 'Research & Strategy' },
  { key: 'step3', label: 'Step 03', title: '디자인 컨셉 & 근거',   en: 'Concept & Rationale' },
  { key: 'step4', label: 'Step 04', title: '디자인 시스템 & 토큰', en: 'Design System & Tokens' },
  { key: 'step5', label: 'Step 05', title: '화면 목록',            en: 'Screen List' },
  { key: 'step6', label: 'Step 06', title: '플로우 & QA',          en: 'Flow, Guide & QA' },
] as const

// ─────────────────────────────────────────────
// 프로젝트 데이터 (Notion 실측 기반)
// ─────────────────────────────────────────────

export const initialProjects: Project[] = [

  // ── 01. UBION GCB ──────────────────────────────────────────────────────────
  {
    id: 'ubion-gcb',
    slug: 'ubion-gcb',
    title: 'UBION GCB',
    subtitle: '글로벌 학점은행제 랜딩 페이지',
    thumbnail: '/thumbnails/ubion-gcb.png',
    category: 'Landing Page / 에듀테크',
    type: ['Landing', 'Brand'],
    year: '2026',
    client: 'UBION',
    status: '5. 메인+시스템',
    order: 1,
    steps: {
      step1: {
        title: '프로젝트 개요',
        subtitle: 'Overview',
        content: {
          summary: 'UBION GCB(Global Credit Bank)는 전 세계 한국 학위 취득을 원하는 글로벌 학습자를 위한 에듀테크 랜딩 페이지입니다. 재외동포 740만명을 포함한 해외 학습자가 국내 복잡한 학점은행제를 온라인으로 완주할 수 있도록, 신뢰 기반의 "Guided Clarity" UX를 설계했습니다.',
          role: 'Lead UI/UX Designer',
          duration: '2026.01 — 2026.04',
          tools: ['Figma', 'FigJam', 'Notion'],
          type: ['Landing', 'Brand'],
          client: 'UBION',
          keyMessage: '전 세계 어디서나 한국 정규 학위를.',
          problemStatement: '기존 국내 학점은행제 플랫폼은 글로벌 접근성이 전혀 없었습니다. 본인인증 장벽, 외국어 지원 전무, 복잡한 서류 절차, 학위 취득 후 커리어 연결 부재 — 이 세 가지 한계를 동시에 해결하는 서비스가 존재하지 않았습니다.',
          marketData: [
            { label: '재외동포', value: '740만+', meaning: '해외 거주 한국인' },
            { label: '학점인정기관', value: '420개+', meaning: '국내 인가 기관 수' },
            { label: '누적 학습자', value: '60만+', meaning: '학점은행제 등록' },
            { label: '유학생 취업 희망', value: '86.5%', meaning: '한국 기업 취업 희망' },
            { label: '글로벌 학위 장벽', value: '#1', meaning: '글로벌 학습자 최대 과제' },
          ],
          serviceFlow: [
            { step: '01', action: '무료 상담 신청', service: '목표 학위 설계 + 학점 인정 분석' },
            { step: '02', action: '등록 및 준비', service: '수강 계획 수립' },
            { step: '03', action: '온라인 학습', service: '수강 신청 + 1:1 컨설턴트' },
            { step: '04', action: '학위 신청', service: '졸업 관리 + 학위 관련 지원' },
          ],
          kpi: [
            { item: '글로벌 신규 등록', target: '월 500명' },
            { item: '처리 기간', target: '7일 이내' },
            { item: '학점 취득 전환율', target: '15%+' },
            { item: '학습 완주율', target: '65%+' },
            { item: 'NPS', target: '45+' },
          ],
          heroImage: '',
        } as Step1Content,
      },
      step2: {
        title: '리서치 & 전략',
        subtitle: 'Research & Strategy',
        content: {
          body: '국내외 경쟁 서비스 분석과 3가지 타겟 페르소나 도출을 통해, UBION GCB가 점유해야 할 White Space(고 UX + 글로벌)를 확인했습니다. 감정 여정 지도를 통해 "탐색 → 등록" 구간이 핵심 이탈 포인트임을 발견하고, 이를 해소하는 3가지 핵심 기능을 우선순위화했습니다.',
          competitors: [
            { name: '국내 학점은행제 (해커스·메가)', service: '내국인 대상 학점은행제', limit: '글로벌 접근 불가 — 본인인증 장벽, 외국어 지원 전무' },
            { name: '사이버대학교 (한양·서울사이버)', service: '온라인 정규 학위 과정', limit: '물리적·비용 장벽 — 높은 등록금, 복잡한 서류 절차' },
            { name: '글로벌 MOOC (Coursera, edX)', service: '글로벌 온라인 강의', limit: '커리어 연결 부재 — 한국 정규 학위 인정 안 됨' },
            { name: 'UBION GCB', service: 'Global Gateway', limit: '글로벌 접근 × 공신력 × 커리어 — 3가지 동시 해결 (White Space)' },
          ],
          personas: [
            {
              id: 'p1',
              name: 'Career Jumper',
              role: '한국 대기업 취업 희망 직장인',
              situation: '현지 대기업(삼성, 현대 등) 취업을 위해 한국 학위가 필요한 직장인',
              needs: '한국 기업 취업을 위한 공신력 있는 학위 취득',
              painPoint: '시간적 제약 / 재직 병행 어려움 / 학위 인정 정보 부족',
              motivation: '한국 기업 입사, 가장 빠른 경로',
              keywords: ['취업비자', '대기업 지원', '커리어 전환'],
              zone: 'Zone 1 + Zone 3',
            },
            {
              id: 'p2',
              name: 'The Dreamer',
              role: '22세 파키스탄 대학 준비생',
              situation: '저렴한 한국 유학을 희망하는 Budget-Conscious 학습자',
              needs: '저렴하게 현지 수강 가능한 정규 교육',
              painPoint: '언어·경제 장벽 / 비용 구조 불명확',
              motivation: '한국을 더 가깝게, 공식 루트',
              keywords: ['장학금', '원격수업', '비용 절감'],
              zone: 'Zone 1',
            },
            {
              id: 'p3',
              name: 'Bridge Seeker',
              role: '34세 브리즈번·LA 거주 대학원 준비생',
              situation: '귀국 없이 대학원 입학 조건을 충족해야 하는 직장인',
              needs: '귀국 없이 대학원 입학 조건 충족',
              painPoint: '온라인 이수 가능 여부 불확실 / 서류 절차 복잡',
              motivation: '귀국 없이 대학원 입학 조건 충족',
              keywords: ['대학원', '스펙', '편입'],
              zone: 'Zone 3',
            },
          ],
          insights: [
            { id: 'i1', label: 'Insight 01', text: '핵심 이탈 구간: 탐색 → 등록 전환 — 영어 안내 부재 × 서류 복잡성이 주요 원인' },
            { id: 'i2', label: 'Insight 02', text: '글로벌 접근 × 공신력 × 커리어를 동시에 해결하는 경쟁자 없음 → White Space 확인' },
            { id: 'i3', label: 'Insight 03', text: '해외 서류 원스톱 가이드(Must) / 학점 자동 계산기(Can) / 실시간 처리 트래커(Should) — 3가지 핵심 기능 우선순위화' },
          ],
          emotionalJourney: [
            { stage: '인지', emotion: '호기심', question: '학점은행제? 어떻게?', page: 'Hero', role: '키메시지 임팩트' },
            { stage: '관심', emotion: '흥미', question: '내가 할 수 있을까?', page: 'Guide', role: '3단계 안내' },
            { stage: '탐색', emotion: '고민', question: '공식 인정되나?', page: 'Curriculum', role: '커리큘럼·가격 정보' },
            { stage: '신뢰', emotion: '안도', question: '믿을 수 있나?', page: 'Social Proof', role: '인가 표시·수치' },
            { stage: '결정', emotion: '설렘', question: '내 상황에 맞나?', page: 'Dashboard', role: '학점 계산기' },
            { stage: '행동', emotion: '기대', question: '어디서 시작?', page: 'CTA', role: 'CTA·예약' },
          ],
          ia: 'Zone 1 준비-Guide: Navbar → Hero → Guide(3단계) → Social Proof → Career\nZone 2 학습-Learn: Curriculum(전공 카드 4개) → Free Trial\nZone 3 관리-Manage: Interactive Dashboard(3탭) → FAQ → 1:1 상담 → Footer',
          images: [],
        } as Step2Content,
      },
      step3: {
        title: '디자인 컨셉 & 근거',
        subtitle: 'Concept & Rationale',
        content: {
          concept: 'Guided Clarity',
          conceptDescription: '명확한 길 위에서, 자신 있게 나아가다.\nGCB는 복잡한 학점은행제 절차를 글로벌 학습자가 혼자서도 완주할 수 있도록 설계된 서비스입니다. 안내됨(Guided)과 명확함(Clarity)을 핵심으로, 모든 단계에서 사용자가 "나는 지금 할 일을 알고 있다"는 느낌을 갖도록 합니다.',
          principles: [
            { keyword: 'Trustworthy', korean: '신뢰감', description: '공식적이며 믿을 수 있는 전문가 느낌. 기관의 권위를 담담하게 전달. 정량한 레이아웃 = 전문성의 시각적 증거' },
            { keyword: 'Progressive', korean: '단계별 변화함', description: '복잡한 절차를 단계적으로 쪼개어, 다음 블록으로 이동 전 사용자가 편안함. Step Indicator로 진행 상황 시각화' },
            { keyword: 'Global-Grounded', korean: '글로벌 현지감', description: '한국 도메스틱 감성을 유지하면서 세계 어느 곳에서도 접근 가능한 친근감. 다국어 친화 카피포인트' },
          ],
          rationale: [
            { brandFactor: '"Your Surest Path"', uxInsight: '길의 지도·일력·등록', designConclusion: '단계별 안내 인터페이스' },
            { brandFactor: 'Credibility First', uxInsight: '신뢰 부족·행동·체험', designConclusion: '정제된 그리드, 데이터 중심' },
            { brandFactor: 'Digital-Native UX', uxInsight: '언어·경제 장벽', designConclusion: '다국어 친화 카피포인트' },
            { brandFactor: 'Zone 3단계 구조', uxInsight: '준비→학습→관리 플로우', designConclusion: '컬러별 섹션 구분' },
          ],
          brandVoice: [
            { line: '헤드라인', type: '선언·경험', content: 'Your Surest Path to a Korean Future.' },
            { line: '가이드', type: '친밀·성화', content: '시작을 준비하는 당신을 위한 가이드' },
            { line: 'CTA', type: '진실한 약속', content: '지금 무료 컨설팅 시작하기' },
            { line: 'FAQ', type: '공감 해소', content: '궁금한 점, 한번에 해결하세요' },
          ],
          body: '"권위는 보여주고, 접근성은 말하라" — 비주얼이 절제될수록 카피의 따뜻함이 더 잘 전달됩니다. UBION은 신뢰 있는 전문가처럼 보이되, 접근 가능한 파트너처럼 느껴집니다.',
          images: [],
        } as Step3Content,
      },
      step4: {
        title: '디자인 시스템 & 토큰',
        subtitle: 'Design System & Tokens',
        content: {
          tokens: {
            color: [
              { token: '--navy-primary', hex: '#083A9B', usage: '브랜드 메인 / Hero·헤딩' },
              { token: '--teal-accent', hex: '#1FA0A1', usage: '강조·CTA 버튼' },
              { token: '--dark-bg', hex: '#0D1226', usage: 'Hero & Closing 다크 섹션' },
              { token: '--light-bg', hex: '#F4F6FA', usage: '기본 배경' },
              { token: '--teal-bg', hex: '#EDF5F5', usage: 'Zone 2 배경' },
              { token: '--gray-text', hex: '#5A6373', usage: '본문·설명 텍스트' },
              { token: '--z1', hex: '#3C8AE3', usage: 'Zone 01 준비 (Blue)' },
              { token: '--z2', hex: '#39AFB0', usage: 'Zone 02 학습 (Teal)' },
              { token: '--z3', hex: '#C9A800', usage: 'Zone 03 관리 (Gold)' },
              { token: '--z3c', hex: '#FCF8C9', usage: 'Zone 03 배경 (Cream)' },
              { token: '--t1', hex: '#0E1E2B', usage: '헤딩 (Near Black)' },
              { token: '--t2', hex: '#5A5955', usage: '본문 (Mid Gray)' },
            ],
            typography: [
              { token: 'Display', size: '56px', weight: 'Extra Bold', usage: '히어로 헤드라인' },
              { token: 'Display/lg', size: '40px', weight: 'Extra Bold', usage: "Korea's Education" },
              { token: 'H1', size: '32px', weight: 'Bold', usage: '브랜드 포지셔닝' },
              { token: 'H2', size: '24px', weight: 'Bold', usage: '핵심 차별화 포인트' },
              { token: 'Body L', size: '16px', lineHeight: '1.6', weight: 'Regular', usage: '학습자를 위한 서비스' },
              { token: 'Caption', size: '12px', weight: 'Medium', usage: '교육부 인가 · KMOOC 제휴' },
            ],
            spacing: [
              { token: 'space-base', value: '4px', usage: '기본 단위' },
              { token: 'space-2', value: '8px', usage: '인라인 요소' },
              { token: 'space-4', value: '16px', usage: '기본 패딩' },
              { token: 'space-6', value: '24px', usage: '컴포넌트 간 여백' },
              { token: 'space-8', value: '32px', usage: '섹션 구분' },
            ],
          },
          cssVariables: `/* UBION GCB Design Tokens */
:root {
  /* Brand */
  --navy-primary: #083A9B;
  --teal-accent:  #1FA0A1;
  --dark-bg:      #0D1226;
  --light-bg:     #F4F6FA;
  --teal-bg:      #EDF5F5;
  --gray-text:    #5A6373;

  /* Zone Colors */
  --z1:  #3C8AE3;   /* Zone 01 준비-Guide */
  --z2:  #39AFB0;   /* Zone 02 학습-Learn */
  --z3:  #C9A800;   /* Zone 03 관리-Manage */
  --z3c: #FCF8C9;   /* Zone 03 배경 Cream */

  /* Typography */
  --font-primary:  'Inter', sans-serif;
  --text-display:  56px;
  --text-h1:       32px;
  --text-h2:       24px;
  --text-body:     16px;
  --text-caption:  12px;

  /* Component */
  --radius-card:   10px;
  --radius-button: 8px;
  --radius-pill:   90px;
  --shadow-card:   0 2px 12px rgba(6,58,156,0.08);
}`,
          componentSpecs: [
            { item: 'Border-radius (카드)', value: '10px' },
            { item: 'Border-radius (버튼)', value: '8px' },
            { item: 'Border-radius (Pill)', value: '90px' },
            { item: 'Padding (버튼)', value: '16px × 48px' },
            { item: 'Shadow', value: '0 2px 12px rgba(6,58,156,0.08)' },
            { item: 'Navbar Height', value: '64px (Sticky + backdrop-blur)' },
          ],
          zoneMapping: [
            { zone: 'Zone 01 준비-Guide', goal: '신뢰 형성 & 진입', sections: 'Hero · Social Proof · Core Curriculum' },
            { zone: 'Zone 02 학습-Learn', goal: '체험 & 개인화', sections: 'Free Trial · Step by Step · Interactive Dashboard' },
            { zone: 'Zone 03 관리-Manage', goal: '전환 & 유지', sections: 'FAQ 아코디언 · 1:1 상담 · CTA Banner + Footer' },
          ],
          images: [],
        } as Step4Content,
      },
      step5: {
        title: '화면 목록',
        subtitle: 'Screen List',
        content: {
          screens: [
            { id: 's1', name: 'Navbar', image: '', caption: 'Sticky 64px · backdrop-blur · 로고+메뉴+CTA+언어전환' },
            { id: 's2', name: 'Hero Section', image: '', caption: 'Navy BG #0D1226 · 이중 CTA · 브랜드 포지션 3초 인식' },
            { id: 's3', name: 'Guide Section', image: '', caption: 'White BG · 3단계 아코디언 · 단계 인디케이터' },
            { id: 's4', name: 'Career Section', image: '', caption: '#F4F6FA · 취업/대학원 2가지 커리어 경로' },
            { id: 's5', name: 'Curriculum Section', image: '', caption: 'Navy 카드 4개 · hover Teal · 전공별 카드' },
            { id: 's6', name: 'Interactive Dashboard', image: '', caption: 'Zone 2 Teal · 탭 3개 (학점계산기·강의시뮬·컨설팅 예약)' },
            { id: 's7', name: 'FAQ Section', image: '', caption: 'Teal Dark BG · 아코디언 8개 · CS 인입 감소' },
            { id: 's8', name: 'Footer', image: '', caption: 'Navy BG · Zone 3구역 네비 + SNS + 앱 링크' },
          ],
          body: '3 Zone × 9 섹션 구조로 설계된 단일 랜딩 페이지. 각 Zone은 사용자의 감정 단계(인지→신뢰→행동)에 대응합니다.',
        } as Step5Content,
      },
      step6: {
        title: '플로우 & QA',
        subtitle: 'Flow, Guide & QA',
        content: {
          body: 'Zone 기반 3단계 사용자 여정 플로우. 핵심 이탈 구간(탐색→등록)을 Interactive Dashboard와 학점 계산기로 해소.',
          userFlows: [
            {
              name: 'Flow 1. 상담 전환 플로우',
              steps: [
                'Hero 진입 — 키메시지 3초 인식',
                'Guide 섹션 — 3단계 취득 과정 확인',
                'Curriculum — 전공 카드로 관련 과목 탐색',
                'Interactive Dashboard — 학점 계산기로 내 상황 시뮬레이션',
                'CTA 클릭 — 무료 상담 신청 완료',
              ],
            },
            {
              name: 'Flow 2. 신뢰 획득 플로우',
              steps: [
                'Social Proof — 교육부 인가 배지 + 수치(86.5%, 60만+) 확인',
                'Career 섹션 — 취업/대학원 진학 2가지 커리어 경로 확인',
                'FAQ — 공통 의문 해소 (8개 아코디언)',
                '1:1 상담 신청',
              ],
            },
          ],
          qaItems: [
            { id: 'q1', status: 'pending', label: '다국어 지원 (EN/KO) 언어 전환 동작 확인' },
            { id: 'q2', status: 'pending', label: 'Hero 섹션 접근성 대비율 4.5:1 이상 (WCAG AA)' },
            { id: 'q3', status: 'pending', label: 'Interactive Dashboard — 학점 계산기 3단계 위저드 동작' },
            { id: 'q4', status: 'pending', label: 'Navbar sticky + backdrop-blur 스크롤 동작' },
            { id: 'q5', status: 'pending', label: 'Zone별 CTA 전환 추적 (GA4 이벤트)' },
          ],
          images: [],
        } as Step6Content,
      },
    },
  },

  // ── 02. SDT Cloud ──────────────────────────────────────────────────────────
  {
    id: 'sdt-cloud',
    slug: 'sdt-cloud',
    title: 'SDT Cloud',
    subtitle: '산업 데이터 통합 MLOps 플랫폼',
    thumbnail: '/thumbnails/sdt-cloud.png',
    category: 'B2B SaaS / Dashboard',
    type: ['SaaS', 'Dashboard'],
    year: '2024',
    client: 'SDT Solatec',
    status: '퍼블 완료',
    order: 2,
    figmaUrl: 'https://www.figma.com/design/9wS2TF5JYK2y5XdbwlDAUB',
    steps: {
      step1: {
        title: '프로젝트 개요',
        subtitle: 'Overview',
        content: {
          summary: 'SDT Cloud는 산업 현장의 장비-데이터-모델을 단일 플랫폼에서 연결·시각화하여 MLOps를 직관적으로 운영할 수 있게 하는 B2B 산업용 SaaS입니다. Blokworks / Datalake / Cobiops / Stackbase 4가지 서비스가 유기적으로 연결된 4in1 플랫폼으로, 노드 그래프 기반 메인 대시보드가 핵심 화면입니다.',
          role: 'Product UI/UX Designer (기여도 50%)',
          duration: '2024.07 — 2024.11',
          tools: ['Figma', 'Notion'],
          type: ['SaaS', 'Dashboard'],
          client: 'SDT Solatec',
          keyMessage: '현장 데이터 수집부터 MLOps 배포까지, 하나의 플랫폼에서.',
          problemStatement: '산업 현장에서 발생하는 복잡한 데이터(장비·수집·학습·배포)를 각각 별도 툴로 관리하던 비효율 해소. 엔지니어와 데이터 담당자가 단일 화면에서 전체 MLOps 파이프라인을 인지·제어할 수 있어야 합니다.',
          serviceFlow: [
            { step: '01', action: '현장 데이터 수집', service: 'Blokworks — 산업 현장 디바이스 연결' },
            { step: '02', action: '클라우드 데이터 학습', service: 'Datalake — 수집 데이터 저장·시각화·분석' },
            { step: '03', action: 'MLOps 모델 생성', service: 'Cobiops — 머신러닝 모델 학습·배포' },
            { step: '04', action: '솔루션 제안·자동화', service: 'Stackbase — 기업 비전 맞춤 솔루션' },
          ],
          kpi: [
            { item: '대시보드 단일 화면 모니터링', target: '다수 차트 동시 제어' },
            { item: '산업 환경 지원', target: '컨베이어·스마트팩토리·화학·식품 4개 분야' },
            { item: '퍼블 핸드오프 이슈', target: '0건' },
          ],
          heroImage: '',
        } as Step1Content,
      },
      step2: {
        title: '리서치 & 전략',
        subtitle: 'Research & Strategy',
        content: {
          body: '산업 현장 엔지니어, 데이터 담당자, 스마트 팩토리 운영팀을 주요 타겟으로 정의했습니다. 사용자의 핵심 요구사항은 두 가지로 수렴: (1) 단일 화면에서 다수 데이터 차트를 모니터링·제어, (2) 화학·식품·물류 등 다양한 산업 환경 데이터를 통합 가공.',
          insights: [
            { id: 'i1', label: 'Insight 01', text: '핵심 요구: 단일 화면에서 장비-앱-모델의 연관성을 유기적으로 파악 → 노드 그래프 대시보드 채택' },
            { id: 'i2', label: 'Insight 02', text: '4in1 서비스(Blokworks/Datalake/Cobiops/Stackbase)가 연속적 MLOps 파이프라인 구성 — UI에서도 이 흐름이 직관적으로 보여야 함' },
            { id: 'i3', label: 'Insight 03', text: '산업 분야별 다양한 환경 데이터(온도·압력·습도) → 커스터마이징 가능한 차트 패널 필수' },
          ],
          images: [],
        } as Step2Content,
      },
      step3: {
        title: '디자인 컨셉 & 근거',
        subtitle: 'Concept & Rationale',
        content: {
          concept: 'Clarity in Complexity',
          conceptDescription: '복잡한 산업 데이터(MLOps 파이프라인, 현장 경보)를 신속하고 정확하게 전달하는 것이 SDT Cloud UI의 존재 이유입니다. 노드 그래프를 통해 장비-앱-모델의 연관성을 한눈에 파악할 수 있도록 설계했습니다.',
          principles: [
            { keyword: 'Consistency', korean: '일관성', description: 'SDT Design System 기반 — sdt-dts와 동일한 컴포넌트 경험으로 학습 비용 최소화' },
            { keyword: 'Clarity', korean: '명확성', description: '상태와 데이터를 즉각적으로 인지. 노드 색상·형태로 연결 상태와 앱 상태 표현' },
            { keyword: 'Efficiency', korean: '효율성', description: '반복 작업 없이 빠른 디자인·개발. 모듈형 컴포넌트 설계로 4in1 서비스 일관성 확보' },
          ],
          body: '4in1 서비스의 복잡성을 노드 그래프로 단순화. 우측 Side Panel이 노드 선택에 따라 동적으로 전환되어 페이지 이동 없이 맥락을 유지합니다.',
          images: [],
        } as Step3Content,
      },
      step4: {
        title: '디자인 시스템 & 토큰',
        subtitle: 'Design System & Tokens',
        content: {
          tokens: {
            color: [
              { token: 'Brand/400', hex: '#4196FF', usage: 'Primary CTA, 활성 상태, 링크' },
              { token: 'Brand/500', hex: '#2D7FE8', usage: 'Primary 호버' },
              { token: 'Brand/600', hex: '#1D65C8', usage: 'Primary 프레스' },
              { token: 'Brand/900', hex: '#052050', usage: '헤더 배경' },
              { token: 'Gray/25', hex: '#F7F8F9', usage: '페이지 배경' },
              { token: 'Gray/50', hex: '#EFF0F2', usage: '카드 배경' },
              { token: 'Gray/100', hex: '#DDDFE3', usage: '구분선, 보더' },
              { token: 'Gray/600', hex: '#50565F', usage: '본문 텍스트' },
              { token: 'Gray/800', hex: '#272C33', usage: '헤드라인' },
              { token: 'Green/400', hex: '#35C976', usage: '정상, 성공, Running' },
              { token: 'Yellow/400', hex: '#F3C500', usage: '주의, Warning' },
              { token: 'Red/400', hex: '#EA4B35', usage: '위험, Error' },
            ],
            typography: [
              { token: 'Display/3xl', size: '30px', lineHeight: '40px', usage: 'KPI 수치 표시' },
              { token: 'Display/xl', size: '20px', lineHeight: '28px', usage: '섹션 헤딩' },
              { token: 'Text/md', size: '16px', lineHeight: '24px', usage: '기본 본문' },
              { token: 'Text/sm', size: '14px', lineHeight: '20px', usage: 'UI 레이블' },
              { token: 'Text/xs', size: '12px', lineHeight: '18px', usage: '캡션, 메타 정보' },
            ],
            shadow: [
              { token: 'Shadow/xs', value: '0 1px 2px #171B200D', usage: '버튼, 인풋' },
              { token: 'Shadow/sm', value: '0 3px 8px #171B200D', usage: '카드 기본' },
              { token: 'Shadow/md', value: '0 6px 12px #171B200D', usage: '카드 호버, 드롭다운' },
              { token: 'Shadow/md-blue', value: '0 6px 12px #4196FF33', usage: 'Primary 버튼 호버, 활성 노드' },
            ],
            spacing: [
              { token: 'space-1', value: '4px', usage: '아이콘↔텍스트' },
              { token: 'space-2', value: '8px', usage: '인라인 패딩' },
              { token: 'space-4', value: '16px', usage: '기본 패딩 (카드·섹션)' },
              { token: 'space-6', value: '24px', usage: '컴포넌트 간 여백' },
              { token: 'space-8', value: '32px', usage: '페이지 섹션 구분' },
              { token: 'space-12', value: '48px', usage: '페이지 상단 여백' },
            ],
          },
          cssVariables: `/* SDT Cloud — Design Tokens (Figma Variable Defs 실측) */
:root {
  /* Brand */
  --brand-400: #4196FF;
  --brand-500: #2D7FE8;
  --brand-600: #1D65C8;
  --brand-900: #052050;

  /* Gray */
  --gray-25:  #F7F8F9;
  --gray-50:  #EFF0F2;
  --gray-100: #DDDFE3;
  --gray-600: #50565F;
  --gray-800: #272C33;

  /* Semantic */
  --status-success: #35C976;
  --status-warning: #F3C500;
  --status-error:   #EA4B35;
  --status-blue:    #138DDF;
  --status-orange:  #F3982F;

  /* Typography */
  --font-primary: 'Pretendard Variable', sans-serif;

  /* Shadow */
  --shadow-xs:      0 1px 2px #171B200D;
  --shadow-sm:      0 3px 8px #171B200D;
  --shadow-md:      0 6px 12px #171B200D;
  --shadow-md-blue: 0 6px 12px #4196FF33;

  /* Grid: 1440px / 12col / gutter 24px / margin 48px */
  --grid-columns: 12;
  --grid-gutter:  24px;
  --grid-margin:  48px;
  --grid-max:     1440px;
}`,
          images: [],
        } as Step4Content,
      },
      step5: {
        title: '화면 목록',
        subtitle: 'Screen List',
        content: {
          screens: [
            { id: 's1', name: '메인 대시보드 — 노드 그래프', image: '', caption: '장비-앱-모델 연관성 유기적 시각화. 노드 그래프 레이아웃' },
            { id: 's2', name: '메인 대시보드 — 장비 선택', image: '', caption: '노드 클릭 시 우측 패널 동적 전환' },
            { id: 's3', name: '메인 대시보드 — 요청/추론 앱', image: '', caption: '요청·추론 앱의 연결성 노드 디자인' },
            { id: 's4', name: '장비 상태 모니터링', image: '', caption: '테이블 + 라인 차트 조합 모니터링' },
            { id: 's5', name: '장비 상세 화면', image: '', caption: 'Bottom Sheet 패널 상세 정보' },
            { id: 's6', name: '데이터 모니터링 대시보드', image: '', caption: '사용자 커스텀 가능 차트 패널' },
            { id: 's7', name: '데이터 가공 규칙 생성', image: '', caption: '개발 언어 작성 + 정보 입력 화면' },
            { id: 's8', name: '데이터 앱 리스트', image: '', caption: '가공 데이터 앱 관리 + 상세 리스트' },
            { id: 's9', name: '요청/추론 앱 생성', image: '', caption: '앱 요청/추론 생성 상세 화면' },
          ],
          body: '4in1 서비스 구조(Blokworks/Datalake/Cobiops/Stackbase)를 단일 대시보드에서 노드 그래프로 연결. 퍼블 완료 기준 9개 주요 화면.',
        } as Step5Content,
      },
      step6: {
        title: '플로우 & QA',
        subtitle: 'Flow, Guide & QA',
        content: {
          body: 'SDT Cloud 핵심 사용자 시나리오 2가지 플로우. 퍼블 완료(✅) 프로젝트로, 핸드오프 이슈 0건 달성.',
          userFlows: [
            {
              name: 'Flow 1. 장비 연결 및 데이터 수집',
              steps: ['Blokworks — 디바이스 연결', '장비 상태 모니터링 화면 확인', '데이터 앱 리스트 생성', 'Datalake — 데이터 저장·시각화'],
            },
            {
              name: 'Flow 2. 모델 학습 및 배포',
              steps: ['Cobiops — 데이터 가공 규칙 생성', '요청/추론 앱 생성', '메인 대시보드 노드 연결 확인', 'Stackbase — 솔루션 자동화'],
            },
          ],
          qaItems: [
            { id: 'q1', status: 'pass', label: '핸드오프 이슈 0건 — 퍼블 완료 확인' },
            { id: 'q2', status: 'pass', label: '노드 그래프 상태 색상 접근성 (4.5:1 이상)' },
            { id: 'q3', status: 'pass', label: 'Bottom Sheet 패널 반응형 동작' },
            { id: 'q4', status: 'pass', label: 'Status 색상 4단계 (Green/Yellow/Orange/Red) 구분' },
          ],
          images: [],
        } as Step6Content,
      },
    },
  },

  // ── 03. SDT DTS ────────────────────────────────────────────────────────────
  {
    id: 'sdt-dts',
    slug: 'sdt-dts',
    title: 'SDT DTS',
    subtitle: '광섬유 분산온도감지 모니터링 대시보드',
    thumbnail: '/thumbnails/sdt-dts.png',
    category: 'B2B Dashboard / 산업용 모니터링',
    type: ['Dashboard'],
    year: '2025',
    client: 'SDT Solatec',
    status: 'Done',
    order: 3,
    figmaUrl: 'https://www.figma.com/design/8GuIAYWOONwU4qxCnu5rPA/DTS-Dashboard-UI?node-id=439-3105',
    steps: {
      step1: {
        title: '프로젝트 개요',
        subtitle: 'Overview',
        content: {
          summary: 'SDT DTS는 광섬유 케이블 기반 분산온도감지(DTS) 장비의 실시간 온도 이상을 즉각 인지하고 경보에 신속 대응할 수 있는 전문가용 B2B 모니터링 대시보드입니다. 4단계 경보 레벨(관심/주의/경계/심각)과 지도 기반 Alert pin 시스템이 핵심입니다.',
          role: 'Product UI/UX Designer (기여도 50%)',
          duration: '2024.11 — 2025.02',
          tools: ['Figma', 'Notion'],
          type: ['Dashboard'],
          client: 'SDT Solatec',
          problemStatement: '산업 현장(컨베이어·화학공장·식품공장 등) 광섬유 센서의 온도 이상을 실시간으로 감지하고, 위험 구간을 지도 위에서 즉각 시각화해야 합니다. 경보 인지부터 설정 변경까지 최소한의 조작으로 완수할 수 있어야 합니다.',
          kpi: [
            { item: '경보 인지 시간', target: '대시보드 진입 후 이상 유무 파악 ≤ 10초' },
            { item: '설정 완수율', target: 'alarm setting 오류 없이 1회 완수' },
            { item: '갱신 신뢰도', target: 'Update-date count down으로 갱신 주기 시각화' },
          ],
          heroImage: '',
        } as Step1Content,
      },
      step2: {
        title: '리서치 & 전략',
        subtitle: 'Research & Strategy',
        content: {
          body: '3가지 페르소나(센터장·현장 기술자·시스템 관리자)의 핵심 니즈를 분석하여 화면 우선순위를 결정했습니다. 맵 뷰 + Alert pin + 4단계 Toast Card 조합이 Must 기능으로 확정되었습니다.',
          personas: [
            {
              id: 'p1', name: '센터장', role: '의사결정자',
              situation: '시설 전체 온도 현황 파악, 경보 정책 설정 담당',
              needs: 'Critical-alert_top5로 즉각 위험 순위 파악',
              painPoint: '정보 과부하 속 핵심 이상만 빠르게 감지',
              motivation: '전체 현황을 한눈에 파악 후 빠른 의사결정',
              keywords: ['Critical Alert', 'Top5', '우선순위'],
              zone: '대시보드 맵 뷰',
            },
            {
              id: 'p2', name: '현장 기술자', role: '주 사용자',
              situation: '특정 채널/섹션 온도 상세 모니터링, 경보 대응',
              needs: '지도 컨텍스트 유지하며 Section popup으로 섹션 상세 확인',
              painPoint: '페이지 전환 없이 맥락 유지',
              motivation: '현장 이상 구간 즉시 확인 후 대응',
              keywords: ['Section popup', 'Temp overview', 'Alert pin'],
              zone: '온도 분포 / 장비 모니터링',
            },
            {
              id: 'p3', name: '시스템 관리자', role: '설정 담당',
              situation: '채널 등록, 임계치 초기 설정',
              needs: '정확한 입력, 오류 방지',
              motivation: '시스템 초기 설정 오류 없이 완수',
              painPoint: '복잡한 설정 값 입력 시 오류',
              keywords: ['alarm setting', 'Channel number', 'Hint text'],
              zone: '경보 설정 / 채널 등록',
            },
          ],
          insights: [
            { id: 'i1', label: 'Insight 01', text: '경보 4단계(관심=노랑/주의=주황/경계=주황레드/심각=레드) 색상이 즉각적 위험 인지의 핵심 — Toast Card에 직접 적용' },
            { id: 'i2', label: 'Insight 02', text: 'Section popup 5종 설계 — 페이지 이동 없이 지도 맥락을 유지한 채 섹션 상세 정보 확인' },
            { id: 'i3', label: 'Insight 03', text: 'Temp overview 노랑→주황→레드 그라데이션 바 — 구간별 온도 분포를 직관적으로 파악' },
          ],
          images: [],
        } as Step2Content,
      },
      step3: {
        title: '디자인 컨셉 & 근거',
        subtitle: 'Concept & Rationale',
        content: {
          concept: 'Alert-First Monitoring',
          conceptDescription: '24/7 상시 모니터링 환경에서 경보를 가장 빠르게 인지하고 대응할 수 있는 UI. 색상 위계(4단계 경보 컬러)와 정보 밀도 최적화가 핵심 설계 원칙입니다.',
          principles: [
            { keyword: 'Alert-First', korean: '경보 최우선', description: 'Toast Card와 Alert pin이 화면에서 가장 먼저 눈에 들어와야 함. 4단계 색상이 즉각 위험 레벨을 전달' },
            { keyword: 'Context-Preserved', korean: '맥락 유지', description: '페이지 이동 없이 Section popup과 Side panel로 상세 정보 제공. 지도 컨텍스트 상시 유지' },
            { keyword: 'Data-Dense', korean: '고밀도 정보', description: '산업용 전문가 도구 — 한 화면에서 최대한 많은 정보를 정제된 방식으로 제공' },
          ],
          body: '라이트 모드 기반 DS. Brand Blue(#0066FF) 기반 컬러 시스템. 산업 현장 전문가가 24시간 응시해도 눈의 피로가 적은 라이트 테마 채택.',
          images: [],
        } as Step3Content,
      },
      step4: {
        title: '디자인 시스템 & 토큰',
        subtitle: 'Design System & Tokens',
        content: {
          tokens: {
            color: [
              { token: 'Brand/500 (Primary)', hex: '#0066FF', usage: 'Primary CTA, 활성 상태' },
              { token: 'Gray/25', hex: '#F7F8F9', usage: '페이지 배경' },
              { token: 'Gray/100', hex: '#DDDFE3', usage: '구분선, 보더' },
              { token: 'Gray/800', hex: '#272C33', usage: '헤드라인' },
              { token: 'Alarm/관심', hex: '#F3C500', usage: '관심 (1단계) — 노랑' },
              { token: 'Alarm/주의', hex: '#F3982F', usage: '주의 (2단계) — 주황' },
              { token: 'Alarm/경계', hex: '#F05C35', usage: '경계 (3단계) — 주황레드' },
              { token: 'Alarm/심각', hex: '#EA4B35', usage: '심각 (4단계) — 레드' },
              { token: 'Status/Normal', hex: '#35C976', usage: '정상 — Green' },
              { token: 'Status/Info', hex: '#138DDF', usage: '정보, 연결 중 — Blue' },
            ],
            typography: [
              { token: 'Display/xl', size: '20px', lineHeight: '28px', usage: '대시보드 헤딩' },
              { token: 'Text/md', size: '16px', lineHeight: '24px', usage: '기본 본문' },
              { token: 'Text/sm', size: '14px', lineHeight: '20px', usage: 'UI 레이블' },
              { token: 'Text/xs', size: '12px', lineHeight: '18px', usage: '경보 단계 레이블' },
            ],
            shadow: [
              { token: 'Shadow/xs', value: '0 1px 2px #171B200D', usage: '버튼, 인풋' },
              { token: 'Shadow/md', value: '0 6px 12px #171B200D', usage: 'Section popup, 드롭다운' },
              { token: 'Shadow/md-center', value: '0 0 12px #171B200D', usage: '모달, Bottom Sheet' },
            ],
          },
          cssVariables: `/* SDT DTS — Design Tokens */
:root {
  /* Brand */
  --brand-primary: #0066FF;

  /* Alarm Level (Toast Card 직접 확인) */
  --alarm-1-caution:  #F3C500;   /* 관심 — 노랑 */
  --alarm-2-warning:  #F3982F;   /* 주의 — 주황 */
  --alarm-3-critical: #F05C35;   /* 경계 — 주황레드 */
  --alarm-4-danger:   #EA4B35;   /* 심각 — 레드 */

  /* Status */
  --status-normal:  #35C976;
  --status-warning: #F3C500;
  --status-error:   #EA4B35;
  --status-info:    #138DDF;
  --status-orange:  #F3982F;

  /* Gray */
  --gray-25:  #F7F8F9;
  --gray-100: #DDDFE3;
  --gray-800: #272C33;

  /* Font */
  --font-primary: 'Pretendard Variable', sans-serif;
}`,
          images: [],
        } as Step4Content,
      },
      step5: {
        title: '화면 목록',
        subtitle: 'Screen List',
        content: {
          screens: [
            { id: 's1', name: '대시보드 맵 뷰', image: '', caption: 'Alert pin + Section Setting Pin + Toast Card 4단계 + Critical-alert_top5' },
            { id: 's2', name: '온도 분포 화면', image: '', caption: 'Temp overview (노랑→주황→레드 그라데이션) + Section popup 5종' },
            { id: 's3', name: '장비 모니터링', image: '', caption: 'tooltip_equipment-details + Connection-status + Alarm-type' },
            { id: 's4', name: '경보 설정', image: '', caption: 'alarm setting (Default/hint message) + Toggle + Dropdown' },
            { id: 's5', name: '알림 리스트', image: '', caption: 'Alarm List 4단계 + Alarm popover (single/multi)' },
            { id: 's6', name: '채널 등록', image: '', caption: 'Channel number + Input (sm/md) + Hint-text 3종' },
          ],
          body: '지도 기반 대시보드 + 5개 서브 화면. Page 9(DTS DS) 기준 컴포넌트 4종 섹션(Text styles / Icons / Color styles / Components).',
        } as Step5Content,
      },
      step6: {
        title: '플로우 & QA',
        subtitle: 'Flow, Guide & QA',
        content: {
          body: '3가지 핵심 사용자 시나리오 플로우. 경보 인지부터 임계치 설정까지 최소 조작으로 완수하는 것이 설계 목표입니다.',
          userFlows: [
            {
              name: 'Flow 1. 경보 인지 및 대응',
              steps: [
                '대시보드 진입',
                'Toast Card(심각=레드) 또는 Alert pin(multi alarm)으로 이상 인지',
                'Alert pin 클릭 → Section popup(distance and time)에서 온도 수치 확인',
                'Button_show-alert로 경보 상세 확인',
                'Critical-alert_top5에서 우선순위 파악',
                '경보 설정 이동 → alarm setting 임계치 조정 → Toggle 활성화',
              ],
            },
            {
              name: 'Flow 2. 채널 온도 분포 확인',
              steps: [
                '온도 분포 메뉴 이동',
                'Temp overview(노랑→주황→레드 바)에서 전체 온도 분포 파악',
                '위험 구간 클릭 → Section popup 상세 확인',
                'Update-date count down으로 갱신 시점 확인',
              ],
            },
            {
              name: 'Flow 3. 장비 모니터링 드릴다운',
              steps: [
                '대시보드 맵에서 Section Setting Pin 클릭',
                'tooltip_equipment-details 팝업 확인',
                'Connection-status 색상으로 장비 상태 즉시 파악',
                'Button_movement ◀▶로 섹션 이동',
              ],
            },
          ],
          qaItems: [
            { id: 'q1', status: 'pass', label: '경보 4단계 색상 구분 — Toast Card 스크린샷 직접 확인' },
            { id: 'q2', status: 'pass', label: 'Section popup 5종 변형 동작 확인' },
            { id: 'q3', status: 'pass', label: 'Temp overview 그라데이션 바 (노랑→주황→레드) 렌더링' },
            { id: 'q4', status: 'pass', label: 'Alarm List 4단계 행 색상 구분' },
            { id: 'q5', status: 'pending', label: '모바일/태블릿 반응형 범위 확인 (미정)' },
          ],
          images: [],
        } as Step6Content,
      },
    },
  },

  // ── 04. SDT Design System ──────────────────────────────────────────────────
  {
    id: 'sdt-designystem',
    slug: 'sdt-designystem',
    title: 'SDT Design System',
    subtitle: '두 B2B 제품을 아우르는 공통 디자인 언어',
    thumbnail: '/thumbnails/sdt-ds.png',
    category: 'Design System / B2B',
    type: ['SaaS', 'Dashboard'],
    year: '2024',
    client: 'SDT Solatec',
    status: 'Done',
    order: 4,
    figmaUrl: 'https://www.figma.com/design/9wS2TF5JYK2y5XdbwlDAUB',
    steps: {
      step1: {
        title: '프로젝트 개요',
        subtitle: 'Overview',
        content: {
          summary: 'SDT Design System은 sdt-cloud와 sdt-dts 두 B2B 제품에서 공통으로 사용하는 디자인 언어·컴포넌트·토큰을 하나의 시스템으로 통합한 문서입니다. Figma Variable Defs 기반 토큰 시스템과 Atomic Design 컴포넌트 라이브러리로 구성됩니다.',
          role: 'Product UI/UX Designer (두 제품 각 50% 기여)',
          duration: '2024.07 — 2024.11',
          tools: ['Figma', 'Notion'],
          type: ['SaaS', 'Dashboard'],
          client: 'SDT Solatec',
          keyMessage: '두 제품 동시 개발 → 일관성 확보 + 개발 비용 절감',
          problemStatement: 'sdt-cloud와 sdt-dts를 동시에 개발하면서 발생하는 컴포넌트 불일치와 디자인 일관성 문제 해소. 하나의 디자인 언어로 두 제품의 UI를 통합 관리해야 합니다.',
          kpi: [
            { item: '컴포넌트 재사용률', target: '두 제품 공통 컴포넌트 80%+' },
            { item: '토큰 적용 범위', target: '컬러 12단계 × 6계열, 타이포 11종, 이펙트 5종' },
            { item: '핸드오프 이슈', target: '0건' },
          ],
          heroImage: '',
        } as Step1Content,
      },
      step2: {
        title: '리서치 & 전략',
        subtitle: 'Research & Strategy',
        content: {
          body: '두 제품을 동시 개발하는 환경에서 Atomic Design 원칙 기반의 컴포넌트 계층 구조를 정의했습니다. Foundation → Atoms → Molecules → Organisms → Patterns 순서로 빌드업.',
          insights: [
            { id: 'i1', label: 'Insight 01', text: '두 제품(sdt-cloud: 노드 그래프, sdt-dts: 지도 기반)의 공통 컴포넌트와 전용 컴포넌트를 명확히 분리' },
            { id: 'i2', label: 'Insight 02', text: 'Figma Variable Defs 기반 토큰 시스템 — 색상 변경 시 두 제품에 동시 반영' },
            { id: 'i3', label: 'Insight 03', text: 'sdt-dts 전용 패턴: 지도 오버레이, Alert pin, 경보 4단계 색상 컴포넌트' },
          ],
          ia: `SDT Design System
├── Foundation
│   ├── Color Tokens (Brand / Gray / Semantic)
│   ├── Typography (Display / Text)
│   ├── Shadow / Effect
│   └── Spacing / Grid
├── Components
│   ├── Atoms (버튼, 인풋, 배지, 아이콘)
│   ├── Molecules (카드, 폼 필드, 검색바)
│   └── Organisms (테이블, 모달, GNB, Bottom Sheet)
└── Patterns
    ├── Empty State
    ├── Error / Loading
    └── 지도 오버레이 (sdt-dts 전용)`,
          images: [],
        } as Step2Content,
      },
      step3: {
        title: '디자인 컨셉 & 근거',
        subtitle: 'Concept & Rationale',
        content: {
          concept: 'Clarity in Complexity',
          conceptDescription: '"산업 현장의 언어로 데이터를 말한다" — 복잡한 산업 데이터(MLOps 파이프라인, 현장 경보)를 신속하고 정확하게 전달하는 것이 SDT Design System의 존재 이유입니다.',
          principles: [
            { keyword: 'Consistency', korean: '일관성', description: '두 제품 어디서나 동일한 컴포넌트 경험. 디자인 시스템이 단일 진실 공급원(Single Source of Truth)' },
            { keyword: 'Clarity', korean: '명확성', description: '상태와 데이터를 즉각적으로 인지. 색상·형태·레이블이 중복 표현으로 의미 전달' },
            { keyword: 'Efficiency', korean: '효율성', description: '반복 작업 없이 빠른 디자인·개발. 토큰 변경 한 번으로 전체 제품에 반영' },
          ],
          body: 'Figma Variable Defs 기반 실측 토큰 — 컬러 12단계 × 6계열 (Brand/Gray/Green/Yellow/Orange/Red), 타이포 11종, 이펙트 5종. 1440px 기준 12컬럼 그리드.',
          images: [],
        } as Step3Content,
      },
      step4: {
        title: '디자인 시스템 & 토큰',
        subtitle: 'Design System & Tokens',
        content: {
          tokens: {
            color: [
              { token: 'Brand/25',  hex: '#ECF4FF', usage: 'Hover tint, 선택 배경' },
              { token: 'Brand/100', hex: '#D3E8FF', usage: '선택 상태 배경' },
              { token: 'Brand/300', hex: '#7CBAFF', usage: '보조 포인트' },
              { token: 'Brand/400', hex: '#4196FF', usage: 'Primary CTA, 활성 상태, 링크' },
              { token: 'Brand/500', hex: '#2D7FE8', usage: 'Primary 호버' },
              { token: 'Brand/600', hex: '#1D65C8', usage: 'Primary 프레스' },
              { token: 'Brand/700', hex: '#1050A0', usage: '강조 텍스트' },
              { token: 'Brand/900', hex: '#052050', usage: '헤더 배경' },
              { token: 'Brand/950', hex: '#001432', usage: '최심 다크 배경' },
              { token: 'Gray/25',  hex: '#F7F8F9', usage: '페이지 배경' },
              { token: 'Gray/50',  hex: '#EFF0F2', usage: '카드 배경' },
              { token: 'Gray/100', hex: '#DDDFE3', usage: '구분선, 보더' },
              { token: 'Gray/300', hex: '#A9AEB7', usage: 'Placeholder' },
              { token: 'Gray/500', hex: '#6C737E', usage: '설명 텍스트' },
              { token: 'Gray/600', hex: '#50565F', usage: '본문 텍스트' },
              { token: 'Gray/800', hex: '#272C33', usage: '헤드라인' },
              { token: 'Gray/950', hex: '#171B20', usage: '다크 배경' },
              { token: 'Green/400',  hex: '#35C976', usage: '정상, 성공, 활성' },
              { token: 'Yellow/400', hex: '#F3C500', usage: '주의, Warning' },
              { token: 'Orange/400', hex: '#F3982F', usage: '경고, 심각 Warning' },
              { token: 'Red/400',    hex: '#EA4B35', usage: '위험, 오류, Error' },
            ],
            typography: [
              { token: 'Display/6xl', size: '60px', lineHeight: '76px', weight: 'Regular/Medium/Bold', usage: '대형 KPI 수치' },
              { token: 'Display/5xl', size: '48px', lineHeight: '60px', weight: 'Regular/Medium/Bold', usage: '페이지 히어로' },
              { token: 'Display/4xl', size: '36px', lineHeight: '48px', weight: 'Regular/Medium/Bold', usage: '섹션 헤딩' },
              { token: 'Display/3xl', size: '30px', lineHeight: '40px', weight: 'Regular/Medium/Bold', usage: '서브 헤딩' },
              { token: 'Display/2xl', size: '24px', lineHeight: '32px', weight: 'Regular/Medium/Bold', usage: '카드 제목' },
              { token: 'Display/xl',  size: '20px', lineHeight: '28px', weight: 'Regular/Medium/Bold', usage: '강조 레이블' },
              { token: 'Text/xl',     size: '20px', lineHeight: '28px', weight: 'Regular/Medium/Bold', usage: '본문 강조' },
              { token: 'Text/lg',     size: '18px', lineHeight: '26px', weight: 'Regular/Medium/Bold', usage: '리드 텍스트' },
              { token: 'Text/md',     size: '16px', lineHeight: '24px', weight: 'Regular/Medium/Bold', usage: '기본 본문' },
              { token: 'Text/sm',     size: '14px', lineHeight: '20px', weight: 'Regular/Medium/Bold', usage: 'UI 레이블' },
              { token: 'Text/xs',     size: '12px', lineHeight: '18px', weight: 'Regular/Medium/Bold', usage: '캡션, 메타' },
            ],
            shadow: [
              { token: 'Shadow/xs',        value: '0 1px 2px  #171B200D', usage: '버튼, 인풋' },
              { token: 'Shadow/sm',        value: '0 3px 8px  #171B200D', usage: '카드 기본' },
              { token: 'Shadow/md',        value: '0 6px 12px #171B200D', usage: '카드 호버, 드롭다운' },
              { token: 'Shadow/md-center', value: '0 0   12px #171B200D', usage: '모달, Bottom Sheet' },
              { token: 'Shadow/md-blue',   value: '0 6px 12px #4196FF33', usage: 'Primary 버튼 호버, 활성 노드' },
            ],
            spacing: [
              { token: 'space-1',  value: '4px',  usage: '아이콘↔텍스트 간격' },
              { token: 'space-2',  value: '8px',  usage: '인라인 요소 패딩' },
              { token: 'space-3',  value: '12px', usage: '컴팩트 카드 패딩' },
              { token: 'space-4',  value: '16px', usage: '기본 패딩 (카드, 섹션)' },
              { token: 'space-6',  value: '24px', usage: '컴포넌트 간 여백' },
              { token: 'space-8',  value: '32px', usage: '페이지 섹션 구분' },
              { token: 'space-12', value: '48px', usage: '페이지 상단 여백' },
            ],
          },
          cssVariables: `/* SDT Design System — Full Token Reference */
/* Figma: 9wS2TF5JYK2y5XdbwlDAUB / Page 10 (DTS DS) */

:root {
  /* ── Brand ── */
  --brand-25:  #ECF4FF;
  --brand-100: #D3E8FF;
  --brand-200: #A8D1FF;
  --brand-300: #7CBAFF;
  --brand-400: #4196FF;   /* Primary CTA */
  --brand-500: #2D7FE8;   /* Hover */
  --brand-600: #1D65C8;   /* Press */
  --brand-700: #1050A0;
  --brand-800: #0A3878;
  --brand-900: #052050;
  --brand-950: #001432;

  /* ── Gray ── */
  --gray-25:  #F7F8F9;
  --gray-50:  #EFF0F2;
  --gray-100: #DDDFE3;
  --gray-200: #C4C8CF;
  --gray-300: #A9AEB7;
  --gray-400: #8B929D;
  --gray-500: #6C737E;
  --gray-600: #50565F;
  --gray-700: #393F47;
  --gray-800: #272C33;
  --gray-900: #171B20;
  --gray-950: #171B20;

  /* ── Semantic ── */
  --green-400:  #35C976;
  --yellow-400: #F3C500;
  --orange-400: #F3982F;
  --red-400:    #EA4B35;

  /* ── Typography ── */
  --font-primary: 'Pretendard Variable', sans-serif;

  /* ── Shadow ── */
  --shadow-xs:        0 1px 2px  #171B200D;
  --shadow-sm:        0 3px 8px  #171B200D;
  --shadow-md:        0 6px 12px #171B200D;
  --shadow-md-center: 0 0   12px #171B200D;
  --shadow-md-blue:   0 6px 12px #4196FF33;

  /* ── Spacing ── */
  --space-1:  4px;
  --space-2:  8px;
  --space-3:  12px;
  --space-4:  16px;
  --space-6:  24px;
  --space-8:  32px;
  --space-12: 48px;
}`,
          images: [],
        } as Step4Content,
      },
      step5: {
        title: '컴포넌트 라이브러리',
        subtitle: 'Screen List',
        content: {
          screens: [
            { id: 's1', name: 'Color Styles 시트', image: '', caption: 'Brand 11단계, Gray 12단계, Semantic 4계열 전체' },
            { id: 's2', name: 'Typography 시트', image: '', caption: 'Display 6종 + Text 5종 = 11종 타이포 토큰' },
            { id: 's3', name: 'Shadow / Effect 시트', image: '', caption: '5종 이펙트 토큰 (xs/sm/md/md-center/md-blue)' },
            { id: 's4', name: 'Atoms 컴포넌트', image: '', caption: '버튼, 인풋, 배지, 아이콘 — 기본 단위 컴포넌트' },
            { id: 's5', name: 'Molecules 컴포넌트', image: '', caption: '카드, 폼 필드, 검색바, 토글, 드롭다운' },
            { id: 's6', name: 'Organisms 컴포넌트', image: '', caption: '테이블, 모달, GNB, Bottom Sheet, 사이드바' },
            { id: 's7', name: 'Patterns — Empty / Error', image: '', caption: '빈 상태, 에러, 로딩 패턴' },
            { id: 's8', name: 'Patterns — 지도 오버레이 (DTS 전용)', image: '', caption: 'Alert pin, Section Setting Pin, Temp overview' },
          ],
          body: 'Figma Page 10 (DTS DS) 기준 4개 섹션 (Text styles / Icons / Color styles / Components + Patterns). 두 제품 공통 컴포넌트 + sdt-dts 전용 패턴.',
        } as Step5Content,
      },
      step6: {
        title: '사용 가이드 & QA',
        subtitle: 'Flow, Guide & QA',
        content: {
          body: 'SDT Design System 사용 가이드. 두 제품(sdt-cloud / sdt-dts) 개발자와의 핸드오프 기준을 명시합니다.',
          userFlows: [
            {
              name: '컴포넌트 사용 원칙',
              steps: [
                'Foundation 토큰을 먼저 정의 — 하드코딩 금지',
                'Atoms → Molecules → Organisms 순서로 조합',
                'sdt-dts 전용 컴포넌트(지도 오버레이, Alert pin)는 별도 섹션 참조',
                '토큰 변경 시 반드시 Variable Defs에서 수정 후 전파',
              ],
            },
          ],
          qaItems: [
            { id: 'q1', status: 'pass', label: 'Color 토큰 12단계 × 6계열 Figma Variable Defs 등록 확인' },
            { id: 'q2', status: 'pass', label: 'Typography 11종 실측값 검증 (size/lineHeight/weight)' },
            { id: 'q3', status: 'pass', label: 'Shadow 5종 실측값 검증 (offset/blur/color)' },
            { id: 'q4', status: 'pass', label: '두 제품 공통 컴포넌트 재사용 확인' },
            { id: 'q5', status: 'pass', label: '퍼블 핸드오프 이슈 0건 달성' },
          ],
          images: [],
        } as Step6Content,
      },
    },
  },

  // ── 05. Website Portfolio ──────────────────────────────────────────────────
  {
    id: 'website-portfolio',
    slug: 'website-portfolio',
    title: 'Portfolio Website',
    subtitle: '디자인 프로세스 기반 포트폴리오 웹사이트',
    thumbnail: '/thumbnails/portfolio.png',
    category: 'Personal / Web Development',
    type: ['Landing'],
    year: '2026',
    client: 'Personal',
    status: '진행 중',
    order: 5,
    steps: {
      step1: {
        title: '프로젝트 개요',
        subtitle: 'Overview',
        content: {
          summary: '5개의 디자인 프로젝트를 "과정과 논리" 중심으로 소개하는 포트폴리오 웹사이트입니다. Wireframe Overlay + Process-driven UI + Low Fidelity 컨셉으로, 결과물보다 설계 사고 과정을 보여주는 것이 목적입니다.',
          role: 'Designer & Developer',
          duration: '2026.04 — 진행 중',
          tools: ['Next.js', 'Tailwind CSS', 'Firebase', 'Figma'],
          type: ['Landing'],
          client: 'Personal',
          keyMessage: 'Process-driven Design Portfolio',
          problemStatement: '완성된 UI 결과물만 보여주는 일반 포트폴리오의 한계 — "왜 이 결정을 했는가"라는 논리와 과정을 6단계 스텝 구조로 체계적으로 전달해야 합니다.',
          kpi: [
            { item: '프로젝트 상세 탐색', target: '6단계 스텝 완주율 최대화' },
            { item: '관리자 편집', target: 'Firebase CMS로 실시간 업데이트' },
          ],
          heroImage: '',
        } as Step1Content,
      },
      step2: {
        title: '리서치 & 전략',
        subtitle: 'Research & Strategy',
        content: {
          body: 'Blueprint / 와이어프레임 미학을 컨셉으로 채택. 블루프린트 그리드 배경, 모노스페이스 폰트, 시안 계열 와이어프레임 라인으로 "설계 중인 느낌"을 시각화합니다.',
          insights: [
            { id: 'i1', label: 'Insight 01', text: 'Wireframe Overlay — 완성 UI 위에 가이드선이 겹쳐 보이는 연출로 "과정" 강조' },
            { id: 'i2', label: 'Insight 02', text: 'Process-driven UI — 6단계 스텝 진행 상황을 사이드 스티키 메뉴 + 상단 프로그레스 바로 시각화' },
            { id: 'i3', label: 'Insight 03', text: 'Firebase CMS — Google Login 기반 관리자 모드로 실시간 콘텐츠 편집' },
          ],
          images: [],
        } as Step2Content,
      },
      step3: {
        title: '디자인 컨셉 & 근거',
        subtitle: 'Concept & Rationale',
        content: {
          concept: 'Wireframe Overlay',
          conceptDescription: '실제 완성된 UI 위에 와이어프레임 라인이나 가이드선이 겹쳐 보이는 연출. 블루프린트 도면처럼 정갈하고 구조적인 미학으로 디자인 사고 과정 자체를 포트폴리오의 언어로 만듭니다.',
          principles: [
            { keyword: 'Wireframe Overlay', korean: '와이어프레임 오버레이', description: '블루프린트 그리드 배경 + CSS ::before/::after 가상 요소로 눈금자와 가이드선 구현' },
            { keyword: 'Process-driven', korean: '과정 중심', description: '결과물보다 논리와 과정이 강조되는 구조. 6단계 스텝 인디케이터로 진행 상황 시각화' },
            { keyword: 'Low Fidelity', korean: '저충실도 미학', description: '모노톤, 블루프린트 느낌의 정갈하고 구조적인 미학. JetBrains Mono 폰트 사용' },
          ],
          body: '관리자 편집창(Admin CMS)도 동일한 Low-fi 시스템 팝업 스타일 — 투박하지만 구조적인 디자인 톤앤매너 유지.',
          images: [],
        } as Step3Content,
      },
      step4: {
        title: '디자인 시스템 & 토큰',
        subtitle: 'Design System & Tokens',
        content: {
          tokens: {
            color: [
              { token: '--bg-base',      hex: '#060B18', usage: '전체 배경 (딥 네이비)' },
              { token: '--bg-surface',   hex: '#0D1526', usage: '카드/섹션 배경' },
              { token: '--bg-elevated',  hex: '#14203A', usage: '호버/모달 배경' },
              { token: '--border-subtle',hex: '#1E2F4D', usage: '기본 선' },
              { token: '--border-active',hex: '#2A4A80', usage: '활성 선/강조' },
              { token: '--accent-blue',  hex: '#4A9EFF', usage: '주요 강조' },
              { token: '--accent-cyan',  hex: '#00D4FF', usage: '와이어프레임 라인' },
              { token: '--text-primary', hex: '#E8EDF5', usage: '본문 텍스트' },
              { token: '--text-muted',   hex: '#5A7AB0', usage: '보조 텍스트' },
              { token: '--text-label',   hex: '#3A5A8A', usage: '레이블/메타' },
            ],
            typography: [
              { token: 'font-mono', size: '—', usage: 'JetBrains Mono — 헤딩, 레이블, 코드' },
              { token: 'font-sans', size: '—', usage: 'Inter — 본문' },
              { token: 'text-2xl', size: '2.25rem / 36px', usage: '페이지 타이틀' },
              { token: 'text-xl',  size: '1.5rem / 24px',  usage: '섹션 제목' },
              { token: 'text-base',size: '0.875rem / 14px', usage: '본문' },
              { token: 'step-label',size: '0.625rem / 10px', usage: 'Step 레이블 (uppercase, 0.15em spacing)' },
            ],
          },
          cssVariables: `/* Portfolio Website — Design Tokens */
:root {
  /* Background */
  --bg-base:      #060B18;
  --bg-surface:   #0D1526;
  --bg-elevated:  #14203A;

  /* Border */
  --border-subtle: #1E2F4D;
  --border-active: #2A4A80;

  /* Accent */
  --accent-blue: #4A9EFF;
  --accent-cyan: #00D4FF;   /* 와이어프레임 라인 */

  /* Text */
  --text-primary: #E8EDF5;
  --text-muted:   #5A7AB0;
  --text-label:   #3A5A8A;

  /* Font */
  --font-mono: 'JetBrains Mono', 'Courier New', monospace;
  --font-sans: 'Inter', system-ui, sans-serif;
}

/* Wireframe Blueprint Grid */
.blueprint-bg {
  background-image:
    linear-gradient(rgba(42,74,128,0.15) 1px, transparent 1px),
    linear-gradient(90deg, rgba(42,74,128,0.15) 1px, transparent 1px),
    linear-gradient(rgba(42,74,128,0.05) 1px, transparent 1px),
    linear-gradient(90deg, rgba(42,74,128,0.05) 1px, transparent 1px);
  background-size: 64px 64px, 64px 64px, 16px 16px, 16px 16px;
}`,
          images: [],
        } as Step4Content,
      },
      step5: {
        title: '화면 목록',
        subtitle: 'Screen List',
        content: {
          screens: [
            { id: 's1', name: '메인 갤러리 페이지', image: '', caption: '5개 프로젝트 썸네일 그리드 — 와이어프레임 카드 스타일' },
            { id: 's2', name: '프로젝트 상세 — Hero', image: '', caption: '프로젝트명 + 카테고리 + 블루프린트 배경' },
            { id: 's3', name: '사이드 스티키 내비게이션', image: '', caption: '6단계 스텝 수직 타임라인 + 활성 도트 인디케이터' },
            { id: 's4', name: '상단 프로그레스 바', image: '', caption: 'cyan 그라디언트 + glow 효과 + 스텝 카운터' },
            { id: 's5', name: 'Step 4 — 토큰 뷰어', image: '', caption: 'Visual / JSON / CSS 탭 전환 인터랙티브 컴포넌트' },
            { id: 's6', name: '관리자 편집 패널', image: '', caption: 'JSON 에디터 + Save 버튼 — Low-fi 시스템 UI 스타일' },
          ],
          body: 'Next.js App Router + Tailwind CSS. Firebase Auth(Google Login) + Firestore CMS 연동.',
        } as Step5Content,
      },
      step6: {
        title: '플로우 & QA',
        subtitle: 'Flow, Guide & QA',
        content: {
          body: '관리자 편집 플로우와 방문자 탐색 플로우 두 가지로 구성. Firebase 실시간 업데이트로 코드 배포 없이 컨텐츠 수정 가능.',
          userFlows: [
            {
              name: '방문자 탐색 플로우',
              steps: [
                '메인 갤러리 → 프로젝트 카드 클릭',
                '프로젝트 상세 페이지 진입 (Hero)',
                '사이드 내비게이션으로 6단계 순서 탐색',
                'Step 4 토큰 뷰어에서 Visual/JSON/CSS 탭 전환',
                '스크롤로 다음 스텝 이동 — 프로그레스 바 업데이트',
              ],
            },
            {
              name: '관리자 편집 플로우',
              steps: [
                '우하단 [ADMIN LOGIN] 클릭',
                'Google Login 팝업 → 관리자 이메일 인증',
                '각 섹션 [EDIT] 버튼 활성화',
                'JSON 에디터에서 컨텐츠 수정',
                'SAVE 클릭 → Firestore 실시간 업데이트',
              ],
            },
          ],
          qaItems: [
            { id: 'q1', status: 'pending', label: '비관리자 이메일로 로그인 시 Edit 버튼 미노출 확인' },
            { id: 'q2', status: 'pending', label: '스크롤 감지 → 사이드 스텝 활성화 정확도 확인' },
            { id: 'q3', status: 'pending', label: '블루프린트 그리드 배경 퍼포먼스 (repaint 최소화)' },
            { id: 'q4', status: 'pending', label: 'Firestore 실시간 업데이트 반영 속도' },
            { id: 'q5', status: 'pending', label: '모바일 반응형 — 사이드바 → 하단 탭 전환' },
          ],
          images: [],
        } as Step6Content,
      },
    },
  },
]

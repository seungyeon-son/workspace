import FolderNav from '@/components/FolderNav'

export const metadata = {
  title: 'Lab — 손승연',
  description: '디자인 실험, 탐구, 현재 공부 중인 것들.',
}

const EXPERIMENTS = [
  {
    num: '001',
    status: 'ONGOING',
    title: 'Typography Scale System',
    desc:
      '세리프와 산세리프의 대비를 수치화하는 타입 스케일 실험. 시각적 위계를 만드는 최적의 비율을 탐구합니다.',
    tags: ['Typography', 'Visual Hierarchy'],
  },
  {
    num: '002',
    status: 'COMPLETE',
    title: 'Neutral Palette Study',
    desc:
      '완전한 흑백 사이의 뉴트럴 컬러 팔레트 구축. 종이, 콘크리트, 리넨 등 물성에서 색을 추출합니다.',
    tags: ['Color', 'Design System'],
  },
  {
    num: '003',
    status: 'ONGOING',
    title: 'Grid as Language',
    desc:
      '그리드를 미적 도구가 아닌 커뮤니케이션 수단으로 사용하는 레이아웃 실험. 스위스 스타일에서 출발합니다.',
    tags: ['Layout', 'Editorial'],
  },
  {
    num: '004',
    status: 'PLANNED',
    title: 'Micro-interaction Patterns',
    desc:
      '버튼 클릭, 스크롤, 호버 등 미세 인터랙션의 패턴 라이브러리 구축. 느낌의 차이를 수치로 정의합니다.',
    tags: ['Motion', 'Interaction'],
  },
  {
    num: '005',
    status: 'PLANNED',
    title: 'Component Stress Test',
    desc:
      '하나의 컴포넌트를 극한의 데이터 케이스(빈값, 초과값, 멀티라인)에서 테스트하는 디자인 QA 방법론.',
    tags: ['Design System', 'QA'],
  },
]

const READING = [
  {
    title: 'Thinking with Type',
    author: 'Ellen Lupton',
    note: '타이포그래피를 공간으로 이해하는 방법. 한 달째 곁에 두고 있음.',
  },
  {
    title: 'The Design of Everyday Things',
    author: 'Don Norman',
    note: '어포던스와 피드백의 개념이 UI 설계에 직결된다는 것을 재확인.',
  },
  {
    title: 'Refactoring UI',
    author: 'Adam Wathan & Steve Schoger',
    note: '디자이너와 개발자 사이의 언어를 좁혀주는 실용서.',
  },
  {
    title: 'Grid Systems in Graphic Design',
    author: 'Josef Müller-Brockmann',
    note: '그리드는 제약이 아니라 자유라는 것. 지금의 포트폴리오 레이아웃에 직접 영향.',
  },
]

const NOW = [
  { label: 'Studying', value: 'Design Systems @ Zero Height 문서 분석' },
  { label: 'Building', value: '이 포트폴리오 — Lab 페이지 실험 중' },
  { label: 'Reading', value: 'Grid Systems in Graphic Design' },
  { label: 'Exploring', value: 'Framer Motion + Next.js 인터랙션' },
  { label: 'Listening', value: 'Dieter Rams 다큐멘터리 재시청' },
]

const STATUS_STYLE: Record<string, string> = {
  ONGOING:  'text-[#706C62] border-[#C8C5BC]',
  COMPLETE: 'text-[#4A7C59] border-[#4A7C59]/30',
  PLANNED:  'text-[#9A9690] border-[#9A9690]/40',
}

export default function LabPage() {
  return (
    <div className="min-h-screen" style={{ background: 'var(--bg-paper)' }}>
      <FolderNav active="lab" />

      {/* ── HERO ── */}
      <section className="border-b border-[#C8C5BC]">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1px_1fr_auto]">

          <div className="px-8 sm:px-10 py-12 lg:py-16 flex flex-col justify-between gap-8 min-h-[36vh]">
            <p className="section-label">Lab · 실험과 탐구</p>
            <div>
              <h1 className="font-serif font-bold italic
                             text-[clamp(3rem,7vw,5.5rem)] leading-[1.05]
                             tracking-[-0.02em] text-[#1E1B16]">
                Design<br />Lab.
              </h1>
              <p className="font-mono text-[10px] tracking-[0.18em] text-[#9A9690] mt-4 uppercase">
                Experiments · Studies · WIP
              </p>
            </div>
          </div>

          <div className="hidden lg:block bg-[#C8C5BC]" />

          <div className="px-8 sm:px-10 py-12 lg:py-16 flex flex-col justify-center
                          border-t border-[#C8C5BC] lg:border-t-0">
            <p className="font-sans text-[13px] text-[#4A4640] leading-[1.9] max-w-sm">
              포트폴리오에 들어가지 않는 것들을 여기에 모읍니다.
              완성되지 않아도 괜찮습니다. 실험은 실패해도 기록입니다.
            </p>
            <div className="mt-8 flex items-center gap-0">
              <div className="pr-8">
                <p className="font-serif text-3xl text-[#1E1B16]">{EXPERIMENTS.length}</p>
                <p className="section-label mt-1">Experiments</p>
              </div>
              <div className="w-px h-10 bg-[#C8C5BC]" />
              <div className="px-8">
                <p className="font-serif text-3xl text-[#1E1B16]">{READING.length}</p>
                <p className="section-label mt-1">Reading List</p>
              </div>
            </div>
          </div>

          <div className="hidden lg:flex items-center justify-center
                          px-10 border-l border-[#C8C5BC]">
            <span className="font-serif italic font-bold select-none leading-none
                             text-[7rem] text-[#D8D5CD]">
              ⌘
            </span>
          </div>
        </div>
      </section>

      {/* ── NOW ── */}
      <section className="border-b border-[#C8C5BC]">
        <div className="px-8 sm:px-10 py-10">
          <p className="section-label mb-6">— Now · 지금 이 순간</p>
          <div className="flex flex-wrap gap-0">
            {NOW.map((item, i) => (
              <div key={i}
                   className="flex items-baseline gap-3 border-r border-[#C8C5BC]
                              last:border-r-0 pr-6 mr-6 last:mr-0 last:pr-0 py-2">
                <span className="font-mono text-[9px] tracking-[0.18em]
                                 text-[#9A9690] shrink-0 uppercase">
                  {item.label}
                </span>
                <span className="font-sans text-[12px] text-[#4A4640]">
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── EXPERIMENTS ── */}
      <section className="border-b border-[#C8C5BC]">
        <div className="px-8 sm:px-10 py-16">
          <div className="flex items-end justify-between mb-12 pb-6 border-b border-[#C8C5BC]">
            <div>
              <p className="section-label mb-3">— Experiments</p>
              <h2 className="font-serif font-bold
                             text-[clamp(2rem,4.5vw,3.2rem)]
                             leading-[1.05] tracking-[-0.02em] text-[#1E1B16]">
                {EXPERIMENTS.length}개의 실험.
              </h2>
            </div>
            <div className="hidden sm:flex items-center gap-4">
              {['ONGOING', 'COMPLETE', 'PLANNED'].map(s => (
                <span key={s}
                      className={`font-mono text-[9px] tracking-[0.15em]
                                  border px-2.5 py-1 ${STATUS_STYLE[s]}`}>
                  {s}
                </span>
              ))}
            </div>
          </div>

          {/* 그리드 — 러프하게 2+3 레이아웃 */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
            {EXPERIMENTS.map((exp, i) => {
              const spanClass =
                i === 0 ? 'lg:col-span-7' :
                i === 1 ? 'lg:col-span-5' :
                'lg:col-span-4'
              return (
                <div key={exp.num}
                     className={`doc-card p-7 flex flex-col gap-5 ${spanClass}`}>
                  <div className="flex items-start justify-between">
                    <span className="font-serif italic font-bold text-4xl
                                     text-[#D8D5CD] leading-none select-none">
                      {exp.num}
                    </span>
                    <span className={`font-mono text-[9px] tracking-[0.15em]
                                      border px-2 py-0.5 ${STATUS_STYLE[exp.status]}`}>
                      {exp.status}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-serif font-bold text-base text-[#1E1B16] mb-2.5">
                      {exp.title}
                    </h3>
                    <p className="font-sans text-[12px] text-[#706C62] leading-[1.8]">
                      {exp.desc}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 mt-auto pt-2 border-t border-[#C8C5BC]">
                    {exp.tags.map(tag => (
                      <span key={tag}
                            className="font-mono text-[9px] tracking-[0.12em]
                                       text-[#9A9690] uppercase">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── READING LIST ── */}
      <section className="border-b border-[#C8C5BC]">
        <div className="px-8 sm:px-10 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1px_2fr] gap-0">

            <div className="lg:pr-10 pb-10 lg:pb-0">
              <p className="section-label mb-3">— Reading</p>
              <h2 className="font-serif font-bold
                             text-[clamp(1.8rem,3.5vw,2.8rem)]
                             leading-[1.1] tracking-[-0.02em] text-[#1E1B16]">
                책과<br />
                <em className="text-[#9A9690] font-normal">영향.</em>
              </h2>
              <p className="font-sans text-[12px] text-[#706C62] leading-[1.8] mt-5 max-w-xs">
                디자인에 직접적인 영향을 준 책들. 완독이 아니어도 괜찮습니다.
              </p>
            </div>

            <div className="hidden lg:block bg-[#C8C5BC]" />

            <div className="lg:pl-10 border-t border-[#C8C5BC] lg:border-t-0 pt-10 lg:pt-0">
              <div className="space-y-0">
                {READING.map((book, i) => (
                  <div key={i}
                       className="border-b border-[#C8C5BC] py-5 last:border-0
                                  grid grid-cols-[auto_1fr] gap-5">
                    <span className="font-serif italic font-bold text-2xl
                                     text-[#D8D5CD] leading-none select-none pt-0.5">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h3 className="font-serif font-bold text-base text-[#1E1B16]">
                        {book.title}
                      </h3>
                      <p className="font-mono text-[9px] tracking-[0.12em]
                                    text-[#9A9690] mt-0.5 mb-2">
                        — {book.author}
                      </p>
                      <p className="font-sans text-[12px] text-[#706C62] leading-[1.7]">
                        {book.note}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="py-6">
        <div className="px-8 sm:px-10 flex items-center justify-between flex-wrap gap-3">
          <span className="font-serif font-bold italic text-[#1E1B16] text-base">손승연</span>
          <span className="section-label">Lab · Ongoing · 2024—2026</span>
        </div>
      </footer>
    </div>
  )
}

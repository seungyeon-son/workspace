import FolderNav from '@/components/FolderNav'

export const metadata = {
  title: 'Lab — 손승연',
  description: '디자인 실험, 탐구, 현재 공부 중인 것들.',
}

const EXPERIMENTS = [
  { num: '001', status: 'ONGOING',  cat: 'system',   title: 'Typography Scale System',   desc: '세리프와 산세리프의 대비를 수치화하는 타입 스케일 실험. 시각적 위계를 만드는 최적의 비율을 탐구합니다.', tags: ['Typography', 'Visual Hierarchy'] },
  { num: '002', status: 'COMPLETE', cat: 'brand',    title: 'Neutral Palette Study',     desc: '완전한 흑백 사이의 뉴트럴 컬러 팔레트 구축. 종이, 콘크리트, 리넨 등 물성에서 색을 추출합니다.', tags: ['Color', 'Design System'] },
  { num: '003', status: 'ONGOING',  cat: 'ui',       title: 'Grid as Language',          desc: '그리드를 미적 도구가 아닌 커뮤니케이션 수단으로 사용하는 레이아웃 실험. 스위스 스타일에서 출발합니다.', tags: ['Layout', 'Editorial'] },
  { num: '004', status: 'PLANNED',  cat: 'dev',      title: 'Micro-interaction Patterns',desc: '버튼 클릭, 스크롤, 호버 등 미세 인터랙션의 패턴 라이브러리 구축. 느낌의 차이를 수치로 정의합니다.', tags: ['Motion', 'Interaction'] },
  { num: '005', status: 'PLANNED',  cat: 'research', title: 'Component Stress Test',     desc: '하나의 컴포넌트를 극한의 데이터 케이스(빈값, 초과값, 멀티라인)에서 테스트하는 디자인 QA 방법론.', tags: ['Design System', 'QA'] },
]

const READING = [
  { title: 'Thinking with Type',            author: 'Ellen Lupton',                  note: '타이포그래피를 공간으로 이해하는 방법. 한 달째 곁에 두고 있음.' },
  { title: 'The Design of Everyday Things', author: 'Don Norman',                    note: '어포던스와 피드백의 개념이 UI 설계에 직결된다는 것을 재확인.' },
  { title: 'Refactoring UI',                author: 'Adam Wathan & Steve Schoger',   note: '디자이너와 개발자 사이의 언어를 좁혀주는 실용서.' },
  { title: 'Grid Systems in Graphic Design',author: 'Josef Müller-Brockmann',        note: '그리드는 제약이 아니라 자유라는 것. 지금의 포트폴리오 레이아웃에 직접 영향.' },
]

const NOW = [
  { label: 'Studying',  value: 'Design Systems @ Zero Height 문서 분석' },
  { label: 'Building',  value: '이 포트폴리오 — Lab 페이지 실험 중' },
  { label: 'Reading',   value: 'Grid Systems in Graphic Design' },
  { label: 'Exploring', value: 'Framer Motion + Next.js 인터랙션' },
  { label: 'Listening', value: 'Dieter Rams 다큐멘터리 재시청' },
]

const STATUS_STYLE: Record<string, { className: string; dot: string }> = {
  ONGOING:  { className: 'text-[var(--accent-orange)] border-[var(--accent-orange)]/55', dot: 'var(--accent-orange)' },
  COMPLETE: { className: 'text-[var(--accent-green)] border-[var(--accent-green)]/55',   dot: 'var(--accent-green)' },
  PLANNED:  { className: 'text-[var(--text-label)] border-[var(--text-label)]/45',       dot: 'var(--text-label)' },
}

const BORDER = 'border-[var(--border)]'

export default function LabPage() {
  const ongoing = EXPERIMENTS.filter(e => e.status === 'ONGOING').length
  const complete = EXPERIMENTS.filter(e => e.status === 'COMPLETE').length
  const planned = EXPERIMENTS.filter(e => e.status === 'PLANNED').length

  return (
    <div className="min-h-screen" style={{ background: 'var(--bg-paper)' }}>
      <FolderNav active="lab" />

      {/* ── HERO ── */}
      <section className={`border-b ${BORDER}`}>
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1px_1fr_160px]">

            <div className="py-10 lg:py-12 pr-0 lg:pr-10 flex flex-col justify-between gap-6 min-h-[28vh] relative">
              <p className="section-label">— Lab · Drawer 03 / Experiments & Studies</p>
              <div>
                <h1 className="font-serif font-bold italic
                               text-[clamp(2.4rem,5vw,4rem)] leading-[1.06]
                               tracking-[-0.02em] text-[var(--text-primary)]">
                  Design<br />Lab.
                </h1>
                <p className="font-mono text-[9px] tracking-[0.2em] text-[var(--text-label)] mt-3 uppercase">
                  Experiments · Studies · WIP
                </p>
              </div>
            </div>

            <div className="hidden lg:block bg-[var(--border)]" />

            <div className={`py-10 lg:py-12 lg:px-10 flex flex-col justify-between
                            border-t ${BORDER} lg:border-t-0 gap-6`}>
              <p className="font-sans text-[13px] text-[#3E3C38] leading-[1.85]">
                포트폴리오에 들어가지 않는 것들을 여기에 모읍니다.
                완성되지 않아도 괜찮습니다. <em>실험은 실패해도 기록입니다.</em>
              </p>
              <div className="flex items-center flex-wrap">
                <div className="pr-6 flex items-center gap-2">
                  <span className="inline-block w-1.5 h-1.5 rounded-full"
                        style={{ background: 'var(--accent-orange)' }} />
                  <p className="font-serif text-2xl text-[var(--text-primary)]">{ongoing}</p>
                  <p className="section-label">Ongoing</p>
                </div>
                <div className="w-px h-8 bg-[var(--border)]" />
                <div className="px-6 flex items-center gap-2">
                  <span className="inline-block w-1.5 h-1.5 rounded-full"
                        style={{ background: 'var(--accent-green)' }} />
                  <p className="font-serif text-2xl text-[var(--text-primary)]">{complete}</p>
                  <p className="section-label">Done</p>
                </div>
                <div className="w-px h-8 bg-[var(--border)]" />
                <div className="pl-6 flex items-center gap-2">
                  <span className="inline-block w-1.5 h-1.5 rounded-full"
                        style={{ background: 'var(--text-label)' }} />
                  <p className="font-serif text-2xl text-[var(--text-primary)]">{planned}</p>
                  <p className="section-label">Planned</p>
                </div>
              </div>
            </div>

            <div className={`hidden lg:flex items-center justify-center border-l ${BORDER} relative`}>
              <span className="font-serif italic font-bold select-none leading-none
                               text-[5rem] text-[#DDD9D0]">
                ⌘
              </span>
              <span className="stamp absolute bottom-6 right-3">WIP</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── NOW (마키 라인) ── */}
      <section className={`border-b ${BORDER} bg-[var(--bg-surface)]/30 marquee-wrap`}>
        <div className="py-3">
          <div className="marquee-track px-6">
            {[...NOW, ...NOW].map((item, i) => (
              <span key={i}
                    className="inline-flex items-baseline gap-2 mr-7 whitespace-nowrap">
                <span className="inline-block w-1.5 h-1.5 rounded-full"
                      style={{ background: 'var(--accent-red)' }} />
                <span className="font-mono text-[9px] tracking-[0.16em]
                                 text-[var(--text-label)] uppercase">
                  Now / {item.label}
                </span>
                <span className="font-sans text-[12px] text-[#3E3C38]">
                  {item.value}
                </span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── EXPERIMENTS ── */}
      <section className={`border-b ${BORDER}`}>
        <div className="container-wide py-10">
          <div className={`flex items-end justify-between mb-6 pb-5 border-b ${BORDER} gap-4 flex-wrap`}>
            <div>
              <p className="section-label mb-2">— Experiments · Card Catalog (Lab/EX)</p>
              <h2 className="font-serif font-bold
                             text-[clamp(1.5rem,3vw,2.4rem)]
                             leading-[1.05] tracking-[-0.02em] text-[var(--text-primary)]">
                {EXPERIMENTS.length}개의 실험.
              </h2>
            </div>
            <div className="hidden sm:flex items-center gap-2 flex-wrap">
              <span className="section-label opacity-60 mr-1">Filter</span>
              {(['ONGOING', 'COMPLETE', 'PLANNED'] as const).map(s => (
                <span key={s}
                      className={`font-mono text-[9px] tracking-[0.14em] uppercase
                                  border px-2 py-1 inline-flex items-center gap-1.5
                                  ${STATUS_STYLE[s].className}`}>
                  <span className="inline-block w-1.5 h-1.5 rounded-full"
                        style={{ background: STATUS_STYLE[s].dot }} />
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
            {EXPERIMENTS.map((exp, i) => {
              const span = i === 0 ? 'lg:col-span-7' : i === 1 ? 'lg:col-span-5' : 'lg:col-span-4'
              const tapeClass = ['tape--yellow', 'tape--pink', 'tape--cyan'][i % 3]
              const tapePos   = ['tape--tl', 'tape--tr', 'tape--tc'][i % 3]
              return (
                <div key={exp.num}
                     className={`doc-card p-5 flex flex-col gap-4 ${span} relative overflow-hidden`}>
                  <span className="index-bar" data-cat={exp.cat} />
                  <span className={`tape ${tapeClass} ${tapePos}`} aria-hidden />

                  <div className="flex items-start justify-between">
                    <span className="font-serif italic font-bold text-3xl
                                     text-[#DDD9D0] leading-none select-none">
                      {exp.num}
                    </span>
                    <span className={`font-mono text-[8px] tracking-[0.14em] uppercase
                                      border px-2 py-0.5 inline-flex items-center gap-1.5
                                      ${STATUS_STYLE[exp.status].className}`}>
                      <span className="inline-block w-1 h-1 rounded-full"
                            style={{ background: STATUS_STYLE[exp.status].dot }} />
                      {exp.status}
                    </span>
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5 mb-1.5 flex-wrap">
                      <span className="catalog-id">EX-{exp.num}</span>
                      <span className="cat-chip" data-cat={exp.cat}>{exp.cat}</span>
                    </div>
                    <h3 className="font-serif font-bold text-[14px] text-[var(--text-primary)] mb-1.5">
                      {exp.title}
                    </h3>
                    <p className="font-sans text-[12px] text-[var(--text-muted)] leading-[1.8]">
                      {exp.desc}
                    </p>
                  </div>
                  <div className={`flex flex-wrap gap-2 pt-2 border-t ${BORDER} mt-auto`}>
                    {exp.tags.map(tag => (
                      <span key={tag} className="font-mono text-[9px] tracking-[0.1em]
                                                  text-[var(--text-label)] uppercase">
                        #{tag}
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
      <section className={`border-b ${BORDER}`}>
        <div className="container-wide py-10">
          <div className="grid grid-cols-1 lg:grid-cols-[220px_1px_1fr] gap-0">

            <div className="lg:pr-8 pb-6 lg:pb-0 relative">
              <p className="section-label mb-2">— Reading · Shelf 02</p>
              <h2 className="font-serif font-bold
                             text-[clamp(1.5rem,2.8vw,2.2rem)]
                             leading-[1.1] tracking-[-0.02em] text-[var(--text-primary)]">
                책과<br />
                <em className="text-[var(--text-label)] font-normal">영향.</em>
              </h2>
              <p className="font-sans text-[12px] text-[var(--text-muted)] leading-[1.8] mt-4">
                디자인에 직접적인 영향을 준 책들. 완독이 아니어도 괜찮습니다.
              </p>

              <div className="hidden lg:block sticky-note mt-6 max-w-[180px]">
                Quote, mark,<br />
                steal, reuse.
              </div>
            </div>

            <div className="hidden lg:block bg-[var(--border)]" />

            <div className={`lg:pl-8 border-t ${BORDER} lg:border-t-0 pt-6 lg:pt-0`}>
              {READING.map((book, i) => (
                <div key={i}
                     className={`border-b ${BORDER} py-4 last:border-0
                                grid grid-cols-[36px_1fr] gap-4 relative`}>
                  <span className="font-serif italic font-bold text-xl
                                   text-[#DDD9D0] leading-none select-none pt-0.5">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <div className="flex items-center gap-1.5 mb-1 flex-wrap">
                      <h3 className="font-serif font-bold text-[14px] text-[var(--text-primary)]">
                        {book.title}
                      </h3>
                    </div>
                    <p className="font-mono text-[9px] tracking-[0.1em]
                                  text-[var(--text-label)] mt-0.5 mb-1.5">
                      — {book.author}
                    </p>
                    <p className="font-sans text-[12px] text-[var(--text-muted)] leading-[1.7]">
                      {book.note}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="py-5">
        <div className="container-wide flex items-center justify-between flex-wrap gap-3">
          <span className="font-serif font-bold italic text-[var(--text-primary)]">손승연</span>
          <span className="section-label">Lab · Ongoing · 2024—2026</span>
        </div>
      </footer>
    </div>
  )
}

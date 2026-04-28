import FolderNav from '@/components/FolderNav'

export const metadata = {
  title: 'Studio — 손승연',
  description: '디자인 철학, 프로세스, 경력을 소개합니다.',
}

const PHILOSOPHY = [
  {
    num: 'A',
    title: 'Research First',
    body:
      '디자인은 가설이 아닌 관찰에서 시작합니다. 사용자 인터뷰, 사용성 테스트, 데이터 분석을 거쳐 문제를 정의한 후 비로소 스케치를 시작합니다.',
  },
  {
    num: 'B',
    title: 'Process is Product',
    body:
      '완성된 화면만큼 과정이 중요합니다. 왜 이 컬러인지, 왜 이 컴포넌트인지 — 모든 결정에는 근거가 있어야 하고, 그 근거를 문서로 남깁니다.',
  },
  {
    num: 'C',
    title: 'Build What You Design',
    body:
      'Figma에서 멈추지 않고 Next.js + Tailwind로 직접 구현합니다. 구현 가능성을 이해하는 디자이너가 더 좋은 디자인을 만든다고 믿습니다.',
  },
]

const PROCESS_STEPS = [
  {
    num: '01',
    label: 'Overview',
    desc: '프로젝트 목표, 타깃 사용자, 범위(scope)를 정의합니다. 모든 팀원이 같은 방향을 바라볼 수 있도록 컨텍스트를 문서화합니다.',
  },
  {
    num: '02',
    label: 'Research',
    desc: '사용자 인터뷰, 설문, 경쟁사 분석, 시장 조사를 통해 데이터를 수집하고 핵심 인사이트를 도출합니다.',
  },
  {
    num: '03',
    label: 'Concept',
    desc: '인사이트를 바탕으로 디자인 방향성을 결정합니다. 무드보드, 스타일 레퍼런스, 핵심 컨셉을 정의합니다.',
  },
  {
    num: '04',
    label: 'System',
    desc: '디자인 시스템을 구축합니다. 컬러 토큰, 타이포그래피 스케일, 컴포넌트 라이브러리를 설계합니다.',
  },
  {
    num: '05',
    label: 'Screens',
    desc: '전체 화면 목록을 제작합니다. 각 화면의 상태(empty, loading, error)와 인터랙션을 정의합니다.',
  },
  {
    num: '06',
    label: 'Flow & QA',
    desc: '사용자 플로우를 완성하고 품질 검증을 진행합니다. Handoff 이후에도 개발팀과 협업하여 구현을 감수합니다.',
  },
]

const TIMELINE = [
  {
    period: '2024 — 현재',
    role: 'UI/UX Designer + Frontend Developer',
    desc: 'Figma에서 설계하고 Next.js로 직접 구현하는 풀스택 디자인 워크플로우.',
  },
  {
    period: '2023 — 2024',
    role: 'Design Study · UI/UX 집중 학습',
    desc: '사용자 리서치 방법론, 디자인 시스템, 인터랙션 디자인을 체계적으로 학습.',
  },
  {
    period: '2022 — 2023',
    role: 'Frontend Development 입문',
    desc: 'React, TypeScript, Tailwind CSS를 학습하며 디자인과 개발의 접점을 탐구.',
  },
]

export default function StudioPage() {
  return (
    <div className="min-h-screen" style={{ background: 'var(--bg-paper)' }}>
      <FolderNav active="studio" />

      {/* ── HERO ── */}
      <section className="border-b border-[#C8C5BC]">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1px_1fr_auto]">

          <div className="px-8 sm:px-10 py-12 lg:py-16 flex flex-col justify-between gap-8 min-h-[36vh]">
            <p className="section-label">Studio · 디자이너 소개</p>
            <div>
              <h1 className="font-serif font-bold italic
                             text-[clamp(3rem,7vw,5.5rem)] leading-[1.05]
                             tracking-[-0.02em] text-[#1E1B16]">
                About<br />Studio.
              </h1>
              <p className="font-mono text-[10px] tracking-[0.18em] text-[#9A9690] mt-4 uppercase">
                손승연 · UI/UX Designer
              </p>
            </div>
          </div>

          <div className="hidden lg:block bg-[#C8C5BC]" />

          <div className="px-8 sm:px-10 py-12 lg:py-16 flex flex-col justify-center
                          border-t border-[#C8C5BC] lg:border-t-0">
            <p className="font-sans text-[13px] text-[#4A4640] leading-[1.9] max-w-sm">
              사용자 리서치와 데이터를 기반으로 UI/UX를 설계하고,
              직접 프론트엔드로 구현하는 디자이너입니다.
            </p>
            <p className="font-sans text-[13px] text-[#706C62] leading-[1.9] max-w-sm mt-4">
              단순히 예쁜 화면보다 <em>왜 이 디자인인가</em>를 설명할 수 있는
              근거 있는 작업을 추구합니다.
            </p>
          </div>

          <div className="hidden lg:flex items-center justify-center
                          px-10 border-l border-[#C8C5BC]">
            <span className="font-serif italic font-bold select-none leading-none
                             text-[7rem] text-[#D8D5CD]">
              SY
            </span>
          </div>
        </div>
      </section>

      {/* ── PHILOSOPHY ── */}
      <section className="border-b border-[#C8C5BC]">
        <div className="px-8 sm:px-10 py-16">
          <p className="section-label mb-3">— Design Philosophy</p>
          <h2 className="font-serif font-bold text-[clamp(1.8rem,3.5vw,2.8rem)]
                         leading-[1.1] tracking-[-0.02em] text-[#1E1B16] mb-12">
            세 가지 원칙.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {PHILOSOPHY.map(item => (
              <div key={item.num}
                   className="doc-card p-8 flex flex-col gap-5">
                <span className="font-serif italic font-bold text-5xl text-[#D8D5CD]
                                 leading-none select-none">
                  {item.num}
                </span>
                <div>
                  <h3 className="font-serif font-bold text-lg text-[#1E1B16] mb-3">
                    {item.title}
                  </h3>
                  <p className="font-sans text-[13px] text-[#706C62] leading-[1.8]">
                    {item.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6-STEP PROCESS ── */}
      <section className="border-b border-[#C8C5BC]">
        <div className="px-8 sm:px-10 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1px_2fr] gap-0">

            <div className="lg:pr-10 pb-10 lg:pb-0">
              <p className="section-label mb-3">— Process</p>
              <h2 className="font-serif font-bold
                             text-[clamp(1.8rem,3.5vw,2.8rem)]
                             leading-[1.1] tracking-[-0.02em] text-[#1E1B16]">
                모든 프로젝트는<br />
                <em className="text-[#9A9690] font-normal">6단계로.</em>
              </h2>
              <p className="font-sans text-[12px] text-[#706C62] leading-[1.8] mt-6 max-w-xs">
                리서치에서 QA까지, 단계마다 산출물과
                근거를 문서화합니다. 과정이 곧 포트폴리오입니다.
              </p>
            </div>

            <div className="hidden lg:block bg-[#C8C5BC]" />

            <div className="lg:pl-10 border-t border-[#C8C5BC] lg:border-t-0 pt-10 lg:pt-0">
              <div className="space-y-0">
                {PROCESS_STEPS.map((step, i) => (
                  <div key={step.num}
                       className="flex gap-6 sm:gap-10 border-b border-[#C8C5BC]
                                  py-5 last:border-0">
                    <div className="shrink-0 flex flex-col items-center gap-1">
                      <span className="font-mono text-[9px] tracking-[0.2em] text-[#9A9690]">
                        {step.num}
                      </span>
                      {i < PROCESS_STEPS.length - 1 && (
                        <span className="w-px flex-1 min-h-[20px] bg-[#D8D5CD] mx-auto mt-1" />
                      )}
                    </div>
                    <div className="pb-1">
                      <h3 className="font-serif font-bold text-base text-[#1E1B16] mb-1.5">
                        {step.label}
                      </h3>
                      <p className="font-sans text-[12px] text-[#706C62] leading-[1.8]">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TIMELINE ── */}
      <section className="border-b border-[#C8C5BC]">
        <div className="px-8 sm:px-10 py-16">
          <p className="section-label mb-3">— Background</p>
          <h2 className="font-serif font-bold
                         text-[clamp(1.8rem,3.5vw,2.8rem)]
                         leading-[1.1] tracking-[-0.02em] text-[#1E1B16] mb-12">
            타임라인.
          </h2>

          <div className="space-y-0 max-w-2xl">
            {TIMELINE.map((item, i) => (
              <div key={i}
                   className="grid grid-cols-[140px_1px_1fr] gap-6
                              border-b border-[#C8C5BC] py-6 last:border-0">
                <span className="font-mono text-[10px] tracking-[0.12em]
                                 text-[#9A9690] pt-0.5 leading-relaxed">
                  {item.period}
                </span>
                <div className="bg-[#C8C5BC]" />
                <div>
                  <h3 className="font-serif font-bold text-base text-[#1E1B16] mb-2">
                    {item.role}
                  </h3>
                  <p className="font-sans text-[12px] text-[#706C62] leading-[1.8]">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="py-6">
        <div className="px-8 sm:px-10 flex items-center justify-between flex-wrap gap-3">
          <span className="font-serif font-bold italic text-[#1E1B16] text-base">손승연</span>
          <span className="section-label">Studio · 2024—2026</span>
        </div>
      </footer>
    </div>
  )
}

import Link from 'next/link'
import { getAllProjects } from '@/lib/firestore'
import AdminToolbar from '@/components/AdminToolbar'
import FolderNav from '@/components/FolderNav'
import type { Project } from '@/data/projects'

export const revalidate = 60

const TECH_STACK = [
  { cat: 'DESIGN',   color: 'pink',    tools: ['Figma', 'Adobe XD', 'Illustrator'] },
  { cat: 'FRONTEND', color: 'green',   tools: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'] },
  { cat: 'BACKEND',  color: 'cyan',    tools: ['Firebase', 'Supabase', 'Node.js'] },
  { cat: 'WORKFLOW', color: 'orange',  tools: ['Vercel', 'GitHub', 'Notion'] },
]

const STACK_DOT: Record<string, string> = {
  pink:   'var(--accent-pink)',
  green:  'var(--accent-green)',
  cyan:   'var(--accent-cyan)',
  orange: 'var(--accent-orange)',
}

/* ── 프로젝트 type → 카테고리 슬러그 매핑 ─────────────── */
function typeToCat(t: string): string {
  const k = t.toLowerCase()
  if (k.includes('landing'))  return 'landing'
  if (k.includes('brand'))    return 'brand'
  if (k.includes('ui') || k.includes('ux')) return 'ui'
  if (k.includes('dev') || k.includes('front')) return 'dev'
  if (k.includes('research')) return 'research'
  if (k.includes('system'))   return 'system'
  return 'default'
}

function primaryCat(types: string[]): string {
  return typeToCat(types[0] || '')
}

/* ── 프로젝트 카탈로그 번호 ─────────────────────────── */
function catalogNumber(year: string, order: number): string {
  const yy = (year || '').toString().slice(-2)
  const seq = String(order).padStart(3, '0')
  return `SY-${yy}-${seq}`
}

export default async function HomePage() {
  const projects = await getAllProjects()

  // 필터 데이터 — 카테고리별 카운트
  const allTypes = Array.from(
    new Set(projects.flatMap(p => p.type))
  ).sort()
  const yearSet  = Array.from(
    new Set(projects.map(p => p.year))
  ).sort().reverse()

  return (
    <div className="min-h-screen" style={{ background: 'var(--bg-paper)' }}>

      {/* ── FOLDER TAB NAV ── */}
      <FolderNav active="archief" />

      {/* ── HERO ── */}
      <section className="border-b border-[var(--border)]">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1px_1fr_160px]">

            {/* 왼쪽: 타이틀 */}
            <div className="py-10 lg:py-12 pr-0 lg:pr-10 flex flex-col justify-between gap-6 min-h-[30vh] relative">
              <p className="section-label">— Archief · UI/UX Portfolio · 2024—2026</p>
              <div>
                <h1 className="font-serif font-bold italic
                               text-[clamp(2.6rem,5.5vw,4.5rem)] leading-[1.06]
                               tracking-[-0.02em] text-[var(--text-primary)]">
                  Design<br />Process.
                </h1>
                <p className="font-mono text-[9px] tracking-[0.2em] text-[var(--text-label)] mt-3 uppercase">
                  손승연 · {projects.length} files indexed
                </p>
              </div>
            </div>

            <div className="hidden lg:block bg-[var(--border)]" />

            {/* 오른쪽: 설명 + 스탯 */}
            <div className="py-10 lg:py-12 lg:px-10 flex flex-col justify-between
                            border-t border-[var(--border)] lg:border-t-0 gap-6 relative">
              <p className="font-sans text-[13px] text-[var(--text-muted)] leading-[1.85]">
                리서치부터 구현까지, 모든 디자인 결정의<br />
                근거와 과정을 6단계로 기록합니다.
              </p>

              <div className="flex items-center">
                <div className="pr-6">
                  <p className="font-serif text-2xl text-[var(--text-primary)]">{projects.length}</p>
                  <p className="section-label mt-0.5">Projects</p>
                </div>
                <div className="w-px h-8 bg-[var(--border)]" />
                <div className="px-6">
                  <p className="font-serif text-2xl text-[var(--text-primary)]">6</p>
                  <p className="section-label mt-0.5">Steps</p>
                </div>
                <div className="w-px h-8 bg-[var(--border)]" />
                <div className="pl-6">
                  <p className="font-serif text-2xl text-[var(--text-primary)]">2Y+</p>
                  <p className="section-label mt-0.5">Exp.</p>
                </div>
              </div>
            </div>

            {/* 대형 모노그램 + 빨간 도장 */}
            <div className="hidden lg:flex items-center justify-center
                            border-l border-[var(--border)] relative">
              <span className="font-serif italic font-bold select-none leading-none
                               text-[5.5rem] text-[#DDD9D0]">
                SY
              </span>
              {/* 인주 도장 */}
              <span className="stamp absolute bottom-6 right-4">
                Filed
              </span>
            </div>
          </div>

          {/* 프로세스 바 (마키 스타일) */}
          <div className="border-t border-[var(--border)] py-3
                          flex items-center overflow-x-auto">
            {['01 Overview', '02 Research', '03 Concept', '04 System', '05 Screens', '06 Flow & QA'].map((step, i) => (
              <div key={i} className="flex items-center shrink-0">
                <span className="font-mono text-[9px] tracking-[0.16em]
                                 text-[var(--text-label)] uppercase whitespace-nowrap
                                 px-3 first:pl-0">
                  {step}
                </span>
                {i < 5 && <span className="text-[var(--border)] text-[9px] select-none">·</span>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── INDEX BAR (카드 카탈로그 인덱스) ── */}
      <section className="border-b border-[var(--border)] bg-[var(--bg-surface)]/30">
        <div className="container-wide py-3
                        flex flex-wrap items-center gap-x-4 gap-y-2">
          <span className="section-label">— Index</span>

          {/* 카테고리 필터 (정적, 인덱스 표시용) */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="filter-chip" data-active="true">
              ALL <span className="count">·{projects.length}</span>
            </span>
            {allTypes.map(t => {
              const cat = typeToCat(t)
              const count = projects.filter(p => p.type.includes(t)).length
              return (
                <span key={t} className="cat-chip" data-cat={cat}>
                  {t}<span className="opacity-50 ml-1">·{count}</span>
                </span>
              )
            })}
          </div>

          <div className="ml-auto flex items-center gap-3">
            <span className="section-label opacity-60">Years</span>
            {yearSet.map(y => (
              <span key={y}
                    className="font-mono text-[10px] tracking-[0.15em]
                               text-[var(--text-muted)] uppercase">
                {y}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── SELECTED WORK ── */}
      <section id="work" className="py-10 border-b border-[var(--border)]">
        <div className="container-wide">

          {/* 섹션 헤더 */}
          <div className="flex items-end justify-between mb-8 pb-5 border-b border-[var(--border)] gap-6 flex-wrap">
            <div>
              <p className="section-label mb-2">— Selected Work · Card Catalog</p>
              <h2 className="font-serif font-bold text-[clamp(1.6rem,3.5vw,2.6rem)]
                             leading-[1.08] tracking-[-0.02em] text-[var(--text-primary)]">
                {projects.length} Projects.{' '}
                <em className="text-[var(--text-label)] font-normal">6 steps each.</em>
              </h2>
            </div>

            {/* 정렬 토글 (정적, 시각적) */}
            <div className="flex items-center gap-1.5">
              <span className="section-label opacity-60 mr-2">Sort</span>
              <span className="filter-chip" data-active="true">Order ↓</span>
              <span className="filter-chip">Year</span>
              <span className="filter-chip">Type</span>
            </div>
          </div>

          {/* 러프 그리드 */}
          {projects.length > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">

              {projects[0] && (
                <Link href={`/projects/${projects[0].slug}`} className="lg:col-span-7 block">
                  <FeaturedCard project={projects[0]} />
                </Link>
              )}

              {projects[1] && (
                <Link href={`/projects/${projects[1].slug}`} className="lg:col-span-5 block">
                  <ProjectCard project={projects[1]} index={1} tall />
                </Link>
              )}

              {projects.slice(2).map((project, i) => (
                <Link key={project.slug}
                      href={`/projects/${project.slug}`}
                      className="lg:col-span-4 block">
                  <ProjectCard project={project} index={i + 2} />
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── TOOLS ── */}
      <section className="py-10 border-b border-[var(--border)]">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-[220px_1px_1fr] gap-0">

            <div className="lg:pr-8 pb-6 lg:pb-0 flex flex-col justify-between">
              <div>
                <p className="section-label mb-2">— Tools · Drawer No.04</p>
                <h2 className="font-serif font-bold
                               text-[clamp(1.5rem,2.8vw,2.2rem)]
                               leading-[1.1] tracking-[-0.02em] text-[var(--text-primary)]">
                  Design<br /><em className="text-[var(--text-label)] font-normal">meets dev.</em>
                </h2>
              </div>
            </div>

            <div className="hidden lg:block bg-[var(--border)]" />

            <div className="lg:pl-8 border-t border-[var(--border)] lg:border-t-0 pt-6 lg:pt-0">
              {TECH_STACK.map(cat => (
                <div key={cat.cat}
                     className="flex flex-col sm:flex-row sm:items-center
                                gap-2 sm:gap-8 border-b border-[var(--border)] py-3.5 last:border-0">
                  <p className="section-label w-24 shrink-0 flex items-center gap-2">
                    <span className="inline-block w-2 h-2 rounded-full"
                          style={{ background: STACK_DOT[cat.color] }} />
                    {cat.cat}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {cat.tools.map(tool => (
                      <span key={tool}
                            className="font-mono text-[9px] tracking-[0.12em]
                                       border border-[var(--border)] text-[var(--text-muted)]
                                       px-2.5 py-1 cursor-default
                                       hover:border-[var(--border-dark)] hover:text-[var(--text-primary)]
                                       transition-colors">
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" className="py-10 border-b border-[var(--border)]">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1px_1fr] gap-0">

            <div className="lg:pr-10 pb-6 lg:pb-0 relative">
              <p className="section-label mb-2">— About · Card No.SY-00</p>
              <h2 className="font-serif font-bold italic
                             text-[clamp(2.2rem,4.5vw,3.8rem)]
                             leading-[1.06] tracking-[-0.02em] text-[var(--text-primary)]">
                손승연
              </h2>
              <p className="font-mono text-[9px] tracking-[0.2em] text-[var(--text-label)] mt-2 uppercase">
                UI/UX Designer · Frontend Developer
              </p>

              {/* 스티키 노트 */}
              <div className="hidden lg:block sticky-note absolute right-10 top-4 max-w-[180px]">
                Designing<br />
                with reasons. ✷
              </div>
            </div>

            <div className="hidden lg:block bg-[var(--border)]" />

            <div className="lg:pl-10 border-t border-[var(--border)] lg:border-t-0
                            pt-6 lg:pt-0 flex flex-col justify-center gap-4">
              <p className="font-sans text-[13px] text-[#3E3C38] leading-[1.85]">
                <strong className="text-[var(--text-primary)] font-medium">사용자 리서치와 데이터를 기반으로</strong>{' '}
                UI/UX를 설계하고, 직접 프론트엔드로 구현하는 디자이너입니다.
                단순히 예쁜 화면보다{' '}
                <em>왜 이 디자인인가</em>를 설명할 수 있는 근거 있는 작업을 추구합니다.
              </p>
              <p className="font-sans text-[12px] text-[var(--text-muted)] leading-[1.85]">
                5개의 프로젝트, 각 6단계의 프로세스 — 개요, 리서치, 컨셉, 시스템,
                화면 목록, 플로우까지 모든 결정의 근거를 기록합니다.
              </p>
              <div className="border-t border-[var(--border)] pt-4 flex items-center gap-4 flex-wrap">
                <Link href="/studio" className="btn">
                  Studio 소개 →
                </Link>
                <Link href="/lab" className="btn">
                  Lab 탐구 →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="py-5">
        <div className="container-wide flex items-center justify-between flex-wrap gap-3">
          <span className="font-serif font-bold italic text-[var(--text-primary)]">손승연</span>
          <span className="section-label">Archief · 2024—2026 · Next.js + Tailwind</span>
        </div>
      </footer>

      <AdminToolbar />
    </div>
  )
}

/* ── 피처드 카드 ─────────────────────────────────────────── */
function FeaturedCard({ project }: { project: Project }) {
  const cat   = primaryCat(project.type)
  const cardId = catalogNumber(project.year, project.order)
  return (
    <article className="doc-card group cursor-pointer overflow-hidden flex flex-col h-full min-h-[340px] relative">
      {/* 인덱스 컬러 바 */}
      <span className="index-bar" data-cat={cat} />
      {/* 마스킹 테이프 */}
      <span className="tape tape--yellow tape--tl" aria-hidden />
      {/* 사이드 인덱스 탭 */}
      <span className="index-tab" data-cat={cat}>{project.type[0]}</span>

      <div className="relative flex-1 overflow-hidden" style={{ minHeight: 220 }}>
        {project.thumbnail ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={project.thumbnail} alt={project.title}
               className="w-full h-full object-cover opacity-78
                          group-hover:opacity-92 transition-opacity duration-300"
               style={{ minHeight: 220 }} />
        ) : (
          <div className="w-full h-full flex items-center justify-center"
               style={{
                 minHeight: 220,
                 backgroundImage: 'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)',
                 backgroundSize: '28px 28px',
               }}>
            <span className="font-serif italic font-bold text-7xl text-[#C8C4BB] select-none">01</span>
          </div>
        )}

        {/* 상태 도장 */}
        {(project.status === '✅ 퍼블 완료' || project.status === 'Done') && (
          <span className="stamp stamp--green absolute top-3 left-4">Done</span>
        )}
        {project.status === '진행 중' && (
          <span className="stamp absolute top-3 left-4 animate-pulse">WIP</span>
        )}
      </div>

      <div className="p-5 border-t border-[var(--border)] flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex gap-2 mb-2 flex-wrap items-center">
            <span className="catalog-id">{cardId}</span>
            {project.type.map(t => (
              <span key={t} className="cat-chip" data-cat={typeToCat(t)}>{t}</span>
            ))}
          </div>
          <h2 className="font-serif font-bold text-lg text-[var(--text-primary)] leading-tight
                         tracking-tight group-hover:text-[#3E3C38] transition-colors">
            {project.title}
          </h2>
          <p className="font-sans text-[11px] text-[var(--text-muted)] mt-1 leading-relaxed">
            {project.subtitle}
          </p>
        </div>
        <span className="view-badge shrink-0 mt-1">VIEW →</span>
      </div>
    </article>
  )
}

/* ── 일반 프로젝트 카드 ─────────────────────────────────── */
function ProjectCard({ project, index, tall }: { project: Project; index: number; tall?: boolean }) {
  const cat    = primaryCat(project.type)
  const cardId = catalogNumber(project.year, project.order)

  // 카드별로 살짝 다른 데코 (서브틀)
  const tapeClass = ['tape--yellow', 'tape--pink', 'tape--cyan'][index % 3]
  const tapePos   = ['tape--tl', 'tape--tr', 'tape--tc'][index % 3]
  const showPin   = index % 4 === 2  // 가끔만

  return (
    <article className={`doc-card group cursor-pointer overflow-hidden flex flex-col relative
                        ${tall ? 'min-h-[340px]' : 'min-h-[260px]'}`}>
      {/* 인덱스 컬러 바 */}
      <span className="index-bar" data-cat={cat} />
      {/* 마스킹 테이프 */}
      <span className={`tape ${tapeClass} ${tapePos}`} aria-hidden />
      {/* 푸시핀 (선택적) */}
      {showPin && <span className="pin pin--cyan" aria-hidden />}

      <div className="relative overflow-hidden flex-1">
        {project.thumbnail ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={project.thumbnail} alt={project.title}
               className="w-full h-full object-cover opacity-72
                          group-hover:opacity-88 transition-opacity duration-300" />
        ) : (
          <div className="w-full h-full flex items-center justify-center"
               style={{
                 minHeight: tall ? 200 : 140,
                 backgroundImage: 'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)',
                 backgroundSize: '20px 20px',
               }}>
            <span className="font-serif italic font-bold text-5xl text-[#C8C4BB] select-none">
              {String(index + 1).padStart(2, '0')}
            </span>
          </div>
        )}
      </div>

      <div className="p-4 border-t border-[var(--border)]">
        <div className="flex gap-1.5 mb-1.5 flex-wrap items-center">
          <span className="catalog-id">{cardId}</span>
          {project.type.slice(0, 2).map(t => (
            <span key={t} className="cat-chip" data-cat={typeToCat(t)}>{t}</span>
          ))}
        </div>
        <h2 className="font-serif font-bold text-[15px] text-[var(--text-primary)] leading-snug
                       tracking-tight group-hover:text-[#3E3C38] transition-colors">
          {project.title}
        </h2>
        <p className="font-sans text-[11px] text-[var(--text-muted)] mt-1 leading-relaxed line-clamp-2">
          {project.subtitle}
        </p>

        <div className="mt-3 flex items-center justify-between">
          <span className="font-mono text-[9px] tracking-[0.12em] text-[var(--text-label)]">
            {project.year}
          </span>
          <span className="view-badge">VIEW →</span>
        </div>
      </div>
    </article>
  )
}

import Link from 'next/link'
import { getAllProjects } from '@/lib/firestore'
import AdminToolbar from '@/components/AdminToolbar'
import FolderNav from '@/components/FolderNav'
import type { Project } from '@/data/projects'

export const revalidate = 60

const TECH_STACK = [
  { cat: 'DESIGN',   tools: ['Figma', 'Adobe XD', 'Illustrator'] },
  { cat: 'FRONTEND', tools: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'] },
  { cat: 'BACKEND',  tools: ['Firebase', 'Supabase', 'Node.js'] },
  { cat: 'WORKFLOW', tools: ['Vercel', 'GitHub', 'Notion'] },
]

export default async function HomePage() {
  const projects = await getAllProjects()

  return (
    <div className="min-h-screen" style={{ background: 'var(--bg-paper)' }}>

      {/* ── FOLDER TAB NAV ── */}
      <FolderNav active="archief" />

      {/* ── HERO ── */}
      <section className="border-b border-[#C8C4BB]">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1px_1fr_160px]">

            {/* 왼쪽: 타이틀 */}
            <div className="py-10 lg:py-12 pr-0 lg:pr-10 flex flex-col justify-between gap-6 min-h-[30vh]">
              <p className="section-label">Portfolio · UI/UX Design · 2024—2026</p>
              <div>
                <h1 className="font-serif font-bold italic
                               text-[clamp(2.6rem,5.5vw,4.5rem)] leading-[1.06]
                               tracking-[-0.02em] text-[#1E1B16]">
                  Design<br />Process.
                </h1>
                <p className="font-mono text-[9px] tracking-[0.2em] text-[#8A8680] mt-3 uppercase">
                  손승연
                </p>
              </div>
            </div>

            {/* 수직 구분선 */}
            <div className="hidden lg:block bg-[#C8C4BB]" />

            {/* 오른쪽: 설명 + 스탯 */}
            <div className="py-10 lg:py-12 lg:px-10 flex flex-col justify-between
                            border-t border-[#C8C4BB] lg:border-t-0 gap-6">
              <p className="font-sans text-[13px] text-[#5A5650] leading-[1.85]">
                리서치부터 구현까지, 모든 디자인 결정의<br />
                근거와 과정을 6단계로 기록합니다.
              </p>

              <div className="flex items-center">
                <div className="pr-6">
                  <p className="font-serif text-2xl text-[#1E1B16]">{projects.length}</p>
                  <p className="section-label mt-0.5">Projects</p>
                </div>
                <div className="w-px h-8 bg-[#C8C4BB]" />
                <div className="px-6">
                  <p className="font-serif text-2xl text-[#1E1B16]">6</p>
                  <p className="section-label mt-0.5">Steps</p>
                </div>
                <div className="w-px h-8 bg-[#C8C4BB]" />
                <div className="pl-6">
                  <p className="font-serif text-2xl text-[#1E1B16]">2Y+</p>
                  <p className="section-label mt-0.5">Exp.</p>
                </div>
              </div>
            </div>

            {/* 대형 모노그램 */}
            <div className="hidden lg:flex items-center justify-center border-l border-[#C8C4BB]">
              <span className="font-serif italic font-bold select-none leading-none
                               text-[5.5rem] text-[#DDD9D0]">
                SY
              </span>
            </div>
          </div>

          {/* 프로세스 바 */}
          <div className="border-t border-[#C8C4BB] py-3
                          flex items-center overflow-x-auto">
            {['01 Overview', '02 Research', '03 Concept', '04 System', '05 Screens', '06 Flow & QA'].map((step, i) => (
              <div key={i} className="flex items-center shrink-0">
                <span className="font-mono text-[9px] tracking-[0.16em]
                                 text-[#8A8680] uppercase whitespace-nowrap
                                 px-3 first:pl-0">
                  {step}
                </span>
                {i < 5 && <span className="text-[#C8C4BB] text-[9px] select-none">·</span>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SELECTED WORK ── */}
      <section id="work" className="py-10 border-b border-[#C8C4BB]">
        <div className="container-wide">

          {/* 섹션 헤더 */}
          <div className="flex items-end justify-between mb-8 pb-5 border-b border-[#C8C4BB]">
            <div>
              <p className="section-label mb-2">— Selected Work</p>
              <h2 className="font-serif font-bold text-[clamp(1.6rem,3.5vw,2.6rem)]
                             leading-[1.08] tracking-[-0.02em] text-[#1E1B16]">
                {projects.length} Projects.{' '}
                <em className="text-[#8A8680] font-normal">6 steps each.</em>
              </h2>
            </div>
            <a href="#work" className="btn hidden sm:inline-flex">
              All work ↓
            </a>
          </div>

          {/* 러프 그리드 */}
          {projects.length > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-2">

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
      <section className="py-10 border-b border-[#C8C4BB]">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-[220px_1px_1fr] gap-0">

            <div className="lg:pr-8 pb-6 lg:pb-0 flex flex-col justify-between">
              <div>
                <p className="section-label mb-2">— Tools</p>
                <h2 className="font-serif font-bold
                               text-[clamp(1.5rem,2.8vw,2.2rem)]
                               leading-[1.1] tracking-[-0.02em] text-[#1E1B16]">
                  Design<br /><em className="text-[#8A8680] font-normal">meets dev.</em>
                </h2>
              </div>
            </div>

            <div className="hidden lg:block bg-[#C8C4BB]" />

            <div className="lg:pl-8 border-t border-[#C8C4BB] lg:border-t-0 pt-6 lg:pt-0">
              {TECH_STACK.map(cat => (
                <div key={cat.cat}
                     className="flex flex-col sm:flex-row sm:items-center
                                gap-2 sm:gap-8 border-b border-[#C8C4BB] py-3.5 last:border-0">
                  <p className="section-label w-18 shrink-0">{cat.cat}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {cat.tools.map(tool => (
                      <span key={tool}
                            className="font-mono text-[9px] tracking-[0.12em]
                                       border border-[#C8C4BB] text-[#5A5650]
                                       px-2.5 py-1 cursor-default
                                       hover:border-[#9A968D] hover:text-[#1E1B16]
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
      <section id="about" className="py-10 border-b border-[#C8C4BB]">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1px_1fr] gap-0">

            <div className="lg:pr-10 pb-6 lg:pb-0">
              <p className="section-label mb-2">— About</p>
              <h2 className="font-serif font-bold italic
                             text-[clamp(2.2rem,4.5vw,3.8rem)]
                             leading-[1.06] tracking-[-0.02em] text-[#1E1B16]">
                손승연
              </h2>
              <p className="font-mono text-[9px] tracking-[0.2em] text-[#8A8680] mt-2 uppercase">
                UI/UX Designer · Frontend Developer
              </p>
            </div>

            <div className="hidden lg:block bg-[#C8C4BB]" />

            <div className="lg:pl-10 border-t border-[#C8C4BB] lg:border-t-0
                            pt-6 lg:pt-0 flex flex-col justify-center gap-4">
              <p className="font-sans text-[13px] text-[#3E3C38] leading-[1.85]">
                <strong className="text-[#1E1B16] font-medium">사용자 리서치와 데이터를 기반으로</strong>{' '}
                UI/UX를 설계하고, 직접 프론트엔드로 구현하는 디자이너입니다.
                단순히 예쁜 화면보다{' '}
                <em>왜 이 디자인인가</em>를 설명할 수 있는 근거 있는 작업을 추구합니다.
              </p>
              <p className="font-sans text-[12px] text-[#5A5650] leading-[1.85]">
                5개의 프로젝트, 각 6단계의 프로세스 — 개요, 리서치, 컨셉, 시스템,
                화면 목록, 플로우까지 모든 결정의 근거를 기록합니다.
              </p>
              <div className="border-t border-[#C8C4BB] pt-4 flex items-center gap-4">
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
          <span className="font-serif font-bold italic text-[#1E1B16]">손승연</span>
          <span className="section-label">Portfolio · 2024—2026 · Next.js + Tailwind</span>
        </div>
      </footer>

      <AdminToolbar />
    </div>
  )
}

/* ── 피처드 카드 ─────────────────────────────────────────── */
function FeaturedCard({ project }: { project: Project }) {
  return (
    <article className="doc-card group cursor-pointer overflow-hidden flex flex-col h-full min-h-[320px]">
      <div className="relative flex-1 overflow-hidden" style={{ minHeight: 200 }}>
        {project.thumbnail ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={project.thumbnail} alt={project.title}
               className="w-full h-full object-cover opacity-75
                          group-hover:opacity-88 transition-opacity duration-300"
               style={{ minHeight: 200 }} />
        ) : (
          <div className="w-full h-full flex items-center justify-center"
               style={{
                 minHeight: 200,
                 backgroundImage: 'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)',
                 backgroundSize: '28px 28px',
               }}>
            <span className="font-serif italic font-bold text-7xl text-[#C8C4BB] select-none">01</span>
          </div>
        )}

        {(project.status === '✅ 퍼블 완료' || project.status === 'Done') && (
          <span className="absolute top-2.5 left-2.5 font-mono text-[8px] tracking-[0.15em]
                           text-[#5A5650] border border-[#C8C4BB] bg-[var(--bg-paper)]
                           px-2 py-0.5">
            DONE
          </span>
        )}
        {project.status === '진행 중' && (
          <span className="absolute top-2.5 left-2.5 font-mono text-[8px] tracking-[0.15em]
                           text-[#5A5650] border border-[#C8C4BB] bg-[var(--bg-paper)]
                           px-2 py-0.5 animate-pulse">
            IN PROGRESS
          </span>
        )}
      </div>

      <div className="p-5 border-t border-[#C8C4BB] flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex gap-2 mb-1.5 flex-wrap">
            {project.type.map(t => (
              <span key={t} className="section-label">{t}</span>
            ))}
          </div>
          <h2 className="font-serif font-bold text-lg text-[#1E1B16] leading-tight
                         tracking-tight group-hover:text-[#3E3C38] transition-colors">
            {project.title}
          </h2>
          <p className="font-sans text-[11px] text-[#5A5650] mt-1 leading-relaxed">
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
  return (
    <article className={`doc-card group cursor-pointer overflow-hidden flex flex-col
                        ${tall ? 'min-h-[320px]' : 'min-h-[240px]'}`}>
      <div className="relative overflow-hidden flex-1">
        {project.thumbnail ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={project.thumbnail} alt={project.title}
               className="w-full h-full object-cover opacity-70
                          group-hover:opacity-85 transition-opacity duration-300" />
        ) : (
          <div className="w-full h-full flex items-center justify-center"
               style={{
                 minHeight: tall ? 180 : 120,
                 backgroundImage: 'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)',
                 backgroundSize: '20px 20px',
               }}>
            <span className="font-serif italic font-bold text-5xl text-[#C8C4BB] select-none">
              {String(index + 1).padStart(2, '0')}
            </span>
          </div>
        )}
      </div>

      <div className="p-4 border-t border-[#C8C4BB]">
        <div className="flex gap-2 mb-1 flex-wrap">
          {project.type.map(t => (
            <span key={t} className="section-label">{t}</span>
          ))}
        </div>
        <h2 className="font-serif font-bold text-[15px] text-[#1E1B16] leading-snug
                       tracking-tight group-hover:text-[#3E3C38] transition-colors">
          {project.title}
        </h2>
        <p className="font-sans text-[11px] text-[#5A5650] mt-1 leading-relaxed line-clamp-2">
          {project.subtitle}
        </p>

        <div className="mt-3 flex items-center justify-between">
          <span className="font-mono text-[9px] tracking-[0.12em] text-[#8A8680]">
            {project.year}
          </span>
          <span className="view-badge">VIEW →</span>
        </div>
      </div>
    </article>
  )
}

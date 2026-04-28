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
      <section className="border-b border-[#C8C5BC]">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1px_1fr_auto]">

          {/* 왼쪽: 타이틀 */}
          <div className="px-8 sm:px-10 py-12 lg:py-16 flex flex-col justify-between gap-8 min-h-[38vh]">
            <p className="section-label">Portfolio · UI/UX Design · 2024—2026</p>
            <div>
              <h1 className="font-serif font-bold italic
                             text-[clamp(3rem,7vw,5.5rem)] leading-[1.05]
                             tracking-[-0.02em] text-[#1E1B16]">
                Design<br />Process.
              </h1>
              <p className="font-mono text-[10px] tracking-[0.18em] text-[#9A9690] mt-4 uppercase">
                손승연
              </p>
            </div>
          </div>

          {/* 수직 구분선 */}
          <div className="hidden lg:block bg-[#C8C5BC]" />

          {/* 오른쪽: 설명 */}
          <div className="px-8 sm:px-10 py-12 lg:py-16 flex flex-col justify-between border-t border-[#C8C5BC] lg:border-t-0">
            <p className="font-sans text-[13px] text-[#706C62] leading-loose max-w-sm">
              리서치부터 구현까지, 모든 디자인 결정의<br />
              근거와 과정을 6단계로 기록합니다.
            </p>

            {/* 스탯 */}
            <div className="flex items-center gap-0 mt-8">
              <div className="pr-8">
                <p className="font-serif text-3xl text-[#1E1B16]">{projects.length}</p>
                <p className="section-label mt-1">Projects</p>
              </div>
              <div className="w-px h-10 bg-[#C8C5BC] mx-0" />
              <div className="px-8">
                <p className="font-serif text-3xl text-[#1E1B16]">6</p>
                <p className="section-label mt-1">Steps each</p>
              </div>
              <div className="w-px h-10 bg-[#C8C5BC]" />
              <div className="px-8">
                <p className="font-serif text-3xl text-[#1E1B16]">2Y+</p>
                <p className="section-label mt-1">Experience</p>
              </div>
            </div>
          </div>

          {/* 대형 모노그램 */}
          <div className="hidden lg:flex items-center justify-center
                          px-10 border-l border-[#C8C5BC] border-t-0">
            <span className="font-serif italic font-bold select-none leading-none
                             text-[7rem] text-[#D8D5CD]">
              SY
            </span>
          </div>
        </div>

        {/* 프로세스 바 */}
        <div className="border-t border-[#C8C5BC] px-8 sm:px-10 py-5
                        flex items-center gap-0 overflow-x-auto">
          {['01 Overview', '02 Research', '03 Concept', '04 System', '05 Screens', '06 Flow & QA'].map((step, i) => (
            <div key={i} className="flex items-center shrink-0">
              <span className="font-mono text-[9px] tracking-[0.18em]
                               text-[#9A9690] uppercase whitespace-nowrap px-4 first:pl-0">
                {step}
              </span>
              {i < 5 && <span className="text-[#C8C5BC] text-[10px]">—</span>}
            </div>
          ))}
        </div>
      </section>

      {/* ── SELECTED WORK ── */}
      <section id="work" className="py-16 border-b border-[#C8C5BC]">
        <div className="px-8 sm:px-10">

          {/* 섹션 헤더 */}
          <div className="flex items-end justify-between mb-12 pb-6 border-b border-[#C8C5BC]">
            <div>
              <p className="section-label mb-3">— Selected Work</p>
              <h2 className="font-serif font-bold text-[clamp(2rem,4.5vw,3.5rem)]
                             leading-[1.05] tracking-[-0.02em] text-[#1E1B16]">
                {projects.length} Projects.<br />
                <em className="text-[#9A9690] font-normal">6 steps each.</em>
              </h2>
            </div>
            <a href="#work"
               className="hidden sm:inline-flex items-center gap-2 font-mono
                          text-[9px] tracking-[0.18em] uppercase
                          text-[#706C62] border border-[#C8C5BC]
                          px-5 py-2.5 hover:border-[#A8A59C] transition-colors">
              All work ↓
            </a>
          </div>

          {/* 러프 그리드 */}
          {projects.length > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">

              {/* 피처드 카드 (첫 번째) */}
              {projects[0] && (
                <Link href={`/projects/${projects[0].slug}`}
                      className="lg:col-span-7 block">
                  <FeaturedCard project={projects[0]} />
                </Link>
              )}

              {/* 세컨드 카드 */}
              {projects[1] && (
                <Link href={`/projects/${projects[1].slug}`}
                      className="lg:col-span-5 block">
                  <ProjectCard project={projects[1]} index={1} tall />
                </Link>
              )}

              {/* 나머지 3개 균등 배분 */}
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
      <section className="py-16 border-b border-[#C8C5BC]">
        <div className="px-8 sm:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1px_2fr] gap-0">
            <div className="lg:pr-10 pb-8 lg:pb-0">
              <p className="section-label mb-3">— Tools</p>
              <h2 className="font-serif font-bold
                             text-[clamp(1.8rem,3.5vw,2.8rem)]
                             leading-[1.1] tracking-[-0.02em] text-[#1E1B16]">
                Design<br /><em className="text-[#9A9690] font-normal">meets dev.</em>
              </h2>
            </div>

            <div className="hidden lg:block bg-[#C8C5BC]" />

            <div className="lg:pl-10 pt-8 lg:pt-0 border-t border-[#C8C5BC] lg:border-t-0">
              <div className="space-y-0">
                {TECH_STACK.map(cat => (
                  <div key={cat.cat}
                       className="flex flex-col sm:flex-row sm:items-center
                                  gap-3 sm:gap-10 border-b border-[#C8C5BC] py-5 last:border-0">
                    <p className="section-label w-20 shrink-0">{cat.cat}</p>
                    <div className="flex flex-wrap gap-2">
                      {cat.tools.map(tool => (
                        <span key={tool}
                              className="font-mono text-[10px] tracking-[0.12em]
                                         border border-[#C8C5BC] text-[#706C62]
                                         px-3 py-1.5 hover:border-[#A8A59C]
                                         hover:text-[#1E1B16] transition-colors cursor-default">
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" className="py-16 border-b border-[#C8C5BC]">
        <div className="px-8 sm:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
            <div>
              <p className="section-label mb-4">— About</p>
              <h2 className="font-serif font-bold italic
                             text-[clamp(2.5rem,5.5vw,4.5rem)]
                             leading-[1.05] tracking-[-0.02em] text-[#1E1B16]">
                손승연
              </h2>
              <p className="font-mono text-[9px] tracking-[0.2em] text-[#9A9690] mt-3 uppercase">
                UI/UX Designer · Frontend Developer
              </p>
            </div>
            <div className="flex flex-col justify-center gap-6 pt-4 lg:pt-12">
              <p className="font-sans text-[13px] text-[#4A4640] leading-[1.85]">
                <strong className="text-[#1E1B16] font-medium">사용자 리서치와 데이터를 기반으로</strong>{' '}
                UI/UX를 설계하고, 직접 프론트엔드로 구현하는 디자이너입니다.
                단순히 예쁜 화면보다{' '}
                <em>왜 이 디자인인가</em>를 설명할 수 있는 근거 있는 작업을 추구합니다.
              </p>
              <p className="font-sans text-[13px] text-[#706C62] leading-[1.85]">
                5개의 프로젝트, 각 6단계의 프로세스 — 개요, 리서치, 컨셉, 시스템,
                화면 목록, 플로우까지 모든 결정의 근거를 기록합니다.
              </p>

              {/* 수평선 + 연락처 */}
              <div className="border-t border-[#C8C5BC] pt-5 flex items-center gap-6">
                <span className="section-label">Contact</span>
                <span className="font-mono text-[10px] text-[#9A9690] tracking-[0.1em]">
                  Portfolio · 2024—2026
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="py-6">
        <div className="px-8 sm:px-10 flex items-center justify-between flex-wrap gap-3">
          <span className="font-serif font-bold italic text-[#1E1B16] text-base">손승연</span>
          <span className="section-label">Portfolio · 2024—2026 · Next.js + Tailwind</span>
        </div>
      </footer>

      <AdminToolbar />
    </div>
  )
}

/* ── 피처드 카드 (첫 번째, 와이드) ──────────────────────── */
function FeaturedCard({ project }: { project: Project }) {
  return (
    <article className="doc-card group cursor-pointer overflow-hidden flex flex-col h-full min-h-[360px]">
      {/* 이미지 */}
      <div className="relative flex-1 overflow-hidden" style={{ minHeight: 220 }}>
        {project.thumbnail ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={project.thumbnail} alt={project.title}
               className="w-full h-full object-cover opacity-75
                          group-hover:opacity-90 transition-opacity duration-300"
               style={{ minHeight: 220 }} />
        ) : (
          <div className="w-full h-full flex items-center justify-center"
               style={{
                 minHeight: 220,
                 backgroundImage: 'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)',
                 backgroundSize: '32px 32px',
               }}>
            <span className="font-serif italic font-bold text-8xl text-[#C8C5BC] select-none">
              01
            </span>
          </div>
        )}

        {/* 상태 배지 */}
        {(project.status === '✅ 퍼블 완료' || project.status === 'Done') && (
          <span className="absolute top-3 left-3 font-mono text-[9px] tracking-[0.15em]
                           text-[#706C62] border border-[#C8C5BC] bg-[var(--bg-paper)]
                           px-2 py-0.5">
            DONE
          </span>
        )}
        {project.status === '진행 중' && (
          <span className="absolute top-3 left-3 font-mono text-[9px] tracking-[0.15em]
                           text-[#706C62] border border-[#C8C5BC] bg-[var(--bg-paper)]
                           px-2 py-0.5 animate-pulse">
            IN PROGRESS
          </span>
        )}
      </div>

      {/* 메타 */}
      <div className="p-6 border-t border-[#C8C5BC] flex items-start justify-between gap-4">
        <div>
          <div className="flex gap-2 mb-2 flex-wrap">
            {project.type.map(t => (
              <span key={t} className="section-label">{t}</span>
            ))}
          </div>
          <h2 className="font-serif font-bold text-xl text-[#1E1B16] leading-tight
                         tracking-tight group-hover:text-[#4A4640] transition-colors">
            {project.title}
          </h2>
          <p className="font-sans text-xs text-[#706C62] mt-1.5 leading-relaxed">
            {project.subtitle}
          </p>
        </div>
        <span className="font-mono text-[10px] tracking-[0.15em] text-[#C8C5BC]
                         group-hover:text-[#706C62] transition-all shrink-0 mt-1">
          VIEW →
        </span>
      </div>
    </article>
  )
}

/* ── 일반 프로젝트 카드 ─────────────────────────────────── */
function ProjectCard({ project, index, tall }: { project: Project; index: number; tall?: boolean }) {
  return (
    <article className={`doc-card group cursor-pointer overflow-hidden flex flex-col
                        ${tall ? 'min-h-[360px]' : 'min-h-[280px]'}`}>
      {/* 이미지 */}
      <div className="relative overflow-hidden flex-1">
        {project.thumbnail ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={project.thumbnail} alt={project.title}
               className="w-full h-full object-cover opacity-70
                          group-hover:opacity-85 transition-opacity duration-300" />
        ) : (
          <div className="w-full h-full flex items-center justify-center"
               style={{
                 minHeight: tall ? 200 : 140,
                 backgroundImage: 'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)',
                 backgroundSize: '24px 24px',
               }}>
            <span className="font-serif italic font-bold text-6xl text-[#C8C5BC] select-none">
              {String(index + 1).padStart(2, '0')}
            </span>
          </div>
        )}
      </div>

      {/* 메타 */}
      <div className="p-5 border-t border-[#C8C5BC]">
        <div className="flex gap-2 mb-1.5 flex-wrap">
          {project.type.map(t => (
            <span key={t} className="section-label">{t}</span>
          ))}
        </div>
        <h2 className="font-serif font-bold text-base text-[#1E1B16] leading-snug
                       tracking-tight group-hover:text-[#4A4640] transition-colors">
          {project.title}
        </h2>
        <p className="font-sans text-[11px] text-[#9A9690] mt-1 leading-relaxed line-clamp-2">
          {project.subtitle}
        </p>

        <div className="mt-4 flex items-center justify-between">
          <span className="font-mono text-[9px] tracking-[0.15em] text-[#A8A59C]">
            {project.year}
          </span>
          <span className="font-mono text-[9px] tracking-[0.15em] text-[#C8C5BC]
                           group-hover:text-[#706C62] transition-all">
            VIEW →
          </span>
        </div>
      </div>
    </article>
  )
}

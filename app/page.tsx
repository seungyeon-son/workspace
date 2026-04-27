import Link from 'next/link'
import { getAllProjects } from '@/lib/firestore'
import AdminToolbar from '@/components/AdminToolbar'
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
    <div className="min-h-screen bg-white">

      {/* ── NAV ── */}
      <nav className="fixed top-0 inset-x-0 z-30 bg-white/95 backdrop-blur-sm border-b border-[#E8E8E8]">
        <div className="max-w-7xl mx-auto px-8 h-14 flex items-center justify-between">
          <span className="font-display font-bold text-sm tracking-tight">손승연</span>
          <div className="flex items-center gap-8">
            <a href="#work"  className="section-label hover:text-black transition-colors">WORK</a>
            <a href="#about" className="section-label hover:text-black transition-colors">ABOUT</a>
          </div>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className="min-h-screen grid grid-cols-1 lg:grid-cols-2 pt-14">

        {/* 타이포 */}
        <div className="flex flex-col justify-center px-8 lg:px-16 py-24 lg:py-32">
          <p className="section-label mb-10">PORTFOLIO · UI/UX DESIGN · 2024—2026</p>

          <h1 className="font-display font-bold leading-[0.9] tracking-[-0.03em]
                         text-[clamp(3.5rem,9vw,7.5rem)] text-black">
            Design<br />Process.
          </h1>

          <p className="mt-8 text-sm text-[#777] leading-relaxed font-sans max-w-xs">
            리서치부터 구현까지, 모든 디자인 결정의<br />
            근거와 과정을 6단계로 기록합니다.
          </p>

          <div className="flex items-center gap-8 mt-10">
            <div>
              <p className="font-display font-bold text-2xl">{projects.length}</p>
              <p className="section-label mt-1">PROJECTS</p>
            </div>
            <div className="h-8 w-px bg-[#E8E8E8]" />
            <div>
              <p className="font-display font-bold text-2xl">6</p>
              <p className="section-label mt-1">STEPS EACH</p>
            </div>
            <div className="h-8 w-px bg-[#E8E8E8]" />
            <div>
              <p className="font-display font-bold text-2xl">2Y+</p>
              <p className="section-label mt-1">EXPERIENCE</p>
            </div>
          </div>

          <div className="mt-12">
            <a href="#work"
               className="inline-flex items-center gap-3 font-mono text-[10px] tracking-[0.15em]
                          border border-black px-6 py-3 hover:bg-black hover:text-white transition-colors">
              VIEW WORK ↓
            </a>
          </div>
        </div>

        {/* 프로세스 다이어그램 */}
        <div className="hidden lg:flex items-center justify-center px-16
                        border-l border-[#E8E8E8] bg-[#FAFAFA]">
          <ProcessDiagram />
        </div>
      </section>

      {/* ── SELECTED WORK ── */}
      <section id="work" className="py-28 border-t border-[#E8E8E8]">
        <div className="max-w-7xl mx-auto px-8">

          <div className="flex items-end justify-between mb-16">
            <div>
              <p className="section-label mb-4">SELECTED WORK</p>
              <h2 className="font-display font-bold leading-tight tracking-[-0.02em]
                             text-[clamp(2rem,4vw,3.5rem)]">
                {projects.length} Projects.<br />
                <span className="text-[#AAAAAA]">6 Steps each.</span>
              </h2>
            </div>
          </div>

          {/* 다크 카드 그리드 */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {projects.map((project, i) => (
              <ProjectCard key={project.slug} project={project} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── TECH STACK (파트너 그리드 스타일) ── */}
      <section className="py-28 border-t border-[#E8E8E8]">
        <div className="max-w-7xl mx-auto px-8">
          <p className="section-label mb-4">THE TOOLS I WORK WITH</p>
          <h2 className="font-display font-bold leading-tight tracking-[-0.02em]
                         text-[clamp(1.8rem,3.5vw,3rem)] mb-16">
            Design meets<br />development.
          </h2>

          <div className="space-y-6">
            {TECH_STACK.map(cat => (
              <div key={cat.cat} className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-10
                                            border-b border-[#E8E8E8] pb-6 last:border-0">
                <p className="section-label w-24 shrink-0">{cat.cat}</p>
                <div className="flex flex-wrap gap-3">
                  {cat.tools.map(tool => (
                    <span key={tool}
                          className="font-display font-medium text-sm border border-[#E8E8E8]
                                     px-4 py-2 hover:border-black transition-colors cursor-default">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" className="py-28 border-t border-[#E8E8E8]">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32">
          <div>
            <p className="section-label mb-4">ABOUT</p>
            <h2 className="font-display font-bold leading-[0.92] tracking-[-0.03em]
                           text-[clamp(3rem,6vw,5.5rem)]">
              About<br />손승연
            </h2>
          </div>
          <div className="flex flex-col justify-center gap-6">
            <p className="font-sans text-sm text-[#444] leading-relaxed">
              <strong className="text-black">사용자 리서치와 데이터를 기반으로</strong> UI/UX를 설계하고,
              직접 프론트엔드로 구현하는 디자이너입니다. 단순히 예쁜 화면보다{' '}
              <em>왜 이 디자인인가</em>를 설명할 수 있는 근거 있는 작업을 추구합니다.
            </p>
            <p className="font-sans text-sm text-[#777] leading-relaxed">
              5개의 프로젝트, 각 6단계의 프로세스 — 개요, 리서치, 컨셉, 시스템,
              화면 목록, 플로우까지 모든 결정의 근거를 기록합니다.
            </p>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="border-t border-[#E8E8E8] py-8">
        <div className="max-w-7xl mx-auto px-8 flex items-center justify-between flex-wrap gap-4">
          <span className="font-display font-bold text-sm">손승연</span>
          <span className="section-label">PORTFOLIO · 2024—2026 · NEXT.JS + TAILWIND</span>
        </div>
      </footer>

      <AdminToolbar />
    </div>
  )
}

/* ── 프로세스 다이어그램 (SVG 선형 플로우) ─────────────── */
function ProcessDiagram() {
  const nodes = [
    { id: '01', label: 'OVERVIEW',  x: 80,  y: 120 },
    { id: '02', label: 'RESEARCH',  x: 210, y: 65  },
    { id: '03', label: 'CONCEPT',   x: 390, y: 65  },
    { id: '04', label: 'SYSTEM',    x: 520, y: 120 },
    { id: '05', label: 'SCREENS',   x: 390, y: 175 },
    { id: '06', label: 'FLOW & QA', x: 210, y: 175 },
  ] as const

  const edges: [number, number][] = [[0,1],[1,2],[2,3],[3,4],[4,5],[5,0]]

  return (
    <svg viewBox="0 0 600 240" className="w-full max-w-xl" fill="none"
         aria-label="6-step design process diagram">
      {/* 연결선 */}
      {edges.map(([a, b], i) => (
        <line key={i}
              x1={nodes[a].x} y1={nodes[a].y}
              x2={nodes[b].x} y2={nodes[b].y}
              stroke="#CCCCCC" strokeWidth="1" />
      ))}

      {/* 노드 + 라벨 */}
      {nodes.map((n, i) => {
        const isTop    = i === 1 || i === 2
        const isBottom = i === 4 || i === 5
        const isLeft   = i === 0
        const isRight  = i === 3

        const tx     = isLeft ? n.x - 14 : isRight ? n.x + 14 : n.x
        const anchor = isLeft ? 'end' : isRight ? 'start' : 'middle'
        const idY    = isTop ? n.y - 22 : isBottom ? n.y + 22 : n.y - 6
        const labelY = isTop ? n.y - 10 : isBottom ? n.y + 34 : n.y + 8

        return (
          <g key={n.id}>
            <circle cx={n.x} cy={n.y} r="3.5" fill="#000000" />
            <text x={tx} y={idY} textAnchor={anchor} fontSize="8"
                  fontFamily="'JetBrains Mono',monospace" fill="#BBBBBB" letterSpacing="1">
              {n.id}
            </text>
            <text x={tx} y={labelY} textAnchor={anchor} fontSize="8"
                  fontFamily="'JetBrains Mono',monospace" fill="#000000" letterSpacing="0.5">
              {n.label}
            </text>
          </g>
        )
      })}
    </svg>
  )
}

/* ── 프로젝트 카드 (다크) ───────────────────────────────── */
function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <Link href={`/projects/${project.slug}`}>
      <article className="dark-card group cursor-pointer overflow-hidden flex flex-col h-full">

        {/* 썸네일 */}
        <div className="relative aspect-video overflow-hidden flex-shrink-0 bg-[#1A1A1A]">
          {project.thumbnail ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={project.thumbnail} alt={project.title}
                 className="w-full h-full object-cover opacity-60
                            group-hover:opacity-80 transition-opacity duration-300" />
          ) : (
            <div className="w-full h-full flex items-center justify-center"
                 style={{
                   backgroundImage: 'linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)',
                   backgroundSize: '28px 28px',
                 }}>
              <span className="font-display font-bold text-5xl text-white/10">
                {String(index + 1).padStart(2, '0')}
              </span>
            </div>
          )}

          {/* 상태 */}
          {(project.status === '✅ 퍼블 완료' || project.status === 'Done') && (
            <span className="absolute top-3 right-3 font-mono text-[9px] tracking-[0.15em]
                             text-emerald-400 border border-emerald-400/30 px-2 py-0.5">
              DONE
            </span>
          )}
          {project.status === '진행 중' && (
            <span className="absolute top-3 right-3 font-mono text-[9px] tracking-[0.15em]
                             text-white/50 border border-white/20 px-2 py-0.5 animate-pulse">
              IN PROGRESS
            </span>
          )}
        </div>

        {/* 메타 */}
        <div className="p-6 flex flex-col flex-1">
          <div className="flex gap-2 mb-3 flex-wrap">
            {project.type.map(t => (
              <span key={t} className="font-mono text-[9px] text-white/40 tracking-[0.2em] uppercase">
                {t}
              </span>
            ))}
          </div>

          <h2 className="font-display font-bold text-lg text-white leading-tight
                         tracking-tight group-hover:text-white/80 transition-colors">
            {project.title}
          </h2>
          <p className="font-sans text-xs text-white/40 mt-2 leading-relaxed flex-1">
            {project.subtitle}
          </p>

          <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
            <div className="flex items-center gap-4">
              <span className="font-mono text-[9px] text-white/40 tracking-[0.15em]">
                {project.client}
              </span>
              <span className="font-mono text-[9px] text-white/25 tracking-[0.15em]">
                {project.year}
              </span>
            </div>
            <span className="font-mono text-[10px] tracking-[0.15em] text-white/0
                             group-hover:text-white/50 transition-all">
              VIEW →
            </span>
          </div>
        </div>
      </article>
    </Link>
  )
}

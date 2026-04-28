'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { getProject, updateStepContent } from '@/lib/firestore'
import { STEP_META } from '@/data/projects'
import type { Project } from '@/data/projects'
import { useAuth } from '@/lib/auth'
import StepSidebar from '@/components/StepSidebar'
import ProgressBar from '@/components/ProgressBar'
import StepContent from '@/components/StepContent'
import TokenViewer from '@/components/TokenViewer'
import EditableSection from '@/components/EditableSection'
import AdminToolbar from '@/components/AdminToolbar'

export default function ProjectDetailPage() {
  const { slug }         = useParams<{ slug: string }>()
  const router           = useRouter()
  const { isAdminMode }  = useAuth()

  const [project, setProject]     = useState<Project | null>(null)
  const [loading, setLoading]     = useState(true)
  const [activeStep, setActiveStep] = useState(0)

  const stepRefs = useRef<(HTMLElement | null)[]>([])

  // ── 데이터 로드 ─────────────────────────────────────────
  useEffect(() => {
    getProject(slug).then(p => {
      if (!p) { router.push('/'); return }
      setProject(p)
      setLoading(false)
    })
  }, [slug, router])

  // ── 스크롤 감지 → 활성 스텝 ─────────────────────────────
  useEffect(() => {
    if (!project) return
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const idx = stepRefs.current.indexOf(entry.target as HTMLElement)
            if (idx !== -1) setActiveStep(idx)
          }
        })
      },
      { rootMargin: '-25% 0px -65% 0px' },
    )
    stepRefs.current.forEach(ref => ref && observer.observe(ref))
    return () => observer.disconnect()
  }, [project])

  const scrollToStep = useCallback((idx: number) => {
    stepRefs.current[idx]?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

  // ── 컨텐츠 업데이트 ─────────────────────────────────────
  const handleSave = useCallback(
    async (stepKey: string, content: Record<string, unknown>) => {
      await updateStepContent(slug, stepKey, content)
      setProject(prev => {
        if (!prev) return null
        return {
          ...prev,
          steps: {
            ...prev.steps,
            [stepKey]: {
              ...(prev.steps[stepKey as keyof typeof prev.steps]),
              content,
            },
          },
        }
      })
    },
    [slug],
  )

  // ── 로딩 ────────────────────────────────────────────────
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen"
           style={{ background: 'var(--bg-paper)' }}>
        <div className="text-center space-y-4">
          <p className="font-mono text-[10px] tracking-[0.25em] text-[var(--text-label)] animate-pulse">
            LOADING PROJECT DATA...
          </p>
          <div className="flex gap-1.5 justify-center">
            {[0,1,2].map(i => (
              <div key={i} className="w-1.5 h-1.5 rounded-full animate-bounce"
                   style={{
                     animationDelay: `${i * 0.15}s`,
                     background: ['var(--accent-pink)', 'var(--accent-cyan)', 'var(--accent-yellow)'][i],
                   }} />
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (!project) return null

  // type → cat slug 매핑
  const typeToCat = (t: string) => {
    const k = t.toLowerCase()
    if (k.includes('landing'))  return 'landing'
    if (k.includes('brand'))    return 'brand'
    if (k.includes('ui') || k.includes('ux')) return 'ui'
    if (k.includes('dev') || k.includes('front')) return 'dev'
    if (k.includes('research')) return 'research'
    if (k.includes('system'))   return 'system'
    return 'default'
  }
  const catalogId = `SY-${(project.year || '').toString().slice(-2)}-${String(project.order).padStart(3, '0')}`

  return (
    <div className="blueprint-bg min-h-screen">
      {/* 프로그레스 바 */}
      <ProgressBar activeStep={activeStep} totalSteps={STEP_META.length} />

      {/* ── 히어로 ── */}
      <header className="pt-12 pb-10 px-8 max-w-7xl mx-auto border-b border-[var(--border)] relative">
        <div className="flex items-start justify-between gap-6 flex-wrap">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 mb-5 flex-wrap">
              <a href="/" className="section-label hover:text-[var(--text-primary)] transition-colors">
                ← ARCHIEF
              </a>
              <span className="section-label opacity-30">/</span>
              <span className="catalog-id">{catalogId}</span>
              <span className="section-label opacity-30">/</span>
              <span className="section-label">{project.client}</span>
              <span className="section-label opacity-30">/</span>
              <span className="section-label">{project.year}</span>
            </div>
            <h1 className="font-serif font-bold italic leading-[0.96] tracking-[-0.02em]
                           text-[clamp(2.4rem,5.5vw,4.5rem)] text-[var(--text-primary)]">
              {project.title}
            </h1>
            <p className="font-sans text-sm text-[var(--text-muted)] mt-3">{project.subtitle}</p>
          </div>

          <div className="flex gap-2 flex-wrap items-start">
            {project.type.map(t => (
              <span key={t} className="cat-chip" data-cat={typeToCat(t)}>{t}</span>
            ))}
            {(project.status === '✅ 퍼블 완료' || project.status === 'Done') && (
              <span className="stamp stamp--green">Done</span>
            )}
          </div>
        </div>
      </header>

      {/* ── 본문 ── */}
      <div className="flex max-w-7xl mx-auto">
        <StepSidebar
          steps={STEP_META}
          activeStep={activeStep}
          onStepClick={scrollToStep}
        />

        <main className="flex-1 min-w-0 px-6 lg:px-12 py-14 space-y-24">
          {STEP_META.map((meta, idx) => {
            const stepData = project.steps[meta.key as keyof typeof project.steps]
            const isStep4  = meta.key === 'step4'

            return (
              <section
                key={meta.key}
                id={meta.key}
                ref={el => { stepRefs.current[idx] = el }}
                className="scroll-mt-24"
              >
                <div className="flex items-start justify-between mb-8 gap-4 flex-wrap">
                  <div>
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      <span className="section-label">{meta.label}</span>
                      <span className="catalog-id">{meta.en.toUpperCase()}</span>
                    </div>
                    <h2 className="font-serif font-bold italic leading-tight tracking-[-0.02em]
                                   text-[clamp(1.5rem,3vw,2.5rem)] text-[var(--text-primary)] mt-1">
                      {stepData.title}
                    </h2>
                    <p className="font-sans text-sm text-[var(--text-muted)] mt-1.5">{stepData.subtitle}</p>
                  </div>
                  {isAdminMode && (
                    <EditableSection
                      stepKey={meta.key}
                      content={stepData.content as unknown as Record<string, unknown>}
                      onSave={content => handleSave(meta.key, content)}
                    />
                  )}
                </div>

                <div className="h-px bg-[var(--border)] mb-10" />

                {isStep4 ? (
                  <TokenViewer content={stepData.content as unknown as Record<string, unknown>} />
                ) : (
                  <StepContent
                    stepKey={meta.key}
                    content={stepData.content as unknown as Record<string, unknown>}
                  />
                )}
              </section>
            )
          })}

          <div className="pt-10 border-t border-[var(--border)] flex items-center justify-between flex-wrap gap-3">
            <a href="/"
               className="font-mono text-[10px] tracking-[0.18em] text-[var(--text-muted)]
                          hover:text-[var(--text-primary)] transition-colors">
              ← BACK TO ARCHIEF
            </a>
            <div className="flex items-center gap-2">
              <span className="catalog-id">{catalogId}</span>
              <span className="section-label">{project.client} / {project.year}</span>
            </div>
          </div>
        </main>
      </div>

      <AdminToolbar />
    </div>
  )
}

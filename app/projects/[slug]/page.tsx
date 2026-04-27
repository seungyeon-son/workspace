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
      <div className="flex items-center justify-center min-h-screen bg-white">
        <div className="text-center space-y-4">
          <p className="font-mono text-[10px] tracking-[0.25em] text-[#AAAAAA] animate-pulse">
            LOADING PROJECT DATA...
          </p>
          <div className="flex gap-1.5 justify-center">
            {[0,1,2].map(i => (
              <div key={i} className="w-1 h-1 bg-black rounded-full animate-bounce"
                   style={{ animationDelay: `${i * 0.15}s` }} />
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (!project) return null

  return (
    <div className="blueprint-bg min-h-screen">
      {/* 프로그레스 바 */}
      <ProgressBar activeStep={activeStep} totalSteps={STEP_META.length} />

      {/* ── 히어로 ── */}
      <header className="pt-20 pb-12 px-8 max-w-7xl mx-auto border-b border-[#E8E8E8]">
        <div className="flex items-start justify-between gap-6 flex-wrap">
          <div>
            <div className="flex items-center gap-3 mb-5 flex-wrap">
              <a href="/" className="section-label hover:text-black transition-colors">
                ← PORTFOLIO
              </a>
              <span className="section-label opacity-30">/</span>
              <span className="section-label">{project.client}</span>
              <span className="section-label opacity-30">/</span>
              <span className="section-label">{project.year}</span>
            </div>
            <h1 className="font-display font-bold leading-[0.92] tracking-[-0.03em]
                           text-[clamp(2.5rem,6vw,5rem)] text-black">
              {project.title}
            </h1>
            <p className="font-sans text-sm text-[#777] mt-3">{project.subtitle}</p>
          </div>

          <div className="flex gap-2 flex-wrap items-start">
            {project.type.map(t => (
              <span key={t}
                    className="font-mono text-[9px] tracking-[0.18em] uppercase
                               border border-[#E8E8E8] px-3 py-1.5 text-[#AAAAAA]">
                {t}
              </span>
            ))}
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
                <div className="flex items-start justify-between mb-8 gap-4">
                  <div>
                    <span className="section-label mb-3">{meta.label}</span>
                    <h2 className="font-display font-bold leading-tight tracking-[-0.02em]
                                   text-[clamp(1.5rem,3vw,2.5rem)] text-black mt-1">
                      {stepData.title}
                    </h2>
                    <p className="font-sans text-sm text-[#777] mt-1.5">{stepData.subtitle}</p>
                  </div>
                  {isAdminMode && (
                    <EditableSection
                      stepKey={meta.key}
                      content={stepData.content as unknown as Record<string, unknown>}
                      onSave={content => handleSave(meta.key, content)}
                    />
                  )}
                </div>

                <div className="h-px bg-[#E8E8E8] mb-10" />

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

          <div className="pt-10 border-t border-[#E8E8E8] flex items-center justify-between">
            <a href="/"
               className="font-mono text-[10px] tracking-[0.18em] text-[#AAAAAA]
                          hover:text-black transition-colors">
              ← BACK TO LIST
            </a>
            <span className="section-label">{project.client} / {project.year}</span>
          </div>
        </main>
      </div>

      <AdminToolbar />
    </div>
  )
}

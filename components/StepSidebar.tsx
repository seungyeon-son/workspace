'use client'

interface StepMeta {
  key: string
  label: string
  title: string
  en: string
}

const STEP_COLOR: Record<string, string> = {
  step1: 'var(--accent-cyan)',
  step2: 'var(--accent-purple)',
  step3: 'var(--accent-pink)',
  step4: 'var(--accent-orange)',
  step5: 'var(--accent-yellow)',
  step6: 'var(--accent-green)',
}

export default function StepSidebar({
  steps,
  activeStep,
  onStepClick,
}: {
  steps: readonly StepMeta[]
  activeStep: number
  onStepClick: (idx: number) => void
}) {
  return (
    <aside className="hidden lg:flex flex-col w-56 shrink-0
                      sticky top-24 self-start h-fit pt-14 pl-8 pb-12">
      {/* 사이드바 카탈로그 헤더 */}
      <div className="mb-5 pb-4 border-b border-dashed border-[var(--border)]">
        <p className="section-label opacity-70">— Index Card</p>
        <p className="font-mono text-[9px] tracking-[0.18em]
                      text-[var(--text-muted)] mt-1.5">
          6 · STEPS · TOTAL
        </p>
      </div>

      <div className="relative pl-5 border-l border-[var(--border)] space-y-5">
        {steps.map((step, idx) => {
          const isActive = idx === activeStep
          const isPast   = idx < activeStep
          const color    = STEP_COLOR[step.key] || 'var(--text-label)'

          return (
            <button
              key={step.key}
              onClick={() => onStepClick(idx)}
              className="relative block text-left w-full group"
            >
              {/* 도트 (컬러 인덱스) */}
              <span
                className={`absolute -left-[22px] top-0.5 w-2.5 h-2.5 border-[1.5px] transition-all duration-200 rounded-sm`}
                style={{
                  background: isActive
                    ? color
                    : isPast
                      ? color
                      : 'var(--bg-paper)',
                  borderColor: isActive || isPast ? color : 'var(--border)',
                  opacity: isPast && !isActive ? 0.55 : 1,
                }}
              />

              {/* 번호 */}
              <p className={`font-mono text-[9px] tracking-[0.18em] mb-0.5 transition-colors uppercase
                ${isActive
                  ? 'text-[var(--text-primary)]'
                  : 'text-[var(--text-label)]'}`}>
                {step.label}
              </p>

              {/* 이름 */}
              <p className={`font-serif text-[13px] leading-snug transition-colors
                ${isActive
                  ? 'text-[var(--text-primary)] font-bold'
                  : 'text-[var(--text-muted)] group-hover:text-[var(--text-primary)]'}`}>
                {step.title}
              </p>
              <p className={`font-mono text-[9px] tracking-[0.12em] mt-0.5
                             text-[var(--text-label)] opacity-${isActive ? '100' : '60'}`}>
                {step.en}
              </p>
            </button>
          )
        })}
      </div>
    </aside>
  )
}

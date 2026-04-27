'use client'

interface StepMeta {
  key: string
  label: string
  title: string
  en: string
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
    <aside className="hidden lg:flex flex-col w-52 shrink-0
                      sticky top-20 self-start h-fit pt-14 pl-8 pb-12">
      <div className="relative pl-5 border-l border-[#E8E8E8] space-y-6">
        {steps.map((step, idx) => {
          const isActive = idx === activeStep
          const isPast   = idx < activeStep

          return (
            <button
              key={step.key}
              onClick={() => onStepClick(idx)}
              className="relative block text-left w-full group"
            >
              {/* 도트 */}
              <span className={`
                absolute -left-[21px] top-0.5 w-2 h-2 border transition-all duration-200
                ${isActive
                  ? 'bg-black border-black'
                  : isPast
                    ? 'bg-[#CCCCCC] border-[#CCCCCC]'
                    : 'bg-white border-[#CCCCCC]'}
              `} />

              {/* 번호 */}
              <p className={`font-mono text-[9px] tracking-[0.18em] mb-0.5 transition-colors
                ${isActive ? 'text-black' : 'text-[#CCCCCC]'}`}>
                {step.label}
              </p>

              {/* 이름 */}
              <p className={`font-sans text-xs leading-snug transition-colors
                ${isActive ? 'text-black font-medium' : 'text-[#AAAAAA] group-hover:text-black'}`}>
                {step.title}
              </p>
            </button>
          )
        })}
      </div>
    </aside>
  )
}

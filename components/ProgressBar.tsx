'use client'

export default function ProgressBar({
  activeStep,
  totalSteps,
}: {
  activeStep: number
  totalSteps: number
}) {
  const progress = Math.round(((activeStep + 1) / totalSteps) * 100)

  return (
    <div className="fixed top-0 left-0 right-0 z-50 h-[2px] bg-[#E8E8E8]">
      <div
        className="h-full bg-black transition-all duration-500 ease-out"
        style={{ width: `${progress}%` }}
      />
      <div className="absolute right-5 top-3 font-mono text-[9px] tracking-[0.2em]
                      text-[#AAAAAA] bg-white/90 px-2 py-0.5">
        {String(activeStep + 1).padStart(2, '0')} / {String(totalSteps).padStart(2, '0')}
      </div>
    </div>
  )
}

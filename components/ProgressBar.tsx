'use client'

const STEP_GRADIENT =
  'linear-gradient(90deg,' +
  ' var(--accent-cyan) 0%,' +
  ' var(--accent-cyan) 16.6%,' +
  ' var(--accent-purple) 16.6%,' +
  ' var(--accent-purple) 33.3%,' +
  ' var(--accent-pink) 33.3%,' +
  ' var(--accent-pink) 50%,' +
  ' var(--accent-orange) 50%,' +
  ' var(--accent-orange) 66.6%,' +
  ' var(--accent-yellow) 66.6%,' +
  ' var(--accent-yellow) 83.3%,' +
  ' var(--accent-green) 83.3%,' +
  ' var(--accent-green) 100%)'

export default function ProgressBar({
  activeStep,
  totalSteps,
}: {
  activeStep: number
  totalSteps: number
}) {
  const progress = Math.round(((activeStep + 1) / totalSteps) * 100)

  return (
    <div className="fixed top-0 left-0 right-0 z-50 h-[3px]"
         style={{ background: 'var(--bg-surface)' }}>
      <div
        className="h-full transition-all duration-500 ease-out"
        style={{
          width: `${progress}%`,
          backgroundImage: STEP_GRADIENT,
          backgroundSize: `${(100 / progress) * 100}% 100%`,
        }}
      />
      <div className="absolute right-5 top-2 catalog-id"
           style={{ background: 'var(--bg-paper)' }}>
        {String(activeStep + 1).padStart(2, '0')} / {String(totalSteps).padStart(2, '0')}
      </div>
    </div>
  )
}

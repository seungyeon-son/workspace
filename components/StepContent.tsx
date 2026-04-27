'use client'

import type { JSX } from 'react'

/* ── 타입 ──────────────────────────────────────────────── */
interface InfoItem { label: string; value: string; meaning?: string }
interface CompetitorItem { name: string; service: string; limit: string }
interface PersonaItem {
  id: string; name: string; role: string; situation: string
  needs: string; painPoint: string; motivation: string
  keywords: string[]; zone: string
}
interface InsightItem { id: string; label: string; text: string }
interface RationaleItem { brandFactor: string; uxInsight: string; designConclusion: string }
interface BrandVoiceItem { line: string; type: string; content: string }
interface PrincipleItem { keyword: string; korean: string; description: string }
interface ScreenItem { id: string; name: string; image: string; caption: string }
interface QAItem { id: string; status: 'pass' | 'fail' | 'pending'; label: string }
interface FlowItem { name: string; steps: string[] }
interface EmotionalItem { stage: string; emotion: string; question: string; page: string; role: string }

/* ── 공통 서브 컴포넌트 ────────────────────────────────── */
function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex gap-4 border-b border-border-subtle pb-3 last:border-0 last:pb-0">
      <span className="step-label w-28 shrink-0 pt-0.5">{label}</span>
      <span className="font-mono text-sm text-text-primary">{value}</span>
    </div>
  )
}

function SectionTitle({ children }: { children: React.ReactNode }): JSX.Element {
  return (
    <h3 className="step-label text-accent-blue mb-4">{children}</h3>
  )
}

/* ── Step 1: 프로젝트 개요 ──────────────────────────────── */
function Step1({ c }: { c: Record<string, unknown> }): JSX.Element {
  return (
    <div className="space-y-10">
      {/* 기본 정보 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-3">
        <div className="space-y-3">
          <InfoRow label="ROLE"     value={c.role as string} />
          <InfoRow label="DURATION" value={c.duration as string} />
          <InfoRow label="CLIENT"   value={c.client as string} />
          <InfoRow label="TOOLS"    value={(c.tools as string[])?.join(' · ')} />
        </div>
        <div>
          <SectionTitle>KEY MESSAGE</SectionTitle>
          <p className="font-mono text-sm text-accent-cyan leading-relaxed">
            "{c.keyMessage as string}"
          </p>
          <div className="mt-4">
            <SectionTitle>PROBLEM STATEMENT</SectionTitle>
            <p className="font-mono text-sm text-text-muted leading-relaxed">
              {c.problemStatement as string}
            </p>
          </div>
        </div>
      </div>

      {/* 요약 */}
      {!!c.summary && (
        <div className="border-t border-border-subtle pt-6">
          <SectionTitle>SUMMARY</SectionTitle>
          <p className="text-text-primary text-sm leading-relaxed">
            {c.summary as string}
          </p>
        </div>
      )}

      {/* 시장 데이터 */}
      {!!((c.marketData as InfoItem[] | undefined)?.length) && (
        <div>
          <SectionTitle>MARKET DATA</SectionTitle>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {(c.marketData as InfoItem[]).map((d, i) => (
              <div key={i} className="wireframe-card p-4 text-center">
                <p className="font-mono text-2xl font-light text-accent-cyan">{d.value}</p>
                <p className="step-label mt-1">{d.label}</p>
                <p className="font-mono text-xs text-text-muted mt-1">{d.meaning}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 서비스 플로우 */}
      {!!((c.serviceFlow as Array<{step:string;action:string;service:string}> | undefined)?.length) && (
        <div>
          <SectionTitle>SERVICE FLOW</SectionTitle>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {(c.serviceFlow as Array<{step:string;action:string;service:string}>).map((f, i) => (
              <div key={i} className="wireframe-card p-4">
                <p className="font-mono text-2xl font-light text-border-active mb-2">{f.step}</p>
                <p className="font-mono text-sm text-text-primary">{f.action}</p>
                <p className="font-mono text-xs text-text-muted mt-1 leading-relaxed">{f.service}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* KPI */}
      {!!((c.kpi as Array<{item:string;target:string}> | undefined)?.length) && (
        <div>
          <SectionTitle>TARGET KPI</SectionTitle>
          <div className="space-y-2">
            {(c.kpi as Array<{item:string;target:string}>).map((k, i) => (
              <div key={i} className="flex items-center gap-4 border-b border-border-subtle pb-2">
                <span className="font-mono text-xs text-text-muted w-48 shrink-0">{k.item}</span>
                <span className="font-mono text-sm text-accent-blue">{k.target}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

/* ── Step 2: 리서치 & 전략 ──────────────────────────────── */
function Step2({ c }: { c: Record<string, unknown> }): JSX.Element {
  return (
    <div className="space-y-10">
      {!!c.body && (
        <p className="text-text-muted text-sm leading-relaxed font-mono">
          {c.body as string}
        </p>
      )}

      {/* 경쟁사 */}
      {!!((c.competitors as CompetitorItem[] | undefined)?.length) && (
        <div>
          <SectionTitle>COMPETITOR ANALYSIS</SectionTitle>
          <div className="space-y-2">
            {(c.competitors as CompetitorItem[]).map((comp, i) => (
              <div key={i} className="wireframe-card p-4 grid grid-cols-3 gap-4">
                <p className="font-mono text-sm text-text-primary">{comp.name}</p>
                <p className="font-mono text-xs text-text-muted">{comp.service}</p>
                <p className="font-mono text-xs text-text-label">{comp.limit}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 페르소나 */}
      {!!((c.personas as PersonaItem[] | undefined)?.length) && (
        <div>
          <SectionTitle>USER PERSONA</SectionTitle>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {(c.personas as PersonaItem[]).map(p => (
              <div key={p.id} className="wireframe-card p-5 space-y-3">
                <div>
                  <p className="font-mono text-base font-medium text-text-primary">{p.name}</p>
                  <p className="step-label mt-0.5">{p.role}</p>
                </div>
                <p className="font-mono text-xs text-text-muted leading-relaxed">{p.situation}</p>
                <div className="space-y-1 text-xs font-mono">
                  <p><span className="text-text-label">NEEDS  </span><span className="text-text-primary">{p.needs}</span></p>
                  <p><span className="text-text-label">PAIN   </span><span className="text-text-primary">{p.painPoint}</span></p>
                  <p><span className="text-text-label">MOTIVE </span><span className="text-accent-cyan">{p.motivation}</span></p>
                  <p><span className="text-text-label">ZONE   </span><span className="text-text-muted">{p.zone}</span></p>
                </div>
                <div className="flex flex-wrap gap-1 pt-1">
                  {p.keywords.map(k => (
                    <span key={k} className="step-label border border-border-subtle px-2 py-0.5">
                      {k}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 인사이트 */}
      {!!((c.insights as InsightItem[] | undefined)?.length) && (
        <div>
          <SectionTitle>KEY INSIGHTS</SectionTitle>
          <div className="space-y-3">
            {(c.insights as InsightItem[]).map(ins => (
              <div key={ins.id} className="flex gap-4 wireframe-card p-4">
                <span className="step-label text-accent-blue shrink-0 pt-0.5">{ins.label}</span>
                <p className="font-mono text-sm text-text-primary leading-relaxed">{ins.text}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 감정 여정 */}
      {!!((c.emotionalJourney as EmotionalItem[] | undefined)?.length) && (
        <div>
          <SectionTitle>EMOTIONAL JOURNEY MAP</SectionTitle>
          <div className="overflow-x-auto">
            <div className="flex gap-0 min-w-max">
              {(c.emotionalJourney as EmotionalItem[]).map((e, i) => (
                <div key={i}
                     className="flex-1 min-w-32 border border-border-subtle
                                p-4 border-r-0 last:border-r
                                hover:bg-bg-elevated transition-colors">
                  <p className="step-label text-accent-blue">{e.stage}</p>
                  <p className="font-mono text-sm text-text-primary mt-2">{e.emotion}</p>
                  <p className="font-mono text-xs text-text-muted mt-2 leading-relaxed">
                    "{e.question}"
                  </p>
                  <p className="step-label mt-3">{e.page}</p>
                  <p className="font-mono text-xs text-text-label mt-1">{e.role}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* IA 구조 */}
      {!!c.ia && (
        <div>
          <SectionTitle>IA STRUCTURE</SectionTitle>
          <pre className="code-block">{c.ia as string}</pre>
        </div>
      )}
    </div>
  )
}

/* ── Step 3: 컨셉 & 근거 ────────────────────────────────── */
function Step3({ c }: { c: Record<string, unknown> }): JSX.Element {
  return (
    <div className="space-y-10">
      {/* 컨셉 */}
      <div className="wireframe-card p-8 text-center">
        <p className="step-label mb-3">DESIGN CONCEPT</p>
        <h3 className="font-mono text-4xl font-light text-accent-cyan">
          "{c.concept as string}"
        </h3>
        <p className="font-mono text-sm text-text-muted mt-4 leading-relaxed max-w-2xl mx-auto whitespace-pre-line">
          {c.conceptDescription as string}
        </p>
      </div>

      {/* 원칙 */}
      {!!((c.principles as PrincipleItem[] | undefined)?.length) && (
        <div>
          <SectionTitle>DESIGN PRINCIPLES</SectionTitle>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {(c.principles as PrincipleItem[]).map((p, i) => (
              <div key={i} className="wireframe-card p-5">
                <p className="font-mono text-sm font-medium text-accent-blue">{p.keyword}</p>
                <p className="step-label mt-0.5 text-text-muted">{p.korean}</p>
                <p className="font-mono text-xs text-text-muted mt-3 leading-relaxed">
                  {p.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 근거 매트릭스 */}
      {!!((c.rationale as RationaleItem[] | undefined)?.length) && (
        <div>
          <SectionTitle>RATIONALE MATRIX</SectionTitle>
          <div className="space-y-2">
            {(c.rationale as RationaleItem[]).map((r, i) => (
              <div key={i}
                   className="grid grid-cols-3 gap-4 wireframe-card p-4">
                <p className="font-mono text-xs text-accent-blue">{r.brandFactor}</p>
                <p className="font-mono text-xs text-text-muted">{r.uxInsight}</p>
                <p className="font-mono text-xs text-text-primary">{r.designConclusion}</p>
              </div>
            ))}
            <div className="grid grid-cols-3 gap-4 px-4 pt-1">
              {['BRAND FACTOR', 'UX INSIGHT', 'DESIGN CONCLUSION'].map(h => (
                <p key={h} className="step-label">{h}</p>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 브랜드 보이스 */}
      {!!((c.brandVoice as BrandVoiceItem[] | undefined)?.length) && (
        <div>
          <SectionTitle>BRAND VOICE</SectionTitle>
          <div className="space-y-2">
            {(c.brandVoice as BrandVoiceItem[]).map((v, i) => (
              <div key={i} className="wireframe-card p-4 flex gap-6">
                <span className="step-label w-20 shrink-0">{v.line}</span>
                <span className="step-label w-24 shrink-0 text-text-muted">{v.type}</span>
                <span className="font-mono text-sm text-text-primary">{v.content}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {!!c.body && (
        <div className="border-t border-border-subtle pt-6">
          <p className="font-mono text-sm text-text-muted leading-relaxed italic">
            {c.body as string}
          </p>
        </div>
      )}
    </div>
  )
}

/* ── Step 5: 화면 목록 ──────────────────────────────────── */
function Step5({ c }: { c: Record<string, unknown> }): JSX.Element {
  const screens = (c.screens as ScreenItem[]) ?? []
  return (
    <div className="space-y-6">
      {!!c.body && (
        <p className="font-mono text-sm text-text-muted leading-relaxed">
          {c.body as string}
        </p>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {screens.map((s, i) => (
          <div key={s.id} className="wireframe-card overflow-hidden">
            <div className="aspect-video bg-bg-elevated relative">
              {s.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={s.image} alt={s.name}
                     className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center"
                     style={{
                       backgroundImage: `linear-gradient(rgba(42,74,128,0.15) 1px,transparent 1px),
                         linear-gradient(90deg,rgba(42,74,128,0.15) 1px,transparent 1px)`,
                       backgroundSize: '20px 20px',
                     }}>
                  <span className="font-mono text-3xl text-border-active">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
              )}
            </div>
            <div className="p-3">
              <p className="font-mono text-sm text-text-primary">{s.name}</p>
              <p className="font-mono text-xs text-text-muted mt-1 leading-relaxed">{s.caption}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ── Step 6: 플로우 & QA ────────────────────────────────── */
function Step6({ c }: { c: Record<string, unknown> }): JSX.Element {
  const flows   = (c.userFlows  as FlowItem[] | undefined) ?? []
  const qaItems = (c.qaItems    as QAItem[]   | undefined) ?? []

  const statusStyle: Record<string, string> = {
    pass:    'text-emerald-600 border-emerald-600/30',
    fail:    'text-red-500 border-red-500/30',
    pending: 'text-text-label border-border-subtle',
  }
  const statusLabel: Record<string, string> = {
    pass: 'PASS', fail: 'FAIL', pending: '—',
  }

  return (
    <div className="space-y-10">
      {!!c.body && (
        <p className="font-mono text-sm text-text-muted leading-relaxed">
          {c.body as string}
        </p>
      )}

      {/* 유저 플로우 */}
      {flows.length > 0 && (
        <div>
          <SectionTitle>USER FLOW</SectionTitle>
          <div className="space-y-6">
            {flows.map((flow, i) => (
              <div key={i}>
                <p className="font-mono text-sm text-text-primary mb-3">{flow.name}</p>
                <div className="flex flex-wrap items-center gap-2">
                  {flow.steps.map((step, j) => (
                    <div key={j} className="flex items-center gap-2">
                      <div className="wireframe-card px-3 py-2">
                        <p className="font-mono text-xs text-text-muted">{step}</p>
                      </div>
                      {j < flow.steps.length - 1 && (
                        <span className="font-mono text-xs text-border-active">→</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* QA 체크리스트 */}
      {qaItems.length > 0 && (
        <div>
          <SectionTitle>QA CHECKLIST</SectionTitle>
          <div className="space-y-2">
            {qaItems.map(item => (
              <div key={item.id}
                   className="wireframe-card flex items-center gap-4 px-4 py-3">
                <span className={`
                  font-mono text-xs border px-2 py-0.5 w-16 text-center shrink-0
                  ${statusStyle[item.status]}
                `}>
                  {statusLabel[item.status]}
                </span>
                <span className="font-mono text-sm text-text-primary">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

/* ── 라우터 ─────────────────────────────────────────────── */
export default function StepContent({
  stepKey,
  content,
}: {
  stepKey: string
  content: Record<string, unknown>
}) {
  switch (stepKey) {
    case 'step1': return <Step1 c={content} />
    case 'step2': return <Step2 c={content} />
    case 'step3': return <Step3 c={content} />
    case 'step5': return <Step5 c={content} />
    case 'step6': return <Step6 c={content} />
    default:
      return (
        <p className="font-mono text-sm text-text-muted leading-relaxed">
          {(content.body as string) ?? '— 컨텐츠를 추가해주세요.'}
        </p>
      )
  }
}

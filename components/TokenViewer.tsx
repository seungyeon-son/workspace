'use client'

import { useState } from 'react'

interface ColorToken    { token: string; hex: string; usage: string }
interface TypoToken     { token: string; size: string; lineHeight?: string; weight?: string; usage: string }
interface ShadowToken   { token: string; value: string; usage: string }
interface SpacingToken  { token: string; value: string; usage: string }

interface Tokens {
  color?:      ColorToken[]
  typography?: TypoToken[]
  shadow?:     ShadowToken[]
  spacing?:    SpacingToken[]
}

type Tab = 'visual' | 'json' | 'css'

export default function TokenViewer({ content }: { content: Record<string, unknown> }) {
  const tokens    = (content.tokens    as Tokens)  ?? {}
  const cssVars   = (content.cssVariables as string) ?? ''
  const compSpecs = (content.componentSpecs as Array<{item:string;value:string}> | undefined) ?? []
  const zoneMap   = (content.zoneMapping   as Array<{zone:string;goal:string;sections:string}> | undefined) ?? []

  const [tab, setTab] = useState<Tab>('visual')

  const tabs: { key: Tab; label: string }[] = [
    { key: 'visual', label: 'VISUAL' },
    { key: 'json',   label: 'JSON TOKEN' },
    { key: 'css',    label: 'CSS VARIABLE' },
  ]

  return (
    <div className="space-y-8">

      {/* 탭 */}
      <div className="flex border border-border-subtle w-fit">
        {tabs.map(t => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`
              font-mono text-[10px] tracking-[0.15em] px-5 py-2.5 transition-colors
              ${tab === t.key
                ? 'bg-black text-white'
                : 'text-[#AAAAAA] hover:text-black hover:bg-[#F0F0F0]'}
            `}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* ── VISUAL 탭 ── */}
      {tab === 'visual' && (
        <div className="space-y-10">

          {/* 컬러 스워치 */}
          {tokens.color?.length && (
            <div>
              <h4 className="step-label text-accent-blue mb-4">COLOR</h4>
              <div className="flex flex-wrap gap-3">
                {tokens.color.map(c => (
                  <div key={c.token} className="group flex flex-col items-center gap-2 w-20">
                    <div
                      className="w-16 h-16 border border-border-subtle
                                 group-hover:scale-110 transition-transform cursor-pointer"
                      style={{ backgroundColor: c.hex }}
                      title={c.usage}
                    />
                    <p className="font-mono text-xs text-text-label text-center leading-tight break-all">
                      {c.token.replace('--', '')}
                    </p>
                    <p className="font-mono text-xs text-text-muted">{c.hex}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 타이포그래피 */}
          {tokens.typography?.length && (
            <div>
              <h4 className="step-label text-accent-blue mb-4">TYPOGRAPHY</h4>
              <div className="space-y-3">
                {tokens.typography.map(t => (
                  <div key={t.token}
                       className="wireframe-card flex items-center gap-6 px-5 py-3">
                    <span className="font-mono text-xs text-text-label w-32 shrink-0">
                      {t.token}
                    </span>
                    <span className="font-mono text-xs text-accent-cyan w-20 shrink-0">
                      {t.size}
                    </span>
                    {t.lineHeight && (
                      <span className="font-mono text-xs text-text-muted w-16 shrink-0">
                        /{t.lineHeight}
                      </span>
                    )}
                    <span className="font-mono text-xs text-text-muted flex-1">
                      {t.usage}
                    </span>
                    {/* 미리보기 */}
                    <span className="text-text-primary"
                          style={{ fontSize: Math.min(parseInt(t.size) || 14, 28) + 'px' }}>
                      Aa
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 스페이싱 */}
          {tokens.spacing?.length && (
            <div>
              <h4 className="step-label text-accent-blue mb-4">SPACING</h4>
              <div className="space-y-2">
                {tokens.spacing.map(s => (
                  <div key={s.token} className="flex items-center gap-4">
                    <span className="font-mono text-xs text-text-label w-20 shrink-0">
                      {s.token}
                    </span>
                    <div className="bg-accent-blue h-4"
                         style={{ width: s.value }} />
                    <span className="font-mono text-xs text-accent-cyan">{s.value}</span>
                    <span className="font-mono text-xs text-text-muted">{s.usage}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 섀도우 */}
          {tokens.shadow?.length && (
            <div>
              <h4 className="step-label text-accent-blue mb-4">SHADOW</h4>
              <div className="flex flex-wrap gap-6">
                {tokens.shadow.map(s => (
                  <div key={s.token} className="flex flex-col items-center gap-3">
                    <div className="w-16 h-16 bg-bg-elevated border border-border-subtle"
                         style={{ boxShadow: s.value }} />
                    <p className="font-mono text-xs text-text-label text-center">{s.token}</p>
                    <p className="font-mono text-xs text-text-muted text-center">{s.usage}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 컴포넌트 스펙 */}
          {compSpecs.length > 0 && (
            <div>
              <h4 className="step-label text-accent-blue mb-4">COMPONENT SPEC</h4>
              <div className="grid grid-cols-2 gap-2">
                {compSpecs.map(s => (
                  <div key={s.item} className="wireframe-card flex gap-4 px-4 py-2">
                    <span className="font-mono text-xs text-text-muted flex-1">{s.item}</span>
                    <span className="font-mono text-xs text-accent-cyan">{s.value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Zone 매핑 */}
          {zoneMap.length > 0 && (
            <div>
              <h4 className="step-label text-accent-blue mb-4">ZONE MAPPING</h4>
              <div className="space-y-2">
                {zoneMap.map((z, i) => (
                  <div key={i} className="wireframe-card p-4 grid grid-cols-3 gap-4">
                    <p className="font-mono text-sm text-text-primary">{z.zone}</p>
                    <p className="font-mono text-xs text-accent-blue">{z.goal}</p>
                    <p className="font-mono text-xs text-text-muted">{z.sections}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ── JSON 탭 ── */}
      {tab === 'json' && (
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="step-label">tokens.json</span>
            <button
              onClick={() => navigator.clipboard.writeText(JSON.stringify(tokens, null, 2))}
              className="font-mono text-xs text-text-label hover:text-accent-cyan transition-colors"
            >
              COPY
            </button>
          </div>
          <pre className="code-block max-h-[600px] overflow-auto">
            {JSON.stringify(tokens, null, 2)}
          </pre>
        </div>
      )}

      {/* ── CSS 탭 ── */}
      {tab === 'css' && (
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="step-label">variables.css</span>
            <button
              onClick={() => navigator.clipboard.writeText(cssVars)}
              className="font-mono text-xs text-text-label hover:text-accent-cyan transition-colors"
            >
              COPY
            </button>
          </div>
          <pre className="code-block max-h-[600px] overflow-auto">
            {cssVars}
          </pre>
        </div>
      )}
    </div>
  )
}

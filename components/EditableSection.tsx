'use client'

import { useState } from 'react'

interface Props {
  stepKey: string
  content: Record<string, unknown>
  onSave:  (content: Record<string, unknown>) => Promise<void>
}

export default function EditableSection({ stepKey, content, onSave }: Props) {
  const [open,   setOpen]   = useState(false)
  const [draft,  setDraft]  = useState('')
  const [saving, setSaving] = useState(false)
  const [error,  setError]  = useState('')

  const handleOpen = () => {
    setDraft(JSON.stringify(content, null, 2))
    setError('')
    setOpen(true)
  }

  const handleSave = async () => {
    try {
      setSaving(true)
      setError('')
      const parsed = JSON.parse(draft)
      await onSave(parsed)
      setOpen(false)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'JSON 파싱 오류')
    } finally {
      setSaving(false)
    }
  }

  const handleClose = () => {
    if (saving) return
    setOpen(false)
    setError('')
  }

  return (
    <>
      {/* Edit 버튼 */}
      <button
        onClick={handleOpen}
        className="shrink-0 font-mono text-[10px] tracking-[0.15em] text-black
                   border border-black px-3 py-1.5
                   hover:bg-black hover:text-white
                   transition-colors"
      >
        [ EDIT ]
      </button>

      {/* 편집 오버레이 */}
      {open && (
        <div className="fixed inset-0 z-50 flex" role="dialog" aria-modal="true">
          {/* 딤 배경 */}
          <div
            className="flex-1 bg-black/30 backdrop-blur-sm cursor-pointer"
            onClick={handleClose}
          />

          {/* ── 편집 패널 ── */}
          <aside className="w-[520px] max-w-full bg-white border-l border-black
                            flex flex-col font-mono overflow-hidden">

            {/* 패널 헤더 */}
            <div className="flex items-center justify-between px-5 py-3
                            border-b border-[#E8E8E8] bg-[#F8F8F8] shrink-0">
              <div>
                <span className="section-label">EDIT MODE / ADMIN</span>
                <p className="text-black text-xs mt-0.5 tracking-tight">
                  {stepKey.toUpperCase()} — Content Editor
                </p>
              </div>
              <button onClick={handleClose}
                      className="font-mono text-[10px] tracking-[0.15em] text-[#AAAAAA]
                                 hover:text-black transition-colors">
                [ × CLOSE ]
              </button>
            </div>

            {/* 안내 */}
            <div className="px-5 py-3 border-b border-[#E8E8E8] bg-[#FAFAFA] shrink-0">
              <p className="font-mono text-[10px] text-[#AAAAAA] leading-relaxed tracking-[0.1em]">
                ⚠ JSON 형식으로 수정하세요. 저장 시 Firestore에 즉시 반영됩니다.
              </p>
            </div>

            {/* JSON 에디터 */}
            <div className="flex-1 overflow-auto p-5">
              <div className="flex items-center justify-between mb-2">
                <span className="section-label">JSON CONTENT</span>
                <button onClick={() => setDraft(JSON.stringify(content, null, 2))}
                        className="font-mono text-[10px] tracking-[0.1em] text-[#AAAAAA]
                                   hover:text-black transition-colors">
                  RESET
                </button>
              </div>
              <textarea
                value={draft}
                onChange={e => { setDraft(e.target.value); setError('') }}
                className="admin-editor"
                style={{ minHeight: '420px' }}
                spellCheck={false}
                autoCorrect="off"
                autoCapitalize="off"
              />
              {error && (
                <p className="text-red-500 text-xs mt-2">✗ {error}</p>
              )}
            </div>

            {/* 푸터 */}
            <div className="px-5 py-3 border-t border-[#E8E8E8] bg-[#F8F8F8]
                            flex items-center justify-between shrink-0">
              <p className={`font-mono text-[10px] tracking-[0.15em] transition-colors ${
                saving ? 'text-black animate-pulse' : 'text-[#AAAAAA]'
              }`}>
                {saving ? 'SAVING TO FIRESTORE...' : 'READY'}
              </p>
              <div className="flex gap-2">
                <button onClick={handleClose} disabled={saving}
                        className="font-mono text-[10px] tracking-[0.15em] text-[#AAAAAA]
                                   border border-[#E8E8E8] px-4 py-1.5
                                   hover:border-black hover:text-black transition-colors
                                   disabled:opacity-40">
                  CANCEL
                </button>
                <button onClick={handleSave} disabled={saving}
                        className="font-mono text-[10px] tracking-[0.15em] text-white
                                   bg-black px-5 py-1.5 hover:bg-[#333]
                                   transition-colors disabled:opacity-40">
                  {saving ? 'SAVING...' : 'SAVE →'}
                </button>
              </div>
            </div>
          </aside>
        </div>
      )}
    </>
  )
}

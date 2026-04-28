import Link from 'next/link'

type Tab = 'studio' | 'archief' | 'lab'

const TABS: {
  id: Tab
  label: string
  href: string
  num: string
  color: string
}[] = [
  { id: 'studio',  label: 'Studio',  href: '/studio', num: '01', color: 'var(--accent-pink)' },
  { id: 'archief', label: 'Archief', href: '/',      num: '02', color: 'var(--accent-cyan)' },
  { id: 'lab',     label: 'Lab',     href: '/lab',   num: '03', color: 'var(--accent-yellow)' },
]

export default function FolderNav({ active }: { active: Tab }) {
  // 카탈로그 ID — 페이지별 (도서관 분류 번호 메타포)
  const catalogId = {
    studio:  'SY · 01 — Studio Cabinet',
    archief: 'SY · 02 — Project Archief',
    lab:     'SY · 03 — Lab Drawer',
  }[active]

  return (
    <nav className="border-b border-[var(--border)] relative">
      {/* 카탈로그 ID 미니 바 (상단) */}
      <div className="border-b border-dashed border-[var(--border)]
                      bg-[var(--bg-surface)]/40">
        <div className="container-wide py-1.5 flex items-center gap-3
                        text-[var(--text-label)] font-mono text-[9px]
                        tracking-[0.18em] uppercase">
          <span className="inline-block w-1.5 h-1.5 rounded-full
                           bg-[var(--accent-red)] opacity-80" />
          <span>Cabinet</span>
          <span className="opacity-40">/</span>
          <span>{catalogId}</span>
          <span className="opacity-40 ml-auto hidden sm:inline">
            손승연 · UI/UX · 2024—2026
          </span>
        </div>
      </div>

      <div className="container-wide pt-5 flex items-end">
        <div className="flex items-end gap-1">
          {TABS.map(tab => (
            <Link
              key={tab.id}
              href={tab.href}
              className={`folder-tab ${tab.id === active ? 'active' : ''}`}
              style={{ ['--tab-color' as string]: tab.color }}
            >
              <span className="tab-num">{tab.num}</span>
              <span>{tab.label}</span>
              {tab.id === active && (
                <span className="inline-block w-1 h-1 rounded-full"
                      style={{ background: tab.color }} />
              )}
            </Link>
          ))}
        </div>

        <div className="ml-auto mb-2 hidden md:flex items-center gap-3 pb-1">
          <span className="catalog-id" aria-label="card catalog id">
            CARD No. SY—{new Date().getFullYear().toString().slice(2)}
          </span>
        </div>
      </div>
    </nav>
  )
}

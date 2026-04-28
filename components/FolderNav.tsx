import Link from 'next/link'

type Tab = 'studio' | 'archief' | 'lab'

const TABS: { id: Tab; label: string; href: string }[] = [
  { id: 'studio',  label: 'Studio',  href: '/studio' },
  { id: 'archief', label: 'Archief', href: '/' },
  { id: 'lab',     label: 'Lab',     href: '/lab' },
]

export default function FolderNav({ active }: { active: Tab }) {
  return (
    <nav className="px-6 sm:px-10 pt-5 flex items-end border-b border-[#C8C5BC]">
      <div className="flex items-end gap-1">
        {TABS.map(tab => (
          <Link
            key={tab.id}
            href={tab.href}
            className={`folder-tab ${tab.id === active ? 'active' : ''}`}
          >
            {tab.label}
            {tab.id === active && (
              <span className="inline-block w-1 h-1 rounded-full bg-current opacity-60" />
            )}
          </Link>
        ))}
      </div>
      <div className="ml-auto mb-2 flex items-center gap-5 pb-1">
        <span className="section-label">SY ·</span>
        <span className="font-mono text-[10px] text-[#9A9690]">✦</span>
        <span className="font-mono text-[10px] text-[#9A9690]">↗</span>
      </div>
    </nav>
  )
}

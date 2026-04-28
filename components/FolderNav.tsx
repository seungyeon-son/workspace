import Link from 'next/link'

type Tab = 'studio' | 'archief' | 'lab'

const TABS: { id: Tab; label: string; href: string }[] = [
  { id: 'studio',  label: 'Studio',  href: '/studio' },
  { id: 'archief', label: 'Archief', href: '/' },
  { id: 'lab',     label: 'Lab',     href: '/lab' },
]

export default function FolderNav({ active }: { active: Tab }) {
  return (
    <nav className="border-b border-[#C8C4BB]">
      <div className="container-wide pt-5 flex items-end">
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
        <div className="ml-auto mb-2 flex items-center gap-4 pb-1">
          <span className="section-label">손승연</span>
          <span className="section-label opacity-40">·</span>
          <span className="section-label">2024—2026</span>
        </div>
      </div>
    </nav>
  )
}

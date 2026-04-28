import type { Metadata } from 'next'
import './globals.css'
import { AuthProvider } from '@/lib/auth'

export const metadata: Metadata = {
  title: '손승연 — Design Process Portfolio',
  description: '리서치부터 구현까지, 5개 프로젝트 × 6단계 프로세스 포트폴리오.',
  openGraph: {
    title: '손승연 — Design Process Portfolio',
    description: 'UI/UX Design · Frontend Development · Process-driven',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className="min-h-screen" style={{ background: 'var(--bg-paper)' }}>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  )
}

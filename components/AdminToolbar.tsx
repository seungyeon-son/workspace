'use client'

import { useAuth } from '@/lib/auth'
import { isFirebaseConfigured } from '@/lib/firebase'

export default function AdminToolbar() {
  const { user, isAdminMode, loading, login, logout } = useAuth()

  if (loading) return null

  return (
    <div className="fixed bottom-6 right-6 z-40 font-mono flex items-center gap-2">

      {!isFirebaseConfigured && (
        <div className="border border-[#E8E8E8] text-[9px] tracking-[0.15em] px-3 py-2
                        text-[#AAAAAA] bg-white/95 backdrop-blur-sm">
          FIREBASE NOT CONFIGURED
        </div>
      )}

      {user ? (
        <>
          {isAdminMode && (
            <div className="bg-black text-white text-[9px] tracking-[0.15em] px-3 py-2 font-bold">
              ■ ADMIN MODE
            </div>
          )}

          <div className="border border-[#E8E8E8] text-[9px] px-3 py-2
                          bg-white/95 backdrop-blur-sm">
            <p className="text-[#AAAAAA] truncate max-w-[200px] tracking-[0.1em]">{user.email}</p>
            {!isAdminMode && (
              <p className="text-red-500 text-[9px] mt-0.5 tracking-[0.1em]">NO ADMIN PERMISSION</p>
            )}
          </div>

          <button
            onClick={logout}
            className="border border-[#E8E8E8] text-[#AAAAAA] text-[9px] tracking-[0.15em]
                       px-3 py-2 hover:border-black hover:text-black
                       transition-colors bg-white/95 backdrop-blur-sm"
          >
            LOGOUT
          </button>
        </>
      ) : (
        isFirebaseConfigured && (
          <button
            onClick={login}
            className="border border-[#E8E8E8] text-[#AAAAAA] text-[9px] tracking-[0.15em]
                       px-4 py-2 hover:border-black hover:text-black
                       transition-colors bg-white/95 backdrop-blur-sm"
          >
            [ ADMIN LOGIN ]
          </button>
        )
      )}
    </div>
  )
}

'use client'

import {
  createContext, useContext, useEffect, useState, ReactNode,
} from 'react'
import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth'
import { auth, googleProvider, isAdmin, isFirebaseConfigured } from './firebase'

interface AuthContextType {
  user:        User | null
  isAdminMode: boolean
  loading:     boolean
  login:       () => Promise<void>
  logout:      () => Promise<void>
}

const AuthContext = createContext<AuthContextType>({
  user: null, isAdminMode: false, loading: false,
  login: async () => {}, logout: async () => {},
})

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser]       = useState<User | null>(null)
  const [loading, setLoading] = useState(isFirebaseConfigured)

  useEffect(() => {
    if (!auth) { setLoading(false); return }
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u)
      setLoading(false)
    })
    return unsub
  }, [])

  const login = async () => {
    if (!auth) return alert('Firebase가 설정되지 않았습니다.')
    await signInWithPopup(auth, googleProvider)
  }

  const logout = async () => {
    if (!auth) return
    await signOut(auth)
  }

  return (
    <AuthContext.Provider value={{
      user,
      isAdminMode: true, // TODO: 테스트용 — 확인 후 isAdmin(user?.email) 로 되돌릴 것
      loading,
      login,
      logout,
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)

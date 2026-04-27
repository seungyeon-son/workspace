import {
  doc, getDoc, setDoc, updateDoc,
  collection, getDocs, orderBy, query,
  serverTimestamp,
} from 'firebase/firestore'
import { db, isFirebaseConfigured } from './firebase'
import { initialProjects } from '@/data/projects'
import type { Project } from '@/data/projects'

// ── 프로젝트 전체 목록 ─────────────────────────────────────────────────────
export async function getAllProjects(): Promise<Project[]> {
  if (!isFirebaseConfigured || !db) {
    return [...initialProjects].sort((a, b) => a.order - b.order)
  }
  try {
    const q    = query(collection(db, 'projects'), orderBy('order'))
    const snap = await getDocs(q)
    if (snap.empty) return [...initialProjects].sort((a, b) => a.order - b.order)
    return snap.docs.map(d => ({ id: d.id, ...d.data() } as Project))
  } catch {
    return [...initialProjects].sort((a, b) => a.order - b.order)
  }
}

// ── 단일 프로젝트 ──────────────────────────────────────────────────────────
export async function getProject(slug: string): Promise<Project | null> {
  if (!isFirebaseConfigured || !db) {
    return initialProjects.find(p => p.slug === slug) ?? null
  }
  try {
    const snap = await getDoc(doc(db, 'projects', slug))
    if (!snap.exists()) {
      return initialProjects.find(p => p.slug === slug) ?? null
    }
    return { id: snap.id, ...snap.data() } as Project
  } catch {
    return initialProjects.find(p => p.slug === slug) ?? null
  }
}

// ── 스텝 컨텐츠 업데이트 (관리자용) ──────────────────────────────────────
export async function updateStepContent(
  slug: string,
  step: string,
  content: Record<string, unknown>,
): Promise<void> {
  if (!db) throw new Error('Firebase가 설정되지 않았습니다.')
  await updateDoc(doc(db, 'projects', slug), {
    [`steps.${step}.content`]: content,
    updatedAt: serverTimestamp(),
  })
}

// ── 초기 데이터 Firestore 시딩 ────────────────────────────────────────────
export async function seedAllProjects(): Promise<void> {
  if (!db) throw new Error('Firebase가 설정되지 않았습니다.')
  for (const project of initialProjects) {
    await setDoc(doc(db, 'projects', project.slug), {
      ...project,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    })
  }
}

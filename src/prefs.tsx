import { createContext, useContext, useEffect, useMemo, useState } from 'react'

export type Theme = 'light' | 'dark'
export type Viewport = 'desktop' | 'mobile'
export type Mode = 'scenarios' | 'docs'

type Prefs = {
  theme: Theme
  setTheme: (t: Theme) => void
  viewport: Viewport
  setViewport: (v: Viewport) => void
  showNotes: boolean
  setShowNotes: (v: boolean) => void
  mode: Mode
  flowId: string
  docId: string
  docHash: string
  openFlow: (id: string) => void
  openDoc: (id: string, hash?: string) => void
  navOpen: boolean
  setNavOpen: (v: boolean) => void
}

const Ctx = createContext<Prefs | null>(null)

function read<T extends string>(key: string, fallback: T): T {
  try {
    const v = localStorage.getItem(key)
    return (v as T) || fallback
  } catch {
    return fallback
  }
}

export function PrefsProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(() => read('aam-theme', 'light'))
  const [viewport, setViewportState] = useState<Viewport>(() => read('aam-viewport', 'desktop'))
  const [showNotes, setShowNotesState] = useState(() => {
    try { return localStorage.getItem('aam-notes') !== 'off' } catch { return true }
  })
  const [mode, setMode] = useState<Mode>('scenarios')
  const [flowId, setFlowId] = useState('1')
  const [docId, setDocId] = useState('kb-01')
  const [docHash, setDocHash] = useState('')
  const [navOpen, setNavOpen] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    localStorage.setItem('aam-theme', theme)
  }, [theme])

  useEffect(() => {
    localStorage.setItem('aam-viewport', viewport)
  }, [viewport])

  useEffect(() => {
    localStorage.setItem('aam-notes', showNotes ? 'on' : 'off')
  }, [showNotes])

  useEffect(() => {
    const apply = () => {
      const hash = window.location.hash.replace(/^#\/?/, '')
      const [area, a, b] = hash.split('/')
      if (area === 'docs' && a) {
        setMode('docs')
        setDocId(a)
        setDocHash(b ? decodeURIComponent(b) : '')
      } else if (area === 'flow' && a) {
        setMode('scenarios')
        setFlowId(a)
      }
    }
    apply()
    window.addEventListener('hashchange', apply)
    return () => window.removeEventListener('hashchange', apply)
  }, [])

  const api = useMemo<Prefs>(() => ({
    theme,
    setTheme: setThemeState,
    viewport,
    setViewport: setViewportState,
    showNotes,
    setShowNotes: setShowNotesState,
    mode,
    flowId,
    docId,
    docHash,
    navOpen,
    setNavOpen,
    openFlow: (id: string) => {
      setMode('scenarios')
      setFlowId(id)
      setNavOpen(false)
      if (window.location.hash !== `#/flow/${id}`) window.location.hash = `#/flow/${id}`
    },
    openDoc: (id: string, hash?: string) => {
      setMode('docs')
      setDocId(id)
      setDocHash(hash ?? '')
      setNavOpen(false)
      const next = hash ? `#/docs/${id}/${encodeURIComponent(hash)}` : `#/docs/${id}`
      if (window.location.hash !== next) window.location.hash = next
    },
  }), [theme, viewport, showNotes, mode, flowId, docId, docHash, navOpen])

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>
}

export function usePrefs() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('usePrefs')
  return ctx
}

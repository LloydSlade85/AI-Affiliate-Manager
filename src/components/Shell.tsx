import { useEffect, useRef } from 'react'
import { BookOpen, Menu, Monitor, Moon, Smartphone, Sun, X } from 'lucide-react'
import { DocsView } from './DocsView'
import { FLOWS, GROUPS } from '../flows/meta'
import { usePrefs } from '../prefs'
import { cx } from './ui'
import { Flow1 } from '../flows/Flow1'
import { Flow2 } from '../flows/Flow2'
import { Flow3 } from '../flows/Flow3'
import { Flow4 } from '../flows/Flow4'
import { Flow5 } from '../flows/Flow5'
import { Flow6 } from '../flows/Flow6'
import { Flow7 } from '../flows/Flow7'
import { Flow8 } from '../flows/Flow8'
import { Flow9 } from '../flows/Flow9'
import { Flow10 } from '../flows/Flow10'
import { Flow11 } from '../flows/Flow11'
import { Flow12 } from '../flows/Flow12'
import { Flow13 } from '../flows/Flow13'
import { Flow14 } from '../flows/Flow14'
import { Flow15 } from '../flows/Flow15'
import { Standalone } from '../flows/Standalone'
import { Acceptance } from '../flows/Acceptance'

const FLOW_VIEW: Record<string, () => JSX.Element> = {
  S: Standalone,
  T: Acceptance,
  '1': Flow1,
  '2': Flow2,
  '3': Flow3,
  '4': Flow4,
  '5': Flow5,
  '6': Flow6,
  '7': Flow7,
  '8': Flow8,
  '9': Flow9,
  '10': Flow10,
  '11': Flow11,
  '12': Flow12,
  '13': Flow13,
  '14': Flow14,
  '15': Flow15,
}

export function Shell() {
  const p = usePrefs()
  const View = FLOW_VIEW[p.flowId] ?? Flow1
  const mainRef = useRef<HTMLElement>(null)
  useEffect(() => {
    mainRef.current?.scrollTo({ top: 0 })
  }, [p.flowId, p.mode])
  return (
    <div className="flex h-full min-h-screen flex-col">
      <header className="sticky top-0 z-30 border-b border-[#2b4456] bg-[#13293a] text-white">
        <div className="flex flex-wrap items-center gap-2 px-3 py-2 sm:px-4">
          <button className="rounded-lg p-2 text-white lg:hidden" onClick={() => p.setNavOpen(!p.navOpen)} aria-label="Open navigation">
            {p.navOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
          <div className="mr-2 flex min-w-0 items-center gap-2">
            <img src={`${import.meta.env.BASE_URL}aff-starter-logo-white.png`} alt="Aff-Starter" className="h-9 w-auto" />
            <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#78d2d5]">AI Affiliate Manager</div>
          </div>
          <div className="flex rounded-full border border-[var(--line)] p-0.5">
            <TopBtn on={p.mode === 'scenarios'} onClick={() => p.openFlow(p.flowId)}>Scenarios</TopBtn>
            <TopBtn on={p.mode === 'docs'} onClick={() => p.openDoc(p.docId, p.docHash || undefined)}><BookOpen size={14} /> Docs & Brain</TopBtn>
          </div>
          <div className="ml-auto flex flex-wrap items-center gap-2">
            <div className="flex rounded-full border border-[var(--line)] p-0.5">
              <TopBtn on={p.viewport === 'desktop'} onClick={() => p.setViewport('desktop')}><Monitor size={14} /> Desktop</TopBtn>
              <TopBtn on={p.viewport === 'mobile'} onClick={() => p.setViewport('mobile')}><Smartphone size={14} /> Mobile</TopBtn>
            </div>
            <button
              className={cx('rounded-full border px-3 py-1.5 text-xs', p.showNotes ? 'border-[#18aeae] bg-[#18aeae]/20 text-white' : 'border-[#2b4456] text-[#cdd8df]')}
              onClick={() => p.setShowNotes(!p.showNotes)}
            >
              {p.showNotes ? 'Explanations on' : 'Explanations off'}
            </button>
            <button className="rounded-full border border-[#2b4456] p-2 text-white" onClick={() => p.setTheme(p.theme === 'dark' ? 'light' : 'dark')} aria-label="Toggle colour mode">
              {p.theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          </div>
        </div>
      </header>
      <div className="flex min-h-0 flex-1">
        {p.mode === 'scenarios' && (
          <nav className={cx(
            'app-scroll z-20 w-72 shrink-0 overflow-y-auto border-[var(--line)] bg-[var(--bg-elev)] p-3 lg:static lg:block lg:border-r',
            p.navOpen ? 'absolute inset-x-0 top-14 block max-h-[70vh] border-b shadow-xl' : 'hidden lg:block',
          )}>
            {GROUPS.map((group) => (
              <div key={group} className="mb-4">
                <div className="mb-1 px-2 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">{group}</div>
                {FLOWS.filter((f) => f.group === group).map((f) => (
                  <button
                    key={f.id}
                    onClick={() => p.openFlow(f.id)}
                    className={cx('mb-1 w-full rounded-xl px-2 py-2 text-left', p.flowId === f.id ? 'bg-[var(--accent)]/12' : 'hover:bg-black/5 dark:hover:bg-white/5')}
                  >
                    <div className="text-sm font-semibold">Flow {f.id} · {f.code}</div>
                    <div className="text-xs text-[var(--muted)]">{f.title}</div>
                  </button>
                ))}
              </div>
            ))}
          </nav>
        )}
        <main ref={mainRef} className="app-scroll min-w-0 flex-1 overflow-y-auto p-3 sm:p-6">
          {p.mode === 'docs' ? <DocsView /> : <View />}
        </main>
      </div>
    </div>
  )
}

function TopBtn({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button onClick={onClick} className={cx('inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs', on ? 'bg-[#18aeae] font-semibold text-[#13293a]' : 'text-[#cdd8df]')}>
      {children}
    </button>
  )
}

import { useState } from 'react'
import { usePrefs } from '../prefs'
import { cx } from './ui'

export function ViewportFrame({ children }: { children: React.ReactNode }) {
  const { viewport } = usePrefs()
  if (viewport === 'desktop') {
    return <div className="mock-surface rounded-3xl border border-[var(--line)] shadow-[var(--shadow)]">{children}</div>
  }
  return (
    <div className="mx-auto w-full max-w-[390px]">
      <div className="rounded-[2rem] border border-zinc-800 bg-zinc-950 p-2 shadow-[var(--shadow)]">
        <div className="mb-2 flex items-center justify-between px-3 pt-1 text-[10px] text-zinc-400">
          <span>09:41</span>
          <span className="rounded-full bg-black px-6 py-1"> </span>
          <span>5G</span>
        </div>
        <div className="mock-surface h-[740px] overflow-y-auto rounded-[1.4rem] app-scroll">{children}</div>
      </div>
      <p className="mt-2 text-center text-[11px] text-[var(--muted)]">Mobile preview · 390px</p>
    </div>
  )
}

export function MiniApp({
  title,
  subtitle,
  children,
}: {
  title: string
  subtitle?: string
  children: React.ReactNode
}) {
  return (
    <div className="p-3 sm:p-5">
      <div className="mb-4 flex items-start justify-between gap-3 border-b border-[var(--line)] pb-3">
        <div>
          <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">Telegram Mini App · web form</div>
          <h2 className="font-serif text-2xl leading-tight">{title}</h2>
          {subtitle && <p className="mt-1 text-sm text-[var(--muted)]">{subtitle}</p>}
        </div>
      </div>
      <div className="space-y-4">{children}</div>
    </div>
  )
}

export function TgShell({
  name,
  kind,
  children,
}: {
  name: string
  kind: string
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-[280px] flex-col">
      <div className="flex items-center gap-3 border-b border-black/10 bg-[#19384c] px-3 py-3 text-white">
        <div className="grid h-9 w-9 place-items-center rounded-full bg-white/15 text-sm font-semibold">{name.slice(0, 1)}</div>
        <div className="min-w-0">
          <div className="truncate text-sm font-semibold">{name}</div>
          <div className="truncate text-[11px] text-white/80">{kind}</div>
        </div>
      </div>
      <div className="flex-1 space-y-3 bg-[#e8eef2] p-3 text-[#19384c] dark:bg-[#0f2230] dark:text-[#fbfbfa]">{children}</div>
    </div>
  )
}

export function TeamsShell({
  name,
  kind,
  children,
}: {
  name: string
  kind: string
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-[280px] flex-col">
      <div className="flex items-center gap-3 border-b border-black/10 bg-[#13293a] px-3 py-3 text-white">
        <div className="grid h-9 w-9 place-items-center rounded-md bg-[#18aeae] text-sm font-semibold text-[#13293a]">{name.slice(0, 1)}</div>
        <div className="min-w-0">
          <div className="truncate text-sm font-semibold">{name}</div>
          <div className="truncate text-[11px] text-[#78d2d5]">Microsoft Teams · {kind}</div>
        </div>
      </div>
      <div className="flex-1 space-y-3 bg-[#f4f7f8] p-3 text-[#19384c] dark:bg-[#0f2230] dark:text-[#fbfbfa]">{children}</div>
    </div>
  )
}

export function TalkChannel({ name, kind, children }: { name: string; kind: string; children: React.ReactNode }) {
  const [channel, setChannel] = useState<'Telegram' | 'Teams'>('Telegram')
  const Shell = channel === 'Teams' ? TeamsShell : TgShell
  return (
    <div className="space-y-2">
      <div className="flex gap-2 px-3 pt-3">
        <button type="button" className={`rounded-full border px-3 py-1 text-xs ${channel === 'Telegram' ? 'border-[#18aeae] bg-[#18aeae]/15' : 'border-[var(--line)]'}`} onClick={() => setChannel('Telegram')}>Telegram</button>
        <button type="button" className={`rounded-full border px-3 py-1 text-xs ${channel === 'Teams' ? 'border-[#18aeae] bg-[#18aeae]/15' : 'border-[var(--line)]'}`} onClick={() => setChannel('Teams')}>Teams</button>
      </div>
      <Shell name={name} kind={kind}>{children}</Shell>
    </div>
  )
}

export function StaffChannel({ children }: { children: React.ReactNode }) {
  const [channel, setChannel] = useState<'Teams' | 'Telegram'>('Teams')
  const Shell = channel === 'Teams' ? TeamsShell : TgShell
  return (
    <div className="space-y-2">
      <div className="flex gap-2">
        <button type="button" className={`rounded-full border px-3 py-1 text-xs ${channel === 'Teams' ? 'border-[#18aeae] bg-[#18aeae]/15' : 'border-[var(--line)]'}`} onClick={() => setChannel('Teams')}>Teams</button>
        <button type="button" className={`rounded-full border px-3 py-1 text-xs ${channel === 'Telegram' ? 'border-[#18aeae] bg-[#18aeae]/15' : 'border-[var(--line)]'}`} onClick={() => setChannel('Telegram')}>Telegram</button>
      </div>
      <Shell name="Aff-Starter internal" kind="Internal team">{children}</Shell>
    </div>
  )
}

export function Bubble({
  side,
  who,
  children,
}: {
  side: 'in' | 'out'
  who?: string
  children: React.ReactNode
}) {
  return (
    <div className={cx('flex', side === 'out' ? 'justify-end' : 'justify-start')}>
      <div className={cx(
        'max-w-[95%] rounded-2xl px-3 py-2 text-sm shadow-sm',
        side === 'out' ? 'rounded-br-md bg-[#e5f7f7] text-[#13293a] dark:bg-[#1a4a4a] dark:text-[#fbfbfa]' : 'rounded-bl-md bg-white text-[#19384c] dark:bg-[#163246] dark:text-[#fbfbfa]',
      )}>
        {who && <div className="mb-1 text-[11px] font-semibold text-[#3d7ea6]">{who}</div>}
        <div className="space-y-2 whitespace-pre-wrap">{children}</div>
      </div>
    </div>
  )
}

export function CardFace({
  eyebrow,
  title,
  children,
  actions,
}: {
  eyebrow: string
  title: string
  children: React.ReactNode
  actions?: React.ReactNode
}) {
  return (
    <div className="rounded-2xl border border-black/10 bg-white p-3 text-sm text-[#1d2a32] shadow-sm dark:border-white/10 dark:bg-[#172026] dark:text-[#e7eef2]">
      <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#3d7ea6]">{eyebrow}</div>
      <div className="mt-1 font-semibold">{title}</div>
      <div className="mt-2 space-y-2">{children}</div>
      {actions && <div className="mt-3 flex flex-wrap gap-2">{actions}</div>}
    </div>
  )
}

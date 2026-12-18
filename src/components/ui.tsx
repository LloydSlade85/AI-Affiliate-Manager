import { useState } from 'react'
import { usePrefs } from '../prefs'

export function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(' ')
}

export function SampleChip({ children = 'Sample' }: { children?: string }) {
  return (
    <span className="inline-flex items-center rounded-full border border-[var(--brass)]/40 bg-[var(--brass)]/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--brass)]">
      {children}
    </span>
  )
}

export function Pill({ children, tone = 'neutral' }: { children: React.ReactNode; tone?: 'neutral' | 'good' | 'warn' | 'bad' | 'info' }) {
  const tones = {
    neutral: 'border-[var(--line)] text-[var(--muted)]',
    good: 'border-[var(--good)]/40 text-[var(--good)] bg-[var(--good)]/10',
    warn: 'border-[var(--warn)]/40 text-[var(--warn)] bg-[var(--warn)]/10',
    bad: 'border-[var(--bad)]/40 text-[var(--bad)] bg-[var(--bad)]/10',
    info: 'border-[var(--accent)]/40 text-[var(--accent)] bg-[var(--accent)]/10',
  }
  return <span className={cx('inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-medium', tones[tone])}>{children}</span>
}

type BtnProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  tone?: 'primary' | 'ghost' | 'choice' | 'danger'
  selected?: boolean
  small?: boolean
}

export function Btn({ tone = 'ghost', selected, small, className, children, ...props }: BtnProps) {
  return (
    <button
      className={cx(
        'rounded-xl border text-left transition disabled:cursor-not-allowed disabled:opacity-40',
        small ? 'px-2.5 py-1.5 text-xs' : 'px-3 py-2 text-sm',
        tone === 'primary' && 'border-transparent bg-[var(--accent)] text-[var(--accent-ink)] font-semibold',
        tone === 'ghost' && 'border-[var(--line)] bg-[var(--bg-elev)] hover:border-[var(--accent)]',
        tone === 'danger' && 'border-[var(--bad)]/40 bg-[var(--bad)]/10 text-[var(--bad)]',
        tone === 'choice' && (selected
          ? 'border-[var(--accent)] bg-[var(--accent)]/12 font-semibold'
          : 'border-[var(--line)] bg-[var(--bg-elev)] hover:border-[var(--accent)]/60'),
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}

export function ChoiceGrid({
  options,
  value,
  onChange,
  columns,
}: {
  options: { id: string; label: string }[]
  value?: string
  onChange: (id: string) => void
  columns?: 1 | 2 | 3
}) {
  const { viewport } = usePrefs()
  const cols = columns ?? (viewport === 'mobile' ? 1 : 2)
  return (
    <div className={cx('grid gap-2', cols === 3 ? 'grid-cols-3' : cols === 2 ? 'grid-cols-2' : 'grid-cols-1')}>
      {options.map((o) => (
        <Btn key={o.id} tone="choice" selected={value === o.id} onClick={() => onChange(o.id)}>
          {o.label}
        </Btn>
      ))}
    </div>
  )
}

export function MultiGrid({
  options,
  value,
  onToggle,
}: {
  options: { id: string; label: string }[]
  value: string[]
  onToggle: (id: string) => void
}) {
  const { viewport } = usePrefs()
  return (
    <div className={cx('grid gap-2', viewport === 'mobile' ? 'grid-cols-1' : 'grid-cols-2')}>
      {options.map((o) => (
        <Btn key={o.id} tone="choice" selected={value.includes(o.id)} onClick={() => onToggle(o.id)}>
          {o.label}
        </Btn>
      ))}
    </div>
  )
}

export function TextInput(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={cx(
        'w-full rounded-xl border border-[var(--line)] bg-[var(--bg-elev)] px-3 py-2 text-sm outline-none focus:border-[var(--accent)]',
        props.className,
      )}
    />
  )
}

export function TextArea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      {...props}
      className={cx(
        'min-h-24 w-full rounded-xl border border-[var(--line)] bg-[var(--bg-elev)] px-3 py-2 text-sm outline-none focus:border-[var(--accent)]',
        props.className,
      )}
    />
  )
}

export function CustomAmount({
  currency,
  onSubmit,
  placeholder = 'Exact value',
}: {
  currency: string
  onSubmit: (n: number) => void
  placeholder?: string
}) {
  const [raw, setRaw] = useState('')
  return (
    <form
      className="flex gap-2"
      onSubmit={(e) => {
        e.preventDefault()
        const n = Number(raw.replace(/,/g, ''))
        if (!Number.isFinite(n) || n < 0) return
        onSubmit(n)
      }}
    >
      <TextInput value={raw} placeholder={`${placeholder} (${currency})`} onChange={(e) => setRaw(e.target.value)} inputMode="decimal" />
      <Btn type="submit" tone="primary">Use</Btn>
    </form>
  )
}

export function DraftBar({
  hasNumber,
  state,
  onChange,
}: {
  hasNumber?: boolean
  state: 'draft' | 'approved' | 'edited' | 'skipped'
  onChange: (s: 'draft' | 'approved' | 'edited' | 'skipped', text?: string) => void
}) {
  const [editing, setEditing] = useState(false)
  const [text, setText] = useState('')
  return (
    <div className="mt-2 rounded-xl border border-dashed border-[var(--brass)]/50 bg-[var(--brass)]/8 px-3 py-2">
      <div className="flex flex-wrap items-center gap-2 text-[11px]">
        <Pill tone="warn">{state === 'draft' ? 'Draft — a person approves before this is sent' : state === 'approved' ? 'Approved by Senior AM (sample)' : state === 'edited' ? 'Edited, then approved (sample)' : 'Skipped — not sent'}</Pill>
        {hasNumber && <span className="text-[var(--muted)]">Contains a number, so it stays a draft.</span>}
      </div>
      {state === 'draft' && (
        <div className="mt-2 flex flex-wrap gap-2">
          <Btn small tone="primary" onClick={() => onChange('approved')}>Approve</Btn>
          <Btn small onClick={() => setEditing((v) => !v)}>Edit</Btn>
          <Btn small onClick={() => onChange('skipped')}>Skip</Btn>
        </div>
      )}
      {editing && (
        <form
          className="mt-2 space-y-2"
          onSubmit={(e) => {
            e.preventDefault()
            onChange('edited', text)
            setEditing(false)
          }}
        >
          <TextArea value={text} onChange={(e) => setText(e.target.value)} placeholder="Replacement text" />
          <Btn type="submit" small tone="primary">Save edit and approve</Btn>
        </form>
      )}
    </div>
  )
}

export function WizardNav({
  step,
  total,
  label,
  onBack,
  onNext,
  nextLabel = 'Next',
  onSkip,
}: {
  step: number
  total: number
  label: string
  onBack?: () => void
  onNext?: () => void
  nextLabel?: string
  onSkip?: () => void
}) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-3 text-xs text-[var(--muted)]">
        <span>Step {step} of {total}: {label}</span>
        <span>{Math.round((step / total) * 100)}%</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-[var(--line)]">
        <div className="h-full bg-[var(--accent)]" style={{ width: `${(step / total) * 100}%` }} />
      </div>
      <div className="flex flex-wrap gap-2">
        {onBack && <Btn onClick={onBack}>Back</Btn>}
        {onSkip && <Btn onClick={onSkip}>Skip for now</Btn>}
        {onNext && <Btn tone="primary" onClick={onNext}>{nextLabel}</Btn>}
      </div>
    </div>
  )
}

export function KeyVal({ rows }: { rows: { k: string; v: React.ReactNode }[] }) {
  return (
    <dl className="space-y-1 text-sm">
      {rows.map((r) => (
        <div key={r.k} className="grid grid-cols-[9.5rem_minmax(0,1fr)] gap-2">
          <dt className="text-[var(--muted)]">{r.k}</dt>
          <dd className="min-w-0">{r.v}</dd>
        </div>
      ))}
    </dl>
  )
}

export function PendingBlock({ items }: { items: string[] }) {
  if (!items.length) return <p className="text-sm text-[var(--muted)]">Pending: none</p>
  return (
    <div className="rounded-xl border border-[var(--warn)]/40 bg-[var(--warn)]/10 p-3 text-sm">
      <div className="mb-1 text-xs font-semibold uppercase tracking-wider text-[var(--warn)]">Pending</div>
      <ul className="list-disc space-y-1 pl-4">
        {items.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </div>
  )
}

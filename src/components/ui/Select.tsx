import { AnimatePresence, motion } from 'framer-motion'
import { Check, ChevronDown } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
export interface Opt { value: string; label: string }
export interface Group { label?: string; options: Opt[] }
interface Props { value: string; onChange: (v: string) => void; groups: Group[]; label: string }
// Custom dropdown that matches the app theme (the native popup can't be styled reliably).
export default function Select({ value, onChange, groups, label }: Props) {
  const [open, setOpen] = useState(false); const ref = useRef<HTMLDivElement>(null)
  const flat = groups.flatMap((g) => g.options); const cur = flat.find((o) => o.value === value)
  useEffect(() => {
    if (!open) return
    const down = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false) }
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('mousedown', down); document.addEventListener('keydown', key)
    return () => { document.removeEventListener('mousedown', down); document.removeEventListener('keydown', key) } }, [open])
  const step = (d: number) => { const i = flat.findIndex((o) => o.value === value); const n = flat[Math.min(flat.length - 1, Math.max(0, i + d))]; if (n) onChange(n.value) }
  return (<div ref={ref} className="relative">
    <button type="button" aria-haspopup="listbox" aria-expanded={open} aria-label={label} onClick={() => setOpen(!open)}
      onKeyDown={(e) => { if (e.key === 'ArrowDown') { e.preventDefault(); step(1) } if (e.key === 'ArrowUp') { e.preventDefault(); step(-1) } }}
      className="input flex items-center justify-between gap-2 !py-3 text-left"><span className="truncate">{cur?.label ?? label}</span><ChevronDown size={16} className={`muted shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} /></button>
    <AnimatePresence>{open && <motion.div role="listbox" aria-label={label} initial={{ opacity: 0, y: -6, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.15 }}
      className="absolute left-0 right-0 z-50 mt-2 max-h-64 overflow-y-auto rounded-2xl border border-brand/25 bg-white p-1.5 shadow-2xl shadow-black/40 dark:border-white/10 dark:bg-[#1A110B]">
      {groups.map((g, gi) => (<div key={gi}>{g.label && <p className="muted px-3 pb-1 pt-2 text-[11px] font-semibold uppercase tracking-wider">{g.label}</p>}
        {g.options.map((o) => <button type="button" role="option" aria-selected={o.value === value} key={o.value} onClick={() => { onChange(o.value); setOpen(false) }}
          className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm transition ${o.value === value ? 'bg-brand/15 text-brand' : 'hover:bg-black/5 dark:hover:bg-white/10'}`}>{o.label}{o.value === value && <Check size={14} />}</button>)}</div>))}</motion.div>}</AnimatePresence></div>)
}

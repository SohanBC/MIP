import { ReactNode, useState } from 'react'
import { Link } from 'react-router-dom'
import { AlertTriangle, ChevronRight, FileSearch } from 'lucide-react'
export const Skeleton = ({ n = 6 }: { n?: number }) => (
  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{Array.from({ length: n }, (_, i) => <div key={i} className="h-32 animate-pulse rounded-2xl bg-black/5 dark:bg-white/10" />)}</div>)
export const Empty = ({ text }: { text: string }) => (
  <div className="card flex flex-col items-center gap-2 py-12 text-center hover:translate-y-0"><FileSearch className="muted" /><p className="muted text-sm">{text}</p></div>)
export const Crumbs = ({ items }: { items: { label: string; to?: string }[] }) => (
  <nav className="muted mb-4 flex flex-wrap items-center gap-1 text-sm">{items.map((c, i) => (
    <span key={c.label} className="flex items-center gap-1">{i > 0 && <ChevronRight size={14} />}
      {c.to ? <Link to={c.to} className="hover:text-brand">{c.label}</Link> : <span className="font-medium text-inherit dark:text-white">{c.label}</span>}</span>))}</nav>)
export function useToast(): [ReactNode, (m: string) => void] {
  const [msg, setMsg] = useState('')
  const show = (m: string) => { setMsg(m); setTimeout(() => setMsg(''), 2500) }
  return [msg && <div role="status" className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-xl bg-[#1C130B] px-4 py-2 text-sm text-white shadow-xl">{msg}</div>, show]
}
export const ErrorState = ({ onRetry }: { onRetry: () => void }) => (
  <div className="card flex flex-col items-center gap-3 py-12 text-center hover:translate-y-0"><AlertTriangle className="text-red-500" /><p className="font-medium">Something went wrong</p>
    <p className="muted text-sm">We couldn’t load this data. Check your connection and try again.</p><button className="btn" onClick={onRetry}>Try again</button></div>)

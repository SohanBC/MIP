import { Search } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import { subjects } from '../../data/mock'
import { api } from '../../services/api'
import { Doc } from '../../types'
import { home } from '../../utils/roles'
interface Item { label: string; hint: string; run: () => void }
export default function CommandPalette() {
  const [open, setOpen] = useState(false); const [q, setQ] = useState(''); const [i, setI] = useState(0); const [docs, setDocs] = useState<Doc[]>([])
  const nav = useNavigate(); const { user, toggleTheme } = useApp()
  useEffect(() => {
    const h = (e: KeyboardEvent) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setOpen((o) => !o) } if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', h); return () => window.removeEventListener('keydown', h) }, [])
  useEffect(() => { if (open) { setQ(''); setI(0); api.getDocuments().then(setDocs) } }, [open])
  const go = (to: string) => () => nav(to)
  const all: Item[] = [
    { label: 'Dashboard', hint: 'Page', run: go(home(user!.role)) }, { label: 'Browse semesters', hint: 'Page', run: go('/semester/5') }, { label: 'Academic Details', hint: 'Page', run: go('/academic') },
    { label: 'Ask Academic AI', hint: 'Action', run: go('/subject/ai501/ai') }, { label: 'Toggle dark mode', hint: 'Action', run: toggleTheme },
    ...subjects.map((s): Item => ({ label: s.name, hint: `Subject · Sem ${s.semester}`, run: go(`/subject/${s.id}`) })),
    ...docs.map((d): Item => ({ label: d.title, hint: `${d.type} · Sem ${d.semester}`, run: go(`/document/${d.id}`) }))]
  const res = all.filter((x) => x.label.toLowerCase().includes(q.toLowerCase())).slice(0, 8)
  const pick = (x?: Item) => { if (x) { x.run(); setOpen(false) } }
  return (<>
    <button className="btn-ghost" onClick={() => setOpen(true)} aria-label="Search (Ctrl+K)"><Search size={16} /><span className="muted hidden text-xs lg:inline">Ctrl K</span></button>
    {open && <div className="fixed inset-0 z-50 grid place-items-start bg-black/50 p-4 pt-[15vh]" onClick={() => setOpen(false)}>
      <div className="card mx-auto w-full max-w-lg !p-2 hover:translate-y-0 dark:!bg-[#120C08]" onClick={(e) => e.stopPropagation()}>
        <input autoFocus className="input mb-2" placeholder="Search subjects, documents, pages, actions" value={q} onChange={(e) => { setQ(e.target.value); setI(0) }}
          onKeyDown={(e) => { if (e.key === 'ArrowDown') setI(Math.min(i + 1, res.length - 1)); if (e.key === 'ArrowUp') setI(Math.max(i - 1, 0)); if (e.key === 'Enter') pick(res[i]) }} />
        {res.length === 0 && <p className="muted p-3 text-sm">Nothing found. Try a subject name or document title.</p>}
        {res.map((x, n) => <button key={x.label + n} onMouseEnter={() => setI(n)} onClick={() => pick(x)} className={`flex w-full justify-between rounded-lg px-3 py-2 text-left text-sm ${n === i ? 'bg-brand/10' : ''}`}><span>{x.label}</span><span className="muted text-xs">{x.hint}</span></button>)}</div></div>}</>)
}

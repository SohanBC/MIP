import { Bot, ClipboardList, FileText, ScrollText } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { subjects } from '../data/mock'
import { api } from '../services/api'
import { Doc } from '../types'
const quick = [[ClipboardList, 'Syllabus and guidelines', '/subject/ai501'], [ScrollText, 'Question paper bank', '/subject/ai501'], [FileText, 'Unit notes', '/subject/ai501']] as const
export default function Faculty() {
  const { user } = useApp(); const [sem, setSem] = useState(5); const [recent, setRecent] = useState<Doc[]>([])
  useEffect(() => { api.getDocuments('ai501').then((d) => setRecent(d.slice(0, 5))) }, [])
  return (<div className="space-y-8">
    <div className="card !border-brand/30 bg-gradient-to-r from-brand/15 to-transparent !p-8 hover:translate-y-0"><h1 className="text-3xl font-bold">Welcome, {user?.name}</h1><p className="muted mt-1">Teaching resources for every semester and subject, with an AI assistant that cites the documents.</p></div>
    <div className="grid gap-4 sm:grid-cols-3">{quick.map(([I, t, to]) => <Link key={t} to={to} className="card"><I className="mb-2 text-brand" /><p className="font-semibold">{t}</p></Link>)}</div>
    <section><h2 className="mb-3 text-xl font-bold">Browse by semester</h2><div className="mb-4 flex flex-wrap gap-2">{[1, 2, 3, 4, 5, 6, 7, 8].map((n) => <button key={n} className={n === sem ? 'btn !py-1' : 'btn-ghost !py-1'} onClick={() => setSem(n)}>Sem {n}</button>)}</div>
      <div className="grid gap-3 sm:grid-cols-2">{subjects.filter((s) => s.semester === sem).map((s) => <div key={s.id} className="card flex items-center justify-between !p-4"><div><p className="font-medium">{s.name}</p><p className="muted text-xs">{s.code}</p></div>
        <div className="flex gap-2"><Link to={`/subject/${s.id}`} className="btn-ghost !py-1">Open</Link><Link to={`/subject/${s.id}/ai`} aria-label={`Ask AI about ${s.name}`} className="btn !px-2.5 !py-1"><Bot size={14} /></Link></div></div>)}</div></section>
    <section className="card hover:translate-y-0"><h2 className="mb-2 font-bold">Recently accessed</h2>{recent.map((d) => <Link key={d.id} to={`/document/${d.id}`} className="block rounded-lg p-2 text-sm hover:bg-black/5 dark:hover:bg-white/10">{d.title}</Link>)}</section></div>)
}

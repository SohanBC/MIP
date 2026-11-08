import { BookOpen, FileText } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Crumbs, Empty, ErrorState, Skeleton } from '../components/ui/Bits'
import { api } from '../services/api'
import { tileStyle } from '../utils/theme'
import { Doc, Subject } from '../types'
export default function Semester() {
  const n = Number(useParams().n); const [subs, setSubs] = useState<Subject[] | null>(null); const [q, setQ] = useState('')
  const [counts, setCounts] = useState<Record<string, number>>({}); const [general, setGeneral] = useState<Doc[]>([]); const [err, setErr] = useState(false)
  const load = () => { setErr(false); setSubs(null); api.getSubjects(n).then(setSubs).catch(() => setErr(true))
    api.getDocuments().then((ds) => { const c: Record<string, number> = {}; ds.forEach((d) => { c[d.subjectId] = (c[d.subjectId] || 0) + 1 }); setCounts(c); setGeneral(ds.filter((d) => d.semester === n && !d.subjectId)) }).catch(() => undefined) }
  useEffect(load, [n])
  const list = subs?.filter((s) => (s.name + s.code).toLowerCase().includes(q.toLowerCase()))
  return (<div><Crumbs items={[{ label: 'Dashboard', to: '/dashboard' }, { label: `Semester ${n}` }]} />
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3"><h1 className="text-3xl font-bold">Semester {n}</h1>
      <input className="input max-w-xs" placeholder="Search subjects" aria-label="Search subjects" value={q} onChange={(e) => setQ(e.target.value)} /></div>
    <div className="mb-6 flex flex-wrap gap-2">{[1,2,3,4,5,6,7,8].map((s) => <Link key={s} to={`/semester/${s}`} className={s === n ? 'btn !py-1' : 'btn-ghost !py-1'}>{s}</Link>)}</div>
    {err ? <ErrorState onRetry={load} /> : !list ? <Skeleton /> : list.length === 0 ? <Empty text="No subjects match your search. Try a different name or course code." /> :
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{list.map((s) => (
        <Link key={s.id} to={`/subject/${s.id}`} className="card"><span className="mb-3 grid h-11 w-11 place-items-center rounded-xl text-white shadow-lg" style={tileStyle(s.code)}><BookOpen size={20} /></span><h3 className="font-semibold">{s.name}</h3>
          <p className="muted text-sm">{s.code} · {counts[s.id] ?? 0} resources</p><span className="mt-3 inline-block text-sm font-medium text-brand">Open subject</span></Link>))}</div>}
    {general.length > 0 && <section className="card mt-8 hover:translate-y-0"><h2 className="mb-2 font-bold">Semester {n} documents</h2>{general.map((d) => <Link key={d.id} to={`/document/${d.id}`} className="flex items-center gap-2 rounded-lg p-2 text-sm hover:bg-black/5 dark:hover:bg-white/10"><FileText size={16} className="text-brand" />{d.title} <span className="muted text-xs">· {d.type}</span></Link>)}</section>}</div>)
}

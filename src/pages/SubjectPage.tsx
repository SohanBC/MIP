import { Bot, FileText } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Crumbs, Empty, Skeleton } from '../components/ui/Bits'
import { subjects, unitTitles } from '../data/mock'
import { api } from '../services/api'
import { Doc } from '../types'
export default function SubjectPage() {
  const id = useParams().id!; const sub = subjects.find((s) => s.id === id)
  const [docs, setDocs] = useState<Doc[] | null>(null)
  useEffect(() => { api.getDocuments(id).then(setDocs) }, [id])
  if (!sub) return <p>Subject not found. <Link className="text-brand" to="/dashboard">Back to dashboard</Link></p>
  const by = (t: string) => docs?.filter((d) => d.type === t) ?? []
  const row = (d: Doc) => <Link key={d.id} to={`/document/${d.id}`} className="flex items-center gap-2 rounded-lg p-2 text-sm hover:bg-black/5 dark:hover:bg-white/10"><FileText size={16} className="text-brand" />{d.title}</Link>
  return (<div><Crumbs items={[{ label: 'Dashboard', to: '/dashboard' }, { label: `Semester ${sub.semester}`, to: `/semester/${sub.semester}` }, { label: sub.name }]} />
    <div className="card mb-6 hover:translate-y-0"><h1 className="gradient-text text-3xl font-bold">{sub.name}</h1><p className="muted text-sm">{sub.code} · Semester {sub.semester}</p><p className="mt-2 text-sm">{sub.description}</p>
      <div className="mt-4 h-2 overflow-hidden rounded-full bg-black/10 dark:bg-white/10"><div className="btn-grad h-full w-2/5 rounded-full" /></div><p className="muted mt-1 text-xs">40% completed (mock)</p></div>
    {!docs ? <Skeleton n={3} /> : docs.length === 0 ? <Empty text="No documents yet for this subject. The admin can upload them." /> : <div className="grid gap-4 lg:grid-cols-2">
      <section className="card hover:translate-y-0"><h2 className="mb-2 font-bold">📚 Unit-wise Notes</h2>{by('Notes').map((d) => <div key={d.id}><p className="muted mt-2 text-xs">Unit {d.unit}: {unitTitles[(d.unit ?? 1) - 1]}</p>{row(d)}</div>)}</section>
      <div className="space-y-4">
        <section className="card hover:translate-y-0"><h2 className="mb-2 font-bold">📝 Previous Year Question Papers</h2>{[...by('PYQ')].reverse().map(row)}</section>
        <section className="card hover:translate-y-0"><h2 className="mb-2 font-bold">📄 Important Documents</h2>{docs.filter((d) => ['Syllabus', 'Guidelines', 'Regulation'].includes(d.type)).map(row)}</section>
        <Link to={`/subject/${id}/ai`} className="card block !border-brand/40 bg-gradient-to-br from-brand/10 to-transparent"><Bot className="mb-2 text-brand" /><h2 className="font-bold">🤖 Ask AI</h2>
          <p className="muted text-sm">Have a question about this subject? Ask Academic AI using the available learning materials.</p></Link></div></div>}</div>)
}

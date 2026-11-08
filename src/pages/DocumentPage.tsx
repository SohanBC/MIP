import { Loader2 } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import Viewer from '../components/documents/Viewer'
import { useApp } from '../context/AppContext'
import { subjects } from '../data/mock'
import { api } from '../services/api'
import { getPdf, makePdf } from '../services/files'
import { Doc } from '../types'
export default function DocumentPage() {
  const id = useParams().id!; const { user } = useApp()
  const [d, setD] = useState<Doc | null | undefined>(undefined); const [blob, setBlob] = useState<Blob | null>(null)
  useEffect(() => {
    let live = true
    api.getDocuments(undefined, user?.role === 'admin').then(async (all) => {
      const x = all.find((y) => y.id === id) ?? null; const real = x ? await getPdf(`doc:${id}`) : undefined
      if (!live) return
      setD(x); if (!x) return
      const nm = subjects.find((s) => s.id === x.subjectId)?.name ?? `Semester ${x.semester}`
      setBlob(real ?? makePdf(x.title, [`${x.subjectId ? 'Subject' : 'Scope'}: ${nm}`, `Type: ${x.type}${x.unit ? ` - Unit ${x.unit}` : ''}`, `Uploaded: ${x.date}`, '', 'This is a demo document.', 'The admin can upload the real PDF from the Admin dashboard.']))
      const r: { id: string; title: string }[] = JSON.parse(localStorage.getItem('recent') || '[]')
      localStorage.setItem('recent', JSON.stringify([{ id, title: x.type === 'Notes' ? x.title : `${nm} – ${x.title}` }, ...r.filter((z) => z.id !== id)].slice(0, 5)))
    })
    return () => { live = false }
  }, [id, user?.role])
  if (d === undefined) return <div className="grid h-screen place-items-center"><Loader2 className="animate-spin text-brand" /></div>
  if (d === null) return <Viewer title="Document not found" blob={null} fileName="" emptyText="This document does not exist or is no longer available." />
  const nm = subjects.find((s) => s.id === d.subjectId)?.name ?? `Semester ${d.semester}`
  return <Viewer title={d.title} subtitle={`${nm} · ${d.type}${d.unit ? ` · Unit ${d.unit}` : ''}`} blob={blob} fileName={`${d.title.replace(/[^\w\- ]+/g, '').trim()}.pdf`} />
}

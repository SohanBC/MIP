import { animate, motion } from 'framer-motion'
import { Loader2, Pencil, Send, Trash2, Upload, X } from 'lucide-react'
import { FormEvent, useEffect, useState } from 'react'
import { Skeleton, useToast } from '../components/ui/Bits'
import Select from '../components/ui/Select'
import { academicItems } from '../data/academic'
import { subjects, users } from '../data/mock'
import { api } from '../services/api'
import { removePdf, savePdf } from '../services/files'
import { Doc, DocType, Notice } from '../types'
import { ago } from '../utils/time'
const subjectTypes: DocType[] = ['Notes', 'PYQ', 'Syllabus', 'Guidelines', 'Regulation']
const typeLabel = (t: string) => (t === 'PYQ' ? 'Previous Year Question Paper' : t)
const sems = [1, 2, 3, 4, 5, 6, 7, 8]
const subjectsOf = (s: number) => subjects.filter((x) => x.semester === s)
const blank = () => ({ title: '', semester: 5, subjectId: 'ai501', unit: 1, type: 'Notes', file: '', source: 'BMSCE Faculty' })
function Count({ to }: { to: number }) {
  const [v, setV] = useState(0)
  useEffect(() => { const c = animate(0, to, { duration: 1, onUpdate: (x) => setV(Math.round(x)) }); return () => c.stop() }, [to])
  return <>{v.toLocaleString()}</>
}
export default function Admin() {
  const [docs, setDocs] = useState<Doc[] | null>(null)
  const [q, setQ] = useState(''); const [sem, setSem] = useState(''); const [type, setType] = useState(''); const [subj, setSubj] = useState(''); const [unitF, setUnitF] = useState('')
  const [modal, setModal] = useState(false); const [editId, setEditId] = useState<string | null>(null); const [busy, setBusy] = useState(false)
  const [f, setF] = useState(blank()); const [blob, setBlob] = useState<File | null>(null)
  const [nt, setNt] = useState({ title: '', audience: 'all' as Notice['audience'] }); const [sent, setSent] = useState<Notice[]>([])
  const [us, setUs] = useState(users); const [ns, setNs] = useState({ code: '', name: '', semester: 5 }); const [, setTick] = useState(0)
  const [toast, show] = useToast()
  const isAcad = f.type.startsWith('acad:'); const isNotes = f.type === 'Notes'
  const reload = async () => setDocs(await api.getDocuments(undefined, true))
  useEffect(() => { reload() }, [])
  useEffect(() => { api.getNotices('admin').then(setSent) }, [])
  const list = docs?.filter((d) => d.title.toLowerCase().includes(q.toLowerCase()) && (!type || d.type === type) && (!sem || d.semester === Number(sem)) && (!subj || d.subjectId === subj) && (!unitF || String(d.unit) === unitF)).slice(0, 40)
  const perSem = sems.map((n) => docs?.filter((d) => d.semester === n).length ?? 0); const maxC = Math.max(1, ...perSem)
  const stats: [string, number][] = [['Total Users', 1280], ['Students', 1190], ['Faculty', 89], ['Total Documents', docs?.length ?? 0], ['Notes', docs?.filter((d) => d.type === 'Notes').length ?? 0], ['PYQs', docs?.filter((d) => d.type === 'PYQ').length ?? 0]]
  const openNew = () => { setEditId(null); setBlob(null); setF(blank()); setModal(true) }
  const pickFile = (file?: File) => { if (file) { setBlob(file); setF((p) => ({ ...p, file: file.name })) } }
  const upload = async (e: FormEvent) => {
    e.preventDefault(); setBusy(true)
    if (isAcad) { if (blob) await savePdf(f.type.slice(5), blob); show('Academic Details updated') }
    else {
      const base = { title: f.title.trim(), subjectId: isNotes ? f.subjectId : '', semester: f.semester, unit: isNotes ? f.unit : null, type: f.type as DocType, source: f.source }
      if (editId) { await api.updateDocument({ ...docs!.find((x) => x.id === editId)!, ...base }); if (blob) await savePdf(`doc:${editId}`, blob); show('Changes saved') }
      else { const d: Doc = { id: `new-${Date.now()}`, ...base, date: new Date().toISOString().slice(0, 10), status: 'Published' }; await api.addDocument(d); if (blob) await savePdf(`doc:${d.id}`, blob); show('Document uploaded') }
      await reload() }
    setBusy(false); setModal(false); setEditId(null); setBlob(null) }
  const edit = (d: Doc) => { setEditId(d.id); setBlob(null); setF({ title: d.title, semester: d.semester, subjectId: d.subjectId, unit: d.unit ?? 1, type: d.type, file: 'existing.pdf', source: d.source ?? 'BMSCE Faculty' }); setModal(true) }
  const toggle = async (d: Doc) => { await api.updateDocument({ ...d, status: d.status === 'Published' ? 'Hidden' : 'Published' }); await reload(); show(d.status === 'Published' ? 'Hidden from students' : 'Now visible to students') }
  const del = async (id: string) => { await api.deleteDocument(id); await removePdf(`doc:${id}`); await reload(); show('Document deleted') }
  const sendNotice = async (e: FormEvent) => { e.preventDefault(); await api.sendNotice({ title: nt.title.trim(), audience: nt.audience }); setSent(await api.getNotices('admin')); setNt({ ...nt, title: '' }); show('Notification sent') }
  const delNotice = async (id: number) => { await api.deleteNotice(id); setSent(await api.getNotices('admin')); show('Notification deleted') }
  const addSubject = async (e: FormEvent) => { e.preventDefault(); const id = ns.code.toLowerCase(); if (subjects.some((s) => s.id === id)) { show('Subject code already exists'); return }
    await api.addSubject({ id, code: ns.code, name: ns.name, semester: ns.semester, description: `Course material for ${ns.name}.` }); setNs({ ...ns, code: '', name: '' }); setTick((t) => t + 1); show('Subject added') }
  return (<div className="space-y-8"><div className="flex flex-wrap items-center justify-between gap-3"><h1 className="text-3xl font-bold">Admin dashboard</h1><button className="btn" onClick={openNew}><Upload size={16} />Upload document</button></div>
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-6">{stats.map(([l, n]) => <div key={l} className="card"><p className="text-2xl font-extrabold text-brand"><Count to={n} /></p><p className="muted text-xs">{l}</p></div>)}</div>
    <section className="card hover:translate-y-0"><h2 className="mb-3 font-bold">Send notification</h2>
      <form onSubmit={sendNotice} className="flex flex-wrap gap-2"><input className="input min-w-60 flex-1" required maxLength={120} placeholder="Write a notification for students and faculty" aria-label="Notification message" value={nt.title} onChange={(e) => setNt({ ...nt, title: e.target.value })} />
        <select className="input w-auto" aria-label="Audience" value={nt.audience} onChange={(e) => setNt({ ...nt, audience: e.target.value as Notice['audience'] })}><option value="all">Everyone</option><option value="student">Students only</option><option value="faculty">Faculty only</option></select>
        <button className="btn"><Send size={16} />Send</button></form>
      <div className="mt-4 max-h-44 overflow-y-auto">{sent.length === 0 ? <p className="muted text-sm">Nothing sent yet.</p> : sent.map((n) => (
        <div key={n.id} className="flex items-center justify-between gap-3 border-t border-[#F1E6D8] py-2 text-sm first:border-0 dark:border-white/10"><span>{n.title} <span className="muted">· {n.audience === 'all' ? 'Everyone' : n.audience === 'student' ? 'Students' : 'Faculty'} · {ago(n.createdAt)}</span></span>
          <button aria-label="Delete notification" className="p-1 hover:text-red-500" onClick={() => delNotice(n.id)}><Trash2 size={14} /></button></div>))}</div></section>
    <div className="card hover:translate-y-0"><h2 className="font-bold">Documents per semester</h2><div className="mt-4 flex h-32 items-end gap-2">{perSem.map((c, i) => (
      <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-1" title={`${c} documents`}><span className="muted text-[10px]">{c}</span><motion.div initial={{ height: 0 }} animate={{ height: `${(c / maxC) * 70}%` }} transition={{ duration: 0.7, delay: i * 0.05 }} className="w-full rounded-t-lg bg-gradient-to-t from-brand/15 to-brand/70" /><span className="muted text-xs">S{i + 1}</span></div>))}</div></div>
    <div className="flex flex-wrap gap-2"><input className="input max-w-xs" placeholder="Search documents" aria-label="Search documents" value={q} onChange={(e) => setQ(e.target.value)} />
      <select className="input w-auto" aria-label="Semester" value={sem} onChange={(e) => setSem(e.target.value)}><option value="">All semesters</option>{sems.map((n) => <option key={n}>{n}</option>)}</select>
      <select className="input w-auto" aria-label="Type" value={type} onChange={(e) => setType(e.target.value)}><option value="">All types</option>{subjectTypes.map((t) => <option key={t} value={t}>{typeLabel(t)}</option>)}</select>
      <select className="input w-auto" aria-label="Subject" value={subj} onChange={(e) => setSubj(e.target.value)}><option value="">All subjects</option>{subjects.filter((s) => !sem || s.semester === Number(sem)).map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</select>
      <select className="input w-auto" aria-label="Unit" value={unitF} onChange={(e) => setUnitF(e.target.value)}><option value="">All units</option>{[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>Unit {n}</option>)}</select></div>
    {!list ? <Skeleton n={3} /> : <div className="card overflow-x-auto !p-0 hover:translate-y-0"><table className="w-full text-left text-sm"><thead className="muted border-b border-[#F1E6D8] dark:border-white/10"><tr><th className="p-3">Title</th><th>Sem</th><th>Type</th><th>Status</th><th /></tr></thead>
      <tbody>{list.map((d) => <tr key={d.id} className="border-b border-[#F1E6D8] last:border-0 dark:border-white/10"><td className="p-3">{d.title}</td><td>{d.semester}</td><td>{d.type}</td>
        <td><button title="Toggle availability" onClick={() => toggle(d)} className={`rounded-full px-2 py-0.5 text-xs ${d.status === 'Published' ? 'bg-green-500/15 text-green-600' : d.status === 'Hidden' ? 'bg-black/10 text-[#8A7B6D]' : 'bg-peach text-[#1C130B]'}`}>{d.status}</button></td>
        <td className="whitespace-nowrap"><button aria-label={`Edit ${d.title}`} className="p-2 hover:text-brand" onClick={() => edit(d)}><Pencil size={16} /></button><button aria-label={`Delete ${d.title}`} className="p-2 hover:text-red-500" onClick={() => del(d.id)}><Trash2 size={16} /></button></td></tr>)}</tbody></table>
      {list.length === 0 && <p className="muted p-6 text-center text-sm">No documents match these filters.</p>}</div>}
    <form onSubmit={addSubject} className="card flex flex-wrap items-center gap-2 hover:translate-y-0"><h2 className="w-full font-bold">Add subject</h2>
      <input className="input w-28" required placeholder="Code" aria-label="Course code" value={ns.code} onChange={(e) => setNs({ ...ns, code: e.target.value.toUpperCase() })} />
      <input className="input min-w-48 flex-1" required placeholder="Subject name" aria-label="Subject name" value={ns.name} onChange={(e) => setNs({ ...ns, name: e.target.value })} />
      <select className="input w-auto" aria-label="Semester" value={ns.semester} onChange={(e) => setNs({ ...ns, semester: Number(e.target.value) })}>{sems.map((n) => <option key={n} value={n}>Semester {n}</option>)}</select><button className="btn">Add subject</button></form>
    <section className="card hover:translate-y-0"><h2 className="mb-3 font-bold">Manage users</h2>{us.map((u) => <div key={u.id} className="flex items-center justify-between border-t border-[#F1E6D8] py-2 text-sm first:border-0 dark:border-white/10"><span>{u.name} <span className="muted">· {u.email}</span></span><span className="flex items-center gap-3"><span className="rounded-full bg-peach px-2 py-0.5 text-xs text-[#1C130B]">{u.role}</span>{u.role !== 'admin' && <button className="text-red-500" onClick={() => { setUs(us.filter((x) => x.id !== u.id)); show('User removed') }}>Remove</button>}</span></div>)}</section>
    {modal && <div className="fixed inset-0 z-40 grid place-items-center bg-black/60 p-4"><form onSubmit={upload} className="card max-h-[90vh] w-full max-w-md space-y-3 overflow-y-auto hover:translate-y-0 sm:overflow-visible dark:!bg-[#120C08]">
      <div className="flex justify-between"><h2 className="font-bold">{editId ? 'Edit document details' : 'Upload document'}</h2><button type="button" aria-label="Close" onClick={() => setModal(false)}><X size={18} /></button></div>
      {!isAcad && <input className="input" required placeholder="Document title" aria-label="Document title" value={f.title} onChange={(e) => setF({ ...f, title: e.target.value })} />}
      {!isAcad && <Select label="Choose semester" value={String(f.semester)} onChange={(v) => { const s = Number(v); setF({ ...f, semester: s, subjectId: subjectsOf(s)[0].id }) }} groups={[{ options: sems.map((n) => ({ value: String(n), label: `Semester ${n}` })) }]} />}
      <Select label="Document type" value={f.type} onChange={(v) => setF({ ...f, type: v, subjectId: f.subjectId || subjectsOf(f.semester)[0].id })} groups={[{ label: 'Subject documents', options: subjectTypes.map((t) => ({ value: t, label: typeLabel(t) })) }, { label: 'Academic details', options: academicItems.map((i) => ({ value: `acad:${i.key}`, label: i.title })) }]} />
      {isAcad && <p className="muted text-xs">This replaces the PDF shown on the Academic Details page.</p>}
      {isNotes && <Select label="Subject" value={f.subjectId} onChange={(v) => setF({ ...f, subjectId: v })} groups={[{ options: subjectsOf(f.semester).map((s) => ({ value: s.id, label: s.name })) }]} />}
      {isNotes && <Select label="Unit" value={String(f.unit)} onChange={(v) => setF({ ...f, unit: Number(v) })} groups={[{ options: [1, 2, 3, 4, 5].map((n) => ({ value: String(n), label: `Unit ${n}` })) }]} />}
      {!isAcad && <input className="input" placeholder="Source (e.g. Faculty, Department, VTU)" aria-label="Source" value={f.source} onChange={(e) => setF({ ...f, source: e.target.value })} />}
      <label onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); pickFile(e.dataTransfer.files[0]) }} className="muted grid cursor-pointer place-items-center rounded-xl border-2 border-dashed border-brand/40 p-6 text-center text-sm">
        <Upload className="mb-1 text-brand" />{f.file || 'Drag a PDF here or click to browse'}<input type="file" accept=".pdf" className="sr-only" onChange={(e) => pickFile(e.target.files?.[0])} /></label>
      <button className="btn w-full" disabled={busy || (!editId && !blob)}>{busy && <Loader2 size={16} className="animate-spin" />}{editId ? 'Save changes' : 'Upload document'}</button></form></div>}{toast}</div>)
}

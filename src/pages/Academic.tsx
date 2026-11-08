import { Eye, Loader2, Trash2, Upload } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useToast } from '../components/ui/Bits'
import { useApp } from '../context/AppContext'
import { academicItems } from '../data/academic'
import { getMeta, removePdf, savePdf, seedDemo } from '../services/files'
import { tileStyle } from '../utils/theme'
export default function Academic() {
  const { user } = useApp(); const admin = user?.role === 'admin'
  const [meta, setMeta] = useState(getMeta()); const [busy, setBusy] = useState(''); const [toast, show] = useToast()
  useEffect(() => { seedDemo().then(() => setMeta(getMeta())) }, [])
  const onFile = async (key: string, f?: File) => {
    if (!admin || !f) return
    if (f.type !== 'application/pdf') { show('Please choose a PDF file'); return }
    setBusy(key); await savePdf(key, f); setMeta(getMeta()); setBusy(''); show('PDF updated') }
  const remove = async (key: string) => { if (!admin) return; await removePdf(key); setMeta(getMeta()); show('PDF removed') }
  return (<div><h1 className="text-3xl font-bold">Academic <span className="gradient-text">Details</span></h1>
    <p className="muted mb-8 mt-1 text-sm">Official college PDFs. {admin ? 'As admin, you can upload, replace or remove each file.' : 'These files are maintained by the admin.'}</p>
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{academicItems.map((it) => { const m = meta[it.key]; const I = it.icon
      return (<div key={it.key} className="card flex flex-col"><span className="mb-4 grid h-11 w-11 place-items-center rounded-xl text-white shadow-lg" style={tileStyle(it.title)}><I size={20} /></span>
        <h2 className="font-semibold">{it.title}</h2><p className="muted mt-1 flex-1 text-sm">{it.desc}</p>
        <p className="muted mt-3 truncate text-xs">{m ? `${m.name} · updated ${new Date(m.updatedAt).toLocaleDateString()}` : 'Not uploaded yet'}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {m ? <Link to={`/academic/${it.key}`} className="btn"><Eye size={16} />View</Link> : <span className="btn pointer-events-none opacity-40"><Eye size={16} />View</span>}
          {admin && <><label className="btn-ghost">{busy === it.key ? <Loader2 size={16} className="animate-spin" /> : <Upload size={16} />}{m ? 'Replace' : 'Upload PDF'}
            <input type="file" accept="application/pdf" className="sr-only" onChange={(e) => { onFile(it.key, e.target.files?.[0]); e.target.value = '' }} /></label>
            {m && <button aria-label={`Remove ${it.title}`} className="btn-ghost !px-2.5 hover:text-red-500" onClick={() => remove(it.key)}><Trash2 size={16} /></button>}</>}</div></div>) })}</div>{toast}</div>)
}

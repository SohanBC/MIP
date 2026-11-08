import { motion } from 'framer-motion'
import { Copy, RefreshCw, Send, Sparkles, Trash2 } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Crumbs, useToast } from '../components/ui/Bits'
import { subjects, suggested } from '../data/mock'
import { api } from '../services/api'
import { Msg } from '../types'
interface Conv { id: number; title: string; msgs: Msg[] }
export default function Assistant() {
  const id = useParams().id!; const sub = subjects.find((s) => s.id === id)
  const [msgs, setMsgs] = useState<Msg[]>([]); const [typing, setTyping] = useState(false); const [input, setInput] = useState('')
  const end = useRef<HTMLDivElement>(null); const [toast, show] = useToast()
  const hk = `chats:${id}`; const [cid, setCid] = useState(() => Date.now())
  const [hist, setHist] = useState<Conv[]>(() => { try { return JSON.parse(localStorage.getItem(hk) || '[]') } catch { return [] } })
  const save = (n: Conv[]) => { localStorage.setItem(hk, JSON.stringify(n)); return n }
  useEffect(() => { if (!msgs.length) return; setHist((h) => save(h.some((c) => c.id === cid) ? h.map((c) => (c.id === cid ? { ...c, msgs } : c)) : [{ id: cid, title: msgs[0].text.slice(0, 36), msgs }, ...h])) }, [msgs])
  const fresh = () => { setMsgs([]); setCid(Date.now()) }
  const clear = () => { setHist((h) => save(h.filter((c) => c.id !== cid))); fresh() }
  useEffect(() => { end.current?.scrollIntoView({ behavior: 'smooth' }) }, [msgs, typing])
  if (!sub) return <p>Subject not found. <Link className="text-brand" to="/dashboard">Back</Link></p>
  const send = async (q: string, addUser = true) => {
    if (!q.trim() || typing) return
    if (addUser) setMsgs((m) => [...m, { id: Date.now(), role: 'user', text: q }])
    setInput(''); setTyping(true)
    const r = await api.chat(id, q); setMsgs((m) => [...m, { id: Date.now() + 1, role: 'ai', ...r }]); setTyping(false) }
  const regen = () => { const last = [...msgs].reverse().find((m) => m.role === 'user'); if (last) { setMsgs((m) => m.slice(0, -1)); send(last.text, false) } }
  return (<div className="mx-auto max-w-3xl"><Crumbs items={[{ label: 'Dashboard', to: '/dashboard' }, { label: `Semester ${sub.semester}`, to: `/semester/${sub.semester}` }, { label: sub.name, to: `/subject/${id}` }, { label: 'AI Assistant' }]} />
    <div className="card mb-4 flex flex-wrap items-center justify-between gap-2 hover:translate-y-0"><div><h1 className="text-xl font-bold">{sub.name} Assistant</h1><p className="muted text-sm">Searching within available {sub.name} academic materials.</p></div>
      <p className="muted text-xs">Semester {sub.semester} · {sub.name} · Available Documents: 9</p></div>
    <div className="mb-3 flex gap-2 overflow-x-auto pb-1"><button className="btn whitespace-nowrap !py-1" onClick={fresh}>+ New chat</button>
      {hist.map((c) => <button key={c.id} onClick={() => { setCid(c.id); setMsgs(c.msgs) }} className={`pill whitespace-nowrap ${c.id === cid ? '!border-brand text-brand' : ''}`}>{c.title}</button>)}</div>
    <div className="card flex h-[55vh] flex-col gap-4 overflow-y-auto hover:translate-y-0" aria-live="polite">
      {msgs.length === 0 && <div className="m-auto text-center"><Sparkles className="mx-auto mb-3 text-brand" /><p className="muted mb-3 text-sm">Try a suggested question</p>
        <div className="flex flex-wrap justify-center gap-2">{suggested.map((s) => <button key={s} className="btn-ghost" onClick={() => send(s)}>{s}</button>)}</div></div>}
      {msgs.map((m, i) => (<motion.div key={m.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className={m.role === 'user' ? 'self-end' : 'self-start'}>
        <div className={`max-w-[85%] rounded-2xl px-4 py-2 text-sm ${m.role === 'user' ? 'ml-auto border border-brand/30 bg-brand/15' : 'border border-brand/10 bg-white/70 backdrop-blur dark:bg-white/10'}`}>{m.text}</div>
        {m.role === 'ai' && <div className="mt-1 max-w-[85%]"><div className="flex gap-1">
          <button className="btn-ghost !px-2 !py-1 text-xs" onClick={() => { navigator.clipboard?.writeText(m.text); show('Answer copied') }}><Copy size={12} />Copy</button>
          {i === msgs.length - 1 && <button className="btn-ghost !px-2 !py-1 text-xs" onClick={regen}><RefreshCw size={12} />Regenerate</button>}</div>
          {m.sources && <details className="mt-2 text-xs"><summary className="cursor-pointer font-medium text-brand">Sources ({m.sources.length})</summary>
            {m.sources.map((s) => <div key={s.doc} className="mt-2 rounded-lg border border-[#F1E6D8] p-2 dark:border-white/10"><p className="font-semibold">📄 {s.doc} – Page {s.page}</p><p className="muted mt-1">“{s.excerpt}”</p></div>)}</details>}</div>}</motion.div>))}
      {typing && <div className="flex gap-1 self-start rounded-2xl bg-black/5 px-4 py-3 dark:bg-white/10" aria-label="AI is typing">{[0, 1, 2].map((d) => <motion.span key={d} className="h-2 w-2 rounded-full bg-brand" animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.8, delay: d * 0.15 }} />)}</div>}
      <div ref={end} /></div>
    <form className="mt-3 flex gap-2" onSubmit={(e) => { e.preventDefault(); send(input) }}>
      <input className="input" placeholder={`Ask about ${sub.name}`} aria-label="Message" value={input} onChange={(e) => setInput(e.target.value)} />
      <button className="btn" disabled={typing} aria-label="Send"><Send size={16} /></button>
      <button type="button" className="btn-ghost" aria-label="Clear chat" onClick={clear}><Trash2 size={16} /></button></form>{toast}</div>)
}

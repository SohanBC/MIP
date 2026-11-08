import { ArrowLeft } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
interface Props { title: string; subtitle?: string; blob: Blob | null; fileName: string; emptyText?: string }
export default function Viewer({ title, subtitle, blob, fileName, emptyText }: Props) {
  const nav = useNavigate(); const [url, setUrl] = useState<string | null>(null)
  useEffect(() => { if (!blob) { setUrl(null); return } const u = URL.createObjectURL(blob); setUrl(u); return () => URL.revokeObjectURL(u) }, [blob])
  const back = () => (window.history.length > 1 ? nav(-1) : nav('/dashboard'))
  return (<div className="flex h-screen flex-col">
    <header className="flex items-center justify-between gap-3 border-b border-[#F1E6D8] bg-white/70 px-4 py-3 backdrop-blur-xl dark:border-white/10 dark:bg-[#0A0604]/70">
      <button className="btn-ghost" onClick={back}><ArrowLeft size={16} />Back</button>
      <div className="min-w-0 text-center"><p className="truncate font-semibold">{title}</p>{subtitle && <p className="muted truncate text-xs">{subtitle}</p>}</div>
      <span className="hidden w-24 sm:block" aria-hidden /></header>
    <main className="min-h-0 flex-1">{url ? <iframe title={title} src={url} className="h-full w-full border-0 bg-white" />
      : <div className="grid h-full place-items-center p-6 text-center"><p className="muted">{emptyText ?? 'Loading document…'}</p></div>}</main></div>)
}

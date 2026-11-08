import { Bell } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import { useApp } from '../../context/AppContext'
import { api } from '../../services/api'
import { Notice } from '../../types'
import { ago } from '../../utils/time'
const label = { all: 'Everyone', student: 'Students', faculty: 'Faculty' }
export default function Notifications() {
  const { user } = useApp(); const [open, setOpen] = useState(false); const [items, setItems] = useState<Notice[]>([])
  const rk = `notices-read:${user?.id}`
  const [read, setRead] = useState<number[]>(() => JSON.parse(localStorage.getItem(rk) || '[]'))
  const refresh = useCallback(() => { if (user) api.getNotices(user.role).then(setItems) }, [user])
  useEffect(() => { refresh(); const t = setInterval(refresh, 3000); window.addEventListener('storage', refresh); return () => { clearInterval(t); window.removeEventListener('storage', refresh) } }, [refresh])
  const unread = items.filter((n) => !read.includes(n.id)).length
  const markAll = () => { const r = items.map((n) => n.id); setRead(r); localStorage.setItem(rk, JSON.stringify(r)) }
  return (<div className="relative"><button aria-label="Notifications" className="btn-ghost relative !px-2.5" onClick={() => setOpen(!open)}><Bell size={16} />
    {unread > 0 && <span className="absolute -right-1 -top-1 grid h-4 min-w-4 place-items-center rounded-full bg-brand px-1 text-[10px] text-white">{unread}</span>}</button>
    {open && <><div className="fixed inset-0 z-30" onClick={() => setOpen(false)} />
      <div className="card absolute right-0 top-11 z-40 w-80 max-w-[85vw] !p-3 hover:translate-y-0 dark:!bg-[#120C08]"><div className="mb-2 flex justify-between text-sm"><b>Notifications</b>
        <button className="text-brand" onClick={markAll}>Mark all read</button></div>
        <div className="max-h-80 overflow-y-auto">{items.length === 0 && <p className="muted py-4 text-center text-sm">No notifications yet.</p>}
          {items.map((n) => <div key={n.id} className="border-t border-[#F1E6D8] py-2 text-sm dark:border-white/10"><p className={read.includes(n.id) ? 'muted' : 'font-medium'}>{n.title}</p>
            <p className="muted text-xs">{ago(n.createdAt)}{user?.role === 'admin' && ` · ${label[n.audience]}`}</p></div>)}</div></div></>}</div>)
}
